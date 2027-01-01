/* =====================================================================
   START. If the page is republished while open, the work in hand comes back.
   ===================================================================== */
function start(data) {
  let fresh = false;
  if (data && data.project && Array.isArray(data.project.scenes)) {
    const raw = data.project;
    if (data.assetsFrom === 'saved') { const sv = loadSaved(); if (sv) raw.assets = sv.assets; }   // pictures were left in browser storage
    project = G.normProject(raw);
  } else project = loadSaved();
  if (!project) { project = demoProject('platformer'); fresh = true; }
  setProject(project, true);
  if (data && typeof data.sceneIx === 'number') sceneIx = clamp(data.sceneIx | 0, 0, project.scenes.length - 1);
  back3(); refreshAll(); findClips();
  requestAnimationFrame(function () { frameStart(); loop(); });
  let ask = null; try { ask = localStorage.getItem('gds.ask'); } catch (e) {}
  if (!window.__quiet && (ask === '1' || (fresh && ask === null))) setTimeout(function () { if (!game && $('veil').hidden) kindDialog(true); }, 60);
  if (fresh) showCoach('Sample game loaded: Flag Run, three levels. Press Play to try it, then change anything. File, New game starts something else.');
  G.wantFont('code'); G.loadFont('JetBrains Mono', 'code'); G.gameFont((project.hud || {}).font).then(function () { renderLibrary(); redraw(); });
}
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(function () {
  const big = JSON.stringify(project.assets).length > 600000;      // pictures stay in browser storage; the levels travel
  return { project: big ? Object.assign({}, keepable(), { assets: {} }) : keepable(), assetsFrom: big ? 'saved' : '', sceneIx: sceneIx };
});
if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});

/* for automated checks */
window.__gds = { worldDialog: k => worldDialog(k), algoDialog: k => algoDialog(k), playAlgo: (L, o) => playAlgo(L, o), gridMap: (c, a, p) => gridMap(c, a, p), ALGOS: ALGOS, algoGrid: s => algoGrid(s), algoLevel: s => algoLevel(s), checkFiles: e => checkFiles9(e), langDialog: k => langDialog(k), gameWords: () => gameWords(), csvRead: t => csvRead(t), makerDialog: o => makerDialog(o), partsDialog: i => partsDialog(i), wordsDialog: t => wordsDialog(t), testDialog: () => testDialog(), readWish: t => readWish(t), swapPart: (s, i, q) => swapPart(s, i, q), dropPart: (s, i) => dropPart(s, i), addPart: (s, i, q) => addPart(s, i, q), clearStretch: (s, a, b) => clearStretch(s, a, b), testLevel: (s, o) => testLevel(s, o), hardMap: s => hardMap(s), levelStrip: (s, o) => levelStrip(s, o), relook: (s, k) => relook(s, k), provenLevel: (s, o) => provenLevel(s, o), smartLevel: (s, p) => smartLevel(s, p), testPlay: (s, o) => testPlay(s, o), planLevel: s => planLevel(s), PARTS9: PARTS9, THEMES: THEMES, wayOf: s => wayOf(s), screensDialog: k => screensDialog(k), speechDialog: () => speechDialog(), jumpCheck: s => jumpCheck(s), climeCheck: s => climeCheck(s), TOY: TOY, toyParts: toyParts, toy2: toy2, toy3: toy3, loadPack: loadPack, setGame: setGame, get libGame() { return libGame; }, final3: final3, importOne: importOne, midiBytes: midiBytes, rec3: rec3, tunes2: tunes2, godotBoth: godotBoth, godotEntries: godotEntries, noises2: noises2, tunes3: tunes3, noises3: noises3, clearStretch: clearStretch, take2: take2, get project() { return project; }, full: fullProject, engine3: engine3, get ed3() { return ed3; }, D3: D3, get cur3() { return cur3; }, undo: undo, redo: redo, cards3: CARDS3, addGame: addGame, game3: game3, gallery: newGameDialog, myGames: myGames, setProject3: p => setProject(game3(p)), godotEntries: godotEntries, zipStore: zipStore, sound: { get M() { return M; }, midiPlay: midiPlay, midiStop: midiStop, importOne: importOne, importFiles: importFiles, midiBytes: midiBytes, play: soundPlay, stop: soundStop, ear: ear, maker: soundMaker, refresh: refreshSound, midi: openMidi, keepClips: keepClips, findClips: findClips, keepable: keepable, commit: commit }, get sceneIx() { return sceneIx; }, get sel() { return Array.from(sel); }, view: view, templates: (function () { const t = {}; for (const d of DEMOS) t[d.id] = function () { return demoProject(d.id); }; return t; })(), demos: DEMOS.map(d => ({ id: d.id, name: d.name, kind: d.kind, n: d.n || d.L.length, lives: d.lives || 0, made: !!d.make })), demoBot: function (id, i) { return demoLevel(DEMO_BY_ID[id], i).bot; }, demoSpec: function (id, i) { return demoSpec(DEMO_BY_ID[id], i); }, demoProject: demoProject, genLevel: genLevel, buildLevel: buildLevel, checkLevel: checkLevel, THEMES: THEMES, FIELDS: FIELDS, RULES: RULES, MODES: MODES, MENUS: MENUS, startGuide: startGuide, stopGuide: stopGuide, doStep: () => doStep(), leave: () => leave9(), get guide() { return guide && { i: guide.i, n: guide.L.length, t: guide.L[guide.i].t, next: !!guide.L[guide.i].next, live: !!guide.L[guide.i].live, ok: guide.ok }; }, spot: () => { const e = guide.L[guide.i].at && guide.L[guide.i].at(); if (!e) return null; if (e.spot) return [e.x, e.y, "dot"]; const r = e.getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2, e.tagName, e.id]; }, startMode: startMode, loadMode: loadMode, guessMode: guessMode, needs: function () { const m = mode9(), t = in3d(); return m.need.map(k => [k, !!(t ? N93 : N9)[k][1](t ? ed3.P : S())]); }, pick: function (ids) { sel.clear(); for (const i of ids) sel.add(i); refreshAll(); }, setProject: setProject, toWorldScreen: toScreen, startPlay: startPlay, stopPlay: stopPlay, goScene: function (i) { sceneIx = i; sel.clear(); refreshAll(); frameStart(); } };
})();
