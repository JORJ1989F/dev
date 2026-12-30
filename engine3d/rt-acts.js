/* 4K Game Dev Studio - runtime part 6: what rules can do. Every action has a group, a name and the fields it needs.
   Fields: t = an object, t? = an object or the player, n:label:default = a number, x:label = words, c = a color, i = an item, a = a model, k:label = a name for a counter or switch, v = a view.
   Produced by Jack Orville Rose Jr. */
'use strict';
(() => {
const T = THREE, G = window.GDS3, { clamp, lerp, damp, smooth, D2R } = G, V3 = T.Vector3, PI = Math.PI, GR = 24, R = Math.random, UP = new V3(0, 1, 0), _a = new V3(), _b = new V3(), _q = new T.Quaternion(), wrap = a => { while (a > PI) a -= 2 * PI; while (a < -PI) a += 2 * PI; return a; };
const ACT = G.ACT = {}, A = (g, s) => { for (const l of s.trim().split('\n')) { const [id, name, ...f] = l.split('|').map(x => x.trim()); ACT[id] = { g, name, f: f.filter(Boolean) }; } };
A('Win, lose and levels', `win|Win the game|x:Message
lose|Lose the game|x:Message
next|Go to the next level|x:Message
level|Go to a level|n:Level:1
restart|Start the level again
pause|Pause the game
rearm|Let every rule happen again`);
A('Messages', `say|Show a message|x:Message
title|Show big words|x:Words
talk|Make an object say|t|x:Words|n:Seconds:4
speak|Say it out loud|x:Words
goal|Keep a goal on screen|x:Goal
ungoal|Take the goal away
count|Count down on screen|n:From:3
mark|Point at an object|t
unmark|Stop pointing`);
A('Player', `heal|Give health|n:Amount:1
hurt|Take health|n:Amount:1
fullheal|Fill up health
sethp|Set health to|n:Health:1
maxhp|Set the most health|n:Health:8
knock|Knock the player out
safe|Cannot be hurt for|n:Seconds:5
power|Give a power|pow|n:Seconds:8
speedset|Set walking and driving speed|n:Percent:150
jumpset|Set jump height|n:Percent:200
gravset|Set gravity|n:Percent:50
sizeset|Set the player's size|n:Percent:50
atkset|Set attack strength|n:Strength:3
ddjump|Allow double jumps
glideon|Allow gliding
dashon|Allow dashing
walljumpon|Allow wall jumps
swimon|Allow swimming
launch|Throw the player up|n:Height (m):8
push|Push the player forward|n:Strength:15
freeze|Hold the player still for|n:Seconds:3
unfreeze|Let the player move
ghostp|Make the player invisible
unghost|Make the player visible
paintp|Color the player|c
trail|Leave a trail|c|n:Seconds:10
teleport|Move the player to|t
swap|Swap places with|t
face|Turn the player toward|t
gostart|Send the player to the start
goback|Send the player to the last saved place
checkpoint|Save the place to return to|t?`);
A('Items and score', `score|Add score|n:Amount:10
takescore|Take score|n:Amount:10
setscore|Set the score to|n:Score:0
mulscore|Multiply the score by|n:Times:2
dblscore|Count score twice for|n:Seconds:10
give|Give an item|i|n:Amount:1
take|Take an item|i|n:Amount:1
setitem|Set an item count to|i|n:Amount:5
clearitem|Take all of an item|i
gift|Give a surprise item|n:Amount:1
scatter|Scatter items around|i|n:Amount:8|t?
magnetall|Collect everything within|n:Meters:20`);
A('Objects', `show|Show an object|t
hide|Hide an object|t
toggle|Show or hide an object|t
spawn|Add models|a|n:Amount:3|t?
copyobj|Make a copy of|t
raise|Raise an object|t|n:Meters:3
lower|Lower an object|t|n:Meters:3
bring|Bring an object to the player|t
turnobj|Turn an object|t|n:Degrees:90
spinon|Keep an object spinning|t|n:Degrees a second:90
spinoff|Stop an object spinning|t
scaleobj|Change an object's size|t|n:Percent:200
hop|Make an object hop|t|n:Height (m):2
shakeobj|Shake an object|t|n:Seconds:1
dropobj|Drop an object to the ground|t
paint|Color an object|t|c
glowobj|Make an object glow|t|c
fadeobj|Fade an object away|t|n:Seconds:2
smash|Smash an object|t
ghostobj|Let the player walk through|t
solid|Make an object solid|t
follow|Make an object follow the player|t
stay|Stop an object following|t
open|Open a gate|t
shut|Close a gate|t
press|Press a button|t`);
A('Enemies', `killall|Beat every enemy
killone|Beat one enemy|t
hurtall|Hurt every enemy|n:Amount:1
healfoes|Heal every enemy
freezefoes|Freeze enemies for|n:Seconds:5
slowfoes|Set enemy speed|n:Percent:50
calm|Enemies forget the player for|n:Seconds:8
angry|Every enemy hunts the player
scalefoes|Set enemy size|n:Percent:150
paintfoes|Color every enemy|c
ring|Surround the player with|a|n:Amount:6
ahead|Add in front of the player|a|n:Amount:1
skyfall|Rain models from the sky|a|n:Amount:10
nextwave|Send the next wave now
stopwaves|No more waves`);
A('Camera and screen', `view|Change the view|v
zoom|Set camera distance|n:Meters:12
lens|Set the lens|n:Degrees:80
lookat|Show an object to the player|t|n:Seconds:3
shake|Shake the view|n:Strength:1
flash|Flash the screen|c
blink|Fade out and in|n:Seconds:1
tint|Tint the screen|c
untint|Clear the tint
bars|Film bars on
unbars|Film bars off
edges|Dark edges|n:Percent:60
hidehud|Hide the display
showhud|Show the display`);
A('Lights and effects', `explode|Make an explosion at|n:Strength:1|t?
confetti|Throw confetti|t?
fireworks|Set off fireworks|n:Amount:6
sparkle|Make sparkles|c|t?
smoke|Make smoke|t?
lightning|Strike lightning|t?
lighton|Turn a light on|t
lightoff|Turn a light off|t
lightcol|Color a light|t|c`);
A('World and weather', `weather|Change the weather|wea
hour|Change the time of day|n:Hour:20
dayrun|Let the day go by|n:Seconds a day:60
fog|Set the fog|n:Percent:80
dim|Set the brightness|n:Percent:40
waterup|Raise the water|n:Meters:2
waterdown|Lower the water|n:Meters:2
wind|Blow a gust of wind|n:Strength:12
quake|Shake the ground for|n:Seconds:3`);
A('Time', `addtime|Add time|n:Seconds:10
limit|Set the time left|n:Seconds:60
stopclock|Stop the clock
runclock|Start the clock
zeroclock|Set the clock to zero
slowmo|Slow motion for|n:Seconds:3
fastmo|Speed everything up for|n:Seconds:5`);
A('Sound', `sound|Play a sound|snd
soundat|Play a sound at|snd|t
soundloop|Start a sound that keeps going|snd
soundstop|Stop the sounds that keep going
music|Change the music|mus
songonce|Play a song once|mus
levelsong|Go back to the level's own song
stopmusic|Stop the music
musicvol|Set the music volume|n:Percent:50
musicspeed|Set the music speed|n:Percent:120
volume|Set the volume|n:Percent:50
rumble|Rumble the controller|n:Seconds:1`);
A('Counters and switches', `addcount|Add to a counter|k:Counter|n:Amount:1
setcount|Set a counter to|k:Counter|n:Amount:0
switchon|Turn a switch on|k:Switch
switchoff|Turn a switch off|k:Switch
flip|Flip a switch|k:Switch`);
/* the number a rule uses when it has none */
G.actN = a => { const f = ACT[a] && ACT[a].f.find(x => x[0] === 'n'); return f ? +f.split(':')[2] : 1; };

const esc = s => String(s ?? '').replace(/[<&]/g, ''), DO = G.DO = {
  /* game */
  level(g, r, e, P, m) { const i = Math.round(m) - 1; if (g.o.goto) { g.state = 'next'; const c = g.carry(); g.fadeTo(1, .7, () => g.o.goto(i, c)); } }, restart(g) { g.after(.01, () => g.o.restart && g.o.restart()); }, pause(g) { g.after(.01, () => g.pause(true)); }, rearm(g, r) { for (const q of g.fired) if (q !== r) { if (['zone', 'button', 'buy', 'craft', 'catch', 'plant', 'boss', 'lap'].includes(q.e)) g.fired.delete(q); else if (q.e !== 'start') g.again.add(q); } },
  /* messages */
  title(g, r) { g.big(r.text || '', 3); }, talk(g, r, e, P, m) { if (e) g.bubble(e, r.text || '', m); }, speak(g, r) { try { const u = new SpeechSynthesisUtterance(r.text || ''); u.volume = g.sfx.on ? 1 : 0; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (_) { } }, goal(g, r) { g.goalT = r.text || ''; }, ungoal(g) { g.goalT = ''; }, count(g, r, e, P, m) { const f = n => { if (g.over) return; g.big(n > 0 ? String(n) : 'Go', .9); g.sfx.play(n > 0 ? 'beep' : 'go'); if (n > 0) g.after(1, () => f(n - 1)); }; f(Math.min(60, Math.round(m))); }, mark(g, r, e) { g.mk = e; }, unmark(g) { g.mk = null; },
  /* player */
  fullheal(g, r, e, P) { P.hp = P.maxHp; }, sethp(g, r, e, P, m) { P.hp = clamp(m, 1, P.maxHp); }, maxhp(g, r, e, P, m) { P.maxHp = Math.max(1, Math.round(m)); P.hp = Math.min(P.hp, P.maxHp); }, knock(g, r, e, P) { P.inv = 0; if (g.pw) g.pw.shield = 0; if (P.car) g.end(false, 'You are out'); else P.ves ? g.bump(P, 999) : g.hurt(999, null); }, safe(g, r, e, P, m) { P.inv = m; },
  speedset(g, r, e, P, m) { g.am.speed = m / 100; if (P.car) { P.car.max0 = P.car.max0 || P.car.max; P.car.max = P.car.max0 * m / 100; } }, jumpset(g, r, e, P, m) { g.am.jump = m / 100; }, gravset(g, r, e, P, m) { g.gk = m / 100; }, sizeset(g, r, e, P, m) { g.am.size = clamp(m / 100, .1, 10); }, atkset(g, r, e, P, m) { P.b.damage = m; },
  ddjump(g, r, e, P) { P.b.double = true; }, glideon(g, r, e, P) { P.b.glide = true; }, dashon(g, r, e, P) { P.b.dash = true; }, walljumpon(g, r, e, P) { P.b.walljump = true; }, swimon(g, r, e, P) { P.b.swim = true; },
  launch(g, r, e, P, m) { P.v.y = Math.sqrt(2 * GR * m); P.on = false; P.jumped = true; if (P.car) P.car.on = false; g.sfx.play('bounce'); g.world.fx.puff(P.p, 8); }, push(g, r, e, P, m) { P.v.x += Math.sin(P.yaw) * m; P.v.z += Math.cos(P.yaw) * m; g.sfx.play('boost'); }, freeze(g, r, e, P, m) { g.frz = m; P.v.x = P.v.z = 0; }, unfreeze(g) { g.frz = 0; }, ghostp(g) { g.gp = true; }, unghost(g) { g.gp = false; }, paintp(g, r, e, P) { g.paint(P.e, r.col); }, trail(g, r, e, P, m) { g.tr = { t: m, c: r.col || '#ffcc33' }; },
  swap(g, r, e, P) { if (!e) return; const a = P.p.clone(), b = e.g.position.clone(); g.put3(P, b); g.shift(e, a.x - b.x, a.y - b.y, a.z - b.z); g.sfx.play('power'); }, face(g, r, e, P) { if (!e) return; const y = Math.atan2(e.g.position.x - P.p.x, e.g.position.z - P.p.z); P.yaw = y; if (P.car) P.car.yaw = y; if (P.ves) P.ves.yaw = y; if (!P.car && !P.ves && (g.cam === 'follow' || g.cam === 'first')) g.cy = y + PI; }, gostart(g, r, e, P) { g.put3(P, g.p00); }, goback(g, r, e, P) { g.put3(P, P.cp); },
  /* items */
  takescore(g, r, e, P, m) { g.score = g.last = Math.max(0, g.score - m); }, setscore(g, r, e, P, m) { g.score = g.last = m; }, mulscore(g, r, e, P, m) { g.score = g.last = Math.round(g.score * m); }, dblscore(g, r, e, P, m) { g.dbl = m; g.last = g.score; }, setitem(g, r, e, P, m) { g.items[r.give || 'coin'] = m; }, clearitem(g, r) { g.items[r.give || 'coin'] = 0; }, gift(g, r, e, P, m) { const k = ['coin', 'gem', 'star', 'heart', 'key', 'potion'][R() * 6 | 0]; g.give(k, m); g.sfx.play('coin'); g.hud.say('You got a ' + k, 1.8); },
  scatter(g, r, e, P, m) { const q = e ? e.g.position : P && P.p, it = r.give || 'coin'; if (q) for (let i = 0; i < Math.min(80, m); i++) { const a = i / m * 2 * PI + R(), d = 1.6 + R() * 2.4, x = q.x + Math.cos(a) * d, z = q.z + Math.sin(a) * d, s = g.spawn(G.itemAsset(it), [x, Math.max(g.ground(x, q.y + 2, z).y, q.y - 3), z], { b: [{ t: 'collect', item: it, value: 1 }] }); s.pop = .7; } }, magnetall(g, r, e, P, m) { for (const o of g.ents) if (o.B.collect && !o.off && o.g.position.distanceTo(P.p) < m) { o.m0 = o.m0 || [...o.o.p]; o.o.p = [P.p.x, P.p.y + .3, P.p.z]; o.g.position.set(...o.o.p); o.pop = 0; } },
  /* objects */
  copyobj(g, r, e, P) { if (!e) return; const o = e.o, q = P ? P.p : e.g.position, y = P ? P.yaw : 0, d = 2.4 + Math.max(e.bb.max.z, e.bb.max.x) * o.s[0], x = q.x + Math.sin(y) * d, z = q.z + Math.cos(y) * d; g.add3(o.asset, x, Math.max(g.ground(x, q.y + 2, z).y, q.y - 4), z, { b: (o.b || []).filter(b => b.t !== 'player' && b.t !== 'racer' && b.t !== 'physics'), s: [...o.s], r: [...o.r], color: o.color, mat: o.mat }); }, raise(g, r, e, P, m) { g.glide(e, 0, m, 0, .35 + Math.abs(m) * .22); }, lower(g, r, e, P, m) { g.glide(e, 0, -m, 0, .35 + Math.abs(m) * .22); }, bring(g, r, e, P) { if (!e) return; const q = e.g.position, d = 1.8 + e.bb.max.z * e.o.s[2]; g.glide(e, P.p.x + Math.sin(P.yaw) * d - q.x, P.p.y - q.y, P.p.z + Math.cos(P.yaw) * d - q.z, 1); },
  turnobj(g, r, e, P, m) { if (!e) return; g.loose(e); g.tween(.3 + Math.abs(m) / 180, (k, d) => { const a = m * D2R * d; if (e.foe) e.foe.yaw += a; else { e.g.rotateOnWorldAxis(UP, a); e.o.r = [e.o.r[0], e.o.r[1] + m * d, e.o.r[2]]; } }); }, spinon(g, r, e, P, m) { if (!e) return; g.loose(e); e.B.spin = { axis: 'y', speed: m }; }, spinoff(g, r, e) { if (e) delete e.B.spin; }, scaleobj(g, r, e, P, m) { if (e) g.size(e, m / 100 / (e.sz || 1)); }, hop(g, r, e, P, m) { if (!e) return; if (e.foe) { e.foe.v.y = Math.sqrt(2 * GR * m); e.foe.on = false; return; } g.loose(e); let y = 0; g.tween(.35 + Math.sqrt(m) * .3, k => { const h = 4 * m * k * (1 - k); g.shift(e, 0, h - y, 0); y = h; }); g.sfx.play('jump'); },
  shakeobj(g, r, e, P, m) { if (!e) return; g.loose(e); let x = 0, z = 0; g.tween(m, k => { const a = k < 1 ? (R() - .5) * .16 : 0, b = k < 1 ? (R() - .5) * .16 : 0; g.shift(e, a - x, 0, b - z); x = a; z = b; }); }, dropobj(g, r, e) { if (!e) return; g.loose(e); const q = e.g.position, was = (e.cols || []).map(c => c.off); for (const c of e.cols || []) c.off = true; const y = g.ground(q.x, q.y + .05, q.z).y; (e.cols || []).forEach((c, i) => { c.off = was[i]; }); const h = q.y - y; if (h < .02 || h > 900) return; let d = 0; g.tween(Math.sqrt(2 * h / GR), k => { const n = h * k * k; g.shift(e, 0, d - n, 0); d = n; }, () => { g.sfx.play('land'); g.world.fx.puff(q, 8); g.shake = Math.max(g.shake, .3); }); },
  paint(g, r, e) { if (e) g.paint(e, r.col); }, glowobj(g, r, e) { if (e) g.paint(e, r.col, 1); }, fadeobj(g, r, e, P, m) { if (!e) return; const M = g.own(e); for (const x of M) x.transparent = true; g.tween(m, k => { for (const x of M) x.opacity = 1 - k; }, () => { g.vanish(e); for (const x of M) x.opacity = 1; }); }, smash(g, r, e) { if (!e || e.off) return; e.B.breakable = e.B.breakable || { drop: 'none', health: 1 }; g.smash(e); }, ghostobj(g, r, e) { if (e) for (const c of e.cols || []) c.off = true; }, solid(g, r, e) { if (e && !e.off) for (const c of e.cols || []) c.off = false; }, follow(g, r, e) { if (e) { g.loose(e); g.fol.add(e); } }, stay(g, r, e) { g.fol.delete(e); }, shut(g, r, e) { if (e && e.open) { e.open = 0; e.shut = 1; g.sfx.play('open'); } }, press(g, r, e) { if (e && e.B.button) { e.dn = true; g.onNow(e, true); } },
  /* enemies */
  killall(g) { for (const f of [...g.foes]) if (!f.dead && !f.off) g.hitFoe(f, 1e6, 0, 0); }, killone(g, r, e) { if (e && e.foe && !e.foe.dead) g.hitFoe(e.foe, 1e6, 0, 0); }, hurtall(g, r, e, P, m) { for (const f of [...g.foes]) if (!f.dead && !f.off) g.hitFoe(f, m, 0, 0); }, healfoes(g) { for (const f of g.foes) if (!f.dead) f.hp = f.max || f.b.health; }, freezefoes(g, r, e, P, m) { g.ffz = m; for (const f of g.foes) if (!f.dead && !f.off) g.world.fx.burst({ x: f.p.x, y: f.p.y + f.h * .5, z: f.p.z }, { n: 14, color: '#9adfff', v: 2 }); }, slowfoes(g, r, e, P, m) { g.fsp = m / 100; }, calm(g, r, e, P, m) { g.blind = m; }, angry(g) { for (const f of g.foes) f.b = { ...f.b, sight: 999, ai: f.b.ai === 'patrol' ? 'chase' : f.b.ai }; }, scalefoes(g, r, e, P, m) { for (const f of g.foes) if (!f.dead) g.size(f.e, m / 100 / (f.e.sz || 1)); }, paintfoes(g, r) { for (const f of g.foes) if (!f.dead) g.paint(f.e, r.col); },
  ring(g, r, e, P, m) { for (let i = 0; i < Math.min(60, m); i++) { const a = i / m * 2 * PI, x = P.p.x + Math.cos(a) * 6, z = P.p.z + Math.sin(a) * 6; g.add3(r.asset || 'coin', x, Math.max(g.ground(x, P.p.y + 3, z).y, P.p.y - 4) + .05, z); } }, ahead(g, r, e, P, m) { for (let i = 0; i < Math.min(60, m); i++) { const s = (i - (m - 1) / 2) * 1.8, x = P.p.x + Math.sin(P.yaw) * 5 + Math.cos(P.yaw) * s, z = P.p.z + Math.cos(P.yaw) * 5 - Math.sin(P.yaw) * s; g.add3(r.asset || 'coin', x, Math.max(g.ground(x, P.p.y + 3, z).y, P.p.y - 4) + .05, z); } },
  skyfall(g, r, e, P, m) { for (let i = 0; i < Math.min(100, m); i++) g.after(i * .14, () => { const a = R() * 6.28, d = Math.sqrt(R()) * 9, x = P.p.x + Math.cos(a) * d, z = P.p.z + Math.sin(a) * d, y = Math.max(g.ground(x, P.p.y + 3, z).y, P.p.y - 5), s = g.add3(r.asset || 'coin', x, y + 12, z); if (!s.foe) { let q = 0; g.tween(.95, k => { const n = 12 * k * k; g.shift(s, 0, q - n, 0); q = n; }, () => g.world.fx.puff(s.g.position, 2, .5)); } }); }, nextwave(g) { g.fw = true; }, stopwaves(g) { g.waves = g.wave; for (const s of g.spawners) s.todo = 0; },
  /* camera and screen */
  view(g, r) { const v = r.view || 'top'; g.set = { ...g.set, camera: v }; g.cam = v; if (v === 'side' || v === 'top') g.cy = 0; else if (g.pl) g.cy = g.pl.yaw + PI; g.cp = .28; if (g.pl) { delete g.pl.cp0z; g.camera(0, true); } if (g.aimEl) g.aimEl.hidden = !['follow', 'first'].includes(v); }, zoom(g, r, e, P, m) { const a = g.set.dist; g.set = { ...g.set }; g.tween(.8, k => { g.set.dist = lerp(a, Math.max(.5, m), smooth(0, 1, k)); }); }, lens(g, r, e, P, m) { const a = g.set.fov, b = clamp(m, 15, 130); g.set = { ...g.set }; g.tween(.8, k => { g.set.fov = lerp(a, b, smooth(0, 1, k)); }); }, lookat(g, r, e, P, m) { if (e) g.lk2 = { e, t: m, T: m }; }, flash(g, r) { g.scr.fl = 1; g.scr.fc = r.col || '#ffffff'; }, blink(g, r, e, P, m) { g.fadeTo(1, m / 2, () => g.fadeTo(0, m / 2)); }, tint(g, r) { g.scr.tint = r.col || '#ffcc33'; }, untint(g) { g.scr.tint = null; }, bars(g) { g.scr.bars = 1; }, unbars(g) { g.scr.bars = 0; }, edges(g, r, e, P, m) { g.scr.edge = clamp(m / 100, 0, 1); }, hidehud(g) { g.scr.hide = 1; }, showhud(g) { g.scr.hide = 0; },
  /* lights and effects */
  confetti(g, r, e, P) { const q = e ? e.g.position : P.p; for (let i = 0; i < 70; i++) g.world.fx.one('confetti', { x: q.x, y: q.y + 1, z: q.z }); g.sfx.play('check'); }, fireworks(g, r, e, P, m) { for (let i = 0; i < Math.min(60, m); i++) g.after(i * .32, () => { const q = P ? P.p : _a.set(0, 0, 0), a = R() * 6.28, d = 4 + R() * 9; g.world.fx.burst({ x: q.x + Math.cos(a) * d, y: q.y + 7 + R() * 5, z: q.z + Math.sin(a) * d }, { n: 60, color: ['#ff5a85', '#ffd35a', '#58b8ff', '#8fe05a', '#c08aff'][R() * 5 | 0], star: 1, v: 9, g: 3, s: .16, life: 1.8 }); g.sfx.noise(260, .4, .5, .6); }); }, sparkle(g, r, e, P) { const q = e ? e.g.position : P.p; g.world.fx.burst({ x: q.x, y: q.y + 1, z: q.z }, { n: 40, color: r.col || '#ffcc33', star: 1, v: 4 }); }, smoke(g, r, e, P) { const q = e ? e.g.position : P.p; for (let i = 0; i < 26; i++) g.world.fx.one('smoke', { x: q.x + (R() - .5), y: q.y + R(), z: q.z + (R() - .5) }); },
  lightning(g, r, e, P) { const q = e ? e.g.position : P ? { x: P.p.x + (R() - .5) * 16, y: P.p.y, z: P.p.z + (R() - .5) * 16 } : UP, V = []; let x = q.x, z = q.z; for (let i = 0; i <= 12; i++) { V.push(new V3(x, q.y + i * 2.4, z)); x += (R() - .5) * 1.8; z += (R() - .5) * 1.8; } const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(V, false, 'catmullrom', 0), 30, .07, 5), new T.MeshBasicMaterial({ color: new T.Color(5, 6, 9) })); g.world.scene.add(m); g.after(.16, () => { g.world.scene.remove(m); m.geometry.dispose(); m.material.dispose(); }); g.scr.fl = .7; g.scr.fc = '#eaf2ff'; g.after(.25, () => g.sfx.play('thunder')); g.world.fx.burst(q, { n: 30, color: '#bfe0ff', v: 7 }); g.shake = Math.max(g.shake, .7); },
  lighton(g, r, e) { if (!e) return; if (!e.light) { e.light = new T.PointLight('#ffd9a0', 24, 12, 1.7); e.light.position.y = (e.bb.max.y || 1) + .4; e.lb = { power: 8 }; e.g.add(e.light); } e.light.visible = true; }, lightoff(g, r, e) { if (e && e.light) e.light.visible = false; }, lightcol(g, r, e) { if (!e) return; DO.lighton(g, r, e); e.light.color.set(r.col || '#ffcc33'); },
  /* world */
  dayrun(g, r, e, P, m) { g.proj.world.dayLength = Math.max(4, m); }, fog(g, r, e, P, m) { const w = g.world.proj.world, a = w.fog, b = clamp(m / 100, 0, 1.5); g.tween(2, k => { w.fog = lerp(a, b, k); g.world.sky.set({ ...w, hour: g.day }); }); }, dim(g, r, e, P, m) { const q = g.world.r, a = q.toneMappingExposure, b = Math.max(.02, g.world.proj.world.exposure * m / 100); g.tween(1, k => { q.toneMappingExposure = lerp(a, b, k); }); }, waterup(g, r, e, P, m) { g.tide(m); }, waterdown(g, r, e, P, m) { g.tide(-m); }, wind(g, r, e, P, m) { const a = R() * 6.28; g.gust = { t: 3, x: Math.cos(a) * m, z: Math.sin(a) * m }; g.sfx.noise(420, 2.4, .5, .5); }, quake(g, r, e, P, m) { g.qk = m; g.sfx.noise(70, Math.min(8, m), 1.2, .5); },
  /* time */
  limit(g, r, e, P, m) { g.set = { ...g.set, timeLimit: g.time + m }; }, stopclock(g) { g.clk = true; }, runclock(g) { g.clk = false; }, zeroclock(g) { g.time = 0; }, slowmo(g, r, e, P, m) { g.ts = .35; g.tsT = m; }, fastmo(g, r, e, P, m) { g.ts = 1.8; g.tsT = m; },
  /* sound */
  stopmusic(g) { g.mo = ['none', { fade: .8 }]; g.tune(); }, songonce(g, r) { const k = g.mo; g.mo = [r.mus || 'action', { fade: .3, loop: false, again: 1, done: () => { g.mo = k || null; if (!g.over) g.tune(); } }]; g.sfx.song('none', { fade: .3 }); g.tune(); }, levelsong(g) { g.mo = null; g.tune(); }, musicvol(g, r, e, P, m) { if (g.sfx.mb) g.sfx.mb.gain.setTargetAtTime((g.proj.audio?.vol?.music ?? .7) * clamp(m / 100, 0, 2), g.sfx.c.currentTime, .2); }, musicspeed(g, r, e, P, m) { g.sfx.rate(clamp(m / 100, .25, 3)); }, soundat(g, r, e) { if (e) g.sfx.play(r.snd || 'win', { p: e.g.position, reach: 40 }); }, soundloop(g, r) { (g.lps = g.lps || []).push(g.sfx.play(r.snd || 'win', { loop: true })); }, soundstop(g) { for (const h of g.lps || []) h && h.stop(.3); g.lps = []; }, volume(g, r, e, P, m) { if (g.sfx.m) g.sfx.m.gain.value = clamp(m / 100, 0, 2); }, rumble(g, r, e, P, m) { G.rumble(1, 1, Math.min(5, m) * 1000); },
  /* counters and switches */
  addcount(g, r, e, P, m) { const k = r.key || 'Counter 1'; g.cnt[k] = (g.cnt[k] || 0) + m; }, setcount(g, r, e, P, m) { g.cnt[r.key || 'Counter 1'] = m; }, switchon(g, r) { g.sw[r.key || 'Switch 1'] = true; }, switchoff(g, r) { g.sw[r.key || 'Switch 1'] = false; }, flip(g, r) { const k = r.key || 'Switch 1'; g.sw[k] = !g.sw[k]; }
};
const NOPL = new Set(['soundat', 'soundloop', 'soundstop', 'songonce', 'levelsong', 'musicvol', 'musicspeed', 'level', 'restart', 'pause', 'rearm', 'title', 'talk', 'speak', 'goal', 'ungoal', 'count', 'mark', 'unmark', 'unfreeze', 'ghostp', 'unghost', 'takescore', 'setscore', 'mulscore', 'dblscore', 'setitem', 'clearitem', 'gift', 'scatter', 'copyobj', 'raise', 'lower', 'turnobj', 'spinon', 'spinoff', 'scaleobj', 'hop', 'shakeobj', 'dropobj', 'paint', 'glowobj', 'fadeobj', 'smash', 'ghostobj', 'solid', 'stay', 'shut', 'press', 'killall', 'killone', 'hurtall', 'healfoes', 'freezefoes', 'slowfoes', 'calm', 'angry', 'scalefoes', 'paintfoes', 'nextwave', 'stopwaves', 'view', 'zoom', 'lens', 'lookat', 'flash', 'blink', 'tint', 'untint', 'bars', 'unbars', 'edges', 'hidehud', 'showhud', 'fireworks', 'lightning', 'lighton', 'lightoff', 'lightcol', 'dayrun', 'fog', 'dim', 'waterup', 'waterdown', 'wind', 'quake', 'limit', 'stopclock', 'runclock', 'zeroclock', 'slowmo', 'fastmo', 'stopmusic', 'volume', 'rumble', 'addcount', 'setcount', 'switchon', 'switchoff', 'flip']);

/* ---------------- the parts of the game these actions lean on */
const SCSS = `.gx .ov{position:absolute;inset:0;pointer-events:none}.gx .bars i{position:absolute;left:0;right:0;height:0;background:#000;transition:height .6s}.gx .bars i:first-child{top:0}.gx .bars i:last-child{bottom:0}.gx .bars.on i{height:11%}.gx .bigw{position:absolute;left:0;right:0;top:34%;text-align:center;font-size:clamp(34px,8cqw,96px);line-height:1.05;text-shadow:0 3px 0 rgba(0,0,0,.35),0 0 24px rgba(0,0,0,.45);padding:0 5%;opacity:0;transition:opacity .25s}.gx .bub{position:absolute;transform:translate(-50%,-100%);background:#fff;color:#15181d;border-radius:14px;padding:8px 14px;max-width:260px;font-size:17px;text-align:center}.gx .bub:after{content:"";position:absolute;left:50%;bottom:-8px;margin-left:-8px;border:8px solid transparent;border-top-color:#fff;border-bottom:0}.gx .mkr{position:absolute;width:34px;height:34px;margin:-34px 0 0 -17px;background:var(--ac);clip-path:polygon(0 0,100% 0,50% 100%);filter:drop-shadow(0 2px 2px rgba(0,0,0,.5))}.gx.nohud .tl,.gx.nohud .tr,.gx.nohud .tc,.gx.nohud .map,.gx.nohud .speed{visibility:hidden}`;
const X = {
  acts0() { this.am = { speed: 1, jump: 1, size: 1 }; this.gk = 1; this.cnt = {}; this.sw = {}; this.again = new Set(); this.tw = []; this.fol = new Set(); this.lz = new Set(); this.scr = { fl: 0 }; this.bub = []; this.last = this.score; this.p00 = this.pl ? this.pl.p.clone() : new V3(); if (this.sfx.m) this.sfx.m.gain.value = .35; const s = this.scr, h = this.hud.el; const d = s.root = document.createElement('div'); d.className = 'ov'; d.innerHTML = `<style>${SCSS}</style><div class="ov" style="opacity:0"></div><div class="ov" style="opacity:0;transition:opacity .5s;mix-blend-mode:multiply"></div><div class="ov" style="opacity:0;transition:opacity .5s;background:radial-gradient(closest-side,transparent 45%,#000 135%)"></div><div class="ov bars"><i></i><i></i></div><div class="bigw" role="status"></div>`; [s.f, s.t, s.e, s.b, s.big] = [...d.children].slice(1); h.prepend(d); },
  doAct(r, e) { const f = DO[r.a], P = this.pl; if (!f || !P && !NOPL.has(r.a)) return; f(this, r, e, P, r.m === undefined || r.m === '' ? G.actN(r.a) : +r.m); },
  /* a small animation: f(k from 0 to 1, how much k grew) */
  tween(t, f, end) { this.tw.push({ t: Math.max(.01, t), k: 0, f, end }); },
  /* lets a solid, still object move */
  loose(e) { if (!e || this.lz.has(e)) return; this.lz.add(e); if (this.movers.includes(e) || this.dyn.includes(e) || !e.cols || !e.cols.length) return; const s = new Set(e.cols); for (const [k, l] of this.grid) { const n = l.filter(c => !s.has(c)); if (n.length !== l.length) this.grid.set(k, n); } for (const c of e.cols) { c.moving = true; c.pp = c.c.clone(); c.pq = c.q.clone(); } this.movers.push(e); },
  sync(e) { for (const c of e.cols || []) { c.pp ? c.pp.copy(c.c) : c.pp = c.c.clone(); c.pq ? c.pq.copy(c.q) : c.pq = c.q.clone(); _q.copy(e.g.quaternion); c.set(_a.copy(c.lp).applyQuaternion(_q).add(e.g.position), _q.clone().multiply(c.lq)); } },
  shift(e, x, y, z) { if (!e) return; const P = this.pl; if (P && P.e === e) { P.p.x += x; P.p.y += y; P.p.z += z; return; } e.g.position.x += x; e.g.position.y += y; e.g.position.z += z; e.o.p = [e.o.p[0] + x, e.o.p[1] + y, e.o.p[2] + z]; if (e.p0 && e.p0 !== e.g.position) { e.p0.x += x; e.p0.y += y; e.p0.z += z; } for (const w of [e.foe, this.wands.find(q => q.e === e), this.pets.find(q => q.e === e)]) if (w) { w.p.x += x; w.p.y += y; w.p.z += z; if (w.home) { w.home.x += x; w.home.z += z; } } if (e.body) { e.body.position.x += x; e.body.position.y += y; e.body.position.z += z; e.body.wakeUp(); } },
  glide(e, x, y, z, t) { if (!e) return; this.loose(e); this.tween(t, (k, d, s) => this.shift(e, x * s, y * s, z * s)); },
  size(e, f) { this.loose(e); e.sz = (e.sz || 1) * f; const s0 = [...e.o.s], c0 = (e.cols || []).map(c => [c.h && c.h.clone(), c.r, c.lp.clone()]), w = e.foe || this.wands.find(q => q.e === e), r0 = w && w.r, h0 = w && w.h, l = e.light && e.light.position.y; this.tween(.45, k => { const q = 1 + (f - 1) * smooth(0, 1, k); e.o.s = s0.map(v => v * q); e.g.scale.set(...e.o.s); if (w) { w.r = r0 * q; w.h = h0 * q; } (e.cols || []).forEach((c, i) => { const o = c0[i]; if (o[0]) c.h = o[0].clone().multiplyScalar(q); if (o[1]) c.r = o[1] * q; c.lp.copy(o[2]).multiplyScalar(q); }); }); },
  /* materials of its own, so that only this object changes */
  own(e) { if (e.own) return e.own; const L = e.own = [], C = new Map(), one = m => { if (C.has(m)) return C.get(m); const n = m.clone(); n.onBeforeCompile = m.onBeforeCompile; n.customProgramCacheKey = m.customProgramCacheKey; n.userData = {}; C.set(m, n); L.push(n); return n; }; for (const k in e.nodes) { const n = e.nodes[k]; if (n.isMesh) n.material = Array.isArray(n.material) ? n.material.map(one) : one(n.material); } return L; },
  paint(e, col = '#ffcc33', glow) { const a = this.own(e); for (const m of a) { if (m.color) m.color.set(col); if (glow && m.emissive) { m.emissive.set(col); m.emissiveIntensity = 1.4; } } },
  add3(as, x, y, z, o = {}) { const foe = G.ASSETS[as]?.enemy && !(o.b && o.b.length), s = this.spawn(as, [x, y, z], foe ? { ...o, b: [] } : o); if (foe) { const q = G.foeStats(as); s.B.enemy = G.beh({ b: [{ t: 'enemy', speed: q[0], health: q[1], damage: q[2], ai: q[3], sight: 60 }] }, 'enemy'); this.makeFoe(s, s.B.enemy); } else if (s.B.enemy) this.makeFoe(s, s.B.enemy); else if (!s.B.collect && !G.ASSETS[as].ghost) { s.cols = this.world.colliders(s); for (const c of s.cols) this.put(c); this.prep && this.prep(s); } this.world.fx.puff(s.g.position, 4); return s; },
  put3(P, p) { if (P.car) { P.car.p.set(p.x, p.y + .4, p.z); P.car.v.set(0, 0, 0); this.camera(0, true); } else this.tele(P, p); },
  tide(m) { const w = this.world, W = this.proj.world; if (w.waterY < -900) { w.waterY = this.floor + 13; w.water.set(true, w.waterY, W.waterColor, W.size); } this.tween(Math.min(8, .6 + Math.abs(m) * .7), (k, d, s) => { w.waterY += m * s; w.water.mesh.position.y = w.water.u.uY.value = w.waterY; }); },
  big(t, s) { const d = this.scr.big; if (!d) return; d.textContent = t; d.style.opacity = 1; this.bigT = s; },
  bubble(e, t, s) { this.bub = this.bub.filter(b => { if (b.e === e) b.d.remove(); return b.e !== e; }); const d = document.createElement('div'); d.className = 'bub'; d.textContent = t; this.scr.root.append(d); this.bub.push({ e, d, t: s }); },
  over2(el, w, up) { const c = this.world.cam, v = this.world.r.domElement, q = _b.copy(w); q.y += up; q.project(c); const W = this.hud.el.clientWidth, H = this.hud.el.clientHeight, beh = q.z > 1; let x = (q.x * .5 + .5) * W, y = (-q.y * .5 + .5) * H; if (beh) { x = W - x; y = H - 30; } el.style.left = clamp(x, 24, W - 24) + 'px'; el.style.top = clamp(y, 50, H - 20) + 'px'; return !beh && x > 0 && x < W; },
  /* fixed step */
  acts1(dt) {
    const P = this.pl; if (this.frz > 0) { this.frz -= dt; Object.assign(this.inp, { mx: 0, my: 0, jump: false, jumpHeld: false, attack: false, fireHeld: false, use: false, dash: false, thr: 0, brk: 0, steer: 0, hand: false }); if (P && P.car) { P.car.v.x *= .9; P.car.v.z *= .9; } }
    for (let i = this.tw.length - 1; i >= 0; i--) { const w = this.tw[i], a = w.k, s0 = smooth(0, 1, a); w.k = Math.min(1, w.k + dt / w.t); w.f(w.k, w.k - a, smooth(0, 1, w.k) - s0); if (w.k >= 1) { this.tw.splice(this.tw.indexOf(w), 1); w.end && w.end(); } }
    for (const e of this.fol) if (P && !e.off) { const q = e.g.position, x = P.p.x - q.x, z = P.p.z - q.z, d = Math.hypot(x, z), st = 1.8 + Math.max(e.bb.max.x, e.bb.max.z) * e.o.s[0]; const s = d > st ? Math.min(d - st, (3 + d * .6) * dt) : 0, w = Math.max(this.ground(q.x, Math.max(q.y, P.p.y) + .6, q.z).y, P.p.y - 6), o = e.cols && e.cols[0]; this.shift(e, d ? x / d * s : 0, o ? (P.p.y - q.y) * Math.min(1, 4 * dt) : (w - q.y) * Math.min(1, 8 * dt), d ? z / d * s : 0); if (s && !e.foe) e.g.rotation.set(0, Math.atan2(x, z), 0); }
    for (const e of this.lz) if (!e.off) this.sync(e);
    if (this.ffz > 0) this.ffz -= dt; if (this.blind > 0) this.blind -= dt; if (this.dbl > 0) { this.dbl -= dt; if (this.score > this.last) this.score += this.score - this.last; } this.last = this.score;
    if (this.tr && P) { this.tr.t -= dt; if (R() < dt * 40) this.world.fx.burst({ x: P.p.x, y: P.p.y + .5, z: P.p.z }, { n: 1, color: this.tr.c, v: .4, up: .1, g: 0, s: .16, life: 1.6 }); if (this.tr.t <= 0) this.tr = null; }
    if (this.gust && P) { const w = this.gust; w.t -= dt; const k = Math.min(1, w.t) * dt; P.v.x += w.x * k; P.v.z += w.z * k; for (const e of this.dyn) if (e.body && !e.off) { e.body.wakeUp(); e.body.velocity.x += w.x * k; e.body.velocity.z += w.z * k; } if (R() < dt * 30) this.world.fx.puff({ x: P.p.x + (R() - .5) * 12, y: P.p.y + R() * 3, z: P.p.z + (R() - .5) * 12 }, 1, .7); if (w.t <= 0) this.gust = null; }
    if (this.qk > 0) { this.qk -= dt; this.shake = Math.max(this.shake, .8 * Math.min(1, this.qk + .2)); if (R() < dt * 6) for (const e of this.dyn) if (e.body && !e.off) { e.body.wakeUp(); e.body.velocity.y += 2 + R() * 2; } }
  },
  /* every picture */
  acts2(dt) {
    const s = this.scr, h = this.hud.el; if (s.fl > 0) { s.f.style.background = s.fc; s.f.style.opacity = s.fl; s.fl = Math.max(0, s.fl - dt * 2.4); if (!s.fl) s.f.style.opacity = 0; } if (s.tint !== s.t0) { s.t0 = s.tint; if (s.tint) s.t.style.background = s.tint; s.t.style.opacity = s.tint ? .55 : 0; } if (s.edge !== s.e0) { s.e0 = s.edge; s.e.style.opacity = s.edge || 0; } if (s.bars !== s.b0) { s.b0 = s.bars; s.b.classList.toggle('on', !!s.bars); } if (s.hide !== s.h0) { s.h0 = s.hide; h.classList.toggle('nohud', !!s.hide); }
    if (this.bigT > 0 && (this.bigT -= dt) <= 0) s.big.style.opacity = 0;
    for (const b of this.bub) { b.t -= dt; const top = (b.e.asset.h || b.e.bb.max.y) * b.e.o.s[1]; b.d.style.visibility = this.over2(b.d, b.e.g.position, top + .35) ? '' : 'hidden'; if (b.t <= 0 || b.e.off) { b.d.remove(); b.t = 0; } } if (this.bub.length) this.bub = this.bub.filter(b => b.t > 0);
    if (this.mk && !this.mk.off) { if (!s.mk) { s.mk = document.createElement('div'); s.mk.className = 'mkr'; s.root.append(s.mk); } s.mk.hidden = false; this.over2(s.mk, this.mk.g.position, (this.mk.asset.h || this.mk.bb.max.y) * this.mk.o.s[1] + .5 + Math.abs(Math.sin(this.world.time * 4)) * .3); } else if (s.mk) s.mk.hidden = true;
    const L = this.lk2; if (L) { L.t -= dt; const c = this.world.cam, k = smooth(0, .7, L.T - L.t) * smooth(0, .7, L.t), r = 4 + L.e.bb.getSize(_a).length() * L.e.o.s[0] * .9, y = (L.y ??= Math.atan2(c.position.x - L.e.g.position.x, c.position.z - L.e.g.position.z)); _a.copy(L.e.g.position); const top = L.e.bb.max.y * L.e.o.s[1] * .5; _a.y += top; _b.set(_a.x + Math.sin(y) * r, _a.y + r * .35, _a.z + Math.cos(y) * r); const q0 = c.quaternion.clone(); c.position.lerp(_b, k); c.lookAt(_a); c.quaternion.slerpQuaternions(q0, c.quaternion.clone(), k); c.updateMatrixWorld(); if (L.t <= 0) this.lk2 = null; }
  }
};
Object.assign(G.Game.prototype, X);
})();
