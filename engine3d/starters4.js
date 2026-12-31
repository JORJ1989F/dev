/* 4K Game Dev Studio - two 3D games made of the mechanics that came over from the 2D side: a sky course of cannons and fields, and a climb above rising lava.
   Produced by Jack Orville Rose Jr. */
'use strict';
(() => {
const G = window.GDS3, { fbm, rng } = G, PI = Math.PI, D = 180 / PI;
let rid = 0; const rule = (e, a, x = {}) => ({ id: 'c' + ++rid, e, a, ...x });
const say = (b, x, y, z, ry, text) => b.add('sign', x, y, z, ry, 1, { beh: [{ t: 'talk', text, range: 3.6 }] });
const arc = (b, a, c, up, n) => { for (let i = 0; i < n; i++) { const t = (i + 1) / (n + 1); b.add('coin', a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t + Math.sin(t * PI) * up, a[2] + (c[2] - a[2]) * t); } };

function petalwind() {
  const b = new G.Maker('Petalwind Cannons', 61), p = b.p, r = rng(61), q = G.dress(p, 'blossomland', 'peach'), L = 'ld_blossomland'; b.land(320, (x, z) => -46 + fbm(x * .02, z * .02, 3, 4) * 18, () => G.paintOf(q));
  Object.assign(p.world, { grass: 0, fog: .12, sunAngle: 215, water: true, waterY: -38 }); Object.assign(p.game, { title: 'Petalwind Cannons', camera: 'follow', dist: 8, fov: 60, accent: '#ff8fb8', fallY: -14, music: 'adventure', hudTimer: true, intro: 'Barrel cannons, light that changes how you jump, and a hook for high ledges. Collect 20 coins and reach the clock tower.' });
  const isl = (kind, x, y, z, ry = 0, s = 1, name) => b.add(L + kind, x, y, z, ry, s, { name: name || 'Island', beh: [] }), coin = (x, y, z) => b.add('coin', x, y, z), tree = (x, y, z, s) => b.add('blossom', x, y, z, r() * 360, s, { beh: [] }), cannon = (x, y, z, ry, o, s = 1.5) => b.add('f2_cannon', x, y, z, ry, s, { name: 'Cannon', beh: [{ t: 'cannon', power: 18, up: 45, wait: .7, ...o }] });
  // 1: two jumps
  isl('_large', 0, 0, 0, 90, 1, 'Start'); b.add('hero', 0, 0, -3, 0, 1, { name: 'Player', beh: [{ t: 'player', kind: 'adventure', speed: 7, jump: 2.4, double: false, health: 5, damage: 1 }, { t: 'moves', airjumps: 1, pound: true, grapple: true }] });
  say(b, 2, 0, 1.4, 200, 'Space jumps. Press it again in the air to jump once more.'); tree(-2.2, 0, 3, .6); tree(2.4, 0, -3.4, .5); for (let i = 0; i < 3; i++) coin(0, 0, .5 + i * 1.5);
  isl('_small', 0, .6, 9.2); coin(0, .6, 9.2); isl('_small', 0, 3.8, 14); coin(0, 3.8, 14);
  // 2: the ground pound
  isl('_large', 0, 3.8, 22.8, 90, 1, 'Crate garden'); say(b, 2.4, 3.8, 19, 200, 'Jump, then press attack in the air. You pound the ground and smash what is near.'); for (const [x, z] of [[-1.3, 22], [0, 21.2], [1.3, 22], [0, 23]]) b.add('crate', x, 3.8, z, r() * 20, 1, { beh: [{ t: 'breakable', health: 1, drop: 'coin' }] }); b.add('gem', 0, 4.9, 22.1, 0, 1); b.add('f2_hopper', 1.4, 3.8, 26, 180, .8); tree(-2.6, 3.8, 26.4, .55);
  // 3: the light that lifts
  isl('', 0, 3.8, 32, 0, 1, 'Light well'); b.add('f2_fieldhigh', 0, 3.8, 32, 0, [.95, 1.7, .95], { name: 'High jump light' }); say(b, 2.1, 3.8, 30.4, 200, 'Jumps are higher in the blue light. Jump twice to reach the ledge.'); for (let i = 0; i < 3; i++) coin(0, 7 + i * 1.6, 33 + i * .5);
  // 4: the first cannon
  isl('', 0, 10.4, 38.4, 0, 1.05, 'Cannon ledge'); b.add('checkpoint', 0, 10.4, 37, 0, [1, 1, .4]); b.add('flag', -2, 10.4, 37, 0, .8, { color: '#ff8fb8' }); say(b, 2, 10.4, 38.6, 200, 'Step into the barrel. It fires you the way it points.'); cannon(0, 10.4, 40, 0, { power: 20 }); arc(b, [0, 10.8, 40], [0, 10.4, 54], 4.4, 6);
  // 5: the sleepers
  isl('_large', 0, 10.4, 57.6, 90, [1.1, 1, 1.1], 'Sleepers'); b.add('f2_fieldcalm', 0, 10.4, 59, 0, [1.5, 1, 1.5], { name: 'Sleep light' }); say(b, 2.6, 10.4, 54.4, 200, 'Everything in the pink light sleeps. Lead no one out of it.'); b.add('f2_charger', -1.5, 10.4, 58, 180, 1); b.add('goblin', 1.6, 10.4, 60, 200, 1, { beh: [{ t: 'enemy', ai: 'chase', speed: 3.2, health: 3, damage: 1, sight: 10, drop: 'gem' }] }); coin(0, 10.4, 57.4); coin(0, 10.4, 59); coin(0, 10.4, 60.6);
  // 6: the hook
  say(b, 2.4, 10.4, 62, 200, 'Press E. The hook pulls you up to the nearest ledge.'); isl('', 0, 17.2, 67.6, 0, 1, 'Hook ledge'); b.add('checkpoint', 0, 17.2, 66.6, 0, [1, 1, .4]); b.add('flag', -2, 17.2, 66.6, 0, .8, { color: '#ff8fb8' }); tree(-1.6, 17.2, 69.2, .45); arc(b, [0, 12, 62.5], [0, 17.2, 65.4], 1.2, 2);
  // 7: from barrel to barrel, round to the tower
  const C = [[0, 17.2, 69.2]], W = [[1, 0], [0, 1], [-1, 0]]; for (let i = 0; i < 2; i++) { const c = C[i]; C.push([c[0] + W[i][0] * 8, c[1] + 2.6, c[2] + W[i][1] * 8]); } C.forEach((c, i) => { cannon(c[0], c[1], c[2], Math.atan2(W[i][0], W[i][1]) * D, i === 2 ? { power: 21, up: 50, wait: .7 } : { power: 18, wait: .7 }, 1.7); if (i < 2) arc(b, [c[0], c[1] + .6, c[2]], [C[i + 1][0], C[i + 1][1] + .6, C[i + 1][2]], .9, 3); });
  const e = C[2]; arc(b, [e[0], e[1] + .6, e[2]], [e[0] - 13, e[1], e[2]], 5, 4); isl('_large', e[0] - 16.6, e[1], e[2], 0, [1.2, 1, 1.5], 'Clock tower'); b.add('tw_clocktower', e[0] - 20, e[1], e[2] + 3, 90, 1, { beh: [] }); b.add('goal', e[0] - 19.4, e[1], e[2] - .6, 90, [.8, .8, .5], { beh: [{ t: 'goal', item: 'coin', count: 20, text: 'The clock tower strikes for you.' }] }); for (const s of [-3.4, 2.2]) b.add('banner', e[0] - 19.4, e[1], e[2] + s, 90, .8, { color: '#ff8fb8' }); tree(e[0] - 14, e[1], e[2] - 3.6, .7); tree(e[0] - 14, e[1], e[2] + 3.8, .6); b.add('sparkle', e[0] - 19.4, e[1] + .4, e[2] - .6);
  for (let i = 0; i < 16; i++) { const a = i / 16 * 6.283, d = 26 + r() * 40, x = Math.cos(a) * d, z = 36 + Math.sin(a) * d * 1.2, y = -10 + r() * 26, s = 1 + r() * 1.3; if (Math.abs(x) < 15 && z > -12 && z < 96) continue; b.add([L, L + '_large', L + '_tall'][i % 3], x, y, z, r() * 360, s, { name: 'Far island ' + (i + 1), beh: [] }); tree(x, y, z, s * .7); }
  p.rules = [rule('start', 'say', { text: 'Follow the coins' }), rule('item', 'say', { item: 'coin', n: 20, text: 'That is enough coins for the clock tower' })]; p.view = { t: [0, 4, 20], d: 40, a: 235, e: 24 }; return p;
}

function cinderstair() {
  const b = new G.Maker('Cinder Stair', 62), p = b.p, r = rng(62), q = G.dress(p, 'lavaland', 'lavaworld'), L = 'ld_lavaland'; b.land(260, (x, z) => { const d = Math.hypot(x, z); return -13 + G.smooth(34, 90, d) * 34 * (.5 + fbm(x * .03, z * .03, 5, 4)); }, () => G.paintOf(q));
  Object.assign(p.world, { grass: 0, fog: .3, sunAngle: 40, bloom: .28 }); Object.assign(p.game, { title: 'Cinder Stair', camera: 'follow', dist: 8.5, fov: 60, accent: '#ff7a2a', fallY: -40, music: 'action', hudTimer: true, intro: 'The lava is rising. Climb the stair round the spire before it reaches you. Click or press J to shoot.' });
  const N = 32, R = 10.6, up = 1.35, at = i => { const a = i * 24 / D; return [Math.sin(a) * R, i * up, Math.cos(a) * R, i * 24]; };
  for (let i = 0; i < 3; i++) b.add('ld_obsidianland_tall', 0, 6 + i * 21, 0, i * 70, 1.95, { name: 'Spire ' + (i + 1), beh: [] });
  for (let i = 0; i <= N; i++) { const [x, y, z, a] = at(i), rest = i % 7 === 0; if (i === N) continue; b.add(rest ? L : L + '_small', x, y, z, a, rest ? 1.05 : .86, { name: rest ? 'Landing' : 'Step', beh: i > 8 && i < 13 ? [{ t: 'crumble', delay: 1, back: 4 }] : i === 17 || i === 25 ? [{ t: 'mover', dx: 0, dy: 1.6, dz: 0, time: 1.6, wait: .5, phase: 0 }] : [] }); if (!rest && i % 2) b.add('coin', x, y, z); }
  const put = (i, k, asset, o) => { const [x, y, z, a] = at(i), w = a / D + k * .12; return b.add(asset, Math.sin(w) * (R - .2 * Math.abs(k)), y, Math.cos(w) * (R - .2 * Math.abs(k)), a + 270, 1, o); };
  b.add('knight', 0, 0, R, 90, 1, { name: 'Player', beh: [{ t: 'player', kind: 'adventure', speed: 7.4, jump: 2.4, double: false, health: 6, damage: 1 }, { t: 'moves', airjumps: 1 }, { t: 'guard', second: true, orb: 1 }, { t: 'weapon', pattern: 'spread', bounce: 1, damage: 1, every: .3 }, { t: 'twist', rise: .6, meteor: 14 }] });
  put(7, 1, 'f2_hopper'); put(14, 1, 'f2_guard'); put(14, -1, 'heart', { beh: [{ t: 'collect', item: 'heart', value: 1, respawn: 0 }] }); put(21, 1, 'f2_reviver'); put(22, 1, 'f2_swooper', { beh: [{ t: 'enemy', ai: 'chase', speed: 4, health: 2, damage: 1, sight: 8, drop: 'coin' }, { t: 'tricks', style: 'swoop' }] }); put(28, 1, 'f2_splitter'); put(28, -1, 'heart', { beh: [{ t: 'collect', item: 'heart', value: 1, respawn: 0 }] }); for (const i of [7, 14, 21, 28]) { const [x, y, z] = at(i); b.add('brazier', x * .84, y, z * .84, 0, .8); }
  const [x, y, z] = at(N), k = Math.hypot(x, z); b.add(L + '_large', x * 1.18, y, z * 1.18, N * 24 + 90, [1.1, 1, 1.4], { name: 'Top', beh: [] }); const gx = x * 1.42, gz = z * 1.42; b.add('goal', gx, y, gz, N * 24, [.8, .8, .5], { beh: [{ t: 'goal', item: 'none', count: 0, text: 'You are above the fire.' }] }); for (const s of [-2.2, 2.2]) b.add('brazier', gx + z / k * s, y, gz - x / k * s, 0, 1); b.add('f2_caller', x * 1.2, y, z * 1.2, N * 24 + 180, 1);
  for (let i = 0; i < 14; i++) { const a = i / 14 * 6.283 + r() * .3, d = 30 + r() * 26; b.add(['ld_obsidianland_tall', 'ld_lavaland_tall'][i % 2], Math.sin(a) * d, -2 + r() * 12, Math.cos(a) * d, r() * 360, 1.4 + r(), { name: 'Far spire ' + (i + 1), beh: [] }); }
  p.rules = [rule('start', 'title', { text: 'Climb!' }), rule('time', 'say', { n: 6, text: 'The lava is rising' })]; p.view = { t: [0, 14, 0], d: 46, a: 30, e: 18 }; return p;
}
G.STARTERS.splice(-1, 0, { id: 'petalwind', name: 'Petalwind Cannons', kind: 'Platformer: cannons and fields', make: petalwind }, { id: 'cinderstair', name: 'Cinder Stair', kind: 'Climb above rising lava', make: cinderstair });
})();
