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
//  XRGTelemetryHub.m
//

#import "XRGTelemetryHub.h"
#import "XRGGraphWindow.h"
#import "XRGCPUMiner.h"
#import "XRGGPUMiner.h"
#import "XRGMemoryMiner.h"
#import "XRGNetMiner.h"
#import "XRGTemperatureMiner.h"
#import "XRGBatteryMiner.h"
#import "XRGProcessMiner.h"
#import "XRGSettings.h"
#import "definitions.h"
#import <math.h>

static const NSUInteger XRG3DHistoryCapacity = 120;

@interface XRGTelemetryHub ()
@property (nonatomic, weak, readwrite, nullable) XRGGraphWindow *graphWindow;
@property (nonatomic, strong) NSMutableArray<NSNumber *> *cpuHistoryBuf;
@property (nonatomic, strong) NSMutableArray<NSNumber *> *gpuHistoryBuf;
@property (nonatomic, strong) NSMutableArray<NSNumber *> *memHistoryBuf;
@property (nonatomic, strong) NSMutableArray<NSNumber *> *diskReadHistoryBuf;
@property (nonatomic, strong) NSMutableArray<NSNumber *> *diskWriteHistoryBuf;
@property (nonatomic, strong) NSMutableArray<NSNumber *> *netRxHistoryBuf;
@property (nonatomic, strong) NSMutableArray<NSNumber *> *netTxHistoryBuf;
@property (nonatomic, strong) NSMutableArray<NSNumber *> *tempHistoryBuf;

@property (nonatomic, strong) XRGProcessMiner *bgProcessMiner;
@property (nonatomic, strong) dispatch_queue_t processQueue;
@property (nonatomic, copy) NSArray<NSDictionary *> *cachedProcesses;
@property (nonatomic) NSTimeInterval lastProcessPollTime;
@property (nonatomic) BOOL processPollInFlight;
@end

@implementation XRGTelemetryHub

- (instancetype)initWithGraphWindow:(nullable XRGGraphWindow *)graphWindow {
    self = [super init];
    if (self) {
        _graphWindow = graphWindow;
        _cpuHistoryBuf = [NSMutableArray arrayWithCapacity:XRG3DHistoryCapacity];
        _gpuHistoryBuf = [NSMutableArray arrayWithCapacity:XRG3DHistoryCapacity];
        _memHistoryBuf = [NSMutableArray arrayWithCapacity:XRG3DHistoryCapacity];
        _diskReadHistoryBuf = [NSMutableArray arrayWithCapacity:XRG3DHistoryCapacity];
        _diskWriteHistoryBuf = [NSMutableArray arrayWithCapacity:XRG3DHistoryCapacity];
        _netRxHistoryBuf = [NSMutableArray arrayWithCapacity:XRG3DHistoryCapacity];
        _netTxHistoryBuf = [NSMutableArray arrayWithCapacity:XRG3DHistoryCapacity];
        _tempHistoryBuf = [NSMutableArray arrayWithCapacity:XRG3DHistoryCapacity];

        _bgProcessMiner = [[XRGProcessMiner alloc] init];
        _processQueue = dispatch_queue_create("com.xrg.telemetry.process", DISPATCH_QUEUE_SERIAL);
        _cachedProcesses = @[];
    }
    return self;
}

- (void)appendHistoryValue:(double)value toBuffer:(NSMutableArray<NSNumber *> *)buffer {
    double safe = isfinite(value) ? value : 0.0;
    [buffer addObject:@(safe)];
    if (buffer.count > XRG3DHistoryCapacity) {
        [buffer removeObjectAtIndex:0];
    }
}

- (void)refreshProcessesIfNeeded {
    NSTimeInterval now = [NSDate timeIntervalSinceReferenceDate];
    if (self.processPollInFlight || (now - self.lastProcessPollTime) < 3.0) return;

    self.processPollInFlight = YES;
    self.lastProcessPollTime = now;
    XRGProcessMiner *miner = self.bgProcessMiner;
    __weak typeof(self) weakSelf = self;
    dispatch_async(self.processQueue, ^{
        [miner graphUpdate:nil];
        NSArray *sorted = [miner processesSortedByCPUUsage];
        NSMutableArray<NSDictionary *> *top = [NSMutableArray arrayWithCapacity:8];
        NSUInteger limit = MIN((NSUInteger)8, sorted.count);
        for (NSUInteger i = 0; i < limit; i++) {
            NSDictionary *p = sorted[i];
            NSString *cmd = p[XRGProcessCommand] ?: @"";
            NSString *name = [cmd lastPathComponent] ?: cmd;
            [top addObject:@{
                @"pid": p[XRGProcessID] ?: @(0),
                @"command": name,
                @"cpu": p[XRGProcessPercentCPU] ?: @(0),
                @"rssKB": p[XRGProcessResidentMemorySize] ?: @(0),
            }];
        }
        dispatch_async(dispatch_get_main_queue(), ^{
            __strong typeof(weakSelf) strongSelf = weakSelf;
            if (!strongSelf) return;
            strongSelf.cachedProcesses = top;
            strongSelf.processPollInFlight = NO;
        });
    });
}

- (XRGTelemetrySnapshot *)captureSnapshot {
    XRGTelemetrySnapshot *snap = [[XRGTelemetrySnapshot alloc] init];
    XRGGraphWindow *win = self.graphWindow;

    snap.hostModel = [XRGCPUMiner systemModelIdentifier] ?: @"Mac";
    NSString *host = win.backgroundView ? [win.backgroundView hostname] : nil;
    snap.hostname = host.length ? host : [[NSProcessInfo processInfo] hostName];

    // CPU
    XRGCPUMiner *cpuMiner = win.cpuView.CPUMiner;
    if (cpuMiner) {
        snap.uptimeSeconds = (NSTimeInterval)cpuMiner.uptimeDays * 86400.0 +
                             (NSTimeInterval)cpuMiner.uptimeHours * 3600.0 +
                             (NSTimeInterval)cpuMiner.uptimeMinutes * 60.0 +
                             (NSTimeInterval)cpuMiner.uptimeSeconds;
        snap.loadAverage = (cpuMiner.currentLoadAverage >= 0) ? cpuMiner.currentLoadAverage : 0.0;

        NSInteger nCPUs = cpuMiner.numberOfCPUs;
        NSMutableArray<NSDictionary *> *cores = [NSMutableArray arrayWithCapacity:(NSUInteger)MAX(0, nCPUs)];
        double sumTotal = 0.0;
        for (NSInteger i = 0; i < nCPUs; i++) {
            double u = [cpuMiner immediateUserForCPU:i];
            double s = [cpuMiner immediateSystemForCPU:i];
            double ni = [cpuMiner immediateNiceForCPU:i];
            double t = [cpuMiner immediateTotalForCPU:i];
            double fast = cpuMiner.fastValues ? (double)cpuMiner.fastValues[i] : t;
            sumTotal += t;
            [cores addObject:@{
                @"index": @(i),
                @"user": @(u),
                @"system": @(s),
                @"nice": @(ni),
                @"total": @(t),
                @"fast": @(fast),
            }];
        }
        snap.cpuCores = cores;
        snap.cpuAverage = (nCPUs > 0) ? (sumTotal / (double)nCPUs) : 0.0;
    }
    [self appendHistoryValue:snap.cpuAverage toBuffer:self.cpuHistoryBuf];
    snap.cpuHistory = [self.cpuHistoryBuf copy];

    // GPU
    XRGGPUMiner *gpuMiner = win.gpuView.graphicsMiner;
    NSMutableArray<NSDictionary *> *gpus = [NSMutableArray array];
    double primaryGpuUtil = 0.0;
    if (gpuMiner && gpuMiner.numberOfGPUs > 0) {
        for (NSInteger i = 0; i < gpuMiner.numberOfGPUs; i++) {
            double util = (i < (NSInteger)gpuMiner.utilizationDataSets.count) ? [(XRGDataSet *)gpuMiner.utilizationDataSets[i] currentValue] : 0.0;
            double totalVRAM = (i < (NSInteger)gpuMiner.totalVRAMDataSets.count) ? [(XRGDataSet *)gpuMiner.totalVRAMDataSets[i] currentValue] : 0.0;
            double freeVRAM = (i < (NSInteger)gpuMiner.freeVRAMDataSets.count) ? [(XRGDataSet *)gpuMiner.freeVRAMDataSets[i] currentValue] : 0.0;
            double usedVRAM = MAX(0.0, totalVRAM - freeVRAM);
            double cpuWait = (i < (NSInteger)gpuMiner.cpuWaitDataSets.count) ? [(XRGDataSet *)gpuMiner.cpuWaitDataSets[i] currentValue] : 0.0;
            NSString *vendor = (i < (NSInteger)gpuMiner.vendorNames.count) ? gpuMiner.vendorNames[i] : @"GPU";
            if (i == 0) primaryGpuUtil = util;
            [gpus addObject:@{
                @"index": @(i),
                @"vendor": vendor ?: @"GPU",
                @"utilization": @(util),
                @"usedVRAM": @(usedVRAM),
                @"totalVRAM": @(totalVRAM),
                @"cpuWaitNs": @(cpuWait),
            }];
        }
    }
    [self appendHistoryValue:primaryGpuUtil toBuffer:self.gpuHistoryBuf];
    if (gpus.count > 0) {
        NSMutableDictionary *g0 = [gpus[0] mutableCopy];
        g0[@"history"] = [self.gpuHistoryBuf copy];
        gpus[0] = g0;
    }
    snap.gpus = gpus;

    // Memory
    XRGMemoryMiner *memMiner = win.memoryView.memoryMiner;
    UInt64 physMem = [[NSProcessInfo processInfo] physicalMemory];
    if (memMiner) {
        UInt64 wired = [memMiner wiredBytes];
        UInt64 active = [memMiner activeBytes];
        UInt64 inactive = [memMiner inactiveBytes];
        UInt64 freeBytes = [memMiner freeBytes];
        UInt64 usedNonFree = wired + active + inactive;
        double usedPct = (physMem > 0) ? MIN(100.0, (double)(wired + active) / (double)physMem * 100.0) : 0.0;
        [self appendHistoryValue:usedPct toBuffer:self.memHistoryBuf];
        snap.memory = @{
            @"physicalTotal": @(physMem),
            @"wired": @(wired),
            @"active": @(active),
            @"inactive": @(inactive),
            @"free": @(freeBytes),
            @"used": @(usedNonFree),
            @"usedPercent": @(usedPct),
            @"usedSwap": @(memMiner.usedSwap),
            @"totalSwap": @(memMiner.totalSwap),
            @"recentFaults": @([memMiner recentFaults]),
            @"recentPageIns": @([memMiner recentPageIns]),
            @"recentPageOuts": @([memMiner recentPageOuts]),
            @"history": [self.memHistoryBuf copy],
        };
    } else {
        snap.memory = @{ @"physicalTotal": @(physMem), @"history": @[] };
    }

    // Disk
    XRGDiskView *diskView = win.diskView;
    if (diskView) {
        UInt64 r = diskView.currentReadBytesPerSec;
        UInt64 w = diskView.currentWriteBytesPerSec;
        UInt64 m = MAX((UInt64)1024 * 1024, diskView.maxDiskBytesPerSec);
        [self appendHistoryValue:(double)r toBuffer:self.diskReadHistoryBuf];
        [self appendHistoryValue:(double)w toBuffer:self.diskWriteHistoryBuf];
        snap.disk = @{
            @"readBps": @(r),
            @"writeBps": @(w),
            @"maxBps": @(m),
            @"readHistory": [self.diskReadHistoryBuf copy],
            @"writeHistory": [self.diskWriteHistoryBuf copy],
        };
    } else {
        snap.disk = @{ @"readBps": @(0), @"writeBps": @(0), @"maxBps": @(1048576), @"readHistory": @[], @"writeHistory": @[] };
    }

    // Network
    XRGNetMiner *netMiner = win.netView.miner;
    if (netMiner) {
        CGFloat rx = [netMiner currentRX];
        CGFloat tx = [netMiner currentTX];
        CGFloat maxBw = MAX((CGFloat)1024.0, [netMiner maxBandwidth]);
        [self appendHistoryValue:(double)rx toBuffer:self.netRxHistoryBuf];
        [self appendHistoryValue:(double)tx toBuffer:self.netTxHistoryBuf];
        snap.network = @{
            @"rxBps": @(rx),
            @"txBps": @(tx),
            @"maxBps": @(maxBw),
            @"interfaceName": netMiner.monitorNetworkInterface ?: @"All",
            @"rxHistory": [self.netRxHistoryBuf copy],
            @"txHistory": [self.netTxHistoryBuf copy],
        };
    } else {
        snap.network = @{ @"rxBps": @(0), @"txBps": @(0), @"maxBps": @(1024), @"interfaceName": @"All", @"rxHistory": @[], @"txHistory": @[] };
    }

    // Thermals & Fans
    XRGTemperatureMiner *tempMiner = [XRGTemperatureMiner shared];
    NSArray<NSString *> *locKeys = [tempMiner locationKeysIncludingUnknown:[XRGTemperatureView showUnknownSensors]];
    NSMutableArray<NSDictionary *> *sensors = [NSMutableArray array];
    double maxTempC = 0.0;
    for (NSString *key in locKeys) {
        XRGSensorData *s = [tempMiner sensorForLocation:key];
        if (!s || s.currentValue <= 0.001) continue;
        if ([tempMiner isFanSensor:s]) continue;
        if (s.currentValue > maxTempC && s.currentValue <= 150.0) {
            maxTempC = s.currentValue;
        }
        [sensors addObject:@{
            @"key": s.key ?: key,
            @"label": [s label] ?: key,
            @"value": @(s.currentValue),
            @"units": s.units ?: @"°C",
        }];
        if (sensors.count >= 24) break;
    }
    [self appendHistoryValue:maxTempC toBuffer:self.tempHistoryBuf];
    snap.thermalSensors = sensors;

    NSArray<XRGFan *> *fanList = [tempMiner fanValues];
    NSMutableArray<NSDictionary *> *fans = [NSMutableArray arrayWithCapacity:fanList.count];
    for (XRGFan *fan in fanList) {
        [fans addObject:@{
            @"name": fan.name ?: (fan.key ?: @"Fan"),
            @"actualRPM": @(fan.actualSpeed),
            @"targetRPM": @(fan.targetSpeed),
            @"minRPM": @(fan.minimumSpeed),
            @"maxRPM": @(fan.maximumSpeed),
        }];
    }
    snap.fans = fans;

    // Battery
    XRGBatteryMiner *batMiner = win.batteryView.batteryMiner;
    if (batMiner && batMiner.batteries.count > 0 && [batMiner batteryStatus] != XRGBatteryStatusNoBattery) {
        XRGBatteryInfo *first = batMiner.batteries.firstObject;
        snap.battery = @{
            @"present": @YES,
            @"percent": @([batMiner chargePercent]),
            @"status": @([batMiner batteryStatus]),
            @"isCharging": @(first.isCharging),
            @"isPluggedIn": @(first.isPluggedIn),
            @"isFullyCharged": @(first.isFullyCharged),
            @"chargeWatts": @([batMiner.chargeWatts currentValue]),
            @"dischargeWatts": @([batMiner.dischargeWatts currentValue]),
            @"minutesRemaining": @([batMiner minutesRemaining]),
        };
    } else {
        snap.battery = @{ @"present": @NO };
    }

    [self refreshProcessesIfNeeded];
    snap.processes = self.cachedProcesses;

    return snap;
}

- (NSArray<NSNumber *> *)captureFastCPUValues {
    XRGCPUMiner *cpuMiner = self.graphWindow.cpuView.CPUMiner;
    if (!cpuMiner || !cpuMiner.fastValues || cpuMiner.numberOfCPUs <= 0) return @[];
    NSMutableArray<NSNumber *> *arr = [NSMutableArray arrayWithCapacity:(NSUInteger)cpuMiner.numberOfCPUs];
    for (NSInteger i = 0; i < cpuMiner.numberOfCPUs; i++) {
        [arr addObject:@(cpuMiner.fastValues[i])];
    }
    return arr;
}

- (NSDictionary *)currentThemeDictionary {
    XRGGraphWindow *win = self.graphWindow;
    if (!win) return @{};
    NSString *themeName = [[NSUserDefaults standardUserDefaults] stringForKey:XRG_themeName];
    return [XRGTelemetrySnapshot themeDictionaryFromSettings:win.appSettings
                                                      isDark:[win isDarkAppearance]
                                                   themeName:themeName];
}

@end
