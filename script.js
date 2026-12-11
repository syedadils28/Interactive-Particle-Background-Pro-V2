const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

const STORAGE_KEY = 'sacoder-particles-cfg-v2';
const CUSTOM_BG_KEY = 'sacoder-particles-bg';
const DEFAULTS = {
  count: 120, size: 2, radius: 120, speed: 0.5, link: 130,
  glow: 8, lineAlpha: 0.5, lineWidth: 1,
  shape: 'circle', mode: 'lines', flow: 'float', heroStyle: 'glow', forceMode: 'repel', shape3d: 'none', weather: 'none',
  morphMode: 'none', story: false, keyFx: false, wallMode: false, mirror: false, depth: true,
  trails: false, shootingStars: false, fireworks: false, hueShift: false, brush: true,
  eq: true, beatRipples: true, cursorFx: true,
  showRing: true, gameMode: 'none', autoTime: false, automix: false, tilt: false,
  hideText: false, parallax: true, saveText: true, hud: false,
  theme: 'aurora', customColor: '#4f8cff', bg: 'midnight', bgImage: 'nebula',
  brand: 'SACODER', author: 'SYED ADIL S', tagline: 'Make your site alive'
};

const MOOD_PRESETS = {
  default: { shape: 'circle', mode: 'lines', flow: 'float', forceMode: 'repel', heroStyle: 'glow', theme: 'aurora', bg: 'midnight', bgImage: 'nebula', trails: false, shootingStars: false, morphMode: 'none', count: 120, size: 2, speed: 0.5, glow: 8 },
  galaxy: { shape: 'star', mode: 'curves', flow: 'orbit', forceMode: 'hole', shape3d: 'none', weather: 'snow', heroStyle: 'glow', theme: 'aurora', bg: 'void', bgImage: 'nebula', trails: true, shootingStars: true, morphMode: 'none', count: 160, size: 2.2, glow: 11, lineAlpha: 0.32, link: 105 },
  hearts: { shape: 'heart', mode: 'dots', flow: 'rise', forceMode: 'attract', weather: 'sakura', heroStyle: 'glow', theme: 'ember', bgImage: 'sakura', trails: false, shootingStars: false, morphMode: 'none', count: 140, size: 3.5, glow: 14 },
  matrix: { shape: 'diamond', mode: 'circuit', flow: 'fall', forceMode: 'repel', heroStyle: 'cyber', theme: 'emerald', bg: 'black', bgImage: 'matrix', weather: 'rain', trails: false, shootingStars: false, morphMode: 'none', count: 120, size: 2, glow: 8, lineAlpha: 0.35, link: 115 },
  sunset: { shape: 'circle', mode: 'curves', flow: 'float', forceMode: 'repel', weather: 'embers', heroStyle: 'glow', theme: 'ember', bg: 'navy', bgImage: 'sunset', trails: false, shootingStars: false, morphMode: 'none', count: 130, size: 2.4, glow: 10, lineAlpha: 0.38 },
  warp: { shape: 'star', mode: 'pulse', flow: 'burst', forceMode: 'vortex', heroStyle: 'glow', theme: 'cyber', bgImage: 'nebula', trails: true, shootingStars: true, morphMode: 'none', count: 200, size: 2.5, glow: 14 },
  ocean: { shape: 'ring', mode: 'curves', flow: 'wave', forceMode: 'attract', weather: 'fireflies', heroStyle: 'minimal', theme: 'emerald', bgImage: 'ocean', trails: false, shootingStars: false, morphMode: 'none', count: 150, size: 3, glow: 10 },
  storm: { shape: 'triangle', mode: 'circuit', flow: 'fall', forceMode: 'repel', weather: 'lightning', heroStyle: 'cyber', theme: 'cyber', bg: 'navy', bgImage: 'peaks', trails: false, shootingStars: false, morphMode: 'none', count: 140, size: 2.2, glow: 11, lineAlpha: 0.42 },
  eclipse: { shape: 'circle', mode: 'curves', flow: 'orbit', forceMode: 'hole', shape3d: 'sphere', heroStyle: 'glow', theme: 'ember', bg: 'black', bgImage: 'eclipse', trails: true, shootingStars: false, morphMode: 'none', count: 160, size: 2.2, glow: 12, lineAlpha: 0.32, link: 110 },
  sakura: { shape: 'heart', mode: 'dots', flow: 'wave', forceMode: 'vortex', weather: 'sakura', heroStyle: 'glow', theme: 'aurora', bg: 'void', bgImage: 'sakura', trails: false, shootingStars: true, morphMode: 'none', count: 150, size: 2.5, glow: 11 }
};
const PRESET_TRACKS = {
  galaxy: 'local:hindi-2',
  hearts: 'local:hindi-3',
  matrix: 'local:song-1',
  sunset: 'local:song-2',
  warp: 'local:song-3',
  ocean: 'local:song-4',
  eclipse: 'local:hindi-1'
  // storm: '',  // add your song ID here later
  // sakura: ''  // add your song ID here later
};

const BG_IMAGES = {
  none: '',
  nebula: 'assets/image/bg-nebula.jpg',
  aurora: 'assets/image/bg-aurora.jpg',
  cyber: 'assets/image/bg-cyber.jpg',
  peaks: 'assets/image/bg-peaks.jpg',
  ocean: 'assets/image/bg-ocean.jpg',
  sakura: 'assets/image/bg-sakura.jpg',
  eclipse: 'assets/image/bg-eclipse.jpg',
  matrix: 'assets/image/bg-matrix.jpg',
  sunset: 'assets/image/bg-sunset.jpg'
};

const THEMES = {
  aurora: { colors: ['#ff8a3d', '#ff5a7a', '#a770ff', '#4f8cff', '#35d4ff'], lineRgb: '130,160,255' },
  cyber: { colors: ['#ff2a85', '#ff6bcb', '#9d4edd', '#00bbf9', '#00f5d4'], lineRgb: '0,220,255' },
  emerald: { colors: ['#a3e635', '#34d399', '#10b981', '#06b6d4', '#38bdf8'], lineRgb: '52,211,153' },
  ember: { colors: ['#fde047', '#fb923c', '#f97316', '#ef4444', '#f43f5e'], lineRgb: '251,146,60' },
  mono: { colors: ['#94a3b8', '#cbd5e1', '#e2e8f0', '#f8fafc', '#ffffff'], lineRgb: '203,213,225' }
};

const BG_THEMES = {
  midnight: { hex: '#0d1117', rgb: '13,17,23' },
  black: { hex: '#000000', rgb: '0,0,0' },
  navy: { hex: '#070d1f', rgb: '7,13,31' },
  void: { hex: '#140b24', rgb: '20,11,36' }
};

const SHARE_KEYS = [
  'count', 'size', 'radius', 'speed', 'link', 'glow', 'lineAlpha', 'lineWidth',
  'shape', 'mode', 'flow', 'heroStyle', 'forceMode', 'shape3d', 'weather', 'morphMode', 'story', 'keyFx', 'wallMode', 'mirror', 'depth',
  'trails', 'shootingStars', 'fireworks', 'hueShift', 'brush', 'eq', 'beatRipples', 'cursorFx', 'showRing',
  'gameMode', 'autoTime', 'automix', 'tilt', 'hideText', 'parallax', 'saveText', 'hud',
  'theme', 'customColor', 'bg', 'bgImage', 'brand', 'author', 'tagline'
];
const NUM_LIMITS = {
  count: [30, 500], size: [1, 6], radius: [40, 300], speed: [0.2, 3],
  link: [50, 240], glow: [0, 20], lineAlpha: [0.1, 1], lineWidth: [0.5, 3]
};
const BOOL_KEYS = new Set([
  'story', 'keyFx', 'wallMode', 'mirror', 'depth', 'trails', 'shootingStars', 'fireworks', 'hueShift', 'brush', 'eq', 'beatRipples',
  'cursorFx', 'showRing', 'autoTime', 'automix', 'tilt', 'hideText', 'parallax', 'saveText', 'hud'
]);
const ENUMS = {
  shape: ['circle', 'diamond', 'star', 'triangle', 'hexagon', 'ring', 'heart'],
  mode: ['lines', 'rings', 'dots', 'curves', 'circuit', 'pulse'],
  flow: ['float', 'rise', 'fall', 'orbit', 'wave', 'burst'],
  heroStyle: ['glow', 'minimal', 'cyber'],
  forceMode: ['repel', 'attract', 'vortex', 'hole', 'freeze'],
  shape3d: ['none', 'sphere', 'torus', 'cube', 'helix', 'pyramid', 'mobius'],
  weather: ['none', 'rain', 'sakura', 'lightning', 'snow', 'fireflies', 'embers'],
  gameMode: ['none', 'orb', 'pop', 'snake', 'dodge'],
  morphMode: ['none', 'text', 'heart', 'infinity', 'spiral', 'image']
};

let customBgUrl = '';
let morphImgEl = null;
try { customBgUrl = localStorage.getItem(CUSTOM_BG_KEY) || ''; } catch { }

function sanitizeCfg(base) {
  for (const [k, [min, max]] of Object.entries(NUM_LIMITS)) {
    const n = Number(base[k]);
    base[k] = Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : DEFAULTS[k];
  }
  for (const [k, allowed] of Object.entries(ENUMS)) {
    if (!allowed.includes(base[k])) base[k] = DEFAULTS[k];
  }
  for (const k of BOOL_KEYS) base[k] = Boolean(base[k]);
  if (base.theme !== 'custom' && !THEMES[base.theme]) base.theme = DEFAULTS.theme;
  if (!/^#[0-9a-f]{6}$/i.test(base.customColor)) base.customColor = DEFAULTS.customColor;
  if (!BG_THEMES[base.bg]) base.bg = DEFAULTS.bg;
  if (base.bgImage === 'upload' && !customBgUrl) base.bgImage = DEFAULTS.bgImage;
  else if (base.bgImage !== 'upload' && !Object.prototype.hasOwnProperty.call(BG_IMAGES, base.bgImage)) base.bgImage = DEFAULTS.bgImage;
  if (base.morphMode === 'image' && !morphImgEl) base.morphMode = 'none';
  return base;
}

function loadCfg() {
  const base = { ...DEFAULTS, ...(reduce ? { parallax: false } : {}) };
  if (location.hash.startsWith('#p=')) {
    const params = new URLSearchParams(location.hash.slice(3));
    for (const k of SHARE_KEYS) {
      if (!params.has(k)) continue;
      const v = params.get(k);
      if (k in NUM_LIMITS) base[k] = Number(v);
      else if (BOOL_KEYS.has(k)) base[k] = v === '1' || v === 'true';
      else base[k] = v;
    }
  }
  if (base.mode === 'triangles' || base.mode === 'bolts') base.mode = 'rings';
  return sanitizeCfg(base);
}

function saveCfg() {
  // Intentionally starts on Default on every page refresh; presets are shared via Copy Link (#p=...)
}

function hexToRgb(hex) {
  const n = parseInt(hex.replace('#', ''), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function buildCustomTheme(hex) {
  const [r, g, b] = hexToRgb(hex);
  const mix = (f) => `rgb(${Math.min(255, Math.round(r + (255 - r) * f))},${Math.min(255, Math.round(g + (255 - g) * f))},${Math.min(255, Math.round(b + (255 - b) * f))})`;
  const shade = (f) => `rgb(${Math.round(r * f)},${Math.round(g * f)},${Math.round(b * f)})`;
  return { colors: [shade(0.75), hex, mix(0.25), mix(0.45), mix(0.65)], lineRgb: `${r},${g},${b}` };
}

const cfg = loadCfg();
const mouse = { x: -9999, y: -9999 };
let particles = [], ripples = [], wells = [], walls = [], ribbon = [], morphTargets = [], stars = [], sparks = [];
let weatherDrops = [], weatherSplashes = [], lightningBolts = [];
let w = 0, h = 0, dpr = 1, paused = false, rafId = 0;
let parallaxX = 0, parallaxY = 0, tiltX = 0, tiltY = 0;
let audioLevel = 0, prevAudioLevel = 0, beatCooldown = 0;
let autoLowGlow = false, activePreset = 'default', frameTime = 0, hueOffset = 0;
let rotY3d = 0, rotX3d = 0.25, typedWord = '', keyResetTimer = 0, storyMorphOn = false;

function hslToRgb(h, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; }
  else if (h < 120) { r = x; g = c; }
  else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; }
  else if (h < 300) { r = x; b = c; }
  else { r = c; b = x; }
  return [Math.round((r + m) * 255), Math.round((g + m) * 255), Math.round((b + m) * 255)];
}

const activeTheme = () => cfg.theme === 'custom' ? buildCustomTheme(cfg.customColor) : (THEMES[cfg.theme] || THEMES.aurora);
const activeBg = () => BG_THEMES[cfg.bg] || BG_THEMES.midnight;
const activeLineRgb = () => cfg.hueShift ? hslToRgb(hueOffset, 0.9, 0.62).join(',') : activeTheme().lineRgb;

// colour follows x position across the active palette (or rainbow hue cycle)
const colorAt = x => {
  if (cfg.hueShift) {
    const hue = (hueOffset + (x / Math.max(1, w)) * 140) % 360;
    return `hsl(${hue.toFixed(0)}, 92%, 65%)`;
  }
  const palette = activeTheme().colors;
  return palette[Math.max(0, Math.min(palette.length - 1, Math.floor((x / w) * palette.length)))];
};

function tracePolygon(sides, radius) {
  ctx.beginPath();
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(a) * radius, y = Math.sin(a) * radius;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function traceStar(points, outerR, innerR) {
  ctx.beginPath();
  for (let i = 0; i < points * 2; i++) {
    const r = i % 2 === 0 ? outerR : innerR;
    const a = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
    const x = Math.cos(a) * r, y = Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.closePath();
}

function traceHeart(radius, targetCtx = ctx) {
  const s = radius * 1.35;
  targetCtx.beginPath();
  targetCtx.moveTo(0, -s * 0.37);
  targetCtx.bezierCurveTo(-s * 0.15, -s * 0.97, -s * 1.05, -s * 0.87, -s * 1.05, -s * 0.22);
  targetCtx.bezierCurveTo(-s * 1.05, s * 0.33, -s * 0.35, s * 0.6, 0, s * 0.86);
  targetCtx.bezierCurveTo(s * 0.35, s * 0.6, s * 1.05, s * 0.33, s * 1.05, -s * 0.22);
  targetCtx.bezierCurveTo(s * 1.05, -s * 0.87, s * 0.15, -s * 0.97, 0, -s * 0.37);
  targetCtx.closePath();
}

// Shared radial/vortex force used by both mouse cursor and persistent gravity wells
function applyForce(p, fx, fy, radius, mode, strength = 2.2) {
  const dx = p.x - fx, dy = p.y - fy;
  const d = Math.hypot(dx, dy);
  if (d >= radius || d <= 0.01) return;
  const f = (1 - d / radius) * strength;
  const nx = dx / d, ny = dy / d;
  if (mode === 'vortex') {
    // Gentle inward pull + perpendicular tangential swirl
    p.vx += (-nx * 0.06 - ny * 0.16) * f;
    p.vy += (-ny * 0.06 + nx * 0.16) * f;
  } else if (mode === 'hole') {
    if (d < 16) {
      // Pulsar jet ejects particles that hit the core
      p.vx += nx * 3.8;
      p.vy += ny * 3.8;
    } else {
      p.vx += (-nx * 0.18 - ny * 0.22) * f;
      p.vy += (-ny * 0.18 + nx * 0.22) * f;
    }
  } else if (mode === 'freeze') {
    const damp = 0.72 + (d / radius) * 0.24;
    p.vx *= damp;
    p.vy *= damp;
  } else {
    const sign = mode === 'attract' ? -1 : 1;
    p.vx += nx * f * 0.12 * sign;
    p.vy += ny * f * 0.12 * sign;
  }
}

const isMorphOn = () => cfg.morphMode !== 'none';
const isMorphActive = () => Boolean((isMorphOn() || typedWord || (cfg.story && storyMorphOn)) && morphTargets.length);

function buildMorphTargets(modeOverride, textOverride) {
  if (!w || !h) { morphTargets = []; return; }
  const mode = modeOverride || cfg.morphMode;
  if (mode === 'none') { morphTargets = []; return; }
  const off = document.createElement('canvas');
  off.width = w; off.height = h;
  const octx = off.getContext('2d');
  const cx = w / 2, cy = h / 2, scale = Math.min(w, h);
  octx.fillStyle = '#fff';
  octx.strokeStyle = '#fff';

  let imgBg = null;
  if (mode === 'heart') {
    octx.save();
    octx.translate(cx, cy - scale * 0.03);
    traceHeart(scale * 0.22, octx);
    octx.fill();
    octx.restore();
  } else if (mode === 'infinity') {
    const a = scale * 0.28;
    octx.lineWidth = Math.max(12, scale * 0.045);
    octx.lineCap = 'round';
    octx.beginPath();
    for (let i = 0; i <= 180; i++) {
      const t = (i / 180) * Math.PI * 2;
      const denom = 1 + Math.sin(t) ** 2;
      const x = cx + (a * Math.cos(t)) / denom;
      const y = cy + (a * Math.sin(t) * Math.cos(t)) / denom;
      if (i === 0) octx.moveTo(x, y); else octx.lineTo(x, y);
    }
    octx.closePath();
    octx.stroke();
  } else if (mode === 'spiral') {
    const maxR = scale * 0.34, turns = 3.2;
    octx.lineWidth = Math.max(10, scale * 0.038);
    octx.lineCap = 'round';
    octx.beginPath();
    for (let i = 0; i <= 200; i++) {
      const f = i / 200, ang = f * Math.PI * 2 * turns, r = f * maxR;
      const x = cx + Math.cos(ang) * r, y = cy + Math.sin(ang) * r;
      if (i === 0) octx.moveTo(x, y); else octx.lineTo(x, y);
    }
    octx.stroke();
  } else if (mode === 'image' && morphImgEl) {
    const pad = scale * 0.68;
    const imgScale = Math.min(pad / morphImgEl.width, pad / morphImgEl.height);
    const dw = morphImgEl.width * imgScale, dh = morphImgEl.height * imgScale;
    const dx = (w - dw) / 2, dy = (h - dh) / 2;
    octx.drawImage(morphImgEl, dx, dy, dw, dh);
    const c1 = octx.getImageData(Math.max(0, Math.floor(dx) + 1), Math.max(0, Math.floor(dy) + 1), 1, 1).data;
    const c2 = octx.getImageData(Math.min(w - 1, Math.floor(dx + dw) - 2), Math.min(h - 1, Math.floor(dy + dh) - 2), 1, 1).data;
    if (c1[3] > 200 && c2[3] > 200 && (Math.abs(c1[0] - c2[0]) + Math.abs(c1[1] - c2[1]) + Math.abs(c1[2] - c2[2])) < 45) {
      imgBg = [c1[0], c1[1], c1[2]];
    }
  } else {
    const raw = textOverride !== undefined ? textOverride : (cfg.brand || 'SACODER');
    const brandText = (raw.trim() || 'SACODER').toUpperCase();
    const fontFam = cfg.heroStyle === 'cyber' ? 'ui-monospace, monospace' : '"Space Grotesk", system-ui, sans-serif';
    const brandSize = Math.max(48, Math.min(130, w * 0.13));
    octx.font = `800 ${brandSize}px ${fontFam}`;
    octx.textAlign = 'center';
    octx.textBaseline = 'middle';
    octx.fillText(brandText, cx, cy - brandSize * 0.42, w * 0.9);
  }

  const data = octx.getImageData(0, 0, w, h).data;
  const step = Math.max(4, Math.round(Math.min(w, h) / 130));
  const pts = [];
  for (let y = 0; y < h; y += step) {
    for (let x = 0; x < w; x += step) {
      const idx = (y * w + x) * 4;
      if (data[idx + 3] <= 128) continue;
      if (imgBg && (Math.abs(data[idx] - imgBg[0]) + Math.abs(data[idx + 1] - imgBg[1]) + Math.abs(data[idx + 2] - imgBg[2])) < 55) continue;
      pts.push({ x, y });
    }
  }
  for (let i = pts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [pts[i], pts[j]] = [pts[j], pts[i]];
  }
  morphTargets = pts;
}

function drawParticleShape(x, y, rad, color, rot, blur, alpha = 1) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.translate(x, y);
  if (cfg.shape === 'heart') ctx.rotate(Math.sin(rot) * 0.22);
  else if (cfg.shape !== 'circle' && cfg.shape !== 'ring') ctx.rotate(rot);
  ctx.shadowColor = color;
  ctx.shadowBlur = blur;

  if (cfg.shape === 'ring') {
    ctx.beginPath();
    ctx.arc(0, 0, rad, 0, Math.PI * 2);
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1, rad * 0.35);
    ctx.stroke();
  } else {
    if (cfg.shape === 'diamond') tracePolygon(4, rad * 1.25);
    else if (cfg.shape === 'triangle') tracePolygon(3, rad * 1.3);
    else if (cfg.shape === 'hexagon') tracePolygon(6, rad * 1.15);
    else if (cfg.shape === 'star') traceStar(4, rad * 1.45, rad * 0.45);
    else if (cfg.shape === 'heart') traceHeart(rad);
    else { ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); }
    ctx.fillStyle = color;
    ctx.fill();
  }
  ctx.restore();
}

class Particle {
  constructor() {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    this.vx = (Math.random() - .5);
    this.vy = (Math.random() - .5);
    this.r = .6 + Math.random() * .9;      // size multiplier
    this.z = .35 + Math.random() * .95;    // 3D depth factor
    this.theta = Math.random() * Math.PI * 2;
    this.phi = Math.acos(2 * Math.random() - 1);
    this.rot = Math.random() * Math.PI * 2;
    this.vrot = (Math.random() - .5) * .03;
    this.color = colorAt(this.x);
  }
  update(idx) {
    applyForce(this, mouse.x, mouse.y, cfg.radius, cfg.forceMode);
    for (const well of wells) applyForce(this, well.x, well.y, cfg.radius * 1.35, 'vortex', 1.9);

    const morphing = isMorphActive();
    if (morphing) {
      const target = morphTargets[idx % morphTargets.length];
      this.vx += (target.x - this.x) * 0.032;
      this.vy += (target.y - this.y) * 0.032;
      this.vx *= .84; this.vy *= .84;
    } else if (cfg.shape3d !== 'none') {
      const S = Math.min(w, h);
      let x3, y3, z3;
      if (cfg.shape3d === 'torus') {
        const R = S * 0.24, rT = S * 0.1;
        const u = this.theta, v = this.phi * 2;
        x3 = (R + rT * Math.cos(v)) * Math.cos(u);
        y3 = rT * Math.sin(v);
        z3 = (R + rT * Math.cos(v)) * Math.sin(u);
      } else if (cfg.shape3d === 'cube') {
        const H = S * 0.21, e = idx % 12, t = (this.theta / Math.PI) - 1;
        const s1 = e & 1 ? H : -H, s2 = e & 2 ? H : -H;
        if (e < 4) { x3 = t * H; y3 = s1; z3 = s2; }
        else if (e < 8) { x3 = s1; y3 = t * H; z3 = s2; }
        else { x3 = s1; y3 = s2; z3 = t * H; }
      } else if (cfg.shape3d === 'helix') {
        const R = S * 0.14, u = this.theta / (Math.PI * 2);
        if (idx % 5 === 0) {
          const rung = Math.floor(u * 10) / 10;
          const ang = rung * Math.PI * 5, span = Math.cos(this.phi) * R;
          x3 = Math.cos(ang) * span;
          y3 = (rung - 0.45) * S * 0.56;
          z3 = Math.sin(ang) * span;
        } else {
          const ang = u * Math.PI * 5 + (idx % 2) * Math.PI;
          x3 = Math.cos(ang) * R;
          y3 = (u - 0.5) * S * 0.56;
          z3 = Math.sin(ang) * R;
        }
      } else if (cfg.shape3d === 'pyramid') {
        const H = S * 0.24, topY = -H * 1.15, baseY = H * 0.78;
        const c = [[-H, baseY, -H], [H, baseY, -H], [H, baseY, H], [-H, baseY, H]];
        const apex = [0, topY, 0];
        const e = idx % 8, f = this.theta / (Math.PI * 2);
        const a = e < 4 ? c[e] : apex, b = c[e % 4 === 3 && e < 4 ? 0 : (e < 4 ? e + 1 : e - 4)];
        x3 = a[0] + (b[0] - a[0]) * f;
        y3 = a[1] + (b[1] - a[1]) * f;
        z3 = a[2] + (b[2] - a[2]) * f;
      } else if (cfg.shape3d === 'mobius') {
        const R = S * 0.25, W = S * 0.088;
        const u = this.theta, v = (this.phi / Math.PI) * 2 - 1;
        const ringR = R + W * v * Math.cos(u * 0.5);
        x3 = ringR * Math.cos(u);
        y3 = W * v * Math.sin(u * 0.5);
        z3 = ringR * Math.sin(u);
      } else {
        const R = S * 0.28;
        x3 = R * Math.sin(this.phi) * Math.cos(this.theta);
        y3 = R * Math.cos(this.phi);
        z3 = R * Math.sin(this.phi) * Math.sin(this.theta);
      }
      const cy = Math.cos(rotY3d), sy = Math.sin(rotY3d);
      const rx1 = x3 * cy - z3 * sy, rz1 = x3 * sy + z3 * cy;
      const cxr = Math.cos(rotX3d), sxr = Math.sin(rotX3d);
      const ry2 = y3 * cxr - rz1 * sxr, rz2 = y3 * sxr + rz1 * cxr;
      const fov = S * 0.95;
      const persp = fov / Math.max(120, fov + rz2);
      const tx = w / 2 + rx1 * persp, ty = h / 2 + ry2 * persp;
      this.vx += (tx - this.x) * 0.055;
      this.vy += (ty - this.y) * 0.055;
      this.vx *= 0.82; this.vy *= 0.82;
      this.z = Math.max(0.35, Math.min(1.45, persp));
    } else {
      if (cfg.tilt) {
        this.vx += tiltX * .035;
        this.vy += tiltY * .035;
      }
      if (cfg.flow === 'rise') this.vy -= .02;
      else if (cfg.flow === 'fall') this.vy += .02;
      else if (cfg.flow === 'orbit') applyForce(this, w / 2, h / 2, Math.max(w, h), 'vortex', 0.35);
      else if (cfg.flow === 'wave') {
        this.vx += .018;
        this.vy += Math.sin(this.x * .01 + frameTime) * .03;
      } else if (cfg.flow === 'burst') {
        const dx = this.x - w / 2, dy = this.y - h / 2, d = Math.hypot(dx, dy) || 1;
        this.vx += (dx / d) * .045;
        this.vy += (dy / d) * .045;
      }
      this.vx *= .985; this.vy *= .985;
      const sp = Math.hypot(this.vx, this.vy);
      if (sp < .15) { this.vx += (Math.random() - .5) * .05; this.vy += (Math.random() - .5) * .05; }
    }

    const depthScale = cfg.depth ? this.z : 1;
    const boost = cfg.speed * (1 + audioLevel * 1.5) * depthScale;
    this.x += this.vx * boost;
    this.y += this.vy * boost;
    this.rot += this.vrot * boost;
    if (walls.length) {
      const hitR = 7 + cfg.size * this.r;
      for (let k = 0; k < walls.length; k++) {
        const seg = walls[k];
        const dx = seg.x2 - seg.x1, dy = seg.y2 - seg.y1;
        const len2 = dx * dx + dy * dy;
        if (!len2) continue;
        const t = Math.max(0, Math.min(1, ((this.x - seg.x1) * dx + (this.y - seg.y1) * dy) / len2));
        const cxp = seg.x1 + t * dx, cyp = seg.y1 + t * dy;
        const nx = this.x - cxp, ny = this.y - cyp;
        const dist = Math.hypot(nx, ny);
        if (dist < hitR && dist > 0.001) {
          const ux = nx / dist, uy = ny / dist;
          this.x = cxp + ux * hitR;
          this.y = cyp + uy * hitR;
          const dot = this.vx * ux + this.vy * uy;
          if (dot < 0) {
            this.vx = (this.vx - 2 * dot * ux) * 0.92;
            this.vy = (this.vy - 2 * dot * uy) * 0.92;
          }
        }
      }
    }
    if (!morphing && cfg.shape3d === 'none') {
      const off = this.x < -10 || this.x > w + 10 || this.y < -10 || this.y > h + 10;
      if (cfg.flow === 'burst' && off) {
        this.x = w / 2 + (Math.random() - .5) * 40;
        this.y = h / 2 + (Math.random() - .5) * 40;
        this.vx = (Math.random() - .5) * .6;
        this.vy = (Math.random() - .5) * .6;
      } else {
        if (this.x < -10) this.x = w + 10; else if (this.x > w + 10) this.x = -10;
        if (this.y < -10) this.y = h + 10; else if (this.y > h + 10) this.y = -10;
      }
    }
    this.color = colorAt(this.x);
  }
  draw() {
    const depthScale = cfg.depth ? this.z : 1;
    const rad = cfg.size * this.r * depthScale * (1 + audioLevel * .85);
    const alpha = cfg.depth ? Math.min(1, 0.35 + depthScale * 0.65) : 1;
    const blur = autoLowGlow ? 0 : (cfg.glow + audioLevel * 18);
    drawParticleShape(this.x, this.y, rad, this.color, this.rot, blur, alpha);
  }
}

function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  w = innerWidth; h = innerHeight;
  canvas.width = w * dpr; canvas.height = h * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  if (isMorphOn()) buildMorphTargets();
}

function syncCount() {
  while (particles.length < cfg.count) particles.push(new Particle());
  particles.length = cfg.count;
}

// Spatial hash grid keeps neighbor lookups fast up to 500+ particles
function connect() {
  if (cfg.mode === 'dots') return;
  const L = cfg.link, L2 = L * L, cell = Math.max(20, L);
  const grid = new Map();
  for (let i = 0; i < particles.length; i++) {
    const gx = Math.floor(particles[i].x / cell), gy = Math.floor(particles[i].y / cell);
    const key = (gx + 1024) * 4096 + (gy + 1024);
    let bucket = grid.get(key);
    if (!bucket) { bucket = []; grid.set(key, bucket); }
    bucket.push(i);
  }

  ctx.shadowBlur = 0;
  const rgb = activeLineRgb();
  ctx.lineWidth = cfg.lineWidth;
  if (cfg.mode === 'pulse') {
    ctx.setLineDash([5, 7]);
    ctx.lineDashOffset = -(performance.now() * 0.03);
  }

  for (let i = 0; i < particles.length; i++) {
    const a = particles[i];
    const gx = Math.floor(a.x / cell), gy = Math.floor(a.y / cell);
    for (let ox = -1; ox <= 1; ox++) {
      for (let oy = -1; oy <= 1; oy++) {
        const bucket = grid.get((gx + ox + 1024) * 4096 + (gy + oy + 1024));
        if (!bucket) continue;
        for (let k = 0; k < bucket.length; k++) {
          const j = bucket[k];
          if (j <= i) continue;
          const b = particles[j];
          const dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy;
          if (d2 < L2) {
            const dist = Math.sqrt(d2) || 1;
            const alpha = (1 - dist / L) * cfg.lineAlpha;
            ctx.strokeStyle = `rgba(${rgb},${cfg.mode === 'rings' ? (alpha * 0.55).toFixed(3) : alpha})`;
            ctx.beginPath();
            if (cfg.mode === 'rings') {
              ctx.arc((a.x + b.x) * 0.5, (a.y + b.y) * 0.5, dist * 0.5, 0, Math.PI * 2);
            } else {
              ctx.moveTo(a.x, a.y);
              if (cfg.mode === 'curves') {
                ctx.quadraticCurveTo((a.x + b.x) * 0.5 + (b.y - a.y) * 0.22, (a.y + b.y) * 0.5 + (a.x - b.x) * 0.22, b.x, b.y);
              } else if (cfg.mode === 'circuit') {
                ctx.lineTo(b.x, a.y);
                ctx.lineTo(b.x, b.y);
              } else {
                ctx.lineTo(b.x, b.y);
              }
            }
            ctx.stroke();
          }
        }
      }
    }
  }
  if (cfg.mode === 'pulse') ctx.setLineDash([]);
}

function spawnRipple(x, y, forceScale = 3.2) {
  ripples.push({ x, y, r: 8, maxR: Math.max(140, cfg.radius * 1.4), alpha: 0.7 });
  for (const p of particles) {
    const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy);
    if (d < cfg.radius && d > 0.01) {
      const sign = (cfg.forceMode === 'attract' || cfg.forceMode === 'hole') ? -1 : 1;
      const push = (1 - d / cfg.radius) * forceScale * sign;
      p.vx += (dx / d) * push;
      p.vy += (dy / d) * push;
    }
  }
}

/* ---------- Audio Reactive ---------- */
const SYNTH_TRACKS = [
  { id: 'synth:desi-lofi', label: '1. Desi Lo-Fi (Chill)', type: 'synth', stepMs: 340, wave: 'triangle', cutoff: 760, kickSteps: [0, 6, 8], hatSteps: [2, 4, 10, 14], notes: [293.66, 329.63, 369.99, 440, 392, 369.99, 329.63, 293.66] },
  { id: 'synth:bolly-synth', label: '2. Bollywood Synth (Upbeat)', type: 'synth', stepMs: 245, wave: 'sawtooth', cutoff: 1200, kickSteps: [0, 4, 8, 12], hatSteps: [2, 6, 10, 14], notes: [261.63, 311.13, 392, 523.25, 466.16, 392, 349.23, 311.13] },
  { id: 'synth:sufi-ambient', label: '3. Sufi Ambient (Deep)', type: 'synth', stepMs: 410, wave: 'sine', cutoff: 650, kickSteps: [0, 8], hatSteps: [4, 12], notes: [220, 329.63, 440, 392, 329.63, 293.66, 261.63, 220] },
  { id: 'synth:bhangra-bass', label: '4. Bhangra Bass (Energetic)', type: 'synth', stepMs: 215, wave: 'triangle', cutoff: 1050, kickSteps: [0, 3, 6, 8, 11, 14], hatSteps: [2, 4, 10, 12], notes: [196, 246.94, 293.66, 392, 349.23, 293.66, 246.94, 196] }
];

const LOCAL_TRACKS = [
  { id: 'local:hindi-1', label: 'Hindi Song 1 (WAV)', type: 'local', url: 'assets/audio/hindi_song-1.wav' },
  { id: 'local:hindi-2', label: 'Hindi Song 2 (MP3)', type: 'local', url: 'assets/audio/hindi_song-2.mp3' },
  { id: 'local:hindi-3', label: 'Hindi Song 3 (MP3)', type: 'local', url: 'assets/audio/hindi_song-3.mp3' },
  { id: 'local:song-1', label: 'Song 1 (MP3)', type: 'local', url: 'assets/audio/song-1.mp3' },
  { id: 'local:song-2', label: 'Song 2 (MP3)', type: 'local', url: 'assets/audio/song-2.mp3' },
  { id: 'local:song-3', label: 'Song 3 (MPEG)', type: 'local', url: 'assets/audio/song-3.mpeg' },
  { id: 'local:song-4', label: 'Song 4 (MPEG)', type: 'local', url: 'assets/audio/song-4.mpeg' }
];

let audioCtx = null, analyser = null, freqData = null, audioSource = null, audioEl = null;
let defaultTimer = 0, defaultMaster = null, synthStep = 0;
let uploadedTracks = [], activeTrackId = LOCAL_TRACKS[0].id;

function sampleAudio() {
  prevAudioLevel = audioLevel;
  if (audioEl && !audioEl.paused && !audioSource) {
    const t = performance.now() * 0.006;
    audioLevel = 0.28 + Math.sin(t) * 0.14 + Math.sin(t * 2.3) * 0.08;
  } else if (!analyser || !freqData) {
    audioLevel *= 0.85;
  } else {
    analyser.getByteFrequencyData(freqData);
    const bins = Math.min(24, freqData.length);
    let sum = 0;
    for (let i = 0; i < bins; i++) sum += freqData[i];
    const target = sum / (bins * 255);
    audioLevel = audioLevel * 0.65 + target * 0.35;
  }
  if (beatCooldown > 0) beatCooldown--;
  const playing = Boolean(defaultTimer || (audioEl && !audioEl.paused));
  if (cfg.beatRipples && playing && beatCooldown <= 0 && audioLevel > 0.24 && (audioLevel - prevAudioLevel) > 0.03) {
    beatCooldown = 18;
    spawnRipple(w / 2, h / 2, 1.4);
  }
}

const audioDefaultBtn = document.getElementById('audio-default');
const audioStopBtn = document.getElementById('audio-stop');
const audioFileLabel = document.getElementById('audio-file').parentElement;
const audioTrackSelect = document.getElementById('audio-track');
const trackRow = document.getElementById('track-row');

const allTracks = () => [...LOCAL_TRACKS, ...SYNTH_TRACKS, ...uploadedTracks];

function renderTrackList() {
  audioTrackSelect.textContent = '';
  for (const t of allTracks()) {
    const opt = document.createElement('option');
    opt.value = t.id;
    opt.textContent = t.label;
    audioTrackSelect.appendChild(opt);
  }
  if (!allTracks().some(t => t.id === activeTrackId)) activeTrackId = SYNTH_TRACKS[0].id;
  audioTrackSelect.value = activeTrackId;
}

function clearUploadedTracks() {
  for (const t of uploadedTracks) URL.revokeObjectURL(t.url);
  uploadedTracks = [];
  renderTrackList();
}

function ensureAudioContext() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  if (audioCtx.state === 'suspended') audioCtx.resume();
  if (!analyser) {
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    analyser.smoothingTimeConstant = 0.8;
    analyser.connect(audioCtx.destination);
    freqData = new Uint8Array(analyser.frequencyBinCount);
  }
}

function stopAudio(hideList = true) {
  if (defaultTimer) { clearInterval(defaultTimer); defaultTimer = 0; }
  if (defaultMaster) { try { defaultMaster.disconnect(); } catch { } defaultMaster = null; }
  if (audioSource) { try { audioSource.disconnect(); } catch { } audioSource = null; }
  if (audioEl) {
    const oldEl = audioEl;
    audioEl = null;
    oldEl.pause();
    oldEl.removeAttribute('src');
    oldEl.load();
  }
  audioLevel = 0;
  audioDefaultBtn.setAttribute('aria-pressed', 'false');
  audioDefaultBtn.textContent = 'Default Audio';
  audioFileLabel.classList.remove('active');
  audioStopBtn.hidden = true;
  if (hideList) trackRow.hidden = true;
}

function playSynthStep(track) {
  if (!audioCtx || !defaultMaster) return;
  const t = audioCtx.currentTime;
  const step = synthStep % 16;

  if (track.kickSteps.includes(step)) {
    const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(118, t);
    osc.frequency.exponentialRampToValueAtTime(42, t + 0.14);
    g.gain.setValueAtTime(0.75, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.24);
    osc.connect(g); g.connect(defaultMaster);
    osc.start(t); osc.stop(t + 0.25);
  }

  if (step % 2 === 0) {
    const freq = track.notes[(step / 2) % track.notes.length];
    const osc = audioCtx.createOscillator(), filter = audioCtx.createBiquadFilter(), g = audioCtx.createGain();
    osc.type = track.wave;
    osc.frequency.setValueAtTime(freq, t);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(track.cutoff, t);
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(track.wave === 'sawtooth' ? 0.14 : 0.24, t + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
    osc.connect(filter); filter.connect(g); g.connect(defaultMaster);
    osc.start(t); osc.stop(t + 0.42);
  }

  if (track.hatSteps.includes(step)) {
    const osc = audioCtx.createOscillator(), g = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1900, t);
    g.gain.setValueAtTime(0.05, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
    osc.connect(g); g.connect(defaultMaster);
    osc.start(t); osc.stop(t + 0.05);
  }
  synthStep++;
}

async function playTrack(track) {
  if (!track) return;
  stopAudio(false);
  ensureAudioContext();
  activeTrackId = track.id;
  audioTrackSelect.value = track.id;
  trackRow.hidden = false;

  if (track.type === 'synth') {
    defaultMaster = audioCtx.createGain();
    defaultMaster.gain.value = 0.28;
    defaultMaster.connect(analyser);
    synthStep = 0;
    playSynthStep(track);
    defaultTimer = setInterval(() => playSynthStep(track), track.stepMs);
    audioDefaultBtn.setAttribute('aria-pressed', 'true');
    audioDefaultBtn.textContent = 'Default: on';
    audioStopBtn.hidden = false;
    return;
  }

  const el = new Audio(track.url);
  audioEl = el;
  const group = track.type === 'file' ? uploadedTracks : LOCAL_TRACKS;
  const showMissingLocal = () => {
    if (track.type !== 'local') return;
    audioDefaultBtn.textContent = 'Add MP3 in assets/audio';
    setTimeout(() => { if (!defaultTimer && !audioEl) audioDefaultBtn.textContent = 'Default Audio'; }, 2200);
  };
  el.loop = group.length <= 1;
  el.addEventListener('ended', () => { if (el === audioEl) stepTrack(1, track.type); });
  el.addEventListener('error', () => {
    if (el !== audioEl) return;
    stopAudio(false);
    showMissingLocal();
  });
  if (location.protocol !== 'file:' || track.type === 'file') {
    audioSource = audioCtx.createMediaElementSource(el);
    audioSource.connect(analyser);
  }
  try {
    await el.play();
    if (el !== audioEl) return;
    if (track.type === 'file') audioFileLabel.classList.add('active');
    else {
      audioDefaultBtn.setAttribute('aria-pressed', 'true');
      audioDefaultBtn.textContent = 'Local: on';
    }
    audioStopBtn.hidden = false;
  } catch {
    if (el !== audioEl) return;
    stopAudio(false);
    showMissingLocal();
  }
}

function stepTrack(delta, groupType = null) {
  const list = groupType === 'file' && uploadedTracks.length
    ? uploadedTracks
    : groupType === 'local'
      ? LOCAL_TRACKS
      : allTracks();
  const idx = Math.max(0, list.findIndex(t => t.id === activeTrackId));
  const next = list[(idx + delta + list.length) % list.length];
  playTrack(next);
}

audioDefaultBtn.addEventListener('click', () => {
  if (defaultTimer || audioEl) { stopAudio(); return; }
  const current = allTracks().find(t => t.id === activeTrackId);
  playTrack(current || LOCAL_TRACKS[0]);
});

document.getElementById('audio-file').addEventListener('change', (e) => {
  const files = Array.from(e.target.files || []);
  e.target.value = '';
  if (!files.length) return;
  stopAudio();
  clearUploadedTracks();
  uploadedTracks = files.map((file, idx) => ({
    id: `file:${idx}:${file.name}`,
    label: file.name.replace(/\.[^/.]+$/, ''),
    type: 'file',
    url: URL.createObjectURL(file)
  }));
  renderTrackList();
  playTrack(uploadedTracks[0]);
});

audioTrackSelect.addEventListener('change', () => {
  const picked = allTracks().find(t => t.id === audioTrackSelect.value);
  if (picked) playTrack(picked);
});

document.getElementById('audio-prev').addEventListener('click', () => stepTrack(-1));
document.getElementById('audio-next').addEventListener('click', () => stepTrack(1));
audioStopBtn.addEventListener('click', () => stopAudio(true));
renderTrackList();

/* ---------- Physics & Render ---------- */
const bgLayer = document.getElementById('bg-layer');

function updateParallax() {
  const active = cfg.parallax && !reduce && cfg.bgImage !== 'none';
  let tx = active && mouse.x > -999 ? ((mouse.x / w) - 0.5) * -24 : 0;
  let ty = active && mouse.y > -999 ? ((mouse.y / h) - 0.5) * -24 : 0;
  if (active && cfg.tilt) {
    tx += tiltX * -18;
    ty += tiltY * -18;
  }
  parallaxX += (tx - parallaxX) * 0.08;
  parallaxY += (ty - parallaxY) * 0.08;
  bgLayer.style.setProperty('--px', parallaxX.toFixed(2) + 'px');
  bgLayer.style.setProperty('--py', parallaxY.toFixed(2) + 'px');
}

function spawnBrushSparks(x, y) {
  if (!cfg.brush) return;
  for (let i = 0; i < 2; i++) {
    const a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 1.8;
    sparks.push({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - (cfg.flow === 'rise' ? 0.6 : 0),
      r: (cfg.size * 0.8 + 1.4) * (0.7 + Math.random() * 0.6),
      rot: Math.random() * Math.PI * 2,
      life: 1,
      color: colorAt(x)
    });
  }
  if (sparks.length > 260) sparks.splice(0, sparks.length - 260);
}

function spawnFirework(x, y, burstCount) {
  const baseHue = Math.random() * 360;
  const count = burstCount || (reduce ? 12 : 28);
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.28;
    const sp = 2.0 + Math.random() * 4.4;
    const hue = (baseHue + (Math.random() - 0.5) * 50 + 360) % 360;
    sparks.push({
      x, y,
      vx: Math.cos(a) * sp,
      vy: Math.sin(a) * sp - 1.1,
      g: 0.065,
      r: (cfg.size * 0.9 + 1.8) * (0.7 + Math.random() * 0.7),
      rot: Math.random() * Math.PI * 2,
      life: 1.25,
      color: `hsl(${hue.toFixed(0)}, 95%, 65%)`
    });
  }
  if (sparks.length > 260) sparks.splice(0, sparks.length - 260);
}

const gameHud = document.getElementById('game-hud');
const isGameOn = () => cfg.gameMode !== 'none';
let orbs = [], snakeBody = [], snakeHead = null, meteors = [];
let gameScore = 0, gameBest = 0, gameCombo = 1, lastCatchTs = 0, gameTick = 0;

function spawnOrb(isPop = false) {
  const pad = 70;
  orbs.push({
    x: pad + Math.random() * Math.max(40, w - pad * 2),
    y: pad + Math.random() * Math.max(40, h - pad * 2),
    r: isPop ? 30 : 14,
    maxR: isPop ? 30 : 14,
    phase: Math.random() * Math.PI * 2,
    hue: Math.random() * 360
  });
}

function spawnMeteor() {
  const edge = Math.floor(Math.random() * 4);
  const spd = 2.4 + Math.random() * 2.4;
  let x = 0, y = 0;
  if (edge === 0) { x = Math.random() * w; y = -20; }
  else if (edge === 1) { x = w + 20; y = Math.random() * h; }
  else if (edge === 2) { x = Math.random() * w; y = h + 20; }
  else { x = -20; y = Math.random() * h; }
  const tx = w * (0.25 + Math.random() * 0.5), ty = h * (0.25 + Math.random() * 0.5);
  const ang = Math.atan2(ty - y, tx - x);
  meteors.push({ x, y, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, r: 9 + Math.random() * 7 });
}

function updateGameHud() {
  const m = cfg.gameMode;
  if (m === 'snake') gameHud.textContent = `Snake \u00b7 Score: ${gameScore} \u00b7 Len: ${snakeBody.length}`;
  else if (m === 'dodge') gameHud.textContent = `Dodge \u00b7 Score: ${gameScore} \u00b7 Best: ${gameBest}`;
  else if (m === 'pop') gameHud.textContent = `Pop \u00b7 Score: ${gameScore} \u00b7 x${gameCombo}`;
  else gameHud.textContent = `Orbs \u00b7 Score: ${gameScore} \u00b7 x${gameCombo}`;
}

function awardPoints(x, y, basePts, burstCount = 14) {
  const now = performance.now();
  gameCombo = (lastCatchTs && now - lastCatchTs < 2000) ? Math.min(10, gameCombo + 1) : 1;
  lastCatchTs = now;
  gameScore += basePts * gameCombo;
  if (gameScore > gameBest) gameBest = gameScore;
  updateGameHud();
  spawnFirework(x, y, burstCount);
  spawnRipple(x, y);
}

function resetGameSession() {
  orbs = []; meteors = []; snakeBody = []; snakeHead = null;
  gameScore = 0; gameCombo = 1; lastCatchTs = 0; gameTick = 0;
  if (!isGameOn()) return;
  if (cfg.gameMode === 'orb') {
    for (let i = 0; i < 3; i++) spawnOrb(false);
  } else if (cfg.gameMode === 'pop') {
    for (let i = 0; i < 3; i++) spawnOrb(true);
  } else if (cfg.gameMode === 'snake') {
    snakeHead = { x: w / 2 || 300, y: h / 2 || 300, ang: 0, maxLen: 14 };
    for (let i = 0; i < snakeHead.maxLen; i++) snakeBody.push({ x: snakeHead.x - i * 4, y: snakeHead.y });
    for (let i = 0; i < 2; i++) spawnOrb(false);
  } else if (cfg.gameMode === 'dodge') {
    for (let i = 0; i < 5; i++) spawnMeteor();
  }
  updateGameHud();
}

function tryPopTarget(x, y) {
  for (let i = orbs.length - 1; i >= 0; i--) {
    const o = orbs[i];
    if (Math.hypot(o.x - x, o.y - y) <= o.r + 14) {
      awardPoints(o.x, o.y, 25, 18);
      orbs.splice(i, 1);
      spawnOrb(true);
      return true;
    }
  }
  return false;
}

function stepOrbs() {
  if (!isGameOn()) return;
  const m = cfg.gameMode;
  if (m === 'orb') {
    while (orbs.length < 3) spawnOrb(false);
    for (let i = orbs.length - 1; i >= 0; i--) {
      const o = orbs[i];
      o.phase += 0.065;
      if (mouse.x > -999 && Math.hypot(o.x - mouse.x, o.y - mouse.y) < o.r + 22) {
        awardPoints(o.x, o.y, 10, 14);
        orbs.splice(i, 1);
        spawnOrb(false);
      }
    }
  } else if (m === 'pop') {
    while (orbs.length < 3) spawnOrb(true);
    for (let i = orbs.length - 1; i >= 0; i--) {
      const o = orbs[i];
      o.phase += 0.08;
      o.r -= 0.13;
      if (o.r <= 6) {
        gameCombo = 1;
        updateGameHud();
        orbs.splice(i, 1);
        spawnOrb(true);
      }
    }
  } else if (m === 'snake') {
    if (!snakeHead) resetGameSession();
    while (orbs.length < 2) spawnOrb(false);
    const tx = mouse.x > -999 ? mouse.x : w / 2 + Math.cos(frameTime) * Math.min(200, w * 0.25);
    const ty = mouse.y > -999 ? mouse.y : h / 2 + Math.sin(frameTime * 0.8) * Math.min(150, h * 0.22);
    const desired = Math.atan2(ty - snakeHead.y, tx - snakeHead.x);
    let diff = desired - snakeHead.ang;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    snakeHead.ang += Math.max(-0.14, Math.min(0.14, diff));
    snakeHead.x = (snakeHead.x + Math.cos(snakeHead.ang) * 3.8 + w) % w;
    snakeHead.y = (snakeHead.y + Math.sin(snakeHead.ang) * 3.8 + h) % h;
    snakeBody.unshift({ x: snakeHead.x, y: snakeHead.y });
    while (snakeBody.length > snakeHead.maxLen) snakeBody.pop();

    for (let i = orbs.length - 1; i >= 0; i--) {
      const o = orbs[i];
      o.phase += 0.07;
      if (Math.hypot(o.x - snakeHead.x, o.y - snakeHead.y) < o.r + 14) {
        snakeHead.maxLen += 6;
        awardPoints(o.x, o.y, 20, 12);
        orbs.splice(i, 1);
        spawnOrb(false);
      }
    }
    for (let i = 20; i < snakeBody.length; i++) {
      if (Math.hypot(snakeBody[i].x - snakeHead.x, snakeBody[i].y - snakeHead.y) < 8) {
        spawnFirework(snakeHead.x, snakeHead.y, 18);
        snakeHead.maxLen = 14;
        snakeBody.length = Math.min(snakeBody.length, 14);
        gameScore = 0; gameCombo = 1;
        updateGameHud();
        break;
      }
    }
  } else if (m === 'dodge') {
    const targetCount = Math.min(11, 5 + Math.floor(gameScore / 80));
    while (meteors.length < targetCount) spawnMeteor();
    for (let i = meteors.length - 1; i >= 0; i--) {
      const mt = meteors[i];
      mt.x += mt.vx; mt.y += mt.vy;
      if (mt.x < -50 || mt.x > w + 50 || mt.y < -50 || mt.y > h + 50) {
        meteors.splice(i, 1);
        spawnMeteor();
        continue;
      }
      if (mouse.x > -999 && Math.hypot(mt.x - mouse.x, mt.y - mouse.y) < mt.r + 10) {
        spawnFirework(mouse.x, mouse.y, 22);
        spawnRipple(mouse.x, mouse.y);
        meteors = [];
        for (let k = 0; k < 5; k++) spawnMeteor();
        gameScore = 0; gameCombo = 1; gameTick = 0;
        updateGameHud();
        break;
      }
    }
    if (mouse.x > -999 && ++gameTick % 15 === 0) {
      gameScore += 5;
      if (gameScore > gameBest) gameBest = gameScore;
      updateGameHud();
    }
  }
}

function drawOrbs(rgb) {
  if (!isGameOn()) return;
  ctx.save();
  const m = cfg.gameMode;
  for (const o of orbs) {
    const pulse = m === 'pop' ? o.r : o.r + Math.sin(o.phase) * 3;
    const col = m === 'pop' ? '#fde047' : (cfg.hueShift ? `hsl(${((o.hue + hueOffset) % 360).toFixed(0)}, 95%, 65%)` : `rgb(${rgb})`);
    ctx.strokeStyle = col;
    ctx.lineWidth = 2;
    ctx.shadowBlur = autoLowGlow ? 0 : 16;
    ctx.shadowColor = col;
    ctx.beginPath(); ctx.arc(o.x, o.y, Math.max(4, pulse), 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(o.x, o.y, m === 'pop' ? 4 : 5, 0, Math.PI * 2); ctx.fill();
  }
  if (m === 'snake' && snakeBody.length) {
    ctx.shadowBlur = autoLowGlow ? 0 : 14;
    ctx.shadowColor = `rgb(${rgb})`;
    for (let i = snakeBody.length - 1; i >= 0; i--) {
      const seg = snakeBody[i], f = 1 - i / snakeBody.length;
      ctx.fillStyle = cfg.hueShift ? `hsl(${((hueOffset + i * 9) % 360).toFixed(0)}, 95%, 62%)` : `rgba(${rgb}, ${(0.25 + f * 0.75).toFixed(2)})`;
      ctx.beginPath(); ctx.arc(seg.x, seg.y, 3 + f * 5.5, 0, Math.PI * 2); ctx.fill();
    }
  } else if (m === 'dodge') {
    for (const mt of meteors) {
      ctx.fillStyle = '#ff4d6d';
      ctx.shadowColor = '#ff8a3d';
      ctx.shadowBlur = autoLowGlow ? 0 : 18;
      ctx.beginPath(); ctx.arc(mt.x, mt.y, mt.r, 0, Math.PI * 2); ctx.fill();
    }
    if (mouse.x > -999) {
      ctx.strokeStyle = '#35d4ff';
      ctx.lineWidth = 2;
      ctx.shadowColor = '#35d4ff';
      ctx.shadowBlur = autoLowGlow ? 0 : 14;
      ctx.beginPath(); ctx.arc(mouse.x, mouse.y, 10, 0, Math.PI * 2); ctx.stroke();
    }
  }
  ctx.restore();
}

function spawnLightningBolt() {
  if (!w || !h) return;
  const x1 = w * (0.12 + Math.random() * 0.76);
  const y1 = 0;
  const target = particles.length ? particles[Math.floor(Math.random() * particles.length)] : null;
  const x2 = target ? target.x : w * (0.15 + Math.random() * 0.7);
  const y2 = Math.max(h * 0.45, target ? target.y : h * (0.65 + Math.random() * 0.28));
  const pts = [{ x: x1, y: y1 }], segs = 12;
  for (let i = 1; i < segs; i++) {
    const f = i / segs;
    pts.push({
      x: x1 + (x2 - x1) * f + (Math.random() - 0.5) * 65,
      y: y1 + (y2 - y1) * f + (Math.random() - 0.5) * 20
    });
  }
  pts.push({ x: x2, y: y2 });
  const branches = [];
  for (let b = 0; b < 2; b++) {
    const start = pts[3 + Math.floor(Math.random() * 5)];
    const bPts = [start];
    let bx = start.x, by = start.y;
    const dir = Math.random() < 0.5 ? -1 : 1;
    for (let s = 0; s < 4; s++) {
      bx += dir * (16 + Math.random() * 24);
      by += 22 + Math.random() * 28;
      bPts.push({ x: bx, y: by });
    }
    branches.push(bPts);
  }
  lightningBolts.push({ pts, branches, life: 1 });
  spawnRipple(x2, y2, 1.8);
}

function stepWeather() {
  if (cfg.weather === 'rain') {
    while (weatherDrops.length < (reduce ? 35 : 85)) {
      weatherDrops.push({
        x: Math.random() * (w + 140),
        y: Math.random() * h,
        vx: -1.8,
        vy: 11 + Math.random() * 6,
        len: 14 + Math.random() * 14
      });
    }
    for (const d of weatherDrops) {
      d.x += d.vx; d.y += d.vy;
      if (d.y > h) {
        if (weatherSplashes.length < 40) {
          weatherSplashes.push({ x: d.x, y: h - 2, vx: (Math.random() - 0.5) * 2.6, vy: -1.4 - Math.random() * 2, life: 1 });
        }
        d.x = Math.random() * (w + 140);
        d.y = -20;
      }
    }
    for (let i = weatherSplashes.length - 1; i >= 0; i--) {
      const s = weatherSplashes[i];
      s.x += s.vx; s.y += s.vy; s.vy += 0.2; s.life -= 0.08;
      if (s.life <= 0) weatherSplashes.splice(i, 1);
    }
  } else if (cfg.weather === 'sakura') {
    while (weatherDrops.length < (reduce ? 18 : 42)) {
      weatherDrops.push({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: -0.5 - Math.random() * 0.7,
        vy: 1.0 + Math.random() * 1.1,
        r: 4 + Math.random() * 4,
        rot: Math.random() * Math.PI * 2,
        sway: Math.random() * Math.PI * 2
      });
    }
    for (const p of weatherDrops) {
      p.sway += 0.04;
      p.x += p.vx + Math.sin(p.sway) * 0.55;
      p.y += p.vy;
      p.rot += 0.025;
      if (p.y > h + 16) { p.y = -12; p.x = Math.random() * w; }
      if (p.x < -16) p.x = w + 12;
    }
  } else if (cfg.weather === 'lightning') {
    if (lightningBolts.length < 2 && Math.random() < (reduce ? 0.02 : 0.048)) {
      spawnLightningBolt();
    }
    for (let i = lightningBolts.length - 1; i >= 0; i--) {
      lightningBolts[i].life -= 0.038;
      if (lightningBolts[i].life <= 0) lightningBolts.splice(i, 1);
    }
  } else if (cfg.weather === 'snow') {
    while (weatherDrops.length < (reduce ? 25 : 65)) {
      weatherDrops.push({
        x: Math.random() * w, y: Math.random() * h,
        vy: 0.8 + Math.random() * 1.4, r: 1.8 + Math.random() * 2.8,
        sway: Math.random() * Math.PI * 2
      });
    }
    for (const f of weatherDrops) {
      f.sway += 0.025;
      f.x += Math.sin(f.sway) * 0.6;
      f.y += f.vy;
      if (f.y > h + 10) { f.y = -10; f.x = Math.random() * w; }
    }
  } else if (cfg.weather === 'fireflies') {
    while (weatherDrops.length < (reduce ? 16 : 38)) {
      weatherDrops.push({
        x: Math.random() * w, y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.9, vy: (Math.random() - 0.5) * 0.9,
        r: 2.2 + Math.random() * 2.2, phase: Math.random() * Math.PI * 2
      });
    }
    for (const f of weatherDrops) {
      f.phase += 0.05;
      f.vx += (Math.random() - 0.5) * 0.08;
      f.vy += (Math.random() - 0.5) * 0.08;
      f.vx = Math.max(-1.2, Math.min(1.2, f.vx));
      f.vy = Math.max(-1.2, Math.min(1.2, f.vy));
      f.x = (f.x + f.vx + w) % w;
      f.y = (f.y + f.vy + h) % h;
    }
  } else if (cfg.weather === 'embers') {
    while (weatherDrops.length < (reduce ? 22 : 55)) {
      weatherDrops.push({
        x: Math.random() * w, y: h * (0.3 + Math.random() * 0.75),
        vx: (Math.random() - 0.5) * 0.7, vy: -(1.2 + Math.random() * 2.1),
        r: 1.6 + Math.random() * 2.4, sway: Math.random() * Math.PI * 2
      });
    }
    for (const e of weatherDrops) {
      e.sway += 0.06;
      e.x += e.vx + Math.sin(e.sway) * 0.5;
      e.y += e.vy;
      if (e.y < -12) { e.y = h + 12; e.x = Math.random() * w; }
    }
  }
}

function drawWeather(rgb) {
  if (cfg.weather === 'none') return;
  ctx.save();
  if (cfg.weather === 'rain') {
    ctx.strokeStyle = `rgba(${rgb}, 0.55)`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    for (const d of weatherDrops) {
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - d.vx * 1.4, d.y - d.len);
    }
    ctx.stroke();
    ctx.fillStyle = `rgba(${rgb}, 0.7)`;
    for (const s of weatherSplashes) {
      ctx.globalAlpha = s.life;
      ctx.fillRect(s.x, s.y, 2, 2);
    }
  } else if (cfg.weather === 'sakura') {
    for (const p of weatherDrops) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = 'rgba(255, 160, 195, 0.78)';
      ctx.shadowColor = 'rgba(255, 120, 175, 0.55)';
      ctx.shadowBlur = autoLowGlow ? 0 : 8;
      ctx.beginPath();
      ctx.ellipse(0, 0, p.r, p.r * 0.52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  } else if (cfg.weather === 'lightning') {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const b of lightningBolts) {
      if (b.life > 0.72) {
        ctx.fillStyle = `rgba(190, 230, 255, ${((b.life - 0.72) * 0.25).toFixed(3)})`;
        ctx.fillRect(0, 0, w, h);
      }
      const trace = (arr) => {
        ctx.beginPath();
        ctx.moveTo(arr[0].x, arr[0].y);
        for (let i = 1; i < arr.length; i++) ctx.lineTo(arr[i].x, arr[i].y);
        ctx.stroke();
      };
      ctx.shadowColor = `rgba(${rgb}, 0.95)`;
      ctx.shadowBlur = autoLowGlow ? 0 : 22;
      ctx.strokeStyle = `rgba(${rgb}, ${(b.life * 0.75).toFixed(2)})`;
      ctx.lineWidth = 4.5 * b.life;
      trace(b.pts);
      ctx.strokeStyle = `rgba(240, 250, 255, ${b.life.toFixed(2)})`;
      ctx.lineWidth = 1.8 * b.life;
      trace(b.pts);
      for (const br of b.branches) {
        ctx.lineWidth = 1.2 * b.life;
        trace(br);
      }
    }
  } else if (cfg.weather === 'snow') {
    ctx.fillStyle = 'rgba(230, 244, 255, 0.85)';
    ctx.shadowColor = 'rgba(180, 220, 255, 0.6)';
    ctx.shadowBlur = autoLowGlow ? 0 : 8;
    for (const f of weatherDrops) {
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (cfg.weather === 'fireflies') {
    ctx.shadowColor = '#d9f99d';
    for (const f of weatherDrops) {
      const a = 0.2 + 0.75 * (0.5 + 0.5 * Math.sin(f.phase));
      ctx.fillStyle = `rgba(217, 249, 157, ${a.toFixed(2)})`;
      ctx.shadowBlur = autoLowGlow ? 0 : 16 * a;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (cfg.weather === 'embers') {
    ctx.shadowColor = '#f97316';
    for (const e of weatherDrops) {
      const a = Math.max(0.15, Math.min(0.95, e.y / Math.max(1, h)));
      ctx.fillStyle = a > 0.55 ? `rgba(253, 224, 71, ${a.toFixed(2)})` : `rgba(251, 146, 60, ${a.toFixed(2)})`;
      ctx.shadowBlur = autoLowGlow ? 0 : 12;
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();
}

function drawWalls(rgb) {
  if (!walls.length) return;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.strokeStyle = `rgba(${rgb}, 0.85)`;
  ctx.shadowColor = `rgb(${rgb})`;
  ctx.shadowBlur = autoLowGlow ? 0 : 12;
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (const s of walls) {
    ctx.moveTo(s.x1, s.y1);
    ctx.lineTo(s.x2, s.y2);
  }
  ctx.stroke();
  ctx.restore();
}

function stepPhysics() {
  frameTime = performance.now() * 0.0025;
  if (cfg.hueShift) hueOffset = (hueOffset + 0.65) % 360;
  if (cfg.shape3d !== 'none') {
    rotY3d += 0.008 * cfg.speed;
    const targetRx = mouse.x > -999 ? ((mouse.y / h) - 0.5) * 1.1 : 0.25;
    rotX3d += (targetRx - rotX3d) * 0.05;
  }
  sampleAudio();
  updateParallax();
  for (let i = 0; i < particles.length; i++) particles[i].update(i);
  stepOrbs();
  stepWeather();
  for (const well of wells) well.phase += 0.05;
  for (let i = ribbon.length - 1; i >= 0; i--) {
    ribbon[i].life -= 0.045;
    if (ribbon[i].life <= 0) ribbon.splice(i, 1);
  }
  for (let i = sparks.length - 1; i >= 0; i--) {
    const sp = sparks[i];
    sp.x += sp.vx; sp.y += sp.vy;
    sp.vy += sp.g || 0;
    sp.vx *= 0.96; sp.vy *= 0.96;
    sp.life -= 0.025;
    if (sp.life <= 0) sparks.splice(i, 1);
  }
  if (cfg.shootingStars && !reduce && stars.length < 3 && Math.random() < 0.018) {
    const fromTop = Math.random() < 0.65;
    const sx = fromTop ? Math.random() * w * 0.8 : -20;
    const sy = fromTop ? -20 : Math.random() * h * 0.45;
    const speed = 11 + Math.random() * 6;
    const angle = 0.45 + Math.random() * 0.35;
    stars.push({ x: sx, y: sy, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, len: 70 + Math.random() * 60, life: 1 });
  }
  for (let i = stars.length - 1; i >= 0; i--) {
    const st = stars[i];
    st.x += st.vx; st.y += st.vy;
    st.life -= 0.016;
    if (st.life <= 0 || st.x > w + 120 || st.y > h + 120) stars.splice(i, 1);
  }
  for (let i = ripples.length - 1; i >= 0; i--) {
    const rp = ripples[i];
    rp.r += 5.5;
    rp.alpha = Math.max(0, 0.7 * (1 - rp.r / rp.maxR));
    if (rp.r >= rp.maxR) ripples.splice(i, 1);
  }
}

function drawShootingStars(rgb) {
  if (!stars.length) return;
  ctx.save();
  ctx.lineCap = 'round';
  for (const st of stars) {
    const mag = Math.hypot(st.vx, st.vy);
    const tx = st.x - (st.vx / mag) * st.len;
    const ty = st.y - (st.vy / mag) * st.len;
    const grad = ctx.createLinearGradient(tx, ty, st.x, st.y);
    grad.addColorStop(0, `rgba(${rgb}, 0)`);
    grad.addColorStop(1, `rgba(255, 255, 255, ${(st.life * 0.9).toFixed(3)})`);
    ctx.strokeStyle = grad;
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(st.x, st.y); ctx.stroke();
  }
  ctx.restore();
}

function drawAudioSpectrum(rgb) {
  const audioPlaying = Boolean(defaultTimer || (audioEl && !audioEl.paused));
  if (!cfg.eq || !audioPlaying) return;
  const cx = w / 2, cy = h / 2;
  const baseR = Math.min(w, h) * 0.24 + audioLevel * 18;
  const bars = 64;
  const t = performance.now() * 0.004;
  ctx.save();
  ctx.lineCap = 'round';
  ctx.lineWidth = 2.5;
  ctx.shadowColor = `rgba(${rgb}, 0.85)`;
  ctx.shadowBlur = 10;
  for (let i = 0; i < bars; i++) {
    const angle = (i / bars) * Math.PI * 2 - Math.PI / 2;
    let amp = 0;
    if (freqData && (defaultTimer || audioSource)) {
      amp = freqData[Math.floor((i / bars) * Math.min(64, freqData.length))] / 255;
    } else {
      amp = Math.max(0.08, 0.35 + 0.3 * Math.sin(t + i * 0.45) * Math.cos(t * 0.6 + i * 0.2));
    }
    const len = 4 + amp * 38;
    const x1 = cx + Math.cos(angle) * baseR, y1 = cy + Math.sin(angle) * baseR;
    const x2 = cx + Math.cos(angle) * (baseR + len), y2 = cy + Math.sin(angle) * (baseR + len);
    ctx.strokeStyle = `rgba(${rgb}, ${(0.28 + amp * 0.65).toFixed(2)})`;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  ctx.restore();
}

function drawGravityWells(rgb) {
  if (!wells.length) return;
  ctx.save();
  for (const well of wells) {
    ctx.shadowColor = `rgba(${rgb}, 0.9)`;
    ctx.shadowBlur = 14;
    ctx.fillStyle = `rgba(${rgb}, 0.9)`;
    ctx.beginPath(); ctx.arc(well.x, well.y, 4.5, 0, Math.PI * 2); ctx.fill();

    ctx.shadowBlur = 0;
    ctx.strokeStyle = `rgba(${rgb}, 0.42)`;
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(well.x, well.y, 14 + Math.sin(well.phase) * 2.5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = `rgba(${rgb}, 0.2)`;
    ctx.beginPath();
    ctx.arc(well.x, well.y, 26, well.phase, well.phase + Math.PI * 1.3);
    ctx.stroke();
  }
  ctx.restore();
}

function drawCursorFX(rgb) {
  if (!cfg.cursorFx) return;
  if (ribbon.length > 1) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.shadowColor = `rgba(${rgb}, 0.85)`;
    ctx.shadowBlur = 10;
    for (let i = 1; i < ribbon.length; i++) {
      const a = ribbon[i - 1], b = ribbon[i];
      ctx.strokeStyle = `rgba(${rgb}, ${(b.life * 0.65).toFixed(3)})`;
      ctx.lineWidth = Math.max(0.6, b.life * 3.5);
      ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    }
    ctx.restore();
  }
  if (mouse.x > -999) {
    const rayR2 = (cfg.radius * 0.9) ** 2;
    let drawn = 0;
    ctx.save();
    ctx.lineWidth = 0.9;
    for (let i = 0; i < particles.length && drawn < 16; i++) {
      const p = particles[i], dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
      if (d2 < rayR2) {
        const alpha = (1 - Math.sqrt(d2) / (cfg.radius * 0.9)) * 0.45;
        ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath(); ctx.moveTo(mouse.x, mouse.y); ctx.lineTo(p.x, p.y); ctx.stroke();
        drawn++;
      }
    }
    ctx.restore();
  }
}

const mirrorCanvas = document.createElement('canvas');
const mirrorCtx = mirrorCanvas.getContext('2d');

function drawMirrorKaleidoscope() {
  if (!cfg.mirror || !canvas.width || !canvas.height) return;
  if (mirrorCanvas.width !== canvas.width || mirrorCanvas.height !== canvas.height) {
    mirrorCanvas.width = canvas.width;
    mirrorCanvas.height = canvas.height;
  }
  mirrorCtx.clearRect(0, 0, mirrorCanvas.width, mirrorCanvas.height);
  mirrorCtx.drawImage(canvas, 0, 0);

  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 0.55;
  for (const [sx, sy] of [[-1, 1], [1, -1], [-1, -1]]) {
    ctx.save();
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.scale(sx, sy);
    ctx.drawImage(mirrorCanvas, -canvas.width / 2, -canvas.height / 2);
    ctx.restore();
  }
  ctx.restore();
}

function renderFrame() {
  if (cfg.trails) {
    ctx.save();
    ctx.globalCompositeOperation = 'destination-out';
    ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    ctx.fillRect(0, 0, w, h);
    ctx.restore();
  } else {
    ctx.clearRect(0, 0, w, h);
  }
  const rgb = activeLineRgb();
  drawShootingStars(rgb);
  drawAudioSpectrum(rgb);
  connect();
  for (const p of particles) p.draw();
  drawOrbs(rgb);
  for (const sp of sparks) {
    const alpha = Math.min(1, sp.life);
    drawParticleShape(sp.x, sp.y, sp.r * alpha, sp.color, sp.rot, autoLowGlow ? 0 : 8, alpha);
  }
  drawGravityWells(rgb);
  drawWalls(rgb);
  drawWeather(rgb);
  drawCursorFX(rgb);
  ctx.shadowBlur = 0;
  for (const rp of ripples) {
    ctx.strokeStyle = `rgba(${rgb},${rp.alpha.toFixed(3)})`;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2); ctx.stroke();
  }
  // soft ring around the cursor
  if (cfg.showRing && mouse.x > -999) {
    ctx.strokeStyle = `rgba(${rgb},.18)`;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.arc(mouse.x, mouse.y, cfg.radius + audioLevel * 18, 0, Math.PI * 2); ctx.stroke();
  }
  drawMirrorKaleidoscope();
}

const fpsHud = document.getElementById('fps-hud');
let fpsFrames = 0, fpsClock = performance.now(), lowFpsTicks = 0;

function updateHud(now) {
  fpsFrames++;
  const elapsed = now - fpsClock;
  if (elapsed < 450) return;
  const fps = Math.round((fpsFrames * 1000) / elapsed);
  fpsFrames = 0;
  fpsClock = now;
  if (fps < 35) lowFpsTicks++; else lowFpsTicks = 0;
  autoLowGlow = lowFpsTicks >= 3;
  if (cfg.hud) {
    fpsHud.textContent = `${fps} FPS · ${particles.length + sparks.length} pts${autoLowGlow ? ' · Eco' : ''}`;
  }
}

function animate(now = performance.now()) {
  if (paused) { rafId = 0; return; }
  updateHud(now);
  stepPhysics();
  renderFrame();
  rafId = requestAnimationFrame(animate);
}

/* ---------- Input ---------- */
let isBrushing = false, dragStartX = 0, dragStartY = 0, suppressNextClick = false, pointerDownInPanel = false, wallLastX = 0, wallLastY = 0;
function pushRibbon(x, y) {
  if (!cfg.cursorFx) return;
  ribbon.push({ x, y, life: 1 });
  if (ribbon.length > 24) ribbon.shift();
}
addEventListener('pointerdown', e => {
  pointerDownInPanel = Boolean(e.target.closest('.panel, .zen-exit, .author-badge'));
  if (pointerDownInPanel) return;
  isBrushing = true;
  dragStartX = wallLastX = e.clientX;
  dragStartY = wallLastY = e.clientY;
  suppressNextClick = false;
});
addEventListener('pointerup', () => { isBrushing = false; });
addEventListener('pointercancel', () => { isBrushing = false; });
function handleBrushMove(x, y) {
  if (Math.hypot(x - dragStartX, y - dragStartY) > 8) suppressNextClick = true;
  if (cfg.wallMode) {
    if (Math.hypot(x - wallLastX, y - wallLastY) >= 12) {
      walls.push({ x1: wallLastX, y1: wallLastY, x2: x, y2: y });
      if (walls.length > 400) walls.shift();
      wallLastX = x; wallLastY = y;
      syncWallsUI();
    }
  } else {
    spawnBrushSparks(x, y);
  }
}
addEventListener('mousemove', e => {
  mouse.x = e.clientX; mouse.y = e.clientY;
  pushRibbon(e.clientX, e.clientY);
  if (isBrushing) handleBrushMove(e.clientX, e.clientY);
});
addEventListener('mouseout', () => { mouse.x = mouse.y = -9999; isBrushing = false; });
addEventListener('touchmove', e => {
  const t = e.touches[0];
  mouse.x = t.clientX; mouse.y = t.clientY;
  pushRibbon(t.clientX, t.clientY);
  if (isBrushing) handleBrushMove(t.clientX, t.clientY);
}, { passive: true });
addEventListener('touchend', () => { mouse.x = mouse.y = -9999; isBrushing = false; });
addEventListener('resize', resize);

/* ---------- Controls ---------- */
const sliderKeys = ['count', 'size', 'radius', 'speed', 'link', 'glow', 'lineAlpha', 'lineWidth'];
const syncSliders = () => {
  for (const key of sliderKeys) {
    const el = document.getElementById(key);
    el.value = cfg[key];
    el.parentElement.querySelector('output').textContent = cfg[key];
  }
};
sliderKeys.forEach(key => {
  const el = document.getElementById(key);
  el.addEventListener('input', () => {
    clearActivePreset();
    cfg[key] = +el.value;
    el.parentElement.querySelector('output').textContent = el.value;
    if (key === 'count') syncCount();
    saveCfg();
    if (paused) renderFrame();
  });
});

const syncPresetsUI = () => {
  document.querySelectorAll('[data-preset]').forEach(b => b.setAttribute('aria-pressed', b.dataset.preset === activePreset));
};
const clearActivePreset = () => { if (activePreset) { activePreset = ''; syncPresetsUI(); } };

function resetSceneState() {
  ripples = [];
  wells = [];
  walls = [];
  weatherDrops = []; weatherSplashes = []; lightningBolts = [];
  typedWord = '';
  if (keyResetTimer) { clearTimeout(keyResetTimer); keyResetTimer = 0; }
  storyMorphOn = false;
  ribbon = [];
  stars = [];
  sparks = [];
  morphTargets = [];
  orbs = []; meteors = []; snakeBody = []; snakeHead = null;
  gameScore = 0; gameBest = 0; gameCombo = 1; lastCatchTs = 0; gameTick = 0;
  rotY3d = 0; rotX3d = 0.25; hueOffset = 0;
  parallaxX = 0; parallaxY = 0; tiltX = 0; tiltY = 0;
  particles = [];
  ctx.clearRect(0, 0, w, h);
  if (paused) togglePause();
}

function applyPreset(key, userTriggered = true) {
  const preset = MOOD_PRESETS[key];
  if (!preset) return;
  activePreset = key;
  if (key === 'default') {
    const { brand, author, tagline } = cfg;
    Object.assign(cfg, DEFAULTS, reduce ? { parallax: false } : {}, { brand, author, tagline });
    resetSceneState();
  } else {
    weatherDrops = []; weatherSplashes = []; lightningBolts = [];
    Object.assign(cfg, { weather: 'none', shape3d: 'none', hueShift: false, lineAlpha: DEFAULTS.lineAlpha, link: DEFAULTS.link }, preset);
  }
  stars = [];
  syncAllUI();
  syncCount();
  saveCfg();
  if (cfg.weather === 'lightning') spawnLightningBolt();
  renderFrame();
  const audioPlaying = Boolean(defaultTimer || (audioEl && !audioEl.paused));
  if (key === 'default') {
    if (userTriggered) stopAudio();
  } else if (userTriggered || audioPlaying) {
    const track = allTracks().find(t => t.id === PRESET_TRACKS[key]);
    if (track) playTrack(track);
    else if (userTriggered) stopAudio();
  }
}

const panelEl = document.querySelector('.panel');
document.querySelectorAll('[data-preset]').forEach(btn => btn.addEventListener('click', () => {
  applyPreset(btn.dataset.preset, true);
  if (panelEl) panelEl.open = false;
}));
const segGroups = [];
function bindSegmented(attr, key, onChange) {
  const btns = document.querySelectorAll(`[${attr}]`);
  const sync = () => btns.forEach(b => b.setAttribute('aria-pressed', b.getAttribute(attr) === cfg[key]));
  btns.forEach(btn => btn.addEventListener('click', () => {
    clearActivePreset();
    cfg[key] = btn.getAttribute(attr);
    sync();
    if (onChange) onChange();
    saveCfg();
    if (paused) renderFrame();
  }));
  segGroups.push(sync);
}

bindSegmented('data-shape', 'shape');
bindSegmented('data-mode', 'mode');
bindSegmented('data-flow', 'flow');
bindSegmented('data-force', 'forceMode');
const morphUploadLabel = document.getElementById('morph-upload-label');
const syncMorphUpload = () => morphUploadLabel.classList.toggle('active', cfg.morphMode === 'image' && Boolean(morphImgEl));
const applyMorphState = () => {
  const active = isMorphOn();
  document.body.classList.toggle('morph-on', active);
  syncMorphUpload();
  if (active) buildMorphTargets();
  else morphTargets = [];
};
bindSegmented('data-morph-mode', 'morphMode', applyMorphState);
document.getElementById('morph-upload').addEventListener('change', (e) => {
  const file = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      morphImgEl = img;
      clearActivePreset();
      cfg.morphMode = 'image';
      syncAllUI();
      saveCfg();
      if (paused) renderFrame();
    };
    img.src = String(reader.result || '');
  };
  reader.readAsDataURL(file);
});

const applyHeroStyle = () => {
  document.body.dataset.heroStyle = cfg.heroStyle;
  if (isMorphOn()) buildMorphTargets();
};
bindSegmented('data-hero-style', 'heroStyle', () => {
  if (cfg.hideText) {
    cfg.hideText = false;
    applyHeroVisibility();
    toggleSyncs.forEach(fn => fn());
  }
  applyHeroStyle();
});
bindSegmented('data-shape3d', 'shape3d');
bindSegmented('data-weather', 'weather', () => {
  weatherDrops = []; weatherSplashes = []; lightningBolts = [];
  if (cfg.weather === 'lightning') spawnLightningBolt();
});
const applyGameState = () => {
  const active = isGameOn();
  gameHud.hidden = !active;
  if (active) resetGameSession();
  else {
    orbs = []; meteors = []; snakeBody = []; snakeHead = null;
    gameScore = 0; gameCombo = 1; lastCatchTs = 0; gameTick = 0;
  }
};
bindSegmented('data-game-mode', 'gameMode', () => {
  applyGameState();
  if (paused) renderFrame();
});

let bgImgEl = null;
const uploadLabel = document.getElementById('bg-upload-label');
const applyBg = () => document.documentElement.style.setProperty('--bg', activeBg().hex);
const applyBgImage = () => {
  const src = cfg.bgImage === 'upload' ? customBgUrl : (BG_IMAGES[cfg.bgImage] || '');
  bgLayer.style.backgroundImage = src ? `url("${src}")` : '';
  bgLayer.classList.toggle('active', Boolean(src));
  uploadLabel.classList.toggle('active', cfg.bgImage === 'upload' && Boolean(customBgUrl));
  uploadLabel.style.backgroundImage = customBgUrl ? `url("${customBgUrl}")` : '';
  if (src) {
    bgImgEl = new Image();
    bgImgEl.src = src;
  } else {
    bgImgEl = null;
  }
};
const syncBgImgBtns = () => document.querySelectorAll('[data-bg-img]').forEach(b => b.setAttribute('aria-pressed', b.dataset.bgImg === cfg.bgImage));

bindSegmented('data-bg', 'bg', () => {
  applyBg();
  if (cfg.bgImage !== 'none') {
    cfg.bgImage = 'none';
    syncBgImgBtns();
    applyBgImage();
  }
});
bindSegmented('data-bg-img', 'bgImage', applyBgImage);

document.getElementById('bg-upload').addEventListener('change', (e) => {
  const file = e.target.files && e.target.files[0];
  e.target.value = '';
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = () => {
    customBgUrl = String(reader.result || '');
    cfg.bgImage = 'upload';
    syncBgImgBtns();
    applyBgImage();
    saveCfg();
    if (customBgUrl.length < 1_500_000) {
      try { localStorage.setItem(CUSTOM_BG_KEY, customBgUrl); } catch { }
    }
  };
  reader.readAsDataURL(file);
});

const toggleSyncs = [];
function bindToggle(id, key, labelFn, onToggle, activeWhen = true) {
  const el = document.getElementById(id);
  const sync = () => {
    el.setAttribute('aria-pressed', cfg[key] === activeWhen);
    el.textContent = labelFn(cfg[key]);
  };
  const toggle = () => {
    clearActivePreset();
    cfg[key] = !cfg[key];
    sync();
    if (onToggle) onToggle();
    saveCfg();
    if (paused) renderFrame();
  };
  el.addEventListener('click', toggle);
  toggleSyncs.push(sync);
  return toggle;
}

let storyTimer = 0, storyIdx = 0;
function runStoryStep() {
  const steps = [
    () => { storyMorphOn = true; buildMorphTargets('text', cfg.brand || 'SACODER'); },
    () => { storyMorphOn = true; buildMorphTargets('text', cfg.author || 'SYED ADIL S'); },
    () => { storyMorphOn = true; buildMorphTargets('heart'); },
    () => { storyMorphOn = true; buildMorphTargets('infinity'); },
    () => { storyMorphOn = false; for (const p of particles) { p.vx += (Math.random() - 0.5) * 4; p.vy += (Math.random() - 0.5) * 4; } }
  ];
  steps[storyIdx % steps.length]();
  storyIdx++;
}
const applyStoryState = () => {
  if (storyTimer) { clearInterval(storyTimer); storyTimer = 0; }
  if (!cfg.story) {
    storyMorphOn = false;
    if (isMorphOn()) buildMorphTargets();
    return;
  }
  storyIdx = 0;
  runStoryStep();
  storyTimer = setInterval(runStoryStep, 4200);
};
bindToggle('story', 'story', v => 'Story: ' + (v ? 'on' : 'off'), applyStoryState);

const applyKeyFxState = () => {
  if (!cfg.keyFx) {
    typedWord = '';
    if (keyResetTimer) { clearTimeout(keyResetTimer); keyResetTimer = 0; }
    if (isMorphOn()) buildMorphTargets();
  }
};
bindToggle('key-fx', 'keyFx', v => 'Key FX: ' + (v ? 'on' : 'off'), applyKeyFxState);
bindToggle('wall-mode', 'wallMode', v => 'Wall Brush: ' + (v ? 'on' : 'off'));
bindToggle('mirror', 'mirror', v => 'Mirror: ' + (v ? 'on' : 'off'));
bindToggle('depth', 'depth', v => '3D Depth: ' + (v ? 'on' : 'off'));
bindToggle('trails', 'trails', v => 'Trails: ' + (v ? 'on' : 'off'), () => {
  if (!cfg.trails) ctx.clearRect(0, 0, w, h);
});
bindToggle('stars', 'shootingStars', v => 'Stars: ' + (v ? 'on' : 'off'), () => {
  if (!cfg.shootingStars) stars = [];
});
bindToggle('fireworks', 'fireworks', v => 'Fireworks: ' + (v ? 'on' : 'off'));
bindToggle('hue-shift', 'hueShift', v => 'Hue Cycle: ' + (v ? 'on' : 'off'), () => {
  for (const p of particles) p.color = colorAt(p.x);
});
bindToggle('brush', 'brush', v => 'Brush: ' + (v ? 'on' : 'off'), () => {
  if (!cfg.brush) sparks = [];
});
bindToggle('eq', 'eq', v => 'EQ Ring: ' + (v ? 'on' : 'off'));
bindToggle('beat-ripples', 'beatRipples', v => 'Beat burst: ' + (v ? 'on' : 'off'));
bindToggle('cursor-fx', 'cursorFx', v => 'Cursor FX: ' + (v ? 'on' : 'off'), () => {
  if (!cfg.cursorFx) ribbon = [];
});
bindToggle('ring', 'showRing', v => 'Cursor ring: ' + (v ? 'on' : 'off'));

let autoTimeTimer = 0;
function applyTimeTheme() {
  const hr = new Date().getHours();
  let next;
  if (hr >= 5 && hr < 11) next = { theme: 'ember', bg: 'navy', bgImage: 'peaks' };
  else if (hr >= 11 && hr < 17) next = { theme: 'emerald', bg: 'midnight', bgImage: 'aurora' };
  else if (hr >= 17 && hr < 21) next = { theme: 'cyber', bg: 'void', bgImage: 'cyber' };
  else next = { theme: 'aurora', bg: 'black', bgImage: 'nebula' };

  cfg.theme = next.theme;
  cfg.bg = next.bg;
  if (cfg.bgImage !== 'upload') cfg.bgImage = next.bgImage;
  syncThemeUI();
  applyBg();
  syncBgImgBtns();
  applyBgImage();
  segGroups.forEach(fn => fn());
  saveCfg();
}
const applyAutoTimeState = () => {
  if (autoTimeTimer) { clearInterval(autoTimeTimer); autoTimeTimer = 0; }
  if (!cfg.autoTime) return;
  applyTimeTheme();
  autoTimeTimer = setInterval(applyTimeTheme, 60000);
};
bindToggle('auto-time', 'autoTime', v => 'Auto Time: ' + (v ? 'on' : 'off'), applyAutoTimeState);

const AUTO_MIX_ORDER = ['galaxy', 'hearts', 'matrix', 'sunset', 'warp', 'ocean', 'storm', 'eclipse', 'sakura'];
let autoMixTimer = 0;
const applyAutoMixState = () => {
  if (autoMixTimer) { clearInterval(autoMixTimer); autoMixTimer = 0; }
  if (!cfg.automix) return;
  autoMixTimer = setInterval(() => {
    const idx = AUTO_MIX_ORDER.indexOf(activePreset);
    const nextKey = AUTO_MIX_ORDER[(idx + 1) % AUTO_MIX_ORDER.length];
    applyPreset(nextKey, false);
  }, 15000);
};
bindToggle('automix', 'automix', v => 'Auto Mix: ' + (v ? 'on' : 'off'), applyAutoMixState);

const tiltBtn = document.getElementById('tilt');
let tiltBound = false;
function handleTilt(e) {
  if (e.gamma == null || e.beta == null) return;
  tiltX = Math.max(-1, Math.min(1, e.gamma / 35));
  tiltY = Math.max(-1, Math.min(1, (e.beta - 35) / 35));
}
async function applyTiltState() {
  if (!cfg.tilt) {
    tiltX = tiltY = 0;
    if (tiltBound) { removeEventListener('deviceorientation', handleTilt); tiltBound = false; }
    return;
  }
  if (typeof DeviceOrientationEvent === 'undefined') {
    cfg.tilt = false;
    tiltBtn.setAttribute('aria-pressed', 'false');
    tiltBtn.textContent = 'Tilt: N/A';
    setTimeout(() => { if (!cfg.tilt) tiltBtn.textContent = 'Tilt: off'; }, 1600);
    return;
  }
  if (typeof DeviceOrientationEvent.requestPermission === 'function') {
    try {
      const perm = await DeviceOrientationEvent.requestPermission();
      if (perm !== 'granted') { cfg.tilt = false; tiltBtn.setAttribute('aria-pressed', 'false'); tiltBtn.textContent = 'Tilt: off'; return; }
    } catch {
      cfg.tilt = false; tiltBtn.setAttribute('aria-pressed', 'false'); tiltBtn.textContent = 'Tilt: off'; return;
    }
  }
  if (!tiltBound) { addEventListener('deviceorientation', handleTilt); tiltBound = true; }
}
bindToggle('tilt', 'tilt', v => 'Tilt: ' + (v ? 'on' : 'off'), applyTiltState);

const applyHeroVisibility = () => document.body.classList.toggle('hide-hero', cfg.hideText);
bindToggle('hide-text', 'hideText', v => 'Text: ' + (v ? 'off' : 'on'), applyHeroVisibility, false);
const applyParallaxState = () => {
  document.body.classList.toggle('no-parallax', !cfg.parallax);
  if (!cfg.parallax) { parallaxX = parallaxY = 0; updateParallax(); }
};
bindToggle('parallax', 'parallax', v => 'Parallax: ' + (v ? 'on' : 'off'), applyParallaxState);
bindToggle('save-text', 'saveText', v => 'PNG text: ' + (v ? 'on' : 'off'));
const applyHudState = () => { fpsHud.hidden = !cfg.hud; };
bindToggle('hud', 'hud', v => 'FPS HUD: ' + (v ? 'on' : 'off'), applyHudState);

const customColorInput = document.getElementById('custom-color');
const customColorLabel = customColorInput.parentElement;
const syncThemeUI = () => {
  document.querySelectorAll('[data-theme]').forEach(b => b.setAttribute('aria-pressed', b.dataset.theme === cfg.theme));
  customColorInput.value = cfg.customColor;
  customColorLabel.classList.toggle('active', cfg.theme === 'custom');
  customColorLabel.style.background = cfg.theme === 'custom' ? cfg.customColor : '';
  for (const p of particles) p.color = colorAt(p.x);
};
document.querySelectorAll('[data-theme]').forEach(btn => btn.addEventListener('click', () => {
  clearActivePreset();
  cfg.theme = btn.dataset.theme;
  syncThemeUI();
  saveCfg();
  if (paused) renderFrame();
}));
customColorInput.addEventListener('input', () => {
  cfg.customColor = customColorInput.value;
  cfg.theme = 'custom';
  syncThemeUI();
  saveCfg();
  if (paused) renderFrame();
});

const heroBindings = [
  ['brand-input', '.hero .brand', 'brand'],
  ['author-input', '.hero .full-name', 'author'],
  ['tagline-input', '.hero .tagline', 'tagline']
];
const syncHeroText = () => {
  for (const [inputId, selector, key] of heroBindings) {
    const val = cfg[key];
    document.getElementById(inputId).value = val;
    document.querySelector(selector).textContent = val;
  }
};
heroBindings.forEach(([inputId, selector, key]) => {
  const input = document.getElementById(inputId);
  input.addEventListener('input', () => {
    cfg[key] = input.value;
    document.querySelector(selector).textContent = input.value;
    if (key === 'brand' && isMorphOn()) buildMorphTargets();
    saveCfg();
  });
});

const playBtn = document.getElementById('play');
const togglePause = () => {
  paused = !paused;
  playBtn.setAttribute('aria-pressed', paused);
  playBtn.textContent = paused ? 'Play' : 'Pause';
  if (!paused && !rafId) animate();
};
playBtn.addEventListener('click', togglePause);

const clearWellsBtn = document.getElementById('clear-wells');
const clearWallsBtn = document.getElementById('clear-walls');
const syncWellsUI = () => { clearWellsBtn.hidden = wells.length === 0; };
const syncWallsUI = () => { clearWallsBtn.hidden = walls.length === 0; };
clearWellsBtn.addEventListener('click', () => {
  wells = [];
  syncWellsUI();
  if (paused) renderFrame();
});
clearWallsBtn.addEventListener('click', () => {
  walls = [];
  syncWallsUI();
  if (paused) renderFrame();
});

document.getElementById('reset').addEventListener('click', () => {
  stopAudio();
  clearUploadedTracks();
  activeTrackId = LOCAL_TRACKS[0].id;
  audioTrackSelect.value = activeTrackId;
  customBgUrl = '';
  morphImgEl = null;
  try { localStorage.removeItem(CUSTOM_BG_KEY); localStorage.removeItem(STORAGE_KEY); } catch { }
  Object.assign(cfg, DEFAULTS, reduce ? { parallax: false } : {});
  resetSceneState();
  activePreset = 'default';
  try { history.replaceState(null, '', location.pathname + location.search); } catch { }
  syncAllUI();
  syncCount();
  saveCfg();
  renderFrame();
});

function drawHeroOnSnapshot(sctx) {
  if (cfg.hideText) return;
  const cx = w / 2, cy = h / 2;
  const isRoyal = cfg.heroStyle === 'cyber', is3d = cfg.heroStyle === 'minimal';
  const brandFont = isRoyal ? 'Georgia, "Times New Roman", serif' : '"Space Grotesk", system-ui, sans-serif';
  const uiFont = '"Space Grotesk", system-ui, sans-serif';
  const brandSize = Math.max(46, Math.min(98, w * 0.088));
  const brandText = (cfg.brand || '').toUpperCase();

  sctx.save();
  sctx.scale(dpr, dpr);
  sctx.textAlign = 'center';
  sctx.textBaseline = 'middle';

  // Brand title (same glowing aurora palette across distinct typography styles)
  sctx.font = `${is3d ? 'italic 900' : isRoyal ? '700' : '800'} ${brandSize}px ${brandFont}`;
  const bw = Math.max(120, sctx.measureText(brandText).width);
  const brandY = cy - brandSize * 0.52;
  const grad = sctx.createLinearGradient(cx - bw / 2, cy, cx + bw / 2, cy);
  grad.addColorStop(0, '#ff8a3d'); grad.addColorStop(0.5, '#a770ff'); grad.addColorStop(1, '#35d4ff');
  sctx.shadowColor = isRoyal ? 'rgba(167, 112, 255, 0.5)' : 'rgba(79, 140, 255, 0.48)';
  sctx.shadowBlur = 24;
  sctx.fillStyle = grad;
  sctx.fillText(brandText, cx, brandY);
  sctx.shadowBlur = 0;

  if (is3d) {
    const lineGrad = sctx.createLinearGradient(cx - bw * 0.34, 0, cx + bw * 0.34, 0);
    lineGrad.addColorStop(0, 'transparent');
    lineGrad.addColorStop(0.5, '#35d4ff');
    lineGrad.addColorStop(1, 'transparent');
    sctx.fillStyle = lineGrad;
    sctx.fillRect(cx - bw * 0.34, brandY + brandSize * 0.46, bw * 0.68, 3);
  }

  // Author badge pill
  const badgeFontSize = Math.max(13, Math.min(16, w * 0.018));
  const badgeLabel = `AUTHOR  |  ${cfg.author || ''}`;
  sctx.font = `700 ${badgeFontSize}px ${uiFont}`;
  const pillW = Math.max(180, sctx.measureText(badgeLabel).width + 52);
  const pillH = 36, pillX = cx - pillW / 2, pillY = brandY + brandSize * 0.62;
  const r = is3d ? 10 : isRoyal ? 12 : pillH / 2;

  sctx.beginPath();
  sctx.roundRect(pillX, pillY, pillW, pillH, r);
  sctx.fillStyle = 'rgba(16, 22, 36, 0.85)';
  sctx.fill();
  sctx.strokeStyle = is3d ? 'rgba(53, 212, 255, 0.42)' : isRoyal ? 'rgba(167, 112, 255, 0.45)' : 'rgba(120, 160, 255, 0.35)';
  sctx.lineWidth = 1;
  sctx.stroke();

  sctx.beginPath();
  sctx.arc(pillX + 18, pillY + pillH / 2, 4, 0, Math.PI * 2);
  sctx.fillStyle = '#35d4ff';
  sctx.fill();

  sctx.fillStyle = '#e6edf6';
  sctx.fillText(badgeLabel, cx + 6, pillY + pillH / 2 + 1);

  // Tagline
  if (cfg.tagline) {
    const tagSize = Math.max(16, Math.min(23, w * 0.023));
    sctx.font = `${is3d ? 'italic ' : ''}600 ${tagSize}px ${uiFont}`;
    sctx.fillStyle = 'rgba(230, 237, 246, 0.88)';
    sctx.fillText(is3d || isRoyal ? cfg.tagline.toUpperCase() : cfg.tagline, cx, pillY + pillH + 26);
  }
  sctx.restore();
}

function compositeSnapshot(sctx, width, height) {
  sctx.fillStyle = activeBg().hex;
  sctx.fillRect(0, 0, width, height);
  if (cfg.bgImage !== 'none' && bgImgEl && bgImgEl.complete && bgImgEl.naturalWidth) {
    const scale = Math.max(width / bgImgEl.naturalWidth, height / bgImgEl.naturalHeight);
    const dw = bgImgEl.naturalWidth * scale, dh = bgImgEl.naturalHeight * scale;
    sctx.drawImage(bgImgEl, (width - dw) / 2, (height - dh) / 2, dw, dh);
    sctx.fillStyle = 'rgba(8, 12, 20, 0.42)';
    sctx.fillRect(0, 0, width, height);
  }
  sctx.drawImage(canvas, 0, 0);
  if (cfg.saveText) drawHeroOnSnapshot(sctx);
}

document.getElementById('save').addEventListener('click', () => {
  const snap = document.createElement('canvas');
  snap.width = canvas.width;
  snap.height = canvas.height;
  compositeSnapshot(snap.getContext('2d'), snap.width, snap.height);
  const a = document.createElement('a');
  a.download = 'sacoder-particles.png';
  a.href = snap.toDataURL('image/png');
  a.click();
});

const shareBtn = document.getElementById('share');
shareBtn.addEventListener('click', async () => {
  const params = new URLSearchParams();
  for (const k of SHARE_KEYS) {
    if (k === 'bgImage' && cfg[k] === 'upload') continue;
    if (cfg[k] !== DEFAULTS[k]) {
      params.set(k, BOOL_KEYS.has(k) ? (cfg[k] ? '1' : '0') : String(cfg[k]));
    }
  }
  const query = params.toString();
  const nextUrl = location.pathname + location.search + (query ? '#p=' + query : '');
  history.replaceState(null, '', nextUrl);
  try {
    await navigator.clipboard.writeText(location.href);
    shareBtn.textContent = 'Copied!';
  } catch {
    prompt('Copy shareable preset link:', location.href);
  }
  setTimeout(() => { shareBtn.textContent = 'Copy Link'; }, 1800);
});

const zenBtn = document.getElementById('zen');
const zenExit = document.getElementById('zen-exit');
const toggleZen = () => {
  const isZen = document.body.classList.toggle('zen');
  zenBtn.setAttribute('aria-pressed', isZen);
  zenExit.hidden = !isZen;
};
zenBtn.addEventListener('click', toggleZen);
zenExit.addEventListener('click', toggleZen);

// Clicking outside interactive UI collapses open sidebar, or cycles force mode and spawns a ripple
const forceModes = ENUMS.forceMode;
const forceSegSync = segGroups[3];
addEventListener('click', e => {
  if (e.target.closest('.panel, .zen-exit, .author-badge')) return;
  if (pointerDownInPanel) { pointerDownInPanel = false; return; }
  if (suppressNextClick) { suppressNextClick = false; return; }
  if (panelEl && panelEl.open) {
    panelEl.open = false;
    return;
  }
  if (cfg.gameMode === 'pop' && tryPopTarget(e.clientX, e.clientY)) {
    if (paused) renderFrame();
    return;
  }
  cfg.forceMode = forceModes[(forceModes.indexOf(cfg.forceMode) + 1) % forceModes.length];
  if (forceSegSync) forceSegSync();
  saveCfg();
  if (cfg.fireworks) spawnFirework(e.clientX, e.clientY);
  spawnRipple(e.clientX, e.clientY);
  if (paused) renderFrame();
});

addEventListener('dblclick', e => {
  if (e.target.closest('.panel, .zen-exit, .author-badge')) return;
  wells.push({ x: e.clientX, y: e.clientY, phase: Math.random() * Math.PI * 2 });
  syncWellsUI();
  if (paused) renderFrame();
});

addEventListener('keydown', e => {
  if (e.target.matches('input, button, summary, a')) return;
  if (cfg.keyFx && !e.ctrlKey && !e.metaKey && !e.altKey) {
    if (e.key === 'Escape') {
      typedWord = '';
      if (isMorphOn()) buildMorphTargets();
      return;
    }
    if (e.key === 'Backspace') {
      e.preventDefault();
      typedWord = typedWord.slice(0, -1);
      if (typedWord) buildMorphTargets('text', typedWord);
      else if (isMorphOn()) buildMorphTargets();
      return;
    }
    if (e.key.length === 1 && /[a-z0-9 ]/i.test(e.key) && !(e.code === 'Space' && !typedWord)) {
      if (e.code === 'Space') e.preventDefault();
      typedWord = (typedWord + e.key).slice(-12);
      buildMorphTargets('text', typedWord);
      const bx = w / 2 + (Math.random() - 0.5) * 180, by = h / 2 + (Math.random() - 0.5) * 90;
      spawnFirework(bx, by, 10);
      spawnRipple(bx, by, 1.8);
      if (keyResetTimer) clearTimeout(keyResetTimer);
      keyResetTimer = setTimeout(() => {
        typedWord = '';
        if (isMorphOn()) buildMorphTargets();
      }, 3200);
      return;
    }
  }
  if (e.key === 'h' || e.key === 'H') toggleZen();
  else if (e.code === 'Space') { e.preventDefault(); togglePause(); }
});

function syncAllUI() {
  syncSliders();
  segGroups.forEach(fn => fn());
  toggleSyncs.forEach(fn => fn());
  applyBg();
  applyBgImage();
  applyHeroStyle();
  applyMorphState();
  applyStoryState();
  applyKeyFxState();
  applyGameState();
  applyAutoTimeState();
  applyAutoMixState();
  applyTiltState();
  applyHeroVisibility();
  applyParallaxState();
  applyHudState();
  syncPresetsUI();
  syncThemeUI();
  syncHeroText();
  syncWellsUI();
  syncWallsUI();
}

/* ---------- Start ---------- */
resize(); // must run first so particles spread across the whole screen
syncAllUI();
syncCount();
animate();
