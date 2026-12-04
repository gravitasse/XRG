import * as THREE from 'three';

export const DEFAULT_THEME = {
  themeName: 'Neon Night',
  isDark: true,
  modernGraphs: true,
  background: { hex: '#0B0F1A', rgba: [0.043, 0.059, 0.102, 0.92] },
  graphBG: { hex: '#0E1524', rgba: [0.055, 0.082, 0.141, 0.90] },
  fg1: { hex: '#00E5FF', rgba: [0, 0.898, 1, 1] },
  fg2: { hex: '#FF2BD6', rgba: [1, 0.169, 0.839, 1] },
  fg3: { hex: '#FFE66D', rgba: [1, 0.902, 0.427, 1] },
  border: { hex: '#00E5FF', rgba: [0, 0.898, 1, 0.30] },
  text: { hex: '#E6F1FF', rgba: [0.902, 0.945, 1, 1] },
};

export function applyThemeToDOM(theme) {
  const t = theme && theme.fg1 ? theme : DEFAULT_THEME;
  const root = document.documentElement.style;
  const isDark = t.isDark !== false;
  const bgHex = t.background?.hex || '#0B0F1A';
  const gbgHex = t.graphBG?.hex || '#0E1524';
  const fg1 = t.fg1?.hex || '#00E5FF';
  const fg2 = t.fg2?.hex || '#FF2BD6';
  const fg3 = t.fg3?.hex || '#FFE66D';
  const text = t.text?.hex || (isDark ? '#E6F1FF' : '#0B1220');

  root.setProperty('--xrg-bg', bgHex);
  root.setProperty('--xrg-graph-bg', gbgHex);
  root.setProperty('--xrg-fg1', fg1);
  root.setProperty('--xrg-fg2', fg2);
  root.setProperty('--xrg-fg3', fg3);
  root.setProperty('--xrg-text', text);
  root.setProperty('--xrg-muted', isDark ? 'rgba(230, 241, 255, 0.68)' : 'rgba(15, 23, 42, 0.68)');
  root.setProperty('--xrg-border', isDark ? `${fg1}4D` : `${fg1}55`);
  root.setProperty('--xrg-glass', isDark ? 'rgba(12, 18, 32, 0.74)' : 'rgba(255, 255, 255, 0.78)');
  root.setProperty('--xrg-glass-hover', isDark ? 'rgba(24, 36, 62, 0.88)' : 'rgba(235, 242, 252, 0.92)');
}

export function applyThemeToScene(scene, theme, visualStyle) {
  const t = theme && theme.fg1 ? theme : DEFAULT_THEME;
  const isDark = t.isDark !== false;
  let bg = new THREE.Color(t.background?.hex || '#0B0F1A');
  if (visualStyle === 3) {
    // Thermal Heat style uses a darker matte backdrop so emissive heat signatures pop.
    bg = new THREE.Color(isDark ? '#06080f' : '#e6ebf2');
  }
  scene.background = bg;
  if (scene.fog) {
    scene.fog.color.copy(bg);
  } else {
    scene.fog = new THREE.FogExp2(bg.getHex(), 0.0042);
  }
}

export function bloomStrengthForTheme(theme, visualStyle, bloomEnabled, bloomStrength = 0.75) {
  if (!bloomEnabled) return 0;
  const isDark = theme?.isDark !== false;
  if (!isDark) return 0;
  const base = Math.max(0, Math.min(2, Number.isFinite(Number(bloomStrength)) ? Number(bloomStrength) : 0.75));
  if (base <= 0.001) return 0;
  let factor = 1.0;
  if (visualStyle === 1) factor = 0.92;      // Polyhedra crisp edges
  else if (visualStyle === 2) factor = 1.18; // Hollow wireframe
  else if (visualStyle === 3) factor = 0.85; // Thermal Heat
  return Math.min(2.2, base * factor);
}
