/* BLOCKFOLK: characters built from bricks. Every part is a small brick fixed to one joint, so a figure stays stiff like a toy and still walks, jumps and swings.
   An original figure: a square head, a straight square body, square arms that end in mitten cubes, and round studs wherever a brick is open on top.
   Produced by Jack Orville Rose Jr. */
const COL = { w: 'f6f3ea', bk: '23242a', gy: '8b9199', lg: 'c3c8cc', dg: '4b5058', rd: 'd93a2f', dr: '8e2028', or: 'f08429', yl: 'f9cf35', go: 'd9a527', lm: '9fd13c', gr: '3c9a46', dk: '1f5c38', ol: '77803a', mt: '8fdcb8', tl: '1f9b98', cy: '55c8e8', bl: '2f6fd0', nv: '1f2f5c', sk: '9fc9f2', pu: '7b4bb7', lv: 'bda3e6', pk: 'f48fb8', mg: 'd5388f', br: '7a4a28', db: '4a2d1b', tn: 'd2a671', sa: 'ead9a8', cr: 'fbe9c2', si: 'aeb7c0', pe: 'f2b48a', um: '9c6238', ho: 'c98a55', eb: '5b3823', lt: 'f7d3b0', oc: 'bf8a2e', gl: '7ef2ff', gg: '8dff6a', gp: 'ff6ad8', gw: 'fff3c0', gc: 'ff5a3a' };
const SKIN = { a: COL.lt, b: COL.pe, c: COL.ho, d: COL.um, e: COL.eb, y: COL.yl };
const hex = c => { const s = COL[c] || SKIN[c] || c, n = parseInt(s, 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const cross = (a, b, c) => { const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1; return n.map(q => q / l); };
class Fig {
  constructor(rig) { this.rig = rig; this.n = []; this.at = {}; this.g = {}; this.J = 'Hips'; this.M = 'gloss'; this.T = null; }
  joint(n, p, pos) { const o = p ? this.at[p] : [0, 0, 0]; this.at[n] = pos; this.n.push([n, p || 0, pos.map((v, i) => +(v - o[i]).toFixed(5))]); return this; }
  on(j) { this.J = j; return this; }
  put(V, N, I, c, o = {}) {
    const m = o.m || (/^g[lgpwc]$/.test(c) ? 'glow' : this.M), G = this.g[m] || (this.g[m] = { p: [], n: [], c: [], w: [], i: [] }), b = G.p.length / 3, k = this.n.findIndex(q => q[0] === (o.j || this.J)), C = hex(c), R = o.r || [0, 0, 0], at = o.at || [0, 0, 0];
    const rot = v => { let [x, y, z] = v, s, q; s = Math.sin(R[0]); q = Math.cos(R[0]); [y, z] = [y * q - z * s, y * s + z * q]; s = Math.sin(R[1]); q = Math.cos(R[1]); [x, z] = [x * q + z * s, -x * s + z * q]; s = Math.sin(R[2]); q = Math.cos(R[2]); [x, y] = [x * q - y * s, x * s + y * q]; return [x, y, z]; };
    for (let i = 0; i < V.length; i++) { let v = rot(V[i]).map((a, k) => a + at[k]), n = rot(N[i]); if (this.T) [v, n] = this.T(v, n); G.p.push(...v); G.n.push(...n); G.c.push(...C); G.w.push(k, k, 255); } for (const i of I) G.i.push(b + i); return this;
  }
  /* a brick: middle, size, and o.t = how much narrower the top is, o.sh = how far the top leans, o.b = bevel */
  box(c, x, y, z, w, h, d, o = {}) {
    const r = Math.min(o.b !== undefined ? o.b : .016, Math.min(w, h, d) * (o.b !== undefined ? .4 : .22)), a = [w / 2, h / 2, d / 2], V = [], N = [], I = [], t = o.t || [1, 1], sh = o.sh || [0, 0];
    for (let ax = 0; ax < 3; ax++) for (const s of [1, -1]) { const u = (ax + 1) % 3, v = (ax + 2) % 3, q = []; for (const [p1, p2] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const e = [0, 0, 0]; e[ax] = s * a[ax]; e[u] = p1 * (a[u] - r); e[v] = p2 * (a[v] - r); const f = (e[1] / h + .5); e[0] = e[0] * (1 + (t[0] - 1) * f) + sh[0] * f; e[2] = e[2] * (1 + (t[1] - 1) * f) + sh[1] * f; q.push(e); } let n = cross(q[0], q[1], q[2]); if (s < 0) n = n.map(k => -k); const b = V.length; V.push(...q); N.push(n, n, n, n); I.push(...(s > 0 ? [b, b + 1, b + 2, b, b + 2, b + 3] : [b, b + 2, b + 1, b, b + 3, b + 2])); }
    const F = (ax, s) => ax * 8 + (s > 0 ? 0 : 4), vi = (ax, s, su, sv) => F(ax, s) + (su < 0 ? (sv < 0 ? 0 : 3) : (sv < 0 ? 1 : 2));
    const tri = (i, j, k) => { const n = cross(V[i], V[j], V[k]), m = [0, 1, 2].map(q => N[i][q] + N[j][q] + N[k][q]); n[0] * m[0] + n[1] * m[1] + n[2] * m[2] >= 0 ? I.push(i, j, k) : I.push(i, k, j); };
    if (r > 0) { for (let ax = 0; ax < 3; ax++) { const u = (ax + 1) % 3; for (const s of [1, -1]) for (const q of [1, -1]) { const A = vi(ax, s, q, -1), B = vi(ax, s, q, 1), C = vi(u, q, -1, s), D = vi(u, q, 1, s); tri(A, B, C); tri(B, D, C); } } for (const x of [1, -1]) for (const y of [1, -1]) for (const z of [1, -1]) tri(vi(0, x, y, z), vi(1, y, z, x), vi(2, z, x, y)); }
    return this.put(V, N, I, c, { ...o, at: [x, y, z] });
  }
  cyl(c, x, y, z, r, h, o = {}) {                     // r at the foot, o.r2 at the top, o.s sides
    const n = o.s || 14, b = o.b !== undefined ? o.b : Math.min(.012, h * .3, r * .3), r2 = o.r2 === undefined ? r : o.r2, V = [], N = [], I = [], k = (r - r2) / h, l = Math.hypot(1, k), E = (o.e || 1);
    for (let i = 0; i < n; i++) { const a = (i + .5) / n * Math.PI * 2, q = Math.sin(a), p = Math.cos(a) * E; V.push([q * r, -h / 2 + b, p * r], [q * r2, h / 2 - b, p * r2], [q * Math.max(0, r - b), -h / 2, p * Math.max(0, r - b)], [q * Math.max(0, r2 - b), h / 2, p * Math.max(0, r2 - b)]); N.push([q / l, k / l, p / l], [q / l, k / l, p / l], [0, -1, 0], [0, 1, 0]); }
    for (let i = 0; i < n; i++) { const a = i * 4, e = (i + 1) % n * 4; I.push(a, e, a + 1, e, e + 1, a + 1, a + 2, e + 2, a, e + 2, e, a, a + 1, e + 1, a + 3, e + 1, e + 3, a + 3); if (i > 1) I.push(3, (i - 1) * 4 + 3, i * 4 + 3, 2, i * 4 + 2, (i - 1) * 4 + 2); }
    return this.put(V, N, I, c, { ...o, at: [x, y, z] });
  }
  ball(c, x, y, z, r, o = {}) { const n = o.s || 12, m = o.m2 || 8, S = o.sc || [1, 1, 1], top = o.half ? .5 : 1, V = [], N = [], I = []; for (let j = 0; j <= m; j++) for (let i = 0; i <= n; i++) { const a = j / m * Math.PI * top, b = i / n * Math.PI * 2, q = [Math.sin(a) * Math.sin(b), Math.cos(a), Math.sin(a) * Math.cos(b)]; V.push(q.map((k, e) => k * r * S[e])); const u = q.map((k, e) => k / S[e]), l = Math.hypot(...u); N.push(u.map(k => k / l)); } for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; if (j) I.push(a, b, a + 1); if (j < m - 1 || top < 1) I.push(b, b + 1, a + 1); } return this.put(V, N, I, c, { ...o, at: [x, y, z] }); }
  stud(c, x, y, z, r = .07, o = {}) { return this.cyl(c, x, y + .022, z, r, .044, { s: 12, b: .008, ...o }); }
  studs(c, x, y, z, nx, nz, g, r, o) { for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) this.stud(c, x + (i - (nx - 1) / 2) * g, y, z + (k - (nz - 1) / 2) * g, r, o); return this; }
  two(f) { f(1); f(-1); return this; }
}
/* ---------------- the person ---------------- */
const HY = 1.21, HT = 1.42, FZ = .21;                  // middle of the head, top of the head, front of the face
function person(s) {
  const f = new Fig('human'); f.joint('Hips', 0, [0, .5, 0]).joint('Torso', 'Hips', [0, .56, 0]).joint('Head', 'Torso', [0, .99, 0]); for (const [k, x] of [['L', 1], ['R', -1]]) f.joint('Arm' + k, 'Torso', [x * .295, .91, 0]).joint('Fore' + k, 'Arm' + k, [x * .295, .72, 0]); for (const [k, x] of [['L', 1], ['R', -1]]) f.joint('Leg' + k, 'Hips', [x * .115, .49, 0]).joint('Shin' + k, 'Leg' + k, [x * .115, .27, 0]);
  const skin = s.skin, hold = { R: s.r, L: s.l }; f.skin = skin; f.spec = s;
  const [tk, t1, t2, t3] = s.top, [lk, l1, l2] = s.legs;
  const sleeve = /^(tank|vestbare|dressbare|strap|toga|singlet|loin)$/.test(tk) ? skin : t1, glove = s.glove || skin;
  f.armC = sleeve;
  // legs
  const robe = /^(robe|gown|ghost)$/.test(lk);
  if (!/^(tail|wheel|ghost|spring)$/.test(lk)) for (const [k, x] of [['L', .115], ['R', -.115]]) {
    const bare = lk === 'shorts' || lk === 'skirt' || lk === 'kilt', peg = lk === 'peg' && k === 'R', shoe = l2 || 'db';
    f.on('Leg' + k).box(l1, x, .385, 0, .2, .25, .24, { t: [1, 1] }); f.on('Shin' + k);
    if (peg) { f.cyl('br', x, .15, 0, .045, .26); f.cyl('db', x, .02, 0, .06, .04); continue; }
    f.box(bare ? skin : lk === 'boots' || lk === 'armor' ? shoe : lk === 'stripe' ? l2 : l1, x, .19, 0, .19, .2, .22); if (lk === 'stripe') f.box(l1, x, .19, 0, .196, .06, .226);
    f.box(lk === 'bare' ? skin : lk === 'stripe' ? 'bk' : shoe, x, .05, .03, .2, .1, .3); if (lk === 'boots') f.box(shoe, x, .285, 0, .214, .05, .256);
    if (lk === 'armor') f.box(l1, x, .28, .115, .14, .1, .03); if (lk === 'flare') f.box(l1, x, .13, 0, .23, .08, .27); if (lk === 'line') f.box(l2, x + Math.sign(x) * .1, .3, 0, .012, .36, .05); if (bare) f.box(lk === 'shorts' ? l1 : skin, x, .275, 0, .206, .06, .246);
  }
  f.on('Hips').box(lk === 'tail' || lk === 'wheel' ? l1 : l1, 0, .515, 0, .43, .1, .27);
  if (lk === 'skirt' || lk === 'kilt') { f.box(l1, 0, .43, 0, .56, .2, .4, { t: [.78, .72] }); if (lk === 'kilt') { for (const x of [-.16, 0, .16]) f.box(l2, x, .43, .163, .035, .19, .03); } else f.box(l2 && l2 !== l1 ? l2 : l1, 0, .345, 0, .575, .035, .415); }
  if (robe) { f.box(l1, 0, .3, 0, .6, .46, .46, { t: [.74, .62] }); f.box(l2 || l1, 0, .085, 0, .615, .05, .475); }
  if (lk === 'ghost') { f.box(l1, 0, .36, -.02, .4, .3, .26, { t: [1.1, 1.05] }); f.box(l1, 0, .2, -.08, .26, .12, .2); f.box(l1, 0, .11, -.15, .14, .1, .14); }
  if (lk === 'tail') { f.box(l1, 0, .38, .01, .36, .2, .26, { t: [1.15, 1] }); f.box(l2, 0, .25, .04, .28, .12, .22); f.box(l1, 0, .15, .09, .2, .12, .18); f.on('ShinL').box(l2, .11, .06, .17, .2, .05, .16, { r: [0, .5, 0] }); f.on('ShinR').box(l2, -.11, .06, .17, .2, .05, .16, { r: [0, -.5, 0] }); }
  if (lk === 'wheel') { f.box('dg', 0, .41, 0, .24, .16, .2); f.cyl('bk', 0, .17, 0, .17, .16, { r: [0, 0, Math.PI / 2], s: 18 }); f.cyl(l2, 0, .17, 0, .08, .175, { r: [0, 0, Math.PI / 2], s: 12 }); f.two(x => f.box('gy', x * .11, .27, 0, .035, .26, .07)); }
  if (lk === 'spring') { for (let i = 0; i < 5; i++) f.cyl(i % 2 ? 'si' : 'gy', 0, .14 + i * .07, 0, .1, .05); f.cyl(l2, 0, .05, 0, .2, .1, { s: 16 }); }
  // body
  f.on('Torso').box(/^(vestbare|strap|loin)$/.test(tk) ? skin : t1, 0, .775, 0, .46, .42, .28); (TOP[tk] || (() => { }))(f, t1, t2, t3);
  // arms: one that holds something is bent forward
  for (const [k, x] of [['L', 1], ['R', -1]]) { const X = x * .295, it = hold[k]; f.on('Arm' + k).box(sleeve, X, .855, 0, .135, .22, .17); if (/^(armor|plate)$/.test(tk)) f.box(t2, X + x * .012, .945, 0, .18, .08, .22);
    f.on('Fore' + k); if (it) { const fore = /^(tee|tank|jersey|vestbare|apron|dressbare|strap|hawaii|toga|singlet|loin)$/.test(tk) ? skin : sleeve; f.box(fore, X, .715, .05, .13, .14, .24); if (fore !== skin && t2 && /^(jacket|coat|uniform|suit|robe|space|wrap)$/.test(tk)) f.box(t2, X, .715, .165, .142, .152, .04); f.box(glove, X, .715, .235, .125, .13, .13); } else { f.box(/^(tee|tank|jersey|vestbare|apron|dressbare|strap|hawaii|toga|singlet|loin)$/.test(tk) ? skin : sleeve, X, .65, 0, .13, .2, .16); if (t2 && /^(jacket|coat|uniform|suit|robe|space|wrap)$/.test(tk)) f.box(t2, X, .565, 0, .142, .04, .172); f.box(glove, X, .505, 0, .125, .1, .14); } }
  // head
  f.on('Torso').box(s.head ? t1 : skin, 0, .992, 0, .2, .03, .2); f.on('Head'); const hk = s.head && s.head[0];
  if (hk) HEAD[hk](f, s.head[1] || skin, s.head[2] || 'bk', s.head[3]); else { f.box(skin, 0, HY, 0, .46, .42, .42, { b: .05 }); if (!s.hair && !s.hat) f.stud(skin, 0, HT, 0, .1); }
  if (!hk || s.face !== 'smile' && !/^(tv|bulb|cam|dome|visor)$/.test(hk)) { if (!hk) for (const k of s.face.split('+')) { const [n, c] = k.split(':'); FACE[n](f, c || (s.hair ? s.hair[1] : 'db')); } }
  if (s.hair) HAIR[s.hair[0]](f, s.hair[1], s.hair[2] || s.hair[1], !!s.hat); if (s.hat) HAT[s.hat[0]](f, s.hat[1], s.hat[2] || s.hat[1], s.hat[3]);
  for (const [k, x] of [['R', -1], ['L', 1]]) if (hold[k]) { f.on('Fore' + k); const q = hold[k]; HOLD[q[0]](f, x * .295, .715, .235, q[1], q[2], x); }
  for (const b of s.back || []) { f.on('Torso'); BACK[b[0]](f, b[1], b[2] || b[1]); }
  return f;
}
const eye = (f, x, y, c = 'bk', w = .05, h = .075) => { f.box(c, x, y, FZ + .002, w, h, .014, { b: .006 }); f.box('w', x + .01, y + h * .22, FZ + .01, w * .34, h * .26, .006, { b: 0 }); };
const FACE = {
  smile(f) { f.two(x => eye(f, x * .09, HY + .03)); f.box('bk', 0, HY - .095, FZ, .11, .018, .012, { b: 0 }).two(x => f.box('bk', x * .062, HY - .083, FZ, .018, .026, .012, { b: 0 })); },
  grin(f) { f.two(x => eye(f, x * .09, HY + .035)); f.box('bk', 0, HY - .09, FZ, .17, .07, .012, { b: 0 }).box('w', 0, HY - .078, FZ + .004, .146, .034, .012, { b: 0 }); },
  laugh(f) { f.two(x => f.box('bk', x * .09, HY + .04, FZ, .065, .018, .012, { b: 0 }).box('bk', x * .09 - .03, HY + .028, FZ, .016, .02, .012, { b: 0 }).box('bk', x * .09 + .03, HY + .028, FZ, .016, .02, .012, { b: 0 })); f.box('dr', 0, HY - .09, FZ, .14, .08, .012, { b: 0 }).box('pk', 0, HY - .112, FZ + .004, .09, .03, .012, { b: 0 }); },
  calm(f) { f.two(x => eye(f, x * .09, HY + .03)); f.box('bk', 0, HY - .09, FZ, .09, .016, .012, { b: 0 }); },
  stern(f, c) { f.two(x => { eye(f, x * .09, HY + .02, 'bk', .05, .06); f.box(c, x * .09, HY + .085, FZ, .09, .024, .016, { b: 0, r: [0, 0, x * .28] }); }); f.box('bk', 0, HY - .1, FZ, .1, .018, .012, { b: 0 }); },
  mad(f, c) { f.two(x => { eye(f, x * .09, HY + .02, 'bk', .05, .055); f.box(c, x * .09, HY + .075, FZ, .1, .03, .018, { b: 0, r: [0, 0, x * .42] }); }); f.box('bk', 0, HY - .1, FZ, .15, .06, .012, { b: 0 }).box('w', 0, HY - .1, FZ + .004, .13, .036, .012, { b: 0 }); for (const x of [-.033, 0, .033]) f.box('bk', x, HY - .1, FZ + .009, .008, .036, .008, { b: 0 }); },
  sad(f, c) { f.two(x => { eye(f, x * .09, HY + .02); f.box(c, x * .09, HY + .09, FZ, .08, .02, .016, { b: 0, r: [0, 0, -x * .3] }); }); f.box('bk', 0, HY - .09, FZ, .09, .018, .012, { b: 0 }).two(x => f.box('bk', x * .052, HY - .102, FZ, .018, .024, .012, { b: 0 })); },
  oh(f) { f.two(x => eye(f, x * .09, HY + .04, 'bk', .055, .085)); f.cyl('dr', 0, HY - .095, FZ, .035, .014, { r: [Math.PI / 2, 0, 0], s: 10, b: 0 }); },
  wink(f) { eye(f, .09, HY + .03); f.box('bk', -.09, HY + .03, FZ, .07, .018, .012, { b: 0 }); f.box('bk', .01, HY - .095, FZ, .12, .018, .012, { b: 0 }).box('bk', .07, HY - .08, FZ, .018, .03, .012, { b: 0 }); },
  lash(f) { f.two(x => { eye(f, x * .09, HY + .03, 'bk', .052, .078); f.box('bk', x * .125, HY + .068, FZ, .035, .014, .012, { b: 0, r: [0, 0, x * .5] }); }); f.box('rd', 0, HY - .095, FZ, .09, .024, .012, { b: 0 }).two(x => f.box('rd', x * .05, HY - .085, FZ, .018, .018, .012, { b: 0 })); },
  sleepy(f) { f.two(x => f.box('bk', x * .09, HY + .02, FZ, .07, .016, .012, { b: 0 })); f.cyl('dr', 0, HY - .09, FZ, .022, .014, { r: [Math.PI / 2, 0, 0], s: 8, b: 0 }); },
  dots(f) { f.two(x => f.box('bk', x * .1, HY + .01, FZ, .034, .034, .012, { b: 0 })); f.box('bk', 0, HY - .05, FZ, .05, .012, .012, { b: 0 }); },
  fang(f) { f.two(x => { f.box('gc', x * .09, HY + .03, FZ, .06, .05, .014, { b: 0 }); f.box('bk', x * .09, HY + .075, FZ, .09, .024, .016, { b: 0, r: [0, 0, x * .35] }); }); f.box('bk', 0, HY - .08, FZ, .15, .026, .012, { b: 0 }).two(x => f.box('w', x * .05, HY - .105, FZ + .002, .022, .04, .014, { b: 0 })); },
  skull(f) { f.two(x => f.box('bk', x * .095, HY + .03, FZ - .004, .1, .1, .02, { b: 0 })); f.box('bk', 0, HY - .045, FZ, .035, .04, .012, { b: 0 }).box('bk', 0, HY - .12, FZ, .2, .05, .012, { b: 0 }); for (const x of [-.07, -.035, 0, .035, .07]) f.box('w', x, HY - .12, FZ + .004, .024, .04, .012, { b: 0 }); },
  zombie(f) { eye(f, .09, HY + .04, 'bk', .07, .08); f.box('w', -.09, HY + .03, FZ, .08, .09, .014, { b: 0 }).box('bk', -.08, HY + .03, FZ + .006, .025, .03, .012, { b: 0 }); f.box('bk', .01, HY - .1, FZ, .15, .05, .012, { b: 0, r: [0, 0, .12] }).box('w', .04, HY - .085, FZ + .004, .025, .025, .012, { b: 0 }); },
  cyclops(f) { f.cyl('w', 0, HY + .05, FZ, .1, .02, { r: [Math.PI / 2, 0, 0], s: 16 }).cyl('gr', 0, HY + .05, FZ + .012, .055, .012, { r: [Math.PI / 2, 0, 0], s: 12, b: 0 }).cyl('bk', 0, HY + .05, FZ + .018, .028, .012, { r: [Math.PI / 2, 0, 0], s: 10, b: 0 }); f.box('bk', 0, HY - .11, FZ, .16, .03, .012, { b: 0 }).box('w', .05, HY - .1, FZ + .004, .024, .035, .012, { b: 0 }); },
  three(f) { for (const x of [-.12, 0, .12]) f.cyl('w', x, HY + .05, FZ, .05, .016, { r: [Math.PI / 2, 0, 0], s: 12 }).cyl('bk', x, HY + .05, FZ + .012, .024, .01, { r: [Math.PI / 2, 0, 0], s: 8, b: 0 }); f.box('bk', 0, HY - .09, FZ, .2, .05, .012, { b: 0 }); for (const x of [-.06, 0, .06]) f.box('w', x, HY - .08, FZ + .004, .025, .025, .012, { b: 0 }); },
  alien(f) { f.two(x => f.box('bk', x * .1, HY + .03, FZ, .12, .08, .016, { b: .01, r: [0, 0, x * .45] }).box('w', x * .11, HY + .05, FZ + .008, .025, .02, .012, { b: 0 })); f.box('bk', 0, HY - .11, FZ, .05, .014, .012, { b: 0 }); },
  glow(f, c) { f.two(x => f.box('gl', x * .09, HY + .03, FZ, .075, .05, .016, { b: 0 })); },
  glowr(f) { f.two(x => f.box('gc', x * .09, HY + .03, FZ, .08, .045, .016, { b: 0, r: [0, 0, x * .3] })); },
  glasses(f, c) { f.two(x => { for (const [a, b, w, h] of [[0, .05, .12, .016], [0, -.05, .12, .016], [.056, 0, .016, .1], [-.056, 0, .016, .1]]) f.box('bk', x * .09 + a, HY + .03 + b, FZ + .012, w, h, .02, { b: 0 }); f.box('bk', x * .225, HY + .05, .1, .02, .02, .22, { b: 0 }); }); f.box('bk', 0, HY + .045, FZ + .012, .06, .016, .02, { b: 0 }); },
  shades(f) { f.two(x => f.box('bk', x * .09, HY + .03, FZ + .012, .14, .085, .03, { b: .008 }).box('bk', x * .228, HY + .05, .1, .02, .03, .24, { b: 0 })); f.box('bk', 0, HY + .055, FZ + .012, .06, .02, .028, { b: 0 }); },
  goggles(f, c) { f.two(x => f.cyl('dg', x * .095, HY + .04, FZ + .012, .075, .04, { r: [Math.PI / 2, 0, 0], s: 14 }).cyl('gl', x * .095, HY + .04, FZ + .032, .055, .012, { r: [Math.PI / 2, 0, 0], s: 12, b: 0 })); f.box(c === 'db' ? 'bk' : c, 0, HY + .04, 0, .476, .05, .436, { b: 0 }); },
  patch(f) { f.box('bk', .09, HY + .035, FZ + .008, .11, .1, .02, { b: .01 }).box('bk', 0, HY + .1, 0, .472, .025, .432, { b: 0 }); },
  monocle(f) { f.cyl('go', -.09, HY + .03, FZ + .008, .065, .016, { r: [Math.PI / 2, 0, 0], s: 14 }).cyl('sk', -.09, HY + .03, FZ + .014, .05, .014, { r: [Math.PI / 2, 0, 0], s: 12, b: 0 }); f.box('bk', -.085, HY + .03, FZ + .024, .04, .05, .008, { b: 0 }).box('go', -.15, HY - .06, FZ + .004, .008, .12, .008, { b: 0 }); },
  must(f, c) { f.two(x => f.box(c, x * .052, HY - .055, FZ + .014, .1, .04, .04, { r: [0, 0, -x * .22] })); },
  handle(f, c) { f.two(x => f.box(c, x * .05, HY - .055, FZ + .014, .095, .034, .036).box(c, x * .11, HY - .03, FZ + .014, .03, .05, .034)); },
  beard(f, c) { f.box(c, 0, HY - .175, .05, .472, .16, .36, { b: .03 }).box(c, 0, HY - .05, FZ + .012, .2, .035, .04).box(c, 0, HY - .2, FZ, .26, .12, .08, { b: .02 }); f.box('dr', 0, HY - .098, FZ + .034, .09, .024, .012, { b: 0 }); },
  long(f, c) { FACE.beard(f, c); f.box(c, 0, HY - .33, FZ + .01, .24, .2, .09, { t: [1, 1] }).box(c, 0, HY - .46, FZ + .015, .14, .1, .07); },
  goat(f, c) { f.box(c, 0, HY - .18, FZ + .01, .1, .1, .06); },
  blush(f) { f.two(x => f.box('pk', x * .16, HY - .045, FZ, .06, .03, .01, { b: 0 })); },
  freck(f) { f.two(x => { for (const [a, b] of [[0, 0], [.025, .014], [-.02, .018]]) f.box('um', x * .15 + a, HY - .035 + b, FZ, .012, .012, .008, { b: 0 }); }); },
  nose(f, c) { f.box(c === 'db' ? f.skin : c, 0, HY - .025, FZ + .025, .05, .06, .06); },
  clown(f) { f.ball('rd', 0, HY - .02, FZ + .04, .045); f.two(x => f.box('bl', x * .09, HY + .035, FZ - .002, .03, .15, .012, { b: 0 })); },
  scar(f) { f.box('pk', .1, HY + .02, FZ + .012, .016, .17, .01, { b: 0, r: [0, 0, .25] }); },
  paint(f, c) { f.two(x => f.box(c, x * .15, HY - .035, FZ, .1, .022, .012, { b: 0 }).box(c, x * .15, HY - .07, FZ, .1, .022, .012, { b: 0 })); },
  warp(f, c) { f.box(c, 0, HY + .035, .004, .466, .1, .42, { b: 0 }); f.two(x => eye(f, x * .09, HY + .03, 'bk', .05, .06)); },
  mask(f, c) { f.box(c, 0, HY - .11, .01, .472, .2, .43, { b: .03 }); },
  none() { }
};
