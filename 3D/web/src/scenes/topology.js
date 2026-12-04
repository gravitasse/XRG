import * as THREE from 'three';
import { heatRampColorInto } from '../colormaps.js';

const tmpVec = new THREE.Vector3();
const IDLE_THERMAL_COLOR = new THREE.Color(0x4b5563);

function createWireframeEdges(geometry, color, opacity = 0.85) {
  const edges = new THREE.EdgesGeometry(geometry, 12);
  const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity });
  return new THREE.LineSegments(edges, mat);
}

function formatBytes(bps) {
  const v = Number(bps) || 0;
  if (v >= 1024 * 1024 * 1024) return `${(v / (1024 * 1024 * 1024)).toFixed(2)} GB`;
  if (v >= 1024 * 1024) return `${(v / (1024 * 1024)).toFixed(1)} MB`;
  if (v >= 1024) return `${(v / 1024).toFixed(1)} KB`;
  return `${Math.round(v)} B`;
}

function formatUptime(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  return d > 0 ? `${d}d ${h}h ${m}m` : `${h}h ${m}m`;
}

export function createTopologyScene(initialTheme) {
  const group = new THREE.Group();
  const clickableObjects = [];

  // Lighting
  const ambient = new THREE.AmbientLight(0xffffff, 0.55);
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
  keyLight.position.set(28, 48, 32);
  const rimLight = new THREE.PointLight(0x00e5ff, 2.0, 140);
  rimLight.position.set(-30, 22, -25);
  group.add(ambient, keyLight, rimLight);

  // Subtle polar base grid
  const gridHelper = new THREE.PolarGridHelper(52, 12, 6, 64, 0x1e3554, 0x142238);
  gridHelper.position.y = -7.5;
  gridHelper.material.transparent = true;
  gridHelper.material.opacity = 0.45;
  group.add(gridHelper);

  // Shared materials map for live theme/style updates
  const coreMat = new THREE.MeshPhongMaterial({
    color: 0x00e5ff,
    emissive: 0x00e5ff,
    emissiveIntensity: 0.45,
    flatShading: true,
    shininess: 90,
    transparent: true,
    opacity: 0.92,
  });
  const gpuMat = coreMat.clone();
  const memMat = coreMat.clone();
  const diskMat = coreMat.clone();
  const netMat = coreMat.clone();
  const thermalMat = coreMat.clone();
  const batteryMat = coreMat.clone();
  const procMat = coreMat.clone();

  // --- 1. Central SoC Core ---
  const socGroup = new THREE.Group();
  const socGeo = new THREE.IcosahedronGeometry(5.2, 0);
  const socMesh = new THREE.Mesh(socGeo, coreMat);
  socMesh.userData.inspectorKey = 'soc';
  clickableObjects.push(socMesh);
  const socEdges = createWireframeEdges(socGeo, 0x00e5ff, 0.9);
  socMesh.add(socEdges);
  socGroup.add(socMesh);

  const socHaloGeo = new THREE.TorusGeometry(8.2, 0.14, 8, 64);
  const socHaloMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.55 });
  const socHalo = new THREE.Mesh(socHaloGeo, socHaloMat);
  socHalo.rotation.x = Math.PI / 2;
  socGroup.add(socHalo);
  group.add(socGroup);

  // --- 2. CPU Core Ring (Instanced or pooled pillars) ---
  const cpuGroup = new THREE.Group();
  group.add(cpuGroup);
  let cpuPillars = [];
  let cpuBaseGeo = new THREE.BoxGeometry(1.5, 1.0, 1.5);
  let cpuPolyGeo = new THREE.OctahedronGeometry(1.0, 0);
  let lastCoreCount = -1;
  let coreSmoothed = [];

  function rebuildCPUCores(count, visualStyle, fg1, fg2) {
    for (const p of cpuPillars) {
      const clickIdx = clickableObjects.indexOf(p.mesh);
      if (clickIdx >= 0) clickableObjects.splice(clickIdx, 1);
      for (const child of p.mesh.children) {
        child.geometry?.dispose?.();
        child.material?.dispose?.();
      }
      p.mat?.dispose?.();
    }
    while (cpuGroup.children.length > 0) {
      cpuGroup.remove(cpuGroup.children[0]);
    }
    cpuPillars = [];
    coreSmoothed = new Array(count).fill(0);
    lastCoreCount = count;
    if (count <= 0) return;

    const ringRadius = Math.max(15.5, 13.0 + count * 0.28);
    const usePoly = visualStyle === 1;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const mat = new THREE.MeshPhongMaterial({
        color: fg1,
        emissive: fg1,
        emissiveIntensity: 0.35,
        flatShading: true,
        shininess: 85,
        wireframe: visualStyle === 2,
        transparent: visualStyle !== 2,
        opacity: 0.92,
      });
      const mesh = new THREE.Mesh(usePoly ? cpuPolyGeo : cpuBaseGeo, mat);
      mesh.position.set(Math.cos(angle) * ringRadius, -4.0, Math.sin(angle) * ringRadius);
      mesh.rotation.y = -angle;
      mesh.userData.inspectorKey = 'cpu';
      if (visualStyle !== 2) {
        const edges = createWireframeEdges(usePoly ? cpuPolyGeo : cpuBaseGeo, fg2, 0.55);
        mesh.add(edges);
      }
      cpuGroup.add(mesh);
      clickableObjects.push(mesh);
      cpuPillars.push({ mesh, mat, angle, ringRadius });
    }
  }

  // --- 3. GPU Card Slab ---
  const gpuGroup = new THREE.Group();
  gpuGroup.position.set(32, 2.5, -10);
  const gpuBodyGeo = new THREE.BoxGeometry(11.0, 2.0, 6.4);
  const gpuBody = new THREE.Mesh(gpuBodyGeo, gpuMat);
  gpuBody.userData.inspectorKey = 'gpu';
  gpuBody.add(createWireframeEdges(gpuBodyGeo, 0xff2bd6, 0.85));
  clickableObjects.push(gpuBody);
  gpuGroup.add(gpuBody);

  // GPU die + VRAM torus gauge
  const vramRingGeo = new THREE.TorusGeometry(4.8, 0.24, 10, 48);
  const vramRingMat = new THREE.MeshBasicMaterial({ color: 0xff2bd6, transparent: true, opacity: 0.85 });
  const vramRing = new THREE.Mesh(vramRingGeo, vramRingMat);
  vramRing.rotation.x = Math.PI / 2;
  vramRing.position.y = 1.6;
  gpuGroup.add(vramRing);
  group.add(gpuGroup);

  // --- 4. Memory Vault ---
  const memGroup = new THREE.Group();
  memGroup.position.set(-32, 1.5, -10);
  const memRingSpecs = [
    { key: 'wired', y: -2.2, r: 4.5, h: 1.5 },
    { key: 'active', y: -0.4, r: 4.2, h: 1.5 },
    { key: 'inactive', y: 1.4, r: 3.9, h: 1.5 },
    { key: 'free', y: 3.2, r: 3.6, h: 1.5 },
  ];
  const memSegments = memRingSpecs.map((spec) => {
    const geo = new THREE.CylinderGeometry(spec.r, spec.r, spec.h, 16);
    const mat = memMat.clone();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = spec.y;
    mesh.userData.inspectorKey = 'memory';
    mesh.add(createWireframeEdges(geo, 0x00e5ff, 0.55));
    clickableObjects.push(mesh);
    memGroup.add(mesh);
    return { key: spec.key, mesh, mat };
  });
  group.add(memGroup);

  // --- 5. NVMe Disk Monolith ---
  const diskGroup = new THREE.Group();
  diskGroup.position.set(22, -1.0, 26);
  const diskGeo = new THREE.CylinderGeometry(3.4, 3.8, 7.5, 6);
  const diskMesh = new THREE.Mesh(diskGeo, diskMat);
  diskMesh.userData.inspectorKey = 'disk';
  diskMesh.add(createWireframeEdges(diskGeo, 0xffe66d, 0.75));
  clickableObjects.push(diskMesh);
  diskGroup.add(diskMesh);
  group.add(diskGroup);

  // --- 6. Network Beacon ---
  const netGroup = new THREE.Group();
  netGroup.position.set(-22, 0.5, 26);
  const netGeo = new THREE.OctahedronGeometry(4.0, 0);
  const netMesh = new THREE.Mesh(netGeo, netMat);
  netMesh.userData.inspectorKey = 'network';
  netMesh.add(createWireframeEdges(netGeo, 0x00e5ff, 0.85));
  clickableObjects.push(netMesh);
  netGroup.add(netMesh);
  group.add(netGroup);

  // --- 7. Thermal & Fans ---
  const thermalGroup = new THREE.Group();
  thermalGroup.position.set(0, 6.0, -32);
  const thermalGeo = new THREE.DodecahedronGeometry(3.8, 0);
  const thermalMesh = new THREE.Mesh(thermalGeo, thermalMat);
  thermalMesh.userData.inspectorKey = 'thermal';
  thermalMesh.add(createWireframeEdges(thermalGeo, 0xff7a59, 0.85));
  clickableObjects.push(thermalMesh);
  thermalGroup.add(thermalMesh);

  const fanRotorGroup = new THREE.Group();
  fanRotorGroup.visible = false;
  for (let b = 0; b < 6; b++) {
    const bladeGeo = new THREE.BoxGeometry(0.55, 0.14, 3.8);
    const blade = new THREE.Mesh(bladeGeo, new THREE.MeshBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.75 }));
    const a = (b / 6) * Math.PI * 2;
    blade.position.set(Math.sin(a) * 3.4, 0, Math.cos(a) * 3.4);
    blade.rotation.y = a;
    fanRotorGroup.add(blade);
  }
  thermalGroup.add(fanRotorGroup);
  group.add(thermalGroup);

  // --- 8. Battery Cell (hidden if no battery) ---
  const batteryGroup = new THREE.Group();
  batteryGroup.position.set(0, -1.5, 34);
  batteryGroup.visible = false;
  const batGeo = new THREE.CylinderGeometry(2.5, 2.5, 6.4, 12);
  const batMesh = new THREE.Mesh(batGeo, batteryMat);
  batMesh.userData.inspectorKey = 'battery';
  batMesh.add(createWireframeEdges(batGeo, 0x4dff9e, 0.8));
  clickableObjects.push(batMesh);
  batteryGroup.add(batMesh);
  group.add(batteryGroup);

  // --- 9. Process Constellation ---
  const processGroup = new THREE.Group();
  group.add(processGroup);
  const procNodes = [];
  const procGeo = new THREE.OctahedronGeometry(0.85, 0);
  for (let i = 0; i < 8; i++) {
    const mesh = new THREE.Mesh(procGeo, procMat.clone());
    mesh.visible = false;
    mesh.userData.inspectorKey = 'processes';
    clickableObjects.push(mesh);
    processGroup.add(mesh);
    procNodes.push(mesh);
  }

  // --- 10. Directional Particle Buses ---
  const busSpecs = [
    { id: 'gpu', from: new THREE.Vector3(0, 0, 0), to: gpuGroup.position, arc: 8, count: 28 },
    { id: 'mem', from: new THREE.Vector3(0, 0, 0), to: memGroup.position, arc: 7, count: 28 },
    { id: 'disk', from: memGroup.position, to: diskGroup.position, arc: 9, count: 24 },
    { id: 'net', from: new THREE.Vector3(0, 0, 0), to: netGroup.position, arc: 8, count: 28 },
    { id: 'thermal', from: new THREE.Vector3(0, 0, 0), to: thermalGroup.position, arc: 8, count: 18 },
    { id: 'battery', from: new THREE.Vector3(0, 0, 0), to: batteryGroup.position, arc: 6, count: 16 },
  ];

  const buses = busSpecs.map((spec) => {
    const mid = spec.from.clone().lerp(spec.to, 0.5);
    mid.y += spec.arc;
    const curve = new THREE.QuadraticBezierCurve3(spec.from.clone(), mid, spec.to.clone());
    const linePts = curve.getPoints(36);
    const lineGeo = new THREE.BufferGeometry().setFromPoints(linePts);
    const lineMat = new THREE.LineBasicMaterial({ color: 0x00e5ff, transparent: true, opacity: 0.25 });
    const line = new THREE.Line(lineGeo, lineMat);
    group.add(line);

    const positions = new Float32Array(spec.count * 3);
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x00e5ff,
      size: 1.15,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const points = new THREE.Points(pGeo, pMat);
    group.add(points);

    const offsets = new Float32Array(spec.count);
    for (let i = 0; i < spec.count; i++) offsets[i] = i / spec.count;

    return {
      ...spec,
      curve,
      line,
      lineMat,
      points,
      pGeo,
      pMat,
      positions,
      offsets,
      speed: 0.15,
      activeFraction: 0.4,
    };
  });

  // Live telemetry state
  let latestSnapshot = null;
  let fastValues = [];
  let currentVisualStyle = 0;
  let currentTheme = initialTheme;

  function applyVisualStyleAndTheme(theme, visualStyle) {
    currentTheme = theme || currentTheme;
    currentVisualStyle = visualStyle;
    const fg1 = new THREE.Color(currentTheme?.fg1?.hex || '#00E5FF');
    const fg2 = new THREE.Color(currentTheme?.fg2?.hex || '#FF2BD6');
    const fg3 = new THREE.Color(currentTheme?.fg3?.hex || '#FFE66D');
    const isHollow = visualStyle === 2;
    const isHeat = visualStyle === 3;

    const allMats = [
      { m: coreMat, c: fg1 },
      { m: gpuMat, c: fg2 },
      { m: memMat, c: fg1 },
      { m: diskMat, c: fg3 },
      { m: netMat, c: fg1 },
      { m: thermalMat, c: fg3 },
      { m: batteryMat, c: fg2 },
      { m: procMat, c: fg3 },
    ];
    for (const { m, c } of allMats) {
      m.wireframe = isHollow;
      m.transparent = !isHollow;
      m.opacity = isHollow ? 1.0 : 0.9;
      if (isHeat) {
        m.color.setHex(0x1e2536);
        m.emissive.copy(c);
        m.emissiveIntensity = 0.65;
      } else {
        m.color.copy(c);
        m.emissive.copy(c);
        m.emissiveIntensity = isHollow ? 0.65 : 0.35;
      }
    }

    socHaloMat.color.copy(fg1);
    vramRingMat.color.copy(fg2);
    gridHelper.visible = true;

    buses.forEach((b, idx) => {
      const c = idx % 2 === 0 ? fg1 : fg2;
      b.lineMat.color.copy(c);
      b.pMat.color.copy(c);
    });

    if (latestSnapshot?.cpu?.cores) {
      rebuildCPUCores(latestSnapshot.cpu.cores.length, visualStyle, fg1, fg2);
    }
  }

  function updateSnapshot(snapshot) {
    latestSnapshot = snapshot;
    const cores = snapshot?.cpu?.cores || [];
    if (cores.length !== lastCoreCount) {
      const fg1 = new THREE.Color(currentTheme?.fg1?.hex || '#00E5FF');
      const fg2 = new THREE.Color(currentTheme?.fg2?.hex || '#FF2BD6');
      rebuildCPUCores(cores.length, currentVisualStyle, fg1, fg2);
    }
    if (cores.length > 0) {
      fastValues = cores.map((c) => Number(c.fast ?? c.total ?? 0));
    }

    // Battery visibility strictly based on hardware presence
    const hasBat = Boolean(snapshot?.battery?.present);
    batteryGroup.visible = hasBat;
    const batBus = buses.find((b) => b.id === 'battery');
    if (batBus) {
      batBus.line.visible = hasBat;
      batBus.points.visible = hasBat;
    }

    // Fans strictly based on hardware presence
    const fans = snapshot?.thermal?.fans || [];
    fanRotorGroup.visible = fans.length > 0;

    // Processes constellation
    const procs = snapshot?.processes || [];
    for (let i = 0; i < procNodes.length; i++) {
      const node = procNodes[i];
      if (i < procs.length) {
        node.visible = true;
        const cpu = Math.max(0.5, Math.min(100, Number(procs[i].cpu) || 0));
        const s = 0.55 + (cpu / 100) * 1.15;
        node.scale.setScalar(s);
      } else {
        node.visible = false;
      }
    }
  }

  function updateFastCPU(values) {
    if (Array.isArray(values) && values.length > 0) {
      fastValues = values;
    }
  }

  function update(dt, elapsed) {
    const snap = latestSnapshot;
    const cpuAvg = Number(snap?.cpu?.average || 0) / 100;
    const gpuInfo = snap?.gpus?.[0];
    const gpuUtil = Number(gpuInfo?.utilization || 0) / 100;
    const memPct = Number(snap?.memory?.usedPercent || 0) / 100;
    const diskMax = Math.max(1024 * 1024, Number(snap?.disk?.maxBps || 1048576));
    const diskRatio = Math.min(1, (Number(snap?.disk?.readBps || 0) + Number(snap?.disk?.writeBps || 0)) / diskMax);
    const netMax = Math.max(1024, Number(snap?.network?.maxBps || 1024));
    const netRatio = Math.min(1, (Number(snap?.network?.rxBps || 0) + Number(snap?.network?.txBps || 0)) / netMax);

    const sensors = snap?.thermal?.sensors || [];
    let maxTemp = 0;
    for (const s of sensors) {
      if (Number(s.value) > maxTemp && Number(s.value) <= 150) maxTemp = Number(s.value);
    }
    const tempRatio = sensors.length > 0 ? Math.max(0, Math.min(1, (maxTemp - 25) / 80)) : 0;

    // Animate SoC core
    socMesh.rotation.y += dt * (0.35 + cpuAvg * 1.2);
    socMesh.rotation.x = Math.sin(elapsed * 0.6) * 0.15;
    const socPulse = 1 + Math.sin(elapsed * (2 + cpuAvg * 4)) * (0.03 + cpuAvg * 0.06);
    socMesh.scale.setScalar(socPulse);
    socHalo.rotation.z += dt * (0.5 + cpuAvg * 1.5);
    if (currentVisualStyle === 3) {
      heatRampColorInto(cpuAvg, coreMat.emissive);
      coreMat.emissiveIntensity = 0.4 + cpuAvg * 1.3;
    }

    // Animate CPU pillars smoothly from 8 Hz fastValues
    const smoothFactor = 1 - Math.exp(-dt * 12);
    for (let i = 0; i < cpuPillars.length; i++) {
      const target = Math.max(0, Math.min(1, (Number(fastValues[i] || 0)) / 100));
      coreSmoothed[i] += (target - coreSmoothed[i]) * smoothFactor;
      const val = coreSmoothed[i];
      const p = cpuPillars[i];
      if (currentVisualStyle === 1) {
        const s = 0.7 + val * 1.9;
        p.mesh.scale.setScalar(s);
        p.mesh.position.y = -4.0 + val * 3.5;
        p.mesh.rotation.y += dt * (0.4 + val * 1.6);
      } else {
        const h = 0.8 + val * 9.5;
        p.mesh.scale.set(1, h, 1);
        p.mesh.position.y = -7.5 + h * 0.5;
      }
      if (currentVisualStyle === 3) {
        p.mat.color.setHex(0x1a2030);
        heatRampColorInto(val, p.mat.emissive);
        p.mat.emissiveIntensity = 0.35 + val * 1.45;
      } else {
        p.mat.emissiveIntensity = 0.2 + val * 1.1;
      }
    }

    // Animate GPU
    gpuGroup.position.y = 2.5 + Math.sin(elapsed * 1.2) * 0.4;
    vramRing.rotation.z += dt * (0.4 + gpuUtil * 2.2);
    if (currentVisualStyle === 3) {
      heatRampColorInto(gpuUtil, gpuMat.emissive);
      gpuMat.emissiveIntensity = 0.35 + gpuUtil * 1.3;
    } else {
      gpuMat.emissiveIntensity = 0.25 + gpuUtil * 0.95;
    }

    // Animate Memory Vault segments
    const memTotal = Math.max(1, Number(snap?.memory?.physicalTotal || 1));
    const memKeys = {
      wired: Number(snap?.memory?.wired || 0) / memTotal,
      active: Number(snap?.memory?.active || 0) / memTotal,
      inactive: Number(snap?.memory?.inactive || 0) / memTotal,
      free: Number(snap?.memory?.free || 0) / memTotal,
    };
    for (const seg of memSegments) {
      const frac = Math.max(0.05, Math.min(1, memKeys[seg.key] * 2.2));
      seg.mesh.scale.y = 0.35 + frac * 1.1;
      if (currentVisualStyle === 3) {
        heatRampColorInto(memPct, seg.mat.emissive);
      } else {
        seg.mat.emissiveIntensity = 0.2 + frac * 0.7;
      }
    }

    // Disk & Network
    diskMesh.rotation.y += dt * (0.2 + diskRatio * 1.8);
    diskMat.emissiveIntensity = 0.2 + diskRatio * 1.1;
    netMesh.rotation.y -= dt * (0.3 + netRatio * 2.2);
    netMesh.rotation.x = Math.sin(elapsed * 1.5) * 0.2;
    netMat.emissiveIntensity = 0.2 + netRatio * 1.2;

    // Thermal & Fan turbines
    thermalMesh.rotation.y += dt * 0.35;
    if (currentVisualStyle === 3) {
      if (sensors.length > 0) {
        heatRampColorInto(tempRatio, thermalMat.emissive);
      } else {
        thermalMat.emissive.copy(IDLE_THERMAL_COLOR);
      }
      thermalMat.emissiveIntensity = sensors.length > 0 ? 0.4 + tempRatio * 1.4 : 0.25;
    }
    const fans = snap?.thermal?.fans || [];
    if (fans.length > 0) {
      const maxRPM = Math.max(1000, Number(fans[0].maxRPM || 4000));
      const rpmRatio = Math.max(0.08, Math.min(1, Number(fans[0].actualRPM || 0) / maxRPM));
      fanRotorGroup.rotation.y += dt * (1.2 + rpmRatio * 9.0);
    }

    // Battery
    if (batteryGroup.visible) {
      const pct = Math.max(0, Math.min(1, Number(snap?.battery?.percent || 0) / 100));
      batMesh.scale.y = 0.25 + pct * 0.85;
      batteryMat.emissiveIntensity = snap?.battery?.isCharging ? (0.5 + Math.sin(elapsed * 4) * 0.25) : (0.2 + pct * 0.5);
    }

    // Orbiting process sparks
    for (let i = 0; i < procNodes.length; i++) {
      const node = procNodes[i];
      if (!node.visible) continue;
      const a = elapsed * (0.35 + i * 0.04) + (i / 8) * Math.PI * 2;
      const r = 10.5 + (i % 3) * 1.4;
      node.position.set(Math.cos(a) * r, 3.8 + Math.sin(elapsed * 1.5 + i) * 1.2, Math.sin(a) * r);
      node.rotation.y += dt * 1.2;
    }

    // Directional particle buses driven by live telemetry
    const busLoads = {
      gpu: gpuUtil,
      mem: memPct,
      disk: diskRatio,
      net: netRatio,
      thermal: tempRatio,
      battery: batteryGroup.visible ? (snap?.battery?.isCharging ? 0.8 : 0.25) : 0,
    };
    for (const bus of buses) {
      if (!bus.points.visible) continue;
      const load = busLoads[bus.id] ?? 0.1;
      const speed = 0.08 + load * 0.72;
      bus.lineMat.opacity = 0.14 + load * 0.45;
      for (let i = 0; i < bus.count; i++) {
        bus.offsets[i] = (bus.offsets[i] + dt * speed) % 1;
        bus.curve.getPoint(bus.offsets[i], tmpVec);
        bus.positions[i * 3] = tmpVec.x;
        bus.positions[i * 3 + 1] = tmpVec.y;
        bus.positions[i * 3 + 2] = tmpVec.z;
      }
      bus.pGeo.attributes.position.needsUpdate = true;
    }
  }

  function getInspectorData(key) {
    const s = latestSnapshot;
    if (!s) return null;
    switch (key) {
      case 'soc':
      case 'cpu':
        return {
          title: key === 'soc' ? `${s.host?.model || 'Mac'} SoC` : `CPU (${s.cpu?.coreCount || 0} Cores)`,
          rows: [
            ['Host', s.host?.hostname || 'localhost'],
            ['Average CPU', `${Number(s.cpu?.average || 0).toFixed(1)}%`],
            ['Load Avg (1m)', Number(s.host?.loadAverage || 0).toFixed(2)],
            ['Uptime', formatUptime(s.host?.uptimeSeconds)],
          ],
        };
      case 'gpu': {
        const g = s.gpus?.[0];
        const total = Number(g?.totalVRAM || 0);
        const used = Number(g?.usedVRAM || 0);
        return {
          title: `GPU (${g?.vendor || 'Integrated'})`,
          rows: [
            ['Utilization', `${Number(g?.utilization || 0).toFixed(1)}%`],
            ['VRAM Used', total > 0 ? `${formatBytes(used)} / ${formatBytes(total)}` : 'Unified / N/A'],
            ['CPU Wait', `${(Number(g?.cpuWaitNs || 0) / 1e6).toFixed(2)} ms`],
          ],
        };
      }
      case 'memory':
        return {
          title: 'Memory Vault',
          rows: [
            ['Used', `${Number(s.memory?.usedPercent || 0).toFixed(1)}%`],
            ['Wired', formatBytes(s.memory?.wired)],
            ['Active', formatBytes(s.memory?.active)],
            ['Inactive', formatBytes(s.memory?.inactive)],
            ['Free', formatBytes(s.memory?.free)],
            ['Swap', `${formatBytes(s.memory?.usedSwap)} / ${formatBytes(s.memory?.totalSwap)}`],
          ],
        };
      case 'disk':
        return {
          title: 'Storage I/O',
          rows: [
            ['Read Rate', `${formatBytes(s.disk?.readBps)}/s`],
            ['Write Rate', `${formatBytes(s.disk?.writeBps)}/s`],
            ['Peak Scale', `${formatBytes(s.disk?.maxBps)}/s`],
          ],
        };
      case 'network':
        return {
          title: `Network (${s.network?.interfaceName || 'All'})`,
          rows: [
            ['Download (RX)', `${formatBytes(s.network?.rxBps)}/s`],
            ['Upload (TX)', `${formatBytes(s.network?.txBps)}/s`],
            ['Max Scale', `${formatBytes(s.network?.maxBps)}/s`],
          ],
        };
      case 'thermal': {
        const rows = [];
        for (const sens of (s.thermal?.sensors || []).slice(0, 4)) {
          rows.push([sens.label, `${Number(sens.value).toFixed(1)}${sens.units || '°C'}`]);
        }
        for (const fan of (s.thermal?.fans || []).slice(0, 2)) {
          rows.push([fan.name, `${fan.actualRPM} RPM`]);
        }
        if (rows.length === 0) rows.push(['Sensors', 'No readings available']);
        return { title: 'Thermals & Cooling', rows };
      }
      case 'battery':
        return {
          title: 'Power & Battery',
          rows: s.battery?.present ? [
            ['Charge', `${s.battery.percent}%`],
            ['State', s.battery.isCharging ? 'Charging' : (s.battery.isPluggedIn ? 'AC Power' : 'On Battery')],
            ['Draw / Charge', `${Number(s.battery.isCharging ? s.battery.chargeWatts : s.battery.dischargeWatts).toFixed(1)} W`],
          ] : [['Battery', 'Not present']],
        };
      case 'processes': {
        const rows = (s.processes || []).slice(0, 5).map((p) => [p.command, `${Number(p.cpu).toFixed(1)}%`]);
        return { title: 'Top Processes', rows: rows.length ? rows : [['Processes', 'Sampling…']] };
      }
      default:
        return null;
    }
  }

  function getCameraPreset(name) {
    switch (name) {
      case 'cpu': return { pos: [0, 22, 34], target: [0, 0, 0] };
      case 'gpu': return { pos: [48, 18, 18], target: [26, 2, -8] };
      case 'io':  return { pos: [0, 24, 58], target: [0, 0, 24] };
      case 'overview':
      default:    return { pos: [0, 36, 72], target: [0, 0, 0] };
    }
  }

  return {
    group,
    clickableObjects,
    applyVisualStyleAndTheme,
    updateSnapshot,
    updateFastCPU,
    update,
    getInspectorData,
    getCameraPreset,
  };
}
