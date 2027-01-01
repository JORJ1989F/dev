/* =====================================================================
   STORY AND COUNTERS: what a game keeps track of, what people say, and how
   it ends. Produced by Jack Orville Rose Jr.
   ===================================================================== */
const slug9 = (v, d) => String(v || d || '').toLowerCase().replace(/[^a-z0-9]+/g, '').slice(0, 20);
function normStory(p, out) {
  const T9 = (v, n) => String(v == null ? '' : v).slice(0, n), pic = a => typeof a === 'string' && (CAT_BY_ID[a] || (a.indexOf('img:') === 0 && out.assets[a.slice(4)])) ? a : '';
  out.story = T9(p.story, 1200); out.counters = []; for (const c of (Array.isArray(p.counters) ? p.counters.slice(0, 40) : [])) { const id = slug9(c && c.id, c && c.name); if (!id || out.counters.some(q => q.id === id)) continue; out.counters.push({ id: id, name: T9(c.name || id, 40), icon: pic(c.icon), start: Math.round(num(c.start, 0, -99999, 99999)), show: c.show !== false, level: !!c.level, goal: Math.round(num(c.goal, 0, 0, 99999)) }); }
  const has9 = id => out.counters.some(c => c.id === id) ? id : '';
  out.endings = (Array.isArray(p.endings) ? p.endings.slice(0, 20) : []).filter(Boolean).map(e => ({ title: T9(e.title, 80), text: T9(e.text, 2000), count: has9(e.count), op: e.op === 'below' ? 'below' : 'least', n: Math.round(num(e.n, 1, -99999, 99999)), pic: pic(e.pic) }));
  out.achs = (Array.isArray(p.achs) ? p.achs.slice(0, 60) : []).filter(Boolean).map((e, i) => ({ id: slug9(e.id, 'a' + i), name: T9(e.name, 50), text: T9(e.text, 140), icon: pic(e.icon), when: ['level', 'finish', 'all', 'nohit', 'time', 'score', 'count', 'foes', 'secret', 'quest', 'stars'].indexOf(e.when) >= 0 ? e.when : 'finish', n: Math.round(num(e.n, 1, 0, 9999999)), key: T9(e.key, 24) }));
  out.quests = (Array.isArray(p.quests) ? p.quests.slice(0, 40) : []).filter(Boolean).map((e, i) => ({ id: slug9(e.id, 'q' + i), name: T9(e.name, 60), text: T9(e.text, 300), count: has9(e.count), n: Math.round(num(e.n, 1, 1, 99999)), gives: ['none', 'heart', 'key', 'coins', 'shield', 'star', 'vessel', 'sword', 'bow', 'bombs', 'lamp', 'glove', 'fins', 'arrows', 'shells'].indexOf(e.gives) >= 0 ? e.gives : 'none', score: Math.round(num(e.score, 0, 0, 1000000)), auto: !!e.auto }));
  out.hud = { font: p.hud && typeof FONTS[p.hud.font] === 'object' ? p.hud.font : 'clean', size: num(p.hud && p.hud.size, 1, 0.6, 2.2), text: num(p.hud && p.hud.text, 1, 0.6, 2.2), icon: p.hud && p.hud.icon === 'coin' ? 'coin' : 'own', bub: BUBS[p.hud && p.hud.bub] ? p.hud.bub : 'classic', talkbox: BUBS[p.hud && p.hud.talkbox] ? p.hud.talkbox : 'plain', signbox: BUBS[p.hud && p.hud.signbox] ? p.hud.signbox : 'plain', says: ['above', 'top', 'bottom'].indexOf(p.hud && p.hud.says) >= 0 ? p.hud.says : 'above' };
  out.screens = normScreens(p.screens, p); out.two = !!p.two; out.best = p.best !== false; if (p.board && typeof p.board.url === 'string' && /^https:\/\//.test(p.board.url)) out.board = { url: p.board.url.slice(0, 300), key: T9(p.board.key, 400) }; if (p.map && typeof p.map === 'object') out.map = { on: !!p.map.on, bg: BG_BY_ID[p.map.bg] ? p.map.bg : 'day', pic: pic(p.map.pic), nodes: (Array.isArray(p.map.nodes) ? p.map.nodes.slice(0, 120) : []).filter(Boolean).map(q => ({ id: T9(q.id, 24), x: num(q.x, 0.5, 0, 1), y: num(q.y, 0.5, 0, 1) })) };
}
/* A conversation is kept as text on the piece: { sets: [{ count, op, n, lines: [{ w: who, a: portrait, t: words, c: [{ t, go, count, by, on, give }], go, count, by, on, give, quest }] }] }. The first set whose condition fits is used. */
const _talks = new Map();
function talkOf(s) {
  if (!s) return null; let t = _talks.get(s); if (t !== undefined) return t; t = null; try { const j = JSON.parse(s), L = (j.sets || []).slice(0, 20).map(q => ({ count: String(q.count || ''), op: q.op === 'below' ? 'below' : 'least', n: +q.n || 0, on: q.on || '', lines: (q.lines || []).slice(0, 80).map(l => ({ w: String(l.w || '').slice(0, 40), a: String(l.a || ''), t: String(l.t || '').slice(0, 600), go: l.go == null ? '' : String(l.go), count: l.count || '', by: +l.by || 1, on: l.on || '', give: l.give || '', quest: l.quest || '', c: (l.c || []).slice(0, 5).map(c => ({ t: String(c.t || '').slice(0, 90), go: c.go == null ? '' : String(c.go), count: c.count || '', by: +c.by || 1, on: c.on || '', give: c.give || '', quest: c.quest || '' })) })) })).filter(q => q.lines.length); if (L.length) t = { sets: L }; } catch (e) { t = null; }
  if (_talks.size > 300) _talks.clear(); _talks.set(s, t); return t;
}
ROLES.sign.help = 'Says something when the player is near: a short message, or a conversation with portraits and choices.';
/* ---------- what a shot looks like ---------- */
const SHOTS = { bar: 'Bar', ball: 'Ball', bubble: 'Bubble', star: 'Star', fire: 'Fireball', snow: 'Snowball', arrow: 'Arrow', laser: 'Laser beam', leaf: 'Leaf', note: 'Music note', heart: 'Heart', bolt: 'Lightning', bone: 'Bone', bread: 'Bread roll', rock: 'Stone', feather: 'Feather' };
function shotPic(c, kind, x, y, vx, vy, col, k, t) {
  c.save(); c.translate(x, y); c.scale(k, k); const a = Math.atan2(vy || 0, vx || 1), spin = t * 9; c.lineJoin = 'round';
  const ink = 'rgba(20,18,30,.75)', dot = (r, f, s) => { c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = 4; c.stroke(); } }, poly = (P, f) => { c.beginPath(); for (let i = 0; i < P.length; i += 2) if (i) c.lineTo(P[i], P[i + 1]); else c.moveTo(P[i], P[i + 1]); c.closePath(); c.fillStyle = f; c.fill(); c.strokeStyle = ink; c.lineWidth = 4; c.stroke(); };
  if (kind === 'ball') { dot(20, col, ink); c.translate(-6, -7); dot(6, 'rgba(255,255,255,.8)'); }
  else if (kind === 'bubble') { const w = 1 + Math.sin(t * 10 + x * 0.01) * 0.06; c.scale(w, 2 - w); c.globalAlpha *= 0.35; dot(28, col); c.globalAlpha /= 0.35; c.beginPath(); c.arc(0, 0, 28, 0, TAU); c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.stroke(); c.beginPath(); c.arc(-2, -2, 19, 3.5, 4.6); c.lineWidth = 6; c.stroke(); }
  else if (kind === 'star') { c.rotate(spin); const P = []; for (let i = 0; i < 10; i++) { const r = i % 2 ? 12 : 27; P.push(Math.sin(i * TAU / 10) * r, -Math.cos(i * TAU / 10) * r); } poly(P, col); }
  else if (kind === 'fire') { c.rotate(a); poly([24, 0, 8, -19, -14, -15, -46 - Math.sin(t * 40) * 8, 0, -14, 15, 8, 19], '#ff6a2f'); c.scale(0.55, 0.55); poly([24, 0, 8, -19, -14, -15, -40, 0, -14, 15, 8, 19], '#ffe08a'); }
  else if (kind === 'snow') { dot(21, '#f4faff', '#9fc4e6'); c.rotate(spin * 0.5); c.translate(-7, -5); dot(5, '#d5e6f6'); c.translate(13, 9); dot(4, '#d5e6f6'); }
  else if (kind === 'arrow') { c.rotate(a); c.fillStyle = '#8a5f3c'; c.fillRect(-36, -4, 56, 8); poly([38, 0, 14, -13, 14, 13], '#dfe6ee'); poly([-44, -13, -24, -4, -24, 4, -44, 13, -36, 0], col); }
  else if (kind === 'laser') { c.rotate(a); c.fillStyle = col; c.globalAlpha *= 0.5; c.fillRect(-60, -13, 120, 26); c.globalAlpha *= 2; c.fillStyle = '#ffffff'; c.fillRect(-54, -5, 108, 10); }
  else if (kind === 'leaf') { c.rotate(spin * 0.7); c.beginPath(); c.moveTo(-26, 0); c.quadraticCurveTo(0, -24, 28, 0); c.quadraticCurveTo(0, 24, -26, 0); c.fillStyle = col; c.fill(); c.strokeStyle = ink; c.lineWidth = 4; c.stroke(); c.beginPath(); c.moveTo(-22, 0); c.lineTo(22, 0); c.stroke(); }
  else if (kind === 'note') { c.rotate(Math.sin(t * 12) * 0.3); c.fillStyle = col; c.strokeStyle = ink; c.lineWidth = 4; c.beginPath(); c.ellipse(-8, 16, 14, 10, -0.3, 0, TAU); c.fill(); c.stroke(); c.fillRect(2, -28, 7, 44); poly([2, -28, 26, -18, 26, -6, 8, -14], col); }
  else if (kind === 'heart') { heartPath(c, 50, 46); c.fillStyle = col; c.fill(); c.strokeStyle = ink; c.lineWidth = 4; c.stroke(); }
  else if (kind === 'bolt') { c.rotate(a); poly([-38, -4, 4, -16, -4, -2, 38, 4, -6, 18, 2, 4], col); }
  else if (kind === 'bone') { c.rotate(spin); c.fillStyle = '#fff6e0'; c.strokeStyle = ink; c.lineWidth = 4; c.beginPath(); for (const q of [[-22, -8], [-22, 8], [22, 8], [22, -8]]) { c.moveTo(q[0] + 9, q[1]); c.arc(q[0], q[1], 9, 0, TAU); } c.rect(-22, -6, 44, 12); c.stroke(); c.fill(); }
  else if (kind === 'bread') { c.rotate(spin * 0.5); c.beginPath(); c.ellipse(0, 0, 30, 18, 0, 0, TAU); c.fillStyle = '#d99a4e'; c.fill(); c.strokeStyle = '#8a5526'; c.lineWidth = 4; c.stroke(); for (const q of [-12, 0, 12]) { c.beginPath(); c.moveTo(q - 4, -10); c.lineTo(q + 4, 6); c.strokeStyle = '#f5d9a6'; c.lineWidth = 5; c.stroke(); } }
  else if (kind === 'rock') { c.rotate(spin); poly([-20, -8, -6, -21, 14, -17, 22, 2, 10, 19, -12, 17], col); }
  else if (kind === 'feather') { c.rotate(a + Math.sin(t * 8) * 0.2); c.beginPath(); c.moveTo(-30, 0); c.quadraticCurveTo(-4, -20, 32, -4); c.quadraticCurveTo(0, 14, -30, 0); c.fillStyle = col; c.fill(); c.strokeStyle = ink; c.lineWidth = 3; c.stroke(); }
  else { c.rotate(a); c.fillStyle = '#fff3b0'; c.fillRect(-22, -9, 44, 18); c.fillStyle = col; c.fillRect(-38, -5, 16, 10); }
  c.restore();
}
