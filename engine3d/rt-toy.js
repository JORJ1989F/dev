/* 4K Game Dev Studio, 3D half. Toys: characters and pieces from finished games, one skinned model each. A toy keeps its model in the game file.
   t: { id, name, tall, j: { n: joints, m: size, g: parts }, d: packed model, rig: how it moves (human unless it says quad or bat), prop: 1 for a piece that is not alive, soft: 1 for one you can walk through, b: its job }
   Produced by Jack Orville Rose Jr. */
(() => {
'use strict';
const T = THREE, G = GDS3, A = G.ASSETS, V3 = T.Vector3;
/* unpacks raw deflate in one go, so a level can be built without waiting */
const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], DX = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], CO = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
const huff = L => { const c = new Uint16Array(16), o = new Uint16Array(16), s = new Uint16Array(L.length); for (const l of L) c[l]++; c[0] = 0; for (let i = 1; i < 16; i++) o[i] = o[i - 1] + c[i - 1]; for (let i = 0; i < L.length; i++) if (L[i]) s[o[L[i]]++] = i; return { c, s }; };
const inflate = b => {
  let out = new Uint8Array(b.length * 4 + 1024), n = 0, p = 0, bit = 0, buf = 0; const bits = k => { while (bit < k) { buf |= b[p++] << bit; bit += 8; } const v = buf & (1 << k) - 1; buf >>>= k; bit -= k; return v; }, room = k => { if (n + k > out.length) { const q = new Uint8Array(Math.max(out.length * 2, n + k)); q.set(out); out = q; } };
  const sym = h => { let c = 0, f = 0, i = 0; for (let l = 1; l < 16; l++) { if (!bit) { buf = b[p++]; bit = 8; } c |= buf & 1; buf >>>= 1; bit--; const k = h.c[l]; if (c - k < f) return h.s[i + c - f]; i += k; f = f + k << 1; c <<= 1; } throw new Error('damaged model'); };
  let last; do { last = bits(1); const t = bits(2); if (!t) { buf = bit = 0; const l = b[p] | b[p + 1] << 8; p += 4; room(l); out.set(b.subarray(p, p + l), n); n += l; p += l; continue; }
    let hl, hd; if (t === 1) { const L = new Uint8Array(288); L.fill(8, 0, 144); L.fill(9, 144, 256); L.fill(7, 256, 280); L.fill(8, 280); hl = huff(L); hd = huff(new Uint8Array(30).fill(5)); } else { const a = bits(5) + 257, d = bits(5) + 1, c = bits(4) + 4, q = new Uint8Array(19); for (let i = 0; i < c; i++) q[CO[i]] = bits(3); const h = huff(q), L = new Uint8Array(a + d); for (let i = 0; i < a + d;) { const s = sym(h); if (s < 16) L[i++] = s; else { const v = s === 16 ? L[i - 1] : 0, r = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); L.fill(v, i, i + r); i += r; } } hl = huff(L.subarray(0, a)); hd = huff(L.subarray(a)); }
    for (;;) { const s = sym(hl); if (s < 256) { room(1); out[n++] = s; } else if (s === 256) break; else { const l = LB[s - 257] + bits(LX[s - 257]), e = sym(hd), d = DB[e] + bits(DX[e]); room(l); for (let i = 0; i < l; i++, n++) out[n] = out[n - d]; } }
  } while (!last); return out.slice(0, n);
};
const lin = Float32Array.from({ length: 256 }, (_, i) => i / 255 <= .04045 ? i / 255 / 12.92 : ((i / 255 + .055) / 1.055) ** 2.4), al = o => o + 3 & ~3;
/* what stops you: the piece cut into upright slices, each as tall and as deep as what is in it, so an arch can be walked through */
const columns = (P, I, B) => {
  const n = 9, w = (B.max.x - B.min.x) / n || .01, S = Array.from({ length: n }, () => [1e9, -1e9, 1e9, -1e9]), H = B.max.y - B.min.y || .01;
  for (let i = 0; i < I.length; i += 3) { const a = I[i] * 3, b = I[i + 1] * 3, c = I[i + 2] * 3, m = Math.min(12, Math.ceil(Math.max(Math.abs(P[a] - P[b]), Math.abs(P[b] - P[c]), Math.abs(P[c] - P[a]), .01) / w * 1.5)); for (let u = 0; u <= m; u++) for (let v = 0; v <= m - u; v++) { const f = u / m, g = v / m, h = 1 - f - g, x = P[a] * f + P[b] * g + P[c] * h, y = P[a + 1] * f + P[b + 1] * g + P[c + 1] * h, z = P[a + 2] * f + P[b + 2] * g + P[c + 2] * h, s = S[Math.min(n - 1, Math.max(0, (x - B.min.x) / w | 0))]; if (y < s[0]) s[0] = y; if (y > s[1]) s[1] = y; if (z < s[2]) s[2] = z; if (z > s[3]) s[3] = z; } }
  const out = []; let c = null; S.forEach((s, i) => { if (s[0] > s[1]) { c = null; return; } if (c && Math.abs(c.s[0] - s[0]) < H * .08 && Math.abs(c.s[1] - s[1]) < H * .08) { c.n++; c.s = [Math.min(c.s[0], s[0]), Math.max(c.s[1], s[1]), Math.min(c.s[2], s[2]), Math.max(c.s[3], s[3])]; } else out.push(c = { i, n: 1, s: s.slice() }); });
  return out.map(q => ({ k: 'box', p: [B.min.x + (q.i + q.n / 2) * w, (q.s[0] + q.s[1]) / 2, (q.s[2] + q.s[3]) / 2], s: [q.n * w, Math.max(.04, q.s[1] - q.s[0]), Math.max(.04, (q.s[3] - q.s[2]) * .92)], r: [0, 0, 0] }));
};
/* the model as one skin for the screen, and as a set of stiff parts for files and other engines. Parts overlap at the joints, so nothing gapes when they turn. */
const build = t => {
  const s = atob(t.d), u = new Uint8Array(s.length); for (let i = 0; i < u.length; i++) u[i] = s.charCodeAt(i); const b = inflate(u), J = t.j, N = J.n, at = {}; for (const [n, p, q] of N) at[n] = p ? at[p].clone().add(new V3(...q)) : new V3(...q);
  const P = [], Q = [], X = [], SI = [], SW = [], I = [], gr = [], part = N.map(() => []);
  for (const [mat, m, ic, off] of J.g) {
    let o = off; const base = P.length / 3, p = new Int16Array(b.buffer, o, m * 3); o = al(o + m * 6); const q = new Int8Array(b.buffer, o, m * 3); o = al(o + m * 3); const c = new Uint8Array(b.buffer, o, m * 3); o = al(o + m * 3); const w = new Uint8Array(b.buffer, o, m * 3); o = al(o + m * 3); const x = m > 65535 ? new Uint32Array(b.buffer, o, ic) : new Uint16Array(b.buffer, o, ic);
    for (let i = 0; i < m * 3; i++) { P.push(p[i] / 32767 * J.m); Q.push(q[i] / 127); X.push(lin[c[i]]); } for (let i = 0; i < m; i++) { const k = w[i * 3 + 2] / 255; SI.push(w[i * 3], w[i * 3 + 1], 0, 0); SW.push(k, 1 - k, 0, 0); }
    gr.push([mat, I.length, ic]); for (let i = 0; i < ic; i += 3) { const v = [x[i], x[i + 1], x[i + 2]]; I.push(base + v[0], base + v[1], base + v[2]); if (N.length > 1) { const seen = new Set(); for (const e of v) { const k = w[e * 3 + 2]; if (k > 12) seen.add(w[e * 3]); if (k < 243) seen.add(w[e * 3 + 1]); } for (const e of seen) (part[e][gr.length - 1] || (part[e][gr.length - 1] = [])).push(base + v[0], base + v[1], base + v[2]); } else (part[0][gr.length - 1] || (part[0][gr.length - 1] = [])).push(base + v[0], base + v[1], base + v[2]); }
  }
  const F = (a, n) => new T.Float32BufferAttribute(a, n), geo = new T.BufferGeometry(); geo.setAttribute('position', F(P, 3)); geo.setAttribute('normal', F(Q, 3)); geo.setAttribute('color', F(X, 3)); geo.setAttribute('skinIndex', new T.Uint16BufferAttribute(SI, 4)); geo.setAttribute('skinWeight', F(SW, 4)); geo.setIndex(I); const mats = gr.map((g, i) => { geo.addGroup(g[1], g[2], i); return { mat: g[0] }; }); geo.computeBoundingBox(); geo.computeBoundingSphere();
  const nodes = N.map(([name, parent, pos], k) => { const g = new T.BufferGeometry(), p = [], q = [], x = [], ix = [], map = new Map(), ms = [], c = at[name]; part[k].forEach((L, gi) => { const st = ix.length; for (const v of L) { let e = map.get(v); if (e === undefined) { map.set(v, e = p.length / 3); p.push(P[v * 3] - c.x, P[v * 3 + 1] - c.y, P[v * 3 + 2] - c.z); q.push(Q[v * 3], Q[v * 3 + 1], Q[v * 3 + 2]); x.push(X[v * 3], X[v * 3 + 1], X[v * 3 + 2]); } ix.push(e); } g.addGroup(st, ix.length - st, ms.length); ms.push({ mat: gr[gi][0] }); });
    g.setAttribute('position', F(p, 3)); g.setAttribute('normal', F(q, 3)); g.setAttribute('color', F(x, 3)); g.setIndex(ix); if (p.length) { g.computeBoundingBox(); g.computeBoundingSphere(); } return { name, pos: [...pos], parent: parent || null, geo: g, mats: ms }; });
  const cols = t.prop && !t.soft ? columns(P, I, geo.boundingBox) : [];
  return { nodes, cols, skin: N.length > 1 ? { geo, mats, inv: N.map(n => new T.Matrix4().makeTranslation(-at[n[0]].x, -at[n[0]].y, -at[n[0]].z)), names: N.map(n => n[0]) } : null };
};
G.toy = t => (G.toys2 = 1, A[t.id]) || (A[t.id] = { id: t.id, name: t.name, group: 'Toys', cut: 1, toy: 1, beh: t.b || [], src: G.KIT, ...(t.prop ? {} : { rig: t.rig || 'human', h: Math.max(t.rig ? .35 : .9, Math.min(2.1, t.tall || 1.6)) * .97, rad: t.rig ? Math.max(.25, Math.min(.7, (t.tall || 1) * .45)) : .34 }), build: k => { const m = build(t); k.done = () => m; } });
const use0 = G.useVariants; G.useVariants = p => { for (const t of p.toys || []) G.toy(t); use0(p); };
/* capes, sails and tents are one sheet thick, so a skin shows from both sides */
const BOTH = new WeakMap(), both = m => { if (!m || m.side === T.DoubleSide) return m; let q = BOTH.get(m); if (!q) { q = m.clone(); q.onBeforeCompile = m.onBeforeCompile; q.customProgramCacheKey = m.customProgramCacheKey; q.side = T.DoubleSide; q.shadowSide = T.FrontSide; BOTH.set(m, q); } return q; };
/* one skin over the joints of a figure. g holds the joints, n finds them by name. */
G.skinOn = (g, n, k, mats) => { const s = k.skin, m = new T.SkinnedMesh(s.geo, s.mats.map(q => both(mats(q.mat)))); m.bind(new T.Skeleton(s.names.map(q => n[q]), s.inv), new T.Matrix4()); m.boundingSphere = new T.Sphere(s.geo.boundingSphere.center.clone(), s.geo.boundingSphere.radius * 1.5); m.castShadow = m.receiveShadow = true; m.name = 'Skin'; g.add(m); return m; };
const add0 = G.World.prototype.add; G.World.prototype.add = function (o) { const e = add0.call(this, o); if (e && e.k.skin) { const m = G.skinOn(e.g, e.nodes, e.k, q => this.mats.get(q, '#ffffff')); m.userData.id = o.id; m.visible = !(e.asset.ghost && !this.editor); } return e; };
G.inflate = inflate;
})();
