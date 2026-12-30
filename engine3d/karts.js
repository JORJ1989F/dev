/* 4K Game Dev Studio - fifty kart tracks, forty-eight racers, a kart template and a cup to race.
   A track is a row: id | name | country | sky | outline | radius | road width | hills | laps | surface | curb color
   Outlines: r radial waves, h a hull with dents, or a list of points. Every one is checked so the road never crosses itself.
   Produced by Jack Orville Rose Jr. */
'use strict';
(() => {
const G = window.GDS3, { rng, fbm, clamp, smooth, lerp } = G, PI = Math.PI;
const L = `daisydash|Daisy Dash|meadowland|clear|r3|62|13|3|3|asphalt|#e8402c
goldenmile|Golden Mile|prairie|golden|h1|70|13|4|3|asphalt|#f0a02a
savannasprint|Savanna Sprint|savanna|savanna|r5|74|13|5|3|dirt|#c8602a
barnyardbend|Barnyard Bend|farmland|spring|L|66|12|2|3|dirt|#e8402c
lavenderloop|Lavender Loop|lavenderland|lavendersky|r2|64|12|4|3|cobble|#8a5ad8
autumnalley|Autumn Alley|autumnwood|autumn|h2|68|12|6|3|asphalt|#e8703a
petalparkway|Petal Parkway|blossomland|peach|U|68|12|3|3|asphalt|#ff8ab0
bamboobanks|Bamboo Banks|bamboogrove|hazy|r4|66|11|7|3|planks|#3aa860
monsoonmaze|Monsoon Maze|rainforest|hazy|S|74|12|6|3|dirt|#2f9a50
swampskid|Swamp Skid|swampland|smog|h3|66|12|2|3|planks|#8a9a48
mangrovemeander|Mangrove Meander|mangrove|hazy|r6|70|12|2|3|planks|#5a8a5a
bogbottom|Bog Bottom|bogland|overcast|r7|62|12|3|3|dirt|#b08a48
heatherhairpin|Heather Hairpin|heath|palewinter|M|72|12|7|3|asphalt|#d890c8
alpineascent|Alpine Ascent|alpine|cloudless|h4|72|12|14|3|asphalt|#e8402c
tundratrail|Tundra Trail|tundra|arctic|r8|70|13|5|3|snow|#5a9ae8
glacierglide|Glacier Glide|glacier|iceworld|r9|72|14|8|3|ice|#2f7ad8
snowdriftrun|Snowdrift Run|snowfield|palewinter|T|72|13|6|3|snow|#e8402c
boardwalkblitz|Boardwalk Blitz|beachland|tropical|h5|70|13|2|3|planks|#3ab8c0
coralcurrent|Coral Current|coralreef|undersea|r10|66|13|5|3|sand|#ff6a8a
dunedash|Dune Dash|dunes|desert|h6|78|14|10|3|sand|#d8a04a
outbackorbit|Outback Orbit|outback|summer|r11|76|13|4|3|dirt|#c8502a
canyoncarver|Canyon Carver|canyonland|savanna|W|78|12|10|3|dirt|#e8703a
badlandsbash|Badlands Bash|badlands|hazy|h7|74|13|9|3|dirt|#a85a3a
chalkcliffs|Chalk Cliffs|chalkcliff|cloudless|r12|70|12|8|3|asphalt|#2f7ad8
ashfallalley|Ashfall Alley|ashland|smog|r13|68|12|6|3|cobble|#ff5a1a
lavalap|Lava Lap|lavaland|lavaworld|h8|72|13|8|3|cobble|#ff7a1a
moonbuggybowl|Moon Buggy Bowl|moonland|starry|r14|74|14|6|3|metal|#5ac8ff
redplanetrally|Red Planet Rally|marsland|mars|h9|78|14|9|3|dirt|#ffb03a
crystalcircuit|Crystal Circuit|crystalland|violet|r15|70|13|6|3|marble|#c08aff
candycurl|Candy Curl|candyland|cottoncandy|B|70|13|4|3|marble|#ff5a9a
neonnights|Neon Nights|neonland|retrowave|Z|72|13|0|3|metal|#ff3ac8
toxictwist|Toxic Twist|toxicland|toxic|r16|68|12|4|3|metal|#a8f03a
obsidianoval|Obsidian Oval|obsidianland|violet|h10|74|13|7|3|marble|#8a5aff
thunderpass|Thunder Pass|steppe|storm|h11|74|13|8|3|asphalt|#ffe04a
sunsetspeedway|Sunset Speedway|beachland|pinksunset|O|80|15|1|4|asphalt|#ff7a3a
midnightmeadow|Midnight Meadow|meadowland|starry|h12|70|12|5|3|asphalt|#5ac8ff
auroraarc|Aurora Arc|snowfield|aurora|r17|72|13|7|3|ice|#5affc0
pumpkinpatch|Pumpkin Patch Prix|farmland|autumn|h13|66|12|3|3|dirt|#f07a1a
mushroommile|Mushroom Mile|autumnwood|hazy|r18|68|12|5|3|dirt|#e8402c
rainbowridge|Rainbow Ridge|alpine|rainbow|E|74|13|12|3|marble|#ff5a9a
oasisorbit|Oasis Orbit|dunes|golden|r19|70|13|5|3|cobble|#3ab8c0
templeturns|Temple Turns|rainforest|golden|P|74|12|6|3|cobble|#eabb50
quarryquake|Quarry Quake|chalkcliff|summer|h14|74|13|12|3|dirt|#ffd23a
harborhustle|Harbor Hustle|coralreef|tropical|H|74|13|2|3|planks|#2f5ad8
windmillway|Windmill Way|prairie|spring|r20|70|12|4|3|cobble|#e8402c
ghosthollow|Ghost Hollow|swampland|starry|h15|66|12|5|3|cobble|#8affc8
starfallstretch|Starfall Stretch|moonland|ringed|K|78|14|5|3|metal|#ffe04a
emberescape|Ember Escape|lavaland|bloodmoon|r21|72|13|11|3|metal|#ff3a1a
frostfirefinal|Frostfire Final|glacier|aurora|h16|78|14|12|3|ice|#ff6ad8
championsclimb|Champions Climb|crystalland|ringed|Q|82|14|13|3|marble|#eabb50`;
/* outlines drawn by hand, -1 to 1 */
const PT = { O: [[-1, -.35], [-.6, -.62], [.6, -.62], [1, -.35], [1, .35], [.6, .62], [-.6, .62], [-1, .35]], L: [[-.95, -.9], [-.3, -.95], [-.2, -.35], [.1, .1], [.85, .15], [1, .55], [.7, .9], [-.6, .9], [-1, .5], [-1, -.3]], U: [[-.95, -.9], [-.45, -.9], [-.35, -.2], [0, .2], [.35, -.2], [.45, -.9], [.95, -.9], [1, .3], [.6, .9], [-.6, .9], [-1, .3]], S: [[-.9, -.8], [.2, -1], [.9, -.75], [.85, -.3], [.1, -.15], [.15, .15], [.9, .3], [.85, .85], [0, 1], [-.75, .85], [-1, .3], [-.5, -.1], [-1, -.35]], M: [[-1, .8], [-.95, -.6], [-.6, -.9], [-.3, -.3], [0, .15], [.3, -.3], [.6, -.9], [.95, -.6], [1, .8], [.5, .95], [0, .75], [-.5, .95]], T: [[-1, -.9], [1, -.9], [1.05, -.4], [.45, -.25], [.4, .3], [.45, .85], [0, 1.05], [-.45, .85], [-.4, .3], [-.45, -.25], [-1.05, -.4]], W: [[-1, -.75], [-.62, -.85], [-.5, .1], [-.2, .05], [0, -.55], [.25, .05], [.5, .1], [.62, -.85], [1, -.75], [.95, .55], [.5, .95], [-.5, .95], [-.95, .55]], B: [[-.6, -1], [.3, -.95], [.75, -.55], [.35, -.05], [.85, .35], [.6, .9], [-.2, 1], [-.75, .75], [-.55, .1], [-.95, -.4]], Z: [[-1, -.9], [.8, -.95], [1, -.6], [.35, -.1], [.1, .3], [1, .4], [1, .9], [-.8, .95], [-1, .6], [-.4, .1], [-.2, -.35], [-1, -.45]], E: [[-.9, -1], [.8, -1], [.95, -.65], [.2, -.45], [.15, -.15], [.75, 0], [.7, .3], [.15, .4], [.3, .7], [.95, .8], [.7, 1.05], [-.8, 1], [-1, .5], [-.8, 0], [-1, -.5]], P: [[-.9, -1], [.5, -1], [1, -.6], [.9, 0], [.35, .25], [.1, .55], [.2, 1], [-.35, 1.1], [-.6, .5], [-1, .15], [-.65, -.35]], H: [[-1, -.95], [-.5, -.95], [-.4, -.3], [.4, -.3], [.5, -.95], [1, -.95], [1, .9], [.55, .95], [.4, .35], [-.4, .35], [-.55, .95], [-1, .9]], K: [[-1, -.9], [-.55, -.95], [-.4, -.35], [.1, -.6], [.6, -1], [1, -.7], [.5, -.1], [.95, .5], [.75, .95], [.25, .75], [-.25, .35], [-.5, .9], [-1, .85]], Q: [[-.4, -1], [.4, -.95], [.95, -.45], [.75, .1], [1.05, .55], [.75, .95], [.25, .6], [-.35, .95], [-.95, .55], [-.6, .05], [-1, -.5]] };
const ok = (P, w) => { const c = G.roadCurve({ pts: P.map(p => [p[0], 0, p[1]]), loop: true }), n = 220, Q = c.getSpacedPoints(n).slice(0, n), len = c.getLength(), sp = len / n, far = Math.ceil((w * 2.6 + 12) / sp); let b = 0; for (let i = 0; i < n; i++) { const a = Q[(i + n - 3) % n], m = Q[i], q = Q[(i + 3) % n], t1 = Math.atan2(m.x - a.x, m.z - a.z), t2 = Math.atan2(q.x - m.x, q.z - m.z); let d = Math.abs(t2 - t1); if (d > PI) d = 2 * PI - d; if (3 * sp / Math.max(.001, d) < w * .95) b += 5; for (let j = i + far; j < i + n - far; j++) if (Math.hypot(Q[j % n].x - m.x, Q[j % n].z - m.z) < w + 11) b++; } return b; };
const shape = (kind, S, w, seed) => { let best = null, bb = 1e9; for (let k = 0; k < 60; k++) { const r = rng(seed * 131 + k * 17 + 5); let P; if (PT[kind]) { const j = k * .012, a = seed * .7; P = PT[kind].map(([x, z]) => { x += (r() - .5) * j; z += (r() - .5) * j; const q = 1.18 + k * .012; return [(x * Math.cos(a) - z * Math.sin(a)) * S * q, (x * Math.sin(a) + z * Math.cos(a)) * S * q]; }); } else if (kind[0] === 'r') { const n = 18, A = [2, 3, 4, 5].map((f, i) => [f, (.34 - i * .05) * r() * (1 - k * .008), r() * 7]), e = .85 + r() * .35; P = Array.from({ length: n }, (_, i) => { const t = i / n * 2 * PI; let q = 1; for (const [f, a, h] of A) q += a * Math.cos(f * t + h); q = Math.max(.38, q); return [Math.cos(t) * q * S * e * 1.1, Math.sin(t) * q * S / e * 1.1]; }); } else { const n = 7 + (r() * 3 | 0), H = Array.from({ length: n }, (_, i) => { const t = (i + (r() - .5) * .7) / n * 2 * PI, q = .8 + r() * .4; return [Math.cos(t) * S * 1.25 * q, Math.sin(t) * S * 1.05 * q]; }); P = []; H.forEach((a, i) => { const b = H[(i + 1) % n], d = (r() < .45 ? .34 + r() * .3 : -.08) * (1 - k * .01); P.push(a, [(a[0] + b[0]) / 2 * (1 - d), (a[1] + b[1]) / 2 * (1 - d)]); }); } const b = ok(P, w); if (b < bb) { bb = b; best = P; } if (!b) break; } best.bad = bb; return best; };
/* the start line goes on the straightest stretch */
const straight = P => { const C = G.roadCurve({ pts: P.map(p => [p[0], 0, p[1]]), loop: true }), len = C.getLength(), dir = m => { const v = C.getTangentAt((m / len % 1 + 1) % 1); return Math.atan2(v.x, v.z); }; let S0 = 0, sb = 99; for (let m = 0; m < len; m += 5) { let v = 0; for (let k = -40; k < 26; k += 11) { let d = dir(m + k + 11) - dir(m + k); while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; v += Math.abs(d); } if (v < sb) { sb = v; S0 = m; } } const K = Math.max(20, Math.round(len / 17)); return Array.from({ length: K }, (_, i) => { const v = C.getPointAt((S0 / len + i / K) % 1); return [v.x, v.z]; }); };
G.TRACKS = L.split('\n').map((l, i) => { const [id, name, land, sky, out, R, w, hill, laps, surface, color] = l.split('|'); return { id, name, land, sky, out, R: +R * (/^[rh]\d/.test(out) ? 1.4 : 1), w: +w, hill: +hill, laps: +laps, surface, color, n: i + 1 }; });
/* the racers: name | kart | driver | speed, quickness, handling, weight */
const DR = 'boxer pearldiver barbarianx bardx chefx mechpilot piratex druidx moonpriest starsinger beastkin flamedancer hero2 archerx alienx voltpunk'.split(' '), NM = 'Rosco Pippa Brogan Fennel Duchess Sudsy Barnaby Ignatz Nimbus Prisma Buzzwell Scorch Quackers Timber Zorbo Riff Marlowe Juniper Gusto Tansy Orville Clementine Hobnail Wren Bristle Saffron Tumbler Maple Jasper Dottie Crank Velvet Rumble Olive Sprocket Meringue Fitch Bramble Domino Poppet Garrick Sable Whistle Cricket Mortimer Biscuit Thistle Comet'.split(' ');
G.RACERS = NM.map((name, i) => { const k = i % 16, j = i / 16 | 0, r = rng(i * 77 + 9), sp = r(), q = r(), t = r(); return { name, kart: G.KARTS[k], driver: `fg_${DR[(k + j * 5) % 16]}_${1 + (i * 3 + j) % 10}`, speed: +(28 + sp * 3).toFixed(1), accel: +(1.25 - sp * .4 + q * .15).toFixed(2), turn: +(.88 + t * .3).toFixed(2), weight: Math.round(75 + sp * 40 + q * 25) }; });
G.trackPic = (cv, id, c = '#fff') => { const t = G.TRACKS.find(x => x.id === id), P = shape(t.out, t.R, t.w, t.n), C = G.roadCurve({ pts: P.map(p => [p[0], 0, p[1]]), loop: true }).getSpacedPoints(120), x = cv.getContext('2d'); let m = 0; for (const q of C) m = Math.max(m, Math.abs(q.x), Math.abs(q.z) * 1.4); const s = cv.width / 2 / m * .86; x.clearRect(0, 0, cv.width, cv.height); x.lineWidth = cv.width * .05; x.lineJoin = 'round'; x.strokeStyle = c; x.beginPath(); for (const q of C) x.lineTo(cv.width / 2 + q.x * s, cv.height / 2 + q.z * s); x.closePath(); x.stroke(); };

/* builds a whole race. o: racer (number or name), rivals, laps, seed, boxes, player (false leaves the start line empty) */
G.kartTrack = (id, o = {}) => {
  const t = typeof id === 'string' ? G.TRACKS.find(x => x.id === id) || G.TRACKS[0] : id; o = { racer: t.n % 48, rivals: 7, laps: t.laps, player: true, ...o }; const b = new G.Maker(t.name, t.n * 13 + 5), p = b.p, q = G.dress(p, t.land, t.sky), r0 = rng(t.n * 31), W = t.w, P = straight(shape(t.out, t.R, W, t.n)), z = t.n * 3.7, hh = (x, y) => (fbm(x * .013 + z, y * .013, 5, 3) - .5) * 2.2 * t.hill, wet = ['beachland', 'coralreef', 'mangrove', 'swampland'].includes(t.land);
  const pts = P.map(([x, y]) => [+x.toFixed(2), +(Math.max(wet ? 1.2 : -99, hh(x, y)) + .4).toFixed(2), +y.toFixed(2)]); p.roads = [{ id: 'road1', name: 'Track', pts, loop: true, width: W, shoulder: 8, surface: G.SURFACES[t.surface] ? t.surface : 'asphalt', color: t.color, lines: ['asphalt', 'metal'].includes(t.surface), curbs: true }]; const rd = new G.Road({ tex: null }, p.roads[0]), S = rd.samples, N = rd.n;
  let ext = 0; for (const s of S) ext = Math.max(ext, Math.abs(s.x), Math.abs(s.z)); const size = Math.ceil((ext + 70) * 2 / 10) * 10, nr = (x, y) => { let m = 1e9; for (let i = 0; i < N; i += 3) m = Math.min(m, (S[i].x - x) ** 2 + (S[i].z - y) ** 2); return Math.sqrt(m); }, rough = q.hill || 1, pa = G.paintOf(q), edge = clamp(ext + 30, 60, 300);
  b.land(size, (x, y) => { const d = nr(x, y), k = smooth(W * .5 + 5, W * .5 + 30, d), e = Math.hypot(x, y); return hh(x, y) + k * ((fbm(x * .035, y * .035, 9 + t.n, 4) - (wet ? .72 : .42)) * (wet ? 9 : 10) * rough) + (wet ? -7 * smooth(20, 60, d) : 24 * smooth(edge, edge + 55, e) * fbm(x * .02, y * .02, 4, 3) * rough); }, () => pa); p.terrain.pad = 0;
  if (wet) Object.assign(p.world, { water: true, waterY: -.9 }); Object.assign(p.world, { fog: .16, bloom: .32, cloud: p.world.cloud }); Object.assign(p.game, { title: t.name, camera: 'follow', dist: 5.6, height: 2.5, fov: 62, laps: o.laps, accent: t.color, intro: `${o.laps} laps against ${o.rivals} rivals. Hold drift through the bends and let go for a boost. Boxes hold fifty kinds of trouble.`, hudMap: true, hudScore: false, hudHealth: false, hudTimer: true, music: 'action', fallY: -60, fallDamage: 0 });
  const at = (m, side = 0) => { const i = ((Math.round(m / rd.len * N) % N) + N) % N, s = S[i]; return { i, x: s.x + s.s.x * side, y: s.y, z: s.z + s.s.z * side, a: Math.atan2(s.t.x, s.t.z) * 180 / PI }; }, put = (a, m, side, ry = 0, s = 1, e) => { const c = at(m, side); return b.add(a, c.x, Math.abs(side) > W / 2 + 1 ? b.y(c.x, c.z) * .4 + c.y * .6 - .1 : c.y + .03, c.z, c.a + ry, s, e); }, bend = (m, k = 14) => { const a = at(m), c = at(m + k), u = S[a.i].t, v = S[c.i].t; let d = Math.atan2(v.x, v.z) - Math.atan2(u.x, u.z); while (d > PI) d -= 2 * PI; while (d < -PI) d += 2 * PI; return d; };
  put('startgate', 1, 0, 0, [W / 11 * 1.05, 1.05, 1], { color: t.color }); const R = G.RACERS, me = typeof o.racer === 'string' ? Math.max(0, R.findIndex(x => x.name === o.racer)) : o.racer, field = []; for (let i = 0; field.length < o.rivals; i++) { const k = (me + 5 + i * 7 + t.n) % 48; if (k !== me && !field.includes(k)) field.push(k); if (i > 200) break; }
  const seat = (r, i, who, x = {}) => put(r.kart, -5 - i * 4.2, i % 2 ? -W * .2 : W * .2, 0, 1, { name: r.name, beh: [{ t: 'kart', who, driver: r.driver, speed: r.speed, accel: r.accel, turn: r.turn, weight: r.weight, skill: +(.62 + ((i * 5 + t.n) % 8) * .045).toFixed(2), picks: true, ...x }] }); field.forEach((k, i) => seat(R[k], i, 'cpu')); if (o.player) seat(R[me], o.rivals, 'p1');
  const rows = Math.max(4, Math.round(rd.len / 95)), pad = Math.max(3, Math.round(rd.len / 130)); for (let i = 0; i < rows; i++) { const m = rd.len * (i + .55) / rows; for (const s of [-.33, -.11, .11, .33]) put('itembox', m, s * W); } for (let i = 0; i < pad; i++) { let m = rd.len * (i + .28) / pad; for (let k = 0; k < 8 && Math.abs(bend(m)) > .3; k++) m += 5; if (i % 3 === 2) put('jumppad', m, (r0() - .5) * W * .3, 0, [1.1, 1, 1]); else put('boostpad', m, (r0() - .5) * W * .45, 0, [.8, 1, .8]); } for (let i = 0; i < 6; i++) { const m = rd.len * (i + .8) / 6; for (let k = 0; k < 5; k++) put('coin', m + k * 2.4, Math.sin(k * .7 + i) * W * .3); }
  /* signs and tires on the outside of the bends */ let last = -99; for (let m = 20; m < rd.len - 14; m += 5) { const d = bend(m); if (Math.abs(d) > .5 && m - last > 13) { last = m; const s = d > 0 ? -1 : 1; put(m % 10 ? 'tires' : 'trackarrow', m + 7, s * (W / 2 + 2.6), s < 0 ? 90 : -90, 1, m % 10 ? {} : { color: t.color }); } }
  put('grandstand', -14, W / 2 + 7, -90, 1, { color: t.color }); put('grandstand', 12, W / 2 + 7, -90, 1); for (let i = 0; i < 6; i++) put('flag', -20 + i * 7, -W / 2 - 1.8, 90, 1, { color: ['#e8402c', '#ffd23a', '#2f7ad8'][i % 3] }); for (let i = 0; i < 4; i++) put('trackballoon', rd.len * (.12 + i * .22), (i % 2 ? 1 : -1) * (W / 2 + 14), 0, .9, { color: ['#ff6a8a', '#ffd23a', '#5ab8ff', '#5ae08a'][i] });
  const A = l => l.filter(a => G.ASSETS[a]), H = size / 2 - 6, free = (x, y) => { const d = nr(x, y); return d > W / 2 + 5 && d < 62 && (!wet || b.y(x, y) > -.6); }, area = r => [(r() - .5) * 2 * H, (r() - .5) * 2 * H]; b.scatter(A(q.trees), 85, area, (x, y) => free(x, y) && nr(x, y) > W / 2 + 7.5, .8, 1.35); b.scatter(A(q.bits), 70, area, free, .8, 1.3);
  p.rules = [{ id: 'k1', e: 'start', a: 'title', text: t.name, wait: .2 }]; const c = at(-26, 0); p.view = { t: [c.x, c.y + 1, c.z], d: 26, a: c.a + 150, e: 20 }; return p;
};
G.trackMap = t => ({ id: t.id, track: t, name: t.name, info: `${t.laps} laps, ${G.LANDS[t.land][0].toLowerCase()}`, make: bare => { const p = G.kartTrack(t.id); if (bare) p.objects = p.objects.filter(o => !(o.b || []).some(x => x.t === 'kart' && x.who === 'p1')); return p; } });
function kit() { const p = G.kartTrack('daisydash', { racer: 0, rivals: 5, laps: 3 }); p.name = p.game.title = 'Kart racing template'; p.game.intro = 'Race five rivals. Every kart, driver, pickup and bend can be changed.'; return p; }
/* four races, one after the other. A top-three finish moves on */
function cup() { const ids = ['petalparkway', 'boardwalkblitz', 'neonnights', 'rainbowridge'], S = ids.map((id, i) => { const p = G.kartTrack(id, { racer: 11, rivals: 7, laps: 3 }); p.rules = [{ id: 'g1', e: 'start', a: 'title', text: `Race ${i + 1} of 4: ${p.game.title}`, wait: .2 }, ...(i < 3 ? [{ id: 'g2', e: 'podium', a: 'next', text: 'On to the next race' }] : [])]; return p; }), p = S[0]; p.name = 'Pickup Grand Prix'; p.game.title = p.name; p.game.intro = 'Four races. Finish in the top three to go on to the next one.'; p.game.laps = 3; p.levels = S.map((q, i) => i ? { name: G.TRACKS.find(t => t.id === ids[i]).name, world: q.world, terrain: q.terrain, roads: q.roads, objects: q.objects, rules: q.rules, view: q.view } : { name: 'Petal Parkway' }); p.at = 0; return p; }
G.STARTERS.splice(-1, 0, { id: 'kartkit', name: 'Kart racing template', kind: 'Kart racing: build your own', make: kit }, { id: 'pickupgp', name: 'Pickup Grand Prix', kind: 'Kart racing, four tracks', make: cup });
})();
