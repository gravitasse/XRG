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
//  XRGAudioSpectrumMiner.h
//

#import <Foundation/Foundation.h>

NS_ASSUME_NONNULL_BEGIN

typedef NS_ENUM(NSInteger, XRGAudioSpectrumSource) {
    XRGAudioSpectrumSourceNone = 0,
    XRGAudioSpectrumSourceMic = 1,
    XRGAudioSpectrumSourceSystem = 2,
};

extern const NSUInteger XRGAudioSpectrumBinCount;

@interface XRGAudioSpectrumMiner : NSObject

@property (nonatomic, readonly) XRGAudioSpectrumSource activeSource;
@property (nonatomic, readonly, getter=isRunning) BOOL running;
@property (nonatomic, readonly, copy) NSString *statusMessage;
@property (nonatomic, readonly) double sampleRate;
@property (nonatomic, copy, nullable) void (^onSpectrumBins)(const float *bins, NSUInteger count);

/// Pure STFT helper: computes `binCount` log-spaced magnitude bins (20 Hz .. 20 kHz), normalized [0, 1].
+ (void)computeSpectrumFromPCM:(const float *)samples
                         count:(NSUInteger)count
                    sampleRate:(double)sampleRate
                       outBins:(float *)outBins
                      binCount:(NSUInteger)binCount;

- (void)startWithSource:(XRGAudioSpectrumSource)source;
- (void)stop;

/// Copies the most recently computed smoothed spectrum bins into `outBins`.
- (BOOL)copyLatestBins:(float *)outBins count:(NSUInteger)count;

@end

NS_ASSUME_NONNULL_END
