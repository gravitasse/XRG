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
//  XRGStatusItemController.m
//

#import "XRGLoginItem.h"
#import "XRGStatusItemController.h"
#import "XRGUpdateChecker.h"
#import "definitions.h"
#import "XRGCompat.h"
#import "XRGThemes.h"
#import "XRGSettings.h"
#import "XRGGraphWindow.h"
#import "XRGGenericView.h"
#import "XRGAppDelegate.h"
#import "XRGCommon.h"
#import "XRG3DWindowController.h"
#import <mach/mach.h>
#import <sys/sysctl.h>

static const NSInteger XRGStatusHistoryCount = 30;
static const CGFloat XRGStatusGraphWidth = 34.0;
static const CGFloat XRGStatusBarWidth = 4.0;
static const CGFloat XRGStatusImageHeight = 16.0;

@interface XRGStatusItemController ()
@property (weak) XRGSettings *settings;
@property (weak) XRGGraphWindow *graphWindow;
@property (nullable) NSStatusItem *statusItem;
@property (nullable) NSTimer *timer;
@property NSMutableArray<NSNumber *> *cpuHistory;
@property double memoryFraction;
@property UInt64 memoryUsedBytes;
@property UInt64 memoryTotalBytes;
@end

@implementation XRGStatusItemController {
    host_cpu_load_info_data_t _previousLoad;
    BOOL _havePreviousLoad;
}

- (instancetype)initWithSettings:(XRGSettings *)settings graphWindow:(XRGGraphWindow *)graphWindow {
    self = [super init];
    if (self) {
        _settings = settings;
        _graphWindow = graphWindow;
        _cpuHistory = [NSMutableArray arrayWithCapacity:XRGStatusHistoryCount];
        _havePreviousLoad = NO;

        size_t size = sizeof(_memoryTotalBytes);
        UInt64 memsize = 0;
        if (sysctlbyname("hw.memsize", &memsize, &size, NULL, 0) == 0) {
            _memoryTotalBytes = memsize;
        }
    }
    return self;
}

- (void)dealloc {
    [self stop];
}

#pragma mark - Lifecycle

- (void)start {
    if (self.statusItem) return;

    self.statusItem = [[NSStatusBar systemStatusBar] statusItemWithLength:NSVariableStatusItemLength];
    self.statusItem.button.imagePosition = NSImageLeft;
    self.statusItem.button.toolTip = @"XRG";

    NSMenu *menu = [[NSMenu alloc] initWithTitle:@"XRG"];
    menu.delegate = self;
    self.statusItem.menu = menu;

    [self sample];
    [self refresh];

    __weak typeof(self) weakSelf = self;
    self.timer = [NSTimer timerWithTimeInterval:1.0 repeats:YES block:^(NSTimer *timer) {
        [weakSelf sample];
        [weakSelf refresh];
    }];
    self.timer.tolerance = 0.2;
    [[NSRunLoop mainRunLoop] addTimer:self.timer forMode:NSRunLoopCommonModes];
}

- (void)stop {
    [self.timer invalidate];
    self.timer = nil;

    if (self.statusItem) {
        [[NSStatusBar systemStatusBar] removeStatusItem:self.statusItem];
        self.statusItem = nil;
    }
}

#pragma mark - Sampling

- (void)sample {
    [self sampleCPU];
    [self sampleMemory];
}

- (void)sampleCPU {
    host_cpu_load_info_data_t load;
    mach_msg_type_number_t count = HOST_CPU_LOAD_INFO_COUNT;
    kern_return_t kr = host_statistics(mach_host_self(), HOST_CPU_LOAD_INFO, (host_info_t)&load, &count);
    if (kr != KERN_SUCCESS) {
        NSLog(@"[XRGStatusItemController] host_statistics(HOST_CPU_LOAD_INFO) failed: %d", kr);
        return;
    }

    if (_havePreviousLoad) {
        // Unsigned subtraction handles counter wraparound.
        uint32_t user   = load.cpu_ticks[CPU_STATE_USER]   - _previousLoad.cpu_ticks[CPU_STATE_USER];
        uint32_t system = load.cpu_ticks[CPU_STATE_SYSTEM] - _previousLoad.cpu_ticks[CPU_STATE_SYSTEM];
        uint32_t nice   = load.cpu_ticks[CPU_STATE_NICE]   - _previousLoad.cpu_ticks[CPU_STATE_NICE];
        uint32_t idle   = load.cpu_ticks[CPU_STATE_IDLE]   - _previousLoad.cpu_ticks[CPU_STATE_IDLE];
        double total = (double)user + system + nice + idle;
        double busy = total > 0 ? ((double)user + system + nice) / total : 0;

        [self.cpuHistory addObject:@(MIN(1.0, MAX(0.0, busy)))];
        while (self.cpuHistory.count > XRGStatusHistoryCount) {
            [self.cpuHistory removeObjectAtIndex:0];
        }
    }

    _previousLoad = load;
    _havePreviousLoad = YES;
}

- (void)sampleMemory {
    if (self.memoryTotalBytes == 0) return;

    vm_statistics64_data_t vm;
    mach_msg_type_number_t count = HOST_VM_INFO64_COUNT;
    kern_return_t kr = host_statistics64(mach_host_self(), HOST_VM_INFO64, (host_info64_t)&vm, &count);
    if (kr != KERN_SUCCESS) {
        NSLog(@"[XRGStatusItemController] host_statistics64(HOST_VM_INFO64) failed: %d", kr);
        return;
    }

    vm_size_t pageSize = 0;
    if (host_page_size(mach_host_self(), &pageSize) != KERN_SUCCESS || pageSize == 0) {
        pageSize = vm_kernel_page_size;
    }

    // "Used" the way Activity Monitor counts it: app memory + wired + compressed.
    UInt64 appPages = vm.internal_page_count > vm.purgeable_count ? vm.internal_page_count - vm.purgeable_count : 0;
    UInt64 used = (appPages + vm.wire_count + vm.compressor_page_count) * (UInt64)pageSize;

    self.memoryUsedBytes = MIN(used, self.memoryTotalBytes);
    self.memoryFraction = (double)self.memoryUsedBytes / (double)self.memoryTotalBytes;
}

- (double)currentCPU {
    return self.cpuHistory.lastObject ? self.cpuHistory.lastObject.doubleValue : 0;
}

#pragma mark - Drawing

- (NSColor *)opaque:(NSColor *)color fallback:(NSColor *)fallback {
    NSColor *c = color ?: fallback;
    return [c colorWithAlphaComponent:1.0];
}

- (void)refresh {
    if (!self.statusItem) return;

    NSColor *windowCPUColor = [self opaque:self.settings.graphFG1Color fallback:[NSColor systemTealColor]];
    NSColor *windowMemColor = [self opaque:self.settings.graphFG2Color fallback:[NSColor systemPinkColor]];
    NSString *themeName = [[NSUserDefaults standardUserDefaults] stringForKey:XRG_themeName];
    NSArray<NSNumber *> *history = [self.cpuHistory copy];
    double memory = self.memoryFraction;

    NSSize size = NSMakeSize(XRGStatusGraphWidth + 3 + XRGStatusBarWidth, XRGStatusImageHeight);
    NSImage *image = [NSImage imageWithSize:size flipped:NO drawingHandler:^BOOL(NSRect dstRect) {
        // The menu bar follows macOS, not XRG's appearance setting, so a built-in theme uses the palette
        // that suits the menu bar it is drawn in.  (The handler runs again whenever that changes.)
        NSColor *cpuColor = windowCPUColor, *memColor = windowMemColor;
        if (themeName.length > 0) {
            BOOL menuBarIsDark = YES;
            if (@available(macOS 11.0, *)) {
                NSAppearanceName best = [[NSAppearance currentDrawingAppearance] bestMatchFromAppearancesWithNames:@[NSAppearanceNameAqua, NSAppearanceNameDarkAqua]];
                menuBarIsDark = [best isEqualToString:NSAppearanceNameDarkAqua];
            }
            NSDictionary *palette = [XRGThemes xtfDictionaryForThemeNamed:themeName dark:menuBarIsDark];
            cpuColor = [XRGCompat colorFromData:palette[XRG_graphFG1Color]] ?: cpuColor;
            memColor = [XRGCompat colorFromData:palette[XRG_graphFG2Color]] ?: memColor;
        }

        NSRect graphRect = NSMakeRect(0, 1, XRGStatusGraphWidth, XRGStatusImageHeight - 2);

        // Track behind the sparkline.
        [[[NSColor labelColor] colorWithAlphaComponent:0.12] set];
        [[NSBezierPath bezierPathWithRoundedRect:graphRect xRadius:3 yRadius:3] fill];

        if (history.count >= 2) {
            CGFloat dx = graphRect.size.width / (XRGStatusHistoryCount - 1);
            CGFloat x = NSMaxX(graphRect) - dx * (history.count - 1);

            NSBezierPath *line = [NSBezierPath bezierPath];
            NSBezierPath *area = [NSBezierPath bezierPath];
            [area moveToPoint:NSMakePoint(x, NSMinY(graphRect))];
            for (NSUInteger i = 0; i < history.count; i++) {
                NSPoint p = NSMakePoint(x + dx * i, NSMinY(graphRect) + history[i].doubleValue * graphRect.size.height);
                if (i == 0) [line moveToPoint:p]; else [line lineToPoint:p];
                [area lineToPoint:p];
            }
            [area lineToPoint:NSMakePoint(NSMaxX(graphRect), NSMinY(graphRect))];
            [area closePath];

            [NSGraphicsContext saveGraphicsState];
            [[NSBezierPath bezierPathWithRoundedRect:graphRect xRadius:3 yRadius:3] addClip];
            NSGradient *gradient = [[NSGradient alloc] initWithStartingColor:[cpuColor colorWithAlphaComponent:0.15]
                                                                 endingColor:[cpuColor colorWithAlphaComponent:0.75]];
            [gradient drawInBezierPath:area angle:90];
            line.lineWidth = 1.25;
            line.lineJoinStyle = NSLineJoinStyleRound;
            [[XRGGenericView color:cpuColor shiftedBy:0.2] set];
            [line stroke];
            [NSGraphicsContext restoreGraphicsState];
        }

        // Memory gauge.
        NSRect barTrack = NSMakeRect(XRGStatusGraphWidth + 3, 1, XRGStatusBarWidth, XRGStatusImageHeight - 2);
        [[[NSColor labelColor] colorWithAlphaComponent:0.12] set];
        [[NSBezierPath bezierPathWithRoundedRect:barTrack xRadius:1.5 yRadius:1.5] fill];
        NSRect barFill = barTrack;
        barFill.size.height = MAX(1.0, barTrack.size.height * MIN(1.0, MAX(0.0, memory)));
        [memColor set];
        [[NSBezierPath bezierPathWithRoundedRect:barFill xRadius:1.5 yRadius:1.5] fill];

        return YES;
    }];

    self.statusItem.button.image = image;

    NSFont *font = [NSFont monospacedDigitSystemFontOfSize:[NSFont smallSystemFontSize] weight:NSFontWeightMedium];
    self.statusItem.button.attributedTitle = [[NSAttributedString alloc] initWithString:[NSString stringWithFormat:@" %3.0f%%", [self currentCPU] * 100.0]
                                                                             attributes:@{NSFontAttributeName: font}];
    self.statusItem.button.toolTip = [NSString stringWithFormat:@"XRG — CPU %.0f%%, memory %.0f%% used", [self currentCPU] * 100.0, memory * 100.0];
}

#pragma mark - Menu

- (void)menuNeedsUpdate:(NSMenu *)menu {
    [menu removeAllItems];

    NSMenuItem *item = [[NSMenuItem alloc] initWithTitle:[NSString stringWithFormat:@"CPU: %.0f%%", [self currentCPU] * 100.0] action:nil keyEquivalent:@""];
    item.enabled = NO;
    [menu addItem:item];

    item = [[NSMenuItem alloc] initWithTitle:[NSString stringWithFormat:@"Memory: %@ of %@ used (%.0f%%)",
                                              [XRGCommon formattedStringForBytes:self.memoryUsedBytes],
                                              [XRGCommon formattedStringForBytes:self.memoryTotalBytes],
                                              self.memoryFraction * 100.0]
                                      action:nil keyEquivalent:@""];
    item.enabled = NO;
    [menu addItem:item];

    [menu addItem:[NSMenuItem separatorItem]];

    item = [[NSMenuItem alloc] initWithTitle:@"Show XRG Window" action:@selector(showGraphWindow:) keyEquivalent:@""];
    item.target = self;
    [menu addItem:item];

    BOOL is3DOpen = [XRG3DWindowController sharedController].is3DOpen;
    item = [[NSMenuItem alloc] initWithTitle:(is3DOpen ? @"Close 3D Mode" : @"Open 3D Mode") action:@selector(toggle3DMode:) keyEquivalent:@"3"];
    item.target = self;
    [menu addItem:item];

    item = [[NSMenuItem alloc] initWithTitle:@"Check for Updates…" action:@selector(checkForUpdates:) keyEquivalent:@""];
    item.target = self;
    [menu addItem:item];

    item = [[NSMenuItem alloc] initWithTitle:@"Open at Login" action:@selector(toggleOpenAtLogin:) keyEquivalent:@""];
    item.target = self;
    item.state = [XRGLoginItem isOn] ? NSControlStateValueOn : NSControlStateValueOff;
    [menu addItem:item];

    item = [[NSMenuItem alloc] initWithTitle:@"Preferences…" action:@selector(openPreferences:) keyEquivalent:@","];
    item.target = self;
    [menu addItem:item];

    NSMenu *modeMenu = [[NSMenu alloc] initWithTitle:@"Appearance"];
    NSArray *modes = @[@[@"Match System", @(XRGAppearanceModeSystem)], @[@"Light", @(XRGAppearanceModeLight)], @[@"Dark", @(XRGAppearanceModeDark)]];
    for (NSArray *mode in modes) {
        NSMenuItem *modeItem = [[NSMenuItem alloc] initWithTitle:mode[0] action:@selector(setAppearanceModeFromMenu:) keyEquivalent:@""];
        modeItem.target = self;
        modeItem.tag = [mode[1] integerValue];
        modeItem.state = (self.graphWindow.appearanceMode == modeItem.tag) ? NSControlStateValueOn : NSControlStateValueOff;
        [modeMenu addItem:modeItem];
    }
    item = [[NSMenuItem alloc] initWithTitle:@"Appearance" action:nil keyEquivalent:@""];
    item.submenu = modeMenu;
    [menu addItem:item];

    item = [[NSMenuItem alloc] initWithTitle:@"Hide Menu Bar Meter" action:@selector(hideMeter:) keyEquivalent:@""];
    item.target = self;
    [menu addItem:item];

    [menu addItem:[NSMenuItem separatorItem]];

    item = [[NSMenuItem alloc] initWithTitle:@"Quit XRG" action:@selector(terminate:) keyEquivalent:@"q"];
    item.target = NSApp;
    [menu addItem:item];
}

- (void)setAppearanceModeFromMenu:(NSMenuItem *)sender {
    [self.graphWindow setAppearanceMode:(XRGAppearanceMode)sender.tag];
}

- (void)showGraphWindow:(id)sender {
    [self.graphWindow orderFrontRegardless];
    if (self.graphWindow.minimized) {
        XRGBackgroundView *background = self.graphWindow.backgroundView;
        [background setClickedMinimized:NO];
        [background expandWindow];
    }
}

- (void)toggle3DMode:(id)sender {
    [[XRG3DWindowController sharedController] toggle3DMode];
}

- (void)checkForUpdates:(id)sender {
    [[XRGUpdateChecker sharedChecker] checkNow];
}

- (void)toggleOpenAtLogin:(id)sender {
    [XRGLoginItem toggleFromUserInterface];
}

- (void)openPreferences:(id)sender {
    [NSApp activateIgnoringOtherApps:YES];
    [(XRGAppDelegate *)[NSApp delegate] showPrefsWithPanel:@"General"];
}

- (void)hideMeter:(id)sender {
    // Hiding the meter releases this controller, so do it after the menu action has returned.
    XRGGraphWindow *graphWindow = self.graphWindow;
    dispatch_async(dispatch_get_main_queue(), ^{
        [graphWindow setShowMenuBarMeter:NO];
    });
}

@end
