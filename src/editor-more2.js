
/* =====================================================================
   MORE LEVEL BUILDERS
   Each builder returns { scene, bot }. The scene is the level. "bot" is the route the automatic
   test player follows, so every built level is proved passable before it ships as a demo.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
Object.assign(THEMES, {
  orchard: { name: 'Orchard', ground: 't-flowerbed', bg: 'day', music: 'hop', step: 't-woodshelf', foes: ['en-beetle', 'en-mushroom', 'en-bee'], deco: ['sc-appletree', 'sc-orangetree', 'sc-tulips', 'sc-sunflower', 'sc-beehive', 'sc-picket'], weather: 'petals', coin: 'it-apple', gem: 'it-pear' },
  farm: { name: 'Farm', ground: 't-hay', bg: 'dawn', music: 'march', step: 't-woodshelf', foes: ['en-rat', 'en-crow', 'en-boar'], deco: ['sc-barn', 'sc-silo', 'sc-haystack', 'sc-scarecrow', 'sc-wheat', 'sc-cornstalk', 'sc-tractor'], weather: 'none', coin: 'it-corn', gem: 'it-egg' },
  savanna: { name: 'Savanna', ground: 't-savanna', bg: 'sunset', music: 'march', step: 't-stoneslab', foes: ['en-scorpion', 'en-beetle', 'en-crow'], deco: ['sc-acacia', 'sc-baobab', 'sc-drygrass', 'sc-redrocks', 'sc-hut'], weather: 'dust', coin: 'it-banana', gem: 'it-coconut' },
  bog: { name: 'Bog', ground: 't-mossrock', bg: 'swamp', music: 'spooky', step: 't-leafledge', foes: ['en-slug', 'en-frog', 'en-moth'], deco: ['sc-willow', 'sc-cattails', 'sc-fern', 'sc-log', 'sc-stump', 'sc-mushrooms'], weather: 'fireflies', coin: 'it-dew', gem: 'it-clover' },
  glacier: { name: 'Glacier', ground: 't-permafrost', bg: 'snow', music: 'stars', step: 't-iceledge', foes: ['en-penguin', 'en-icicle', 'en-slime'], deco: ['sc-snowfir', 'sc-icespire', 'sc-snowpile', 'sc-icespikes', 'sc-igloo'], weather: 'snow', coin: 'it-flake', gem: 'it-sapphire' },
  ashlands: { name: 'Ashlands', ground: 't-basalt', bg: 'volcano', music: 'chase', step: 't-stoneslab', foes: ['en-fireball', 'en-imp', 'en-beetle'], deco: ['sc-lavarock', 'sc-stalagmite', 'sc-redrocks', 'sc-deadtree'], weather: 'embers', coin: 'it-ember', gem: 'it-ruby' },
  crystal: { name: 'Crystal cave', ground: 't-crystalblock', bg: 'cave', music: 'deep', step: 't-glassledge', foes: ['en-bat', 'en-eye', 'en-mole'], deco: ['sc-crystaltree', 'sc-crystal', 'sc-stalagmite', 'sc-blueshroom'], weather: 'fireflies', coin: 'it-amethyst', gem: 'it-diamond' },
  mars: { name: 'Red planet', ground: 't-mars', bg: 'space', music: 'drift', step: 't-saucerpad', foes: ['en-ufo', 'en-robot', 'en-eye'], deco: ['sc-spacedome', 'sc-solarpanel', 'sc-antenna', 'sc-alienplant', 'sc-parkedufo'], weather: 'dust', coin: 'it-atom', gem: 'it-star' },
  neon: { name: 'Neon street', ground: 't-neonblock', bg: 'neon', music: 'neon', step: 't-neonledge', foes: ['en-robot', 'en-drone', 'en-copter'], deco: ['sc-vending', 'sc-billboard', 'sc-trafficlight', 'sc-busstop', 'sc-tower2'], weather: 'rain', coin: 'it-battery', gem: 'it-note' },
  town: { name: 'Old town', ground: 't-flagstone', bg: 'dawn', music: 'hop', step: 't-woodshelf', foes: ['en-rat', 'en-crow', 'en-slug'], deco: ['sc-cottage', 'sc-shop', 'sc-bakery', 'sc-mailbox', 'sc-fountain', 'sc-streetclock', 'sc-hydrant', 'sc-bicycle'], weather: 'none', coin: 'it-bread', gem: 'it-donut' },
  castle: { name: 'Castle wall', ground: 't-castle', bg: 'castle', music: 'march', step: 't-stoneslab', foes: ['en-knight', 'en-bat', 'en-rat'], deco: ['sc-keep', 'sc-castlegate', 'sc-armor', 'sc-banner', 'sc-torch', 'sc-throne'], weather: 'none', coin: 'it-silver', gem: 'it-crown' },
  pirate: { name: 'Pirate dock', ground: 't-deck', bg: 'beach', music: 'bounce', step: 't-ropebridge', foes: ['en-crab', 'en-crow', 'en-turtle'], deco: ['sc-shipwheel', 'sc-cratestack', 'sc-barrel', 'sc-palm', 'sc-sandcastle', 'sc-umbrella', 'sc-chest'], weather: 'none', coin: 'it-goldbar', gem: 'it-map' },
  sweets: { name: 'Bakery row', ground: 't-cake', bg: 'candy', music: 'bounce', step: 't-candybar', foes: ['en-slime', 'en-bee', 'en-mushroom'], deco: ['sc-candytree', 'sc-gumdrops', 'sc-conegiant', 'sc-gingerbread', 'sc-lollipop', 'sc-cake'], weather: 'petals', coin: 'it-cookie', gem: 'it-cupcake' },
  toybox: { name: 'Toy box', top: '#a9d8f5', bot: '#e8f6ff', ground: 't-toyblock', bg: 'plain', music: 'hop', step: 't-bookledge', foes: ['en-robot', 'en-slime', 'en-moth'], deco: ['sc-blocks', 'sc-teddy', 'sc-ball', 'sc-rubberduck', 'sc-train', 'sc-gift', 'sc-balloons'], weather: 'none', coin: 'it-candy', gem: 'it-ring' },
  graveyard: { name: 'Graveyard', ground: 't-bones', bg: 'spooky', music: 'spooky', step: 't-bonebridge', foes: ['en-pumpkin', 'en-skull', 'en-bat'], deco: ['sc-tombcross', 'sc-grave', 'sc-ghosttree', 'sc-hauntedhouse', 'sc-skullpile', 'sc-ironfence', 'sc-web'], weather: 'fireflies', coin: 'it-moon', gem: 'it-potion' },
  skyland: { name: 'Sky islands', ground: 't-cloudblock', bg: 'skyhigh', music: 'stars', step: 't-magiccarpet', foes: ['en-bird', 'en-moth', 'en-bee'], deco: ['sc-roundtree', 'sc-temple', 'sc-birdhouse', 'sc-kite', 'sc-sunface'], weather: 'none', coin: 'it-feather', gem: 'it-sun' },
  bamboo: { name: 'Bamboo grove', ground: 't-bamboo', bg: 'forest', music: 'drift', step: 't-leafledge', foes: ['en-frog', 'en-moth', 'en-beetle'], deco: ['sc-bamboo', 'sc-pagoda', 'sc-bonsai', 'sc-lantern', 'sc-cherrytree', 'sc-stones'], weather: 'petals', coin: 'it-plum', gem: 'it-scroll' },
  mine: { name: 'Deep mine', ground: 't-slate', bg: 'mine', music: 'deep', step: 't-railtrack', foes: ['en-mole', 'en-bat', 'en-drill'], deco: ['sc-minecart', 'sc-cratestack', 'sc-torch', 'sc-stalagmite', 'sc-boulders'], weather: 'dust', coin: 'it-nut', gem: 'it-emerald' },
  works: { name: 'Machine works', ground: 't-steel', bg: 'factory', music: 'neon', step: 't-ibeam', foes: ['en-robot', 'en-drill', 'en-copter'], deco: ['sc-pipes', 'sc-tank', 'sc-robotarm', 'sc-panel', 'sc-server', 'sc-cratestack'], weather: 'none', coin: 'it-nut', gem: 'it-battery' },
  kitchen: { name: 'Giant kitchen', top: '#ffe9bf', bot: '#fff6e0', ground: 't-kitchen', bg: 'plain', music: 'hop', step: 't-cookie', foes: ['en-rat', 'en-slime', 'en-moth'], deco: ['sc-cake', 'sc-conegiant', 'sc-cauldron', 'sc-candle', 'sc-flask'], weather: 'none', coin: 'it-cheese', gem: 'it-pizza' },
  study: { name: 'Old library', ground: 't-books', bg: 'castle', music: 'drift', step: 't-bookledge', foes: ['en-moth', 'en-rat', 'en-eye'], deco: ['sc-globe', 'sc-telescope', 'sc-candle', 'sc-painting', 'sc-fireplace', 'sc-piano'], weather: 'none', coin: 'it-book', gem: 'it-scroll' },
  seabed: { name: 'Dry seabed', ground: 't-seabed', bg: 'reef', music: 'deep', step: 't-coralshelf', foes: ['en-crab', 'en-turtle', 'en-starfish'], deco: ['sc-coralfan', 'sc-coraltube', 'sc-kelp', 'sc-anemone', 'sc-clam', 'sc-starfish'], weather: 'bubbles', coin: 'it-pearl', gem: 'it-fishsnack' },
  yule: { name: 'Winter fair', ground: 't-present', bg: 'aurora', music: 'bounce', step: 't-candybar', foes: ['en-penguin', 'en-icicle', 'en-slime'], deco: ['sc-snowfir', 'sc-gift', 'sc-snowman', 'sc-gingerbread', 'sc-stringlights', 'sc-candycane'], weather: 'snow', coin: 'it-candy', gem: 'it-heartgem' },
  ruins: { name: 'Sand ruins', ground: 't-sandbrick', bg: 'canyon', music: 'march', step: 't-stoneslab', foes: ['en-scorpion', 'en-cactus', 'en-crow'], deco: ['sc-pyramid', 'sc-column', 'sc-statue', 'sc-temple', 'sc-pricklypear', 'sc-barrelcactus'], weather: 'dust', coin: 'it-topaz', gem: 'it-chalice' },
  alien: { name: 'Alien garden', ground: 't-alien', bg: 'moon', music: 'stars', step: 't-saucerpad', foes: ['en-eye', 'en-ufo', 'en-moth'], deco: ['sc-alienplant', 'sc-parkedufo', 'sc-orb', 'sc-crystaltree', 'sc-hologram'], weather: 'fireflies', coin: 'it-atom', gem: 'it-moon' }
});
/* Looks for levels seen from above: wall tile, flat floor colours, things to collect, a foe. */
const TDT = {
  lab: { name: 'Lab', wall: 't-tech', alt: 't-steel', bg: 'lab', music: 'drift', gem: 'it-gem', foe: 'en-drone', ghost: 'en-wisp' },
  dungeon: { name: 'Dungeon', wall: 't-darkbrick', alt: 't-bones', bg: 'plain', top: '#1d1a24', bot: '#2c2535', music: 'spooky', gem: 'it-ruby', foe: 'en-bat', ghost: 'en-skull' },
  hedge: { name: 'Hedge garden', wall: 't-hedge', alt: 't-flowerbed', bg: 'plain', top: '#6fae5a', bot: '#8cc56a', music: 'hop', gem: 'it-strawberry', foe: 'en-beetle', ghost: 'en-bee' },
  ice: { name: 'Ice palace', wall: 't-icebrick', alt: 't-glacier', bg: 'plain', top: '#bfe3f2', bot: '#e6f5fb', music: 'stars', gem: 'it-flake', foe: 'en-penguin', ghost: 'en-icicle' },
  space: { name: 'Star base', wall: 't-hull', alt: 't-solar', bg: 'space', music: 'drift', gem: 'it-star', foe: 'en-ufo', ghost: 'en-eye' },
  reef: { name: 'Reef', wall: 't-coralrock', alt: 't-wreck', bg: 'plain', top: '#1f6f9a', bot: '#2a8fb5', music: 'deep', gem: 'it-pearl', foe: 'en-puffer', ghost: 'en-eel' },
  tomb: { name: 'Tomb', wall: 't-sandbrick', alt: 't-gold', bg: 'plain', top: '#caa56a', bot: '#dcc08a', music: 'march', gem: 'it-topaz', foe: 'en-scorpion', ghost: 'en-mummy' },
  candy: { name: 'Sweet shop', wall: 't-choc', alt: 't-wafer', bg: 'plain', top: '#ffd9ec', bot: '#ffeef7', music: 'bounce', gem: 'it-candy', foe: 'en-slime', ghost: 'en-bee' },
  keep: { name: 'Keep', wall: 't-castle', alt: 't-redbrick', bg: 'plain', top: '#5d6470', bot: '#767e8c', music: 'march', gem: 'it-crown', foe: 'en-rat', ghost: 'en-bat' },
  arcade: { name: 'Arcade', wall: 't-neonblock', alt: 't-pixel', bg: 'plain', top: '#14122a', bot: '#231d45', music: 'neon', gem: 'it-atom', foe: 'en-robot', ghost: 'en-drone' },
  barn: { name: 'Barnyard', wall: 't-hay', alt: 't-planks', bg: 'plain', top: '#9cc46a', bot: '#b5d683', music: 'hop', gem: 'it-corn', foe: 'en-rat', ghost: 'en-crow' },
  books: { name: 'Library', wall: 't-books', alt: 't-darkwood', bg: 'plain', top: '#7a5a3c', bot: '#93714d', music: 'drift', gem: 'it-book', foe: 'en-moth', ghost: 'en-eye' }
};
const TD_HERO = (shoot, speed) => ({ p: { speed: speed || 760, jump: 3.2, doubleJump: false, shoot: !!shoot } });
const tdHero = function (shoot, speed, more) { const h2 = TD_HERO(shoot, speed); if (more) Object.assign(h2.p, more); return h2; };
const tdScene = function (name, W, H, th, objs, rules) {
  return Object.assign(scene(name, W, H, th.bg, false, th.music, objs), th.top ? { bgTop: th.top, bgBottom: th.bot } : null, { weather: 'none', dark: false, zoom: 1, timeLimit: 0, gravityMul: 1, scroll: 0 }, rules || null);
};
/* Turns a grid of wall tiles into as few stretched blocks as it can. */
function wallRects(g, W, H) {
  const out = [], open = {};
  for (let y = 0; y <= H; y++) {
    const runs = {};
    if (y < H) for (let x = 0; x < W; x++) if (g[y * W + x]) { let x1 = x; while (x1 + 1 < W && g[y * W + x1 + 1]) x1++; runs[x + '_' + x1] = 1; x = x1; }
    for (const k in open) if (!runs[k]) { const a = k.split('_'); out.push([+a[0], open[k], a[1] - a[0] + 1, y - open[k]]); delete open[k]; }
    for (const k in runs) if (!(k in open)) open[k] = y;
  }
  return out;
}
const thin = function (pts) {      // drops the middle point of three in a line
  const o = [];
  for (const p of pts) { const n = o.length; if (n && Math.abs(o[n - 1][0] - p[0]) < 0.01 && Math.abs(o[n - 1][1] - p[1]) < 0.01 && !p[2]) continue; if (n > 1 && !o[n - 1][2] && ((o[n - 2][0] === o[n - 1][0] && o[n - 1][0] === p[0] && (o[n - 1][1] - o[n - 2][1]) * (p[1] - o[n - 1][1]) > 0) || (o[n - 2][1] === o[n - 1][1] && o[n - 1][1] === p[1] && (o[n - 1][0] - o[n - 2][0]) * (p[0] - o[n - 1][0]) > 0))) o[n - 1] = p; else o.push(p); }
  return o;
};

/* A maze seen from above. Collect what is asked for, find the key if there is a gate, reach the portal. */
function genMaze(o) {
  const th = TDT[o.theme] || TDT.lab, R = rngOf(o.seed), ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const cw = clamp(o.cw || 10, 4, 22), ch = clamp(o.ch || 6, 3, 14), W = 3 * cw + 1, H = 3 * ch + 1, N = cw * ch;
  const right = new Uint8Array(N), down = new Uint8Array(N), seen = new Uint8Array(N);
  const nb = function (c) { const i = c % cw, j = (c - i) / cw, l = []; if (i > 0) l.push(c - 1); if (i < cw - 1) l.push(c + 1); if (j > 0) l.push(c - cw); if (j < ch - 1) l.push(c + cw); return l; };
  const link = function (a, b, v) { const lo = Math.min(a, b); if (Math.abs(a - b) === 1) right[lo] = v; else down[lo] = v; };
  const joined = function (a, b) { const lo = Math.min(a, b); return Math.abs(a - b) === 1 ? !!right[lo] : !!down[lo]; };
  const stack = [0]; seen[0] = 1;
  while (stack.length) { const c = stack[stack.length - 1], l = nb(c).filter(q => !seen[q]); if (!l.length) { stack.pop(); continue; } const q = l[Math.floor(R() * l.length)]; link(c, q, 1); seen[q] = 1; stack.push(q); }
  const deg = c => nb(c).filter(q => joined(c, q)).length;
  const dist = function (from, wall) { const d = new Int32Array(N).fill(-1), prev = new Int32Array(N).fill(-1), q = [from]; d[from] = 0; for (let k = 0; k < q.length; k++) { const c = q[k]; for (const n of nb(c)) if (d[n] < 0 && joined(c, n) && !(wall && ((wall[0] === c && wall[1] === n) || (wall[1] === c && wall[0] === n)))) { d[n] = d[c] + 1; prev[n] = c; q.push(n); } } return { d: d, prev: prev }; };
  let far = dist(0), exit = 0;
  for (let c = 0; c < N; c++) if (far.d[c] > far.d[exit]) exit = c;
  const before = far.prev[exit];
  for (let k = 0, n = Math.round(N * (o.loops == null ? 0.08 : o.loops)); k < n; k++) { const c = ri(0, N - 1), l = nb(c).filter(q => !joined(c, q) && q !== exit && c !== exit); if (l.length) link(c, l[Math.floor(R() * l.length)], 1); }
  const g = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (x % 3 === 0 || y % 3 === 0) g[y * W + x] = 1;
  for (let c = 0; c < N; c++) { const i = c % cw, j = (c - i) / cw; if (right[c]) { g[(3 * j + 1) * W + 3 * i + 3] = 0; g[(3 * j + 2) * W + 3 * i + 3] = 0; } if (down[c]) { g[(3 * j + 3) * W + 3 * i + 1] = 0; g[(3 * j + 3) * W + 3 * i + 2] = 0; } }
  const objs = [], at = c => [3 * (c % cw) + 2, 3 * Math.floor(c / cw) + 2], put = (id, c, ex) => { const p = at(c); return G.makeObject(id, p[0] * T, p[1] * T, ex); };
  for (const r of wallRects(g, W, H)) objs.push(blk(th.wall, r[0], r[1], r[2], r[3]));
  const ends = []; for (let c = 1; c < N; c++) if (c !== exit && deg(c) === 1) ends.push(c);
  const others = []; for (let c = 1; c < N; c++) if (c !== exit && deg(c) !== 1) others.push(c);
  const take = function (list) { return list.length ? list.splice(Math.floor(R() * list.length), 1)[0] : -1; };
  const targets = [], nGem = clamp(o.gems == null ? 6 : o.gems, 0, 40);
  for (let k = 0; k < nGem; k++) { let c = take(ends); if (c < 0) c = take(others); if (c < 0) break; objs.push(put(th.gem, c)); targets.push(c); }
  let keyCell = -1;
  if (o.door) {
    keyCell = take(ends); if (keyCell < 0) keyCell = take(others);
    if (keyCell >= 0) {
      objs.push(put('it-key', keyCell));
      const a = at(exit), b = at(before), ex = { role: 'door', color: '#f2b233', color2: '#16130a', name: 'Key gate' };
      objs.push(a[1] === b[1] ? blk(th.wall, Math.max(a[0], b[0]) - 2, a[1] - 1, 1, 2, ex) : blk(th.wall, a[0] - 1, Math.max(a[1], b[1]) - 2, 2, 1, ex));
    }
  }
  for (let k = 0; k < (o.hearts || 0); k++) { const c = take(others); if (c >= 0) objs.push(put('it-heart', c)); }
  if (o.dark) for (let c = 0; c < N; c += 3) objs.push(put('sc-torch', c, { op: 0.9 }));
  for (let k = 0; k < (o.foes || 0); k++) { let c = take(others), n = 0; while (c >= 0 && far.d[c] < 6 && n++ < 8) c = take(others); if (c >= 0) objs.push(put(th.ghost, c, { p: { move: 'chase', speed: o.foeSpeed || 130, stomp: false, hp: 1 } })); }
  objs.push(put('lv-sign', 0, { x: 2 * T, y: 1.6 * T, w: 90, h: 100, p: { text: o.sign || (o.door ? 'Find the key, collect everything, then go through the gate to the portal.' : 'Collect everything, then find the portal.') } }));
  objs.push(put('lv-portal', exit, { p: { needAll: nGem > 0 } }));
  objs.push(put(o.hero || 'hero-alien', 0, tdHero(o.shoot || o.foes > 0, o.speed, o.heroX)));
  /* the route: nearest thing next, the key before the gate, the portal last */
  const way = [at(0)]; let cur = 0;
  const walk = function (to) { const r = dist(to, keyCell >= 0 && to !== exit ? [exit, before] : null), path = []; let c = cur; while (c !== to && c >= 0) { c = r.prev[c]; if (c >= 0) path.push(c); } for (const q of path) way.push(at(q)); cur = to; };
  const todo = targets.slice(); if (keyCell >= 0) todo.push(keyCell);
  while (todo.length) { const r = dist(cur, keyCell >= 0 ? [exit, before] : null); todo.sort((a, b) => r.d[a] - r.d[b]); walk(todo.shift()); }
  walk(exit);
  const sc = tdScene(o.name || th.name + ' maze', Math.max(W, 32), Math.max(H, 18), th, objs, Object.assign({ dark: !!o.dark, timeLimit: o.time || 0, zoom: o.zoom || 1 }, o.rules));
  return { scene: sc, bot: { way: thin(way), max: 60 + way.length * 2 } };
}

/* An open field seen from above with blocks to dodge round. Collect everything, then take the portal. */
function genArena(o) {
  const th = TDT[o.theme] || TDT.lab, R = rngOf(o.seed), ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const cw = clamp(o.cw || 7, 3, 14), ch = clamp(o.ch || 4, 3, 9), W = 4 * cw + 2, H = 4 * ch + 2, objs = [];
  const block = new Uint8Array(cw * ch), used = new Uint8Array(cw * ch), cell = (i, j) => j * cw + i, ctr = c => [4 * (c % cw) + 3, 4 * Math.floor(c / cw) + 3];
  const start = cell(0, Math.floor(ch / 2)), exit = cell(cw - 1, ri(0, ch - 1)); used[start] = used[exit] = 1;
  objs.push(blk(th.wall, 0, 0, W, 1), blk(th.wall, 0, H - 1, W, 1), blk(th.wall, 0, 1, 1, H - 2), blk(th.wall, W - 1, 1, 1, H - 2));
  const free = []; for (let c = 0; c < cw * ch; c++) if (!used[c]) free.push(c);
  const take = () => free.length ? free.splice(Math.floor(R() * free.length), 1)[0] : -1;
  const targets = [], nGem = clamp(o.gems || 8, 1, 30);
  for (let k = 0; k < nGem; k++) { const c = take(); if (c < 0) break; used[c] = 1; targets.push(c); const p = ctr(c); objs.push(G.makeObject(th.gem, p[0] * T, p[1] * T)); }
  for (let k = 0; k < (o.hearts || 1); k++) { const c = take(); if (c >= 0) { used[c] = 1; const p = ctr(c); objs.push(G.makeObject('it-heart', p[0] * T, p[1] * T)); } }
  for (const c of free.slice()) if (R() < (o.dense == null ? 0.6 : o.dense)) { block[c] = 1; const p = ctr(c), kind = R(); objs.push(kind < 0.7 ? blk(kind < 0.4 ? th.wall : th.alt, p[0] - 1, p[1] - 1, 2, 2) : kind < 0.85 ? G.makeObject('lv-saw', p[0] * T, p[1] * T, { w: 200, h: 200 }) : blk('mc-pit', p[0] - 1, p[1] - 1, 2, 2, { p: { on: 0, off: 0, drop: false, fill: false } })); }
  /* legs run along the two-tile lanes between cells, which are always clear */
  const way = [ctr(start)]; let cur = start;
  const leg = function (to) {
    const ai = cur % cw, aj = Math.floor(cur / cw), bi = to % cw, bj = Math.floor(to / cw), A = ctr(cur), B = ctr(to);
    const La = 4 * (bi > ai ? ai + 1 : bi < ai ? ai : (ai > 0 ? ai : 1)) + 1, Lb = 4 * (bi > ai ? bi : bi < ai ? bi + 1 : (ai > 0 ? ai : 1)) + 1;
    way.push([La, A[1]]);
    if (La !== Lb) { const M = 4 * (bj > aj ? aj + 1 : bj < aj ? aj : (aj > 0 ? aj : 1)) + 1; way.push([La, M], [Lb, M]); }
    way.push([Lb, B[1]], B); cur = to;
  };
  const todo = targets.slice();
  while (todo.length) { const p = ctr(cur); todo.sort((a, b) => { const A = ctr(a), B = ctr(b); return Math.abs(A[0] - p[0]) + Math.abs(A[1] - p[1]) - Math.abs(B[0] - p[0]) - Math.abs(B[1] - p[1]); }); leg(todo.shift()); }
  leg(exit);
  for (let k = 0; k < (o.foes || 0); k++) { let i = ri(2, cw - 1), j = ri(0, ch - 1), tries = 0; while (block[cell(i, j)] && tries++ < 20) { i = ri(2, cw - 1); j = ri(0, ch - 1); } if (block[cell(i, j)]) continue; objs.push(G.makeObject(k % 2 ? th.foe : th.ghost, (4 * i + 3) * T, (4 * j + 3) * T, k % 2 ? { p: { move: 'fly', speed: o.foeSpeed || 260, range: 4 * T, stomp: false, hp: 1 } } : { p: { move: 'chase', speed: (o.foeSpeed || 260) * 0.6, stomp: false, hp: 1 } })); }
  const s = ctr(start), e = ctr(exit);
  objs.push(G.makeObject('lv-sign', (s[0] - 1.2) * T, (s[1] - 1.2) * T, { w: 90, h: 100, p: { text: o.sign || 'Collect everything, then fly into the portal. Space fires.' } }));
  objs.push(G.makeObject('lv-portal', e[0] * T, e[1] * T, { p: { needAll: true } }));
  objs.push(G.makeObject(o.hero || 'hero-ship', s[0] * T, s[1] * T, tdHero(o.shoot !== false, o.speed || 860, o.heroX)));
  const sc = tdScene(o.name || th.name + ' field', Math.max(W, 32), Math.max(H, 18), th, objs, Object.assign({ timeLimit: o.time || 0, zoom: o.zoom || 1 }, o.rules));
  return { scene: sc, bot: { way: thin(way), max: 70 + way.length * 3 } };
}

/* A row of puzzle rooms seen from above. Each room has one trick that opens the way to the next. */
const ROOM_KINDS = ['crate', 'lever', 'key', 'laser', 'pit', 'tele', 'coins', 'numbers', 'charge'];
function genRooms(o) {
  const th = TDT[o.theme] || TDT.lab, R = rngOf(o.seed), ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const kinds = (o.rooms || ['crate', 'lever', 'key']).slice(), objs = [], way = [[2.5, 9]], wall = (c, r, w, hh, ex) => blk(th.wall, c, r, w, hh, ex);
  const need = { crate: 12, lever: 9, key: 9, laser: 7, pit: 8, tele: 8, coins: 10, numbers: 11, charge: 9 }, CHN = ['A', 'B', 'C', 'D'];
  let x0 = 1, chI = 0, lastTele = false, seqN = 0;
  const spots = function (n, a, b) { const l = []; for (let k = 0; k < n; k++) l.push([ri(a, b) + 0.5, (R() < 0.5 ? ri(2, 5) : ri(12, 15)) + 0.5]); return l; };
  kinds.forEach(function (kind, ix) {
    const w = need[kind] + ri(0, 3), gx = x0 + w, chn = CHN[chI++ % 4], open = kind !== 'tele';
    objs.push(wall(gx, 1, 1, 7), wall(gx, 10, 1, 7));
    if (kind === 'crate') {
      objs.push(mid('mc-crate', x0 + 4, 9), mid('mc-switch', x0 + 8, 9, { w: 120, h: 120, p: { channel: chn, mode: 'hold', secs: 5 } }), blk('mc-gate', gx, 8, 1, 2, { p: { channel: chn, invert: false, need: 0 } }));
      way.push([x0 + 3, 9.5], [x0 + 7.35, 9.5], [x0 + 7.35, 8.05], [x0 + 9.8, 8.2]);
    } else if (kind === 'lever') {
      const p = spots(1, x0 + 2, gx - 3)[0];
      objs.push(G.makeObject('mc-lever', p[0] * T, p[1] * T, { p: { channel: chn, mode: 'toggle', secs: 5 } }), blk('mc-gate', gx, 8, 1, 2, { p: { channel: chn, invert: false, need: 0 } }));
      way.push([x0 + 1.5, 9], [p[0], 9], p, [p[0] + 1.6, p[1]], [p[0] + 1.6, 9]);
    } else if (kind === 'key') {
      const p = spots(1, x0 + 2, gx - 3)[0];
      objs.push(G.makeObject('it-key', p[0] * T, p[1] * T), wall(gx, 8, 1, 2, { role: 'door', color: '#f2b233', color2: '#16130a', name: 'Key gate' }));
      way.push([p[0], 9], p, [p[0], 9]);
    } else if (kind === 'laser') {
      objs.push(G.makeObject('mc-laser', (gx + 0.5) * T, 9 * T, { w: 50, h: 2 * T, p: { on: 1.4, off: 2, drop: false } }));
      way.push([gx - 1.4, 9, 'W']);
    } else if (kind === 'pit') {
      objs.push(G.makeObject('mc-crate', (gx - 1.5) * T, 9 * T), blk('mc-pit', gx, 8, 1, 2));
      way.push([gx - 2.7, 9]);
    } else if (kind === 'numbers') {               // three things to collect in order open the gate
      const l = spots(3, x0 + 2, gx - 3);
      l.forEach(function (p, i) { objs.push(G.makeObject(th.gem, p[0] * T, p[1] * T, { p: { points: 25, seq: ++seqN } })); way.push([p[0], 9], p, [p[0], 9]); });
      objs.push(blk('mc-coingate', gx, 8, 1, 2, { p: { channel: chn, invert: false, need: kinds.slice(0, ix + 1).filter(k => k === 'coins' || k === 'numbers').length * 3 } }));
    } else if (kind === 'charge') {
      const p = spots(1, x0 + 2, gx - 3)[0];
      objs.push(mid('mc-switch', p[0] - 0.5, p[1] - 0.5, { w: 170, h: 170, p: { channel: chn, mode: 'charge', secs: 1.5 } }), blk('mc-gate', gx, 8, 1, 2, { p: { channel: chn, invert: false, need: 0 } }));
      way.push([p[0], 9], [p[0], p[1], 'C'], [p[0], 9]);
    } else if (kind === 'coins') {
      const l = spots(3, x0 + 2, gx - 3);
      for (const p of l) { objs.push(G.makeObject(th.gem, p[0] * T, p[1] * T)); way.push([p[0], 9], p, [p[0], 9]); }
      objs.push(blk('mc-coingate', gx, 8, 1, 2, { p: { channel: chn, invert: false, need: kinds.slice(0, ix + 1).filter(k => k === 'coins' || k === 'numbers').length * 3 } }));
    } else {
      const p = spots(1, x0 + 2, gx - 3)[0];
      objs.push(wall(gx, 8, 1, 2), G.makeObject('mc-tele', p[0] * T, p[1] * T, { p: { channel: chn } }), G.makeObject('mc-tele', (gx + 2.5) * T, 9 * T, { p: { channel: chn } }));
      way.push([p[0], 9], [p[0], p[1], 'T']);
    }
    if (open) way.push([gx - 1, 9], [gx + 2, 9]);
    if (kind !== 'coins') for (const p of spots(ri(0, 2), x0 + 1, gx - 2)) objs.push(G.makeObject('it-coin', p[0] * T, p[1] * T));
    if (ix === 0) objs.push(mid('lv-sign', 2, 4, { p: { text: o.sign || 'Each room has one trick. Crates hold switches and fill pits, levers and keys open gates, lasers blink.' } }));
    x0 = gx + 1; lastTele = !open;
  });
  const W = x0 + 8;
  objs.push(wall(0, 0, W, 1), wall(0, 17, W, 1), wall(0, 1, 1, 16), wall(W - 1, 1, 1, 16));
  objs.push(G.makeObject('lv-portal', (W - 4) * T, 9 * T, { p: { needAll: false } }), G.makeObject(o.hero || 'hero-alien', 2.5 * T, 9 * T, TD_HERO(false)));
  way.push([W - 4, 9]);
  const sc = tdScene(o.name || th.name + ' rooms', Math.max(W, 32), 18, th, objs, o.rules);
  return { scene: sc, bot: { way: thin(way), max: 60 + kinds.length * 25 } };
}

/* A climb. One-way ledges, ladders and springs take the hero from the ground to a flag at the top. */
function genTower(o) {
  const th = THEMES[o.theme] || THEMES.meadow, R = rngOf(o.seed), ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const W = 32, H = 18 * clamp(o.screens || 3, 2, 8), objs = [], top = [], script = [], COIN = th.coin || 'it-coin', hard = o.diff === 'hard' ? 1 : o.diff === 'easy' ? -1 : 0;
  const sd = G.CAT_BY_ID[th.step], step = sd && sd.role === 'platform' && !(sd.p && sd.p.surface === 'bouncy') ? th.step : 't-cloud', sh = G.CAT_BY_ID[step].h;
  objs.push(blk(th.ground, 0, H - 2, W, 2), blk(th.ground, 0, 0, 1, H - 2), blk(th.ground, W - 1, 0, 1, H - 2));
  for (let i = 3; i < W - 3; i += ri(3, 6)) { const d = th.deco[Math.floor(R() * th.deco.length)], dd = G.CAT_BY_ID[d]; if (dd.sit || SIT.has(d)) objs.unshift(sit(d, i, H - 3)); }
  let py = H - 2, a = 1, b = W - 1, hx = 3.5, n = 0, lastKind = '';
  const ledge = (s, len, y) => G.makeObject(step, (s + len / 2) * T, y * T + sh / 2, { w: len * T });
  const walkTo = function (tx) { if (Math.abs(tx - hx) > 0.4) { script.push([tx > hx ? 'R' : 'L', tx > hx ? 'x>' + (tx - 0.25).toFixed(2) : 'x<' + (tx + 0.25).toFixed(2), 8], ['', 'el>0.3', 1]); hx = tx; } };
  const deck = function (s, len, y, from, to) {      // coins on the way, trouble off it
    const lo = Math.min(from, to) - 1.2, hi = Math.max(from, to) + 1.2;
    for (let c = s; c < s + len; c++) { const m = c + 0.5; if (m > lo && m < hi) { if (R() < 0.5) top.push(G.makeObject(COIN, m * T, (y - 0.9) * T)); } }
    if (R() < 0.3 + hard * 0.2) { const left = lo - s, rt = s + len - hi; if (rt >= 1.6) top.push(G.makeObject('lv-spikes', (s + len - 0.6) * T, y * T - 30, { w: 120 })); else if (left >= 1.6) top.push(G.makeObject('lv-spikes', (s + 0.6) * T, y * T - 30, { w: 120 })); }
  };
  let cur = null;      // the ledge the hero stands on: [s, len, y, landed at]
  top.push(sit('lv-sign', 5, H - 3, { p: { text: o.sign || 'Climb. Jump up through ledges, hold Up on ladders, step on springs.' } }));
  while (py > 9 && n++ < 200) {
    const r = R(), room = py - 6;
    let kind = r < 0.16 && room > 8 && lastKind !== 'spring' ? 'spring' : r < 0.36 && room > 7 && lastKind !== 'ladder' ? 'ladder' : 'ledge';
    if (kind === 'ledge') {
      const len = ri(4, 7); let s = -1, j = 0, best = -1;
      for (let k = 0; k < 5; k++) { const lo = Math.max(1, Math.ceil(a) - len + 3), hi = Math.min(W - 1 - len, Math.floor(b) - 3); if (hi < lo) break; const s2 = ri(lo, hi), j2 = (Math.max(a, s2) + Math.min(b, s2 + len)) / 2, sc2 = Math.abs(j2 - hx) + R() * 2; if (sc2 > best) { best = sc2; s = s2; j = j2; } }
      if (s < 0) break;
      const ny = py - 2.5;
      if (cur) deck(cur[0], cur[1], cur[2], cur[3], j);
      walkTo(j); script.push(['!J', 'g && y<' + (ny - 0.3).toFixed(2), 3]);
      top.push(ledge(s, len, ny)); cur = [s, len, ny, j]; a = s; b = s + len; py = ny;
    } else if (kind === 'ladder') {
      const Lh = ri(4, 6), lo = Math.ceil(a) + 1, hi = Math.floor(b) - 2; if (hi < lo) continue;
      const lx = ri(lo, hi), dir = lx < W / 2 ? 1 : -1, len = ri(4, 6), ny = py - Lh, s = dir > 0 ? lx + 1 : lx - len;
      if (s < 1 || s + len > W - 1) continue;
      if (cur) deck(cur[0], cur[1], cur[2], cur[3], lx + 0.5);
      top.push(blk(o.ladder || 'mc-ladder', lx, ny, 1, Lh), ledge(s, len, ny));
      walkTo(lx + 0.5); script.push(['U', 'y<' + (ny - 0.45).toFixed(2), 8], [dir > 0 ? 'UR' : 'UL', dir > 0 ? 'x>' + (lx + 1.9).toFixed(2) : 'x<' + (lx - 0.9).toFixed(2), 4], ['', 'g && el>0.2', 2]);
      hx = lx + 0.5 + dir * 1.7;
      cur = [s, len, ny, hx]; a = s; b = s + len; py = ny;
    } else {
      const lo = Math.ceil(a) + 1, hi = Math.floor(b) - 2; if (hi < lo) continue;
      let sx = ri(lo, hi); if (Math.abs(sx + 0.5 - hx) < 2) sx = sx + 0.5 > hx ? Math.min(hi, sx + 2) : Math.max(lo, sx - 2);
      if (Math.abs(sx + 0.5 - hx) < 1.6) continue;
      const len = ri(6, 8), ny = py - 7, s = clamp(sx - ri(2, len - 4), 1, W - 1 - len);
      if (cur) deck(cur[0], cur[1], cur[2], cur[3], sx + 0.5);
      top.push(G.makeObject('lv-spring', (sx + 0.5) * T, py * T - G.CAT_BY_ID['lv-spring'].h / 2), ledge(s, len, ny));
      script.push([sx + 0.5 > hx ? 'R' : 'L', 'y<' + (py - 3).toFixed(2), 6], ['', 'g && y<' + (ny - 0.3).toFixed(2), 6], ['', 'el>0.2', 1]);
      hx = sx + 0.5; cur = [s, len, ny, hx]; a = s; b = s + len; py = ny;
    }
    lastKind = kind;
    if (n % 5 === 0 && cur) top.push(G.makeObject('lv-check', hx * T, py * T - G.CAT_BY_ID['lv-check'].h / 2));
  }
  const fx = hx > (a + b) / 2 ? a + 0.9 : b - 0.9;
  top.push(G.makeObject(o.goal === 'portal' ? 'lv-portal' : 'lv-flag', fx * T, py * T - G.CAT_BY_ID[o.goal === 'portal' ? 'lv-portal' : 'lv-flag'].h / 2));
  script.push([fx > hx ? 'R' : 'L', 'false', 6]);
  const all = objs.concat(top, [sit(o.hero || 'hero-bot', 3, H - 3, o.heroP ? { p: o.heroP } : undefined)]);
  const sc = Object.assign({ id: G.uid(), name: o.name || th.name + ' tower', w: W * T, h: H * T, bg: th.bg, bgTop: th.top || '#20232a', bgBottom: th.bot || '#3a3f4a', gravity: true, music: th.music, weather: th.weather, dark: false, zoom: 1, timeLimit: 0, gravityMul: 1, scroll: 0, objects: all }, o.rules || null);
  return { scene: sc, bot: { script: script, max: 40 + script.length * 3, strict: true } };
}

/* A swim. Water fills the level; reefs rise from the floor and hang from the roof with a gap between. */
const SEAS = {
  reef: { name: 'Reef', ground: 't-seabed', rock: 't-coralrock', bg: 'reef', music: 'deep', gem: 'it-pearl', fish: ['en-fish', 'en-puffer', 'en-jelly'], deco: ['sc-coralfan', 'sc-coraltube', 'sc-kelp', 'sc-anemone', 'sc-clam', 'sc-starfish', 'sc-seaweed', 'sc-coral'] },
  wreck: { name: 'Wreck', ground: 't-seabed', rock: 't-wreck', bg: 'underwater', music: 'spooky', gem: 'it-goldbar', fish: ['en-eel', 'en-shark', 'en-jelly'], deco: ['sc-anchor', 'sc-chest', 'sc-shipwheel', 'sc-barrel', 'sc-kelp', 'sc-seaweed'] },
  ice: { name: 'Ice sea', ground: 't-permafrost', rock: 't-glacier', bg: 'aurora', music: 'stars', gem: 'it-flake', fish: ['en-fish', 'en-octo', 'en-starfish'], deco: ['sc-icespikes', 'sc-icespire', 'sc-snowpile', 'sc-crystal'] },
  grotto: { name: 'Grotto', ground: 't-mossrock', rock: 't-crystalblock', bg: 'cave', music: 'drift', gem: 'it-amethyst', fish: ['en-jelly', 'en-puffer', 'en-eel'], deco: ['sc-crystal', 'sc-crystaltree', 'sc-blueshroom', 'sc-kelp', 'sc-stalagmite'] }
};
function genSwim(o) {
  const th = SEAS[o.theme] || SEAS.reef, R = rngOf(o.seed), ri = (a, b) => a + Math.floor(R() * (b - a + 1));
  const cols = Math.round(clamp(o.screens || 3, 2, 10) * 32), objs = [], top = [], deco = [], swim = [[0, 9]], hard = o.diff === 'hard' ? 1 : o.diff === 'easy' ? -1 : 0, gapH = 6 - hard * 0.5;
  objs.push(blk(th.ground, 0, 3, 6, 15), blk(th.ground, cols - 5, 0, 5, 18), blk('lv-water', 6, 3.3, cols - 11, 12.7), blk(th.ground, 6, 16, cols - 11, 2));
  let x = 12, line = 10;
  while (x < cols - 16) {
    const mid2 = clamp(line + ri(-5, 5) / 2, 7.5, 12), g0 = mid2 - gapH / 2, g1 = mid2 + gapH / 2, wd = ri(1, 2);
    objs.push(blk(th.rock, x, 0, wd, Math.max(1, g0)), blk(th.rock, x, g1, wd, 16 - g1));
    swim.push([x - 4.5, g1 - 1.4]);
    for (let k = 0; k < 3; k++) top.push(G.makeObject(k === 1 ? th.gem : 'it-coin', (x - 2.4 + k * (wd / 2 + 2.4)) * T, (g1 - 2.6) * T));
    const nx = x + wd + ri(8, 12);
    for (let i = x + wd + 1; i < nx - 1; i += ri(2, 4)) { const d = th.deco[Math.floor(R() * th.deco.length)]; deco.push(sit(d, i, 15)); }
    if (R() < 0.6 + hard * 0.2) { const f = th.fish[Math.floor(R() * th.fish.length)], fd = G.CAT_BY_ID[f], tl = g1 - 1.4, fy = tl + 2.6 <= 15.2 ? tl + 2.6 : tl - 5.4; top.push(G.makeObject(f, (x + wd + 4) * T, fy * T, { p: Object.assign({}, fd.p, fd.p.move === 'fly' ? { range: 2.2 * T, speed: 180 } : null) })); }
    line = mid2; x = nx;
  }
  swim.push([x - 2, 11.2]);
  top.push(sit('lv-sign', 3, 2, { p: { text: o.sign || 'Walk off the ledge into the water. Tap Space to swim up, let go to sink. Slip through the gaps.' } }));
  top.push(G.makeObject('lv-portal', (cols - 5.8) * T, 11 * T), G.makeObject('it-heart', (cols / 2) * T, 14.6 * T));
  const all = deco.concat(objs, top, [sit(o.hero || 'hero-diver', 2, 2, o.heroP ? { p: o.heroP } : undefined)]);
  const sc = Object.assign({ id: G.uid(), name: o.name || th.name + ' swim', w: cols * T, h: 18 * T, bg: th.bg, bgTop: '#20232a', bgBottom: '#3a3f4a', gravity: true, music: th.music, weather: 'bubbles', dark: false, zoom: 1, timeLimit: 0, gravityMul: 1, scroll: 0, objects: all }, o.rules || null);
  return { scene: sc, bot: { swim: swim, max: 30 + cols * 0.6 } };
}

/* One level from a short recipe. g names the builder. */
function buildLevel(sp) {
  if (sp.g === 'maze') return genMaze(sp);
  if (sp.g === 'arena') return genArena(sp);
  if (sp.g === 'rooms') return genRooms(sp);
  if (sp.g === 'tower') return genTower(sp);
  if (sp.g === 'swim') return genSwim(sp);
  if (sp.g === 'tricks') return genTricks(sp);
  if (sp.g === 'track') return genTrack(sp);
  const auto = !!(sp.heroP && sp.heroP.autoRun);
  return { scene: genLevel(Object.assign({ screens: 4, diff: 'normal' }, sp, auto ? { simple: true } : null)), bot: Object.assign({ max: 150 }, auto ? { auto: true } : null) };
}
