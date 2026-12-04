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
//  XRGTelemetrySnapshot.h
//

#import <Cocoa/Cocoa.h>
#import "XRG3DRendererProtocol.h"

NS_ASSUME_NONNULL_BEGIN

@class XRGSettings;

@interface XRGTelemetrySnapshot : NSObject

@property (nonatomic) NSInteger schemaVersion;
@property (nonatomic) NSTimeInterval timestamp;

@property (nonatomic, copy) NSString *hostModel;
@property (nonatomic, copy) NSString *hostname;
@property (nonatomic) NSTimeInterval uptimeSeconds;
@property (nonatomic) double loadAverage;

@property (nonatomic, copy) NSArray<NSDictionary *> *cpuCores;
@property (nonatomic) double cpuAverage;
@property (nonatomic, copy) NSArray<NSNumber *> *cpuHistory;

@property (nonatomic, copy) NSArray<NSDictionary *> *gpus;

@property (nonatomic, copy) NSDictionary *memory;
@property (nonatomic, copy) NSDictionary *disk;
@property (nonatomic, copy) NSDictionary *network;

@property (nonatomic, copy) NSArray<NSDictionary *> *thermalSensors;
@property (nonatomic, copy) NSArray<NSDictionary *> *fans;
@property (nonatomic, copy) NSDictionary *battery;
@property (nonatomic, copy) NSArray<NSDictionary *> *processes;

@property (nonatomic, copy, nullable) NSString *audioStatus;

- (NSDictionary *)JSONDictionary;

/// Exports active theme colors (sRGB hex + RGBA arrays) for both 3D engines.
+ (NSDictionary *)themeDictionaryFromSettings:(XRGSettings *)settings
                                       isDark:(BOOL)isDark
                                    themeName:(nullable NSString *)themeName;

/// Computes a 128-bin normalized [0, 1] waterfall row from live telemetry for non-audio sources.
+ (void)computeTelemetryWaterfallRowForSource:(XRG3DWaterfallSource)source
                                     snapshot:(XRGTelemetrySnapshot *)snapshot
                                      outBins:(float *)outBins
                                     binCount:(NSUInteger)binCount;

@end

NS_ASSUME_NONNULL_END
