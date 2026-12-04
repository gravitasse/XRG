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
//  XRGTelemetrySnapshot.m
//

#import "XRGTelemetrySnapshot.h"
#import "XRGSettings.h"
#import <math.h>

static double XRGClamp01(double v) {
    if (!isfinite(v)) return 0.0;
    if (v < 0.0) return 0.0;
    if (v > 1.0) return 1.0;
    return v;
}

static NSDictionary *XRGSerializeColor(NSColor *color, CGFloat alphaOverride) {
    NSColor *srgb = [color colorUsingColorSpace:[NSColorSpace sRGBColorSpace]];
    if (!srgb) srgb = [NSColor colorWithSRGBRed:0.5 green:0.5 blue:0.5 alpha:1.0];
    CGFloat r = srgb.redComponent;
    CGFloat g = srgb.greenComponent;
    CGFloat b = srgb.blueComponent;
    CGFloat a = (alphaOverride >= 0.0) ? MIN(1.0, MAX(0.0, alphaOverride)) : srgb.alphaComponent;
    NSString *hex = [NSString stringWithFormat:@"#%02X%02X%02X",
                     (unsigned int)llround(r * 255.0),
                     (unsigned int)llround(g * 255.0),
                     (unsigned int)llround(b * 255.0)];
    return @{
        @"hex": hex,
        @"rgba": @[@(r), @(g), @(b), @(a)],
    };
}

@implementation XRGTelemetrySnapshot

- (instancetype)init {
    self = [super init];
    if (self) {
        _schemaVersion = 1;
        _timestamp = [[NSDate date] timeIntervalSince1970];
        _hostModel = @"Mac";
        _hostname = @"localhost";
        _cpuCores = @[];
        _cpuHistory = @[];
        _gpus = @[];
        _memory = @{};
        _disk = @{};
        _network = @{};
        _thermalSensors = @[];
        _fans = @[];
        _battery = @{@"present": @NO};
        _processes = @[];
    }
    return self;
}

- (NSDictionary *)JSONDictionary {
    NSMutableDictionary *dict = [NSMutableDictionary dictionary];
    dict[@"schemaVersion"] = @(self.schemaVersion);
    dict[@"timestamp"] = @(self.timestamp);
    dict[@"host"] = @{
        @"model": self.hostModel ?: @"Mac",
        @"hostname": self.hostname ?: @"localhost",
        @"uptimeSeconds": @(self.uptimeSeconds),
        @"loadAverage": @(self.loadAverage),
    };
    dict[@"cpu"] = @{
        @"coreCount": @(self.cpuCores.count),
        @"average": @(self.cpuAverage),
        @"cores": self.cpuCores ?: @[],
        @"history": self.cpuHistory ?: @[],
    };
    dict[@"gpus"] = self.gpus ?: @[];
    dict[@"memory"] = self.memory ?: @{};
    dict[@"disk"] = self.disk ?: @{};
    dict[@"network"] = self.network ?: @{};
    dict[@"thermal"] = @{
        @"sensors": self.thermalSensors ?: @[],
        @"fans": self.fans ?: @[],
    };
    dict[@"battery"] = self.battery ?: @{@"present": @NO};
    dict[@"processes"] = self.processes ?: @[];
    if (self.audioStatus) {
        dict[@"audioStatus"] = self.audioStatus;
    } else {
        dict[@"audioStatus"] = [NSNull null];
    }
    return dict;
}

+ (NSDictionary *)themeDictionaryFromSettings:(XRGSettings *)settings
                                       isDark:(BOOL)isDark
                                    themeName:(nullable NSString *)themeName {
    if (!settings) return @{};
    return @{
        @"themeName": themeName.length ? themeName : @"Custom",
        @"isDark": @(isDark),
        @"modernGraphs": @(settings.modernGraphs),
        @"background": XRGSerializeColor(settings.backgroundColor ?: [NSColor blackColor], settings.backgroundTransparency),
        @"graphBG": XRGSerializeColor(settings.graphBGColor ?: [NSColor blackColor], settings.graphBGTransparency),
        @"fg1": XRGSerializeColor(settings.graphFG1Color ?: [NSColor cyanColor], settings.graphFG1Transparency),
        @"fg2": XRGSerializeColor(settings.graphFG2Color ?: [NSColor magentaColor], settings.graphFG2Transparency),
        @"fg3": XRGSerializeColor(settings.graphFG3Color ?: [NSColor yellowColor], settings.graphFG3Transparency),
        @"border": XRGSerializeColor(settings.borderColor ?: [NSColor grayColor], settings.borderTransparency),
        @"text": XRGSerializeColor(settings.textColor ?: [NSColor whiteColor], settings.textTransparency),
    };
}

+ (void)computeTelemetryWaterfallRowForSource:(XRG3DWaterfallSource)source
                                     snapshot:(XRGTelemetrySnapshot *)snapshot
                                      outBins:(float *)outBins
                                     binCount:(NSUInteger)binCount {
    if (!outBins || binCount == 0) return;
    memset(outBins, 0, sizeof(float) * binCount);
    if (!snapshot) return;

    if (source == XRG3DWaterfallSourceCPUCores) {
        NSArray<NSDictionary *> *cores = snapshot.cpuCores;
        if (cores.count == 0) return;
        for (NSUInteger i = 0; i < binCount; i++) {
            double pos = (cores.count == 1) ? 0.0 : ((double)i / (double)(binCount - 1)) * (double)(cores.count - 1);
            NSUInteger idx0 = (NSUInteger)floor(pos);
            NSUInteger idx1 = MIN(idx0 + 1, cores.count - 1);
            double frac = pos - (double)idx0;
            double v0 = [cores[idx0][@"fast"] doubleValue] / 100.0;
            double v1 = [cores[idx1][@"fast"] doubleValue] / 100.0;
            outBins[i] = (float)XRGClamp01(v0 * (1.0 - frac) + v1 * frac);
        }
        return;
    }

    if (source == XRG3DWaterfallSourceThermals) {
        NSArray<NSDictionary *> *sensors = snapshot.thermalSensors;
        if (sensors.count == 0) return;
        for (NSUInteger i = 0; i < binCount; i++) {
            double pos = (sensors.count == 1) ? 0.0 : ((double)i / (double)(binCount - 1)) * (double)(sensors.count - 1);
            NSUInteger idx0 = (NSUInteger)floor(pos);
            NSUInteger idx1 = MIN(idx0 + 1, sensors.count - 1);
            double frac = pos - (double)idx0;
            double t0 = ([sensors[idx0][@"value"] doubleValue] - 25.0) / 80.0;
            double t1 = ([sensors[idx1][@"value"] doubleValue] - 25.0) / 80.0;
            outBins[i] = (float)XRGClamp01(t0 * (1.0 - frac) + t1 * frac);
        }
        return;
    }

    // Default: XRG3DWaterfallSourceSystemSpectrum
    // Bands across binCount:
    // [0..35%] CPU cores | [35..50%] GPU | [50..65%] Memory | [65..78%] Disk | [78..90%] Network | [90..100%] Thermal
    double cpuRatio = XRGClamp01(snapshot.cpuAverage / 100.0);
    double gpuRatio = 0.0;
    double vramRatio = 0.0;
    if (snapshot.gpus.count > 0) {
        NSDictionary *g = snapshot.gpus[0];
        gpuRatio = XRGClamp01([g[@"utilization"] doubleValue] / 100.0);
        double tot = [g[@"totalVRAM"] doubleValue];
        if (tot > 0) vramRatio = XRGClamp01([g[@"usedVRAM"] doubleValue] / tot);
    }
    double memRatio = XRGClamp01([snapshot.memory[@"usedPercent"] doubleValue] / 100.0);
    double diskMax = MAX(1.0, [snapshot.disk[@"maxBps"] doubleValue]);
    double diskRatio = XRGClamp01(([snapshot.disk[@"readBps"] doubleValue] + [snapshot.disk[@"writeBps"] doubleValue]) / diskMax);
    double netMax = MAX(1.0, [snapshot.network[@"maxBps"] doubleValue]);
    double netRatio = XRGClamp01(([snapshot.network[@"rxBps"] doubleValue] + [snapshot.network[@"txBps"] doubleValue]) / netMax);

    double tempMax = 0.0;
    for (NSDictionary *s in snapshot.thermalSensors) {
        double norm = XRGClamp01(([s[@"value"] doubleValue] - 25.0) / 80.0);
        if (norm > tempMax) tempMax = norm;
    }

    NSArray<NSDictionary *> *cores = snapshot.cpuCores;
    for (NSUInteger i = 0; i < binCount; i++) {
        double u = (double)i / (double)(binCount > 1 ? binCount - 1 : 1);
        double val = 0.0;
        if (u < 0.35) {
            if (cores.count > 0) {
                double cu = (u / 0.35) * (double)(cores.count - 1);
                NSUInteger c0 = (NSUInteger)floor(cu);
                NSUInteger c1 = MIN(c0 + 1, cores.count - 1);
                double f = cu - (double)c0;
                double v0 = [cores[c0][@"fast"] doubleValue] / 100.0;
                double v1 = [cores[c1][@"fast"] doubleValue] / 100.0;
                val = v0 * (1.0 - f) + v1 * f;
            } else {
                val = cpuRatio;
            }
        } else if (u < 0.50) {
            double t = (u - 0.35) / 0.15;
            val = gpuRatio * (1.0 - t) + vramRatio * t;
        } else if (u < 0.65) {
            val = memRatio;
        } else if (u < 0.78) {
            val = diskRatio;
        } else if (u < 0.90) {
            val = netRatio;
        } else {
            val = tempMax;
        }
        outBins[i] = (float)XRGClamp01(val);
    }
}

@end
