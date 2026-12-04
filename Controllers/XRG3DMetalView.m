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
//  XRG3DMetalView.m
//

#import "XRG3DMetalView.h"
#import "XRGTelemetrySnapshot.h"
#import <Metal/Metal.h>
#import <MetalKit/MetalKit.h>
#import <simd/simd.h>
#import <math.h>

#define XRG_WF_BINS 128
#define XRG_WF_SLICES 96
#define XRG_RIBBON_LEN 120
#define XRG_MAX_INFLIGHT_FRAMES 3
#define XRG_MAX_CPU_CORES 256

typedef struct {
    simd_float4x4 viewProj;
    simd_float4 cameraPos;
    simd_float4 lightDir;
    simd_float4 fg1;
    simd_float4 fg2;
    simd_float4 fg3;
    simd_float4 graphBG;
    simd_float4 params;
} XRG3DFrameUniforms;

typedef struct {
    simd_float4x4 modelMatrix;
    simd_float4 baseColor;
    simd_float4 emissiveColor;
    simd_float4 flags;
} XRG3DModelUniforms;

typedef struct {
    simd_float3 position;
    simd_float3 normal;
} XRG3DLitVertex;

typedef struct {
    simd_float3 position;
    simd_float4 color;
} XRG3DColorVertex;

typedef struct {
    simd_float3 position;
    simd_float4 color;
    float size;
    float pad[3];
} XRG3DParticleVertex;

typedef struct {
    uint32_t bins;
    uint32_t slices;
    uint32_t ringHead;
    uint32_t style;
    uint32_t colormap;
    float width;
    float depth;
    float maxHeight;
    float yOffset;
    uint32_t pad0;
    uint32_t pad1;
    uint32_t pad2;
} XRG3DWaterfallUniforms;

typedef struct {
    simd_float2 direction;
    float bloomStrength;
    float unused;
} XRG3DBlurParams;

#pragma mark - Matrix & Color Helpers

static simd_float4x4 XRGMatPerspective(float fovyRad, float aspect, float nearZ, float farZ) {
    float ys = 1.0f / tanf(fovyRad * 0.5f);
    float xs = ys / MAX(0.01f, aspect);
    float zs = farZ / (nearZ - farZ);
    return (simd_float4x4){{
        { xs, 0, 0, 0 },
        { 0, ys, 0, 0 },
        { 0, 0, zs, -1 },
        { 0, 0, zs * nearZ, 0 }
    }};
}

static simd_float4x4 XRGMatLookAt(simd_float3 eye, simd_float3 target, simd_float3 up) {
    simd_float3 z = simd_normalize(eye - target);
    simd_float3 x = simd_normalize(simd_cross(up, z));
    simd_float3 y = simd_cross(z, x);
    return (simd_float4x4){{
        { x.x, y.x, z.x, 0 },
        { x.y, y.y, z.y, 0 },
        { x.z, y.z, z.z, 0 },
        { -simd_dot(x, eye), -simd_dot(y, eye), -simd_dot(z, eye), 1 }
    }};
}

static simd_float4x4 XRGMatTRS(simd_float3 t, float yawY, simd_float3 s) {
    float c = cosf(yawY), si = sinf(yawY);
    return (simd_float4x4){{
        { c * s.x, 0, -si * s.x, 0 },
        { 0, s.y, 0, 0 },
        { si * s.z, 0, c * s.z, 0 },
        { t.x, t.y, t.z, 1 }
    }};
}

static simd_float4 XRGColorFromThemeEntry(NSDictionary *entry, simd_float4 fallback) {
    NSArray *rgba = entry[@"rgba"];
    if (![rgba isKindOfClass:[NSArray class]] || rgba.count < 4) return fallback;
    return simd_make_float4([rgba[0] floatValue], [rgba[1] floatValue], [rgba[2] floatValue], [rgba[3] floatValue]);
}

static simd_float4 XRGHeatColor(float t) {
    float c = fminf(1.0f, fmaxf(0.0f, t));
    if (c < 0.33f) {
        float f = c / 0.33f;
        return simd_mix(simd_make_float4(0.06f, 0.67f, 0.95f, 1), simd_make_float4(0.54f, 0.81f, 0.22f, 1), f);
    } else if (c < 0.66f) {
        float f = (c - 0.33f) / 0.33f;
        return simd_mix(simd_make_float4(0.54f, 0.81f, 0.22f, 1), simd_make_float4(0.98f, 0.68f, 0.15f, 1), f);
    }
    float f = (c - 0.66f) / 0.34f;
    return simd_mix(simd_make_float4(0.98f, 0.68f, 0.15f, 1), simd_make_float4(1.00f, 0.25f, 0.25f, 1), f);
}

#pragma mark - Mesh Container

@interface XRG3DMetalMesh : NSObject
@property (nonatomic, strong) id<MTLBuffer> vertexBuffer;
@property (nonatomic, strong) id<MTLBuffer> indexBuffer;
@property (nonatomic) NSUInteger indexCount;
@property (nonatomic, strong, nullable) id<MTLBuffer> edgeVertexBuffer;
@property (nonatomic) NSUInteger edgeVertexCount;
@end

@implementation XRG3DMetalMesh
@end

#pragma mark - XRG3DMetalView

@interface XRG3DMetalView () <MTKViewDelegate> {
    dispatch_semaphore_t _inFlightSemaphore;
    NSUInteger _frameIndex;
    float _wfRingCPU[XRG_WF_SLICES * XRG_WF_BINS];
    BOOL _wfSlotDirty[XRG_MAX_INFLIGHT_FRAMES];
    float _smoothedCores[XRG_MAX_CPU_CORES];
    float _ribbonNorm[5][XRG_RIBBON_LEN];
    NSTimeInterval _lastBloomReportTime;
}

@property (nonatomic, readwrite) BOOL isMetalAvailable;
@property (nonatomic, readwrite, copy) NSString *activeBackendName;

@property (nonatomic, strong, nullable) MTKView *mtkView;
@property (nonatomic, strong, nullable) id<MTLDevice> device;
@property (nonatomic, strong, nullable) id<MTLCommandQueue> commandQueue;

@property (nonatomic, strong, nullable) id<MTLRenderPipelineState> litPipeline;
@property (nonatomic, strong, nullable) id<MTLRenderPipelineState> colorPipeline;
@property (nonatomic, strong, nullable) id<MTLRenderPipelineState> particlePipeline;
@property (nonatomic, strong, nullable) id<MTLRenderPipelineState> waterfallMeshPipeline;
@property (nonatomic, strong, nullable) id<MTLRenderPipelineState> waterfallLinesPipeline;
@property (nonatomic, strong, nullable) id<MTLRenderPipelineState> brightPassPipeline;
@property (nonatomic, strong, nullable) id<MTLRenderPipelineState> blurPipeline;
@property (nonatomic, strong, nullable) id<MTLRenderPipelineState> compositePipeline;
@property (nonatomic, strong, nullable) id<MTLDepthStencilState> depthWriteState;
@property (nonatomic, strong, nullable) id<MTLDepthStencilState> depthReadNoWriteState;

@property (nonatomic, strong, nullable) id<MTLTexture> sceneColorTex;
@property (nonatomic, strong, nullable) id<MTLTexture> depthTex;
@property (nonatomic, strong, nullable) id<MTLTexture> bloomTexA;
@property (nonatomic, strong, nullable) id<MTLTexture> bloomTexB;
@property (nonatomic, strong, nullable) NSArray<id<MTLBuffer>> *wfRingBuffers;

@property (nonatomic, strong) XRG3DMetalMesh *boxMesh;
@property (nonatomic, strong) XRG3DMetalMesh *octaMesh;
@property (nonatomic, strong) XRG3DMetalMesh *cylMesh;
@property (nonatomic, strong) XRG3DMetalMesh *torusMesh;

@property (nonatomic, strong, nullable) id<MTLBuffer> gridBuffer;
@property (nonatomic) NSUInteger gridVertexCount;
@property (nonatomic, strong, nullable) id<MTLBuffer> wfMeshIndexBuffer;
@property (nonatomic) NSUInteger wfMeshIndexCount;
@property (nonatomic, strong, nullable) id<MTLBuffer> wfMeshRidgeIndexBuffer;
@property (nonatomic) NSUInteger wfMeshRidgeIndexCount;
@property (nonatomic, strong, nullable) id<MTLBuffer> wfRidgeIndexBuffer;
@property (nonatomic) NSUInteger wfRidgeIndexCount;

// Configuration & Theme
@property (nonatomic) XRG3DSceneMode sceneMode;
@property (nonatomic) XRG3DVisualStyle visualStyle;
@property (nonatomic) XRG3DWaterfallSource waterfallSource;
@property (nonatomic) XRG3DWaterfallStyle waterfallStyle;
@property (nonatomic) XRG3DColormap colormap;
@property (nonatomic) NSInteger targetFPS;
@property (nonatomic) BOOL bloomEnabled;
@property (nonatomic) float bloomStrength;
@property (nonatomic) BOOL isDark;

@property (nonatomic) simd_float4 bgColor;
@property (nonatomic) simd_float4 graphBGColor;
@property (nonatomic) simd_float4 fg1Color;
@property (nonatomic) simd_float4 fg2Color;
@property (nonatomic) simd_float4 fg3Color;

// Camera & Animation
@property (nonatomic) float camYaw;
@property (nonatomic) float camPitch;
@property (nonatomic) float camDistance;
@property (nonatomic) simd_float3 camTarget;
@property (nonatomic) float targetCamYaw;
@property (nonatomic) float targetCamPitch;
@property (nonatomic) float targetCamDistance;
@property (nonatomic) simd_float3 targetCamTarget;
@property (nonatomic) BOOL autoOrbit;
@property (nonatomic) NSTimeInterval startTime;
@property (nonatomic) NSTimeInterval lastFrameTime;
@property (nonatomic) uint32_t waterfallRingHead;

// Telemetry state
@property (nonatomic, strong, nullable) XRGTelemetrySnapshot *latestSnapshot;
@property (nonatomic, copy) NSArray<NSNumber *> *fastCPUValues;

// Lightweight Overlay HUD
@property (nonatomic, strong, nullable) NSVisualEffectView *topBar;
@property (nonatomic, strong, nullable) NSVisualEffectView *bottomBar;
@property (nonatomic, strong, nullable) NSSegmentedControl *sceneSegment;
@property (nonatomic, strong, nullable) NSPopUpButton *contextStylePop;
@property (nonatomic, strong, nullable) NSPopUpButton *contextCmapPop;
@property (nonatomic, strong, nullable) NSStackView *bloomStack;
@property (nonatomic, strong, nullable) NSSlider *bloomSlider;
@property (nonatomic, strong, nullable) NSTextField *bloomValueLabel;
@property (nonatomic, strong, nullable) NSTextField *metricsLabel;
@property (nonatomic, strong, nullable) NSTextField *audioStatusLabel;
@property (nonatomic, strong, nullable) NSButton *orbitButton;
@property (nonatomic) BOOL hudHidden;
@property (nonatomic, strong, nullable) id keyMonitor;

@end

@implementation XRG3DMetalView

- (instancetype)initWithFrame:(NSRect)frameRect {
    self = [super initWithFrame:frameRect];
    if (self) {
        _activeBackendName = @"Metal";
        _targetFPS = 60;
        _bloomEnabled = YES;
        _bloomStrength = 0.75f;
        _isDark = YES;
        _bgColor = simd_make_float4(0.043f, 0.059f, 0.102f, 1.0f);
        _graphBGColor = simd_make_float4(0.055f, 0.082f, 0.141f, 1.0f);
        _fg1Color = simd_make_float4(0.0f, 0.898f, 1.0f, 1.0f);
        _fg2Color = simd_make_float4(1.0f, 0.169f, 0.839f, 1.0f);
        _fg3Color = simd_make_float4(1.0f, 0.902f, 0.427f, 1.0f);

        _camYaw = 0.0f;
        _camPitch = 0.46f;
        _camDistance = 80.0f;
        _camTarget = simd_make_float3(0, 0, 0);
        _targetCamYaw = _camYaw;
        _targetCamPitch = _camPitch;
        _targetCamDistance = _camDistance;
        _targetCamTarget = _camTarget;
        _startTime = [NSDate timeIntervalSinceReferenceDate];
        _lastFrameTime = _startTime;
        _lastBloomReportTime = 0;
        _inFlightSemaphore = dispatch_semaphore_create(XRG_MAX_INFLIGHT_FRAMES);
        _frameIndex = 0;
        memset(_wfRingCPU, 0, sizeof(_wfRingCPU));
        memset(_smoothedCores, 0, sizeof(_smoothedCores));
        memset(_ribbonNorm, 0, sizeof(_ribbonNorm));
        for (NSUInteger i = 0; i < XRG_MAX_INFLIGHT_FRAMES; i++) {
            _wfSlotDirty[i] = YES;
        }

        [self setupMetal];
        if (_isMetalAvailable) {
            [self setupHUD];
            [self setupKeyMonitor];
        }
    }
    return self;
}

- (void)dealloc {
    [self teardown];
}

- (NSView *)view {
    return self;
}

- (void)setupMetal {
    id<MTLDevice> dev = MTLCreateSystemDefaultDevice();
    if (!dev) {
        self.isMetalAvailable = NO;
        self.activeBackendName = @"Metal Unavailable";
        return;
    }
    self.device = dev;
    self.commandQueue = [dev newCommandQueue];
    self.activeBackendName = [NSString stringWithFormat:@"Metal (%@)", dev.name];

    NSError *err = nil;
    id<MTLLibrary> lib = [dev newDefaultLibrary];
    if (!lib) {
        self.isMetalAvailable = NO;
        return;
    }

    // Lit vertex descriptor
    MTLVertexDescriptor *litDesc = [[MTLVertexDescriptor alloc] init];
    litDesc.attributes[0].format = MTLVertexFormatFloat3;
    litDesc.attributes[0].offset = 0;
    litDesc.attributes[0].bufferIndex = 0;
    litDesc.attributes[1].format = MTLVertexFormatFloat3;
    litDesc.attributes[1].offset = sizeof(simd_float3);
    litDesc.attributes[1].bufferIndex = 0;
    litDesc.layouts[0].stride = sizeof(XRG3DLitVertex);

    MTLRenderPipelineDescriptor *litPipe = [[MTLRenderPipelineDescriptor alloc] init];
    litPipe.vertexFunction = [lib newFunctionWithName:@"xrg3dLitVertex"];
    litPipe.fragmentFunction = [lib newFunctionWithName:@"xrg3dLitFragment"];
    litPipe.vertexDescriptor = litDesc;
    litPipe.colorAttachments[0].pixelFormat = MTLPixelFormatRGBA16Float;
    litPipe.colorAttachments[0].blendingEnabled = YES;
    litPipe.colorAttachments[0].sourceRGBBlendFactor = MTLBlendFactorSourceAlpha;
    litPipe.colorAttachments[0].destinationRGBBlendFactor = MTLBlendFactorOneMinusSourceAlpha;
    litPipe.colorAttachments[0].sourceAlphaBlendFactor = MTLBlendFactorOne;
    litPipe.colorAttachments[0].destinationAlphaBlendFactor = MTLBlendFactorOneMinusSourceAlpha;
    litPipe.depthAttachmentPixelFormat = MTLPixelFormatDepth32Float;
    self.litPipeline = [dev newRenderPipelineStateWithDescriptor:litPipe error:&err];

    // Color lines/ribbons pipeline
    MTLVertexDescriptor *colDesc = [[MTLVertexDescriptor alloc] init];
    colDesc.attributes[0].format = MTLVertexFormatFloat3;
    colDesc.attributes[0].offset = 0;
    colDesc.attributes[0].bufferIndex = 0;
    colDesc.attributes[1].format = MTLVertexFormatFloat4;
    colDesc.attributes[1].offset = sizeof(simd_float3);
    colDesc.attributes[1].bufferIndex = 0;
    colDesc.layouts[0].stride = sizeof(XRG3DColorVertex);

    MTLRenderPipelineDescriptor *colPipe = [[MTLRenderPipelineDescriptor alloc] init];
    colPipe.vertexFunction = [lib newFunctionWithName:@"xrg3dColorVertex"];
    colPipe.fragmentFunction = [lib newFunctionWithName:@"xrg3dColorFragment"];
    colPipe.vertexDescriptor = colDesc;
    colPipe.colorAttachments[0].pixelFormat = MTLPixelFormatRGBA16Float;
    colPipe.colorAttachments[0].blendingEnabled = YES;
    colPipe.colorAttachments[0].sourceRGBBlendFactor = MTLBlendFactorSourceAlpha;
    colPipe.colorAttachments[0].destinationRGBBlendFactor = MTLBlendFactorOneMinusSourceAlpha;
    colPipe.colorAttachments[0].sourceAlphaBlendFactor = MTLBlendFactorOne;
    colPipe.colorAttachments[0].destinationAlphaBlendFactor = MTLBlendFactorOneMinusSourceAlpha;
    colPipe.depthAttachmentPixelFormat = MTLPixelFormatDepth32Float;
    self.colorPipeline = [dev newRenderPipelineStateWithDescriptor:colPipe error:&err];

    // Particle pipeline (additive)
    MTLVertexDescriptor *pDesc = [[MTLVertexDescriptor alloc] init];
    pDesc.attributes[0].format = MTLVertexFormatFloat3;
    pDesc.attributes[0].offset = 0;
    pDesc.attributes[0].bufferIndex = 0;
    pDesc.attributes[1].format = MTLVertexFormatFloat4;
    pDesc.attributes[1].offset = offsetof(XRG3DParticleVertex, color);
    pDesc.attributes[1].bufferIndex = 0;
    pDesc.attributes[2].format = MTLVertexFormatFloat;
    pDesc.attributes[2].offset = offsetof(XRG3DParticleVertex, size);
    pDesc.attributes[2].bufferIndex = 0;
    pDesc.layouts[0].stride = sizeof(XRG3DParticleVertex);

    MTLRenderPipelineDescriptor *pPipe = [[MTLRenderPipelineDescriptor alloc] init];
    pPipe.vertexFunction = [lib newFunctionWithName:@"xrg3dParticleVertex"];
    pPipe.fragmentFunction = [lib newFunctionWithName:@"xrg3dParticleFragment"];
    pPipe.vertexDescriptor = pDesc;
    pPipe.colorAttachments[0].pixelFormat = MTLPixelFormatRGBA16Float;
    pPipe.colorAttachments[0].blendingEnabled = YES;
    pPipe.colorAttachments[0].sourceRGBBlendFactor = MTLBlendFactorSourceAlpha;
    pPipe.colorAttachments[0].destinationRGBBlendFactor = MTLBlendFactorOne;
    pPipe.colorAttachments[0].sourceAlphaBlendFactor = MTLBlendFactorOne;
    pPipe.colorAttachments[0].destinationAlphaBlendFactor = MTLBlendFactorOne;
    pPipe.depthAttachmentPixelFormat = MTLPixelFormatDepth32Float;
    self.particlePipeline = [dev newRenderPipelineStateWithDescriptor:pPipe error:&err];

    // Waterfall opaque mesh pipeline
    MTLRenderPipelineDescriptor *wfPipe = [[MTLRenderPipelineDescriptor alloc] init];
    wfPipe.vertexFunction = [lib newFunctionWithName:@"xrg3dWaterfallVertex"];
    wfPipe.fragmentFunction = [lib newFunctionWithName:@"xrg3dWaterfallFragment"];
    wfPipe.colorAttachments[0].pixelFormat = MTLPixelFormatRGBA16Float;
    wfPipe.colorAttachments[0].blendingEnabled = NO;
    wfPipe.depthAttachmentPixelFormat = MTLPixelFormatDepth32Float;
    self.waterfallMeshPipeline = [dev newRenderPipelineStateWithDescriptor:wfPipe error:&err];

    // Waterfall translucent ridge lines pipeline
    MTLRenderPipelineDescriptor *wfLinesPipe = [[MTLRenderPipelineDescriptor alloc] init];
    wfLinesPipe.vertexFunction = [lib newFunctionWithName:@"xrg3dWaterfallVertex"];
    wfLinesPipe.fragmentFunction = [lib newFunctionWithName:@"xrg3dWaterfallFragment"];
    wfLinesPipe.colorAttachments[0].pixelFormat = MTLPixelFormatRGBA16Float;
    wfLinesPipe.colorAttachments[0].blendingEnabled = YES;
    wfLinesPipe.colorAttachments[0].sourceRGBBlendFactor = MTLBlendFactorSourceAlpha;
    wfLinesPipe.colorAttachments[0].destinationRGBBlendFactor = MTLBlendFactorOneMinusSourceAlpha;
    wfLinesPipe.colorAttachments[0].sourceAlphaBlendFactor = MTLBlendFactorOne;
    wfLinesPipe.colorAttachments[0].destinationAlphaBlendFactor = MTLBlendFactorOneMinusSourceAlpha;
    wfLinesPipe.depthAttachmentPixelFormat = MTLPixelFormatDepth32Float;
    self.waterfallLinesPipeline = [dev newRenderPipelineStateWithDescriptor:wfLinesPipe error:&err];

    // Bloom post-process pipelines
    id<MTLFunction> quadV = [lib newFunctionWithName:@"xrg3dQuadVertex"];
    MTLRenderPipelineDescriptor *bpPipe = [[MTLRenderPipelineDescriptor alloc] init];
    bpPipe.vertexFunction = quadV;
    bpPipe.fragmentFunction = [lib newFunctionWithName:@"xrg3dBrightPassFragment"];
    bpPipe.colorAttachments[0].pixelFormat = MTLPixelFormatRGBA16Float;
    self.brightPassPipeline = [dev newRenderPipelineStateWithDescriptor:bpPipe error:&err];

    MTLRenderPipelineDescriptor *blurPipe = [[MTLRenderPipelineDescriptor alloc] init];
    blurPipe.vertexFunction = quadV;
    blurPipe.fragmentFunction = [lib newFunctionWithName:@"xrg3dBlurFragment"];
    blurPipe.colorAttachments[0].pixelFormat = MTLPixelFormatRGBA16Float;
    self.blurPipeline = [dev newRenderPipelineStateWithDescriptor:blurPipe error:&err];

    MTLRenderPipelineDescriptor *compPipe = [[MTLRenderPipelineDescriptor alloc] init];
    compPipe.vertexFunction = quadV;
    compPipe.fragmentFunction = [lib newFunctionWithName:@"xrg3dCompositeFragment"];
    compPipe.colorAttachments[0].pixelFormat = MTLPixelFormatBGRA8Unorm;
    self.compositePipeline = [dev newRenderPipelineStateWithDescriptor:compPipe error:&err];

    MTLDepthStencilDescriptor *dsWrite = [[MTLDepthStencilDescriptor alloc] init];
    dsWrite.depthCompareFunction = MTLCompareFunctionLessEqual;
    dsWrite.depthWriteEnabled = YES;
    self.depthWriteState = [dev newDepthStencilStateWithDescriptor:dsWrite];

    MTLDepthStencilDescriptor *dsRead = [[MTLDepthStencilDescriptor alloc] init];
    dsRead.depthCompareFunction = MTLCompareFunctionLessEqual;
    dsRead.depthWriteEnabled = NO;
    self.depthReadNoWriteState = [dev newDepthStencilStateWithDescriptor:dsRead];

    if (!self.litPipeline || !self.colorPipeline || !self.waterfallMeshPipeline || !self.waterfallLinesPipeline || !self.compositePipeline) {
        self.isMetalAvailable = NO;
        return;
    }

    [self buildProceduralGeometries];
    [self buildWaterfallResources];

    MTKView *mv = [[MTKView alloc] initWithFrame:self.bounds device:dev];
    mv.autoresizingMask = NSViewWidthSizable | NSViewHeightSizable;
    mv.colorPixelFormat = MTLPixelFormatBGRA8Unorm;
    mv.preferredFramesPerSecond = self.targetFPS;
    mv.delegate = self;
    [self addSubview:mv];
    self.mtkView = mv;
    self.isMetalAvailable = YES;
}

#pragma mark - Procedural Geometry Builders

- (XRG3DMetalMesh *)meshFromVertices:(const XRG3DLitVertex *)verts
                         vertexCount:(NSUInteger)vCount
                             indices:(const uint16_t *)indices
                          indexCount:(NSUInteger)iCount {
    XRG3DMetalMesh *m = [[XRG3DMetalMesh alloc] init];
    m.vertexBuffer = [self.device newBufferWithBytes:verts length:vCount * sizeof(XRG3DLitVertex) options:MTLResourceStorageModeShared];
    m.indexBuffer = [self.device newBufferWithBytes:indices length:iCount * sizeof(uint16_t) options:MTLResourceStorageModeShared];
    m.indexCount = iCount;

    // Build triangle edge lines
    NSMutableData *edgeData = [NSMutableData dataWithCapacity:iCount * 2 * sizeof(XRG3DColorVertex)];
    for (NSUInteger i = 0; i + 2 < iCount; i += 3) {
        uint16_t i0 = indices[i], i1 = indices[i + 1], i2 = indices[i + 2];
        XRG3DColorVertex segs[6] = {
            { verts[i0].position, simd_make_float4(1, 1, 1, 0.65f) },
            { verts[i1].position, simd_make_float4(1, 1, 1, 0.65f) },
            { verts[i1].position, simd_make_float4(1, 1, 1, 0.65f) },
            { verts[i2].position, simd_make_float4(1, 1, 1, 0.65f) },
            { verts[i2].position, simd_make_float4(1, 1, 1, 0.65f) },
            { verts[i0].position, simd_make_float4(1, 1, 1, 0.65f) },
        };
        [edgeData appendBytes:segs length:sizeof(segs)];
    }
    m.edgeVertexBuffer = [self.device newBufferWithBytes:edgeData.bytes length:edgeData.length options:MTLResourceStorageModeShared];
    m.edgeVertexCount = iCount * 2;
    return m;
}

- (void)buildProceduralGeometries {
    // 1. Unit Box
    const XRG3DLitVertex boxVerts[24] = {
        {{-0.5f,-0.5f, 0.5f},{0,0,1}}, {{ 0.5f,-0.5f, 0.5f},{0,0,1}}, {{ 0.5f, 0.5f, 0.5f},{0,0,1}}, {{-0.5f, 0.5f, 0.5f},{0,0,1}},
        {{ 0.5f,-0.5f,-0.5f},{0,0,-1}}, {{-0.5f,-0.5f,-0.5f},{0,0,-1}}, {{-0.5f, 0.5f,-0.5f},{0,0,-1}}, {{ 0.5f, 0.5f,-0.5f},{0,0,-1}},
        {{-0.5f, 0.5f, 0.5f},{0,1,0}}, {{ 0.5f, 0.5f, 0.5f},{0,1,0}}, {{ 0.5f, 0.5f,-0.5f},{0,1,0}}, {{-0.5f, 0.5f,-0.5f},{0,1,0}},
        {{-0.5f,-0.5f,-0.5f},{0,-1,0}}, {{ 0.5f,-0.5f,-0.5f},{0,-1,0}}, {{ 0.5f,-0.5f, 0.5f},{0,-1,0}}, {{-0.5f,-0.5f, 0.5f},{0,-1,0}},
        {{ 0.5f,-0.5f, 0.5f},{1,0,0}}, {{ 0.5f,-0.5f,-0.5f},{1,0,0}}, {{ 0.5f, 0.5f,-0.5f},{1,0,0}}, {{ 0.5f, 0.5f, 0.5f},{1,0,0}},
        {{-0.5f,-0.5f,-0.5f},{-1,0,0}}, {{-0.5f,-0.5f, 0.5f},{-1,0,0}}, {{-0.5f, 0.5f, 0.5f},{-1,0,0}}, {{-0.5f, 0.5f,-0.5f},{-1,0,0}},
    };
    const uint16_t boxIdx[36] = {
        0,1,2, 0,2,3, 4,5,6, 4,6,7, 8,9,10, 8,10,11,
        12,13,14, 12,14,15, 16,17,18, 16,18,19, 20,21,22, 20,22,23
    };
    self.boxMesh = [self meshFromVertices:boxVerts vertexCount:24 indices:boxIdx indexCount:36];

    // 2. Unit Octahedron (flat-shaded)
    const simd_float3 octP[6] = {{0,1,0},{1,0,0},{0,0,1},{-1,0,0},{0,0,-1},{0,-1,0}};
    const uint16_t octF[8][3] = {
        {0,2,1},{0,1,4},{0,4,3},{0,3,2},
        {5,1,2},{5,4,1},{5,3,4},{5,2,3}
    };
    XRG3DLitVertex octVerts[24];
    uint16_t octIdx[24];
    for (int f = 0; f < 8; f++) {
        simd_float3 p0 = octP[octF[f][0]], p1 = octP[octF[f][1]], p2 = octP[octF[f][2]];
        simd_float3 n = simd_normalize(simd_cross(p1 - p0, p2 - p0));
        octVerts[f * 3 + 0] = (XRG3DLitVertex){p0, n};
        octVerts[f * 3 + 1] = (XRG3DLitVertex){p1, n};
        octVerts[f * 3 + 2] = (XRG3DLitVertex){p2, n};
        octIdx[f * 3 + 0] = (uint16_t)(f * 3 + 0);
        octIdx[f * 3 + 1] = (uint16_t)(f * 3 + 1);
        octIdx[f * 3 + 2] = (uint16_t)(f * 3 + 2);
    }
    self.octaMesh = [self meshFromVertices:octVerts vertexCount:24 indices:octIdx indexCount:24];

    // 3. Unit Cylinder (16 segments, radius 1, height 1)
    const int segs = 16;
    NSMutableData *cV = [NSMutableData data];
    NSMutableData *cI = [NSMutableData data];
    for (int i = 0; i < segs; i++) {
        float a0 = (float)i / (float)segs * (float)(M_PI * 2.0);
        float a1 = (float)(i + 1) / (float)segs * (float)(M_PI * 2.0);
        simd_float3 b0 = {cosf(a0), -0.5f, sinf(a0)}, b1 = {cosf(a1), -0.5f, sinf(a1)};
        simd_float3 t0 = {cosf(a0),  0.5f, sinf(a0)}, t1 = {cosf(a1),  0.5f, sinf(a1)};
        simd_float3 n0 = {cosf(a0), 0, sinf(a0)}, n1 = {cosf(a1), 0, sinf(a1)};
        uint16_t base = (uint16_t)(cV.length / sizeof(XRG3DLitVertex));
        XRG3DLitVertex side[4] = {{b0, n0}, {b1, n1}, {t1, n1}, {t0, n0}};
        [cV appendBytes:side length:sizeof(side)];
        uint16_t si[6] = {base, (uint16_t)(base+2), (uint16_t)(base+1), base, (uint16_t)(base+3), (uint16_t)(base+2)};
        [cI appendBytes:si length:sizeof(si)];
    }
    self.cylMesh = [self meshFromVertices:cV.bytes
                              vertexCount:cV.length / sizeof(XRG3DLitVertex)
                                  indices:cI.bytes
                               indexCount:cI.length / sizeof(uint16_t)];

    // 4. Torus ring (major 1.0, minor 0.05)
    const int majSeg = 36, minSeg = 8;
    NSMutableData *tV = [NSMutableData data];
    NSMutableData *tI = [NSMutableData data];
    for (int i = 0; i <= majSeg; i++) {
        float u = (float)i / (float)majSeg * (float)(M_PI * 2.0);
        simd_float3 center = {cosf(u), 0, sinf(u)};
        for (int j = 0; j <= minSeg; j++) {
            float v = (float)j / (float)minSeg * (float)(M_PI * 2.0);
            simd_float3 n = {cosf(v) * cosf(u), sinf(v), cosf(v) * sinf(u)};
            simd_float3 p = center + n * 0.045f;
            XRG3DLitVertex vx = {p, n};
            [tV appendBytes:&vx length:sizeof(vx)];
        }
    }
    for (int i = 0; i < majSeg; i++) {
        for (int j = 0; j < minSeg; j++) {
            uint16_t a = (uint16_t)(i * (minSeg + 1) + j);
            uint16_t b = (uint16_t)((i + 1) * (minSeg + 1) + j);
            uint16_t c = (uint16_t)((i + 1) * (minSeg + 1) + j + 1);
            uint16_t d = (uint16_t)(i * (minSeg + 1) + j + 1);
            uint16_t tri[6] = {a, b, c, a, c, d};
            [tI appendBytes:tri length:sizeof(tri)];
        }
    }
    self.torusMesh = [self meshFromVertices:tV.bytes
                                vertexCount:tV.length / sizeof(XRG3DLitVertex)
                                    indices:tI.bytes
                                 indexCount:tI.length / sizeof(uint16_t)];

    // 5. Floor reference grid
    NSMutableData *gData = [NSMutableData data];
    simd_float4 gCol = simd_make_float4(0.18f, 0.30f, 0.48f, 0.35f);
    for (int i = -48; i <= 48; i += 6) {
        XRG3DColorVertex l1[2] = { {{(float)i, -7.5f, -48}, gCol}, {{(float)i, -7.5f, 48}, gCol} };
        XRG3DColorVertex l2[2] = { {{-48, -7.5f, (float)i}, gCol}, {{48, -7.5f, (float)i}, gCol} };
        [gData appendBytes:l1 length:sizeof(l1)];
        [gData appendBytes:l2 length:sizeof(l2)];
    }
    self.gridBuffer = [self.device newBufferWithBytes:gData.bytes length:gData.length options:MTLResourceStorageModeShared];
    self.gridVertexCount = gData.length / sizeof(XRG3DColorVertex);
}

- (void)buildWaterfallResources {
    NSUInteger bufBytes = XRG_WF_BINS * XRG_WF_SLICES * sizeof(float);
    NSMutableArray<id<MTLBuffer>> *ringBufs = [NSMutableArray arrayWithCapacity:XRG_MAX_INFLIGHT_FRAMES];
    for (NSUInteger i = 0; i < XRG_MAX_INFLIGHT_FRAMES; i++) {
        id<MTLBuffer> buf = [self.device newBufferWithLength:bufBytes options:MTLResourceStorageModeShared];
        if (buf) {
            memset(buf.contents, 0, bufBytes);
            [ringBufs addObject:buf];
        }
        _wfSlotDirty[i] = YES;
    }
    self.wfRingBuffers = [ringBufs copy];

    // Mesh triangle indices
    NSUInteger numQuads = (XRG_WF_BINS - 1) * (XRG_WF_SLICES - 1);
    NSMutableData *idxData = [NSMutableData dataWithCapacity:numQuads * 6 * sizeof(uint32_t)];
    for (uint32_t z = 0; z < XRG_WF_SLICES - 1; z++) {
        for (uint32_t x = 0; x < XRG_WF_BINS - 1; x++) {
            uint32_t a = z * XRG_WF_BINS + x;
            uint32_t b = a + 1;
            uint32_t c = (z + 1) * XRG_WF_BINS + x;
            uint32_t d = c + 1;
            uint32_t tri[6] = {a, c, b, b, c, d};
            [idxData appendBytes:tri length:sizeof(tri)];
        }
    }
    self.wfMeshIndexBuffer = [self.device newBufferWithBytes:idxData.bytes length:idxData.length options:MTLResourceStorageModeShared];
    self.wfMeshIndexCount = numQuads * 6;

    // Mesh3D raised ridge overlay (every 2nd slice)
    NSMutableData *mrData = [NSMutableData dataWithCapacity:(XRG_WF_SLICES / 2) * (XRG_WF_BINS - 1) * 2 * sizeof(uint32_t)];
    for (uint32_t z = 0; z < XRG_WF_SLICES; z += 2) {
        for (uint32_t x = 0; x < XRG_WF_BINS - 1; x++) {
            uint32_t a = z * XRG_WF_BINS + x;
            uint32_t b = a + 1;
            uint32_t pair[2] = {a, b};
            [mrData appendBytes:pair length:sizeof(pair)];
        }
    }
    self.wfMeshRidgeIndexBuffer = [self.device newBufferWithBytes:mrData.bytes length:mrData.length options:MTLResourceStorageModeShared];
    self.wfMeshRidgeIndexCount = mrData.length / sizeof(uint32_t);

    // Neon ridges line segments (all slices)
    NSUInteger ridgeSegs = XRG_WF_SLICES * (XRG_WF_BINS - 1);
    NSMutableData *rData = [NSMutableData dataWithCapacity:ridgeSegs * 2 * sizeof(uint32_t)];
    for (uint32_t z = 0; z < XRG_WF_SLICES; z++) {
        for (uint32_t x = 0; x < XRG_WF_BINS - 1; x++) {
            uint32_t a = z * XRG_WF_BINS + x;
            uint32_t b = a + 1;
            uint32_t pair[2] = {a, b};
            [rData appendBytes:pair length:sizeof(pair)];
        }
    }
    self.wfRidgeIndexBuffer = [self.device newBufferWithBytes:rData.bytes length:rData.length options:MTLResourceStorageModeShared];
    self.wfRidgeIndexCount = ridgeSegs * 2;
}

- (void)ensureOffscreenTexturesForSize:(CGSize)size {
    NSUInteger w = (NSUInteger)MAX(1.0, size.width);
    NSUInteger h = (NSUInteger)MAX(1.0, size.height);
    if (self.sceneColorTex && self.sceneColorTex.width == w && self.sceneColorTex.height == h) return;

    MTLTextureDescriptor *cDesc = [MTLTextureDescriptor texture2DDescriptorWithPixelFormat:MTLPixelFormatRGBA16Float
                                                                                     width:w height:h mipmapped:NO];
    cDesc.usage = MTLTextureUsageRenderTarget | MTLTextureUsageShaderRead;
    cDesc.storageMode = MTLStorageModePrivate;
    self.sceneColorTex = [self.device newTextureWithDescriptor:cDesc];

    MTLTextureDescriptor *dDesc = [MTLTextureDescriptor texture2DDescriptorWithPixelFormat:MTLPixelFormatDepth32Float
                                                                                     width:w height:h mipmapped:NO];
    dDesc.usage = MTLTextureUsageRenderTarget;
    dDesc.storageMode = MTLStorageModePrivate;
    self.depthTex = [self.device newTextureWithDescriptor:dDesc];

    // Quarter-resolution bloom targets reduce GPU fill-rate while smoothing the glow halo.
    NSUInteger bw = MAX((NSUInteger)1, w / 4);
    NSUInteger bh = MAX((NSUInteger)1, h / 4);
    MTLTextureDescriptor *bDesc = [MTLTextureDescriptor texture2DDescriptorWithPixelFormat:MTLPixelFormatRGBA16Float
                                                                                     width:bw height:bh mipmapped:NO];
    bDesc.usage = MTLTextureUsageRenderTarget | MTLTextureUsageShaderRead;
    bDesc.storageMode = MTLStorageModePrivate;
    self.bloomTexA = [self.device newTextureWithDescriptor:bDesc];
    self.bloomTexB = [self.device newTextureWithDescriptor:bDesc];
}

#pragma mark - Overlay HUD

- (void)setupHUD {
    NSVisualEffectView *top = [[NSVisualEffectView alloc] initWithFrame:NSZeroRect];
    if (@available(macOS 10.14, *)) {
        top.material = NSVisualEffectMaterialHUDWindow;
    } else {
        top.material = NSVisualEffectMaterialPopover;
    }
    top.blendingMode = NSVisualEffectBlendingModeWithinWindow;
    top.state = NSVisualEffectStateActive;
    top.wantsLayer = YES;
    top.layer.cornerRadius = 10.0;
    top.translatesAutoresizingMaskIntoConstraints = NO;
    [self addSubview:top];
    self.topBar = top;

    NSSegmentedControl *seg = [NSSegmentedControl segmentedControlWithLabels:@[@"Topology", @"Waterfall", @"Ribbons"]
                                                               trackingMode:NSSegmentSwitchTrackingSelectOne
                                                                     target:self
                                                                     action:@selector(hudSceneChanged:)];
    seg.selectedSegment = 0;
    self.sceneSegment = seg;

    NSTextField *badge = [NSTextField labelWithString:@"METAL"];
    if (@available(macOS 10.15, *)) {
        badge.font = [NSFont monospacedSystemFontOfSize:10.0 weight:NSFontWeightBold];
    } else {
        badge.font = [NSFont monospacedDigitSystemFontOfSize:10.0 weight:NSFontWeightBold];
    }
    if (@available(macOS 10.14, *)) {
        badge.textColor = [NSColor controlAccentColor];
    } else {
        badge.textColor = [NSColor systemBlueColor];
    }

    NSTextField *metrics = [NSTextField labelWithString:@"CPU 0%  GPU 0%  MEM 0%"];
    metrics.font = [NSFont monospacedDigitSystemFontOfSize:11.0 weight:NSFontWeightMedium];
    self.metricsLabel = metrics;

    NSButton *orbitBtn = [NSButton buttonWithTitle:@"Orbit" target:self action:@selector(hudToggleOrbit:)];
    [orbitBtn setButtonType:NSButtonTypePushOnPushOff];
    orbitBtn.bezelStyle = NSBezelStyleInline;
    self.orbitButton = orbitBtn;

    NSButton *resetBtn = [NSButton buttonWithTitle:@"Reset" target:self action:@selector(hudResetCam:)];
    resetBtn.bezelStyle = NSBezelStyleInline;

    NSButton *prefsBtn = [NSButton buttonWithTitle:@"Prefs" target:self action:@selector(hudOpenPrefs:)];
    prefsBtn.bezelStyle = NSBezelStyleInline;

    NSStackView *topStack = [NSStackView stackViewWithViews:@[seg, badge, metrics, orbitBtn, resetBtn, prefsBtn]];
    topStack.orientation = NSUserInterfaceLayoutOrientationHorizontal;
    topStack.spacing = 10.0;
    topStack.translatesAutoresizingMaskIntoConstraints = NO;
    [top addSubview:topStack];

    [NSLayoutConstraint activateConstraints:@[
        [topStack.leadingAnchor constraintEqualToAnchor:top.leadingAnchor constant:10],
        [topStack.trailingAnchor constraintEqualToAnchor:top.trailingAnchor constant:-10],
        [topStack.topAnchor constraintEqualToAnchor:top.topAnchor constant:6],
        [topStack.bottomAnchor constraintEqualToAnchor:top.bottomAnchor constant:-6],
        [top.topAnchor constraintEqualToAnchor:self.topAnchor constant:12],
        [top.leadingAnchor constraintEqualToAnchor:self.leadingAnchor constant:14],
    ]];

    // Bottom bar
    NSVisualEffectView *bot = [[NSVisualEffectView alloc] initWithFrame:NSZeroRect];
    if (@available(macOS 10.14, *)) {
        bot.material = NSVisualEffectMaterialHUDWindow;
    } else {
        bot.material = NSVisualEffectMaterialPopover;
    }
    bot.blendingMode = NSVisualEffectBlendingModeWithinWindow;
    bot.state = NSVisualEffectStateActive;
    bot.wantsLayer = YES;
    bot.layer.cornerRadius = 10.0;
    bot.translatesAutoresizingMaskIntoConstraints = NO;
    [self addSubview:bot];
    self.bottomBar = bot;

    NSPopUpButton *ctxStyle = [[NSPopUpButton alloc] initWithFrame:NSZeroRect pullsDown:NO];
    ctxStyle.target = self;
    ctxStyle.action = @selector(hudContextStyleChanged:);
    self.contextStylePop = ctxStyle;

    NSPopUpButton *ctxCmap = [[NSPopUpButton alloc] initWithFrame:NSZeroRect pullsDown:NO];
    [ctxCmap addItemsWithTitles:@[@"XRG Theme", @"Inferno", @"Magma", @"Plasma", @"Viridis"]];
    ctxCmap.target = self;
    ctxCmap.action = @selector(hudColormapChanged:);
    self.contextCmapPop = ctxCmap;

    NSTextField *bloomLbl = [NSTextField labelWithString:@"Bloom"];
    bloomLbl.font = [NSFont systemFontOfSize:10.5];
    bloomLbl.textColor = [NSColor secondaryLabelColor];

    NSSlider *bloomSlider = [NSSlider sliderWithValue:0.75 minValue:0.0 maxValue:2.0 target:self action:@selector(hudBloomChanged:)];
    bloomSlider.continuous = YES;
    bloomSlider.controlSize = NSControlSizeSmall;
    bloomSlider.translatesAutoresizingMaskIntoConstraints = NO;
    [bloomSlider.widthAnchor constraintEqualToConstant:72.0].active = YES;
    self.bloomSlider = bloomSlider;

    NSTextField *bloomVal = [NSTextField labelWithString:@"75%"];
    bloomVal.font = [NSFont monospacedDigitSystemFontOfSize:10.5 weight:NSFontWeightMedium];
    bloomVal.alignment = NSTextAlignmentRight;
    bloomVal.translatesAutoresizingMaskIntoConstraints = NO;
    [bloomVal.widthAnchor constraintEqualToConstant:36.0].active = YES;
    self.bloomValueLabel = bloomVal;

    NSStackView *bloomStack = [NSStackView stackViewWithViews:@[bloomLbl, bloomSlider, bloomVal]];
    bloomStack.orientation = NSUserInterfaceLayoutOrientationHorizontal;
    bloomStack.spacing = 4.0;
    self.bloomStack = bloomStack;

    NSTextField *audioLbl = [NSTextField labelWithString:@""];
    audioLbl.font = [NSFont systemFontOfSize:11.0];
    audioLbl.textColor = [NSColor secondaryLabelColor];
    self.audioStatusLabel = audioLbl;

    NSTextField *hint = [NSTextField labelWithString:@"Drag: Orbit · Scroll: Zoom · H: Hide HUD"];
    hint.font = [NSFont systemFontOfSize:10.5];
    hint.textColor = [NSColor secondaryLabelColor];

    NSStackView *botStack = [NSStackView stackViewWithViews:@[ctxStyle, ctxCmap, bloomStack, audioLbl, hint]];
    botStack.orientation = NSUserInterfaceLayoutOrientationHorizontal;
    botStack.spacing = 10.0;
    botStack.translatesAutoresizingMaskIntoConstraints = NO;
    [bot addSubview:botStack];

    [NSLayoutConstraint activateConstraints:@[
        [botStack.leadingAnchor constraintEqualToAnchor:bot.leadingAnchor constant:10],
        [botStack.trailingAnchor constraintEqualToAnchor:bot.trailingAnchor constant:-10],
        [botStack.topAnchor constraintEqualToAnchor:bot.topAnchor constant:6],
        [botStack.bottomAnchor constraintEqualToAnchor:bot.bottomAnchor constant:-6],
        [bot.bottomAnchor constraintEqualToAnchor:self.bottomAnchor constant:-12],
        [bot.leadingAnchor constraintEqualToAnchor:self.leadingAnchor constant:14],
    ]];

    [self syncHUDControls];
}

- (void)syncHUDControls {
    self.sceneSegment.selectedSegment = (NSInteger)self.sceneMode;
    [self.contextStylePop removeAllItems];
    if (self.sceneMode == XRG3DSceneModeTopology) {
        [self.contextStylePop addItemsWithTitles:@[@"Tactical", @"Polyhedra", @"Hollow", @"Thermal Heat"]];
        [self.contextStylePop selectItemAtIndex:(NSInteger)self.visualStyle];
        self.contextStylePop.hidden = NO;
        self.contextCmapPop.hidden = YES;
    } else if (self.sceneMode == XRG3DSceneModeWaterfall) {
        [self.contextStylePop addItemsWithTitles:@[@"3D Mesh", @"Neon Ridges", @"2D Top-Down"]];
        [self.contextStylePop selectItemAtIndex:(NSInteger)self.waterfallStyle];
        [self.contextCmapPop selectItemAtIndex:(NSInteger)self.colormap];
        self.contextStylePop.hidden = NO;
        self.contextCmapPop.hidden = NO;
    } else {
        self.contextStylePop.hidden = YES;
        self.contextCmapPop.hidden = YES;
    }

    BOOL showBloom = self.bloomEnabled && self.isDark;
    self.bloomStack.hidden = !showBloom;
    if (self.window.firstResponder != self.bloomSlider) {
        self.bloomSlider.doubleValue = self.bloomStrength;
    }
    self.bloomValueLabel.stringValue = [NSString stringWithFormat:@"%d%%", (int)lrintf(self.bloomStrength * 100.0f)];
}

- (void)hudSceneChanged:(NSSegmentedControl *)sender {
    XRG3DSceneMode mode = (XRG3DSceneMode)sender.selectedSegment;
    self.sceneMode = mode;
    [self syncHUDControls];
    [self resetCamera];
    if ([self.rendererDelegate respondsToSelector:@selector(renderer:didSelectSceneMode:)]) {
        [self.rendererDelegate renderer:self didSelectSceneMode:mode];
    }
}

- (void)hudContextStyleChanged:(NSPopUpButton *)sender {
    NSInteger idx = sender.indexOfSelectedItem;
    if (self.sceneMode == XRG3DSceneModeTopology) {
        self.visualStyle = (XRG3DVisualStyle)idx;
        if ([self.rendererDelegate respondsToSelector:@selector(renderer:didSelectVisualStyle:)]) {
            [self.rendererDelegate renderer:self didSelectVisualStyle:self.visualStyle];
        }
    } else if (self.sceneMode == XRG3DSceneModeWaterfall) {
        self.waterfallStyle = (XRG3DWaterfallStyle)idx;
        if (self.waterfallStyle == XRG3DWaterfallStyleTopDown2D) {
            self.targetCamPitch = 1.54f;
            self.targetCamYaw = 0.0f;
            self.targetCamDistance = 82.0f;
            self.targetCamTarget = simd_make_float3(0, 0, 0);
        }
        if ([self.rendererDelegate respondsToSelector:@selector(renderer:didSelectWaterfallStyle:)]) {
            [self.rendererDelegate renderer:self didSelectWaterfallStyle:self.waterfallStyle];
        }
    }
}

- (void)hudColormapChanged:(NSPopUpButton *)sender {
    self.colormap = (XRG3DColormap)sender.indexOfSelectedItem;
    if ([self.rendererDelegate respondsToSelector:@selector(renderer:didSelectColormap:)]) {
        [self.rendererDelegate renderer:self didSelectColormap:self.colormap];
    }
}

- (void)hudBloomChanged:(NSSlider *)sender {
    float val = fminf(2.0f, fmaxf(0.0f, sender.floatValue));
    self.bloomStrength = val;
    self.bloomValueLabel.stringValue = [NSString stringWithFormat:@"%d%%", (int)lrintf(val * 100.0f)];
    NSTimeInterval now = [NSDate timeIntervalSinceReferenceDate];
    if (now - _lastBloomReportTime > 0.08 || [NSEvent pressedMouseButtons] == 0) {
        _lastBloomReportTime = now;
        if ([self.rendererDelegate respondsToSelector:@selector(renderer:didChangeBloomStrength:)]) {
            [self.rendererDelegate renderer:self didChangeBloomStrength:val];
        }
    }
}

- (void)hudToggleOrbit:(NSButton *)sender {
    self.autoOrbit = (sender.state == NSControlStateValueOn);
}

- (void)hudResetCam:(id)sender {
    (void)sender;
    [self resetCamera];
}

- (void)hudOpenPrefs:(id)sender {
    (void)sender;
    if ([self.rendererDelegate respondsToSelector:@selector(rendererDidRequestOpenPreferences:)]) {
        [self.rendererDelegate rendererDidRequestOpenPreferences:self];
    }
}

- (void)setupKeyMonitor {
    __weak typeof(self) weakSelf = self;
    self.keyMonitor = [NSEvent addLocalMonitorForEventsMatchingMask:NSEventMaskKeyDown handler:^NSEvent *(NSEvent *event) {
        __strong typeof(weakSelf) strongSelf = weakSelf;
        if (!strongSelf || !strongSelf.window.isKeyWindow) return event;
        if ([event.charactersIgnoringModifiers.lowercaseString isEqualToString:@"h"]) {
            strongSelf.hudHidden = !strongSelf.hudHidden;
            strongSelf.topBar.hidden = strongSelf.hudHidden;
            strongSelf.bottomBar.hidden = strongSelf.hudHidden;
            return nil;
        }
        return event;
    }];
}

#pragma mark - Mouse Orbit / Pan / Zoom

- (void)mouseDragged:(NSEvent *)event {
    if (event.modifierFlags & NSEventModifierFlagOption) {
        [self panWithDeltaX:(float)event.deltaX deltaY:(float)event.deltaY];
    } else {
        self.targetCamYaw -= (float)event.deltaX * 0.008f;
        self.targetCamPitch = fminf(1.54f, fmaxf(-1.2f, self.targetCamPitch + (float)event.deltaY * 0.008f));
    }
}

- (void)rightMouseDragged:(NSEvent *)event {
    [self panWithDeltaX:(float)event.deltaX deltaY:(float)event.deltaY];
}

- (void)panWithDeltaX:(float)dx deltaY:(float)dy {
    float scale = self.targetCamDistance * 0.0015f;
    simd_float3 right = simd_make_float3(cosf(self.targetCamYaw), 0, -sinf(self.targetCamYaw));
    simd_float3 target = self.targetCamTarget - right * dx * scale;
    target.y += dy * scale;
    self.targetCamTarget = target;
}

- (void)scrollWheel:(NSEvent *)event {
    self.targetCamDistance = fminf(240.0f, fmaxf(12.0f, self.targetCamDistance - (float)event.scrollingDeltaY * 0.8f));
}

- (void)mouseDown:(NSEvent *)event {
    if (event.clickCount == 2) {
        [self resetCamera];
    }
    [super mouseDown:event];
}

#pragma mark - XRG3DRendererView

- (void)applyTelemetrySnapshot:(XRGTelemetrySnapshot *)snapshot {
    self.latestSnapshot = snapshot;
    if (snapshot.cpuCores.count > 0) {
        NSMutableArray<NSNumber *> *fast = [NSMutableArray arrayWithCapacity:snapshot.cpuCores.count];
        for (NSDictionary *c in snapshot.cpuCores) {
            [fast addObject:c[@"fast"] ?: @(0)];
        }
        self.fastCPUValues = fast;
    }
    double net = [snapshot.network[@"rxBps"] doubleValue] + [snapshot.network[@"txBps"] doubleValue];
    double gpu = snapshot.gpus.count > 0 ? [snapshot.gpus[0][@"utilization"] doubleValue] : 0.0;
    double mem = [snapshot.memory[@"usedPercent"] doubleValue];
    NSString *netStr = net >= 1048576.0 ? [NSString stringWithFormat:@"%.1f MB/s", net / 1048576.0]
                                        : [NSString stringWithFormat:@"%.0f KB/s", net / 1024.0];
    NSString *metricsStr = [NSString stringWithFormat:@"CPU %.0f%%  GPU %.0f%%  MEM %.0f%%  NET %@",
                            snapshot.cpuAverage, gpu, mem, netStr];
    if (![self.metricsLabel.stringValue isEqualToString:metricsStr]) {
        self.metricsLabel.stringValue = metricsStr;
    }
    NSString *audioStr = snapshot.audioStatus ?: @"";
    if (![self.audioStatusLabel.stringValue isEqualToString:audioStr]) {
        self.audioStatusLabel.stringValue = audioStr;
    }

    // Pre-cache normalized ribbon series at 1 Hz snapshot cadence so 60 fps rendering allocates nothing.
    NSArray *cpuH = snapshot.cpuHistory ?: @[];
    NSArray *gpuH = (snapshot.gpus.count > 0 && snapshot.gpus[0][@"history"]) ? snapshot.gpus[0][@"history"] : @[];
    NSArray *memH = snapshot.memory[@"history"] ?: @[];
    NSArray *diskR = snapshot.disk[@"readHistory"] ?: @[];
    NSArray *diskW = snapshot.disk[@"writeHistory"] ?: @[];
    NSArray *netRx = snapshot.network[@"rxHistory"] ?: @[];
    NSArray *netTx = snapshot.network[@"txHistory"] ?: @[];

    float maxVals[5] = {
        100.0f,
        100.0f,
        100.0f,
        fmaxf(1048576.0f, [snapshot.disk[@"maxBps"] floatValue]),
        fmaxf(1024.0f, [snapshot.network[@"maxBps"] floatValue]),
    };

    NSArray *primary[5] = { cpuH, gpuH, memH, diskR, netRx };
    NSArray *secondary[5] = { nil, nil, nil, diskW, netTx };
    for (int s = 0; s < 5; s++) {
        NSArray *a = primary[s];
        NSArray *b = secondary[s];
        NSInteger cnt = (NSInteger)a.count;
        float invMax = 1.0f / fmaxf(1.0f, maxVals[s]);
        for (int i = 0; i < XRG_RIBBON_LEN; i++) {
            NSInteger srcIdx = i - (XRG_RIBBON_LEN - cnt);
            float raw = 0.0f;
            if (srcIdx >= 0 && srcIdx < cnt) {
                raw = [a[(NSUInteger)srcIdx] floatValue];
                if (b && (NSUInteger)srcIdx < b.count) {
                    raw += [b[(NSUInteger)srcIdx] floatValue];
                }
            }
            _ribbonNorm[s][i] = fminf(1.0f, fmaxf(0.0f, raw * invMax));
        }
    }
}

- (void)applyFastCPUValues:(NSArray<NSNumber *> *)fastValues {
    self.fastCPUValues = fastValues;
}

- (void)applyWaterfallRow:(const float *)bins128 count:(NSUInteger)count {
    if (!bins128 || count == 0) return;
    NSUInteger rowOffset = (NSUInteger)self.waterfallRingHead * XRG_WF_BINS;
    memset(&_wfRingCPU[rowOffset], 0, XRG_WF_BINS * sizeof(float));
    NSUInteger n = MIN(count, (NSUInteger)XRG_WF_BINS);
    for (NSUInteger i = 0; i < n; i++) {
        float v = bins128[i];
        _wfRingCPU[rowOffset + i] = isfinite(v) ? fminf(1.0f, fmaxf(0.0f, v)) : 0.0f;
    }
    self.waterfallRingHead = (self.waterfallRingHead + 1) % XRG_WF_SLICES;
    for (NSUInteger s = 0; s < XRG_MAX_INFLIGHT_FRAMES; s++) {
        _wfSlotDirty[s] = YES;
    }
}

- (void)applyThemePalette:(NSDictionary *)themeDict {
    if (!themeDict || themeDict.count == 0) return;
    self.isDark = [themeDict[@"isDark"] boolValue];
    self.bgColor = XRGColorFromThemeEntry(themeDict[@"background"], self.bgColor);
    self.graphBGColor = XRGColorFromThemeEntry(themeDict[@"graphBG"], self.graphBGColor);
    self.fg1Color = XRGColorFromThemeEntry(themeDict[@"fg1"], self.fg1Color);
    self.fg2Color = XRGColorFromThemeEntry(themeDict[@"fg2"], self.fg2Color);
    self.fg3Color = XRGColorFromThemeEntry(themeDict[@"fg3"], self.fg3Color);
    [self syncHUDControls];
}

- (void)applyConfiguration:(NSDictionary *)configDict {
    if (!configDict) return;
    XRG3DSceneMode prevScene = self.sceneMode;
    XRG3DWaterfallSource prevSource = self.waterfallSource;
    XRG3DWaterfallStyle prevWf = self.waterfallStyle;

    self.sceneMode = (XRG3DSceneMode)[configDict[@"sceneMode"] integerValue];
    self.visualStyle = (XRG3DVisualStyle)[configDict[@"visualStyle"] integerValue];
    self.waterfallSource = (XRG3DWaterfallSource)[configDict[@"waterfallSource"] integerValue];
    self.waterfallStyle = (XRG3DWaterfallStyle)[configDict[@"waterfallStyle"] integerValue];
    self.colormap = (XRG3DColormap)[configDict[@"colormap"] integerValue];
    self.targetFPS = ([configDict[@"targetFPS"] integerValue] == 30) ? 30 : 60;
    self.bloomEnabled = configDict[@"bloomEnabled"] ? [configDict[@"bloomEnabled"] boolValue] : YES;
    float bloomStr = configDict[@"bloomStrength"] ? [configDict[@"bloomStrength"] floatValue] : 0.75f;
    self.bloomStrength = fminf(2.0f, fmaxf(0.0f, bloomStr));

    if (prevSource != self.waterfallSource) {
        memset(_wfRingCPU, 0, sizeof(_wfRingCPU));
        self.waterfallRingHead = 0;
        for (NSUInteger s = 0; s < XRG_MAX_INFLIGHT_FRAMES; s++) {
            _wfSlotDirty[s] = YES;
        }
    }

    if (self.mtkView) {
        self.mtkView.preferredFramesPerSecond = self.targetFPS;
    }
    [self syncHUDControls];
    if (prevScene != self.sceneMode || (self.sceneMode == XRG3DSceneModeWaterfall && prevWf != self.waterfallStyle)) {
        [self resetCamera];
    }
}

- (void)setRenderPaused:(BOOL)paused {
    self.mtkView.paused = paused;
}

- (void)resetCamera {
    self.targetCamTarget = simd_make_float3(0, 0, 0);
    if (self.sceneMode == XRG3DSceneModeWaterfall) {
        if (self.waterfallStyle == XRG3DWaterfallStyleTopDown2D) {
            self.targetCamYaw = 0.0f;
            self.targetCamPitch = 1.54f;
            self.targetCamDistance = 82.0f;
        } else {
            self.targetCamYaw = 0.62f;
            self.targetCamPitch = 0.45f;
            self.targetCamDistance = 82.0f;
        }
    } else if (self.sceneMode == XRG3DSceneModeRibbons) {
        self.targetCamYaw = 0.65f;
        self.targetCamPitch = 0.44f;
        self.targetCamDistance = 76.0f;
    } else {
        self.targetCamYaw = 0.0f;
        self.targetCamPitch = 0.46f;
        self.targetCamDistance = 80.0f;
    }
    if (!self.mtkView) {
        self.camTarget = self.targetCamTarget;
        self.camYaw = self.targetCamYaw;
        self.camPitch = self.targetCamPitch;
        self.camDistance = self.targetCamDistance;
    }
}

- (void)teardown {
    if (self.keyMonitor) {
        [NSEvent removeMonitor:self.keyMonitor];
        self.keyMonitor = nil;
    }
    if (self.mtkView) {
        self.mtkView.paused = YES;
        self.mtkView.delegate = nil;
        [self.mtkView removeFromSuperview];
        self.mtkView = nil;
    }
    self.sceneColorTex = nil;
    self.depthTex = nil;
    self.bloomTexA = nil;
    self.bloomTexB = nil;
    self.wfRingBuffers = nil;
}

#pragma mark - MTKViewDelegate

- (void)mtkView:(MTKView *)view drawableSizeWillChange:(CGSize)size {
    (void)view;
    [self ensureOffscreenTexturesForSize:size];
}

- (void)drawMesh:(XRG3DMetalMesh *)mesh
         encoder:(id<MTLRenderCommandEncoder>)enc
       modelMat:(simd_float4x4)modelMat
       baseColor:(simd_float4)baseColor
        emissive:(simd_float4)emissive
        alphaVal:(float)alphaVal
       wireframe:(BOOL)wireframe
       drawEdges:(BOOL)drawEdges
       edgeColor:(simd_float4)edgeColor {
    XRG3DModelUniforms mu;
    mu.modelMatrix = modelMat;
    mu.baseColor = baseColor;
    mu.emissiveColor = emissive;
    mu.flags = simd_make_float4(alphaVal, wireframe ? 1.0f : 0.0f, 2.5f, 0.0f);

    [enc setRenderPipelineState:self.litPipeline];
    [enc setTriangleFillMode:wireframe ? MTLTriangleFillModeLines : MTLTriangleFillModeFill];
    [enc setVertexBuffer:mesh.vertexBuffer offset:0 atIndex:0];
    [enc setVertexBytes:&mu length:sizeof(mu) atIndex:2];
    [enc setFragmentBytes:&mu length:sizeof(mu) atIndex:2];
    [enc drawIndexedPrimitives:MTLPrimitiveTypeTriangle
                    indexCount:mesh.indexCount
                     indexType:MTLIndexTypeUInt16
                   indexBuffer:mesh.indexBuffer
             indexBufferOffset:0];
    [enc setTriangleFillMode:MTLTriangleFillModeFill];

    if (drawEdges && !wireframe && mesh.edgeVertexBuffer && mesh.edgeVertexCount > 0) {
        // Draw crisp glowing edges via lit pipeline or color pipeline (simple model-space edge tint)
        XRG3DModelUniforms eu = mu;
        eu.baseColor = edgeColor;
        eu.emissiveColor = simd_make_float4(edgeColor.x, edgeColor.y, edgeColor.z, 0.8f);
        eu.flags = simd_make_float4(0.8f, 1.0f, 1.0f, 0.0f);
        [enc setTriangleFillMode:MTLTriangleFillModeLines];
        [enc setVertexBytes:&eu length:sizeof(eu) atIndex:2];
        [enc setFragmentBytes:&eu length:sizeof(eu) atIndex:2];
        [enc drawIndexedPrimitives:MTLPrimitiveTypeTriangle
                        indexCount:mesh.indexCount
                         indexType:MTLIndexTypeUInt16
                       indexBuffer:mesh.indexBuffer
                 indexBufferOffset:0];
        [enc setTriangleFillMode:MTLTriangleFillModeFill];
    }
}

- (void)drawInMTKView:(MTKView *)view {
    id<CAMetalDrawable> drawable = view.currentDrawable;
    if (!drawable) return;
    [self ensureOffscreenTexturesForSize:view.drawableSize];
    if (!self.sceneColorTex || !self.depthTex) return;

    id<MTLCommandBuffer> cmd = [self.commandQueue commandBuffer];
    if (!cmd) return;

    dispatch_semaphore_wait(_inFlightSemaphore, DISPATCH_TIME_FOREVER);
    dispatch_semaphore_t sem = _inFlightSemaphore;
    [cmd addCompletedHandler:^(__unused id<MTLCommandBuffer> buffer) {
        dispatch_semaphore_signal(sem);
    }];

    NSUInteger slot = _frameIndex % XRG_MAX_INFLIGHT_FRAMES;
    _frameIndex++;

    NSTimeInterval now = [NSDate timeIntervalSinceReferenceDate];
    float dt = (float)fmin(0.1, MAX(0.001, now - self.lastFrameTime));
    float elapsed = (float)(now - self.startTime);
    self.lastFrameTime = now;

    if (self.autoOrbit) {
        self.targetCamYaw += dt * 0.25f;
    }

    float camK = 1.0f - expf(-dt * 12.0f);
    self.camYaw += (self.targetCamYaw - self.camYaw) * camK;
    self.camPitch += (self.targetCamPitch - self.camPitch) * camK;
    self.camDistance += (self.targetCamDistance - self.camDistance) * camK;
    self.camTarget += (self.targetCamTarget - self.camTarget) * camK;

    float aspect = (float)view.drawableSize.width / (float)MAX(1.0, view.drawableSize.height);
    float cp = cosf(self.camPitch), sp = sinf(self.camPitch);
    simd_float3 eye = self.camTarget + simd_make_float3(
        self.camDistance * cp * sinf(self.camYaw),
        self.camDistance * sp,
        self.camDistance * cp * cosf(self.camYaw)
    );
    simd_float4x4 viewM = XRGMatLookAt(eye, self.camTarget, simd_make_float3(0, 1, 0));
    simd_float4x4 projM = XRGMatPerspective(48.0f * (float)M_PI / 180.0f, aspect, 0.2f, 500.0f);

    float bloomStr = (self.bloomEnabled && self.isDark) ? self.bloomStrength : 0.0f;

    XRG3DFrameUniforms frameU;
    frameU.viewProj = simd_mul(projM, viewM);
    frameU.cameraPos = simd_make_float4(eye, 1.0f);
    frameU.lightDir = simd_make_float4(simd_normalize(simd_make_float3(0.5f, 0.9f, 0.6f)), 0.0f);
    frameU.fg1 = self.fg1Color;
    frameU.fg2 = self.fg2Color;
    frameU.fg3 = self.fg3Color;
    frameU.graphBG = self.graphBGColor;
    frameU.params = simd_make_float4(elapsed, bloomStr, self.isDark ? 1.0f : 0.0f, 0.0f);

    // 1. Offscreen 3D Scene Pass
    MTLRenderPassDescriptor *sceneRP = [MTLRenderPassDescriptor renderPassDescriptor];
    sceneRP.colorAttachments[0].texture = self.sceneColorTex;
    sceneRP.colorAttachments[0].loadAction = MTLLoadActionClear;
    sceneRP.colorAttachments[0].storeAction = MTLStoreActionStore;
    simd_float4 bg = (self.visualStyle == XRG3DVisualStyleThermalHeat && self.isDark)
        ? simd_make_float4(0.02f, 0.03f, 0.06f, 1.0f) : self.bgColor;
    sceneRP.colorAttachments[0].clearColor = MTLClearColorMake(bg.x, bg.y, bg.z, 1.0);

    sceneRP.depthAttachment.texture = self.depthTex;
    sceneRP.depthAttachment.loadAction = MTLLoadActionClear;
    sceneRP.depthAttachment.storeAction = MTLStoreActionDontCare;
    sceneRP.depthAttachment.clearDepth = 1.0;

    id<MTLRenderCommandEncoder> enc = [cmd renderCommandEncoderWithDescriptor:sceneRP];
    [enc setDepthStencilState:self.depthWriteState];
    [enc setVertexBytes:&frameU length:sizeof(frameU) atIndex:1];
    [enc setFragmentBytes:&frameU length:sizeof(frameU) atIndex:1];

    // Floor Grid (unless 2D Top-Down Waterfall)
    if (!(self.sceneMode == XRG3DSceneModeWaterfall && self.waterfallStyle == XRG3DWaterfallStyleTopDown2D)) {
        [enc setRenderPipelineState:self.colorPipeline];
        [enc setVertexBuffer:self.gridBuffer offset:0 atIndex:0];
        [enc drawPrimitives:MTLPrimitiveTypeLine vertexStart:0 vertexCount:self.gridVertexCount];
    }

    if (self.sceneMode == XRG3DSceneModeTopology) {
        [self encodeTopologyPass:enc dt:dt elapsed:elapsed];
    } else if (self.sceneMode == XRG3DSceneModeWaterfall) {
        [self encodeWaterfallPass:enc frameSlot:slot];
    } else {
        [self encodeRibbonsPass:enc];
    }
    [enc endEncoding];

    // 2. Bloom Post-Process
    if (bloomStr > 0.001f && self.brightPassPipeline && self.blurPipeline && self.bloomTexA && self.bloomTexB) {
        MTLRenderPassDescriptor *bpRP = [MTLRenderPassDescriptor renderPassDescriptor];
        bpRP.colorAttachments[0].texture = self.bloomTexA;
        bpRP.colorAttachments[0].loadAction = MTLLoadActionDontCare;
        bpRP.colorAttachments[0].storeAction = MTLStoreActionStore;
        id<MTLRenderCommandEncoder> bpEnc = [cmd renderCommandEncoderWithDescriptor:bpRP];
        [bpEnc setRenderPipelineState:self.brightPassPipeline];
        [bpEnc setFragmentTexture:self.sceneColorTex atIndex:0];
        [bpEnc drawPrimitives:MTLPrimitiveTypeTriangle vertexStart:0 vertexCount:3];
        [bpEnc endEncoding];

        XRG3DBlurParams hBlur = { simd_make_float2(1.0f / (float)self.bloomTexA.width, 0.0f), bloomStr, 0.0f };
        MTLRenderPassDescriptor *hRP = [MTLRenderPassDescriptor renderPassDescriptor];
        hRP.colorAttachments[0].texture = self.bloomTexB;
        hRP.colorAttachments[0].loadAction = MTLLoadActionDontCare;
        hRP.colorAttachments[0].storeAction = MTLStoreActionStore;
        id<MTLRenderCommandEncoder> hEnc = [cmd renderCommandEncoderWithDescriptor:hRP];
        [hEnc setRenderPipelineState:self.blurPipeline];
        [hEnc setFragmentTexture:self.bloomTexA atIndex:0];
        [hEnc setFragmentBytes:&hBlur length:sizeof(hBlur) atIndex:0];
        [hEnc drawPrimitives:MTLPrimitiveTypeTriangle vertexStart:0 vertexCount:3];
        [hEnc endEncoding];

        XRG3DBlurParams vBlur = { simd_make_float2(0.0f, 1.0f / (float)self.bloomTexA.height), bloomStr, 0.0f };
        MTLRenderPassDescriptor *vRP = [MTLRenderPassDescriptor renderPassDescriptor];
        vRP.colorAttachments[0].texture = self.bloomTexA;
        vRP.colorAttachments[0].loadAction = MTLLoadActionDontCare;
        vRP.colorAttachments[0].storeAction = MTLStoreActionStore;
        id<MTLRenderCommandEncoder> vEnc = [cmd renderCommandEncoderWithDescriptor:vRP];
        [vEnc setRenderPipelineState:self.blurPipeline];
        [vEnc setFragmentTexture:self.bloomTexB atIndex:0];
        [vEnc setFragmentBytes:&vBlur length:sizeof(vBlur) atIndex:0];
        [vEnc drawPrimitives:MTLPrimitiveTypeTriangle vertexStart:0 vertexCount:3];
        [vEnc endEncoding];
    }

    // 3. Final Composite to Drawable
    MTLRenderPassDescriptor *compRP = [MTLRenderPassDescriptor renderPassDescriptor];
    compRP.colorAttachments[0].texture = drawable.texture;
    compRP.colorAttachments[0].loadAction = MTLLoadActionDontCare;
    compRP.colorAttachments[0].storeAction = MTLStoreActionStore;
    id<MTLRenderCommandEncoder> compEnc = [cmd renderCommandEncoderWithDescriptor:compRP];
    [compEnc setRenderPipelineState:self.compositePipeline];
    [compEnc setFragmentTexture:self.sceneColorTex atIndex:0];
    [compEnc setFragmentTexture:(self.bloomTexA ?: self.sceneColorTex) atIndex:1];
    XRG3DBlurParams compP = { simd_make_float2(0, 0), bloomStr, 0.0f };
    [compEnc setFragmentBytes:&compP length:sizeof(compP) atIndex:0];
    [compEnc drawPrimitives:MTLPrimitiveTypeTriangle vertexStart:0 vertexCount:3];
    [compEnc endEncoding];

    [cmd presentDrawable:drawable];
    [cmd commit];
}

- (void)encodeTopologyPass:(id<MTLRenderCommandEncoder>)enc dt:(float)dt elapsed:(float)elapsed {
    XRGTelemetrySnapshot *snap = self.latestSnapshot;
    BOOL isPoly = (self.visualStyle == XRG3DVisualStylePolyhedra);
    BOOL isHollow = (self.visualStyle == XRG3DVisualStyleHollow);
    BOOL isHeat = (self.visualStyle == XRG3DVisualStyleThermalHeat);

    float cpuAvg = (float)(snap ? snap.cpuAverage / 100.0 : 0.0);
    float gpuUtil = (snap && snap.gpus.count > 0) ? [snap.gpus[0][@"utilization"] floatValue] / 100.0f : 0.0f;
    float memPct = snap ? [snap.memory[@"usedPercent"] floatValue] / 100.0f : 0.0f;
    float diskMax = snap ? fmaxf(1048576.0f, [snap.disk[@"maxBps"] floatValue]) : 1048576.0f;
    float diskRatio = snap ? fminf(1.0f, ([snap.disk[@"readBps"] floatValue] + [snap.disk[@"writeBps"] floatValue]) / diskMax) : 0.0f;
    float netMax = snap ? fmaxf(1024.0f, [snap.network[@"maxBps"] floatValue]) : 1024.0f;
    float netRatio = snap ? fminf(1.0f, ([snap.network[@"rxBps"] floatValue] + [snap.network[@"txBps"] floatValue]) / netMax) : 0.0f;

    simd_float4 darkBase = simd_make_float4(0.10f, 0.13f, 0.20f, 1.0f);

    // Central SoC Core
    float socScale = 4.8f * (1.0f + sinf(elapsed * (2.0f + cpuAvg * 3.0f)) * (0.03f + cpuAvg * 0.05f));
    simd_float4 socBase = isHeat ? darkBase : self.fg1Color;
    simd_float4 socEm = isHeat ? XRGHeatColor(cpuAvg) : self.fg1Color;
    socEm.w = 0.4f + cpuAvg * 1.1f;
    [self drawMesh:self.octaMesh encoder:enc
          modelMat:XRGMatTRS(simd_make_float3(0, 0, 0), elapsed * (0.35f + cpuAvg), simd_make_float3(socScale, socScale, socScale))
         baseColor:socBase emissive:socEm alphaVal:0.92f wireframe:isHollow drawEdges:isPoly edgeColor:self.fg1Color];

    // SoC Halo Ring
    [self drawMesh:self.torusMesh encoder:enc
          modelMat:XRGMatTRS(simd_make_float3(0, 0, 0), elapsed * 0.6f, simd_make_float3(8.5f, 8.5f, 8.5f))
         baseColor:self.fg1Color emissive:simd_make_float4(self.fg1Color.xyz, 0.8f) alphaVal:0.75f wireframe:isHollow drawEdges:NO edgeColor:self.fg1Color];

    // CPU Core Ring
    NSUInteger nCores = MIN((NSUInteger)XRG_MAX_CPU_CORES, self.fastCPUValues.count ?: (snap ? snap.cpuCores.count : 0));
    float ringR = fmaxf(15.5f, 13.0f + (float)nCores * 0.28f);
    float coreSmoothK = 1.0f - expf(-dt * 12.0f);
    for (NSUInteger i = 0; i < nCores; i++) {
        float target = 0.0f;
        if (i < self.fastCPUValues.count) target = [self.fastCPUValues[i] floatValue] / 100.0f;
        else if (snap && i < snap.cpuCores.count) target = [snap.cpuCores[i][@"total"] floatValue] / 100.0f;
        target = fminf(1.0f, fmaxf(0.0f, target));

        float prev = _smoothedCores[i];
        float val = prev + (target - prev) * coreSmoothK;
        _smoothedCores[i] = val;

        float a = (float)i / (float)nCores * (float)(M_PI * 2.0);
        float px = cosf(a) * ringR, pz = sinf(a) * ringR;
        simd_float4 cEm = isHeat ? XRGHeatColor(val) : self.fg1Color;
        cEm.w = 0.25f + val * 1.25f;

        if (isPoly) {
            float s = 0.9f + val * 1.8f;
            [self drawMesh:self.octaMesh encoder:enc
                  modelMat:XRGMatTRS(simd_make_float3(px, -3.5f + val * 3.5f, pz), elapsed * 0.8f - a, simd_make_float3(s, s, s))
                 baseColor:self.fg1Color emissive:cEm alphaVal:0.92f wireframe:NO drawEdges:YES edgeColor:self.fg2Color];
        } else {
            float h = 0.9f + val * 9.5f;
            [self drawMesh:self.boxMesh encoder:enc
                  modelMat:XRGMatTRS(simd_make_float3(px, -7.5f + h * 0.5f, pz), -a, simd_make_float3(1.5f, h, 1.5f))
                 baseColor:isHeat ? darkBase : self.fg1Color emissive:cEm alphaVal:0.92f wireframe:isHollow drawEdges:NO edgeColor:self.fg2Color];
        }
    }

    // GPU Slab + VRAM Ring
    simd_float3 gpuPos = simd_make_float3(32, 2.5f + sinf(elapsed * 1.2f) * 0.4f, -10);
    simd_float4 gpuEm = isHeat ? XRGHeatColor(gpuUtil) : self.fg2Color;
    gpuEm.w = 0.3f + gpuUtil * 1.1f;
    [self drawMesh:(isPoly ? self.octaMesh : self.boxMesh) encoder:enc
          modelMat:XRGMatTRS(gpuPos, 0.2f, isPoly ? simd_make_float3(4.5f, 4.5f, 4.5f) : simd_make_float3(11.0f, 2.0f, 6.4f))
         baseColor:isHeat ? darkBase : self.fg2Color emissive:gpuEm alphaVal:0.92f wireframe:isHollow drawEdges:isPoly edgeColor:self.fg2Color];
    [self drawMesh:self.torusMesh encoder:enc
          modelMat:XRGMatTRS(gpuPos + simd_make_float3(0, 1.6f, 0), elapsed * (0.4f + gpuUtil * 2.0f), simd_make_float3(4.8f, 4.8f, 4.8f))
         baseColor:self.fg2Color emissive:simd_make_float4(self.fg2Color.xyz, 0.9f) alphaVal:0.85f wireframe:isHollow drawEdges:NO edgeColor:self.fg2Color];

    // Memory Vault
    simd_float3 memPos = simd_make_float3(-32, 1.5f, -10);
    simd_float4 memEm = isHeat ? XRGHeatColor(memPct) : self.fg1Color;
    memEm.w = 0.3f + memPct * 1.0f;
    [self drawMesh:(isPoly ? self.octaMesh : self.cylMesh) encoder:enc
          modelMat:XRGMatTRS(memPos, elapsed * 0.2f, simd_make_float3(4.2f, 6.8f, 4.2f))
         baseColor:isHeat ? darkBase : self.fg1Color emissive:memEm alphaVal:0.88f wireframe:isHollow drawEdges:isPoly edgeColor:self.fg1Color];

    // Disk Monolith
    simd_float3 diskPos = simd_make_float3(22, -1.0f, 26);
    simd_float4 diskEm = isHeat ? XRGHeatColor(diskRatio) : self.fg3Color;
    diskEm.w = 0.25f + diskRatio * 1.1f;
    [self drawMesh:self.cylMesh encoder:enc
          modelMat:XRGMatTRS(diskPos, elapsed * (0.2f + diskRatio * 1.5f), simd_make_float3(3.6f, 7.2f, 3.6f))
         baseColor:isHeat ? darkBase : self.fg3Color emissive:diskEm alphaVal:0.9f wireframe:isHollow drawEdges:isPoly edgeColor:self.fg3Color];

    // Network Beacon
    simd_float3 netPos = simd_make_float3(-22, 0.5f, 26);
    simd_float4 netEm = isHeat ? XRGHeatColor(netRatio) : self.fg1Color;
    netEm.w = 0.25f + netRatio * 1.2f;
    [self drawMesh:self.octaMesh encoder:enc
          modelMat:XRGMatTRS(netPos, -elapsed * (0.3f + netRatio * 2.0f), simd_make_float3(4.0f, 4.0f, 4.0f))
         baseColor:isHeat ? darkBase : self.fg1Color emissive:netEm alphaVal:0.9f wireframe:isHollow drawEdges:isPoly edgeColor:self.fg1Color];

    // Thermal Node (+ fan blades if fans present)
    simd_float3 thermPos = simd_make_float3(0, 6.0f, -32);
    float maxTemp = 0.0f;
    for (NSDictionary *s in snap.thermalSensors) {
        float tv = [s[@"value"] floatValue];
        if (tv > maxTemp && tv <= 150.0f) maxTemp = tv;
    }
    float tempRatio = (snap.thermalSensors.count > 0) ? fminf(1.0f, fmaxf(0.0f, (maxTemp - 25.0f) / 80.0f)) : 0.0f;
    simd_float4 tEm = isHeat ? (snap.thermalSensors.count > 0 ? XRGHeatColor(tempRatio) : simd_make_float4(0.3f, 0.35f, 0.42f, 0.3f)) : self.fg3Color;
    tEm.w = 0.3f + tempRatio * 1.2f;
    [self drawMesh:self.octaMesh encoder:enc
          modelMat:XRGMatTRS(thermPos, elapsed * 0.35f, simd_make_float3(3.8f, 3.8f, 3.8f))
         baseColor:isHeat ? darkBase : self.fg3Color emissive:tEm alphaVal:0.9f wireframe:isHollow drawEdges:isPoly edgeColor:self.fg3Color];

    // Battery (only if present)
    BOOL hasBattery = snap && [snap.battery[@"present"] boolValue];
    simd_float3 batPos = simd_make_float3(0, -1.5f, 34);
    if (hasBattery) {
        float bpct = fminf(1.0f, fmaxf(0.0f, [snap.battery[@"percent"] floatValue] / 100.0f));
        [self drawMesh:self.cylMesh encoder:enc
              modelMat:XRGMatTRS(batPos, 0.0f, simd_make_float3(2.4f, 1.8f + bpct * 5.0f, 2.4f))
             baseColor:self.fg2Color emissive:simd_make_float4(self.fg2Color.xyz, 0.4f + bpct * 0.5f) alphaVal:0.9f wireframe:isHollow drawEdges:isPoly edgeColor:self.fg2Color];
    }

    // Directional Particle Streams along Bezier links
    struct { simd_float3 a; simd_float3 b; float load; simd_float4 col; } busList[6] = {
        { simd_make_float3(0,0,0), gpuPos, gpuUtil, self.fg2Color },
        { simd_make_float3(0,0,0), memPos, memPct, self.fg1Color },
        { memPos, diskPos, diskRatio, self.fg3Color },
        { simd_make_float3(0,0,0), netPos, netRatio, self.fg1Color },
        { simd_make_float3(0,0,0), thermPos, tempRatio, self.fg3Color },
        { simd_make_float3(0,0,0), batPos, hasBattery ? 0.35f : 0.0f, self.fg2Color },
    };
    int activeBuses = hasBattery ? 6 : 5;
    XRG3DColorVertex linkVerts[6 * 2];
    XRG3DParticleVertex pVerts[6 * 24];
    int lvCount = 0, pvCount = 0;

    for (int b = 0; b < activeBuses; b++) {
        simd_float3 a = busList[b].a, dest = busList[b].b;
        simd_float3 mid = (a + dest) * 0.5f + simd_make_float3(0, 8.0f, 0);
        simd_float4 lc = busList[b].col;
        lc.w = 0.25f + busList[b].load * 0.55f;
        linkVerts[lvCount++] = (XRG3DColorVertex){a, lc};
        linkVerts[lvCount++] = (XRG3DColorVertex){dest, lc};

        float speed = 0.12f + busList[b].load * 0.85f;
        for (int p = 0; p < 24; p++) {
            float t = fmodf((float)p / 24.0f + elapsed * speed, 1.0f);
            float omt = 1.0f - t;
            simd_float3 pos = (omt * omt) * a + (2.0f * omt * t) * mid + (t * t) * dest;
            pVerts[pvCount++] = (XRG3DParticleVertex){pos, simd_make_float4(busList[b].col.xyz, 0.95f), 8.0f + busList[b].load * 4.0f, {0,0,0}};
        }
    }

    [enc setDepthStencilState:self.depthReadNoWriteState];
    [enc setRenderPipelineState:self.colorPipeline];
    [enc setVertexBytes:linkVerts length:(NSUInteger)lvCount * sizeof(XRG3DColorVertex) atIndex:0];
    [enc drawPrimitives:MTLPrimitiveTypeLine vertexStart:0 vertexCount:(NSUInteger)lvCount];

    if (self.particlePipeline && pvCount > 0) {
        [enc setRenderPipelineState:self.particlePipeline];
        [enc setVertexBytes:pVerts length:(NSUInteger)pvCount * sizeof(XRG3DParticleVertex) atIndex:0];
        [enc drawPrimitives:MTLPrimitiveTypePoint vertexStart:0 vertexCount:(NSUInteger)pvCount];
    }
    [enc setDepthStencilState:self.depthWriteState];
}

- (void)encodeWaterfallPass:(id<MTLRenderCommandEncoder>)enc frameSlot:(NSUInteger)slot {
    id<MTLBuffer> ringBuf = (slot < self.wfRingBuffers.count) ? self.wfRingBuffers[slot] : nil;
    if (!ringBuf) return;

    if (_wfSlotDirty[slot]) {
        memcpy(ringBuf.contents, _wfRingCPU, sizeof(_wfRingCPU));
        _wfSlotDirty[slot] = NO;
    }

    XRG3DWaterfallUniforms wf;
    memset(&wf, 0, sizeof(wf));
    wf.bins = XRG_WF_BINS;
    wf.slices = XRG_WF_SLICES;
    wf.ringHead = self.waterfallRingHead;
    wf.style = (uint32_t)self.waterfallStyle;
    wf.colormap = (uint32_t)self.colormap;
    wf.width = 88.0f;
    wf.depth = 68.0f;
    wf.maxHeight = 24.0f;
    wf.yOffset = 0.0f;

    [enc setVertexBuffer:ringBuf offset:0 atIndex:3];
    [enc setFragmentBuffer:ringBuf offset:0 atIndex:3];
    [enc setVertexBytes:&wf length:sizeof(wf) atIndex:2];
    [enc setFragmentBytes:&wf length:sizeof(wf) atIndex:2];

    if (self.waterfallStyle == XRG3DWaterfallStyleNeonRidges) {
        [enc setDepthStencilState:self.depthReadNoWriteState];
        [enc setRenderPipelineState:self.waterfallLinesPipeline];
        [enc drawIndexedPrimitives:MTLPrimitiveTypeLine
                        indexCount:self.wfRidgeIndexCount
                         indexType:MTLIndexTypeUInt32
                       indexBuffer:self.wfRidgeIndexBuffer
                 indexBufferOffset:0];
        [enc setDepthStencilState:self.depthWriteState];
    } else if (self.waterfallStyle == XRG3DWaterfallStyleTopDown2D) {
        [enc setDepthStencilState:self.depthWriteState];
        [enc setRenderPipelineState:self.waterfallMeshPipeline];
        [enc drawIndexedPrimitives:MTLPrimitiveTypeTriangle
                        indexCount:self.wfMeshIndexCount
                         indexType:MTLIndexTypeUInt32
                       indexBuffer:self.wfMeshIndexBuffer
                 indexBufferOffset:0];
    } else {
        // Mesh3D: opaque smooth lit surface + lifted frequency ridge lines
        [enc setDepthStencilState:self.depthWriteState];
        [enc setRenderPipelineState:self.waterfallMeshPipeline];
        [enc drawIndexedPrimitives:MTLPrimitiveTypeTriangle
                        indexCount:self.wfMeshIndexCount
                         indexType:MTLIndexTypeUInt32
                       indexBuffer:self.wfMeshIndexBuffer
                 indexBufferOffset:0];

        if (self.wfMeshRidgeIndexBuffer && self.wfMeshRidgeIndexCount > 0) {
            wf.style = 3;
            wf.yOffset = 0.14f;
            [enc setVertexBytes:&wf length:sizeof(wf) atIndex:2];
            [enc setFragmentBytes:&wf length:sizeof(wf) atIndex:2];
            [enc setDepthStencilState:self.depthReadNoWriteState];
            [enc setRenderPipelineState:self.waterfallLinesPipeline];
            [enc drawIndexedPrimitives:MTLPrimitiveTypeLine
                            indexCount:self.wfMeshRidgeIndexCount
                             indexType:MTLIndexTypeUInt32
                           indexBuffer:self.wfMeshRidgeIndexBuffer
                     indexBufferOffset:0];
            [enc setDepthStencilState:self.depthWriteState];
        }
    }
}

- (void)encodeRibbonsPass:(id<MTLRenderCommandEncoder>)enc {
    if (!self.latestSnapshot) return;

    float zOffsets[5] = {-22.0f, -11.0f, 0.0f, 11.0f, 22.0f};
    simd_float4 cols[5] = {self.fg1Color, self.fg2Color, simd_mix(self.fg1Color, self.fg2Color, 0.5f), self.fg3Color, self.fg1Color};

    [enc setRenderPipelineState:self.colorPipeline];
    [enc setDepthStencilState:self.depthReadNoWriteState];

    XRG3DColorVertex strip[XRG_RIBBON_LEN * 2];
    XRG3DColorVertex crest[XRG_RIBBON_LEN];

    for (int s = 0; s < 5; s++) {
        simd_float4 fillCol = simd_make_float4(cols[s].x, cols[s].y, cols[s].z, 0.36f);
        simd_float4 lineCol = simd_make_float4(cols[s].x, cols[s].y, cols[s].z, 1.0f);

        for (int i = 0; i < XRG_RIBBON_LEN; i++) {
            float x = ((float)i / (float)(XRG_RIBBON_LEN - 1) - 0.5f) * 86.0f;
            float y = _ribbonNorm[s][i] * 18.0f;
            strip[i * 2 + 0] = (XRG3DColorVertex){ simd_make_float3(x, 0.0f, zOffsets[s]), fillCol };
            strip[i * 2 + 1] = (XRG3DColorVertex){ simd_make_float3(x, y, zOffsets[s]), fillCol };
            crest[i] = (XRG3DColorVertex){ simd_make_float3(x, y + 0.08f, zOffsets[s]), lineCol };
        }
        [enc setVertexBytes:strip length:sizeof(strip) atIndex:0];
        [enc drawPrimitives:MTLPrimitiveTypeTriangleStrip vertexStart:0 vertexCount:XRG_RIBBON_LEN * 2];

        [enc setVertexBytes:crest length:sizeof(crest) atIndex:0];
        [enc drawPrimitives:MTLPrimitiveTypeLineStrip vertexStart:0 vertexCount:XRG_RIBBON_LEN];
    }

    [enc setDepthStencilState:self.depthWriteState];
}

@end
