/* Sergeant Goose Saves Midnight: a 10-level platformer made with 4K Game Dev Studio. Produced by Jack Orville Rose Jr. */
window.makeMidnight = async function () {
  const G = GDS, T = 120, KEY = {}, assets0 = __gds.project.assets;
  const use = { goose: ['farm', 'q_goose'], mayor: ['farm', 'q_mayor'], barley: ['farm', 'q_barley'], bee: ['farm', 'q_bee'], gambler: ['farm', 'q_gambler'], pip: ['farm', 'q_pip'], ghost: ['farm', 'q_ghost'], fizz: ['farm', 'q_fizz'], tumble: ['farm', 'q_tumble'], hen: ['farm', 'a_hen'], cow: ['farm', 'a_cow'], sheep: ['farm', 'a_sheep'], goat: ['farm', 'a_goat'],
    sprat: ['duskbell', 'c_sprat'], kettle: ['duskbell', 'c_kettle'], cup: ['duskbell', 'c_scuttler'], rolly: ['duskbell', 'c_rollypod'], puff: ['duskbell', 'c_puffling'], mopsy: ['duskbell', 'c_mopsy'], boss: ['kitefur', 'b_overwinder'], doze: ['kitefur', 'e_hop0'], clock: ['kitefur', 'e_armor2'], smoth: ['kitefur', 'e_float2'], frost: ['kitefur', 'e_hop2'], moth: ['kitefur', 'e_float0'], ant: ['tumble', 'f2gd'], cactus: ['tumble', 'f2sp'], crab: ['tumble', 'f1cc'], turnip: ['farm', 'c_turnip'], melon: ['farm', 'c_melon'] };
  for (const k in use) { const [g, id] = use[k]; await __gds.loadPack(g); const d = __gds.TOY.get('toy:' + g + '/' + id); KEY[k] = { a: await __gds.toy2(d, k === 'goose' ? 'player' : 'none'), w: d.w, h: d.h }; }
  const PET = { doze: ['hop', 200, 1], ant: ['patrol', 200, 1], cactus: ['patrol', 130, 1, { stomp: false }], rolly: ['roll', 420, 1], cup: ['patrol', 330, 1], kettle: ['charge', 260, 2], puff: ['sine', 200, 1], mopsy: ['patrol', 160, 1], moth: ['fly', 200, 1], smoth: ['swoop', 240, 1], frost: ['hop', 260, 1], clock: ['patrol', 220, 2], crab: ['patrol', 360, 1] };
  const FLY = ['puff', 'moth', 'smoth'];
  function level(o) {
    const top = [], deco = [], gr = []; let cx = 0, row = o.row || 15, seed = o.name.length * 77 + 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const mk = (a, x, y, ex) => G.makeObject(a, x, y, ex), toy = (k, x, foot, ex, s) => { const q = KEY[k], w = q.w * (s || 1), h = q.h * (s || 1); return mk('sh-rect', x, foot - h / 2, Object.assign({ w: w, h: h, color: '#ffffff', color2: '#ffffff' }, ex, { a: q.a })); };
    const second = (x, y) => mk('it-watch', x, y, { role: 'coin', p: { points: 10 }, w: 74, h: 88, color: '#ffd23f' });
    const H = k => (G.CAT_BY_ID[k] || {}).h || 120, W = k => (G.CAT_BY_ID[k] || {}).w || 120;
    function item(q, x0, n) {
      const y0 = row * T, X = d => (x0 + d) * T, k = q[0];
      if (k === 'c') for (let i = 0; i < (q[3] || 1); i++) top.push(second(X(q[1] + i + 0.5), y0 - q[2] * T));
      else if (k === 'arc') for (let i = 0; i < q[2]; i++) { const t = i / (q[2] - 1); top.push(second(X(q[1] + 0.3 + t * (q[3] - 0.6)), y0 - (1.6 + 2 * 4 * t * (1 - t) * 0.5) * T)); }
      else if (k === 'e') { const s = PET[q[1]], ex = q[3] || {}, fl = FLY.includes(q[1]), p = Object.assign({ move: s[0], speed: s[1], hp: s[2], stomp: true, range: fl ? 360 : Math.max(150, (Math.min(q[2], n - q[2]) - 1.2) * T) }, s[3], ex.p); if (s[0] !== 'patrol' && !fl) delete p.range; top.push(toy(q[1], X(q[2] + 0.5), y0 - (fl ? (ex.up || 2.4) * T : 0), { role: 'enemy', p: p, flip: true }, ex.s || 1.3)); }
      else if (k === 'f') { const ex = { role: 'sign', flip: q[5] !== 'r', p: { text: q[3] } }; if (q[4]) ex.p.gift = q[4]; top.push(toy(q[1], X(q[2] + 0.5), y0, ex, 1.45)); }
      else if (k === 'n') top.push(toy(q[1], X(q[2] + 0.5), y0, { role: 'none', flip: q[3] !== 'r' }, 1.4));
      else if (k === 's') { top.push(mk(o.step, X(q[1] + q[3] / 2), y0 - q[2] * T + 30, { role: 'platform', w: q[3] * T, h: 60 })); if (q[4]) for (let i = 0; i < q[3]; i++) top.push(second(X(q[1] + i + 0.5), y0 - q[2] * T - 90)); }
      else if (k === 'cr') top.push(mk('mc-fallplat' in G.CAT_BY_ID ? 't-crumble' : 't-crumble', X(q[1] + q[3] / 2), y0 - q[2] * T + 40, { role: 'crumble', w: q[3] * T, h: 80, p: { delay: 0.55, back: 3 } }));
      else if (k === 'm') top.push(mk(o.step, X(q[1] + q[3] / 2), y0 - q[2] * T + 30, { role: 'platform', w: q[3] * T, h: 60, m: { type: 'slide', dx: q[4] * T, dy: -q[5] * T, period: q[6], speed: 1, phase: 0 } }));
      else if (k === 'sp') top.push(mk('lv-spring', X(q[1] + 0.5), y0 - H('lv-spring') / 2, { p: { power: q[2] || 1.7 } }));
      else if (k === 'k') top.push(mk('lv-spikes', X(q[1] + (q[2] || 2) / 2), y0 - 30, { w: (q[2] || 2) * T, h: 60 }));
      else if (k === 'ck') top.push(mk('lv-check', X(q[1] + 0.5), y0 - H('lv-check') / 2));
      else if (k === 'h') top.push(mk('it-heart', X(q[1] + 0.5), y0 - q[2] * T));
      else if (k === 'b') top.push(mk(q[4] || 't-bonus', X(q[1] + 0.5), y0 - q[2] * T + 60, { w: T, h: T }));
      else if (k === 'o') top.push(mk(q[1], X(q[2]), y0 - q[3] * T, q[4]));
      else if (k === 'sit') top.push(mk(q[1], X(q[2] + 0.5), y0 - (q[3] && q[3].h || H(q[1])) / 2, q[3]));
      else if (k === 'd') deco.push(mk(q[1], X(q[2] + 0.5), y0 - H(q[1]) * (q[3] || 1) / 2, { w: W(q[1]) * (q[3] || 1), h: H(q[1]) * (q[3] || 1) }));
      else if (k === 'wall') top.push(mk(o.ground, X(q[1] + q[2] / 2), y0 - q[3] * T / 2, { w: q[2] * T, h: q[3] * T }));
    }
    const B = { row(r) { row = r; return B; }, up(n) { row -= n; return B; }, down(n) { row += n; return B; },
      g(n, L, a) { gr.push(mk(a || o.ground, (cx + n / 2) * T, (row + 20) / 2 * T, { w: n * T, h: (20 - row) * T })); let last = cx - 1; for (let i = 0.5; i < n - 0.6; i += 1.4 + rnd() * 2.2) { const d = o.deco[Math.floor(rnd() * o.deco.length)], s = d[1] * (1.15 + rnd() * 0.35), w = W(d[0]) * s, h = H(d[0]) * s, x = (cx + i) * T + w / 2; if (x + w / 2 > (cx + n) * T - 10 || x - w / 2 < last * T) continue; last = (x + w / 2) / T - 0.15; deco.push(mk(d[0], x, row * T - h / 2 + 2, { w: Math.round(w), h: Math.round(h), role: 'none', p: {} })); } for (const q of L || []) item(q, cx, n); cx += n; return B; },
      x(n, L) { for (const q of L || []) item(q, cx, n); if (o.pit) gr.push(mk(o.pit, (cx + n / 2) * T, 17.5 * T, { w: n * T, h: T })); cx += n; return B; },
      water(n, L) { gr.push(mk(o.ground, (cx + n / 2) * T, 19 * T, { w: n * T, h: 2 * T })); gr.push(mk('lv-water', (cx + n / 2) * T, (row + 0.5 + 18) / 2 * T, { w: n * T, h: (18 - row - 0.5) * T })); for (const q of L || []) item(q, cx, n); cx += n; return B; },
      end(s) { const hero = toy('goose', 2.2 * T, (o.row || 15) * T, { role: 'player', p: Object.assign({ speed: 860, jump: 3.4, doubleJump: !!o.flap, shoot: !!o.rolls }, o.hero) }, 1.3); const w = Math.max(3840, cx * T), far = []; for (let x = 1, i = 0; x < cx; x += 3.4 + rnd() * 2.6, i++) { const a = o.far[i % o.far.length], s = (1.7 + rnd() * 0.8) * (H(a) > 420 ? 0.8 : 1); far.push(mk(a, x * T, 15.4 * T - H(a) * s / 2, { w: Math.round(W(a) * s), h: Math.round(H(a) * s), role: 'none', p: {}, depth: 0.55 })); } gr.unshift(...far); return { name: o.name, w: w, h: 2160, bg: o.bg, gravity: true, music: o.music, weather: o.weather || 'none', zoom: 1.7, dark: !!o.dark, objects: gr.concat(deco, top, [hero]) }; } };
    return B;
  }
  const S = [];
  S.push(level({ far: ['sc-cottage', 'sc-tree', 'sc-house', 'sc-cottage', 'sc-pine'], name: '1. Cobble Lane', ground: 't-cobble', step: 't-plank', bg: 'night', music: 'hop', weather: 'fireflies', deco: [['sc-cottage', 1], ['sc-lamp', 1], ['sc-bush', 1], ['sc-barrel', 1], ['sc-tree', 1], ['sc-bench', 1]] })
    .g(18, [['f', 'mayor', 7, 'Sergeant Goose! Somebody has STOLEN MIDNIGHT. Right off the town clock! Without it, New Year can never come.'], ['c', 11, 1, 5]])
    .x(2, [['arc', 0, 3, 2]]).g(10, [['c', 2, 1, 3], ['e', 'doze', 7]]).up(1).g(7, [['b', 2, 4], ['b', 3, 4], ['b', 4, 4], ['c', 2, 1, 4]])
    .x(3, [['arc', 0, 4, 3]]).g(13, [['s', 2, 2.4, 3, 1], ['s', 6, 4.6, 3, 1], ['e', 'doze', 8]]).down(1)
    .g(14, [['f', 'hen', 3, 'Bok! A big fellow in a top hat ran past. He was TICKING. He dropped this cog. Bok.'], ['ck', 6], ['sit', 'sc-gear', 4.4, { w: 90, h: 90 }], ['e', 'doze', 10]])
    .x(3, [['arc', 0, 4, 3]]).up(1).g(6, [['c', 1, 1, 4]]).up(2).g(6, [['e', 'ant', 3], ['c', 1, 3, 3]]).down(3).g(14, [['c', 2, 1, 4], ['sit', 'lv-flag', 10]]).end());
  S.push(level({ far: ['sc-tree', 'sc-barn', 'sc-goldpoplar', 'sc-haystack', 'sc-birch'], name: '2. Turnip Trouble', ground: 't-grass', step: 't-cloud', bg: 'day', music: 'bounce', deco: [['sc-appletree', 1], ['sc-fence', 1], ['sc-sunflower', 1], ['sc-haystack', 1], ['sc-flower', 1], ['sc-tuft', 1], ['sc-barn', 0.9]] })
    .g(15, [['f', 'barley', 6, 'Time has gone wobbly, Sergeant. My farm is stuck at sunrise and the rooster will not stop. The thief went through my turnips!'], ['c', 9, 1, 4]])
    .x(3, [['arc', 0, 4, 3]]).g(12, [['e', 'ant', 6], ['sit', 'lv-spring', 10], ['c', 10, 4, 1], ['c', 10, 5.5, 1]]).up(4).g(8, [['c', 1, 1, 5], ['n', 'sheep', 6]]).down(4)
    .g(12, [['e', 'cactus', 4], ['s', 6, 2.6, 4, 1], ['n', 'cow', 10]]).x(3, [['arc', 0, 4, 3]]).g(6, [['e', 'ant', 3], ['ck', 1]])
    .x(8, [['s', 2, 1, 2, 1], ['s', 5.2, 2.2, 2, 1]]).up(1).g(10, [['sp', 2, 1.6], ['s', 3.4, 5, 5, 1], ['h', 6, 6.2], ['e', 'ant', 6]]).down(1)
    .x(3, [['arc', 0, 4, 3]]).g(10, [['k', 4, 2], ['c', 4, 3.2, 2], ['e', 'cactus', 8]]).g(13, [['n', 'goat', 2], ['f', 'sheep', 5, 'He said sorry when he stepped on me. Funny sort of thief. He went into the hollow.'], ['sit', 'lv-flag', 10]]).end());
  S.push(level({ far: ['sc-tree', 'sc-fern', 'sc-autumnoak', 'sc-tree', 'sc-mushroom'], name: '3. Hum Hollow', ground: 't-leaf', step: 't-leafledge', bg: 'jungle', music: 'hop', weather: 'petals', flap: true, deco: [['sc-fern', 1], ['sc-bush', 1], ['sc-beehive', 1], ['sc-flower', 1], ['sc-tree', 1], ['sc-mushroom', 1], ['sc-bluebells', 1]] })
    .g(15, [['f', 'bee', 6, 'You are a goose and you WALKED here? You have wings, dear. Press jump again in the air and flap!'], ['c', 9, 1, 2], ['c', 11, 3.5, 2], ['c', 12, 5, 2]])
    .x(5, [['arc', 0, 5, 5]]).g(8, [['e', 'puff', 4]]).up(3).g(7, [['c', 1, 1, 4]]).x(6, [['m', 1, 0, 3, 0, 3, 4], ['c', 2, 4, 2]]).up(3).g(7, [['e', 'doze', 4], ['ck', 1]])
    .x(8, [['s', 1.5, 0, 2, 1], ['s', 5, 1.5, 2, 1]]).down(2).g(9, [['e', 'puff', 5], ['k', 5, 2], ['c', 5, 3.5, 2]]).x(7, [['m', 0.5, 0, 3, 3, 0, 4], ['c', 2, 3, 3]]).down(2).g(8, [['e', 'cactus', 4], ['h', 6, 4.6], ['s', 5, 3.4, 3]])
    .x(5, [['arc', 0, 5, 5]]).down(2).g(14, [['f', 'bee', 3, 'The ticking man asked my bees to dance with him. They were busy. He looked ever so sad. He went up on the roofs.'], ['c', 5, 1, 4], ['sit', 'lv-flag', 11]]).end());
  S.push(level({ far: ['sc-apartments', 'sc-house', 'sc-apartments', 'sc-cottage'], name: '4. Tin Roofs', row: 13, ground: 't-clayroof', step: 't-girder', bg: 'sunset', music: 'neon', weather: 'rain', flap: true, deco: [['sc-lamp', 1], ['sc-antenna', 1], ['sc-barrel', 1], ['sc-bluebird', 1], ['sc-cat', 1]] })
    .g(12, [['f', 'gambler', 6, 'A walrus with a clock on his belly? Oh yes. Bought two tickets to the New Year ball. Nobody came with him.'], ['c', 8, 1, 3]])
    .x(4, [['arc', 0, 4, 4]]).up(2).g(6, [['e', 'rolly', 4]]).x(7, [['cr', 0.8, 0, 2], ['cr', 4, 1, 2], ['c', 1, 1, 2], ['c', 4, 2.2, 2]]).up(1).g(7, [['e', 'ant', 4], ['c', 1, 3, 4]]).down(4).g(8, [['ck', 1], ['e', 'rolly', 6]])
    .x(9, [['cr', 1, 0, 2], ['cr', 3.8, 0.8, 2], ['cr', 6.6, 0, 2], ['c', 1, 2, 7]]).g(7, [['sp', 3, 1.7], ['c', 3, 4, 1], ['c', 3, 5.5, 1]]).up(5).g(7, [['h', 2, 1.2], ['e', 'moth', 4]]).x(6, [['m', 0.5, 0, 2.5, 2.8, 0, 3.6]]).g(6, [['k', 2, 2], ['c', 2, 3, 2]])
    .down(3).g(8, [['e', 'rolly', 5], ['c', 1, 1, 3]]).x(4, [['arc', 0, 4, 4]]).down(1).g(13, [['f', 'mopsy', 3, 'He slipped down the mine shaft. He left muddy paw prints, and a slice of cake for me. It was good cake.'], ['sit', 'lv-flag', 10]]).end());
  S.push(level({ far: ['sc-crystal', 'sc-rock', 'sc-column', 'sc-crystal'], name: '5. Down Pip’s Mine', ground: 't-rock', step: 't-plank', bg: 'cave', music: 'deep', flap: true, pit: 'lv-lava', deco: [['sc-crystal', 1], ['sc-torch', 1], ['sc-rock', 1], ['sc-barrel', 1], ['sc-lantern', 1]] })
    .g(13, [['f', 'pip', 6, 'Mind your webs, Sergeant! Hot stuff below. That walrus used to fix our lifts. Best clockmaker in the land. Always worked alone.'], ['c', 8, 1, 4]])
    .x(4, [['arc', 0, 4, 4]]).g(7, [['e', 'rolly', 5]]).x(9, [['m', 0.5, 0, 3, 4.5, 0, 5], ['c', 2, 2, 5]]).g(8, [['o', 'mc-crusher', 4, 6.4, { m: { type: 'slide', dx: 0, dy: 590, period: 3, speed: 1 } }], ['c', 6, 1, 2], ['ck', 0]])
    .up(2).g(7, [['e', 'ant', 4], ['c', 2, 3, 3]]).x(10, [['cr', 1, 0, 2], ['m', 4, 0, 2, 0, 3, 3.6], ['cr', 7, 2, 2], ['c', 7, 3.3, 2]]).up(2).g(9, [['k', 4, 2], ['c', 4, 3.2, 2], ['h', 7, 1.2]]).down(3)
    .g(9, [['e', 'rolly', 5], ['ck', 1], ['o', 'mc-crusher', 7.4, 6.4, { m: { type: 'slide', dx: 0, dy: 590, period: 2.8, speed: 1 } }]]).x(7, [['m', 0.5, 0, 3, 3, 0, 4], ['c', 2, 2.4, 3]]).down(1).g(13, [['f', 'pip', 3, 'Nobody ever said thank you to him, come to think of it. Not even me. He took the tunnel to the beach.'], ['sit', 'lv-flag', 10]]).end());
  S.push(level({ far: ['sc-palm', 'sc-beachhut', 'sc-palm', 'sc-boat'], name: '6. Teacup Beach', row: 14, ground: 't-sand', step: 't-plank', bg: 'desert', music: 'bounce', flap: true, deco: [['sc-palm', 1], ['sc-deckchair', 1], ['sc-beachhut', 1], ['sc-rock', 1], ['sc-clam', 1], ['sc-crabpet', 1]] })
    .g(13, [['f', 'sprat', 6, 'Nine hours of noon! My fish and chips are sunburnt. And the crockery has come alive. Watch the kettles, they charge!'], ['c', 8, 1, 4]])
    .g(8, [['e', 'cup', 4]]).water(10, [['c', 2, 0, 2], ['c', 4, -1.4, 3], ['c', 7, 0, 2]]).g(8, [['e', 'cup', 5], ['b', 2, 4], ['b', 3, 4]]).up(2).g(10, [['e', 'kettle', 7], ['ck', 1], ['c', 3, 3, 4]])
    .x(5, [['arc', 0, 5, 5]]).down(2).g(6, [['sp', 2, 1.8], ['c', 2, 4, 1], ['c', 2, 5.6, 1]]).up(5).g(7, [['h', 2, 1.2], ['e', 'cup', 4]]).down(5).water(14, [['s', 2, 0.6, 2, 1], ['e', 'puff', 6, { up: 1.6 }], ['s', 9, 0.6, 2, 1], ['c', 5, -1.4, 4]])
    .g(9, [['e', 'kettle', 6], ['ck', 1]]).x(4, [['arc', 0, 4, 4]]).g(13, [['f', 'goat', 3, 'He sat right here and watched the sea. He said, if midnight never comes, then the party can never start without me.'], ['sit', 'lv-flag', 10]]).end());
  S.push(level({ far: ['sc-hauntedhouse', 'sc-deadtree', 'sc-ghosttree', 'sc-deadtree'], name: '7. Moonlight Manor', ground: 't-darkbrick', step: 't-plank', bg: 'spooky', music: 'spooky', weather: 'fireflies', flap: true, deco: [['sc-deadtree', 1], ['sc-grave', 1], ['sc-pumpkin', 1], ['sc-candle', 1], ['sc-chandelier', 1], ['sc-lamp', 1]] })
    .g(13, [['f', 'ghost', 6, 'Boo. Sorry, habit. His workshop is above the mountain. I hear him up there at night, practising saying hello.'], ['c', 8, 1, 4]])
    .x(4, [['arc', 0, 4, 4]]).up(1).g(8, [['e', 'moth', 4], ['o', 'mc-spikeball', 5.5, 2, { m: { type: 'circle', dx: 170, dy: 170, period: 3, speed: 1 } }]]).up(2).g(6, [['c', 1, 1, 4]]).x(8, [['cr', 1, 0, 2], ['s', 4.4, 1.4, 2, 1]]).up(1).g(9, [['e', 'mopsy', 4], ['ck', 1], ['k', 6, 2], ['c', 6, 3, 2]])
    .down(3).g(7, [['e', 'moth', 3], ['h', 5, 4.8], ['s', 4, 3.4, 3]]).x(9, [['m', 0.5, 0, 2.5, 0, 4, 4], ['cr', 4, 3, 2], ['cr', 6.6, 3, 2], ['c', 4, 4.3, 5]]).up(3).g(8, [['o', 'mc-spikeball', 4, 2.2, { m: { type: 'circle', dx: 190, dy: 190, period: 2.8, speed: 1 } }], ['c', 6, 1, 2]])
    .down(2).g(8, [['e', 'mopsy', 5], ['ck', 1]]).x(5, [['arc', 0, 5, 5]]).down(1).g(13, [['f', 'ghost', 3, 'Take it from me, Sergeant. Being alone for a hundred years makes anybody do silly things. Go easy on him.'], ['sit', 'lv-flag', 10]]).end());
  S.push(level({ far: ['sc-pine', 'sc-bluespruce', 'sc-pine', 'sc-cabin'], name: '8. Frostbeak Pass', ground: 't-snow', step: 't-snowledge', bg: 'aurora', music: 'stars', weather: 'snow', flap: true, deco: [['sc-pine', 1], ['sc-snowman', 1], ['sc-igloo', 1], ['sc-bluespruce', 1], ['sc-rock', 1]] })
    .g(12, [['f', 'tumble', 6, 'Careful, the ice is slippery! I was posting his New Year invitations. Every one came back. He wrote the wrong year on them!'], ['c', 8, 1, 3]])
    .g(9, [['e', 'frost', 5], ['c', 2, 1, 3]], 't-ice').x(4, [['arc', 0, 4, 4]]).g(7, [['k', 3, 2], ['c', 3, 3, 2]], 't-ice').x(7, [['m', 0.5, 0, 2.6, 3.6, 0, 4.4], ['c', 2, 2.4, 3]]).up(2).g(8, [['e', 'smoth', 5], ['ck', 1]])
    .up(3).g(6, [['c', 1, 1, 4]]).x(6, [['s', 2, 0.4, 2, 1]]).g(9, [['e', 'frost', 6], ['h', 3, 1.2]], 't-ice').down(3).g(7, [['sp', 4, 1.7], ['c', 4, 4, 1], ['c', 4, 5.6, 1]]).up(5).g(7, [['e', 'frost', 4], ['ck', 1]], 't-ice')
    .x(8, [['cr', 1, 0, 2], ['cr', 4.6, 0.6, 2], ['c', 1, 1.5, 6]]).down(3).g(8, [['e', 'smoth', 4], ['k', 5, 1]]).down(2).g(13, [['f', 'fizz', 3, 'BEEP. I am his helper robot. He built me for company, but I only know four jokes. Take my bread rolls: press the throw button!'], ['sit', 'lv-flag', 10]]).end());
  S.push(level({ far: ['sc-gear', 'sc-grandclock', 'sc-gear', 'sc-column'], name: '9. The Clockworks', ground: 't-gearwork', step: 't-girder', bg: 'factory', music: 'chase', flap: true, rolls: true, deco: [['sc-gear', 1], ['sc-lamp', 1], ['sc-barrel', 1], ['sc-grandclock', 1]] })
    .g(12, [['f', 'fizz', 6, 'BEEP. This is the workshop. The big gears turn the whole year. Why did the clock get sent home? It tocked too much.'], ['c', 8, 1, 3]])
    .g(8, [['e', 'clock', 5]], 't-belt').x(4, [['arc', 0, 4, 4]]).g(9, [['o', 'mc-crusher', 3, 6.4, { m: { type: 'slide', dx: 0, dy: 590, period: 2.8, speed: 1 } }], ['o', 'mc-crusher', 7, 6.4, { m: { type: 'slide', dx: 0, dy: 590, period: 3.2, speed: 1 } }], ['c', 4, 1, 2]]).up(2).g(8, [['e', 'crab', 5], ['ck', 1], ['c', 3, 3, 3]])
    .x(10, [['m', 0.5, 0, 2.5, 2.2, 0, 3.4], ['m', 5.2, 1, 2.5, 1.8, 0, 3], ['c', 2, 2.4, 5]]).up(1).g(8, [['e', 'clock', 4], ['h', 6, 1.2]]).down(3).g(9, [['o', 'mc-saw', 5, 0.3, { m: { type: 'slide', dx: 300, dy: 0, period: 2.6, speed: 1 } }], ['s', 3, 3, 4, 1], ['ck', 0]].map(q => q[1] === 'mc-saw' ? ['o', 'lv-saw', 5, 0.3, q[4]] : q))
    .x(9, [['m', 0.5, 0, 2.4, 0, 4, 3.6], ['cr', 3.8, 3, 2], ['cr', 6.4, 4, 2], ['c', 6, 5.4, 2]]).up(4).g(7, [['e', 'crab', 4], ['c', 1, 1, 4]]).down(4).g(9, [['e', 'clock', 5], ['e', 'moth', 7]]).x(4, [['arc', 0, 4, 4]]).g(13, [['f', 'mayor', 3, 'I came as fast as I could! He is right at the top, in the clock room. Bring midnight home, Sergeant.'], ['sit', 'lv-flag', 10]]).end());
  S.push(level({ far: ['sc-column', 'sc-grandclock', 'sc-chandelier', 'sc-column'], name: '10. One Minute to Midnight', ground: 't-stoneslab', step: 't-girder', bg: 'night', music: 'march', flap: true, rolls: true, deco: [['sc-grandclock', 1], ['sc-lamp', 1], ['sc-candle', 1]] })
    .g(10, [['c', 4, 1, 4], ['sit', 'it-heart', 8]]).up(2).g(7, [['e', 'clock', 4], ['c', 1, 3, 4]]).x(6, [['m', 0.5, 0, 2.4, 2.6, 0, 3.6], ['c', 2, 2.4, 2]]).up(2).g(7, [['e', 'crab', 4], ['h', 2, 1.2]]).down(4)
    .g(8, [['ck', 1], ['f', 'boss', 5, 'STOP! If midnight never comes, the New Year party can never start without me! I am The Overwinder, and I am KEEPING it!']].slice(0, 1).concat([['f', 'hen', 4, 'He is in there. Jump on his top hat or throw bread rolls. Bok. He has the key to the clock.']]))
    .g(24, [['BOSS']].slice(1)).g(1, [['wall', 0, 1, 2]].slice(1))
    .end());
  /* the clock room, by hand: a boss with a key, a locked door, then the party */
  const L10 = S[9], X0 = L10.objects.filter(o => o.role === 'player').length && 38 * T, mk = G.makeObject, by = k => KEY[k], put = (k, x, ex, s) => { const q = by(k), w = q.w * s, h = q.h * s; L10.objects.push(mk('sh-rect', x * T, 15 * T - h / 2, Object.assign({ w: w, h: h, color: '#ffffff', color2: '#ffffff' }, ex, { a: q.a }))); };
  L10.w = 92 * T; L10.objects.push(mk('t-stoneslab', (63 + 92) / 2 * T, 17.5 * T, { w: 29 * T, h: 5 * T }));
  put('boss', 54, { role: 'enemy', flip: true, p: { move: 'leap', speed: 420, hp: 8, boss: true, stomp: true, drops: 'key' } }, 2);
  for (const x of [45, 50, 56]) L10.objects.push(mk('t-girder', x * T, 11.9 * T, { role: 'platform', w: 3 * T, h: 60 }));
  L10.objects.push(mk('t-stoneslab', 64 * T, 5.5 * T, { w: 2 * T, h: 13 * T }), mk('lv-door', 64 * T, 13.5 * T, { w: 1.4 * T, h: 3 * T }));
  put('boss', 69, { role: 'sign', flip: true, p: { text: 'I only wanted more time. Every year there is a party, and every year nobody asks me to come.' } }, 1.6);
  put('mayor', 72.5, { role: 'sign', flip: true, p: { text: 'Good heavens. We thought you were too busy! You are invited, sir. This year and every year.' } }, 1.45);
  put('goose', 30, { role: 'none' }, 0.01); L10.objects.pop();
  const gang = ['bee', 'barley', 'pip', 'sprat', 'ghost', 'fizz', 'tumble', 'gambler', 'sheep', 'hen']; gang.forEach((k, i) => put(k, 76 + i * 1.25, { role: 'none', flip: i % 2 === 0 }, 1.35));
  L10.objects.push(mk('sc-cake', 74.2 * T, 14.3 * T, { w: 170, h: 170 })); for (let i = 0; i < 6; i++) L10.objects.push(mk('sc-balloons', (67 + i * 3.6) * T, (10.4 + (i % 2)) * T, {}));
  L10.objects.push(mk('sc-bunting', 76 * T, 8.8 * T, { w: 1400, h: 200 }), mk('sc-clocktower', 89 * T, 15 * T - 620, { w: 620, h: 1240, role: 'goal', p: {} }));
  put('tumble', 71, {}, 0.01); L10.objects.pop();
  const assets = {}; for (const k in KEY) { const id = KEY[k].a.slice(4); assets[id] = Object.assign({}, assets0[id] || __gds.project.assets[id]); }
  return G.normProject({ name: 'Sergeant Goose Saves Midnight', lives: 5, accent: '#ffd23f', credits: 'Produced by Jack Orville Rose Jr', mode: 'platform', assets: assets, scenes: S });
};
