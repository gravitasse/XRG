import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

export async function createRendererHost(container, width, height) {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

  // Progressive WebGPU probe: runs WebGPURenderer when WebKit exposes navigator.gpu + valid adapter.
  if (typeof navigator !== 'undefined' && navigator.gpu) {
    try {
      const adapter = await navigator.gpu.requestAdapter();
      if (adapter) {
        const webgpuMod = await import('three/webgpu');
        const WebGPURenderer = webgpuMod.WebGPURenderer;
        const renderer = new WebGPURenderer({ antialias: true, powerPreference: 'high-performance' });
        renderer.setPixelRatio(pixelRatio);
        renderer.setSize(width, height);
        renderer.toneMapping = THREE.ReinhardToneMapping;
        renderer.toneMappingExposure = 1.15;
        await renderer.init();
        container.appendChild(renderer.domElement);

        return {
          backendName: 'WebGPU',
          domElement: renderer.domElement,
          setSize(w, h) {
            renderer.setSize(w, h);
          },
          setBloomStrength(strength) {
            const clamped = Math.max(0, Math.min(2, Number(strength) || 0));
            renderer.toneMappingExposure = 0.95 + clamped * 0.25;
          },
          render(scene, camera) {
            renderer.render(scene, camera);
          },
          dispose() {
            try {
              renderer.dispose();
            } catch (_) { /* ignore */ }
            renderer.domElement?.remove();
          },
        };
      }
    } catch (_) {
      // Fall through cleanly to WebGL2.
    }
  }

  // WebGL2 + EffectComposer + UnrealBloomPass (matching Archorus 3D pipeline)
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
    alpha: false,
  });
  renderer.setPixelRatio(pixelRatio);
  renderer.setSize(width, height);
  renderer.toneMapping = THREE.ReinhardToneMapping;
  renderer.toneMappingExposure = 1.22;
  container.appendChild(renderer.domElement);

  const sceneStub = new THREE.Scene();
  const cameraStub = new THREE.PerspectiveCamera(50, width / Math.max(1, height), 0.1, 1000);
  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(pixelRatio);
  const renderPass = new RenderPass(sceneStub, cameraStub);
  composer.addPass(renderPass);

  const bloomW = Math.max(1, Math.floor(width * 0.5));
  const bloomH = Math.max(1, Math.floor(height * 0.5));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(bloomW, bloomH),
    0.75, // strength
    0.48, // radius
    0.10  // threshold
  );
  composer.addPass(bloomPass);

  let currentBloomStrength = 0.75;

  return {
    backendName: 'WebGL2',
    domElement: renderer.domElement,
    setSize(w, h) {
      renderer.setSize(w, h);
      composer.setSize(w, h);
      bloomPass.setSize(Math.max(1, Math.floor(w * 0.5)), Math.max(1, Math.floor(h * 0.5)));
    },
    setBloomStrength(strength) {
      currentBloomStrength = strength;
      bloomPass.strength = strength;
    },
    render(scene, camera) {
      if (currentBloomStrength <= 0.001) {
        renderer.render(scene, camera);
        return;
      }
      renderPass.scene = scene;
      renderPass.camera = camera;
      composer.render();
    },
    dispose() {
      try {
        composer.dispose();
        renderer.dispose();
      } catch (_) { /* ignore */ }
      renderer.domElement?.remove();
    },
  };
}
