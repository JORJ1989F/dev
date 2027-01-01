/* =====================================================================
   THE GAME LIBRARIES: characters and pieces from finished games. Each game
   is a library of its own, picked at the top of the Library, so nothing here
   mixes with the main pieces. Files are in packs/<game>/ and are read when
   they are first needed. Produced by Jack Orville Rose Jr.
   ===================================================================== */
/* GLIBS, the list of games, is in editor-more9l9.js */
const PACK = new Map(), TOY = new Map(); let libGame = '', libAs = 'player', packBin = new Map();
const AS2 = { player: 'Hero', enemy: 'Enemy', none: 'Friend' };
try { const v = localStorage.getItem('gds.libgame') || ''; if (GLIBS.some(g => g[0] === v)) libGame = v; } catch (e) {}
const packFail = function (e) { toast(location.protocol === 'file:' ? 'The game libraries need the studio opened from a web address, not from a file' : 'That library could not be read. Check the connection and try again.'); throw e; };
function loadPack(g) {
  if (PACK.has(g)) return Promise.resolve(PACK.get(g)); const p = (async function () {
    const one = (GLIBS.find(x => x[0] === g) || [])[3], im = new Image(); let j;
    if (one) {                                         // the whole library in one file: the list, the small pictures, then every piece
      const r = await fetch('packs/' + g + '/all.bin'); if (!r.ok) throw new Error('no pack ' + g); const b = await r.arrayBuffer(), v = new DataView(b), n = v.getUint32(4, true), m = v.getUint32(8 + n, true); j = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 8, n)));
      im.src = 'data:image/webp;base64,' + await b64of(new Uint8Array(b, 12 + n, m)); j.all = new Uint8Array(b, 12 + n + m);
    } else { const r = await fetch('packs/' + g + '/index.json'); if (!r.ok) throw new Error('no pack ' + g); j = await r.json(); im.src = 'packs/' + g + '/thumbs.webp'; }
    await im.decode();
    j.im = im; j.list = j.toys.map(function (t, i) { const H = t[12] === 'prop' ? Math.round(120 * t[10]) : Math.round(152 * Math.sqrt(t[10] / 1.6)), o = { id: 'toy:' + g + '/' + t[0], key: t[0], name: t[1], cat: j.groups[t[2]], kind: t[3], about: t[4], f: t[5], at: t[6], len: t.slice(7, 10), tall: t[10], h: H, w: Math.max(16, Math.round(H * t[11])), prop: t[12] === 'prop', job: t[13] || 'none', color: '#ffffff', color2: '#ffffff', n: i, pack: j, game: g, src: t[14] || g, toy: true }; Object.defineProperty(o, 'role', { get: function () { return this.prop ? this.job : libAs; } }); TOY.set(o.id, o); return o; });
    PACK.set(g, j); return j;
  })(); PACK.set(g, p); p.catch(function () { PACK.delete(g); }); return p;
}
/* a model packed tight by tools/packsmall.py: each number is the difference from the one before, low halves first, then high halves */
async function unpack9(z, J) {
  const through = async (b, C) => new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new C('deflate-raw'))).arrayBuffer()), q = await through(z, DecompressionStream), al = o => o + 3 & ~3; let a = 0, size = 0;
  for (const [, m, ic, off] of J.g) size = Math.max(size, al(al(al(al(off + m * 6) + m * 3) + m * 3) + m * 3) + ic * 2); const out = new Uint8Array(al(size));
  for (const [, m, ic, off] of J.g) {
    let o = off; const p = new Int16Array(out.buffer, o, m * 3); o = al(o + m * 6); const n = new Int8Array(out.buffer, o, m * 3); o = al(o + m * 3); const c = new Uint8Array(out.buffer, o, m * 3); o = al(o + m * 3); const w = new Uint8Array(out.buffer, o, m * 3); o = al(o + m * 3); const x = new Uint16Array(out.buffer, o, ic);
    for (let k = 0; k < 3; k++) { let v = 0; for (let i = 0; i < m; i++) { const e = q[a + i] | q[a + m + i] << 8; v += e & 1 ? -(e + 1 >> 1) : e >> 1; p[i * 3 + k] = v * 16; } a += m * 2; }
    for (let k = 0; k < 3; k++) { let v = 0; for (let i = 0; i < m; i++) { v = v + q[a + i] & 255; const s = (v << 24 >> 24) * 8; n[i * 3 + k] = s > 127 ? 127 : s < -127 ? -127 : s; } a += m; }
    for (let k = 0; k < 3; k++) { let v = 0; for (let i = 0; i < m; i++) { v = v + q[a + i] & 255; c[i * 3 + k] = Math.min(255, v * 4); } a += m; }
    for (let k = 0; k < 3; k++) { let v = 0; for (let i = 0; i < m; i++) { v = v + q[a + i] & 255; w[i * 3 + k] = k === 2 ? v * 15 : v; } a += m; }
    let top = 0; for (let i = 0; i < ic; i++) { const e = q[a + i] | q[a + ic + i] << 8; x[i] = top - e; if (!e) top++; } a += ic * 2;
  }
  return through(out, CompressionStream);
}
async function toyParts(d) { const r = await toyParts0(d); if (r.head.z) { r.mesh = await unpack9(r.mesh, r.head.j); delete r.head.z; } return r; }
async function toyParts0(d) {                         // its frame notes, its sheet and its model
  if (d.pack.all) { const a = d.pack.all, h0 = d.at, h1 = h0 + d.len[0], h2 = h1 + d.len[1]; return { head: JSON.parse(new TextDecoder().decode(a.subarray(h0, h1))), sheet: a.subarray(h1, h2), mesh: a.subarray(h2, h2 + d.len[2]) }; }
  const u = 'packs/' + d.src + '/toys-' + d.f + '.bin'; let b = packBin.get(u); if (!b) { packBin.set(u, b = fetch(u).then(function (r) { if (!r.ok) throw new Error('no file ' + u); return r.arrayBuffer(); })); b.catch(function () { packBin.delete(u); }); if (packBin.size > 12) packBin.delete(packBin.keys().next().value); }
  const a = new Uint8Array(await b), h0 = d.at, h1 = h0 + d.len[0], h2 = h1 + d.len[1]; return { head: JSON.parse(new TextDecoder().decode(a.subarray(h0, h1))), sheet: a.subarray(h1, h2), mesh: a.subarray(h2, h2 + d.len[2]) };
}
const b64of = u => new Promise(function (ok) { const f = new FileReader(); f.onload = function () { ok(f.result.slice(f.result.indexOf(',') + 1)); }; f.readAsDataURL(new Blob([u])); });
const toyKey = d => { const k = (d.game + d.key).replace(/[^a-z0-9]/gi, ''); if (k.length <= 24) return k; let n = 5381; for (const c of d.game + '/' + d.key) n = (n * 33 ^ c.charCodeAt(0)) >>> 0; return k.slice(0, 16) + n.toString(36); };      // never the same for two pieces
async function toy2(d, role) {                       // the toy as a picture of this game, ready to place
  const k = toyKey(d); if (!project.assets[k]) { const p = await toyParts(d).catch(packFail), fr = p.head.fr; project.assets[k] = { id: k, name: d.name, src: 'data:image/webp;base64,' + await b64of(p.sheet), w: fr.w, h: fr.h, dw: d.w, dh: d.h, fr: fr, toy: d.game + '/' + d.key }; await G.preload(project); }
  project.assets[k].role = d.prop ? d.job : role || libAs; return 'img:' + k;
}
async function armToy(id) {
  const d = TOY.get(id); if (!d) return; const role = libAs, a = await toy2(d, role); if (!d.prop && role === 'player') {   // a level has one hero: the toy takes over from the one that is there
    const H = S().objects.filter(o => o.role === 'player' && !o.lock); if (H.length === 1) { const o = H[0], foot = o.y + o.h / 2; o.a = a; o.w = d.w; o.h = d.h; o.y = foot - d.h / 2; o.color = o.color2 = '#ffffff'; delete o.name; sel = new Set([o.id]); setTool('select'); commit(); refreshAll(); toast(d.name + ' is the hero of this level now'); return; }
  }
  arm(a); queueSave(); toast(d.name + ' is on the pointer. Click the stage to place it.');
}
function toyTile(cv, d, w, hh) {
  const dpr = Math.min(2, window.devicePixelRatio || 1), j = d.pack, c = cv.getContext('2d'); cv.width = w * dpr; cv.height = hh * dpr; const k = Math.min(cv.width, cv.height) * 0.98; c.imageSmoothingQuality = 'high'; c.drawImage(j.im, (d.n % j.cols) * j.th, Math.floor(d.n / j.cols) * j.th, j.th, j.th, (cv.width - k) / 2, (cv.height - k) / 2, k, k);
}
function setGame(g) { libGame = g; libCat = 'All'; try { localStorage.setItem('gds.libgame', g); } catch (e) {} if (browse) closeBrowse(); drawGameBar(); renderLibrary(); if (ed3 && in3d()) ed3.drawLeft(); }
const gameOpts = () => [['', 'Main library']].concat(GLIBS.map(g => [g[0], g[1] + ' (' + g[2] + ')']));

/* the picker over the 2D Library, and what a toy is placed as */
const gameBar = h('div', { id: 'gameBar' });
function drawGameBar() {
  gameBar.textContent = ''; gameBar.appendChild(h('label', { class: 'gl' }, h('span', { text: 'Library' }), selIn('libGame', libGame, gameOpts(), setGame), h('button', { class: 'chip', type: 'button', text: 'See games', title: 'Every game with pictures', onclick: gamesDialog })));
  if (libGame) gameBar.appendChild(h('div', { class: 'gas', role: 'group', 'aria-label': 'Place it as' }, h('span', { text: 'Place as' }), ...Object.keys(AS2).map(k => h('button', { class: 'chip' + (libAs === k ? ' on' : ''), type: 'button', text: AS2[k], onclick: function () { libAs = k; for (const a of Object.values(project.assets)) if (a.toy && armed === 'img:' + a.id) a.role = k; drawGameBar(); } }))));
}
libTop.insertBefore(gameBar, libTop.firstChild);
const toyHit = (d, w) => { const t = (d.name + ' ' + d.cat + ' ' + d.kind).toLowerCase(); return w.every(x => t.indexOf(x) >= 0); };
function renderGame() {
  const box = $('libCats'), gridEl = $('libGrid'), g = libGame, info = GLIBS.find(x => x[0] === g); $('libSearch').placeholder = 'Search ' + info[2] + ' from ' + info[1]; const j = PACK.get(g);
  if (!j || j.then) { box.textContent = ''; gridEl.textContent = ''; gridEl.appendChild(h('p', { class: 'note', style: 'grid-column:1/-1', text: 'Opening ' + info[1] + '…' })); loadPack(g).then(function () { if (libGame === g) renderLibrary(); }, function (e) { gridEl.textContent = ''; try { packFail(e); } catch (x) {} setGame(''); }); return; }
  if (libCat !== 'All' && j.groups.indexOf(libCat) < 0) libCat = 'All'; box.textContent = ''; for (const c of ['All'].concat(j.groups)) box.appendChild(h('button', { class: 'chip' + (c === libCat ? ' on' : ''), type: 'button', text: c, onclick: function () { libCat = c; renderLibrary(); } })); gridEl.textContent = '';
  const w = $('libSearch').value.trim().toLowerCase().split(/\s+/).filter(Boolean), L = j.list.filter(d => (libCat === 'All' || d.cat === libCat) && toyHit(d, w)); if (libSee) libSee.disconnect();
  const see = libSee = new IntersectionObserver(function (E) { for (const e of E) if (e.isIntersecting) { see.unobserve(e.target); toyTile(e.target.firstChild, TOY.get(e.target.dataset.a), 64, 48); } }, { root: gridEl, rootMargin: '400px' }); let last = '';
  for (const d of L) { if (libCat === 'All' && !w.length && d.cat !== last) { last = d.cat; gridEl.appendChild(h('div', { class: 'cathead', text: d.cat })); } const b = h('button', { class: 'tile' + (tool === 'draw' && armed === 'img:' + toyKey(d) ? ' on' : ''), type: 'button', 'data-a': d.id, title: d.name + (d.kind ? ', ' + d.kind : '') + (d.about ? '. ' + d.about : ''), onclick: function () { armToy(d.id).then(renderLibrary, function () {}); } }, h('canvas', { style: 'width:64px;height:48px' }), h('span', { text: d.name })); gridEl.appendChild(b); see.observe(b); }
  if (!L.length) gridEl.appendChild(h('p', { class: 'note', style: 'grid-column:1/-1', text: 'Nothing matches that search.' }));
}
drawGameBar();

/* the same libraries for 3D levels */
const SOFT3 = ['coin', 'powerup', 'life', 'key', 'goal', 'ladder', 'checkpoint'];              // things you touch or walk through
async function toy3(d) {                             // the toy as a model of this game
  if (!d.len[2]) { const c = await cutOut(await toy2(d, 'none')); if (!c) throw new Error('nothing to show'); return c.id; }   // a picture with no model stands up as a cut-out
  const P = ed3.P, id = 'toy-' + toyKey(d); let r = (P.toys || []).find(t => t.id === id); if (!r) { const p = await toyParts(d).catch(packFail); r = { id: id, name: d.name, from: d.game, tall: d.tall, j: p.head.j, d: await b64of(p.mesh) }; if (p.head.rig) r.rig = p.head.rig; if (d.prop) { r.prop = 1; const b = copyOf(JOB3[d.job] || []); if (b.length) r.b = b; if (SOFT3.indexOf(d.job) >= 0 || p.head.soft) r.soft = 1; } (P.toys || (P.toys = [])).push(r); } GDS3.toy(r); return id;
}
function games3(el, pick, note, act) {               // act: { place(id), swap(id, name), P }
  const head = pick('Library', libGame, gameOpts(), setGame); if (!libGame) return [head]; const j = PACK.get(libGame), info = GLIBS.find(x => x[0] === libGame), g = libGame;
  if (!j || j.then) { loadPack(g).then(function () { ed3.drawLeft(); }, function (e) { try { packFail(e); } catch (x) {} setGame(''); }); return [head, note('Opening ' + info[1] + '…')]; }
  const as = el('div', { class: 'gas', role: 'group' }, el('span', { textContent: 'Place as' }), ...Object.keys(AS2).map(k => el('button', { class: 'chip' + (libAs === k ? ' on' : ''), textContent: AS2[k], on: { click: function () { libAs = k; drawGameBar(); ed3.drawLeft(); } } })));
  const s = el('input', { type: 'search', id: 'libSearch3', placeholder: 'Search ' + info[2] + ' from ' + info[1], 'aria-label': 'Search ' + info[1], on: { input: function (e) { act.q(e.target.value); } } }); s.value = act.text;
  const w = act.text.toLowerCase().split(/\s+/).filter(Boolean), cat = j.groups.indexOf(libCat) >= 0 ? libCat : 'All', grp = pick('Show', cat, [['All', 'Everything']].concat(j.groups.map(q => [q, q + ' (' + j.list.filter(d => d.cat === q).length + ')'])), function (v) { libCat = v; ed3.drawLeft(); });
  const L = j.list.filter(d => (cat === 'All' || d.cat === cat) && toyHit(d, w)), box = el('div', { class: 'lib toys' }); if (seeP) seeP.disconnect(); seeP = new IntersectionObserver(function (E) { for (const e of E) if (e.isIntersecting) { seeP.unobserve(e.target); toyTile(e.target.firstElementChild, TOY.get(e.target.dataset.p), 80, 60); } }, { rootMargin: '300px' });
  for (const d of L) { const b = el('button', { 'data-p': d.id, title: d.name + (d.kind ? ', ' + d.kind : '') + (d.about ? '. ' + d.about : ''), on: { click: function () { toy3(d).then(function (id) { act.place(id, d.prop ? 'prop' : libAs, d.name); }, function () {}); } } }, el('canvas'), el('span', { textContent: d.name })); box.append(b); seeP.observe(b); }
  return [head, as, s, grp, L.length ? box : note('Nothing matches that search.')];
}
const toGame = id => { setGame(id); if (in3d()) ed3.setTab('add'); else { showTab('lib'); $('left').classList.add('open'); if (id) openBrowse('All'); } };
function gamesDialog() {                                  // every game with a small strip of what is in it
  const box = h('div', { class: 'games9' }), q = h('input', { type: 'search', placeholder: 'Find a game, or a thing such as tractor', 'aria-label': 'Find a game or a thing' }), C = 6; let names = null;
  const draw = function () {
    const w = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean); box.textContent = ''; let n = 0;
    GLIBS.forEach((g, i) => { const t = g[1].toLowerCase(), by = w.length && !w.every(x => t.indexOf(x) >= 0), hit = by && names ? names[g[0]].split('|').filter(k => w.every(x => k.toLowerCase().indexOf(x) >= 0)) : []; if (by && !hit.length) return; n++;
      const pic = h('i', { style: 'background-image:url(packs/covers.webp);background-size:' + C * 100 + '% auto;background-position:' + (i % C) * (100 / (C - 1)) + '% ' + (GLIBS.length > C ? Math.floor(i / C) * (100 / (Math.ceil(GLIBS.length / C) - 1)) : 0) + '%' });
      box.appendChild(h('button', { type: 'button', class: libGame === g[0] ? 'on' : '', onclick: () => { closeDialog(); toGame(g[0]); } }, pic, h('b', { text: g[1] }), h('small', { text: hit.length ? hit.length + ' found: ' + hit.slice(0, 3).join(', ') : g[2] + ' pieces' }))); });
    if (!n) box.appendChild(h('p', { class: 'note', text: 'Nothing like that in your games.' }));
  };
  q.addEventListener('input', function () { if (!names) gameNames().then(j => { names = j; draw(); }, () => {}); draw(); }); draw();
  dialog('Your games', [h('p', { text: GLIBS.length + ' games, each with its own library of ' + GLIBS.reduce((a, g) => a + g[2], 0).toLocaleString('en-US') + ' pieces in all. Everything works in 2D and nearly everything in 3D.' }), q, box], [['Main library', () => toGame('')], ['Close']]); setTimeout(() => q.focus(), 30);
}
let names9 = null; const gameNames = () => names9 || (names9 = fetch('packs/names.json').then(r => { if (!r.ok) throw new Error('no names'); return r.json(); }).catch(e => { names9 = null; throw e; }));
const fromGames = () => ['Pieces from your games…', gamesDialog, String(GLIBS.length)];
/* the step for it in every guided demo */
const toysIn = s => s.objects.some(o => o.a && (project.assets[o.a.slice(4)] || {}).toy);
function gameSteps2(hero) {
  const L = [{ t: 'Characters from your games', say: 'The list at the top of the Library switches it to one of your games. Each game keeps to its own library. Pick Seamrippers: ' + GLIBS.find(g => g[0] === 'seam')[2] + ' riders, all sewn and ready to move.', enter: function () { setGame(''); open9('lib'); }, at: () => el9('#libGame'), done: () => libGame === 'seam', auto: () => { setGame('seam'); }, after: hero ? null : () => setGame('') }];
  if (hero) L.push({ t: 'Make one of them the hero', say: 'With "Hero" picked, press any rider. It takes over from the hero that is there and keeps its moves. "Enemy" and "Friend" put a new one on the stage.', enter: function () { libAs = 'player'; $('libSearch').value = ''; libCat = 'All'; drawGameBar(); renderLibrary(); }, at: () => el9('#libGrid .tile[data-a="toy:seam/biscuit"]') || el9('#libGrid'), done: () => toysIn(S()), auto: () => { loadPack('seam').then(() => armToy('toy:seam/biscuit')); }, after: () => setGame('') }, { t: 'Things from your games', say: 'Some games bring their things too. Pick Hollow Woods at the top, press its crate, then click the stage near the hero. A thing keeps its job: a crate can be pushed, a lever switches, a lantern is a checkpoint.', enter: function () { setGame('hollow'); open9('lib'); $('libSearch').value = 'crate'; libCat = 'All'; renderLibrary(); }, at: () => (armed && armed.indexOf('img:hollow') === 0 ? el9('#stage') : el9('#libGrid .tile[data-a="toy:hollow/r_crate"]')) || el9('#libGrid'), done: () => S().objects.some(o => (project.assets[(o.a || '').slice(4)] || { toy: '' }).toy === 'hollow/r_crate'), auto: function () { loadPack('hollow').then(function () { return toy2(TOY.get('toy:hollow/r_crate')); }).then(function (a) { const p = S().objects.find(o => o.role === 'player'), d = TOY.get('toy:hollow/r_crate'), o = G.makeObject(a, p.x + 260, p.y + p.h / 2 - d.h / 2); o.a = a; o.color = o.color2 = '#ffffff'; o.w = d.w; o.h = d.h; o.role = 'crate'; S().objects.push(o); sel = new Set([o.id]); commit(); refreshAll(); }); }, after: function () { $('libSearch').value = ''; setGame(''); setTool('select'); } });
  return L;
}
function gameSteps3(X) {
  const me = () => ed3.P.objects.find(o => (o.b || []).some(b => b.t === 'player' || (b.t === 'kart' || b.t === 'brawler') && b.who === 'p1')), is = () => { const o = me(); return !!o && (o.asset.indexOf('toy-') === 0 || (o.b || []).some(b => String(b.driver || '').indexOf('toy-') === 0)); }, o0 = X.me, r = o0 && GDS3.ASSETS[o0.asset], can = r && (r.rig === 'human' || (o0.b || []).some(b => b.t === 'kart'));
  const L = [{ t: 'Characters from your games', say: 'The first list in the Library switches it to one of your games. Pick Seamrippers. The same riders are here as 3D models.', enter: function () { setGame(''); ed3.setTab('add'); }, at: () => el9('#lbody3 .field select') || el9('#lbody3 select'), done: () => libGame === 'seam', auto: () => setGame('seam'), after: can ? null : () => setGame('') }];
  if (can) L.push({ t: 'Make one of them the hero', say: 'With "Hero" picked, press any rider. In a kart game the rider takes the wheel.', enter: function () { libAs = 'player'; ed3.setTab('add'); }, at: () => el9('#lbody3 .toys button[data-p="toy:seam/biscuit"]') || el9('#lbody3 .toys'), done: is, auto: () => { loadPack('seam').then(() => { ed3.drawLeft(); const b = document.querySelector('#lbody3 .toys button[data-p="toy:seam/biscuit"]'); if (b) b.click(); }); }, after: () => setGame('') });
  return L;
}
