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
//  XRG3DWindowController.m
//

#import "XRG3DWindowController.h"
#import "XRGGraphWindow.h"
#import "XRGAppDelegate.h"
#import "XRGTelemetryHub.h"
#import "XRGAudioSpectrumMiner.h"
#import "XRGWindowFrame.h"
#import "XRG3DWebView.h"
#import "XRG3DMetalView.h"
#import "definitions.h"

NSString * const XRG3DStateDidChangeNotification = @"XRG3DStateDidChangeNotification";

@interface XRG3DWindowController ()

@property (nonatomic, readwrite, getter=is3DOpen) BOOL threeDOpen;
@property (nonatomic, readwrite, copy) NSString *activeBackendName;

@property (nonatomic, strong, nullable) NSWindow *stageWindow;
@property (nonatomic, strong, nullable) id<XRG3DRendererView> rendererView;
@property (nonatomic, strong, nullable) XRGTelemetryHub *telemetryHub;
@property (nonatomic, strong, nullable) XRGAudioSpectrumMiner *audioMiner;
@property (nonatomic, strong, nullable) XRGTelemetrySnapshot *latestSnapshot;

@property (nonatomic) XRG3DEngineType activeEngine;
@property (nonatomic) XRG3DWindowBehavior activeWindowBehavior;
@property (nonatomic) BOOL hid2DWindow;
@property (nonatomic) BOOL replacedInPlace;
@property (nonatomic) NSRect saved2DFrame;
@property (nonatomic) NSSize saved2DMinSize;
@property (nonatomic) BOOL isPaused;

@end

@implementation XRG3DWindowController

+ (instancetype)sharedController {
    static XRG3DWindowController *shared;
    static dispatch_once_t onceToken;
    dispatch_once(&onceToken, ^{
        shared = [[XRG3DWindowController alloc] init];
    });
    return shared;
}

- (instancetype)init {
    self = [super init];
    if (self) {
        _activeBackendName = @"Inactive";
        _audioMiner = [[XRGAudioSpectrumMiner alloc] init];
        __weak typeof(self) weakSelf = self;
        _audioMiner.onSpectrumBins = ^(const float *bins, NSUInteger count) {
            __strong typeof(weakSelf) strongSelf = weakSelf;
            if (!strongSelf || !strongSelf.threeDOpen || strongSelf.isPaused) return;
            [strongSelf.rendererView applyWaterfallRow:bins count:count];
        };
    }
    return self;
}

- (void)dealloc {
    [[NSNotificationCenter defaultCenter] removeObserver:self];
}

- (BOOL)isReplacingInPlace {
    return self.replacedInPlace;
}

#pragma mark - Configuration Helpers

- (XRG3DEngineType)configuredEngine {
    NSInteger v = [[NSUserDefaults standardUserDefaults] integerForKey:XRG_3DEngine];
    return (v == XRG3DEngineMetal) ? XRG3DEngineMetal : XRG3DEngineThreeJS;
}

- (XRG3DWindowBehavior)configuredWindowBehavior {
    NSInteger v = [[NSUserDefaults standardUserDefaults] integerForKey:XRG_3DWindowBehavior];
    if (v == XRG3DWindowBehaviorHide2DWhileOpen) return XRG3DWindowBehaviorHide2DWhileOpen;
    if (v == XRG3DWindowBehaviorReplaceInPlace) return XRG3DWindowBehaviorReplaceInPlace;
    return XRG3DWindowBehaviorSeparateStage;
}

- (NSDictionary *)currentConfigurationDictionary {
    NSUserDefaults *defs = [NSUserDefaults standardUserDefaults];
    NSInteger fps = [defs integerForKey:XRG_3DTargetFPS];
    if (fps != 30 && fps != 60) fps = 60;
    float bloomStrength = [defs objectForKey:XRG_3DBloomStrength] ? [defs floatForKey:XRG_3DBloomStrength] : 0.75f;
    bloomStrength = fminf(2.0f, fmaxf(0.0f, bloomStrength));
    return @{
        @"engine": @([self configuredEngine]),
        @"sceneMode": @([defs integerForKey:XRG_3DSceneMode]),
        @"visualStyle": @([defs integerForKey:XRG_3DVisualStyle]),
        @"waterfallSource": @([defs integerForKey:XRG_3DWaterfallSource]),
        @"waterfallStyle": @([defs integerForKey:XRG_3DWaterfallStyle]),
        @"colormap": @([defs integerForKey:XRG_3DColormap]),
        @"targetFPS": @(fps),
        @"bloomEnabled": @([defs boolForKey:XRG_3DBloomEnabled]),
        @"bloomStrength": @(bloomStrength),
    };
}

- (BOOL)isAudioWaterfallActive {
    if (!self.threeDOpen || self.isPaused) return NO;
    NSUserDefaults *defs = [NSUserDefaults standardUserDefaults];
    XRG3DSceneMode scene = (XRG3DSceneMode)[defs integerForKey:XRG_3DSceneMode];
    if (scene != XRG3DSceneModeWaterfall) return NO;
    XRG3DWaterfallSource src = (XRG3DWaterfallSource)[defs integerForKey:XRG_3DWaterfallSource];
    return (src == XRG3DWaterfallSourceAudioMic || src == XRG3DWaterfallSourceAudioSystem);
}

- (void)syncAudioMinerState {
    if ([self isAudioWaterfallActive]) {
        XRG3DWaterfallSource src = (XRG3DWaterfallSource)[[NSUserDefaults standardUserDefaults] integerForKey:XRG_3DWaterfallSource];
        XRGAudioSpectrumSource audioSrc = (src == XRG3DWaterfallSourceAudioSystem) ? XRGAudioSpectrumSourceSystem : XRGAudioSpectrumSourceMic;
        [self.audioMiner startWithSource:audioSrc];
    } else {
        [self.audioMiner stop];
    }
}

#pragma mark - Lifecycle

- (void)toggle3DMode {
    if (self.threeDOpen) {
        [self close3DMode];
    } else {
        [self open3DMode];
    }
}

- (void)open3DMode {
    if (self.threeDOpen) {
        if (self.replacedInPlace && self.graphWindow) {
            [self.graphWindow makeKeyAndOrderFront:self];
        } else if (self.stageWindow) {
            [NSApp activateIgnoringOtherApps:YES];
            [self.stageWindow makeKeyAndOrderFront:self];
        }
        return;
    }

    if (!self.telemetryHub) {
        self.telemetryHub = [[XRGTelemetryHub alloc] initWithGraphWindow:self.graphWindow];
    }

    self.activeEngine = [self configuredEngine];
    self.activeWindowBehavior = [self configuredWindowBehavior];
    self.threeDOpen = YES;
    self.isPaused = NO;

    self.graphWindow.moduleManager.forceHardwareModulesUpdate = YES;
    self.graphWindow.cpuView.forceFastUpdate = YES;

    [self installRendererInConfiguredContainer];
    [self syncAudioMinerState];
    [self pushInitialStateToRenderer];

    [[NSNotificationCenter defaultCenter] postNotificationName:XRG3DStateDidChangeNotification object:self];
}

- (void)close3DMode {
    if (!self.threeDOpen) return;
    self.threeDOpen = NO;

    [self.audioMiner stop];
    self.graphWindow.moduleManager.forceHardwareModulesUpdate = NO;
    self.graphWindow.cpuView.forceFastUpdate = NO;

    [self teardownRendererAndContainer];

    self.activeBackendName = @"Inactive";
    [[NSNotificationCenter defaultCenter] postNotificationName:XRG3DStateDidChangeNotification object:self];
}

- (id<XRG3DRendererView>)createRendererForEngine:(XRG3DEngineType)engine frame:(NSRect)frame {
    id<XRG3DRendererView> r = nil;
    if (engine == XRG3DEngineMetal) {
        XRG3DMetalView *metal = [[XRG3DMetalView alloc] initWithFrame:frame];
        if (!metal.isMetalAvailable) {
            r = [[XRG3DWebView alloc] initWithFrame:frame];
            self.activeBackendName = @"WebGL2 (Metal unavailable)";
        } else {
            r = metal;
            self.activeBackendName = metal.activeBackendName;
        }
    } else {
        XRG3DWebView *web = [[XRG3DWebView alloc] initWithFrame:frame];
        r = web;
        self.activeBackendName = web.activeBackendName;
    }
    r.rendererDelegate = self;
    return r;
}

- (NSWindow *)ensureStageWindow {
    if (self.stageWindow) return self.stageWindow;

    NSRect defaultRect = NSMakeRect(0, 0, 1080, 700);
    NSString *saved = [[NSUserDefaults standardUserDefaults] stringForKey:XRG_3DWindowFrame];
    NSRect parsed = XRGFrameFromSavedFrameString(saved);

    NSMutableArray<NSValue *> *screens = [NSMutableArray array];
    for (NSScreen *s in [NSScreen screens]) {
        [screens addObject:[NSValue valueWithRect:s.frame]];
    }

    NSRect initialRect = defaultRect;
    BOOL shouldCenter = YES;
    if (XRGFrameIsRestorable(parsed, screens)) {
        initialRect = parsed;
        shouldCenter = NO;
    }

    NSWindowStyleMask style = NSWindowStyleMaskTitled | NSWindowStyleMaskClosable | NSWindowStyleMaskMiniaturizable | NSWindowStyleMaskResizable;
    NSWindow *win = [[NSWindow alloc] initWithContentRect:initialRect styleMask:style backing:NSBackingStoreBuffered defer:NO];
    win.title = @"XRG 3D";
    win.minSize = NSMakeSize(520, 380);
    win.collectionBehavior |= NSWindowCollectionBehaviorFullScreenPrimary;
    win.releasedWhenClosed = NO;
    win.delegate = self;
    if (@available(macOS 10.14, *)) {
        win.backgroundColor = [NSColor windowBackgroundColor];
    }

    if (shouldCenter) {
        NSScreen *screen = self.graphWindow.screen ?: [NSScreen mainScreen];
        if (screen) {
            NSRect f = XRGFrameForPresenting(win.frame, screen.visibleFrame);
            [win setFrame:f display:NO];
        } else {
            [win center];
        }
    }

    [[NSNotificationCenter defaultCenter] addObserver:self
                                             selector:@selector(stageWindowOcclusionChanged:)
                                                 name:NSWindowDidChangeOcclusionStateNotification
                                               object:win];

    self.stageWindow = win;
    return win;
}

- (void)installRendererInConfiguredContainer {
    if (self.activeWindowBehavior == XRG3DWindowBehaviorReplaceInPlace && self.graphWindow) {
        XRGGraphWindow *gw = self.graphWindow;
        [gw.backgroundView expandWindow];
        self.saved2DFrame = gw.frame;
        self.saved2DMinSize = gw.minSize;
        self.replacedInPlace = YES;

        NSRect frame = gw.frame;
        CGFloat w = MAX(frame.size.width, 640.0);
        CGFloat h = MAX(frame.size.height, 440.0);
        NSRect target = NSMakeRect(frame.origin.x, NSMaxY(frame) - h, w, h);
        NSScreen *scr = gw.screen ?: [NSScreen mainScreen];
        if (scr) {
            target = XRGFrameMovedInside(target, scr.visibleFrame);
        }
        gw.minSize = NSMakeSize(520, 380);
        [gw setFrame:target display:YES animate:YES];

        NSView *content = gw.contentView;
        for (NSView *sub in content.subviews) {
            sub.hidden = YES;
        }
        id<XRG3DRendererView> renderer = [self createRendererForEngine:self.activeEngine frame:content.bounds];
        NSView *rv = [renderer view];
        rv.autoresizingMask = NSViewWidthSizable | NSViewHeightSizable;
        [content addSubview:rv];
        self.rendererView = renderer;
        [gw makeKeyAndOrderFront:self];
    } else {
        NSWindow *win = [self ensureStageWindow];
        NSView *content = win.contentView;
        id<XRG3DRendererView> renderer = [self createRendererForEngine:self.activeEngine frame:content.bounds];
        NSView *rv = [renderer view];
        rv.autoresizingMask = NSViewWidthSizable | NSViewHeightSizable;
        [content addSubview:rv];
        self.rendererView = renderer;

        if (self.activeWindowBehavior == XRG3DWindowBehaviorHide2DWhileOpen && self.graphWindow) {
            self.hid2DWindow = YES;
            [self.graphWindow orderOut:self];
        }

        [NSApp activateIgnoringOtherApps:YES];
        [win makeKeyAndOrderFront:self];
    }
}

- (void)teardownRendererAndContainer {
    if (self.rendererView) {
        [self.rendererView teardown];
        [[self.rendererView view] removeFromSuperview];
        self.rendererView = nil;
    }

    if (self.replacedInPlace && self.graphWindow) {
        XRGGraphWindow *gw = self.graphWindow;
        for (NSView *sub in gw.contentView.subviews) {
            sub.hidden = NO;
        }
        gw.minSize = self.saved2DMinSize;
        if (self.saved2DFrame.size.width > 0 && self.saved2DFrame.size.height > 0) {
            [gw setFrame:self.saved2DFrame display:YES animate:YES];
            [gw.moduleManager windowChangedToSize:self.saved2DFrame.size];
        }
        self.replacedInPlace = NO;
    }

    if (self.stageWindow) {
        [self saveStageWindowFrame];
        [[NSNotificationCenter defaultCenter] removeObserver:self
                                                        name:NSWindowDidChangeOcclusionStateNotification
                                                      object:self.stageWindow];
        self.stageWindow.delegate = nil;
        [self.stageWindow close];
        self.stageWindow = nil;
    }

    if (self.hid2DWindow && self.graphWindow) {
        self.hid2DWindow = NO;
        [self.graphWindow orderFront:self];
    }
}

- (void)saveStageWindowFrame {
    if (!self.stageWindow) return;
    NSString *frameStr = self.stageWindow.stringWithSavedFrame;
    if (frameStr.length > 0) {
        [[NSUserDefaults standardUserDefaults] setObject:frameStr forKey:XRG_3DWindowFrame];
    }
}

- (void)pushInitialStateToRenderer {
    if (!self.rendererView || !self.telemetryHub) return;
    [self.rendererView applyThemePalette:[self.telemetryHub currentThemeDictionary]];
    [self.rendererView applyConfiguration:[self currentConfigurationDictionary]];

    XRGTelemetrySnapshot *snap = [self.telemetryHub captureSnapshot];
    if ([self isAudioWaterfallActive]) {
        snap.audioStatus = self.audioMiner.statusMessage;
    }
    self.latestSnapshot = snap;
    [self.rendererView applyTelemetrySnapshot:snap];
}

#pragma mark - Live Updates & Reloads

- (void)reloadConfigurationFromDefaults {
    if (!self.threeDOpen) return;

    XRG3DEngineType wantedEngine = [self configuredEngine];
    XRG3DWindowBehavior wantedBehavior = [self configuredWindowBehavior];
    if (wantedEngine != self.activeEngine || wantedBehavior != self.activeWindowBehavior) {
        [self reloadEngineFromDefaults];
        return;
    }

    [self syncAudioMinerState];
    [self.rendererView applyConfiguration:[self currentConfigurationDictionary]];
    [self updatePauseState];
    [[NSNotificationCenter defaultCenter] postNotificationName:XRG3DStateDidChangeNotification object:self];
}

- (void)reloadEngineFromDefaults {
    if (!self.threeDOpen) return;
    [self saveStageWindowFrame];
    [self teardownRendererAndContainer];

    self.activeEngine = [self configuredEngine];
    self.activeWindowBehavior = [self configuredWindowBehavior];
    [self installRendererInConfiguredContainer];
    [self syncAudioMinerState];
    [self pushInitialStateToRenderer];
    [[NSNotificationCenter defaultCenter] postNotificationName:XRG3DStateDidChangeNotification object:self];
}

- (void)resetCamera {
    [self.rendererView resetCamera];
}

- (void)handleGraphUpdate {
    if (!self.threeDOpen || self.isPaused || !self.telemetryHub) return;
    XRGTelemetrySnapshot *snap = [self.telemetryHub captureSnapshot];
    if ([self isAudioWaterfallActive]) {
        snap.audioStatus = self.audioMiner.statusMessage;
    }
    self.latestSnapshot = snap;
    [self.rendererView applyTelemetrySnapshot:snap];
}

- (void)handleFastUpdate {
    if (!self.threeDOpen || self.isPaused || !self.telemetryHub) return;
    NSArray<NSNumber *> *fast = [self.telemetryHub captureFastCPUValues];
    if (fast.count > 0) {
        [self.rendererView applyFastCPUValues:fast];
    }

    NSUserDefaults *defs = [NSUserDefaults standardUserDefaults];
    XRG3DSceneMode scene = (XRG3DSceneMode)[defs integerForKey:XRG_3DSceneMode];
    if (scene == XRG3DSceneModeWaterfall && ![self isAudioWaterfallActive] && self.latestSnapshot) {
        // Refresh fast CPU values inside the latest snapshot copy for smooth 8 Hz telemetry waterfalls.
        if (fast.count > 0 && fast.count == self.latestSnapshot.cpuCores.count) {
            NSMutableArray<NSDictionary *> *updatedCores = [NSMutableArray arrayWithCapacity:fast.count];
            for (NSUInteger i = 0; i < fast.count; i++) {
                NSMutableDictionary *c = [self.latestSnapshot.cpuCores[i] mutableCopy];
                c[@"fast"] = fast[i];
                [updatedCores addObject:c];
            }
            self.latestSnapshot.cpuCores = updatedCores;
        }
        XRG3DWaterfallSource src = (XRG3DWaterfallSource)[defs integerForKey:XRG_3DWaterfallSource];
        float bins[128];
        [XRGTelemetrySnapshot computeTelemetryWaterfallRowForSource:src
                                                         snapshot:self.latestSnapshot
                                                          outBins:bins
                                                         binCount:128];
        [self.rendererView applyWaterfallRow:bins count:128];
    }
}

- (void)handleThemeDidChange {
    if (!self.threeDOpen || !self.telemetryHub) return;
    [self.rendererView applyThemePalette:[self.telemetryHub currentThemeDictionary]];
}

- (void)cleanupBeforeExiting {
    if (self.threeDOpen) {
        [self saveStageWindowFrame];
        [self close3DMode];
    }
}

#pragma mark - Occlusion & Window Delegate

- (void)updatePauseState {
    if (!self.threeDOpen) return;
    BOOL autoPause = [[NSUserDefaults standardUserDefaults] boolForKey:XRG_3DAutoPauseHidden];
    NSWindow *hostWin = self.replacedInPlace ? self.graphWindow : self.stageWindow;
    BOOL occluded = hostWin ? ((hostWin.occlusionState & NSWindowOcclusionStateVisible) == 0 || hostWin.isMiniaturized) : NO;
    BOOL shouldPause = autoPause && occluded;
    if (shouldPause != self.isPaused) {
        self.isPaused = shouldPause;
        [self.rendererView setRenderPaused:shouldPause];
        [self syncAudioMinerState];
    }
}

- (void)stageWindowOcclusionChanged:(NSNotification *)note {
    (void)note;
    [self updatePauseState];
}

- (void)windowDidMiniaturize:(NSNotification *)notification {
    (void)notification;
    [self updatePauseState];
}

- (void)windowDidDeminiaturize:(NSNotification *)notification {
    (void)notification;
    [self updatePauseState];
}

- (void)windowDidMove:(NSNotification *)notification {
    if (notification.object == self.stageWindow) {
        [self saveStageWindowFrame];
    }
}

- (void)windowDidResize:(NSNotification *)notification {
    if (notification.object == self.stageWindow) {
        [self saveStageWindowFrame];
    }
}

- (BOOL)windowShouldClose:(NSWindow *)sender {
    if (sender == self.stageWindow) {
        dispatch_async(dispatch_get_main_queue(), ^{
            [self close3DMode];
        });
        return NO;
    }
    return YES;
}

#pragma mark - XRG3DRendererDelegate

- (void)renderer:(id<XRG3DRendererView>)renderer didChangeBackendName:(NSString *)backendName {
    (void)renderer;
    self.activeBackendName = backendName ?: @"Active";
    [[NSNotificationCenter defaultCenter] postNotificationName:XRG3DStateDidChangeNotification object:self];
}

- (void)renderer:(id<XRG3DRendererView>)renderer didSelectSceneMode:(XRG3DSceneMode)sceneMode {
    (void)renderer;
    [[NSUserDefaults standardUserDefaults] setInteger:sceneMode forKey:XRG_3DSceneMode];
    [self syncAudioMinerState];
    [self.rendererView applyConfiguration:[self currentConfigurationDictionary]];
    [[NSNotificationCenter defaultCenter] postNotificationName:XRG3DStateDidChangeNotification object:self];
}

- (void)renderer:(id<XRG3DRendererView>)renderer didSelectVisualStyle:(XRG3DVisualStyle)visualStyle {
    (void)renderer;
    [[NSUserDefaults standardUserDefaults] setInteger:visualStyle forKey:XRG_3DVisualStyle];
    [self.rendererView applyConfiguration:[self currentConfigurationDictionary]];
}

- (void)renderer:(id<XRG3DRendererView>)renderer didSelectWaterfallSource:(XRG3DWaterfallSource)source {
    (void)renderer;
    [[NSUserDefaults standardUserDefaults] setInteger:source forKey:XRG_3DWaterfallSource];
    [self syncAudioMinerState];
    [self.rendererView applyConfiguration:[self currentConfigurationDictionary]];
    [[NSNotificationCenter defaultCenter] postNotificationName:XRG3DStateDidChangeNotification object:self];
}

- (void)renderer:(id<XRG3DRendererView>)renderer didSelectWaterfallStyle:(XRG3DWaterfallStyle)style {
    (void)renderer;
    [[NSUserDefaults standardUserDefaults] setInteger:style forKey:XRG_3DWaterfallStyle];
    [self.rendererView applyConfiguration:[self currentConfigurationDictionary]];
}

- (void)renderer:(id<XRG3DRendererView>)renderer didSelectColormap:(XRG3DColormap)colormap {
    (void)renderer;
    [[NSUserDefaults standardUserDefaults] setInteger:colormap forKey:XRG_3DColormap];
    [self.rendererView applyConfiguration:[self currentConfigurationDictionary]];
}

- (void)renderer:(id<XRG3DRendererView>)renderer didChangeBloomStrength:(float)strength {
    (void)renderer;
    float clamped = fminf(2.0f, fmaxf(0.0f, strength));
    [[NSUserDefaults standardUserDefaults] setFloat:clamped forKey:XRG_3DBloomStrength];
    [[NSNotificationCenter defaultCenter] postNotificationName:XRG3DStateDidChangeNotification object:self];
}

- (void)rendererDidRequestOpenPreferences:(id<XRG3DRendererView>)renderer {
    (void)renderer;
    [NSApp activateIgnoringOtherApps:YES];
    [(XRGAppDelegate *)[NSApp delegate] showPrefsWithPanel:@"3DMode"];
}

- (void)rendererDidFailToInitialize:(id<XRG3DRendererView>)renderer reason:(NSString *)reason {
    (void)reason;
    if ([renderer isKindOfClass:[XRG3DMetalView class]]) {
        [[NSUserDefaults standardUserDefaults] setInteger:XRG3DEngineThreeJS forKey:XRG_3DEngine];
        [self reloadEngineFromDefaults];
    }
}

@end
