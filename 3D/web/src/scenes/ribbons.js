import * as THREE from 'three';

const RIBBON_LEN = 120;
const RIBBON_WIDTH = 86;
const RIBBON_HEIGHT = 18;

export function createRibbonsScene(initialTheme) {
  const group = new THREE.Group();

  const ambient = new THREE.AmbientLight(0xffffff, 0.75);
  const dirLight = new THREE.DirectionalLight(0xffffff, 1.0);
  dirLight.position.set(18, 40, 26);
  group.add(ambient, dirLight);

  const floor = new THREE.GridHelper(96, 16, 0x00e5ff, 0x16243b);
  floor.position.y = -0.1;
  floor.material.transparent = true;
  floor.material.opacity = 0.32;
  group.add(floor);

  const specs = [
    { key: 'cpu', label: 'CPU', z: -22 },
    { key: 'gpu', label: 'GPU', z: -11 },
    { key: 'mem', label: 'Memory', z: 0 },
    { key: 'disk', label: 'Disk I/O', z: 11 },
    { key: 'net', label: 'Network', z: 22 },
  ];

  const ribbons = specs.map((spec) => {
    const pos = new Float32Array(RIBBON_LEN * 2 * 3);
    const indices = [];
    for (let i = 0; i < RIBBON_LEN - 1; i++) {
      const a = i * 2;
      const b = a + 1;
      const c = a + 2;
      const d = a + 3;
      indices.push(a, b, c, b, d, c);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setIndex(indices);

    const mat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.36,
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.z = spec.z;
    group.add(mesh);

    const linePos = new Float32Array(RIBBON_LEN * 3);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.BufferAttribute(linePos, 3));
    const lineMat = new THREE.LineBasicMaterial({ color: 0x00e5ff });
    const crest = new THREE.Line(lineGeo, lineMat);
    crest.position.z = spec.z;
    group.add(crest);

    return { ...spec, pos, geo, mat, linePos, lineGeo, lineMat, crest };
  });

  let currentTheme = initialTheme;

  function applyTheme(theme) {
    currentTheme = theme || currentTheme;
    const c1 = new THREE.Color(currentTheme?.fg1?.hex || '#00E5FF');
    const c2 = new THREE.Color(currentTheme?.fg2?.hex || '#FF2BD6');
    const c3 = new THREE.Color(currentTheme?.fg3?.hex || '#FFE66D');
    const palette = [c1, c2, c1.clone().lerp(c2, 0.5), c3, c1];
    ribbons.forEach((r, idx) => {
      const c = palette[idx % palette.length];
      r.mat.color.copy(c);
      r.lineMat.color.copy(c);
    });
  }

  function updateSeries(r, series, maxVal) {
    const count = series.length;
    for (let i = 0; i < RIBBON_LEN; i++) {
      const x = ((i / (RIBBON_LEN - 1)) - 0.5) * RIBBON_WIDTH;
      const srcIdx = i - (RIBBON_LEN - count);
      const raw = srcIdx >= 0 ? Number(series[srcIdx] || 0) : 0;
      const norm = Math.max(0, Math.min(1, maxVal > 0 ? raw / maxVal : 0));
      const y = norm * RIBBON_HEIGHT;

      const base = i * 6;
      r.pos[base] = x; r.pos[base + 1] = 0; r.pos[base + 2] = 0;
      r.pos[base + 3] = x; r.pos[base + 4] = y; r.pos[base + 5] = 0;

      const lBase = i * 3;
      r.linePos[lBase] = x; r.linePos[lBase + 1] = y + 0.05; r.linePos[lBase + 2] = 0;
    }
    r.geo.attributes.position.needsUpdate = true;
    r.lineGeo.attributes.position.needsUpdate = true;
  }

  function updateSnapshot(snap) {
    if (!snap) return;
    const cpuHist = snap.cpu?.history || [];
    const gpuHist = snap.gpus?.[0]?.history || [];
    const memHist = snap.memory?.history || [];
    const diskR = snap.disk?.readHistory || [];
    const diskW = snap.disk?.writeHistory || [];
    const diskSum = diskR.map((v, i) => Number(v || 0) + Number(diskW[i] || 0));
    const diskMax = Math.max(1024 * 1024, Number(snap.disk?.maxBps || 1048576));
    const netR = snap.network?.rxHistory || [];
    const netW = snap.network?.txHistory || [];
    const netSum = netR.map((v, i) => Number(v || 0) + Number(netW[i] || 0));
    const netMax = Math.max(1024, Number(snap.network?.maxBps || 1024));

    updateSeries(ribbons[0], cpuHist, 100);
    updateSeries(ribbons[1], gpuHist, 100);
    updateSeries(ribbons[2], memHist, 100);
    updateSeries(ribbons[3], diskSum, diskMax);
    updateSeries(ribbons[4], netSum, netMax);
  }

  function getCameraPreset() {
    return { pos: [42, 30, 56], target: [0, 5, 0] };
  }

  applyTheme(initialTheme);

  return {
    group,
    applyTheme,
    updateSnapshot,
    getCameraPreset,
  };
}
