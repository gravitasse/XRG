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

// Colormap enum matches XRG3DColormap: 0=XRGTheme, 1=Inferno, 2=Magma, 3=Plasma, 4=Viridis
export function sampleColormap(colormapId, t, theme) {
  switch (colormapId) {
    case 1: return lerpStop(INFERNO_STOPS, t);
    case 2: return lerpStop(MAGMA_STOPS, t);
    case 3: return lerpStop(PLASMA_STOPS, t);
    case 4: return lerpStop(VIRIDIS_STOPS, t);
    case 0:
    default: {
      const bg = new THREE.Color(theme?.graphBG?.hex || '#0e1524');
      const c1 = new THREE.Color(theme?.fg1?.hex || '#00e5ff');
      const c2 = new THREE.Color(theme?.fg2?.hex || '#ff2bd6');
      const c3 = new THREE.Color(theme?.fg3?.hex || '#ffe66d');
      const stops = [
        [bg.r * 0.75, bg.g * 0.75, bg.b * 0.75],
        [c1.r * 0.65, c1.g * 0.65, c1.b * 0.65],
        [c1.r, c1.g, c1.b],
        [c2.r, c2.g, c2.b],
        [c3.r, c3.g, c3.b],
      ];
      return lerpStop(stops, t);
    }
  }
}

export function heatRampColor(t) {
  const stops = [
    [0.06, 0.67, 0.95], // idle cyan
    [0.54, 0.81, 0.22], // moderate lime
    [0.98, 0.68, 0.15], // warm amber
    [1.00, 0.25, 0.25], // hot red
  ];
  const [r, g, b] = lerpStop(stops, t);
  return new THREE.Color(r, g, b);
}
