/* ---------------- sides and corners to pull: a corner changes the whole size, a side changes one direction */
const gripB = el('div', { class: 'grips', 'aria-hidden': 'true' }), gripL = []; let pull = null;
for (const y of [0, 1]) for (const x of [0, 1]) for (const z of [0, 1]) gripL.push({ k: [x, y, z] });
for (const [n, k] of [[0, [1, .5, .5]], [0, [0, .5, .5]], [2, [.5, .5, 1]], [2, [.5, .5, 0]], [1, [.5, 1, .5]]]) gripL.push({ k, ax: n });
for (const q of gripL) { q.b = el('i', { class: q.ax === undefined ? 'cn' : 'sd', title: q.ax === undefined ? 'Drag to change the size' : ['Drag to change the width', 'Drag to change the height', 'Drag to change the depth'][q.ax] }); gripB.append(q.b); q.b.addEventListener('pointerdown', e => pullStart(e, q)); }
const gripV = (q, B) => new V3(B.min.x + (B.max.x - B.min.x) * q.k[0], B.min.y + (B.max.y - B.min.y) * q.k[1], B.min.z + (B.max.z - B.min.z) * q.k[2]);
const toPx = v => { v.project(world.cam); return [(v.x + 1) / 2 * view.clientWidth, (1 - v.y) / 2 * view.clientHeight, v.z]; };
function gripBox() {                                  // one object keeps its own box, several share one
  const L = [...sel].map(id => world.objs.get(id)).filter(e => e && !e.bb.isEmpty() && !e.o.lock); if (!L.length || L.length !== sel.size) return null;
  if (L.length === 1) { const e = L[0]; e.g.updateMatrixWorld(); return { B: e.bb, m: e.g.matrixWorld, L, one: true }; }
  const B = new T.Box3(), c = new V3(); for (const e of L) { e.g.updateMatrixWorld(); for (let i = 0; i < 8; i++) B.expandByPoint(c.set(i & 1 ? e.bb.max.x : e.bb.min.x, i & 2 ? e.bb.max.y : e.bb.min.y, i & 4 ? e.bb.max.z : e.bb.min.z).applyMatrix4(e.g.matrixWorld)); } return { B, m: new T.Matrix4(), L, one: false };
}
function grips() {
  if (!gripB.parentNode) view.append(gripB); const on = !game && sel.size && ['select', 'move', 'scale'].includes(tool) && !placing && !(grab && !pull), G2 = on ? gripBox() : null; gripB.style.display = G2 ? '' : 'none'; if (!G2) return; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (const q of gripL) { const s = q.s = toPx(gripV(q, G2.B).applyMatrix4(G2.m)); if (q.ax === undefined) { x0 = Math.min(x0, s[0]); x1 = Math.max(x1, s[0]); y0 = Math.min(y0, s[1]); y1 = Math.max(y1, s[1]); } } const small = Math.max(x1 - x0, y1 - y0) < 56;
  for (const q of gripL) { const s = q.s, no = s[2] > 1 || q.ax !== undefined && (!G2.one || small || Math.max(...gripL.slice(0, 8).map(c => Math.hypot(c.s[0] - s[0], c.s[1] - s[1]))) < 18) || small && q.k[1] === 0; q.b.style.display = no ? 'none' : ''; q.b.style.transform = `translate(${s[0].toFixed(1)}px,${s[1].toFixed(1)}px)`; }
}
function pullStart(e, q) {
  if (e.button) return; const G2 = gripBox(); if (!G2) return; e.preventDefault(); e.stopPropagation(); q.b.setPointerCapture(e.pointerId); orbit.enabled = false; const r = view.getBoundingClientRect(), B = G2.B.clone(), m = G2.m.clone(), L = G2.L.map(x => x.o).map(o => ({ o, s: [...o.s], p: [...o.p] }));
  const A = new V3((B.min.x + B.max.x) / 2, B.min.y, (B.min.z + B.max.z) / 2); if (q.ax === 0 || q.ax === 2) { const n = 'xyz'[q.ax]; A[n] = q.k[q.ax] ? B.min[n] : B.max[n]; }      // what stays where it is: the far side, or the spot it stands on
  const H2 = gripV(q, B), at = A.clone().applyMatrix4(m), a2 = toPx(at.clone()), h2 = toPx(H2.clone().applyMatrix4(m)); let b2 = a2; if (q.ax !== undefined) { const f = H2.clone(), n = 'xyz'[q.ax]; f[n] = A[n]; b2 = toPx(f.applyMatrix4(m)); }
  pull = { q, L, A, at, one: G2.one, m, a: q.ax === undefined ? a2 : b2, h: h2, r, off: [e.clientX - r.left - h2[0], e.clientY - r.top - h2[1]], moved: false }; wake();
  const mv = e => { if (!pull) return; const d = pull, px = e.clientX - d.r.left - d.off[0], py = e.clientY - d.r.top - d.off[1], vx = d.h[0] - d.a[0], vy = d.h[1] - d.a[1], l2 = vx * vx + vy * vy || 1, k = clamp(((px - d.a[0]) * vx + (py - d.a[1]) * vy) / l2, .02, 60); d.moved = true;
    for (const t of d.L) { const lim = x => r3(clamp(x, .02, 200)); if (d.one) { t.o.s = d.q.ax === undefined ? t.s.map(x => lim(x * k)) : t.s.map((x, i) => i === d.q.ax ? lim(x * k) : x); const g = world.objs.get(t.o.id).g, q4 = g.quaternion, off = d.A.clone().multiply(new V3(...t.s)).applyQuaternion(q4), off2 = d.A.clone().multiply(new V3(...t.o.s)).applyQuaternion(q4); t.o.p = [0, 1, 2].map(i => r3(t.p[i] + off.getComponent(i) - off2.getComponent(i))); } else { t.o.s = t.s.map(x => lim(x * k)); t.o.p = t.p.map((v, i) => r3(d.at.getComponent(i) + (v - d.at.getComponent(i)) * k)); } world.place(world.objs.get(t.o.id)); }
    hint('Size ' + Math.round(k * 100) + '%'); liveFields(); wake(); };
  const up = () => { q.b.removeEventListener('pointermove', mv); q.b.removeEventListener('pointerup', up); q.b.removeEventListener('pointercancel', up); const d = pull; pull = null; orbit.enabled = true; hint(''); if (d && d.moved) { world.terrain.refresh(); commit(); marks(); gizmo(); drawRight(); } wake(); };
  q.b.addEventListener('pointermove', mv); q.b.addEventListener('pointerup', up); q.b.addEventListener('pointercancel', up);
}

