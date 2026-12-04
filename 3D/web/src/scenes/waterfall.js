import * as THREE from 'three';
import { sampleColormap } from '../colormaps.js';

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

  function rebuildGeometry() {
    if (!dirty) return;
    dirty = false;

    if (currentStyle === 2) {
      // Update RGBA DataTexture newest row at top/bottom consistently
      for (let z = 0; z < TEX_SLICES; z++) {
        const srcRow = (texHead + z) % TEX_SLICES;
        const srcOff = srcRow * BINS;
        const dstOff = z * BINS * 4;
        for (let x = 0; x < BINS; x++) {
          const v = texRing[srcOff + x];
          const [r, g, b] = sampleColormap(currentColormap, v, currentTheme);
          const p = dstOff + x * 4;
          texBytes[p] = Math.round(r * 255);
          texBytes[p + 1] = Math.round(g * 255);
          texBytes[p + 2] = Math.round(b * 255);
          texBytes[p + 3] = 255;
        }
      }
      spectrogramTex.needsUpdate = true;
      return;
    }

    const posAttr = meshGeo.attributes.position;
    const colAttr = meshGeo.attributes.color;

    if (currentStyle === 0) {
      let rPtr = 0;
      for (let z = 0; z < SLICES; z++) {
        // z=0 is oldest (back, -Z); z=SLICES-1 is newest (front, +Z)
        const srcRow = (head + z) % SLICES;
        const srcOff = srcRow * BINS;
        const zWorld = ((z / (SLICES - 1)) - 0.5) * DEPTH;
        const isRidge = (z % 2 === 0) && (Math.floor(z / 2) < ridgeLineCount);

        for (let x = 0; x < BINS; x++) {
          const v = ring[srcOff + x];
          const y = v * MAX_HEIGHT;
          const idx = z * BINS + x;
          posAttr.setY(idx, y);
          const [r, g, b] = sampleColormap(currentColormap, v, currentTheme);
          colAttr.setXYZ(idx, r, g, b);

          if (isRidge && x < BINS - 1) {
            const x0 = ((x / (BINS - 1)) - 0.5) * WIDTH;
            const x1 = (((x + 1) / (BINS - 1)) - 0.5) * WIDTH;
            const v1 = ring[srcOff + x + 1];
            const y1 = v1 * MAX_HEIGHT;
            const [r1, g1, b1] = sampleColormap(currentColormap, Math.min(1, v1 + 0.15), currentTheme);
            const [r0, g0, b0] = sampleColormap(currentColormap, Math.min(1, v + 0.15), currentTheme);

            ridgePositions[rPtr] = x0; ridgePositions[rPtr + 1] = y + 0.08; ridgePositions[rPtr + 2] = zWorld;
            ridgePositions[rPtr + 3] = x1; ridgePositions[rPtr + 4] = y1 + 0.08; ridgePositions[rPtr + 5] = zWorld;
            ridgeColors[rPtr] = r0; ridgeColors[rPtr + 1] = g0; ridgeColors[rPtr + 2] = b0;
            ridgeColors[rPtr + 3] = r1; ridgeColors[rPtr + 4] = g1; ridgeColors[rPtr + 5] = b1;
            rPtr += 6;
          }
        }
      }
      posAttr.needsUpdate = true;
      colAttr.needsUpdate = true;
      meshGeo.computeVertexNormals();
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
          const [r0, g0, b0] = sampleColormap(currentColormap, v0, currentTheme);
          const [r1, g1, b1] = sampleColormap(currentColormap, v1, currentTheme);

          neonPositions[ptr] = x0; neonPositions[ptr + 1] = v0 * MAX_HEIGHT; neonPositions[ptr + 2] = zWorld;
          neonPositions[ptr + 3] = x1; neonPositions[ptr + 4] = v1 * MAX_HEIGHT; neonPositions[ptr + 5] = zWorld;
          neonColors[ptr] = r0 * ageFade; neonColors[ptr + 1] = g0 * ageFade; neonColors[ptr + 2] = b0 * ageFade;
          neonColors[ptr + 3] = r1 * ageFade; neonColors[ptr + 4] = g1 * ageFade; neonColors[ptr + 5] = b1 * ageFade;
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
    applyConfig,
    update,
    getCameraPreset,
  };
}
