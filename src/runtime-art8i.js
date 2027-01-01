/* =====================================================================
   GROUND WITH SLOPES, GROUND DRAWN WITH A PICTURE, AND PICTURE LAYERS
   BEHIND A LEVEL. Produced by Jack Orville Rose Jr.
   ===================================================================== */
ROLES.hill = { name: 'Ground with slopes', help: 'Solid ground whose top goes up and down. The hero walks over it.', p: { surface: 'normal' } };
/* The line of the ground: heights below the top of the box, from left to right, in pixels. Either written out in p.hs, or made from a shape. */
function hillLine(p, w, h) {
  if (typeof p.hs === 'string' && p.hs) { const L = p.hs.split(',').map(Number).map(v => isFinite(v) ? v : 0); if (L.length > 1) return L; if (L.length) return [L[0], L[0]]; }
  const n = Math.max(2, Math.min(240, Math.round(w / 40))), r = Math.min(p.rise > 0 ? +p.rise : h * 0.5, h - 20), L = [], s = p.shape || 'hill', ease = u => u * u * (3 - 2 * u);
  for (let i = 0; i <= n; i++) { const u = i / n; L.push(Math.round(r * (s === 'up' ? 1 - ease(u) : s === 'down' ? ease(u) : s === 'ramp' ? 1 - u : s === 'ramp2' ? u : s === 'dip' ? Math.pow(Math.sin(u * Math.PI), 2) : s === 'waves' ? 0.5 - 0.5 * Math.cos(u * Math.PI * 2 * Math.max(1, Math.round(w / 1400))) : s === 'flat' ? 0 : 1 - Math.pow(Math.sin(u * Math.PI), 2)))); }
  return L;
}
const _hl = new WeakMap();
function hillOf(o) { const p = o.p || {}, k = (p.hs || '') + '|' + (p.shape || '') + '|' + (p.rise || 0) + '|' + o.w + '|' + o.h; let q = _hl.get(o); if (!q || q.k !== k) { q = { k: k, L: hillLine(p, o.w, o.h) }; _hl.set(o, q); } return q.L; }
/* A ground picture: the top strip[0..strip) with what hangs over it, and under it a tile that repeats. asset.gr = [strip height, how much of it is above the ground line, size of a picture pixel in the level] */
const _gp = new Map();
function groundPic(key) {
  let q = _gp.get(key); if (q) return q; const pr = LASTP.p, a = pr && pr.assets && pr.assets[key], im = a && a.gr ? getImage(pr, key) : null; if (!im || !im.complete || !im.naturalWidth) return null;
  const g = a.gr, cut = (y, h) => { const v = document.createElement('canvas'); v.width = im.naturalWidth; v.height = h; v.getContext('2d').drawImage(im, 0, -y); return v; }; q = { top: cut(0, g[0]), body: cut(g[0], Math.max(1, im.naturalHeight - g[0])), over: g[1], k: g[2] }; _gp.set(key, q); return q;
}
function soil(c, w, h, o, L, cut) {                 // ground of any outline, drawn with a picture or with two colors
  const n = L.length - 1, x0 = -w / 2, y0 = -h / 2, dx = w / n, g = o.p && o.p.tx ? groundPic(o.p.tx) : null, edge = o.p && o.p.edge;
  c.save(); c.beginPath(); c.moveTo(x0, h / 2); for (let i = 0; i <= n; i++) c.lineTo(x0 + i * dx, y0 + L[i]); c.lineTo(w / 2, h / 2); c.closePath();
  if (g) {
    const pat = g.pat || (g.pat = c.createPattern(g.body, 'repeat')), tw = g.body.width * g.k, th = g.body.height * g.k; if (pat.setTransform) pat.setTransform(new DOMMatrix([g.k, 0, 0, g.k, -((o.x % tw) + tw) % tw, -((o.y % th) + th) % th])); c.fillStyle = pat; c.fill();
  } else { c.fillStyle = o.color2; c.fill(); }
  if (edge) { c.save(); c.clip(); for (const s of [-1, 1]) { const q = c.createLinearGradient(s * w / 2, 0, s * (w / 2 - 46), 0); q.addColorStop(0, 'rgba(10,8,14,.34)'); q.addColorStop(1, 'rgba(10,8,14,0)'); c.fillStyle = q; c.fillRect(s > 0 ? w / 2 - 46 : -w / 2, y0, 46, h); } const b = c.createLinearGradient(0, h / 2, 0, h / 2 - 60); b.addColorStop(0, 'rgba(10,8,14,.4)'); b.addColorStop(1, 'rgba(10,8,14,0)'); c.fillStyle = b; c.fillRect(-w / 2, h / 2 - 60, w, 60); c.restore(); }
  if (g) {
    const k = g.k, sw = g.top.width, sh = g.top.height, step = Math.max(12, Math.min(dx, 24)), m = Math.max(1, Math.round(dx / step)); let u = ((o.x - w / 2) / k % sw + sw) % sw;
    for (let i = 0; i < n; i++) { const a = L[i], b = L[i + 1], flat = a === b, mm = flat ? 1 : m, ww = dx / mm; for (let j = 0; j < mm; j++) { let px = x0 + i * dx + j * ww, left = ww, f = (j + 0.5) / mm; const y = y0 + a + (b - a) * f - g.over * k; while (left > 0.01) { const take = Math.min(left, (sw - u) * k); c.drawImage(g.top, u, 0, Math.max(0.5, take / k), sh, px, y, take + 0.7, sh * k); px += take; left -= take; u = (u + take / k) % sw; if (sw - u < 0.01) u = 0; } } }
  } else { c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i <= n; i++) c.lineTo(x0 + i * dx, y0 + L[i] + 15); c.strokeStyle = o.color; c.lineWidth = 30; c.stroke(); c.beginPath(); for (let i = 0; i <= n; i++) c.lineTo(x0 + i * dx, y0 + L[i] + 4); c.strokeStyle = 'rgba(255,255,255,.28)'; c.lineWidth = 8; c.stroke(); }
  c.restore();
}
ART['gr-hill'] = function (c, w, h, o) { soil(c, w, h, o, hillOf(o)); };
ART['gr-block'] = function (c, w, h, o) { soil(c, w, h, o, [0, 0]); };
for (const a of [['gr-hill', 'Hill', 'hill', 0], ['gr-up', 'Slope up', 'up', 1], ['gr-down', 'Slope down', 'down', 1], ['gr-ramp', 'Ramp up', 'ramp', 1], ['gr-ramp2', 'Ramp down', 'ramp2', 1], ['gr-dip', 'Valley', 'dip', 1], ['gr-waves', 'Rolling hills', 'waves', 1]]) { if (a[3]) ART[a[0]] = ART['gr-hill']; add(a[0], a[1], 'Ground', a[2] === 'waves' ? 2880 : 1200, 480, 'hill', '#57a43c', '#8a5f3c', { p: { shape: a[2], rise: 240, surface: 'normal' } }); }
add('gr-block', 'Picture ground', 'Ground', 960, 240, 'solid', '#57a43c', '#8a5f3c', { p: { surface: 'normal' } });

/* ---------- picture layers ---------- */
/* scene.layers: [{ a: picture, k: how far it moves with the camera (0 stays, 1 moves like the level), vk: the same up and down, x, y: where it starts, h: drawn height, op, one: does not repeat }] */
function normLayers(L, assets) { return (Array.isArray(L) ? L.slice(0, 16) : []).filter(q => q && typeof q.a === 'string' && assets[q.a]).map(q => { const n = (v, d, a, b) => { v = +v; return isFinite(v) ? Math.min(b, Math.max(a, v)) : d; }, r = { a: q.a, k: n(q.k, 0.3, 0, 2), vk: n(q.vk, 0.06, 0, 2), x: n(q.x, 0, -40000, 40000), y: n(q.y, 0, -8000, 8000), h: n(q.h, 2160, 20, 8000), op: n(q.op, 1, 0, 1) }; if (q.one) r.one = true; return r; }); }
function drawLayers(c, scene, camX, camY, flat) {
  const y0 = Math.max(0, scene.h - VH); for (const q of scene.layers) { const im = getImage(LASTP.p, q.a); if (!im || !im.complete || !im.naturalWidth) continue; const w = im.naturalWidth * q.h / im.naturalHeight, y = q.y - (camY - y0) * (flat ? 1 : q.vk); if (y > VH || y + q.h < 0) continue; if (q.op < 1) { c.save(); c.globalAlpha *= q.op; } let x = q.x - camX * (flat ? 1 : q.k); if (q.one) c.drawImage(im, x, y, w, q.h); else for (x = ((x % w) + w) % w - w; x < VW; x += w) c.drawImage(im, x, y, w + 1, q.h); if (q.op < 1) c.restore(); }
}
