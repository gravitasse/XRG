import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { createRendererHost } from './renderer.js';
import { DEFAULT_THEME, applyThemeToDOM, applyThemeToScene, bloomStrengthForTheme } from './theme.js';
import { createTopologyScene } from './scenes/topology.js';
import { createWaterfallScene } from './scenes/waterfall.js';
import { createRibbonsScene } from './scenes/ribbons.js';
import { createHUD } from './hud.js';

const wfScratchBins = new Float32Array(128);

function decodeBase64Float32Bytes(b64) {
  const raw = atob(b64);
  const n = Math.min(raw.length, wfScratchBins.length);
  for (let i = 0; i < n; i++) {
    wfScratchBins[i] = raw.charCodeAt(i) / 255.0;
  }
  if (n < wfScratchBins.length) wfScratchBins.fill(0, n);
  return wfScratchBins;
}

async function bootstrap() {
  const canvasRoot = document.getElementById('canvas-root');
  const hudRoot = document.getElementById('hud-root');

  let state = {
    theme: DEFAULT_THEME,
    config: {
      sceneMode: 0,
      visualStyle: 0,
      waterfallSource: 0,
      waterfallStyle: 0,
      colormap: 0,
      targetFPS: 60,
      bloomEnabled: true,
      bloomStrength: 0.75,
    },
    paused: false,
    autoOrbit: false,
    selectedInspectorKey: null,
    latestSnapshot: null,
  };

  applyThemeToDOM(state.theme);

  const width = Math.max(1, window.innerWidth);
  const height = Math.max(1, window.innerHeight);
  const host = await createRendererHost(canvasRoot, width, height);

  try {
    window.webkit?.messageHandlers?.xrg3d?.postMessage({ type: 'backend', name: host.backendName });
  } catch (_) { /* ignore */ }

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(48, width / height, 0.2, 600);
  camera.position.set(0, 36, 72);

  const controls = new OrbitControls(camera, host.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.maxDistance = 240;
  controls.minDistance = 12;

  const topology = createTopologyScene(state.theme);
  const waterfall = createWaterfallScene(state.theme);
  const ribbons = createRibbonsScene(state.theme);

  scene.add(topology.group, waterfall.group, ribbons.group);

  let cameraAnim = null;
  function tweenCameraTo(preset) {
    if (!preset) return;
    cameraAnim = {
      startPos: camera.position.clone(),
      endPos: new THREE.Vector3(...preset.pos),
      startTarget: controls.target.clone(),
      endTarget: new THREE.Vector3(...preset.target),
      progress: 0,
    };
  }

  function activeSceneObj() {
    if (state.config.sceneMode === 1) return waterfall;
    if (state.config.sceneMode === 2) return ribbons;
    return topology;
  }

  function applyAllConfig() {
    const s = state.config.sceneMode;
    topology.group.visible = s === 0;
    waterfall.group.visible = s === 1;
    ribbons.group.visible = s === 2;

    applyThemeToDOM(state.theme);
    applyThemeToScene(scene, state.theme, state.config.visualStyle);
    host.setBloomStrength(
      bloomStrengthForTheme(state.theme, state.config.visualStyle, state.config.bloomEnabled, state.config.bloomStrength)
    );

    topology.applyVisualStyleAndTheme(state.theme, state.config.visualStyle);
    waterfall.applyConfig(state.theme, state.config.waterfallStyle, state.config.colormap);
    ribbons.applyTheme(state.theme);
    hud.syncConfig(state.config, state.theme);
  }

  const hud = createHUD(hudRoot, {
    onSceneMode(mode) {
      state.config.sceneMode = mode;
      applyAllConfig();
      tweenCameraTo(activeSceneObj().getCameraPreset());
    },
    onVisualStyle(style) {
      state.config.visualStyle = style;
      applyAllConfig();
    },
    onWaterfallSource(src) {
      if (state.config.waterfallSource !== src) {
        state.config.waterfallSource = src;
        waterfall.resetData();
      }
    },
    onWaterfallStyle(wfStyle) {
      state.config.waterfallStyle = wfStyle;
      applyAllConfig();
      if (wfStyle === 2) tweenCameraTo(waterfall.getCameraPreset('top'));
    },
    onColormap(cmap) {
      state.config.colormap = cmap;
      applyAllConfig();
    },
    onBloomStrength(strength) {
      state.config.bloomStrength = strength;
      host.setBloomStrength(
        bloomStrengthForTheme(state.theme, state.config.visualStyle, state.config.bloomEnabled, strength)
      );
    },
    onCameraPreset(name) {
      tweenCameraTo(activeSceneObj().getCameraPreset(name));
    },
    onAutoOrbit(enabled) {
      state.autoOrbit = enabled;
      controls.autoRotate = enabled;
      controls.autoRotateSpeed = 1.1;
    },
    onResetCamera() {
      tweenCameraTo(activeSceneObj().getCameraPreset());
    },
    onClearInspector() {
      state.selectedInspectorKey = null;
    },
  });
  hud.setBackendName(host.backendName);

  // Raycasting click-to-inspect in Topology
  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerDownPos = null;
  host.domElement.addEventListener('pointerdown', (e) => {
    pointerDownPos = { x: e.clientX, y: e.clientY };
  });
  host.domElement.addEventListener('pointerup', (e) => {
    if (state.config.sceneMode !== 0 || !pointerDownPos) return;
    const dx = e.clientX - pointerDownPos.x;
    const dy = e.clientY - pointerDownPos.y;
    if (dx * dx + dy * dy > 25) return; // ignore drags

    const rect = host.domElement.getBoundingClientRect();
    pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hits = raycaster.intersectObjects(topology.clickableObjects, false);
    if (hits.length > 0) {
      const key = hits[0].object.userData?.inspectorKey;
      if (key) {
        state.selectedInspectorKey = key;
        hud.showInspector(topology.getInspectorData(key));
      }
    }
  });

  window.addEventListener('resize', () => {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    host.setSize(w, h);
  });

  // Expose host bridge API
  window.XRG3D = {
    receiveSnapshot(snap) {
      state.latestSnapshot = snap;
      topology.updateSnapshot(snap);
      ribbons.updateSnapshot(snap);
      hud.updateMetrics(snap);
      if (state.selectedInspectorKey && state.config.sceneMode === 0) {
        hud.showInspector(topology.getInspectorData(state.selectedInspectorKey));
      }
    },
    receiveFastCPU(values) {
      topology.updateFastCPU(values);
    },
    receiveWaterfallRowBase64(b64) {
      const bins = decodeBase64Float32Bytes(b64);
      waterfall.pushRow(bins);
    },
    receiveTheme(theme) {
      state.theme = theme || DEFAULT_THEME;
      applyAllConfig();
    },
    receiveConfig(cfg) {
      const prevScene = state.config.sceneMode;
      const prevWfSource = state.config.waterfallSource;
      const prevWfStyle = state.config.waterfallStyle;
      state.config = { ...state.config, ...(cfg || {}) };
      if (prevWfSource !== state.config.waterfallSource) {
        waterfall.resetData();
      }
      applyAllConfig();
      if (prevScene !== state.config.sceneMode || (state.config.sceneMode === 1 && prevWfStyle !== state.config.waterfallStyle)) {
        tweenCameraTo(activeSceneObj().getCameraPreset());
      }
    },
    setPaused(paused) {
      state.paused = Boolean(paused);
    },
    resetCamera() {
      tweenCameraTo(activeSceneObj().getCameraPreset());
    },
    dispose() {
      host.dispose();
    },
  };

  applyAllConfig();

  let lastTime = performance.now();
  let lastRenderTime = lastTime;
  const startTime = lastTime;

  function frame(now) {
    requestAnimationFrame(frame);
    if (state.paused) {
      lastTime = now;
      return;
    }
    if (state.config.targetFPS === 30) {
      if (now - lastRenderTime < 28.0) return;
    } else if (now - lastRenderTime < 13.5) {
      return;
    }

    const dt = Math.min(0.1, (now - lastTime) / 1000);
    lastTime = now;
    lastRenderTime = now;
    const elapsed = (now - startTime) / 1000;

    if (cameraAnim) {
      cameraAnim.progress = Math.min(1, cameraAnim.progress + dt * 3.2);
      const t = 1 - Math.pow(1 - cameraAnim.progress, 3);
      camera.position.lerpVectors(cameraAnim.startPos, cameraAnim.endPos, t);
      controls.target.lerpVectors(cameraAnim.startTarget, cameraAnim.endTarget, t);
      if (cameraAnim.progress >= 1) cameraAnim = null;
    }

    controls.update();

    if (state.config.sceneMode === 0) topology.update(dt, elapsed);
    else if (state.config.sceneMode === 1) waterfall.update(dt, elapsed);

    host.render(scene, camera);
  }

  requestAnimationFrame(frame);
  try {
    window.webkit?.messageHandlers?.xrg3d?.postMessage({ type: 'ready' });
  } catch (_) { /* ignore */ }
}

bootstrap();
