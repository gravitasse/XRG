/*
 * XRG (X Resource Graph):  A system resource grapher for Mac OS X.
 * Copyright (C) 2002-2022 Gaucho Software, LLC.
 * You can view the complete license in the LICENSE file in the root
 * of the source tree.
 *
 * This program is free software; you can redistribute it and/or
 * modify it under the terms of the GNU General Public License
 * as published by the Free Software Foundation; either version 2
 * of the License, or (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program; if not, write to the Free Software
 * Foundation, Inc., 59 Temple Place - Suite 330, Boston, MA  02111-1307, USA.
 *
 */

//
//  XRGAudioSpectrumMiner.m
//

#import "XRGAudioSpectrumMiner.h"
#import <Accelerate/Accelerate.h>
#import <AVFoundation/AVFoundation.h>
#import <CoreAudio/CoreAudio.h>
#import <os/lock.h>

#if __has_include(<CoreAudio/AudioHardwareTapping.h>) && __has_include(<CoreAudio/CATapDescription.h>)
#import <CoreAudio/AudioHardwareTapping.h>
#import <CoreAudio/CATapDescription.h>
#define XRG_HAS_COREAUDIO_TAP 1
#else
#define XRG_HAS_COREAUDIO_TAP 0
#endif

const NSUInteger XRGAudioSpectrumBinCount = 128;
#define XRG_FFT_SIZE 2048
#define XRG_RING_CAPACITY 8192

@interface XRGAudioSpectrumMiner () {
    os_unfair_lock _ringLock;
    float _ringBuffer[XRG_RING_CAPACITY];
    NSUInteger _ringWriteIndex;
    NSUInteger _ringSamplesFilled;
    float _smoothedBins[128];
    float _scratchPCM[XRG_FFT_SIZE];
    float _rawBins[128];
    BOOL _hasFrame;
}

@property (nonatomic, readwrite) XRGAudioSpectrumSource activeSource;
@property (nonatomic, readwrite, getter=isRunning) BOOL running;
@property (nonatomic, readwrite, copy) NSString *statusMessage;
@property (nonatomic, readwrite) double sampleRate;

@property (nonatomic, strong, nullable) AVAudioEngine *audioEngine;
@property (nonatomic, strong, nullable) NSTimer *analysisTimer;

#if XRG_HAS_COREAUDIO_TAP
@property (nonatomic) AudioObjectID processTapID;
@property (nonatomic) AudioObjectID aggregateDeviceID;
@property (nonatomic, nullable) AudioDeviceIOProcID ioProcID;
@property (nonatomic) UInt32 tapChannels;
#endif

@end

@implementation XRGAudioSpectrumMiner

+ (void)computeSpectrumFromPCM:(const float *)samples
                         count:(NSUInteger)count
                    sampleRate:(double)sampleRate
                       outBins:(float *)outBins
                      binCount:(NSUInteger)binCount {
    if (!outBins || binCount == 0) return;
    memset(outBins, 0, sizeof(float) * binCount);

    if (!samples || count == 0 || sampleRate <= 0.0) return;

    const vDSP_Length fftSize = (vDSP_Length)XRG_FFT_SIZE;
    const vDSP_Length log2n = 11; // 2^11 = 2048
    const vDSP_Length halfN = fftSize / 2;

    static FFTSetup fftSetup = NULL;
    static float *hannWindow = NULL;
    static dispatch_once_t onceToken;
    dispatch_once(&onceToken, ^{
        fftSetup = vDSP_create_fftsetup(log2n, kFFTRadix2);
        hannWindow = (float *)calloc(fftSize, sizeof(float));
        if (hannWindow) {
            vDSP_hann_window(hannWindow, fftSize, vDSP_HANN_NORM);
        }
    });
    if (!fftSetup || !hannWindow) return;

    float windowed[XRG_FFT_SIZE];
    memset(windowed, 0, sizeof(windowed));

    NSUInteger copyCount = MIN(count, (NSUInteger)fftSize);
    NSUInteger srcOffset = (count > fftSize) ? (count - fftSize) : 0;
    memcpy(windowed + (fftSize - copyCount), samples + srcOffset, copyCount * sizeof(float));

    // Quick silence gate to avoid unnecessary FFT log floor noise on pure zero buffers.
    float maxAbs = 0.0f;
    vDSP_maxmgv(windowed, 1, &maxAbs, fftSize);
    if (maxAbs < 1e-7f) return;

    vDSP_vmul(windowed, 1, hannWindow, 1, windowed, 1, fftSize);

    float realBuf[XRG_FFT_SIZE / 2];
    float imagBuf[XRG_FFT_SIZE / 2];
    DSPSplitComplex split = { realBuf, imagBuf };

    vDSP_ctoz((const DSPComplex *)windowed, 2, &split, 1, halfN);
    vDSP_fft_zrip(fftSetup, &split, 1, log2n, kFFTDirection_Forward);

    float mags[XRG_FFT_SIZE / 2];
    // DC & Nyquist are packed into split.realp[0] and split.imagp[0]; clear bin 0 so only AC bins contribute.
    split.realp[0] = 0.0f;
    split.imagp[0] = 0.0f;
    vDSP_zvabs(&split, 1, mags, 1, halfN);

    const float scale = 1.0f / ((float)fftSize * 0.5f);
    vDSP_vsmul(mags, 1, &scale, mags, 1, halfN);

    double minFreq = 20.0;
    double maxFreq = MIN(20000.0, sampleRate * 0.48);
    if (maxFreq <= minFreq) maxFreq = sampleRate * 0.48;
    double freqRatio = maxFreq / minFreq;
    double binHz = sampleRate / (double)fftSize;

    for (NSUInteger i = 0; i < binCount; i++) {
        double t0 = (double)i / (double)binCount;
        double t1 = (double)(i + 1) / (double)binCount;
        double fLow = minFreq * pow(freqRatio, t0);
        double fHigh = minFreq * pow(freqRatio, t1);
        double fCenter = sqrt(fLow * fHigh);

        NSUInteger kStart = (NSUInteger)floor(fLow / binHz);
        NSUInteger kEnd = (NSUInteger)ceil(fHigh / binHz);
        if (kStart < 1) kStart = 1;
        if (kEnd >= (NSUInteger)halfN) kEnd = (NSUInteger)halfN - 1;

        float peakMag = 0.0f;
        if (kEnd <= kStart) {
            double exactK = fCenter / binHz;
            NSUInteger k0 = (NSUInteger)floor(exactK);
            NSUInteger k1 = MIN(k0 + 1, (NSUInteger)halfN - 1);
            if (k0 < 1) k0 = 1;
            float frac = (float)(exactK - floor(exactK));
            peakMag = mags[k0] * (1.0f - frac) + mags[k1] * frac;
        } else {
            for (NSUInteger k = kStart; k <= kEnd; k++) {
                if (mags[k] > peakMag) peakMag = mags[k];
            }
        }

        float db = 20.0f * log10f(peakMag + 1e-7f);
        float norm = (db + 75.0f) / 70.0f;
        if (norm < 0.0f) norm = 0.0f;
        if (norm > 1.0f) norm = 1.0f;
        outBins[i] = norm;
    }
}

- (instancetype)init {
    self = [super init];
    if (self) {
        _ringLock = OS_UNFAIR_LOCK_INIT;
        _sampleRate = 48000.0;
        _statusMessage = @"Idle";
#if XRG_HAS_COREAUDIO_TAP
        _processTapID = kAudioObjectUnknown;
        _aggregateDeviceID = kAudioObjectUnknown;
        _tapChannels = 1;
#endif
    }
    return self;
}

- (void)dealloc {
    [self stop];
}

- (void)startWithSource:(XRGAudioSpectrumSource)source {
    if (source == self.activeSource && self.running) return;
    [self stop];

    if (source == XRGAudioSpectrumSourceNone) {
        self.activeSource = XRGAudioSpectrumSourceNone;
        self.statusMessage = @"Telemetry Only";
        return;
    }

    self.activeSource = source;
    if (source == XRGAudioSpectrumSourceMic) {
        [self startMicrophoneCapture];
    } else if (source == XRGAudioSpectrumSourceSystem) {
        [self startSystemAudioCapture];
    }
}

- (void)stop {
    [self.analysisTimer invalidate];
    self.analysisTimer = nil;

    if (self.audioEngine) {
        @try {
            [self.audioEngine.inputNode removeTapOnBus:0];
            [self.audioEngine stop];
        } @catch (NSException *exception) {
            (void)exception;
        }
        self.audioEngine = nil;
    }

#if XRG_HAS_COREAUDIO_TAP
    [self stopSystemAudioTap];
#endif

    os_unfair_lock_lock(&_ringLock);
    memset(_ringBuffer, 0, sizeof(_ringBuffer));
    memset(_smoothedBins, 0, sizeof(_smoothedBins));
    _ringWriteIndex = 0;
    _ringSamplesFilled = 0;
    _hasFrame = NO;
    os_unfair_lock_unlock(&_ringLock);

    self.running = NO;
    if (self.activeSource == XRGAudioSpectrumSourceNone) {
        self.statusMessage = @"Idle";
    }
}

#pragma mark - Ring Buffer Ingestion

- (void)appendMonoSamples:(const float *)samples count:(NSUInteger)count sampleRate:(double)sampleRate {
    if (!samples || count == 0) return;

    os_unfair_lock_lock(&_ringLock);
    if (sampleRate > 1000.0) {
        _sampleRate = sampleRate;
    }
    for (NSUInteger i = 0; i < count; i++) {
        _ringBuffer[_ringWriteIndex] = samples[i];
        _ringWriteIndex = (_ringWriteIndex + 1) % XRG_RING_CAPACITY;
    }
    _ringSamplesFilled = MIN((NSUInteger)XRG_RING_CAPACITY, _ringSamplesFilled + count);
    os_unfair_lock_unlock(&_ringLock);
}

- (void)startAnalysisTimer {
    [self.analysisTimer invalidate];
    __weak typeof(self) weakSelf = self;
    self.analysisTimer = [NSTimer timerWithTimeInterval:(1.0 / 45.0) repeats:YES block:^(NSTimer *timer) {
        [weakSelf processAnalysisTick];
    }];
    self.analysisTimer.tolerance = 0.005;
    [[NSRunLoop mainRunLoop] addTimer:self.analysisTimer forMode:NSRunLoopCommonModes];
}

- (void)processAnalysisTick {
    double sr = 48000.0;
    NSUInteger available = 0;

    os_unfair_lock_lock(&_ringLock);
    sr = _sampleRate;
    available = MIN(_ringSamplesFilled, (NSUInteger)XRG_FFT_SIZE);
    if (available > 0) {
        NSUInteger start = (_ringWriteIndex + XRG_RING_CAPACITY - available) % XRG_RING_CAPACITY;
        for (NSUInteger i = 0; i < available; i++) {
            _scratchPCM[i] = _ringBuffer[(start + i) % XRG_RING_CAPACITY];
        }
    }
    os_unfair_lock_unlock(&_ringLock);

    if (available == 0) return;

    [XRGAudioSpectrumMiner computeSpectrumFromPCM:_scratchPCM
                                            count:available
                                       sampleRate:sr
                                          outBins:_rawBins
                                         binCount:XRGAudioSpectrumBinCount];

    os_unfair_lock_lock(&_ringLock);
    for (NSUInteger i = 0; i < XRGAudioSpectrumBinCount; i++) {
        float target = _rawBins[i];
        float prev = _smoothedBins[i];
        float coeff = (target > prev) ? 0.65f : 0.25f;
        _smoothedBins[i] = prev + (target - prev) * coeff;
    }
    _hasFrame = YES;
    os_unfair_lock_unlock(&_ringLock);

    if (self.onSpectrumBins) {
        self.onSpectrumBins(_smoothedBins, XRGAudioSpectrumBinCount);
    }
}

- (BOOL)copyLatestBins:(float *)outBins count:(NSUInteger)count {
    if (!outBins || count == 0) return NO;
    os_unfair_lock_lock(&_ringLock);
    BOOL ready = _hasFrame;
    if (ready) {
        NSUInteger n = MIN(count, XRGAudioSpectrumBinCount);
        memcpy(outBins, _smoothedBins, n * sizeof(float));
        if (count > n) {
            memset(outBins + n, 0, (count - n) * sizeof(float));
        }
    }
    os_unfair_lock_unlock(&_ringLock);
    return ready;
}

#pragma mark - Microphone Capture

- (void)startMicrophoneCapture {
    if (@available(macOS 10.14, *)) {
        AVAuthorizationStatus status = [AVCaptureDevice authorizationStatusForMediaType:AVMediaTypeAudio];
        if (status == AVAuthorizationStatusDenied || status == AVAuthorizationStatusRestricted) {
            self.running = NO;
            self.statusMessage = @"Microphone access denied (enable in System Settings → Privacy & Security → Microphone)";
            return;
        }
        if (status == AVAuthorizationStatusNotDetermined) {
            self.statusMessage = @"Requesting microphone access…";
            __weak typeof(self) weakSelf = self;
            [AVCaptureDevice requestAccessForMediaType:AVMediaTypeAudio completionHandler:^(BOOL granted) {
                dispatch_async(dispatch_get_main_queue(), ^{
                    __strong typeof(weakSelf) strongSelf = weakSelf;
                    if (!strongSelf || strongSelf.activeSource != XRGAudioSpectrumSourceMic) return;
                    if (granted) {
                        [strongSelf beginMicrophoneEngine];
                    } else {
                        strongSelf.running = NO;
                        strongSelf.statusMessage = @"Microphone access denied";
                    }
                });
            }];
            return;
        }
    }
    [self beginMicrophoneEngine];
}

- (void)beginMicrophoneEngine {
    AVAudioEngine *engine = [[AVAudioEngine alloc] init];
    AVAudioInputNode *inputNode = engine.inputNode;
    AVAudioFormat *format = [inputNode outputFormatForBus:0];
    if (!format || format.sampleRate <= 0 || format.channelCount == 0) {
        self.running = NO;
        self.statusMessage = @"No audio input device available";
        return;
    }

    __weak typeof(self) weakSelf = self;
    [inputNode installTapOnBus:0 bufferSize:1024 format:format block:^(AVAudioPCMBuffer *buffer, AVAudioTime *when) {
        (void)when;
        __strong typeof(weakSelf) strongSelf = weakSelf;
        if (!strongSelf) return;
        float * const *channels = buffer.floatChannelData;
        if (!channels || buffer.frameLength == 0) return;

        NSUInteger frames = (NSUInteger)buffer.frameLength;
        NSUInteger chCount = (NSUInteger)buffer.format.channelCount;
        if (chCount == 1) {
            [strongSelf appendMonoSamples:channels[0] count:frames sampleRate:buffer.format.sampleRate];
        } else {
            float mono[4096];
            NSUInteger n = MIN(frames, (NSUInteger)4096);
            float inv = 1.0f / (float)chCount;
            for (NSUInteger f = 0; f < n; f++) {
                float sum = 0.0f;
                for (NSUInteger c = 0; c < chCount; c++) {
                    sum += channels[c][f];
                }
                mono[f] = sum * inv;
            }
            [strongSelf appendMonoSamples:mono count:n sampleRate:buffer.format.sampleRate];
        }
    }];

    NSError *error = nil;
    if (![engine startAndReturnError:&error]) {
        [inputNode removeTapOnBus:0];
        self.running = NO;
        self.statusMessage = error.localizedDescription ?: @"Unable to start audio engine";
        return;
    }

    self.audioEngine = engine;
    self.sampleRate = format.sampleRate;
    self.running = YES;
    self.statusMessage = @"Microphone STFT Active";
    [self startAnalysisTimer];
}

#pragma mark - System Audio Capture (macOS 14.2+)

- (void)startSystemAudioCapture {
#if XRG_HAS_COREAUDIO_TAP
    if (@available(macOS 14.2, *)) {
        CATapDescription *tapDesc = [[CATapDescription alloc] initMonoGlobalTapButExcludeProcesses:@[]];
        tapDesc.name = @"XRG 3D Waterfall Tap";
        tapDesc.UUID = [NSUUID UUID];
        tapDesc.privateTap = YES;
        tapDesc.muteBehavior = CATapUnmuted;

        AudioObjectID tapID = kAudioObjectUnknown;
        OSStatus status = AudioHardwareCreateProcessTap(tapDesc, &tapID);
        if (status != noErr || tapID == kAudioObjectUnknown) {
            self.running = NO;
            self.statusMessage = [NSString stringWithFormat:@"System audio capture unavailable (err %d — check Screen & System Audio Recording permission)", (int)status];
            return;
        }
        self.processTapID = tapID;

        NSString *aggUID = [NSString stringWithFormat:@"com.xrg.audiotap.%@", NSUUID.UUID.UUIDString];
        NSDictionary *tapEntry = @{
            @kAudioSubTapUIDKey: tapDesc.UUID.UUIDString,
            @kAudioSubTapDriftCompensationKey: @YES,
        };
        NSDictionary *aggDesc = @{
            @kAudioAggregateDeviceNameKey: @"XRG System Audio Tap",
            @kAudioAggregateDeviceUIDKey: aggUID,
            @kAudioAggregateDeviceIsPrivateKey: @YES,
            @kAudioAggregateDeviceTapAutoStartKey: @YES,
            @kAudioAggregateDeviceTapListKey: @[tapEntry],
        };

        AudioObjectID aggID = kAudioObjectUnknown;
        status = AudioHardwareCreateAggregateDevice((__bridge CFDictionaryRef)aggDesc, &aggID);
        if (status != noErr || aggID == kAudioObjectUnknown) {
            [self stopSystemAudioTap];
            self.running = NO;
            self.statusMessage = [NSString stringWithFormat:@"Could not create system audio aggregate device (err %d)", (int)status];
            return;
        }
        self.aggregateDeviceID = aggID;

        AudioStreamBasicDescription asbd = {0};
        UInt32 propSize = sizeof(asbd);
        AudioObjectPropertyAddress fmtAddr = {
            kAudioDevicePropertyStreamFormat,
            kAudioObjectPropertyScopeInput,
            kAudioObjectPropertyElementMain
        };
        double deviceSR = 48000.0;
        UInt32 channels = 1;
        if (AudioObjectGetPropertyData(aggID, &fmtAddr, 0, NULL, &propSize, &asbd) == noErr) {
            if (asbd.mSampleRate > 1000.0) deviceSR = asbd.mSampleRate;
            if (asbd.mChannelsPerFrame > 0) channels = asbd.mChannelsPerFrame;
        }
        self.sampleRate = deviceSR;
        self.tapChannels = channels;

        __weak typeof(self) weakSelf = self;
        AudioDeviceIOProcID procID = NULL;
        status = AudioDeviceCreateIOProcIDWithBlock(&procID, aggID, dispatch_get_global_queue(QOS_CLASS_USER_INTERACTIVE, 0), ^(const AudioTimeStamp *inNow, const AudioBufferList *inInputData, const AudioTimeStamp *inInputTime, AudioBufferList *outOutputData, const AudioTimeStamp *inOutputTime) {
            (void)inNow; (void)inInputTime; (void)outOutputData; (void)inOutputTime;
            __strong typeof(weakSelf) strongSelf = weakSelf;
            if (!strongSelf || !inInputData || inInputData->mNumberBuffers == 0) return;

            const AudioBuffer *buf = &inInputData->mBuffers[0];
            if (!buf->mData || buf->mDataByteSize == 0) return;

            const float *samples = (const float *)buf->mData;
            UInt32 ch = MAX((UInt32)1, buf->mNumberChannels);
            UInt32 totalFloats = buf->mDataByteSize / sizeof(float);
            UInt32 frames = totalFloats / ch;
            if (frames == 0) return;

            if (ch == 1) {
                [strongSelf appendMonoSamples:samples count:frames sampleRate:strongSelf.sampleRate];
            } else {
                float mono[4096];
                NSUInteger n = MIN((NSUInteger)frames, (NSUInteger)4096);
                float inv = 1.0f / (float)ch;
                for (NSUInteger f = 0; f < n; f++) {
                    float sum = 0.0f;
                    for (UInt32 c = 0; c < ch; c++) {
                        sum += samples[f * ch + c];
                    }
                    mono[f] = sum * inv;
                }
                [strongSelf appendMonoSamples:mono count:n sampleRate:strongSelf.sampleRate];
            }
        });

        if (status != noErr || procID == NULL) {
            [self stopSystemAudioTap];
            self.running = NO;
            self.statusMessage = [NSString stringWithFormat:@"Failed to attach audio tap callback (err %d)", (int)status];
            return;
        }
        self.ioProcID = procID;

        status = AudioDeviceStart(aggID, procID);
        if (status != noErr) {
            [self stopSystemAudioTap];
            self.running = NO;
            self.statusMessage = [NSString stringWithFormat:@"Failed to start system audio tap (err %d)", (int)status];
            return;
        }

        self.running = YES;
        self.statusMessage = @"System Audio STFT Active";
        [self startAnalysisTimer];
        return;
    }
#endif
    self.running = NO;
    self.statusMessage = @"System Audio capture requires macOS 14.2 or later";
}

#if XRG_HAS_COREAUDIO_TAP
- (void)stopSystemAudioTap {
    if (@available(macOS 14.2, *)) {
        if (self.aggregateDeviceID != kAudioObjectUnknown && self.ioProcID != NULL) {
            AudioDeviceStop(self.aggregateDeviceID, self.ioProcID);
            AudioDeviceDestroyIOProcID(self.aggregateDeviceID, self.ioProcID);
            self.ioProcID = NULL;
        }
        if (self.aggregateDeviceID != kAudioObjectUnknown) {
            AudioHardwareDestroyAggregateDevice(self.aggregateDeviceID);
            self.aggregateDeviceID = kAudioObjectUnknown;
        }
        if (self.processTapID != kAudioObjectUnknown) {
            AudioHardwareDestroyProcessTap(self.processTapID);
            self.processTapID = kAudioObjectUnknown;
        }
    }
}
#endif

@end
