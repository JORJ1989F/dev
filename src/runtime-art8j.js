/* =====================================================================
   WHAT ANY PIECE CAN WEAR: ground that joins without a seam, a picture that
   repeats, snow on top, a glow. And the light of a whole level.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
/* Which parts of a ground piece touch more of the same ground: jn = [how far down the left side is free, the same on the right, 1 when more lies on top]. Kept on the piece, worked out again when it changes. */
function joinUp(list) {
  const G2 = []; for (const o of list) { if (o.jn) delete o.jn; const d = CAT_BY_ID[o.a]; if (d && d.tile && o.role === 'solid' && !o.rot && !o.m && !(o.p && (o.p.seam || o.p.on > 0 || o.p.hidden)) && (o.op == null || o.op === 1) && (o.depth == null || o.depth === 1)) G2.push(o); }
  if (G2.length < 2 || G2.length > 4000) return; const L = new Map(), key = v => Math.round(v / 8), put = (k, o) => { const q = L.get(k); if (q) q.push(o); else L.set(k, [o]); }; for (const o of G2) { put('l' + key(o.x - o.w / 2), o); put('r' + key(o.x + o.w / 2), o); put('b' + key(o.y + o.h / 2), o); }
  const near = (k, v) => { const c = key(v); return (L.get(k + (c - 1)) || []).concat(L.get(k + c) || [], L.get(k + (c + 1)) || []); }, same = (a, b) => a !== b && a.a === b.a && a.color === b.color && a.color2 === b.color2 && (a.p || {}).tx === (b.p || {}).tx, E = 5;
  for (const o of G2) {
    const t = o.y - o.h / 2, b = o.y + o.h / 2, l = o.x - o.w / 2, r = o.x + o.w / 2, side = (k, v, edge) => { let f = o.h; for (const q of near(k, v)) if (same(o, q) && Math.abs(edge(q) - v) < E && q.y + q.h / 2 >= b - E && q.y - q.h / 2 < b) f = Math.min(f, Math.max(0, q.y - q.h / 2 - t)); return f; };
    const fl = side('r', l, q => q.x + q.w / 2), fr = side('l', r, q => q.x - q.w / 2), up = near('b', t).some(q => same(o, q) && Math.abs(q.y + q.h / 2 - t) < E && q.x - q.w / 2 <= l + E && q.x + q.w / 2 >= r - E) ? 1 : 0;
    if (fl < o.h || fr < o.h || up) o.jn = [Math.round(fl), Math.round(fr), up];
  }
}
function drawJoined(c, fn, o, t, s) {                // drawn once for each strip with the same free sides, a little wider where it joins
  const X = 90, [fl, fr, up] = o.jn, w = o.w, hh = o.h, cuts = [0, fl, fr, hh].filter((v, i, a) => a.indexOf(v) === i && v >= 0 && v <= hh).sort((a, b) => a - b);
  for (let i = 0; i < cuts.length - 1; i++) { const y0 = cuts[i], y1 = cuts[i + 1]; if (y1 - y0 < 1) continue; const L = y0 >= fl ? X : 0, R = y0 >= fr ? X : 0, U = up ? X : 0; c.save(); c.beginPath(); c.rect(-w / 2 - (L ? 0 : 40), -hh / 2 + y0 - (i || up ? 0 : 90), w + (L ? 0 : 40) + (R ? 0.6 : 40), y1 - y0 + (i || up ? 0 : 90) + (i === cuts.length - 2 ? 60 : 0.6)); c.clip(); c.translate((R - L) / 2, -U / 2); const q = L || R || U ? Object.assign({}, o, { w: w + L + R, h: hh + U, x: o.x + (R - L) / 2, y: o.y - U / 2 }) : o; fn(c, q.w, q.h, q, t, s || null); c.restore(); }
}
/* A picture of the bare piece, no bigger than it needs to be, for the snow on top of it. */
const _snow = new Map();
function snowCap(o, project, n, deep) {
  const k = o.a + '|' + Math.round(o.w / 8) + '|' + Math.round(o.h / 8) + '|' + o.color + '|' + o.color2 + '|' + n + '|' + Math.round(deep * 20) + '|' + (o.jn || '') + '|' + (o.p && (o.p.hs || o.p.shape || '') || ''); let q = _snow.get(k); if (q) return q;
  const im = o.a.indexOf('img:') === 0 ? getImage(project, o.a.slice(4)) : 1; if (!im || (im !== 1 && !(im.complete && im.naturalWidth))) return null;
  const pad = 60, K = Math.min(1, 700 / Math.max(o.w, o.h)), W = Math.max(2, Math.ceil((o.w + pad * 2) * K)), H = Math.max(2, Math.ceil((o.h + pad * 2) * K)), mk = () => { const v = document.createElement('canvas'); v.width = W; v.height = H; return v; }, A = mk(), a = A.getContext('2d');
  a.scale(K, K); a.translate(o.w / 2 + pad, o.h / 2 + pad); const bare = Object.assign({}, o, { x: 0, y: 0, snow: 0, glow: 0, op: 1, rot: 0, flip: false }); drawObject0(a, bare, 0, n ? { _f: n } : null, project);
  const d = Math.max(6, Math.min(o.h * 0.5, (14 + 60 * deep) * Math.min(1, Math.max(0.35, Math.min(o.w, o.h) / 400)))) * K, B = mk(), b = B.getContext('2d'); b.drawImage(A, 0, 0); b.globalCompositeOperation = 'destination-out'; for (const u of [1, 0.8]) b.drawImage(A, 0, d * u); b.globalCompositeOperation = 'source-in'; const g = b.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#ffffff'); g.addColorStop(1, '#dcebfb'); b.fillStyle = g; b.fillRect(0, 0, W, H);
  const C = mk(), e = C.getContext('2d'); e.globalAlpha = 0.5; e.filter = 'brightness(0.75)'; e.drawImage(B, 0, d * 0.16); e.filter = 'none'; e.globalAlpha = 1; for (const u of [0, -0.12, -0.24, -0.34]) e.drawImage(B, 0, d * u); q = { im: C, w: o.w + pad * 2, h: o.h + pad * 2 }; if (_snow.size > 400) _snow.clear(); _snow.set(k, q); return q;
}
const _halo = new Map();
function haloPic(col) { let g = _halo.get(col); if (g) return g; g = document.createElement('canvas'); g.width = g.height = 128; const c = g.getContext('2d'), q = c.createRadialGradient(64, 64, 2, 64, 64, 64); q.addColorStop(0, col); q.addColorStop(0.4, col + '88'); q.addColorStop(1, col + '00'); c.fillStyle = q; c.fillRect(0, 0, 128, 128); _halo.set(col, g); return g; }
/* Draw one object with everything it wears. */
function drawObject(c, o, t, s, project) {
  const x = s && s.dx != null ? s.dx : o.x, y = s && s.dy != null ? s.dy : o.y;
  if (o.glow > 0) { const R = (Math.max(o.w, o.h) * 0.5 + 130) * (0.8 + o.glow * 0.5), a = c.globalAlpha; c.save(); c.globalCompositeOperation = 'lighter'; c.globalAlpha = a * (o.op == null ? 1 : o.op) * Math.min(1, 0.35 + o.glow * 0.5) * (0.92 + Math.sin(t * 3 + o.x) * 0.08); c.drawImage(haloPic(o.gc || '#ffd98a'), x - R, y - R, R * 2, R * 2); c.restore(); }
  drawObject0(c, o, t, s, project);
  if (o.snow > 0) {
    let n = 0; if (o.a.indexOf('img:') === 0) { const f = project && project.assets && (project.assets[o.a.slice(4)] || {}).fr; if (f) n = toyFrame(f, t, s) + 1; } const q = snowCap(o, project, n, o.snow); if (!q) return;
    c.save(); c.translate(x, y); const rot = (o.rot || 0) + (s && s.spin ? s.spin : 0); if (rot) c.rotate(rot * Math.PI / 180); if ((o.flip ? -1 : 1) * (s && s.facing ? s.facing : 1) < 0) c.scale(-1, 1); if (s && s.sy != null) { c.translate(0, o.h / 2); c.scale(1, s.sy); c.translate(0, -o.h / 2); } const op = (o.op == null ? 1 : o.op) * (s && s.blink ? 0.45 : 1); if (op < 1) c.globalAlpha *= op; c.drawImage(q.im, -q.w / 2, -q.h / 2, q.w, q.h); c.restore();
  }
}
/* ---------- the light of a level: one switch ---------- */
const LIGHTING = { none: { name: 'As drawn' }, dawn: { name: 'Dawn', top: '#c9b6e6', bottom: '#ffc9a3' }, morning: { name: 'Early morning', top: '#dbe9ff', bottom: '#fff0cc' }, golden: { name: 'Golden afternoon', top: '#ffdf9e', bottom: '#ffb765' }, dusk: { name: 'Dusk', top: '#8f7fc4', bottom: '#f5976f' }, night: { name: 'Night', top: '#5564a6', bottom: '#7280ba', lamps: 1 }, moon: { name: 'Moonlight', top: '#6f86cf', bottom: '#8da3de', lamps: 0.7 }, deepnight: { name: 'Deep night', top: '#2d3a74', bottom: '#3d4984', lamps: 1 }, storm: { name: 'Storm coming', top: '#6b7586', bottom: '#98a0a8', lamps: 0.3 }, fire: { name: 'Firelight', top: '#7a3b2a', bottom: '#ff8a4a', lamps: 0.8 }, under: { name: 'Under water', top: '#4fb0d8', bottom: '#1f5f9a' }, spooky: { name: 'Spooky green', top: '#3f6a56', bottom: '#5f8f5a', lamps: 0.7 } };
function lightOver(c, kind, x, y, w, h) {
  const L = LIGHTING[kind]; if (!L || !L.top) return; x = x || 0; y = y || 0; w = w || VW; h = h || VH; c.save(); c.globalCompositeOperation = 'multiply'; const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, L.top); g.addColorStop(1, L.bottom); c.fillStyle = g; c.fillRect(x, y, w, h); c.restore();
}
/* lamps, fires and glowing pieces shine through the dark: for the editor and for stills. The game has its own. */
function lampsOver(c, scene, t) {
  const L = LIGHTING[scene.light]; if (!L || !L.lamps) return; c.save(); c.globalCompositeOperation = 'lighter';
  for (const o of scene.objects) { const on = o.glow > 0 || LIGHTS[o.a]; if (!on || o.hid) continue; const R = o.glow > 0 ? Math.max(o.w, o.h) * 0.6 + 260 * (0.5 + o.glow) : LIGHTS[o.a] === 2 ? 520 : Math.max(o.w, o.h) * 0.9; c.globalAlpha = Math.min(0.8, 0.5 * L.lamps) * (0.9 + Math.sin(t * 3 + o.x) * 0.1); c.drawImage(haloPic(o.gc || (LIGHTS[o.a] ? '#ffcf7a' : o.color2)), o.x - R, o.y - R, R * 2, R * 2); } c.restore();
}
