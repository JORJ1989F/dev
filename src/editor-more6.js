/* =====================================================================
   RACE TRACKS, FOURTEEN MORE TRICKS, NEW LOOKS AND TWENTY MORE DEMOS
   Same promise as the other builders: each level comes with the route the automatic test
   player takes, so it is proved passable before it ships.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
Object.assign(THEMES, {
  alpine: { name: 'Alpine trail', ground: 't-goldvein', bg: 'snow', music: 'march', step: 't-parkbench', foes: ['en-boulder', 'en-goose', 'en-slime'], deco: ['sc-lodge', 'sc-sled', 'sc-fir', 'sc-rockarch', 'sc-snowdrops', 'sc-snowhare'], weather: 'snow', coin: 'it-chocbar', gem: 'it-teacup' },
  powerhall: { name: 'Power hall', ground: 't-slots', bg: 'factory', music: 'neon', step: 't-ibeam', foes: ['en-clockbug', 'en-robot', 'en-seeker'], deco: ['sc-tesla', 'sc-powerstation', 'sc-panel', 'sc-tank', 'sc-pipes'], weather: 'none', coin: 'it-bulb', gem: 'it-battery' },
  vault: { name: 'Treasure vault', ground: 't-coinpile', bg: 'castle', music: 'march', step: 't-stoneslab', foes: ['en-golden', 'en-thief', 'en-copyfrog'], deco: ['sc-chest', 'sc-gong', 'sc-harp', 'sc-statue', 'sc-mirror', 'sc-geode'], weather: 'none', coin: 'it-silver', gem: 'it-watch' },
  playroom: { name: 'Playroom', ground: 't-polka', bg: 'plain', top: '#cfe8ff', bot: '#fff1f6', music: 'hop', step: 't-ruler', foes: ['en-puffball', 'en-copyfrog', 'en-slime'], deco: ['sc-rockinghorse', 'sc-toytrain', 'sc-pawn', 'sc-blocks', 'sc-teddy', 'sc-pins'], weather: 'none', coin: 'it-yoyo', gem: 'it-cube' },
  riverside: { name: 'Riverside', ground: 't-leafpile', bg: 'autumn', music: 'drift', step: 't-woodshelf', foes: ['en-copyfrog', 'en-goose', 'en-frog'], deco: ['sc-canoe', 'sc-redmaple', 'sc-hollowlog', 'sc-birdbath', 'sc-goldpoplar', 'sc-toadring'], weather: 'leaves', coin: 'it-blueberries', gem: 'it-mango' },
  nightcity: { name: 'Night city', ground: 't-rivet', bg: 'city', music: 'neon', step: 't-ibeam', foes: ['en-rat', 'en-armadillo', 'en-phantom'], deco: ['sc-skyscraper', 'sc-phonebox', 'sc-parkingmeter', 'sc-newsstand', 'sc-bookshop', 'sc-lamp'], weather: 'none', coin: 'it-toast', gem: 'it-juicebox' },
  breakfast: { name: 'Breakfast table', ground: 't-waffleblock', bg: 'plain', top: '#ffdca8', bot: '#fff4de', music: 'bounce', step: 't-spoon', foes: ['en-puffball', 'en-slime', 'en-glue'], deco: ['sc-toaster', 'sc-popcart', 'sc-lemonade', 'sc-dining', 'sc-drawers'], weather: 'none', coin: 'it-bacon', gem: 'it-pie' },
  allotment: { name: 'Kitchen garden', ground: 't-wovenleaf', bg: 'day', music: 'hop', step: 't-leafledge', foes: ['en-gecko', 'en-flea', 'en-armadillo'], deco: ['sc-cabbages', 'sc-carrotrow', 'sc-tomatoplant', 'sc-beanpole', 'sc-marigolds', 'sc-bluebells'], weather: 'none', coin: 'it-peach', gem: 'it-peanut' },
  moonbase: { name: 'Moon base', ground: 't-asteroid', bg: 'moon', music: 'stars', step: 't-saucerpad', foes: ['en-eyebot', 'en-clockbug', 'en-ufo'], deco: ['sc-moonbuggy', 'sc-spacedome', 'sc-solarpanel', 'sc-antenna', 'sc-geode'], weather: 'none', coin: 'it-atom', gem: 'it-crystalball' },
  circus: { name: 'Circus ring', ground: 't-circus', bg: 'dawn', music: 'bounce', step: 't-skateboard', foes: ['en-boulder', 'en-copyfrog', 'en-puffball'], deco: ['sc-bigtop', 'sc-popcart', 'sc-trampoline', 'sc-balloons', 'sc-gong'], weather: 'none', coin: 'it-peanut', gem: 'it-whistle' },
  dragonhill: { name: 'Dragon hill', ground: 't-scales', bg: 'sunset', music: 'chase', step: 't-stoneslab', foes: ['en-gecko', 'en-panther', 'en-imp'], deco: ['sc-embertree', 'sc-geode', 'sc-spiralfern', 'sc-teahouse', 'sc-gong'], weather: 'embers', coin: 'it-ember', gem: 'it-crystalball' }
});
Object.assign(TDT, {
  museum: { name: 'Museum', wall: 't-azulejo', alt: 't-startile', bg: 'plain', top: '#6b5b4a', bot: '#7d6b57', music: 'spooky', gem: 'it-hourglass', foe: 'en-moth', ghost: 'en-phantom', road: '#5a4a3a' },
  toytrack: { name: 'Toy track', wall: 't-tyres', alt: 't-polka', bg: 'plain', top: '#7cc46a', bot: '#96d67f', music: 'chase', gem: 'it-toycar', foe: 'en-copyfrog', ghost: 'en-bee', road: '#4a4f5a' },
  moontrack: { name: 'Moon track', wall: 't-asteroid', alt: 't-hull', bg: 'plain', top: '#8f8a98', bot: '#a39dac', music: 'stars', gem: 'it-atom', foe: 'en-ufo', ghost: 'en-eyebot', road: '#5d5868' },
  icetrack: { name: 'Ice track', wall: 't-icebrick', alt: 't-glacier', bg: 'plain', top: '#dff1fa', bot: '#f2fafe', music: 'hop', gem: 'it-flake', foe: 'en-penguin', ghost: 'en-icicle', road: '#8fb4cc' },
  party: { name: 'Party floor', wall: 't-ledwall', alt: 't-circus', bg: 'plain', top: '#2a1f4a', bot: '#3d2a66', music: 'neon', gem: 'it-pudding', foe: 'en-puffball', ghost: 'en-kite', road: '#1d1735' },
  workshop: { name: 'Workshop', wall: 't-rivet', alt: 't-mainframe', bg: 'plain', top: '#c9b490', bot: '#d9c7a6', music: 'drift', gem: 'it-cube', foe: 'en-clockbug', ghost: 'en-eyebot', road: '#6f6250' }
});
SEAS.library = { name: 'Sunken library', ground: 't-bookstack', rock: 't-startile', bg: 'underwater', music: 'drift', gem: 'it-crystalball', fish: ['en-lamp', 'en-jelly', 'en-fish'], deco: ['sc-globe', 'sc-harp', 'sc-mirror', 'sc-kelp', 'sc-chest', 'sc-anemone'] };

/* ---------- fourteen more tricks ---------- */
const gateIn = (c, col, ch, ex) => c.top.push(blk('mc-gate', col, 12, 1, 4, { p: Object.assign({ channel: ch, invert: false, need: 0, latch: true }, ex) }), blk(c.th.ground, col, 9, 1, 3));
const gateOpenAt = col => "E.some(e=>e.role==='gate'&&e.open&&Math.abs(e.x/120-" + at2(col + 0.5) + ')<1)';
Object.assign(TRICKS, {
  ledge(c) { c.floor(8); c.top.push(blk(c.th.ground, c.x + 4, 12, 3, 4), mid(c.GEM, c.x + 5, 10)); c.go(c.x + 2.8); c.script.push(['!RJ', 'd.hang', 2], ['!RJ', 'g && y<11.8', 3]); c.down(c.x + 8.2); c.x += 8; },
  grapple(c) { c.floor(8); c.top.push(blk(c.th.ground, c.x + 4, 8, 3, 8), mid(c.GEM, c.x + 5, 6)); c.go(c.x + 1.6); c.script.push(['', 'g && el>0.2', 1], ['x', 'g && y<8', 2]); c.down(c.x + 8.2); c.x += 8; },
  springy(c) { c.floor(2); c.objs.push(blk('t-toffee', c.x + 2, 16, 3, 3, { p: { surface: 'springy' } }), blk(c.th.ground, c.x + 5, 16, 6, 3)); c.top.push(blk(c.th.ground, c.x + 6, 11, 3, 5), mid(c.GEM, c.x + 7, 9)); c.coins(c.x + 2, 3, 13); c.go(c.x + 3.6); c.script.push(['!RJ', 'g && y<11', 3]); c.down(c.x + 10.2); c.x += 11; },
  charge(c) { const ch = c.channel(); c.floor(9); c.top.push(sit('mc-switch', c.x + 2, 15, { w: 180, p: { channel: ch, mode: 'charge', secs: 1.2 } })); gateIn(c, c.x + 6, ch); c.go(c.x + 2.1); c.script.push(['', gateOpenAt(c.x + 6), 5]); c.go(c.x + 9.2); c.x += 9; },
  use(c) { const ch = c.channel(); c.floor(9); c.top.push(sit('mc-lever', c.x + 2, 15, { p: { channel: ch, mode: 'use', secs: 5 } })); gateIn(c, c.x + 6, ch); c.go(c.x + 2.2); c.script.push(['', 'el>0.2', 1], ['U', gateOpenAt(c.x + 6), 2]); c.go(c.x + 9.2); c.x += 9; },
  loot(c) { const ch = c.channel(); c.floor(10); for (let i = 0; i < 4; i++) c.top.push(mid(i === 3 ? c.GEM : c.COIN, c.x + 1 + i, 15, { p: Object.assign({}, G.CAT_BY_ID[i === 3 ? c.GEM : c.COIN].p, { trigger: ch }) })); gateIn(c, c.x + 7, ch); c.go(c.x + 5.4); c.script.push(['', gateOpenAt(c.x + 7), 2]); c.go(c.x + 10.2); c.x += 10; },
  tiny(c) { c.floor(11); c.top.push(sit('pu-tiny', c.x + 1, 15, { p: { kind: 'tiny', secs: 3.4 } }), blk(c.th.ground, c.x + 4, 8, 4, 7.4)); c.coins(c.x + 4, 4, 15); c.go(c.x + 9.4); c.script.push(['', 'd.size===1', 5]); c.x += 11; },
  jets(c) { c.floor(9); for (const k of [3, 6]) c.top.push(sit('mc-firejet', c.x + k, 15, { p: { on: 1.4, off: 2.2 } })); c.coins(c.x + 4, 2, 15); c.go(c.x + 1.2); c.script.push(['', 'el>0.15 && d.time%3.6>1.5 && d.time%3.6<1.9', 6]); c.go(c.x + 8.6); c.x += 9; },
  elec(c) { c.floor(9); c.top.push(G.makeObject('mc-elecfloor', (c.x + 4.5) * T, 16 * T - 30, { w: 5 * T, h: 60, p: { on: 1.5, off: 2 } })); c.go(c.x + 0.8); c.script.push(['', 'el>0.15 && d.time%3.5>1.6 && d.time%3.5<2', 6]); c.go(c.x + 8.6); c.x += 9; },
  puff(c) { c.floor(8); c.top.push(blk('mc-fan', c.x + 1, 7, 2, 9, { p: { power: 1.2, on: 2.4, off: 1 } }), blk(c.th.ground, c.x + 3, 9, 4, 7)); for (const y of [13, 11]) c.top.push(mid(c.COIN, c.x + 1, y)); c.go(c.x + 1.7); c.script.push(['', 'y<7.9', 9], ['R', 'g && y<9', 4]); c.down(c.x + 8.2); c.x += 8; },
  brambles(c) { c.floor(8); c.top.push(sit('mc-bramble', c.x + 4, 15)); c.go(c.x + 1.2); c.script.push(['f', "!E.some(e=>e.alive&&e.a==='mc-bramble'&&Math.abs(e.x/120-" + at2(c.x + 4.5) + ')<1)', 4]); c.go(c.x + 8.2); c.x += 8; },
  toll(c) { c.floor(10); for (let i = 0; i < 4; i++) c.top.push(mid(c.COIN, c.x + 1 + i, 15, { p: Object.assign({}, G.CAT_BY_ID[c.COIN].p, { points: 10 }) })); c.top.push(blk('t-gold', c.x + 7, 12, 1, 4, { role: 'door', name: 'Toll gate', p: { toll: 30 } }), blk(c.th.ground, c.x + 7, 9, 1, 3), sit('lv-sign', c.x + 5, 15, { p: { text: 'This gate opens for 30 points.' } })); c.go(c.x + 10.2); c.x += 10; },
  blast(c) { c.floor(12); for (let j = 0; j < 5; j++) c.top.push(blk('t-break', c.x + 8, 11 + j, 1, 1, { color: '#e5572b', p: { drop: 'none', blast: true } })); c.top.push(blk(c.th.ground, c.x + 8, 8, 1, 3)); c.go(c.x + 1.2); c.script.push(['f', "!E.some(e=>e.alive&&e.a==='t-break'&&Math.abs(e.x/120-" + at2(c.x + 8.5) + ')<1)', 6], ['', 'el>0.6', 1]); c.go(c.x + 12.2); c.x += 12; },
  giant(c) { c.floor(14); c.top.push(sit('pu-giant', c.x + 1, 15, { p: { kind: 'giant', secs: 2.6 } })); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) c.top.push(blk('t-break', c.x + 6 + i, 13 + j, 1, 1, { p: { drop: i === 1 && j === 2 ? 'gem' : 'none' } })); c.top.push(blk(c.th.ground, c.x + 6, 9, 3, 4)); c.go(c.x + 11.4); c.script.push(['', 'd.size===1', 5]); c.go(c.x + 13.6); c.x += 14; }
});
const TRICK_HERO = { ledge: { ledgeGrab: true }, grapple: { grapple: true } };

/* ---------- a race track seen from above ---------- */
const mixN = (a, b, k) => a + (b - a) * k;
function genTrack(o) {
  const th = TDT[o.theme] || TDT.toytrack, R = rngOf(o.seed), ri = (a, b) => a + Math.floor(R() * (b - a + 1)), C = 7;
  const cw = clamp(o.cw || 6, 3, 14), ch = clamp(o.ch || 3, 2, 8), want = Math.round(cw * ch * (o.fill || 0.7)), W = cw * C + 2, H = ch * C + 2;
  /* the longest of many random walks that never cross themselves */
  let best = [];
  for (let k = 0; k < 160 && best.length < want; k++) {
    const seen = new Set(), p = [[0, ri(0, ch - 1)]]; seen.add(p[0].join());
    for (;;) { const q = p[p.length - 1], l = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(v => [q[0] + v[0], q[1] + v[1]]).filter(v => v[0] >= 0 && v[1] >= 0 && v[0] < cw && v[1] < ch && !seen.has(v.join())); if (!l.length || p.length >= want) break; const free = v => [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(z => { const a = v[0] + z[0], b = v[1] + z[1]; return a >= 0 && b >= 0 && a < cw && b < ch && !seen.has(a + ',' + b); }).length; l.sort((a, b) => free(a) - free(b) + (R() - 0.5) * 1.6); p.push(l[0]); seen.add(l[0].join()); }
    if (p.length > best.length) best = p;
  }
  const ctr = q => [q[0] * C + C / 2 + 1, q[1] * C + C / 2 + 1], road = new Uint8Array(W * H), wall = new Uint8Array(W * H), objs = [];
  const fill = (x0, y0, x1, y1) => { for (let y = Math.floor(y0); y < Math.ceil(y1); y++) for (let x = Math.floor(x0); x < Math.ceil(x1); x++) if (x > 0 && y > 0 && x < W - 1 && y < H - 1) road[y * W + x] = 1; };
  best.forEach(function (q, i) { const a = ctr(q); fill(a[0] - 2, a[1] - 2, a[0] + 2, a[1] + 2); if (i) { const b = ctr(best[i - 1]); fill(Math.min(a[0], b[0]) - 2, Math.min(a[1], b[1]) - 2, Math.max(a[0], b[0]) + 2, Math.max(a[1], b[1]) + 2); } });
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (!road[y * W + x]) for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const a = x + dx, b = y + dy; if (a >= 0 && b >= 0 && a < W && b < H && road[b * W + a]) wall[y * W + x] = 1; }
  for (const r of wallRects(road, W, H)) objs.push(G.makeObject('sh-rect', (r[0] + r[2] / 2) * T, (r[1] + r[3] / 2) * T, { w: r[2] * T + 2, h: r[3] * T + 2, role: 'none', color: th.road || '#4a4f5a', color2: th.road || '#4a4f5a', name: 'Road' }));
  best.forEach(function (q, i) { if (!i) return; const a = ctr(best[i - 1]), b = ctr(q), v = a[0] === b[0]; for (const k of [0.3, 0.7]) objs.push(G.makeObject('sh-rect', mixN(a[0], b[0], k) * T, mixN(a[1], b[1], k) * T, { w: v ? 14 : 150, h: v ? 150 : 14, role: 'none', color: '#ffffff', color2: '#ffffff', op: 0.55, name: 'Lane mark' })); });
  for (const r of wallRects(wall, W, H)) objs.push(blk(th.wall, r[0], r[1], r[2], r[3]));
  const way = best.map(ctr), s = way[0], e = way[way.length - 1]; let n = 1;
  for (let i = 1; i < best.length - 1; i++) {
    const a = way[i - 1], b = way[i], c2 = way[i + 1], straight = (a[0] === b[0] && b[0] === c2[0]) || (a[1] === b[1] && b[1] === c2[1]);
    if (i % 2 === 0) objs.push(G.makeObject(th.gem, b[0] * T, b[1] * T, { w: 130, h: 130, p: { points: 50, seq: n++ } }));
    else if (straight && R() < (o.slick == null ? 0.4 : o.slick)) objs.push(G.makeObject('fl-ice', b[0] * T, b[1] * T, { w: 3 * T, h: 3 * T }));
    else if (straight && o.foes && R() < 0.5) { const v = a[0] === b[0]; objs.push(G.makeObject(th.foe, (b[0] - (v ? 1.2 : 0)) * T, (b[1] - (v ? 0 : 1.4)) * T, { p: { move: 'still', speed: 0, stomp: false, hp: 1 } })); }
  }
  objs.push(G.makeObject('lv-sign', (s[0] - 1.4) * T, (s[1] - 1.4) * T, { w: 90, h: 100, p: { text: o.sign || 'Up drives, Left and Right steer, Down brakes. Take the numbers in order.' } }));
  objs.push(G.makeObject('lv-portal', e[0] * T, e[1] * T, { p: { needAll: true } }));
  const d = [way[1][0] - s[0], way[1][1] - s[1]];
  objs.push(G.makeObject(o.hero || 'hero-racekart', s[0] * T, s[1] * T, tdHero(false, o.speed || 900, Object.assign({ car: true, startAngle: Math.round(Math.atan2(d[1], d[0]) * 180 / Math.PI) }, o.heroX))));
  const sc = tdScene(o.name || th.name + ' circuit', Math.max(W, 32) * 1, Math.max(H, 18) * 1, th, objs, Object.assign({ timeLimit: o.time == null ? 30 + best.length * 5 : o.time, zoom: o.zoom || 1 }, o.rules));
  return { scene: sc, bot: { car: true, way: way.slice(1), max: 60 + way.length * 5 } };
}

/* ---------- twenty demos, fifty levels ---------- */
const track = (theme, cw, ch, name, more) => Object.assign({ g: 'track', theme: theme, cw: cw, ch: ch, name: name }, more);
const DEMOS3 = [
  { id: 'ledges', name: 'Cliffhanger', kind: 'Tricks', hero: 'hero-hiker', lives: 5, accent: '#7a9ac0', blurb: 'Walls too high to jump. Grab the edge, then jump again.', sign: 'Jump at a high wall and hold on to its edge. Jump again to climb. X or F fires.',
    L: [trick('alpine', 'Base Camp', 'ledge fall brambles ledge'), trick('alpine', 'North Face', 'ledge springy timer ledge fall'), trick('dragonhill', 'The Overhang', 'springy ledge jets ledge brambles')] },
  { id: 'ropes', name: 'Grapple Yard', kind: 'Tricks', hero: 'hero-racer', lives: 5, accent: '#c98b4e', blurb: 'Shift throws a rope to the nearest ledge above and pulls you up.', sign: 'Shift throws a rope to the ledge above. Look up, then go.',
    L: [trick('worksite', 'First Line', 'grapple strip grapple'), trick('circus', 'High Wire', 'grapple giant fall grapple'), trick('nightcity', 'Rooftop Run', 'grapple charge brambles grapple strip')] },
  { id: 'powerplant', name: 'Power Plant', kind: 'Tricks', hero: 'hero-teapotbot', lives: 5, accent: '#7be3ff', blurb: 'Fire jets, live floors and switches that need charging. Timing is everything.', sign: 'Stand on a charging plate until it is full. Cross live floors when they go dark.',
    L: [trick('powerhall', 'Start-up', 'charge jets elec'), trick('powerhall', 'Generator Row', 'elec charge puff jets'), trick('powerhall', 'Full Load', 'jets elec charge timer puff elec')] },
  { id: 'loot', name: 'Vault Runner', kind: 'Tricks', hero: 'hero-raccoon', lives: 5, accent: '#ffd23f', blurb: 'Doors that open for points, or once everything in front of them is gone.', sign: 'Take everything: some doors count points, some count loot.',
    L: [trick('vault', 'Petty Cash', 'loot toll use'), trick('vault', 'Safe Deposit', 'use loot blast toll'), trick('vault', 'The Big One', 'toll blast loot use giant')] },
  { id: 'smallworld', name: 'Small World', kind: 'Tricks', hero: 'hero-boy', lives: 5, accent: '#e85fd0', blurb: 'Shrink to slip under the furniture, grow to walk straight through it.', sign: 'One badge makes you tiny, the other makes you giant. Neither lasts long.',
    L: [trick('playroom', 'Under the Bed', 'tiny springy tiny'), trick('playroom', 'Toy Shelf', 'giant tiny bouncer'), trick('breakfast', 'Table Top', 'tiny giant springy brambles tiny')] },

  { id: 'grandprix', name: 'Toy Grand Prix', kind: 'Drive', lives: 5, accent: '#e5372b', blurb: 'Steer a real little car round a taped-out track. Take the numbers in order.',
    L: [track('toytrack', 5, 3, 'Practice Lap', { hero: 'hero-racekart', slick: 0 }), track('toytrack', 7, 3, 'Carpet Circuit', { hero: 'hero-racekart', slick: 0.3 }), track('party', 7, 4, 'Night Race', { hero: 'hero-racekart', slick: 0.4 })] },
  { id: 'buggy', name: 'Moon Buggy Rally', kind: 'Drive', lives: 5, accent: '#a39dac', blurb: 'A slower, heavier ride between the craters.', sign: 'Up drives, Left and Right steer. The clock pays 10 points a second.',
    L: [track('moontrack', 5, 3, 'Crater Loop', { hero: 'hero-rover', speed: 700, slick: 0, rules: { rules: { timeBonus: 10 } } }), track('moontrack', 7, 4, 'Dark Side', { hero: 'hero-rover', speed: 720, slick: 0, foes: 1, rules: { dark: true, rules: { timeBonus: 10 } }, heroX: { lamp: 2.4 } }), track('moontrack', 8, 4, 'Long Haul', { hero: 'hero-rover', speed: 760, slick: 0.2, foes: 1, rules: { rules: { timeBonus: 10 } } })] },
  { id: 'icedrift', name: 'Ice Drift', kind: 'Drive', lives: 5, accent: '#5aa9d6', blurb: 'The whole track is slippery. Turn early and let it slide.', sign: 'Ice everywhere: ease off before the corners.',
    L: [track('icetrack', 5, 3, 'Frozen Pond', { hero: 'hero-car', speed: 620, slick: 1 }), track('icetrack', 6, 4, 'Black Ice', { hero: 'hero-car', speed: 640, slick: 1 }), track('icetrack', 8, 4, 'Spring Thaw', { hero: 'hero-car', speed: 700, slick: 0.6 })] },

  { id: 'flood', name: 'Flood Warning', kind: 'Run', hero: 'hero-otter', heroP: { swimFast: true }, lives: 5, accent: '#3f8fd0', blurb: 'The river is rising. Pits fill up behind you, then ahead of you.', sign: 'The water rises all the time. An otter swims as fast as it runs.',
    L: [run('riverside', 4, 'easy', 'Soft Ground', RUL({ flood: 10 })), run('riverside', 5, 'normal', 'Burst Banks', RUL({ flood: 12 })), run('allotment', 5, 'normal', 'High Water', RUL({ flood: 12 }))] },
  { id: 'nightshift', name: 'Night Shift', kind: 'Run', hero: 'hero-conductor', heroP: { lamp: 1.5, shoot: true, autoAim: true }, lives: 5, accent: '#ffe08a', blurb: 'The lights go out every ten seconds. His lamp is good, his aim is better.', sign: 'Ten seconds of light, ten of dark. X or F fires at the nearest enemy.',
    L: [run('nightcity', 4, 'easy', 'Last Train', RUL({ dayNight: 10 })), run('nightcity', 5, 'normal', 'Blackout', RUL({ dayNight: 8 }))] },
  { id: 'hotfeet', name: 'Hot Feet', kind: 'Run', hero: 'hero-chick', heroP: { glide: true, fastFall: true }, lives: 5, accent: '#ff8a2f', blurb: 'The floor burns if you stay down too long. Keep hopping.', sign: 'The ground is hot. Four seconds on your feet costs a heart: any jump cools them.',
    L: [run('breakfast', 4, 'easy', 'Warm Plate', RUL({ hotFloor: 4 })), run('dragonhill', 5, 'normal', 'Coals', RUL({ hotFloor: 4 }))] },
  { id: 'frozen', name: 'Frozen Moment', kind: 'Run', hero: 'hero-moonkid', heroP: { doubleJump: true, recall: true }, lives: 5, accent: '#8e5cf7', blurb: 'Time only moves when you do, and Shift takes you two seconds back.', sign: 'Stand still and the world waits. Shift goes back two seconds.',
    L: [run('moonbase', 4, 'easy', 'Held Breath', RUL({ timeStill: true })), run('moonbase', 5, 'normal', 'Second Thoughts', RUL({ timeStill: true }))] },
  { id: 'coinarmour', name: 'Coin Armour', kind: 'Run', hero: 'hero-king', heroP: { magnet: true }, lives: 3, accent: '#f2b233', blurb: 'As long as he holds one coin, the king loses coins instead of hearts.', sign: 'Hold at least one coin and a hit costs coins, not a heart.',
    L: [run('vault', 4, 'easy', 'Pocket Change', RUL({ coinShield: true })), run('castle', 5, 'normal', 'Royal Purse', RUL({ coinShield: true })), run('vault', 5, 'normal', 'Broke Again', RUL({ coinShield: true }))] },
  { id: 'crawlers', name: 'Garden Crawlers', kind: 'Run', hero: 'hero-cactus', heroP: { shoot: true, backShot: true, thorns: true }, lives: 5, accent: '#5fae5a', blurb: 'Geckos on the walls, fleas in the grass and armadillos that will not slow down.', sign: 'Your thorns fire both ways. X or F.',
    L: [run('allotment', 4, 'easy', 'Seed Bed'), run('allotment', 5, 'normal', 'Bean Rows')] },

  { id: 'distance', name: 'Never Look Back', kind: 'Auto-run', hero: 'hero-kangaroo', heroP: { autoRun: true, doubleJump: true, highBounce: true }, lives: 4, accent: '#c98a4a', blurb: 'She only runs forward. Reach the marked distance and the level is yours.', sign: 'You run by yourself. Reach the distance in the corner. Space jumps, and jumps again.',
    L: [run('riverside', 5, 'easy', 'One Hundred', RUL({ goalFar: 100 })), run('circus', 6, 'normal', 'One Fifty', RUL({ goalFar: 150 }))] },
  { id: 'partyring', name: 'Party Crashers', kind: 'Arena', lives: 5, accent: '#e85fd0', blurb: 'Uninvited guests keep turning up. Eight shots at once see them off.', sign: 'Space fires in every direction. More guests arrive all the time.',
    L: [{ g: 'arena', theme: 'party', hero: 'hero-rocker', cw: 7, ch: 4, gems: 8, foes: 2, heroX: { ringShot: true }, rules: { rules: { arrivals: 6 } }, name: 'Doors Open' }, { g: 'arena', theme: 'party', hero: 'hero-rocker', cw: 9, ch: 5, gems: 11, foes: 3, hearts: 2, heroX: { ringShot: true }, rules: { rules: { arrivals: 5 } }, name: 'Full House' }] },
  { id: 'museum', name: 'Museum After Dark', kind: 'Maze', lives: 5, accent: '#c9a04a', blurb: 'Closed for the night. One good lamp and a lot of corridors.', sign: 'Your lamp shows more than most. Find every hourglass, then the way out.',
    L: [{ g: 'maze', theme: 'museum', hero: 'hero-detective', cw: 9, ch: 5, gems: 6, dark: 1, heroX: { lamp: 1.6 }, name: 'East Wing' }, { g: 'maze', theme: 'museum', hero: 'hero-detective', cw: 11, ch: 6, gems: 8, door: 1, dark: 1, foes: 1, hearts: 1, heroX: { lamp: 1.6 }, name: 'Locked Gallery' }] },
  { id: 'cloudclimb', name: 'Cloud Step', kind: 'Tower', hero: 'hero-llama', heroP: { clouds: 2 }, lives: 4, accent: '#bfe6ff', blurb: 'A llama that can stamp a cloud under its own feet, twice a jump.', sign: 'Jump in the air to put a cloud under your feet. Two per jump.',
    L: [{ g: 'tower', theme: 'skyland', screens: 4, diff: 'normal', name: 'Low Cloud' }, { g: 'tower', theme: 'moonbase', screens: 6, diff: 'normal', name: 'Above the Weather' }] },
  { id: 'library', name: 'Sunken Library', kind: 'Swim', hero: 'hero-octo', lives: 4, accent: '#3f6f9a', blurb: 'An octopus returns some very overdue books.',
    L: [{ g: 'swim', theme: 'library', screens: 3, diff: 'easy', name: 'Reading Room' }, { g: 'swim', theme: 'library', screens: 5, diff: 'normal', name: 'The Stacks' }] },
  { id: 'switchhouse', name: 'Workshop Order', kind: 'Puzzle', lives: 5, accent: '#c98f4e', blurb: 'Plates to charge, numbers to collect in order, and a key somewhere.', sign: 'Numbers go in order. Stand on a plate until it is full.',
    L: [{ g: 'rooms', theme: 'workshop', hero: 'hero-curly', rooms: ['charge', 'numbers', 'lever'], name: 'Morning List' }, { g: 'rooms', theme: 'workshop', hero: 'hero-curly', rooms: ['numbers', 'crate', 'charge', 'key', 'numbers'], name: 'Rush Order' }] }
];
for (const d of DEMOS3) { DEMOS.push(d); DEMO_BY_ID[d.id] = d; }
