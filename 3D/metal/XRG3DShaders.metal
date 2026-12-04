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

#include <metal_stdlib>
using namespace metal;

struct XRG3DFrameUniforms {
    float4x4 viewProj;
    float4 cameraPos;
    float4 lightDir;
    float4 fg1;
    float4 fg2;
    float4 fg3;
    float4 graphBG;
    float4 params; // x = time, y = bloomStrength, z = isDark (1 or 0), w = unused
};

struct XRG3DModelUniforms {
    float4x4 modelMatrix;
    float4 baseColor;
    float4 emissiveColor; // xyz = emissive RGB, w = intensity
    float4 flags;         // x = alpha, y = unlit(1)/lit(0), z = fresnelPower, w = unused
};

struct XRG3DVertexIn {
    float3 position [[attribute(0)]];
    float3 normal   [[attribute(1)]];
};

struct XRG3DLitOut {
    float4 position [[position]];
    float3 worldPos;
    float3 worldNormal;
};

vertex XRG3DLitOut xrg3dLitVertex(XRG3DVertexIn in [[stage_in]],
                                   constant XRG3DFrameUniforms &frame [[buffer(1)]],
                                   constant XRG3DModelUniforms &model [[buffer(2)]]) {
    XRG3DLitOut out;
    float4 world = model.modelMatrix * float4(in.position, 1.0f);
    out.position = frame.viewProj * world;
    out.worldPos = world.xyz;
    float3x3 normalMat = float3x3(model.modelMatrix[0].xyz,
                                  model.modelMatrix[1].xyz,
                                  model.modelMatrix[2].xyz);
    out.worldNormal = normalize(normalMat * in.normal);
    return out;
}

fragment float4 xrg3dLitFragment(XRG3DLitOut in [[stage_in]],
                                 constant XRG3DFrameUniforms &frame [[buffer(1)]],
                                 constant XRG3DModelUniforms &model [[buffer(2)]]) {
    if (model.flags.y > 0.5f) {
        return float4(model.baseColor.rgb + model.emissiveColor.rgb * model.emissiveColor.w, model.flags.x);
    }

    float3 N = normalize(in.worldNormal);
    float3 V = normalize(frame.cameraPos.xyz - in.worldPos);
    float3 L = normalize(frame.lightDir.xyz);
    float3 H = normalize(L + V);

    float diff = max(dot(N, L), 0.0f);
    float spec = pow(max(dot(N, H), 0.0f), 42.0f) * 0.45f;
    float rim = pow(1.0f - max(dot(N, V), 0.0f), max(1.0f, model.flags.z)) * 0.35f;

    float3 lit = model.baseColor.rgb * (0.28f + 0.72f * diff) + float3(spec) + model.emissiveColor.rgb * (model.emissiveColor.w + rim);
    return float4(lit, model.flags.x);
}

// --- Colored Lines / Ribbons ---

struct XRG3DColorVertexIn {
    float3 position [[attribute(0)]];
    float4 color    [[attribute(1)]];
};

struct XRG3DColorOut {
    float4 position [[position]];
    float4 color;
};

vertex XRG3DColorOut xrg3dColorVertex(XRG3DColorVertexIn in [[stage_in]],
                                       constant XRG3DFrameUniforms &frame [[buffer(1)]]) {
    XRG3DColorOut out;
    out.position = frame.viewProj * float4(in.position, 1.0f);
    out.color = in.color;
    return out;
}

fragment float4 xrg3dColorFragment(XRG3DColorOut in [[stage_in]]) {
    return in.color;
}

// --- Particle Streams ---

struct XRG3DParticleIn {
    float3 position [[attribute(0)]];
    float4 color    [[attribute(1)]];
    float  size     [[attribute(2)]];
};

struct XRG3DParticleOut {
    float4 position [[position]];
    float4 color;
    float  pointSize [[point_size]];
};

vertex XRG3DParticleOut xrg3dParticleVertex(XRG3DParticleIn in [[stage_in]],
                                             constant XRG3DFrameUniforms &frame [[buffer(1)]]) {
    XRG3DParticleOut out;
    out.position = frame.viewProj * float4(in.position, 1.0f);
    out.color = in.color;
    out.pointSize = in.size;
    return out;
}

fragment float4 xrg3dParticleFragment(XRG3DParticleOut in [[stage_in]],
                                      float2 pointCoord [[point_coord]]) {
    float2 d = pointCoord - float2(0.5f, 0.5f);
    float r2 = dot(d, d) * 4.0f;
    if (r2 > 1.0f) discard_fragment();
    float falloff = exp(-r2 * 2.6f);
    return float4(in.color.rgb * 1.4f, in.color.a * falloff);
}

// --- Waterfall Spectrogram ---

struct XRG3DWaterfallUniforms {
    uint bins;
    uint slices;
    uint ringHead;
    uint style;      // 0=Mesh3D, 1=NeonRidges, 2=TopDown2D, 3=Mesh3DRidgeOverlay
    uint colormap;   // 0=XRGTheme, 1=Inferno, 2=Magma, 3=Plasma, 4=Viridis
    float width;
    float depth;
    float maxHeight;
    float yOffset;
    uint pad0;
    uint pad1;
    uint pad2;
};

static float3 xrgLerpStop5(thread const float3 stops[5], float t) {
    float c = clamp(t, 0.0f, 1.0f) * 4.0f;
    int idx = min(3, int(floor(c)));
    float f = c - float(idx);
    return mix(stops[idx], stops[idx + 1], f);
}

static float3 xrgSampleColormap(uint cmap, float t, constant XRG3DFrameUniforms &frame) {
    if (cmap == 1) {
        float3 stops[5] = {
            float3(0.01f, 0.01f, 0.05f),
            float3(0.32f, 0.05f, 0.43f),
            float3(0.73f, 0.21f, 0.33f),
            float3(0.98f, 0.55f, 0.04f),
            float3(0.99f, 1.00f, 0.65f)
        };
        return xrgLerpStop5(stops, t);
    } else if (cmap == 2) {
        float3 stops[5] = {
            float3(0.01f, 0.01f, 0.04f),
            float3(0.28f, 0.07f, 0.46f),
            float3(0.68f, 0.20f, 0.48f),
            float3(0.96f, 0.48f, 0.36f),
            float3(0.99f, 0.99f, 0.75f)
        };
        return xrgLerpStop5(stops, t);
    } else if (cmap == 3) {
        float3 stops[5] = {
            float3(0.05f, 0.03f, 0.53f),
            float3(0.45f, 0.01f, 0.65f),
            float3(0.77f, 0.23f, 0.50f),
            float3(0.96f, 0.55f, 0.27f),
            float3(0.94f, 0.98f, 0.13f)
        };
        return xrgLerpStop5(stops, t);
    } else if (cmap == 4) {
        float3 stops[5] = {
            float3(0.27f, 0.00f, 0.33f),
            float3(0.26f, 0.24f, 0.52f),
            float3(0.15f, 0.49f, 0.56f),
            float3(0.37f, 0.79f, 0.38f),
            float3(0.99f, 0.91f, 0.15f)
        };
        return xrgLerpStop5(stops, t);
    }
    float3 stops[5] = {
        frame.graphBG.rgb * 0.75f,
        frame.fg1.rgb * 0.60f,
        frame.fg1.rgb,
        frame.fg2.rgb,
        frame.fg3.rgb
    };
    return xrgLerpStop5(stops, t);
}

static float xrgReadRing(device const float *ringBuf, uint binIdx, uint sliceIdx, constant XRG3DWaterfallUniforms &wf) {
    uint row = (wf.ringHead + sliceIdx) % wf.slices;
    uint x = min(binIdx, wf.bins - 1);
    float v = ringBuf[row * wf.bins + x];
    return isfinite(v) ? clamp(v, 0.0f, 1.0f) : 0.0f;
}

struct XRG3DWaterfallOut {
    float4 position [[position]];
    float2 uv;
    float val;
    float3 normal;
};

vertex XRG3DWaterfallOut xrg3dWaterfallVertex(uint vertexID [[vertex_id]],
                                             constant XRG3DFrameUniforms &frame [[buffer(1)]],
                                             constant XRG3DWaterfallUniforms &wf [[buffer(2)]],
                                             device const float *ringBuf [[buffer(3)]]) {
    uint col = vertexID % wf.bins;
    uint slice = vertexID / wf.bins;

    float u = float(col) / float(max(1u, wf.bins - 1));
    float v = float(slice) / float(max(1u, wf.slices - 1));

    float val = xrgReadRing(ringBuf, col, slice, wf);
    float disp = ((wf.style == 2) ? 0.0f : val * wf.maxHeight) + wf.yOffset;

    float x = (u - 0.5f) * wf.width;
    float z = (v - 0.5f) * wf.depth;

    float vL = xrgReadRing(ringBuf, col > 0 ? col - 1 : col, slice, wf) * wf.maxHeight;
    float vR = xrgReadRing(ringBuf, col + 1 < wf.bins ? col + 1 : col, slice, wf) * wf.maxHeight;
    float vD = xrgReadRing(ringBuf, col, slice > 0 ? slice - 1 : slice, wf) * wf.maxHeight;
    float vU = xrgReadRing(ringBuf, col, slice + 1 < wf.slices ? slice + 1 : slice, wf) * wf.maxHeight;
    float dx = wf.width / float(max(1u, wf.bins - 1));
    float dz = wf.depth / float(max(1u, wf.slices - 1));
    float3 nrm = normalize(float3((vL - vR) / max(0.001f, dx), 2.0f, (vD - vU) / max(0.001f, dz)));

    XRG3DWaterfallOut out;
    out.position = frame.viewProj * float4(x, disp, z, 1.0f);
    out.uv = float2(u, v);
    out.val = val;
    out.normal = nrm;
    return out;
}

fragment float4 xrg3dWaterfallFragment(XRG3DWaterfallOut in [[stage_in]],
                                       constant XRG3DFrameUniforms &frame [[buffer(1)]],
                                       constant XRG3DWaterfallUniforms &wf [[buffer(2)]],
                                       device const float *ringBuf [[buffer(3)]]) {
    float val = isfinite(in.val) ? clamp(in.val, 0.0f, 1.0f) : 0.0f;
    if (wf.style == 2) {
        // Bilinear read in fragment shader for crisp 2D spectrogram
        float cu = clamp(in.uv.x, 0.0f, 1.0f);
        float cv = clamp(in.uv.y, 0.0f, 1.0f);
        float fx = cu * float(wf.bins - 1);
        float fy = cv * float(wf.slices - 1);
        uint x0 = min(uint(floor(fx)), wf.bins - 1);
        uint x1 = min(x0 + 1, wf.bins - 1);
        uint y0 = min(uint(floor(fy)), wf.slices - 1);
        uint y1 = min(y0 + 1, wf.slices - 1);
        float tx = fx - float(x0);
        float ty = fy - float(y0);
        float a = mix(xrgReadRing(ringBuf, x0, y0, wf), xrgReadRing(ringBuf, x1, y0, wf), tx);
        float b = mix(xrgReadRing(ringBuf, x0, y1, wf), xrgReadRing(ringBuf, x1, y1, wf), tx);
        val = mix(a, b, ty);
        float3 col = xrgSampleColormap(wf.colormap, val, frame);
        return float4(col, 1.0f);
    }

    if (wf.style == 3) {
        // Raised frequency ridge overlay lines over Mesh3D
        float3 ridgeCol = xrgSampleColormap(wf.colormap, min(1.0f, val + 0.14f), frame);
        return float4(clamp(ridgeCol * (0.85f + 0.45f * val), float3(0.0f), float3(2.5f)), 0.88f);
    }

    float3 baseCol = xrgSampleColormap(wf.colormap, val, frame);
    if (wf.style == 1) {
        // Neon ridges mode: crisp bright crest lines with depth cue
        float ageFade = 0.35f + 0.65f * clamp(in.uv.y, 0.0f, 1.0f);
        return float4(clamp(baseCol * (0.75f + 0.85f * val), float3(0.0f), float3(2.5f)), ageFade);
    }

    float3 L = normalize(frame.lightDir.xyz);
    float3 N = normalize(in.normal);
    float diff = max(abs(dot(N, L)), 0.0f);
    float3 shaded = baseCol * (0.42f + 0.58f * diff) + baseCol * (val * 0.48f);
    shaded = clamp(shaded, float3(0.0f), float3(2.5f));
    return float4(shaded, 1.0f);
}

// --- Fullscreen Bloom Post-Process ---

struct XRG3DQuadOut {
    float4 position [[position]];
    float2 uv;
};

vertex XRG3DQuadOut xrg3dQuadVertex(uint vid [[vertex_id]]) {
    float2 pos[3] = {
        float2(-1.0f, -1.0f),
        float2( 3.0f, -1.0f),
        float2(-1.0f,  3.0f)
    };
    float2 uvs[3] = {
        float2(0.0f, 1.0f),
        float2(2.0f, 1.0f),
        float2(0.0f, -1.0f)
    };
    XRG3DQuadOut out;
    out.position = float4(pos[vid], 0.0f, 1.0f);
    out.uv = uvs[vid];
    return out;
}

fragment float4 xrg3dBrightPassFragment(XRG3DQuadOut in [[stage_in]],
                                        texture2d<float> srcTex [[texture(0)]]) {
    constexpr sampler s(mag_filter::linear, min_filter::linear, address::clamp_to_edge);
    float3 col = srcTex.sample(s, in.uv).rgb;
    col = select(float3(0.0f), max(col, float3(0.0f)), isfinite(col));
    float lum = dot(col, float3(0.2126f, 0.7152f, 0.0722f));
    float soft = clamp((lum - 0.35f) / 0.65f, 0.0f, 1.0f);
    return float4(col * soft, 1.0f);
}

struct XRG3DBlurParams {
    float2 direction; // (1/w, 0) or (0, 1/h)
    float bloomStrength;
    float unused;
};

fragment float4 xrg3dBlurFragment(XRG3DQuadOut in [[stage_in]],
                                  texture2d<float> srcTex [[texture(0)]],
                                  constant XRG3DBlurParams &blur [[buffer(0)]]) {
    constexpr sampler s(mag_filter::linear, min_filter::linear, address::clamp_to_edge);
    const float weights[5] = { 0.227027f, 0.1945946f, 0.1216216f, 0.054054f, 0.016216f };
    float3 acc = srcTex.sample(s, in.uv).rgb * weights[0];
    for (int i = 1; i < 5; i++) {
        float2 off = blur.direction * float(i) * 1.85f;
        acc += srcTex.sample(s, in.uv + off).rgb * weights[i];
        acc += srcTex.sample(s, in.uv - off).rgb * weights[i];
    }
    return float4(acc, 1.0f);
}

fragment float4 xrg3dCompositeFragment(XRG3DQuadOut in [[stage_in]],
                                       texture2d<float> sceneTex [[texture(0)]],
                                       texture2d<float> bloomTex [[texture(1)]],
                                       constant XRG3DBlurParams &params [[buffer(0)]]) {
    constexpr sampler s(mag_filter::linear, min_filter::linear, address::clamp_to_edge);
    float3 scene = sceneTex.sample(s, in.uv).rgb;
    scene = select(float3(0.0f), max(scene, float3(0.0f)), isfinite(scene));
    float3 bloom = float3(0.0f);
    if (params.bloomStrength > 0.001f) {
        float3 b = bloomTex.sample(s, in.uv).rgb;
        bloom = select(float3(0.0f), max(b, float3(0.0f)), isfinite(b));
    }
    float3 hdr = scene + bloom * params.bloomStrength;
    // Reinhard tone mapping
    float3 mapped = hdr / (hdr + float3(1.0f));
    return float4(mapped, 1.0f);
}
