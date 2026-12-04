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
//  XRG3DRendererProtocol.h
//

#import <Cocoa/Cocoa.h>

NS_ASSUME_NONNULL_BEGIN

@class XRGTelemetrySnapshot;

typedef NS_ENUM(NSInteger, XRG3DEngineType) {
    XRG3DEngineThreeJS = 0,
    XRG3DEngineMetal   = 1,
};

typedef NS_ENUM(NSInteger, XRG3DWindowBehavior) {
    XRG3DWindowBehaviorSeparateStage  = 0,
    XRG3DWindowBehaviorHide2DWhileOpen = 1,
    XRG3DWindowBehaviorReplaceInPlace = 2,
};

typedef NS_ENUM(NSInteger, XRG3DSceneMode) {
    XRG3DSceneModeTopology  = 0,
    XRG3DSceneModeWaterfall = 1,
    XRG3DSceneModeRibbons   = 2,
};

typedef NS_ENUM(NSInteger, XRG3DVisualStyle) {
    XRG3DVisualStyleTacticalNeon = 0,
    XRG3DVisualStylePolyhedra    = 1,
    XRG3DVisualStyleHollow       = 2,
    XRG3DVisualStyleThermalHeat  = 3,
};

typedef NS_ENUM(NSInteger, XRG3DWaterfallSource) {
    XRG3DWaterfallSourceSystemSpectrum = 0,
    XRG3DWaterfallSourceCPUCores       = 1,
    XRG3DWaterfallSourceThermals       = 2,
    XRG3DWaterfallSourceAudioMic       = 3,
    XRG3DWaterfallSourceAudioSystem    = 4,
};

typedef NS_ENUM(NSInteger, XRG3DWaterfallStyle) {
    XRG3DWaterfallStyleMesh3D     = 0,
    XRG3DWaterfallStyleNeonRidges = 1,
    XRG3DWaterfallStyleTopDown2D  = 2,
};

typedef NS_ENUM(NSInteger, XRG3DColormap) {
    XRG3DColormapXRGTheme = 0,
    XRG3DColormapInferno  = 1,
    XRG3DColormapMagma    = 2,
    XRG3DColormapPlasma   = 3,
    XRG3DColormapViridis  = 4,
};

@protocol XRG3DRendererView;

@protocol XRG3DRendererDelegate <NSObject>
@optional
- (void)renderer:(id<XRG3DRendererView>)renderer didChangeBackendName:(NSString *)backendName;
- (void)renderer:(id<XRG3DRendererView>)renderer didSelectSceneMode:(XRG3DSceneMode)sceneMode;
- (void)renderer:(id<XRG3DRendererView>)renderer didSelectVisualStyle:(XRG3DVisualStyle)visualStyle;
- (void)renderer:(id<XRG3DRendererView>)renderer didSelectWaterfallSource:(XRG3DWaterfallSource)source;
- (void)renderer:(id<XRG3DRendererView>)renderer didSelectWaterfallStyle:(XRG3DWaterfallStyle)style;
- (void)renderer:(id<XRG3DRendererView>)renderer didSelectColormap:(XRG3DColormap)colormap;
- (void)renderer:(id<XRG3DRendererView>)renderer didChangeBloomStrength:(float)strength;
- (void)rendererDidRequestOpenPreferences:(id<XRG3DRendererView>)renderer;
- (void)rendererDidFailToInitialize:(id<XRG3DRendererView>)renderer reason:(NSString *)reason;
@end

@protocol XRG3DRendererView <NSObject>

@property (nonatomic, readonly, copy) NSString *activeBackendName;
@property (nonatomic, weak, nullable) id<XRG3DRendererDelegate> rendererDelegate;

- (NSView *)view;
- (void)applyTelemetrySnapshot:(XRGTelemetrySnapshot *)snapshot;
- (void)applyFastCPUValues:(NSArray<NSNumber *> *)fastValues;
- (void)applyWaterfallRow:(const float *)bins128 count:(NSUInteger)count;
- (void)applyThemePalette:(NSDictionary *)themeDict;
- (void)applyConfiguration:(NSDictionary *)configDict;
- (void)setRenderPaused:(BOOL)paused;
- (void)resetCamera;
- (void)teardown;

@end

NS_ASSUME_NONNULL_END
