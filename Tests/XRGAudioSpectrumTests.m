// Unit tests for XRGAudioSpectrumMiner STFT DSP pipeline.
#import <Foundation/Foundation.h>
#import <math.h>
#import "XRGAudioSpectrumMiner.h"

static int passes = 0, failures = 0;

static void check(BOOL cond, const char *what) {
    if (cond) passes++;
    else { failures++; fprintf(stderr, "FAIL: %s\n", what); }
}

static NSUInteger expectedLogBin(double freq, double sampleRate, NSUInteger binCount) {
    double minFreq = 20.0;
    double maxFreq = MIN(20000.0, sampleRate * 0.48);
    double t = log(freq / minFreq) / log(maxFreq / minFreq);
    NSInteger b = (NSInteger)floor(t * (double)binCount);
    if (b < 0) b = 0;
    if (b >= (NSInteger)binCount) b = (NSInteger)binCount - 1;
    return (NSUInteger)b;
}

static NSUInteger peakBinOf(const float *bins, NSUInteger count, float *outPeakVal) {
    NSUInteger best = 0;
    float bestVal = -1.0f;
    for (NSUInteger i = 0; i < count; i++) {
        if (bins[i] > bestVal) {
            bestVal = bins[i];
            best = i;
        }
    }
    if (outPeakVal) *outPeakVal = bestVal;
    return best;
}

int main(void) {
    @autoreleasepool {
        const NSUInteger nSamples = 2048;
        const double sampleRate = 48000.0;
        const NSUInteger binCount = 128;
        float pcm[2048];
        float bins[128];

        // 1. Silence yields all zeros
        memset(pcm, 0, sizeof(pcm));
        [XRGAudioSpectrumMiner computeSpectrumFromPCM:pcm count:nSamples sampleRate:sampleRate outBins:bins binCount:binCount];
        float silenceMax = 0.0f;
        for (NSUInteger i = 0; i < binCount; i++) {
            if (bins[i] > silenceMax) silenceMax = bins[i];
        }
        check(silenceMax == 0.0f, "silence produces zero spectrum bins");

        // 2. 440 Hz sine wave peaks near log-bin for 440 Hz
        for (NSUInteger i = 0; i < nSamples; i++) {
            pcm[i] = 0.8f * sinf((float)(2.0 * M_PI * 440.0 * (double)i / sampleRate));
        }
        [XRGAudioSpectrumMiner computeSpectrumFromPCM:pcm count:nSamples sampleRate:sampleRate outBins:bins binCount:binCount];
        float peak440Val = 0.0f;
        NSUInteger peak440 = peakBinOf(bins, binCount, &peak440Val);
        NSUInteger exp440 = expectedLogBin(440.0, sampleRate, binCount);
        check(peak440Val > 0.7f, "440 Hz sine produces strong peak");
        check(labs((long)peak440 - (long)exp440) <= 2, "440 Hz peak lands within +-2 bins");

        // 3. 2000 Hz sine wave peaks near log-bin for 2000 Hz
        for (NSUInteger i = 0; i < nSamples; i++) {
            pcm[i] = 0.8f * sinf((float)(2.0 * M_PI * 2000.0 * (double)i / sampleRate));
        }
        [XRGAudioSpectrumMiner computeSpectrumFromPCM:pcm count:nSamples sampleRate:sampleRate outBins:bins binCount:binCount];
        float peak2kVal = 0.0f;
        NSUInteger peak2k = peakBinOf(bins, binCount, &peak2kVal);
        NSUInteger exp2k = expectedLogBin(2000.0, sampleRate, binCount);
        check(peak2kVal > 0.7f, "2000 Hz sine produces strong peak");
        check(labs((long)peak2k - (long)exp2k) <= 2, "2000 Hz peak lands within +-2 bins");
        check(peak2k > peak440, "2000 Hz peak is higher bin than 440 Hz peak");

        // 4. All bins remain finite and clamped to [0, 1]
        BOOL allBounded = YES;
        for (NSUInteger i = 0; i < binCount; i++) {
            if (!isfinite(bins[i]) || bins[i] < 0.0f || bins[i] > 1.0f) {
                allBounded = NO;
                break;
            }
        }
        check(allBounded, "all output bins finite and within [0, 1]");
    }
    printf("%d passed, %d failed\n", passes, failures);
    return failures == 0 ? 0 : 1;
}
