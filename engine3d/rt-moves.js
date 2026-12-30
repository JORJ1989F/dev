/* 4K Game Dev Studio - 500 fighting moves: fifty techniques in ten styles, each with its own damage, speed, reach, launch and effect.
   Times are in seconds, distances in meters. kb is how hard it always hits, kg how much harder it hits as damage builds up.
   Produced by Jack Orville Rose Jr. */
'use strict';
(() => {
const G = window.GDS3;
G.SLOTS = [['n', 'Quick attack'], ['s', 'Attack forward'], ['u', 'Attack up'], ['d', 'Attack down'], ['S', 'Strong forward'], ['U', 'Strong up'], ['D', 'Strong down'], ['a', 'In the air'], ['af', 'Air forward'], ['au', 'Air up'], ['ad', 'Air down'], ['b', 'Special'], ['bs', 'Special forward'], ['bu', 'Special up'], ['bd', 'Special down'], ['g', 'Throw']];
const T = `n|jab|Jab|.05|.08|.12|3|2.5|3|35|.75|1.15|.42|punch
n|jab2|Double jab|.05|.2|.16|2|2|4|40|.8|1.15|.45|jabs|multi:2
n|palm|Palm strike|.1|.08|.2|6|4|8|25|.8|1.1|.45|palm
n|headb|Headbutt|.12|.08|.22|7|4|9|45|.6|1.4|.45|headbutt
s|straight|Straight punch|.09|.08|.2|8|4|10|30|1|1.15|.48|cross
s|frontk|Front kick|.11|.09|.22|9|4.5|11|35|1.05|.95|.5|kick
s|elbow|Elbow strike|.07|.08|.18|7|3.5|9|50|.75|1.2|.45|elbow
s|round|Roundhouse kick|.15|.1|.28|11|5|13|35|1.1|1.2|.55|round
u|relbow|Rising elbow|.07|.09|.18|6|4|9|85|.4|1.7|.5|upper
u|highk|High kick|.1|.1|.22|8|4.5|11|80|.6|1.8|.5|kickup
u|overh|Overhead swing|.12|.12|.24|9|4.5|11|75|.5|2|.65|chop
u|scoop|Scoop punch|.08|.1|.2|6|5|8|92|.7|1.2|.5|upper
d|sweep|Sweep kick|.09|.1|.22|7|3.5|8|70|1|.3|.5|sweep
d|lowjab|Low jab|.05|.07|.13|4|2|5|40|.8|.5|.4|lowpunch
d|shin|Shin kick|.07|.08|.17|6|3|7|30|.95|.35|.42|sweep
d|slidet|Slide tackle|.1|.22|.26|8|4|9|65|.8|.3|.55|slide|vx:9
S|power|Power punch|.22|.1|.36|16|7|20|38|1.15|1.15|.6|cross
S|spink|Spinning kick|.2|.14|.34|15|6.5|21|40|1.2|1.1|.65|round
S|dpalm|Double palm blast|.24|.1|.38|17|7.5|19|30|1|1.15|.7|palm
S|hammerf|Hammer fist|.26|.12|.4|19|7|22|45|1|1|.7|chop
U|uppercut|Uppercut|.16|.14|.34|15|7|19|88|.4|1.7|.65|upper|vy:5
U|rheadb|Rising headbutt|.18|.14|.34|14|6.5|20|90|.1|1.9|.6|headup|vy:5
U|handst|Handstand kick|.2|.16|.36|16|7|19|86|.1|1.8|.7|flip
D|gpound|Ground pound|.2|.12|.4|16|6.5|18|60|0|.35|1.35|pound
D|split|Split kick|.16|.12|.34|13|6|18|35|0|.4|1.25|split
D|legspin|Leg spin|.14|.24|.34|12|6|17|40|0|.4|1.2|legspin
a|bspin|Body spin|.06|.22|.16|8|4|9|45|0|.9|.95|spin
a|cball|Cannonball|.08|.3|.16|9|4.5|10|45|0|.8|.8|ball
a|stark|Star kick|.06|.16|.14|7|3.5|8|50|.2|.9|.9|starkick
af|fkick|Flying kick|.09|.16|.2|10|4.5|12|40|.9|.9|.55|flykick
af|axesw|Overhead chop|.14|.12|.26|12|5|13|30|.8|1.3|.65|chop
af|spikep|Meteor punch|.16|.1|.3|12|6|11|-70|.7|.8|.5|spike
au|flipk|Flip kick|.08|.14|.2|8|4.5|11|88|0|1.9|.65|flip
au|upthr|Upward thrust|.07|.12|.18|7|4|10|90|0|2|.5|upper
au|halo|Halo swipe|.1|.16|.2|9|4|10|80|.1|1.9|.75|chop
ad|stomp|Stomp|.1|.16|.22|10|5|10|-85|0|-.2|.55|stomp
ad|drill|Drill kick|.08|.36|.18|2|1.5|6|60|0|-.1|.55|drill|multi:5
ad|heeld|Heel drop|.13|.1|.26|13|5|13|-60|.3|0|.55|stomp
b|bolt|Energy bolt|.16|0|.26|6|3|6|35|.8|1.1|.3|cast|v:15|life:1.2
b|orb|Charged orb|.3|0|.34|14|5|13|40|.8|1.1|.55|cast|v:8|life:2
b|triple|Triple shot|.14|0|.3|3|2|4|30|.8|1.1|.24|cast|v:14|life:.9|shots:3
b|boomer|Boomerang blade|.16|0|.28|7|3|7|45|.8|1.1|.4|cast|v:13|life:1.5|back:1
bs|dashs|Dash strike|.16|.26|.34|10|5|11|40|.7|1|.6|dash|vx:17
bs|rocket|Rocket tackle|.3|.34|.4|14|6|14|35|.5|.9|.8|dash|vx:22
bu|tornado|Rising tornado|.08|.42|.2|2|2|8|85|0|1|.95|spin|vy:15|multi:5|fall:1
bu|teleport|Teleport strike|.14|.12|.24|7|4|8|70|0|.9|.95|vanish|tele:6.5|fall:1
bd|counter|Counter|.05|.5|.3|0|7|14|40|.6|1|.8|guard|counter:1.4
bd|shock|Shock ring|.22|.16|.36|9|5|10|75|0|.5|2.1|pound
g|sthrow|Shoulder throw|.08|.07|.3|9|6|9|45|.8|1|.5|throw|grab:1
g|suplex|Suplex|.08|.07|.36|11|6|10|105|.8|1|.5|throw|grab:1`;
const E = G.STYLES = {
  plain: { name: '', d: 1, k: 1, s: 1, r: 1, c: '#fff2c8', info: '' }, fire: { name: 'Fire', d: 1, k: 1, s: 1, r: 1, c: '#ff7a2a', burn: 4, info: 'burns for 4% more' }, ice: { name: 'Ice', d: .95, k: .85, s: 1, r: 1, c: '#8ae0ff', freeze: .7, info: 'freezes worn-out fighters' }, thunder: { name: 'Thunder', d: 1, k: .95, s: .95, r: 1.05, c: '#ffe84a', stun: .22, info: 'stuns longer' }, wind: { name: 'Wind', d: .8, k: 1.25, s: .92, r: 1.1, c: '#c8ffe0', info: 'sends them farther' },
  water: { name: 'Water', d: .85, k: 1.1, s: 1, r: 1.12, c: '#4aa8ff', info: 'reaches wider' }, earth: { name: 'Earth', d: 1.22, k: 1.12, s: 1.22, r: 1.05, c: '#c89a5a', info: 'slow and heavy' }, light: { name: 'Light', d: .85, k: .95, s: .76, r: 1, c: '#fffbe0', info: 'very fast' }, shadow: { name: 'Shadow', d: .95, k: 1, s: 1.03, r: 1, c: '#a85aff', drain: .4, info: 'heals you a little' }, star: { name: 'Star', d: 1.02, k: 1, s: 1, r: 1.15, c: '#ffd23a', crit: .2, info: 'sometimes hits much harder' }
};
const M = G.MOVES = {}, TECH = G.TECHS = {}, f3 = v => Math.round(v * 1000) / 1000;
for (const l of T.trim().split('\n')) { const [slot, id, name, su, ac, rc, d, kb, kg, a, x, y, r, pose, ...e] = l.split('|'); TECH[id] = slot; for (const [k, q] of Object.entries(E)) { const m = { id: k === 'plain' ? id : id + '_' + k, name: q.name ? q.name + ' ' + name.toLowerCase() : name, tech: id, el: k, slot, su: f3(su * q.s), ac: +ac, rc: f3(rc * q.s), dmg: f3(d * q.d), kb: f3(kb * q.k), kg: f3(kg * q.k), ang: +a, x: +x, y: +y, r: f3(r * q.r), pose, color: q.c }; for (const p of e) { const [n, v] = p.split(':'); m[n] = +v; } for (const n of ['burn', 'freeze', 'stun', 'drain', 'crit']) if (q[n]) m[n] = q[n]; M[m.id] = m; } }
/* a full set of sixteen moves out of a number and one or two styles */
G.moveset = (seed, els = ['plain']) => { let s = (seed * 7919 + 13) >>> 0; const r = () => (s = (s * 1103515245 + 12345) >>> 0) / 4294967296, o = {}; for (const [k] of G.SLOTS) { const L = Object.keys(TECH).filter(t => TECH[t] === k), t = L[r() * L.length | 0], e = 'SUDbg'.includes(k[0]) || r() < .35 ? els[r() * els.length | 0] : 'plain'; o[k] = e === 'plain' || !E[e] ? t : t + '_' + e; } return o; };
G.SETS = { boxer: ['Boxer', { n: 'jab2', s: 'straight', u: 'scoop', d: 'lowjab', S: 'power', U: 'uppercut', D: 'gpound', a: 'bspin', af: 'axesw', au: 'upthr', ad: 'stomp', b: 'bolt', bs: 'dashs', bu: 'tornado', bd: 'counter', g: 'sthrow' }], kicker: ['Kickboxer', { n: 'jab', s: 'round', u: 'highk', d: 'sweep', S: 'spink', U: 'handst', D: 'split', a: 'stark', af: 'fkick', au: 'flipk', ad: 'drill', b: 'triple_wind', bs: 'rocket', bu: 'tornado_wind', bd: 'shock', g: 'suplex' }], firemage: ['Fire mage', G.moveset(3, ['fire'])], iceknight: ['Ice knight', G.moveset(8, ['ice'])], stormninja: ['Storm ninja', G.moveset(21, ['thunder', 'light'])], windmonk: ['Wind monk', G.moveset(34, ['wind'])], tidedancer: ['Tide dancer', G.moveset(45, ['water'])], stonegiant: ['Stone giant', G.moveset(52, ['earth'])], dawnguard: ['Dawn guard', G.moveset(67, ['light'])], nightblade: ['Night blade', G.moveset(74, ['shadow'])], starhero: ['Star hero', G.moveset(88, ['star'])], wildcard: ['Wild card', G.moveset(99, ['fire', 'ice', 'thunder', 'star', 'shadow'])] };
G.movesOf = (b, a) => { const own = a && a.brawl; const s = b.style && b.style !== 'own' && G.SETS[b.style] ? G.SETS[b.style][1] : own ? G.moveset(own.seed, own.els) : G.SETS.boxer[1], o = { ...s }; if (b.moves) for (const k in b.moves) if (M[b.moves[k]]) o[k] = b.moves[k]; return o; };
const num = (label, d, min, max, step = .1) => ({ label, d, min, max, step }), sel = (label, d, opts) => ({ label, d, opts });
G.BEH.brawler = { name: 'Platform fighter', info: 'Fights with sixteen moves. Damage adds up, and worn-out fighters fly farther.', p: { who: sel('Controlled by', 'cpu', [['p1', 'Player 1'], ['p2', 'Player 2'], ['cpu', 'The computer']]), level: num('Computer skill (1 to 9)', 5, 1, 9, 1), stocks: num('Lives', 3, 1, 99, 1), team: sel('Team', 'none', [['none', 'On their own'], ['red', 'Red'], ['blue', 'Blue']]), style: sel('Moves', 'own', [['own', "The character's own"], ...Object.entries(G.SETS).map(([k, v]) => [k, v[0]])]), weight: num('Weight', 0, 0, 300, 1), speed: num('Speed', 0, 0, 30, .1), jump: num('Jump height', 0, 0, 12, .1), moves: { label: '', d: null, hidden: 1 } } };
G.BEH.passthru = { name: 'Jump up through it', info: 'Solid from above only. Press down to drop through', p: {} };
})();
