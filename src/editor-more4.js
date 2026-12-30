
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
