/* 4K Game Dev Studio: game runtime (vector art, physics, game shell).
   Produced by Jack Orville Rose Jr.
   One world unit is one pixel at 3840 x 2160. Every sprite is drawn as vector
   paths, so the picture stays sharp at any output size up to 4K. */
var GDS = (function () {
'use strict';

const VW = 3840, VH = 2160, TILE = 120, TAU = Math.PI * 2;
const CREDIT = 'Produced by Jack Orville Rose Jr';
const FONT = '"GDS Game","Barlow Semi Condensed","Arial Narrow","Helvetica Neue",Arial,sans-serif';

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const lerp = (a, b, t) => a + (b - a) * t;

/* ---------- colour helpers (cached: these run every frame) ---------- */
const _cc = new Map();
function rgb(hex) {
  let h = String(hex || '#888888').replace('#', '');
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  const n = parseInt(h, 16) || 0;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
/* lit(hex, +0.3) lightens 30% toward white, lit(hex, -0.3) darkens toward black */
function lit(hex, a) {
  const k = hex + '|' + a;
  let v = _cc.get(k);
  if (v) return v;
  const c = rgb(hex), t = a < 0 ? 0 : 255, p = Math.abs(a);
  v = 'rgb(' + Math.round(c[0] + (t - c[0]) * p) + ',' + Math.round(c[1] + (t - c[1]) * p) + ',' + Math.round(c[2] + (t - c[2]) * p) + ')';
  _cc.set(k, v);
  return v;
}
function alpha(hex, a) {
  const k = hex + '@' + a;
  let v = _cc.get(k);
  if (v) return v;
  const c = rgb(hex);
  v = 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
  _cc.set(k, v);
  return v;
}
/* repeatable "random" number 0..1 from two integers (keeps textures stable) */
function hash(i, j) {
  let n = Math.imul(i | 0, 374761393) + Math.imul(j | 0, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

/* ---------- path helpers ---------- */
function rr(c, x, y, w, h, r) {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function el(c, x, y, rx, ry) { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), 0, 0, TAU); }
function pg(c, p) {
  c.beginPath(); c.moveTo(p[0], p[1]);
  for (let i = 2; i < p.length; i += 2) c.lineTo(p[i], p[i + 1]);
  c.closePath();
}
function fs(c, fill, stroke, lw) {
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw || 6; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); }
}
function line(c, x1, y1, x2, y2, col, lw) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = col; c.lineWidth = lw; c.lineCap = 'round'; c.stroke();
}
function starPath(c, x, y, ro, ri, n, rot) {
  c.beginPath();
  for (let i = 0; i < n * 2; i++) {
    const a = (rot || 0) - Math.PI / 2 + i * Math.PI / n, r = i % 2 ? ri : ro;
    c[i ? 'lineTo' : 'moveTo'](x + Math.cos(a) * r, y + Math.sin(a) * r);
  }
  c.closePath();
}
const olw = (w, h) => clamp(Math.min(w, h) * 0.05, 4, 9);
function eyes(c, x1, x2, y, r, t, look) {
  const blink = (t % 3.7) < 0.12 ? 0.15 : 1;
  for (const x of [x1, x2]) {
    el(c, x, y, r, r * 1.15 * blink); c.fillStyle = '#ffffff'; c.fill();
    el(c, x + r * 0.32 * (look || 0), y + r * 0.08, r * 0.5, r * 0.62 * blink); c.fillStyle = '#1b1d2a'; c.fill();
  }
}

/* =====================================================================
   SPRITES. Each draws inside a w x h box centred on the origin.
   o = the object (color, color2, text), t = seconds, s = live play state.
   ===================================================================== */
const ART = {};

function hero(kind) {
  return function (c, w, h, o, t, s) {
    const col = o.color, c2 = o.color2, ol = lit(col, -0.62), lw = olw(w, h);
    const moving = !!(s && s.grounded && Math.abs(s.vx) > 80);
    const ph = s ? s.walk : 0, step = moving ? Math.sin(ph) : 0;
    const air = !!(s && !s.grounded);
    const bob = moving ? Math.abs(Math.cos(ph)) * h * 0.025 : Math.sin(t * 2.4) * h * 0.008;
    const st = s ? clamp(Math.abs(s.vy) / 9000, 0, 0.1) : 0;
    c.save();
    c.translate(0, h / 2); c.scale(1 - st * 0.6, 1 + st); c.translate(0, -h / 2);
    const top = -h / 2 + (kind === 'bot' ? h * 0.1 : kind === 'knight' ? h * 0.1 : kind === 'fox' ? h * 0.09 : 0) - bob;
    const headH = h * 0.54, lh = h * 0.16, by = top + headH - h * 0.05, bb = h / 2 - lh * 0.6;
    if (kind === 'fox') {                      // tail behind the body
      c.save(); c.translate(-w * 0.3, bb - h * 0.08); c.rotate(-0.5 + Math.sin(t * 5) * 0.12);
      el(c, -w * 0.12, 0, w * 0.26, h * 0.09); fs(c, col, ol, lw);
      el(c, -w * 0.3, 0, w * 0.09, h * 0.05); fs(c, '#fff6e8');
      c.restore();
    }
    if (kind === 'astro') { rr(c, -w * 0.46, by - h * 0.02, w * 0.3, h * 0.26, w * 0.06); fs(c, lit(col, -0.2), ol, lw); }
    for (const p of [[-1, step], [1, -step]]) {  // legs
      const lift = air ? lh * 0.3 : Math.max(0, p[1]) * lh * 0.55;
      rr(c, p[0] * w * 0.17 - w * 0.1 + (moving ? p[1] * w * 0.07 : 0), h / 2 - lh - lift, w * 0.2, lh, w * 0.07);
      fs(c, lit(col, -0.38), ol, lw);
    }
    rr(c, -w * 0.3, by, w * 0.6, bb - by, w * 0.12);        // body
    fs(c, kind === 'astro' ? '#f2f4f8' : kind === 'knight' ? '#b9c2cc' : col, ol, lw);
    if (kind === 'bot') { el(c, w * 0.08, (by + bb) / 2 + h * 0.03, w * 0.08, w * 0.08); fs(c, c2, ol, lw * 0.6); }
    if (kind === 'astro') { rr(c, -w * 0.3, by + (bb - by) * 0.45, w * 0.6, h * 0.05, 0); fs(c, col); }
    if (kind === 'knight') { rr(c, -w * 0.3, by + (bb - by) * 0.3, w * 0.6, (bb - by) * 0.7, w * 0.1); fs(c, col, ol, lw); }
    const sw = air ? -0.9 : step * 0.6;                        // arm swing
    c.save(); c.translate(w * 0.02, by + h * 0.07); c.rotate(sw);
    rr(c, -w * 0.08, 0, w * 0.16, h * 0.19, w * 0.07); fs(c, kind === 'astro' ? '#f2f4f8' : lit(col, -0.15), ol, lw);
    c.restore();
    const hw = w * 0.92, hx = -hw / 2;                         // head
    if (kind === 'fox') {
      for (const sx of [-1, 1]) { pg(c, [sx * hw * 0.46, top + headH * 0.35, sx * hw * 0.4, top - h * 0.09, sx * hw * 0.1, top + headH * 0.12]); fs(c, col, ol, lw); }
      rr(c, hx, top, hw, headH, w * 0.3); fs(c, col, ol, lw);
      el(c, w * 0.1, top + headH * 0.72, hw * 0.3, headH * 0.22); fs(c, '#fff6e8');
      el(c, w * 0.22, top + headH * 0.66, w * 0.05, w * 0.04); fs(c, '#1b1d2a');
      eyes(c, -w * 0.08, w * 0.26, top + headH * 0.45, w * 0.085, t, 1);
    } else if (kind === 'bot') {
      line(c, 0, top, 0, top - h * 0.07, ol, lw);
      el(c, 0, top - h * 0.08, w * 0.06, w * 0.06); fs(c, c2, ol, lw * 0.7);
      rr(c, hx, top, hw, headH, w * 0.14); fs(c, col, ol, lw);
      rr(c, hx + hw * 0.12, top + headH * 0.26, hw * 0.82, headH * 0.4, w * 0.08); fs(c, '#1b1d2a');
      const bl = (t % 3.7) < 0.12 ? 0.15 : 1;
      for (const ex of [w * 0.0, w * 0.26]) { rr(c, ex - w * 0.06, top + headH * 0.46 - w * 0.07 * bl, w * 0.12, w * 0.14 * bl, w * 0.03); fs(c, c2); }
      rr(c, hx + hw * 0.1, top + headH * 0.08, hw * 0.35, headH * 0.07, 4); fs(c, lit(col, 0.4));
    } else if (kind === 'knight') {
      pg(c, [-w * 0.05, top + h * 0.02, -w * 0.3, top - h * 0.1, w * 0.02, top - h * 0.085, w * 0.1, top + h * 0.02]); fs(c, c2, lit(c2, -0.6), lw);
      rr(c, hx, top, hw, headH, w * 0.26); fs(c, '#c9d1d9', '#3b4450', lw);
      rr(c, hx + hw * 0.2, top + headH * 0.36, hw * 0.74, headH * 0.26, w * 0.05); fs(c, '#1b1d2a');
      eyes(c, w * 0.02, w * 0.27, top + headH * 0.49, w * 0.06, t, 1);
      line(c, w * 0.15, top + headH * 0.62, w * 0.15, top + headH * 0.9, '#3b4450', lw * 0.8);
    } else {                                                   // astronaut
      rr(c, hx, top, hw, headH, w * 0.4); fs(c, '#f2f4f8', '#39404d', lw);
      rr(c, hx + hw * 0.16, top + headH * 0.2, hw * 0.76, headH * 0.56, w * 0.22); fs(c, c2, '#39404d', lw * 0.8);
      rr(c, hx + hw * 0.24, top + headH * 0.27, hw * 0.3, headH * 0.1, 8); fs(c, 'rgba(255,255,255,.55)');
      eyes(c, w * 0.04, w * 0.28, top + headH * 0.52, w * 0.06, t, 1);
    }
    c.restore();
  };
}
ART['hero-bot'] = hero('bot');
ART['hero-fox'] = hero('fox');
ART['hero-knight'] = hero('knight');
ART['hero-astro'] = hero('astro');
ART['hero-blob'] = function (c, w, h, o, t, s) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h);
  const sq = s ? clamp(s.vy / 7000, -0.14, 0.14) : Math.sin(t * 3) * 0.03;
  c.save(); c.translate(0, h / 2); c.scale(1 - sq, 1 + sq); c.translate(0, -h / 2);
  c.beginPath(); c.moveTo(-w / 2, h / 2);
  c.bezierCurveTo(-w * 0.56, -h * 0.2, -w * 0.3, -h / 2, 0, -h / 2);
  c.bezierCurveTo(w * 0.3, -h / 2, w * 0.56, -h * 0.2, w / 2, h / 2); c.closePath();
  fs(c, col, ol, lw);
  el(c, -w * 0.2, -h * 0.22, w * 0.1, h * 0.06); fs(c, lit(col, 0.45));
  eyes(c, -w * 0.02, w * 0.24, h * 0.02, w * 0.1, t, 1);
  c.beginPath(); c.arc(w * 0.11, h * 0.2, w * 0.09, 0.15, Math.PI - 0.15); fs(c, null, ol, lw * 0.8);
  c.restore();
};
ART['hero-ship'] = function (c, w, h, o, t, s) {
  const col = o.color, c2 = o.color2, ol = lit(col, -0.62), lw = olw(w, h);
  const thrust = s ? clamp(Math.hypot(s.vx, s.vy) / 800, 0.2, 1) : 0.5 + Math.sin(t * 9) * 0.1;
  pg(c, [-w * 0.46, -h * 0.12, -w * (0.5 + thrust * 0.28 + Math.sin(t * 40) * 0.03), 0, -w * 0.46, h * 0.12]); fs(c, '#ffb13b');
  pg(c, [-w * 0.3, -h * 0.5, w * 0.05, -h * 0.16, -w * 0.4, -h * 0.14]); fs(c, lit(col, -0.25), ol, lw);
  pg(c, [-w * 0.3, h * 0.5, w * 0.05, h * 0.16, -w * 0.4, h * 0.14]); fs(c, lit(col, -0.25), ol, lw);
  c.beginPath(); c.moveTo(w * 0.5, 0); c.quadraticCurveTo(w * 0.1, -h * 0.34, -w * 0.46, -h * 0.2);
  c.lineTo(-w * 0.46, h * 0.2); c.quadraticCurveTo(w * 0.1, h * 0.34, w * 0.5, 0); c.closePath(); fs(c, col, ol, lw);
  el(c, w * 0.08, 0, w * 0.15, h * 0.11); fs(c, c2, ol, lw * 0.7);
  el(c, w * 0.11, -h * 0.03, w * 0.05, h * 0.035); fs(c, 'rgba(255,255,255,.7)');
};

/* ---------- enemies ---------- */
ART['en-slime'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h), sq = Math.sin(t * 5) * 0.07;
  c.save(); c.translate(0, h / 2); c.scale(1 + sq, 1 - sq); c.translate(0, -h / 2);
  c.beginPath(); c.moveTo(-w / 2, h / 2);
  c.bezierCurveTo(-w * 0.55, -h * 0.1, -w * 0.28, -h / 2, 0, -h / 2);
  c.bezierCurveTo(w * 0.28, -h / 2, w * 0.55, -h * 0.1, w / 2, h / 2); c.closePath(); fs(c, col, ol, lw);
  el(c, -w * 0.2, -h * 0.2, w * 0.09, h * 0.07); fs(c, lit(col, 0.4));
  eyes(c, -w * 0.02, w * 0.24, h * 0.02, w * 0.085, t, 1);
  line(c, -w * 0.12, -h * 0.2, w * 0.06, -h * 0.1, ol, lw * 0.8); line(c, w * 0.36, -h * 0.2, w * 0.2, -h * 0.1, ol, lw * 0.8);
  c.restore();
};
ART['en-bat'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h), f = Math.sin(t * 14) * 0.55;
  for (const sx of [-1, 1]) {
    c.save(); c.scale(sx, 1); c.translate(w * 0.12, 0); c.rotate(f);
    c.beginPath(); c.moveTo(0, -h * 0.1); c.lineTo(w * 0.38, -h * 0.4); c.lineTo(w * 0.34, 0);
    c.quadraticCurveTo(w * 0.25, -h * 0.1, w * 0.2, h * 0.15); c.quadraticCurveTo(w * 0.1, 0, 0, h * 0.2); c.closePath();
    fs(c, lit(col, -0.2), ol, lw); c.restore();
  }
  pg(c, [-w * 0.14, -h * 0.25, -w * 0.11, -h * 0.5, -w * 0.02, -h * 0.3]); fs(c, col, ol, lw);
  pg(c, [w * 0.14, -h * 0.25, w * 0.11, -h * 0.5, w * 0.02, -h * 0.3]); fs(c, col, ol, lw);
  el(c, 0, 0, w * 0.2, h * 0.36); fs(c, col, ol, lw);
  eyes(c, -w * 0.07, w * 0.09, -h * 0.05, w * 0.05, t, 1);
  pg(c, [-w * 0.04, h * 0.14, 0, h * 0.26, w * 0.04, h * 0.14]); fs(c, '#ffffff');
};
ART['en-spiky'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h), r = Math.min(w, h) / 2;
  starPath(c, 0, 0, r, r * 0.66, 10, t * 0.8); fs(c, '#c9d1d9', '#3b4450', lw);
  el(c, 0, 0, r * 0.62, r * 0.62); fs(c, col, ol, lw);
  eyes(c, -r * 0.2, r * 0.2, -r * 0.05, r * 0.14, t, 0);
  line(c, -r * 0.36, -r * 0.3, -r * 0.1, -r * 0.2, ol, lw * 0.8); line(c, r * 0.36, -r * 0.3, r * 0.1, -r * 0.2, ol, lw * 0.8);
};
ART['en-ghost'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.5), lw = olw(w, h);
  c.save(); c.translate(0, Math.sin(t * 3) * h * 0.03); c.globalAlpha *= 0.92;
  c.beginPath(); c.moveTo(-w / 2, h * 0.5);
  c.lineTo(-w / 2, -h * 0.05); c.bezierCurveTo(-w / 2, -h * 0.62, w / 2, -h * 0.62, w / 2, -h * 0.05); c.lineTo(w / 2, h * 0.5);
  for (let i = 0; i < 4; i++) { const x0 = w / 2 - i * w / 4; c.quadraticCurveTo(x0 - w / 8, h * (0.3 + Math.sin(t * 6 + i) * 0.04), x0 - w / 4, h * 0.5); }
  c.closePath(); fs(c, col, ol, lw);
  eyes(c, -w * 0.06, w * 0.24, -h * 0.1, w * 0.1, t, 1);
  el(c, w * 0.1, h * 0.14, w * 0.07, h * 0.06); fs(c, '#1b1d2a');
  c.restore();
};
ART['en-crab'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h), k = Math.sin(t * 10);
  for (const sx of [-1, 1]) {
    for (let i = 0; i < 3; i++) line(c, sx * w * (0.2 + i * 0.07), h * 0.2, sx * w * (0.3 + i * 0.08), h * (0.46 + (i % 2 ? k : -k) * 0.04), ol, lw);
    line(c, sx * w * 0.3, -h * 0.05, sx * w * 0.4, -h * 0.3, ol, lw);
    el(c, sx * w * 0.4, -h * 0.34 + k * h * 0.02, w * 0.1, h * 0.14); fs(c, col, ol, lw);
  }
  el(c, 0, h * 0.1, w * 0.36, h * 0.3); fs(c, col, ol, lw);
  eyes(c, -w * 0.1, w * 0.1, -h * 0.02, w * 0.06, t, 0);
};
ART['en-drone'] = function (c, w, h, o, t) {
  const col = o.color, c2 = o.color2, ol = lit(col, -0.6), lw = olw(w, h);
  line(c, 0, -h * 0.2, 0, -h * 0.42, ol, lw);
  el(c, 0, -h * 0.44, w * 0.42 * Math.abs(Math.cos(t * 30)) + w * 0.06, h * 0.05); fs(c, 'rgba(220,230,240,.75)', ol, lw * 0.5);
  rr(c, -w * 0.4, -h * 0.22, w * 0.8, h * 0.5, h * 0.2); fs(c, col, ol, lw);
  el(c, w * 0.12, h * 0.02, w * 0.13, w * 0.13); fs(c, '#1b1d2a');
  el(c, w * 0.14, h * 0.02, w * 0.06, w * 0.06); fs(c, (t % 1) < 0.5 ? c2 : lit(c2, 0.4));
  line(c, -w * 0.2, h * 0.28, -w * 0.28, h * 0.46, ol, lw); line(c, w * 0.2, h * 0.28, w * 0.28, h * 0.46, ol, lw);
};

/* ---------- terrain: drawn as a repeating texture, so one block can be any size ---------- */
function terrain(paint) {
  return function (c, w, h, o, t) {
    const ol = lit(o.color, -0.62), lw = 6;
    c.save();
    rr(c, -w / 2, -h / 2, w, h, 10); c.fillStyle = o.color; c.fill(); c.clip();
    c.translate(-w / 2, -h / 2);
    paint(c, w, h, o, t);
    const sh = c.createLinearGradient(0, 0, 0, h); sh.addColorStop(0, 'rgba(255,255,255,.12)'); sh.addColorStop(Math.min(0.45, 60 / h), 'rgba(255,255,255,0)'); sh.addColorStop(1, 'rgba(0,0,0,.2)');
    c.fillStyle = sh; c.fillRect(0, 0, w, h);
    c.restore();
    rr(c, -w / 2, -h / 2, w, h, 10); fs(c, null, ol, lw);
  };
}
ART['t-grass'] = terrain(function (c, w, h, o) {
  const d = lit(o.color, -0.22), l = lit(o.color, 0.16);
  for (let j = 0; j * 60 < h; j++) for (let i = 0; i * 60 < w; i++) {
    const r = hash(i, j);
    if (r > 0.45) { rr(c, i * 60 + r * 30, j * 60 + hash(j, i) * 34 + 8, 10 + r * 18, 8 + r * 8, 4); c.fillStyle = r > 0.75 ? l : d; c.fill(); }
  }
  const gh = Math.min(h, 40);
  c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w, gh * 0.6);
  for (let x = w; x > 0; x -= 40) c.quadraticCurveTo(x - 20, gh * (1.05 + hash(x, 3) * 0.5), x - 40, gh * 0.6);
  c.closePath(); c.fillStyle = o.color2; c.fill();
  c.fillStyle = lit(o.color2, 0.3); c.fillRect(0, 0, w, Math.min(9, gh * 0.3));
});
ART['t-stone'] = terrain(function (c, w, h, o) {
  const d = lit(o.color, -0.3), l = lit(o.color, 0.18);
  c.strokeStyle = d; c.lineWidth = 5; c.beginPath();
  for (let j = 0; j * 60 <= h; j++) {
    c.moveTo(0, j * 60); c.lineTo(w, j * 60);
    for (let x = (j % 2 ? 50 : 0) + hash(j, 9) * 40; x < w; x += 90 + hash(x | 0, j) * 50) { c.moveTo(x, j * 60); c.lineTo(x, j * 60 + 60); }
  }
  c.stroke();
  c.fillStyle = l; for (let j = 0; j * 60 < h; j++) c.fillRect(0, j * 60 + 3, w, 5);
});
ART['t-brick'] = terrain(function (c, w, h, o) {
  c.strokeStyle = o.color2; c.lineWidth = 6; c.beginPath();
  for (let j = 0; j * 40 <= h; j++) {
    c.moveTo(0, j * 40); c.lineTo(w, j * 40);
    for (let x = j % 2 ? 40 : 0; x <= w; x += 80) { c.moveTo(x, j * 40); c.lineTo(x, j * 40 + 40); }
  }
  c.stroke();
  for (let j = 0; j * 40 < h; j++) for (let i = 0; i * 80 < w + 80; i++) if (hash(i, j) > 0.7) { c.fillStyle = lit(o.color, hash(j, i) > 0.5 ? 0.14 : -0.14); c.fillRect((j % 2 ? 40 : 0) + i * 80 - 80 + 4, j * 40 + 4, 72, 32); }
});
ART['t-sand'] = terrain(function (c, w, h, o) {
  const d = lit(o.color, -0.16), l = lit(o.color, 0.22);
  c.fillStyle = l; c.fillRect(0, 0, w, Math.min(10, h));
  c.strokeStyle = d; c.lineWidth = 5; c.lineCap = 'round';
  for (let j = 0; j * 60 < h; j++) for (let i = 0; i * 120 < w; i++) {
    const r = hash(i, j), x = i * 120 + r * 50, y = j * 60 + 26 + hash(j, i) * 20;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 20, y - 10, x + 40, y); c.stroke();
    if (r > 0.5) { c.fillStyle = d; c.fillRect(x + 60, y + 8, 7, 7); }
  }
});
ART['t-snow'] = terrain(function (c, w, h, o) {
  c.strokeStyle = lit(o.color, 0.4); c.lineWidth = 5; c.lineCap = 'round';
  for (let j = 0; j * 60 < h; j++) for (let i = 0; i * 120 < w; i++) if (hash(i, j) > 0.4) {
    const x = i * 120 + hash(i, j) * 60, y = j * 60 + 30;
    c.beginPath(); c.moveTo(x, y + 14); c.lineTo(x + 22, y - 8); c.moveTo(x + 16, y + 14); c.lineTo(x + 30, y); c.stroke();
  }
  const gh = Math.min(h, 44);
  c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w, gh * 0.55);
  for (let x = w; x > 0; x -= 60) c.quadraticCurveTo(x - 30, gh * (1 + hash(x, 5) * 0.6), x - 60, gh * 0.55);
  c.closePath(); c.fillStyle = o.color2; c.fill();
});
ART['t-wood'] = terrain(function (c, w, h, o) {
  const d = lit(o.color, -0.3), l = lit(o.color, 0.15);
  for (let j = 0; j * 60 < h; j++) {
    c.fillStyle = l; c.fillRect(0, j * 60 + 4, w, 5);
    c.fillStyle = d; c.fillRect(0, j * 60 + 56, w, 5);
    for (let x = (j % 2 ? 100 : 30); x < w; x += 200) { c.fillRect(x, j * 60, 5, 60); el(c, x + 18, j * 60 + 30, 5, 5); c.fill(); }
    c.strokeStyle = d; c.lineWidth = 3;
    for (let i = 0; i * 120 < w; i++) if (hash(i, j) > 0.5) { const x = i * 120 + 40; c.beginPath(); c.moveTo(x, j * 60 + 24); c.quadraticCurveTo(x + 24, j * 60 + 16, x + 50, j * 60 + 26); c.stroke(); }
  }
});
ART['t-metal'] = terrain(function (c, w, h, o) {
  const d = lit(o.color, -0.32), l = lit(o.color, 0.22);
  for (let j = 0; j * 120 < h; j++) for (let i = 0; i * 120 < w; i++) {
    const x = i * 120, y = j * 120;
    c.strokeStyle = d; c.lineWidth = 5; c.strokeRect(x + 2.5, y + 2.5, 120, 120);
    c.fillStyle = l; c.fillRect(x + 8, y + 8, 104, 5);
    c.fillStyle = d;
    for (const p of [[16, 20], [104, 20], [16, 104], [104, 104]]) { el(c, x + p[0], y + p[1], 5, 5); c.fill(); }
    if (hash(i, j) > 0.72) { c.fillStyle = o.color2; for (let k = 0; k < 3; k++) { pg(c, [x + 30 + k * 22, y + 80, x + 42 + k * 22, y + 80, x + 34 + k * 22, y + 96, x + 22 + k * 22, y + 96]); c.fill(); } }
  }
});
ART['t-crate'] = terrain(function (c, w, h, o) {
  const d = lit(o.color, -0.34), l = lit(o.color, 0.16);
  const nx = Math.max(1, Math.round(w / 120)), ny = Math.max(1, Math.round(h / 120)), cw = w / nx, ch = h / ny;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const x = i * cw, y = j * ch;
    c.strokeStyle = d; c.lineWidth = 7; c.lineCap = 'butt';
    c.beginPath(); c.moveTo(x + 14, y + 14); c.lineTo(x + cw - 14, y + ch - 14); c.moveTo(x + cw - 14, y + 14); c.lineTo(x + 14, y + ch - 14); c.stroke();
    c.strokeStyle = o.color2; c.lineWidth = 14; c.strokeRect(x + 7, y + 7, cw - 14, ch - 14);
    c.strokeStyle = d; c.lineWidth = 4; c.strokeRect(x + 1, y + 1, cw - 2, ch - 2);
    c.fillStyle = l; c.fillRect(x + 4, y + 4, cw - 8, 4);
  }
});
ART['t-cloud'] = function (c, w, h, o, t) {
  const n = Math.max(2, Math.round(w / 70)), ol = lit(o.color, -0.3);
  c.save(); rr(c, -w / 2, -h / 2, w, h, h / 2); c.clip();
  c.fillStyle = lit(o.color, -0.12); c.fillRect(-w / 2, -h / 2, w, h);
  c.fillStyle = o.color;
  for (let i = 0; i <= n; i++) { el(c, -w / 2 + i * w / n, -h * 0.28 + hash(i, 2) * h * 0.2, w / n * 0.75, h * 0.55); c.fill(); }
  c.restore();
  rr(c, -w / 2, -h / 2, w, h, h / 2); fs(c, null, ol, 5);
};
ART['t-plank'] = function (c, w, h, o) {
  const ol = lit(o.color, -0.6), n = Math.max(1, Math.round(w / 60)), pw = w / n;
  for (let i = 0; i < n; i++) { rr(c, -w / 2 + i * pw + 3, -h / 2, pw - 6, h, 6); fs(c, hash(i, 4) > 0.5 ? o.color : lit(o.color, -0.12), ol, 5); }
  line(c, -w / 2 + 6, -h * 0.18, w / 2 - 6, -h * 0.18, o.color2, 6);
};

/* ---------- pick-ups ---------- */
ART['it-coin'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.55), lw = olw(w, h), r = Math.min(w, h) / 2;
  const k = Math.abs(Math.cos(t * 2.6)) * 0.8 + 0.2;
  c.save(); c.scale(k, 1);
  el(c, 0, 0, r, r); fs(c, col, ol, lw);
  el(c, 0, 0, r * 0.66, r * 0.66); fs(c, lit(col, 0.25), lit(col, -0.3), lw * 0.7);
  rr(c, -r * 0.09, -r * 0.36, r * 0.18, r * 0.72, 3); fs(c, lit(col, -0.3));
  c.restore();
};
ART['it-gem'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h), y = Math.sin(t * 3) * h * 0.04;
  c.save(); c.translate(0, y);
  pg(c, [-w * 0.28, -h / 2, w * 0.28, -h / 2, w / 2, -h * 0.14, 0, h / 2, -w / 2, -h * 0.14]); fs(c, col, ol, lw);
  pg(c, [-w * 0.28, -h / 2, -w * 0.12, -h * 0.14, -w / 2, -h * 0.14]); fs(c, lit(col, 0.35));
  pg(c, [-w * 0.12, -h * 0.14, w * 0.12, -h * 0.14, 0, h / 2]); fs(c, lit(col, 0.18));
  pg(c, [w * 0.28, -h / 2, w / 2, -h * 0.14, w * 0.12, -h * 0.14]); fs(c, lit(col, -0.2));
  c.restore();
};
ART['it-star'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.55), lw = olw(w, h), r = Math.min(w, h) / 2;
  c.save(); c.rotate(Math.sin(t * 2) * 0.15); c.scale(1 + Math.sin(t * 4) * 0.04, 1 + Math.sin(t * 4) * 0.04);
  starPath(c, 0, 0, r, r * 0.48, 5, 0); fs(c, col, ol, lw);
  starPath(c, 0, 0, r * 0.52, r * 0.25, 5, 0); fs(c, lit(col, 0.4));
  c.restore();
};
function heartPath(c, w, h) {
  c.beginPath(); c.moveTo(0, h * 0.46);
  c.bezierCurveTo(-w * 0.7, h * 0.02, -w * 0.5, -h * 0.56, 0, -h * 0.18);
  c.bezierCurveTo(w * 0.5, -h * 0.56, w * 0.7, h * 0.02, 0, h * 0.46); c.closePath();
}
ART['it-heart'] = function (c, w, h, o, t) {
  const col = o.color, k = 1 + Math.max(0, Math.sin(t * 5)) * 0.08;
  c.save(); c.scale(k, k);
  heartPath(c, w, h); fs(c, col, lit(col, -0.55), olw(w, h));
  el(c, -w * 0.2, -h * 0.14, w * 0.08, h * 0.06); fs(c, lit(col, 0.55));
  c.restore();
};
ART['it-key'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.55), lw = olw(w, h);
  c.save(); c.translate(0, Math.sin(t * 3) * h * 0.05);
  rr(c, -w * 0.06, -h * 0.1, w * 0.12, h * 0.6, 4); fs(c, col, ol, lw);
  rr(c, w * 0.04, h * 0.26, w * 0.22, h * 0.1, 3); fs(c, col, ol, lw);
  rr(c, w * 0.04, h * 0.4, w * 0.16, h * 0.1, 3); fs(c, col, ol, lw);
  el(c, 0, -h * 0.28, w * 0.3, h * 0.22); fs(c, col, ol, lw);
  el(c, 0, -h * 0.28, w * 0.12, h * 0.09); fs(c, lit(col, -0.55));
  c.restore();
};

/* ---------- level pieces ---------- */
ART['lv-flag'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h), px = -w * 0.3;
  rr(c, -w / 2, h / 2 - h * 0.08, w * 0.6, h * 0.08, 6); fs(c, '#8f98a3', '#3b4450', lw);
  rr(c, px - w * 0.04, -h / 2, w * 0.08, h * 0.96, 5); fs(c, '#d7dde3', '#3b4450', lw);
  c.beginPath(); c.moveTo(px + w * 0.04, -h * 0.46);
  for (let i = 0; i <= 8; i++) c.lineTo(px + w * 0.04 + i * w * 0.09, -h * 0.46 + Math.sin(t * 5 + i * 0.7) * h * 0.02 * i / 4);
  for (let i = 8; i >= 0; i--) c.lineTo(px + w * 0.04 + i * w * 0.09, -h * 0.14 + Math.sin(t * 5 + i * 0.7) * h * 0.02 * i / 4);
  c.closePath(); fs(c, col, ol, lw);
  starPath(c, px + w * 0.38, -h * 0.3, h * 0.085, h * 0.04, 5, 0); fs(c, o.color2);
};
ART['lv-portal'] = function (c, w, h, o, t) {
  const col = o.color, c2 = o.color2, lw = olw(w, h);
  el(c, 0, 0, w / 2, h / 2); fs(c, lit(col, -0.55), lit(col, -0.7), lw);
  for (let i = 0; i < 4; i++) {
    const k = ((t * 0.5 + i / 4) % 1);
    el(c, 0, 0, w * 0.46 * (1 - k), h * 0.46 * (1 - k)); c.strokeStyle = alpha(i % 2 ? c2 : col, 0.9 * (1 - k) + 0.1); c.lineWidth = lw * 1.6; c.stroke();
  }
  c.save(); c.rotate(t * 2); starPath(c, 0, 0, w * 0.12, w * 0.05, 4, 0); fs(c, '#ffffff'); c.restore();
};
ART['lv-door'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h);
  c.beginPath(); c.moveTo(-w / 2, h / 2); c.lineTo(-w / 2, -h * 0.2); c.arc(0, -h * 0.2, w / 2, Math.PI, 0); c.lineTo(w / 2, h / 2); c.closePath();
  fs(c, col, ol, lw);
  for (const x of [-w * 0.17, w * 0.17]) line(c, x, -h * 0.36, x, h / 2 - 4, lit(col, -0.3), lw * 0.7);
  rr(c, -w / 2 + 3, -h * 0.02, w - 6, h * 0.07, 0); fs(c, lit(col, -0.4));
  rr(c, -w / 2 + 3, h * 0.3, w - 6, h * 0.07, 0); fs(c, lit(col, -0.4));
  el(c, 0, h * 0.16, w * 0.13, w * 0.13); fs(c, o.color2, lit(o.color2, -0.55), lw * 0.7);
  rr(c, -w * 0.03, h * 0.15, w * 0.06, w * 0.14, 2); fs(c, '#1b1d2a');
};
ART['lv-spring'] = function (c, w, h, o, t, s) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h);
  const k = s && s.squash ? 1 - s.squash * 0.55 : 1, top = h / 2 - h * 0.85 * k;
  rr(c, -w / 2, h / 2 - h * 0.16, w, h * 0.16, 5); fs(c, '#8f98a3', '#3b4450', lw);
  c.beginPath(); c.moveTo(-w * 0.26, h / 2 - h * 0.16);
  const n = 5, seg = (h / 2 - h * 0.16 - top - h * 0.14) / n;
  for (let i = 1; i <= n; i++) c.lineTo((i % 2 ? 1 : -1) * w * 0.26, h / 2 - h * 0.16 - seg * i);
  fs(c, null, '#3b4450', lw * 1.9); fs(c, null, '#d7dde3', lw * 0.9);
  rr(c, -w / 2, top, w, h * 0.18, 8); fs(c, col, ol, lw);
  rr(c, -w * 0.4, top + 5, w * 0.8, 6, 3); fs(c, lit(col, 0.4));
};
ART['lv-check'] = function (c, w, h, o, t, s) {
  const on = !!(s && s.on), col = on ? o.color2 : o.color, ol = lit(col, -0.6), lw = olw(w, h);
  rr(c, -w * 0.36, h / 2 - h * 0.08, w * 0.72, h * 0.08, 5); fs(c, '#8f98a3', '#3b4450', lw);
  rr(c, -w * 0.06, -h / 2, w * 0.12, h * 0.94, 5); fs(c, '#d7dde3', '#3b4450', lw);
  const y = on ? -h * 0.44 : -h * 0.02;
  pg(c, [w * 0.06, y, w * 0.5, y + h * 0.13 + Math.sin(t * 6) * h * 0.012, w * 0.06, y + h * 0.26]); fs(c, col, ol, lw);
  el(c, 0, -h / 2, w * 0.1, w * 0.1); fs(c, col, ol, lw * 0.8);
};
ART['lv-spikes'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6), n = Math.max(1, Math.round(w / 60)), sw = w / n;
  for (let i = 0; i < n; i++) {
    const x = -w / 2 + i * sw;
    pg(c, [x + 2, h / 2, x + sw / 2, -h / 2, x + sw - 2, h / 2]); fs(c, col, ol, 5);
    pg(c, [x + sw * 0.3, h / 2 - 4, x + sw / 2, -h / 2 + 12, x + sw * 0.5, h / 2 - 4]); fs(c, lit(col, 0.4));
  }
  rr(c, -w / 2, h / 2 - 12, w, 12, 3); fs(c, lit(col, -0.3), ol, 5);
};
ART['lv-lava'] = function (c, w, h, o, t) {
  const col = o.color, c2 = o.color2;
  c.save(); c.beginPath(); c.rect(-w / 2, -h / 2 - 20, w, h + 20); c.clip();
  c.beginPath(); c.moveTo(-w / 2, h / 2); c.lineTo(-w / 2, -h / 2 + 14);
  for (let x = 0; x <= w; x += 30) c.lineTo(-w / 2 + x, -h / 2 + 14 + Math.sin(t * 3 + x * 0.03) * 9);
  c.lineTo(w / 2, h / 2); c.closePath(); c.fillStyle = col; c.fill();
  c.beginPath(); c.moveTo(-w / 2, -h / 2 + 30);
  for (let x = 0; x <= w; x += 30) c.lineTo(-w / 2 + x, -h / 2 + 14 + Math.sin(t * 3 + x * 0.03) * 9);
  c.lineTo(w / 2, -h / 2 + 34);
  for (let x = w; x >= 0; x -= 30) c.lineTo(-w / 2 + x, -h / 2 + 34 + Math.sin(t * 2 + x * 0.04) * 7);
  c.closePath(); c.fillStyle = c2; c.fill();
  for (let i = 0; i * 110 < w; i++) {
    const k = (t * (0.35 + hash(i, 1) * 0.4) + hash(i, 2)) % 1, r = 8 + hash(i, 3) * 12;
    el(c, -w / 2 + i * 110 + 30 + hash(i, 4) * 50, h / 2 - k * (h - 20), r * (1 - k * 0.5), r * (1 - k * 0.5)); c.fillStyle = alpha(c2, 0.8 * (1 - k)); c.fill();
  }
  c.restore();
};
ART['lv-water'] = function (c, w, h, o, t) {
  c.save(); c.globalAlpha *= 0.62;
  c.beginPath(); c.moveTo(-w / 2, h / 2); c.lineTo(-w / 2, -h / 2 + 12);
  for (let x = 0; x <= w; x += 30) c.lineTo(-w / 2 + x, -h / 2 + 12 + Math.sin(t * 2.4 + x * 0.035) * 8);
  c.lineTo(w / 2, h / 2); c.closePath(); c.fillStyle = o.color; c.fill();
  c.strokeStyle = o.color2; c.lineWidth = 7; c.beginPath();
  for (let x = 0; x <= w; x += 30) c[x ? 'lineTo' : 'moveTo'](-w / 2 + x, -h / 2 + 12 + Math.sin(t * 2.4 + x * 0.035) * 8);
  c.stroke(); c.restore();
};
ART['lv-saw'] = function (c, w, h, o, t) {
  const r = Math.min(w, h) / 2, col = o.color, ol = lit(col, -0.62), lw = olw(w, h);
  c.save(); c.rotate(t * 6);
  starPath(c, 0, 0, r, r * 0.78, 12, 0); fs(c, col, ol, lw);
  el(c, 0, 0, r * 0.58, r * 0.58); fs(c, lit(col, 0.2), ol, lw * 0.7);
  for (let i = 0; i < 3; i++) { const a = i * TAU / 3; el(c, Math.cos(a) * r * 0.34, Math.sin(a) * r * 0.34, r * 0.09, r * 0.09); fs(c, ol); }
  el(c, 0, 0, r * 0.14, r * 0.14); fs(c, o.color2, ol, lw * 0.6);
  c.restore();
};
ART['lv-sign'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h);
  rr(c, -w * 0.07, -h * 0.05, w * 0.14, h * 0.55, 4); fs(c, lit(col, -0.25), ol, lw);
  rr(c, -w / 2, -h / 2, w, h * 0.56, 8); fs(c, col, ol, lw);
  for (let i = 0; i < 3; i++) line(c, -w * 0.32, -h * 0.36 + i * h * 0.13, w * (i === 2 ? 0.1 : 0.32), -h * 0.36 + i * h * 0.13, ol, lw * 0.8);
};

/* ---------- scenery ---------- */
ART['sc-tree'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h), sw = Math.sin(t * 1.3) * w * 0.012;
  rr(c, -w * 0.08, -h * 0.05, w * 0.16, h * 0.55, 6); fs(c, o.color2, lit(o.color2, -0.55), lw);
  for (const p of [[-0.24, -0.1, 0.26], [0.24, -0.1, 0.26], [0, -0.24, 0.34]]) { el(c, p[0] * w + sw, p[1] * h, p[2] * w, p[2] * h * 0.78); fs(c, col, ol, lw); }
  for (const p of [[-0.24, -0.1, 0.26], [0.24, -0.1, 0.26], [0, -0.24, 0.34]]) { el(c, p[0] * w + sw, p[1] * h, p[2] * w - lw, p[2] * h * 0.78 - lw); fs(c, col); }
  el(c, -w * 0.1 + sw, -h * 0.32, w * 0.12, h * 0.06); fs(c, lit(col, 0.28));
};
ART['sc-pine'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h);
  rr(c, -w * 0.07, h * 0.3, w * 0.14, h * 0.2, 4); fs(c, o.color2, lit(o.color2, -0.55), lw);
  for (let i = 2; i >= 0; i--) { const y = -h / 2 + i * h * 0.22, k = 0.26 + i * 0.12; pg(c, [0, y, w * k, y + h * 0.36, -w * k, y + h * 0.36]); fs(c, i % 2 ? lit(col, -0.1) : col, ol, lw); }
};
ART['sc-bush'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h);
  c.save(); c.beginPath(); c.rect(-w / 2 - lw, -h / 2 - lw, w + lw * 2, h + lw); c.clip();
  for (const p of [[-0.26, 0.18, 0.24], [0.26, 0.18, 0.24], [0, -0.02, 0.32]]) { el(c, p[0] * w, p[1] * h, p[2] * w, p[2] * h * 1.5); fs(c, col, ol, lw); }
  for (const p of [[-0.26, 0.18, 0.24], [0.26, 0.18, 0.24], [0, -0.02, 0.32]]) { el(c, p[0] * w, p[1] * h, p[2] * w - lw, p[2] * h * 1.5 - lw); fs(c, col); }
  for (const p of [[-0.1, -0.1], [0.2, 0.12], [-0.28, 0.2]]) { el(c, p[0] * w, p[1] * h, w * 0.03, w * 0.03); fs(c, o.color2); }
  c.restore();
};
ART['sc-rock'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h);
  pg(c, [-w / 2, h / 2, -w * 0.4, -h * 0.1, -w * 0.12, -h / 2, w * 0.26, -h * 0.38, w / 2, h * 0.08, w * 0.44, h / 2]); fs(c, col, ol, lw);
  pg(c, [-w * 0.12, -h / 2, w * 0.26, -h * 0.38, w * 0.06, -h * 0.1, -w * 0.3, -h * 0.06]); fs(c, lit(col, 0.2));
  line(c, w * 0.06, -h * 0.1, w * 0.14, h * 0.3, lit(col, -0.3), lw * 0.7);
};
ART['sc-cloud'] = function (c, w, h, o) {
  c.fillStyle = o.color;
  for (const p of [[-0.26, 0.14, 0.24, 0.34], [0.24, 0.14, 0.26, 0.34], [-0.04, -0.12, 0.28, 0.4], [0, 0.22, 0.42, 0.28]]) { el(c, p[0] * w, p[1] * h, p[2] * w, p[3] * h); c.fill(); }
  el(c, -0.08 * w, -0.24 * h, 0.14 * w, 0.12 * h); c.fillStyle = lit(o.color, 0.5); c.fill();
};
ART['sc-sun'] = function (c, w, h, o, t) {
  const r = Math.min(w, h) / 2, col = o.color;
  c.save(); c.rotate(t * 0.2);
  starPath(c, 0, 0, r, r * 0.72, 12, 0); fs(c, lit(col, 0.25));
  c.restore();
  el(c, 0, 0, r * 0.66, r * 0.66); fs(c, col, lit(col, -0.3), 6);
};
ART['sc-moon'] = function (c, w, h, o) {
  const r = Math.min(w, h) / 2;
  el(c, 0, 0, r, r); fs(c, o.color, lit(o.color, -0.35), 6);
  for (const p of [[-0.3, -0.2, 0.18], [0.25, 0.3, 0.14], [0.2, -0.36, 0.1]]) { el(c, p[0] * r * 2, p[1] * r * 2, p[2] * r, p[2] * r); fs(c, lit(o.color, -0.14)); }
};
ART['sc-planet'] = function (c, w, h, o) {
  const r = Math.min(w, h) * 0.36, col = o.color;
  el(c, 0, 0, r, r); fs(c, col, lit(col, -0.55), 6);
  c.save(); el(c, 0, 0, r, r); c.clip();
  c.fillStyle = lit(col, -0.2); c.fillRect(-r, -r * 0.2, r * 2, r * 0.22); c.fillRect(-r, r * 0.3, r * 2, r * 0.14);
  c.fillStyle = lit(col, 0.25); c.fillRect(-r, -r * 0.6, r * 2, r * 0.16);
  c.restore();
  c.save(); c.rotate(-0.35); el(c, 0, 0, w * 0.5, h * 0.11); c.strokeStyle = o.color2; c.lineWidth = 10; c.stroke(); c.restore();
};
ART['sc-mountain'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.55), lw = olw(w, h);
  pg(c, [-w / 2, h / 2, -w * 0.05, -h / 2, w / 2, h / 2]); fs(c, col, ol, lw);
  pg(c, [-w * 0.05, -h / 2, w * 0.12, -h * 0.15, w * 0.02, -h * 0.22, -w * 0.06, -h * 0.1, -w * 0.14, -h * 0.2, -w * 0.22, -h * 0.13]); fs(c, o.color2);
  pg(c, [-w * 0.05, -h / 2, w / 2, h / 2, w * 0.1, h / 2]); fs(c, 'rgba(0,0,0,.14)');
};
ART['sc-house'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h);
  rr(c, -w * 0.4, -h * 0.08, w * 0.8, h * 0.58, 4); fs(c, col, ol, lw);
  pg(c, [-w / 2, -h * 0.06, 0, -h / 2, w / 2, -h * 0.06]); fs(c, o.color2, lit(o.color2, -0.55), lw);
  rr(c, -w * 0.1, h * 0.16, w * 0.2, h * 0.34, 4); fs(c, lit(col, -0.4), ol, lw);
  rr(c, w * 0.16, h * 0.08, w * 0.16, h * 0.16, 3); fs(c, '#ffe9a6', ol, lw);
  rr(c, -w * 0.32, h * 0.08, w * 0.16, h * 0.16, 3); fs(c, '#ffe9a6', ol, lw);
};
ART['sc-lamp'] = function (c, w, h, o, t) {
  const col = o.color, lw = olw(w, h);
  const g = c.createRadialGradient(0, -h * 0.36, 2, 0, -h * 0.36, w * 0.9);
  g.addColorStop(0, alpha(o.color2, 0.5 + Math.sin(t * 9) * 0.04)); g.addColorStop(1, alpha(o.color2, 0));
  el(c, 0, -h * 0.36, w * 0.9, w * 0.9); c.fillStyle = g; c.fill();
  rr(c, -w * 0.07, -h * 0.26, w * 0.14, h * 0.76, 4); fs(c, col, lit(col, -0.6), lw);
  rr(c, -w * 0.26, h / 2 - h * 0.06, w * 0.52, h * 0.06, 4); fs(c, col, lit(col, -0.6), lw);
  rr(c, -w * 0.22, -h * 0.46, w * 0.44, h * 0.2, 6); fs(c, o.color2, lit(col, -0.6), lw);
  pg(c, [-w * 0.3, -h * 0.46, 0, -h / 2, w * 0.3, -h * 0.46]); fs(c, col, lit(col, -0.6), lw);
};
ART['sc-torch'] = function (c, w, h, o, t) {
  const col = o.color, lw = olw(w, h), f = Math.sin(t * 13) * 0.08;
  const g = c.createRadialGradient(0, -h * 0.2, 2, 0, -h * 0.2, w * 1.4);
  g.addColorStop(0, alpha(o.color2, 0.42)); g.addColorStop(1, alpha(o.color2, 0));
  el(c, 0, -h * 0.2, w * 1.4, w * 1.4); c.fillStyle = g; c.fill();
  pg(c, [-w * 0.16, 0, w * 0.16, 0, w * 0.08, h / 2, -w * 0.08, h / 2]); fs(c, col, lit(col, -0.6), lw);
  rr(c, -w * 0.24, -h * 0.04, w * 0.48, h * 0.1, 4); fs(c, lit(col, 0.2), lit(col, -0.6), lw);
  c.beginPath(); c.moveTo(-w * 0.2, -h * 0.04); c.quadraticCurveTo(-w * 0.32, -h * 0.26, w * f, -h * (0.5 + f * 0.3)); c.quadraticCurveTo(w * 0.32, -h * 0.26, w * 0.2, -h * 0.04); c.closePath(); fs(c, o.color2);
  c.beginPath(); c.moveTo(-w * 0.1, -h * 0.04); c.quadraticCurveTo(-w * 0.16, -h * 0.18, w * f * 0.6, -h * 0.3); c.quadraticCurveTo(w * 0.16, -h * 0.18, w * 0.1, -h * 0.04); c.closePath(); fs(c, '#fff3b0');
};
ART['sc-fence'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6), n = Math.max(2, Math.round(w / 50)), pw = w / n;
  rr(c, -w / 2, -h * 0.2, w, h * 0.12, 3); fs(c, lit(col, -0.15), ol, 5);
  rr(c, -w / 2, h * 0.18, w, h * 0.12, 3); fs(c, lit(col, -0.15), ol, 5);
  for (let i = 0; i < n; i++) { const x = -w / 2 + i * pw + pw * 0.2; pg(c, [x, h / 2, x, -h * 0.34, x + pw * 0.3, -h / 2, x + pw * 0.6, -h * 0.34, x + pw * 0.6, h / 2]); fs(c, col, ol, 5); }
};
ART['sc-flower'] = function (c, w, h, o, t) {
  const col = o.color, lw = olw(w, h), sw = Math.sin(t * 2) * 0.06;
  c.save(); c.translate(0, h / 2); c.rotate(sw); c.translate(0, -h / 2);
  line(c, 0, h / 2, 0, -h * 0.12, o.color2, lw * 1.4);
  el(c, w * 0.16, h * 0.2, w * 0.16, h * 0.06); fs(c, o.color2);
  for (let i = 0; i < 5; i++) { const a = i * TAU / 5 - Math.PI / 2; el(c, Math.cos(a) * w * 0.22, -h * 0.24 + Math.sin(a) * w * 0.22, w * 0.17, w * 0.17); fs(c, col, lit(col, -0.55), lw * 0.7); }
  el(c, 0, -h * 0.24, w * 0.14, w * 0.14); fs(c, '#ffd23f', lit('#ffd23f', -0.5), lw * 0.7);
  c.restore();
};
ART['sc-mushroom'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h);
  rr(c, -w * 0.18, -h * 0.05, w * 0.36, h * 0.55, w * 0.12); fs(c, o.color2, lit(o.color2, -0.5), lw);
  c.beginPath(); c.moveTo(-w / 2, h * 0.04); c.bezierCurveTo(-w / 2, -h * 0.66, w / 2, -h * 0.66, w / 2, h * 0.04); c.closePath(); fs(c, col, ol, lw);
  for (const p of [[-0.22, -0.16, 0.09], [0.14, -0.28, 0.11], [0.28, -0.08, 0.06]]) { el(c, p[0] * w, p[1] * h, p[2] * w, p[2] * w); fs(c, '#ffffff'); }
};
ART['sc-crystal'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h);
  for (const p of [[-0.3, 0.1, 0.16, -0.25], [0.28, 0.16, 0.14, 0.22], [0, -0.5, 0.2, 0]]) {
    c.save(); c.translate(p[0] * w, h / 2); c.rotate(p[3]);
    const hh = h * (0.5 - p[1]), ww = w * p[2];
    pg(c, [-ww, 0, -ww, -hh * 0.7, 0, -hh, ww, -hh * 0.7, ww, 0]); fs(c, col, ol, lw);
    pg(c, [-ww, 0, -ww, -hh * 0.7, 0, -hh, 0, 0]); fs(c, lit(col, 0.3));
    c.restore();
  }
  c.save(); c.globalAlpha *= 0.5 + Math.sin(t * 4) * 0.5; starPath(c, w * 0.1, -h * 0.32, w * 0.09, w * 0.03, 4, 0); fs(c, '#ffffff'); c.restore();
};
ART['sc-cactus'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h);
  c.beginPath(); c.moveTo(-w * 0.16, -h * 0.02); c.lineTo(-w * 0.4, -h * 0.02); c.lineTo(-w * 0.4, -h * 0.24); fs(c, null, ol, w * 0.2 + lw * 2); fs(c, null, col, w * 0.2);
  c.beginPath(); c.moveTo(w * 0.16, h * 0.12); c.lineTo(w * 0.4, h * 0.12); c.lineTo(w * 0.4, -h * 0.12); fs(c, null, ol, w * 0.2 + lw * 2); fs(c, null, col, w * 0.2);
  rr(c, -w * 0.17, -h / 2, w * 0.34, h, w * 0.17); fs(c, col, ol, lw);
  for (let i = 0; i < 4; i++) line(c, 0, -h * 0.36 + i * h * 0.2, 0, -h * 0.3 + i * h * 0.2, lit(col, 0.3), lw * 0.7);
  el(c, 0, -h / 2, w * 0.08, w * 0.08); fs(c, o.color2);
};
ART['sc-tuft'] = function (c, w, h, o, t) {
  const col = o.color, sw = Math.sin(t * 2.2) * w * 0.05;
  for (let i = 0; i < 5; i++) {
    const x = -w * 0.4 + i * w * 0.2, tip = (i - 2) * w * 0.1 + sw;
    c.beginPath(); c.moveTo(x - w * 0.08, h / 2); c.quadraticCurveTo(x, 0, x + tip, -h / 2 + Math.abs(i - 2) * h * 0.14); c.quadraticCurveTo(x + w * 0.04, 0, x + w * 0.08, h / 2); c.closePath();
    fs(c, i % 2 ? lit(col, -0.15) : col);
  }
};

/* ---------- plain shapes and text ---------- */
ART['sh-rect'] = function (c, w, h, o) { rr(c, -w / 2, -h / 2, w, h, 0); fs(c, o.color, lit(o.color, -0.55), olw(w, h)); };
ART['sh-round'] = function (c, w, h, o) { rr(c, -w / 2, -h / 2, w, h, Math.min(w, h) * 0.25); fs(c, o.color, lit(o.color, -0.55), olw(w, h)); };
ART['sh-ellipse'] = function (c, w, h, o) { el(c, 0, 0, w / 2, h / 2); fs(c, o.color, lit(o.color, -0.55), olw(w, h)); };
ART['sh-tri'] = function (c, w, h, o) { pg(c, [-w / 2, h / 2, 0, -h / 2, w / 2, h / 2]); fs(c, o.color, lit(o.color, -0.55), olw(w, h)); };
ART['sh-star'] = function (c, w, h, o) { c.save(); c.scale(w / 100, h / 100); starPath(c, 0, 4, 50, 22, 5, 0); c.restore(); fs(c, o.color, lit(o.color, -0.55), olw(w, h)); };
ART['sh-hex'] = function (c, w, h, o) { pg(c, [-w / 2, 0, -w / 4, -h / 2, w / 4, -h / 2, w / 2, 0, w / 4, h / 2, -w / 4, h / 2]); fs(c, o.color, lit(o.color, -0.55), olw(w, h)); };
ART['sh-text'] = function (c, w, h, o) {
  const txt = String(o.text == null ? 'Text' : o.text) || ' ';
  c.font = '700 100px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle';
  const m = Math.max(1, c.measureText(txt).width);
  c.save(); c.scale(Math.min(w / m, h / 100 * 1.25), h / 100 * 1.25);
  c.lineWidth = 14; c.lineJoin = 'round'; c.strokeStyle = o.color2; c.strokeText(txt, 0, 4);
  c.fillStyle = o.color; c.fillText(txt, 0, 4);
  c.restore();
};

/* =====================================================================
   CATALOG: what each library piece is, its starting size and behaviour.
   ===================================================================== */
const CATALOG = [
  { id: 'hero-bot', name: 'Robot', cat: 'Heroes', w: 92, h: 124, role: 'player', color: '#4aa3ff', color2: '#ffd23f' },
  { id: 'hero-fox', name: 'Fox', cat: 'Heroes', w: 92, h: 124, role: 'player', color: '#f08a3c', color2: '#ffffff' },
  { id: 'hero-knight', name: 'Knight', cat: 'Heroes', w: 92, h: 124, role: 'player', color: '#c0392b', color2: '#ffd23f' },
  { id: 'hero-astro', name: 'Astronaut', cat: 'Heroes', w: 92, h: 124, role: 'player', color: '#ff5d5d', color2: '#2b3a67' },
  { id: 'hero-blob', name: 'Blob', cat: 'Heroes', w: 110, h: 100, role: 'player', color: '#7bd66a', color2: '#ffffff' },
  { id: 'hero-ship', name: 'Ship', cat: 'Heroes', w: 150, h: 120, role: 'player', color: '#e9edf2', color2: '#35c3e8' },

  { id: 'en-slime', name: 'Slime', cat: 'Enemies', w: 120, h: 90, role: 'enemy', color: '#b05cd6', color2: '#ffffff', p: { move: 'patrol', speed: 200, stomp: true } },
  { id: 'en-crab', name: 'Crab', cat: 'Enemies', w: 130, h: 90, role: 'enemy', color: '#ef5b4c', color2: '#ffffff', p: { move: 'patrol', speed: 300, stomp: true } },
  { id: 'en-bat', name: 'Bat', cat: 'Enemies', w: 150, h: 100, role: 'enemy', color: '#6b5b95', color2: '#ffffff', p: { move: 'fly', speed: 320, range: 360, stomp: true } },
  { id: 'en-drone', name: 'Drone', cat: 'Enemies', w: 140, h: 100, role: 'enemy', color: '#8f98a3', color2: '#ff4d4d', p: { move: 'fly', speed: 380, range: 480, stomp: true } },
  { id: 'en-ghost', name: 'Ghost', cat: 'Enemies', w: 110, h: 130, role: 'enemy', color: '#eef3ff', color2: '#ffffff', p: { move: 'chase', speed: 260, stomp: false } },
  { id: 'en-spiky', name: 'Spike ball', cat: 'Enemies', w: 120, h: 120, role: 'enemy', color: '#e0564a', color2: '#ffffff', p: { move: 'still', speed: 0, stomp: false } },

  { id: 't-grass', name: 'Grass', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#9b6a44', color2: '#5fc45a' },
  { id: 't-stone', name: 'Stone', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#8c939c', color2: '#6b727b' },
  { id: 't-brick', name: 'Brick', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#b5553c', color2: '#6e2f22' },
  { id: 't-sand', name: 'Sand', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#e3bd76', color2: '#c99a55' },
  { id: 't-snow', name: 'Snow', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#7fa9d6', color2: '#ffffff' },
  { id: 't-wood', name: 'Wood', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#b98450', color2: '#8a5a30' },
  { id: 't-metal', name: 'Metal', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#7d8a99', color2: '#f2b233' },
  { id: 't-crate', name: 'Crate', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#c99857', color2: '#a87639' },
  { id: 't-cloud', name: 'Cloud step', cat: 'Ground', w: 360, h: 70, role: 'platform', tile: 1, color: '#ffffff', color2: '#cfe6ff' },
  { id: 't-plank', name: 'Bridge', cat: 'Ground', w: 360, h: 40, role: 'platform', tile: 1, color: '#b98450', color2: '#6e4a2a' },

  { id: 'it-coin', name: 'Coin', cat: 'Pick-ups', w: 70, h: 70, role: 'coin', color: '#ffc93c', color2: '#ffffff', p: { points: 10 } },
  { id: 'it-gem', name: 'Gem', cat: 'Pick-ups', w: 76, h: 76, role: 'coin', color: '#35c3e8', color2: '#ffffff', p: { points: 50 } },
  { id: 'it-star', name: 'Star', cat: 'Pick-ups', w: 96, h: 96, role: 'coin', color: '#ffd23f', color2: '#ffffff', p: { points: 100 } },
  { id: 'it-heart', name: 'Heart', cat: 'Pick-ups', w: 80, h: 76, role: 'life', color: '#ff4d6d', color2: '#ffffff' },
  { id: 'it-key', name: 'Key', cat: 'Pick-ups', w: 60, h: 100, role: 'key', color: '#ffc93c', color2: '#ffffff' },

  { id: 'lv-flag', name: 'Finish flag', cat: 'Level', w: 160, h: 300, role: 'goal', color: '#e5372b', color2: '#ffffff', p: { needAll: false } },
  { id: 'lv-portal', name: 'Portal', cat: 'Level', w: 170, h: 250, role: 'goal', color: '#8e5cf7', color2: '#35c3e8', p: { needAll: false } },
  { id: 'lv-check', name: 'Checkpoint', cat: 'Level', w: 110, h: 220, role: 'checkpoint', color: '#8f98a3', color2: '#57c27a' },
  { id: 'lv-door', name: 'Locked door', cat: 'Level', w: 130, h: 240, role: 'door', color: '#8a5a30', color2: '#ffc93c' },
  { id: 'lv-spring', name: 'Spring', cat: 'Level', w: 120, h: 70, role: 'spring', color: '#e5372b', color2: '#ffffff', p: { power: 1.7 } },
  { id: 'lv-spikes', name: 'Spikes', cat: 'Level', w: 120, h: 60, role: 'hazard', tile: 1, color: '#c9d1d9', color2: '#ffffff' },
  { id: 'lv-saw', name: 'Saw blade', cat: 'Level', w: 150, h: 150, role: 'hazard', color: '#c9d1d9', color2: '#e5372b' },
  { id: 'lv-lava', name: 'Lava', cat: 'Level', w: 240, h: 120, role: 'hazard', tile: 1, color: '#e0451f', color2: '#ffb13b' },
  { id: 'lv-water', name: 'Water', cat: 'Level', w: 240, h: 120, role: 'none', tile: 1, color: '#2f8fd6', color2: '#bfe6ff' },
  { id: 'lv-sign', name: 'Sign', cat: 'Level', w: 120, h: 130, role: 'sign', color: '#c99857', color2: '#ffffff', p: { text: 'Hello!' } },

  { id: 'sc-tree', name: 'Tree', cat: 'Scenery', w: 280, h: 360, role: 'none', color: '#4fae56', color2: '#8a5a30' },
  { id: 'sc-pine', name: 'Pine', cat: 'Scenery', w: 220, h: 380, role: 'none', color: '#2f8a57', color2: '#7a4f2b' },
  { id: 'sc-bush', name: 'Bush', cat: 'Scenery', w: 220, h: 110, role: 'none', color: '#4fae56', color2: '#ff6b8b' },
  { id: 'sc-tuft', name: 'Grass tuft', cat: 'Scenery', w: 90, h: 60, role: 'none', color: '#5fc45a', color2: '#ffffff' },
  { id: 'sc-flower', name: 'Flower', cat: 'Scenery', w: 70, h: 120, role: 'none', color: '#ff6b8b', color2: '#3f9e4a' },
  { id: 'sc-mushroom', name: 'Mushroom', cat: 'Scenery', w: 100, h: 100, role: 'none', color: '#e5372b', color2: '#f3e6cf' },
  { id: 'sc-cactus', name: 'Cactus', cat: 'Scenery', w: 150, h: 240, role: 'none', color: '#3f9e6a', color2: '#ff6b8b' },
  { id: 'sc-rock', name: 'Rock', cat: 'Scenery', w: 180, h: 120, role: 'none', color: '#8c939c', color2: '#ffffff' },
  { id: 'sc-crystal', name: 'Crystal', cat: 'Scenery', w: 160, h: 180, role: 'none', color: '#8e5cf7', color2: '#ffffff' },
  { id: 'sc-mountain', name: 'Mountain', cat: 'Scenery', w: 900, h: 600, role: 'none', color: '#7d8fb3', color2: '#ffffff' },
  { id: 'sc-house', name: 'House', cat: 'Scenery', w: 360, h: 340, role: 'none', color: '#e9c46a', color2: '#b5553c' },
  { id: 'sc-fence', name: 'Fence', cat: 'Scenery', w: 300, h: 100, role: 'none', tile: 1, color: '#e8d8b8', color2: '#ffffff' },
  { id: 'sc-lamp', name: 'Street lamp', cat: 'Scenery', w: 90, h: 320, role: 'none', color: '#3b4450', color2: '#ffe08a' },
  { id: 'sc-torch', name: 'Torch', cat: 'Scenery', w: 70, h: 130, role: 'none', color: '#8a5a30', color2: '#ff8a3c' },
  { id: 'sc-cloud', name: 'Cloud', cat: 'Scenery', w: 360, h: 160, role: 'none', color: '#ffffff', color2: '#ffffff' },
  { id: 'sc-sun', name: 'Sun', cat: 'Scenery', w: 300, h: 300, role: 'none', color: '#ffd23f', color2: '#ffffff' },
  { id: 'sc-moon', name: 'Moon', cat: 'Scenery', w: 240, h: 240, role: 'none', color: '#f3efd9', color2: '#ffffff' },
  { id: 'sc-planet', name: 'Planet', cat: 'Scenery', w: 420, h: 300, role: 'none', color: '#e58f5b', color2: '#f3e6cf' },

  { id: 'sh-rect', name: 'Rectangle', cat: 'Shapes', w: 240, h: 120, role: 'none', color: '#f2b233', color2: '#ffffff' },
  { id: 'sh-round', name: 'Rounded box', cat: 'Shapes', w: 240, h: 120, role: 'none', color: '#35c3e8', color2: '#ffffff' },
  { id: 'sh-ellipse', name: 'Ellipse', cat: 'Shapes', w: 160, h: 160, role: 'none', color: '#57c27a', color2: '#ffffff' },
  { id: 'sh-tri', name: 'Triangle', cat: 'Shapes', w: 160, h: 140, role: 'none', color: '#ef5b4c', color2: '#ffffff' },
  { id: 'sh-star', name: 'Star shape', cat: 'Shapes', w: 160, h: 160, role: 'none', color: '#ffd23f', color2: '#ffffff' },
  { id: 'sh-hex', name: 'Hexagon', cat: 'Shapes', w: 170, h: 150, role: 'none', color: '#8e5cf7', color2: '#ffffff' },
  { id: 'sh-text', name: 'Text', cat: 'Shapes', w: 520, h: 120, role: 'none', color: '#ffffff', color2: '#1b1d2a', text: 'Your text' }
];
const CAT_BY_ID = {};
for (const a of CATALOG) CAT_BY_ID[a.id] = a;

/* Behaviours an object can have, and the settings each one adds. */
const ROLES = {
  none: { name: 'Decoration', help: 'Just for looks. Nothing touches it.' },
  player: { name: 'Player', help: 'The character you control.', p: { speed: 840, jump: 3.2, doubleJump: false, shoot: false } },
  solid: { name: 'Solid ground', help: 'Blocks the player and enemies.' },
  platform: { name: 'One-way step', help: 'Jump up through it, land on top.' },
  coin: { name: 'Collectible', help: 'Adds points when touched.', p: { points: 10 } },
  life: { name: 'Extra heart', help: 'Gives back one heart.' },
  key: { name: 'Key', help: 'Opens one locked door.' },
  door: { name: 'Locked door', help: 'Solid until the player brings a key.' },
  enemy: { name: 'Enemy', help: 'Hurts the player on touch.', p: { move: 'patrol', speed: 240, range: 0, stomp: true } },
  hazard: { name: 'Hazard', help: 'Hurts the player on touch. Never moves on its own.' },
  goal: { name: 'Finish', help: 'Touch it to finish the level.', p: { needAll: false } },
  spring: { name: 'Spring', help: 'Bounces the player up.', p: { power: 1.7 } },
  checkpoint: { name: 'Checkpoint', help: 'The player restarts here after a fall.' },
  sign: { name: 'Sign', help: 'Shows a message when the player is near.', p: { text: 'Hello!' } }
};

/* imported pictures: stored inside the project, or as files in an assets/ folder in a web app export */
const IMG_SRC = /^(data:image\/(png|jpeg|webp|gif);base64,|assets\/[A-Za-z0-9._-]+\.(png|jpg|jpeg|webp|gif)$)/;
const _imgs = new Map(), LASTP = { p: null };           // LASTP: the project in hand, for pictures inside other pictures
function getImage(project, key) {
  let im = _imgs.get(key);
  if (im) return im;
  const a = project && project.assets && project.assets[key];
  if (!a || typeof a.src !== 'string' || !IMG_SRC.test(a.src)) return null;
  im = new Image(); im.src = a.src; _imgs.set(key, im);
  return im;
}

/* Resolves once every imported picture is ready to draw (used before making stills and icons). */
function preload(project) {
  const waits = [];
  for (const k of Object.keys((project && project.assets) || {})) {
    const im = getImage(project, k);
    if (im && !im.complete) waits.push(new Promise(function (res) { im.addEventListener('load', res, { once: true }); im.addEventListener('error', res, { once: true }); }));
  }
  return Promise.all(waits);
}

/* Which frame of a sheet to show: standing, walking, going up, coming down, hurt or acting. */
function toyFrame(f, t, s) {
  const at = function (k, u) { const a = f[k] || f.idle; if (a[2]) u = t * a[2]; return a[0] + Math.floor((u - Math.floor(u)) * a[1]) % a[1]; };
  if (!s) return at('idle', t * 0.7);
  if (f.on && (s.on || s.open)) return at('on', t);
  if (s.hurt) return at('hit', t * 2);
  if (s.act) return at('act', t * 2);
  if (s.mv) return at('walk', t * 1.5);
  if (s.grounded === false && s.vy != null) return at(s.vy < 0 ? 'jump' : 'fall', t * 2);
  if (Math.abs(s.vx || 0) > 40 || Math.abs(s.vy || 0) > 40) return at('walk', s.walk ? s.walk / TAU : t * 1.5);
  return at('idle', t * 0.7);
}
/* Draw one object, bare. The context must already be in world units. */
function drawObject0(c, o, t, s, project) {
  const x = s && s.dx != null ? s.dx : o.x, y = s && s.dy != null ? s.dy : o.y;
  c.save();
  c.translate(x, y);
  const rot = (o.rot || 0) + (s && s.spin ? s.spin : 0);
  if (rot) c.rotate(rot * Math.PI / 180);
  const face = s && s.facing ? s.facing : 1;
  if ((o.flip ? -1 : 1) * face < 0) c.scale(-1, 1);
  if (s && s.aim != null) c.rotate(s.aim);
  if (s && s.sy != null) { c.translate(0, o.h / 2); c.scale(1, s.sy); c.translate(0, -o.h / 2); }
  let op = o.op == null ? 1 : o.op;
  if (s && s.blink) op *= 0.45;
  if (op < 1) c.globalAlpha *= op;
  if (o.a && o.a.indexOf('img:') === 0) {
    const im = getImage(project, o.a.slice(4));
    const toy = project && project.assets && (project.assets[o.a.slice(4)] || {}).fr;
    if (im && im.complete && im.naturalWidth && toy) {       // a picture sheet: the frame that fits what it is doing. b is the body inside a frame, and it fills the piece's box.
      const n = s && s._f ? s._f - 1 : toyFrame(toy, t, s), b = toy.b, kx = o.w / (b[2] - b[0]), ky = o.h / (b[3] - b[1]);
      c.drawImage(im, (n % toy.c) * toy.w, Math.floor(n / toy.c) * toy.h, toy.w, toy.h, -o.w / 2 - b[0] * kx, -o.h / 2 - b[1] * ky, toy.w * kx, toy.h * ky);
    } else if (im && im.complete && im.naturalWidth && o.rep > 0) {                  // the picture repeats, each time as tall as o.rep
      const k = o.rep / im.naturalHeight, tw = im.naturalWidth * k, th = o.rep; c.beginPath(); c.rect(-o.w / 2, -o.h / 2, o.w, o.h); c.clip(); for (let yy = -o.h / 2; yy < o.h / 2; yy += th) for (let xx = -o.w / 2; xx < o.w / 2; xx += tw) c.drawImage(im, xx, yy, tw + 0.5, th + 0.5);
    } else if (im && im.complete && im.naturalWidth) c.drawImage(im, -o.w / 2, -o.h / 2, o.w, o.h);
    else { c.fillStyle = '#555a61'; c.fillRect(-o.w / 2, -o.h / 2, o.w, o.h); }
  } else {
    const fn = ART[o.a] || ART['sh-rect'];
    if (o.jn) drawJoined(c, fn, o, t, s); else fn(c, o.w, o.h, o, t, s || null);
  }
  c.restore();
}

/* =====================================================================
   BACKDROPS: gradient sky plus parallax layers, all vector.
   ===================================================================== */
const BACKDROPS = [
  { id: 'day', name: 'Day sky', top: '#4aa8f0', bottom: '#cfeeff' },
  { id: 'sunset', name: 'Sunset', top: '#2b2a5e', bottom: '#ff9a62' },
  { id: 'night', name: 'Night', top: '#080c26', bottom: '#27336b' },
  { id: 'forest', name: 'Forest', top: '#5cc8a0', bottom: '#dff7df' },
  { id: 'desert', name: 'Desert', top: '#f7a94b', bottom: '#ffe9b8' },
  { id: 'snow', name: 'Snowfield', top: '#8fb6e6', bottom: '#eef6ff' },
  { id: 'cave', name: 'Cave', top: '#17110d', bottom: '#3a2c22' },
  { id: 'space', name: 'Deep space', top: '#04050d', bottom: '#1a1033' },
  { id: 'lab', name: 'Lab grid', top: '#18222e', bottom: '#2f4050' },
  { id: 'plain', name: 'Plain colours', top: '#20232a', bottom: '#3a3f4a' }
];
const BG_BY_ID = {}, BG_DRAW = {};
for (const b of BACKDROPS) BG_BY_ID[b.id] = b;

function ridge(c, off, base, amp, f1, f2, col, sharp) {
  c.beginPath(); c.moveTo(0, VH);
  for (let x = 0; x <= VW + 60; x += 60) {
    const wx = x + off;
    let n = Math.sin(wx * f1) * 0.6 + Math.sin(wx * f2 + 1.7) * 0.4;
    if (sharp) n = 1 - Math.abs(n) * 2;
    c.lineTo(x, base - n * amp);
  }
  c.lineTo(VW, VH); c.closePath(); c.fillStyle = col; c.fill();
}
function starfield(c, off, n, seed, t, col) {
  c.fillStyle = col;
  for (let i = 0; i < n; i++) {
    const x = ((hash(i, seed) * VW - off) % VW + VW) % VW, y = hash(seed, i) * VH * 0.92;
    const r = 2 + hash(i, seed + 7) * 5, tw = 0.6 + Math.sin(t * (1 + hash(i, 5) * 2) + i) * 0.4;
    c.globalAlpha = tw; c.fillRect(x - r / 2, y - r / 2, r, r);
  }
  c.globalAlpha = 1;
}
function skyClouds(c, off, t, col, y0) {
  c.fillStyle = col;
  for (let i = 0; i < 7; i++) {
    const span = VW + 800, x = ((i * 640 + hash(i, 11) * 300 - off - t * (8 + i * 2)) % span + span) % span - 400;
    const y = y0 + hash(i, 12) * 520, k = 0.7 + hash(i, 13) * 0.8;
    el(c, x, y, 190 * k, 50 * k); c.fill(); el(c, x - 70 * k, y - 30 * k, 90 * k, 56 * k); c.fill(); el(c, x + 60 * k, y - 44 * k, 110 * k, 70 * k); c.fill();
  }
}
/* Fills the whole 3840 x 2160 view. camX / camY give the parallax. */
function drawBackdrop(c, scene, camX, camY, t, flat, layer) {
  /* flat = the editor's view: every layer is pinned to the world so screens join up */
  const px = layer || (k => flat ? camX : camX * k);     // layer: exports use it to draw each drifting layer by itself
  const bg = BG_BY_ID[scene.bg] || BG_BY_ID.day;
  const top = scene.bg === 'plain' && scene.bgTop ? scene.bgTop : bg.top;
  const bot = scene.bg === 'plain' && scene.bgBottom ? scene.bgBottom : bg.bottom;
  const g = c.createLinearGradient(0, 0, 0, VH);
  g.addColorStop(0, top); g.addColorStop(1, bot);
  c.fillStyle = g; c.fillRect(0, 0, VW, VH);
  if (scene.layers && scene.layers.length) { if (!layer) drawLayers(c, scene, camX, camY, flat); return; }
  const id = bg.id, vy = flat ? 0 : -camY * 0.06;
  if (BG_DRAW[id]) { BG_DRAW[id](c, px, vy, t); return; }
  if (id === 'day') {
    el(c, 3000, 420, 170, 170); c.fillStyle = '#fff6c2'; c.fill(); el(c, 3000, 420, 240, 240); c.fillStyle = 'rgba(255,246,194,.3)'; c.fill();
    skyClouds(c, px(0.08), t, 'rgba(255,255,255,.85)', 220);
    ridge(c, px(0.15), 1500 + vy, 260, 0.0011, 0.0027, '#a9dcb3');
    ridge(c, px(0.3) + 900, 1780 + vy, 200, 0.0016, 0.0041, '#7fc98a');
  } else if (id === 'sunset') {
    el(c, 2700, 1500, 300, 300); c.fillStyle = '#ffd27a'; c.fill();
    skyClouds(c, px(0.08), t, 'rgba(255,190,150,.5)', 300);
    ridge(c, px(0.15), 1560 + vy, 420, 0.0012, 0.0031, '#6a4576', true);
    ridge(c, px(0.3) + 500, 1820 + vy, 220, 0.0017, 0.0043, '#3b2a4f');
  } else if (id === 'night') {
    starfield(c, px(0.03), 140, 3, t, '#ffffff');
    el(c, 760, 420, 150, 150); c.fillStyle = '#f3efd9'; c.fill(); el(c, 820, 380, 130, 130); c.fillStyle = '#0d1333'; c.fill();
    ridge(c, px(0.15), 1600 + vy, 300, 0.0012, 0.0029, '#1b2757');
    ridge(c, px(0.3) + 700, 1840 + vy, 200, 0.0018, 0.004, '#121a3f');
  } else if (id === 'forest') {
    skyClouds(c, px(0.06), t, 'rgba(255,255,255,.6)', 180);
    for (let L = 0; L < 2; L++) {
      const par = 0.14 + L * 0.16, off = px(par), sp = 230 - L * 40, col = L ? '#3f9e6a' : '#7fcfa0';
      c.fillStyle = col;
      const first = Math.floor(off / sp) - 1;
      for (let i = first; i < first + VW / sp + 3; i++) {
        const x = i * sp - off, hh = 520 + hash(i, 20 + L) * 420 + L * 120, base = VH + vy;
        pg(c, [x, base - hh, x + sp * 0.62, base, x - sp * 0.62, base]); c.fill();
      }
    }
  } else if (id === 'desert') {
    el(c, 900, 460, 200, 200); c.fillStyle = '#fff3c4'; c.fill();
    ridge(c, px(0.12), 1560 + vy, 260, 0.0008, 0.0019, '#eab86a');
    ridge(c, px(0.26) + 1200, 1820 + vy, 180, 0.0011, 0.0026, '#d89a4c');
  } else if (id === 'snow') {
    ridge(c, px(0.12), 1380 + vy, 520, 0.0011, 0.0027, '#c9dcf3', true);
    ridge(c, px(0.26) + 800, 1800 + vy, 220, 0.0013, 0.0031, '#ffffff');
    c.fillStyle = 'rgba(255,255,255,.85)';
    for (let i = 0; i < 90; i++) {
      const x = ((hash(i, 30) * VW + Math.sin(t + i) * 60 - px(0.4)) % VW + VW) % VW, y = (hash(30, i) * VH + t * (160 + hash(i, 31) * 200)) % VH, r = 5 + hash(i, 32) * 8;
      c.fillRect(x, y, r, r);
    }
  } else if (id === 'cave') {
    for (let L = 0; L < 2; L++) {
      const par = 0.12 + L * 0.16, off = px(par), sp = 300, col = L ? '#2a1f18' : '#231a14';
      c.fillStyle = col;
      const first = Math.floor(off / sp) - 1;
      for (let i = first; i < first + VW / sp + 3; i++) {
        const x = i * sp - off, hh = 260 + hash(i, 40 + L) * 620;
        pg(c, [x - 150, 0, x + 150, 0, x + hash(i, 41) * 60 - 30, hh]); c.fill();
        const h2 = 200 + hash(i, 42 + L) * 520;
        pg(c, [x + 10, VH, x + 310, VH, x + 160, VH - h2]); c.fill();
      }
    }
  } else if (id === 'space') {
    starfield(c, px(0.02), 160, 5, t, '#ffffff'); starfield(c, px(0.06), 60, 9, t, '#9fd0ff');
    const n = c.createRadialGradient(2700, 700, 40, 2700, 700, 1100);
    n.addColorStop(0, 'rgba(142,92,247,.34)'); n.addColorStop(1, 'rgba(142,92,247,0)');
    c.fillStyle = n; c.fillRect(0, 0, VW, VH);
    const plx = 620 - px(0.04);
    el(c, plx, 1500, 300, 300); c.fillStyle = '#3a4f8f'; c.fill(); el(c, plx - 70, 1440, 300, 300); c.fillStyle = 'rgba(255,255,255,.06)'; c.fill();
  } else if (id === 'lab') {
    const off = px(0.5) % 240, oy = (flat ? camY : camY * 0.5) % 240;
    c.strokeStyle = 'rgba(160,200,230,.12)'; c.lineWidth = 4; c.beginPath();
    for (let x = -off; x < VW; x += 240) { c.moveTo(x, 0); c.lineTo(x, VH); }
    for (let y = -oy; y < VH; y += 240) { c.moveTo(0, y); c.lineTo(VW, y); }
    c.stroke();
    c.strokeStyle = 'rgba(160,200,230,.05)'; c.lineWidth = 2; c.beginPath();
    for (let x = -off - 120; x < VW; x += 240) { c.moveTo(x, 0); c.lineTo(x, VH); }
    for (let y = -oy - 120; y < VH; y += 240) { c.moveTo(0, y); c.lineTo(VW, y); }
    c.stroke();
  }
}
