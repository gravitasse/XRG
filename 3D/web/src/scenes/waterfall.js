import * as THREE from 'three';
import { getColormapLUT } from '../colormaps.js';

const BINS = 128;
const SLICES = 96;
const TEX_SLICES = 160;
const WIDTH = 88;
const DEPTH = 68;
const MAX_HEIGHT = 24;

export function createWaterfallScene(initialTheme) {
  const group = new THREE.Group();

  const ambient = new THREE.AmbientLight(0xffffff, 0.7);
  const dirLight = new THREE.DirectionalLight(0xffffff, 1.1);
  dirLight.position.set(25, 50, 30);
  group.add(ambient, dirLight);

  // Reference floor grid
  const floorGrid = new THREE.GridHelper(96, 16, 0x00e5ff, 0x16243b);
  floorGrid.position.y = -0.3;
  floorGrid.material.transparent = true;
  floorGrid.material.opacity = 0.35;
  group.add(floorGrid);

  // Rolling ring buffer of [SLICES][BINS] in [0..1]
  const ring = new Float32Array(SLICES * BINS);
  let head = 0;

  // Higher-history texture buffer for crisp 2D Top-Down spectrogram
  const texRing = new Float32Array(TEX_SLICES * BINS);
  let texHead = 0;
  const texBytes = new Uint8Array(BINS * TEX_SLICES * 4);
  const spectrogramTex = new THREE.DataTexture(texBytes, BINS, TEX_SLICES, THREE.RGBAFormat, THREE.UnsignedByteType);
  spectrogramTex.magFilter = THREE.LinearFilter;
  spectrogramTex.minFilter = THREE.LinearFilter;
  spectrogramTex.needsUpdate = true;

  // --- Style 0: 3D Displaced Mesh + glowing contour grid ---
  const meshGeo = new THREE.PlaneGeometry(WIDTH, DEPTH, BINS - 1, SLICES - 1);
  meshGeo.rotateX(-Math.PI / 2);
  const vertCount = BINS * SLICES;
  const meshColors = new Float32Array(vertCount * 3);
  meshGeo.setAttribute('color', new THREE.BufferAttribute(meshColors, 3));

  const meshMat = new THREE.MeshPhongMaterial({
    vertexColors: true,
    shininess: 65,
    side: THREE.DoubleSide,
    flatShading: false,
  });
  const surfaceMesh = new THREE.Mesh(meshGeo, meshMat);
  group.add(surfaceMesh);

  // Subtle glowing frequency ridge lines every 2 slices on top of the mesh
  const ridgeLineCount = Math.floor(SLICES / 2);
  const ridgePositions = new Float32Array(ridgeLineCount * (BINS - 1) * 2 * 3);
  const ridgeColors = new Float32Array(ridgeLineCount * (BINS - 1) * 2 * 3);
  const ridgeGeo = new THREE.BufferGeometry();
  ridgeGeo.setAttribute('position', new THREE.BufferAttribute(ridgePositions, 3));
  ridgeGeo.setAttribute('color', new THREE.BufferAttribute(ridgeColors, 3));
  const ridgeMat = new THREE.LineBasicMaterial({
    vertexColors: true,
    transparent: true,
    opacity: 0.92,
  });
  const ridgeLines = new THREE.LineSegments(ridgeGeo, ridgeMat);
  group.add(ridgeLines);

  // --- Style 1: Neon Ridges (all slices as crisp stacked glow curves) ---
  const neonPositions = new Float32Array(SLICES * (BINS - 1) * 2 * 3);
  const neonColors = new Float32Array(SLICES * (BINS - 1) * 2 * 3);
  const neonGeo = new THREE.BufferGeometry();
  neonGeo.setAttribute('position', new THREE.BufferAttribute(neonPositions, 3));
  neonGeo.setAttribute('color', new THREE.BufferAttribute(neonColors, 3));
  const neonMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.96 });
  const neonRidges = new THREE.LineSegments(neonGeo, neonMat);
  neonRidges.visible = false;
  group.add(neonRidges);

  // --- Style 2: Top-Down 2D Spectrogram Plane ---
  const flatGeo = new THREE.PlaneGeometry(WIDTH, DEPTH);
  flatGeo.rotateX(-Math.PI / 2);
  const flatMat = new THREE.MeshBasicMaterial({ map: spectrogramTex, side: THREE.DoubleSide });
  const flatPlane = new THREE.Mesh(flatGeo, flatMat);
  flatPlane.visible = false;
  group.add(flatPlane);

  let currentStyle = 0; // 0=Mesh3D, 1=NeonRidges, 2=TopDown2D
  let currentColormap = 0;
  let currentTheme = initialTheme;
  let dirty = true;

  function pushRow(bins) {
    if (!bins || bins.length === 0) return;
    const rowOff = head * BINS;
    for (let x = 0; x < BINS; x++) {
      const val = x < bins.length ? bins[x] : 0;
      ring[rowOff + x] = Math.max(0, Math.min(1, Number(val) || 0));
    }
    head = (head + 1) % SLICES;

    const tOff = texHead * BINS;
    for (let x = 0; x < BINS; x++) {
      const val = x < bins.length ? bins[x] : 0;
      texRing[tOff + x] = Math.max(0, Math.min(1, Number(val) || 0));
    }
    texHead = (texHead + 1) % TEX_SLICES;
    dirty = true;
  }

  function resetData() {
    ring.fill(0);
    texRing.fill(0);
    head = 0;
    texHead = 0;
    dirty = true;
  }

  function rebuildGeometry() {
    if (!dirty) return;
    dirty = false;

    const lut = getColormapLUT(currentColormap, currentTheme);
    const fRGB = lut.floatRGB;
    const bRGB = lut.byteRGB;
    const maxLut = lut.size - 1;

    if (currentStyle === 2) {
      // Update RGBA DataTexture newest row consistently via cached LUT
      for (let z = 0; z < TEX_SLICES; z++) {
        const srcRow = (texHead + z) % TEX_SLICES;
        const srcOff = srcRow * BINS;
        const dstOff = z * BINS * 4;
        for (let x = 0; x < BINS; x++) {
          const v = texRing[srcOff + x];
          const lutOff = Math.min(maxLut, Math.max(0, (v * maxLut + 0.5) | 0)) * 3;
          const p = dstOff + x * 4;
          texBytes[p] = bRGB[lutOff];
          texBytes[p + 1] = bRGB[lutOff + 1];
          texBytes[p + 2] = bRGB[lutOff + 2];
          texBytes[p + 3] = 255;
        }
      }
      spectrogramTex.needsUpdate = true;
      return;
    }

    const posAttr = meshGeo.attributes.position;
    const colAttr = meshGeo.attributes.color;
    const nrmAttr = meshGeo.attributes.normal;
    const posArr = posAttr.array;
    const colArr = colAttr.array;
    const nrmArr = nrmAttr.array;

    if (currentStyle === 0) {
      const inv2Dx = 1.0 / (2.0 * (WIDTH / (BINS - 1)));
      const inv2Dz = 1.0 / (2.0 * (DEPTH / (SLICES - 1)));
      let rPtr = 0;

      for (let z = 0; z < SLICES; z++) {
        // z=0 is oldest (back, -Z); z=SLICES-1 is newest (front, +Z)
        const srcRow = (head + z) % SLICES;
        const srcOff = srcRow * BINS;
        const prevRow = (head + (z > 0 ? z - 1 : 0)) % SLICES;
        const nextRow = (head + (z + 1 < SLICES ? z + 1 : SLICES - 1)) % SLICES;
        const prevOff = prevRow * BINS;
        const nextOff = nextRow * BINS;
        const zWorld = ((z / (SLICES - 1)) - 0.5) * DEPTH;
        const isRidge = (z % 2 === 0) && (Math.floor(z / 2) < ridgeLineCount);

        for (let x = 0; x < BINS; x++) {
          const v = ring[srcOff + x];
          const y = v * MAX_HEIGHT;
          const idx = z * BINS + x;
          const idx3 = idx * 3;
          posArr[idx3 + 1] = y;

          const lutOff = Math.min(maxLut, Math.max(0, (v * maxLut + 0.5) | 0)) * 3;
          colArr[idx3] = fRGB[lutOff];
          colArr[idx3 + 1] = fRGB[lutOff + 1];
          colArr[idx3 + 2] = fRGB[lutOff + 2];

          const yL = ring[srcOff + (x > 0 ? x - 1 : 0)] * MAX_HEIGHT;
          const yR = ring[srcOff + (x + 1 < BINS ? x + 1 : BINS - 1)] * MAX_HEIGHT;
          const yD = ring[prevOff + x] * MAX_HEIGHT;
          const yU = ring[nextOff + x] * MAX_HEIGHT;
          const nx = (yL - yR) * inv2Dx;
          const nz = (yD - yU) * inv2Dz;
          const invLen = 1.0 / Math.hypot(nx, 1.0, nz);
          nrmArr[idx3] = nx * invLen;
          nrmArr[idx3 + 1] = invLen;
          nrmArr[idx3 + 2] = nz * invLen;

          if (isRidge && x < BINS - 1) {
            const x0 = ((x / (BINS - 1)) - 0.5) * WIDTH;
            const x1 = (((x + 1) / (BINS - 1)) - 0.5) * WIDTH;
            const v1 = ring[srcOff + x + 1];
            const y1 = v1 * MAX_HEIGHT;
            const l0 = Math.min(maxLut, Math.max(0, (Math.min(1, v + 0.15) * maxLut + 0.5) | 0)) * 3;
            const l1 = Math.min(maxLut, Math.max(0, (Math.min(1, v1 + 0.15) * maxLut + 0.5) | 0)) * 3;

            ridgePositions[rPtr] = x0; ridgePositions[rPtr + 1] = y + 0.08; ridgePositions[rPtr + 2] = zWorld;
            ridgePositions[rPtr + 3] = x1; ridgePositions[rPtr + 4] = y1 + 0.08; ridgePositions[rPtr + 5] = zWorld;
            ridgeColors[rPtr] = fRGB[l0]; ridgeColors[rPtr + 1] = fRGB[l0 + 1]; ridgeColors[rPtr + 2] = fRGB[l0 + 2];
            ridgeColors[rPtr + 3] = fRGB[l1]; ridgeColors[rPtr + 4] = fRGB[l1 + 1]; ridgeColors[rPtr + 5] = fRGB[l1 + 2];
            rPtr += 6;
          }
        }
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
      nrmAttr.needsUpdate = true;
      ridgeGeo.attributes.position.needsUpdate = true;
      ridgeGeo.attributes.color.needsUpdate = true;
    } else if (currentStyle === 1) {
      let ptr = 0;
      for (let z = 0; z < SLICES; z++) {
        const srcRow = (head + z) % SLICES;
        const srcOff = srcRow * BINS;
        const zWorld = ((z / (SLICES - 1)) - 0.5) * DEPTH;
        const ageFade = 0.3 + 0.7 * (z / (SLICES - 1));
        for (let x = 0; x < BINS - 1; x++) {
          const x0 = ((x / (BINS - 1)) - 0.5) * WIDTH;
          const x1 = (((x + 1) / (BINS - 1)) - 0.5) * WIDTH;
          const v0 = ring[srcOff + x];
          const v1 = ring[srcOff + x + 1];
          const l0 = Math.min(maxLut, Math.max(0, (v0 * maxLut + 0.5) | 0)) * 3;
          const l1 = Math.min(maxLut, Math.max(0, (v1 * maxLut + 0.5) | 0)) * 3;

          neonPositions[ptr] = x0; neonPositions[ptr + 1] = v0 * MAX_HEIGHT; neonPositions[ptr + 2] = zWorld;
          neonPositions[ptr + 3] = x1; neonPositions[ptr + 4] = v1 * MAX_HEIGHT; neonPositions[ptr + 5] = zWorld;
          neonColors[ptr] = fRGB[l0] * ageFade; neonColors[ptr + 1] = fRGB[l0 + 1] * ageFade; neonColors[ptr + 2] = fRGB[l0 + 2] * ageFade;
          neonColors[ptr + 3] = fRGB[l1] * ageFade; neonColors[ptr + 4] = fRGB[l1 + 1] * ageFade; neonColors[ptr + 5] = fRGB[l1 + 2] * ageFade;
          ptr += 6;
        }
      }
      neonGeo.attributes.position.needsUpdate = true;
      neonGeo.attributes.color.needsUpdate = true;
    }
  }

  function applyConfig(theme, waterfallStyle, colormap) {
    currentTheme = theme || currentTheme;
    currentStyle = waterfallStyle;
    currentColormap = colormap;

    surfaceMesh.visible = currentStyle === 0;
    ridgeLines.visible = currentStyle === 0;
    neonRidges.visible = currentStyle === 1;
    flatPlane.visible = currentStyle === 2;
    floorGrid.visible = currentStyle !== 2;
    dirty = true;
  }

  function update() {
    rebuildGeometry();
  }

  function getCameraPreset(name) {
    if (currentStyle === 2 || name === 'top') {
      return { pos: [0, 84, 0.01], target: [0, 0, 0] };
    }
    return { pos: [44, 34, 62], target: [0, 5, 0] };
  }

  return {
    group,
    pushRow,
    resetData,
    applyConfig,
    update,
    getCameraPreset,
  };
}
