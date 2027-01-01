/* ---------- the smarter level maker: a level planned in parts, each with its own job, built to fit the hero's jump ---------- */
/* Produced by Jack Orville Rose Jr. */
const PLACES9 = { cold: 'snow glacier yule alpine', hot: 'cave ashlands dragonhill', metal: 'city tech works neon nightcity clockwork worksite powerhall moonbase mars alien concert road', dark: 'spooky graveyard castle crystal mine vault study', dry: 'desert ruins outback savanna', sea: 'seabed pirate lagoon skyland', sweet: 'candy sweets toybox kitchen funfair boardgame highstreet indoors playroom breakfast circus town' };
const famOf = t => { for (const k in PLACES9) if (PLACES9[k].split(' ').indexOf(t) >= 0) return k; return 'green'; };
/* what hurts, what falls, what swings and what walks there, for each kind of place */
const KITS9 = {
  green: { spike: [['mc-bramble', 1.7], ['lv-spikes', 1, { color: '#8a6a3c', color2: '#5f9a3a' }]], jet: ['mc-steam'], drop: ['sc-rock', { w: 120, h: 100, name: 'Falling rock' }], swing: ['mc-spikeball', { color: '#7a5a34', color2: '#c98a3a', name: 'Spiky seed ball' }], foes: ['en-beetle', 'en-snail', 'en-frog', 'en-bee', 'en-boar'], words: ['the wood', 'the trees', 'a fox'] },
  cold: { spike: [['lv-spikes', 1, { color: '#bfe9ff', color2: '#ffffff', name: 'Ice spikes' }]], jet: ['mc-steam', { color: '#9fc6e0', color2: '#ffffff', name: 'Freezing vent' }], drop: ['mc-icicle', null], swing: ['mc-spikeball', { color: '#9fd8ff', color2: '#ffffff', name: 'Ice ball' }], foes: ['en-penguin', 'en-icicle', 'en-wolf', 'en-hailstone'], words: ['the snow', 'the ice', 'a penguin'] },
  hot: { spike: [['lv-spikes', 1, { color: '#5a3a34', color2: '#ff6a2f', name: 'Hot spikes' }]], jet: ['mc-firejet'], drop: ['sc-stalactite', { w: 90, h: 130, name: 'Falling stone' }], swing: ['mc-spikeball', { color: '#4a2f2a', color2: '#ff7a2f', name: 'Ember ball' }], liquid: ['lv-lava', null], foes: ['en-fireball', 'en-slug', 'en-imp', 'en-beetle'], words: ['the fire', 'the lava', 'a salamander'] },
  metal: { spike: [['lv-spikes', 1, { color: '#8d98a8', color2: '#dfe6ee' }]], jet: ['mc-elecfloor', 'mc-steam'], drop: ['mc-crusher', null], swing: ['lv-saw', null], foes: ['en-robot', 'en-drone', 'en-eyebot', 'en-copter'], words: ['the machines', 'the lights', 'a small robot'] },
  dark: { spike: [['lv-spikes', 1, { color: '#6a6078', color2: '#d9cfe8' }]], jet: ['mc-steam', { color: '#4a4258', color2: '#b8f0a0', name: 'Cold mist' }], drop: ['sc-stalactite', { w: 90, h: 130, name: 'Falling stone' }], swing: ['mc-axe', null], foes: ['en-bat', 'en-rat', 'en-bones', 'en-spider', 'en-skull'], words: ['the dark', 'the old walls', 'a black cat'] },
  dry: { spike: [['lv-spikes', 1, { color: '#b98a4a', color2: '#f0d8a0' }]], jet: ['mc-steam', { color: '#a57a44', color2: '#ffe2a8', name: 'Dust jet' }], drop: ['sc-rock', { w: 120, h: 100, color: '#c98f5a', name: 'Falling rock' }], swing: ['mc-spikeball', { color: '#9a6a3a', color2: '#f0c070', name: 'Thorn ball' }], foes: ['en-scorpion', 'en-beetle', 'en-snake', 'en-crow'], words: ['the sand', 'the sun', 'a lizard'] },
  sea: { spike: [['lv-spikes', 1, { color: '#4f8f9a', color2: '#d8fff6' }]], jet: ['mc-steam', { color: '#4a8fa0', color2: '#d8fbff', name: 'Water spout' }], drop: ['sc-rock', { w: 120, h: 100, color: '#6f9aa0', name: 'Falling rock' }], swing: ['mc-spikeball', { color: '#3a6a7a', color2: '#9fe8e0', name: 'Urchin ball' }], foes: ['en-crab', 'en-turtle', 'en-gull', 'en-frog'], words: ['the sea', 'the wind', 'a gull'] },
  sweet: { spike: [['lv-spikes', 1, { color: '#ff8fc0', color2: '#ffffff', name: 'Sugar spikes' }]], jet: ['mc-steam', { color: '#e58ab8', color2: '#fff0f8', name: 'Fizzy vent' }], drop: ['sc-gift', { w: 110, h: 110, name: 'Falling box' }], swing: ['mc-spikeball', { color: '#ff7fb0', color2: '#ffe28a', name: 'Candy ball' }], foes: ['en-slime', 'en-rat', 'en-moth', 'en-mushroom'], words: ['the sugar', 'the sweets', 'a mouse'] }
};
const standsUp = id => { const d = G.CAT_BY_ID[id]; if (!d) return false; if (SIT.has(id)) return true; return d.role === 'enemy' ? !/fly|swoop|chase|dive|circle|sine|rise|rain|updown|blink|shy|bounce|bomber|stalk|flee|ghost/.test((d.p || {}).move || 'patrol') : !!d.sit; };
const q5 = v => Math.round(v * 2) / 2;                  // half tiles

const stepOf = th => { const d = G.CAT_BY_ID[th.step]; return d && d.role === 'platform' && !/jelly|shroom|bounc/.test(d.id) && !(d.p && (d.p.bounce || d.p.surface)) ? th.step : th.name.indexOf('Candy') >= 0 ? 't-candybar' : 't-woodshelf'; };
/* One part is built on its own, with the ground at row 16, then set down where it belongs. */
function partCtx(sp, part, up, dn) {
  const th = THEMES[sp.theme] || THEMES.meadow, fam = famOf(sp.theme), kit = KITS9[fam], R = rngOf(part.seed), R2 = rngOf(part.seed + 777), ri = (a, b) => a + Math.floor(R() * (b - a + 1)), pick = l => l[Math.floor(R() * l.length)];
  let chn = part.ch || 0;
  const c = { x: 0, row: 16, d: part.d, up: up, dn: dn, th: th, kit: kit, fam: fam, R: R, ri: ri, pick: pick, objs: [], top: [], deco: [], script: [], way: [], COIN: th.coin || 'it-coin', GEM: th.gem || 'it-gem', warps: chn, step: stepOf(th), far: sp.far, top9: sp.top, story: sp.story };
  c.channel = () => 'ABCDEFGHIJKL'[chn++ % 12];
  c.floor = (len, row) => { const r = row == null ? c.row : row; c.objs.push(blk(th.ground, c.x, r, len, 19 - r)); };
  c.mark = (x, row, ex) => c.way.push(Object.assign({ x: (x == null ? c.x : x) * T, y: (row == null ? c.row : row) * T }, ex));
  c.flat = (len, bare) => {
    c.floor(len); c.mark(c.x + Math.min(1, len / 2));
    if (!bare) { let i = 0.5; while (i < len - 0.5) { if (R2() < 0.45) { const d = th.deco[Math.floor(R2() * th.deco.length)], dd = G.CAT_BY_ID[d], w = dd.w / T; if (i + w <= len) { c.deco.push(standsUp(d) ? sit(d, c.x + i + w / 2 - 0.5, c.row - 1) : mid(d, c.x + i + w / 2 - 0.5, c.row - 4)); i += w; } } i += 0.8 + R2() * 1.4; } }
    c.x += len; c.mark(c.x - Math.min(0.8, len / 2));
  };
  c.go = x => c.script.push(['R', 'x>' + at2(x), 8]); c.down = x => c.script.push(['R', 'g && y>14.8 && x>' + at2(x), 5]);
  c.coins = (x, n, y) => { for (let i = 0; i < n; i++) c.top.push(mid(c.COIN, x + i, y)); };
  c.arc = (x, len, row, n) => { for (let i = 0; i < n; i++) { const k = n === 1 ? 0.5 : i / (n - 1); c.top.push(G.makeObject(i === (n >> 1) && c.d > 4 ? c.GEM : c.COIN, (x + k * len) * T, (row - 1.3 - Math.sin(k * Math.PI) * 1.4) * T)); } };
  c.gapW = k => clamp(q5(c.far * (0.4 + c.d * 0.042) * (k || 1)), 1.5, Math.max(1.5, q5(c.far * 0.8 - 0.25)));
  c.stepUp = () => Math.min(c.top9 - 0.7, c.d > 5 ? ri(1, 2) : 1 + (R() < 0.35 ? 1 : 0));
  c.canUp = n => 16 - (c.row - n) <= c.up; c.canDown = n => c.row + n <= 16 + c.dn;
  c.pit = (x, w) => { if (kit.liquid) c.objs.push(G.makeObject(kit.liquid[0], (x + w / 2) * T, 18 * T - 55, { w: w * T, h: 110 })); };
  c.spike = (x, w) => { const s = pick(kit.spike), d = G.CAT_BY_ID[s[0]]; c.top.push(G.makeObject(s[0], (x + w / 2) * T, c.row * T - d.h / 2, Object.assign({ w: Math.max(w, s[1]) * T }, s[2]))); return Math.max(w, s[1]); };
  c.loft = (x, n) => { const s = q5(Math.min(2.5, sp.top - 0.8)); let r = c.row; for (let i = 0; i < n; i++) { r -= s; if (16 - r > up + 2) break; const w = i ? 3 : 2.4; c.top.push(G.makeObject(c.step, (x + i * 3.4) * T, r * T + 30, { w: w * T, h: 60 }), mid(i === n - 1 ? c.GEM : c.COIN, x + i * 3.4 - 0.5, r - 1)); } };      // a way above, for those who look for it
  c.foe = (x, room, fly, tough) => {
    const ok = f => { const d = G.CAT_BY_ID[f], P = d && d.p || {}; return d && !!standsUp(f) === !fly && (+P.hp || 1) <= (tough ? 3 : 1) && !P.armored && !/still|turret/.test(P.move || '') && P.stomp !== false; };
    let L = th.foes.concat(th.foes, kit.foes).filter(ok); if (!L.length) L = fly ? ['en-bat'] : ['en-slime'];
    const f = pick(L), d = G.CAT_BY_ID[f], sp0 = +d.p.speed || 120, P = Object.assign({}, d.p, { speed: Math.round(Math.min(sp0, 90 + c.d * 22)) }); if (P.range || P.move === 'patrol') P.range = Math.round(clamp(room / 2 - 0.9, 0.8, 2 + c.d * 0.3) * T);
    c.top.push(fly ? mid(f, x, c.row - 4 - (c.d < 5 ? 0.3 : 0), { p: P }) : sit(f, x, c.row - 1, { p: P }));
  };
  return c;
}
/* The parts. idea: something the level can be about. big: a set piece. d: how hard it can be, 1 to 10. low: wants the ground near the bottom. */
const PARTS9 = {
  start: { n: 'Opening', make(c) { c.flat(9); c.coins(6, 3, 15); } },
  rest: { n: 'Breather', make(c) { const k = c.R(); c.flat(c.ri(7, 9)); if (k < 0.45) c.top.push(mid(c.pick(['pu-shield', 'pu-magnet', 'pu-boots', 'pu-double', 'pu-feather']), 5, c.row - 1)); else if (c.d > 5) c.top.push(mid('it-heart', 5, c.row - 1)); else c.coins(3, 3, c.row - 1); if (k > 0.3) c.loft(3, 1 + (k > 0.6 ? 1 : 0)); } },
  gaps: { n: 'Gaps', idea: 1, d: [1, 10], hint: 'Mind the gaps.', make(c) { c.flat(c.ri(3, 4)); const n = 2 + Math.floor(c.d / 3.4); for (let i = 0; i < n; i++) { const g = c.gapW(0.85 + c.R() * 0.2); c.arc(c.x - 0.1, g + 0.2, c.row, Math.max(2, Math.round(g))); c.pit(c.x, g); c.x += g; c.flat(c.ri(c.d > 6 ? 2 : 3, c.d > 6 ? 4 : 5)); } } },
  hills: { n: 'Hills', idea: 1, d: [1, 5], make(c) { c.flat(3); const n = c.ri(3, 5); let dir = c.canUp(2) ? 1 : -1; for (let i = 0; i < n; i++) { const s = c.stepUp(); if (dir > 0 && !c.canUp(s + 0)) dir = -1; else if (dir < 0 && !c.canDown(s)) dir = 1; else if (c.R() < 0.3) dir = -dir; if (dir > 0 ? c.canUp(s) : c.canDown(s)) c.row -= dir * s; const l = c.ri(3, 6), x0 = c.x; c.flat(l); if (l > 4 && c.R() < 0.6) c.coins(x0 + 1, l - 2, c.row - 1); if (l > 5 && c.d > 3) c.foe(x0 + 3, l); } } },
  islands: { n: 'Stepping stones', idea: 1, d: [2, 10], make(c) { c.flat(4); const n = c.ri(2, 3) + Math.floor(c.d / 4), x0 = c.x, r0 = c.row; let r = c.row; for (let i = 0; i < n; i++) { const g = c.gapW(0.72), w = c.d > 7 ? 2 : c.d > 4 ? 2.5 : 3; r = clamp(r + c.pick([-1, -1, 0, 1]), r0 - 3, r0); const o = G.makeObject(c.step, (c.x + g + w / 2) * T, r * T + 35, { w: w * T, h: 70 }); if (c.d > 5 && c.R() < 0.5) { o.m = { type: 'slide', dx: 0, dy: -T, period: 4, spin: 90 }; } c.top.push(o); c.top.push(mid(i % 2 ? c.GEM : c.COIN, c.x + g + w / 2 - 0.5, r - 2)); c.way.push({ x: (c.x + g + w / 2) * T, y: r * T, o: o.id }); c.x += g + w; } const g = c.gapW(0.72); c.x += g; c.pit(x0, c.x - x0); c.flat(4); } },
  patrol: { n: 'Patrol', idea: 1, d: [1, 9], hint: 'Jump on them from above.', make(c) { const n = 1 + (c.d > 3 ? 1 : 0) + (c.d > 7 ? 1 : 0), L = 5 + n * 5; c.flat(L); for (let i = 0; i < n; i++) c.foe(6 + i * 5, 4.6); if (c.R() < 0.6) { const x = c.ri(5, L - 3); c.top.push(blk('t-bonus', x, c.row - 4, 1, 1)); if (c.R() < 0.5) c.top.push(blk('t-break', x + 1, c.row - 4, 1, 1)); } else if (L > 9) c.loft(5, 2); } },
  flyers: { n: 'Flyers', idea: 1, d: [2, 10], hint: 'Look up!', make(c) { const n = 1 + (c.d > 5 ? 1 : 0); for (let i = 0; i < n; i++) { const x0 = c.x; c.flat(7); c.foe(x0 + 4, 6, true); c.coins(x0 + 2, 4, c.row - 1); if (i < n - 1 || c.d > 3) { const g = c.gapW(0.75); c.pit(c.x, g); c.x += g; } } c.flat(3); } },
  spikes: { n: 'Spikes', idea: 1, d: [1, 9], hint: 'Those are sharp.', make(c) { const n = 1 + Math.floor(c.d / 3); c.flat(4 + n * 5.5 + 1); let x = 5; for (let i = 0; i < n; i++) { const w = c.spike(x, Math.min(c.far * 0.5, c.d > 6 ? c.pick([1.5, 2]) : c.d > 3 ? c.pick([1, 1.5]) : 1)); c.arc(x - 0.4, w + 0.8, c.row - 0.4, 3); x += 5.5; } } },
  jets: { n: 'Timed vents', idea: 1, d: [2, 10], hint: 'Wait for it to stop, then run.', make(c) { const n = 1 + (c.d > 4 ? 1 : 0) + (c.d > 7 ? 1 : 0), id = c.kit.jet[0], alt = typeof c.kit.jet[1] === 'string' ? c.kit.jet[1] : id, look = c.kit.jet[1] && typeof c.kit.jet[1] === 'object' ? c.kit.jet[1] : null; c.flat(5 + n * 4.5); for (let i = 0; i < n; i++) { const a = i % 2 ? alt : id, d = G.CAT_BY_ID[a]; c.top.push(G.makeObject(a, (6 + i * 4.5) * T, c.row * T - d.h / 2, Object.assign({}, look, { p: { on: 1.1 + c.d * 0.05, off: 2.5 - c.d * 0.09 } }))); c.top.push(mid(c.COIN, 7.6 + i * 4.5, c.row - 1)); } } },
  drops: { n: 'Falling things', idea: 1, d: [3, 10], hint: 'Something is loose up there. Keep moving!', make(c) { const n = 2 + Math.floor(c.d / 3), id = c.kit.drop[0], look = c.kit.drop[1], L = 5 + n * 3, r = c.row - 7; c.flat(L); c.top.push(blk(c.th.ground, 3, r - 1, L - 5, 1)); for (let i = 0; i < n; i++) { const x = 5 + i * 3; if (id === 'mc-crusher') { if (i % 2) continue; c.top.push(G.makeObject(id, (x + 0.5) * T, (r + 0.9) * T, { h: 200, m: { type: 'slide', dx: 0, dy: 4.9 * T, period: 3.4 - c.d * 0.08, spin: 90 } })); } else c.top.push(G.makeObject(id, (x + 0.5) * T, r * T + (look ? look.h : 130) / 2, Object.assign({}, look, { role: 'hazard', p: { on: 0, off: 0, drop: true } }))); } c.coins(4, Math.min(8, L - 6), c.row - 1); } },
  swings: { n: 'Swinging trouble', idea: 1, d: [4, 10], hint: 'Watch how it moves first.', make(c) { const n = 1 + (c.d > 7 ? 1 : 0), id = c.kit.swing[0], look = c.kit.swing[1]; c.flat(5 + n * 6); for (let i = 0; i < n; i++) { const x = 6 + i * 6; c.top.push(G.makeObject(id, (x + 0.5) * T, (c.row - 4.6) * T, Object.assign({}, look, { m: { type: 'slide', dx: 0, dy: 3.9 * T, period: 4 - c.d * 0.12, spin: 90 } }))); c.top.push(mid(c.GEM, x + 2.5, c.row - 1)); } } },
  ferry: { n: 'The ferry', big: 1, d: [2, 9], hint: 'Here it comes. Hop on!', make(c) { c.flat(5); const g = c.ri(7, 9) + Math.floor(c.d / 4), o = G.makeObject(c.step, (c.x + 1.6) * T, c.row * T + 30, { w: 3.2 * T, h: 60, role: 'solid', name: 'Moving step', m: { type: 'slide', dx: (g - 3.2) * T, dy: 0, period: 5.4 - c.d * 0.12, spin: 90 } }); c.pit(c.x, g); c.top.push(o); for (let i = 1; i < g; i += 2) c.top.push(mid(c.COIN, c.x + i, c.row - 2)); c.way.push({ x: 0, y: c.row * T, o: o.id, ride: 1 }); c.x += g; c.flat(5); } },
  crumble: { n: 'Crumbling bridge', big: 1, d: [3, 10], hint: 'That bridge is falling apart. Do not stop!', make(c) { c.flat(4); const n = c.ri(5, 7) + Math.floor(c.d / 3); for (let i = 0; i < n; i++) { c.top.push(blk('t-crumble', c.x + i, c.row, 1, 0.5)); if (i % 2) c.top.push(mid(c.COIN, c.x + i, c.row - 1)); } if (c.d > 6) c.top.push(mid(c.GEM, c.x + (n >> 1), c.row - 3)); c.pit(c.x, n); c.mark(c.x + 0.5); c.x += n; c.mark(c.x - 0.5); c.flat(5); } },
  cliff: { n: 'Spring cliff', big: 1, d: [1, 8], tall: 5, hint: 'That spring looks bouncy.', make(c) { c.flat(6); c.way.pop(); const u = clamp(Math.floor(3.5 + c.d * 0.2), 3, 5); c.top.push(sit('lv-spring', c.x - 1.6, c.row - 1)); for (let i = 1; i < 4; i++) c.top.push(mid(c.COIN, c.x - 1.6, c.row - 2 - i)); c.way.push({ x: (c.x - 1.1) * T, y: c.row * T, spring: 1 }); c.row -= u; c.flat(7); } },
  climb: { n: 'The climb', big: 1, d: [2, 10], tall: 6, hint: 'Up we go.', make(c) { c.flat(7); const s = q5(Math.min(2.5, c.top9 - 0.8)), n = c.d > 5 ? 3 : 2, x = c.x; let r = c.row; for (let i = 0; i < n; i++) { r -= s; const px = i % 2 ? x - 2.4 : x - 5.2, o = G.makeObject(c.step, px * T, r * T + 30, { w: 2.4 * T, h: 60 }); c.top.push(o, mid(c.COIN, px - 0.5, r - 1)); c.way.push({ x: px * T, y: r * T, o: o.id }); } c.row = Math.max(5, Math.round(r - (n % 2 ? -0.5 : 1))); c.flat(6); c.top.push(mid(c.GEM, c.x - 4, c.row - 1)); } },
  keydoor: { n: 'Key and door', big: 1, d: [2, 8], hint: 'Locked. There must be a key close by.', make(c) { c.flat(12); const r = c.row - q5(Math.min(2.5, c.top9 - 0.7)), o = G.makeObject(c.step, 4.5 * T, r * T + 30, { w: 3 * T, h: 60 }); c.top.push(o, mid('it-key', 4, r - 1), sit('lv-door', 9, c.row - 1), blk(c.th.ground, 9, c.row - 9, 1, 7)); c.way.splice(1, 0, { x: 4.5 * T, y: r * T, o: o.id }, { x: 6.8 * T, y: c.row * T }); } },
  arena: { n: 'Ambush', big: 1, d: [4, 10], hint: 'I have a bad feeling about this.', make(c) { const n = 2 + (c.d > 7 ? 1 : 0); c.flat(8 + n * 4); for (let i = 0; i < n; i++) c.foe(6.5 + i * 4, 3.8, false, c.d > 6); if (c.d > 5) c.foe(9, 5, true); c.top.push(sit('mc-chest', 6.5 + n * 4, c.row - 1, { p: { coins: 6, locked: false, gives: 'heart' } })); } },
  treasure: { n: 'High road', big: 1, d: [1, 8], hint: 'Is that treasure up there?', make(c) { const s = q5(Math.min(2.5, c.top9 - 0.8)), L = 15; c.flat(L); for (let i = 0; i < 3; i++) { const px = 4.5 + i * 3.6, r = c.row - s * Math.min(2, i + 1); c.top.push(G.makeObject(c.step, px * T, r * T + 30, { w: (i ? 3 : 2.4) * T, h: 60 }), mid(i ? c.GEM : c.COIN, px - 0.5, r - 1)); } c.top.push(mid(c.GEM, 12.4, c.row - s * 2 - 1)); if (c.d > 3) c.foe(10, 5); } },
  finish: { n: 'The finish', make(c) { c.flat(9); c.coins(2, 3, c.row - 1); } }
};
/* the trick course has parts that fit here too */
{
  const TR = { fall: ['Falling steps', 3, 'Those steps will not hold me for long.'], blink: ['Blinking bridge', 4, 'Now you see it...'], lowgrav: ['Low-gravity leap', 2, 'I feel light in here.'], bridge: ['Hidden bridge', 3, 'What does this lever do?'], cannon: ['Barrel cannon', 3, 'In I go!'], warp: ['Warp doors', 2, 'Two doors. I wonder.'], timer: ['Timed gate', 3, 'It opens and closes. Count with it.'], lift: ['Floating shaft', 2, 'I am going up!'], springy: ['Springy floor', 2, 'This floor is bouncy.'], charge: ['Charge plate', 2, 'If I stand here long enough...'], loot: ['Collect to open', 2, 'The gate wants those.'], elec: ['Live floor', 4, 'Do not touch it while it hums.'], puff: ['Wind shaft', 3, 'That wind could lift me.'], giant: ['Giant smash', 3, 'I feel BIG.'], bouncer: ['Big bounce', 4, 'It is springy on top.'] };
  for (const k in TR) PARTS9[k] = { n: TR[k][0], big: 1, d: [TR[k][1], 10], low: 1, hint: TR[k][2], trick: k, make(c) { c.flat(4); c.script.length = 0; const at = c.way.length; TRICKS[k](c); c.way.length = at; c.way.push({ x: (c.x + 1) * T, y: 16 * T, script: 1 }); c.flat(5); } };
}
const TALES9 = {
  friend: ['Find a friend', 'A friend went this way and never came home. I have to find them.', 'Footprints! I am on the right track.', 'You found me! I knew you would come.'],
  lost: ['Something was stolen', 'Somebody took our {gem}. I saw them run this way.', 'They dropped some on the way.', 'You got it back! The whole village will cheer.'],
  letter: ['Deliver a letter', 'One last letter today, and it is for the far end of {place}.', 'The address says: keep going right.', 'A letter for me? You came all this way!'],
  storm: ['Before the storm', 'A storm is coming. I must be home before it gets here.', 'The sky is getting darker. Faster!', 'Quick, come in! The kettle is on.'],
  race: ['The big race', 'The race through {place} starts today. I am not coming last again.', 'Halfway! My legs are on fire.', 'A new record! How did you do that?'],
  cure: ['The cure', 'Grandma is ill. The healer lives on the other side of {place}.', 'The healer’s lantern! It is not far now.', 'Take this to your grandmother. Two spoons a day.'],
  map: ['Half a map', 'Half a map, and it starts right here. Somebody hid the other half.', 'This spot is on the map too.', 'So you are the one with the other half!'],
  party: ['Late for the party', 'The party starts at six, and I have the cake. No running... well, a little.', 'The cake is fine. Mostly.', 'The cake is here! Everybody, the cake is here!'],
  home: ['The way home', 'I got off at the wrong stop. Home is somewhere past {place}.', 'I know that hill. Home is close.', 'There you are! Dinner is still warm.'],
  light: ['Bring back the light', 'The great lamp at the end of {place} went out. Somebody has to light it again.', 'I can see the tower from here.', 'The lamp is burning again. Thank you.'],
  egg: ['A strange egg', 'This egg is not from around here. Its nest must be past {place}.', 'It moved! Hurry.', 'It hatched! Look, it thinks you are its mother.'],
  dare: ['The dare', 'They said nobody crosses {place} alone. We will see about that.', 'So far, so good.', 'You really did it. Fine, I owe you lunch.']
};
const CURVES9 = { waves: ['Waves, with rests (best)', (k, i) => k * 0.75 + 0.25 * k * (i % 3 === 2 ? 1 : 0.55) + (i % 3 === 0 ? -0.06 : 0)], climb: ['Steady climb', k => k], flat: ['Even all the way', () => 0.55], late: ['Gentle, hard at the end', k => k * k] };
const DIFFS9 = { easy: ['Easy', 1, 4], normal: ['Normal', 2, 6.5], hard: ['Hard', 4, 8.5], expert: ['Very hard', 6, 10] };
/* Who jumps how far. */
function heroFit(hero) { const R0 = jumpReach({ rules: {} }, hero || { a: 'hero-bot', w: 92, p: {} }); return { far: clamp(R0.far(0) / T, 2.4, 7), top: clamp(R0.H / T, 2, 5) }; }
/* The plan: which part comes when, and how hard each one is. */
function planLevel(sp) {
  const R = rngOf(sp.seed * 7 + 11), n = clamp(Math.round(sp.parts || 8), 4, 24), D = DIFFS9[sp.diff] || DIFFS9.normal, curve = (CURVES9[sp.curve] || CURVES9.waves)[1];
  const shuffle = l => { const a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }, dAt = i => clamp(Math.round(10 * (D[1] + (D[2] - D[1]) * clamp(curve(n < 2 ? 0 : i / (n - 1), i), 0, 1))) / 10, 1, 10);
  const no = new Set(sp.without || []), all = Object.keys(PARTS9).filter(k => !no.has(k)), fits = (k, d) => PARTS9[k].d[0] <= d + 0.6 && PARTS9[k].d[1] >= d - 1.5;
  const ideas = shuffle(all.filter(k => PARTS9[k].idea && PARTS9[k].d[0] <= D[2])), bigs = shuffle(all.filter(k => PARTS9[k].big && PARTS9[k].d[0] <= D[2])); let ii = 0, bi = 0; const out = [{ k: 'start', d: D[1] }], three = ideas.slice(0, Math.max(3, Math.ceil(n / 2.4)));
  const next = (L, d, at, last) => { for (let t = 0; t < L.length; t++) { const k = L[(at + t) % L.length]; if (k !== last && fits(k, d)) return [k, at + t + 1]; } return [L[at % L.length], at + 1]; };
  for (let i = 0; i < n; i++) {
    const d = dAt(i), last = out[out.length - 1].k; let k;
    if (i === n - 1 || i % 3 === 2) { [k, bi] = next(bigs.length ? bigs : three, d, bi, last); if (i > 2) out.push({ k: 'rest', d: Math.max(1, d - 2), cp: 1 }); else out[out.length - 1].cp2 = 1; } else [k, ii] = next(three.length ? three : bigs, d, ii, last);
    out.push({ k: k, d: d });
  }
  out.push({ k: 'finish', d: 1, cp: 1 });
  out.forEach(function (q, i) { q.seed = Math.floor(R() * 1e6) + 1; q.ch = (i * 2) % 12; if (i && !q.cp && PARTS9[q.k].big && i > 3 && out[i - 1].k !== 'rest') q.cp = 1; });
  return out;
}
/* One part, set down at column x0 with the ground at row r0. Returns its pieces, where it ends, and how the test player should walk it. */
function layPart(sp, q, x0, r0) {
  const P = PARTS9[q.k] || PARTS9.rest, dn = 16 - r0, c = partCtx(sp, q, Math.max(0, r0 - 6), dn);
  if (q.cp) { c.flat(2.5, true); c.top.push(sit('lv-check', 0.6, c.row - 1)); c.way[0].cp = 1; }
  const inner = c.x; if (inner) { const go0 = c; c.x = 0; const sub = partCtx(sp, q, Math.max(0, r0 - 6), dn); P.make(sub); for (const L of [sub.objs, sub.top, sub.deco]) for (const o of L) o.x += inner * T; for (const w of sub.way) w.x += inner * T; for (const k of ['objs', 'top', 'deco', 'way']) go0[k] = go0[k].concat(sub[k]); c.script = sub.script; c.sx = inner; c.x = inner + sub.x; c.row = sub.row; } else P.make(c);
  const bottom = 19 * T - 2, ids = [];
  for (const o of c.objs.concat(c.top, c.deco)) {
    if (o.role === 'solid' && !o.m && o.y + o.h / 2 >= bottom) { o.h += dn * T; o.y += dn * T / 2; }
    if (!(o.a === 'lv-lava')) o.y -= dn * T; o.x += x0 * T; ids.push(o.id);
  }
  for (const w of c.way) { w.x += x0 * T; w.y -= dn * T; }
  if (c.script.length) for (const w of c.way) if (w.script) { w.steps = c.script; w.ox = (x0 + (c.sx || 0)) * T; w.oy = -dn * T; }
  return { back: c.deco, mid: c.objs, top: c.top, w: c.x, row: c.row - dn, way: c.way, hint: P.hint || '' };
}
/* Where the parts go: the ground is brought down before a part that needs it low, or up before nothing. */
function layLevel(sp, plan) {
  const back = [], body = [], top = [], way = [], secs = []; let x = 0, row = 15;
  for (let i = 0; i < plan.length; i++) {
    const q = plan[i], P = PARTS9[q.k] || PARTS9.rest, want = P.low ? 15 : P.tall ? 13 : q.k === 'finish' ? 0 : 0;
    while (want && row < want || row > 16) { const s = Math.min(2, want - row); row += s; const g = blk((THEMES[sp.theme] || THEMES.meadow).ground, x, row, 3, 19 - row); body.push(g); way.push({ x: (x + 1) * T, y: row * T }); x += 3; if (secs.length) { const z = secs[secs.length - 1]; z.x1 = x; z.r1 = row; z.ids.push(g.id); } }
    if (i > 1 && q.k !== 'finish' && !P.low && !P.tall) { const s = [0, 1, -1, 2, -2, 1, -1][Math.floor(rngOf(q.seed + 99)() * 7)]; if (row + s <= 15 && row + s >= 11) row += s; else if (row - s <= 15 && row - s >= 11) row -= s; }
    const L = layPart(sp, q, x, row), ids = L.mid.concat(L.top, L.back).map(o => o.id);
    back.push(...L.back); body.push(...L.mid); top.push(...L.top); way.push(...L.way.map(w => Object.assign({ part: i }, w)));
    secs.push({ k: q.k, d: q.d, seed: q.seed, cp: q.cp ? 1 : 0, ch: q.ch, x0: x, x1: x + L.w, r0: row, r1: L.row, ids: ids }); x += L.w; row = L.row;
  }
  return { back: back, body: body, top: top, way: way, secs: secs, w: x, row: row };
}
const sayAt = (x, row, text, who, near) => G.makeObject('lv-say', x * T, (row - 2) * T, { w: 3 * T, h: 5 * T, p: { spot: true, says: text, who: who || 'hero', sayOnce: true } });
function tellStory(sp, L) {
  const S9 = sp.story === 'own' ? ['', sp.own || '', '', ''] : TALES9[sp.story], out = []; if (!S9) return { objs: out, title: '', end: '' };
  const th = THEMES[sp.theme] || THEMES.meadow, gem = (G.CAT_BY_ID[th.gem || 'it-gem'] || { name: 'gem' }).name.toLowerCase(), fill = t => String(t || '').replace('{gem}', gem).replace('{place}', 'the ' + th.name.toLowerCase().replace(/^the /, ''));
  if (S9[1]) out.push(sayAt(3, L.secs[0].r0, fill(S9[1])));
  const mids = L.secs.filter(q => q.k === 'rest'), m = mids[Math.floor(mids.length / 2)]; if (S9[2] && m) out.push(sayAt((m.x0 + m.x1) / 2, m.r0, fill(S9[2])));
  let small = 0; for (const q of L.secs) { const P = PARTS9[q.k]; if (P.hint && !L.told[q.k] && (P.big || P.idea && small++ < 3)) { L.told[q.k] = 1; const o = sayAt(q.x0 + (q.cp ? 2.4 : 1), q.r0, P.hint); out.push(o); q.ids.push(o.id); } }
  const f = L.secs[L.secs.length - 1]; if (S9[3]) { const who = sp.friend || (sp.heroA === 'hero-fox' ? 'hero-knight' : 'hero-fox'), d = G.CAT_BY_ID[who]; out.push(G.makeObject(who, (f.x1 - 5.5) * T, f.r0 * T - d.h / 2, { role: 'none', name: 'Friend', flip: true, p: { says: fill(S9[3]), sayNear: 3, sayOnce: true } })); }
  return { objs: out, title: S9[0], end: fill(S9[3]) };
}
/* sp: theme, diff, curve, parts, seed, story, own, hero (a piece to copy), goal. Returns the level and how to walk it. */
function smartLevel(sp, plan0) {
  const hero = sp.hero || null, fit = heroFit(hero), S9 = Object.assign({}, sp, { far: fit.far, top: fit.top, heroA: hero ? hero.a : 'hero-bot' }), plan = plan0 || planLevel(S9), th = THEMES[sp.theme] || THEMES.meadow;
  const L = layLevel(S9, plan); L.told = {}; const tale = tellStory(S9, L), f = L.secs[L.secs.length - 1], goal = sit(sp.goal === 'portal' ? 'lv-portal' : 'lv-flag', f.x1 - 3.5, f.r0 - 1);
  const me = hero ? G.makeObject(hero.a, 2.5 * T, 0, { w: hero.w, h: hero.h, p: JSON.parse(JSON.stringify(hero.p || {})) }) : sit('hero-bot', 2, 14); if (hero) for (const k of ['color', 'color2', 'flip', 'name', 'o', 'parts']) if (hero[k] !== undefined) me[k] = hero[k]; me.y = L.secs[0].r0 * T - me.h / 2;
  const W = Math.ceil(Math.max(G.VW / T, L.w + 2)); tailGround(L, W, th); L.way.push({ x: goal.x, y: f.r1 * T, goal: 1 });
  const sc = { id: G.uid(), name: sp.name || tale.title || th.name, w: Math.ceil(W) * T, h: 18 * T, bg: th.bg, bgTop: th.top || '#20232a', bgBottom: th.bot || '#3a3f4a', gravity: true, music: th.music, weather: th.weather, dark: false, zoom: 1, timeLimit: 0, gravityMul: 1, scroll: 0, doneText: '', objects: L.back.concat(L.body, L.top, tale.objs, [goal, me]) };
  sc.made = { v: 1, theme: sp.theme, diff: sp.diff, curve: sp.curve || 'waves', story: sp.story || '', own: sp.own || '', seed: sp.seed, far: fit.far, top: fit.top, secs: L.secs };
  return { scene: sc, way: L.way, plan: plan };
}
function tailGround(L, W, th) { const f = L.secs[L.secs.length - 1]; if (W > L.w) { const g = blk(th.ground, L.w, L.row, W - L.w, 19 - L.row); L.body.push(g); f.ids.push(g.id); } }
