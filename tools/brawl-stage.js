/* ---- a stage does the same to every fighter, not only to the player: danger, bounce pads, doors, wind, belts, ice and floors that fall ---- */
(() => {
const G = window.GDS3, P0 = G.Game.prototype, T = THREE, KEYS = ['hazard', 'bounce', 'teleport', 'crumble', 'wind', 'conveyor', 'slippery'], o = new T.Vector3(), GV = 27;
const list = g => g.stg || (g.stg = g.ents.filter(e => KEYS.some(k => e.B[k])));
const brawl0 = P0.brawl, fight0 = P0.fight, touch0 = P0.touch, think0 = P0.think, back0 = P0.back;
P0.touch = function (dt) { if (!this.brawling) return touch0.call(this, dt); const all = this.ents, L = list(this); if (!this.rest) this.rest = all.filter(e => !L.includes(e) || e.B.collect); this.ents = this.rest.length + L.length >= all.length ? this.rest : all.filter(e => !L.includes(e) || e.B.collect); touch0.call(this, dt); this.ents = all; };
P0.brawl = function (dt) { brawl0.call(this, dt); if (this.state === 'play') for (const f of this.fs) if (f.stocks > 0 && !f.gone) this.stageOn(f, dt); };
P0.stageOn = function (f, dt) {
  f.grip9 = 1; const seen = f.inn9 || (f.inn9 = new Set()), ph = f.h;
  for (const e of list(this)) {
    const B = e.B, g = e.g; if (e.off || e.cf || e.cyc && e.cyc.hid) { seen.delete(e); continue; }
    o.set(f.p.x, f.p.y + ph * .5, f.p.z); g.updateMatrixWorld(); g.worldToLocal(o); const bb = e.bb, s = e.o.s, up = B.wind ? (B.wind.reach || 0) / s[1] : B.conveyor || B.slippery || B.crumble ? .25 / s[1] : 0, ax = f.r * .8 / s[0], ay = ph * .5 / s[1], az = f.r * .8 / s[2];
    if (!(o.x > bb.min.x - ax && o.x < bb.max.x + ax && o.y > bb.min.y - ay - .05 && o.y < bb.max.y + up + ay + .05 && o.z > bb.min.z - az && o.z < bb.max.z + az)) { seen.delete(e); continue; }
    const first = !seen.has(e); seen.add(e);
    if (B.hazard && f.inv <= 0) { if (B.hazard.damage >= 100) { this.ko(f); return; } this.land({ p: g.position, who: 'cpu', v: new T.Vector3(), pct: 0, face: 1, name: e.o.name }, f, { dmg: 7 * B.hazard.damage, kb: 9, kg: 7, ang: 72, color: '#ff7a3a', pose: '' }, g.position.x > f.p.x ? -1 : 1); f.inv = .6; f.on = false; }
    if (B.bounce && f.v.y <= .5) { f.v.y = Math.sqrt(2 * GV * B.bounce.power); f.on = false; f.jumps = 0; f.used = false; f.hop = .2; f.hang = null; this.sfx.play('bounce'); this.world.fx.puff(f.p, 6); }
    if (B.wind) { f.v.x += (B.wind.dx || 0) * dt; if (B.wind.dy) { f.v.y = Math.min(f.v.y + (B.wind.dy + (B.wind.dy > 0 ? GV * .2 : 0)) * dt, 13); if (B.wind.dy > 20) { f.on = false; f.hop = Math.max(f.hop || 0, .05); } } }
    if (B.conveyor && f.on) { const a = e.o.r[1] * Math.PI / 180; f.p.x += Math.sin(a) * B.conveyor.speed * dt; }
    if (B.slippery && f.on) f.grip9 = B.slippery.grip;
    if (B.crumble && f.on && !e.cr) { e.cr = B.crumble.delay; this.sfx.play('beep'); }
    if (B.teleport && first && !(f.tcd9 > this.time)) { const t = this.find(B.teleport.to); if (t) { f.tcd9 = this.time + .8; this.world.fx.burst({ x: f.p.x, y: f.p.y + 1, z: f.p.z }, { n: 24, color: '#b48aff', star: 1, v: 4 }); f.p.x = t.g.position.x; f.p.y = t.g.position.y + .25; f.v.set(0, 0, 0); seen.add(t); this.sfx.play('power'); } }
  }
};
/* on ice, speed changes slowly */
P0.fight = function (f, dt, go) { const v = f.v.x, was = f.on, n = f.grip9; fight0.call(this, f, dt, go); if (n < 1 && was && f.on && !(f.stun > 0) && !(f.mv && f.mv.vx) && !(f.dodge > 0)) f.v.x = v + (f.v.x - v) * Math.min(1, n * 1.6); };
/* the nearest floor: a stage can have a hole in the middle */
P0.floorNear = function (f) { const c = this.bc, z = this.bz; let best = c.x, m = 1e9; for (let d = 0; d < 20; d += .8) for (const s of d ? [-1, 1] : [1]) { const x = f.p.x + s * d; if (Math.abs(x - c.x) > z.x * .8) continue; const y = this.ground(x, f.p.y + 4.5, f.z).y; if (y < c.y + z.y0 + 1 || y < f.p.y - 12) continue; const v = d + Math.max(0, y - f.p.y) * .5; if (v < m) { m = v; best = x + s * .8; } } return best; };
/* a computer fighter also jumps again in the air to get up to a rival, or over a wall */
P0.climb = function (f) { if (f.on || f.hang || f.jumps >= 2 || f.v.y > 1.5) return; let t = null, m = 1e9; for (const q of this.fs) if (q !== f && q.stocks > 0 && !q.gone && !this.ally(f, q)) { const d = Math.abs(q.p.x - f.p.x) + Math.abs(q.p.y - f.p.y); if (d < m) { m = d; t = q; } } if (t && t.p.y - f.p.y > .9 && m < 16 && Math.random() < .25) { f.in.jmp = f.in.jmpH = true; f.in.x = Math.sign(t.p.x - f.p.x) || f.in.x; } };
P0.think = function (f) { if (this.under(f) > -900 || f.hang) { think0.call(this, f); return this.climb(f); } const x = this.bc.x; this.bc.x = this.floorNear(f); try { think0.call(this, f); } finally { this.bc.x = x; } };
P0.back = function (f) { back0.call(this, f); f.inn9 && f.inn9.clear(); if (this.ground(f.p.x, f.p.y, f.z).y < this.bc.y + this.bz.y0 + 1) { const q = { p: f.p, z: f.z }, x = this.floorNear(q); f.p.x = x; } };
})();
