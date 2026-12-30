
/* =====================================================================
   MORE ACTIONS IN THE INSPECTOR: hero abilities and level rules.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
FIELDS.player.push(
  { t: 'head', l: 'More movement' },
  { k: 'airJumps', l: 'Air jumps', min: 0, max: 5, u: 'extra jumps in the air' }, { k: 'hover', l: 'Hover', min: 0, max: 10, step: 0.1, u: 's, hold jump in the air' },
  { k: 'flap', l: 'Flap: jump again and again in the air', t: 'check' }, { k: 'fly', l: 'Flies: no gravity, Up and Down steer', t: 'check' }, { k: 'jet', l: 'Jet pack: hold jump to rise', t: 'check' }, { k: 'pogo', l: 'Pogo: never stops bouncing', t: 'check' },
  { k: 'sprint', l: 'Sprint (hold Shift)', t: 'check' }, { k: 'chargeJump', l: 'Charged jump (hold Down, then jump)', t: 'check' }, { k: 'wallClimb', l: 'Climbs walls (hold Up at a wall)', t: 'check' },
  { k: 'airDashes', l: 'Air dashes', min: 1, max: 5, when: P => !!P.dash }, { k: 'dashUp', l: 'Dash upward (hold Up)', t: 'check', when: P => !!P.dash }, { k: 'blink', l: 'Blink (Shift): steps through thin walls', t: 'check', when: P => !P.dash },
  { k: 'fallMax', l: 'Fall speed', min: 0, max: 3000, step: 20, u: 'px/s at most, 0 = normal' }, { k: 'grip', l: 'Grip: ice and mud do nothing', t: 'check' }, { k: 'sink', l: 'Heavy: walks on the bottom of water', t: 'check' }, { k: 'swimFast', l: 'Swims at full speed', t: 'check' },
  { t: 'head', l: 'More weapons' },
  { k: 'aimUp', l: 'Aims up (hold Up and fire)', t: 'check' }, { k: 'spread', l: 'Spread: three shots', t: 'check' }, { k: 'rapid', l: 'Rapid fire', t: 'check' }, { k: 'pierce', l: 'Shots go through enemies', t: 'check' }, { k: 'bounce', l: 'Shots bounce off walls', t: 'check' },
  { k: 'homing', l: 'Shots seek enemies', t: 'check' }, { k: 'lob', l: 'Lobbed shots that arc', t: 'check' }, { k: 'boomerang', l: 'Boomerang: shots come back', t: 'check' }, { k: 'bomb', l: 'Bombs instead of shots', t: 'check' }, { k: 'spin', l: 'Sword hits both sides', t: 'check' },
  { k: 'power', l: 'Hit strength', min: 1, max: 9 },
  { t: 'head', l: 'Toughness' },
  { k: 'armor', l: 'Armour', min: 0, max: 9, u: 'hits shrugged off per level' }, { k: 'regen', l: 'Heals', min: 0, max: 120, step: 0.5, u: 's per heart, 0 = never' }, { k: 'vampire', l: 'Heart per', min: 0, max: 50, u: 'enemies beaten, 0 = never' },
  { k: 'magnet', l: 'Pulls collectibles in', t: 'check' }, { k: 'heavyBoots', l: 'Heavy boots: can jump on anything', t: 'check' }, { k: 'thorns', l: 'Thorns: enemies that touch are hit', t: 'check' }
);
const RULES = [
  { t: 'head', l: 'How the level is won' },
  { k: 'goalCoins', l: 'Collect', min: 0, max: 4000, u: 'to finish, 0 = off' }, { k: 'goalScore', l: 'Score', min: 0, max: 1000000, step: 50, u: 'to finish, 0 = off' }, { k: 'survive', l: 'Survive', min: 0, max: 3600, step: 5, u: 's to finish, 0 = off' }, { k: 'clearFoes', l: 'Finish when every enemy is beaten', t: 'check' },
  { t: 'head', l: 'Bonuses at the finish' },
  { k: 'par', l: 'Par time', min: 0, max: 3600, step: 5, u: 's, +500 if beaten' }, { k: 'bonusAll', l: '+300 for every collectible', t: 'check' }, { k: 'bonusNoHit', l: '+300 for no hits taken', t: 'check' }, { k: 'heartEvery', l: 'Heart per', min: 0, max: 999, u: 'collectibles, 0 = off' },
  { t: 'head', l: 'Limits' },
  { k: 'hearts', l: 'Hearts', min: 0, max: 9, u: 'for this level, 0 = as usual' }, { k: 'oneHit', l: 'One hit ends the try', t: 'check' }, { k: 'jumpLimit', l: 'Jumps', min: 0, max: 999, u: 'allowed, 0 = any' }, { k: 'ammo', l: 'Shots', min: 0, max: 999, u: 'allowed, 0 = any' }, { k: 'hunger', l: 'Hunger', min: 0, max: 600, u: 's without a pick-up costs a heart' },
  { t: 'head', l: 'The world' },
  { k: 'wind', l: 'Wind', min: -2000, max: 2000, step: 20, u: 'px/s, minus = left' }, { k: 'rise', l: 'Rising lava', min: 0, max: 2000, step: 10, u: 'px/s, 0 = off' }, { k: 'ice', l: 'All ground is icy', t: 'check' }, { k: 'wrap', l: 'Wrap round: off one side, on the other', t: 'check' }, { k: 'noBack', l: 'The camera never goes back', t: 'check' },
  { k: 'speedMul', l: 'Hero speed', min: 0, max: 4, step: 0.1, u: '×, 0 = normal' }, { k: 'enemySpeed', l: 'Enemy speed', min: 0, max: 4, step: 0.1, u: '×, 0 = normal' }, { k: 'mirror', l: 'Mirror: left and right are swapped', t: 'check' }, { k: 'restless', l: 'Restless: the hero cannot stand still', t: 'check' },
  { k: 'peaceful', l: 'Peaceful: enemies only push', t: 'check' }, { k: 'respawnFoes', l: 'Enemies return', min: 0, max: 600, u: 's after being beaten, 0 = never' }
];
function rulesSection(s) {
  const R = s.rules || {}, rows = [], used = Object.keys(R).filter(k => R[k]).length;
  const setR = function (k, v) { const r = Object.assign({}, s.rules); if (v === false || v === 0 || v == null || v === '') delete r[k]; else r[k] = v; s.rules = r; commit(); };
  for (const f of RULES) rows.push(fieldRow(Object.assign({}, f, { k: f.k }), R, setR));
  const box = h('details', { class: 'more' }, h('summary', { text: 'More rules' + (used ? ' (' + used + ' on)' : '') }), kv.apply(null, rows));
  if (used) box.open = true;
  return sec('Rules for this level', box, h('p', { class: 'note', text: 'Rules change how this one level plays. Leave a number at 0 to switch that rule off.' }));
}

/* ---------- more enemy moves and traits, more power-ups ---------- */
FIELDS.enemy[0].o.push(['walker', 'Walks toward the player'], ['jumper', 'Walks and jumps what is in the way'], ['sine', 'Flies in waves'], ['circle', 'Circles a point'], ['dive', 'Dives at the player'], ['bomber', 'Flies over and drops bombs'],
  ['shy', 'Moves only when not watched'], ['bounce', 'Bounces off everything'], ['slam', 'Drops from above, climbs back'], ['pop', 'Pops up and down'], ['flee', 'Runs from the player'], ['ambush', 'Waits, then chases'], ['blink', 'Vanishes and turns up near the player']);
FIELDS.enemy[1].when = P => ['still', 'turret', 'pop', 'blink'].indexOf(P.move) < 0;
FIELDS.enemy[2].when = P => ['patrol', 'fly', 'sine', 'circle', 'bomber', 'pop', 'ambush'].indexOf(P.move) >= 0;
FIELDS.enemy[3].when = P => ['turret', 'bomber', 'blink'].indexOf(P.move) >= 0 || !!P.shoots;
FIELDS.enemy.push(
  { k: 'amp', l: 'Wave height', t: 'tiles', min: 0.2, max: 20, step: 0.5, u: 'tiles', when: P => P.move === 'sine' },
  { k: 'burst', l: 'Shots in a burst', min: 1, max: 8, when: P => P.move === 'turret' }, { k: 'fan', l: 'Shots in a fan', min: 1, max: 9, when: P => P.move === 'turret' || !!P.shoots }, { k: 'lob', l: 'Lobs its shots in an arc', t: 'check', when: P => P.move === 'turret' || !!P.shoots },
  { t: 'head', l: 'Traits' },
  { k: 'shoots', l: 'Also shoots', t: 'check', rer: 1, when: P => P.move !== 'turret' }, { k: 'shieldFront', l: 'Shield: shots from the front bounce off', t: 'check' }, { k: 'armored', l: 'Armoured: shots do nothing', t: 'check' }, { k: 'boom', l: 'Explodes when beaten', t: 'check' },
  { k: 'drops', l: 'Leaves', t: 'sel', o: [['none', 'Nothing'], ['coin', 'A coin'], ['gem', 'A gem'], ['heart', 'A heart'], ['key', 'A key'], ['star', 'A power star']] },
  { k: 'boss', l: 'Boss: health bar, faster at half health', t: 'check' }, { k: 'summon', l: 'Calls help', min: 0, max: 120, step: 0.5, u: 's between, 0 = never' }, { k: 'trail', l: 'Leaves a burning trail', t: 'check' }, { k: 'heal', l: 'Heals', min: 0, max: 120, step: 0.5, u: 's per point, 0 = never' }
);
FIELDS.powerup[0].o.push(['heal', 'Full hearts'], ['ghost', 'Ghost cloak: enemies pass through'], ['spread', 'Spread shot'], ['rapid', 'Rapid fire'], ['pierce', 'Piercing shots'], ['homing', 'Seeking shots'], ['bounce', 'Bouncing shots'], ['bomb', 'Bombs'], ['wings', 'Wings: jump in the air'],
  ['slow', 'Slow motion'], ['invis', 'Unseen by enemies'], ['nuke', 'Clears the screen of enemies'], ['coins', 'Coin shower'], ['jump', 'One more air jump for the level'], ['save', 'Saves this spot'], ['dizzy', 'Dizzy: left and right swap'], ['heavy', 'Heavy: short jumps'],
  ['bubble', 'Bubble: floats up'], ['wallClimb', 'Climbing gloves'], ['mystery', 'Mystery: one at random']);

/* ---------- new pieces, wiring and more options on old ones ---------- */
const LOCKS = [['any', 'Any key'], ['A', 'Red'], ['B', 'Blue'], ['C', 'Green'], ['D', 'Yellow']], GIVES = [['none', 'Nothing more'], ['heart', 'A heart'], ['key', 'A key'], ['coins', '50 points'], ['shield', 'A shield'], ['star', 'A power star']];
SURF.push(['boostR', 'Speed strip to the right'], ['boostL', 'Speed strip to the left'], ['hot', 'Hot: burns if you stand still']);
FIELDS.field = [{ k: 'kind', l: 'Inside it', t: 'sel', rer: 1, o: [['lowgrav', 'Low gravity'], ['heavy', 'Heavy gravity'], ['antigrav', 'Things float up'], ['slow', 'Slow'], ['fast', 'Fast'], ['sand', 'Quicksand'], ['nojump', 'No jumping'], ['silence', 'No shooting'], ['heal', 'Heals over time'], ['poison', 'Hurts over time'], ['current', 'A current pushes'], ['zoom', 'The camera zooms']] },
  { k: 'zoom', l: 'Zoom', min: 0.5, max: 2, step: 0.1, u: '×', when: P => P.kind === 'zoom' }];
FIELDS.chest = [{ k: 'coins', l: 'Coins inside', min: 0, max: 99, u: '× 10 points' }, { k: 'gives', l: 'Also holds', t: 'sel', o: GIVES }, { k: 'locked', l: 'Locked: needs a key', t: 'check', rer: 1 }, { k: 'lock', l: 'Key colour', t: 'sel', o: LOCKS, when: P => !!P.locked }];
FIELDS.shop = [{ k: 'cost', l: 'Price', min: 0, max: 100000, step: 10, u: 'points' }, { k: 'gives', l: 'Sells', t: 'sel', o: GIVES.slice(1) }];
FIELDS.cannon = [{ k: 'power', l: 'Power', min: 0.5, max: 6, step: 0.1 }, { k: 'delay', l: 'Fires after', min: 0.1, max: 5, step: 0.1, u: 's, or press jump' }];
FIELDS.key = [{ k: 'lock', l: 'Colour', t: 'sel', o: LOCKS }];
FIELDS.door = [{ k: 'lock', l: 'Opens for', t: 'sel', o: LOCKS }];
FIELDS.crate = [{ k: 'tnt', l: 'TNT: blows up when shot or bombed', t: 'check' }, { k: 'slide', l: 'Slides on after one push', t: 'check' }];
FIELDS.checkpoint = [{ k: 'heal', l: 'Also refills hearts', t: 'check' }];
FIELDS.sign = (FIELDS.sign || []).concat([{ k: 'gift', l: 'Gives once', t: 'sel', o: GIVES }]);
FIELDS['switch'][1].o.push(['shot', 'Target: a shot flips it'], ['pound', 'Needs a ground pound'], ['near', 'On while the player is near'], ['heavy', 'Only a crate holds it down']);
FIELDS['switch'].push({ k: 'radius', l: 'Reach', t: 'tiles', min: 0.5, max: 30, step: 0.5, u: 'tiles', when: P => P.mode === 'near' }, { k: 'foes', l: 'Enemies can press it too', t: 'check' });
FIELDS.gate.push({ k: 'needFoes', l: 'Opens when every enemy is beaten', t: 'check' }, { k: 'needScore', l: 'Or opens at score', min: 0, max: 1000000, step: 50 }, { k: 'on', l: 'Shut for', min: 0, max: 60, step: 0.1, u: 's, 0 = no timer' }, { k: 'off', l: 'Open for', min: 0, max: 60, step: 0.1, u: 'seconds' }, { k: 'latch', l: 'Stays open once opened', t: 'check' });
FIELDS.teleport.push({ k: 'enter', l: 'A door: press Up to go in', t: 'check' }, { k: 'exit', l: 'Way out only', t: 'check' });
FIELDS.goal.push({ k: 'needKeys', l: 'Needs keys', min: 0, max: 9 });
FIELDS.powerup.push({ k: 'respawn', l: 'Comes back', min: 0, max: 600, step: 0.5, u: 's, 0 = never' });
FIELDS.breakable.push({ k: 'tough', l: 'Tough: only bombs break it', t: 'check' }, { k: 'back', l: 'Grows back', min: 0, max: 600, step: 0.5, u: 's, 0 = never' }, { k: 'hidden', l: 'Hidden until bumped from below', t: 'check' });
FIELDS.solid.push({ k: 'hidden', l: 'Hidden until bumped from below', t: 'check' });
FIELDS.platform.push({ k: 'fall', l: 'Falls when stood on', t: 'check' }, { k: 'sinks', l: 'Sinks while stood on', t: 'check' });
const WIRE = [{ t: 'head', l: 'Wiring' }, { k: 'wire', l: 'Wired to', t: 'sel', rer: 1, o: [['none', 'Nothing']].concat(CHS) }, { k: 'wireMode', l: 'While on', t: 'sel', o: [['', 'It runs (fans, belts, movers, nests, teleporters)'], ['show', 'It is there'], ['hide', 'It is gone']], when: P => P.wire && P.wire !== 'none' }, { k: 'wireInv', l: 'The other way round', t: 'check', when: P => P.wire && P.wire !== 'none' }];
for (const r of ['solid', 'platform', 'hazard', 'fan', 'spawner', 'teleport', 'field', 'ladder', 'spring', 'coin']) FIELDS[r] = (FIELDS[r] || []).concat(WIRE);

/* ---------- version 3.1: another fifty-five options ---------- */
FIELDS.player.push({ t: 'head', l: 'Tricks and helpers' },
  { k: 'crouch', l: 'Ducks under low gaps (hold Down)', t: 'check' }, { k: 'autoStep', l: 'Walks up steps one tile high', t: 'check' }, { k: 'waterWalk', l: 'Walks on water (Down sinks)', t: 'check' }, { k: 'momentum', l: 'Gets faster the longer it runs', t: 'check' }, { k: 'highBounce', l: 'Bounces high off enemies', t: 'check' },
  { k: 'aimDown', l: 'Aims down in the air (hold Down and fire)', t: 'check' }, { k: 'recoil', l: 'Shots push the hero back', t: 'check' }, { k: 'autoFire', l: 'Fires by itself', t: 'check' }, { k: 'deflect', l: 'Shots and sword stop enemy shots', t: 'check' },
  { k: 'orbit', l: 'Guard orb circles the hero', t: 'check' }, { k: 'buddy', l: 'A buddy that shoots at enemies', t: 'check' }, { k: 'camouflage', l: 'Unseen while standing still', t: 'check' }, { k: 'lucky', l: 'Collectibles count double', t: 'check' },
  { k: 'fireproof', l: 'Lava and hot ground do nothing', t: 'check' }, { k: 'spikeproof', l: 'Spikes do nothing', t: 'check' }, { k: 'mercy', l: 'Safe for longer after a hit', t: 'check' }, { k: 'secondChance', l: 'Second chance: the last heart comes back once', t: 'check' }, { k: 'parachute', l: 'Parachute: the first fall is free', t: 'check' });
{
  const at = l => RULES.findIndex(f => f.t === 'head' && f.l === l), into = function (head, list) { let i = at(head) + 1; while (i < RULES.length && RULES[i].t !== 'head') i++; RULES.splice.apply(RULES, [i, 0].concat(list)); };
  into('How the level is won', [{ k: 'goalKills', l: 'Beat', min: 0, max: 999, u: 'enemies to finish, 0 = off' }]);
  into('Bonuses at the finish', [{ k: 'coinCombo', l: 'Quick collecting pays up to 5 times', t: 'check' }, { k: 'enemyCoins', l: 'Beaten enemies leave a coin', t: 'check' }, { k: 'coinTime', l: 'Clock', min: 0, max: 60, u: 's more per collectible' }, { k: 'killTime', l: 'Clock', min: 0, max: 60, u: 's more per enemy beaten' }]);
  into('Limits', [{ k: 'scoreDrain', l: 'Score drain', min: 0, max: 1000, u: 'points a second' }, { k: 'safePits', l: 'Falls and lava cost no heart', t: 'check' }, { k: 'startKeys', l: 'Keys', min: 0, max: 9, u: 'at the start' }, { k: 'startShield', l: 'Starts with a shield', t: 'check' }]);
  into('The world', [{ k: 'windFlip', l: 'Wind turns', min: 0, max: 120, step: 0.5, u: 's between, 0 = steady' }, { k: 'quake', l: 'Earthquake', min: 0, max: 120, step: 0.5, u: 's between, 0 = none' }, { k: 'meteor', l: 'Falling rocks', min: 0, max: 60, step: 0.1, u: 's between, 0 = none' }, { k: 'pulse', l: 'Gravity shifts', min: 0, max: 120, step: 0.5, u: 's between, 0 = never' }, { k: 'bounceAll', l: 'All ground is bouncy', t: 'check' }]);
}
FIELDS.enemy[0].o.push(['mimic', 'Copies the player the other way round'], ['rise', 'Rises, then starts again from below'], ['rain', 'Falls, then starts again from above'], ['updown', 'Goes up and down']);
{ const w = FIELDS.enemy[2].when; FIELDS.enemy[2].when = P => P.move === 'updown' || w(P); const r = FIELDS.enemy[3].when; FIELDS.enemy[3].when = P => +P.ring > 0 || r(P); }
FIELDS.enemy.push({ k: 'ring', l: 'Ring of shots', min: 0, max: 16, u: 'shots, 0 = none' }, { k: 'reflect', l: 'Sends shots back', t: 'check' }, { k: 'trampoline', l: 'Trampoline: cannot be beaten by a jump, bounces high', t: 'check' }, { k: 'thief', l: 'Thief: takes 50 points, not a heart', t: 'check' }, { k: 'chill', l: 'Chills: slows the player on touch', t: 'check' }, { k: 'pull', l: 'Pulls the player', min: 0, max: 1500, step: 20, u: 'px/s, 0 = no' }, { k: 'revive', l: 'Gets up again', min: 0, max: 60, step: 0.5, u: 's later, once, 0 = no' });
FIELDS.coin.splice(1, 0, { k: 'flee', l: 'Runs away from the player', t: 'check' }, { k: 'vanish', l: 'Vanishes', min: 0, max: 60, step: 0.5, u: 's after it is seen, 0 = never' });
const BLINKY = [{ k: 'on', l: 'Solid for', min: 0, max: 60, step: 0.1, u: 's, 0 = always' }, { k: 'off', l: 'Gone for', min: 0, max: 60, step: 0.1, u: 'seconds' }, { k: 'shift', l: 'Starts', min: 0, max: 60, step: 0.1, u: 's into its beat' }];
FIELDS.solid.splice.apply(FIELDS.solid, [1, 0].concat(BLINKY, [{ k: 'foeWall', l: 'Only stops enemies', t: 'check' }, { k: 'shotPass', l: 'Shots fly through', t: 'check' }]));
FIELDS.platform.splice.apply(FIELDS.platform, [1, 0].concat(BLINKY));
FIELDS.breakable.push({ k: 'hits', l: 'Hits to break', min: 1, max: 20 }, { k: 'chain', l: 'Breaks its neighbours too', t: 'check' });
FIELDS.crate.push({ k: 'float', l: 'Floats on water', t: 'check' });
FIELDS.hazard.splice(2, 0, { k: 'follow', l: 'Follows', min: 0, max: 1500, step: 20, u: 'px/s toward the player, 0 = no' });
FIELDS.goal.push({ k: 'toLevel', l: 'Leads to level', min: 0, max: 60, u: '0 = the next one' });
FIELDS.gate.push({ k: 'all', l: 'Needs every switch on its channel', t: 'check' });
FIELDS.teleport.splice(1, 0, { k: 'random', l: 'Goes to a random partner', t: 'check' });

/* ---------- version 3.4: another seventy options ---------- */
FIELDS.player.push({ t: 'head', l: 'New moves' },
  { k: 'ledgeGrab', l: 'Grabs ledges (jump climbs, Down lets go)', t: 'check' }, { k: 'wallStick', l: 'Sticks to walls', t: 'check' }, { k: 'grapple', l: 'Grapple (Shift): zips to the nearest ledge above', t: 'check', when: P => !P.dash }, { k: 'recall', l: 'Recall (Shift): back to 2 seconds ago', t: 'check', when: P => !P.dash },
  { k: 'clouds', l: 'Cloud steps', min: 0, max: 5, u: 'per jump: jump in the air to stand on one' }, { k: 'fastFall', l: 'Drops fast (hold Down in the air)', t: 'check' }, { k: 'weight', l: 'Weight', min: 0, max: 3, step: 0.1, u: '×, 0 = normal, less floats' }, { k: 'dig', l: 'Digs down through breakable blocks (hold Down)', t: 'check' },
  { k: 'landShock', l: 'Hard landings stun enemies', t: 'check' }, { k: 'car', l: 'Top-down: drives like a car', t: 'check' }, { k: 'lamp', l: 'Lamp', min: 0, max: 4, step: 0.1, u: '× light in dark levels, 0 = normal' },
  { t: 'head', l: 'New shots' },
  { k: 'autoAim', l: 'Aims at the nearest enemy', t: 'check' }, { k: 'backShot', l: 'Also fires backwards', t: 'check' }, { k: 'ringShot', l: 'Fires in eight directions', t: 'check' }, { k: 'echoShot', l: 'Every shot repeats', t: 'check' }, { k: 'explosive', l: 'Shots explode', t: 'check' }, { k: 'freezeShot', l: 'Shots freeze enemies first', t: 'check' },
  { k: 'knock', l: 'Shots push enemies back', t: 'check' }, { k: 'ghostShot', l: 'Shots go through walls', t: 'check' }, { k: 'stepShot', l: 'Shots leave a step on walls', t: 'check' },
  { t: 'head', l: 'Rewards for beating enemies' },
  { k: 'rush', l: 'Speed for 3 seconds', t: 'check' }, { k: 'killJump', l: 'One more jump and dash in the air', t: 'check' }, { k: 'shieldBack', l: 'New shield', min: 0, max: 120, step: 0.5, u: 's after losing one, 0 = never' });
FIELDS.enemy[0].o.push(['stalk', 'Circles the player'], ['crawl', 'Crawls round walls and ceilings'], ['leap', 'Leaps at the player'], ['roll', 'Rolls, faster and faster'], ['guard', 'Guards its post']);
{ const w = FIELDS.enemy[2].when; FIELDS.enemy[2].when = P => ['stalk', 'leap', 'guard'].indexOf(P.move) >= 0 || w(P); }
FIELDS.enemy.push({ k: 'grow', l: 'Grows with every hit', t: 'check' }, { k: 'phase', l: 'Ghostly', min: 0, max: 60, step: 0.1, u: 's on, s off, 0 = never' }, { k: 'aura', l: 'Protects the enemies near it', t: 'check' }, { k: 'grab', l: 'Holds the player instead of hurting', t: 'check' }, { k: 'seek', l: 'Its shots follow the player', t: 'check' },
  { k: 'syncJump', l: 'Jumps when the player jumps', t: 'check' }, { k: 'bounty', l: 'Bounty', min: 0, max: 100000, step: 50, u: 'extra points' }, { k: 'wakes', l: 'Sleeps until', t: 'sel', o: [['none', 'Never sleeps']].concat(CHS.map(c => [c[0], 'Channel ' + c[1] + ' is on'])) });
SURF.push(['springy', 'Springy: jumps go higher']);
FIELDS.platform.push({ k: 'dropThru', l: 'Down drops through it', t: 'check' });
FIELDS.coin.push({ k: 'seq', l: 'Number', min: 0, max: 99, u: 'collected in order, 0 = any time' }, { k: 'trigger', l: 'When all are collected', t: 'sel', o: [['none', 'Nothing']].concat(CHS.map(c => [c[0], 'Channel ' + c[1] + ' turns on'])) });
FIELDS.door.push({ k: 'toll', l: 'Opens for', min: 0, max: 100000, step: 10, u: 'points, 0 = needs a key' });
FIELDS.goal.push({ k: 'needChan', l: 'Works', t: 'sel', o: [['none', 'Always']].concat(CHS.map(c => [c[0], 'While channel ' + c[1] + ' is on'])) });
FIELDS.hazard.push({ k: 'brittle', l: 'A shot breaks it', t: 'check' }, { k: 'swell', l: 'Swells to', min: 0, max: 5, step: 0.1, u: '× its size and back, 0 = no' });
FIELDS.crate.push({ k: 'returns', l: 'Comes back when it falls out', t: 'check' });
FIELDS.fan.splice(1, 0, { k: 'on', l: 'Blows for', min: 0, max: 60, step: 0.1, u: 's, 0 = always' }, { k: 'off', l: 'Rests for', min: 0, max: 60, step: 0.1, u: 'seconds' });
FIELDS.teleport.splice(1, 0, { k: 'keep', l: 'Comes out at the same speed', t: 'check' });
FIELDS.spawner.push({ k: 'hp', l: 'Shots to destroy', min: 0, max: 99, u: '0 = cannot be destroyed' });
FIELDS['switch'][1].o.push(['charge', 'Stand on it until it is full'], ['use', 'Press Up to flip it']);
{ const w = FIELDS['switch'][2]; w.l = 'Seconds'; w.when = P => P.mode === 'timer' || P.mode === 'charge'; }
FIELDS.water = (FIELDS.water || []).concat([{ k: 'flow', l: 'Flows', min: -2000, max: 2000, step: 20, u: 'px/s, minus = left' }]);
FIELDS.field[0].o.push(['mirror', 'Left and right are swapped'], ['calm', 'Enemies fall asleep']);
FIELDS.breakable.push({ k: 'blast', l: 'Blows up when broken', t: 'check' });
FIELDS.powerup[0].o.push(['tiny', 'Tiny: fits through small gaps'], ['giant', 'Giant: smashes blocks and enemies'], ['forward', 'Carries you to the next checkpoint'], ['midas', 'Turns enemies on screen into coins']);
{
  const at = l => RULES.findIndex(f => f.t === 'head' && f.l === l), into = function (head, list) { let i = at(head) + 1; while (i < RULES.length && RULES[i].t !== 'head') i++; RULES.splice.apply(RULES, [i, 0].concat(list)); };
  into('How the level is won', [{ k: 'goalFar', l: 'Reach tile', min: 0, max: 1280, u: 'from the left, 0 = off' }, { k: 'goalSwitches', l: 'Finish when every switch is on', t: 'check' }, { k: 'goalBreak', l: 'Finish when every breakable block is gone', t: 'check' }]);
  into('Bonuses at the finish', [{ k: 'timeBonus', l: 'Time left', min: 0, max: 1000, u: 'points per second on the clock' }]);
  into('Limits', [{ k: 'coinShield', l: 'A hit costs your collectibles first, then hearts', t: 'check' }, { k: 'hotFloor', l: 'Hot floor', min: 0, max: 60, step: 0.1, u: 's of standing or running, 0 = off' }, { k: 'everPower', l: 'Power-ups never run out', t: 'check' }]);
  into('The world', [{ k: 'timeStill', l: 'Time almost stops while the hero stands still', t: 'check' }, { k: 'dayNight', l: 'Day and night', min: 0, max: 600, u: 's each, 0 = off' }, { k: 'flood', l: 'Flood', min: 0, max: 1000, step: 10, u: 'px/s of rising water, 0 = off' }, { k: 'arrivals', l: 'Enemies arrive', min: 0, max: 120, step: 0.5, u: 's between, 0 = never' }, { k: 'gifts', l: 'Power-ups drop in', min: 0, max: 120, step: 0.5, u: 's between, 0 = never' }]);
}
