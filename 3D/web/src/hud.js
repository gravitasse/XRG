function postNative(payload) {
  try {
    window.webkit?.messageHandlers?.xrg3d?.postMessage(payload);
  } catch (_) { /* ignore outside WKWebView */ }
}

function fmtRate(bps) {
  const v = Number(bps) || 0;
  if (v >= 1024 * 1024) return `${(v / (1024 * 1024)).toFixed(1)} MB/s`;
  if (v >= 1024) return `${(v / 1024).toFixed(0)} KB/s`;
  return `${Math.round(v)} B/s`;
}

export function createHUD(rootEl, callbacks) {
  rootEl.innerHTML = `
    <div class="hud-top">
      <div class="glass-pill" id="hud-scene-tabs">
        <button class="pill-btn active" data-scene="0">Topology</button>
        <button class="pill-btn" data-scene="1">Waterfall</button>
        <button class="pill-btn" data-scene="2">Ribbons</button>
        <span class="backend-badge" id="hud-backend">WebGL2</span>
      </div>
      <div class="glass-pill">
        <div class="telemetry-strip">
          <div class="metric-chip"><span class="label">CPU</span><span class="val" id="m-cpu">0%</span></div>
          <div class="metric-chip"><span class="label">GPU</span><span class="val" id="m-gpu">0%</span></div>
          <div class="metric-chip"><span class="label">MEM</span><span class="val" id="m-mem">0%</span></div>
          <div class="metric-chip"><span class="label">NET</span><span class="val" id="m-net">0 B/s</span></div>
        </div>
        <button class="pill-btn" id="btn-orbit" title="Auto-Orbit">Orbit</button>
        <button class="pill-btn" id="btn-reset" title="Reset Camera">Reset</button>
        <button class="pill-btn" id="btn-prefs" title="3D Preferences">Prefs</button>
      </div>
    </div>

    <div class="inspector-card hidden" id="inspector-card">
      <div class="inspector-header">
        <span class="inspector-title" id="inspector-title">Details</span>
        <button class="pill-btn" id="inspector-close">✕</button>
      </div>
      <div class="inspector-rows" id="inspector-rows"></div>
    </div>

    <div class="hud-bottom">
      <div class="glass-pill" id="ctx-topology">
        <button class="pill-btn active" data-style="0">Tactical</button>
        <button class="pill-btn" data-style="1">Polyhedra</button>
        <button class="pill-btn" data-style="2">Hollow</button>
        <button class="pill-btn" data-style="3">Thermal Heat</button>
        <span style="opacity:0.3">|</span>
        <button class="pill-btn" data-cam="overview">Overview</button>
        <button class="pill-btn" data-cam="cpu">CPU</button>
        <button class="pill-btn" data-cam="gpu">GPU</button>
        <button class="pill-btn" data-cam="io">I/O</button>
      </div>

      <div class="glass-pill" id="ctx-waterfall" style="display:none">
        <select class="pill-select" id="wf-source" title="Waterfall Source">
          <option value="0">System Spectrum</option>
          <option value="1">CPU Core Cascade</option>
          <option value="2">Thermal Topography</option>
          <option value="3">Audio STFT (Mic)</option>
          <option value="4">Audio STFT (System 14.2+)</option>
        </select>
        <select class="pill-select" id="wf-style" title="Waterfall Style">
          <option value="0">3D Mesh</option>
          <option value="1">Neon Ridges</option>
          <option value="2">2D Top-Down</option>
        </select>
        <select class="pill-select" id="wf-cmap" title="Colormap">
          <option value="0">XRG Theme</option>
          <option value="1">Inferno</option>
          <option value="2">Magma</option>
          <option value="3">Plasma</option>
          <option value="4">Viridis</option>
        </select>
        <span class="audio-status-banner" id="wf-audio-status"></span>
      </div>

      <div class="glass-pill" id="ctx-ribbons" style="display:none">
        <span style="font-size:11px; color:var(--xrg-muted)">Back → Front: CPU · GPU · Memory · Disk · Network</span>
      </div>

      <div class="glass-pill bloom-ctrl" id="hud-bloom-wrap" title="Adjust Bloom Strength">
        <span class="bloom-label">Bloom</span>
        <input class="pill-slider" id="hud-bloom-slider" type="range" min="0" max="2" step="0.05" value="0.75" />
        <span class="bloom-val" id="hud-bloom-val">75%</span>
      </div>

      <div class="glass-pill" style="font-size:11px; color:var(--xrg-muted)">
        <span>Drag: Orbit · Scroll: Zoom · H: Hide HUD</span>
      </div>
    </div>
  `;

  const backendEl = rootEl.querySelector('#hud-backend');
  const mCpu = rootEl.querySelector('#m-cpu');
  const mGpu = rootEl.querySelector('#m-gpu');
  const mMem = rootEl.querySelector('#m-mem');
  const mNet = rootEl.querySelector('#m-net');
  const ctxTopo = rootEl.querySelector('#ctx-topology');
  const ctxWf = rootEl.querySelector('#ctx-waterfall');
  const ctxRib = rootEl.querySelector('#ctx-ribbons');
  const wfSource = rootEl.querySelector('#wf-source');
  const wfStyle = rootEl.querySelector('#wf-style');
  const wfCmap = rootEl.querySelector('#wf-cmap');
  const wfAudioStatus = rootEl.querySelector('#wf-audio-status');
  const bloomWrap = rootEl.querySelector('#hud-bloom-wrap');
  const bloomSlider = rootEl.querySelector('#hud-bloom-slider');
  const bloomVal = rootEl.querySelector('#hud-bloom-val');
  const orbitBtn = rootEl.querySelector('#btn-orbit');
  const inspectorCard = rootEl.querySelector('#inspector-card');
  const inspectorTitle = rootEl.querySelector('#inspector-title');
  const inspectorRows = rootEl.querySelector('#inspector-rows');

  rootEl.querySelectorAll('#hud-scene-tabs [data-scene]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const s = Number(btn.dataset.scene);
      postNative({ type: 'sceneMode', value: s });
      callbacks.onSceneMode?.(s);
    });
  });

  ctxTopo.querySelectorAll('[data-style]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const st = Number(btn.dataset.style);
      postNative({ type: 'visualStyle', value: st });
      callbacks.onVisualStyle?.(st);
    });
  });

  ctxTopo.querySelectorAll('[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => {
      callbacks.onCameraPreset?.(btn.dataset.cam);
    });
  });

  wfSource.addEventListener('change', () => {
    const v = Number(wfSource.value);
    postNative({ type: 'waterfallSource', value: v });
    callbacks.onWaterfallSource?.(v);
  });
  wfStyle.addEventListener('change', () => {
    const v = Number(wfStyle.value);
    postNative({ type: 'waterfallStyle', value: v });
    callbacks.onWaterfallStyle?.(v);
  });
  wfCmap.addEventListener('change', () => {
    const v = Number(wfCmap.value);
    postNative({ type: 'colormap', value: v });
    callbacks.onColormap?.(v);
  });

  let lastBloomPost = 0;
  bloomSlider.addEventListener('input', () => {
    const v = Math.max(0, Math.min(2, Number(bloomSlider.value) || 0));
    bloomVal.textContent = `${Math.round(v * 100)}%`;
    callbacks.onBloomStrength?.(v);
    const now = performance.now();
    if (now - lastBloomPost > 80) {
      lastBloomPost = now;
      postNative({ type: 'bloomStrength', value: v });
    }
  });
  bloomSlider.addEventListener('change', () => {
    const v = Math.max(0, Math.min(2, Number(bloomSlider.value) || 0));
    bloomVal.textContent = `${Math.round(v * 100)}%`;
    callbacks.onBloomStrength?.(v);
    postNative({ type: 'bloomStrength', value: v });
  });

  orbitBtn.addEventListener('click', () => {
    const next = !orbitBtn.classList.contains('active');
    orbitBtn.classList.toggle('active', next);
    callbacks.onAutoOrbit?.(next);
  });
  rootEl.querySelector('#btn-reset').addEventListener('click', () => callbacks.onResetCamera?.());
  rootEl.querySelector('#btn-prefs').addEventListener('click', () => postNative({ type: 'openPreferences' }));
  rootEl.querySelector('#inspector-close').addEventListener('click', () => {
    inspectorCard.classList.add('hidden');
    callbacks.onClearInspector?.();
  });

  let hudHidden = false;
  window.addEventListener('keydown', (e) => {
    if (e.key === 'h' || e.key === 'H') {
      hudHidden = !hudHidden;
      rootEl.classList.toggle('hud-hidden', hudHidden);
    }
  });

  return {
    setBackendName(name) {
      backendEl.textContent = name || 'WebGL2';
    },
    syncConfig(cfg, theme) {
      const scene = Number(cfg.sceneMode || 0);
      const style = Number(cfg.visualStyle || 0);
      rootEl.querySelectorAll('#hud-scene-tabs [data-scene]').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.scene) === scene);
      });
      ctxTopo.querySelectorAll('[data-style]').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.style) === style);
      });
      ctxTopo.style.display = scene === 0 ? 'inline-flex' : 'none';
      ctxWf.style.display = scene === 1 ? 'inline-flex' : 'none';
      ctxRib.style.display = scene === 2 ? 'inline-flex' : 'none';

      wfSource.value = String(cfg.waterfallSource ?? 0);
      wfStyle.value = String(cfg.waterfallStyle ?? 0);
      wfCmap.value = String(cfg.colormap ?? 0);

      const isDark = theme ? theme.isDark !== false : true;
      const showBloom = Boolean(cfg.bloomEnabled) && isDark;
      bloomWrap.style.display = showBloom ? 'inline-flex' : 'none';
      const bStr = Number.isFinite(Number(cfg.bloomStrength)) ? Number(cfg.bloomStrength) : 0.75;
      if (document.activeElement !== bloomSlider) {
        bloomSlider.value = String(bStr);
      }
      bloomVal.textContent = `${Math.round(bStr * 100)}%`;

      if (scene !== 0) inspectorCard.classList.add('hidden');
    },
    updateMetrics(snap) {
      if (!snap) return;
      mCpu.textContent = `${Number(snap.cpu?.average || 0).toFixed(0)}%`;
      mGpu.textContent = `${Number(snap.gpus?.[0]?.utilization || 0).toFixed(0)}%`;
      mMem.textContent = `${Number(snap.memory?.usedPercent || 0).toFixed(0)}%`;
      mNet.textContent = fmtRate(Number(snap.network?.rxBps || 0) + Number(snap.network?.txBps || 0));
      wfAudioStatus.textContent = snap.audioStatus || '';
    },
    showInspector(data) {
      if (!data) {
        inspectorCard.classList.add('hidden');
        return;
      }
      inspectorTitle.textContent = data.title;
      inspectorRows.innerHTML = data.rows
        .map(([k, v]) => `<div class="inspector-row"><span class="k">${k}</span><span class="v">${v}</span></div>`)
        .join('');
      inspectorCard.classList.remove('hidden');
    },
  };
}
