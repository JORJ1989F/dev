/* 4K Game Dev Studio - runtime part 3: the world (objects, colliders, particles). Shared by the editor and by finished games.
   Produced by Jack Orville Rose Jr. */
'use strict';
(() => {
const T = THREE, G = window.GDS3, { clamp, lerp, rng, D2R } = G, V3 = T.Vector3, Q4 = T.Quaternion;

/* ---------------- what an object can do. The editor draws its form from this list and both exporters read it. */
const num = (label, d, min, max, step = .1) => ({ label, d, min, max, step }), sel = (label, d, opts) => ({ label, d, opts }), txt = (label, d) => ({ label, d, text: 1 }), obj = label => ({ label, d: '', obj: 1 }), yes = (label, d) => ({ label, d, bool: 1 }), col = (label, d) => ({ label, d, color: 1 });
G.ITEMS = ['coin', 'gem', 'star', 'key', 'heart', 'fuel', 'fruit', 'carrot', 'pumpkin', 'corn', 'tomato', 'wheat', 'strawberry', 'cabbage', 'sunflower', 'ring', 'potion', 'ammo', 'egg', 'crown', 'book', 'battery', 'feather', 'wood', 'stone', 'fish', 'milk', 'bread'];
/* speed, health, damage and style of an enemy that is sent out or made by a rule */
const FOE = { zombie: [2, 5, 1, 'chase'], mummy: [2.3, 6, 1, 'chase'], alien: [2.8, 3, 1, 'shoot'], ghost: [2.8, 3, 1, 'chase'], bat: [4.2, 1, 1, 'chase'], spider: [4, 2, 1, 'chase'], golem: [2, 14, 2, 'chase'], goblin: [3.4, 3, 1, 'chase'], skeleton: [2.6, 5, 1, 'chase'], slime: [2.2, 2, 1, 'chase'], drone: [3, 2, 1, 'shoot'], robot: [2.4, 8, 2, 'chase'] };
G.foeStats = id => { const a = G.ASSETS[id] || {}, own = (a.beh || []).find(b => b.t === 'enemy'); if (own) { const e = G.beh({ b: [own] }, 'enemy'); return [e.speed, e.health, e.damage, e.ai]; } const k = a.root || id; if (FOE[k]) return FOE[k]; const h = a.h || 1.6, big = h > 2; return a.rig === 'drone' ? [2.8, 2, 1, 'shoot'] : a.rig === 'bat' ? [4, 1, 1, 'chase'] : a.rig === 'slime' ? [2.4, big ? 6 : 2, 1, 'chase'] : a.rig === 'quad' ? big ? [3.4, 16, 2, 'chase'] : [4, 4, 1, 'chase'] : big ? [2, 14, 2, 'chase'] : a.ranged ? [2.6, 3, 1, 'shoot'] : a.sword ? [3.1, 4, 1, 'chase'] : [2.8, 3, 1, 'chase']; };
G.itemAsset = i => ({ fruit: 'basket', ring: 'goldring', ammo: 'ammobox', battery: 'batterypack', wood: 'woodlog', stone: 'stonechunk', milk: 'milkcan', sunflower: 'sunflower' }[i] || (G.ASSETS[i] ? i : 'coin'));
G.BEH = {
  player: { name: 'Player', info: 'The one you control', p: { kind: sel('Plays as', 'platformer', ['platformer', 'adventure', 'fighter', 'farmer', 'driver', 'shooter', 'runner', 'roller', 'pilot', 'captain']), speed: num('Speed', 7, 1, 80, .5), jump: num('Jump height', 2.6, 0, 12), double: yes('Double jump', true), health: num('Health', 5, 1, 100, 1), damage: num('Attack damage', 1, 0, 50, 1), dash: yes('Can dash', false), glide: yes('Can glide', false), walljump: yes('Wall jump', false), swim: yes('Can swim', false) } },
  collect: { name: 'Can be collected', info: 'Walk or drive into it to pick it up', p: { item: sel('Item', 'coin', G.ITEMS), value: num('Score', 1, 0, 1000, 1), respawn: num('Comes back after (s)', 0, 0, 300, 1) } },
  goal: { name: 'Finish', info: 'Reaching it wins the game', p: { item: sel('Needs item', 'none', ['none', ...G.ITEMS]), count: num('How many', 0, 0, 500, 1), text: txt('Win message', 'You made it!') } },
  checkpoint: { name: 'Checkpoint', info: 'You come back here after a fall', p: {} },
  hazard: { name: 'Hurts on touch', info: 'Takes health from the player', p: { damage: num('Damage', 1, 1, 100, 1) } },
  bounce: { name: 'Bounces', info: 'Throws the player into the air', p: { power: num('Bounce height', 6, 1, 40, .5) } },
  boost: { name: 'Speed boost', info: 'Pushes a car or runner forward', p: { power: num('Boost', 14, 1, 60, 1) } },
  mover: { name: 'Moves back and forth', info: 'Good for platforms, saws and lifts', p: { dx: num('Move X', 4, -100, 100, .5), dy: num('Move Y', 0, -100, 100, .5), dz: num('Move Z', 0, -100, 100, .5), time: num('Seconds one way', 3, .2, 60), wait: num('Wait at the ends', .4, 0, 20), phase: num('Start offset', 0, 0, 1, .05) } },
  spin: { name: 'Spins', info: 'Turns all the time', p: { axis: sel('Axis', 'y', ['x', 'y', 'z']), speed: num('Degrees a second', 60, -720, 720, 5) } },
  enemy: { name: 'Enemy', info: 'Hunts or guards', p: { ai: sel('Behavior', 'chase', ['chase', 'patrol', 'shoot']), speed: num('Speed', 3.2, 0, 20), health: num('Health', 3, 1, 200, 1), damage: num('Damage', 1, 0, 50, 1), sight: num('Sees you from (m)', 16, 1, 200, 1), drop: sel('Drops', 'none', ['none', 'coin', 'gem', 'heart']) } },
  spawner: { name: 'Sends out enemies', info: 'Each wave starts when the last one is beaten', p: { what: { label: 'Enemy', d: 'goblin', get opts() { return Object.values(G.ASSETS).filter(a => a.enemy).map(a => [a.id, a.name]).sort((x, y) => x[1].localeCompare(y[1])); } }, count: num('In wave 1', 2, 1, 50, 1), grow: num('More each wave', 1, 0, 20, 1), waves: num('Waves', 5, 1, 100, 1), every: num('Seconds between', 1.2, .1, 30) } },
  wander: { name: 'Wanders around', info: 'For animals and villagers', p: { speed: num('Speed', 1, .1, 10), radius: num('Roams within (m)', 6, 1, 100, .5) } },
  racer: { name: 'Computer racer', info: 'Drives along the road', p: { speed: num('Top speed', 34, 5, 90, 1), skill: num('Skill', .8, .1, 1, .05) } },
  crop: { name: 'Grows crops', info: 'Plant, water, harvest', p: { kind: sel('Starts with', 'empty', ['empty', 'carrot', 'pumpkin', 'corn', 'tomato', 'wheat', 'strawberry', 'cabbage', 'sunflower']), grow: num('Seconds to grow', 18, 2, 600, 1) } },
  sell: { name: 'Sells your harvest', info: 'Turns crops and fruit into coins', p: { rate: num('Price x', 1, .1, 10) } },
  door: { name: 'Locked gate', info: 'Opens when you bring the item', p: { item: sel('Needs item', 'key', G.ITEMS), count: num('How many', 1, 1, 500, 1), keep: yes('Keep the item', false) } },
  talk: { name: 'Shows a message', info: 'Appears when you stand close', p: { text: txt('Message', 'Hello there!'), range: num('From (m)', 3, 1, 50, .5) } },
  zone: { name: 'Named zone', info: 'Use it in a game rule', p: { name: txt('Zone name', 'zone 1') } },
  physics: { name: 'Falls and tumbles', info: 'Can be pushed and knocked over', p: { mass: num('Weight (kg)', 10, .1, 5000, 1) } },
  breakable: { name: 'Can be smashed', info: 'Breaks when hit', p: { health: num('Hits', 1, 1, 50, 1), drop: sel('Drops', 'coin', ['none', 'coin', 'gem', 'heart', 'star']) } },
  light: { name: 'Gives light', info: 'A lamp or a glow', p: { color: col('Colour', '#ffd9a0'), power: num('Brightness', 20, 0, 400, 1), range: num('Reach (m)', 14, 1, 100, 1), y: num('Height', 0, -10, 20), flicker: yes('Flickers', false) } },
  emitter: { name: 'Particles', info: 'Fire, smoke, sparkles, snow', p: { kind: sel('Kind', 'fire', ['fire', 'smoke', 'sparkle', 'fireflies', 'snow', 'water', 'dust', 'rain', 'bubbles', 'leaves', 'steam', 'confetti', 'magic', 'embers']), rate: num('Amount', 1, .1, 6), y: num('Height', .2, -5, 20) } }
};
Object.assign(G.BEH, {
  teleport: { name: 'Teleports you', info: 'Moves the player to another object', p: { to: obj('To') } },
  wind: { name: 'Blows', info: 'Pushes the player. Good for lift fans', p: { dx: num('Push X', 0, -60, 60, 1), dy: num('Push up', 34, -60, 90, 1), dz: num('Push Z', 0, -60, 60, 1), reach: num('Reaches up (m)', 7, 0, 60, .5) } },
  conveyor: { name: 'Carries you along', info: 'Moves whatever stands on it', p: { speed: num('Speed', 5, -30, 30, .5) } },
  crumble: { name: 'Falls when stood on', info: 'Shakes, drops, then comes back', p: { delay: num('Holds for (s)', .7, .1, 10), back: num('Comes back after (s)', 4, 0, 60, .5) } },
  ladder: { name: 'Can be climbed', info: 'Walk into it and push forward', p: { speed: num('Climbing speed', 4, .5, 20, .5) } },
  slippery: { name: 'Slippery', info: 'Feet and tyres lose their grip', p: { grip: num('Grip', .12, .01, 1, .01) } },
  swing: { name: 'Swings', info: 'Like a pendulum', p: { angle: num('Angle', 62, 1, 180, 1), time: num('Seconds a swing', 2.4, .3, 30), phase: num('Start offset', 0, 0, 1, .05) } },
  orbit: { name: 'Circles round', info: 'Flies in a ring round its place', p: { radius: num('Radius (m)', 4, .1, 100, .5), seconds: num('Seconds a turn', 6, .5, 120, .5), phase: num('Start offset', 0, 0, 1, .05) } },
  pulse: { name: 'Grows and shrinks', info: 'Breathes in and out', p: { amount: num('How much', .25, .01, 3, .05), seconds: num('Seconds', 1.6, .1, 30) } },
  lookat: { name: 'Watches the player', info: 'Always turns to face you', p: {} },
  timed: { name: 'Switches on and off', info: 'Comes and goes on a timer', p: { on: num('On for (s)', 2, .1, 60), off: num('Off for (s)', 1.6, .1, 60), phase: num('Start offset', 0, 0, 1, .05), part: { label: '', d: '', hidden: 1 } } },
  turret: { name: 'Shoots at you', info: 'Aims and fires from where it stands', p: { every: num('Seconds between shots', 1.5, .1, 30), damage: num('Damage', 1, 1, 50, 1), range: num('Range (m)', 20, 2, 200, 1), speed: num('Shot speed', 15, 2, 80, 1) } },
  bomb: { name: 'Explodes', info: 'Goes off when touched, hit or shot', p: { fuse: num('Fuse (s)', .7, 0, 20), radius: num('Blast (m)', 4.5, 1, 40, .5), damage: num('Damage', 2, 1, 50, 1) } },
  powerup: { name: 'Gives a power', info: 'For a short time', p: { kind: sel('Power', 'speed', ['speed', 'shield', 'magnet', 'jump', 'giant', 'float']), seconds: num('Lasts (s)', 9, 1, 120, 1), respawn: num('Comes back after (s)', 14, 0, 300, 1) } },
  heal: { name: 'Heals you', info: 'While you stand in it', p: { amount: num('Health', 1, 1, 50, 1), every: num('Every (s)', 1, .1, 30) } },
  gravity: { name: 'Changes gravity', info: 'Inside this area', p: { scale: num('Gravity', .3, -1, 4, .05) } },
  button: { name: 'Button', info: 'Step on it to change something', p: { target: obj('Changes'), does: sel('What happens', 'open', ['open', 'show', 'hide', 'toggle']), hold: yes('Only while pressed', false) } },
  shop: { name: 'Sells things', info: 'Trade coins for an item', p: { item: sel('Sells', 'potion', G.ITEMS), price: num('Price', 10, 0, 9999, 1), amount: num('How many', 1, 1, 100, 1) } },
  quest: { name: 'Gives a task', info: 'Bring items, get a reward', p: { text: txt('Asks', 'Could you bring me some wood?'), item: sel('Wants', 'wood', G.ITEMS), count: num('How many', 3, 1, 500, 1), reward: sel('Reward', 'coin', G.ITEMS), rewardn: num('Reward amount', 10, 1, 9999, 1), done: txt('Says thanks', 'Thank you!') } },
  gather: { name: 'Can be harvested', info: 'Chop, mine or pick it with E', p: { item: sel('Gives', 'wood', G.ITEMS), hits: num('Hits needed', 3, 1, 50, 1), respawn: num('Grows back after (s)', 20, 0, 600, 1), tool: txt('Button says', 'Chop') } },
  craft: { name: 'Makes things', info: 'Turns items into something new', p: { a: sel('Needs', 'wood', G.ITEMS), an: num('Amount', 3, 1, 100, 1), b: sel('And', 'stone', G.ITEMS), bn: num('Amount', 1, 0, 100, 1), makes: sel('Makes', 'key', G.ITEMS), n: num('Amount', 1, 1, 100, 1) } },
  fishing: { name: 'Fishing spot', info: 'Cast with E and wait', p: { item: sel('Catch', 'fish', G.ITEMS), seconds: num('Seconds to wait', 3, .5, 60, .5) } },
  produce: { name: 'Makes items over time', info: 'Hens lay eggs, cows give milk', p: { item: sel('Item', 'egg', G.ITEMS), every: num('Every (s)', 14, 1, 600, 1) } },
  gate: { name: 'Ring to pass', info: 'Go through them in order', p: { order: num('Number', 1, 1, 999, 1) } },
  boss: { name: 'Boss', info: 'A big enemy with a health bar', p: { title: txt('Name', 'The Stone King'), health: num('Health', 30, 1, 9999, 1), damage: num('Damage', 2, 1, 100, 1), speed: num('Speed', 2.6, 0, 20), summon: sel('Calls for help', 'none', ['none', 'goblin', 'skeleton', 'slime', 'bat', 'spider', 'zombie']) } },
  companion: { name: 'Follows the player', info: 'A pet or a friend', p: { speed: num('Speed', 7.5, 1, 40, .5), distance: num('Keeps back (m)', 2.2, .5, 20), fetch: yes('Fetches items', true) } },
  target: { name: 'Target', info: 'Hit or shoot it for points', p: { score: num('Points', 5, 0, 1000, 1), respawn: num('Comes back after (s)', 4, 0, 300, 1) } }
});
G.beh = (o, t) => { const b = (o.b || []).find(x => x.t === t); if (!b) return null; const r = { t }; const d = G.BEH[t].p; for (const k in d) r[k] = b[k] === undefined ? d[k].d : b[k]; return r; };

/* ---------------- colliders: boxes, upright cylinders and spheres, plus the ground */
const _a = new V3(), _b = new V3(), _p = new V3(), _q = new V3(), _d = new V3();
class Col {
  constructor(kind, c, q, h, r, id) { this.k = kind; this.c = c; this.q = q; this.iq = q.clone().invert(); this.h = h; this.r = r; this.id = id; this.box(); }
  box() { const h = this.k === 'box' ? this.h : new V3(this.r, this.k === 'cyl' ? this.h.y : this.r, this.r), e = this.e || (this.e = new V3()), m = _m.makeRotationFromQuaternion(this.q).elements; e.set(Math.abs(m[0]) * h.x + Math.abs(m[4]) * h.y + Math.abs(m[8]) * h.z, Math.abs(m[1]) * h.x + Math.abs(m[5]) * h.y + Math.abs(m[9]) * h.z, Math.abs(m[2]) * h.x + Math.abs(m[6]) * h.y + Math.abs(m[10]) * h.z); }
  set(p, q) { this.c.copy(p); this.q.copy(q); this.iq.copy(q).invert(); this.box(); }
  clampL(p, o) { const h = this.h; if (this.k === 'box') return o.set(clamp(p.x, -h.x, h.x), clamp(p.y, -h.y, h.y), clamp(p.z, -h.z, h.z)); if (this.k === 'cyl') { const l = Math.hypot(p.x, p.z), s = l > this.r ? this.r / l : 1; return o.set(p.x * s, clamp(p.y, -h.y, h.y), p.z * s); } const l = p.length(); return o.copy(p).multiplyScalar(l > this.r ? this.r / l : 1); }
  /* upright capsule from a to b with radius r. Fills out.n (push direction) and out.d (push distance) */
  capsule(a, b, r, out) {
    if (Math.abs(a.x - this.c.x) > this.e.x + r || Math.abs(a.z - this.c.z) > this.e.z + r || a.y - r > this.c.y + this.e.y || b.y + r < this.c.y - this.e.y) return false;
    _a.copy(a).sub(this.c).applyQuaternion(this.iq); _b.copy(b).sub(this.c).applyQuaternion(this.iq); _d.copy(_b).sub(_a); const L = _d.lengthSq(); let t = L ? clamp(-_a.dot(_d) / L, 0, 1) : 0;
    for (let i = 0; i < 7; i++) { _p.copy(_a).addScaledVector(_d, t); this.clampL(_p, _q); const n = L ? clamp(_p.copy(_q).sub(_a).dot(_d) / L, 0, 1) : 0; if (Math.abs(n - t) < 1e-4) { t = n; break; } t = n; }
    _p.copy(_a).addScaledVector(_d, t); this.clampL(_p, _q); const n = out.n.copy(_p).sub(_q), l = n.length();
    if (l > 1e-5) { if (l >= r) return false; n.multiplyScalar(1 / l); out.d = r - l; }
    else { const h = this.h; if (this.k === 'box') { const x = h.x - Math.abs(_p.x), y = h.y - Math.abs(_p.y), z = h.z - Math.abs(_p.z); if (y <= x && y <= z || y < .35 && _p.y > 0) { n.set(0, Math.sign(_p.y) || 1, 0); out.d = y + r; } else if (x < z) { n.set(Math.sign(_p.x) || 1, 0, 0); out.d = x + r; } else { n.set(0, 0, Math.sign(_p.z) || 1); out.d = z + r; } } else if (this.k === 'cyl') { const y = h.y - Math.abs(_p.y), q = Math.hypot(_p.x, _p.z), x = this.r - q; if (y < x || y < .35 && _p.y > 0) { n.set(0, Math.sign(_p.y) || 1, 0); out.d = y + r; } else { n.set(_p.x / (q || 1), 0, q ? _p.z / q : 1); out.d = x + r; } } else { const q = _p.length(); n.copy(_p).multiplyScalar(q ? 1 / q : 0); if (!q) n.set(0, 1, 0); out.d = this.r - q + r; } }
    n.applyQuaternion(this.q); return true;
  }
  ray(o, d, max) {
    _a.copy(o).sub(this.c).applyQuaternion(this.iq); _b.copy(d).applyQuaternion(this.iq);
    if (this.k === 'box') { let t0 = 0, t1 = max, ax = -1, sg = 1; for (let i = 0; i < 3; i++) { const O = _a.getComponent(i), D = _b.getComponent(i), h = this.h.getComponent(i); if (Math.abs(D) < 1e-7) { if (Math.abs(O) > h) return null; continue; } let u = (-h - O) / D, v = (h - O) / D, s = -1; if (u > v) { [u, v] = [v, u]; s = 1; } if (u > t0) { t0 = u; ax = i; sg = s; } if (v < t1) t1 = v; if (t0 > t1) return null; } if (ax < 0) return null; const n = new V3(); n.setComponent(ax, sg); return { t: t0, n: n.applyQuaternion(this.q) }; }
    if (this.k === 'sph') { const B = _a.dot(_b), c = _a.lengthSq() - this.r * this.r, D = B * B - c; if (D < 0) return null; const t = -B - Math.sqrt(D); if (t < 0 || t > max) return null; return { t, n: new V3().copy(_a).addScaledVector(_b, t).normalize().applyQuaternion(this.q) }; }
    const A = _b.x * _b.x + _b.z * _b.z; let best = null; if (A > 1e-7) { const B = _a.x * _b.x + _a.z * _b.z, c = _a.x * _a.x + _a.z * _a.z - this.r * this.r, D = B * B - A * c; if (D >= 0) { const t = (-B - Math.sqrt(D)) / A, y = _a.y + _b.y * t; if (t >= 0 && t <= max && Math.abs(y) <= this.h.y) best = { t, n: new V3(_a.x + _b.x * t, 0, _a.z + _b.z * t).normalize() }; } }
    if (Math.abs(_b.y) > 1e-7) { const s = _b.y < 0 ? 1 : -1, t = (s * this.h.y - _a.y) / _b.y, x = _a.x + _b.x * t, z = _a.z + _b.z * t; if (t >= 0 && t <= max && x * x + z * z <= this.r * this.r && (!best || t < best.t)) best = { t, n: new V3(0, s, 0) }; } if (best) best.n.applyQuaternion(this.q); return best;
  }
}
const _m = new T.Matrix4(); G.Col = Col;

/* ---------------- particles */
class Particles {
  constructor(scene, add, max = 1800) {
    this.max = max; this.l = []; const g = this.g = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.A = new T.InstancedBufferAttribute(new Float32Array(max * 4), 4).setUsage(T.DynamicDrawUsage); this.B = new T.InstancedBufferAttribute(new Float32Array(max * 4), 4).setUsage(T.DynamicDrawUsage); this.D = new T.InstancedBufferAttribute(new Float32Array(max * 2), 2).setUsage(T.DynamicDrawUsage); g.setAttribute('iA', this.A); g.setAttribute('iB', this.B); g.setAttribute('iD', this.D); g.instanceCount = 0;
    this.m = new T.Mesh(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: add ? T.AdditiveBlending : T.NormalBlending, vertexShader: `attribute vec4 iA,iB;attribute vec2 iD;varying vec2 vU;varying vec4 vC;varying float vS;void main(){vU=position.xy;vC=iB;vS=iD.y;float c=cos(iD.x),s=sin(iD.x);vec4 p=viewMatrix*vec4(iA.xyz,1.);p.xy+=vec2(position.x*c-position.y*s,position.x*s+position.y*c)*iA.w;gl_Position=projectionMatrix*p;}`,
      fragmentShader: `varying vec2 vU;varying vec4 vC;varying float vS;float h(vec2 p){p=fract(p*vec2(.1031,.113));p+=dot(p,p.yx+33.3);return fract(p.x*p.y*51.7);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){float d=length(vU);float a=vS>2.5&&vS<3.5?smoothstep(.045,.0,abs(vU.x))*smoothstep(1.,.5,abs(vU.y)):vS>3.5&&vS<4.5?step(abs(vU.x),.9)*step(abs(vU.y),.55):vS<0.?smoothstep(1.,.2,d+(n(vU*2.6-vS*9.)*.6+n(vU*6.-vS*4.)*.3-.45)*.9):smoothstep(1.,.0,d);if(vS>5.)a=pow(max(0.,1.-d),2.5)+smoothstep(.09,.0,abs(vU.x))*smoothstep(1.,.0,abs(vU.y))*.6+smoothstep(.09,.0,abs(vU.y))*smoothstep(1.,.0,abs(vU.x))*.6;gl_FragColor=vec4(vC.rgb,vC.a*a);if(gl_FragColor.a<.004)discard;}` })); this.m.frustumCulled = false; this.m.renderOrder = 20; this.m.raycast = () => { }; scene.add(this.m);
  }
  add(o) { if (this.l.length >= this.max) this.l.shift(); this.l.push(o); }
  tick(dt, cam) {
    const L = this.l; let k = 0; for (let i = 0; i < L.length; i++) { const p = L[i]; p.a += dt; if (p.a >= p.life) continue; p.vy -= (p.g || 0) * dt; const dr = Math.exp(-(p.drag || 0) * dt); p.vx *= dr; p.vy *= dr; p.vz *= dr; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.r += (p.vr || 0) * dt; L[k++] = p; } L.length = k; const c = cam.position; if (this.sort !== false) L.sort((a, b) => (b.x - c.x) ** 2 + (b.y - c.y) ** 2 + (b.z - c.z) ** 2 - (a.x - c.x) ** 2 - (a.y - c.y) ** 2 - (a.z - c.z) ** 2);
    const A = this.A.array, B = this.B.array, D = this.D.array; L.forEach((p, i) => { const t = p.a / p.life; A[i * 4] = p.x; A[i * 4 + 1] = p.y; A[i * 4 + 2] = p.z; A[i * 4 + 3] = lerp(p.s0, p.s1, t); const f = Math.min(1, t * (p.fin || 8)) * (1 - t) ** (p.fade || 1); B[i * 4] = lerp(p.c0[0], p.c1[0], t); B[i * 4 + 1] = lerp(p.c0[1], p.c1[1], t); B[i * 4 + 2] = lerp(p.c0[2], p.c1[2], t); B[i * 4 + 3] = p.al * f; D[i * 2] = p.r; D[i * 2 + 1] = p.sh; }); this.A.needsUpdate = this.B.needsUpdate = this.D.needsUpdate = true; this.g.instanceCount = L.length;
  }
}
const R = Math.random, rr = (a, b) => a + R() * (b - a), rgb = h => { const c = new T.Color(h); return [c.r, c.g, c.b]; };
const FIRE0 = [3.6, 1.7, .5], FIRE1 = [1.6, .16, .02];
class FX {
  constructor(scene) { this.add = new Particles(scene, true, 1500); this.add.sort = false; this.mix = new Particles(scene, false, 1200); }
  emit(kind, p, rate, dt, e) {
    e.acc = (e.acc || 0) + dt * rate * ({ fire: 34, smoke: 9, sparkle: 14, fireflies: 5, snow: 60, water: 90, dust: 14, rain: 260, bubbles: 9, leaves: 9, steam: 16, confetti: 26, magic: 20, embers: 18 }[kind] || 10); let n = Math.min(kind === 'rain' ? 30 : 12, Math.floor(e.acc)); e.acc -= Math.floor(e.acc); while (n-- > 0) this.one(kind, p);
  }
  one(kind, p) {
    const b = { a: 0, r: rr(0, 6.28), vr: rr(-1, 1), vx: 0, vy: 0, vz: 0, x: p.x, y: p.y, z: p.z, al: 1, sh: 1 };
    if (kind === 'fire') { const a = rr(0, 6.28), d = rr(0, .26); this.add.add({ ...b, x: p.x + Math.cos(a) * d, z: p.z + Math.sin(a) * d, vy: rr(1, 2.1), vx: -Math.cos(a) * d * .8, vz: -Math.sin(a) * d * .8, life: rr(.45, .95), s0: rr(.22, .36), s1: .05, c0: FIRE0, c1: FIRE1, al: .55, sh: -R() - .1, fin: 6 }); if (R() < .1) this.add.add({ ...b, vy: rr(1.6, 3), vx: rr(-.5, .5), vz: rr(-.5, .5), life: rr(.8, 1.6), s0: .03, s1: .01, c0: [5, 2, .5], c1: [3, .5, .1] }); if (R() < .1) this.mix.add({ ...b, y: p.y + .9, vy: rr(.8, 1.3), vx: rr(-.1, .3), life: rr(1.4, 2.4), s0: .25, s1: .9, c0: [.12, .11, .1], c1: [.25, .24, .23], al: .22, sh: -R() - .1 }); }
    else if (kind === 'smoke') this.mix.add({ ...b, x: p.x + rr(-.15, .15), z: p.z + rr(-.15, .15), vy: rr(.7, 1.3), vx: rr(0, .4), life: rr(2.4, 4), s0: .25, s1: 1.5, c0: [.55, .53, .5], c1: [.8, .8, .8], al: .38, sh: -R() - .1 });
    else if (kind === 'sparkle') this.add.add({ ...b, x: p.x + rr(-.8, .8), y: p.y + rr(0, 1.4), z: p.z + rr(-.8, .8), vy: rr(.1, .5), life: rr(.6, 1.4), s0: rr(.05, .14), s1: .01, c0: [3, 2.1, .8], c1: [2.4, 1.4, .4], r: 0, vr: 0, sh: 9, fin: 4 });
    else if (kind === 'fireflies') this.add.add({ ...b, x: p.x + rr(-5, 5), y: p.y + rr(.2, 2.4), z: p.z + rr(-5, 5), vx: rr(-.4, .4), vy: rr(-.12, .2), vz: rr(-.4, .4), life: rr(2.5, 5), s0: .07, s1: .05, c0: [2.2, 3, .6], c1: [1.8, 2.2, .3], fin: 2 });
    else if (kind === 'snow') this.mix.add({ ...b, x: p.x + rr(-16, 16), y: p.y + rr(8, 11), z: p.z + rr(-16, 16), vx: rr(-.6, .2), vy: rr(-1.7, -1), vz: rr(-.4, .4), life: 7, s0: .045, s1: .045, c0: [1.4, 1.45, 1.55], c1: [1.4, 1.45, 1.55], al: .9, fade: .3 });
    else if (kind === 'water') { const a = rr(0, 6.28), v = rr(.5, 1.1); this.mix.add({ ...b, vx: Math.cos(a) * v, vz: Math.sin(a) * v, vy: rr(5, 6.4), g: 9.8, life: rr(1, 1.35), s0: .05, s1: .11, c0: [.85, .95, 1], c1: [.7, .85, .92], al: .6 }); }
    else if (kind !== 'dust') this.one2(kind, p, b); else this.mix.add({ ...b, x: p.x + rr(-.2, .2), z: p.z + rr(-.2, .2), vx: rr(-.6, .6), vy: rr(.3, 1), vz: rr(-.6, .6), drag: 1.5, life: rr(.6, 1.2), s0: .18, s1: .85, c0: [.62, .53, .42], c1: [.7, .62, .52], al: .32, sh: -R() - .1 });
  }
  one2(kind, p, b) {
    if (kind === 'rain') this.mix.add({ ...b, r: 0, vr: 0, x: p.x + rr(-15, 15), y: p.y + rr(9, 13), z: p.z + rr(-15, 15), vy: rr(-24, -19), vx: -1.4, life: .62, s0: .42, s1: .42, c0: [.62, .74, .9], c1: [.62, .74, .9], al: .5, sh: 3, fade: .1 });
    else if (kind === 'bubbles') this.add.add({ ...b, x: p.x + rr(-.35, .35), z: p.z + rr(-.35, .35), vy: rr(.5, 1.1), vx: rr(-.15, .15), vz: rr(-.15, .15), life: rr(1, 2.2), s0: .05, s1: .12, c0: [.5, 1.3, .8], c1: [.4, .9, 1.1], al: .7 });
    else if (kind === 'leaves') this.mix.add({ ...b, x: p.x + rr(-9, 9), y: p.y + rr(4, 7), z: p.z + rr(-9, 9), vr: rr(-3, 3), vx: rr(-.9, .3), vy: rr(-1.1, -.6), vz: rr(-.5, .5), life: rr(5, 7), s0: .1, s1: .1, c0: [.85, rr(.25, .55), .08], c1: [.7, .3, .06], al: 1, fade: .3, sh: 4 });
    else if (kind === 'steam') this.mix.add({ ...b, vy: rr(2.4, 3.6), vx: rr(-.3, .3), vz: rr(-.3, .3), drag: .8, life: rr(.8, 1.5), s0: .14, s1: 1, c0: [.92, .94, .96], c1: [1, 1, 1], al: .32, sh: -R() - .1 });
    else if (kind === 'confetti') { const c = [[1, .25, .4], [1, .75, .1], [.2, .6, 1], [.35, .9, .35], [.7, .35, 1]][R() * 5 | 0]; this.mix.add({ ...b, vr: rr(-9, 9), vx: rr(-2.6, 2.6), vy: rr(5, 9), vz: rr(-2.6, 2.6), g: 7, drag: 1.1, life: rr(1.6, 2.8), s0: .09, s1: .09, c0: c, c1: c, al: 1, fade: .3, sh: 4 }); }
    else if (kind === 'magic') { const a = rr(0, 6.28), d = rr(.4, 1.1); this.add.add({ ...b, x: p.x + Math.cos(a) * d, z: p.z + Math.sin(a) * d, vx: -Math.sin(a) * 1.1, vz: Math.cos(a) * 1.1, vy: rr(.5, 1.5), life: rr(.8, 1.7), s0: .1, s1: .01, c0: [1.8, .8, 3], c1: [.6, .8, 3], sh: 9, r: 0, vr: 0 }); }
    else if (kind === 'embers') this.add.add({ ...b, x: p.x + rr(-6, 6), y: p.y + rr(0, 2), z: p.z + rr(-6, 6), vx: rr(-.4, .6), vy: rr(.5, 1.6), vz: rr(-.4, .4), life: rr(1.6, 3.4), s0: .045, s1: .01, c0: [4, 1.5, .3], c1: [2.4, .3, .05] });
  }
  burst(p, o = {}) { const c = rgb(o.color || '#ffd35a'), k = o.glow === undefined ? 3 : o.glow, S = k ? this.add : this.mix; for (let i = 0; i < (o.n || 16); i++) { const a = rr(0, 6.28), v = rr(.4, 1) * (o.v || 4), u = rr(-.2, 1); S.add({ a: 0, r: 0, x: p.x, y: p.y, z: p.z, vx: Math.cos(a) * v * Math.sqrt(1 - u * u * .8), vz: Math.sin(a) * v * Math.sqrt(1 - u * u * .8), vy: u * v + (o.up || 1), g: o.g === undefined ? 7 : o.g, drag: 1.2, life: rr(.35, .9) * (o.life || 1), s0: (o.s || .1) * rr(.6, 1.2), s1: .01, c0: c.map(x => x * (k || 1) + (k ? .3 : 0)), c1: c.map(x => x * (k || 1) * .6), al: 1, sh: o.star ? 9 : 1, fin: 30 }); } }
  puff(p, n = 6, s = 1) { for (let i = 0; i < n; i++) { this.one('dust', p); const q = this.mix.l[this.mix.l.length - 1]; q.s0 *= s; q.s1 *= s; } }
  tick(dt, cam) { this.add.tick(dt, cam); this.mix.tick(dt, cam); }
  clear() { this.add.l.length = this.mix.l.length = 0; }
}
G.FX = FX;

/* ---------------- world */
G.newProject = (name = 'New game') => ({ v: 1, id: 'p' + Date.now().toString(36) + Math.floor(Math.random() * 1e4).toString(36), name, credit: 'Produced by Jack Orville Rose Jr.',
  world: { sky: 'clear', hour: 10.2, sunAngle: 0, cloud: .42, haze: .3, fog: .3, sun: 1, ambient: 1, tint: '#ffffff', look: 'vivid', exposure: 1, bloom: .3, size: 200, water: false, waterY: -1, waterColor: '#39b0a6', grass: 1, grassTip: '#a9bf4e', grassBase: '#4e7a1f', wind: 1, dayLength: 0, weather: 'none' },
  game: { title: name, camera: 'follow', dist: 7, height: 2.2, fov: 55, timeLimit: 0, laps: 3, lives: 3, accent: '#f0b429', intro: '', hudScore: true, hudTimer: true, hudHealth: true, hudMap: false, music: 'none', difficulty: 'normal' },
  terrain: { h: '', p: '' }, roads: [], objects: [], rules: [] });
/* heights as 16-bit, paint as bytes, both base64 */
const b64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode.apply(null, u8.subarray(i, i + 8192)); return btoa(s); }, un64 = s => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; };
const rle = u8 => { const o = []; for (let i = 0; i < u8.length;) { let n = 1; while (n < 255 && i + n < u8.length && u8[i + n] === u8[i]) n++; o.push(n, u8[i]); i += n; } return Uint8Array.from(o); }, unrle = (u, len) => { const o = new Uint8Array(len); let k = 0; for (let i = 0; i < u.length; i += 2) { o.fill(u[i + 1], k, k + u[i]); k += u[i]; } return o; };
G.packTerrain = t => { let flat = true; const n = t.h0.length, lo = new Uint8Array(n), hi = new Uint8Array(n); let pv = 0; for (let i = 0; i < n; i++) { const v = Math.round(clamp(t.h0[i], -160, 160) * 200); if (v) flat = false; const d = v - pv; pv = v; const u = d & 0xffff; lo[i] = u & 255; hi[i] = u >> 8; } const pl = new Uint8Array(n * 4); let any = false; for (let l = 0; l < 4; l++) for (let i = 0; i < n; i++) { const v = t.p[i * 4 + l]; if (v) any = true; pl[l * n + i] = v; } return { h: flat ? '' : b64(rle(hi)) + '.' + b64(lo), p: any ? b64(rle(pl)) : '' }; };
G.unpackTerrain = (d, t) => { const n = t.h0.length; t.h0.fill(0); t.p.fill(0); if (d && d.h) { const [a, b] = d.h.split('.'), hi = unrle(un64(a), n), lo = un64(b); let pv = 0; for (let i = 0; i < n; i++) { let v = hi[i] << 8 | lo[i]; if (v > 32767) v -= 65536; pv += v; t.h0[i] = pv / 200; } } if (d && d.p) { const p = unrle(un64(d.p), n * 4); for (let l = 0; l < 4; l++) for (let i = 0; i < n; i++) t.p[i * 4 + l] = p[l * n + i]; } };

/* a game can hold several levels. The open one lives in the project itself, the rest wait in p.levels */
const LV = ['world', 'terrain', 'roads', 'objects', 'rules', 'view', 'cam']; G.LEVEL_KEYS = LV;
G.levelCount = p => p.levels ? p.levels.length : 1;
G.pickLevel = (p, i) => { if (!p.levels || i === (p.at || 0)) return p.cam ? { ...p, game: { ...p.game, ...p.cam } } : p; const l = p.levels[i], q = { ...p, at: i }; for (const k of LV) if (l[k] !== undefined) q[k] = l[k]; q.game = { ...p.game, ...(l.cam || {}) }; return q; };
class World {
  constructor(screen, o = {}) {
    this.screen = screen; this.r = screen.r; this.scene = new T.Scene(); this.cam = new T.PerspectiveCamera(55, 1.7, .1, 1600); this.scene.fog = new T.FogExp2('#fff', .002); this.tex = new G.TexLib(this.r, o.tex || 1024); this.mats = new G.MatLib(this.tex); this.objs = new Map(); this.roads = []; this.roadM = new T.Group(); this.scene.add(this.roadM); this.waterY = -999; this.editor = !!o.editor; this.root = new T.Group(); this.scene.add(this.root);
    this.sky = new G.Sky(this.r, this.scene); this.terrain = new G.Terrain(this); this.grass = new G.Grass(this); this.water = new G.Water(this); this.fx = new FX(this.scene); this.time = 0; this.q = o.quality || { shadow: 4096, grass: 70000, ext: 46 }; this.mats.onrefresh = () => { this.terrain.refreshTex && this.terrain.refreshTex(); this.setRoads(this.proj.roads); }; screen.setup(this.scene, this.cam);
  }
  load(p) { this.proj = p; G.useVariants(p); for (const id of [...this.objs.keys()]) this.remove(id); this.fx.clear(); G.unpackTerrain(p.terrain, this.terrain); this.applyWorld(true); for (const o of p.objects) this.add(o); this.setRoads(p.roads); }
  applyWorld(first) {
    const w = this.proj.world; this.sky.set(w); this.terrain.LT.forEach((c, i) => c.set(w.land && w.land[i] || '#ffffff')); this.waterY = w.water ? w.waterY : -999; this.water.set(w.water, w.waterY, w.waterColor, w.size); const r = this.r; r.toneMapping = { vivid: T.ACESFilmicToneMapping, soft: T.AgXToneMapping, neutral: T.NeutralToneMapping }[w.look] || T.ACESFilmicToneMapping; r.toneMappingExposure = w.exposure * (w.look === 'soft' ? 1.35 : 1); this.screen.bloom = w.bloom; this.mats.wind.value = w.wind; const g = this.grass; g.u.tS.value = w.size; g.u.uB.value.set(w.grassTip); g.u.uA.value.set(w.grassBase); g.u.uH.value = .42 * Math.min(1.6, w.grass || 0); const n = w.grass > 0 ? this.q.grass : 0; if (n !== g.count) g.build(n, n > 40000 ? 46 : 32); this.sky.setShadow(this.q.shadow, this.q.ext * (w.size > 300 ? 1.6 : 1));
    if (!first && this.terrain.mesh) this.terrain.build(w.size);
  }
  setRoads(rs) { for (const m of [...this.roadM.children]) { m.geometry.dispose(); m.material.dispose(); this.roadM.remove(m); } this.roads = rs.filter(r => r.pts.length > 1).map(r => new G.Road(this, r)); for (const r of this.roads) this.roadM.add(r.build()); this.terrain.build(this.proj.world.size); }
  maskGrass() { /* no blades inside buildings, plots and other solid things */
    const t = this.terrain, n = G.TN, s = t.size / (n - 1); for (const e of this.objs.values()) { const a = e.asset; if (a.ghost || !(a.place === 'ground' || G.BUILT.has(G.kindOf(a)) || G.kindOf(a) === 'Shapes' || a.id === 'startgate' || a.id === 'grandstand' || a.id === 'boostpad')) continue; const o = e.o, bb = e.bb; if (!bb) continue; if (Math.abs(o.p[1] - t.at(o.p[0], o.p[2])) > 1) continue; const c = Math.cos(o.r[1] * D2R), q = Math.sin(o.r[1] * D2R), hx = (bb.max.x - bb.min.x) / 2 * o.s[0], hz = (bb.max.z - bb.min.z) / 2 * o.s[2], R = Math.hypot(hx, hz) + s; if (hx * hz < .5 || G.BUILT.has(G.kindOf(a)) && hx * hz < 1.2) continue; const i0 = Math.max(0, Math.floor((o.p[0] - R + t.size / 2) / s)), i1 = Math.min(n - 1, Math.ceil((o.p[0] + R + t.size / 2) / s)), j0 = Math.max(0, Math.floor((o.p[2] - R + t.size / 2) / s)), j1 = Math.min(n - 1, Math.ceil((o.p[2] + R + t.size / 2) / s)); for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) { const x = i * s - t.size / 2 - o.p[0], z = j * s - t.size / 2 - o.p[2], lx = x * c - z * q, lz = x * q + z * c; if (Math.abs(lx) < hx + s * .55 && Math.abs(lz) < hz + s * .55) t.gT[j * n + i] = 0; } } t.gTex.needsUpdate = true; }
  materials(o, node, asset) { return node.mats.map(m => m.tint ? this.mats.get(o.mat || m.mat, o.color || m.def) : this.mats.get(m.mat, '#ffffff')); }
  add(o) {
    const asset = G.ASSETS[o.asset] || G.ASSETS.box, k = G.geo(asset.id), g = new T.Group(), nodes = {}; for (const n of k.nodes) { const m = n.geo.attributes.position.count && !k.skin ? new T.Mesh(n.geo, this.materials(o, n, asset)) : new T.Group(); if (m.isMesh) { m.castShadow = !asset.zone && asset.id !== 'boostpad' && !(G.kindOf(asset) === 'Lights and effects' && asset.ghost); m.receiveShadow = true; } m.position.set(...n.pos); m.name = n.name; m.userData.id = o.id; nodes[n.name] = m; (n.parent ? nodes[n.parent] : g).add(m); }
    if (asset.zone) { const m = nodes.Body; m.material = new T.MeshBasicMaterial({ color: asset.zone, transparent: true, opacity: .16, depthWrite: false, side: T.DoubleSide }); m.add(new T.LineSegments(new T.EdgesGeometry(m.geometry, 30), new T.LineBasicMaterial({ color: asset.zone }))); }
    const e = { o, g, nodes, asset, k, bb: new T.Box3(), lod: G.hasLod(asset.id) ? 0 : -1 }; for (const n of k.nodes) if (n.geo.boundingBox) e.bb.union(n.parent ? n.geo.boundingBox.clone().translate(new V3(0, .8, 0)) : n.geo.boundingBox.clone().translate(new V3(...n.pos))); this.place(e); if (!this.editor && asset.ghost) for (const n in nodes) nodes[n].visible = false; g.visible = !o.hide; const l = G.beh(o, 'light'); if (l) { e.light = new T.PointLight(l.color, l.power * 3, l.range, 1.7); e.light.position.set(0, l.y, 0); e.lb = l; g.add(e.light); } e.em = (o.b || []).filter(b => b.t === 'emitter').map(b => ({ ...G.beh({ b: [b] }, 'emitter') })); this.root.add(g); this.objs.set(o.id, e); return e;
  }
  place(e) { const o = e.o; e.g.position.set(...o.p); e.g.rotation.set(o.r[0] * D2R, o.r[1] * D2R, o.r[2] * D2R, 'YXZ'); e.g.scale.set(...o.s); e.g.updateMatrixWorld(true); }
  remove(id) { const e = this.objs.get(id); if (!e) return; this.root.remove(e.g); if (e.light) e.light.dispose(); this.objs.delete(id); }
  refresh(o) { this.remove(o.id); return this.add(o); }
  /* solid shapes of an object in world space */
  colliders(e) {
    const o = e.o, a = e.asset; if (a.ghost) return []; let L = e.k.cols; if (!L.length && !a.hover && !a.rig && G.kindOf(a) !== 'Pickups') return []; const q = e.g.getWorldQuaternion(new Q4()), p = e.g.getWorldPosition(new V3()), s = new V3(...o.s), out = [];
    const put = (c, r, h) => { const qq = q.clone().multiply(r), cc = c.clone().multiply(s).applyQuaternion(q).add(p); const col = new Col('box', cc, qq, h, 0, o.id); col.lp = c.clone().multiply(s); col.lq = r; out.push(col); };
    for (const c of L) { const lp = new V3(...c.p), r = new Q4().setFromEuler(new T.Euler(c.r[0] * D2R, c.r[1] * D2R, c.r[2] * D2R));
      if (c.k === 'box') { const m = new T.Matrix4().makeRotationFromQuaternion(r).elements, f = i => Math.hypot(m[i * 4] * s.x, m[i * 4 + 1] * s.y, m[i * 4 + 2] * s.z); put(lp, r, new V3(c.s[0] / 2 * f(0), c.s[1] / 2 * f(1), c.s[2] / 2 * f(2))); }
      else if (c.k === 'ramp') { const w = c.s[0] * s.x, h = c.s[1] * s.y, d = c.s[2] * s.z, an = Math.atan2(h, d), th = Math.min(.6, h * .8), rq = new Q4().setFromEuler(new T.Euler(-an, 0, 0)), n = new V3(0, Math.cos(an), -Math.sin(an)), cc = new V3(0, h / 2, 0).addScaledVector(n, -th / 2), dv = v => new V3(v.x / s.x, v.y / s.y, v.z / s.z); put(dv(cc), rq, new V3(w / 2, th / 2, Math.hypot(h, d) / 2)); put(dv(new V3(0, h * .24, d * .25)), new Q4(), new V3(w / 2 - .02, h * .24, d * .25 - .02)); put(dv(new V3(0, h * .47, d / 2 - .06)), new Q4(), new V3(w / 2 - .02, h * .47, .05)); }
      else { const R = c.s[0] * (Math.abs(s.x) + Math.abs(s.z)) / 2, col = new Col(c.k, lp.clone().multiply(s).applyQuaternion(q).add(p), q.clone(), new V3(R, c.s[1] / 2 * s.y, R), R, o.id); col.lp = lp.clone().multiply(s); col.lq = new Q4(); out.push(col); } }
    return out;
  }
  tick(dt, focus) {
    dt = Math.max(0, dt);
    this.time += dt; this.mats.time.value = this.time; this.sky.u.uT.value = this.time; this.grass.u.uC.value.copy(focus); this.sky.follow(focus);
    if ((this.lt = (this.lt || 0) - dt) <= 0) { this.lt = .25; const c = this.cam.position, far = this.q.lod || 42; for (const e of this.objs.values()) if (e.lod >= 0) { const d = Math.hypot(e.g.position.x - c.x, e.g.position.y - c.y, e.g.position.z - c.z) / e.o.s[1], l = d > far + (e.lod ? -3 : 3) ? 1 : 0; if (l !== e.lod) { e.lod = l; e.nodes.Body.geometry = G.geo(e.asset.id, l).nodes[0].geo; } } }
    for (const e of this.objs.values()) { if (e.asset.spinNode) { const [n, ax, sp] = e.asset.spinNode; e.nodes[n].rotation[ax] += sp * D2R * dt; } if (e.light && e.lb.flicker) e.light.intensity = e.lb.power * 3 * (.8 + .25 * Math.sin(this.time * 11 + e.o.p[0]) * Math.sin(this.time * 7.3) + .12 * Math.sin(this.time * 23)); if (e.em.length && e.g.visible && e.g.position.distanceToSquared(focus) < 6400) for (const m of e.em) this.fx.emit(m.kind, { x: e.g.position.x, y: e.g.position.y + m.y * e.o.s[1], z: e.g.position.z }, m.rate, dt, m); }
    const we = this.proj.world.weather; if (we && we !== 'none') this.fx.emit({ rain: 'rain', storm: 'rain', snow: 'snow', blizzard: 'snow', leaves: 'leaves', embers: 'embers' }[we], focus, { storm: 1.6, blizzard: 2.4 }[we] || 1, dt, this.wx || (this.wx = {}));
    this.fx.tick(dt, this.cam);
  }
  dispose() { for (const id of [...this.objs.keys()]) this.remove(id); }
}
G.World = World;
})();
