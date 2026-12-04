import * as THREE from 'three';

function lerpStop(stops, t) {
  const clamped = Math.max(0, Math.min(1, t));
  const scaled = clamped * (stops.length - 1);
  const idx = Math.min(stops.length - 2, Math.floor(scaled));
  const f = scaled - idx;
  const a = stops[idx];
  const b = stops[idx + 1];
  return [
    a[0] + (b[0] - a[0]) * f,
    a[1] + (b[1] - a[1]) * f,
    a[2] + (b[2] - a[2]) * f,
  ];
}

const INFERNO_STOPS = [
  [0.01, 0.01, 0.04],
  [0.26, 0.04, 0.41],
  [0.58, 0.15, 0.40],
  [0.87, 0.32, 0.23],
  [0.98, 0.65, 0.04],
  [0.99, 1.00, 0.64],
];

const MAGMA_STOPS = [
  [0.01, 0.01, 0.04],
  [0.23, 0.06, 0.44],
  [0.55, 0.16, 0.51],
  [0.87, 0.29, 0.41],
  [0.99, 0.62, 0.43],
  [0.99, 0.99, 0.75],
];

const PLASMA_STOPS = [
  [0.05, 0.03, 0.53],
  [0.42, 0.00, 0.66],
  [0.70, 0.17, 0.56],
  [0.88, 0.39, 0.38],
  [0.99, 0.65, 0.21],
  [0.94, 0.98, 0.13],
];

const VIRIDIS_STOPS = [
  [0.27, 0.00, 0.33],
  [0.28, 0.16, 0.48],
  [0.19, 0.41, 0.56],
  [0.13, 0.57, 0.55],
  [0.37, 0.79, 0.38],
  [0.99, 0.91, 0.15],
];

const HEAT_STOPS = [
  [0.06, 0.67, 0.95], // idle cyan
  [0.54, 0.81, 0.22], // moderate lime
  [0.98, 0.68, 0.15], // warm amber
  [1.00, 0.25, 0.25], // hot red
];

const LUT_SIZE = 256;
const lutCache = new Map();
const tmpColorA = new THREE.Color();
const tmpColorB = new THREE.Color();
const tmpColorC = new THREE.Color();
const tmpColorD = new THREE.Color();

function getThemeKeyAndStops(theme) {
  const gHex = theme?.graphBG?.hex || '#0e1524';
  const fg1Hex = theme?.fg1?.hex || '#00e5ff';
  const fg2Hex = theme?.fg2?.hex || '#ff2bd6';
  const fg3Hex = theme?.fg3?.hex || '#ffe66d';
  const key = `${gHex}|${fg1Hex}|${fg2Hex}|${fg3Hex}`;
  tmpColorA.set(gHex);
  tmpColorB.set(fg1Hex);
  tmpColorC.set(fg2Hex);
  tmpColorD.set(fg3Hex);
  const stops = [
    [tmpColorA.r * 0.75, tmpColorA.g * 0.75, tmpColorA.b * 0.75],
    [tmpColorB.r * 0.65, tmpColorB.g * 0.65, tmpColorB.b * 0.65],
    [tmpColorB.r, tmpColorB.g, tmpColorB.b],
    [tmpColorC.r, tmpColorC.g, tmpColorC.b],
    [tmpColorD.r, tmpColorD.g, tmpColorD.b],
  ];
  return { key, stops };
}

function getStopsForColormap(colormapId, theme) {
  switch (colormapId) {
    case 1: return { key: 'inferno', stops: INFERNO_STOPS };
    case 2: return { key: 'magma', stops: MAGMA_STOPS };
    case 3: return { key: 'plasma', stops: PLASMA_STOPS };
    case 4: return { key: 'viridis', stops: VIRIDIS_STOPS };
    case 0:
    default: return getThemeKeyAndStops(theme);
  }
}

export function getColormapLUT(colormapId, theme) {
  const { key, stops } = getStopsForColormap(colormapId, theme);
  const cacheKey = `${colormapId}:${key}`;
  const cached = lutCache.get(cacheKey);
  if (cached) return cached;

  const floatRGB = new Float32Array(LUT_SIZE * 3);
  const byteRGB = new Uint8Array(LUT_SIZE * 3);
  for (let i = 0; i < LUT_SIZE; i++) {
    const t = i / (LUT_SIZE - 1);
    const [r, g, b] = lerpStop(stops, t);
    const o = i * 3;
    floatRGB[o] = r;
    floatRGB[o + 1] = g;
    floatRGB[o + 2] = b;
    byteRGB[o] = Math.round(r * 255);
    byteRGB[o + 1] = Math.round(g * 255);
    byteRGB[o + 2] = Math.round(b * 255);
  }
  const lut = { floatRGB, byteRGB, size: LUT_SIZE };
  if (lutCache.size > 16) lutCache.clear();
  lutCache.set(cacheKey, lut);
  return lut;
}

// Colormap enum matches XRG3DColormap: 0=XRGTheme, 1=Inferno, 2=Magma, 3=Plasma, 4=Viridis
export function sampleColormap(colormapId, t, theme) {
  const lut = getColormapLUT(colormapId, theme);
  const idx = Math.min(LUT_SIZE - 1, Math.max(0, Math.round(t * (LUT_SIZE - 1))));
  const o = idx * 3;
  return [lut.floatRGB[o], lut.floatRGB[o + 1], lut.floatRGB[o + 2]];
}

export function heatRampColorInto(t, targetColor) {
  const [r, g, b] = lerpStop(HEAT_STOPS, t);
  return targetColor.setRGB(r, g, b);
}

export function heatRampColor(t) {
  return heatRampColorInto(t, new THREE.Color());
}
