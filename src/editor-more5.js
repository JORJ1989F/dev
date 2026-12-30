
/* =====================================================================
   TRICK COURSES, NEW LOOKS AND SIXTEEN MORE DEMOS
   A trick course is a row of stretches, each built round one mechanic: a bridge that comes and
   goes, a cannon over a wall, a jump in low gravity. As with the other builders, every course
   comes with the route the automatic test player takes, so it is proved passable.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
Object.assign(THEMES, {
  funfair: { name: 'Funfair', ground: 't-quilt', bg: 'dawn', music: 'bounce', step: 't-pencil', foes: ['en-trampoline', 'en-bouncer', 'en-slime'], deco: ['sc-ferris', 'sc-carousel', 'sc-bigtop', 'sc-icecart', 'sc-balloons', 'sc-bunting'], weather: 'none', coin: 'it-ticket', gem: 'it-popcorn' },
  clockwork: { name: 'Clockwork', ground: 't-gearwork', bg: 'factory', music: 'neon', step: 't-ibeam', foes: ['en-robot', 'en-magnet', 'en-bones'], deco: ['sc-grandclock', 'sc-robotarm', 'sc-streetclock', 'sc-pipes', 'sc-gear'], weather: 'none', coin: 'it-nut', gem: 'it-compass' },
  boardgame: { name: 'Board game', ground: 't-domino', bg: 'plain', top: '#cfe3d0', bot: '#eef6ea', music: 'hop', step: 't-pencil', foes: ['en-slime', 'en-thief', 'en-beetle'], deco: ['sc-blocks', 'sc-teddy', 'sc-trophy', 'sc-ball', 'sc-snowglobe'], weather: 'none', coin: 'it-dice', gem: 'it-jigsaw' },
  worksite: { name: 'Building site', ground: 't-fossil', bg: 'dawn', music: 'march', step: 't-ibeam', foes: ['en-robot', 'en-mole', 'en-drill'], deco: ['sc-crane', 'sc-digger', 'sc-cone', 'sc-barrow', 'sc-cratestack', 'sc-pipes'], weather: 'dust', coin: 'it-nut', gem: 'it-bulb' },
  concert: { name: 'Concert hall', ground: 't-pianokeys', bg: 'neon', music: 'neon', step: 't-cassette', foes: ['en-bouncer', 'en-moth', 'en-slime'], deco: ['sc-jukebox', 'sc-speaker', 'sc-drumkit', 'sc-guitar', 'sc-piano'], weather: 'none', coin: 'it-note', gem: 'it-record' },
  highstreet: { name: 'High street', ground: 't-mosaic', bg: 'sunset', music: 'hop', step: 't-awning', foes: ['en-rat', 'en-thief', 'en-crow'], deco: ['sc-cinema', 'sc-cafe', 'sc-bank', 'sc-toyshop', 'sc-hotel', 'sc-hydrant', 'sc-mailbox'], weather: 'none', coin: 'it-croissant', gem: 'it-shake' },
  hive: { name: 'Hive', ground: 't-honeycomb', bg: 'forest', music: 'bounce', step: 't-leafledge', foes: ['en-beetle', 'en-hornet', 'en-slug'], deco: ['sc-beehive', 'sc-lavender', 'sc-poppies', 'sc-hibiscus', 'sc-sunflower'], weather: 'petals', coin: 'it-honeypot', gem: 'it-clover' },
  outback: { name: 'Outback', ground: 't-fossil', bg: 'canyon', music: 'march', step: 't-stoneslab', foes: ['en-scorpion', 'en-snake', 'en-hare'], deco: ['sc-joshuatree', 'sc-tumbleweed', 'sc-geyser', 'sc-bottletree', 'sc-redrocks'], weather: 'dust', coin: 'it-horseshoe', gem: 'it-topaz' },
  road: { name: 'Open road', ground: 't-asphalt', bg: 'day', music: 'chase', step: 't-ibeam', foes: ['en-rat', 'en-beetle', 'en-slime'], deco: ['sc-car', 'sc-bus', 'sc-roadsign', 'sc-billboard', 'sc-trafficlight', 'sc-roundbale'], weather: 'none', coin: 'it-taco', gem: 'it-hotdog' },
  lagoon: { name: 'Lagoon', ground: 't-aquagravel', bg: 'beach', music: 'drift', step: 't-swanboat', foes: ['en-crab', 'en-turtle', 'en-frog'], deco: ['sc-twinpalm', 'sc-mangrove', 'sc-flamingo', 'sc-driftwood', 'sc-bananatree'], weather: 'none', coin: 'it-coconut', gem: 'it-pearl' },
  indoors: { name: 'Indoors', ground: 't-parquet', bg: 'plain', top: '#e8d3b0', bot: '#f6ead4', music: 'drift', step: 't-breadledge', foes: ['en-rat', 'en-moth', 'en-slime'], deco: ['sc-sofa', 'sc-bookcase', 'sc-telly', 'sc-potplant', 'sc-floorlamp', 'sc-bed'], weather: 'none', coin: 'it-teapot', gem: 'it-bell' }
});
Object.assign(TDT, {
  hive: { name: 'Hive', wall: 't-honeycomb', alt: 't-logends', bg: 'plain', top: '#ffe6a0', bot: '#fff2c8', music: 'bounce', gem: 'it-honeypot', foe: 'en-hornet', ghost: 'en-bee' },
  gears: { name: 'Clock room', wall: 't-gearwork', alt: 't-tvwall', bg: 'plain', top: '#4a4038', bot: '#5f5246', music: 'neon', gem: 'it-compass', foe: 'en-robot', ghost: 'en-drone' },
  cards: { name: 'Card table', wall: 't-domino', alt: 't-cards', bg: 'plain', top: '#2f7a4a', bot: '#3a9058', music: 'hop', gem: 'it-dice', foe: 'en-thief', ghost: 'en-mirror' },
  study: { name: 'Living room', wall: 't-parquet', alt: 't-quilt', bg: 'plain', top: '#d9b0a0', bot: '#e8c8b8', music: 'drift', gem: 'it-teapot', foe: 'en-rat', ghost: 'en-moth' }
});
SEAS.tank = { name: 'Fish tank', ground: 't-aquagravel', rock: 't-stained', bg: 'reef', music: 'drift', gem: 'it-marble', fish: ['en-bubblefish', 'en-fish', 'en-puffer'], deco: ['sc-bigcastle', 'sc-kelp', 'sc-coraltube', 'sc-anemone', 'sc-chest', 'sc-clam'] };

const at2 = v => v.toFixed(2);
/* Each trick gets the course so far and draws from c.x on. Ground level is row 16. It returns nothing and moves c.x along. */
const TRICKS = {
  fall(c) { for (let i = 0; i < 5; i++) c.top.push(G.makeObject('mc-fallplat', (c.x + 1 + i * 2) * T, 16 * T + 24, { w: 240 })); c.coins(c.x + 1, 8, 14); c.go(c.x + 11.4); c.x += 10; },
  blink(c) { for (let i = 0; i < 4; i++) c.top.push(blk('t-neonblock', c.x + i * 2, 16, 2, 1, { p: { surface: 'normal', on: 2.4, off: 1.4 } })); c.go(c.x - 1.3); c.script.push(['', 'el>0.2 && d.time%3.8<0.25', 6]); c.go(c.x + 9.4); c.coins(c.x + 1, 6, 14); c.x += 8; },
  strip(c) { c.objs.push(blk('t-boost', c.x, 16, 9, 3, { p: { surface: 'boostR' } })); c.coins(c.x + 1, 7, 15); c.go(c.x + 10); c.x += 9; },
  cannon(c) { c.floor(8); c.top.push(sit('mc-barrel', c.x + 1, 15), blk(c.th.ground, c.x + 3, 10, 4, 6)); c.coins(c.x + 1, 1, 9); c.coins(c.x + 1, 1, 11); c.top.push(mid(c.GEM, c.x + 5, 9)); c.script.push(['R', 'd.x/120>' + at2(c.x + 1), 4], ['', 'y<9', 3], ['R', 'g && y<10', 3]); c.down(c.x + 8.2); c.x += 8; },
  lowgrav(c) { c.top.push(G.makeObject('mc-field', (c.x + 4.5) * T, 10 * T, { w: 14 * T, h: 14 * T, p: { kind: 'lowgrav' } })); for (let i = 0; i < 6; i++) c.top.push(mid(i === 3 ? c.GEM : c.COIN, c.x + 1 + i, 12 - Math.round(Math.sin(i / 5 * Math.PI) * 2))); c.go(c.x - 1); c.script.push(['!RJ', 'g && x>' + at2(c.x + 9.2), 5]); c.x += 9; },
  bridge(c) { const ch = c.channel(); c.floor(4); c.top.push(sit('mc-lever', c.x + 1, 15, { p: { channel: ch, mode: 'once', secs: 5 } })); for (let i = 0; i < 4; i++) c.top.push(blk('t-glass', c.x + 4 + i * 2, 16, i === 3 ? 1 : 2, 1, { p: { surface: 'normal', wire: ch, wireMode: 'show' } })); c.go(c.x + 12.4); c.coins(c.x + 5, 5, 14); c.x += 11; },
  bouncer(c) { c.floor(10); c.top.push(sit('en-trampoline', c.x + 3, 15, { p: { move: 'still', speed: 0, stomp: true, hp: 9, armored: true, trampoline: true } }), blk(c.th.ground, c.x + 6, 10, 4, 6), mid(c.GEM, c.x + 3, 8)); c.go(c.x + 1.2); c.script.push(['!RJ', 'x>' + at2(c.x + 3.1), 2], ['J', 'd.vy<-1500', 2], ['R', 'g && y<10', 4]); c.down(c.x + 11); c.x += 10; },
  target(c) { const ch = c.channel(); c.floor(9); c.top.push(G.makeObject('mc-target', (c.x + 5.4) * T, 15.4 * T, { p: { channel: ch, mode: 'shot', secs: 5 } }), blk('mc-gate', c.x + 7, 12, 1, 4, { p: { channel: ch, invert: false, need: 0, latch: true } }), blk(c.th.ground, c.x + 7, 9, 1, 3)); c.go(c.x + 1.4); c.script.push(['f', "E.some(e=>e.role==='gate'&&e.open&&Math.abs(e.x/120-" + at2(c.x + 7.5) + ')<1)', 4]); c.go(c.x + 9.2); c.x += 9; },
  chain(c) { c.floor(8); for (let j = 0; j < 5; j++) c.top.push(blk('t-break', c.x + 5, 11 + j, 1, 1, { p: { drop: j === 2 ? 'gem' : 'none', chain: true } })); c.top.push(blk(c.th.ground, c.x + 5, 8, 1, 3)); c.go(c.x + 1.4); c.script.push(['f', "!E.some(e=>e.alive&&e.a==='t-break'&&Math.abs(e.x/120-" + at2(c.x + 5.5) + ')<1)', 5]); c.go(c.x + 8.2); c.x += 8; },
  warp(c) { const ch = 'ABCD'[c.warps++ % 4]; c.floor(11); c.top.push(blk(c.th.ground, c.x + 4, 2, 2, 14), sit('mc-warp', c.x + 2, 15, { p: { channel: ch, enter: true } }), sit('mc-warp', c.x + 8, 15, { p: { channel: ch, enter: true } })); c.go(c.x + 2.1); c.script.push(['U', 'x>' + at2(c.x + 6), 3], ['', 'el>0.15', 1]); c.go(c.x + 11.2); c.x += 11; },
  timer(c) { c.floor(8); c.top.push(blk('mc-gate', c.x + 4, 12, 1, 4, { p: { channel: 'A', invert: false, need: 0, on: 1.4, off: 1.8 } }), blk(c.th.ground, c.x + 4, 9, 1, 3)); c.go(c.x + 1.6); c.script.push(['', 'el>0.15 && d.time%3.2>1.5 && d.time%3.2<1.85', 5]); c.go(c.x + 8.2); c.x += 8; },
  duck(c) { c.floor(9); c.top.push(blk(c.th.ground, c.x + 3, 9, 4, 6.36)); c.coins(c.x + 3, 4, 15); c.go(c.x + 1.8); c.script.push(['D', 'd.low', 1], ['DR', 'x>' + at2(c.x + 7.6), 4]); c.go(c.x + 9); c.x += 9; },
  lift(c) { c.floor(8); c.top.push(G.makeObject('mc-field', (c.x + 1.5) * T, 10.5 * T, { w: 3 * T, h: 11 * T, color: '#35c3e8', p: { kind: 'antigrav' } }), blk(c.th.ground, c.x + 3, 8, 4, 8)); for (const y of [13, 11, 9]) c.top.push(mid(c.COIN, c.x + 1, y)); c.go(c.x + 1.2); c.script.push(['', 'y<6.8', 5], ['R', 'g && y<8', 4]); c.down(c.x + 8.2); c.x += 8; },
  sink(c) { c.objs.push(G.makeObject('lv-lava', (c.x + 4.5) * T, 18 * T - 45, { w: 9 * T, h: 90 })); c.top.push(G.makeObject('mc-sinkplat', (c.x + 4.5) * T, 16 * T + 24, { w: 9 * T, p: { sinks: true, sinkBy: 110 } })); c.coins(c.x + 1, 7, 15); c.go(c.x + 7.4); c.script.push(['!RJ', 'g && y<15.7 && x>' + at2(c.x + 9.3), 3]); c.x += 9; },
  chest(c) { c.floor(5); c.top.push(sit('mc-chest', c.x + 2, 15, { p: { coins: 5, locked: false, gives: 'heart' } })); c.go(c.x + 5); c.x += 5; },
  foe(c) { const f = c.pick(c.th.foes.filter(q => { const P = G.CAT_BY_ID[q].p; return /patrol|still|walker|hop|charge|jumper|mimic/.test(P.move) && !(P.hp > 2) && !P.trampoline; }).concat('en-slime')), fd = G.CAT_BY_ID[f]; c.floor(12); c.top.push(sit(f, c.x + 8, 15, { flip: true, p: Object.assign({}, fd.p, { move: 'patrol', speed: Math.min(160, fd.p.speed || 100), range: 1.5 * T }) })); c.go(c.x + 1); c.script.push(['f', "!E.some(e=>e.alive&&e.role==='enemy'&&e.x/120>" + at2(c.x + 1.5) + '&&e.x/120<' + at2(c.x + 12) + ')', 6]); c.go(c.x + 12); c.x += 12; }
};
function genTricks(o) {
  const th = THEMES[o.theme] || THEMES.meadow, R = rngOf(o.seed), ri = (a, b) => a + Math.floor(R() * (b - a + 1)), objs = [], top = [], deco = [], script = [], COIN = th.coin || 'it-coin', GEM = th.gem || 'it-gem';
  let chn = 0;
  const c = { x: 0, objs: objs, top: top, script: script, th: th, COIN: COIN, GEM: GEM, warps: 0, pick: l => l[Math.floor(R() * l.length)], channel: () => 'ABCD'[chn++ % 4],
    floor: len => objs.push(blk(th.ground, c.x, 16, len, 3)), go: x => script.push(['R', 'x>' + at2(x), 8]), down: x => script.push(['R', 'g && y>14.8 && x>' + at2(x), 5]),
    coins: (x, n, y) => { for (let i = 0; i < n; i++) top.push(mid(COIN, x + i, y)); } };
  const flat = function (len) {
    c.floor(len); let i = 1;
    while (i < len - 1) { const d = c.pick(th.deco), dd = G.CAT_BY_ID[d], w = Math.ceil(dd.w / T); deco.push(dd.sit || SIT.has(d) ? sit(d, c.x + i, 15) : mid(d, c.x + i, 11)); i += Math.max(3, w); }
    c.x += len;
  };
  flat(7);
  top.push(sit('lv-sign', 4, 15, { p: { text: o.sign || 'A trick course. Each stretch works in its own way: look first, then go.' } }));
  const list = []; (o.tricks || ['fall', 'cannon', 'blink']).forEach(function (k, i) { list.push(k); if (o.foes && i % 3 === 1) list.push('foe'); if (i % 4 === 3) list.push('chest'); });
  list.forEach(function (k, i) { TRICKS[k](c); flat(ri(4, 6)); if (i % 3 === 2) top.push(sit('lv-check', c.x - 3, 15)); });
  flat(6); while (c.x < 32) flat(4);
  top.push(sit('lv-flag', c.x - 3, 15)); script.push(['R', 'false', 8]);
  const all = deco.concat(objs, top, [sit(o.hero || 'hero-bot', 2, 15, { p: Object.assign({}, o.heroP || P_HERO({}), { shoot: true, crouch: true }, ...(o.tricks || []).map(k => TRICK_HERO[k] || {})) })]);
  const sc = Object.assign({ id: G.uid(), name: o.name || th.name + ' course', w: c.x * T, h: 18 * T, bg: th.bg, bgTop: th.top || '#20232a', bgBottom: th.bot || '#3a3f4a', gravity: true, music: th.music, weather: th.weather, dark: false, zoom: 1, timeLimit: 0, gravityMul: 1, scroll: 0, objects: all }, o.rules || null);
  return { scene: sc, bot: { script: script, max: 40 + script.length * 4, strict: true } };
}
const trick = (theme, name, list, more) => Object.assign({ g: 'tricks', theme: theme, name: name, tricks: list.split(' '), foes: 1 }, more);
const RUL = r => ({ rules: { rules: r } });
const DEMOS2 = [
  { id: 'funfair', name: 'Funfair Follies', kind: 'Tricks', hero: 'hero-jester', lives: 5, accent: '#e85f8a', blurb: 'Speed strips, bouncers and a cannon between the big wheel and the circus tent.', sign: 'Every ride works in its own way. X or F fires, Down ducks, Up opens doors.',
    L: [trick('funfair', 'Front Gate', 'strip bouncer fall cannon'), trick('funfair', 'Big Top', 'bouncer duck strip warp cannon'), trick('funfair', 'Last Ride', 'cannon blink bouncer lift strip fall')] },
  { id: 'clockwork', name: 'Clockwork Run', kind: 'Tricks', hero: 'hero-bot', lives: 5, accent: '#b98a3a', blurb: 'Gates on timers and bridges that come and go. Watch the beat, then move.', sign: 'Wait for the beat. Gates open and bridges appear in time.',
    L: [trick('clockwork', 'First Gear', 'timer fall target blink'), trick('clockwork', 'Escapement', 'blink timer cannon target sink'), trick('clockwork', 'Midnight Strike', 'timer blink target timer lift fall')] },
  { id: 'gamenight', name: 'Game Night', kind: 'Tricks', hero: 'hero-boy', lives: 5, accent: '#57c27a', blurb: 'Dominoes, dice and a piano: a board game you walk across.', sign: 'Shoot the target to open the gate. X or F fires.',
    L: [trick('boardgame', 'Opening Move', 'target bridge fall chain'), trick('boardgame', 'Double Six', 'chain warp bouncer bridge'), trick('concert', 'Encore', 'strip target blink cannon warp')] },
  { id: 'moonlab', name: 'Moon Lab', kind: 'Tricks', hero: 'hero-astro', lives: 5, accent: '#8e5cf7', blurb: 'Pockets of low gravity and lifts of none at all, in a lab with too many doors.', sign: 'Purple fields weaken gravity. Blue ones lift you up.',
    L: [trick('tech', 'Airlock', 'lowgrav lift target'), trick('mars', 'Field Test', 'lift lowgrav warp chain'), trick('alien', 'Specimen Hall', 'lowgrav timer lift bridge lowgrav')] },
  { id: 'siteworks', name: 'Site Works', kind: 'Tricks', hero: 'hero-builder', lives: 5, accent: '#f2892f', blurb: 'A building site of loose planks, low beams and walls to knock through.', sign: 'Down ducks under beams. One shot brings a brick wall down.',
    L: [trick('worksite', 'Foundations', 'fall duck chain'), trick('worksite', 'Scaffold Walk', 'duck cannon bridge fall chain'), trick('worksite', 'Topping Out', 'chain fall lift duck timer cannon')] },
  { id: 'attic', name: 'Attic Adventure', kind: 'Tricks', hero: 'hero-mouse', lives: 5, accent: '#c98f4e', blurb: 'A mouse, a house at night, and furniture that will not stay still.', sign: 'Down ducks under the furniture. Up opens the little doors.',
    L: [trick('indoors', 'Living Room', 'duck fall warp'), trick('study', 'Top Shelf', 'warp bouncer duck sink'), trick('indoors', 'Under the Roof', 'blink duck cannon warp fall')] },

  { id: 'quake', name: 'Quake Valley', kind: 'Run', hero: 'hero-goat', heroP: { doubleJump: true }, lives: 5, accent: '#c56a3a', blurb: 'The ground shakes every few seconds and throws you up. Plan your jumps round it.', sign: 'The ground shakes every few seconds. You can jump twice.',
    L: [run('outback', 4, 'easy', 'First Tremor', RUL({ quake: 6 })), run('outback', 5, 'normal', 'Fault Line', RUL({ quake: 4 })), run('ruins', 5, 'normal', 'Aftershock', RUL({ quake: 5 }))] },
  { id: 'meteors', name: 'Meteor Field', kind: 'Run', hero: 'hero-beekid', heroP: { glide: true, orbit: true }, lives: 5, accent: '#e8792f', blurb: 'Rocks fall from the sky while a guard orb keeps the small stuff off you.', sign: 'Keep moving: rocks fall where you are. Your orb hits enemies.',
    L: [run('mars', 4, 'easy', 'Shower', RUL({ meteor: 4 })), run('alien', 5, 'normal', 'Heavy Rain', RUL({ meteor: 3 }))] },
  { id: 'hive', name: 'The Hive', kind: 'Run', hero: 'hero-hedgehog', heroP: { buddy: true }, lives: 5, accent: '#ffb13b', blurb: 'Honeycomb halls and diving hornets, with a small friend that shoots back.', sign: 'Your buddy shoots at whatever comes near. Quick collecting pays more.',
    L: [run('hive', 4, 'easy', 'Garden Side', RUL({ coinCombo: true })), run('hive', 5, 'normal', 'Queen Way', RUL({ coinCombo: true }))] },
  { id: 'highstreet', name: 'High Street Dash', kind: 'Run', hero: 'hero-squirrel', heroP: { lucky: true, dash: true }, lives: 5, accent: '#e5a04a', blurb: 'Past the cinema and the bank before closing. Everything you grab adds time.', sign: 'The clock is short, but every snack adds two seconds.',
    L: [run('highstreet', 4, 'easy', 'Morning Shift', { rules: { timeLimit: 45, rules: { coinTime: 2 } } }), run('highstreet', 5, 'normal', 'Lunch Rush', { rules: { timeLimit: 50, rules: { coinTime: 2 } } }), run('highstreet', 5, 'normal', 'Closing Time', { rules: { timeLimit: 50, rules: { coinTime: 2 } } })] },

  { id: 'roadtrip', name: 'Zebra Crossing', kind: 'Auto-run', hero: 'hero-zebra', heroP: { autoRun: true, doubleJump: true }, lives: 4, accent: '#3a3f4a', blurb: 'A zebra that will not stop, on the open road and through the lagoon.', sign: 'You run by yourself. Space jumps, and jumps again in the air. Hold left to brake.',
    L: [run('road', 5, 'easy', 'Fast Lane'), run('lagoon', 5, 'normal', 'Scenic Route')] },
  { id: 'honeymaze', name: 'Honey Maze', kind: 'Maze', lives: 5, accent: '#ffb13b', blurb: 'Combs full of honey pots, a locked queen room and a few bees who mind.',
    L: [{ g: 'maze', theme: 'hive', hero: 'hero-bear', cw: 9, ch: 5, gems: 6, door: 1, name: 'Outer Comb' }, { g: 'maze', theme: 'hive', hero: 'hero-bear', cw: 11, ch: 6, gems: 8, door: 1, foes: 1, hearts: 1, name: 'Queen Room' }] },
  { id: 'gearfield', name: 'Gear Field', kind: 'Arena', lives: 5, accent: '#b98a3a', blurb: 'A clock room full of drones, and an orb that circles you to deal with them.',
    L: [{ g: 'arena', theme: 'gears', hero: 'hero-crystalkid', cw: 7, ch: 4, gems: 8, foes: 2, heroX: { orbit: true }, name: 'Small Hand' }, { g: 'arena', theme: 'gears', hero: 'hero-crystalkid', cw: 9, ch: 5, gems: 11, foes: 4, hearts: 2, heroX: { orbit: true }, name: 'Big Hand' }] },
  { id: 'cardtable', name: 'Card Table', kind: 'Arena', lives: 5, accent: '#2f7a4a', blurb: 'Collect the dice, dodge the magpies. A buddy watches your back.',
    L: [{ g: 'arena', theme: 'cards', hero: 'hero-genie', cw: 7, ch: 4, gems: 9, foes: 2, heroX: { buddy: true }, name: 'Low Stakes' }, { g: 'arena', theme: 'study', hero: 'hero-genie', cw: 9, ch: 5, gems: 12, foes: 3, hearts: 2, heroX: { buddy: true }, name: 'House Rules' }] },
  { id: 'highrise', name: 'High Rise', kind: 'Tower', hero: 'hero-grandpa', heroP: { secondChance: true }, lives: 4, accent: '#ffc93c', blurb: 'Straight up a half-built tower, with one second chance in his pocket.',
    L: [{ g: 'tower', theme: 'worksite', screens: 3, diff: 'easy', name: 'Ground Floor' }, { g: 'tower', theme: 'highstreet', screens: 5, diff: 'normal', name: 'Roof Garden' }] },
  { id: 'fishtank', name: 'Fish Tank', kind: 'Swim', hero: 'hero-croc', lives: 4, accent: '#ff8a4f', blurb: 'A crocodile in a very large aquarium, castle and all.',
    L: [{ g: 'swim', theme: 'tank', screens: 3, diff: 'easy', name: 'Feeding Time' }, { g: 'swim', theme: 'tank', screens: 5, diff: 'normal', name: 'Deep End' }] }
];
for (const d of DEMOS2) { DEMOS.push(d); DEMO_BY_ID[d.id] = d; }
