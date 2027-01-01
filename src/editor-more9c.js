/* =====================================================================
   THE 3D HALF: 3D levels live in the same game, the same list and the same bar as 2D ones.
   The 3D engine and its editor are in the engine3d folder and load the first time they are needed.
   A 3D level is a light entry in project.scenes; its land, objects and rules are kept in D3 by the level's id.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
const ENGINE3 = 'vendor/engine-libs.min.js vendor/editor-libs.min.js rt-core.js rt-kit.js rt-kit2.js skies.js rt-kit3.js rt-kit4.js rt-kit5.js rt-kit6.js rt-kit7.js rt-kit8.js rt-kit9.js rt-kit10.js rt-kit11.js rt-kit12.js rt-world.js rt-toy.js rt-game.js rt-game2.js rt-acts.js rt-audio.js rt-moves.js rt-brawl.js rt-kart.js rt-from2d.js sounds.js tabs.js songed.js starters.js maps.js starters2.js biomes.js levelgen.js starters3.js starters4.js worlds3.js stock3d.js karts.js export.js godot-files.js godot.js editor.js'.split(' ');
const LEVEL3 = ['world', 'terrain', 'roads', 'objects', 'rules', 'view', 'cam'], CAM3 = { camera: 'follow', dist: 7, height: 2.2, fov: 55, music: 'none', fallY: '', timeLimit: 0, laps: 3, hudMap: false, hudHealth: true, hudScore: true, hudTimer: true, accent: '#f0b429' };
const D3 = new Map(), PIC3 = new Map();
let eng3 = null, ed3 = null, cur3 = '', want3 = '';
const is3d = s => !!s && s.kind === '3d', in3d = () => is3d(S()), copyOf = v => JSON.parse(JSON.stringify(v));

/* ---------- the engine ---------- */
const BUILD9 = '@BUILD@';                            // the same stamp is in engine3d/rt-core.js
function stale9() {                                  // the studio was updated while this page was open: old page, new engine files
  if (project) saveNow(); const go = async function () { toast('Fetching the new files', 9000); await Promise.all(ENGINE3.map(f => fetch('engine3d/' + f, { cache: 'reload' }).catch(() => 0))); location.reload(); };
  let once = ''; try { once = sessionStorage.getItem('gds.fresh') || ''; if (once !== BUILD9) sessionStorage.setItem('gds.fresh', BUILD9); } catch (e) { once = BUILD9; }
  if (once !== BUILD9) { go(); return new Promise(function () {}); }   // once by itself, and asks after that
  dialog('The studio has been updated', [h('p', { text: 'This page was open while a new version came in, so its 3D half does not fit any more. Your game is saved. Reload the page to go on.' })], [['Later'], ['Reload', go, 'primary']]); return new Promise(function () {});
}
function engine3() {
  if (!eng3) eng3 = (async function () {
    window.GDS3 = { shell: SHELL3, pop: $('pop3') };
    Object.defineProperty(GDS3, 'on', { get: () => in3d() && !game && $('veil').hidden && !menuEl && !document.body.classList.contains('inmidi') });
    const step = function (k) { const a = $('lp3'), b = $('lt3'); if (a) a.style.width = Math.round(2 + k * 16) + '%'; if (b) b.textContent = 'Loading the 3D engine'; }; let n = 0;
    await Promise.all(ENGINE3.map(f => new Promise(function (ok, no) { const s = document.createElement('script'); s.src = 'engine3d/' + f + '?v=' + BUILD9; s.async = false; s.onload = function () { step(++n / ENGINE3.length); ok(); };   // the version in the address keeps old copies out
      s.onerror = function () { const s2 = document.createElement('script'); s2.src = 'engine3d/' + f; s2.async = false; s2.onload = s.onload; s2.onerror = function () { no(new Error('The 3D engine file ' + f + ' did not load')); }; document.head.appendChild(s2); }; document.head.appendChild(s); })));
    if (GDS3.BUILD !== BUILD9) return stale9(); await GDS3.ready; ed3 = window.STUDIO; GDS3.audioOf(() => ed3.P); return ed3;
  })().catch(function (e) { const b = $('lt3'); if (b) b.textContent = e.message; throw e; });
  return eng3;
}

/* ---------- cutting games into levels and putting them together ---------- */
function shared3(p) { const o = {}; for (const k in p) if (LEVEL3.indexOf(k) < 0 && ['v', 'id', 'name', 'credit', 'credits', 'levels', 'at', 'media', 'scenes', 'format', 'app'].indexOf(k) < 0) o[k] = p[k]; return o; }
function level3Of(l, gm, from) {                     // every 3D level carries its own camera, music and clock
  const o = {}; for (const k of LEVEL3) if (l[k] !== undefined) o[k] = l[k]; const c = Object.assign({}, CAM3); for (const k in CAM3) if (gm && gm[k] !== undefined) c[k] = gm[k]; if (gm && gm.blast !== undefined) c.blast = gm.blast; o.cam = Object.assign(c, l.cam); o.from = from || l.from || G.uid(); return o;
}
function levelsOf3(p) { return p.levels ? p.levels.map((l, i) => Object.assign({ name: l.name || 'Level ' + (i + 1) }, level3Of(i === (p.at || 0) ? Object.assign({}, l, p) : l, p.game, p.id))) : [Object.assign({ name: p.name || 'Level 1' }, level3Of(p, p.game, p.id))]; }
function game3(p) {                                  // a game made in the 3D studio becomes a game of this one
  const gm = p.game || {}; return G.normProject({ id: p.id, name: p.name, credits: p.credit || G.CREDIT, accent: gm.accent, lives: 3, d3: shared3(p), scenes: levelsOf3(p).map(l => { const n = l.name; delete l.name; return { kind: '3d', id: G.uid(), name: n, d3: l }; }) });
}
function take3(p) {                                  // the big part of each 3D level goes to D3, so undo and saving stay quick
  for (const s of p.scenes) if (is3d(s) && s.d3) { if (s.d3.pic) PIC3.set(s.id, s.d3.pic); D3.set(s.id, s.d3); delete s.d3; }
}
function fullProject() {                             // the whole game, 3D levels included: for playing, saving and exporting
  if (!project.scenes.some(is3d)) return project; pull3();
  return Object.assign({}, project, { scenes: project.scenes.map(s => is3d(s) ? Object.assign({}, s, { d3: Object.assign({}, D3.get(s.id), PIC3.has(s.id) ? { pic: PIC3.get(s.id) } : {}) }) : s) });
}
function compose3(s) {
  const l = copyOf(D3.get(s.id) || {}), q = Object.assign(GDS3.newProject(project.name), copyOf(project.d3 || {}), l); q.id = project.id; q.name = project.name; q.credit = project.credits; q.game = Object.assign({}, GDS3.newProject().game, (project.d3 || {}).game, { title: project.name }); q.cam = Object.assign({}, CAM3, l.cam); q.rules = q.rules || []; q.roads = q.roads || []; q.objects = q.objects || []; q.terrain = q.terrain || { h: '', p: '' }; delete q.pic; return q;
}
function pull3() {                                   // what is on the 3D stage goes back into the game
  if (!ed3 || !cur3 || !ed3.P || !D3.has(cur3)) return; const P = ed3.P, o = {}; for (const k of LEVEL3) if (P[k] !== undefined) o[k] = P[k]; o.from = P.from || (D3.get(cur3) || {}).from; D3.set(cur3, copyOf(o)); const g = shared3(P); delete g.from; delete g.pic; project.d3 = copyOf(g);
  if (!ed3.busy) { const t = ed3.thumb(); if (t) PIC3.set(cur3, t); }
}
function same3(p) {                                  // songs, sounds and own models of another 3D game join this one's
  const a = shared3(p), b = project.d3 || (project.d3 = {}); if (!b.game) b.game = a.game; const ids = new Set((b.skins || []).map(v => v.id)); if (a.skins) b.skins = (b.skins || []).concat(a.skins.filter(v => !ids.has(v.id)));
  const cid = new Set((b.cuts || []).map(c => c.id)); if (a.cuts) b.cuts = (b.cuts || []).concat(a.cuts.filter(c => !cid.has(c.id))); const tid = new Set((b.toys || []).map(c => c.id)); if (a.toys) b.toys = (b.toys || []).concat(a.toys.filter(c => !tid.has(c.id)));
  if (a.audio) { b.audio = b.audio || {}; for (const k in a.audio) if (a.audio[k] && typeof a.audio[k] === 'object' && !Array.isArray(a.audio[k])) b.audio[k] = Object.assign({}, a.audio[k], b.audio[k]); else if (b.audio[k] === undefined) b.audio[k] = a.audio[k]; }
  for (const k in a) if (b[k] === undefined) b[k] = a[k];
}
function put3(L, p) {                                // L: levels from levelsOf3, placed after the open one
  if (project.scenes.length + L.length > 60) { toast('60 levels is the most one game can hold'); return false; }
  pull3(); same3(p); cur3 = ''; const at = sceneIx + 1; L.forEach(function (l, i) { const n = l.name, s = G.norm3({ name: n, kind: '3d' }); delete l.name; D3.set(s.id, l); project.scenes.splice(at + i, 0, s); }); sceneIx = at; sel.clear(); commit(); refreshAll(); return true;
}

/* ---------- switching between the 2D and the 3D stage ---------- */
function sync3() {
  const s = S(), on = is3d(s), b = document.body.classList; if (b.contains('d3') !== on) { b.toggle('d3', on); if (!on) { wrap.clientWidth; redraw(); } }
  if (cur3 && cur3 !== s.id) { pull3(); cur3 = ''; if (ed3) { ed3.cancelPlace(); ed3.quiet(); } }
  if (!on || game) return; want3 = s.id;
  if (cur3 === s.id) return;
  engine3().then(function (e) { if (game || !in3d() || S().id !== s.id || want3 !== s.id || cur3 === s.id) return; if (!D3.has(s.id)) { if (waiting3) return; D3.set(s.id, blank3()); } cur3 = s.id; e.show(compose3(s)); e.resetSize(); ed3.setTab(tab3 || 'add'); hint(); syncButtons(); }, function (e) { toast(e.message, 6000); });
}
let tab3 = 'add', waiting3 = false;
function blank3() { const p = GDS3.STARTERS.find(x => x.id === 'blank').make(); return level3Of(p, p.game); }
const SHELL3 = {
  play: here => { if (game) return stopPlay(); spawn3 = here || null; startPlay(); }, again: () => { if (game) game.press('restart'); },
  changed: () => { queueSave(); syncButtons(); }, sync: () => syncButtons(), state: s => { $('saveState').textContent = s; }, title: v => { project.name = v; $('projName').value = v; commit(); },
  game: p => { setProject(game3(p)); }, go: i => { sceneIx = clamp(i, 0, project.scenes.length - 1); sel.clear(); refreshAll(); if (!in3d()) { showTab('levels'); frameStart(); } else tab3 = 'levels'; },
  levels: () => project.scenes.map(s => ({ name: s.name, d3: is3d(s) })), at: () => sceneIx, rename: v => { S().name = v || 'Level'; commit(); }, move: d => { moveLevel(d); ed3.drawLeft(); }, drop: () => deleteLevel(),
  colours: set => { const d = moreColours(set); d.classList.add('pal500'); return d; }, tunes: tunes3, noises: noises3, pieces: pieces3, games: games3, pieceCount: () => G.CATALOG.length.toLocaleString('en-US'),
  add: copy => { tab3 = 'levels'; if (copy) return copyLevel(); add3(); }, add2: () => add2(), addFrom: p => { tab3 = 'levels'; return put3(levelsOf3(p), p); }, gallery: () => newGameDialog(),
  extra: (el, btn, note, H) => [H('The whole game'), el('div', { class: 'btns' }, btn('Name, hearts and color', gameDialog), btn('Start a new game', () => newGameDialog()))]
};
let spawn3 = null;
function add3() { engine3().then(function () { const p = GDS3.STARTERS.find(x => x.id === 'blank').make(), hero = ed3.P && cur3 && ed3.P.objects.find(o => (o.b || []).some(q => q.t === 'player')); if (hero) p.objects = [Object.assign(copyOf(hero), { p: [0, GDS3.ASSETS[hero.asset].rig === 'fly' ? 12 : 0, 0], r: [0, 0, 0] })]; const l = levelsOf3(p); l[0].name = 'Level ' + (project.scenes.length + 1); if (put3(l, p)) toast('A 3D level, ready to build on'); }, function (e) { toast(e.message, 6000); }); }
function add2() { const s = scene('Level ' + (project.scenes.length + 1), 32, 18, 'day', true, 'none', [blk('t-grass', 0, 16, 32, 2), sit('lv-flag', 29, 15), sit('hero-bot', 2, 15)]); pull3(); project.scenes.splice(sceneIx + 1, 0, G.normProject({ scenes: [s] }).scenes[0]); sceneIx++; sel.clear(); commit(); refreshAll(); showTab('levels'); frameStart(); }
function gameDialog() {
  dialog('The whole game', [kv(
    field('gd-name', 'Title', h('input', { id: 'gd-name', type: 'text', value: project.name, maxlength: 80, onchange: function () { project.name = this.value.trim() || 'Untitled game'; $('projName').value = project.name; if (cur3) { ed3.P.name = ed3.P.game.title = project.name; } commit(); } })),
    field('gd-lives', 'Hearts', numIn('gd-lives', project.lives, function (v) { project.lives = Math.round(v); commit(); }, { min: 1, max: 9 })),
    field('gd-accent', 'Menu color', h('input', { id: 'gd-accent', type: 'color', value: project.accent, onchange: function () { project.accent = this.value; commit(); } })),
    field('gd-credits', 'Credits line', h('input', { id: 'gd-credits', type: 'text', value: project.credits, maxlength: 160, onchange: function () { project.credits = this.value; commit(); } }))),
    h('p', { class: 'note', text: 'Hearts, score and time carry through every level, 2D and 3D. A 3D hero with more health than hearts keeps the same share of it.' })], [['Done']]);
}

/* ---------- saved games: this browser first, then the person's own private space on their account ---------- */
const GAMES = {
  open() { return this.p || (this.p = new Promise(function (res, rej) { const r = indexedDB.open('gds', 1); r.onupgradeneeded = function () { r.result.createObjectStore('p', { keyPath: 'id' }); }; r.onsuccess = function () { res(r.result); }; r.onerror = function () { rej(r.error); }; })); },
  async tx(m, f) { const d = await this.open(); return new Promise(function (res, rej) { const t = d.transaction('p', m), r = f(t.objectStore('p')); t.oncomplete = function () { res(r && r.result); }; t.onerror = function () { rej(t.error); }; }); },
  put(x) { return this.tx('readwrite', s => s.put(x)); }, get(id) { return this.tx('readonly', s => s.get(id)); }, all() { return this.tx('readonly', s => s.getAll()); }, del(id) { return this.tx('readwrite', s => s.delete(id)); }
};
const ACCOUNT = {
  async init() { try { if (!window.claude || !claude.use) return; const r = await Promise.all([claude.use('db'), claude.use('user')]), id = r[1] && await r[1].id(); if (r[0] && id) { this.c = r[0].collection('data/users/' + id); this.ready = true; } } catch (e) {} },
  async list() { if (!this.ready) return []; const s = await this.c.where('type', '==', 'p').get(); return s.docs.map(d => d.data()); },
  async put(x) { if (!this.ready) return false; const s = JSON.stringify(x.data), n = Math.ceil(s.length / 180000), rev = String(x.t); if (n > 22) return false; for (let i = 0; i < n; i++) await this.c.doc('d-' + x.id + '-' + i).set({ type: 'd', rev: rev, s: s.slice(i * 180000, (i + 1) * 180000) }); await this.c.doc('p-' + x.id).set({ type: 'p', id: x.id, name: x.name, t: x.t, thumb: x.thumb || '', n: n, rev: rev }); return true; },
  async get(x) { const p = []; for (let i = 0; i < x.n; i++) { const d = (await this.c.doc('d-' + x.id + '-' + i).get()).data(); if (!d) throw new Error('This saved game is incomplete'); p.push(d.s); } return JSON.parse(p.join('')); },
  async del(x) { if (!this.ready) return; for (let i = 0; i < (x.n || 0); i++) await this.c.doc('d-' + x.id + '-' + i).delete(); await this.c.doc('p-' + x.id).delete(); }
};
ACCOUNT.init();
let cloudT = 0;
function firstPic() {                                // a small picture of the first level for the list of games
  const s = project.scenes[0]; if (is3d(s)) return PIC3.get(s.id) || '';
  try { const cv = document.createElement('canvas'); levelThumb(cv, s); cv.width = 256; cv.height = 144; const keep = sceneIx; sceneIx = 0; const c = startCam(); sceneIx = keep; G.renderStill(cv, project, s, c.x, c.y, 0); return cv.toDataURL('image/jpeg', 0.7); } catch (e) { return ''; }
}
async function keepGame() {
  const full = fullProject(), x = { id: project.id, name: project.name, t: Date.now(), thumb: firstPic(), data: copyOf(Object.assign({}, keepable(), { scenes: full.scenes, d3: full.d3 })) };
  await GAMES.put(x); clearTimeout(cloudT); if (ACCOUNT.ready) cloudT = setTimeout(function () { ACCOUNT.put(x).then(function (ok) { if (ok) $('saveState').textContent = 'Kept in your account'; }).catch(function () {}); }, 4000);
}
async function back3() {                             // after a reload: the 3D levels come back from the bigger store
  if (!project.scenes.some(s => is3d(s) && !D3.has(s.id))) return; waiting3 = true; const id = project.id; let x = null;
  try { x = await GAMES.get(id); } catch (e) {} waiting3 = false; if (project.id !== id) return;
  if (x && x.data && x.data.scenes) for (const s of x.data.scenes) if (is3d(s) && s.d3 && !D3.has(s.id)) { if (s.d3.pic) PIC3.set(s.id, s.d3.pic); D3.set(s.id, s.d3); }
  if (x && x.data && x.data.d3 && !project.d3) project.d3 = x.data.d3; if (project.scenes.some(s => is3d(s) && !D3.has(s.id))) toast('A 3D level could not be read back from this browser. It starts empty.', 6000); cur3 = ''; refreshAll();
}

/* ---------- buttons while a game runs ---------- */
$('againBtn').addEventListener('click', function () { if (game) game.press('restart'); });
$('muteBtn').addEventListener('click', function () { if (!game) return; const st = game.audio, off = this.textContent === 'Mute'; mute(off); });
function mute(off) { $('muteBtn').textContent = off ? 'Sound on' : 'Mute'; if (!game) return; if (game.audio.mute) game.audio.mute(off); if (game.stage) { game.stage.sfx.on = !off; if (off) game.stage.sfx.stop(); else if (game.three) game.three.startMusic(); } }
$('fullBtn').addEventListener('click', function () { const n = $('playHost'); if (document.fullscreenElement) document.exitFullscreen(); else if (n.requestFullscreen) n.requestFullscreen().catch(function () { toast('Full screen is not allowed here'); }); else toast('Full screen is not allowed here'); });
let film = null;
function filmGame() {                                // films whichever canvas is on show, with the sound of both engines
  if (film) return film.stop(); if (!game) return; const cv = game.is3 && game.stage ? game.stage.cv : game.canvas, type = window.MediaRecorder && cv.captureStream && ['video/webm;codecs=vp9', 'video/webm;codecs=vp8', 'video/mp4', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t));
  if (!type) return toast('This browser cannot film the screen'); const st = cv.captureStream(60), a = game.audio.tap ? game.audio.tap() : null, b = game.stage && game.stage.sfx.c && game.stage.sfx.m ? game.stage.sfx.c.createMediaStreamDestination() : null; if (b) game.stage.sfx.m.connect(b);
  const src = game.is3 ? b && b.stream : a && a.stream; if (src) for (const t of src.getAudioTracks()) st.addTrack(t); const parts = [], r = film = new MediaRecorder(st, { mimeType: type, videoBitsPerSecond: Math.min(60e6, cv.width * cv.height * 7) }), sf = game.stage && game.stage.sfx;
  r.ondataavailable = function (e) { if (e.data.size) parts.push(e.data); }; r.onstop = async function () { film = null; $('filmBtn').textContent = 'Record'; $('filmBtn').classList.remove('rec'); if (b) try { sf.m.disconnect(b); } catch (e) {} if (a) a.stop(); st.getTracks().forEach(t => t.stop()); const mp4 = /mp4/.test(type), blob = new Blob(parts, { type: type.split(';')[0] }), n = slug() + '-film.' + (mp4 ? 'mp4' : 'webm'); if (!blob.size) return; if (window.claude && claude.use && !mp4) saveFile(slug() + '-film.zip', zipStore([{ name: n, data: new Uint8Array(await blob.arrayBuffer()) }]), 'application/zip'); else saveFile(n, blob, blob.type); };
  r.start(1000); $('filmBtn').textContent = 'Stop filming'; $('filmBtn').classList.add('rec'); toast('Filming. Press Stop filming to save it.');
}
$('filmBtn').addEventListener('click', filmGame);

/* ---------- more 3D tools, in one menu ---------- */
$('bMore3').addEventListener('click', function () {
  if (!ed3) return; openMenu(this, [['Find anything', ed3.finder, 'Ctrl K'], ['Ready-made maps for this level', () => ed3.mapDialog()], ['Blank map for this level', () => ed3.blankDialog(true)], ['Copy and line up the selection', ed3.arrange, 'Ctrl R'], ['Group', ed3.group, 'Ctrl G'], ['Ungroup', ed3.ungroup, 'Ctrl Shift G'], ['Mirror', () => ed3.mirror('x'), 'Ctrl M'], null, ['Check this level', ed3.checkDialog], ['Saved versions of this level', ed3.versions], null, ['View from the front', () => ed3.viewTo('front'), '1'], ['View from the side', () => ed3.viewTo('side'), '2'], ['View from the top', () => ed3.viewTo('top'), '3'], ['View the player', () => ed3.viewTo('player'), '4'], null, ['Export models and pictures', ed3.exportDialog, 'GLB OBJ PNG']]);
});
/* recordings used by 3D levels travel inside the project file */
function withMedia3(p) {
  const a = p.d3 && p.d3.audio, m = {}; if (!a || !window.GDS3 || !GDS3.media) return p;
  for (const x of Object.values(a.songs || {}).concat(Object.values(a.sounds || {}))) if (x.file) { const u = GDS3.mediaUri(x.file), q = GDS3.media.get(x.file); if (u) m[x.file] = { u: u, ext: q.ext, type: q.type }; }
  return Object.keys(m).length ? Object.assign({}, p, { d3: Object.assign({}, p.d3, { media: m }) }) : p;
}
async function openMedia3(j) { const m = j.media || (j.d3 && j.d3.media); if (!m) return; const e = await engine3(); if (e.takeMedia) await e.takeMedia({ media: m }); delete j.media; if (j.d3) delete j.d3.media; }

/* ---------- 3D games, maps and makers in the same gallery as the 2D demos ---------- */
const with3 = f => engine3().then(f).catch(function (e) { toast(e && e.message ? e.message : 'The 3D side did not start', 6000); });
function use3(p, into, msg) { if (into) { tab3 = 'levels'; if (put3(levelsOf3(p), p)) toast(p.name + ' joined this game'); } else { setProject(game3(p)); showCoach(''); toast(msg || p.name + ' is ready to change', 4000); } }
const CARDS3 = [
  ['platformer', 'Cloudhop Isles', 'Platformer', 1, 'Hop between floating islands and collect the coins.'], ['petalwind', 'Petalwind Cannons', 'Platformer', 1, 'Barrel cannons, lifting light and a grappling hook, high over the sea.'], ['cinderstair', 'Cinder Stair', 'Climbing', 1, 'Climb a spire before the lava reaches you. Your shots bounce.'], ['racing', 'Dustline Rally', 'Racing', 1, 'Laps on a dirt road against rivals.'], ['farm', 'Sprout Hollow', 'Farming', 1, 'Plant, water, harvest and sell.'], ['arena', 'Emberhold Arena', 'Arena combat', 1, 'Waves of enemies and a sword.'], ['skyring', 'Skyring Derby', 'Flying', 1, 'Fly a plane through every ring.'], ['starfall', 'Starfall Outpost', 'Shooter', 1, 'Hold an outpost with a blaster.'], ['frostpine', 'Frostpine Village', 'Adventure', 2, 'Errands and secrets in the snow.'], ['marble', 'Marble Canyon', 'Rolling', 1, 'Roll a marble down the canyon.'], ['skybreak', 'Skybreak Clash', 'Fighting', 1, 'Four fighters, damage in percent, one winner.'], ['fightkit', 'Platform fighter template', 'Fighting', 1, 'A stage and two fighters to build on.'], ['pickupgp', 'Pickup Grand Prix', 'Kart racing', 4, 'Four tracks, item boxes and drifts.'], ['kartkit', 'Kart racing template', 'Kart racing', 1, 'A track and karts to build on.']
].map(a => ({ three: true, make3: true, group: '3D games', id: '3-' + a[0], name: a[1], kind: a[2], n: a[3], blurb: a[4], img: a[0], go: into => with3(() => use3(GDS3.STARTERS.find(s => s.id === a[0]).make(), into, a[1] + ' is ready. Press Play to try it, then change anything.')) })).concat([
  ['canyon', 'Red canyon', 'Mesas and a winding dry river.'], ['volcano', 'Volcano island', 'A smoking crater in a warm sea.'], ['peaks', 'Snow peaks', 'High ridges, a frozen lake and pines.'], ['lagoon', 'Tropical lagoon', 'Islands, reefs and clear water for boats.'], ['city', 'City blocks', 'Streets, towers and a park.'], ['haunted', 'Haunted woods', 'Mist, graves and a crooked path.'], ['crater', 'Alien crater', 'Glowing crystals on a strange world.'], ['valley', 'River valley', 'Meadows, a stream, bridges and a mill.']
].map(a => ({ three: true, make3: true, group: '3D maps', id: '3m-' + a[0], name: a[1], kind: 'Map', n: 1, blurb: a[2], img: 'map-' + a[0], go: into => with3(() => use3(GDS3.MAPS.find(m => m.id === a[0]).make(), into)) })), [
  { three: true, group: '3D maps', id: '3x-blank', name: 'Blank 3D map', kind: 'Map', n: 1, blurb: 'Forty kinds of ground, five shapes, 62 skies.', go: into => into ? (tab3 = 'levels', add3()) : with3(e => e.blankDialog()) },
  { three: true, group: '3D games', id: '3x-kart', name: 'New kart race', kind: 'Kart racing', n: 1, blurb: 'Fifty tracks, 48 racers, up to eleven rivals.', go: () => with3(e => e.kartDialog()) },
  { three: true, group: '3D games', id: '3x-gen', name: '3D level maker', kind: 'Platformer', n: 1, blurb: 'Fifteen building methods. Every jump is measured.', go: () => with3(e => e.genDialog()) }
]);
function card3(d, go, gone) {
  const c = h('button', { class: 'card', type: 'button', 'data-three': d.id, onclick: go }, d.img ? h('img', { class: 'cpic', src: d.pic || 'engine3d/thumbs/' + d.img + '.jpg', alt: '', loading: 'lazy' }) : d.pic ? h('img', { class: 'cpic', src: d.pic, alt: '' }) : h('div', { class: 'cpic plus', text: d.group === 'Your games' ? '' : '+' }), h('i', { text: d.group === 'Your games' ? d.kind : '3D · ' + d.kind + ' · ' + d.n + (d.n === 1 ? ' level' : ' levels') }), h('b', { text: d.name }), h('span', { text: d.blurb }));
  if (!d.drop) return c; const x = h('button', { class: 'mini cdel', type: 'button', 'aria-label': 'Delete ' + d.name, text: 'Delete', onclick: function () { if (this.textContent === 'Delete') { this.textContent = 'Sure?'; return; } d.drop().then(gone); } }); return h('div', { class: 'cardbox' }, c, x);
}
function openGame(p, into) { if (p && Array.isArray(p.objects) && p.world) p = game3(p); else p = G.normProject(p); if (into) return addGame(p); setProject(p); toast(project.name + ' is open'); }
async function myGames() {
  let L = []; try { L = (await GAMES.all()).filter(x => !/^[vs]:/.test(x.id)).map(x => Object.assign({ here: true }, x)); } catch (e) {}
  try { for (const x of await ACCOUNT.list()) { const i = L.findIndex(q => q.id === x.id); if (i < 0) L.push(x); else if (x.t > L[i].t) L[i] = Object.assign({}, x, { here: false }); else L[i].n = x.n; } } catch (e) {}
  return L.sort((a, b) => b.t - a.t).map(x => ({ three: true, group: 'Your games', id: 'my-' + x.id, name: x.name, kind: new Date(x.t).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }), n: 1, blurb: x.id === project.id ? 'Open now' : x.here ? 'Kept in this browser' : 'Kept in your account', pic: /^data:image\//.test(x.thumb || '') ? x.thumb : '', go: async function (into) { try { openGame(x.here ? x.data : await ACCOUNT.get(x), into); } catch (e) { toast(e.message || 'That game could not be opened'); } }, drop: async function () { try { await GAMES.del(x.id); } catch (e) {} try { await ACCOUNT.del(x); } catch (e) {} } }));
}
function addGame(p) {                                // every level of another game, 2D and 3D, after the open one
  if (project.scenes.length + p.scenes.length > 60) return toast('60 levels is the most one game can hold'); pull3(); const at = sceneIx + 1, keep = {}; p = G.normProject(copyOf(p));
  for (const k in p.assets) { let n = k; while (project.assets[n] && project.assets[n].src !== p.assets[k].src) n = G.uid(); keep[k] = n; project.assets[n] = Object.assign({}, p.assets[k], { id: n }); }
  for (const k of ['songs', 'clips', 'sfx']) for (const id in p.audio[k]) if (!project.audio[k][id]) project.audio[k][id] = p.audio[k][id]; if (p.d3) same3(Object.assign({}, p.d3));
  p.scenes.forEach(function (s, i) { s.id = G.uid(); if (is3d(s)) { D3.set(s.id, s.d3 || {}); if (s.d3 && s.d3.pic) PIC3.set(s.id, s.d3.pic); delete s.d3; } else for (const o of s.objects) { o.id = G.uid(); if (o.a.indexOf('img:') === 0 && keep[o.a.slice(4)]) o.a = 'img:' + keep[o.a.slice(4)]; } project.scenes.splice(at + i, 0, s); });
  cur3 = ''; sceneIx = at; tab3 = 'levels'; sel.clear(); commit(); refreshAll(); if (!in3d()) { showTab('levels'); frameStart(); } toast(p.scenes.length + (p.scenes.length === 1 ? ' level' : ' levels') + ' added from ' + p.name);
}

/* ---------- one export for both kinds of level ---------- */
function all3(p) {                                   // the 3D levels of a game, as one game of the 3D studio
  const L = p.scenes.filter(is3d); if (!L.length) return null; const a = L[0].d3 || {}, q = Object.assign(GDS3.newProject(p.name), copyOf(p.d3 || {}), copyOf(a)); q.id = p.id; q.name = p.name; q.credit = p.credits; q.game = Object.assign({}, GDS3.newProject().game, (p.d3 || {}).game, a.cam, { title: p.name }); q.levels = L.map((s, i) => i ? Object.assign({ name: s.name }, copyOf(s.d3)) : { name: s.name }); q.at = 0; q.rules = q.rules || []; q.roads = q.roads || []; delete q.pic; return q;
}
async function final3() {                            // the game as it leaves the studio: 3D levels with only the songs and sounds they use
  const has = project.scenes.some(is3d); if (!has) return { project: project, has: false }; await engine3(); const p = copyOf(fullProject()), all = all3(p); for (const s of p.scenes) if (s.d3) { delete s.d3.pic; delete s.d3.view; }
  const used = new Set(all.levels.flatMap((l, i) => (i ? l : all).objects.map(o => o.asset))); if (p.d3.cuts) p.d3.cuts = p.d3.cuts.filter(c => used.has(c.id)); if (p.d3.toys) { for (const l of [all, ...all.levels]) for (const o of l.objects || []) for (const b of o.b || []) if (b.driver) used.add(b.driver); all.toys = p.d3.toys = p.d3.toys.filter(c => used.has(c.id)); } for (const k in p.assets) if (p.assets[k].toy && !p.scenes.some(s => (s.objects || []).some(o => o.a === 'img:' + k)) && !p.stamps.some(s => s.objects.some(o => o.a === 'img:' + k))) delete p.assets[k]; all.audio = GDS3.bakeAudio(all); p.d3 = Object.assign({}, p.d3, { audio: GDS3.withMedia({ audio: all.audio }).audio }); p.d3.game = Object.assign({}, p.d3.game, { res: ed3.world.screen.res, tex: 2048 }); return { project: p, has: true, all: all };
}
const code3 = async all => { const out = []; for (const f of GDS3.srcs(all)) out.push(await GDS3.codeOf(f)); return out; };
async function files3(all, p, say) {                 // engine, models and textures as separate files
  const enc = new TextEncoder(), out = [], put = async (n, d) => out.push({ name: n, data: typeof d === 'string' ? enc.encode(d) : d instanceof Blob ? new Uint8Array(await d.arrayBuffer()) : d });
  for (const f of GDS3.srcs(all)) await put('engine3d/' + f.split('/').pop(), await GDS3.codeOf(f));
  const ids = GDS3.assetsUsed(all), names = GDS3.texturesUsed(all, ids), tex = await GDS3.texFiles(ed3.world, names, Math.min(2048, +(JSON.parse(localStorage.getItem('gds.gtex') || '"1024"')) || 1024), say);
  for (const k of names) for (const t of ['color', 'normal', 'surface', 'orm']) await put('assets3d/textures/' + k + '_' + t + '.jpg', tex[k][t]);
  let i = 0; for (const a of ids) { say('3D models ' + ++i + ' of ' + ids.length); await new Promise(r => setTimeout(r)); const g = new GDS3.Gltf({ tex: k => ({ color: ['../textures/' + k + '_color.jpg'], normal: ['../textures/' + k + '_normal.jpg'], orm: ['../textures/' + k + '_orm.jpg'] }) }); g.asset(a, { name: GDS3.ASSETS[a].name }, {}); await put('assets3d/models/' + a + '.glb', g.glb()); }
  const au = p.d3 && p.d3.audio && p.d3.audio.media; if (au) for (const h in au) { const q = GDS3.media.get(h); if (q && q.raw) { const f = 'assets3d/audio/' + h + '.' + (q.ext || 'mp3'); await put(f, new Uint8Array(q.raw)); au[h] = f; } }
  await put('assets3d/assets.json', JSON.stringify({ credit: G.CREDIT, textures: names, models: ids }, null, 1)); return out;
}
async function zipBest(entries) { if (!window.GDS3 || !GDS3.Zip) return zipStore(entries); const z = new GDS3.Zip(); for (const e of entries) await z.add(e.name, e.data); return z.blob(); }
async function picture3(s) {                         // a 3D level's opening view at 4K
  const e = await engine3(), was = cur3; pull3(); cur3 = ''; if (was !== s.id) e.show(compose3(s)); let b = null; try { e.viewTo('player'); await new Promise(r => setTimeout(r, 120)); b = await e.photo(3840, 2160, true); } catch (x) { console.error(x); } const now = S(); if (is3d(now)) { cur3 = now.id; e.show(compose3(now)); } return b;
}

/* ---------- 3D models in 2D levels: a model becomes a see-through picture that can do any 2D job ---------- */
const JOB2 = a => { const t = (a.beh || []).map(b => b.t); if (a.enemy) return 'enemy'; const c = (a.beh || []).find(b => b.t === 'collect'); if (c) return c.item === 'heart' ? 'life' : c.item === 'key' ? 'key' : 'coin'; for (const k of [['hazard', 'hazard'], ['goal', 'goal'], ['bounce', 'spring'], ['checkpoint', 'checkpoint'], ['ladder', 'ladder'], ['breakable', 'breakable'], ['crumble', 'crumble'], ['powerup', 'powerup'], ['teleport', 'teleport']]) if (t.indexOf(k[0]) >= 0) return k[1]; return ['Shapes', 'Platforms', 'Building parts', 'Land pieces'].indexOf(a.group) >= 0 ? 'solid' : 'none'; };
let see3 = null, grow3 = null, group3 = 'All'; const thumbs3 = new Map();
function models3(box, q) {
  if (see3) see3.disconnect(); if (grow3) grow3.disconnect(); $('libSearch').placeholder = 'Search 3D models';
  if (!ed3) { box.appendChild(h('p', { class: 'note', style: 'grid-column:1/-1', text: 'Loading the 3D models' })); engine3().then(function () { if (libCat === '3D models') renderLibrary(); }, function (e) { box.textContent = ''; box.appendChild(h('p', { class: 'note', style: 'grid-column:1/-1', text: e.message })); }); return; }
  const A3 = Object.values(GDS3.ASSETS).filter(a => !a.cut && !a.zone && (!a.variant || a.variant.saved)), w = q.split(/\s+/).filter(Boolean), L = A3.filter(a => (group3 === 'All' || a.group === group3) && w.every(x => (a.name + ' ' + a.group).toLowerCase().indexOf(x) >= 0));
  const sl = h('select', { 'aria-label': 'Kind of model', style: 'grid-column:1/-1', onchange: function () { group3 = this.value; renderLibrary(); } }); for (const g of ['All'].concat(GDS3.GROUPS.slice().sort())) sl.appendChild(h('option', { value: g, text: g === 'All' ? 'All models' : g })); sl.value = group3; box.appendChild(sl);
  box.appendChild(h('p', { class: 'note', style: 'grid-column:1/-1', text: L.length + (L.length === 1 ? ' model' : ' models') + '. A model you pick becomes a picture for this 2D level. Set what it does in the Inspector.' }));
  const end = h('div', { style: 'grid-column:1/-1;height:1px' }); let n = 0; const queue = []; let busy = false;
  const work = async function () { if (busy) return; busy = true; while (queue.length && box.isConnected && libCat === '3D models') { const b = queue.shift(); try { if (!thumbs3.has(b.dataset.m)) thumbs3.set(b.dataset.m, (await ed3.picture(b.dataset.m, 72)).url); b.firstChild.src = thumbs3.get(b.dataset.m); } catch (e) {} await new Promise(r => setTimeout(r, 4)); } busy = false; };
  see3 = new IntersectionObserver(function (E) { for (const e of E) if (e.isIntersecting) { see3.unobserve(e.target); queue.push(e.target); } work(); }, { root: null, rootMargin: '200px' });
  const more = function () { for (const a of L.slice(n, n + 45)) { const b = h('button', { class: 'tile', type: 'button', 'data-m': a.id, title: a.name, onclick: function () { take2(a.id); } }, h('img', { class: 'm3', alt: '' }), h('span', { text: a.name })); box.insertBefore(b, end); see3.observe(b); } n += 45; if (n >= L.length) { grow3.disconnect(); end.remove(); } };
  grow3 = new IntersectionObserver(function (E) { if (E.some(e => e.isIntersecting)) more(); }, { rootMargin: '500px' }); box.appendChild(end); if (L.length) { more(); if (end.isConnected) grow3.observe(end); } else box.appendChild(h('p', { class: 'note', style: 'grid-column:1/-1', text: 'No model has that name.' }));
}
async function take2(id) {
  let k = Object.keys(project.assets).find(x => project.assets[x].of3 === id); const a = GDS3.ASSETS[id];
  if (!k) { let r; try { r = await ed3.picture(id, 512); } catch (e) { return toast('That model could not be drawn'); } k = G.uid(); const m = Math.max(r.meters[0], r.meters[1]), px = clamp(m * 120, 72, 960); project.assets[k] = { id: k, name: a.name, src: r.url, w: r.w, h: r.h, role: JOB2(a), dw: Math.round(px * r.meters[0] / m), dh: Math.round(px * r.meters[1] / m), of3: id }; await G.preload(project); commit(); }
  arm('img:' + k); toast(a.name + ' is on the pointer. Click the stage to place it.');
}

/* ---------- 2D pieces in 3D levels: a piece becomes a solid cut-out ---------- */
const JOB3 = { enemy: [{ t: 'enemy' }], coin: [{ t: 'collect', item: 'coin', value: 1 }, { t: 'spin' }], life: [{ t: 'collect', item: 'heart', value: 1 }], key: [{ t: 'collect', item: 'key', value: 1 }], hazard: [{ t: 'hazard' }], goal: [{ t: 'goal' }], spring: [{ t: 'bounce' }], checkpoint: [{ t: 'checkpoint' }], ladder: [{ t: 'ladder' }], breakable: [{ t: 'breakable' }], crumble: [{ t: 'crumble' }], powerup: [{ t: 'powerup' }, { t: 'spin' }], teleport: [{ t: 'teleport' }], crate: [{ t: 'physics' }], sign: [{ t: 'talk' }], door: [{ t: 'door' }] };
let seeP = null, growP = null;
function pieces3(q, go, el, note, brief) {
  const w = q.toLowerCase().split(/\s+/).filter(Boolean), L = G.CATALOG.map(a => a.id).concat(Object.keys(project.assets).filter(k => !project.assets[k].of3 && !project.assets[k].toy).map(k => 'img:' + k)).filter(a => { const d = defOf(a); return !['music', 'sound', 'field'].includes(d.role) && w.every(x => (d.name + ' ' + d.cat).toLowerCase().indexOf(x) >= 0); });
  if (!L.length) return brief ? [] : [note('No 2D piece has that name.')]; if (seeP) seeP.disconnect(); if (growP) growP.disconnect();
  const box = el('div', { class: 'lib' }), end = el('div', { class: 'libend' }); let n = 0; seeP = new IntersectionObserver(function (E) { for (const e of E) if (e.isIntersecting) { seeP.unobserve(e.target); const cv = e.target.firstElementChild; thumb(cv, e.target.dataset.p, 80, 60); } }, { rootMargin: '240px' });
  const more = function () { for (const a of L.slice(n, n + 60)) { const b = el('button', { 'data-p': a, title: defOf(a).name, on: { click: function () { cutOut(a).then(function (c) { if (c) go(c.id); }); } } }, el('canvas'), el('span', { textContent: defOf(a).name })); box.append(b); seeP.observe(b); } n += 60; if (n >= L.length) { growP.disconnect(); end.remove(); } };
  growP = new IntersectionObserver(function (E) { if (E.some(e => e.isIntersecting)) more(); }, { rootMargin: '600px' }); more(); if (n < L.length) growP.observe(end); return [brief ? el('h2', { textContent: '2D pieces' }) : note('2D pieces stand up in 3D as solid cut-outs, and keep their job where 3D has the same one.'), box, n < L.length ? end : null].filter(Boolean);
}
async function cutOut(a) {
  const P = ed3.P, d = defOf(a), id = 'cut-' + a.replace(/[^a-z0-9]+/gi, '-'), old = (P.cuts || []).find(c => c.id === id); if (old) { GDS3.cut(old); return old; }
  await G.preload(project); const o = d.img ? { a: a, w: d.w, h: d.h, x: 0, y: 0, rot: 0, op: 1, color: '#ffffff', color2: '#ffffff', role: 'none' } : G.makeObject(a, 0, 0), N = 88, k = N / Math.max(o.w, o.h), W = Math.max(4, Math.round(o.w * k)), H = Math.max(4, Math.round(o.h * k)), z = 4, big = document.createElement('canvas'), c = big.getContext('2d', { willReadFrequently: true });
  big.width = W * z; big.height = H * z; c.scale(z * k, z * k); c.translate(o.w / 2, o.h / 2); G.drawObject(c, o, 0, null, project); const px = c.getImageData(0, 0, W * z, H * z).data, cell = [], pal = [], runs = [];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { let r = 0, g = 0, b = 0, al = 0; for (let v = 0; v < z; v++) for (let u = 0; u < z; u++) { const i = ((y * z + v) * W * z + x * z + u) * 4, t = px[i + 3]; r += px[i] * t; g += px[i + 1] * t; b += px[i + 2] * t; al += t; } cell.push(al / (z * z) < 118 ? null : [r / al, g / al, b / al]); }
  const near = function (q) { let best = -1, bd = 1e9; for (let i = 0; i < pal.length; i++) { const e = pal[i], s = (e[0] - q[0]) ** 2 + (e[1] - q[1]) ** 2 + (e[2] - q[2]) ** 2; if (s < bd) { bd = s; best = i; } } return bd < 420 || pal.length >= 40 ? best : pal.push(q) - 1; };
  let last = -1, n = 0; for (const q of cell) { const v = q ? near(q) + 1 : 0; if (v === last) n++; else { if (n) runs.push(n + 'x' + last); last = v; n = 1; } } runs.push(n + 'x' + last); if (!pal.length) { toast(d.name + ' has nothing to cut out'); return null; }
  const m = clamp(Math.max(o.w, o.h) / 120, 0.6, 12), role = d.role, b = copyOf(JOB3[role] || []); if (role === 'player' && !P.objects.some(x => (x.b || []).some(y => y.t === 'player'))) b.push({ t: 'player', kind: 'adventure' });
  const rec = { id: id, name: d.name, w: W, h: H, m: m, d: clamp(m * 0.12, 0.12, 0.5), pal: pal.map(q => '#' + q.map(v => Math.round(v).toString(16).padStart(2, '0')).join('')), px: runs.join(' ') }; rec.b = b; (P.cuts || (P.cuts = [])).push(rec); GDS3.cut(rec); return rec;
}

/* ---------- songs and sounds cross over: songs as notes, so they stay editable; sounds as recordings ---------- */
function takeDialog(title, about, items, more) {     // items: [name, kind, play button or null, take()]
  const list = h('div', { class: 'list', style: 'max-height:46vh;overflow:auto' }), q = h('input', { type: 'search', placeholder: 'Search ' + items.length, 'aria-label': 'Search', style: 'padding:6px 8px;margin-bottom:8px', oninput: draw });
  function draw() { const w = q.value.trim().toLowerCase(); list.textContent = ''; for (const it of items) if (!w || (it[0] + ' ' + it[1]).toLowerCase().indexOf(w) >= 0) list.appendChild(h('div', { class: 'srow' }, it[2] ? it[2]() : [], h('span', { class: 'item', style: 'cursor:default' }, h('span', { class: 't', text: it[0] }), h('span', { class: 'm', text: it[1] })), h('button', { class: 'mini', style: 'width:56px', type: 'button', text: 'Take', onclick: function () { const b = this; b.disabled = true; Promise.resolve(it[3]()).then(function () { b.textContent = 'Taken'; }, function (e) { b.disabled = false; toast(e && e.message || 'That one could not be taken'); }); } }))); }
  draw(); dialog(title, [h('p', { text: about }), q, list], [['Done', function () { if (ed3) ed3.quiet(); if (more) more(); }, 'primary']]);
}
const rec3 = id => (GDS3.soundOf && GDS3.soundOf(id)) || GDS3.STOCK[id] || { L: GDS3.SFX[id][1] };
const play3 = f => () => h('button', { class: 'mini', type: 'button', 'aria-label': 'Listen', text: '▶', onclick: f });
function tunes2() { with3(function (e) { const own = Object.entries((project.d3 && project.d3.audio && project.d3.audio.songs) || {}).filter(x => !x[1].file).map(x => [x[0], x[1].n, 'this game']); takeDialog('Songs of the 3D half', 'A song you take joins this game\'s songs, with a channel for each instrument. You can pick it for any 2D level and open it in the MIDI editor.', own.concat(GDS3.STOCKSONGS).map(s => [s[1], s[2], play3(() => e.hearSong(s[0])), async function () { const g = ((project.d3 && project.d3.audio && project.d3.audio.songs) || {})[s[0]] || GDS3.stockSong(s[0]), r = await importOne(s[1] + '.mid', GDS3.writeMidi(g)); r.song.name = s[1]; queueSave(); toast(s[1] + ' is in your songs'); }]), refreshSound); }); }
function noises2() { with3(function (e) { const all = []; for (const c in GDS3.SOUNDCATS) for (const s of GDS3.SOUNDCATS[c]) all.push([s[0], s[1], c]); takeDialog('Sounds of the 3D half', 'A sound you take becomes a recording in this game. Pick it for any piece, or in place of any game sound.', all.map(s => [s[1], s[2], play3(() => e.hearSound(s[0])), async function () { const pcm = GDS3.renderSound(rec3(s[0]), 32000), r = await importOne(s[1] + '.wav', new Uint8Array(G.wavBytes([pcm], 32000))); project.audio.clips[r.id].name = s[1]; queueSave(); toast(s[1] + ' is in your sounds'); }]), refreshSound); }); }
function tunes3() { const L = Object.keys(project.audio.songs).map(id => ['song:' + id, project.audio.songs[id].name, 'this game']).concat(Object.keys(G.SONGS).filter(k => k !== 'none').map(k => [k, G.SONGS[k].name, 'built in'])); takeDialog('Tunes of the 2D half', 'A tune you take joins the songs of the 3D levels, note for note. Pick it as a level\'s music or open it in the song editor.', L.map(s => [s[1], s[2], () => goBtn(s[0], s[1]), async function () { const g = s[0].indexOf('song:') === 0 ? project.audio.songs[s[0].slice(5)] : G.builtinSong(s[0]); await ed3.importSong(new File([midiBytes(g)], s[1] + '.mid')); }]), () => ed3.drawLeft()); }
function noises3() { const L = Object.keys(G.SFXD).map(k => [k, G.SFXD[k]]).concat(Object.keys(G.SFXX).map(k => [k, G.SFXX[k]])); takeDialog('Sounds of the 2D half', 'A sound you take becomes a recording for the 3D levels.', L.map(x => [x[1][0], 'effect', () => goBtn(x[0], x[1][0]), async function () { const b = await G.renderSfx(x[1][1], 32000); await ed3.importSound(new File([G.wavBytes(b.chans, b.rate)], x[1][0] + '.wav', { type: 'audio/wav' })); }]), () => ed3.drawLeft()); }
