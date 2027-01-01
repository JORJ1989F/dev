
/* =====================================================================
   HEROES IN EIGHTY ART STYLES: how it works, and the first twenty styles.
   A hero is a list of shapes, back to front, made by a pen that knows the
   pose (walking, in the air, standing). Each style draws that list its own
   way: as pixels, as stitches, as glass, as folded paper.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
const ARTSTYLE = {};
{
  const PI = Math.PI, sin = Math.sin, cos = Math.cos, hc = new Map(), DARK = '#1b1d2a';
  /* lighten or darken, but give back a hex so it can be mixed again */
  function hex(col, a) {
    if (!a) return col; const k = col + a; let v = hc.get(k); if (v) return v; const q = rgb(col), t = a < 0 ? 0 : 255, p = Math.abs(a);
    v = '#' + q.map(x => Math.round(x + (t - x) * p).toString(16).padStart(2, '0')).join(''); hc.set(k, v); return v;
  }
  function blend(a, b, k) { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * k).toString(16).padStart(2, '0')).join(''); }
  const lum = col => { const q = rgb(col); return (q[0] * 0.3 + q[1] * 0.59 + q[2] * 0.11) / 255; };
  /* 'A' and 'B' are the piece's own two colours, '#rrggbb' is fixed. +3 is 30% lighter, -3 is 30% darker. */
  const INKS = { r: '#d8402f', o: '#f08a2c', y: '#ffd23f', g: '#4fa04a', t: '#2fa8a0', b: '#3f6fd6', n: '#2a3b66', p: '#8e5cf7', k: '#26272f', w: '#f7f3ea', s: '#9aa7b8', u: '#8a5a30', m: '#ff7ab8', c: '#8fe0ff', 1: '#f3d2b3', 2: '#c98f62', 3: '#8a5a3a', 4: '#e8b88f' };      // one-letter colours: red, orange, yellow, green, teal, blue, navy, purple, black, white, steel, umber, pink, cyan and four skins
  function ink(k, o, dim) { const h = k[0] === '#', own = h ? k.slice(0, 7) : k[0] === 'A' ? o.color : k[0] === 'B' ? o.color2 : INKS[k[0]] || o.color2, m = k.slice(h ? 7 : 1); return hex(hex(own, m ? +m / 10 : 0), dim || 0); }

  /* ---------- the pen ---------- */
  function pen(o, W, H, t, s, steps) {
    const L = [], mv = !!(s && s.grounded && Math.abs(s.vx) > 80), air = !!(s && !s.grounded), F = H / 2; let ph = s ? s.walk : 0, M = [1, 0, 0, 1, 0, 0];
    if (steps) { ph = Math.round(ph / TAU * steps) / steps * TAU; t = Math.round(t * steps) / steps; }
    const st = mv ? sin(ph) : 0, bob = mv ? Math.abs(cos(ph)) * 3 : sin(t * 2.4) * 0.9, sw = air ? -0.9 : st * 0.6;
    const S = () => Math.sqrt(Math.abs(M[0] * M[3] - M[1] * M[2])) || 1;            // how much the pen is scaled just now
    const X = (x, y) => M[0] * x + M[2] * y + M[4], Y = (x, y) => M[1] * x + M[3] * y + M[5];
    const add = (p, f, x) => { const q = []; for (let i = 0; i < p.length; i += 2) q.push(X(p[i], p[i + 1]), Y(p[i], p[i + 1])); L.push(Object.assign({ p: q, f: ink(f, o, x && x.dim) }, x)); };
    const g = { L: L, t: t, ph: ph, st: st, sw: sw, mv: mv, air: air, F: F, bob: bob, W: W, H: H, w: (f, a, b) => sin(t * f + (b || 0)) * a };
    g.at = (x, y, rot, fn, sx, sy) => { const m = M, a = cos(rot), b = sin(rot); sx = sx || 1; sy = sy || Math.abs(sx); M = [(m[0] * a + m[2] * b) * sx, (m[1] * a + m[3] * b) * sx, (m[2] * a - m[0] * b) * sy, (m[3] * a - m[1] * b) * sy, X(x, y), Y(x, y)]; fn(); M = m; };
    g.up = fn => g.at(0, -bob, 0, fn);
    g.e = (x, y, rx, ry, f, rot, v) => { const p = [], a = cos(rot || 0), b = sin(rot || 0); for (let i = 0; i < 16; i++) { const u = cos(i * PI / 8) * rx * 1.015, w = sin(i * PI / 8) * ry * 1.015; p.push(x + u * a - w * b, y + u * b + w * a); } add(p, f, Object.assign({ c: 1, k: 'e' }, v)); };
    g.p = (p, f, v) => add(p, f, v);
    g.b = (p, f, v) => add(p, f, Object.assign({ c: 1 }, v));
    g.r = (x, y, w, h, r, f, rot, v) => {
      r = Math.min(r, w / 2, h / 2); const p = [], cx = x + w / 2, cy = y + h / 2, a = cos(rot || 0), b = sin(rot || 0), n = r > 9 ? 9 : r > 0.5 ? 4 : 0;
      for (const q of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= n; i++) { const th = (q[2] + (n ? i / n : 0)) * PI / 2, u = q[0] * (w / 2 - r) + (n ? cos(th) * r : 0), z = q[1] * (h / 2 - r) + (n ? sin(th) * r : 0); p.push(cx + u * a - z * b, cy + u * b + z * a); }
      add(p, f, v);
    };
    const bend = P => { if (P.length < 3) return P; const out = []; for (let i = 0; i < P.length - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(P.length - 1, i + 2)]; for (let j = 0; j < 5; j++) { const u = j / 5, u2 = u * u, u3 = u2 * u, f = k => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u3); out.push([f(0), f(1)]); } } out.push(P[P.length - 1]); return out; };
    /* a limb: a bent line with a width, w2 is the width at its far end */
    g.l = (P, w, f, v, w2) => {
      const q = bend(P), n = q.length, a = [], b = [], m = [];
      for (let i = 0; i < n; i++) { const u = q[Math.max(0, i - 1)], z = q[Math.min(n - 1, i + 1)], d = Math.hypot(z[0] - u[0], z[1] - u[1]) || 1, k = (w + ((w2 == null ? w : w2) - w) * i / (n - 1)) / 2, nx = -(z[1] - u[1]) / d * k, ny = (z[0] - u[0]) / d * k; a.push(q[i][0] + nx, q[i][1] + ny); b.unshift(q[i][0] - nx, q[i][1] - ny); m.push(X(q[i][0], q[i][1]), Y(q[i][0], q[i][1])); if (i === n - 1) { const ux = (z[0] - u[0]) / d * k, uy = (z[1] - u[1]) / d * k; a.push(q[i][0] + nx * 0.7 + ux * 0.7, q[i][1] + ny * 0.7 + uy * 0.7, q[i][0] + ux, q[i][1] + uy, q[i][0] - nx * 0.7 + ux * 0.7, q[i][1] - ny * 0.7 + uy * 0.7); } if (!i) { const ux = (z[0] - u[0]) / d * k, uy = (z[1] - u[1]) / d * k; b.cap = [q[i][0] - nx * 0.7 - ux * 0.7, q[i][1] - ny * 0.7 - uy * 0.7, q[i][0] - ux, q[i][1] - uy, q[i][0] + nx * 0.7 - ux * 0.7, q[i][1] + ny * 0.7 - uy * 0.7]; } }
      add(a.concat(b, b.cap), f, Object.assign({ k: 'l', m: m, lw: w * S() }, v));
    };
    g.d = (P, w, f) => { const m = []; for (const q of bend(P)) m.push(X(q[0], q[1]), Y(q[0], q[1])); L.push({ k: 'd', m: m, lw: w * S(), f: ink(f || DARK, o) }); };
    g.eye = (x, y, r, v) => L.push(Object.assign({ k: 'eye', x: X(x, y), y: Y(x, y), r: r * S(), f: DARK }, v, v && v.f ? { f: ink(v.f, o) } : null));
    g.eyes = (x1, x2, y, r, v) => { g.eye(x1, y, r, v); g.eye(x2, y, r, v); };
    g.legs = (sp, len, w, f, fw, ff) => { for (const k of [-1, 1]) { const lift = air ? 4 : Math.max(0, k * st) * 7, x = k * sp + k * st * 5, v = k < 0 ? { dim: -0.18 } : null; g.r(x - w / 2, F - len - 3 - lift, w, len + 3 - (fw ? 3 : 0), w * 0.35, f, 0, v); if (fw) g.r(x - w / 2 - 1, F - 8 - lift, fw, 8, 3.5, ff || f, 0, v); } };
    g.arm = (x, y, len, w, f, hand, rest, k) => g.at(x, y, (rest || 0) + (k || 1) * sw, () => { g.r(-w / 2, -w / 2, w, len, w / 2, f); if (hand) g.e(0, len - w * 0.35, w * 0.62, w * 0.62, hand); });
    g.nlegs = (sp, hip, w, f, shoe, sf) => { for (const k of [-1, 1]) { const lift = air ? 6 : Math.max(0, k * st) * 9, x = k * sp + k * st * 9, v = k < 0 ? { dim: -0.12 } : null; g.l([[k * sp * 0.7, hip], [(k * sp + x) / 2 + 3, (hip + F - 6 - lift) / 2], [x, F - 6 - lift]], w, f, v); g.e(x + shoe * 0.22, F - shoe * 0.3 - lift, shoe * 0.56, shoe * 0.31, sf || f, 0, v); } };
    g.narm = (x, y, len, w, f, hand, hr, rest, k) => g.at(x, y, (rest || 0) + (k || 1) * sw, () => { g.l([[0, 0], [(k || 1) * 5, len * 0.5], [0, len]], w, f); if (hand) g.e(0, len + hr * 0.5, hr, hr, hand); });
    /* four legs, the far pair darker */
    g.legs4 = (xb, xf, len, w, f, hoof) => { for (const q of [[xb + w * 0.9, -1, 0], [xf + w * 0.9, 1, 0], [xb, 1, 1], [xf, -1, 1]]) { const v = q[2] ? null : { dim: -0.25 }, a = air ? (q[0] > 0 ? -0.55 : 0.55) : q[1] * st * 0.42; g.at(q[0], F - len, a, () => { g.r(-w / 2, -4, w, len + 4, w * 0.4, f, 0, v); if (hoof) g.r(-w / 2, len - 7, w, 7, 2, hoof, 0, v); }); } };
    g.smile = (x, y, w, f, lw) => g.d([[x - w, y], [x, y + w * 0.55], [x + w, y]], lw || 2.2, f);
    g.face = (x, y, gap, r, f, v) => { g.eyes(x - gap, x + gap, y, r, v); g.smile(x, y + r * 2.5, gap * 0.8, f); };
    g.star = (x, y, r, f, n, k) => { const p = []; n = n || 5; for (let i = 0; i < n * 2; i++) { const a = -PI / 2 + i * PI / n, q = i % 2 ? r * (k || 0.45) : r; p.push(x + cos(a) * q, y + sin(a) * q); } g.p(p, f); };
    return g;
  }

  /* ---------- shared drawing ---------- */
  const jit = (i, j) => hash(i, j) - 0.5, blinkAt = t => (t % 3.7) < 0.12 && t > 0.2;
  function path(c, q, j, sd) {
    const p = q.p, n = p.length / 2, X = i => p[i * 2] + (j ? jit(i, sd) * j : 0), Y = i => p[i * 2 + 1] + (j ? jit(i + 71, sd) * j : 0); c.beginPath();
    if (q.c) { let bx = X(0), by = Y(0); c.moveTo((X(n - 1) + bx) / 2, (Y(n - 1) + by) / 2); for (let i = 0; i < n; i++) { const k = (i + 1) % n, nx = X(k), ny = Y(k); c.quadraticCurveTo(bx, by, (bx + nx) / 2, (by + ny) / 2); bx = nx; by = ny; } }
    else { c.moveTo(X(0), Y(0)); for (let i = 1; i < n; i++) c.lineTo(X(i), Y(i)); }
    c.closePath();
  }
  function trail(c, m, j, sd) { c.beginPath(); for (let i = 0; i < m.length; i += 2) c[i ? 'lineTo' : 'moveTo'](m[i] + (j ? jit(i, sd) * j : 0), m[i + 1] + (j ? jit(i + 1, sd) * j : 0)); }
  const pen2 = (c, col, w) => { c.strokeStyle = col; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); };
  const fill = (c, col) => { c.fillStyle = col; c.fill(); };
  const thin = (c, a, fn) => { const g = c.globalAlpha; c.globalAlpha = g * a; fn(); c.globalAlpha = g; };
  const inside = (c, q, fn) => { c.save(); path(c, q); c.clip(); fn(); c.restore(); };
  function box(q) { if (q.bx) return q.bx; let a = 1e9, b = 1e9, d = -1e9, e = -1e9, sx = 0, sy = 0; const p = q.p; for (let i = 0; i < p.length; i += 2) { a = Math.min(a, p[i]); d = Math.max(d, p[i]); b = Math.min(b, p[i + 1]); e = Math.max(e, p[i + 1]); sx += p[i]; sy += p[i + 1]; } return q.bx = { x0: a, y0: b, x1: d, y1: e, w: d - a, h: e - b, cx: sx * 2 / p.length, cy: sy * 2 / p.length, mn: Math.min(d - a, e - b) }; }
  function fewer(q, n) { const k = q.p.length / 2; if (k <= n) return q.p; const out = []; for (let i = 0; i < n; i++) { const j = Math.floor(i * k / n) * 2; out.push(q.p[j], q.p[j + 1]); } return out; }
  const grow = (q, k) => { const b = box(q), p = q.p.map((v, i) => i % 2 ? b.cy + (v - b.cy) * k : b.cx + (v - b.cx) * k); return { p: p, c: q.c }; };
  const solid = q => q.k !== 'eye' && q.k !== 'd';
  /* every shape at once, as one outline behind the figure */
  const behind = (c, L, col, w, dx, dy) => { c.save(); c.translate(dx || 0, dy || 0); for (const q of L) if (solid(q)) { path(c, q); if (w) pen2(c, col, w); fill(c, col); } c.restore(); };
  const dotEye = (c, q, t, white, look) => { const r = q.r, b = blinkAt(t) ? 0.15 : 1; if (white) { el(c, q.x, q.y, r, r * 1.15 * b); fill(c, white); el(c, q.x + r * 0.3, q.y + r * 0.08, r * 0.55, r * 0.68 * b); fill(c, look || DARK); el(c, q.x + r * 0.5, q.y - r * 0.2, r * 0.18, r * 0.2 * b); fill(c, '#ffffff'); } else { el(c, q.x, q.y, r * 0.72, r * 0.95 * b); fill(c, look || DARK); el(c, q.x + r * 0.22, q.y - r * 0.35, r * 0.22, r * 0.25 * b); fill(c, '#ffffff'); } };
  /* the figure as squares: one colour a cell, for pixels, blocks, stitches and tiles */
  function cells(L, W, H, q, eyeFn) {
    const x0 = -Math.ceil((W / 2 + 26) / q) * q, y1 = H / 2, m = Math.ceil((H + 34) / q), y0 = y1 - m * q, n = Math.ceil(-x0 * 2 / q), g = new Array(n * m).fill('');
    const put = (x, y, f) => { const i = Math.floor((x - x0) / q), j = Math.floor((y - y0) / q); if (i >= 0 && j >= 0 && i < n && j < m) g[j * n + i] = f; };
    for (const s of L) {
      if (s.k === 'eye') { eyeFn(s, Math.floor((s.x - x0) / q), Math.floor((s.y - y0) / q), (i, j, f) => { if (i >= 0 && j >= 0 && i < n && j < m) g[j * n + i] = f; }); continue; }
      if (s.k === 'd' || s.k === 'l' && s.lw < q * 1.5) for (let i = 0; i + 3 < s.m.length; i += 2) { const d = Math.hypot(s.m[i + 2] - s.m[i], s.m[i + 3] - s.m[i + 1]), k = Math.max(1, Math.ceil(d / q * 1.5)); for (let j = 0; j <= k; j++) put(s.m[i] + (s.m[i + 2] - s.m[i]) * j / k, s.m[i + 1] + (s.m[i + 3] - s.m[i + 1]) * j / k, s.f); }
      if (s.k === 'd') continue; const p = s.p, b = box(s), k = p.length;
      for (let j = Math.max(0, Math.floor((b.y0 - y0) / q)); j < m && y0 + j * q < b.y1; j++) {
        const y = y0 + (j + 0.5) * q, xs = []; for (let i = 0; i < k; i += 2) { const ax = p[i], ay = p[i + 1], bx = p[(i + 2) % k], by = p[(i + 3) % k]; if (ay <= y !== by <= y) xs.push(ax + (y - ay) / (by - ay) * (bx - ax)); } xs.sort((a, z) => a - z);
        for (let i = 0; i + 1 < xs.length; i += 2) for (let x = Math.max(0, Math.ceil((xs[i] - x0) / q - 0.5)); x < n && x0 + (x + 0.5) * q <= xs[i + 1]; x++) g[j * n + x] = s.f;
      }
    }
    return { g: g, n: n, m: m, x0: x0, y0: y0, q: q, at: (i, j) => i < 0 || j < 0 || i >= n || j >= m ? '' : g[j * n + i] };
  }

  /* ---------- the twenty styles ---------- */
  const DO = {
    pixel(c, L, e) {
      const G = cells(L, e.W, e.H, 4, (s, i, j, put) => { const b = blinkAt(e.t); if (s.r >= 4) { put(i - 1, j - 1, b ? '#c9a98a' : '#ffffff'); put(i - 1, j, '#ffffff'); } put(i, j - 1, b ? '#c9a98a' : s.f); put(i, j, s.f); }), q = G.q, run = (i, j, k, f) => { c.fillStyle = f; c.fillRect(G.x0 + i * q - 0.15, G.y0 + j * q - 0.15, k * q + 0.3, q + 0.3); };
      for (let j = 0; j < G.m; j++) { let a = 0, f = ''; for (let i = 0; i <= G.n; i++) { let v = i < G.n ? G.at(i, j) : ''; if (v) { if (!G.at(i, j - 1)) v = hex(v, 0.28); else if (!G.at(i - 1, j)) v = hex(v, 0.12); else if (!G.at(i, j + 1) || !G.at(i + 1, j)) v = hex(v, -0.22); } else if (i < G.n) { const z = G.at(i - 1, j) || G.at(i + 1, j) || G.at(i, j - 1) || G.at(i, j + 1); if (z) v = '#17141f'; } if (v !== f) { if (f) run(a, j, i - a, f); a = i; f = v; } } }
    },
    sketch(c, L, e) {
      const sd = Math.floor(e.t * 5) % 4; L.forEach((q, i) => {
        if (q.k === 'eye') { el(c, q.x, q.y, q.r * 0.8, q.r * (blinkAt(e.t) ? 0.15 : 1)); fill(c, '#33323a'); el(c, q.x + q.r * 0.25, q.y - q.r * 0.3, q.r * 0.25, q.r * 0.28); fill(c, '#ffffff'); return; }
        if (q.k === 'd') { trail(c, q.m, 1, sd + i); pen2(c, '#3b3a42', Math.max(1.6, q.lw * 0.8)); return; }
        path(c, q, 1, sd + i); fill(c, '#fbf8ef'); const b = box(q);
        inside(c, q, () => { thin(c, 0.28, () => { c.fillStyle = q.f; c.fillRect(b.x0 - 2, b.y0 - 2, b.w + 4, b.h + 4); }); c.beginPath(); let k = 0; for (let x = b.x0 - b.h; x < b.x1; x += 3.4) { k++; c.moveTo(x + jit(k, i) * 2, b.y1 + 2); c.lineTo(x + b.h * 0.8 + jit(k, i + 9) * 3, b.y0 - 2); } thin(c, 0.9, () => pen2(c, q.f, 1.9)); });
        for (const k of [0, 1]) { path(c, q, 2, sd + i * 5 + k * 11); thin(c, k ? 0.5 : 0.95, () => pen2(c, '#3b3a42', k ? 1.1 : 1.8)); }
      });
    },
    paper(c, L, e) {
      L.forEach((q, i) => {
        if (q.k === 'eye') { el(c, q.x + 0.6, q.y + 1, q.r, q.r * 1.1); fill(c, 'rgba(40,20,10,.25)'); dotEye(c, q, e.t, '#fffdf6'); return; }
        if (q.k === 'd') { trail(c, q.m); pen2(c, q.f, q.lw); return; }
        c.save(); c.translate(1.8, 2.8); path(c, q, 1.3, i); fill(c, 'rgba(40,20,10,.28)'); c.restore();
        path(c, q, 1.3, i); pen2(c, hex(q.f, 0.72), 2.4); fill(c, q.f); const b = box(q);
        if (b.mn > 12) inside(c, q, () => { c.beginPath(); for (let k = 0; k < b.w * b.h / 90; k++) { const x = b.x0 + hash(k, i) * b.w, y = b.y0 + hash(i, k) * b.h; c.moveTo(x, y); c.lineTo(x + jit(k, 3) * 6, y + jit(k, 4) * 6); } thin(c, 0.35, () => pen2(c, hex(q.f, lum(q.f) > 0.5 ? -0.25 : 0.3), 0.7)); });
      });
    },
    glass(c, L, e) {
      behind(c, L, '#17161d', 5); L.forEach((q, i) => {
        if (q.k === 'eye') { el(c, q.x, q.y, q.r, q.r * 1.1 * (blinkAt(e.t) ? 0.2 : 1)); fill(c, '#17161d'); el(c, q.x + q.r * 0.25, q.y - q.r * 0.3, q.r * 0.34, q.r * 0.34); fill(c, '#ffffff'); return; }
        if (q.k === 'd') { trail(c, q.m); pen2(c, '#17161d', Math.max(1.8, q.lw)); return; }
        const b = box(q), p = q.p, n = p.length / 2, big = b.mn > 15 && q.k !== 'l', x = b.cx - b.w * 0.08, y = b.cy - b.h * 0.06; path(c, q); fill(c, q.f);
        inside(c, q, () => {
          if (big) { const k = clamp(Math.round((b.w + b.h) / 13), 4, 9); for (let w = 0; w < k; w++) { const a = w / k * TAU + i, z = (w + 1) / k * TAU + i, R = b.w + b.h; c.beginPath(); c.moveTo(x, y); c.lineTo(x + cos(a) * R, y + sin(a) * R); c.lineTo(x + cos(z) * R, y + sin(z) * R); c.closePath(); fill(c, hex(q.f, jit(w, i + 3) * 0.55 + 0.06)); pen2(c, '#17161d', 1.5); } }
          else if (q.m) { for (let k = 2; k + 3 < q.m.length; k += 10) { const u = q.m[k + 2] - q.m[k - 2], v = q.m[k + 3] - q.m[k - 1], d = Math.hypot(u, v) || 1; line(c, q.m[k] - v / d * q.lw, q.m[k + 1] + u / d * q.lw, q.m[k] + v / d * q.lw, q.m[k + 1] - u / d * q.lw, '#17161d', 1.4); } }
          const s = c.createLinearGradient(b.x0, b.y0, b.x1, b.y1); s.addColorStop(0, 'rgba(255,255,255,.5)'); s.addColorStop(0.4, 'rgba(255,255,255,.06)'); s.addColorStop(1, 'rgba(0,0,0,.22)'); c.fillStyle = s; c.fillRect(b.x0 - 1, b.y0 - 1, b.w + 2, b.h + 2);
        }); path(c, q); pen2(c, '#17161d', 2.8);
      });
    },
    lowpoly(c, L, e) {
      L.forEach((q, i) => {
        if (q.k === 'eye') { const r = q.r * 1.05, b = blinkAt(e.t) ? 0.2 : 1; pg(c, [q.x - r, q.y, q.x - r * 0.3, q.y - r * b, q.x + r, q.y - r * 0.5 * b, q.x + r, q.y + r * 0.5 * b, q.x, q.y + r * b]); fill(c, q.f); pg(c, [q.x + r * 0.1, q.y - r * 0.5 * b, q.x + r * 0.7, q.y - r * 0.35 * b, q.x + r * 0.3, q.y]); fill(c, '#ffffff'); return; }
        if (q.k === 'd') { trail(c, q.m); pen2(c, q.f, q.lw); return; }
        const b = box(q), p = fewer(q, q.k === 'l' ? 14 : clamp(Math.round((b.w + b.h) / 9), 5, 9)), n = p.length / 2, x = b.cx + b.w * 0.05, y = b.cy - b.h * 0.07, tri = (a, k) => { pg(c, a); const f = hex(q.f, k); fill(c, f); c.strokeStyle = f; c.lineWidth = 0.7; c.stroke(); };
        for (let k = 0; k < n; k++) {
          const ax = p[k * 2], ay = p[k * 2 + 1], m = (k + 1) % n, bx = p[m * 2], by = p[m * 2 + 1], an = Math.atan2((ay + by) / 2 - y, (ax + bx) / 2 - x), li = -sin(an) * 0.26 + cos(an) * 0.06 + jit(k, i) * 0.14;
          if (b.mn > 20 && q.k !== 'l') { const r = 0.48, ux = x + (ax - x) * r, uy = y + (ay - y) * r, vx = x + (bx - x) * r, vy = y + (by - y) * r; tri([ax, ay, bx, by, ux, uy], li); tri([ux, uy, bx, by, vx, vy], li * 0.7 + jit(k, i + 5) * 0.12); tri([ux, uy, vx, vy, x, y], li * 0.35 + 0.1); } else tri([ax, ay, bx, by, x, y], li);
        }
      });
    },
    neon(c, L, e) {
      behind(c, L, '#0c0d1a', 7); const fl = hash(Math.floor(e.t * 14), 3) > 0.96 && e.t > 0.2 ? 0.45 : 1;
      const tube = (f, w, tr) => { tr(); thin(c, 0.22 * fl, () => pen2(c, f, w * 4.2)); thin(c, 0.5 * fl, () => pen2(c, f, w * 2.2)); pen2(c, hex(f, fl < 1 ? -0.3 : 0.55), w); };
      for (const q of L) {
        if (q.k === 'eye') { const b = blinkAt(e.t) ? 0.15 : 1; tube(e.o.color2, 1.6, () => el(c, q.x, q.y, q.r * 0.7, q.r * 0.8 * b)); continue; }
        const f = lum(q.f) < 0.3 ? hex(q.f, 0.45) : q.f; if (q.k === 'd') { tube(f, Math.min(2, q.lw), () => trail(c, q.m)); continue; }
        if (q.m && q.lw < 9) { tube(f, 2.2, () => trail(c, q.m)); continue; } path(c, q); fill(c, 'rgba(12,13,26,.82)'); tube(f, 2, () => path(c, grow(q, 0.95)));
      }
    },
    water(c, L, e) {
      behind(c, L, 'rgba(255,252,243,.92)', 4); L.forEach((q, i) => {
        if (q.k === 'eye') { thin(c, 0.9, () => { el(c, q.x, q.y, q.r * 0.75, q.r * (blinkAt(e.t) ? 0.15 : 0.95)); fill(c, '#2f2c3f'); }); el(c, q.x + q.r * 0.2, q.y - q.r * 0.35, q.r * 0.24, q.r * 0.26); fill(c, '#ffffff'); return; }
        if (q.k === 'd') { trail(c, q.m); thin(c, 0.7, () => pen2(c, q.f, q.lw)); return; }
        path(c, q); fill(c, 'rgba(255,252,243,.75)'); const b = box(q);
        for (let k = 0; k < 3; k++) { path(c, q, 2 + k * 1.6, i * 3 + k); thin(c, 0.36, () => fill(c, hex(q.f, k * 0.08))); }
        inside(c, q, () => { if (b.mn > 14) { for (let k = 0; k < 3; k++) { const x = b.x0 + hash(k, i + 20) * b.w, y = b.y0 + hash(i + 20, k) * b.h, r = b.mn * (0.22 + hash(k, i) * 0.2); el(c, x, y, r, r * 0.8); thin(c, k ? 0.2 : 0.35, () => fill(c, k ? hex(q.f, -0.3) : '#ffffff')); } } const g = c.createLinearGradient(0, b.y0, 0, b.y1); g.addColorStop(0, 'rgba(255,255,255,.35)'); g.addColorStop(0.5, 'rgba(255,255,255,0)'); g.addColorStop(1, alpha(hex(q.f, -0.35), 0.35)); c.fillStyle = g; c.fillRect(b.x0, b.y0, b.w, b.h); });
        path(c, q, 1.6, i); thin(c, 0.55, () => pen2(c, hex(q.f, -0.38), 1.2));
      });
    },
    clay(c, L, e) {
      L.forEach((q, i) => {
        if (q.k === 'eye') { const b = blinkAt(e.t) ? 0.2 : 1; el(c, q.x + 0.5, q.y + 1.5, q.r * 1.1, q.r * 1.15); fill(c, 'rgba(0,0,0,.2)'); el(c, q.x, q.y, q.r * 1.05, q.r * 1.1); fill(c, '#fbf7ef'); el(c, q.x + q.r * 0.28, q.y, q.r * 0.55, q.r * 0.6 * b); fill(c, '#22202a'); el(c, q.x + q.r * 0.42, q.y - q.r * 0.22, q.r * 0.18, q.r * 0.18); fill(c, '#ffffff'); return; }
        if (q.k === 'd') { trail(c, q.m); pen2(c, hex(q.f, 0.1), q.lw + 0.6); return; }
        const b = box(q), R = Math.max(b.w, b.h) * 0.72, g = c.createRadialGradient(b.cx - b.w * 0.2, b.cy - b.h * 0.26, R * 0.05, b.cx, b.cy, R); g.addColorStop(0, hex(q.f, 0.34)); g.addColorStop(0.45, q.f); g.addColorStop(1, hex(q.f, -0.42));
        c.save(); c.translate(0.8, 2.2); path(c, q, 1.5, i); fill(c, 'rgba(0,0,0,.16)'); c.restore(); path(c, q, 1.5, i); fill(c, g); thin(c, 0.55, () => pen2(c, hex(q.f, -0.4), 1.1));
        if (b.mn > 22) inside(c, q, () => { for (let k = 0; k < 4; k++) { el(c, b.cx + b.w * 0.22, b.cy + b.h * 0.2, 3 + k * 2.3, 4 + k * 3); thin(c, 0.28, () => pen2(c, hex(q.f, -0.35), 0.8)); } });
        if (b.mn > 9) { c.save(); c.translate(b.cx - b.w * 0.22, b.cy - b.h * 0.27); c.rotate(-0.5); el(c, 0, 0, b.mn * 0.13, b.mn * 0.065); c.restore(); thin(c, 0.55, () => fill(c, '#ffffff')); }
      });
    },
    woodcut(c, L, e) {
      const K = '#211c18', P = '#f3e9d2'; behind(c, L, P, 7); behind(c, L, K, 3.4); L.forEach((q, i) => {
        if (q.k === 'eye') { const b = blinkAt(e.t) ? 0.2 : 1; el(c, q.x, q.y, q.r, q.r * b); fill(c, P); pen2(c, K, 1.4); el(c, q.x + q.r * 0.2, q.y, q.r * 0.5, q.r * 0.55 * b); fill(c, K); return; }
        if (q.k === 'd') { trail(c, q.m); pen2(c, lum(q.f) > 0.6 ? P : K, q.lw); return; }
        const l = lum(q.f), dark = l < 0.25, f = dark ? K : l > 0.74 ? P : blend(q.f, '#a8895a', 0.22), b = box(q); path(c, q); fill(c, f);
        inside(c, q, () => { const cut = dark ? P : K, n = Math.ceil(b.h / 4.4); c.beginPath(); for (let k = 0; k < n; k++) { const y = b.y0 + (k + 0.5) * 4.4 + jit(k, i), w = b.w * (0.3 + 0.2 * hash(k, i)) * (dark ? 0.8 : 1), x = dark ? b.x0 : b.x1, d = dark ? 1 : -1; c.moveTo(x, y - 1.15); c.quadraticCurveTo(x + d * w * 0.5, y + 1.4, x + d * w, y + 2.6); c.quadraticCurveTo(x + d * w * 0.5, y + 2.6, x, y + 1.15); c.closePath(); } fill(c, cut); });
        path(c, q); pen2(c, dark ? P : K, dark ? 1 : 2.4);
      });
    },
    pop(c, L, e) {
      behind(c, L, '#14131a', 6.5); L.forEach((q, i) => {
        if (q.k === 'eye') { el(c, q.x, q.y, q.r * 1.05, q.r * 1.2 * (blinkAt(e.t) ? 0.15 : 1)); fill(c, '#ffffff'); pen2(c, '#14131a', 1.8); el(c, q.x + q.r * 0.3, q.y + 0.4, q.r * 0.5, q.r * 0.62 * (blinkAt(e.t) ? 0.15 : 1)); fill(c, '#14131a'); return; }
        if (q.k === 'd') { trail(c, q.m); pen2(c, q.f, q.lw); return; }
        const b = box(q); path(c, q); fill(c, q.f); inside(c, q, () => { const s = 4.6; c.beginPath(); for (let y = Math.floor(b.y0 / s); y * s < b.y1 + s; y++) for (let x = Math.floor(b.x0 / s); x * s < b.x1 + s; x++) { const px = (x + (y & 1) * 0.5) * s, py = y * s, k = ((px - b.x0) / (b.w || 1) * 0.55 + (py - b.y0) / (b.h || 1) * 0.75) - 0.42, r = clamp(k * 3.1, 0, 2); if (r > 0.3) { c.moveTo(px + r, py); c.arc(px, py, r, 0, TAU); } } fill(c, lum(q.f) > 0.85 ? '#8fc6f0' : hex(q.f, lum(q.f) < 0.2 ? 0.35 : -0.38)); if (b.mn > 14) { el(c, b.x0 + b.w * 0.26, b.y0 + b.h * 0.2, b.w * 0.14, b.h * 0.07); thin(c, 0.85, () => fill(c, '#ffffff')); } });
        path(c, q); pen2(c, '#14131a', 2.9);
      });
    },
    chalk(c, L, e) {
      behind(c, L, '#6b4a2c', 13); behind(c, L, '#28392f', 9); const sd = Math.floor(e.t * 4) % 3;
      const dust = (f, w, tr) => { tr(1, sd); pen2(c, f, w); tr(2.2, sd + 31); thin(c, 0.45, () => pen2(c, f, w * 0.6)); tr(2.6, sd + 57); c.setLineDash([0.5, 3.1, 1.6, 2.3, 0.4, 5.7, 1, 1.9]); c.lineDashOffset = sd * 3; c.strokeStyle = '#2b3d33'; c.lineWidth = w * 0.42; c.lineCap = 'butt'; c.stroke(); c.setLineDash([]); };
      L.forEach((q, i) => {
        const f = lum(q.f) < 0.45 ? hex(q.f, 0.5) : q.f; if (q.k === 'eye') { el(c, q.x, q.y, q.r * 0.75, q.r * (blinkAt(e.t) ? 0.15 : 0.95)); fill(c, '#fbfaf2'); return; }
        if (q.k === 'd') { dust(f, Math.max(1.8, q.lw), (j, s) => trail(c, q.m, j, s + i)); return; } const b = box(q); path(c, q); fill(c, '#2b3d33');
        inside(c, q, () => { thin(c, 0.3, () => { c.fillStyle = f; c.fillRect(b.x0, b.y0, b.w, b.h); }); c.beginPath(); let k = 0; for (let x = b.x0 - b.h; x < b.x1; x += 4) { k++; c.moveTo(x + jit(k, i) * 3, b.y1); c.lineTo(x + b.h + jit(k, i + 2) * 3, b.y0); } thin(c, 0.55, () => pen2(c, f, 1.7)); });
        dust(hex(f, 0.25), 2.5, (j, s) => path(c, q, j, s + i));
      });
    },
    origami(c, L, e) {
      L.forEach((q, i) => {
        if (q.k === 'eye') { const r = q.r * 0.8, b = blinkAt(e.t) ? 0.2 : 1; pg(c, [q.x - r, q.y, q.x, q.y - r * b, q.x + r, q.y, q.x, q.y + r * b]); fill(c, '#2a2530'); return; }
        if (q.k === 'd') { trail(c, q.m); pen2(c, q.f, q.lw); return; }
        const b = box(q), p = fewer(q, q.k === 'l' ? 12 : 8), n = p.length / 2, sh = { p: p }; c.save(); c.translate(1.2, 2.4); path(c, sh); fill(c, 'rgba(30,20,40,.25)'); c.restore(); path(c, sh); fill(c, q.f);
        let a = 0, z = 0, far = -1; for (let j = 0; j < n; j++) for (let k = j + 1; k < n; k++) { const d = Math.hypot(p[j * 2] - p[k * 2], p[j * 2 + 1] - p[k * 2 + 1]); if (d > far) { far = d; a = j; z = k; } }
        inside(c, sh, () => { const half = [p[a * 2], p[a * 2 + 1]]; for (let k = a + 1; k <= z; k++) half.push(p[k * 2], p[k * 2 + 1]); if (half.length > 4) { pg(c, half); fill(c, hex(q.f, (i & 1) ? -0.2 : -0.13)); } line(c, p[a * 2], p[a * 2 + 1], p[z * 2], p[z * 2 + 1], hex(q.f, 0.45), 1.1); if (b.mn > 20 && n > 3) { const k = (a + 1) % n; line(c, p[k * 2], p[k * 2 + 1], b.cx, b.cy, hex(q.f, -0.25), 0.9); pg(c, [p[k * 2], p[k * 2 + 1], b.cx, b.cy, p[a * 2], p[a * 2 + 1]]); thin(c, 0.3, () => fill(c, '#ffffff')); } });
        path(c, sh); thin(c, 0.8, () => pen2(c, hex(q.f, -0.4), 0.9));
      });
    },
    voxel(c, L, e) {
      const G = cells(L, e.W, e.H, 6.2, (s, i, j, put) => { put(i, j, blinkAt(e.t) ? '#8a6a5a' : s.f); if (s.r > 4) put(i - 1, j, '#ffffff'); }), q = G.q, d = 3.4;
      for (let j = 0; j < G.m; j++) for (let i = 0; i < G.n; i++) { const v = G.at(i, j); if (!v) continue; const x = G.x0 + i * q, y = G.y0 + j * q; if (!G.at(i, j - 1)) { pg(c, [x, y, x + d, y - d, x + q + d, y - d, x + q, y]); const f = hex(v, 0.35); fill(c, f); c.strokeStyle = f; c.lineWidth = 0.3; c.stroke(); } if (!G.at(i + 1, j)) { pg(c, [x + q, y, x + q + d, y - d, x + q + d, y + q - d, x + q, y + q]); const f = hex(v, -0.38); fill(c, f); c.strokeStyle = f; c.lineWidth = 0.3; c.stroke(); } }
      for (let j = 0; j < G.m; j++) for (let i = 0; i < G.n; i++) { const v = G.at(i, j); if (!v) continue; const x = G.x0 + i * q, y = G.y0 + j * q; c.fillStyle = hex(v, Math.round(jit(i, j) * 4) * 0.045); c.fillRect(x - 0.1, y - 0.1, q + 0.2, q + 0.2); c.fillStyle = 'rgba(255,255,255,.2)'; c.fillRect(x, y, q, 0.8); c.fillRect(x, y, 0.8, q); c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(x, y + q - 0.8, q, 0.8); c.fillRect(x + q - 0.8, y, 0.8, q); }
    },
    stitch(c, L, e) {
      const G = cells(L, e.W, e.H, 3.9, (s, i, j, put) => { const b = blinkAt(e.t); if (!b) put(i, j - 1, s.f); put(i, j, s.f); if (s.r > 4.4 && !b) { put(i - 1, j - 1, '#ffffff'); put(i - 1, j, '#ffffff'); } }), q = G.q, by = new Map();
      behind(c, L, '#cbb88f', 10); behind(c, L, '#f3ead6', 7.5); for (let j = 0; j < G.m; j++) for (let i = 0; i < G.n; i++) { const v = G.at(i, j); if (v) { if (!by.has(v)) by.set(v, []); by.get(v).push(G.x0 + i * q, G.y0 + j * q); } }
      for (const [f, P] of by) { const a = 0.5, z = q - 0.5; c.fillStyle = hex(f, -0.32); c.beginPath(); for (let k = 0; k < P.length; k += 2) c.rect(P[k], P[k + 1], q, q); thin(c, 0.55, () => c.fill()); c.beginPath(); for (let k = 0; k < P.length; k += 2) { c.moveTo(P[k] + a, P[k + 1] + z); c.lineTo(P[k] + z, P[k + 1] + a); } pen2(c, hex(f, -0.12), 1.55); c.beginPath(); for (let k = 0; k < P.length; k += 2) { c.moveTo(P[k] + a, P[k + 1] + a); c.lineTo(P[k] + z, P[k + 1] + z); } pen2(c, hex(f, 0.14), 1.45); }
      c.beginPath(); for (let j = 0; j <= G.m; j++) for (let i = 0; i <= G.n; i++) { const v = !!G.at(i, j), x = G.x0 + i * q, y = G.y0 + j * q; if (v !== !!G.at(i - 1, j)) { c.moveTo(x, y + 0.4); c.lineTo(x, y + q - 0.4); } if (v !== !!G.at(i, j - 1)) { c.moveTo(x + 0.4, y); c.lineTo(x + q - 0.4, y); } } pen2(c, '#3a2c28', 1.3);
    },
    deco(c, L, e) {
      const Au = '#ecc968'; behind(c, L, '#10131c', 6); L.forEach((q, i) => {
        if (q.k === 'eye') { const b = blinkAt(e.t) ? 0.2 : 1; pg(c, [q.x - q.r * 1.2, q.y, q.x, q.y - q.r * 0.8 * b, q.x + q.r * 1.3, q.y - q.r * 0.15, q.x, q.y + q.r * 0.65 * b]); fill(c, '#fbf3dc'); pen2(c, '#10131c', 1.3); el(c, q.x + q.r * 0.2, q.y, q.r * 0.45, q.r * 0.6 * b); fill(c, '#10131c'); return; }
        if (q.k === 'd') { trail(c, q.m); pen2(c, q.f, q.lw); return; }
        const b = box(q), g = c.createLinearGradient(b.x0, b.y0, b.x0, b.y1); g.addColorStop(0, hex(q.f, 0.16)); g.addColorStop(0.5, q.f); g.addColorStop(0.5, hex(q.f, -0.16)); g.addColorStop(1, hex(q.f, -0.3)); path(c, q); fill(c, g); const gold = Math.abs(lum(q.f) - lum(Au)) < 0.14 ? '#6b4a14' : Au;
        if (b.mn > 17 && q.k !== 'l') { inside(c, q, () => { const n = 9; c.beginPath(); for (let k = 0; k < n; k++) { const a = -PI * (k + 0.5) / n; c.moveTo(b.cx, b.y1); c.lineTo(b.cx + cos(a) * (b.w + b.h), b.y1 + sin(a) * (b.w + b.h)); } thin(c, 0.3, () => pen2(c, gold, 1)); }); path(c, grow(q, 0.78)); thin(c, 0.85, () => pen2(c, gold, 1)); }
        path(c, q); pen2(c, '#10131c', 3.4); path(c, q); pen2(c, gold === Au ? Au : '#8a6420', 1.5);
      });
    },
    mosaic(c, L, e) {
      const G = cells(L, e.W, e.H, 4.5, (s, i, j, put) => { put(i, j, s.f); if (s.r > 4) put(i - 1, j, '#ffffff'); if (!blinkAt(e.t)) { put(i, j - 1, s.f); if (s.r > 4) put(i - 1, j - 1, '#ffffff'); } }), q = G.q; behind(c, L, '#4a4038', 5);
      for (let j = 0; j < G.m; j++) for (let i = 0; i < G.n; i++) { const v = G.at(i, j); if (!v) continue; const x = G.x0 + (i + 0.5) * q, y = G.y0 + (j + 0.5) * q, r = q * 0.44, p = []; for (const k of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) p.push(x + k[0] * r + jit(i * 4 + k[0], j + k[1]) * 1.3, y + k[1] * r + jit(j * 4 + k[1], i - k[0]) * 1.3); pg(c, p); fill(c, hex(v, Math.round(jit(i, j) * 6) * 0.07)); if (hash(j, i) > 0.72) { c.fillStyle = 'rgba(255,255,255,.4)'; c.fillRect(x - r * 0.7, y - r * 0.7, r * 0.8, r * 0.45); } }
    },
    hose(c, L, e) {
      const K = '#17151a', old = f => { const l = lum(f), y = Math.round(l * 255); return blend('#' + [1, 0.965, 0.89].map(k => Math.round(y * k).toString(16).padStart(2, '0')).join(''), f, 0.2); }, jump = Math.floor(e.t * 12); c.save(); c.translate(jit(jump, 2) * 0.5, 0); behind(c, L, K, 6.5); L.forEach((q, i) => {
        if (q.k === 'eye') { const b = blinkAt(e.t) ? 0.12 : 1, r = q.r; el(c, q.x, q.y, r, r * 1.45 * b); fill(c, '#fffaf0'); pen2(c, K, 2); if (b === 1) { c.beginPath(); c.moveTo(q.x + r * 0.1, q.y + r * 0.2); c.ellipse(q.x + r * 0.1, q.y + r * 0.2, r * 0.62, r * 1.02, 0, -0.35, TAU - 1.15); c.closePath(); fill(c, K); } return; }
        if (q.k === 'd') { trail(c, q.m); pen2(c, lum(q.f) > 0.6 ? '#fffaf0' : K, q.lw); return; }
        const b = box(q), f = old(q.f); path(c, q); fill(c, f); if (b.mn > 16 && q.k !== 'l') inside(c, q, () => { path(c, Object.assign(grow(q, 1), {})); c.save(); c.translate(-b.w * 0.13, -b.h * 0.06); path(c, q); c.restore(); c.beginPath(); c.rect(b.x1 - b.w * 0.16, b.y0, b.w, b.h); thin(c, 0.22, () => fill(c, K)); el(c, b.x0 + b.w * 0.2, b.y0 + b.h * 0.2, b.w * 0.07, b.h * 0.1); thin(c, 0.8, () => fill(c, '#fffaf0')); }); path(c, q); pen2(c, K, 3);
      }); thin(c, 0.25, () => { for (let k = 0; k < 3; k++) { const x = jit(jump, k) * e.W * 0.8, y = jit(k, jump) * e.H * 0.8; line(c, x, y, x + jit(k, 5) * 3, y + 5, '#fffaf0', 0.7); } }); c.restore();
    },
    blueprint(c, L, e) {
      const P = e.o.color, N = e.o.color2; behind(c, L, hex(P, -0.25), 9); behind(c, L, P, 7); L.forEach((q, i) => {
        if (q.k === 'eye') { const b = blinkAt(e.t) ? 0.2 : 1; el(c, q.x, q.y, q.r, q.r * b); fill(c, hex(P, -0.3)); pen2(c, N, 1.3); line(c, q.x - q.r * 1.5, q.y, q.x + q.r * 1.5, q.y, N, 0.6); line(c, q.x, q.y - q.r * 1.5 * b, q.x, q.y + q.r * 1.5 * b, N, 0.6); el(c, q.x, q.y, q.r * 0.35, q.r * 0.35 * b); fill(c, N); return; }
        if (q.k === 'd') { trail(c, q.m); pen2(c, N, Math.min(1.5, q.lw)); return; }
        const b = box(q); path(c, q); fill(c, hex(P, (lum(q.f) - 0.5) * 0.34)); inside(c, q, () => { c.beginPath(); for (let x = Math.ceil(b.x0 / 6) * 6; x < b.x1; x += 6) { c.moveTo(x, b.y0); c.lineTo(x, b.y1); } for (let y = Math.ceil(b.y0 / 6) * 6; y < b.y1; y += 6) { c.moveTo(b.x0, y); c.lineTo(b.x1, y); } thin(c, 0.2, () => pen2(c, N, 0.6)); if (lum(q.f) < 0.3) { c.beginPath(); for (let x = b.x0 - b.h; x < b.x1; x += 4) { c.moveTo(x, b.y1); c.lineTo(x + b.h, b.y0); } thin(c, 0.5, () => pen2(c, N, 0.7)); } });
        path(c, q); pen2(c, N, 1.7); if (b.mn > 20 && q.k !== 'l') { c.setLineDash([5, 2.4, 1.4, 2.4]); c.beginPath(); c.moveTo(b.cx, b.y0 - 5); c.lineTo(b.cx, b.y1 + 2); c.moveTo(b.x0 - 5, b.cy); c.lineTo(b.x1 + 5, b.cy); c.strokeStyle = N; c.lineWidth = 0.7; thin(c, 0.65, () => c.stroke()); c.setLineDash([]); }
      });
    },
    felt(c, L, e) {
      L.forEach((q, i) => {
        if (q.k === 'eye') { const r = q.r * 1.15; el(c, q.x + 0.5, q.y + 1.2, r, r); fill(c, 'rgba(0,0,0,.25)'); el(c, q.x, q.y, r, r); fill(c, q.f); pen2(c, hex(q.f, 0.35), 0.9); for (const k of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { el(c, q.x + k[0] * r * 0.3, q.y + k[1] * r * 0.3, r * 0.14, r * 0.14); fill(c, '#f4ead8'); } line(c, q.x - r * 0.3, q.y - r * 0.3, q.x + r * 0.3, q.y + r * 0.3, '#f4ead8', 0.9); line(c, q.x + r * 0.3, q.y - r * 0.3, q.x - r * 0.3, q.y + r * 0.3, '#f4ead8', 0.9); return; }
        if (q.k === 'd') { trail(c, q.m); c.setLineDash([3.2, 2.6]); pen2(c, q.f, q.lw); c.setLineDash([]); return; }
        const b = box(q); c.save(); c.translate(0.8, 2); path(c, q, 1.1, i); fill(c, 'rgba(30,20,20,.25)'); c.restore(); path(c, q, 1.1, i); pen2(c, hex(q.f, -0.2), 1.8); fill(c, q.f);
        inside(c, q, () => { const n = Math.min(90, b.w * b.h / 22); for (const k of [0, 1]) { c.beginPath(); for (let j = k; j < n; j += 2) { const x = b.x0 + hash(j, i + 1) * b.w, y = b.y0 + hash(i + 1, j) * b.h; c.moveTo(x, y); c.lineTo(x + jit(j, 8) * 4, y + jit(j, 9) * 4); } thin(c, 0.5, () => pen2(c, hex(q.f, k ? 0.28 : -0.2), 0.7)); } });
        if (b.mn > 11) { path(c, grow(q, 1 - 5.5 / (b.mn + 4))); c.setLineDash([3.4, 2.8]); pen2(c, lum(q.f) > 0.62 ? hex(q.f, -0.42) : hex(q.f, 0.58), 1.15); c.setLineDash([]); }
      });
    },
    shadow(c, L, e) {
      const B = e.o.color2, S = blend(e.o.color, '#08070f', 0.72); thin(c, 0.2, () => behind(c, L, B, 11)); behind(c, L, B, 4.2); const g = c.createLinearGradient(0, -e.H / 2, 0, e.H / 2); g.addColorStop(0, blend(e.o.color, '#08070f', 0.5)); g.addColorStop(1, '#07060c');
      for (const q of L) {
        if (q.pu) { el(c, q.x, q.y, q.r, q.r); fill(c, '#08070f'); continue; } if (q.k === 'eye') { const b = blinkAt(e.t) ? 0.15 : 1, p = 1 + sin(e.t * 3) * 0.1; thin(c, 0.3, () => { el(c, q.x, q.y, q.r * 2.1 * p, q.r * 2.1 * p * b); fill(c, B); }); el(c, q.x, q.y, q.r * 0.95, q.r * 1.1 * b); fill(c, hex(B, 0.55)); continue; }
        if (q.k === 'd') { trail(c, q.m); thin(c, 0.85, () => pen2(c, B, q.lw)); continue; }
        if (q.glow || q.ev) { const b = box(q); thin(c, 0.3, () => { el(c, b.cx, b.cy, b.w * 0.95, b.h * 0.85); fill(c, B); }); path(c, q); fill(c, hex(B, 0.35)); continue; } path(c, q); fill(c, g); thin(c, 0.3, () => pen2(c, blend(S, B, 0.45), 1));
      }
    }
  };
  /* how finely a style steps its movement: pixels and blocks move in frames, like the real thing */
  const STEPS = { pixel: 8, voxel: 8, stitch: 8, mosaic: 8, hose: 12, paper: 12, sketch: 12 };
  ARTSTYLE.make = function (style, build, W, H) {
    return function (c, w, h, o, t, s) {
      const g = pen(o, W, H, t, s, STEPS[style]), st = s ? clamp(Math.abs(s.vy || 0) / 9000, 0, 0.1) : 0, beat = style === 'hose' && !(s && !s.grounded) ? sin(t * 7) * 0.018 : 0; build(g);
      c.save(); c.scale(w / W, h / H); c.translate(0, H / 2); c.scale(1 - st * 0.6 - beat, 1 + st + beat); c.translate(0, -H / 2); DO[style](c, g.L, { t: t, o: o, W: W, H: H }); c.restore();
    };
  };
  /* put a set of heroes in the library: style id: [name of the style, [[name, colour, second colour, how to draw it, width, height]]] */
  ARTSTYLE.join = function (set) { for (const k in set) for (const a of set[k][1]) { const id = 'hero-' + k + '-' + a[0].toLowerCase().replace(/[^a-z]+/g, ''), w = a[4] || 92, h = a[5] || 124; ART[id] = ARTSTYLE.make(k, a[3], w, h); add(id, a[0], 'Heroes', w, h, 'player', a[1], a[2], { sit: 1, style: set[k][0] }); } };
  ARTSTYLE.DO = DO; ARTSTYLE.STEPS = STEPS;
  ARTSTYLE.pen = pen;
  ARTSTYLE.inks = INKS;
  ARTSTYLE.kit = { hex: hex, blend: blend, lum: lum, jit: jit, blinkAt: blinkAt, path: path, trail: trail, pen2: pen2, fill: fill, thin: thin, inside: inside, box: box, fewer: fewer, grow: grow, solid: solid, behind: behind, dotEye: dotEye, cells: cells, DARK: DARK };
}
