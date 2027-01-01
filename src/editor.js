/* 4K Game Dev Studio: the editor. Produced by Jack Orville Rose Jr. */
(function () {
'use strict';
const G = GDS, VW = G.VW, VH = G.VH, T = G.TILE;
const $ = id => document.getElementById(id);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const SAVE_KEY = 'gds4k.project.v1';

/* ---------- tiny DOM helpers ---------- */
function h(tag, attrs) {
  const n = document.createElement(tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === 'text') n.textContent = v;
    else if (k === 'class') n.className = v;
    else if (k.indexOf('on') === 0) n.addEventListener(k.slice(2), v);
    else if (k === 'value') n.value = v;
    else if (k === 'checked') n.checked = !!v;
    else n.setAttribute(k, v === true ? '' : v);
  }
  for (let i = 2; i < arguments.length; i++) { const c = arguments[i]; if (c == null) continue; n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); }
  return n;
}
const IC = {
  undo: '<path d="M5 3 2 6l3 3"/><path d="M2 6h7a4 4 0 0 1 0 8H6"/>',
  redo: '<path d="m11 3 3 3-3 3"/><path d="M14 6H7a4 4 0 0 0 0 8h3"/>',
  play: '<path d="M4 2.5v11l9-5.5z" fill="currentColor" stroke="none"/>',
  stop: '<rect x="3.5" y="3.5" width="9" height="9" fill="currentColor" stroke="none"/>',
  select: '<path d="M3 2v11l3-3 2 4 2-1-2-4h4z"/>',
  draw: '<path d="m2 14 1-4 8-8 3 3-8 8z"/><path d="m9 4 3 3"/>',
  erase: '<path d="M6 13 2 9l7-7 5 5-6 6z"/><path d="m5 6 5 5M6 13h8"/>',
  pan: '<path d="M8 1v14M1 8h14M8 1 6 3M8 1l2 2M8 15l-2-2M8 15l2-2M1 8l2-2M1 8l2 2M15 8l-2-2M15 8l-2 2"/>',
  grid: '<path d="M2 2h12v12H2zM6 2v12M10 2v12M2 6h12M2 10h12"/>',
  box: '<path d="M2.5 2.5h11v11h-11z" stroke-dasharray="2 2"/><rect x="5.5" y="5.5" width="5" height="5"/>',
  minus: '<path d="M3 8h10"/>', plus: '<path d="M3 8h10M8 3v10"/>',
  paint: '<path d="M3 13V9l6-6 4 4-6 6z"/><path d="M2 14h12"/><path d="m8 4 4 4"/>',
  panelL: '<path d="M2 2h12v12H2zM6 2v12"/>', panelR: '<path d="M2 2h12v12H2zM10 2v12"/>'
};
const icon = n => '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" aria-hidden="true" data-ic="' + n + '">' + IC[n] + '</svg>';
document.querySelectorAll('i[data-ic]').forEach(n => { n.outerHTML = icon(n.dataset.ic); });

/* ---------- state ---------- */
let project = null, sceneIx = 0, sel = new Set(), tool = 'select', armed = 'hero-bot', snap = true, grid = 120, showBoxes = false, showFilter = true;
let live = false, rulers = true, minimap = true, scatter = false, playSpawn = null;
const brush = { on: false, color: '#f2b233', color2: '#ffffff' }, testOpt = { god: false, slow: false, boxes: false };
let game = null, history = [], hIx = 0, dirty = true, saveTimer = 0, libCat = 'All', spaceDown = false, clip = [], coach = '';
const view = { x: 0, y: 0, z: 0.2 };
const stage = $('stage'), ctx = stage.getContext('2d'), wrap = $('stageWrap');
const S = () => project.scenes[sceneIx];
const byId = id => S().objects.find(o => o.id === id);
const selected = () => S().objects.filter(o => sel.has(o.id));
const SIT = new Set(['hero-bot', 'hero-fox', 'hero-knight', 'hero-astro', 'hero-blob', 'en-slime', 'en-crab', 'lv-flag', 'lv-check', 'lv-door', 'lv-spring', 'lv-spikes', 'lv-sign', 'sc-tree', 'sc-pine', 'sc-bush', 'sc-tuft', 'sc-flower', 'sc-mushroom', 'sc-cactus', 'sc-rock', 'sc-crystal', 'sc-mountain', 'sc-house', 'sc-fence', 'sc-lamp',
  'hero-cat', 'hero-panda', 'hero-bunny', 'hero-ninja', 'hero-wizard', 'hero-pirate', 'hero-royal', 'hero-alien', 'hero-miner', 'hero-diver', 'en-turret', 'en-frog', 'en-ram', 'en-snail', 'en-golem', 'en-guard',
  'mc-switch', 'mc-lever', 'mc-gate', 'mc-coingate', 'mc-valve', 'mc-tele', 'mc-cannon', 'mc-crate', 'mc-nest', 'mc-mine', 't-shroom',
  'sc-palm', 'sc-deadtree', 'sc-maple', 'sc-column', 'sc-statue', 'sc-barrel', 'sc-windmill', 'sc-tent', 'sc-campfire', 'sc-banner', 'sc-arrow', 'sc-coral', 'sc-seaweed', 'sc-terminal', 'sc-building', 'sc-snowman', 'sc-candycane', 'sc-pumpkin', 'sc-grave', 'sc-well', 'sc-bench', 'sc-cone', 'sc-lighthouse', 'sc-chest', 'sc-rocket', 'sc-igloo', 'sc-lollipop', 'sc-totem', 'sc-pyramid']);

function defOf(a) {
  if (G.CAT_BY_ID[a]) return G.CAT_BY_ID[a]; if (a && a.indexOf('toy:') === 0 && TOY.has(a)) return TOY.get(a);
  if (a && a.indexOf('img:') === 0) {
    const im = project.assets[a.slice(4)];
    if (im) { const k = Math.min(1, 480 / Math.max(im.w, im.h)); return { id: a, name: im.name, cat: 'My pictures', w: Math.round(im.dw || im.w * k), h: Math.round(im.dh || im.h * k), role: im.role || 'none', color: '#ffffff', color2: '#ffffff', img: true }; }
  }
  if (a && a.indexOf('stamp:') === 0) { const st = project.stamps.find(x => x.id === a.slice(6)); if (st) { const b = stampBounds(st); return { id: a, name: st.name, cat: 'My stamps', w: b.w, h: b.h, role: 'none', color: '#ffffff', color2: '#ffffff', stamp: st }; } }
  return G.CAT_BY_ID['sh-rect'];
}
function newObject(a, x, y, extra) {
  const d = defOf(a);
  if (!d.img) { const o = G.makeObject(a, x, y, extra); if (brush.on && !extra) { o.color = brush.color; o.color2 = brush.color2; } return o; }
  return Object.assign({ id: G.uid(), a: a, x: x, y: y, w: d.w, h: d.h, rot: 0, flip: false, op: 1, color: '#ffffff', color2: '#ffffff', role: d.role || 'none' }, extra || null);
}
function nameOf(o) { return o.name || defOf(o.a).name || 'Piece'; }

/* =====================================================================
   STARTER GAMES
   ===================================================================== */
const blk = (a, col, row, cols, rows, ex) => G.makeObject(a, (col + cols / 2) * T, (row + rows / 2) * T, Object.assign({ w: cols * T, h: rows * T }, ex));
const sit = (a, col, row, ex) => { const hh = (ex && ex.h) || G.CAT_BY_ID[a].h; return G.makeObject(a, (col + 0.5) * T, (row + 1) * T - hh / 2, ex); };
const mid = (a, col, row, ex) => G.makeObject(a, (col + 0.5) * T, (row + 0.5) * T, ex);
const cloud = (col, row) => G.makeObject('t-cloud', (col + 1.5) * T, row * T + 35);
function scene(name, cols, rows, bg, gravity, music, objects) {
  return { id: G.uid(), name: name, w: cols * T, h: rows * T, bg: bg, bgTop: '#20232a', bgBottom: '#3a3f4a', gravity: gravity, music: music, objects: objects };
}
function tplPlatformer() {
  const a = [];
  a.push(sit('sc-mountain', 14, 15), sit('sc-mountain', 62, 15, { w: 1200, h: 760 }), sit('sc-tree', 6, 15), sit('sc-pine', 33, 15), sit('sc-tree', 55, 15), sit('sc-house', 80, 15), sit('sc-pine', 86, 15), sit('sc-tree', 94, 15),
    sit('sc-bush', 10, 15), sit('sc-bush', 37, 15), sit('sc-bush', 64, 15), sit('sc-flower', 17, 15), sit('sc-flower', 28, 15), sit('sc-tuft', 20, 15), sit('sc-tuft', 45, 15), sit('sc-flower', 71, 15), sit('sc-mushroom', 78, 15), sit('sc-fence', 83, 15, { w: 480 }));
  a.push(blk('t-grass', 0, 16, 22, 2), blk('t-grass', 25, 16, 23, 2), blk('t-grass', 51, 16, 22, 2), blk('t-grass', 76, 16, 20, 2), blk('t-grass', 12, 14, 3, 1), blk('t-grass', 16, 12, 3, 1), blk('t-grass', 43, 9, 4, 1));
  a.push(cloud(35, 13), blk('t-crate', 57, 15, 1, 1), blk('t-crate', 58, 14, 1, 2));
  for (const c of [6, 7, 8, 9]) a.push(mid('it-coin', c, 15));
  for (const c of [12, 13, 14]) a.push(mid('it-coin', c, 13));
  a.push(mid('it-gem', 17, 11), mid('it-coin', 22, 13), mid('it-coin', 23, 12), mid('it-coin', 24, 13), mid('it-heart', 36, 12));
  for (const c of [43, 44, 45, 46]) a.push(mid('it-gem', c, 8));
  a.push(mid('it-coin', 57, 14), mid('it-coin', 58, 13), mid('it-coin', 68, 13), mid('it-coin', 69, 13));
  for (const c of [79, 80, 81, 82, 83]) a.push(mid('it-coin', c, 15));
  a.push(sit('lv-sign', 4, 15, { p: { text: 'Arrow keys or A and D to move. Space to jump. Reach the flag!' } }), sit('lv-sign', 53, 15, { p: { text: 'Jump on a slime to squash it. Spikes always hurt.' } }),
    sit('lv-spring', 41, 15), sit('lv-check', 52, 15), G.makeObject('lv-spikes', 69 * T, 16 * T - 30, { w: 240 }), sit('lv-flag', 91, 15));
  a.push(sit('en-slime', 31, 15, { p: { move: 'patrol', speed: 200, range: 300, stomp: true } }), sit('en-slime', 63, 15, { p: { move: 'patrol', speed: 220, range: 200, stomp: true } }));
  a.push(sit('hero-bot', 2, 15));

  const b = [];
  b.push(mid('sc-torch', 6, 13), mid('sc-torch', 12, 13), mid('sc-torch', 33, 13), mid('sc-torch', 62, 13), mid('sc-torch', 86, 13), sit('sc-rock', 9, 15), sit('sc-rock', 53, 15), sit('sc-crystal', 72, 15, { color: '#ff8a3c' }), sit('sc-lamp', 93, 15));
  b.push(blk('t-stone', 0, 16, 18, 2), G.makeObject('lv-lava', 23 * T, 2090, { w: 1200, h: 140 }), blk('t-stone', 28, 16, 30, 2), blk('t-stone', 61, 16, 35, 2),
    G.makeObject('t-stone', 19.5 * T, 1950, { w: 360, h: 60, name: 'Moving stone', m: { type: 'slide', dx: 7 * T, dy: 0, period: 5, spin: 90 } }),
    blk('t-brick', 40, 14, 3, 2), blk('t-brick', 44, 12, 3, 4), blk('t-brick', 48, 10, 3, 1), blk('t-brick', 68, 14, 2, 1), blk('t-brick', 80, 0, 4, 14));
  for (const c of [20, 22, 24, 26]) b.push(mid('it-coin', c, 14));
  b.push(mid('it-coin', 41, 13), mid('it-coin', 45, 11), mid('it-key', 49, 9), mid('it-heart', 68.5, 13), mid('it-gem', 59, 13), mid('it-coin', 86, 15), mid('it-coin', 87, 15), mid('it-coin', 88, 15));
  b.push(sit('lv-sign', 3, 15, { p: { text: 'Ride the moving stone across the lava.' } }), sit('lv-sign', 76, 15, { p: { text: 'Locked. The key is up the brick steps.' } }), sit('lv-check', 29, 15), sit('lv-check', 62, 15),
    G.makeObject('lv-saw', 66 * T, 16 * T - 60, { m: { type: 'slide', dx: 6 * T, dy: 0, period: 3.4, spin: 90 } }), sit('lv-door', 81.5, 15), sit('lv-flag', 90, 15));
  b.push(mid('en-bat', 36, 11, { p: { move: 'fly', speed: 300, range: 360, stomp: true } }), mid('en-bat', 52, 12, { p: { move: 'fly', speed: 320, range: 300, stomp: true } }), sit('en-crab', 76, 15, { flip: true, p: { move: 'patrol', speed: 240, range: 260, stomp: true } }));
  b.push(sit('hero-bot', 2, 15));

  const c = [];
  c.push(sit('sc-pine', 5, 15, { color: '#2a6f7f' }), sit('sc-pine', 22, 15, { color: '#2a6f7f' }), sit('sc-pine', 37, 15, { color: '#2a6f7f' }), sit('sc-pine', 66, 15, { color: '#2a6f7f' }), sit('sc-crystal', 11, 15), sit('sc-crystal', 27, 15, { color: '#35c3e8' }), sit('sc-crystal', 57, 15), sit('sc-crystal', 77, 15, { color: '#35c3e8' }), sit('sc-rock', 43, 15));
  c.push(blk('t-snow', 0, 16, 30, 2), blk('t-snow', 33, 16, 47, 2), cloud(8, 14), cloud(12, 12), cloud(16, 10), cloud(40, 14), cloud(45, 12), cloud(50, 13));
  c.push(mid('it-gem', 9, 13), mid('it-gem', 13, 11), mid('it-gem', 17, 9), mid('it-gem', 31, 12), mid('it-gem', 41, 13), mid('it-gem', 46, 11), mid('it-heart', 51, 12));
  c.push(sit('lv-sign', 3, 15, { p: { text: 'Collect all 6 gems to open the portal. The ghost cannot be squashed.' } }), sit('lv-check', 34, 15),
    G.makeObject('en-spiky', 55.5 * T, 15 * T, { p: { move: 'still', speed: 0, stomp: false }, m: { type: 'slide', dx: 0, dy: -5 * T, period: 2.8, spin: 90 } }),
    G.makeObject('en-spiky', 62.5 * T, 10 * T, { p: { move: 'still', speed: 0, stomp: false }, m: { type: 'slide', dx: 0, dy: 5 * T, period: 2.8, spin: 90 } }),
    mid('en-ghost', 24, 7, { p: { move: 'chase', speed: 170, stomp: false } }), sit('lv-portal', 72, 15, { p: { needAll: true } }));
  c.push(sit('hero-bot', 2, 15));

  return G.normProject({ name: 'Sample game: Flag Run', lives: 3, scenes: [scene('Green Start', 96, 18, 'day', true, 'hop', a), scene('Dusk Ruins', 96, 18, 'sunset', true, 'chase', b), scene('Crystal Night', 80, 18, 'night', true, 'drift', c)] });
}
function tplTopDown() {
  const wall = (col, row, cols, rows, ex) => blk('t-metal', col, row, cols, rows, ex), ship = { p: { speed: 900, jump: 3.2, doubleJump: false, shoot: true } };
  const a = [];
  a.push(mid('sc-planet', 30, 13, { w: 900, h: 640, op: 0.5 }), mid('sc-planet', 54, 8, { w: 520, h: 370, op: 0.4, color: '#5fa8d3' }));
  a.push(wall(0, 0, 64, 1), wall(0, 35, 64, 1), wall(0, 1, 1, 34), wall(63, 1, 1, 34), wall(20, 1, 1, 24), wall(42, 11, 1, 24), wall(43, 25, 8, 1), wall(53, 25, 10, 1),
    wall(51, 25, 2, 1, { role: 'door', color: '#f2b233', color2: '#16130a', name: 'Key gate' }));
  for (const p of [[10, 6], [14, 18], [6, 30], [30, 30], [32, 16], [28, 5], [52, 6], [50, 20]]) a.push(mid('it-star', p[0], p[1]));
  a.push(mid('it-key', 32, 4), mid('it-heart', 6, 22), mid('lv-sign', 7, 3, { p: { text: 'Collect every star, take the key to the yellow gate, then fly into the portal. Space fires.' } }), mid('lv-portal', 57, 30, { p: { needAll: true } }));
  a.push(mid('en-drone', 10, 12, { p: { move: 'fly', speed: 380, range: 600, stomp: false } }), mid('en-drone', 31, 22, { p: { move: 'fly', speed: 420, range: 720, stomp: false } }), mid('en-drone', 52, 13, { p: { move: 'fly', speed: 400, range: 600, stomp: false } }),
    G.makeObject('en-spiky', 26.5 * T, 31 * T, { p: { move: 'still', speed: 0, stomp: false }, m: { type: 'slide', dx: 0, dy: -9 * T, period: 4, spin: 90 } }),
    G.makeObject('en-spiky', 37.5 * T, 6 * T, { p: { move: 'still', speed: 0, stomp: false }, m: { type: 'slide', dx: 0, dy: 9 * T, period: 4, spin: 90 } }));
  a.push(mid('hero-ship', 4, 6, ship));

  const b = [];
  b.push(wall(0, 0, 48, 1), wall(0, 26, 48, 1), wall(0, 1, 1, 25), wall(47, 1, 1, 25), wall(20, 10, 8, 7));
  for (const p of [[12, 5], [36, 5], [12, 22], [36, 22], [24, 4], [24, 22]]) b.push(mid('it-gem', p[0], p[1]));
  b.push(mid('it-heart', 43, 13), mid('lv-sign', 7, 3, { p: { text: 'Ghosts chase you. Shoot them, grab six gems, reach the portal.' } }), mid('lv-portal', 43, 22, { p: { needAll: true } }),
    G.makeObject('lv-saw', 24 * T, 13.5 * T, { m: { type: 'circle', dx: 8 * T, dy: 7 * T, period: 7, spin: 90 } }), G.makeObject('lv-saw', 24 * T, 13.5 * T, { m: { type: 'circle', dx: -8 * T, dy: -7 * T, period: 7, spin: 90 } }),
    mid('en-ghost', 40, 5, { p: { move: 'chase', speed: 230, stomp: false } }), mid('en-ghost', 8, 22, { p: { move: 'chase', speed: 230, stomp: false } }));
  b.push(mid('hero-ship', 4, 5, ship));
  return G.normProject({ name: 'Sample game: Star Courier', lives: 4, accent: '#35c3e8', scenes: [scene('Asteroid Run', 64, 36, 'space', false, 'drift', a), scene('Reactor Core', 48, 27, 'lab', false, 'chase', b)] });
}
function tplEmpty() {
  return G.normProject({ name: 'My game', scenes: [scene('Level 1', 32, 18, 'day', true, 'none', [blk('t-grass', 0, 16, 32, 2), sit('lv-flag', 29, 15), sit('hero-bot', 2, 15)])] });
}

/* =====================================================================
   HISTORY, SAVING
   ===================================================================== */
let snapState = () => JSON.stringify({ name: project.name, credits: project.credits, accent: project.accent, lives: project.lives, scenes: project.scenes, stamps: project.stamps, audio: audioSettings() });
function commit() {
  const s = snapState();
  if (s !== history[hIx]) { history.splice(hIx + 1); history.push(s); if (history.length > 80) history.shift(); hIx = history.length - 1; queueSave(); }
  syncButtons(); redraw();
}
function restore(s) {
  const j = JSON.parse(s);
  project.name = j.name; project.credits = j.credits; project.accent = j.accent; project.lives = j.lives; project.scenes = j.scenes; project.stamps = j.stamps || []; if (j.audio) Object.assign(project.audio, j.audio);
  sceneIx = clamp(sceneIx, 0, project.scenes.length - 1);
  sel = new Set(Array.from(sel).filter(id => byId(id)));
  queueSave(); refreshAll();
}
function undo() { if (in3d() && ed3 && cur3 && ed3.hist[0] > 0) return ed3.travel(-1); if (hIx > 0) { hIx--; restore(history[hIx]); toast('Undone'); } }
function redo() { if (in3d() && ed3 && cur3 && ed3.hist[0] < ed3.hist[1] - 1) return ed3.travel(1); if (hIx < history.length - 1) { hIx++; restore(history[hIx]); toast('Redone'); } }
function resetHistory() { history = [snapState()]; hIx = 0; }
function queueSave() {
  clearTimeout(saveTimer);
  $('saveState').textContent = 'Saving';
  saveTimer = setTimeout(saveNow, 500);
}
function saveNow() {
    clearTimeout(saveTimer); saveTimer = 0; let ok = false; try { localStorage.setItem(SAVE_KEY, JSON.stringify(project.scenes.some(is3d) ? Object.assign({}, keepable(), { d3: undefined }) : keepable())); ok = true; } catch (e) {}
    keepGame().then(function () { $('saveState').textContent = 'Kept in this browser'; }, function () { $('saveState').textContent = ok && !project.scenes.some(is3d) ? 'Kept in this browser' : 'Not kept: use File, Save'; });
}
window.addEventListener('pagehide', function () { if (saveTimer && project) saveNow(); });   // closing the page right after a change loses nothing
function loadSaved() {
  try { const j = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null'); if (j && Array.isArray(j.scenes) && j.scenes.length) return G.normProject(j); } catch (e) {}
  return null;
}
function setProject(p, keepView) {
  D3.clear(); PIC3.clear(); cur3 = ''; take3(p); project = p; soundStop(); if (prev) prev.setProject(project); sceneIx = 0; sel.clear(); resetHistory(); keepClips(); queueSave();
  $('projName').value = project.name; G.gameFont((project.hud || {}).font).then(redraw);
  refreshAll();
  if (!keepView) frameStart();
}

/* =====================================================================
   VIEW
   ===================================================================== */
function startCam() {
  const s = S(), p = s.objects.find(o => o.role === 'player');
  const px = p ? p.x : VW / 2, py = p ? p.y : s.h - VH / 2;
  const vw = VW / (s.zoom || 1), vh = VH / (s.zoom || 1);
  return { x: s.w < vw ? (s.w - vw) / 2 : clamp(px + 90 - vw / 2, 0, s.w - vw), y: s.h < vh ? (s.gravity === false ? (s.h - vh) / 2 : s.h - vh) : clamp(s.gravity === false ? py - vh / 2 : py - vh * 0.6, 0, s.h - vh) };
}
function frameRect(x, y, w, hh, pad) {
  const W = wrap.clientWidth || 800, H = wrap.clientHeight || 500;
  view.z = clamp(Math.min(W / w, H / hh) * (pad || 0.94), 0.01, 6);
  view.x = x + w / 2 - W / view.z / 2; view.y = y + hh / 2 - H / view.z / 2;
  redraw();
}
function frameStart() { const c = startCam(), z = Math.min(1, S().zoom || 1); frameRect(c.x, c.y, VW / z, VH / z, 0.92); }
function frameAll() { frameRect(0, 0, S().w, S().h); }
function zoomAt(f, cx, cy) {
  const W = wrap.clientWidth, H = wrap.clientHeight;
  cx = cx == null ? W / 2 : cx; cy = cy == null ? H / 2 : cy;
  const wx = view.x + cx / view.z, wy = view.y + cy / view.z;
  view.z = clamp(view.z * f, 0.01, 6);
  view.x = wx - cx / view.z; view.y = wy - cy / view.z;
  redraw();
}
const toWorld = e => { const r = stage.getBoundingClientRect(); return { x: view.x + (e.clientX - r.left) / view.z, y: view.y + (e.clientY - r.top) / view.z, sx: e.clientX - r.left, sy: e.clientY - r.top }; };
const toScreen = (x, y) => ({ x: (x - view.x) * view.z, y: (y - view.y) * view.z });
function redraw() { dirty = true; }

/* =====================================================================
   DRAWING THE STAGE
   ===================================================================== */
function corners(o) {
  const a = (o.rot || 0) * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a), out = [];
  for (const p of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const lx = p[0] * o.w / 2, ly = p[1] * o.h / 2; out.push(toScreen(o.x + lx * cs - ly * sn, o.y + lx * sn + ly * cs)); }
  return out;
}
const HANDLES = [[-1, -1], [0, -1], [1, -1], [1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0]];
function handlePts(o) {
  const a = (o.rot || 0) * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a);
  const pts = HANDLES.map(p => { const lx = p[0] * o.w / 2, ly = p[1] * o.h / 2; const s = toScreen(o.x + lx * cs - ly * sn, o.y + lx * sn + ly * cs); return { x: s.x, y: s.y, hx: p[0], hy: p[1] }; });
  const top = toScreen(o.x + (o.h / 2) * sn, o.y - (o.h / 2) * cs);
  pts.push({ x: top.x + sn * 26, y: top.y - cs * 26, rot: true, ax: top.x, ay: top.y });
  return pts;
}
/* What can be pulled right now: the selected piece, or the box around several. A piece shows its squares as soon as it is placed. */
const SHAPED = o => { const d = defOf(o.a) || {}; return !(d.tile || d.cat === 'Shapes' || ['solid', 'platform', 'hill', 'water', 'field', 'camera', 'music', 'sound', 'floor'].includes(o.role)); };   // keeps its proportions when a corner is pulled
function grabBox() {
  const L = selected().filter(o => !o.lock); if (!L.length || L.length !== sel.size || !(tool === 'select' || (tool === 'draw' && fresh && sel.has(fresh)))) return null; if (L.length === 1) return L[0];
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const o of L) { const q = Math.abs(((o.rot || 0) % 180 + 180) % 180 - 90) < 45, w = q ? o.h : o.w, hh = q ? o.w : o.h; x0 = Math.min(x0, o.x - w / 2); x1 = Math.max(x1, o.x + w / 2); y0 = Math.min(y0, o.y - hh / 2); y1 = Math.max(y1, o.y + hh / 2); }
  return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0, rot: 0, many: L };
}
let fresh = null;                                    // the piece that was just placed
/* A hill keeps its outline when it is pulled by the bottom, and its outline grows with it when pulled by the top. */
const hillScale = (p, k) => { if (p.hs) p.hs = p.hs.split(',').map(v => Math.round(v * k)).join(','); if (p.rise) p.rise = Math.round(p.rise * k); };
const ptr = { mode: null, id: -1, ghost: null, hover: null, marquee: null, touches: new Map() };

function draw() {
  dirty = false; const et = live ? performance.now() / 1000 : 0;
  const W = wrap.clientWidth, H = wrap.clientHeight, dpr = window.devicePixelRatio || 1;
  if (!W || !H || !project) return;
  const bw = Math.round(W * dpr), bh = Math.round(H * dpr);
  if (stage.width !== bw || stage.height !== bh) { stage.width = bw; stage.height = bh; }
  const c = ctx, z = view.z, s = S();
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.fillStyle = '#101113'; c.fillRect(0, 0, W, H);
  c.save(); c.scale(z, z); c.translate(-view.x, -view.y);
  const vx0 = view.x, vy0 = view.y, vx1 = view.x + W / z, vy1 = view.y + H / z;
  c.save(); c.beginPath(); c.rect(0, 0, s.w, s.h); c.clip();
  for (let j = Math.max(0, Math.floor(vy0 / VH)); j * VH < Math.min(s.h, vy1); j++) for (let i = Math.max(0, Math.floor(vx0 / VW)); i * VW < Math.min(s.w, vx1); i++) {
    c.save(); c.translate(i * VW, j * VH); c.beginPath(); c.rect(0, 0, VW + 1, VH + 1); c.clip();
    G.drawBackdrop(c, s, i * VW, j * VH, et, true); c.restore();
  }
  wxBack(c, s);
  c.restore();
  if (snap && grid * z >= 5) {
    c.beginPath();
    for (let x = Math.max(0, Math.floor(vx0 / grid) * grid); x <= Math.min(s.w, vx1); x += grid) { c.moveTo(x, Math.max(0, vy0)); c.lineTo(x, Math.min(s.h, vy1)); }
    for (let y = Math.max(0, Math.floor(vy0 / grid) * grid); y <= Math.min(s.h, vy1); y += grid) { c.moveTo(Math.max(0, vx0), y); c.lineTo(Math.min(s.w, vx1), y); }
    c.strokeStyle = 'rgba(255,255,255,.13)'; c.lineWidth = 1 / z; c.stroke();
  }
  if (ptr.mode && ptr.mode !== 'pan') G.joinUp(s.objects);
  for (const pass of [0, 1, 2]) for (const o of s.objects) {
    const dp = o.depth == null ? 1 : o.depth; if ((dp < 1 ? 0 : dp > 1 ? 2 : 1) !== pass || o.hid) continue;
    const m = Math.max(o.w, o.h) * 0.75 + 300;
    if (o.x + m < vx0 || o.x - m > vx1 || o.y + m < vy0 || o.y - m > vy1) continue;
    G.drawObject(c, o, et, live ? livePose(o, et) : null, project);
  }
  if (s.light && s.light !== 'none') { G.lightOver(c, s.light, 0, 0, s.w, s.h); G.lampsOver(c, s, et); }
  if (ptr.ghost) { c.save(); c.globalAlpha = 0.6; G.drawObject(c, ptr.ghost, 0, null, project); c.restore(); }
  if (s.style && showFilter) { const x0 = Math.max(0, Math.floor(-view.x * z * dpr)), y0 = Math.max(0, Math.floor(-view.y * z * dpr)), x1 = Math.min(bw, Math.ceil((s.w - view.x) * z * dpr)), y1 = Math.min(bh, Math.ceil((s.h - view.y) * z * dpr)); if (x1 > x0 && y1 > y0) G.styleCanvas(stage, s.style, x0, y0, x1 - x0, y1 - y0, { wide: (x1 - x0) / (z * dpr) / 2, x: Math.max(0, view.x) / 2, y: Math.max(0, view.y) / 2, t: 1 }); }
  if (s.filter && showFilter) { const x0 = Math.max(0, Math.floor(-view.x * z * dpr)), y0 = Math.max(0, Math.floor(-view.y * z * dpr)), x1 = Math.min(bw, Math.ceil((s.w - view.x) * z * dpr)), y1 = Math.min(bh, Math.ceil((s.h - view.y) * z * dpr)); if (x1 > x0 && y1 > y0) G.filterCanvas(stage, s.filter, x0, y0, x1 - x0, y1 - y0, z * dpr, true); }
  if (showBoxes) {
    c.lineWidth = 2 / z;
    for (const o of s.objects) {
      if (o.role === 'none') continue;
      const b = G.hitboxOf(o);
      c.strokeStyle = o.role === 'solid' || o.role === 'platform' || o.role === 'door' ? '#57c27a' : o.role === 'enemy' || o.role === 'hazard' ? '#ff5a4d' : o.role === 'player' ? '#ffffff' : '#f2b233';
      c.strokeRect(o.x - b.hw, o.y + b.hoy - b.hh, b.hw * 2, b.hh * 2);
    }
  }
  for (const o of selected()) {                    // where a moving piece travels
    const m = o.m; if (!m || m.type === 'none') continue;
    c.strokeStyle = '#f2b233'; c.lineWidth = 2 / z; c.setLineDash([10 / z, 8 / z]);
    if (m.type === 'slide' || m.type === 'pass') { c.beginPath(); c.moveTo(o.x, o.y); c.lineTo(o.x + (m.dx || 0), o.y + (m.dy || 0)); c.stroke(); c.strokeRect(o.x + (m.dx || 0) - o.w / 2, o.y + (m.dy || 0) - o.h / 2, o.w, o.h); }
    else if (m.type === 'circle') { c.beginPath(); c.ellipse(o.x, o.y, Math.abs(m.dx || 240), Math.abs(m.dy || m.dx || 240), 0, 0, 7); c.stroke(); }
    else if (m.type === 'bob') { c.beginPath(); c.moveTo(o.x, o.y - (m.dy || 24)); c.lineTo(o.x, o.y + (m.dy || 24)); c.stroke(); }
    c.setLineDash([]);
  }
  c.strokeStyle = 'rgba(255,255,255,.3)'; c.lineWidth = 1.5 / z; c.setLineDash([14 / z, 10 / z]); c.beginPath();   // one 4K screen each
  for (let x = VW; x < s.w; x += VW) { c.moveTo(x, 0); c.lineTo(x, s.h); }
  for (let y = VH; y < s.h; y += VH) { c.moveTo(0, y); c.lineTo(s.w, y); }
  c.stroke(); c.setLineDash([]);
  c.strokeStyle = '#8b8e93'; c.lineWidth = 2 / z; c.strokeRect(0, 0, s.w, s.h);
  const cam = startCam(), zm = s.zoom || 1;
  c.strokeStyle = '#f2b233'; c.lineWidth = 2 / z; c.setLineDash([18 / z, 8 / z]); c.strokeRect(cam.x, cam.y, VW / zm, VH / zm); c.setLineDash([]);
  c.restore();

  /* overlays in screen pixels */
  c.font = '600 11px "JetBrains Mono",ui-monospace,monospace'; c.textBaseline = 'bottom'; c.textAlign = 'left';
  const cs = toScreen(cam.x, cam.y);
  c.fillStyle = '#f2b233'; c.fillText('START VIEW ' + Math.round(VW / (S().zoom || 1)) + ' × ' + Math.round(VH / (S().zoom || 1)) + ((S().zoom || 1) === 1 ? '' : ', zoom ' + Math.round(S().zoom * 100) + '%'), clamp(cs.x + 4, 4, W - 250), clamp(cs.y - 4, 14, H - 4));
  const ws = toScreen(0, s.h);
  c.fillStyle = '#a1a4a8'; c.textBaseline = 'top';
  c.fillText('LEVEL ' + s.w + ' × ' + s.h + ' PX', Math.max(4, ws.x), Math.min(H - 14, ws.y + 5));
  const list = selected();
  for (const o of list) {
    const p = corners(o);
    c.beginPath(); c.moveTo(p[0].x, p[0].y); for (let i = 1; i < 4; i++) c.lineTo(p[i].x, p[i].y); c.closePath();
    c.strokeStyle = '#101113'; c.lineWidth = 3.5; c.stroke(); c.strokeStyle = '#3fd0ff'; c.lineWidth = 1.5; c.setLineDash([7, 5]); c.lineDashOffset = -(performance.now() / 60) % 12; c.stroke(); c.setLineDash([]);
  }
  const gb = grabBox(); if (gb) {
    const hs = handlePts(gb), r = hs[8]; if (gb.many) { hs.pop(); c.strokeStyle = '#ffffff'; c.lineWidth = 1; c.setLineDash([3, 4]); c.strokeRect(hs[0].x, hs[0].y, hs[4].x - hs[0].x, hs[4].y - hs[0].y); c.setLineDash([]); } else {
    c.beginPath(); c.moveTo(r.ax, r.ay); c.lineTo(r.x, r.y); c.strokeStyle = '#3fd0ff'; c.lineWidth = 1.5; c.stroke(); }
    if (ptr.mode === 'resize' && ptr.at) { const t = Math.round(gb.w) + ' × ' + Math.round(gb.h), tw = c.measureText(t).width; c.fillStyle = 'rgba(16,17,19,.9)'; c.fillRect(ptr.at.sx + 16, ptr.at.sy + 16, tw + 12, 20); c.fillStyle = '#fff'; c.textBaseline = 'middle'; c.fillText(t, ptr.at.sx + 22, ptr.at.sy + 26); c.textBaseline = 'top'; }
    for (const p of hs) {
      c.fillStyle = p.rot ? '#3fd0ff' : '#ffffff'; c.strokeStyle = '#101113'; c.lineWidth = 1.5;
      if (p.rot) { c.beginPath(); c.arc(p.x, p.y, 6, 0, 7); c.fill(); c.stroke(); } else { const k = ptr.mode === 'resize' && ptr.h && ptr.h.hx === p.hx && ptr.h.hy === p.hy ? 7 : 5.5; c.fillRect(p.x - k, p.y - k, k * 2, k * 2); c.strokeRect(p.x - k, p.y - k, k * 2, k * 2); }
    }
  }
  if (ptr.marquee) {
    const m = ptr.marquee, a = toScreen(m.x0, m.y0), b = toScreen(m.x1, m.y1);
    c.fillStyle = 'rgba(63,208,255,.12)'; c.strokeStyle = '#3fd0ff'; c.lineWidth = 1;
    c.fillRect(a.x, a.y, b.x - a.x, b.y - a.y); c.strokeRect(a.x + 0.5, a.y + 0.5, b.x - a.x, b.y - a.y);
  }
  drawStageExtras(c, W, H, et);
  $('zoomLbl').textContent = Math.round(view.z * dpr * 100) + '%';
}
function loop() { if ((dirty || live) && !game) draw(); requestAnimationFrame(loop); }

/* =====================================================================
   POINTER WORK ON THE STAGE
   ===================================================================== */
function hitTest(wx, wy) {
  const list = S().objects;
  for (let i = list.length - 1; i >= 0; i--) {
    const o = list[i]; if (o.lock || o.hid) continue;
    const a = -(o.rot || 0) * Math.PI / 180, dx = wx - o.x, dy = wy - o.y, lx = dx * Math.cos(a) - dy * Math.sin(a), ly = dx * Math.sin(a) + dy * Math.cos(a);
    const pad = 4 / view.z;
    if (Math.abs(lx) <= o.w / 2 + pad && Math.abs(ly) <= o.h / 2 + pad) return o;
  }
  return null;
}
function hitHandle(sx, sy, coarse) {
  const o = grabBox(); if (!o) return null;
  const r = coarse ? 22 : 11, hs = handlePts(o); if (o.many) hs.pop();
  let best = null, bd = r + 0.01; for (const q of hs) { const d = Math.max(Math.abs(q.x - sx), Math.abs(q.y - sy)); if (d < bd || (d < r && q.rot && (!best || !best.rot))) { bd = d; best = q; } }
  if (best) return best; if (tool !== 'select') return null;
  /* anywhere along a side works too, a little outside it or just inside */
  const a = (o.rot || 0) * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a), m = toScreen(o.x, o.y), dx = sx - m.x, dy = sy - m.y, lx = dx * cs + dy * sn, ly = -dx * sn + dy * cs, W = o.w * view.z / 2, H = o.h * view.z / 2, out = coarse ? 14 : 7, inn = Math.min(4, Math.min(W, H) * 0.25);
  if (Math.abs(ly) < H && Math.abs(lx) > W - inn && Math.abs(lx) < W + out) return hs[lx > 0 ? 3 : 7]; if (Math.abs(lx) < W && Math.abs(ly) > H - inn && Math.abs(ly) < H + out) return hs[ly > 0 ? 5 : 1];
  return null;
}
const snapV = v => snap ? Math.round(v / grid) * grid : Math.round(v);
function placePos(d, wx, wy) {
  if (!snap) return { x: Math.round(wx), y: Math.round(wy), cx: Math.round(wx), cy: Math.round(wy) };
  const cx = Math.floor(wx / grid) * grid, cy = Math.floor(wy / grid) * grid;
  let y = cy + grid / 2;
  if (SIT.has(d.id) || d.sit) y = cy + grid - d.h / 2; else if (d.role === 'platform') y = cy + d.h / 2;
  return { x: cx + grid / 2, y: y, cx: cx, cy: cy };
}
function tileBox(d, a, b) {
  if (!snap) { const w = Math.max(24, Math.abs(b.x - a.x)), hh = d.h >= 120 ? Math.max(24, Math.abs(b.y - a.y)) : d.h; return { x: (a.x + b.x) / 2, y: d.h >= 120 ? (a.y + b.y) / 2 : a.y, w: w, h: hh }; }
  const x0 = Math.min(a.cx, b.cx), x1 = Math.max(a.cx, b.cx) + grid, y0 = Math.min(a.cy, b.cy), y1 = Math.max(a.cy, b.cy) + grid;
  if (d.h >= 120) return { x: (x0 + x1) / 2, y: (y0 + y1) / 2, w: x1 - x0, h: y1 - y0 };
  return { x: (x0 + x1) / 2, y: d.role === 'platform' ? a.cy + d.h / 2 : a.cy + grid - d.h / 2, w: x1 - x0, h: d.h };
}
function setGhost(w) {
  if (tool !== 'draw' || !armed || armed.indexOf('stamp:') === 0) { if (ptr.ghost) { ptr.ghost = null; redraw(); } return; }
  const d = defOf(armed), p = placePos(d, w.x, w.y);
  if (d.tile) { const b = tileBox(d, p, p); ptr.ghost = newObject(armed, b.x, b.y, { w: Math.max(b.w, d.h >= 120 ? b.w : Math.min(d.w, Math.max(b.w, grid))), h: b.h }); }
  else ptr.ghost = newObject(armed, p.x, p.y);
  redraw();
}
function eraseAt(w) { const o = hitTest(w.x, w.y); if (o) { S().objects.splice(S().objects.indexOf(o), 1); sel.delete(o.id); ptr.changed = true; redraw(); } }

stage.addEventListener('pointerdown', function (e) {
  if (game) return;
  closeMenu(); hideCoach();
  const ae = document.activeElement;                // leave any field or button, so keys go to the stage
  if (ae && ae !== document.body && ae.blur) ae.blur();
  ptr.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (ptr.touches.size === 2) {                    // two fingers: move and zoom the view
    if (ptr.mode === 'draw' && ptr.made) { for (const o of ptr.made) { const i = S().objects.indexOf(o); if (i >= 0) S().objects.splice(i, 1); } }
    const t = Array.from(ptr.touches.values());
    ptr.mode = 'pinch'; ptr.pd = Math.hypot(t[0].x - t[1].x, t[0].y - t[1].y); ptr.pc = { x: (t[0].x + t[1].x) / 2, y: (t[0].y + t[1].y) / 2 };
    ptr.marquee = null; ptr.ghost = null; redraw(); return;
  }
  if (ptr.mode) return;
  try { stage.setPointerCapture(e.pointerId); } catch (x) {}
  const w = toWorld(e), coarse = e.pointerType === 'touch';
  ptr.id = e.pointerId; ptr.start = w; ptr.last = w; ptr.changed = false; ptr.made = null;
  if (miniHit(w.sx, w.sy)) { ptr.mode = 'mini'; miniGo(w.sx, w.sy); return; }
  if (tool === 'paint') { ptr.mode = 'paint'; paintAt(w); return; }
  if (tool === 'draw' && armed.indexOf('stamp:') === 0) { ptr.mode = 'stamp'; placeStamp(defOf(armed).stamp, w); ptr.changed = true; return; }
  if (e.button === 1 || e.button === 2 || tool === 'pan' || spaceDown) { ptr.mode = 'pan'; ptr.vx = view.x; ptr.vy = view.y; stage.style.cursor = 'grabbing'; return; }
  if (tool === 'erase') { ptr.mode = 'erase'; eraseAt(w); return; }
  const hd = hitHandle(w.sx, w.sy, coarse);
  if (tool === 'draw' && !hd) {
    const d = defOf(armed), p = placePos(d, w.x, w.y);
    ptr.mode = 'draw'; ptr.cell0 = p; ptr.made = []; ptr.cells = new Set();
    if (d.tile) { const b = tileBox(d, p, p), o = newObject(armed, b.x, b.y, { w: b.w, h: b.h }); S().objects.push(o); ptr.made.push(o); ptr.tileObj = o; }
    else { const o = scatterOf(newObject(armed, p.x, p.y)); S().objects.push(o); ptr.made.push(o); ptr.cells.add(p.cx + ',' + p.cy); ptr.tileObj = null; ptr.fill = e.shiftKey && snap; }
    ptr.ghost = null; ptr.changed = true; redraw(); return;
  }
  if (hd) {
    const o = grabBox(); ptr.ghost = null;
    ptr.mode = hd.rot ? 'rotate' : 'resize'; ptr.h = hd; ptr.o0 = { x: o.x, y: o.y, w: o.w, h: o.h, rot: o.rot || 0, keep: o.many ? true : SHAPED(o), all: o.many ? o.many.map(q => ({ o: q, x: q.x, y: q.y, w: q.w, h: q.h, p: JSON.stringify(q.p || {}) })) : null, p: JSON.stringify(o.p || {}) }; return;
  }
  const o = hitTest(w.x, w.y);
  if (o) {
    if (e.shiftKey) { if (sel.has(o.id)) sel.delete(o.id); else sel.add(o.id); }
    else if (!sel.has(o.id)) { sel.clear(); for (const q of mates(o)) sel.add(q.id); }
    if (e.altKey) duplicate(true);
    ptr.mode = 'move'; ptr.items = selected().filter(q => !q.lock).map(q => ({ o: q, x: q.x, y: q.y }));
    ptr.lead = ptr.items.find(it => it.o.id === o.id) || ptr.items[0];
    selChanged(); return;
  }
  if (!e.shiftKey) sel.clear();
  ptr.mode = 'marquee'; ptr.marquee = { x0: w.x, y0: w.y, x1: w.x, y1: w.y }; selChanged();
});
stage.addEventListener('pointermove', function (e) {
  if (game) return;
  const w = toWorld(e);
  $('roX').textContent = Math.round(w.x); $('roY').textContent = Math.round(w.y); ptr.at = w; if (rulers) redraw();
  if (ptr.touches.has(e.pointerId)) ptr.touches.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (ptr.mode === 'pinch') {
    if (ptr.touches.size < 2) return;
    const t = Array.from(ptr.touches.values()), d = Math.hypot(t[0].x - t[1].x, t[0].y - t[1].y), cx = (t[0].x + t[1].x) / 2, cy = (t[0].y + t[1].y) / 2, r = stage.getBoundingClientRect();
    view.x -= (cx - ptr.pc.x) / view.z; view.y -= (cy - ptr.pc.y) / view.z;
    if (ptr.pd > 0) zoomAt(d / ptr.pd, cx - r.left, cy - r.top);
    ptr.pd = d; ptr.pc = { x: cx, y: cy }; redraw(); return;
  }
  if (!ptr.mode) {
    const hd = tool === 'draw' || tool === 'select' ? hitHandle(w.sx, w.sy, false) : null, turn = hd && !hd.rot ? ((Math.round((Math.atan2(hd.hy, hd.hx) * 180 / Math.PI + ((selected()[0] || {}).rot || 0) * (sel.size === 1 ? 1 : 0)) / 45) % 4) + 4) % 4 : 0, cur = hd ? (hd.rot ? 'grab' : ['ew-resize', 'nwse-resize', 'ns-resize', 'nesw-resize'][turn]) : '';
    if (tool === 'draw') { if (hd) { if (ptr.ghost) { ptr.ghost = null; redraw(); } stage.style.cursor = cur; } else { stage.style.cursor = 'crosshair'; setGhost(w); } }
    else if (tool === 'select') stage.style.cursor = cur || (hitTest(w.x, w.y) ? 'move' : 'default');
    return;
  }
  if (e.pointerId !== ptr.id) return;
  if (ptr.mode === 'pan') { view.x = ptr.vx - (w.sx - ptr.start.sx) / view.z; view.y = ptr.vy - (w.sy - ptr.start.sy) / view.z; redraw(); return; }
  if (ptr.mode === 'erase') { eraseAt(w); return; }
  if (ptr.mode === 'mini') { miniGo(w.sx, w.sy); return; }
  if (ptr.mode === 'paint') { paintAt(w); return; }
  if (ptr.mode === 'stamp') return;
  if (ptr.mode === 'draw') {
    const d = defOf(armed), p = placePos(d, w.x, w.y);
    if (ptr.tileObj) { Object.assign(ptr.tileObj, tileBox(d, ptr.cell0, p)); }
    else if (ptr.fill) { for (let cx = Math.min(ptr.cell0.cx, p.cx); cx <= Math.max(ptr.cell0.cx, p.cx); cx += grid) for (let cy = Math.min(ptr.cell0.cy, p.cy); cy <= Math.max(ptr.cell0.cy, p.cy); cy += grid) if (!ptr.cells.has(cx + ',' + cy)) { ptr.cells.add(cx + ',' + cy); const q = placePos(d, cx + 1, cy + 1), o = newObject(armed, q.x, q.y); S().objects.push(o); ptr.made.push(o); } }
    else if (snap ? !ptr.cells.has(p.cx + ',' + p.cy) : Math.hypot(w.x - ptr.last.x, w.y - ptr.last.y) > Math.max(d.w, 60)) {
      ptr.cells.add(p.cx + ',' + p.cy); ptr.last = w;
      const o = scatterOf(newObject(armed, p.x, p.y)); S().objects.push(o); ptr.made.push(o);
    }
    redraw(); return;
  }
  if (ptr.mode === 'move') {
    let dx = w.x - ptr.start.x, dy = w.y - ptr.start.y;
    if (!ptr.changed && Math.hypot(dx, dy) * view.z < 3) return;
    const L = ptr.lead;
    if (L && snap && !e.altKey) {                  // snap the grabbed piece's left and bottom edges (or its centre if turned)
      if (L.o.rot) { dx = snapV(L.x + dx) - L.x; dy = snapV(L.y + dy) - L.y; }
      else { dx = snapV(L.x - L.o.w / 2 + dx) - (L.x - L.o.w / 2); dy = snapV(L.y + L.o.h / 2 + dy) - (L.y + L.o.h / 2); }
    }
    for (const it of ptr.items) { it.o.x = Math.round(it.x + dx); it.o.y = Math.round(it.y + dy); }
    ptr.changed = true; liveNumbers(); redraw(); return;
  }
  if (ptr.mode === 'resize') {
    const o0 = ptr.o0, a = o0.rot * Math.PI / 180, cs = Math.cos(a), sn = Math.sin(a), hd = ptr.h;
    const dx = w.x - ptr.start.x, dy = w.y - ptr.start.y;
    let lx = dx * cs + dy * sn, ly = -dx * sn + dy * cs;
    let nw = o0.w, nh = o0.h;
    if (hd.hx) { let edge = hd.hx * o0.w / 2 + lx; if (snap && !o0.rot && !e.altKey) edge = snapV(o0.x + edge) - o0.x; nw = Math.max(8, hd.hx * edge + o0.w / 2); }
    if (hd.hy) { let edge = hd.hy * o0.h / 2 + ly; if (snap && !o0.rot && !e.altKey) edge = snapV(o0.y + edge) - o0.y; nh = Math.max(8, hd.hy * edge + o0.h / 2); }
    if (e.shiftKey !== o0.keep && hd.hx && hd.hy) { const k = Math.max(nw / o0.w, nh / o0.h, 8 / Math.min(o0.w, o0.h)); nw = o0.w * k; nh = o0.h * k; }
    const sx = hd.hx * (nw - o0.w) / 2, sy = hd.hy * (nh - o0.h) / 2;
    const cx = o0.x + sx * cs - sy * sn, cy = o0.y + sx * sn + sy * cs, kx = nw / o0.w, ky = nh / o0.h;
    if (o0.all) for (const q of o0.all) { const t = Math.abs(((q.o.rot || 0) % 180 + 180) % 180 - 90) < 45; q.o.w = Math.max(8, Math.round(q.w * (t ? ky : kx))); q.o.h = Math.max(8, Math.round(q.h * (t ? kx : ky))); q.o.x = Math.round(cx + (q.x - o0.x) * kx); q.o.y = Math.round(cy + (q.y - o0.y) * ky); if (q.o.role === 'hill') { q.o.p = JSON.parse(q.p); hillScale(q.o.p, ky); } }
    else { const o = selected()[0]; o.w = Math.round(nw); o.h = Math.round(nh); o.x = Math.round(cx); o.y = Math.round(cy); if (o.role === 'hill') { o.p = JSON.parse(o0.p); if (hd.hy < 0) hillScale(o.p, ky); } }
    ptr.changed = true; liveNumbers(); redraw(); return;
  }
  if (ptr.mode === 'rotate') {
    const o = selected()[0];
    let deg = Math.atan2(w.y - o.y, w.x - o.x) * 180 / Math.PI + 90;
    if (!e.altKey) deg = Math.round(deg / 15) * 15;
    deg = ((deg + 180) % 360 + 360) % 360 - 180;
    o.rot = Math.round(deg); ptr.changed = true; liveNumbers(); redraw(); return;
  }
  if (ptr.mode === 'marquee') { ptr.marquee.x1 = w.x; ptr.marquee.y1 = w.y; redraw(); }
});
function endPointer(e) {
  ptr.touches.delete(e.pointerId);
  if (ptr.mode === 'pinch') { if (ptr.touches.size < 2) { ptr.mode = ptr.touches.size ? 'pinchEnd' : null; } return; }
  if (ptr.mode === 'pinchEnd') { if (!ptr.touches.size) ptr.mode = null; return; }
  if (!ptr.mode || e.pointerId !== ptr.id) return;
  const mode = ptr.mode; ptr.mode = null;
  stage.style.cursor = tool === 'pan' ? 'grab' : tool === 'draw' || tool === 'erase' ? 'crosshair' : 'default';
  if (mode === 'marquee') {
    const m = ptr.marquee; ptr.marquee = null;
    const x0 = Math.min(m.x0, m.x1), x1 = Math.max(m.x0, m.x1), y0 = Math.min(m.y0, m.y1), y1 = Math.max(m.y0, m.y1);
    if ((x1 - x0) * view.z > 4 || (y1 - y0) * view.z > 4) for (const o of S().objects) if (!o.lock && o.x + o.w / 2 > x0 && o.x - o.w / 2 < x1 && o.y + o.h / 2 > y0 && o.y - o.h / 2 < y1) for (const q of mates(o)) sel.add(q.id);
    selChanged(); return;
  }
  if (mode === 'draw' && ptr.made && ptr.made.length === 1) { sel.clear(); sel.add(ptr.made[0].id); fresh = ptr.made[0].id; selChanged(); }
  if (ptr.changed) { commit(); refreshLists(); if (mode !== 'draw') renderInspector(); }
}
stage.addEventListener('pointerup', endPointer);
stage.addEventListener('pointercancel', endPointer);
stage.addEventListener('pointerleave', function () { if (ptr.ghost && !ptr.mode) { ptr.ghost = null; redraw(); } });
stage.addEventListener('contextmenu', e => e.preventDefault());
stage.addEventListener('wheel', function (e) {
  if (game) return;
  e.preventDefault();
  const r = stage.getBoundingClientRect();
  if (!e.ctrlKey && (e.shiftKey || e.deltaX)) { view.x += (e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX) / view.z; if (e.deltaX) view.y += e.deltaY / view.z; redraw(); return; }
  const dy = e.deltaMode === 1 ? e.deltaY * 30 : e.deltaY;
  zoomAt(Math.exp(-clamp(dy, -240, 240) * (e.ctrlKey ? 0.01 : 0.0016)), e.clientX - r.left, e.clientY - r.top);
}, { passive: false });

/* =====================================================================
   EDIT COMMANDS
   ===================================================================== */
function setTool(t) {
  tool = t;
  document.querySelectorAll('[data-tool]').forEach(b => b.classList.toggle('on', b.dataset.tool === t));
  stage.style.cursor = t === 'pan' ? 'grab' : t === 'draw' || t === 'erase' || t === 'paint' ? 'crosshair' : 'default';
  if (t !== 'draw') ptr.ghost = null;
  document.querySelectorAll('.tile').forEach(b => b.classList.toggle('on', t === 'draw' && b.dataset.a === armed));
  hint(); redraw();
}
function arm(a) { armed = a; setTool('draw'); if (sel.size) renderInspector(); if (window.matchMedia('(max-width:980px)').matches) $('left').classList.remove('open'); }
function hint() {
  const n = sel.size, d = defOf(armed), list1 = n === 1 ? selected()[0] : null;
  $('hint').textContent = in3d() && !game ? 'Drag to look around, right-drag to slide, scroll to zoom. Click an object to select it, or pick a model to place it.' : game ? 'Playing. Esc pauses. Press Stop to go back to editing.'
    : tool === 'draw' ? 'Click to place ' + d.name + (d.tile ? '. Drag to stretch it over the grid.' : '. Drag to lay out a row.') + ' Esc when done.'
    : tool === 'erase' ? 'Click or drag over pieces to erase them.'
    : tool === 'paint' ? 'Click or drag over pieces to give them the paint colours. Press I over a piece to pick its colours up.'
    : tool === 'pan' ? 'Drag to move the view. Scroll to zoom.'
    : n === 1 ? 'Drag to move. Pull a side or a corner to resize, the dot to turn.' + (list1 && SHAPED(list1) ? ' Corners keep the proportions, hold Shift to stretch.' : ' Hold Shift on a corner to keep the proportions.')
    : n > 1 ? n + ' pieces selected. Drag to move them together.'
    : 'Click a piece to select it. Pick one in the Library to place it.';
  $('roSel').textContent = n;
}
function selChanged() { renderInspector(); refreshLayers(); hint(); redraw(); }
function del() { if (!sel.size) return; const s = S(); s.objects = s.objects.filter(o => !sel.has(o.id) || o.lock); sel.clear(); commit(); refreshAll(); }
function duplicate(inPlace) {
  const src = selected(); if (!src.length) return;
  const copies = src.map(o => { const c = JSON.parse(JSON.stringify(o)); c.id = G.uid(); delete c.lock; if (!inPlace) { c.x += grid; c.y -= 0; } return c; });
  S().objects.push.apply(S().objects, copies);
  sel = new Set(copies.map(c => c.id));
  if (!inPlace) { commit(); refreshAll(); }
}
function copySel() { clip = selected().map(o => JSON.parse(JSON.stringify(o))); if (clip.length) toast(clip.length + (clip.length === 1 ? ' piece copied' : ' pieces copied')); }
function paste() {
  if (!clip.length) return;
  const W = wrap.clientWidth, H = wrap.clientHeight, cx = view.x + W / view.z / 2, cy = view.y + H / view.z / 2;
  let mx = 0, my = 0; for (const o of clip) { mx += o.x; my += o.y; } mx /= clip.length; my /= clip.length;
  const dx = snapV(cx - mx), dy = snapV(cy - my);
  const copies = clip.map(o => { const c = JSON.parse(JSON.stringify(o)); c.id = G.uid(); c.x += dx; c.y += dy; return c; });
  S().objects.push.apply(S().objects, copies); sel = new Set(copies.map(c => c.id)); commit(); refreshAll();
}
function nudge(dx, dy) { const list = selected().filter(o => !o.lock); if (!list.length) return; for (const o of list) { o.x += dx; o.y += dy; } commit(); liveNumbers(); }
function order(how) {
  const s = S(), list = selected(); if (!list.length) return;
  const rest = s.objects.filter(o => !sel.has(o.id));
  if (how === 'front') s.objects = rest.concat(list);
  else if (how === 'back') s.objects = list.concat(rest);
  else {
    const arr = s.objects.slice(), step = how === 'up' ? 1 : -1, idxs = list.map(o => arr.indexOf(o)).sort((a, b) => step > 0 ? b - a : a - b);
    for (const i of idxs) { const j = i + step; if (j < 0 || j >= arr.length || sel.has(arr[j].id)) continue; const t = arr[i]; arr[i] = arr[j]; arr[j] = t; }
    s.objects = arr;
  }
  commit(); refreshLayers();
}

/* =====================================================================
   LEFT PANEL: library, levels, layers
   ===================================================================== */
function thumb(cv, a, wCss, hCss) {
  const dpr = Math.min(2, window.devicePixelRatio || 1), d = defOf(a);
  cv.width = wCss * dpr; cv.height = hCss * dpr;
  const c = cv.getContext('2d'), k = Math.min(cv.width / d.w, cv.height / d.h) * 0.84;
  c.translate(cv.width / 2, cv.height / 2); c.scale(k, k);
  G.drawObject(c, { a: a, x: 0, y: 0, w: d.w, h: d.h, rot: 0, op: 1, color: d.color, color2: d.color2, text: 'Abc', role: d.role }, 0, null, project);
}
const CAT_ORDER = ['Heroes', 'Enemies', 'Ground', 'Pick-ups', 'Power-ups', 'Level', 'Machines', 'Cameras', 'Sound', 'Scenery', 'Shapes', 'My pictures', 'My stamps'];
const shelfSet = { Heroes: '', Enemies: '', Ground: '' };        // the art style, or family of styles, on show. 'own': the pieces with no style
const STYLED9 = G.CATALOG.filter(d => d.style), FAMS9 = new Map(); for (const d of STYLED9) { if (!FAMS9.has(d.fam)) FAMS9.set(d.fam, []); if (FAMS9.get(d.fam).indexOf(d.style) < 0) FAMS9.get(d.fam).push(d.style); }
function shelfStyle(cat) {
  const many = cat.toLowerCase(), sl = h('select', { 'aria-label': 'Art style of the ' + many, title: 'Show the ' + many + ' of one art style', style: 'grid-column:1/-1', onchange: function () { shelfSet[cat] = this.value; renderLibrary(); } }, h('option', { value: '', text: 'All ' + many }), h('option', { value: 'own', text: 'House style' }));
  for (const [f, L] of FAMS9) { const og = h('optgroup', { label: f }); og.appendChild(h('option', { value: f, text: 'All of ' + f.toLowerCase() })); for (const s of L) og.appendChild(h('option', { value: s, text: s })); sl.appendChild(og); } sl.value = shelfSet[cat]; return sl;
}
function renderLibrary() {
  if (libGame) return renderGame(); const box = $('libCats'); box.textContent = '';
  for (const cName of ['All'].concat(CAT_ORDER, '3D models')) box.appendChild(h('button', { class: 'chip' + (cName === libCat ? ' on' : ''), type: 'button', text: cName, onclick: function () { libCat = cName; renderLibrary(); } }));
  const q = $('libSearch').value.trim().toLowerCase(), gridEl = $('libGrid'); gridEl.textContent = ''; if (libCat === '3D models') return models3(gridEl, q);
  $('libSearch').placeholder = 'Search ' + G.CATALOG.length + ' pieces';
  let items = G.CATALOG.map(a => a.id).concat(Object.keys(project.assets).filter(k => !project.assets[k].toy).map(k => 'img:' + k)).concat(project.stamps.map(st => 'stamp:' + st.id));
  items = items.filter(a => { const d = defOf(a); return (libCat === 'All' || d.cat === libCat) && (q ? (d.name + ' ' + d.cat + ' ' + (G.ROLES[d.role] || {}).name + (d.style ? ' ' + d.style + ' ' + d.fam : '')).toLowerCase().indexOf(q) >= 0 : libCat === 'All' ? !d.style : !shelfSet[libCat] || (shelfSet[libCat] === 'own' ? !d.style : d.style === shelfSet[libCat] || d.fam === shelfSet[libCat])); });
  items.sort((x, y) => CAT_ORDER.indexOf(defOf(x).cat) - CAT_ORDER.indexOf(defOf(y).cat));
  if (libSee) libSee.disconnect(); const see = libSee = new IntersectionObserver(function (E) { for (const e of E) if (e.isIntersecting) { see.unobserve(e.target); paintTile(e.target.firstChild, e.target.dataset.a, 64, 48); } }, { root: gridEl, rootMargin: '400px' });
  let lastCat = ''; if (shelfSet[libCat] != null && !q) gridEl.appendChild(shelfStyle(libCat));
  for (const a of items) {
    const d = defOf(a), cv = h('canvas');
    if ((libCat === 'All' || shelfSet[libCat] != null) && !q && (d.style || d.cat) !== lastCat) {
      lastCat = d.style || d.cat; gridEl.appendChild(h('div', { class: 'cathead', text: lastCat }));
      const more9 = libCat === 'All' && shelfSet[lastCat] != null ? STYLED9.filter(x => x.cat === lastCat).length : 0, cat9 = lastCat; if (more9) gridEl.appendChild(h('button', { class: 'wide', style: 'grid-column:1/-1', type: 'button', text: more9 + ' more in ' + [...FAMS9.values()].flat().length + ' art styles', onclick: function () { libCat = cat9; shelfSet[cat9] = FAMS9.keys().next().value; renderLibrary(); } }));
    }
    const b = h('button', { class: 'tile' + (tool === 'draw' && armed === a ? ' on' : ''), type: 'button', 'data-a': a, title: d.name + ': ' + (d.stamp ? d.stamp.objects.length + ' pieces' : (G.ROLES[d.role] || G.ROLES.none).name), onclick: function () { arm(a); } }, cv, h('span', { text: d.name }));
    gridEl.appendChild(b);
    see.observe(b);
  }
  if (q && libCat === 'All') gridEl.appendChild(h('button', { class: 'wide', style: 'grid-column:1/-1', type: 'button', text: 'Look in the 3D models too', onclick: function () { libCat = '3D models'; renderLibrary(); } }));
  if (!items.length) gridEl.appendChild(h('p', { class: 'note', style: 'grid-column:1/-1', text: libCat === 'My pictures' ? 'No pictures yet. Import a PNG, JPEG, WebP or GIF below.' : libCat === 'My stamps' ? 'No stamps yet. Select some pieces and press Save as stamp in the inspector.' : 'Nothing matches that search.' }));
}
function field(id, label, node) { return [h('label', { for: id, text: label }), node]; }
function kv() { const g = h('div', { class: 'kv' }); for (let i = 0; i < arguments.length; i++) for (const n of arguments[i]) g.appendChild(n); return g; }
function numIn(id, value, on, o) {
  o = o || {};
  return h('input', { id: id, type: 'number', value: String(value), step: o.step || 1, min: o.min, max: o.max, onchange: function () { let v = parseFloat(this.value); if (!isFinite(v)) v = value; if (o.min != null) v = Math.max(o.min, v); if (o.max != null) v = Math.min(o.max, v); this.value = v; on(v); } });
}
function pre(letter, input) { return h('span', { class: 'pre' }, h('b', { text: letter }), input); }
function selIn(id, value, options, on) {
  const s = h('select', { id: id, onchange: function () { on(this.value); } });
  for (const o of options) s.appendChild(h('option', { value: o[0], text: o[1] }));
  s.value = value; return s;
}
function checkIn(id, label, value, on) { return h('label', { class: 'check', for: id }, h('input', { id: id, type: 'checkbox', checked: value, onchange: function () { on(this.checked); } }), label); }
function sec(title) { const s = h('div', { class: 'sec' }, h('h3', { text: title })); for (let i = 1; i < arguments.length; i++) if (arguments[i]) s.appendChild(arguments[i]); return s; }

function refreshLevels() {
  const p = $('pane-levels'); p.textContent = '';
  const s = S(), list = h('div', { class: 'list' });
  project.scenes.forEach(function (sc, i) {
    const three = is3d(sc), pic = three && PIC3.get(sc.id), tv = pic ? h('img', { class: 'pic3', src: pic, alt: '' }) : h('canvas', { class: 'lvthumb' });
    list.appendChild(h('button', { class: 'item' + (i === sceneIx ? ' on' : ''), type: 'button', onclick: function () { if (three) tab3 = 'levels'; sceneIx = i; sel.clear(); refreshAll(); frameStart(); } },
      h('span', { class: 'n', text: String(i + 1).padStart(2, '0') }), tv, h('span', { class: 't', text: sc.name }), h('span', { class: 'k3' + (three ? ' on' : ''), text: three ? '3D' : '2D' }), h('span', { class: 'm', text: three ? '' : sc.objects.length + ' pcs' })));
    if (!three) levelThumb(tv, sc);
  });
  p.appendChild(sec('Levels in play order', list,
    h('div', { class: 'row' }, h('button', { class: 'wide', type: 'button', text: 'Add 2D', onclick: addLevel }), h('button', { class: 'wide', type: 'button', text: 'Add 3D', onclick: function () { tab3 = 'levels'; add3(); } }), h('button', { class: 'wide', type: 'button', text: 'Copy', onclick: copyLevel })),
    h('div', { class: 'row' }, h('button', { class: 'wide', type: 'button', text: 'Earlier', onclick: function () { moveLevel(-1); } }), h('button', { class: 'wide', type: 'button', text: 'Later', onclick: function () { moveLevel(1); } }),
      h('button', { class: 'wide danger', type: 'button', text: 'Delete', onclick: deleteLevel }))));
  const set = function (k, v) { s[k] = v; commit(); refreshLevels(); };
  p.appendChild(sec('This level', kv(
    field('lv-name', 'Name', h('input', { id: 'lv-name', type: 'text', value: s.name, maxlength: 60, onchange: function () { set('name', this.value.trim() || 'Level'); } })),
    field('lv-w', 'Width', h('span', { class: 'two' }, pre('×', numIn('lv-w', +(s.w / VW).toFixed(2), function (v) { set('w', Math.round(v * VW)); }, { min: 1, max: G.MAXW, step: 0.5 })), h('span', { class: 'note', text: 'screens' }))),
    field('lv-h', 'Height', h('span', { class: 'two' }, pre('×', numIn('lv-h', +(s.h / VH).toFixed(2), function (v) { set('h', Math.round(v * VH)); }, { min: 1, max: 12, step: 0.5 })), h('span', { class: 'note', text: 'screens' }))),
    ...zoomRows(s),
    field('lv-view', 'View', selIn('lv-view', s.gravity === false ? 'top' : 'side', [['side', 'Side view (jump)'], ['top', 'Top-down (fly)']], function (v) { set('gravity', v !== 'top'); })),
    field('lv-bg', 'Backdrop', selIn('lv-bg', s.bg, G.BACKDROPS.map(b => [b.id, b.name]), function (v) { set('bg', v); })),
    s.bg === 'plain' ? field('lv-top', 'Top colour', h('input', { id: 'lv-top', type: 'color', value: s.bgTop, onchange: function () { set('bgTop', this.value); } })) : [],
    s.bg === 'plain' ? field('lv-bot', 'Low colour', h('input', { id: 'lv-bot', type: 'color', value: s.bgBottom, onchange: function () { set('bgBottom', this.value); } })) : [],
    field('lv-music', 'Music', refSel('lv-music', s.music, 'song', function (v) { set('music', v); })),
    field('lv-amb', 'Ambience', refSel('lv-amb', s.amb || 'none', 'amb', function (v) { set('amb', v); })),
    [h('span'), h('button', { class: 'wide', type: 'button', text: 'More sound settings', onclick: function () { showTab('sound'); } })],
    [h('span'), checkIn('lv-dark', 'Dark: only lights show the way', !!s.dark, function (v) { set('dark', v); })],
    field('lv-time', 'Time limit', h('span', { class: 'two' }, numIn('lv-time', s.timeLimit || 0, function (v) { set('timeLimit', Math.round(v)); }, { min: 0, max: 3600, step: 5 }), h('span', { class: 'note', text: 's, 0 = none' }))),
    s.gravity === false ? [] : field('lv-grav', 'Gravity', selIn('lv-grav', String(s.gravityMul || 1), [['0.4', 'Moon: long floaty jumps'], ['0.7', 'Light'], ['1', 'Normal'], ['1.5', 'Heavy']], function (v) { set('gravityMul', +v); })),
    s.gravity === false ? [] : field('lv-scroll', 'Auto-scroll', h('span', { class: 'two' }, numIn('lv-scroll', s.scroll || 0, function (v) { set('scroll', Math.round(v)); }, { min: 0, max: 2000, step: 20 }), h('span', { class: 'note', text: 'px/s, 0 = off' })))),
    h('p', { class: 'note', text: 'One screen is 3840 × 2160 stage pixels. This level is ' + s.w + ' × ' + s.h + '. The dashed amber frame shows what the player sees first.' })));
  if (typeof rulesSection === 'function') p.appendChild(rulesSection(s));
}
function addLevel() { const s = scene('Level ' + (project.scenes.length + 1), 32, 18, S().bg, S().gravity, 'none', [blk(S().gravity === false ? 't-metal' : 't-grass', 0, 16, 32, 2), sit('lv-flag', 29, 15), sit('hero-bot', 2, 15)]); project.scenes.splice(sceneIx + 1, 0, G.normProject({ scenes: [s] }).scenes[0]); sceneIx++; sel.clear(); commit(); refreshAll(); frameStart(); }
function copyLevel() { pull3(); const c = JSON.parse(JSON.stringify(S())), was = c.id; c.id = G.uid(); if (is3d(c)) { D3.set(c.id, copyOf(D3.get(was) || {})); if (PIC3.has(was)) PIC3.set(c.id, PIC3.get(was)); cur3 = ''; } c.name = c.name + ' copy'; c.objects.forEach(o => { o.id = G.uid(); }); project.scenes.splice(sceneIx + 1, 0, c); sceneIx++; sel.clear(); commit(); refreshAll(); }
function moveLevel(d) { const j = sceneIx + d; if (j < 0 || j >= project.scenes.length) return; const a = project.scenes; const t = a[sceneIx]; a[sceneIx] = a[j]; a[j] = t; sceneIx = j; commit(); if (!$('pane-levels').hidden) refreshLevels(); }
function deleteLevel() {
  if (project.scenes.length < 2) { toast('A game needs at least one level'); return; }
  const s = S();
  dialog('Delete ' + s.name + '?', [h('p', { text: is3d(s) ? 'This removes the 3D level. Undo brings it back.' : 'This removes the level and its ' + s.objects.length + ' pieces. Undo brings it back.' })], [['Cancel'], ['Delete level', function () { project.scenes.splice(sceneIx, 1); sceneIx = clamp(sceneIx, 0, project.scenes.length - 1); sel.clear(); commit(); refreshAll(); frameStart(); }, 'primary']]);
}
function refreshLayers() {
  const p = $('pane-layers'); if (p.hidden) return;
  p.textContent = '';
  const list = h('div', { class: 'list' }), objs = S().objects;
  for (let i = objs.length - 1; i >= 0; i--) {
    const o = objs[i], cv = h('canvas');
    const row = h('div', { class: 'lrow' },
      h('button', { class: 'item' + (sel.has(o.id) ? ' on' : ''), type: 'button', onclick: function (e) { if (!e.shiftKey) sel.clear(); if (sel.has(o.id) && e.shiftKey) sel.delete(o.id); else sel.add(o.id); selChanged(); } },
        cv, h('span', { class: 't', text: nameOf(o) }), h('span', { class: 'm', text: (G.ROLES[o.role] || G.ROLES.none).name })),
      h('button', { class: 'mini' + (o.hid ? ' on' : ''), type: 'button', title: o.hid ? 'Show in the editor' : 'Hide in the editor (it still appears in the game)', 'aria-label': 'Hide or show ' + nameOf(o), text: o.hid ? 'Hid' : 'See', onclick: function () { if (o.hid) delete o.hid; else { o.hid = true; sel.delete(o.id); } commit(); refreshLayers(); renderInspector(); } }),
      h('button', { class: 'mini' + (o.lock ? ' on' : ''), type: 'button', title: o.lock ? 'Unlock' : 'Lock so it cannot be moved by mistake', 'aria-label': 'Lock or unlock ' + nameOf(o), text: o.lock ? 'Lock' : 'Free', onclick: function () { if (o.lock) delete o.lock; else o.lock = true; commit(); refreshLayers(); renderInspector(); } }));
    list.appendChild(row);
    if (objs.length <= 400) thumb(cv, o.a, 28, 22);
  }
  p.appendChild(sec('Front to back, ' + objs.length + ' pieces', h('div', { class: 'row' }, h('button', { class: 'wide', type: 'button', text: 'To front', onclick: function () { order('front'); } }), h('button', { class: 'wide', type: 'button', text: 'To back', onclick: function () { order('back'); } })),
    objs.length ? list : h('p', { class: 'note', text: 'This level is empty. Pick a piece in the Library.' })));
}
function refreshLists() { if (!$('pane-levels').hidden) refreshLevels(); refreshLayers(); if (!$('pane-sound').hidden) refreshSound(); }
document.querySelectorAll('.tab[data-tab]').forEach(function (t) {
  t.addEventListener('click', function () {
    document.querySelectorAll('.tab[data-tab]').forEach(x => x.setAttribute('aria-selected', x === t ? 'true' : 'false'));
    for (const k of ['lib', 'levels', 'layers', 'sound']) $('pane-' + k).hidden = k !== t.dataset.tab;
    if (t.dataset.tab === 'levels') refreshLevels(); if (t.dataset.tab === 'layers') refreshLayers(); if (t.dataset.tab === 'sound') refreshSound();
  });
});
$('libSearch').addEventListener('input', function () { renderLibrary(); });

/* =====================================================================
   RIGHT PANEL: inspector
   ===================================================================== */
function liveNumbers() {
  const list = selected(); if (list.length !== 1) return;
  const o = list[0], set = function (id, v) { const n = $(id); if (n && document.activeElement !== n) n.value = v; };
  set('f-x', Math.round(o.x)); set('f-y', Math.round(o.y)); set('f-w', Math.round(o.w)); set('f-h', Math.round(o.h)); set('f-rot', Math.round(o.rot || 0));
}
function renderInspector() {
  const box = $('insp'), list = selected(); box.textContent = '';
  if (!list.length) return renderGameInspector(box);
  const o = list[0], many = list.length > 1, d = defOf(o.a);
  const apply = function (fn, rerender) { for (const q of list) fn(q); commit(); if (rerender) { renderInspector(); refreshLayers(); } };
  $('inspTitle').textContent = many ? list.length + ' pieces' : nameOf(o);
  if (!many) {
    box.appendChild(sec('Piece', h('span', { class: 'rolechip', text: d.name + ' · ' + (G.ROLES[o.role] || G.ROLES.none).name }), kv(
      field('f-name', 'Name', h('input', { id: 'f-name', type: 'text', value: o.name || '', placeholder: d.name, maxlength: 60, onchange: function () { const v = this.value.trim(); apply(function (q) { if (v) q.name = v; else delete q.name; }); refreshLayers(); $('inspTitle').textContent = nameOf(o); } })),
      field('f-x', 'Position', h('span', { class: 'two' }, pre('X', numIn('f-x', Math.round(o.x), function (v) { apply(function (q) { q.x = v; }); })), pre('Y', numIn('f-y', Math.round(o.y), function (v) { apply(function (q) { q.y = v; }); })))),
      field('f-w', 'Size', h('span', { class: 'two' }, pre('W', numIn('f-w', Math.round(o.w), function (v) { apply(function (q) { q.w = v; }); }, { min: 8, max: 40000 })), pre('H', numIn('f-h', Math.round(o.h), function (v) { apply(function (q) { q.h = v; }); }, { min: 8, max: 40000 })))),
      field('f-rot', 'Turn', h('span', { class: 'two' }, pre('°', numIn('f-rot', Math.round(o.rot || 0), function (v) { apply(function (q) { q.rot = v; }); }, { min: -360, max: 360 })), checkIn('f-flip', 'Flip', !!o.flip, function (v) { apply(function (q) { q.flip = v; }); }))),
      o.a === 'sh-text' ? field('f-text', 'Words', h('input', { id: 'f-text', type: 'text', value: o.text || '', maxlength: 200, onchange: function () { const v = this.value; apply(function (q) { q.text = v; }); } })) : []),
      h('p', { class: 'note', text: 'Numbers are stage pixels. A full screen is 3840 wide and 2160 tall.' })));
  }
  const look = sec('Look', kv(
    d.img ? [] : field('f-c1', 'Colour', h('input', { id: 'f-c1', type: 'color', value: o.color, onchange: function () { const v = this.value; apply(function (q) { q.color = v; }); } })),
    d.img ? [] : field('f-c2', 'Detail', h('input', { id: 'f-c2', type: 'color', value: o.color2, onchange: function () { const v = this.value; apply(function (q) { q.color2 = v; }); } })),
    field('f-op', 'See-through', h('input', { id: 'f-op', type: 'range', min: 0.05, max: 1, step: 0.05, value: String(o.op == null ? 1 : o.op), onchange: function () { const v = parseFloat(this.value); apply(function (q) { q.op = v; }); } })),
    o.role === 'none' ? field('f-depth', 'Depth', selIn('f-depth', String(o.depth == null ? 1 : o.depth), [['0.5', 'Far background: drifts slowly'], ['0.8', 'Background'], ['1', 'With the level'], ['1.25', 'Foreground: passes in front']], function (v) { apply(function (q) { if (+v === 1) delete q.depth; else q.depth = +v; }); })) : []));
  if (!d.img) look.appendChild(swatches(apply));
  box.appendChild(look);

  const role = o.role, R = G.ROLES[role] || G.ROLES.none, P = Object.assign({}, R.p, d.role === role ? d.p : null, o.p);
  const setP = function (k, v, rer) { apply(function (q) { const dq = defOf(q.a); q.p = Object.assign({}, G.ROLES[q.role] && G.ROLES[q.role].p, dq.role === q.role ? dq.p : null, q.p); q.p[k] = v; }, rer); };
  const rows = [field('f-role', 'Acts as', selIn('f-role', role, Object.keys(G.ROLES).map(k => [k, G.ROLES[k].name]), function (v) {
    apply(function (q) { q.role = v; const dd = defOf(q.a); q.p = Object.assign({}, G.ROLES[v].p, dd.role === v ? dd.p : null); if (!Object.keys(q.p).length) delete q.p; if (v !== 'none') delete q.depth; }, true); }))];
  for (const f of (FIELDS[role] || [])) if (!f.when || f.when(P, o)) rows.push(fieldRow(f, P, setP));
  const act = sec('Behaviour', kv.apply(null, rows), h('p', { class: 'note', text: R.help }));
  if (role === 'sign') act.appendChild(h('textarea', { id: 'p-text', 'aria-label': 'Sign message', maxlength: 2000, value: P.text || '', onchange: function () { setP('text', this.value); } }));
  box.appendChild(act);

  const m = o.m || { type: 'none' }, mt = m.type || 'none';
  const setM = function (k, v, rer) { apply(function (q) { q.m = Object.assign({ type: 'slide', dx: 0, dy: 0, period: 3, spin: 90 }, q.m); q.m[k] = v; if (k === 'ride' && !v) delete q.m.ride; if (q.m.type === 'none') delete q.m; }, rer); };
  const mrows = [field('m-type', 'Path', selIn('m-type', mt, [['none', 'Stays where it is'], ['slide', 'Slides there and back'], ['circle', 'Goes round in a loop'], ['swing', 'Swings like a pendulum'], ['bob', 'Bobs up and down'], ['spin', 'Spins on the spot'], ['pass', 'Passes by, again and again']], function (v) {
    apply(function (q) { if (v === 'none') delete q.m; else q.m = Object.assign({ dx: v === 'circle' ? 240 : v === 'pass' ? 3840 : v === 'slide' ? 480 : v === 'swing' ? 360 : 0, dy: v === 'bob' ? 24 : v === 'swing' ? 480 : 0, period: 3, spin: 90 }, null, { type: v }); }, true); }))];
  if (mt === 'slide' || mt === 'circle' || mt === 'swing' || mt === 'pass') mrows.push(
    field('m-dx', mt === 'slide' || mt === 'pass' ? 'Across' : mt === 'swing' ? 'Swing' : 'Wide', h('span', { class: 'two' }, numIn('m-dx', +((m.dx || 0) / T).toFixed(2), function (v) { setM('dx', Math.round(v * T)); }, { step: 0.5, min: -300, max: 300 }), h('span', { class: 'note', text: 'tiles' }))),
    field('m-dy', mt === 'slide' || mt === 'pass' ? 'Down' : mt === 'swing' ? 'Chain' : 'Tall', h('span', { class: 'two' }, numIn('m-dy', +((m.dy || 0) / T).toFixed(2), function (v) { setM('dy', Math.round(v * T)); }, { step: 0.5, min: -300, max: 300 }), h('span', { class: 'note', text: 'tiles' }))));
  if (mt === 'bob') mrows.push(field('m-dy', 'Height', numIn('m-dy', m.dy || 24, function (v) { setM('dy', v); }, { min: 1, max: 4000 })));
  if (mt === 'pass') mrows.push(field('m-wait', 'Waits before the next', numIn('m-wait', m.wait || 0, function (v) { setM('wait', v); }, { min: 0, max: 120, step: 0.5 })));
  if (mt === 'slide' || mt === 'circle' || mt === 'bob' || mt === 'swing' || mt === 'pass') mrows.push(field('m-period', 'Seconds', numIn('m-period', m.period || 3, function (v) { setM('period', v); }, { min: 0.2, max: 120, step: 0.1 })));
  if (mt === 'spin') mrows.push(field('m-spin', 'Degrees / s', numIn('m-spin', m.spin || 90, function (v) { setM('spin', v); }, { min: -2000, max: 2000, step: 10 })));
  if (mt === 'slide') mrows.push([h('span'), checkIn('m-ride', 'Moves only while the player rides it', !!m.ride, function (v) { setM('ride', v); })]);
  box.appendChild(sec('Movement', kv.apply(null, mrows), mt === 'slide' && (role === 'solid' || role === 'platform') ? h('p', { class: 'note', text: 'The player rides this. The dashed line on the stage shows where it goes.' }) : null));
  box.appendChild(arrangeTools(list, apply));

  box.appendChild(sec('Arrange',
    h('div', { class: 'row' }, h('button', { class: 'wide', type: 'button', text: 'Forward', onclick: function () { order('up'); } }), h('button', { class: 'wide', type: 'button', text: 'Backward', onclick: function () { order('down'); } })),
    h('div', { class: 'row' }, h('button', { class: 'wide', type: 'button', text: 'Duplicate', onclick: function () { duplicate(false); } }), h('button', { class: 'wide', type: 'button', text: o.lock ? 'Unlock' : 'Lock', onclick: function () { const v = !o.lock; apply(function (q) { if (v) q.lock = true; else delete q.lock; }, true); } })),
    h('button', { class: 'wide danger', type: 'button', text: many ? 'Delete ' + list.length + ' pieces' : 'Delete', onclick: function () { for (const q of list) delete q.lock; del(); } }),
    h('p', { class: 'note', text: 'Touching and blocking use an upright box, even when a piece is turned. Switch on Hit boxes to see them.' })));
}
function renderGameInspector(box) {
  $('inspTitle').textContent = 'Game';
  const set = function (k, v) { project[k] = v; commit(); };
  const s = S();
  box.appendChild(sec('Game', kv(
    field('g-name', 'Title', h('input', { id: 'g-name', type: 'text', value: project.name, maxlength: 80, onchange: function () { set('name', this.value.trim() || 'Untitled game'); $('projName').value = project.name; } })),
    field('g-lives', 'Hearts', numIn('g-lives', project.lives, function (v) { set('lives', Math.round(v)); }, { min: 1, max: 9 })),
    field('g-accent', 'Menu colour', h('input', { id: 'g-accent', type: 'color', value: project.accent, onchange: function () { set('accent', this.value); } })),
    field('g-credits', 'Credits line', h('input', { id: 'g-credits', type: 'text', value: project.credits, maxlength: 160, onchange: function () { set('credits', this.value); } })))));
  box.appendChild(levelCheckSection(s));
  box.appendChild(sec('Tools', h('div', { class: 'row' }, h('button', { class: 'wide', type: 'button', text: 'Generate a level', onclick: generatorDialog }), h('button', { class: 'wide', type: 'button', text: 'Shortcuts', onclick: shortcutsDialog }))));
}

/* =====================================================================
   MENUS, DIALOGS, TOAST
   ===================================================================== */
let menuEl = null, subEl = null, toastT = 0;
function closeMenu() { if (subEl) { subEl.remove(); subEl = null; } if (menuEl) { menuEl.remove(); menuEl = null; } for (const b of document.querySelectorAll('#menus .open')) b.classList.remove('open'); }
function openMenu(anchor, items) {
  if (menuEl) return closeMenu();
  menuEl = h('div', { class: 'menu', role: 'menu' });
  for (const it of items) {
    if (!it) { menuEl.appendChild(h('hr')); continue; }
    menuEl.appendChild(h('button', { type: 'button', role: 'menuitem', onclick: function () { closeMenu(); it[1](); } }, h('span', { text: it[0] }), it[2] ? h('small', { text: it[2] }) : null));
  }
  document.body.appendChild(menuEl);
  const r = anchor.getBoundingClientRect();
  menuEl.style.left = Math.max(8, Math.min(r.left, window.innerWidth - menuEl.offsetWidth - 8)) + 'px'; menuEl.style.top = (r.bottom + 2) + 'px';
  const first = menuEl.querySelector('button'); if (first) first.focus();
}
document.addEventListener('pointerdown', function (e) { if (menuEl && !menuEl.contains(e.target) && !(subEl && subEl.contains(e.target)) && !(e.target.closest && e.target.closest('#menus'))) closeMenu(); }, true);
function closeDialog() { $('veil').hidden = true; $('dlg').textContent = ''; $('dlg').classList.remove('big'); }
function dialog(title, body, buttons) {
  const d = $('dlg'); d.textContent = ''; d.classList.remove('big');
  d.appendChild(h('h2', { text: title }));
  for (const b of body) if (b) d.appendChild(b);
  const acts = h('div', { class: 'acts' });
  for (const b of buttons || [['Close']]) acts.appendChild(h('button', { class: 'wide' + (b[2] ? ' ' + b[2] : ''), type: 'button', text: b[0], onclick: function () { closeDialog(); if (b[1]) b[1](); } }));
  d.appendChild(acts); $('veil').hidden = false;
  const f = d.querySelector('.card,.acts button:last-child'); if (f) f.focus();
}
$('veil').addEventListener('pointerdown', function (e) { if (e.target === $('veil')) closeDialog(); });
function toast(msg, ms) { const t = $('toast'); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, ms || 2600); }
function showCoach(msg) { coach = msg; $('coach').textContent = msg; $('coach').hidden = !msg; }
function hideCoach() { if (coach) showCoach(''); }

/* =====================================================================
   FILES: save, open, import, export
   ===================================================================== */
let dlPromise = null;
function downloadsApi() {
  if (!dlPromise) dlPromise = window.claude && typeof window.claude.use === 'function' ? Promise.resolve().then(function () { return window.claude.use('downloads'); }).catch(function () { return null; }) : Promise.resolve(null);
  return dlPromise;
}
downloadsApi();
const slug = () => (project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'game');
async function saveFile(filename, data, mime) {
  const dl = await Promise.race([downloadsApi(), new Promise(function (r) { setTimeout(function () { r(undefined); }, 3500); })]);
  if (dl && dl.save) {
    try { await dl.save({ filename: filename, data: data }); toast('Saved ' + filename); return true; }
    catch (e) { toast(e && e.code === 'declined' ? 'Save cancelled' : 'Could not save here. Open this page in a browser tab and try again.'); return false; }
  }
  try {                                             // outside Claude: an ordinary browser download
    const blob = data instanceof Blob ? data : new Blob([data], { type: mime });
    const url = URL.createObjectURL(blob), a = h('a', { href: url, download: filename });
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
    toast('Saving ' + filename); return true;
  } catch (e) { toast('Saving files is not available in this view'); return false; }
}
function saveProject() { saveFile(slug() + '.gds.json', JSON.stringify(withMedia3(fullProject())), 'application/json'); }
function checkPlayers(go) {
  const missing = project.scenes.filter(s => !is3d(s) && !s.objects.some(o => o.role === 'player')).map(s => s.name);
  if (missing.length) dialog('Some levels have no player', [h('p', { text: missing.join(', ') + (missing.length === 1 ? ' has' : ' have') + ' no hero, so nobody can play there. Export anyway?' })], [['Cancel'], ['Export anyway', go, 'primary']]);
  else go();
}
function exportGame() {
  checkPlayers(async function () {
    try { const f = await final3(); if (f.has) toast('Packing the 3D engine into the page', 8000); saveFile(slug() + '.html', G.exportHTML(f.project, $('gds-runtime').textContent, f.has ? await code3(f.all) : null), 'text/html'); }
    catch (e) { toast('The export failed: ' + (e && e.message ? e.message : 'unknown error'), 6000); }
  });
}
/* Web app export: a folder of files (page, engine, levels, pictures, icons, offline support) in one zip. */
function iconBlob(size, p) {
  return new Promise(function (res) {
    const cv = document.createElement('canvas'); cv.width = cv.height = size;
    const c = cv.getContext('2d');
    c.fillStyle = p.accent; c.fillRect(0, 0, size, size);
    c.fillStyle = 'rgba(0,0,0,.16)'; c.fillRect(0, size * 0.72, size, size * 0.28);
    let hero = null;
    for (const sc of p.scenes) { hero = sc.objects.find(o => o.role === 'player'); if (hero) break; }
    const o = Object.assign({}, hero || G.makeObject('hero-bot', 0, 0), { x: 0, y: 0, rot: 0, flip: false, op: 1 });
    const k = size * 0.56 / Math.max(o.w, o.h);
    c.translate(size / 2, size * 0.72 - o.h * k / 2); c.scale(k, k);
    G.drawObject(c, o, 0, null, project);
    cv.toBlob(res, 'image/png');
  });
}
function webAppIndex(p, src) {
  const lt = '<', open = lt + 'script', close = lt + '/script>', e = t => String(t).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
  return lt + '!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
    '<title>' + e(p.name) + '</title>\n' + lt + '!-- Made with 4K Game Dev Studio. ' + e(p.credits).replace(/--/g, '- -') + ' --' + '>\n' +
    '<meta name="theme-color" content="' + e(p.accent) + '">\n<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-capable" content="yes">\n' +
    '<link rel="manifest" href="manifest.webmanifest">\n<link rel="icon" href="icon-192.png">\n<link rel="apple-touch-icon" href="icon-192.png">\n' +
    '<style>html,body{margin:0;height:100%;background:#000;overflow:hidden}#game{position:fixed;inset:0}#load{position:fixed;inset:0;display:grid;place-items:center;color:#fff;font:600 20px "Barlow Semi Condensed",Arial,sans-serif}</style>\n</head>\n<body>\n<div id="game"></div>\n' + (src && src.length ? '<div id="load">Loading</div>\n' : '') +
    (src || []).map(f => open + ' src="' + f + '">' + close + '\n').join('') + open + ' src="fonts.js">' + close + '\n' + open + ' src="game.js">' + close + '\n' + open + ' src="project.js">' + close + '\n' +
    open + '>\n' + (src && src.length ? '/* The models and textures of the 3D levels come from assets3d, so they can be swapped. Opened from a folder, the built-in ones are used. */\nGDS3.bootWith = function () { document.getElementById("load").remove(); GDS.boot(document.getElementById("game"), window.GDS_PROJECT); };\nGDS3.bootApp("assets3d/", "", window.GDS_PROJECT);\n' : 'GDS.boot(document.getElementById("game"), window.GDS_PROJECT);\n') +
    'if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) navigator.serviceWorker.register("sw.js").catch(function () {});\n' + close + '\n</body>\n</html>\n';
}
/* A plain zip archive (files stored as they are), so the export needs no outside library and works with no connection. */
function crc32(u8) {
  let t = crc32.table;
  if (!t) { t = crc32.table = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } }
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < u8.length; i++) crc = t[(crc ^ u8[i]) & 255] ^ (crc >>> 8);
  return (crc ^ 0xFFFFFFFF) >>> 0;
}
function zipStore(entries) {                        // entries: [{ name, data: Uint8Array }]
  const enc = new TextEncoder(), parts = [], central = [], d = new Date();
  const time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  let off = 0, csize = 0;
  for (const e of entries) {
    const name = enc.encode(e.name), crc = crc32(e.data), n = e.data.length;
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(10, time, true); lh.setUint16(12, date, true);
    lh.setUint32(14, crc, true); lh.setUint32(18, n, true); lh.setUint32(22, n, true); lh.setUint16(26, name.length, true);
    parts.push(lh.buffer, name, e.data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(12, time, true); ch.setUint16(14, date, true);
    ch.setUint32(16, crc, true); ch.setUint32(20, n, true); ch.setUint32(24, n, true); ch.setUint16(28, name.length, true); ch.setUint32(42, off, true);
    central.push(ch.buffer, name); csize += 46 + name.length;
    off += 30 + name.length + n;
  }
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, entries.length, true); end.setUint16(10, entries.length, true); end.setUint32(12, csize, true); end.setUint32(16, off, true);
  return new Blob(parts.concat(central, [end.buffer]), { type: 'application/zip' });
}
async function exportWebApp() {
  try {
    const f3 = await final3(), p = G.normProject(JSON.parse(JSON.stringify(f3.project))), enc = new TextEncoder(), entries = [], pics = [];
    const add = (name, data) => entries.push({ name: name, data: typeof data === 'string' ? enc.encode(data) : data });
    for (const k of Object.keys(p.assets)) {                    // each imported picture becomes a real file
      const a = p.assets[k], m = /^data:image\/(png|jpeg|webp|gif);base64,(.+)$/.exec(a.src);
      if (!m) continue;
      const path = 'assets/' + ((a.name || 'picture').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30) || 'picture') + '-' + k + '.' + (m[1] === 'jpeg' ? 'jpg' : m[1]);
      const bin = atob(m[2]), u8 = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      pics.push({ name: path, data: u8 }); a.src = path;
    }
    G.pruneAudio(p); let nA = 0; const EXT = { mpeg: 'mp3', mp3: 'mp3', wav: 'wav', 'x-wav': 'wav', wave: 'wav', ogg: 'ogg', mp4: 'm4a', 'x-m4a': 'm4a', m4a: 'm4a', aac: 'aac', flac: 'flac', 'x-flac': 'flac', opus: 'opus', webm: 'webm' };
    for (const k of Object.keys(p.audio.clips)) {               // imported audio files too; songs and made sounds are part of project.js
      const c = p.audio.clips[k], m = /^data:(?:audio|video)\/([a-z0-9.+-]+)/i.exec(c.src); if (!m) continue;
      const path = 'assets/' + (c.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30) || 'sound') + '-' + k + '.' + (EXT[m[1].toLowerCase()] || 'mp3'); pics.push({ name: path, data: G.dataBytes(c.src) }); c.src = path; nA++;
    }
    const stamp = Date.now().toString(36), id = slug(), n = pics.length - nA, more = f3.has ? await files3(f3.all, p, m => toast(m, 20000)) : [], SRC = more.filter(f => /^engine3d\//.test(f.name)).map(f => f.name);
    const files = ['index.html', 'fonts.js', 'game.js', 'project.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'].concat(pics.map(f => f.name), more.filter(f => !/_orm\.jpg$/.test(f.name)).map(f => f.name));
    add('index.html', webAppIndex(p, SRC));
    add('fonts.js', G.fontScript(p)); add('fonts-licenses.txt', $('font-licenses').textContent.trim());
    add('game.js', $('gds-runtime').textContent.replace(/^\n/, ''));
    add('project.js', '/* ' + p.name.replace(/\*\//g, '') + '. Levels and settings, made with 4K Game Dev Studio. ' + p.credits.replace(/\*\//g, '') + ' */\nwindow.GDS_PROJECT = ' + JSON.stringify(p).replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029') + ';\n');
    for (const f of pics) entries.push(f); for (const f of more) entries.push(f);
    add('manifest.webmanifest', JSON.stringify({ name: p.name, short_name: p.name.slice(0, 12), start_url: './index.html', scope: './', display: 'fullscreen', orientation: 'landscape', background_color: '#000000', theme_color: p.accent,
      icons: [{ src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' }, { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' }] }, null, 2));
    await G.preload(project);
    for (const size of [192, 512]) { const b = await iconBlob(size, p); if (!b) throw new Error('could not draw the icon'); add('icon-' + size + '.png', new Uint8Array(await b.arrayBuffer())); }
    add('sw.js', '/* Keeps a copy of the game on the device so it plays offline after the first visit. */\nconst CACHE = ' + JSON.stringify('gds-' + id + '-' + stamp) + ';\nconst FILES = ' + JSON.stringify(['./'].concat(files)) + ';\n' +
      'self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });\n' +
      'self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE && k.indexOf(' + JSON.stringify('gds-' + id + '-') + ') === 0).map(k => caches.delete(k)))).then(() => self.clients.claim())); });\n' +
      'self.addEventListener("fetch", e => { if (e.request.method !== "GET") return; e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });\n');
    add('README.txt', p.name + '\r\nWeb app made with 4K Game Dev Studio. ' + p.credits + '\r\n\r\n' +
      'PLAY IT NOW\r\nOpen index.html in a browser.\r\n\r\n' +
      'PUT IT ONLINE\r\nUpload every file in this folder to any web host and keep the folder layout. On GitHub Pages, put the files at the top of the repository (or in a docs folder) and switch Pages on.\r\n\r\n' +
      'INSTALL IT\r\nOnce it is online over https, open it in Chrome, Edge or Safari and choose Install or Add to Home Screen. After the first visit it also plays with no connection.\r\n\r\n' +
      'WHAT IS HERE\r\nindex.html            the page\r\ngame.js               the game engine\r\nfonts.js              the letters, so the game looks the same with no connection\r\nproject.js            your levels, settings, songs and sound effects\r\nassets/               your imported pictures (' + n + ') and audio files (' + nA + ')\r\nmanifest.webmanifest  name, colours and icons for installing\r\nicon-192.png, icon-512.png\r\nsw.js                 offline support\r\n\r\n' +
      'The game draws at up to 3840 x 2160. Settings in the game has a Picture option to force 4K.\r\n');
    if (await deliver9('web', entries, id + '-web-app.zip', zipBest)) toast('Web app zip made: ' + entries.length + ' files' + (n ? ', ' + n + (n === 1 ? ' picture' : ' pictures') : '') + (nA ? ', ' + nA + (nA === 1 ? ' audio file' : ' audio files') : '') + '. Unzip it and open index.html.', 6000);
  } catch (e) { only9 = false; toast('The web app export failed: ' + (e && e.message ? e.message : 'unknown error')); }
}
function exportPicture() {
  if (in3d()) return ed3.photo();
  const cv = document.createElement('canvas'); cv.width = VW; cv.height = VH;
  const cam = startCam();
  G.preload(project).then(function () {
    G.renderStill(cv, project, S(), cam.x, cam.y, 0);
    cv.toBlob(function (b) { if (b) saveFile(slug() + '-level-' + (sceneIx + 1) + '-4k.png', b, 'image/png'); else toast('Could not make the picture'); }, 'image/png');
  });
}
$('fileOpen').addEventListener('change', function () {
  const f = this.files && this.files[0]; this.value = '';
  if (!f) return;
  const r = new FileReader();
  r.onload = function () {
    try {
      const j = JSON.parse(String(r.result));
      if (j && Array.isArray(j.objects) && j.world) { openMedia3(j).then(function () { setProject(game3(j)); toast('Opened ' + project.name); }); return; }      // a game from the 3D studio
      if (!j || !Array.isArray(j.scenes)) throw new Error('not a project');
      openMedia3(j).then(function () { setProject(G.normProject(j)); toast('Opened ' + project.name); });
    } catch (e) { dialog('That file did not open', [h('p', { text: 'It is not a 4K Game Dev Studio project. Choose a .gds.json file made with File, Save project.' })]); }
  };
  r.onerror = function () { toast('Could not read that file'); };
  r.readAsText(f);
});
$('fileImg').addEventListener('change', function () {
  const f = this.files && this.files[0]; this.value = '';
  if (!f) return;
  const r = new FileReader();
  r.onload = function () {
    const im = new Image();
    im.onload = function () {
      let w = im.naturalWidth, hh = im.naturalHeight, src = String(r.result);
      const big = Math.max(w, hh) > 2048 || src.length > 2800000 || !/^data:image\/(png|jpeg|webp|gif);base64,/.test(src);
      if (big) {                                    // keep projects a sensible size: 2048 px is plenty for one sprite on a 4K stage
        const k = Math.min(1, 2048 / Math.max(w, hh)), cv = document.createElement('canvas');
        cv.width = Math.max(1, Math.round(w * k)); cv.height = Math.max(1, Math.round(hh * k));
        cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
        src = cv.toDataURL('image/png'); w = cv.width; hh = cv.height;
      }
      const id = Math.random().toString(36).slice(2, 10);
      project.assets[id] = { id: id, name: f.name.replace(/\.[^.]+$/, '').slice(0, 40) || 'Picture', src: src, w: w, h: hh };
      libCat = 'My pictures'; renderLibrary(); queueSave(); arm('img:' + id);
      toast('Picture added. Click the stage to place it.');
    };
    im.onerror = function () { toast('That picture could not be read'); };
    im.src = String(r.result);
  };
  r.readAsDataURL(f);
});
function about() {
  dialog('4K Game Dev Studio', [
    h('p', { text: 'Build levels on a stage that is 3840 × 2160 pixels per screen. Every library piece is drawn as vector shapes, so the picture stays sharp at any size up to 4K. The 2D library has ' + G.CATALOG.length + ' pieces, ' + G.BACKDROPS.length + ' backdrops and ' + (Object.keys(G.SONGS).length - 1) + ' tunes. 3D levels are in the same engine: 3,684 models, 62 abilities, 157 actions, 500 fighting moves, 50 kart tracks, 214 sounds and 78 songs. One game can hold both kinds, in any order. Play-test here, then export the game: as a web app (a zip with the page, engine, levels, your pictures as files, icons and offline support, ready to host or install) or as one self-contained web page. Both play with keyboard, gamepad or touch.' }),
    h('p', { text: 'Your work is kept in this browser as you go. Use File, Save project to keep a copy you can move or back up.' }),
    h('p', { text: G.CREDIT + '.' })]);
}
$('importBtn').addEventListener('click', function () { $('fileImg').click(); });

/* =====================================================================
   PLAY-TEST
   ===================================================================== */
function togglePlay() { if (game) stopPlay(); else startPlay(); }
function startPlay() {
  if (typeof waiting3 !== 'undefined' && waiting3) { toast('Reading your 3D levels first…', 3000); setTimeout(function () { if (!game) startPlay(); }, 400); return; }
  soundStop();
  closeMenu(); closeDialog(); hideCoach();
  document.body.classList.add('playing');
  $('playHost').hidden = false; stage.hidden = true;
  $('left').inert = true; $('right').inert = true; $('left').classList.remove('open'); $('right').classList.remove('open');
  $('playLbl').textContent = 'Stop'; $('playBtn').querySelector('svg').outerHTML = icon('stop');
  $('liveInfo').textContent = '';
  const full = fullProject(); game = G.createGame($('playHost'), full, { stage3: function () { return ed3 ? ed3.lend() : engine3().then(e => e.lend()); }, spawn3: spawn3, startScene: sceneIx, quality: $('playQ').value, onExit: stopPlay, spawn: playSpawn, god: testOpt.god, slow: testOpt.slow, boxes: testOpt.boxes,
    onStats: function (s) { $('liveInfo').textContent = s.w + ' × ' + s.h + ' · ' + Math.round(s.fps) + ' fps'; } });
  playSpawn = null; spawn3 = null; $('muteBtn').textContent = 'Mute'; game.start(); window.__game = game; hint();
}
function stopPlay() {
  if (!game) return;
  if (film) film.stop(); game.destroy(); game = null; window.__game = null;
  document.body.classList.remove('playing');
  $('playHost').hidden = true; stage.hidden = false;
  $('left').inert = false; $('right').inert = false;
  $('playLbl').textContent = 'Play'; $('playBtn').querySelector('svg').outerHTML = icon('play');
  hint(); redraw(); sync3();
}
$('playBtn').addEventListener('click', togglePlay);
$('playQ').addEventListener('change', function () { if (game) { stopPlay(); startPlay(); } });

/* =====================================================================
   TOOLBAR AND KEYS
   ===================================================================== */
document.querySelectorAll('[data-tool]').forEach(b => b.addEventListener('click', function () { setTool(b.dataset.tool); }));
$('snapBtn').addEventListener('click', function () { snap = !snap; this.classList.toggle('on', snap); redraw(); });
$('gridSize').addEventListener('change', function () { grid = parseInt(this.value, 10) || 120; redraw(); });
$('boxBtn').addEventListener('click', function () { showBoxes = !showBoxes; this.classList.toggle('on', showBoxes); redraw(); });
$('zoomIn').addEventListener('click', function () { zoomAt(1.25); });
$('zoomOut').addEventListener('click', function () { zoomAt(0.8); });
$('zoomLbl').addEventListener('click', frameAll);
$('zoom100').addEventListener('click', function () { zoomAt(1 / (window.devicePixelRatio || 1) / view.z); });
$('undoBtn').addEventListener('click', undo); $('redoBtn').addEventListener('click', redo);
$('leftBtn').addEventListener('click', function () { $('left').classList.toggle('open'); $('right').classList.remove('open'); });
$('rightBtn').addEventListener('click', function () { $('right').classList.toggle('open'); $('left').classList.remove('open'); });
$('projName').addEventListener('change', function () { project.name = this.value.trim() || 'Untitled game'; this.value = project.name; commit(); if (!sel.size) renderInspector(); });
function syncButtons() { const t = in3d() && ed3 && cur3 ? ed3.hist : [0, 1]; $('undoBtn').disabled = hIx <= 0 && t[0] <= 0; $('redoBtn').disabled = hIx >= history.length - 1 && t[0] >= t[1] - 1; }

window.addEventListener('keydown', function (e) {
  const tag = e.target && e.target.tagName, typing = /INPUT|TEXTAREA|SELECT/.test(tag || '');
  const mod = e.ctrlKey || e.metaKey, k = e.key.toLowerCase();
  if (mod && k === 'enter') { if (in3d() && !game) return; e.preventDefault(); togglePlay(); return; }
  if (game) return;
  if (in3d()) { if (k === 'escape') { if (!$('veil').hidden) closeDialog(); else closeMenu(); } return; }
  if (k === 'escape') { if (!$('veil').hidden) return closeDialog(); if (menuEl) return closeMenu(); if (typing) return e.target.blur(); if (tool !== 'select') return setTool('select'); if (sel.size) { sel.clear(); selChanged(); } return; }
  if (typing || !$('veil').hidden) return;
  if (e.code === 'Space') { spaceDown = true; e.preventDefault(); if (!ptr.mode) stage.style.cursor = 'grab'; return; }
  if (mod) {
    if (k === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); }
    else if (k === 'y') { e.preventDefault(); redo(); }
    else if (k === 'd') { e.preventDefault(); duplicate(false); }
    else if (k === 'c') copySel();
    else if (k === 'x') { copySel(); del(); }
    else if (k === 'v') paste();
    else if (k === 'a') { e.preventDefault(); sel = new Set(S().objects.filter(o => !o.lock).map(o => o.id)); selChanged(); }
    else if (k === 's') { e.preventDefault(); saveProject(); }
    return;
  }
  const step = e.shiftKey ? 1 : snap ? grid : 10;
  if (k === 'arrowleft') { e.preventDefault(); nudge(-step, 0); } else if (k === 'arrowright') { e.preventDefault(); nudge(step, 0); }
  else if (k === 'arrowup') { e.preventDefault(); nudge(0, -step); } else if (k === 'arrowdown') { e.preventDefault(); nudge(0, step); }
  else if (k === 'delete' || k === 'backspace') { e.preventDefault(); del(); }
  else if (k === 'v') setTool('select'); else if (k === 'b') setTool('draw'); else if (k === 'e') setTool('erase'); else if (k === 'h') setTool('pan'); else if (k === 'c') setTool('paint');
  else if (k === 'i') pickUp(); else if (k === 'r') turnSel(e.shiftKey ? -90 : 90); else if (k === 'm') flipSel(); else if (k === 'tab') { e.preventDefault(); toggleZen(); } else if (k === '?' || (k === '/' && e.shiftKey)) shortcutsDialog();
  else if (k === 'l') toggleLive(); else if (k === 'p') playHere();
  else if (k === 'g') $('snapBtn').click(); else if (k === 'f') frameAll(); else if (k === '1') $('zoom100').click();
  else if (k === '[') order('down'); else if (k === ']') order('up');
});
window.addEventListener('keyup', function (e) { if (e.code === 'Space') { spaceDown = false; if (!ptr.mode) stage.style.cursor = tool === 'pan' ? 'grab' : tool === 'draw' || tool === 'erase' ? 'crosshair' : 'default'; } });
if (window.ResizeObserver) new ResizeObserver(redraw).observe(wrap); else window.addEventListener('resize', redraw);

function refreshAll() { renderLibrary(); if (!$('pane-levels').hidden) refreshLevels(); refreshLayers(); renderInspector(); syncButtons(); hint(); redraw(); sync3(); }

