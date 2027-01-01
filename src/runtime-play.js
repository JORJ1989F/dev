/* =====================================================================
   THE GAME. host = element to fill. opts.standalone shows a title screen.
   ===================================================================== */
const LIGHTS = { 'sc-torch': 2, 'sc-lamp': 2, 'sc-campfire': 2, 'lv-lava': 1, 'lv-portal': 1, 'sc-neon': 1, 'sc-pumpkin': 1, 't-lavarock': 1, 'mc-laser': 1, 'sc-crystal': 1, 'sc-terminal': 1, 'sc-lighthouse': 2, 'mc-tele': 1 };
function createGame(host, projectIn, opts) {
  opts = opts || {};
  const project = normProject(projectIn);
  const settings = loadSettings();
  /* the language: the one picked in Settings, else the one of this device, else the one the game was written in */
  const LO = project.langs, LPICK = [LO.base].concat(LO.on.filter(k => k !== LO.base)), LC = new Map(); let LG = LO.base;
  function pickLang() { const dev = ((typeof navigator !== 'undefined' && (navigator.languages || [navigator.language])) || []).map(q => String(q).slice(0, 2).toLowerCase()).find(q => LPICK.indexOf(q) >= 0); LG = LPICK.indexOf(settings.lang) >= 0 ? settings.lang : dev || LO.base; LC.clear(); root.lang = LG; }
  const W9 = s => { if (LG === 'en' && LO.base === 'en' || !s) return s; s = String(s); let v = LC.get(s); if (v === undefined) { v = wordIn(LG, LG === LO.base ? null : LO.words[LG], s); if (LC.size > 2000) LC.clear(); LC.set(s, v); } return v; };
  const sayIn = n => { if (n.nodeType === 3) { const src = n.g9 && n.g9[1] === n.data ? n.g9[0] : n.data, v = W9(src); n.g9 = [src, v]; if (v !== n.data) n.data = v; } else if (n.nodeName !== 'CANVAS' && n.nodeName !== 'STYLE') for (const q of Array.from(n.childNodes)) sayIn(q); };
  if (opts.quality && opts.quality in QUALITY) settings.quality = String(opts.quality);
  if (opts.quiet) settings.sound = settings.music = false;                                   // the small games of the lessons
  const audio = makeAudio(settings, project), sfx = audio.sfx;
  injectCSS();
  const root = document.createElement('div');
  root.className = 'gds-game'; root.tabIndex = -1;
  root.style.setProperty('--acc', project.accent);
  root.innerHTML = GAME_HTML;                       // fixed markup only; names go in with textContent below
  host.appendChild(root);
  const cv = root.querySelector('canvas'); let c = cv.getContext('2d', { alpha: false });
  const $ = s => root.querySelector(s), $$ = s => Array.prototype.slice.call(root.querySelectorAll(s));
  const setT = (k, v) => $$('[data-t="' + k + '"]').forEach(n => { n.textContent = v; n.hidden = !v; });
  pickLang(); if ((LPICK.length > 1 || LG !== 'en') && typeof MutationObserver === 'function') { sayIn(root); new MutationObserver(L => { for (const m of L) if (m.type === 'characterData') { if (!(m.target.g9 && m.target.g9[1] === m.target.data)) sayIn(m.target); } else m.addedNodes.forEach(sayIn); }).observe(root, { childList: true, characterData: true, subtree: true }); }

  let state = 'boot', screen = null, prevScreen = null, destroyed = false;
  let sceneIx = 0, scene = project.scenes[0], ents = [], solids = [], plats = [], hills = [], movers = [], crates = [], switches = [], gates = [], spawners = [], player = null, noPlayer = false;
  let zones = { water: [], fan: [], floor: [], ladder: [], tele: [], field: [], camera: [] }, chanOn = {}, spawnQ = [];
  let score = 0, score0 = 0, lives = project.lives, keys = 0, coinsGot = 0, coinsTotal = 0, totalTime = 0, levelTime = 0, tLevel = 0, tGame = 0, timeLeft = 0, hits = 0;
  let camX = 0, camY = 0, lead = 0, shake = 0, freeze = 0, parts = [], shots = [], ebul = [], pops = [], hint = '', hintT = 0, banner = 0, ending = 0, endKind = '', respawn = { x: 0, y: 0 };
  let iris = 0, frozenT = 0, doubleT = 0, scrollX = 0, side = true, zoom = 1, vw = VW, vh = VH, gmul = 1, coinPop = 0;
  let raf = 0, last = 0, acc = 0, autoScale = 1, slow = 0, fpsN = 0, fpsT = 0, fps = 60;
  let uz = 1;                                        // how far the player zoomed in or out, where the level lets them
  let camShot = null, camHold = 0, camGlide = 0, camGlide0 = 1, camArea = null, camEase = 0;
  let lastPower = '', keyBag = {}, hiddenL = [], zoomT = 1, blinkL = [], chainQ = [], jumpTo = -1, combo = 0, comboT = 0, quakeT = 0, meteorT = 0, drainT = 0;
  let hudR = 190, coinChan = {}, purse = 0, floorT = 0, arriveT = 0, giftT = 0, brk0 = 0, heroJump = 0, floodE = null, arrived = [];
  const inDark = () => !!player && zones.field.some(z => z.alive && z.p.kind === 'dark' && Math.abs(player.x - z.x) <= z.hw && Math.abs(player.y - z.y) <= z.hh);
  const isDark = () => scene.dark || inDark() || (RU.dayNight > 0 && Math.floor(tLevel / RU.dayNight) % 2 === 1);
  const foeTime = () => (slowT > 0 ? 0.4 : 1) * (RU.timeStill && player.stillT > 0.08 && player.grounded ? 0.06 : 1);
  const active = e => !e.p.wire || e.p.wire === 'none' || (!!chanOn[e.p.wire] !== !!e.p.wireInv);
  const beltDir = g => (g.p.surface === 'beltR' ? 1 : -1) * (g.p.wire && g.p.wire !== 'none' && chanOn[g.p.wire] ? -1 : 1);
  let RU = {}, ruleLives = null, levelLives = 3, jumpsLeft = -1, ammo = 0, backX = 0, riseY = 1e9, hungerT = 0, kills = 0, foes0 = 0, bombs = [], slowT = 0;
  const WEAP = ['spread', 'rapid', 'pierce', 'homing', 'bounce'], WAIT = 0.35;
  const has = k => !!player && (!!player.p[k] || (player.buff && player.buff[k] > 0));
  const held = new Set(), touch = { x: 0, y: 0, jump: false, id: -1, ox: 0, oy: 0 }, pad = { x: 0, y: 0, jump: false, was: {} };
  const input = { x: 0, y: 0, jumpHeld: false };
  const cheat = { god: !!opts.god, slow: !!opts.slow, boxes: !!opts.boxes };
  const PKEY = 'gds4k.progress.' + project.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 40);
  let progress = { done: 0, best: {}, stars: {}, achs: {}, secrets: {}, foes: 0 };
  try { const j = JSON.parse(localStorage.getItem(PKEY) || 'null'); if (j && typeof j.done === 'number') progress = { done: j.done | 0, best: j.best || {}, stars: j.stars || {}, open: j.open || {}, achs: j.achs || {}, secrets: j.secrets || {}, foes: j.foes || 0 }; } catch (e) {}
  const saveProgress = () => { try { localStorage.setItem(PKEY, JSON.stringify(progress)); } catch (e) {} };

  setT('name', project.name); setT('credits', project.credits);
  setT('levels', project.scenes.length === 1 ? '1 level' : project.scenes.length + ' levels');
  $$('[data-act="quit"]').forEach(b => { b.textContent = opts.standalone ? 'Quit to title' : 'Back to editor'; });

  /* ---------- the filter of the level: on the picture, under the score and the menus ---------- */
  let fil = null, fil3 = null, hudCv = null, sty2 = null, sty3 = null; const dressed = () => !!(scene.filter || scene.style);
  function lookOf() {
    const f = scene.filter; if (!fil) { fil = document.createElement('div'); fil.className = 'gds-fil'; root.insertBefore(fil, cv.nextSibling); }
    const on = !!f && !is3, lay9 = dressed() && !is3, w = cv.clientWidth || parseFloat(cv.style.width) || 960; cv.style.filter = on ? filterUrl(f, w / VW, 'play') : ''; filterOver(on ? f : null, fil); fil.style.cssText = 'left:50%;top:50%;right:auto;bottom:auto;transform:translate(-50%,-50%);width:' + cv.style.width + ';height:' + cv.style.height;
    if (lay9 && !hudCv) { hudCv = document.createElement('canvas'); hudCv.style.pointerEvents = 'none'; fil.after(hudCv); } if (hudCv) { hudCv.hidden = !lay9; hudCv.style.width = cv.style.width; hudCv.style.height = cv.style.height; }
    if (is3 && st3 && box3) { if (!fil3) { fil3 = document.createElement('div'); fil3.className = 'gds-fil'; } const over9 = sty3 && sty3.on ? sty3.cv : st3.cv; if (fil3.previousSibling !== over9) over9.after(fil3); st3.cv.style.filter = ((f ? filterUrl(f, (box3.clientWidth || 960) / VW, 'play3') : '') + (settings.contrast ? ' contrast(1.3) saturate(1.25)' : '')).trim(); filterOver(f, fil3); }
  }
  const reach9 = () => settings.quality === '2160' || settings.quality === '1440' || settings.quality === 2160 || settings.quality === 1440 ? 2560 : 1920;
  function styleOf() {                               // the art style of a 2D level, painted over the finished picture
    if (!scene.style || is3) { if (sty2) sty2.off(); return; } if (!sty2) sty2 = wearStyle(cv); sty2.draw(scene.style, { t: tGame, x: camX * zoom / 2, y: camY * zoom / 2, max: reach9(), css: 'pointer-events:none;width:' + cv.style.width + ';height:' + cv.style.height, filter: cv.style.filter });
  }
  function styleOf3() {                              // the same in 3D, right after the frame
    if (!scene.style || !is3 || !st3) { if (sty3) sty3.off(); return; } if (!sty3) sty3 = wearStyle(st3.cv); sty3.draw(scene.style, { t: tGame, max: reach9(), css: 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none', filter: st3.cv.style.filter });
  }
  function hudLayer() {                              // with a filter on, the score has a layer of its own
    if (!dressed() || !hudCv) return drawHUD(); if (hudCv.width !== cv.width || hudCv.height !== cv.height) { hudCv.width = cv.width; hudCv.height = cv.height; } const c0 = c; c = hudCv.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, hudCv.width, hudCv.height); c.setTransform(cv.width / VW, 0, 0, cv.height / VH, 0, 0); try { if (!is3) { c.save(); c.scale(zoom, zoom); c.translate(-camX, -camY); drawSigns(); c.restore(); } drawHUD(); } finally { c = c0; }
  }

  /* ---------- 3D levels: same run, same menus, drawn by the 3D engine ---------- */
  let wx3 = null, is3 = false, g3 = null, st3 = null, box3 = null, bag3 = {}, from3 = null, had3 = {}, msg3 = '';
  const share3 = () => { const P = g3 && g3.pl; return P && P.maxHp > 0 && P.hp != null ? clamp(P.hp / P.maxHp, 0, 1) : 1; };
  function load3() {                                 // the first 3D level waits for the engine; later ones start at once
    is3 = true; ents = []; index(); player = null; side = true; RU = {}; zoom = 1; coinsTotal = coinsGot = keys = hits = 0; keyBag = {}; parts = []; pops = []; shots = []; ebul = []; bombs = []; ending = 0; shake = freeze = 0; tLevel = levelTime = timeLeft = 0; jumpTo = -1; score0 = score; acc = 0; msg3 = '';
    root.classList.add('gds-is3'); if (!box3) { box3 = document.createElement('div'); box3.className = 'gds-3d'; root.insertBefore(box3, cv.nextSibling); }
    const ix = sceneIx, ok = function (s) { if (destroyed) { s.done(); return; } st3 = s; if (is3 && sceneIx === ix) try { begin3(); } catch (e) { no(e); } }, no = function (e) { console.error(e); const m = document.createElement('p'); m.textContent = 'This 3D level could not start. ' + (/webgl|context/i.test(String(e && e.message)) ? 'This browser did not start 3D graphics (WebGL 2). Turn on hardware acceleration, or try Chrome, Edge, Firefox or Safari.' : 'The reason: ' + String(e && e.message || e).slice(0, 160)); box3.replaceChildren(m); };
    if (!st3) { const m = document.createElement('p'); m.textContent = 'Loading the 3D level…'; box3.replaceChildren(m); }
    if (st3) { try { begin3(); } catch (e) { no(e); } return; } let s; try { s = (opts.stage3 || stage3)(project); } catch (e) { return no(e); } if (s && s.then) s.then(ok, no); else ok(s);
  }
  function begin3() {
    if (g3) { g3.dispose(); g3 = null; } if (st3.cv.parentNode !== box3) box3.replaceChildren(st3.cv); size3(); lookOf();
    const p = level3(project, scene), w = st3.world, n = project.scenes.length, same = scene.d3 && scene.d3.from && from3 === scene.d3.from, pl = opts.spawn3 && p.objects.find(o => (o.b || []).some(b => b.t === 'player')); if (pl) { pl.p = opts.spawn3; opts.spawn3 = null; }
    from3 = scene.d3 && scene.d3.from; had3 = same ? Object.assign({}, bag3) : {}; w.editor = false; st3.sfx.on = !!settings.sound; w.load(p);
    g3 = new GDS3.Game(w, w.proj, box3, { sfx: st3.sfx, carry: { items: had3, score: score, hp: 0, ammo: null }, restart: function () { act('restart'); }, goto: function (i) { over3(true, '', i); }, next: sceneIx + 1 < n ? function () { over3(true, ''); } : null, shell: { pause: function () { audio.quiet(); show('pause'); }, end: function (win, text) { over3(win, text); } } });
    const P = g3.pl, full = startMax(); if (P && P.maxHp > 0 && lives < full) P.hp = Math.max(1, Math.round(P.maxHp * lives / full)); if (settings.difficulty === 'hard' && P && P.maxHp > 1 && P.maxHp <= 10) P.hp = 1;
    if (state === 'play') { g3.startMusic(); music3(); g3.hud.say(scene.name + '. ' + g3.keys().map(k => k[0] + ': ' + k[1].toLowerCase()).join(', '), 6); } else st3.world.tick(0.1, P ? P.p : { x: 0, y: 0, z: 0 });
  }
  function leave3() { is3 = false; if (wx3) { wx3.done(); wx3 = null; } if (g3) { bag3 = g3.carry().items; g3.dispose(); g3 = null; } root.classList.remove('gds-is3'); if (sty3) sty3.off(); if (st3) st3.cv.style.filter = ''; }
  function music3() { if (st3) { st3.sfx.musicOff = !settings.music; if (st3.sfx.mb) st3.sfx.vols(); } }
  function size3() { const r = root.getBoundingClientRect(), s = st3.screen, q = String(settings.quality); if (st3.res0 == null) { st3.res0 = s.res; st3.auto0 = s.auto; } s.res = q === 'auto' ? st3.res0 : ({ 720: '720p', 1080: '1080p', 1440: '1440p', 2160: '4K' })[q] || st3.res0; s.auto = q === 'auto' ? st3.auto0 : false; if (r.width > 1) s.size(r.width, r.height); }
  function over3(win, text, to) {                    // a 3D level ended: hand everything back to the run
    if (!g3 || state !== 'play') return; const full = startMax(), it = g3.items || {}, m = g3.mainItem; let got = 0; for (const k in it) got += Math.max(0, it[k] - (had3[k] || 0));
    score = Math.round(g3.score || 0) + got * 10; coinsGot = m ? it[m] || 0 : 0; coinsTotal = m && g3.mainTotal > 0 ? g3.mainTotal : 0; levelTime = g3.time || 0; totalTime += levelTime; const h = share3(); hits = h < 1 ? 1 : 0; lives = win ? clamp(Math.ceil(h * full), 1, 9) : 0; bag3 = it;
    jumpTo = to >= 0 && to < project.scenes.length && to !== sceneIx ? to : -1; endKind = !win ? 'over' : jumpTo < 0 && sceneIx >= project.scenes.length - 1 ? 'won' : 'done'; msg3 = text || ''; st3.sfx.stop(); finish(); msg3 = '';
  }
  function frame3(dt) {
    if (!g3) return; if (state === 'play') { if (cheat.slow) dt *= 0.35; g3.tick(dt); if (cheat.god && g3 && g3.pl && g3.pl.maxHp) g3.pl.hp = g3.pl.maxHp; } else st3.world.tick(dt, g3.pl ? g3.pl.p : { x: 0, y: 0, z: 0 });
    if (g3 && box3) { if (settings.effects && scene.weather !== 'none') { if (!wx3) wx3 = weather3(box3, st3.world); wx3.draw(scene.weather, scene.wx, tGame, st3.cv.style.filter); } else if (wx3) wx3.hide(); }
    if (g3) { st3.screen.render(dt); styleOf3(); st3.screen.pace(dt * 1000); }
  }

  /* ---------- entities ---------- */
  function makeEnt(o) {
    const def = CAT_BY_ID[o.a] || {}, role = o.role || 'none';
    const e = { o: o, role: role, x: o.x, y: o.y, bx: o.x, by: o.y, px: o.x, py: o.y, w: o.w, h: o.h, vx: 0, vy: 0, alive: true, dir: o.flip ? -1 : 1, grounded: false, ground: null, mdx: 0, mdy: 0, dying: 0, mt: 0, s: {} };
    e.p = Object.assign({}, ROLES[role] && ROLES[role].p, def.role === role ? def.p : null, o.p);
    e.m = o.m && o.m.type && o.m.type !== 'none' ? o.m : null;
    const hb = hitboxOf(o); e.hw = hb.hw; e.hh = hb.hh; e.hoy = hb.hoy;
    if (role === 'enemy') { e.hp = e.hp0 = Math.round(clamp(+e.p.hp || 1, 1, 50)); e.cool = clamp(+e.p.rate || 2.2, 0.4, 30); e.wait = 0.6; e.st = 0; e.tm = 0; }
    if (role === 'spawner') { e.cool = clamp(+e.p.every || 5, 1, 120); e.kids = []; }
    if (role === 'solid' || role === 'platform') e.p.surface = e.p.surface || 'normal';
    if (role === 'hill') { e.hs = hillLine(e.p, e.w, e.h); e.p.surface = e.p.surface || 'normal'; }
    if (e.p.hidden && (role === 'solid' || role === 'breakable')) e.hid2 = true;
    return e;
  }
  const ovl = (a, b) => a.x - a.hw < b.x + b.hw && a.x + a.hw > b.x - b.hw && a.y + a.hoy - a.hh < b.y + b.hoy + b.hh && a.y + a.hoy + a.hh > b.y + b.hoy - b.hh;
  const blocks = s => s.alive && !s.open && !(s.gone > 0) && !s.hid2 && !(s.p.deep && tool('fins'));
  const zoneAt = (list, e) => { for (const z of list) if (z.alive && e.x > z.x - z.hw && e.x < z.x + z.hw && e.y + e.hoy > z.y + z.hoy - z.hh && e.y + e.hoy < z.y + z.hoy + z.hh) return z; return null; };

  function index() {
    const by = r => ents.filter(e => e.role === r);
    solids = ents.filter(e => e.role === 'solid' || e.role === 'door' || e.role === 'gate' || e.role === 'crumble' || e.role === 'breakable' || e.role === 'crate' || e.role === 'valve');
    plats = ents.filter(e => e.role === 'platform' || e.role === 'ladder');
    hills = by('hill'); movers = ents.filter(e => e.m); crates = by('crate'); switches = by('switch'); gates = by('gate'); spawners = by('spawner');
    zones = { water: by('water'), fan: by('fan'), floor: by('floor'), ladder: by('ladder'), tele: by('teleport'), field: by('field'), camera: by('camera') };
    hiddenL = ents.filter(e => e.hid2);
    blinkL = ents.filter(e => (e.role === 'solid' || e.role === 'platform') && +e.p.on > 0 && +e.p.off > 0);
  }
  function readyHero(h) {
    Object.assign(h, { facing: h.o.flip ? -1 : 1, sinceGround: 9, sincePress: 9, jumping: false, airJumps: 0, airDash: true, inv: 0, kb: 0, cool: 0, walk: 0, aimA: h.p.car && h.p.startAngle ? +h.p.startAngle * Math.PI / 180 : h.o.flip ? Math.PI : 0, gone: false,
      climb: false, dashT: 0, dashCd: 0, dashDir: 1, wantDash: false, wallT: 0, wallSide: 0, wjLock: 0, sliding: false, pounding: false, inWater: false, swimCd: 0, tpCool: 0, combo: 0, trail: [],
      shield: false, speedT: 0, magnetT: 0, starT: 0, featherT: 0, blasterT: 0, jetT: 0, swordT: 0, dust: 0, buff: {}, airDashN: 1, hoverLeft: 0, chargeT: 0, armorLeft: Math.max(0, Math.round(+h.p.armor || 0)), bonusJumps: 0, regenT: 0, dashV: false, hh0: h.hh, hoy0: h.hoy, low: false, hist: [], histT: 0, zip: null, hang: null, hangCd: 0, echoT: 0, digT: 0, backT2: 0, cloudsLeft: 0, dropT: 0, dropS: null, grabT: 0, sz: 1, hw0: h.hw, w0: h.w, h0: h.h, useWas: false, runT: 0, stillT: 0, buddyT: 0, usedChance: false, usedChute: false, safeX: h.x, safeY: h.y });
  }
  function loadLevel(ix) {
    sceneIx = clamp(ix | 0, 0, project.scenes.length - 1);
    scene = project.scenes[sceneIx];
    if (is3) leave3(); lookOf(); if (scene.kind === '3d') return load3();
    side = scene.gravity !== false; uz = 1; zoom = scene.zoom || 1; vw = VW / zoom; vh = VH / zoom; gmul = scene.gravityMul || 1; RU = scene.rules || {};
    ents = scene.objects.map(o => makeEnt(JSON.parse(JSON.stringify(o))));   // copies: play never edits the project
    player = ents.find(e => e.role === 'player') || null;
    noPlayer = !player;
    if (!player) { player = makeEnt({ a: 'sh-rect', x: vw / 2, y: scene.h - vh / 2, w: 40, h: 40, role: 'player', color: '#ffffff', color2: '#ffffff' }); player.ghost = true; }
    mateMode = RU.heroes === 'swap' || RU.heroes === 'two' ? RU.heroes : twoOn ? 'two' : ''; mates = [];
    if (mateMode && !noPlayer) { for (const e of ents) if (e.role === 'player' && e !== player) mates.push(e); if (mateMode === 'two') mates = mates.slice(0, 1); if (!mates.length) { const k = makeEnt(JSON.parse(JSON.stringify(player.o))); k.x = k.px = k.bx = player.x - 110; k.y = k.py = k.by = player.y; k.tint2 = true; ents.push(k); mates.push(k); } }
    for (const e of ents) if (e.role === 'player' && e !== player && mates.indexOf(e) < 0) e.role = 'none';
    if (opts.spawn && sceneIx === (opts.startScene || 0)) { player.x = player.bx = opts.spawn.x; player.y = player.by = opts.spawn.y; }
    index();
    coinsTotal = ents.filter(e => e.role === 'coin').length; coinsGot = 0; keys = 0; hits = 0; keyBag = {}; zoomT = zoom; chainQ = []; jumpTo = -1; combo = 0; comboT = 0; quakeT = 0; meteorT = 0; drainT = 0;
    if (RU.startKeys > 0) { keys = clamp(Math.round(RU.startKeys), 0, 9); keyBag[''] = keys; }
    if (ruleLives != null) { lives = ruleLives; ruleLives = null; }
    if (RU.oneHit || RU.hearts > 0) { ruleLives = lives; lives = RU.oneHit ? 1 : clamp(Math.round(RU.hearts), 1, 9); }
    for (const c of project.counters) if (c.level || count[c.id] == null) count[c.id] = c.start; count0 = Object.assign({}, count); talkNow = null;
    levelLives = lives; jumpsLeft = RU.jumpLimit > 0 ? Math.round(RU.jumpLimit) : -1; ammo = RU.ammo > 0 ? Math.round(RU.ammo) : 0; backX = 0; riseY = scene.h + 260; hungerT = 0; kills = 0; bombs = []; slowT = 0;
    foes0 = ents.filter(e => e.role === 'enemy').length;
    for (const q of mates.concat([player])) readyHero(q); kitStart();
    for (const q of mates) if (RU.startShield) q.shield = true;
    if (RU.startShield) player.shield = true;
    coinChan = {}; purse = 0; floorT = 0; arriveT = 0; giftT = 0; heroJump = 0; arrived = []; brk0 = ents.filter(e => e.role === 'breakable').length; floodE = null;
    if (RU.flood > 0 && side) { floodE = makeEnt(makeObject('lv-water', scene.w / 2, scene.h + 80, { w: scene.w + 800, h: 160 })); floodE.top = scene.h; ents.push(floodE); index(); }
    respawn = { x: player.x, y: player.y };
    tLevel = 0; levelTime = 0; parts = []; shots = []; ebul = []; pops = []; spawnQ = []; hint = ''; hintT = 0; ending = 0; shake = 0; freeze = 0; lead = 0; acc = 0; chanOn = {}; frozenT = 0; doubleT = 0;
    timeLeft = scene.timeLimit || 0; scrollX = 0; iris = 1; score0 = score; banner = 2.6; camArea = null; camEase = 0;
    camShot = zones.camera.find(z => z.p.shot === 'start') || null; if (camShot) { camHold = clamp(camShot.p.hold == null ? 1 : +camShot.p.hold, 0, 20); camGlide = camGlide0 = clamp(+camShot.p.glide || 1.5, 0.1, 20); if (opts.spawn) camShot = null; }
    if (zones.camera.length) { zoom = zoomT = camZoom(); vw = VW / zoom; vh = VH / zoom; }
    if (noPlayer) say('This level has no Player. Add a hero from the Library.', 6);
    updateCamera(0, true);
    $('.gds-tb[data-b="fire"]').hidden = !(player.p.shoot || player.p.sword || player.p.bomb || player.p.kit);
    $('.gds-tb[data-b="dash"]').hidden = !(player.p.dash || player.p.blink || player.p.sprint || player.p.recall || player.p.grapple || player.p.kit); $('.gds-tb[data-b="dash"]').textContent = player.p.kit ? 'TOOL' : 'DASH'; $('.gds-tb[data-b="next"]').hidden = !player.p.kit;
    $('.gds-tb[data-b="jump"]').hidden = !side;
  }
  function say(text, secs) { hint = text; hintT = secs || 2.4; }
  function burst(x, y, col, n, speed, grav) {
    if (!settings.effects && n > 4) n = Math.ceil(n / 3);
    for (let i = 0; i < n; i++) { const a = Math.random() * TAU, v = (speed || 700) * (0.3 + Math.random() * 0.7); parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 200, life: 0.5 + Math.random() * 0.3, max: 0.8, col: col, size: 10 + Math.random() * 14, g: grav == null ? 2400 : grav }); }
    if (parts.length > 500) parts.splice(0, parts.length - 500);
  }
  function pop(x, y, text, col) { pops.push({ x: x, y: y, text: text, col: col || '#ffffff', life: 1 }); if (pops.length > 30) pops.shift(); }
  /* ---------- your own counters, and the pieces that wait for them ---------- */
  let count = {}, count0 = {}, mates = [], mateMode = '', twoOn = false, quest = {}, talkNow = null, swapT = 0, toasts = [];
  function counterOf(id) { return project.counters.find(c => c.id === id) || null; }
  /* ---------- tools: a hero with "Finds tools and keeps them" carries them from level to level ---------- */
  let kit = {}, kitSel = '', kitShow = '', kitSaid = '', kitShowT = 0, moreHearts = 0, lampT = 0;
  const kitOn = () => !!player && !!player.p.kit, tool = k => kitOn() && kit[k] > 0;
  function kitReset() { kit = {}; kitSel = ''; kitShow = ''; kitShowT = 0; moreHearts = 0; }
  function kitStart() {                              // what the hero of this level starts with, on top of what he already has
    if (!kitOn()) return; const l = String(player.p.tools || '').split(','); for (const k of l) if (TOOLS[k] && !(kit[k] > 0)) { kit[k] = 1; kitFill(k); } if (!kitSel || !tool(kitSel)) kitNext(1);
  }
  function kitFill(k) { if (k === 'bow') kit.arrows = Math.max(kit.arrows || 0, 15); if (k === 'bombs') kit.shells = Math.max(kit.shells || 0, 6); }
  function kitNext(d) { const l = TOOLKEYS.filter(k => TOOLS[k].use && tool(k)); if (!l.length) { kitSel = ''; return; } const i = l.indexOf(kitSel); kitSel = l[(i + d + l.length * 2) % l.length]; if (i >= 0 && l.length > 1) sfx('switch'); }
  function topHearts() { return Math.min(12, Math.max(1, startMax()) + moreHearts); }
  function kitGive(k, e) {                           // true when it was a tool or something for the bag
    if (k === 'arrows') { kit.arrows = Math.min(99, (kit.arrows || 0) + 5); pop(e.x, e.y - e.hh - 40, '+5 arrows', '#ffe08a'); sfx('coin'); return true; }
    if (k === 'shells') { kit.shells = Math.min(99, (kit.shells || 0) + 3); pop(e.x, e.y - e.hh - 40, '+3 bombs', '#ffb13b'); sfx('coin'); return true; }
    if (k === 'vessel') { moreHearts++; lives = topHearts(); kitShow = 'vessel'; kitShowT = 1.7; player.vx = player.vy = 0; kitSaid = k; sfx('life'); return true; }
    if (!TOOLS[k]) return false;
    kit[k] = 1; kitFill(k); if (TOOLS[k].use) kitSel = k; kitShow = k; kitShowT = 1.7; player.vx = player.vy = 0; kitSaid = k; sfx('power'); return true;
  }
  function useTool() {                               // the second button
    const p = player; if (!kitOn() || !kitSel || p.cool > 0 || state !== 'play' || ending || p.gone || kitShowT > 0) return;
    const a = side ? (p.facing > 0 ? 0 : Math.PI) : p.aimA, x = p.x + Math.cos(a) * 110, y = p.y + Math.sin(a) * 110;
    if (kitSel === 'bow') { if (!(kit.arrows > 0)) { p.cool = 0.3; sfx('tick'); pop(p.x, p.y - 120, 'No arrows', '#ffffff'); return; } kit.arrows--; p.cool = 0.36; p.p.shotLook = 'arrow'; volley(a, 1); sfx('shoot'); }
    else if (kitSel === 'bombs') { if (!(kit.shells > 0)) { p.cool = 0.3; sfx('tick'); pop(p.x, p.y - 120, 'No bombs', '#ffffff'); return; } kit.shells--; p.cool = 0.5; bombs.push({ x: p.x + Math.cos(a) * 70, y: p.y + Math.sin(a) * 70 + p.hoy, t: 1.2 }); sfx('tick'); }
    else if (kitSel === 'lamp') {
      p.cool = 0.42; lampT = 0.25; sfx('dash'); for (let i = 0; i < 9; i++) parts.push({ x: p.x + Math.cos(a) * 60, y: p.y + Math.sin(a) * 60, vx: Math.cos(a) * (200 + i * 50) + (i - 4) * 26, vy: Math.sin(a) * (200 + i * 50) - 60 + (i % 3) * 40, life: 0.34, max: 0.34, col: i % 2 ? '#ffb347' : '#ffe08a', size: 30, g: -300 });
      for (const e of ents) { if (!e.alive || Math.abs(e.x - x) > e.hw + 100 || Math.abs(e.y + e.hoy - y) > e.hh + 100) continue; if (e.role === 'switch' && e.p.mode === 'lit' && !e.lit) { e.lit = true; sfx('power'); burst(e.x, e.y - e.h * 0.3, '#ffb347', 12, 500); } else if (e.role === 'enemy' && !(e.dying > 0)) hitEnemy(e, 1); else if (e.role === 'breakable' && e.p.by === 'fire') breakBlock(e, true); }
    }
  }
  function comeBack() {                              // an adventure goes on from the last lamp post: what was found, opened and beaten stays that way
    const p = player; p.gone = false; ending = 0; endKind = ''; lives = topHearts(); p.x = respawn.x; p.y = respawn.y; p.vx = p.vy = 0; p.px = p.x; p.py = p.y; p.inv = 2; p.kb = 0; shots = []; ebul = []; bombs = []; iris = 0.7; updateCamera(0, true);
  }
  function luckDrop(x, y) {                              // what may lie under a bush: a coin, a heart, arrows or bombs
    const n = Math.random(), k = n < 0.3 ? '' : n < 0.62 ? 'it-coin' : n < 0.78 ? (lives < topHearts() ? 'it-heart' : 'it-coin') : n < 0.9 ? (tool('bow') ? 'ad-arrows' : 'it-coin') : tool('bombs') ? 'ad-shells' : '';
    if (!k) return; const e = makeEnt(makeObject(k, x, y)); e.hop = 0.4; spawnQ.push(e); if (k === 'it-coin') coinsTotal++;
  }
  function countReset() { kitReset(); count = {}; for (const c of project.counters) count[c.id] = c.start; quest = {}; }
  function addCount(id, n, x, y) {
    const c = counterOf(id); if (!c) return; count[id] = (count[id] || 0) + n;
    if (x != null && c.show) pop(x, y - 90, (n < 0 ? '' : '+') + n + ' ' + c.name, '#bfe8ff');
    if (c.goal > 0 && count[id] === c.goal) { say(c.name + ': ' + c.goal + ' of ' + c.goal, 3); sfx('power'); }
    questCheck(); storyEvent('count', id, count[id]);
  }
  function enough(id, op, n) { const v = count[id] || 0; return op === 'below' ? v < n : v >= n; }
  function tally(e) { if (!e.p.count || e.p.count === 'none' || (e.tallied && !e.p.countAgain)) return; e.tallied = true; addCount(e.p.count, Math.round(+e.p.countBy || 1), e.x, e.y); }
  function questCheck() {
    for (const q of project.quests) { const st = quest[q.id]; if (!(q.auto || st === 1) || st === 2 || !q.count || !enough(q.count, 'least', q.n)) continue; quest[q.id] = 2; sfx('win'); storyNote('Quest done', q.name); if (q.score) addScore(q.score, player.x, player.y - 160); if (q.gives !== 'none') give(q.gives, player); storyEvent('quest', q.id, 1); }
  }
  function startQuest(id) { const q = project.quests.find(k => k.id === id); if (!q || quest[id]) return; quest[id] = 1; storyNote('New quest', q.name); sfx('power'); questCheck(); }
  function addScore(n, x, y) { n = Math.round(n * (doubleT > 0 ? 2 : 1)); if (!n) return; score += n; if (x != null) pop(x, y, '+' + n, doubleT > 0 ? '#e85fd0' : '#ffe08a'); }

  /* ---------- movement and collision (upright boxes; rotation is for looks only) ---------- */
  function pushCrate(cr, dx, dy, by) {
    if (cr.p.heavy && !tool('glove')) { if (hintT <= 0) say('Too heavy to push. There must be a way.'); return false; }
    const ox = cr.x, oy = cr.y;
    if (dx) cr.x += dx > 0 ? (by.x + by.hw) - (cr.x - cr.hw) + 0.02 : (by.x - by.hw) - (cr.x + cr.hw) - 0.02;
    if (dy) cr.y += dy > 0 ? (by.y + by.hoy + by.hh) - (cr.y - cr.hh) + 0.02 : (by.y + by.hoy - by.hh) - (cr.y + cr.hh) - 0.02;
    let ok = cr.x - cr.hw >= 0 && cr.x + cr.hw <= scene.w && (side || (cr.y - cr.hh >= 0 && cr.y + cr.hh <= scene.h));
    if (ok) for (const s of solids) if (s !== cr && blocks(s) && ovl(cr, s)) { ok = false; break; }
    if (ok) for (const e of ents) if (e.alive && e.role === 'enemy' && ovl(cr, e)) { ok = false; break; }
    if (!ok) { cr.x = ox; cr.y = oy; return false; }
    by.pushing = 0.12; if (cr.p.slide) { cr.svx = dx ? Math.sign(dx) * 700 : 0; cr.svy = dy ? Math.sign(dy) * 700 : 0; } return true;
  }
  const near = (x, hw) => solids, nearPlats = (x, hw) => plats, live = () => ents;   // the ground close to x, and what can change by itself. The Godot version keeps shorter lists of both.
  /* the height of sloped ground at x */
  function hillTop(s, x) { const n = s.hs.length - 1, u = clamp((x - s.x + s.hw) / (2 * s.hw), 0, 1) * n, i = Math.min(Math.floor(u), n - 1); return s.y - s.hh + s.hs[i] + (s.hs[i + 1] - s.hs[i]) * (u - i); }
  const inHill = (s, x, y) => s.alive && x > s.x - s.hw && x < s.x + s.hw && y < s.y + s.hh && y > hillTop(s, x);
  function moveX(e, dx, canPush) {
    e.hitS = null;
    if (!dx) return 0;
    const wasIn = e.x; e.x += dx; let hit = 0;
    for (const s of near(e.x, e.hw)) {
      if (s === e || !blocks(s) || !ovl(e, s) || (s.p.foeWall && e.role !== 'enemy')) continue;
      if (s.role === 'valve') { const pass = s.dir > 0 ? dx > 0 : dx < 0; if (pass || Math.abs(wasIn - s.x) < s.hw + e.hw - 2) continue; }
      if (canPush && s.role === 'crate' && pushCrate(s, dx, 0, e)) continue;
      e.x = dx > 0 ? s.x - s.hw - e.hw - 0.01 : s.x + s.hw + e.hw + 0.01; hit = dx > 0 ? 1 : -1; e.hitS = s;
    }
    for (const s of hills) {                         // slopes are walked over; a cliff or the end of the ground is a wall
      if (!s.alive || e.x + e.hw <= s.x - s.hw || e.x - e.hw >= s.x + s.hw || e.y + e.hoy - e.hh >= s.y + s.hh) continue;
      const lead = clamp(e.x + (dx > 0 ? e.hw : -e.hw), s.x - s.hw, s.x + s.hw), rise = e.y + e.hoy + e.hh - hillTop(s, lead); if (rise <= Math.max(46, e.hw * 1.7)) continue;
      const out = dx > 0 ? wasIn + e.hw <= s.x - s.hw + 3 : wasIn - e.hw >= s.x + s.hw - 3; e.x = out ? (dx > 0 ? s.x - s.hw - e.hw - 0.01 : s.x + s.hw + e.hw + 0.01) : wasIn; hit = dx > 0 ? 1 : -1; e.hitS = s;
    }
    return hit;
  }
  function moveY(e, dy, top, canPush) {
    const prevB = e.y + e.hoy + e.hh, glide = e.ground && e.ground.role === 'hill' && dy >= 0 ? 44 : 0;
    e.y += dy; e.grounded = false; e.ground = null; e.bonk = null;
    for (const s of near(e.x, e.hw)) {
      if (s === e || !blocks(s) || s.role === 'valve' || !ovl(e, s) || (s.p.foeWall && e.role !== 'enemy')) continue;
      if (canPush && s.role === 'crate' && pushCrate(s, 0, dy, e)) continue;
      if (dy > 0) { e.y = s.y - s.hh - e.hh - e.hoy - 0.01; if (!top) { e.grounded = true; e.ground = s; } }
      else { e.y = s.y + s.hh + e.hh - e.hoy + 0.01; e.bonk = s; }
      e.vy = 0;
    }
    if (!top) for (const s of hills) {
      if (!s.alive || e.x + e.hw * 0.7 <= s.x - s.hw || e.x - e.hw * 0.7 >= s.x + s.hw) continue;
      const t = hillTop(s, clamp(e.x, s.x - s.hw, s.x + s.hw)), low = e.y + e.hoy + e.hh, under = s.y + s.hh;
      if (dy < 0 && prevB - e.hh * 2 >= under - 3 && low - e.hh * 2 < under) { e.y = under + e.hh - e.hoy + 0.01; e.bonk = s; e.vy = 0; continue; }
      if (low < t - glide || prevB > t + 76 || low - e.hh * 2 > under) continue;
      e.y = t - e.hh - e.hoy - 0.01; if (dy >= 0) { e.vy = 0; e.grounded = true; e.ground = s; }
    }
    if (dy > 0 && !top && e === player && has('waterWalk') && !(input.y > 0.5)) for (const s of zones.water) {
      const t = s.y - s.hh; if (s.alive && prevB <= t + 3 && e.y + e.hoy + e.hh >= t && e.x + e.hw > s.x - s.hw && e.x - e.hw < s.x + s.hw) { e.y = t - e.hh - e.hoy - 0.01; e.vy = 0; e.grounded = true; e.ground = s; }
    }
    if (dy > 0 && !top && !e.climb) {
      for (const s of nearPlats(e.x, e.hw)) {
        if (!s.alive || s.gone > 0) continue;
        if (s.role === 'ladder' && (e !== player || input.y > 0.3)) continue;
        if (e === player && s.p.dropThru && input.y > 0.5) { e.dropS = s; e.dropT = 0.2; }
        if (e === player && e.dropS === s && e.dropT > 0) continue;
        const t = s.y - s.hh;
        if (prevB <= t + 3 + Math.abs(s.mdy) && e.y + e.hoy + e.hh >= t && e.x + e.hw > s.x - s.hw && e.x - e.hw < s.x + s.hw) { e.y = t - e.hh - e.hoy - 0.01; e.vy = 0; e.grounded = true; e.ground = s; }
      }
    }
  }
  function unstick(e) {                             // something solid moved or closed onto the player: slide them out the short way
    for (const s of solids) {
      if (!blocks(s) || s.role === 'valve' || !(s.m || s.role === 'gate' || s.role === 'crate' || s.role === 'crumble' || s.p.wire || s.p.back || s.p.on > 0) || s.p.foeWall || !ovl(e, s)) continue;
      const ox = e.hw + s.hw - Math.abs(e.x - s.x), cy = e.y + e.hoy, oy = e.hh + s.hh - Math.abs(cy - s.y);
      if (ox < oy) e.x += e.x < s.x ? -ox - 0.01 : ox + 0.01;
      else if (cy < s.y) { e.y -= oy + 0.01; e.vy = Math.min(e.vy, 0); e.grounded = true; e.ground = s; }
      else { e.y += oy + 0.01; e.vy = Math.max(e.vy, 0); }
    }
  }
  function updateMovers(dt) {
    for (const e of movers) {
      if (!e.alive || e.falling) continue;
      const m = e.m, T = Math.max(0.2, +m.period || 3);
      const wired = e.p.wire && e.p.wire !== 'none'; if (wired) e.mclock = (e.mclock || 0) + (active(e) ? dt : 0);
      let ph = (wired ? e.mclock : tLevel) / T * TAU, nx = e.bx, ny = e.by;
      if (m.type === 'slide') {
        let k;
        if (m.ride) { e.mt = clamp(e.mt + (player.ground === e ? dt : -dt), 0, T / 2); const u = e.mt / (T / 2); k = u * u * (3 - 2 * u); }
        else k = 0.5 - 0.5 * Math.cos(ph);
        nx += (+m.dx || 0) * k; ny += (+m.dy || 0) * k;
      } else if (m.type === 'circle') { const r = +m.dx || 240; nx += Math.cos(ph) * r; ny += Math.sin(ph) * (+m.dy || r); }
      else if (m.type === 'bob') ny += Math.sin(ph) * (+m.dy || 24);
      else if (m.type === 'pass') {                  // goes one way, again and again, like a train that passes
        const rest = Math.max(0, +m.wait || 0), at = ((tLevel + (+m.start || 0) * (T + rest)) % (T + rest)) / T; nx += (+m.dx || 0) * Math.min(at, 1); ny += (+m.dy || 0) * Math.min(at, 1); e.hid2 = at >= 1;
        if (Math.abs(nx - e.x) > Math.abs(+m.dx || 0) * 0.5 + 200) { e.x = nx; e.y = ny; }
      }
      else if (m.type === 'spin') e.s.spin = (tLevel * (+m.spin || 90)) % 360;
      else if (m.type === 'swing') { const L = Math.max(60, Math.abs(+m.dy || 360)), a = Math.sin(ph) * Math.asin(clamp(Math.abs(+m.dx || 240) / L, 0, 1)); nx += Math.sin(a) * L; ny += Math.cos(a) * L - L; e.s.pivot = [e.bx, e.by - L]; }
      e.px = e.x; e.py = e.y; e.mdx = nx - e.x; e.mdy = ny - e.y; e.x = nx; e.y = ny;
    }
  }
  function wind(e, dt) {
    for (const f of zones.fan) {
      if (!f.alive || !active(f) || !ovl(e, f) || (+f.p.on > 0 && +f.p.off > 0 && tLevel % (+f.p.on + +f.p.off) >= +f.p.on)) continue;
      const r = (f.o.rot || 0) * Math.PI / 180, dx = Math.sin(r), dy = -Math.cos(r), pw = clamp(+f.p.power || 1, 0.2, 4);
      if (side) { if (Math.abs(dy) > 0.5) { e.vy += clamp(dy * 900 * pw - e.vy, -15000 * dt, 15000 * dt); e.jumping = false; e.grounded = false; } if (Math.abs(dx) > 0.5) moveX(e, dx * 560 * pw * dt, false); }
      else { moveX(e, dx * 520 * pw * dt, true); moveY(e, dy * 520 * pw * dt, true, true); }
    }
    if (e === player && RU.wind) moveX(e, RU.wind * (RU.windFlip > 0 && Math.floor(tLevel / RU.windFlip) % 2 ? -1 : 1) * dt, false);
  }
  function ladderAt(p) { for (const l of zones.ladder) if (l.alive && Math.abs(p.x - l.x) < l.hw + 6 && p.y + p.hoy + p.hh + 6 > l.y - l.hh && p.y + p.hoy - p.hh < l.y + l.hh) return l; return null; }
  function breakBlock(b, force) {
    if (!b.alive || ((b.p.tough || b.p.by === 'bomb' || b.p.by === 'fire') && !force)) return;
    if (+b.p.hits > 1 && !force) { if (b.hitAt != null && tLevel - b.hitAt < 0.22) return; b.hitAt = tLevel; b.left = (b.left || Math.round(b.p.hits)) - 1; if (b.left > 0) { sfx('stomp'); burst(b.x, b.y, b.o.color, 6, 420); pop(b.x, b.y - b.hh, b.left + ' more', '#ffffff'); return; } b.left = 0; }
    if (b.p.chain) for (const q of solids) if (q !== b && q.alive && q.role === 'breakable' && q.p.chain && !q.inChain && Math.abs(q.x - b.x) < q.hw + b.hw + 12 && Math.abs(q.y - b.y) < q.hh + b.hh + 12) { q.inChain = true; chainQ.push({ b: q, t: 0.08 }); }
    b.alive = false; sfx('break', b.p.snd); burst(b.x, b.y, b.o.color, 12, 620); addScore(10, b.x, b.y - b.hh); if (+b.p.back > 0) b.backT = +b.p.back; if (b.p.blast) bombs.push({ x: b.x, y: b.y, t: 0.18, bad: true });
    const d = b.p.drop, kind = d === 'coin' ? 'it-coin' : d === 'gem' ? 'it-gem' : d === 'heart' ? 'it-heart' : d === 'star' ? 'pu-power' : null;
    if (d === 'luck') luckDrop(b.x, b.y); if (kind) { const e = makeEnt(makeObject(kind, b.x, b.y)); e.hop = 0.4; spawnQ.push(e); if (kind === 'it-coin' || kind === 'it-gem') coinsTotal++; }
  }

  /* ---------- the player ---------- */
  function jumpV() { const jh = clamp(+player.p.jump || 3.2, 0.5, 14) * TILE, gm = gmul * (+player.p.weight > 0 ? clamp(+player.p.weight, 0.2, 3) : 1); return { g: 2 * jh / (FEEL.timeUp * FEEL.timeUp) * gm, v0: 2 * jh / FEEL.timeUp * Math.sqrt(gm) }; }
  function pressJump() { if (player) player.sincePress = 0; }
  function canFire() { const p = player; return p && (p.p.shoot || p.blasterT > 0 || WEAP.some(k => p.buff[k] > 0)); }
  function explode(x, y, r, bad) {
    sfx('boom'); burst(x, y, '#ffb13b', 26, 1100); if (settings.shake) shake = Math.max(shake, 0.25);
    for (const e of ents) {
      if (!e.alive || Math.hypot(e.x - x, e.y - y) > r + Math.max(e.hw, e.hh)) continue;
      if (e.role === 'breakable') breakBlock(e, true);
      else if (e.role === 'enemy' && !(e.dying > 0)) { if (hitEnemy(e, 2) && e.dying > 0) addScore(50, e.x, e.y); }
      else if (e.role === 'crate' && e.p.tnt && !e.lit) { e.lit = true; bombs.push({ x: e.x, y: e.y, t: 0.15, e: e }); }
    }
    if (bad && !player.gone && Math.hypot(player.x - x, player.y - y) < r) hurt(false, x, y);
  }
  function nearFoe(x, y, reach) { let best = null, bd = reach; for (const e of ents) if (e.alive && e.role === 'enemy' && !(e.dying > 0) && !e.ghosted) { const d = Math.hypot(e.x - x, e.y - y); if (d < bd) { bd = d; best = e; } } return best; }
  function volley(a, pw) {                          // one press of the fire button: every shot it sends out
    const p = player, lob = has('lob'), v = (lob ? 1500 : 2500) * (+p.p.shotSpeed > 0 ? clamp(+p.p.shotSpeed, 20, 300) / 100 : 1), angs = has('ringShot') ? [0, 1, 2, 3, 4, 5, 6, 7].map(i => i * TAU / 8) : has('spread') ? [-0.22, 0, 0.22] : [0];
    if (has('backShot') && !has('ringShot')) angs.push(Math.PI);
    for (const da of angs) shots.push({ look: p.p.shotLook || 'bar', col: p.p.shotColor || '', k: +p.p.shotSize > 0 ? clamp(+p.p.shotSize, 30, 500) / 100 : 1, x: p.x + Math.cos(a) * p.hw, y: p.y + Math.sin(a) * p.hh * 0.6, vx: Math.cos(a + da) * v, vy: Math.sin(a + da) * v - (lob ? 900 : 0), life: has('boomerang') ? 1.8 : 1.1, dmg: pw, pierce: has('pierce'), bounce: has('bounce') ? 3 : 0, home: has('homing'), lob: lob, boom: has('boomerang') ? 0.35 : 0, seen: [], blast: has('explosive'), ice: has('freezeShot'), knock: has('knock'), ghost: has('ghostShot'), step: has('stepShot') });
  }
  function grappleTo() {                            // the nearest ledge above, in front first, with room to stand on it
    const p = player; let best = null, bd = 1e9;
    for (const s of solids.concat(plats)) {
      if (!blocks(s) || (s.role !== 'solid' && s.role !== 'platform') || s.p.foeWall) continue;
      const top = s.y - s.hh, up = p.y + p.hoy + p.hh - top; if (up < 100 || up > 1300) continue;
      const tx = clamp(p.x + p.facing * 120, s.x - Math.max(0, s.hw - p.hw), s.x + Math.max(0, s.hw - p.hw)), dx = Math.abs(tx - p.x); if (dx > 1100) continue;
      const at = { x: tx, y: top - p.hh - p.hoy - 2, hw: p.hw, hh: p.hh, hoy: p.hoy }; if (at.y - p.hh < 0 || solids.some(q => blocks(q) && q.role !== 'valve' && !q.p.foeWall && ovl(at, q))) continue;
      const d = Math.hypot(dx, up) + (Math.sign(tx - p.x) === p.facing ? 0 : 500); if (d < bd) { bd = d; best = at; }
    }
    return best;
  }
  function setSize(k) {                             // tiny or giant: grows from the feet up, and only where there is room
    const p = player; if (p.sz === k) return; const feet = p.y + p.hoy + p.hh, f = k / p.sz, o = { x: p.x, hw: p.hw0 * k, hh: p.hh0 * f, hoy: p.hoy0 * f }; o.y = feet - o.hoy - o.hh;
    if (k > p.sz && solids.some(q => blocks(q) && q.role !== 'valve' && !q.p.foeWall && ovl({ x: o.x, y: o.y - 1, hw: o.hw - 1, hh: o.hh - 1, hoy: o.hoy }, q))) return;
    p.sz = k; p.hw = o.hw; p.hh = p.hh0 = o.hh; p.hoy = p.hoy0 = o.hoy; p.y = p.py = o.y; p.w = p.o.w = p.w0 * k; p.h = p.o.h = p.h0 * k; p.low = false; p.s.sy = 1; burst(p.x, p.y, '#ffffff', 10, 500);
  }
  function fire() {
    const p = player;
    if (!p || p.cool > 0 || state !== 'play' || ending || p.gone || p.mute) return;
    if (kitShowT > 0) return; if (!side) for (const e of ents) if (e.alive && e.role === 'sign' && e.p.talk && e.p.auto === 'press' && e.s.near) { p.cool = 0.3; startTalk(e); return; }
    const pw = Math.max(1, Math.round(+p.p.power || 1));
    if (has('bomb')) { p.cool = 0.6; bombs.push({ x: p.x, y: p.y + p.hoy + p.hh - 30, t: 1 }); sfx('tick'); return; }
    if (canFire()) {
      if (RU.ammo > 0) { if (ammo <= 0) { sfx('tick'); p.cool = 0.2; return; } ammo--; }
      p.cool = has('rapid') ? 0.1 : 0.26;
      let a = side ? (p.facing > 0 ? 0 : Math.PI) : p.aimA;
      if (side && has('aimUp') && input.y < -0.5) a = -Math.PI / 2;
      if (side && has('aimDown') && input.y > 0.5 && !p.grounded) a = Math.PI / 2;
      if (has('autoAim')) { const t = nearFoe(p.x, p.y, 1500); if (t) a = Math.atan2(t.y + t.hoy - p.y, t.x - p.x); }
      volley(a, pw); if (has('echoShot')) { p.echoT = 0.22; p.echoA = a; }
      if (has('recoil')) { p.vx -= Math.cos(a) * 1100; p.vy = Math.sin(a) > 0.5 ? -1500 : p.vy - Math.sin(a) * 700; p.kb = Math.max(p.kb, 0.1); if (Math.sin(a) > 0.5) p.jumping = false; }
      sfx('shoot');
    } else if (p.p.sword || tool('sword')) {                           // a short swing that hits what is right in front
      p.cool = 0.34; p.swordT = 0.16; sfx('dash');
      const a = side ? (p.facing > 0 ? 0 : Math.PI) : p.aimA;
      for (const k of (has('spin') ? [1, -1] : [1])) {
        const cx = p.x + Math.cos(a) * 110 * k, cy = p.y + Math.sin(a) * 110 * k;
        for (const e of ents) { if (!e.alive) continue; if (Math.abs(e.x - cx) < e.hw + 110 && Math.abs(e.y + e.hoy - cy) < e.hh + 90) { if (e.role === 'enemy' && !(e.dying > 0)) { hitEnemy(e, pw); if (kitOn() && !side && !e.p.boss) { moveX(e, Math.cos(a) * 110, false); moveY(e, Math.sin(a) * 110, false, false); e.px = e.x; e.py = e.y; } } else if (e.role === 'breakable') breakBlock(e); } }
      }
    }
  }
  const EVER = ['speedT', 'magnetT', 'starT', 'featherT', 'blasterT', 'jetT'], BADBUFF = ['dizzy', 'heavy', 'chill'];
  function stepPlayer(dt) {
    const p = player, P = p.p; if (lampT > 0) lampT -= dt; if (p.wantDash && kitOn() && !P.dash) { p.wantDash = false; useTool(); }
    if (kitShowT > 0) { kitShowT -= dt; p.vx = p.vy = 0; p.inv = Math.max(p.inv, 0.2); p.px = p.x; p.py = p.y; return; }
    p.s.swim = !side && tool('fins') && solids.some(q => q.alive && q.p.deep && Math.abs(p.x - q.x) < q.hw && Math.abs(p.y + p.hoy - q.y) < q.hh);
    p.px = p.x; p.py = p.y;
    if (p.gone) return;
    if (camShot) { if (camHold > 0) camHold -= dt; else { camGlide -= dt; if (camGlide <= 0) camShot = null; } }
    if (camShot && camShot.p.wait !== false) { if (p.sincePress < 0.05 && tLevel > 0.4) { camHold = 0; camGlide = Math.min(camGlide, 0.3); } p.sincePress = 9; input.x = 0; input.y = 0; }   // the hero waits for the opening shot
    if (p.inCannon) {                                // loaded in a cannon: wait for the bang, or press jump
      const cn = p.inCannon; p.x = p.px = cn.x; p.y = p.py = cn.y - p.hoy; p.vx = p.vy = 0; cn.load -= dt;
      if (cn.load <= 0 || p.sincePress <= FEEL.buffer) { const r = ((cn.o.rot || 0) + (cn.o.flip ? 180 : 0)) * Math.PI / 180, pw = clamp(+cn.p.power || 2.2, 0.5, 6) * 1500; p.vx = Math.sin(r) * pw; p.vy = -Math.cos(r) * pw; p.kb = 0.35; p.inCannon = null; cn.cd = 0.7; cn.s.squash = 1; p.jumping = false; p.grounded = false; p.sincePress = 9; p.inv = Math.max(p.inv, 0.3); sfx('boom'); burst(cn.x, cn.y, '#ffffff', 14, 700); if (settings.shake) shake = 0.12; }
      else { p.sincePress += dt; return; }
    }
    for (const k of ['inv', 'cool', 'kb', 'tpCool', 'dashCd', 'speedT', 'magnetT', 'starT', 'featherT', 'blasterT', 'jetT', 'swimCd', 'wjLock', 'swordT', 'pushing', 'poundHit', 'dropT', 'hangCd', 'backT2']) if (p[k] > 0 && !(RU.everPower && EVER.indexOf(k) >= 0)) p[k] -= dt;
    const fz = zones.field.length ? zoneAt(zones.field, p) : null, fk = fz && active(fz) ? fz.p.kind || 'lowgrav' : '';
    p.mute = fk === 'silence';
    if (fk === 'heal') { fz.healT = (fz.healT || 0) + dt; if (fz.healT >= 2) { fz.healT = 0; if (lives < project.lives) { lives++; pop(p.x, p.y - 120, '+1 heart', '#ff8da3'); sfx('life'); } } }
    else if (fk === 'poison') { p.poisonT = (p.poisonT || 0) + dt; if (p.poisonT >= 1.5) { p.poisonT = 0; hurt(false, p.x, p.y + 100); } } else p.poisonT = 0;
    if (zones.field.length || zones.camera.length || (scene.cam && scene.cam.zoomable) || mateMode === 'two') { zoomT = fk === 'zoom' ? clamp(+fz.p.zoom || 1.4, 0.5, 2) : camZoom(); if (Math.abs(zoom - zoomT) > 0.002) { zoom = lerp(zoom, zoomT, 1 - Math.exp(-dt * 4)); vw = VW / zoom; vh = VH / zoom; } }
    for (const k in p.buff) if (p.buff[k] > 0 && !(RU.everPower && BADBUFF.indexOf(k) < 0)) p.buff[k] -= dt;
    if (!p.ghost) setSize(p.buff.tiny > 0 ? 0.5 : p.buff.giant > 0 ? 1.6 : 1);
    if (heroJump > 0) heroJump -= dt;
    if (P.recall) { p.histT += dt; if (p.histT >= 0.1) { p.histT = 0; p.hist.push([p.x, p.y]); if (p.hist.length > 20) p.hist.shift(); } }
    if (+P.shieldBack > 0 && !p.shield) { p.shieldT = (p.shieldT || 0) + dt; if (p.shieldT >= +P.shieldBack) { p.shieldT = 0; p.shield = true; sfx('power'); pop(p.x, p.y - 120, 'Shield', '#3f9bff'); } } else p.shieldT = 0;
    if (p.echoT > 0) { p.echoT -= dt; if (p.echoT <= 0) { volley(p.echoA, Math.max(1, Math.round(+P.power || 1))); sfx('shoot'); } }
    if (p.grabT > 0) {                               // something has hold of the hero: wait it out, or press jump to wriggle free
      p.grabT -= dt; p.vx = p.vy = 0; if (p.grabE && p.grabE.alive) p.s.shake = 1; if (p.sincePress < dt * 0.5) p.grabT -= 0.35; p.sincePress += dt;
      if (p.grabT <= 0) { p.inv = 1.2; p.s.shake = 0; p.grabE = null; p.vy = side ? -900 : 0; } return;
    }
    if (p.zip) {                                     // on the rope: straight there, nothing in the way counts
      const dx = p.zip.x - p.x, dy = p.zip.y - p.y, d = Math.hypot(dx, dy), v = 3000 * dt; p.inv = Math.max(p.inv, 0.1); p.sincePress += dt; if (dx) p.facing = dx > 0 ? 1 : -1;
      if (d <= v) { p.x = p.zip.x; p.y = p.zip.y; p.zip = null; p.vx = p.vy = 0; p.jumping = false; p.sinceGround = 0; sfx('stomp'); } else { p.x += dx / d * v; p.y += dy / d * v; } return;
    }
    if (+P.regen > 0 && lives < levelLives) { p.regenT += dt; if (p.regenT >= +P.regen) { p.regenT = 0; lives++; pop(p.x, p.y - 120, '+1 heart', '#ff8da3'); } }
    if (has('autoFire') && canFire()) fire();
    if (has('buddy')) {                              // a small friend that shoots at whatever is near
      p.buddyT -= dt;
      if (p.buddyT <= 0) { const bx = p.x - p.facing * 90, by = p.y - 120; let best = null, bd = 1100; for (const e of ents) if (e.alive && e.role === 'enemy' && !(e.dying > 0)) { const d = Math.hypot(e.x - bx, e.y - by); if (d < bd) { bd = d; best = e; } } if (best) { p.buddyT = 1.2; shots.push({ x: bx, y: by, vx: (best.x - bx) / bd * 1900, vy: (best.y - by) / bd * 1900, life: 0.8, dmg: 1, bounce: 0, boom: 0, seen: [] }); sfx('zap'); } }
    }
    if (has('orbit')) { const a = tLevel * 4, ox = p.x + Math.cos(a) * 170, oy = p.y + Math.sin(a) * 170; for (const e of ents) if (e.alive && e.role === 'enemy' && !(e.dying > 0) && Math.abs(e.x - ox) < e.hw + 34 && Math.abs(e.y + e.hoy - oy) < e.hh + 34) { if (hitEnemy(e, 1) && e.dying > 0) addScore(50, e.x, e.y); } }
    if (has('deflect') && p.swordT > 0) for (let i = ebul.length - 1; i >= 0; i--) if (Math.hypot(ebul[i].x - p.x, ebul[i].y - p.y) < 240) { burst(ebul[i].x, ebul[i].y, '#7be3ff', 5, 300); ebul.splice(i, 1); }
    const gr = p.ground && p.ground.alive ? p.ground : null;
    if (side && p.grounded && gr && !gr.p.fall && gr.role !== 'crumble' && !gr.m) { p.safeX = p.x; p.safeY = p.y; }
    if (gr) { if (gr.mdx || gr.mdy) { p.x += gr.mdx; p.y += gr.mdy; } const sf = gr.p.surface; if (sf === 'beltR' || sf === 'beltL') moveX(p, beltDir(gr) * 320 * dt, true); }
    let ix = p.kb > 0 ? 0 : input.x, iy = p.kb > 0 ? 0 : input.y;
    if (P.autoRun && side && p.kb <= 0) ix = ix < 0 ? 0 : 1;
    if (!!(RU.mirror || p.buff.dizzy > 0) !== (fk === 'mirror')) ix = -ix;
    if (RU.restless && side && !ix && p.kb <= 0) ix = p.facing;
    let speed = clamp(+P.speed || 840, 60, 4000) * (p.speedT > 0 ? 1.45 : 1) * (RU.speedMul > 0 ? RU.speedMul : 1) * (has('sprint') && input.dashHeld && !P.dash ? 1.5 : 1) * (fk === 'slow' ? 0.5 : fk === 'fast' ? 1.6 : fk === 'sand' ? 0.4 : 1) * (p.buff.chill > 0 ? 0.45 : 1);
    if (has('momentum')) { p.runT = ix && Math.sign(p.vx) === Math.sign(ix) ? p.runT + dt : 0; speed *= 1 + Math.min(0.75, p.runT * 0.35); }
    p.stillT = !ix && !iy && Math.abs(p.vx) < 20 ? p.stillT + dt : 0;
    if (side && has('crouch')) {                     // ducks under low gaps; stays low while there is no room to stand
      const full = { x: p.x, y: p.y, hw: p.hw - 1, hh: p.hh0, hoy: p.hoy0 };
      const want = (iy > 0.5 && p.grounded) || (p.low && solids.some(q => blocks(q) && q.role !== 'valve' && !q.p.foeWall && ovl(full, q)));
      if (want !== p.low) { p.low = want; p.hh = want ? p.hh0 * 0.5 : p.hh0; p.hoy = want ? p.hoy0 + p.hh0 * 0.5 : p.hoy0; }
      p.s.sy = p.low ? 0.58 : 1; if (p.low) speed *= 0.55;
    }
    const wz = zoneAt(zones.water, p), inW0 = !!wz, inWater = inW0 && !has('sink'), fl = side ? null : zoneAt(zones.floor, p);
    const surf = side ? (gr && p.grounded ? gr.p.surface : '') : (fl ? fl.p.surface : '');
    if (inWater !== p.inWater) { p.inWater = inWater; sfx('splash'); burst(p.x, p.y, '#bfe9ff', 10, 520); if (inWater) p.vy *= 0.4; }
    if (surf === 'sticky' && !has('grip')) speed *= 0.5;
    if (inWater) speed *= has('swimFast') ? 1 : 0.62; else if (inW0) speed *= 0.8;
    if (p.pushing > 0) speed = Math.min(speed, 380);
    if (surf === 'boostR' || surf === 'boostL') { p.vx = (surf === 'boostR' ? 1 : -1) * 1700; p.kb = Math.max(p.kb, 0.1); }
    if (surf === 'hot' && !has('fireproof')) { p.hotT = (p.hotT || 0) + dt; if (p.hotT > 0.8) { p.hotT = 0; hurt(false, p.x, p.y + 100); } } else p.hotT = 0;
    if (fk === 'current') { const r = (fz.o.rot || 0) * Math.PI / 180 + (fz.o.flip ? Math.PI : 0); moveX(p, Math.cos(r) * 420 * dt, false); if (!side) moveY(p, Math.sin(r) * 420 * dt, true, false); }
    if (wz && +wz.p.flow) moveX(p, clamp(+wz.p.flow, -2000, 2000) * dt, false);
    const slip = (surf === 'ice' || RU.ice) && !has('grip') ? 0.07 : 1;
    const jumpOK = jumpsLeft !== 0 && fk !== 'nojump', useJump = () => { if (jumpsLeft > 0) jumpsLeft--; };
    if (side && !p.ghost && has('fly')) {            // a hero that flies: no gravity, up and down steer
      const rate = FEEL.accel * 0.6 * dt; p.vx += clamp(ix * speed - p.vx, -rate, rate); p.vy += clamp(iy * speed * 0.8 - p.vy, -rate, rate);
      if (ix) p.facing = ix > 0 ? 1 : -1;
      wind(p, dt); if (moveX(p, p.vx * dt, false)) p.vx = 0; moveY(p, p.vy * dt, false, false);
      p.sincePress += dt; p.sinceGround = 0; p.jumping = false;
    } else if (side && !p.ghost) {
      const j = jumpV(), lad = ladderAt(p);
      if (lad && !p.climb && Math.abs(iy) > 0.3 && p.dashT <= 0 && !(iy > 0 && p.grounded && p.y + p.hoy + p.hh >= lad.y + lad.hh - 4)) { p.climb = true; p.vx = 0; p.vy = 0; p.jumping = false; p.pounding = false; }
      if (p.climb && !lad) p.climb = false;
      if (p.wantDash) {
        p.wantDash = false;
        if (P.dash && p.dashCd <= 0 && (p.grounded || p.airDash) && !p.climb) { p.dashT = 0.16; p.dashCd = 0.5; if (!p.grounded && --p.airDashN > 0) { p.airDash = true; p.dashCd = 0.2; } else p.airDash = false; p.dashDir = ix ? Math.sign(ix) : p.facing; p.dashV = !!P.dashUp && iy < -0.5; p.vy = 0; p.pounding = false; sfx('dash'); }
        else if (has('blink') && p.dashCd <= 0) {      // step through thin walls and trouble
          const dir = ix ? Math.sign(ix) : p.facing, ox = p.x; let d = 480;
          while (d > 0) { p.x = ox + dir * d; if (p.x > p.hw && p.x < scene.w - p.hw && !solids.some(q => blocks(q) && q.role !== 'valve' && ovl(p, q))) break; d -= 40; }
          if (d <= 0) p.x = ox; else { burst(ox, p.y, '#c8a8ff', 10, 500); burst(p.x, p.y, '#c8a8ff', 10, 500); sfx('tele'); p.px = p.x; }
          p.dashCd = 0.6; p.inv = Math.max(p.inv, 0.25);
        } else if (P.recall) recall();
        else if (has('grapple') && p.dashCd <= 0) { const g = grappleTo(); if (g) { p.zip = g; p.dashCd = 0.3; p.climb = false; p.hang = null; sfx('dash'); } else { p.dashCd = 0.3; sfx('tick'); } }
      }
      if (p.climb) {
        p.vx = ix * speed * 0.45; p.vy = iy * 520; if (ix) p.facing = ix > 0 ? 1 : -1;
        if (p.sincePress <= FEEL.buffer) { p.climb = false; p.vy = -j.v0 * 0.8; p.jumping = true; p.sincePress = 9; sfx('jump'); }
        p.sincePress += dt; p.sinceGround = 0; p.airDash = true; p.airJumps = P.doubleJump ? 1 : 0;
        moveX(p, p.vx * dt, false); moveY(p, p.vy * dt, false, false);
        if (p.grounded && iy > 0) p.climb = false;
        p.walk += Math.abs(p.vy) * dt * 0.02;
      } else if (p.hang) {                           // hanging from a ledge: jump goes up, Down lets go
        const q = p.hang; p.vx = p.vy = 0; p.sinceGround += dt; p.airDash = true; p.y += q.s.mdy; p.x += q.s.mdx; p.facing = q.side;
        if (p.sincePress <= FEEL.buffer) { p.hang = null; p.hangCd = 0.3; p.vy = -j.v0 * 0.95; p.jumping = true; p.sincePress = 9; sfx('jump'); }
        else if (iy > 0.5 || !blocks(q.s) || ix === -q.side) { p.hang = null; p.hangCd = 0.35; }
        p.sincePress += dt;
      } else if (p.dashT > 0) {
        p.dashT -= dt; p.vx = p.dashDir * 2500; p.vy = 0; p.facing = p.dashDir; p.sinceGround += dt; p.sincePress += dt;
        if (p.dashV) { p.vx = 0; moveY(p, -2300 * dt, false, false); if (p.bonk) { if (p.bonk.role === 'breakable') breakBlock(p.bonk); p.dashT = 0; } if (p.dashT <= 0) p.vy = -700; }
        else if (moveX(p, p.vx * dt, false)) { if (p.hitS && p.hitS.role === 'breakable') breakBlock(p.hitS); else { p.dashT = 0; p.vx = 0; } }
        p.trail.push([p.x, p.y]); if (p.trail.length > 6) p.trail.shift();
        if (p.dashT <= 0) p.vx = p.dashV ? 0 : p.dashDir * speed;
      } else {
        if (p.trail.length) p.trail.shift();
        const rate = (ix ? FEEL.accel : FEEL.stop) * (p.grounded ? 1 : FEEL.airControl) * slip * dt;
        if (p.kb <= 0 && p.wjLock <= 0) p.vx += clamp(ix * speed - p.vx, -rate, rate);
        if (ix && p.wjLock <= 0) p.facing = ix > 0 ? 1 : -1;
        p.sinceGround = p.grounded ? 0 : p.sinceGround + dt;
        if (p.grounded) { p.airJumps = Math.max(P.doubleJump ? 1 : 0, Math.round(+P.airJumps || 0)) + p.bonusJumps; p.airDash = true; p.airDashN = Math.max(1, Math.round(+P.airDashes || 1)); p.combo = 0; p.hoverLeft = +P.hover || 0; if (!(p.ground && p.ground.cloud)) p.cloudsLeft = Math.max(0, Math.round(+P.clouds || 0)); }
        if (P.chargeJump) p.chargeT = p.grounded ? (iy > 0.6 ? p.chargeT + dt : (p.chargeT >= 0.5 ? p.chargeT : 0)) : p.chargeT;
        const jv = j.v0 * (p.featherT > 0 ? 1.22 : 1) * (surf === 'sticky' && !has('grip') ? 0.75 : 1) * (P.chargeJump && p.chargeT >= 0.5 ? 1.45 : 1) * (p.buff.heavy > 0 ? 0.6 : 1) * (surf === 'springy' ? 1.32 : 1);
        if (p.sincePress <= FEEL.buffer) {
          if (fk === 'sand' && jumpOK && !p.grounded) { p.vy = -jv * 0.45; p.sincePress = 9; p.jumping = false; sfx('swim'); }
          else if (inWater) { if (p.swimCd <= 0) { const atTop = !zoneAt(zones.water, { x: p.x, y: p.y - p.hh * 1.5, hoy: p.hoy }); p.vy = -j.v0 * (atTop ? 0.86 : 0.5); p.swimCd = 0.22; p.sincePress = 9; p.jumping = false; sfx('swim'); burst(p.x, p.y + p.hh, '#dff4ff', 3, 160, -300); } }
          else if (p.sinceGround <= FEEL.coyote && !p.jumping && jumpOK) { useJump(); heroJump = 0.05; p.chargeT = 0; p.vy = -jv; p.jumping = true; p.grounded = false; p.sincePress = 9; p.sinceGround = 9; sfx('jump'); burst(p.x, p.y + p.hoy + p.hh, '#ffffff', 3, 200); }
          else if ((P.wallJump || has('wallStick')) && p.wallT > 0 && !p.grounded && jumpOK) { useJump(); p.vy = -j.v0 * 0.92; p.vx = -p.wallSide * speed * 1.05; p.facing = -p.wallSide; p.wjLock = 0.16; p.jumping = true; p.sincePress = 9; p.wallT = 0; sfx('jump'); burst(p.x + p.wallSide * p.hw, p.y, '#ffffff', 5, 260); }
          else if (!p.grounded && jumpOK && (p.airJumps > 0 || p.buff.wings > 0 || has('flap'))) { useJump(); const weak = p.airJumps <= 0 && !(p.buff.wings > 0); if (p.airJumps > 0 && !(p.buff.wings > 0)) p.airJumps--; p.vy = -jv * (weak ? 0.55 : 0.9); p.jumping = !weak; p.sincePress = 9; sfx('jump'); burst(p.x, p.y + p.hh, '#ffffff', 6, 260); p.s.ring = 0.3; }
          else if (!p.grounded && jumpOK && p.cloudsLeft > 0) { useJump(); p.cloudsLeft--; p.sincePress = 9; p.vy = 0; p.jumping = false; const k = makeEnt(makeObject('t-cloud', p.x, p.y + p.hoy + p.hh + 30, { w: 260, h: 52, role: 'platform' })); k.cloud = true; k.ttl = 1.8; spawnQ.push(k); sfx('pop'); burst(p.x, p.y + p.hoy + p.hh, '#ffffff', 8, 300); }
        }
        p.sincePress += dt;
        if (P.pound && !p.grounded && !p.pounding && iy > 0.6 && p.sinceGround > 0.14 && !inWater) { p.pounding = true; p.vx = 0; p.vy = 1800; }
        let pull = j.g * (p.vy > 0 ? FEEL.fallBoost : (p.jumping && !input.jumpHeld && !has('pogo') ? FEEL.cutBoost : 1)), maxFall = FEEL.maxFall * Math.sqrt(gmul);
        if (inWater) { pull = j.g * 0.22; maxFall = 420; p.vy -= p.vy * 2.2 * dt; }
        else if ((p.jetT > 0 || has('jet')) && input.jumpHeld) { p.vy += clamp(-760 - p.vy, -9000 * dt, 9000 * dt); pull = 0; p.jumping = false; if (Math.random() < 0.5) parts.push({ x: p.x - p.facing * 20, y: p.y + p.hh, vx: 0, vy: 700, life: 0.3, max: 0.3, col: '#ffb13b', size: 16, g: 0 }); }
        else if (P.glide && input.jumpHeld && p.vy > 0 && !p.grounded) maxFall = +P.glideFall > 0 ? clamp(+P.glideFall, 0.3, 20) * TILE : 330;
        if (+P.fallMax > 0) maxFall = Math.min(maxFall, +P.fallMax);
        if (fk === 'lowgrav') pull *= 0.35; else if (fk === 'heavy') pull *= 1.9; else if (fk === 'sand') maxFall = 140; else if (fk === 'antigrav') { pull = -j.g * 0.5; p.jumping = false; if (p.vy < -900) p.vy = -900; }
        if (+P.hover > 0 && input.jumpHeld && !p.grounded && p.vy >= 0 && p.hoverLeft > 0 && !inWater) { p.hoverLeft -= dt; p.vy = 0; pull = 0; }
        if (p.buff.bubble > 0) { p.vy += clamp(-260 - p.vy, -6000 * dt, 6000 * dt); pull = 0; }
        if (has('fastFall') && iy > 0.5 && !p.grounded && p.vy > 0 && !inWater && !p.pounding) { pull = j.g * 3.2; maxFall *= 1.4; }
        if (p.pounding) { pull = j.g * 3; maxFall = 4200; }
        p.vy = Math.min(maxFall, p.vy + pull * dt);
        wind(p, dt);
        const wasAir = !p.grounded, fall = p.vy;
        const wasG = p.grounded; let hit = moveX(p, p.vx * dt, p.grounded);
        if (hit && wasG && has('autoStep') && p.hitS) {  // walks up anything one tile high or less
          const up = p.y + p.hoy + p.hh - (p.hitS.y - p.hitS.hh), y0 = p.y, x0 = p.x;
          if (up > 0 && up <= 132) { p.y -= up + 1; p.x += hit * 6; if (solids.some(q => blocks(q) && q.role !== 'valve' && !q.p.foeWall && ovl(p, q))) { p.x = x0; p.y = y0; } else hit = 0; }
        }
        if (hit) { if ((p.starT > 0 || p.sz > 1) && p.hitS && p.hitS.role === 'breakable') breakBlock(p.hitS); p.vx = 0; if (!p.grounded) { p.wallSide = hit; p.wallT = 0.14; } }
        else if (p.wallT > 0) p.wallT -= dt;
        p.sliding = !!((P.wallJump || has('wallStick')) && hit && fall > 0 && ix === hit && !inWater && wasAir);
        if (p.sliding && p.vy > 340) p.vy = 340;
        if (p.sliding && has('wallStick')) p.vy = 0;
        if (hit && wasAir && fall > 0 && ix === hit && !inWater && p.hangCd <= 0 && has('ledgeGrab') && p.hitS && p.hitS.role !== 'crate') {
          const top = p.hitS.y - p.hitS.hh, head = p.y + p.hoy - p.hh; if (head >= top - 14 && head <= top + 50 && !standing(p.x + hit * (p.hw + 20), top - 30)) { p.hang = { s: p.hitS, side: hit }; p.y += top + 8 - head; p.vy = 0; p.vx = 0; p.jumping = false; p.sliding = false; sfx('pop'); }
        }
        if (hit && has('wallClimb') && ix === hit && iy < -0.3 && !inWater) { p.vy = -380; p.jumping = false; }
        moveY(p, p.vy * dt, false, false);
        if (hiddenL.length && p.vy < 0) for (const hb of hiddenL) if (hb.hid2 && hb.alive && ovl(p, hb) && p.py + p.hoy - p.hh >= hb.y + hb.hh - 40) { hb.hid2 = false; p.y = hb.y + hb.hh + p.hh - p.hoy + 0.5; p.vy = 0; sfx('coin'); burst(hb.x, hb.y, hb.o.color, 10, 500); pop(hb.x, hb.y - hb.hh - 30, 'Found', '#ffd23f'); }
        if (p.bonk && p.bonk.role === 'breakable') breakBlock(p.bonk);
        if (p.grounded) {
          p.jumping = false;
          const g2 = p.ground;
          if (g2.p.fall && !g2.fallT && !g2.dropping) g2.fallT = 0.35;
          if (p.pounding) { p.pounding = false; p.poundHit = 0.15; if (settings.shake) shake = 0.14; rumble(90, 0.5); burst(p.x, p.y + p.hoy + p.hh, '#ffffff', 10, 520); sfx('stomp'); if (g2.role === 'breakable') { breakBlock(g2); p.vy = 500; } for (const e of ents) if (e.alive && e.role === 'enemy' && !(e.dying > 0) && Math.abs(e.x - p.x) < 330 && Math.abs(e.y - p.y) < 200) hitEnemy(e, 1); }
          else if ((g2.p.surface === 'bouncy' || RU.bounceAll) && fall > 420) { p.vy = -Math.min(fall * 0.95 + 300, j.v0 * 1.5); p.grounded = false; p.sinceGround = 9; g2.s.squash = 1; sfx('spring'); }
          else if (wasAir && fall > 1500) { burst(p.x, p.y + p.hoy + p.hh, '#ffffff', 5, 240); sfx('land'); }
          if (wasAir && fall > 900 && has('landShock')) { let n = 0; for (const e of ents) if (e.alive && e.role === 'enemy' && !(e.dying > 0) && Math.abs(e.x - p.x) < 460 && Math.abs(e.y - p.y) < 220) { e.stunT = 2; n++; } sfx('stomp'); p.s.ring = 0.3; if (n && settings.shake) shake = Math.max(shake, 0.12); }
          if (g2.role === 'breakable' && has('dig') && iy > 0.5 && !g2.p.tough) { p.digT += dt; g2.s.shake = 1; if (p.digT >= WAIT) { p.digT = 0; g2.s.shake = 0; breakBlock(g2, true); } } else p.digT = 0;
          if (has('pogo') && !p.pounding) p.sincePress = 0;
          if (g2.role === 'crumble' && !(g2.crT > 0)) { g2.crT = clamp(+g2.p.delay || 0.5, 0.05, 10); sfx('crumble'); }
          p.dust -= Math.abs(p.vx) * dt; if (p.dust < 0 && Math.abs(p.vx) > 300 && settings.effects) { p.dust = 150; parts.push({ x: p.x - p.facing * p.hw, y: p.y + p.hoy + p.hh - 6, vx: -p.facing * 80, vy: -120, life: 0.35, max: 0.35, col: surf === 'ice' ? '#dff4ff' : '#e8dcc8', size: 16, g: 200 }); }
        }
        if (p.sliding && settings.effects && Math.random() < 0.3) parts.push({ x: p.x + p.wallSide * p.hw, y: p.y + p.hh, vx: 0, vy: -60, life: 0.3, max: 0.3, col: '#ffffff', size: 10, g: 0 });
      }
    } else {
      let nx = ix, ny = iy; const n = Math.hypot(nx, ny);
      if (n > 1) { nx /= n; ny /= n; }
      if (p.wantDash) { p.wantDash = false; if (P.dash && p.dashCd <= 0 && !p.ghost) { p.dashT = 0.16; p.dashCd = 0.5; sfx('dash'); } else if (P.recall && !p.ghost) recall(); }
      const rate = ((nx || ny) ? FEEL.accel : FEEL.stop) * 0.55 * slip * dt, sp = p.ghost ? 2200 : speed;
      if (P.car && !p.ghost && p.kb <= 0) {           // Left and Right turn the wheel, Up drives, Down brakes and backs up
        let v = p.vx * Math.cos(p.aimA) + p.vy * Math.sin(p.aimA); const side2 = -p.vx * Math.sin(p.aimA) + p.vy * Math.cos(p.aimA), want = -iy * speed * (iy > 0 ? 0.45 : 1), step2 = (iy ? 2200 : 900) * dt;
        v += clamp(want - v, -step2, step2); p.aimA += ix * 3.6 * dt * clamp(v / 320, -1, 1); const sl = side2 * Math.exp(-dt * (slip < 1 ? 1 : 9));
        p.vx = Math.cos(p.aimA) * v - Math.sin(p.aimA) * sl; p.vy = Math.sin(p.aimA) * v + Math.cos(p.aimA) * sl; nx = ny = 0; p.trail.length = 0;
      } else
      if (p.dashT > 0) { p.dashT -= dt; p.vx = Math.cos(p.aimA) * 2400; p.vy = Math.sin(p.aimA) * 2400; p.trail.push([p.x, p.y]); if (p.trail.length > 6) p.trail.shift(); if (p.dashT <= 0) { p.vx *= 0.35; p.vy *= 0.35; } }
      else { if (p.trail.length) p.trail.shift(); p.vx += clamp(nx * sp - p.vx, -rate, rate); p.vy += clamp(ny * sp - p.vy, -rate, rate); }
      if (nx || ny) { p.aimA = Math.atan2(ny, nx); if (nx) p.facing = nx > 0 ? 1 : -1; }
      if (p.ghost) { p.x += p.vx * dt; p.y += p.vy * dt; }
      else {
        if (fl && fl.p.surface === 'belt') { const r = (fl.o.rot || 0) * Math.PI / 180 + (fl.o.flip ? Math.PI : 0); moveX(p, Math.cos(r) * 360 * dt, true); moveY(p, Math.sin(r) * 360 * dt, true, true); }
        wind(p, dt);
        if (moveX(p, p.vx * dt, true)) { if (p.dashT > 0 && p.hitS && p.hitS.role === 'breakable') breakBlock(p.hitS); p.vx = 0; }
        const vy0 = p.vy; moveY(p, p.vy * dt, true, true); if (p.bonk || (vy0 && !p.vy)) { const hs = p.bonk; if (p.dashT > 0 && hs && hs.role === 'breakable') breakBlock(hs); }
      }
      p.y = clamp(p.y, p.hh, scene.h - p.hh); p.grounded = true;
    }
    if (RU.wrap) { if (p.x < 0) { p.x += scene.w; p.px = p.x; iris = 0.5; } else if (p.x > scene.w) { p.x -= scene.w; p.px = p.x; iris = 0.5; } } else p.x = clamp(p.x, p.hw, scene.w - p.hw);
    if (RU.noBack && side) { backX = Math.max(backX, camX); if (p.x < backX + p.hw) { p.x = backX + p.hw; if (p.vx < 0) p.vx = 0; } }
    if (scene.scroll > 0 && side) { if (p.x < scrollX + p.hw) { p.x = scrollX + p.hw; for (const s of solids) if (blocks(s) && s.role !== 'valve' && !s.p.foeWall && ovl(p, s)) { hurt(true, p.x); break; } } p.x = Math.min(p.x, scrollX + vw - p.hw); }
    unstick(p);
    p.walk += Math.abs(p.vx) * dt * 0.022 + (side ? 0 : Math.abs(p.vy) * dt * 0.022);
    if (AU.steps && (p.grounded || !side) && !p.inWater && !p.sliding && !p.p.car) { stepT -= Math.hypot(p.vx, side ? 0 : p.vy) * dt; if (stepT < 0) { stepT = 210; sfx('step'); } }
    if (side && !p.ghost && p.y - p.hh > scene.h + 240) {
      if (has('parachute') && !p.usedChute) { p.usedChute = true; p.x = p.px = p.safeX; p.y = p.py = p.safeY - 6; p.vx = p.vy = 0; p.inv = Math.max(p.inv, 1); iris = 0.5; sfx('tele'); pop(p.x, p.y - 120, 'Saved by the parachute', '#7be3ff'); }
      else hurt(true, p.x, null, 2);
    }
    if (p.magnetT > 0 || has('magnet')) for (const e of ents) if (e.alive && e.role === 'coin') { const dx = p.x - e.x, dy = p.y - e.y, d = Math.hypot(dx, dy); if (d < 620 && d > 4) { e.x += dx / d * 1500 * dt; e.y += dy / d * 1500 * dt; e.px = e.x; e.py = e.y; } }
  }
  function recall() {                               // back to where the hero stood two seconds ago
    const p = player; if (p.dashCd > 0 || p.hist.length < 3) return;
    burst(p.x, p.y, '#7be3ff', 12, 500); const h = p.hist[0]; p.x = p.px = h[0]; p.y = p.py = h[1]; p.vx = p.vy = 0; p.hist = []; p.dashCd = 1; p.inv = Math.max(p.inv, 0.4); p.jumping = false; p.climb = false; p.hang = null; sfx('tele'); burst(p.x, p.y, '#7be3ff', 12, 500);
  }
  function hurt(pit, srcX, srcY, foe) {
    const p = player;
    if (state !== 'play' || ending || p.gone || p.ghost) return;
    if (!pit && (p.inv > 0 || p.starT > 0 || p.dashT > 0 || cheat.god)) return;
    if (!pit && p.shield) { p.shield = false; p.inv = 1; sfx('shieldpop'); burst(p.x, p.y, '#3f9bff', 14, 700); return; }
    if (!pit && foe && p.buff.ghost > 0) return;
    if (!pit && p.armorLeft > 0) { p.armorLeft--; p.inv = 1; sfx('shieldpop'); burst(p.x, p.y, '#c9d1d9', 12, 600); pop(p.x, p.y - 120, 'Armour', '#c9d1d9'); return; }
    if (!pit && RU.coinShield && purse > 0) { const n = Math.min(12, purse); purse = 0; p.inv = 1.4; sfx('hurt'); burst(p.x, p.y, '#ffc93c', n * 2, 1100); pop(p.x, p.y - 120, 'Saved by your coins', '#ffc93c'); p.vy = side ? -900 : p.vy; if (side) { p.vx = (p.x < srcX ? -1 : 1) * 600; p.kb = 0.18; p.grounded = false; } return; }
    const soft = (!pit && foe && RU.peaceful) || (pit && foe === 2 && RU.safePits);
    if (!soft) {
      if (!(cheat.god || settings.difficulty === 'relaxed')) lives--;
      hits++; sfx('hurt'); freeze = 0.08;
      if (settings.shake) shake = 0.22;
      rumble(180, 0.8);
      burst(p.x, clamp(p.y, 0, scene.h), '#ffffff', 12);
    }
    if (lives <= 0 && has('secondChance') && !p.usedChance) { p.usedChance = true; lives = 1; pop(p.x, clamp(p.y, 0, scene.h) - 120, 'Second chance', '#ffd23f'); sfx('life'); }
    if (lives <= 0) { p.gone = true; ending = 0.9; endKind = 'over'; audio.stopMusic(); audio.quiet(); sfx('over'); return; }
    p.inv = soft ? 0.5 : has('mercy') ? 3 : 1.4; p.climb = false; p.hang = null; p.zip = null; p.hist = []; p.dashT = 0; p.pounding = false;
    if (pit) { p.x = respawn.x; p.y = respawn.y; p.vx = p.vy = 0; p.px = p.x; p.py = p.y; p.jumping = false; if (scene.scroll > 0) scrollX = clamp(p.x - vw * 0.3, 0, Math.max(0, scene.w - vw)); iris = 0.7; updateCamera(0, true); return; }
    p.kb = 0.2; p.jumping = false;
    if (side) { p.vx = (p.x < srcX ? -1 : 1) * 640; p.vy = -jumpV().v0 * 0.55; p.grounded = false; }
    else { const dx = p.x - srcX, dy = p.y - (srcY == null ? p.y : srcY), d = Math.hypot(dx, dy) || 1; p.vx = dx / d * 900; p.vy = dy / d * 900; }
  }

  /* ---------- enemies ---------- */
  function standing(x, y) {
    for (const s of near(x, 10)) if (blocks(s) && s.role !== 'valve' && x > s.x - s.hw && x < s.x + s.hw && y > s.y - s.hh && y < s.y + s.hh) return true;
    for (const s of plats) if (s.alive && s.role === 'platform' && x > s.x - s.hw && x < s.x + s.hw && y > s.y - s.hh && y < s.y + s.hh) return true;
    for (const s of hills) if (inHill(s, x, y) || inHill(s, x, y + 60)) return true;
    return false;
  }
  function shootAt(e, aimed) {
    let a = e.dir > 0 ? 0 : Math.PI;
    if (aimed) a = Math.atan2(player.y - e.y, player.x - e.x);
    const n = clamp(Math.round(+e.p.fan || 1), 1, 9), lob = !!e.p.lob, v = lob ? 700 : 900;
    for (let i = 0; i < n; i++) { const b2 = a + (i - (n - 1) / 2) * 0.28; ebul.push({ x: e.x + Math.cos(b2) * e.hw, y: e.y - e.h * 0.08 + Math.sin(b2) * e.hh, vx: Math.cos(b2) * v, vy: Math.sin(b2) * v - (lob ? 1100 : 0), g: lob ? 2400 : 0, life: 4.5, seek: !!e.p.seek }); }
    sfx('zap');
  }
  function rest(e, dt) { e.px = e.x; e.py = e.y; if (side && !FLYERS.test(e.p.move || '')) { e.vy = Math.min(FEEL.maxFall, e.vy + 5600 * gmul * dt); moveY(e, e.vy * dt, false, false); } }
  const FLYERS = /fly|swoop|chase|dive|circle|sine|rise|rain|updown|blink|shy|bounce|bomber|stalk|slam|pop|ambush|crawl/;
  /* words over a piece when the hero comes near. A speech spot lets somebody else say them: the hero, the nearest enemy, the nearest person or one piece by name. */
  function sayTo(e) {
    const who = e.p.says ? e.p.who || 'here' : 'here'; if (!e.p.spot || who === 'here') return e; if (who === 'hero') return player;
    let best = null, far = 1e9; for (const q of ents) { if (!q.alive || q === e || q === player) continue; const fit = who === 'foe' ? q.role === 'enemy' && !(q.dying > 0) : who === 'person' ? q.role === 'sign' : q.o.id === who; if (!fit) continue; const d = Math.abs(q.x - e.x) + Math.abs(q.y - e.y); if (d < far) { far = d; best = q; } }
    return best || e;
  }
  function sayLine(e) { const L = String(e.p.says).split('\n\n'), line = String(L[e.sayI]), w = sayTo(e); w.saying = line; w.sayB = e.p.bub || ''; w.sayT = clamp(1.3 + line.split('').length * 0.055, 1.6, 9) * clamp(+e.p.sayTime || 1, 0.3, 4); w.sayA = 0; e.sayC = w.sayT + 0.12; sfx('say'); }
  function sayStep(dt) {
    for (const e of ents) {
      if (e.sayT > 0) { e.sayT -= dt; e.sayA += dt; }
      if (!e.p.says || !e.alive || e.gone > 0 || e.dying > 0) continue;
      if (e.sayOn) { e.sayC -= dt; if (e.sayC <= 0) { e.sayI += 1; if (e.sayI >= String(e.p.says).split('\n\n').length) { e.sayOn = false; e.sayDone = true; } else sayLine(e); } }
      const r = (+e.p.sayNear || 4) * TILE, near9 = e.p.spot ? Math.abs(player.x - e.x) < e.w / 2 + player.hw && Math.abs(player.y - e.y) < e.h / 2 + player.hh : Math.abs(player.x - e.x) < r && Math.abs(player.y - e.y) < r * 0.8;
      if (near9 && !e.sayIn && !e.sayOn && !(e.sayDone && e.p.sayOnce) && !ending) { e.sayOn = true; e.sayI = 0; sayLine(e); } e.sayIn = near9;
    }
  }
  /* a boss in phases: each starts at a share of its health and can change how it moves, shoots and calls for help. A pattern goes through several moves in turn. */
  function newMove(e, m) { if (!m || m === e.p.move) return; e.p.move = m; e.bx = e.x; e.by = e.y; e.st = 0; e.tm = 0; e.wait = 0.4; e.vy = 0; e.s.spin = 0; e.s.sy = 1; }
  function bossPlan(e, dt) {
    let n = 1; for (const k of [2, 3, 4]) if (+e.p['ph' + k + 'At'] > 0 && e.hp <= e.hp0 * clamp(+e.p['ph' + k + 'At'], 1, 99) / 100) n = k;
    if (!e.ph) { e.ph = 1; e.pat0 = e.p.pat || ''; e.secs0 = +e.p.patSecs || 4; e.patT = 0; e.patI = 0; }
    if (n > e.ph) {
      e.ph = n; const q = 'ph' + n; e.s.rage = true; e.wakeT = 0.9; e.hurtT = 0.9; e.patT = 0; e.patI = 0;
      newMove(e, e.p[q + 'Move']); if (+e.p[q + 'Speed'] > 0) e.p.speed = +e.p[q + 'Speed']; if (+e.p[q + 'Rate'] > 0) { e.p.rate = +e.p[q + 'Rate']; e.p.shoots = true; } if (+e.p[q + 'Ring'] > 0) e.p.ring = +e.p[q + 'Ring']; e.p.pat = e.p[q + 'Pat'] || ''; 
      const call = e.p[q + 'Call']; if (call && call !== 'none') for (const d of [-1, 1]) { const k = makeEnt(makeObject(call, e.x + d * (e.hw + 150), e.y - 60)); k.kid = true; k.dir = d; spawnQ.push(k); }
      if (e.p[q + 'Say']) { e.saying = String(e.p[q + 'Say']); e.sayT = 3.2; } sfx('bossin'); if (settings.shake) shake = 0.4; burst(e.x, e.y, '#ffb13b', 24, 900);
    }
    if (e.p.pat) { const L = String(e.p.pat).split(','); e.patT += dt; if (e.patT >= Math.max(0.5, +e.p.patSecs || 4)) { e.patT = 0; e.patI = (e.patI + 1) % L.length; newMove(e, L[e.patI]); } else if (e.patI === 0 && e.patT <= dt) newMove(e, L[0]); }
  }
  const sameRoom = e => side || !RU.tall || (Math.floor(e.x / vw) === Math.floor(player.x / vw) && Math.floor(e.y / vh) === Math.floor(player.y / vh));   // an adventure is split into screens, and nothing follows from one into the next
  function stepEnemy(e, dt) {
    if (e.dying > 0) { e.dying -= dt; e.s.sy = Math.max(0.08, e.dying / 0.25); if (e.dying <= 0) { e.alive = false; if (RU.respawnFoes > 0 && !e.kid) e.backT = RU.respawnFoes; else if (+e.p.revive > 0 && !e.revived) { e.revived = true; e.backT = +e.p.revive; e.bx = e.x; e.by = e.y; } } return; }
    if (e.hurtT > 0) e.hurtT -= dt;
    e.s.blink = e.hurtT > 0 && Math.floor(e.hurtT * 20) % 2 === 0;
    e.s.frozen = frozenT > 0;
    if (e.iceT > 0) { e.iceT -= dt; e.s.frozen = true; }
    if (frozenT > 0 || e.iceT > 0) { e.px = e.x; e.py = e.y; return; }
    if (e.p.wakes && e.p.wakes !== 'none' && !e.awake) { if (chanOn[e.p.wakes]) { e.awake = true; e.s.nap = false; sfx('pop'); burst(e.x, e.y - e.hh, '#ffffff', 6, 300); } else { e.s.nap = true; rest(e, dt); return; } }
    if (zones.field.length) { const z = zoneAt(zones.field, e); e.s.nap = !!(z && z.p.kind === 'calm' && active(z)); if (e.s.nap) { rest(e, dt); return; } }
    if (e.stunT > 0) { e.stunT -= dt; e.s.nap = e.stunT > 0; rest(e, dt); return; }
    if (e.kbx) { e.x0 = e.x; if (moveX(e, e.kbx * dt, false)) e.kbx = 0; else e.kbx *= Math.exp(-dt * 5); if (Math.abs(e.kbx) < 60) e.kbx = 0; }
    if (e.p.boss || e.p.pat) { bossPlan(e, dt); if (e.wakeT > 0) { e.wakeT -= dt; rest(e, dt); return; } }
    if (+e.p.phase > 0) e.ghosted = Math.floor(tLevel / +e.p.phase) % 2 === 1;
    if (e.arrive) { e.px = e.x; e.py = e.y; }
    const P = e.p, sp = clamp(+P.speed || 0, 0, 3000) * (RU.enemySpeed > 0 ? RU.enemySpeed : 1) * (e.s.rage ? 1.5 : 1), mv = P.move || 'patrol';
    const seen = !player.gone && !player.ghost && !(player.buff.invis > 0) && !(has('camouflage') && player.stillT > 0.4) && sameRoom(e);
    if (+P.pull > 0 && seen && !player.inCannon) { const dx = e.x - player.x, d = Math.hypot(dx, e.y - player.y); if (d < 1000 && Math.abs(dx) > 40) moveX(player, Math.sign(dx) * clamp(+P.pull, 0, 1500) * dt, false); }
    if (+P.ring > 0) { e.ringT = (e.ringT || 0) + dt; if (e.ringT >= clamp(+P.rate || 2.2, 0.4, 30) && seen && Math.hypot(player.x - e.x, player.y - e.y) < 2600) { e.ringT = 0; const n = clamp(Math.round(+P.ring), 3, 16); for (let i = 0; i < n; i++) { const a = i / n * TAU; ebul.push({ x: e.x + Math.cos(a) * e.hw, y: e.y + Math.sin(a) * e.hh, vx: Math.cos(a) * 700, vy: Math.sin(a) * 700, life: 3 }); } sfx('zap'); } }
    if (+P.heal > 0 && e.hp < e.hp0) { e.healT = (e.healT || 0) + dt; if (e.healT >= +P.heal) { e.healT = 0; e.hp++; pop(e.x, e.y - e.hh, '+1', '#57c27a'); } }
    if (+P.summon > 0) { e.sumT = (e.sumT || 0) + dt; e.brood = (e.brood || []).filter(k => k.alive); if (e.sumT >= +P.summon && e.brood.length < 3 && seen) { e.sumT = 0; const k = makeEnt(makeObject('en-slime', e.x, e.y - 10)); k.kid = true; k.dir = e.dir; k.vy = -700; e.brood.push(k); spawnQ.push(k); sfx('pop'); burst(e.x, e.y, e.o.color2, 6, 300); } }
    if (P.trail) { e.trT = (e.trT || 0) + dt; if (e.trT >= 0.5 && Math.abs(e.x - (e.trX == null ? e.bx : e.trX)) > 100) { e.trT = 0; e.trX = e.x; const k = makeEnt(makeObject('lv-lava', e.x, e.y + e.hoy + e.hh - 18, { w: 110, h: 36 })); k.ttl = 2.5; spawnQ.push(k); } }
    if (P.shoots && mv !== 'turret') { e.cool -= dt; if (e.cool <= 0 && seen && Math.hypot(player.x - e.x, player.y - e.y) < 2200) { shootAt(e, P.aim !== false); e.cool = clamp(+P.rate || 2.2, 0.4, 30); } }
    if (mv === 'turret') {
      const near = Math.hypot(player.x - e.x, player.y - e.y) < 2600 && seen;
      if (P.aim !== false && near) { e.s.aimA = Math.atan2(player.y - e.y, (player.x - e.x)) ; e.s.facing = 1; } else { e.s.aimA = e.dir > 0 ? 0 : Math.PI; e.s.facing = 1; }
      if (near || P.aim === false) e.cool -= dt;
      e.s.charge = e.cool < 0.5 ? 1 - Math.max(0, e.cool) / 0.5 : 0;
      if (e.burstN > 0) { e.burstT -= dt; if (e.burstT <= 0) { shootAt(e, P.aim !== false && near); e.burstN--; e.burstT = 0.14; } }
      if (e.cool <= 0) { shootAt(e, P.aim !== false && near); e.cool = clamp(+P.rate || 2.2, 0.4, 30); if (+P.burst > 1) { e.burstN = Math.round(P.burst) - 1; e.burstT = 0.14; } }
      if (!e.m) return;
    }
    if (e.m) { if (mv !== 'turret') e.s.facing = 1; return; }
    e.px = e.x; e.py = e.y;
    const carry = () => { const g = e.ground; if (g && g.alive) { if (g.mdx || g.mdy) { e.x += g.mdx; e.y += g.mdy; } const sf = g.p.surface; if (sf === 'beltR' || sf === 'beltL') e.x += beltDir(g) * 320 * dt; } };
    const fall = () => { if (side) { e.vy = Math.min(FEEL.maxFall, e.vy + 5600 * gmul * dt); moveY(e, e.vy * dt, false, false); } };
    const edge = () => side && e.grounded && !standing(e.x + e.dir * (e.hw + 8), e.y + e.hoy + e.hh + 14);
    const bounds = () => e.x - e.hw < 0 || e.x + e.hw > scene.w;
    if (mv === 'patrol') {
      carry(); fall();
      let turn = !!moveX(e, e.dir * sp * dt, false);
      if (!turn && edge()) { turn = true; e.x = e.px; }
      const rg = +P.range || 0;
      if (!turn && rg > 0 && (e.x - e.bx) * e.dir > rg) turn = true;
      if (!turn && bounds()) { turn = true; e.x = e.px; }
      if (turn) e.dir = -e.dir;
    } else if (mv === 'hop') {
      carry(); const was = e.grounded; fall();
      if (e.grounded) { e.wait -= dt; if (e.wait <= 0) { e.vy = -1750 * Math.sqrt(gmul); e.wait = 0.8; e.grounded = false; } }
      else if (moveX(e, e.dir * sp * dt, false) || bounds()) { e.dir = -e.dir; e.x = clamp(e.x, e.hw, scene.w - e.hw); }
      e.s.vy = e.grounded ? 0 : e.vy;
      if (!side) { e.wait -= dt; if (moveX(e, e.dir * sp * dt, false) || bounds()) e.dir = -e.dir; }
    } else if (mv === 'charge') {
      carry(); fall();
      const dx = player.x - e.x, sees = seen && Math.abs(dx) < 950 && Math.sign(dx) === e.dir && Math.abs(player.y - e.y) < 170;
      if (e.st === 0) { let turn = !!moveX(e, e.dir * sp * 0.5 * dt, false); if (!turn && edge()) { turn = true; e.x = e.px; } if (!turn && bounds()) { turn = true; e.x = e.px; } if (turn) e.dir = -e.dir; else if (sees) { e.st = 1; e.tm = 0.45; } }
      else if (e.st === 1) { e.tm -= dt; if (e.tm <= 0) e.st = 2; }
      else if (e.st === 2) { if (moveX(e, e.dir * sp * 3.2 * dt, false) || edge() || bounds()) { e.x = edge() || bounds() ? e.px : e.x; e.st = 3; e.tm = 0.7; if (settings.shake) shake = Math.max(shake, 0.08); } }
      else { e.tm -= dt; if (e.tm <= 0) e.st = 0; }
      e.s.charge = e.st === 1 || e.st === 2 ? 1 : 0;
    } else if (mv === 'fly') {
      const rg = +P.range || 360;
      if (moveX(e, e.dir * sp * dt, false) || (e.x - e.bx) * e.dir > rg || bounds()) e.dir = -e.dir;
      e.y = e.by + Math.sin(tLevel * 2.4 + e.bx * 0.01) * 36;
    } else if (mv === 'chase' || mv === 'swoop') {
      let dx = player.x - e.x, dy = player.y - e.y, d = Math.hypot(dx, dy), k = 1;
      const want = mv === 'chase' ? d < 1500 && sameRoom(e) : (Math.abs(dx) < 900 && dy > -60 && dy < 1000);
      if (!want || !seen) { dx = e.bx - e.x; dy = e.by - e.y; d = Math.hypot(dx, dy); k = 0.6; }
      if (d > 4 && RU.tall && !side) { moveX(e, dx / d * sp * k * dt, false); moveY(e, dy / d * sp * k * dt, false, false); e.dir = dx > 0 ? 1 : -1; } else if (d > 4) { e.x += dx / d * sp * k * dt; e.y += dy / d * sp * k * dt; if (Math.abs(dx) > 6) e.dir = dx > 0 ? 1 : -1; }
    } else if (mv === 'walker') {                     // walks toward the player and stops at edges
      carry(); fall();
      const dx = player.x - e.x, sees = seen && Math.abs(dx) < 1500 && Math.abs(player.y - e.y) < 400;
      if (sees && Math.abs(dx) > 30) { e.dir = dx > 0 ? 1 : -1; if (moveX(e, e.dir * sp * dt, false) || edge() || bounds()) e.x = e.px; }
    } else if (mv === 'jumper') {                     // walks, and jumps what is in the way
      carry(); fall();
      const blocked = !!moveX(e, e.dir * sp * dt, false);
      const ax = e.x + e.dir * (e.hw + 8), fy = e.y + e.hoy + e.hh, pit = e.grounded && ![14, 134, 254, 374].some(k => standing(ax, fy + k));
      if (e.grounded) { if (blocked || pit) { if (e.tried) { e.dir = -e.dir; e.tried = false; } else { e.vy = -1900 * Math.sqrt(gmul); e.grounded = false; e.tried = true; } } else e.tried = false; }
      if (bounds()) { e.dir = -e.dir; e.x = e.px; }
    } else if (mv === 'sine') {
      const rg = +P.range || 600;
      if (moveX(e, e.dir * sp * dt, false) || (e.x - e.bx) * e.dir > rg || bounds()) e.dir = -e.dir;
      e.y = e.by + Math.sin(tLevel * 3 + e.bx * 0.01) * (+P.amp || 240);
    } else if (mv === 'circle') {
      const r = +P.range || 300, w = (sp || 300) / r; e.x = e.bx + Math.cos(tLevel * w) * r; e.y = e.by + Math.sin(tLevel * w) * r; e.dir = Math.sin(tLevel * w) < 0 ? 1 : -1;
    } else if (mv === 'dive') {                       // waits, then throws itself at where the player was
      if (!e.st) { const d = Math.hypot(player.x - e.x, player.y - e.y) || 1; if (seen && d < 1300) { e.dvx = (player.x - e.x) / d; e.dvy = (player.y - e.y) / d; e.st = 1; e.tm = 0.4; } }
      else if (e.tm > 0) e.tm -= dt;
      else { e.x += e.dvx * sp * 2.2 * dt; e.y += e.dvy * sp * 2.2 * dt; e.dir = e.dvx > 0 ? 1 : -1; if (standing(e.x, e.y) || e.x < -200 || e.x > scene.w + 200 || e.y < -400 || e.y > scene.h + 200) { burst(e.x, e.y, e.o.color, 10, 500); e.alive = false; } }
      e.s.charge = e.st && e.tm > 0 ? 1 : 0;
    } else if (mv === 'bomber') {                     // flies over and drops things
      const rg = +P.range || 720;
      if (moveX(e, e.dir * sp * dt, false) || (e.x - e.bx) * e.dir > rg || bounds()) e.dir = -e.dir;
      e.cool -= dt; if (e.cool <= 0 && seen && Math.abs(player.x - e.x) < 110 && player.y > e.y) { ebul.push({ x: e.x, y: e.y + e.hh, vx: 0, vy: 200, g: 2400, life: 4 }); sfx('zap'); e.cool = clamp(+P.rate || 1.2, 0.4, 30); }
    } else if (mv === 'shy') {                        // only moves while the player looks away
      const dx = player.x - e.x, dy = player.y - e.y, d = Math.hypot(dx, dy), looked = Math.sign(e.x - player.x) === player.facing;
      e.s.shy = looked;
      if (!looked && seen && d < 1700 && d > 4) { e.x += dx / d * sp * dt; e.y += dy / d * sp * dt; e.dir = dx > 0 ? 1 : -1; }
    } else if (mv === 'bounce') {                     // drifts on a slant and bounces off everything
      if (!e.bvx) { e.bvx = e.dir; e.bvy = 1; }
      e.x += e.bvx * sp * dt; e.y += e.bvy * sp * dt;
      if (standing(e.x + e.bvx * e.hw, e.y) || e.x - e.hw < 0 || e.x + e.hw > scene.w) { e.bvx = -e.bvx; e.x += e.bvx * sp * dt * 2; }
      if (standing(e.x, e.y + e.bvy * e.hh) || e.y - e.hh < 0 || e.y + e.hh > scene.h) { e.bvy = -e.bvy; e.y += e.bvy * sp * dt * 2; }
      e.dir = e.bvx;
    } else if (mv === 'slam') {                       // waits overhead, drops when the player walks under, climbs back
      if (e.st === 0) { if (seen && Math.abs(player.x - e.x) < e.hw + 150 && player.y > e.y) { e.st = 1; e.vy = 0; } }
      else if (e.st === 1) { e.vy = Math.min(3200, e.vy + 9000 * dt); moveY(e, e.vy * dt, false, false); if (e.grounded || e.y > scene.h) { e.st = 2; e.tm = 0.7; if (settings.shake) shake = Math.max(shake, 0.12); sfx('stomp'); } }
      else if (e.st === 2) { e.tm -= dt; if (e.tm <= 0) e.st = 3; }
      else { e.y -= (sp || 300) * dt; if (e.y <= e.by) { e.y = e.by; e.st = 0; } }
      e.s.charge = e.st === 1 ? 1 : 0;
    } else if (mv === 'mimic') {                      // does what the player does, the other way round
      carry(); fall(); if (Math.abs(player.vx) > 30 && !player.gone) { e.dir = player.vx > 0 ? -1 : 1; if (moveX(e, -player.vx * (sp > 0 ? clamp(sp / 300, 0.2, 2) : 1) * dt, false) || bounds()) e.x = e.px; }
    } else if (mv === 'rise') { e.y -= sp * dt; e.x = e.bx + Math.sin(tLevel * 2 + e.by) * 40; if (e.y < -e.hh) { e.y = scene.h + e.hh; e.py = e.y; }
    } else if (mv === 'rain') { e.y += sp * dt; if (e.y > scene.h + e.hh) { e.y = -e.hh; e.py = e.y; }
    } else if (mv === 'updown') {
      if (!e.vd) e.vd = 1; const rg = +P.range || 360; e.y += e.vd * sp * dt;
      if ((e.y - e.by) * e.vd > rg || standing(e.x, e.y + e.vd * (e.hh + 4))) { e.vd = -e.vd; e.y = e.py; }
    } else if (mv === 'stalk') {                      // keeps its distance and circles the player
      const R0 = +P.range || 520; if (e.stA == null) e.stA = Math.atan2(e.y - player.y, e.x - player.x); e.stA += sp / R0 * dt;
      const tx = seen ? player.x + Math.cos(e.stA) * R0 : e.bx, ty = seen ? player.y + Math.sin(e.stA) * R0 * 0.8 : e.by, dx = tx - e.x, dy = ty - e.y, d = Math.hypot(dx, dy);
      if (d > 4) { const v = Math.min(d, sp * 1.6 * dt); e.x += dx / d * v; e.y += dy / d * v; } e.dir = player.x > e.x ? 1 : -1;
    } else if (mv === 'crawl') {                      // follows the surface it is on: along floors, up walls, under ceilings
      if (!e.cn) { e.cn = [0, 1]; e.cr = Math.min(e.hw, e.hh); for (let i = 0; i < 60 && !standing(e.x, e.y + e.cr + 6); i++) { e.y += 8; } }
      const n = e.cn, r = e.cr, t = e.dir > 0 ? [n[1], -n[0]] : [-n[1], n[0]]; e.x += t[0] * sp * dt; e.y += t[1] * sp * dt; e.px = e.x; e.py = e.y;
      if (standing(e.x + t[0] * (r + 4), e.y + t[1] * (r + 4))) e.cn = t;                                   // a wall ahead: climb it
      else if (!standing(e.x + n[0] * (r + 8), e.y + n[1] * (r + 8))) { if (e.lost) { e.x += n[0] * r + t[0] * 2; e.y += n[1] * r + t[1] * 2; e.x += n[0] * 6; e.y += n[1] * 6; e.cn = [-t[0], -t[1]]; e.lost = false; } else { e.x += t[0] * r; e.y += t[1] * r; e.lost = true; } }   // the edge: go round it
      else e.lost = false;
      e.s.spin = Math.atan2(-e.cn[0], e.cn[1]) * 180 / Math.PI;
    } else if (mv === 'leap') {                       // sits, then jumps at the player
      carry(); fall(); const dx = player.x - e.x;
      if (e.grounded) { e.lvx = 0; e.wait -= dt; if (dx) e.dir = dx > 0 ? 1 : -1; e.s.charge = e.wait < 0.3 ? 1 : 0; if (e.wait <= 0 && seen && Math.abs(dx) < (+P.range || 1100)) { e.vy = -1800 * Math.sqrt(gmul); e.lvx = clamp(dx * 1.4, -sp * 3, sp * 3); e.wait = 1.1; e.grounded = false; } }
      else if (moveX(e, (e.lvx || 0) * dt, false) || bounds()) { e.x = clamp(e.x, e.hw, scene.w - e.hw); e.lvx = 0; }
    } else if (mv === 'roll') {                       // picks up speed until it hits something
      carry(); fall(); e.rv = Math.min((e.rv || sp) + sp * 0.8 * dt, sp * 4);
      if (moveX(e, e.dir * e.rv * dt, false) || bounds()) { e.x = bounds() ? e.px : e.x; e.dir = -e.dir; e.rv = sp; if (settings.shake) shake = Math.max(shake, 0.06); }
      e.s.spin = ((e.s.spin || 0) + e.dir * e.rv * dt * 0.7) % 360;
    } else if (mv === 'guard') {                      // keeps between its post and the player, never far from the post
      carry(); fall(); const rg = +P.range || 480, tx = seen && Math.abs(player.x - e.bx) < rg * 2.5 ? clamp(player.x, e.bx - rg, e.bx + rg) : e.bx, dx = tx - e.x;
      if (Math.abs(dx) > 8) { e.dir = dx > 0 ? 1 : -1; if (moveX(e, clamp(dx, -sp * dt, sp * dt), false) || edge() || bounds()) e.x = e.px; }
    } else if (mv === 'pop') {                        // rises out of its hole and sinks back
      const rg = +P.range || 200, ph = (tLevel + e.bx * 0.003) % 4.5, k = ph < 1 ? ph : ph < 2 ? 1 : ph < 3 ? 3 - ph : 0;
      e.y = e.by - rg * k;
    } else if (mv === 'flee') {                       // runs from the player
      carry(); fall();
      const dx = player.x - e.x;
      if (seen && Math.abs(dx) < 900) { e.dir = dx > 0 ? -1 : 1; if (moveX(e, e.dir * sp * dt, false) || edge() || bounds()) e.x = e.px; }
    } else if (mv === 'ambush') {                     // sits still until the player comes close, then gives chase
      const dx = player.x - e.x, dy = player.y - e.y, d = Math.hypot(dx, dy);
      if (!e.st && seen && d < (+P.range || 600)) { e.st = 1; sfx('pop'); burst(e.x, e.y, e.o.color, 8, 400); }
      if (e.st && seen && d > 4) { e.x += dx / d * sp * dt; e.y += dy / d * sp * dt; e.dir = dx > 0 ? 1 : -1; }
    } else if (mv === 'blink') {                      // vanishes and turns up somewhere near the player
      e.cool -= dt;
      if (e.cool <= 0 && seen) { e.cool = clamp(+P.rate || 2.5, 0.6, 30); burst(e.x, e.y, e.o.color, 8, 400); const a = Math.random() * TAU; e.x = clamp(player.x + Math.cos(a) * 420, e.hw, scene.w - e.hw); e.y = clamp(player.y - 60 - Math.abs(Math.sin(a)) * 300, e.hh, scene.h - e.hh); e.px = e.x; e.py = e.y; burst(e.x, e.y, e.o.color, 8, 400); sfx('tele'); }
    }
    if (P.syncJump && side) { if (mv === 'still') { carry(); fall(); } if (heroJump > 0 && e.grounded) { e.vy = -1900 * Math.sqrt(gmul); e.grounded = false; } }
    if (e.y > scene.h + 800) e.alive = false;
    e.s.facing = mv === 'crawl' || mv === 'roll' ? 1 : e.dir;
  }
  function killEnemy(e) {
    e.dying = 0.25; e.hp = 0; tally(e); sfx('stomp', e.p.snd); freeze = Math.max(freeze, 0.04);
    if (e.p.boom) explode(e.x, e.y, 300, true);
    if (RU.killTime > 0 && scene.timeLimit) { timeLeft += +RU.killTime; pop(e.x, e.y - e.hh - 60, '+' + RU.killTime + ' s', '#ffe08a'); }
    { const kind = { coin: 'it-coin', gem: 'it-gem', heart: 'it-heart', key: 'it-key', star: 'pu-power' }[e.p.drops] || (RU.enemyCoins ? 'it-coin' : null); if (kind) { const k = makeEnt(makeObject(kind, e.x, e.y)); k.hop = 0.4; spawnQ.push(k); if (kind === 'it-coin' || kind === 'it-gem') coinsTotal++; } }
    if (e.p.drops === 'luck') luckDrop(e.x, e.y); if (+e.p.bounty > 0) addScore(Math.round(+e.p.bounty), e.x, e.y - e.hh - 50);
    if (has('rush')) { player.speedT = Math.max(player.speedT, 3); }
    if (has('killJump')) { player.airJumps = Math.max(player.airJumps, 1); player.airDash = true; }
    kills++; if (+player.p.vampire > 0 && kills % Math.round(player.p.vampire) === 0 && lives < 9) { lives++; pop(player.x, player.y - 120, '+1 heart', '#ff8da3'); }
    burst(e.x, e.y, e.o.color, 10, 600);
    if (e.p.split && !e.kid && e.w > 60) for (const d of [-1, 1]) { const o = JSON.parse(JSON.stringify(e.o)); o.id = uid(); o.w = Math.round(e.w * 0.66); o.h = Math.round(e.h * 0.66); o.x = e.x + d * e.hw * 0.6; o.y = e.y; o.flip = d < 0; const k = makeEnt(o); k.kid = true; k.vy = -900; k.hp = 1; spawnQ.push(k); }
  }
  function hitEnemy(e, n) {
    if (e.hurtT > 0 || e.dying > 0) return false;
    if (!e.p.aura) for (const q of ents) if (q !== e && q.alive && q.role === 'enemy' && q.p.aura && !(q.dying > 0) && Math.hypot(q.x - e.x, q.y - e.y) < 900) { e.hurtT = 0.3; sfx('tick'); pop(e.x, e.y - e.hh, 'Protected', '#7be3ff'); return false; }
    e.hp -= n;
    if (e.hp <= 0) { killEnemy(e); return true; }
    if (e.p.grow && e.w < 700) { const f = 1.25, dh = (e.hoy + e.hh) * (f - 1); e.w *= f; e.h *= f; e.o.w = e.w; e.o.h = e.h; e.hw *= f; e.hh *= f; e.hoy *= f; e.y -= dh; e.py = e.y; }
    if (e.p.boss) e.s.rage = e.hp <= e.hp0 / 2;
    e.hurtT = 0.35; sfx('stomp'); burst(e.x, e.y, '#ffffff', 5, 400); pop(e.x, e.y - e.hh, e.hp + ' left', '#ffffff'); return true;
  }
  function stepSpawner(e, dt) {
    e.kids = e.kids.filter(k => k.alive);
    const near = Math.hypot(player.x - e.x, player.y - e.y) < 2800;
    if (!near || !active(e) || e.kids.length >= clamp(+e.p.max || 3, 1, 12) || frozenT > 0) { e.s.charge = 0; return; }
    e.cool -= dt; e.s.charge = e.cool < 0.6 ? 1 : 0;
    if (e.cool <= 0) { e.cool = clamp(+e.p.every || 5, 1, 120); const kind = CAT_BY_ID[e.p.kind] && CAT_BY_ID[e.p.kind].role === 'enemy' ? e.p.kind : 'en-slime'; const k = makeEnt(makeObject(kind, e.x, e.y - 10)); k.dir = player.x > e.x ? 1 : -1; k.vy = -700; e.kids.push(k); spawnQ.push(k); sfx('pop'); burst(e.x, e.y, e.o.color2, 6, 300); }
  }
  function hazardOn(e) {
    const on = +e.p.on || 0, off = +e.p.off || 0;
    if (on <= 0 || off <= 0) { e.s.off = false; return true; }
    const ph = tLevel % (on + off); e.s.off = ph >= on; e.s.warn = ph >= on + off - 0.45;
    return ph < on;
  }

  /* ---------- what happens when the player touches things ---------- */
  function nextIx(i) { let j = i + 1; while (j < project.scenes.length && onlySecret(j)) j++; return j; }
  function onlySecret(j) { const to = (sc, secret) => (sc.objects || []).some(g => g.role === 'goal' && g.p && !!g.p.secret === secret && Math.round(+g.p.toLevel || 0) === j + 1); return project.scenes.some(sc => to(sc, true)) && !project.scenes.some(sc => to(sc, false)); }
  function finishLevel(x, y, to) {
    jumpTo = to > 0 && to <= project.scenes.length && to - 1 !== sceneIx ? to - 1 : -1;
    ending = 1.1; endKind = jumpTo < 0 && nextIx(sceneIx) >= project.scenes.length ? 'won' : 'done'; audio.stopMusic(); sfx('win'); burst(x, y, project.accent, 26, 900); burst(player.x, player.y, '#ffffff', 12, 700); addScore(100, x, y);
    if (RU.timeBonus > 0 && scene.timeLimit > 0 && timeLeft > 0) { const n = Math.round(timeLeft * RU.timeBonus); addScore(n); pop(player.x, player.y - 410, 'Time left +' + n, '#ffe08a'); }
    if (RU.par > 0 && levelTime <= RU.par) { addScore(500); pop(player.x, player.y - 200, 'Under par +500', '#ffd23f'); }
    if (RU.bonusAll && coinsTotal > 0 && coinsGot >= coinsTotal) { addScore(300); pop(player.x, player.y - 270, 'Perfect +300', '#7be3ff'); }
    if (RU.bonusNoHit && hits === 0) { addScore(300); pop(player.x, player.y - 340, 'No hits +300', '#57c27a'); }
  }
  function useKey(lock) {                          // a plain lock takes any key; a coloured lock only its own
    const want = lock && lock !== 'any' ? lock : '', bag = want ? want : (keyBag[''] > 0 ? '' : Object.keys(keyBag).find(k => keyBag[k] > 0));
    if (bag == null || !(keyBag[bag] > 0) || keys <= 0) return false;
    keyBag[bag]--; keys--; return true;
  }
  function give(kind, e) {
    const p = player; if (kitGive(kind, e)) return;
    if (kind === 'heart') { lives = Math.min(p.p.kit ? topHearts() : 9, lives + 1); sfx('life'); } else if (kind === 'key') { keys++; keyBag[''] = (keyBag[''] || 0) + 1; sfx('key'); } else if (kind === 'coins') addScore(50); else if (kind === 'shield') p.shield = true; else if (kind === 'star') p.starT = 8;
    pop(e.x, e.y - e.hh - 40, { heart: '+1 heart', key: 'A key', coins: '+50', shield: 'Shield', star: 'Power star' }[kind] || '', '#ffd23f');
  }
  const PNAME = { chill: 'Chilled', shield: 'Shield', speed: 'Speed', magnet: 'Magnet', star: 'Power star', feather: 'High jump', blaster: 'Blaster', jet: 'Jet pack: hold jump', freeze: 'Freeze', double: 'Double points', heal: 'Full hearts', ghost: 'Ghost: enemies pass through', spread: 'Spread shot', rapid: 'Rapid fire', pierce: 'Piercing shots', homing: 'Seeking shots', bounce: 'Bouncing shots', bomb: 'Bombs', wings: 'Wings: jump in the air', slow: 'Slow motion', invis: 'Unseen', nuke: 'Clear the screen', coins: 'Coin shower', jump: 'One more air jump', save: 'Saved here', dizzy: 'Dizzy!', heavy: 'Heavy!', bubble: 'Bubble', wallClimb: 'Climbing gloves', tiny: 'Tiny', giant: 'Giant', forward: 'Ahead to the next checkpoint', midas: 'Enemies turn to coins' };
  function givePower(k, secs, e) {
    const p = player;
    if (k === 'mystery') { const l = ['shield', 'speed', 'star', 'feather', 'heal', 'ghost', 'spread', 'wings', 'slow', 'coins', 'jump', 'dizzy', 'heavy']; k = l[Math.floor(Math.random() * l.length)]; }
    lastPower = k; if (kitGive(k, e)) return;
    if (k === 'shield') p.shield = true; else if (k === 'speed') p.speedT = secs; else if (k === 'magnet') p.magnetT = secs; else if (k === 'star') p.starT = secs; else if (k === 'feather') p.featherT = secs; else if (k === 'blaster') { p.blasterT = secs; $('.gds-tb[data-b="fire"]').hidden = false; }
    else if (k === 'jet') p.jetT = secs; else if (k === 'freeze') frozenT = secs; else if (k === 'double') doubleT = secs; else if (k === 'time') { if (scene.timeLimit) timeLeft += secs; else addScore(100, e.x, e.y); }
    else if (k === 'heal') lives = Math.max(lives, project.lives);
    else if (k === 'slow') slowT = secs;
    else if (k === 'nuke') { if (settings.shake) shake = 0.3; sfx('boom'); for (const q of ents) if (q.alive && q.role === 'enemy' && !(q.dying > 0) && Math.abs(q.x - p.x) < vw * 0.6 && Math.abs(q.y - p.y) < vh * 0.7) { killEnemy(q); addScore(50, q.x, q.y); } }
    else if (k === 'coins') { for (let i = 0; i < 8; i++) { const q = makeEnt(makeObject('it-coin', clamp(p.x + (i - 3.5) * 110, 60, scene.w - 60), p.y - 240 - Math.sin(i / 7 * Math.PI) * 160)); spawnQ.push(q); } coinsTotal += 8; }
    else if (k === 'jump') { p.bonusJumps++; p.airJumps++; }
    else if (k === 'save') respawn = { x: p.x, y: p.y };
    else if (k === 'forward') { let best = null; for (const q of ents) if (q.alive && q.role === 'checkpoint' && !q.s.on && q.x > p.x + 60 && (!best || q.x < best.x)) best = q; if (best) { p.x = p.px = best.x; p.y = p.py = best.y + best.h / 2 - p.hh - p.hoy - 2; p.vx = p.vy = 0; iris = 0.6; sfx('tele'); updateCamera(0, true); } else addScore(100, e.x, e.y); }
    else if (k === 'midas') { for (const q of ents) if (q.alive && q.role === 'enemy' && !(q.dying > 0) && !q.p.boss && Math.abs(q.x - p.x) < vw * 0.6 && Math.abs(q.y - p.y) < vh * 0.7) { q.alive = false; burst(q.x, q.y, '#ffc93c', 12, 600); kills++; spawnQ.push(makeEnt(makeObject('it-coin', q.x, q.y))); coinsTotal++; } }
    else if (k === 'tiny' || k === 'giant') { p.buff.tiny = 0; p.buff.giant = 0; p.buff[k] = secs; }
    else if (k in PNAME) { p.buff[k] = secs; if (WEAP.indexOf(k) >= 0 || k === 'bomb') $('.gds-tb[data-b="fire"]').hidden = false; }
    pop(e.x, e.y - 40, k === 'time' ? '+' + secs + ' seconds' : PNAME[k] || 'Power', e.o.color);
  }
  function rulesStep(dt) {
    const p = player;
    for (let i = bombs.length - 1; i >= 0; i--) { const b = bombs[i]; b.t -= dt; if (b.t <= 0) { bombs.splice(i, 1); if (b.e) b.e.alive = false; explode(b.x, b.y, 340, !!b.e || !!b.bad); } }
    if (RU.winCount && RU.winCount !== 'none' && enough(RU.winCount, 'least', Math.round(+RU.winN || 1))) return finishLevel(p.x, p.y);
    if (RU.survive > 0 && levelTime >= RU.survive) return finishLevel(p.x, p.y);
    if (RU.goalScore > 0 && score - score0 >= RU.goalScore) return finishLevel(p.x, p.y);
    if (RU.goalCoins > 0 && coinsGot >= RU.goalCoins) return finishLevel(p.x, p.y);
    if (RU.clearFoes && foes0 > 0 && !ents.some(e => e.alive && e.role === 'enemy')) return finishLevel(p.x, p.y);
    if (RU.goalKills > 0 && kills >= RU.goalKills) return finishLevel(p.x, p.y);
    if (RU.goalFar > 0 && p.x >= RU.goalFar * TILE) return finishLevel(p.x, p.y);
    if (RU.goalSwitches && switches.length && switches.every(q => q.on)) return finishLevel(p.x, p.y);
    if (RU.goalBreak && brk0 > 0 && !ents.some(q => q.alive && q.role === 'breakable')) return finishLevel(p.x, p.y);
    if (RU.hotFloor > 0 && side) { if (p.grounded && !p.climb && !p.inWater) { floorT += dt; p.s.shake = floorT > RU.hotFloor * 0.6 ? 1 : 0; if (floorT >= RU.hotFloor) { floorT = 0; hurt(false, p.x - p.facing * 50, p.y); say('The floor is hot: keep jumping'); } } else { floorT = 0; p.s.shake = 0; } }
    if (RU.arrivals > 0) { arriveT += dt; if (arriveT >= RU.arrivals) { arriveT = 0; arrived = arrived.filter(q => q.alive); if (arrived.length < 8) { const kinds = scene.objects.filter(q => q.role === 'enemy').map(q => q.a), id = kinds.length ? kinds[Math.floor(Math.random() * kinds.length)] : side ? 'en-slime' : 'en-ghost', sd = Math.random() < 0.5 ? -1 : 1; const k = makeEnt(makeObject(id, clamp(p.x + sd * 1000, 80, scene.w - 80), side ? Math.max(60, camY + 80) : clamp(p.y + (Math.random() - 0.5) * 900, 80, scene.h - 80))); k.dir = p.x > k.x ? 1 : -1; if (!side) { k.p.move = 'chase'; k.p.speed = 240; } arrived.push(k); spawnQ.push(k); burst(k.x, k.y, '#ffffff', 8, 400); sfx('pop'); } } }
    if (RU.gifts > 0) { giftT += dt; if (giftT >= RU.gifts) { giftT = 0; const l = ['pu-shield', 'pu-boots', 'pu-magnet', 'pu-power', 'pu-feather', 'pu-double', 'pu-heal', 'pu-slow']; const k = makeEnt(makeObject(l[Math.floor(Math.random() * l.length)], clamp(p.x + p.facing * 420, 80, scene.w - 80), side ? Math.max(60, camY + 60) : clamp(p.y - 200, 80, scene.h - 80))); k.dropIn = side; k.ttl = 14; spawnQ.push(k); sfx('pop'); } }
    if (floodE && tLevel > 2 && floodE.top > 240) { floodE.top -= RU.flood * dt; const hh = scene.h + 160 - floodE.top; floodE.o.h = floodE.h = hh; floodE.hh = hh / 2; floodE.y = floodE.py = floodE.by = floodE.top + hh / 2; floodE.hoy = 0; }
    if (comboT > 0) comboT -= dt;
    for (let i = chainQ.length - 1; i >= 0; i--) { const q = chainQ[i]; q.t -= dt; if (q.t <= 0) { chainQ.splice(i, 1); breakBlock(q.b, true); } }
    if (RU.quake > 0) { quakeT += dt; if (quakeT >= RU.quake) { quakeT = 0; if (settings.shake) shake = 0.4; sfx('boom'); rumble(250, 0.8); if (side && p.grounded) { p.vy = -1300; p.grounded = false; p.sinceGround = 9; p.jumping = false; } } }
    if (RU.meteor > 0 && side) { meteorT += dt; if (meteorT >= RU.meteor) { meteorT = 0; const k = makeEnt(makeObject('sc-meteor', clamp(p.x + (Math.random() - 0.5) * 1200, 80, scene.w - 80), camY - 90, { role: 'hazard', w: 130, h: 110, rot: -40, p: { drop: true } })); k.falling = true; k.vy = 500; spawnQ.push(k); } }
    if (RU.scoreDrain > 0 && score > 0) { drainT += dt * RU.scoreDrain; if (drainT >= 1) { const n = Math.floor(drainT); drainT -= n; score = Math.max(0, score - n); } }
    if (RU.hunger > 0) { hungerT += dt; if (hungerT >= RU.hunger) { hungerT = 0; say('Hungry! Collect something'); hurt(false, p.x - p.facing * 50, p.y); } }
    if (RU.rise > 0 && side) { if (tLevel > 2) riseY -= RU.rise * dt; if (p.y + p.hoy + p.hh > riseY + 20) { hurt(true, p.x); riseY = Math.max(riseY, respawn.y + 1000); } }
  }
  /* ---------- more than one hero: a second player, or two heroes you swap between ---------- */
  const input2 = { x: 0, y: 0, jumpHeld: false, dashHeld: false };
  function nearestHero(e) { let b = player, d = player.gone ? 1e9 : Math.abs(player.x - e.x) + Math.abs(player.y - e.y); for (const q of mates) { const k = q.gone ? 1e9 : Math.abs(q.x - e.x) + Math.abs(q.y - e.y); if (k < d) { d = k; b = q; } } return b; }
  function stepMates(dt) {
    const was = player, ix = input.x, iy = input.y, jh = input.jumpHeld, dh = input.dashHeld;
    for (const q of mates) {
      if (mateMode === 'two') { input.x = input2.x; input.y = input2.y; input.jumpHeld = input2.jumpHeld; input.dashHeld = input2.dashHeld; } else { input.x = 0; input.y = 0; input.jumpHeld = false; input.dashHeld = false; q.sincePress = 9; q.wantDash = false; }
      player = q; stepPlayer(dt); player = was;
      if (mateMode === 'two' && !ending) { const far = Math.abs(q.x - was.x) > vw * 0.95 || Math.abs(q.y - was.y) > vh * 1.1; q.farT = far ? (q.farT || 0) + dt : 0; if (q.farT > 0.8 && !was.gone) { q.farT = 0; q.x = q.px = was.x; q.y = q.py = was.y - 60; q.vx = 0; q.vy = -400; q.inv = 1; burst(q.x, q.y, '#8fe0ff', 12, 500); sfx('tele'); } }
    }
    input.x = ix; input.y = iy; input.jumpHeld = jh; input.dashHeld = dh; if (swapT > 0) swapT -= dt;
  }
  function swapHero() {                              // the next hero takes over, and the camera glides there
    if (mateMode !== 'swap' || !mates.length || swapT > 0 || ending || player.gone || player.inCannon || player.zip) return; const n = mates.shift(); player.vx = 0; player.dashT = 0; mates.push(player); player = n; swapT = 0.25; camEase = 0.8; sfx('swap'); burst(player.x, player.y - player.hh, project.accent, 10, 420); pop(player.x, player.y - 150, player.o.name || 'Your turn', '#ffffff'); backX = 0;
  }
  function touches(dt, extra) {
    const p = player;
    if (!extra) {
    /* switches and gates work even when nobody is near */
    const now = {};
    for (const sw of switches) {
      if (!sw.alive) continue;
      const mode = sw.p.mode || 'hold', was = sw.on;
      let down = !p.gone && !p.ghost && ovl(p, sw); if (!down) for (const q of mates) if (!q.gone && ovl(q, sw)) { down = true; break; }
      if (mode === 'heavy') down = false;
      else if (mode === 'pound') down = down && p.poundHit > 0;
      else if (mode === 'near') down = !p.gone && !p.ghost && Math.hypot(p.x - sw.x, p.y - sw.y) < (+sw.p.radius || 360);
      else if (mode === 'use') { const use = down && input.y < -0.5; down = use && !sw.useWas; sw.useWas = use; }
      if (!down && mode !== 'use') for (const cr of crates) if (cr.alive && ovl(cr, sw)) { down = true; break; }
      if (!down && sw.p.foes) for (const q of ents) if (q.alive && q.role === 'enemy' && !(q.dying > 0) && ovl(q, sw)) { down = true; break; }
      if (mode === 'hold' || mode === 'heavy' || mode === 'near') sw.on = down;
      else if (mode === 'shot') sw.on = !!sw.shotOn; else if (mode === 'lit') sw.on = !!sw.lit;
      else if (mode === 'clear') { if (!sw.on && down) sw.seen = true; if (sw.seen && !ents.some(q => q.alive && q.role === 'enemy' && !(q.dying > 0) && Math.abs(q.x - sw.x) < sw.hw && Math.abs(q.y - sw.y) < sw.hh)) sw.on = true; }
      else if (mode === 'use') { if (down) sw.on = !sw.on; }
      else if (mode === 'charge') { const n = clamp(+sw.p.secs || 2, 0.2, 60); if (!sw.on) { sw.chT = down ? (sw.chT || 0) + dt : Math.max(0, (sw.chT || 0) - dt * 2); sw.s.left = clamp(sw.chT / n, 0, 1); if (sw.chT >= n) sw.on = true; } }
      else if (mode === 'timer') { if (down && !sw.was) sw.left = clamp(+sw.p.secs || 5, 0.5, 120); if (sw.left > 0) sw.left -= dt; sw.on = sw.left > 0; sw.s.left = sw.on ? 1 - sw.left / clamp(+sw.p.secs || 5, 0.5, 120) : 0; }
      else if (down && !sw.was) sw.on = mode === 'toggle' ? !sw.on : true;
      sw.was = down; sw.s.on = sw.on;
      if (sw.on !== was) { sfx('switch', sw.p.snd); if (sw.on) tally(sw); }
      if (sw.on) now[sw.p.channel || 'A'] = true;
    }
    for (const k in coinChan) if (coinChan[k]) now[k] = true;
    chanOn = now;
    for (const g of gates) {
      if (!g.alive) continue;
      const need = Math.round(+g.p.need || 0);
      let open = g.p.needCount && g.p.needCount !== 'none' ? enough(g.p.needCount, 'least', Math.round(+g.p.needN || 1)) : need > 0 ? coinsGot >= need : g.p.needFoes ? !ents.some(q => q.alive && q.role === 'enemy') : +g.p.needScore > 0 ? score >= +g.p.needScore : (+g.p.on > 0 && +g.p.off > 0) ? (tLevel % (+g.p.on + +g.p.off)) >= +g.p.on : (g.p.all ? switches.filter(q => q.alive && (q.p.channel || 'A') === (g.p.channel || 'A')).every(q => q.on) && !!now[g.p.channel || 'A'] : !!now[g.p.channel || 'A']) !== !!g.p.invert;
      if (g.p.latch && g.wasOpen) open = true; if (open) g.wasOpen = true;
      if (open !== !!g.open) { g.open = open; sfx('gate', g.p.snd); }
      g.s.open = clamp((g.s.open || 0) + (open ? dt : -dt) * 4, 0, 1);
    }
    }
    if (p.gone || p.ghost) return;
    for (const e of live()) {
      if (!e.alive || e === p || e.role === 'player') continue;
      const r = e.role;
      if (e.p.wireMode && e.p.wire && e.p.wire !== 'none' && r !== 'crumble') { const on = !!chanOn[e.p.wire]; e.gone = (e.p.wireMode === 'show' ? !on : on) ? 1e9 : 0; }
      if (e.p.ifCount && e.p.ifCount !== 'none' && r !== 'crumble') e.gone = enough(e.p.ifCount, e.p.ifOp || 'least', Math.round(+e.p.ifN || 1)) ? 0 : 1e9;
      if (e.gone > 0 && r !== 'crumble') continue;
      if (e.ghosted || (r === 'enemy' && (e.s.nap || e.iceT > 0) && !(p.vy > 100 && side) && !(p.dashT > 0) && p.sz <= 1)) continue;
      if (r === 'shop' && e.inside && !ovl(p, e)) e.inside = false;
      if (r === 'none' || r === 'field' || r === 'solid' || r === 'platform' || r === 'ladder' || r === 'water' || r === 'fan' || r === 'floor' || r === 'gate' || r === 'switch' || r === 'crate' || r === 'valve' || r === 'breakable' || r === 'spawner' || r === 'music' || r === 'sound') continue;
      if (r === 'crumble') { if (e.crT > 0) { e.crT -= dt; e.s.shake = 1; if (e.crT <= 0) { e.gone = clamp(+e.p.back || 0, 0, 120) || 1e9; e.s.shake = 0; burst(e.x, e.y, e.o.color, 8, 300); } } else if (e.gone > 0) { e.gone -= dt; if (e.gone <= 0) { if (ovl(p, e)) e.gone = 0.2; else { e.gone = 0; e.crT = 0; } } } e.s.gone = e.gone > 0; continue; }
      if (r === 'door' && +e.p.toll > 0) { if (p.x + p.hw + 14 > e.x - e.hw && p.x - p.hw - 14 < e.x + e.hw && p.y + p.hoy + p.hh + 14 > e.y - e.hh && p.y + p.hoy - p.hh - 14 < e.y + e.hh) { const c0 = Math.round(+e.p.toll); if (score >= c0) { score -= c0; e.alive = false; sfx('door', e.p.snd); burst(e.x, e.y, e.o.color, 14, 500); pop(e.x, e.y - e.hh, '-' + c0, '#ffc93c'); } else if (hintT <= 0) say('Opens for ' + c0 + ' points. You have ' + score); } continue; }
      if (r === 'door') { if (keys > 0 && p.x + p.hw + 14 > e.x - e.hw && p.x - p.hw - 14 < e.x + e.hw && p.y + p.hoy + p.hh + 14 > e.y - e.hh && p.y + p.hoy - p.hh - 14 < e.y + e.hh && useKey(e.p.lock)) { e.alive = false; sfx('door', e.p.snd); burst(e.x, e.y, e.o.color, 14, 500); } continue; }
      if (r === 'sign' && e.p.talk) { const was = e.s.near; e.s.near = Math.abs(p.x - e.x) < e.w / 2 + 170 && Math.abs(p.y - e.y) < e.h / 2 + 200; if (e.s.near && !was && e.p.auto !== 'press' && !(e.p.onceOnly && e.told)) startTalk(e); else if (side && e.s.near && input.y < -0.5 && !e.useWas && p.grounded) startTalk(e); e.useWas = input.y < -0.5; if (!e.s.near) e.useWas = true; continue; }
      if (r === 'sign') { const was = e.s.near; e.s.near = Math.abs(p.x - e.x) < e.w / 2 + 260 && Math.abs(p.y - e.y) < e.h / 2 + 300; if (e.s.near && !was) sfx('talk'); if (e.p.gift && e.p.gift !== 'none' && !e.gave && ovl(p, e)) { e.gave = true; give(e.p.gift, e); } continue; }
      if (r === 'enemy' && e.dying > 0) continue;
      if (r === 'coin') {
        const dx = e.x - p.x, near = Math.abs(dx) < 1700 && Math.abs(e.y - p.y) < 1200;
        if (+e.p.vanish > 0 && !(e.ttl > 0) && near) e.ttl = +e.p.vanish;
        if (e.ttl > 0) e.s.blink = e.ttl < 1.5 && Math.floor(e.ttl * 10) % 2 === 0;
        if (e.p.flee && near && Math.abs(dx) < 520) { e.px = e.x; e.py = e.y; moveX(e, Math.sign(dx || 1) * 560 * dt, false); e.x = clamp(e.x, e.hw, scene.w - e.hw); }
      }
      if (r === 'hazard') {
        if (+e.p.follow > 0 && Math.abs(p.x - e.x) < 1900) { const v = +e.p.follow * dt; e.px = e.x; e.py = e.y; e.x += clamp(p.x - e.x, -v, v); if (!side) e.y += clamp(p.y - e.y, -v, v); }
        if (e.p.mine) { const d = Math.hypot(p.x - e.x, p.y - e.y); if (!e.fuse && d < 320) { e.fuse = 0.7; e.s.fuse = 1; sfx('tick'); } if (e.fuse > 0) { e.fuse -= dt; if (e.fuse <= 0 || ovl(p, e)) { e.alive = false; sfx('boom'); burst(e.x, e.y, '#ffb13b', 26, 1100); if (settings.shake) shake = 0.3; if (Math.hypot(p.x - e.x, p.y - e.y) < 340) hurt(false, e.x, e.y); } } continue; }
        if (e.p.drop) { if (!e.falling && Math.abs(p.x - e.x) < e.hw + 70 && p.y > e.y && p.y - e.y < 1500) { e.falling = true; e.vy = 0; e.wob = 0.28; } if (e.falling) { if (e.wob > 0) { e.wob -= dt; e.s.spin = Math.sin(tLevel * 60) * 5; } else { e.s.spin = 0; e.vy = Math.min(3000, e.vy + 5600 * dt); e.px = e.x; e.py = e.y; e.y += e.vy * dt; if (standing(e.x, e.y + e.hh) || e.y > scene.h + 400) { e.alive = false; burst(e.x, e.y, e.o.color, 8, 400); sfx('break'); } } } }
        if (!hazardOn(e)) continue;
      }
      if (!ovl(p, e)) continue;
      if (r === 'coin' && +e.p.seq > 0) { let next = 1e9; for (const q of ents) if (q.alive && q.role === 'coin' && +q.p.seq > 0) next = Math.min(next, +q.p.seq); if (+e.p.seq > next) { if (hintT <= 0) say('Number ' + next + ' comes first'); continue; } }
      if (r === 'coin' && e.p.trigger && e.p.trigger !== 'none' && !ents.some(q => q !== e && q.alive && q.role === 'coin' && q.p.trigger === e.p.trigger)) { coinChan[e.p.trigger] = true; sfx('switch'); pop(e.x, e.y - 90, 'Channel ' + e.p.trigger + ' is on', '#7be3ff'); }
      if (r === 'coin' || r === 'life' || r === 'key' || r === 'powerup') tally(e);
      if (r === 'coin') { e.alive = false; coinsGot++; if (!p.p.kit || !e.p.count) purse++; coinPop = 0.25; hungerT = 0; if (RU.heartEvery > 0 && coinsGot % Math.round(RU.heartEvery) === 0 && lives < 9) { lives++; pop(p.x, p.y - 120, '+1 heart', '#ff8da3'); } if (RU.coinTime > 0 && scene.timeLimit) timeLeft += +RU.coinTime; combo = comboT > 0 ? Math.min(5, combo + 1) : 1; comboT = 1; addScore(Math.round(+e.p.points || 0) * (has('lucky') ? 2 : 1) * (RU.coinCombo ? combo : 1), e.x, e.y - 30); sfx('coin', e.p.snd); burst(e.x, e.y, e.o.color, 6, 420); }
      else if (r === 'life') { e.alive = false; lives = Math.min(p.p.kit ? topHearts() : 9, lives + 1); sfx('life', e.p.snd); burst(e.x, e.y, e.o.color, 8, 420); pop(e.x, e.y - 30, '+1 heart', '#ff8da3'); }
      else if (r === 'key') { e.alive = false; keys++; { const kc = e.p.lock && e.p.lock !== 'any' ? e.p.lock : ''; keyBag[kc] = (keyBag[kc] || 0) + 1; } sfx('key', e.p.snd); burst(e.x, e.y, e.o.color, 8, 420); }
      else if (r === 'powerup') {
        e.alive = false; sfx('power', e.p.snd); burst(e.x, e.y, e.o.color, 14, 620); if (+e.p.respawn > 0) e.backT = +e.p.respawn;
        givePower(e.p.kind, clamp(+e.p.secs || 8, 1, 120), e);
      }
      else if (r === 'hazard') { const lava = e.o.a === 'lv-lava' || !!e.p.lava; if (p.starT > 0 && !e.p.fill && !lava) continue; if (lava && has('fireproof')) continue; if ((e.o.a === 'lv-spikes' || e.p.spiky) && has('spikeproof')) continue; hurt(lava || !!e.p.fill, e.x, e.y, lava ? 2 : 0); }
      else if (r === 'enemy') {
        if (p.starT > 0 || p.sz > 1) { killEnemy(e); addScore(50, e.x, e.y); continue; }
        if (p.dashT > 0) { if (hitEnemy(e, 1) && e.dying > 0) addScore(50, e.x, e.y); continue; }
        const stomp = side && (e.p.stomp !== false || has('heavyBoots')) && p.vy > 100 && p.py + p.hoy + p.hh <= e.y + e.hoy - e.hh + e.hh * 0.9;
        if (stomp && e.p.trampoline) { p.vy = -jumpV().v0 * 1.7; p.jumping = false; p.grounded = false; p.pounding = false; p.airDash = true; e.s.squash = 1; sfx('spring'); continue; }
        if (stomp) { if (hitEnemy(e, (p.pounding ? 2 : 1) * Math.max(1, Math.round(+p.p.power || 1))) && e.dying > 0) { p.combo++; addScore(50 * Math.min(8, p.combo), e.x, e.y - e.hh); if (p.combo > 1) pop(p.x, p.y - 120, 'Combo ×' + p.combo, '#7be3ff'); } p.vy = -jumpV().v0 * (has('highBounce') ? 1.4 : input.jumpHeld ? 0.85 : 0.6); p.jumping = false; p.grounded = false; p.pounding = false; p.airDash = true; }
        else if (frozenT > 0 || e.iceT > 0 || e.s.nap) continue;
        else if (e.p.grab) { if (p.inv > 0 || p.grabT > 0) continue; p.grabT = 1.6; p.grabE = e; e.stunT = 1.9; p.jumping = false; p.dashT = 0; sfx('hurt'); pop(p.x, p.y - 140, 'Held! Press jump', '#ff8a3c'); }
        else if (e.p.thief) { if (p.inv > 0) continue; const got = Math.min(score, 50); score -= got; p.inv = 1.2; p.kb = 0.15; p.vx = (p.x < e.x ? -1 : 1) * 500; pop(p.x, p.y - 120, got ? '-' + got + ' points' : 'Nothing to steal', '#ff8a3c'); sfx('hurt'); }
        else { if (e.p.chill && !(p.inv > 0)) p.buff.chill = 3; if (has('thorns')) hitEnemy(e, 1); hurt(false, e.x, e.y, 1); }
      } else if (r === 'spring') {
        if (!side || p.vy >= 0 || e.p.radial || (e.o.rot || 0) % 360 !== 0) {
          if (e.cd > 0) continue;
          const pw = clamp(+e.p.power || 1.7, 0.3, 6), v0 = jumpV().v0;
          let ax = 0, ay = -1;
          if (e.p.radial) { const d = Math.hypot(p.x - e.x, p.y - e.y) || 1; ax = (p.x - e.x) / d; ay = (p.y - e.y) / d; }
          else { const rr2 = ((e.o.rot || 0) + (e.o.flip ? 180 : 0)) * Math.PI / 180; ax = Math.sin(rr2); ay = -Math.cos(rr2); }
          if (side) { p.vy = ay * v0 * pw; if (Math.abs(ax) > 0.2) { p.vx = ax * v0 * pw; p.kb = 0.22; } p.jumping = false; p.grounded = false; p.sinceGround = 9; p.pounding = false; p.airDash = true; }
          else { if (!e.p.radial && !(e.o.rot || e.o.flip)) { ax = Math.cos(p.aimA); ay = Math.sin(p.aimA); } p.vx = ax * 2400 * pw / 1.7; p.vy = ay * 2400 * pw / 1.7; p.kb = 0.18; }
          e.cd = 0.15; e.s.squash = 1; sfx('spring', e.p.snd);
        }
      } else if (r === 'checkpoint') {
        if (!e.s.on) { tally(e); if (e.p.heal) lives = Math.max(lives, project.lives); for (const o of ents) if (o.role === 'checkpoint') o.s.on = false; e.s.on = true; respawn = { x: e.x, y: e.y + e.h / 2 - p.hh - p.hoy - 2 }; sfx('check', e.p.snd); burst(e.x, e.y - e.h / 2, e.o.color2, 8, 420); pop(e.x, e.y - e.h / 2 - 30, 'Checkpoint', e.o.color2); }
      } else if (r === 'teleport') {
        if (p.tpCool > 0 || e.p.exit || !active(e) || (e.p.enter && !(input.y < -0.5))) continue;
        const list = zones.tele.filter(t => t.alive && (t.p.channel || 'A') === (e.p.channel || 'A')), others = list.filter(t => t !== e), to = e.p.random && others.length ? others[Math.floor(Math.random() * others.length)] : list[(list.indexOf(e) + 1) % list.length];
        if (to && to !== e) { burst(p.x, p.y, CH[e.p.channel] || CH.A, 14, 600); p.x = to.x; p.y = side ? to.y + to.h / 2 - p.hh - p.hoy - 2 : to.y; if (!side && to.p.out) { const o9 = to.p.out; if (o9 === 'down') p.y = to.y + to.hh + p.hh + 14 - p.hoy; else if (o9 === 'up') p.y = to.y - to.hh - p.hh - 14 - p.hoy; else if (o9 === 'left') p.x = to.x - to.hw - p.hw - 14; else if (o9 === 'right') p.x = to.x + to.hw + p.hw + 14; if (to.p.out === 'up' || to.p.out === 'down') p.aimA = to.p.out === 'up' ? -Math.PI / 2 : Math.PI / 2; if (kitOn()) respawn = { x: p.x, y: p.y }; } p.px = p.x; p.py = p.y; if (!e.p.keep) p.vy = 0; else p.kb = Math.max(p.kb, 0.25); p.tpCool = 1; sfx('tele', e.p.snd); burst(p.x, p.y, CH[e.p.channel] || CH.A, 14, 600); if (Math.abs(p.x - camX - vw / 2) > vw * 0.7 || Math.abs(p.y - camY - vh / 2) > vh * 0.7) { iris = 0.6; updateCamera(0, true); } }
      } else if (r === 'chest') {
        if (e.opened) continue;
        if (!e.p.locked || useKey(e.p.lock)) { tally(e); e.opened = true; e.s.on = true; e.s.squash = 1; const n = clamp(Math.round(+e.p.coins == null ? 5 : +e.p.coins || 0), 0, 99); if (n) addScore(n * 10, e.x, e.y - 60); if (e.p.gives && e.p.gives !== 'none') give(e.p.gives, e); sfx('power', e.p.snd); burst(e.x, e.y, '#ffc93c', 16, 700); }
        else if (hintT <= 0) say('Locked. Find a key.');
      } else if (r === 'shop') {
        if (e.inside) continue; e.inside = true;
        const cost = Math.round(+e.p.cost || 50);
        if (score >= cost) { score -= cost; give(e.p.gives || 'heart', e); pop(e.x, e.y - e.hh - 90, '-' + cost, '#ffc93c'); sfx('power'); } else say('Costs ' + cost + ' points. You have ' + score);
      } else if (r === 'cannon') {
        if (e.cd > 0 || p.inCannon) continue;
        p.inCannon = e; e.load = clamp(+e.p.delay || 0.6, 0.1, 5); p.vx = p.vy = 0; p.dashT = 0; p.pounding = false; p.climb = false; sfx('pop');
      } else if (r === 'goal') {
        const foes = e.p.needFoes ? ents.filter(q => q.alive && q.role === 'enemy' && !(q.dying > 0)).length : 0, needS = Math.round(+e.p.needScore || 0), needK = Math.round(+e.p.needKeys || 0);
        if (needK > 0 && keys < needK) { if (hintT <= 0) say('Bring ' + needK + (needK === 1 ? ' key' : ' keys') + '. You have ' + keys); }
        else if (e.p.needAll && coinsGot < coinsTotal) { if (hintT <= 0) say('Collect everything first: ' + (coinsTotal - coinsGot) + ' left'); }
        else if (e.p.needChan && e.p.needChan !== 'none' && !chanOn[e.p.needChan]) { if (hintT <= 0) say('Not open yet: find the switch'); }
        else if (foes > 0) { if (hintT <= 0) say('Defeat every enemy first: ' + foes + ' left'); }
        else if (e.p.needCount && e.p.needCount !== 'none' && !enough(e.p.needCount, 'least', Math.round(+e.p.needN || 1))) { if (hintT <= 0) { const q = counterOf(e.p.needCount); say((q ? q.name : 'Not yet') + ': ' + (count[e.p.needCount] || 0) + ' of ' + Math.round(+e.p.needN || 1)); } }
        else if (needS > 0 && score < needS) { if (hintT <= 0) say('Score ' + needS + ' to finish. You have ' + score); }
        else { tally(e); secretOut = !!e.p.secret; finishLevel(e.x, e.y, Math.round(+e.p.toLevel || 0)); }
      }
    }
  }
  function stepShots(dt) {
    for (let i = shots.length - 1; i >= 0; i--) {
      const s = shots[i], p = player;
      if (s.lob) s.vy += 2600 * dt;
      if (s.home) { let best = null, bd = 1000; for (const e of ents) if (e.alive && e.role === 'enemy' && !(e.dying > 0)) { const d = Math.hypot(e.x - s.x, e.y - s.y); if (d < bd) { bd = d; best = e; } } if (best) { const k = Math.min(1, 9 * dt); s.vx += ((best.x - s.x) / bd * 2500 - s.vx) * k; s.vy += ((best.y - s.y) / bd * 2500 - s.vy) * k; } }
      if (s.boom > 0) { s.boom -= dt; if (s.boom <= 0) s.back = true; }
      if (s.back) { const dx = p.x - s.x, dy = p.y - s.y, d = Math.hypot(dx, dy) || 1; s.vx = dx / d * 2500; s.vy = dy / d * 2500; if (d < 90) s.life = 0; }
      s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt;
      let dead = s.life <= 0, struck = false;
      if (!dead && has('deflect')) for (let j = ebul.length - 1; j >= 0; j--) if (Math.abs(ebul[j].x - s.x) < 60 && Math.abs(ebul[j].y - s.y) < 60) { burst(s.x, s.y, '#7be3ff', 6, 300); ebul.splice(j, 1); dead = true; break; }
      if (!dead && !s.back && !s.ghost) for (const b of solids) if (blocks(b) && b.role !== 'valve' && !b.p.shotPass && !b.p.foeWall && s.x > b.x - b.hw && s.x < b.x + b.hw && s.y > b.y - b.hh && s.y < b.y + b.hh) {
        if (b.role === 'breakable' && !b.p.tough) { breakBlock(b); dead = true; }
        else if (b.role === 'crate' && b.p.tnt && !b.lit) { b.lit = true; bombs.push({ x: b.x, y: b.y, t: 0.05, e: b }); dead = true; }
        else if (s.bounce > 0) { s.bounce--; const ox = s.x - s.vx * dt; if (ox <= b.x - b.hw || ox >= b.x + b.hw) s.vx = -s.vx; else s.vy = -s.vy; s.x += s.vx * dt; s.y += s.vy * dt; }
        else { dead = true; if (s.step && side) { const lf = s.vx > 0, k = makeEnt(makeObject('t-plank', lf ? b.x - b.hw - 90 : b.x + b.hw + 90, s.y, { w: 180, h: 40, role: 'platform' })); if (Math.abs(s.vx) > Math.abs(s.vy)) { k.ttl = 5; spawnQ.push(k); sfx('pop'); } } }
        struck = dead; break;
      }
      if (!dead && !s.back && !s.ghost) for (const b of hills) if (inHill(b, s.x, s.y)) { if (s.bounce > 0) { s.bounce--; s.vy = -Math.abs(s.vy) - 120; s.y = hillTop(b, s.x) - 14; } else dead = true; struck = dead; break; }
      if (!dead) for (const e of ents) if (e.alive && !e.ghosted && (e.role === 'enemy' || (e.role === 'hazard' && e.p.brittle) || (e.role === 'spawner' && +e.p.hp > 0) || (e.role === 'switch' && e.p.mode === 'shot')) && !(e.dying > 0) && Math.abs(s.x - e.x) < e.hw + 16 && Math.abs(s.y - e.y - e.hoy) < e.hh + 16) {
        if (s.seen.indexOf(e) >= 0) continue;
        if (e.role === 'switch') { e.shotOn = !e.shotOn; sfx('switch'); dead = true; break; }
        if (e.role === 'hazard') { e.alive = false; burst(e.x, e.y, e.o.color, 14, 600); sfx('break'); addScore(20, e.x, e.y); dead = struck = true; break; }
        if (e.role === 'spawner') { e.left = (e.left == null ? Math.round(+e.p.hp) : e.left) - (s.dmg || 1); burst(e.x, e.y, e.o.color, 8, 500); if (e.left <= 0) { e.alive = false; sfx('boom'); burst(e.x, e.y, '#ffb13b', 24, 900); addScore(100, e.x, e.y); } else { sfx('stomp'); pop(e.x, e.y - e.hh, e.left + ' left', '#ffffff'); } dead = struck = true; break; }
        if (e.p.reflect) { ebul.push({ x: s.x, y: s.y, vx: -s.vx * 0.5, vy: -s.vy * 0.5, life: 3 }); sfx('zap'); burst(s.x, s.y, '#ffffff', 5, 300); s.life = 0; dead = true; break; }
        const front = e.p.shieldFront && Math.sign(s.vx) === -e.dir;
        if (s.knock) { e.kbx = Math.sign(s.vx || 1) * 1500; if (!e.m && e.p.move === 'still') { e.px = e.x; } }
        if (s.ice && !(e.iceT > 0) && !e.p.boss) { e.iceT = 3; sfx('power'); burst(e.x, e.y, '#bfe9ff', 10, 400); dead = struck = true; break; }
        if (e.p.armored || front) { sfx('tick'); burst(s.x, s.y, '#c9d1d9', 4, 300); dead = true; break; }
        if (hitEnemy(e, s.dmg || 1) && e.dying > 0) addScore(50, e.x, e.y);
        if (s.pierce) s.seen.push(e); else { dead = struck = true; break; }
      }
      if (dead) { if (s.blast && struck) explode(s.x, s.y, 220, false); burst(s.x, s.y, '#fff3b0', 3, 240); shots.splice(i, 1); }
    }
    for (let i = ebul.length - 1; i >= 0; i--) {
      const s = ebul[i], ts = foeTime(); if (s.g) s.vy += s.g * dt * ts; if (s.seek && !player.gone) { const v = Math.hypot(s.vx, s.vy) || 1, d = Math.hypot(player.x - s.x, player.y - s.y) || 1, k = Math.min(1, 2.6 * dt * ts); s.vx += ((player.x - s.x) / d * v - s.vx) * k; s.vy += ((player.y - s.y) / d * v - s.vy) * k; } s.x += s.vx * dt * ts; s.y += s.vy * dt * ts; s.life -= dt * ts;
      let dead = s.life <= 0;
      if (!dead) for (const b of solids) if (blocks(b) && b.role !== 'valve' && !b.p.shotPass && !b.p.foeWall && s.x > b.x - b.hw && s.x < b.x + b.hw && s.y > b.y - b.hh && s.y < b.y + b.hh) { dead = true; break; }
      if (!dead) for (const b of hills) if (inHill(b, s.x, s.y)) { dead = true; break; }
      const p = player;
      if (!dead && !p.gone && !p.ghost && Math.abs(s.x - p.x) < p.hw + 14 && Math.abs(s.y - p.y - p.hoy) < p.hh + 14) { hurt(false, s.x - s.vx, s.y - s.vy, 1); dead = true; }
      if (dead) { burst(s.x, s.y, '#ff7a7a', 4, 260); ebul.splice(i, 1); }
    }
  }
  function stepCrates(dt) {
    for (const cr of crates) {
      if (!cr.alive) continue;
      const ox = cr.x, oy = cr.y;
      if (side) {
        const g = cr.ground; if (g && g.alive) { if (g.mdx || g.mdy) { cr.x += g.mdx; cr.y += g.mdy; } const sf = g.p.surface; if (sf === 'beltR' || sf === 'beltL') moveX(cr, beltDir(g) * 320 * dt, false); }
        if (cr.p.float && zoneAt(zones.water, cr)) cr.vy += clamp(-420 - cr.vy, -9000 * dt, 9000 * dt); else if (cr.p.float && zoneAt(zones.water, { x: cr.x, y: cr.y + 14, hoy: 0 })) cr.vy = 0;
        else cr.vy = Math.min(FEEL.maxFall, cr.vy + 5600 * gmul * dt);
        moveY(cr, cr.vy * dt, false, false);
        if (cr.y > scene.h + 600) { if (cr.p.returns) { cr.x = cr.px = cr.bx; cr.y = cr.py = cr.by; cr.vy = 0; cr.svx = 0; burst(cr.x, cr.y, '#ffffff', 10, 400); sfx('pop'); } else cr.alive = false; }
      } else {
        for (const h of ents) if (h.alive && h.role === 'hazard' && h.p.fill && Math.abs(cr.x - h.x) < h.hw + 30 && Math.abs(cr.y - h.y) < h.hh + 30) { h.alive = false; cr.alive = false; burst(h.x, h.y, cr.o.color, 14, 500); sfx('door'); pop(h.x, h.y - 60, 'Filled', '#ffffff'); break; }
        const fl = cr.alive && zoneAt(zones.floor, cr);
        if (fl && fl.p.surface === 'belt') { const r = (fl.o.rot || 0) * Math.PI / 180 + (fl.o.flip ? Math.PI : 0); moveX(cr, Math.cos(r) * 300 * dt, false); moveY(cr, Math.sin(r) * 300 * dt, true, false); }
      }
      if (cr.alive && (cr.svx || cr.svy)) { if (cr.svx && (moveX(cr, cr.svx * dt, false) || cr.x - cr.hw < 0 || cr.x + cr.hw > scene.w)) cr.svx = 0; if (cr.svy && !side) { const y0 = cr.y; moveY(cr, cr.svy * dt, true, false); if (Math.abs(cr.y - y0) < Math.abs(cr.svy * dt) * 0.5) cr.svy = 0; } }
      cr.px = ox; cr.py = oy; cr.mdx = cr.x - ox; cr.mdy = cr.y - oy;
    }
  }

  function step(dt) {
    tLevel += dt;
    if (!ending) { levelTime += dt; totalTime += dt; }
    readInput();
    if (RU.pulse > 0 && side) gmul = (scene.gravityMul || 1) * (Math.floor(tLevel / RU.pulse) % 2 ? 0.45 : 1);
    for (const b of blinkL) { const on = +b.p.on, T2 = on + +b.p.off, ph = (tLevel + (+b.p.shift || 0)) % T2; b.gone = ph < on ? 0 : 1e9; b.s.shake = ph < on && ph > on - 0.4 ? 1 : 0; }
    updateMovers(dt);
    stepCrates(dt);
    if (scene.scroll > 0 && side && !ending) scrollX = clamp(scrollX + scene.scroll * dt, 0, Math.max(0, scene.w - vw));
    if (!ending || endKind === 'over') { stepPlayer(dt); if (mates.length) stepMates(dt); }
    else { player.px = player.x; player.py = player.y; for (const q of mates) { q.px = q.x; q.py = q.y; } }
    if (slowT > 0) slowT -= dt;
    for (const e of live()) {
      if (!e.alive) { if (e.backT > 0 && (e.backT -= dt) <= 0) { if (e.role !== 'enemy' && ovl(player, e)) { e.backT = 0.2; continue; } e.alive = true; e.dying = 0; e.dropping = false; e.fallT = 0; e.vyF = 0; e.mdy = 0; e.hp = Math.round(clamp(+e.p.hp || 1, 1, 50)); e.x = e.px = e.bx; e.y = e.py = e.by; e.vy = 0; e.s.sy = 1; burst(e.x, e.y, e.o.color, 8, 300); } continue; }
      if (e.ttl > 0 && (e.ttl -= dt) <= 0) { e.alive = false; if (e.role === 'coin') { coinsTotal--; burst(e.x, e.y, '#ffffff', 5, 260); } continue; }
      if (e.fallT > 0) { e.fallT -= dt; e.s.shake = 1; if (e.fallT <= 0) { e.dropping = true; e.vyF = 0; e.s.shake = 0; } }
      if (e.dropping) { e.vyF = Math.min(2600, e.vyF + 4200 * dt); e.px = e.x; e.py = e.y; e.y += e.vyF * dt; e.mdy = e.vyF * dt; if (e.y > scene.h + 400) { e.alive = false; e.backT = clamp(+e.p.back || 4, 0.5, 120); } }
      else if (e.p.sinks && e !== player) { const ny = clamp(e.y + (player.ground === e ? 160 : -120) * dt, e.by, e.by + (+e.p.sinkBy || 480)); e.px = e.x; e.py = e.y; e.mdy = ny - e.y; e.y = ny; }
      if (e.dropIn) { e.vy = Math.min(1100, e.vy + 1500 * dt); e.px = e.x; e.py = e.y; e.y += e.vy * dt; if (standing(e.x, e.y + e.hh + 10)) { e.dropIn = false; e.py = e.y; } }
      if (+e.p.swell > 1 && e.role === 'hazard') { if (!e.sw0) e.sw0 = [e.w, e.h, e.hw, e.hh, e.hoy]; const k = 1 + (clamp(+e.p.swell, 1, 5) - 1) * (0.5 - 0.5 * Math.cos(tLevel * TAU / 3)), q = e.sw0; e.o.w = e.w = q[0] * k; e.o.h = e.h = q[1] * k; e.hw = q[2] * k; e.hh = q[3] * k; e.hoy = q[4] * k; }
      if (e.role === 'enemy') { if (mates.length && mateMode === 'two') { const was = player; player = nearestHero(e); stepEnemy(e, dt * foeTime()); player = was; } else stepEnemy(e, dt * foeTime()); }
      else if (e.role === 'spawner') stepSpawner(e, dt);
      if (e.s.squash > 0) e.s.squash = Math.max(0, e.s.squash - dt * 5);
      if (e.cd > 0) e.cd -= dt;
      if (e.hop > 0) { e.hop -= dt; e.y -= 500 * dt * (e.hop / 0.4); e.px = e.x; e.py = e.y; }
      if (e.kid && e.vy < 0 && e.role === 'enemy' && (e.p.move === 'still' || e.p.move === 'fly')) { e.y += e.vy * dt; e.vy += 3000 * dt; e.by = e.y; }
    }
    if (!ending) { touches(dt, false); if (mates.length && mateMode === 'two') { const was = player; for (const q of mates) { if (ending) break; player = q; touches(dt, true); } player = was; } }
    if (!ending && !player.gone) rulesStep(dt);
    sayStep(dt);
    stepShots(dt);
    if (spawnQ.length) { for (const e of spawnQ) ents.push(e); spawnQ = []; index(); }
    for (let i = parts.length - 1; i >= 0; i--) { const q = parts[i]; q.life -= dt; if (q.life <= 0) { parts.splice(i, 1); continue; } q.vy += q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; }
    for (let i = pops.length - 1; i >= 0; i--) { const q = pops[i]; q.life -= dt; q.y -= 160 * dt; if (q.life <= 0) pops.splice(i, 1); }
    if (hintT > 0) hintT -= dt;
    if (banner > 0) banner -= dt;
    if (shake > 0) shake -= dt;
    if (iris > 0) iris -= dt * 1.6;
    if (frozenT > 0) frozenT -= dt;
    if (doubleT > 0) doubleT -= dt;
    if (coinPop > 0) coinPop -= dt;
    if (player.s.ring > 0) player.s.ring -= dt;
    if (scene.timeLimit > 0 && !ending && !player.gone) { timeLeft -= dt; if (timeLeft <= 0) { say('Out of time'); hurt(true, player.x); timeLeft = scene.timeLimit; } }
    if (ending) { ending -= dt; if (ending <= 0) { ending = 0; finish(); } }
    soundStep(dt);
  }
  /* ---------- talking: the world waits while somebody speaks ---------- */
  let secretOut = false; const talkBox = $('.gds-talk');
  function effectOf(q, e) {                          // what a line or a choice does besides talking
    if (q.count) addCount(q.count, Math.round(q.by || 1), e.x, e.y); if (q.on) coinChan[q.on] = true; if (q.give && q.give !== 'none') give(q.give, e); if (q.quest) startQuest(q.quest);
  }
  function talkSet(e) { const t = talkOf(e.p.talk); if (!t) return null; return t.sets.find(q => (!q.count && !q.on) || ((!q.count || enough(q.count, q.op, q.n)) && (!q.on || chanOn[q.on]))) || t.sets[t.sets.length - 1]; }
  function startTalk(e) {
    const q = talkSet(e); if (!q || talkNow) return; talkNow = { e: e, lines: q.lines, i: 0, t: 0, did: -1 }; held.clear(); touch.jump = false; player.vx = 0; if (!e.told) tally(e); sfx('talk'); showLine();
  }
  function endTalk() { const e = talkNow && talkNow.e; talkNow = null; talkBox.hidden = true; if (e) { e.told = true; e.useWas = true; if (e.p.gift && e.p.gift !== 'none' && !e.gave) { e.gave = true; give(e.p.gift, e); } storyEvent('talk', e.o.id, 1); } held.clear(); last = 0; player.sincePress = 9; try { root.focus({ preventScroll: true }); } catch (x) {} }
  let talkBg = null; function dressTalk() {            // the conversation box in the style of the game
    const id = project.hud.talkbox, on = id && id !== 'plain' && BUBS[id]; talkBox.classList.toggle('st', !!on); if (!on) { if (talkBg) talkBg.hidden = true; return; }
    if (!talkBg) { talkBg = document.createElement('canvas'); talkBg.className = 'bg'; talkBox.appendChild(talkBg); if (window.ResizeObserver) new ResizeObserver(() => { if (!talkBox.hidden) dressTalk(); }).observe(talkBox); }
    talkBg.hidden = false; talkBox.style.setProperty('--tk', bubInk(id)); talkBox.style.setProperty('--tf', bubFont(id)); wantFont(bubOf(id)[8]); const w = talkBox.offsetWidth, h = talkBox.offsetHeight, d = Math.min(2, window.devicePixelRatio || 1); if (!w || talkBg.w9 === w + 'x' + h + id) return; talkBg.w9 = w + 'x' + h + id;
    talkBg.width = (w + 60) * d; talkBg.height = (h + 60) * d; const c9 = talkBg.getContext('2d'); c9.scale(d, d); paintBub(c9, id, 34, 34, w - 8, h - 8, clamp(w / 1300, 0.35, 1), project.accent);
  }
  function showLine() {
    const T = talkNow, l = T.lines[T.i]; if (!l) return endTalk(); T.t = 0; T.full = false; talkBox.hidden = false; const who = talkBox.querySelector('b'), cv2 = talkBox.querySelector('canvas'), say9 = talkBox.querySelector('.gds-say'); who.textContent = l.w; who.hidden = !l.w; say9.textContent = '';
    talkBox.style.setProperty('--ts', String(project.hud.text * ({ small: 0.85, normal: 1, large: 1.25, huge: 1.5 })[settings.size]));
    const x = cv2.getContext('2d'), me = /^(you|me|hero)$/i.test(l.w), a = l.a || (me ? player.o.a : T.e.o.a), src = a === T.e.o.a ? T.e.o : a === player.o.a ? player.o : makeObject(CAT_BY_ID[a] ? a : 'sh-rect', 0, 0, { a: a }); x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, 220, 220);
    const as = project.assets[String(a).slice(4)], w = as && as.dw ? as.dw : src.w, hh = as && as.dh ? as.dh : src.h, k = 190 / Math.max(w, hh); x.translate(110, 112); drawObject(x, Object.assign({}, src, { x: 0, y: 0, w: w * k, h: hh * k, rot: 0, flip: !me, glow: 0, op: 1 }), 0, null, project); talkBox.classList.toggle('me', me);
    if (T.did !== T.i) { T.did = T.i; effectOf(l, T.e); } typeLine(0); dressTalk();
  }
  function typeLine(dt) {
    const T = talkNow, l = T.lines[T.i], p9 = talkBox.querySelector('p'), say9 = talkBox.querySelector('.gds-say'); T.t += dt; const lt = W9(l.t), n = Math.min(lt.length, Math.floor(T.t * 55)); if (T.full) return; if (n >= lt.length || !settings.effects) T.full = true; p9.textContent = T.full ? lt : lt.slice(0, n);
    if (!T.full) return; const L = l.c.length ? l.c : [{ t: l.go === 'end' || (l.go === '' && T.i >= T.lines.length - 1) ? 'Bye' : 'Next', go: l.go, plain: true }];
    L.forEach((q, i) => { const b = document.createElement('button'); b.type = 'button'; b.className = q.plain ? 'gds-next' : 'gds-btn'; b.textContent = q.t; b.addEventListener('click', function (ev) { ev.stopPropagation(); pickLine(q); }); say9.appendChild(b); if (!i) try { b.focus({ preventScroll: true }); } catch (x) {} });
  }
  function pickLine(q) { const T = talkNow; if (!T) return; sfx('menu'); if (!q.plain) effectOf(q, T.e); if (talkNow !== T) return; if (q.go === 'end') return endTalk(); T.i = q.go !== '' && q.go != null && isFinite(+q.go) ? Math.max(0, +q.go - 1) : T.i + 1; if (T.i >= T.lines.length) return endTalk(); showLine(); }
  function talkKey(go) {                             // jump, fire or Enter: show the whole line first, then go on
    const T = talkNow; if (!T) return; if (!T.full) { T.t = 999; typeLine(0); return; } if (go) { const b = document.activeElement && talkBox.contains(document.activeElement) ? document.activeElement : talkBox.querySelector('button'); if (b) b.click(); }
  }
  function talkMove(d) { const L = [...talkBox.querySelectorAll('button')]; if (!L.length) return; const i = L.indexOf(document.activeElement); L[(i + d + L.length) % L.length].focus({ preventScroll: true }); }
  /* notes that slide in at the side: a new quest, an achievement */
  function storyNote(head, name, icon) { toasts.push({ head: W9(head), name: W9(name), icon: icon || '', t: 4 }); if (toasts.length > 4) toasts.shift(); }
  function storyEvent(kind, key, n) { achCheck(kind, key, n); }
  function achCheck(kind, key, n) {
    for (const a of project.achs) {
      if (progress.achs[a.id]) continue; let ok = false;
      if (a.when === 'level') ok = kind === 'level' && (a.key === scene.id || (!a.key && sceneIx + 1 >= a.n)); else if (a.when === 'finish') ok = kind === 'finish'; else if (a.when === 'all') ok = kind === 'level' && coinsTotal > 0 && coinsGot >= coinsTotal && (!a.key || a.key === scene.id); else if (a.when === 'nohit') ok = kind === 'level' && hits === 0 && (!a.key || a.key === scene.id); else if (a.when === 'time') ok = kind === 'level' && levelTime <= a.n && (!a.key || a.key === scene.id);
      else if (a.when === 'score') ok = score >= a.n; else if (a.when === 'count') ok = kind === 'count' && key === a.key && n >= a.n; else if (a.when === 'foes') ok = (progress.foes || 0) + kills >= a.n; else if (a.when === 'secret') ok = kind === 'secret' && Object.keys(progress.secrets).length >= Math.max(1, a.n); else if (a.when === 'quest') ok = kind === 'quest' && (!a.key || a.key === key); else if (a.when === 'stars') ok = kind === 'level' && project.scenes.every(s => (progress.stars[s.id] || 0) >= 3);
      if (ok) { progress.achs[a.id] = Date.now(); if (opts.standalone || opts.keep) saveProgress(); storyNote('Achievement', a.name, a.icon); sfx('win'); }
    }
  }
  /* ---------- sound: which music fits this moment. The most pressing reason wins. ---------- */
  const AU = project.audio; let muT = 0, muWhy = 'level', muHold = {}, muKeep = '', stepT = 0, warnT = 0, bossSeen = false, lowSaid = false;
  function eventSong(k) {                             // the level's own choice, then the game's, then the built-in one if the level has music at all
    const own = scene && scene.mus && scene.mus[k]; if (own) return own; if (AU.events[k] != null) return AU.events[k];
    const d = EVENTS.find(q => q[0] === k), any = k === 'won' || k === 'over' ? project.scenes.some(q => q.music !== 'none') : scene && scene.music !== 'none'; return d && any ? d[2] : '';
  }
  function screenMusic(k) { const ref = eventSong(k); muWhy = k; if (ref) audio.music(ref, { restart: k !== 'title', from: 0 }); else audio.stopMusic(); }
  function soundReset() { muHold = {}; muKeep = ''; warnT = 0; bossSeen = false; muT = 0; audio.quiet(); for (const e of ents) if (e.role === 'sound') { e.sndT = Math.random() * 2; e.inside = false; } }
  function within(e, extra) { const x = (extra || 0) * TILE; return Math.abs(player.x - e.x) < e.w / 2 + x && Math.abs(player.y - e.y) < e.h / 2 + x; }
  function pickMusic() {
    const p = player, now = tLevel; let boss = null, foe = null, theme = null, area = null, fight = null, small = 1e18;
    for (const e of ents) {
      if (!e.alive || e.gone > 0) continue;
      if (e.role === 'enemy' && !(e.dying > 0) && !e.s.nap) { const dx = Math.abs(e.x - p.x), dy = Math.abs(e.y - p.y); if (dx < vw * 0.62 && dy < vh * 0.9) { if (e.p.theme) theme = e; if (e.p.boss) boss = e; } if (dx < 1100 && dy < 700) foe = e; }
      else if (e.role === 'music' && e.p.song && within(e, +e.p.reach || 0)) {
        if (e.p.foes) { if (ents.some(q => q.alive && q.role === 'enemy' && !(q.dying > 0) && Math.abs(q.x - e.x) < e.w / 2 && Math.abs(q.y - e.y) < e.h / 2)) fight = e; }
        else { const a = e.w * e.h; if (a < small) { small = a; area = e; } }
      }
    }
    const hold = (k, e, any) => { if (e) muHold[k] = { t: now, e: e }; const q = muHold[k]; return q && now - q.t <= AU.stay && (any || (q.e.alive && !(q.e.dying > 0))) ? q.e : null; };
    theme = hold('theme', theme); boss = hold('boss', boss); foe = hold('battle', foe, true); if (area && area.p.keep) muKeep = area.p.song;
    if (boss && !bossSeen) { bossSeen = true; sfx('bossin'); }
    const L = [['star', p.starT > 0 && eventSong('star')], ['encounter', theme && theme.p.theme], ['boss', boss && eventSong('boss')], ['fight area', fight && fight.p.song], ['hurry', scene.timeLimit > 0 && timeLeft < 15 && eventSong('hurry')], ['area', area && area.p.song], ['fast', p.speedT > 0 && eventSong('fast')], ['water', p.inWater && side && eventSong('water')], ['battle', foe && eventSong('battle')], ['low', lives === 1 && startMax() > 1 && eventSong('low')], ['area', muKeep], ['level', scene.music || 'none']];
    for (const q of L) if (q[1]) { muWhy = q[0]; return [q[1], q[0] === 'area' && area && area.p.fade != null && area.p.fade !== '' ? +area.p.fade : null]; }
    return ['none', null];
  }
  function startMax() { return settings.difficulty === 'hard' ? 1 : project.lives; }
  function soundStep(dt) {
    if (is3) return; muT -= dt; if (muT > 0 || state !== 'play') return; muT = 0.1; if (ending || player.gone) return;
    if (lives === 1 && startMax() > 1) { if (!lowSaid) { lowSaid = true; sfx('low'); } } else lowSaid = false;
    const m = pickMusic(); audio.music(m[0], m[1] == null ? null : { fade: m[1] });
    audio.ambience(scene.amb, scene.ambVol);
    if (scene.timeLimit > 0 && timeLeft < 10 && timeLeft > 0) { warnT -= 0.1; if (warnT <= 0) { warnT = timeLeft < 5 ? 0.5 : 1; sfx('alarm'); } }
    for (const e of ents) {
      if (e.role === 'enemy' && e.p.call && e.alive && !e.called && Math.hypot(e.x - player.x, e.y - player.y) < 1100) { e.called = true; audio.play(e.p.call, { pan: (e.x - player.x) / (vw / 2) }); }
      if (e.role !== 'sound' || !e.p.snd) continue;
      const on = e.alive && !(e.gone > 0), mode = e.p.mode || 'near', r = Math.max(1, +e.p.radius || 8) * TILE, d = Math.hypot(Math.max(0, Math.abs(player.x - e.x) - e.w / 2), Math.max(0, Math.abs(player.y - e.y) - e.h / 2)), far = clamp(1 - d / r, 0, 1), vol = (e.p.vol == null ? 0.7 : +e.p.vol) * far * far, pan = clamp((e.x - player.x) / (vw / 2), -1, 1) * 0.8, loop = AMB[e.p.snd] || e.p.snd.indexOf('clip:') === 0;
      if (mode === 'near' && loop) audio.spot(e, on ? e.p.snd : '', vol, pan);
      else if (mode === 'enter') { const inn = on && within(e, 0); if (inn && !e.inside && !(e.p.once && e.rang)) { e.rang = true; audio.play(e.p.snd, { vol: e.p.vol == null ? 1 : +e.p.vol }); } e.inside = inn; }
      else if (on && vol > 0.01) { e.sndT -= 0.1; if (e.sndT <= 0) { const ev = clamp(+e.p.every || 3, 0.2, 120); e.sndT = mode === 'random' ? ev * (0.5 + Math.random()) : ev; audio.play(e.p.snd, { vol: vol, pan: pan }); } }
    }
  }
  function fmtTime(t) { const m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1); }
  function finish() {
    if (endKind !== 'over') {
      progress.foes = (progress.foes || 0) + kills; kills = 0; if (secretOut) { progress.secrets[scene.id] = 1; storyEvent('secret', scene.id, 1); } secretOut = false; storyEvent('level', scene.id, 1); if (endKind === 'won') storyEvent('finish', '', 1); setT('donetext', scene.doneText || '');
      const st = 1 + (coinsTotal === 0 || coinsGot >= coinsTotal ? 1 : 0) + (hits === 0 ? 1 : 0), id = scene.id;
      setT('stars', '★'.repeat(st) + '☆'.repeat(3 - st));
      const newBest = !(progress.best[id] <= levelTime); setT('record', newBest && progress.best[id] ? 'A new best time! It was ' + fmtTime(progress.best[id]) : ''); progress.open = progress.open || {}; if (jumpTo >= 0) progress.open[project.scenes[jumpTo].id] = 1; if (newBest) boardSend(id, levelTime);
      if (!opts.standalone && (mapOn() || project.achs.length)) { progress.done = Math.max(progress.done, nextIx(sceneIx)); progress.best[id] = Math.min(progress.best[id] || 1e9, +levelTime.toFixed(1)); progress.stars[id] = Math.max(progress.stars[id] || 0, st); }
      if (opts.standalone) { progress.done = Math.max(progress.done, nextIx(sceneIx)); if (!(progress.best[id] < levelTime)) progress.best[id] = +levelTime.toFixed(1); progress.stars[id] = Math.max(progress.stars[id] || 0, st); saveProgress(); }
    }
    const stats = 'Score ' + score + ' · Time ' + fmtTime(endKind === 'won' ? totalTime : levelTime) + (coinsTotal ? ' · Collected ' + coinsGot + ' of ' + coinsTotal : '');
    setT('stats', (msg3 ? msg3 + ' · ' : '') + (endKind === 'over' ? 'You reached ' + scene.name + ' with ' + score0 + ' points.' : stats));
    if (endKind === 'won') { const e = project.endings.find(q => !q.count || enough(q.count, q.op, q.n)); setT('endtitle', (e && e.title) || 'You win'); setT('endtext', (e && e.text) || ''); }
    show(endKind);
    if (opts.onEvent) opts.onEvent(endKind, { level: sceneIx, score: score, time: levelTime });
  }

  /* ---------- camera: the level says how it follows, and camera pieces on the stage take over where they stand ---------- */
  function areaAt(x, y) {                            // the smallest camera area around a point
    let best = null;
    for (const z of zones.camera) if (z.alive && (z.p.shot || 'room') !== 'start' && z.p.shot !== 'wall' && z.p.shot !== 'look' && Math.abs(x - z.x) <= z.w / 2 && Math.abs(y - z.y) <= z.h / 2 && active(z) && (!best || z.w * z.h < best.w * best.h)) best = z;
    return best;
  }
  function camZoom() { return camZoom1() * (mateMode === 'two' && mates.length ? clamp(vw * 0.62 / Math.max(vw * 0.62, Math.abs(player.x - mates[0].x) + 200), 0.55, 1) : 1); }
  function camZoom1() {
    if (camShot && camShot.p.zoom > 0) return clamp(+camShot.p.zoom, 0.25, 4);
    const z = zones.camera.length ? areaAt(player.x, player.y) : null, by = scene.cam && scene.cam.zoomable ? uz : 1;
    if (z && z.p.fit) return clamp(Math.max(VW / z.w, VH / z.h) * by, 0.2, 6);
    return clamp((z && z.p.zoom > 0 ? +z.p.zoom : (scene.zoom || 1)) * by, 0.2, 6);
  }
  function updateCamera(dt, snap, a) {
    const p = player; if (!p) return;
    a = a == null ? 1 : a;
    const mt = mateMode === 'two' && mates.length && !mates[0].gone ? mates[0] : null, px = lerp(p.px, p.x, a) * (mt ? 0.5 : 1) + (mt ? lerp(mt.px, mt.x, a) * 0.5 : 0), py = lerp(p.py, p.y, a) * (mt ? 0.5 : 1) + (mt ? lerp(mt.py, mt.y, a) * 0.5 : 0), CM = scene.cam || {}, how = CM.follow || 'smooth', high = CM.high > 0 ? +CM.high : 0.6, quick = CM.speed > 0 ? +CM.speed : how === 'tight' ? 2.6 : 1;
    const wantLead = side ? p.facing * (Math.abs(p.vx) > 120 ? 300 : 90) / zoom * (CM.ahead == null ? how === 'tight' ? 0 : 1 : +CM.ahead) : 0;
    lead = snap ? wantLead : lerp(lead, wantLead, 1 - Math.exp(-dt * 2.2));
    let tx = px + lead - vw / 2;
    let ty;
    if (how === 'screens') { tx = Math.floor(px / vw) * vw; ty = Math.floor(py / vh) * vh; }
    else if (!side) ty = py - vh / 2;
    else if (snap) ty = py - vh * high;
    else if (how === 'steady' && !p.grounded && py - camY > vh * 0.12 && py - camY < vh * 0.88) ty = camY;
    else if (how === 'steady') ty = py - vh * high;
    else if (py - camY < vh * (high - 0.28)) ty = py - vh * (high - 0.28);
    else if (py - camY > vh * (high + 0.06)) ty = py - vh * (high + 0.06);
    else ty = camY;
    let held = false;
    if (zones.camera.length) {
      const maxX = Math.max(0, scene.w - vw), maxY = Math.max(0, scene.h - vh), z = areaAt(px, py), was = camArea;
      for (const q of zones.camera) if (q.alive && q.p.shot === 'look' && active(q)) { const r = clamp(+q.p.radius || 12, 1, 60) * TILE, d = Math.hypot(q.x - px, q.y - py); if (d < r) { const k = clamp(+q.p.pull || 0.5, 0, 1) * clamp((1 - d / r) * 2.5, 0, 1); tx = lerp(tx, q.x - vw / 2, k); ty = lerp(ty, q.y - vh / 2, k); held = true; } }
      if (z) {
        const shot = z.p.shot || 'room', L = z.x - z.w / 2, U = z.y - z.h / 2; held = true;
        if (shot === 'still') { tx = z.x - vw / 2; ty = z.y - vh / 2; }
        else if (shot === 'shift') { tx += (+z.p.dx || 0) * TILE; ty += (+z.p.dy || 0) * TILE; }
        else { tx = z.w > vw ? clamp(tx, L, L + z.w - vw) : z.x - vw / 2; ty = z.h > vh ? clamp(ty, U, U + z.h - vh) : z.y - vh / 2; }
      }
      for (const q of zones.camera) if (q.alive && q.p.shot === 'wall' && active(q)) {
        if (q.h >= q.w) { if (Math.abs(py - q.y) <= q.h / 2) { tx = px < q.x ? Math.min(tx, q.x - vw) : Math.max(tx, q.x); held = true; } }
        else if (Math.abs(px - q.x) <= q.w / 2) { ty = py < q.y ? Math.min(ty, q.y - vh) : Math.max(ty, q.y); held = true; }
      }
      tx = clamp(tx, 0, maxX); ty = clamp(ty, 0, maxY); camArea = z; if (z !== was) camEase = 1;
    }
    if (camEase > 0) camEase -= dt;
    const q1 = held || camEase > 0 ? (camArea && camArea.p.speed > 0 ? +camArea.p.speed : 1) * 4.5 : 7 * quick, q2 = held || camEase > 0 ? q1 : how === 'steady' ? 3.2 * quick : 6 * quick;
    if (camShot) {                                    // the opening shot, then a glide to the hero
      const k = camHold > 0 ? 0 : clamp(1 - camGlide / camGlide0, 0, 1), e = k * k * (3 - 2 * k);
      camX = lerp(camShot.x - vw / 2, tx, e); camY = lerp(camShot.y - vh / 2, ty, e);
    } else { camX = snap ? tx : lerp(camX, tx, 1 - Math.exp(-dt * (how === 'screens' ? 9 : q1))); camY = snap ? ty : lerp(camY, ty, 1 - Math.exp(-dt * (how === 'screens' ? 9 : q2))); }
    if (scene.scroll > 0 && side) camX = scrollX;
    camX = scene.w > vw ? clamp(camX, 0, scene.w - vw) : (scene.w - vw) / 2;
    if (RU.noBack && side) camX = Math.max(camX, Math.min(backX, Math.max(0, scene.w - vw)));
    camY = scene.h > vh ? clamp(camY, 0, scene.h - vh) : side ? scene.h - vh : (scene.h - vh) / 2;   // zoomed far out, the ground stays at the bottom
  }

  /* ---------- drawing ---------- */
  const glowCache = new Map();
  function glowTex(col) {
    let g = glowCache.get(col);
    if (!g) { g = document.createElement('canvas'); g.width = g.height = 128; const x = g.getContext('2d'), gr = x.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, alpha(col, 0.9)); gr.addColorStop(0.35, alpha(col, 0.4)); gr.addColorStop(1, alpha(col, 0)); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); glowCache.set(col, g); }
    return g;
  }
  function lightOf(e) {                              // [radius, colour, strength] for glow and for lighting dark levels
    const o = e.o, a = o.a, big = Math.max(e.w, e.h);
    if (e === player) return e.gone ? null : [520, e.starT > 0 ? '#ffe08a' : '#ffffff', 0.0];
    if (o.glow > 0) return [big * 0.7 + 260 * (0.5 + o.glow), o.gc || '#ffd98a', 0.3 + o.glow * 0.4];
    if (e.role === 'coin' || e.role === 'key' || e.role === 'life') return [big * 1.3, o.color, 0.3];
    if (e.role === 'powerup') return [big * 1.8, o.color, 0.5];
    if (e.role === 'goal' || (e.role === 'checkpoint' && e.s.on)) return [big * 1.1, e.role === 'goal' ? o.color : o.color2, 0.3];
    if (a === 'mc-laser' && e.s.off) return null;
    if (LIGHTS[a]) return [LIGHTS[a] === 2 ? 620 : big * 0.9, a === 'lv-portal' || a === 'sc-crystal' ? o.color : a === 'mc-tele' ? (CH[e.p.channel] || CH.A) : a === 'mc-laser' ? o.color : o.color2, LIGHTS[a] === 2 ? 0.5 : 0.35];
    return null;
  }
  let maskCv = null, vigCv = null;
  function text(str, x, y, size, align, col, weight) {
    str = W9(str);
    c.font = (weight || 700) + ' ' + size + 'px ' + FONT; c.textAlign = align || 'left'; c.textBaseline = 'middle';
    c.lineJoin = 'round'; c.lineWidth = size * 0.2; c.strokeStyle = 'rgba(12,13,16,.85)'; c.strokeText(str, x, y);
    c.fillStyle = col || '#ffffff'; c.fillText(str, x, y);
  }
  function wrap(str, max) {
    const words = String(str).split(/\s+/), lines = []; let cur = '';
    for (const w of words) { if ((cur + ' ' + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
    if (cur) lines.push(cur);
    return lines.slice(0, 9);
  }
  function groundBelow(x, y) {
    let best = 1e9;
    for (const s of near(x, 10)) if (blocks(s) && s.role !== 'valve' && x > s.x - s.hw && x < s.x + s.hw) { const t = s.y - s.hh; if (t >= y - 4 && t < best) best = t; }
    for (const s of plats) if (s.alive && s.role === 'platform' && x > s.x - s.hw && x < s.x + s.hw) { const t = s.y - s.hh; if (t >= y - 4 && t < best) best = t; }
    for (const s of hills) if (s.alive && x > s.x - s.hw && x < s.x + s.hw) { const t = hillTop(s, x); if (t >= y - 60 && t < best) best = t; }
    return best;
  }
  function drawEnt(e, a) {
    const s = e.s;
    s.dx = lerp(e.px, e.x, a); s.dy = lerp(e.py, e.y, a);
    if (s.shake) s.dx += Math.sin(tLevel * 70) * 5;
    if (e === player || (mates.length && mates.indexOf(e) >= 0)) {
      s.vx = e.vx; s.vy = side ? e.vy : 0; s.grounded = side ? (e.grounded || e.climb) : true; s.walk = e.walk;
      s.dir = side ? -1 : Math.abs(Math.cos(e.aimA)) > 0.72 ? (Math.cos(e.aimA) > 0 ? 0 : 2) : Math.sin(e.aimA) > 0 ? 1 : 3; s.armed = tool('sword') || !!e.p.sword; s.lamp = kitSel === 'lamp'; s.hold = kitShowT > 0; s.vx2 = e.vx; s.vy2 = e.vy;
      s.blink = kitShowT <= 0 && e.inv > 0 && Math.floor(e.inv * 12) % 2 === 0; s.hurt = e.kb > 0; s.act = e.swordT > 0;
      const steer = !side && e.p.car || !side && (CAT_BY_ID[e.o.a] || {}).steer || (!side && e.o.a === 'hero-ship');
      if (steer) { s.aim = e.aimA; s.facing = 1; } else { s.aim = null; s.facing = e.facing; }
    } else if (e.role === 'enemy') { if (!side) { const ex = e.x - e.px, ey = e.y - e.py; if (Math.abs(ex) + Math.abs(ey) > 0.2) s.dir = Math.abs(ex) > Math.abs(ey) ? (ex > 0 ? 0 : 2) : ey > 0 ? 1 : 3; } s.mv = Math.abs(e.x - e.px) + Math.abs(e.y - e.py) > 0.2; s.hurt = e.dying > 0; }
    if (e.gone > 0 || e.hid2 || (e === player && e.inCannon)) return;
    if (e.role === 'hazard' && s.off && !s.warn && !/^mc-(laser|steam|firejet|elecfloor)$/.test(e.o.a)) { c.save(); c.globalAlpha = 0.25; drawObject(c, e.o, tGame, s, project); c.restore(); return; }
    if ((e.role === 'music' || e.role === 'sound') && !e.p.seen || e.role === 'camera' || (CAT_BY_ID[e.o.a] || {}).unseen) return;          // heard or felt, not seen
    if (e.ghosted) { c.save(); c.globalAlpha = 0.28; drawObject(c, e.o, tGame, s, project); c.restore(); return; }
    if (e.p.foeWall && e.role === 'solid') { c.save(); c.globalAlpha = 0.35; drawObject(c, e.o, tGame, s, project); c.restore(); return; }
    if (s.pivot) { c.strokeStyle = 'rgba(20,22,28,.9)'; c.lineWidth = 10; c.beginPath(); c.moveTo(s.pivot[0], s.pivot[1]); c.lineTo(s.dx, s.dy); c.stroke(); c.strokeStyle = '#8f98a3'; c.lineWidth = 5; c.setLineDash([14, 10]); c.stroke(); c.setLineDash([]); c.fillStyle = '#3b4450'; c.fillRect(s.pivot[0] - 16, s.pivot[1] - 16, 32, 32); }
    const plain9 = settings.contrast && (e.o.depth == null || e.o.depth === 1) ? plainKind(e, e === player) : '';
    if (plain9) { const w9 = e.w + 20, h9 = e.h + 20; c.fillStyle = PLAINCOL[plain9]; c.globalAlpha = plain9 === 'ground' ? 0.2 : 0.34; c.beginPath(); c.roundRect(s.dx - w9 / 2, s.dy - h9 / 2, w9, h9, 16); c.fill(); c.globalAlpha = 1; }
    drawObject(c, e.o, tGame, s, project);
    if (plain9) { const g9 = plain9 === 'ground', w9 = e.w + (g9 ? 0 : 20), h9 = e.h + (g9 ? 0 : 20); c.strokeStyle = 'rgba(0,0,0,.85)'; c.lineWidth = g9 ? 8 : 13; c.beginPath(); c.roundRect(s.dx - w9 / 2, s.dy - h9 / 2, w9, h9, g9 ? 4 : 16); c.stroke(); c.strokeStyle = PLAINCOL[plain9]; c.lineWidth = g9 ? 4 : 7; c.stroke(); }
    if (s.frozen && e.role === 'enemy') { c.fillStyle = 'rgba(160,225,255,.45)'; c.fillRect(s.dx - e.w / 2 - 6, s.dy - e.h / 2 - 6, e.w + 12, e.h + 12); c.strokeStyle = '#dff4ff'; c.lineWidth = 5; c.strokeRect(s.dx - e.w / 2 - 6, s.dy - e.h / 2 - 6, e.w + 12, e.h + 12); }
    if (s.nap) for (let i = 0; i < 3; i++) { const k = (tGame * 0.6 + i / 3) % 1; c.globalAlpha = 1 - k; text('z', s.dx + 30 + k * 50 + i * 6, s.dy - e.h / 2 - 10 - k * 90, 34 + k * 22, 'center', '#ffffff', 700); c.globalAlpha = 1; }
    if (e.p.aura && !(e.dying > 0)) { c.strokeStyle = 'rgba(123,227,255,.55)'; c.lineWidth = 6; c.setLineDash([26, 20]); c.lineDashOffset = -tGame * 40; c.beginPath(); c.arc(s.dx, s.dy, Math.max(e.w, e.h) * 0.75, 0, TAU); c.stroke(); c.setLineDash([]); }
    if (e.role === 'coin' && +e.p.seq > 0) text(String(Math.round(e.p.seq)), s.dx, s.dy + 2, Math.min(e.w, e.h) * 0.62, 'center', '#ffffff', 800);
    if (e.role === 'enemy' && e.hp > 1 && !(e.dying > 0)) { const n = Math.min(e.hp, 8); for (let i = 0; i < n; i++) { c.fillStyle = '#ff4d6d'; c.fillRect(s.dx - n * 11 + i * 22, s.dy - e.h / 2 - 34, 16, 12); c.strokeStyle = 'rgba(12,13,16,.85)'; c.lineWidth = 3; c.strokeRect(s.dx - n * 11 + i * 22, s.dy - e.h / 2 - 34, 16, 12); } }
  }
  function render(a) {
    const bw = cv.width, bh = cv.height, fx = settings.effects;
    c.setTransform(bw / VW, 0, 0, bh / VH, 0, 0);
    c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    drawBackdrop(c, scene, camX, camY, tGame);
    if (fx && scene.weather !== 'none') drawWeather(c, scene.weather, tGame, camX, camY, scene.wx, 'back');
    let sx = 0, sy = 0;
    if (shake > 0) { sx = (Math.random() - 0.5) * 36 * (shake / 0.22); sy = (Math.random() - 0.5) * 36 * (shake / 0.22); }
    const cx = camX + vw / 2, cy = camY + vh / 2, m0 = 460;
    const onScreen = e => { const m = Math.max(e.w, e.h) / 2 + m0; return !(e.x + m < camX || e.x - m > camX + vw || e.y + m < camY || e.y - m > camY + vh); };
    c.save(); c.scale(zoom, zoom); c.translate(-camX + sx, -camY + sy);
    /* far and near background pieces drift slower than the level */
    for (const e of ents) { const d = e.o.depth; if (!e.alive || d == null || d >= 1) continue; c.save(); c.translate((cx - e.x) * (1 - d), (cy - e.y) * (1 - d) * 0.4); c.globalAlpha = e.o.clear ? 1 : 0.6 + d * 0.4; drawEnt(e, a); c.restore(); }
    if (settings.contrast) { c.fillStyle = 'rgba(9,10,15,.68)'; c.fillRect(camX - 200, camY - 200, vw + 400, vh + 400); }      // the distance steps back
    if (fx) {                                        // soft contact shadows
      c.fillStyle = 'rgba(8,10,16,.3)';
      for (const e of ents) {
        if (!e.alive || !onScreen(e) || !(e === player || e.role === 'enemy' || e.role === 'coin' || e.role === 'key' || e.role === 'life' || e.role === 'powerup' || e.role === 'crate')) continue;
        if (!side) { c.beginPath(); c.ellipse(e.x + 10, e.y + e.h * 0.34, e.w * 0.42, e.h * 0.16, 0, 0, TAU); c.fill(); continue; }
        if (e === player && e.gone) continue;
        const feet = e.y + e.h / 2, gy = groundBelow(e.x, feet - 10), d = gy - feet;
        if (d < 460) { const k = 1 - Math.max(0, d) / 460; c.beginPath(); c.ellipse(e.x, gy + 4, e.w * 0.42 * k, 12 * k, 0, 0, TAU); c.fill(); }
      }
    }
    const tall = !side && RU.tall, feet9 = e => lerp(e.py, e.y, a) + (e.flatS ? -1e6 : e.hoy + e.hh); let row9 = ents, over9 = [];
    if (tall) { row9 = ents.filter(e => e.alive && onScreen(e)); for (const e of row9) { const d = CAT_BY_ID[e.o.a] || {}; e.flatS = !!d.flat || e.role === 'floor' || e.role === 'teleport' && !d.tall || e.role === 'field'; } const pf = feet9(player); row9 = row9.map((e, i) => [e.flatS ? -1e6 + i : feet9(e), e]).sort((q, r) => q[0] - r[0]).map(q => q[1]); over9 = row9.filter(e => e !== player && !e.flatS && feet9(e) > pf); }
    for (const e of row9) {
      if (!e.alive || e === player || !onScreen(e)) continue; if (e.role === 'player' && e.gone) continue;
      const d = e.o.depth; if (d != null && d !== 1) continue; if (over9.length && over9.indexOf(e) >= 0) continue;
      drawEnt(e, a);
    }
    if (!player.gone && !player.ghost) {
      const p = player;
      for (let i = 0; i < p.trail.length; i++) { c.save(); c.globalAlpha = 0.12 + i * 0.07; const s2 = Object.assign({}, p.s, { dx: p.trail[i][0], dy: p.trail[i][1] }); drawObject(c, p.o, tGame, s2, project); c.restore(); }
      drawEnt(p, a);
      const px = p.s.dx, py = p.s.dy;
      for (const e of over9) if (e.o.depth == null || e.o.depth === 1) drawEnt(e, a);
      if (kitShowT > 0 && kitShow) { const d = CAT_BY_ID[kitShow === 'vessel' ? 'ad-vessel' : TOOLS[kitShow].a], m = 120 / Math.max(d.w, d.h), up = Math.min(1, (1.7 - kitShowT) * 5); c.save(); c.globalCompositeOperation = 'lighter'; const r9 = 190 + Math.sin(tGame * 8) * 14; c.globalAlpha = 0.5; c.drawImage(glowTex('#ffe08a'), px - r9, py - 150 * up - r9, r9 * 2, r9 * 2); c.restore(); drawObject(c, makeObject(d.id, px, py - 150 * up, { w: d.w * m, h: d.h * m }), 0, null, project); }
      if (p.shield) { c.strokeStyle = 'rgba(120,190,255,.9)'; c.lineWidth = 7; c.beginPath(); c.arc(px, py, Math.max(p.w, p.h) * 0.62 + Math.sin(tGame * 5) * 4, 0, TAU); c.stroke(); c.fillStyle = 'rgba(120,190,255,.14)'; c.fill(); }
      if (has('orbit')) { const an = tLevel * 4; c.fillStyle = '#ffd23f'; c.strokeStyle = '#8a6a10'; c.lineWidth = 6; c.beginPath(); c.arc(px + Math.cos(an) * 170, py + Math.sin(an) * 170, 30, 0, TAU); c.fill(); c.stroke(); }
      if (has('buddy')) { const bx = px - p.facing * 90, by = py - 120 + Math.sin(tGame * 3) * 10; c.fillStyle = '#7be3ff'; c.strokeStyle = '#1f5a78'; c.lineWidth = 5; c.beginPath(); c.arc(bx, by, 28, 0, TAU); c.fill(); c.stroke(); c.fillStyle = '#17181a'; for (const k of [-1, 1]) { c.beginPath(); c.arc(bx + k * 9 + p.facing * 4, by - 3, 4, 0, TAU); c.fill(); } }
      if (p.starT > 0) { for (let i = 0; i < 4; i++) { const an = tGame * 5 + i * TAU / 4; c.fillStyle = 'hsl(' + Math.round((tGame * 300 + i * 90) % 360) + ',95%,65%)'; c.fillRect(px + Math.cos(an) * p.w * 0.7 - 9, py + Math.sin(an) * p.h * 0.6 - 9, 18, 18); } }
      if (p.s.ring > 0) { c.strokeStyle = alpha('#ffffff', p.s.ring / 0.3); c.lineWidth = 8; c.beginPath(); c.ellipse(px, py + p.h / 2, (0.3 - p.s.ring) * 600 + 20, ((0.3 - p.s.ring) * 600 + 20) * 0.3, 0, 0, TAU); c.stroke(); }
      if (p.swordT > 0) { const an = side ? (p.facing > 0 ? 0 : Math.PI) : p.aimA, k = 1 - p.swordT / 0.16; c.strokeStyle = alpha('#ffffff', 1 - k); c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.arc(px, py, 130, an - 1 + k * 0.6, an + 1 - k * 0.2); c.stroke(); }
      if (p.jetT > 0 || p.featherT > 0 || p.speedT > 0) { c.fillStyle = alpha(p.jetT > 0 ? '#ffb13b' : p.featherT > 0 ? '#7be3ff' : '#ff8a3c', 0.5); c.fillRect(px - p.facing * (p.w * 0.5 + 14) - 7, py + Math.sin(tGame * 20) * 10, 14, 14); }
    }
    if (player.zip) { c.strokeStyle = '#c98b4e'; c.lineWidth = 9; c.beginPath(); c.moveTo(player.s.dx, player.s.dy - 30); c.lineTo(player.zip.x, player.zip.y + player.hh); c.stroke(); }
    if (player.ghost) { c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 6; c.strokeRect(lerp(player.px, player.x, a) - 30, lerp(player.py, player.y, a) - 30, 60, 60); }
    for (const s of shots) if (s.look && (s.look !== 'bar' || s.col || s.k !== 1)) shotPic(c, s.look, s.x, s.y, s.vx, s.vy, s.col || { bubble: '#8fe0ff', star: '#ffd23f', fire: '#ff6a2f', arrow: '#e5372b', laser: '#ff4d6d', leaf: '#57c27a', note: '#8e7bff', heart: '#ff4d6d', bolt: '#ffe14a', rock: '#9a938a', feather: '#dfeaf5', ball: '#35c3e8' }[s.look] || '#ffb13b', s.k, tGame); else { c.fillStyle = '#fff3b0'; c.fillRect(s.x - 22, s.y - 9, 44, 18); c.fillStyle = '#ffb13b'; c.fillRect(s.x - 22 - Math.sign(s.vx || 1) * 16, s.y - 5, 16, 10); }
    for (const s of ebul) { c.fillStyle = '#ff4d4d'; c.beginPath(); c.arc(s.x, s.y, 18, 0, TAU); c.fill(); c.fillStyle = '#ffd0d0'; c.beginPath(); c.arc(s.x - 4, s.y - 4, 8, 0, TAU); c.fill(); }
    for (const b of bombs) { if (b.e || b.bad) continue; c.fillStyle = '#17181a'; c.beginPath(); c.arc(b.x, b.y, 30, 0, TAU); c.fill(); c.fillStyle = Math.floor(b.t * 10) % 2 ? '#ffb13b' : '#ff4d4d'; c.beginPath(); c.arc(b.x + 18, b.y - 30, 9, 0, TAU); c.fill(); }
    if (RU.rise > 0 && side) { c.fillStyle = '#e5471f'; c.fillRect(camX - 50, riseY, vw + 100, scene.h - riseY + 900); c.fillStyle = '#ffb13b'; for (let x = Math.floor(camX / 160) * 160; x < camX + vw + 160; x += 160) { c.beginPath(); c.arc(x + 80, riseY + Math.sin(tGame * 3 + x) * 8, 60, Math.PI, 0); c.fill(); } }
    for (const q of parts) { c.globalAlpha = clamp(q.life / q.max * 1.4, 0, 1); c.fillStyle = q.col; c.fillRect(q.x - q.size / 2, q.y - q.size / 2, q.size, q.size); }
    c.globalAlpha = 1;
    for (const e of ents) { const d = e.o.depth; if (!e.alive || d == null || d <= 1) continue; c.save(); c.translate((cx - e.x) * (1 - d), 0); drawEnt(e, a); c.restore(); }
    const lamp = scene.light && scene.light !== 'none' ? 1 + (LIGHTING[scene.light].lamps || 0) * 1.2 : 1; if (scene.light && scene.light !== 'none') lightOver(c, scene.light, camX - 60, camY - 60, vw + 120, vh + 120);
    if (fx) {                                        // glow pass
      c.globalCompositeOperation = 'lighter';
      for (const e of ents) { if (!e.alive || !onScreen(e)) continue; const L = lightOf(e); if (!L || !L[2]) continue; c.globalAlpha = Math.min(1, L[2] * lamp) * (0.85 + Math.sin(tGame * 6 + e.bx) * 0.15); if (e.o.a === 'lv-lava' || e.o.a === 'mc-laser') c.drawImage(glowTex(L[1]), e.x - e.w / 2 - 120, e.y - e.h / 2 - 160, e.w + 240, e.h + 320); else c.drawImage(glowTex(L[1]), e.x - L[0], e.y - L[0], L[0] * 2, L[0] * 2); }
      c.globalAlpha = 0.6; for (const s of ebul) c.drawImage(glowTex('#ff4d4d'), s.x - 70, s.y - 70, 140, 140); for (const s of shots) if (!s.look || ['bar', 'fire', 'laser', 'bolt', 'star'].indexOf(s.look) >= 0) c.drawImage(glowTex('#ffd27a'), s.x - 70, s.y - 70, 140, 140);
      c.globalCompositeOperation = 'source-over'; c.globalAlpha = 1;
    }
    for (const q of pops) { c.globalAlpha = clamp(q.life * 2, 0, 1); text(q.text, q.x, q.y, 54, 'center', q.col, 800); }
    c.globalAlpha = 1;
    if (cheat.boxes) { c.lineWidth = 4; for (const e of ents) { if (!e.alive || e.role === 'none') continue; c.strokeStyle = e === player ? '#ffffff' : e.role === 'enemy' || e.role === 'hazard' ? '#ff5a4d' : blocks(e) && solids.indexOf(e) >= 0 ? '#57c27a' : '#f2b233'; c.strokeRect(e.x - e.hw, e.y + e.hoy - e.hh, e.hw * 2, e.hh * 2); } }
    if (!dressed()) drawSigns();
    c.restore();
    if (fx && scene.weather !== 'none') drawWeather(c, scene.weather, tGame, camX, camY, scene.wx, 'front');
    if (isDark()) {                                // darkness with holes cut by every light
      if (!maskCv) { maskCv = document.createElement('canvas'); maskCv.width = 480; maskCv.height = 270; }
      const m = maskCv.getContext('2d'), k = 480 / VW * zoom;
      m.globalCompositeOperation = 'source-over'; m.globalAlpha = 1; m.clearRect(0, 0, 480, 270); m.fillStyle = 'rgba(5,7,18,.95)'; m.fillRect(0, 0, 480, 270);
      m.globalCompositeOperation = 'destination-out';
      const tex = glowTex('#ffffff');
      for (const e of ents) { if (!e.alive || !onScreen(e)) continue; const L = e === player ? [760, 0, 1] : lightOf(e); if (!L) continue; const r = (e === player ? 760 * (kitOn() ? (tool('lamp') ? 1.15 : 0.42) : 1) * (+player.p.lamp > 0 ? clamp(+player.p.lamp, 0.3, 4) : 1) : Math.max(L[0] * 1.5, 220)) * k, x = (e.x - camX) * k, y = (e.y - camY) * k; m.globalAlpha = e === player ? 1 : 0.9; m.drawImage(tex, x - r, y - r, r * 2, r * 2); if (e === player) m.drawImage(tex, x - r * 0.6, y - r * 0.6, r * 1.2, r * 1.2); }
      for (const s of ebul.concat(shots)) { const r = 200 * k; m.drawImage(tex, (s.x - camX) * k - r, (s.y - camY) * k - r, r * 2, r * 2); }
      c.drawImage(maskCv, 0, 0, VW, VH);
    }
    if (fx) {                                        // vignette
      if (!vigCv) { vigCv = document.createElement('canvas'); vigCv.width = 320; vigCv.height = 180; const v = vigCv.getContext('2d'), g = v.createRadialGradient(160, 90, 70, 160, 90, 200); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,10,.42)'); v.fillStyle = g; v.fillRect(0, 0, 320, 180); }
      c.drawImage(vigCv, 0, 0, VW, VH);
      if (player.inWater && side) { c.fillStyle = 'rgba(40,120,200,.14)'; c.fillRect(0, 0, VW, VH); }
      if (frozenT > 0) { c.fillStyle = 'rgba(150,220,255,.1)'; c.fillRect(0, 0, VW, VH); }
    }
    if (iris > 0) {                                  // circular wipe when a level starts or the player comes back
      const k = clamp(iris, 0, 1), r = (1 - k * k) * 2500, px = (lerp(player.px, player.x, a) - camX) * zoom, py = (lerp(player.py, player.y, a) - camY) * zoom;
      c.fillStyle = '#05060a'; c.beginPath(); c.rect(0, 0, VW, VH); c.arc(px, py, Math.max(0, r), 0, TAU, true); c.fill('evenodd');
    }
    if (kitSaid && kitShowT <= 0 && state === 'play' && !talkNow) { const k = kitSaid, T9 = TOOLS[k]; kitSaid = ''; startTalk({ o: player.o, p: { talk: JSON.stringify({ sets: [{ lines: [{ w: T9 ? T9.n : 'A heart vessel', a: T9 ? T9.a : 'ad-vessel', t: T9 ? T9.say : 'One more heart. You can carry ' + topHearts() + ' now, and all of them are full.' }] }] }) }, x: player.x, y: player.y, told: true }); }
    styleOf();
    if (state === 'play' || state === 'pause' || ending) hudLayer(); else if (hudCv && !hudCv.hidden) hudCv.getContext('2d').clearRect(0, 0, hudCv.width, hudCv.height);
  }
  const bubK = () => project.hud.text * ({ small: 0.85, normal: 1, large: 1.25, huge: 1.5 })[settings.size];
  function sayBub(e, str, id, tail9) { str = W9(str);  // words in one of the fifty styles, with a tail to the one who speaks
    const K = bubK() * 1.3, B = bubSize(c, id, str, K, 24); if (!B.lines.length || !str) return; const how = tail9 ? 'above' : project.hud.says, lift = (tail9 ? 86 : 40) * K, ex = lerp(e.px, e.x, 1), bx = clamp(ex - B.w / 2 + (tail9 ? B.w * 0.12 : 0), camX + 34, Math.max(camX + 34, camX + vw - B.w - 34));
    const hits2 = y => ents.some(q => q !== e && q.alive && (q === player || (q.role === 'enemy' && !(q.dying > 0))) && q.x + q.hw > bx - 20 && q.x - q.hw < bx + B.w + 20 && q.y + q.hh > y - 20 && q.y - q.hh < y + B.h + 20); let by = how === 'top' ? camY + 40 / zoom : how === 'bottom' ? camY + vh - B.h - 50 : e.y - e.h / 2 - B.h - lift, dir = 1;
    if (tail9) { if (by < camY + 24) { by = e.y + e.h / 2 + lift; dir = -1; if (by + B.h > camY + vh - 20) { by = camY + 24; dir = 1; } } } else { if (by < camY + 20) by = camY + 20; if (how !== 'bottom' && hits2(by)) { const top2 = camY + 20, low2 = camY + vh - B.h - 30; if (!hits2(top2)) by = top2; else if (!hits2(low2)) by = low2; } }
    const a = tail9 && settings.effects ? clamp((e.sayA || 0) / 0.16, 0.05, 1) : 1, pop = a < 1 ? 0.6 + 0.4 * a + Math.sin(a * Math.PI) * 0.12 : 1, tx = clamp(ex, bx + 60 * K, bx + B.w - 60 * K), ty = dir > 0 ? by + B.h : by;
    c.save(); if (pop !== 1) { c.translate(tx, ty); c.scale(pop, pop); c.translate(-tx, -ty); c.globalAlpha = a; }
    paintBub(c, id, bx, by, B.w, B.h, K, project.accent); if (tail9) paintTail(c, id, tx, ty, clamp(dir > 0 ? e.y - e.h / 2 - 14 - ty : ty - (e.y + e.h / 2) - 14, 20, 74 * K), dir, clamp(ex - tx - 14 * K, -40 * K, 40 * K), K, project.accent); paintWords(c, id, B, bx, by); c.restore();
  }
  function sayBox(e, str, prompt) {                  // words by a piece, kept off the hero and off whoever is fighting
    str = W9(str);
    if (!prompt && project.hud.signbox !== 'plain') return sayBub(e, str, project.hud.signbox, false);
    const K = bubK(), fs9 = 58 * K, lh = 74 * K, lines = wrap(str, 26); if (!lines.length) return; c.font = '600 ' + fs9 + 'px ' + FONT;
    let w = 0; for (const l of lines) w = Math.max(w, c.measureText(l).width); const bw2 = w + 96, bh2 = lines.length * lh + 56, bx = clamp(e.x - bw2 / 2, camX + 30, Math.max(camX + 30, camX + vw - bw2 - 30)), how = project.hud.says;
    const hits2 = y => ents.some(q => q !== e && q.alive && (q === player || (q.role === 'enemy' && !(q.dying > 0))) && q.x + q.hw > bx - 20 && q.x - q.hw < bx + bw2 + 20 && q.y + q.hh > y - 20 && q.y - q.hh < y + bh2 + 20); let by = how === 'top' ? camY + 40 / zoom : how === 'bottom' ? camY + vh - bh2 - 50 : e.y - e.h / 2 - bh2 - 40;
    if (by < camY + 20) by = camY + 20; if (how !== 'bottom' && hits2(by)) { const top2 = camY + 20, low2 = camY + vh - bh2 - 30; if (!hits2(top2)) by = top2; else if (!hits2(low2)) by = low2; }
    c.fillStyle = 'rgba(12,13,16,.9)'; c.fillRect(bx, by, bw2, bh2); c.fillStyle = project.accent; c.fillRect(bx, by, bw2, 10); c.fillStyle = prompt ? '#bfe8ff' : '#f4f1ea'; c.textAlign = 'left'; c.textBaseline = 'middle'; lines.forEach((l, i) => c.fillText(l, bx + 48, by + 70 * K + i * lh));
  }
  function drawSigns() {                             // under a filter they go on the clear layer, so the words stay sharp
    for (const e of ents) {
      if (!e.alive || e.gone > 0) continue; if (e.sayT > 0 && e.saying) { sayBub(e, e.saying, e.sayB || project.hud.bub, true); continue; } if (e.role !== 'sign' || !e.s.near || talkNow) continue;
      if (e.p.talk) { if (e.p.auto === 'press' || e.told) sayBox(e, (side ? 'Press up to talk' : 'X: talk'), true); } else sayBox(e, e.p.text || e.o.text || '');
    }
  }
  const WVW = VW, WVH = VH, HS0 = 1.3;
  let HS = 1.3, hudPic = null;                // the score, hearts and notes are drawn this much larger
  function drawHUD() { HS = HS0 * project.hud.size * ({ small: 0.8, normal: 1, large: 1.25, huge: 1.5 })[settings.size]; const VW = WVW / HS, VH = WVH / HS; c.save(); c.scale(HS, HS);
    if (player.p.kit) for (let i = Math.max(lives, 0); i < topHearts(); i++) { c.save(); c.translate(110 + i * 96, 110); heartPath(c, 78, 74); fs(c, 'rgba(12,13,16,.45)', 'rgba(12,13,16,.85)', 9); c.restore(); }
    for (let i = 0; i < Math.max(lives, 0); i++) { c.save(); c.translate(110 + i * 96, 110); if (player.inv > 0 && i === lives - 1) c.scale(1 + Math.sin(tGame * 20) * 0.08, 1 + Math.sin(tGame * 20) * 0.08); heartPath(c, 78, 74); fs(c, '#ff4d6d', 'rgba(12,13,16,.85)', 9); c.restore(); }
    let y = 220;
    if (player.p.kit) { const k = 1 + Math.max(0, coinPop) * 1.4; drawObject(c, makeObject('it-coin', 110, y, { w: 74 * k, h: 74 * k }), 0, null, project); text('× ' + Math.max(0, purse), 170, y, 64, 'left'); y += 90; } else if (coinsTotal) { const k = 1 + Math.max(0, coinPop) * 1.4, own = project.hud.icon === 'own' ? scene.objects.find(o => o.role === 'coin') : null; if (own) { const m = 74 * k / Math.max(own.w, own.h); drawObject(c, Object.assign({}, own, { x: 110, y: y, w: own.w * m, h: own.h * m, rot: 0, snow: 0, glow: 0, op: 1, depth: 1 }), 0, null, project); } else { el(c, 110, y, 32 * k, 32 * k); fs(c, '#ffc93c', 'rgba(12,13,16,.85)', 9); } text(coinsGot + ' / ' + coinsTotal, 164, y + 2, 62 * (1 + Math.max(0, coinPop) * 0.5), 'left'); y += 100; }
    for (const q of project.counters) { if (!q.show || (q.level && !(count[q.id] > 0) && !q.goal)) continue; if (q.icon) { const d = CAT_BY_ID[q.icon] || { w: 100, h: 100 }, a = project.assets[q.icon.slice(4)], w = (a && a.dw) || d.w, hh = (a && a.dh) || d.h, m = 70 / Math.max(w, hh); drawObject(c, makeObject(CAT_BY_ID[q.icon] ? q.icon : 'sh-rect', 110, y, { a: q.icon, w: w * m, h: hh * m }), 0, null, project); } text((q.icon ? '' : q.name + ' ') + (count[q.id] || 0) + (q.goal ? ' / ' + q.goal : ''), q.icon ? 164 : 74, y + 2, 56, 'left'); y += 92; }
    for (let i = 0; i < keys; i++) { c.save(); c.translate(104 + i * 70, y); ART['it-key'](c, 48, 80, { color: '#ffc93c', color2: '#ffffff' }, 0); c.restore(); }
    if (keys) y += 100;
    if (player.p.kit) { y += 20; const box = (x, k, key, n, on) => { c.fillStyle = 'rgba(12,13,16,.78)'; c.strokeStyle = on ? project.accent : 'rgba(255,255,255,.35)'; c.lineWidth = 6; rr(c, x, y - 50, 150, 150, 22); c.fill(); c.stroke(); if (k) { const d = CAT_BY_ID[TOOLS[k].a], m = 96 / Math.max(d.w, d.h); drawObject(c, makeObject(TOOLS[k].a, x + 75, y + 20, { w: d.w * m, h: d.h * m }), 0, null, project); } text(key, x + 22, y - 22, 34, 'left', '#ffffff', 800); if (n != null) text(String(n), x + 138, y + 76, 42, 'right', n > 0 ? '#ffe08a' : '#ff8a7a', 800); };
      if (tool('sword')) box(70, 'sword', 'X', null, false); if (kitSel) box(240, kitSel, 'C', kitSel === 'bow' ? kit.arrows || 0 : kitSel === 'bombs' ? kit.shells || 0 : null, true);
      let sx9 = 420; for (const k of TOOLKEYS) if (tool(k) && k !== 'sword' && k !== kitSel) { const d = CAT_BY_ID[TOOLS[k].a], m = 56 / Math.max(d.w, d.h); c.globalAlpha = 0.85; drawObject(c, makeObject(TOOLS[k].a, sx9 + 30, y + 66, { w: d.w * m, h: d.h * m }), 0, null, project); c.globalAlpha = 1; sx9 += 74; } y += 190; }
    const p = player, chips = [[p.shield ? 1 : 0, 'Shield', '#3f9bff', 1], [p.starT, 'Star', '#ffd23f', 8], [p.speedT, 'Speed', '#ff8a3c', 8], [p.magnetT, 'Magnet', '#e5372b', 10], [p.featherT, 'High jump', '#7be3ff', 10], [p.blasterT, 'Blaster', '#57c27a', 12], [p.jetT, 'Jet', '#c9d1d9', 6], [frozenT, 'Freeze', '#35c3e8', 6], [doubleT, '×2', '#e85fd0', 15]];
    for (const k in p.buff) if (p.buff[k] > 0) chips.push([p.buff[k], (PNAME[k] || k).split(':')[0], BADBUFF.indexOf(k) >= 0 ? '#ff6a5c' : '#c8a8ff', 10]);
    if (slowT > 0) chips.push([slowT, 'Slow motion', '#7be3ff', 10]);
    for (const ch of chips) { if (!(ch[0] > 0)) continue; c.fillStyle = 'rgba(12,13,16,.8)'; c.fillRect(74, y - 30, 330, 60); c.fillStyle = ch[2]; c.fillRect(74, y - 30, 10, 60); c.fillRect(84, y + 22, 320 * clamp(ch[0] / ch[3], 0, 1), 8); c.font = '700 40px ' + FONT; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#ffffff'; c.fillText(W9(ch[1]), 102, y - 4); y += 74; }
    text(String(score).padStart(5, '0'), VW - hudR, 110, 76, 'right');
    { const boss = ents.find(q => q.alive && q.role === 'enemy' && q.p.boss && !(q.dying > 0) && Math.abs(q.x - camX - vw / 2) < vw && sameRoom(q)); if (boss) { const bw3 = 1400, bx3 = VW / 2 - bw3 / 2; c.fillStyle = 'rgba(12,13,16,.85)'; c.fillRect(bx3 - 10, 110, bw3 + 20, 60); c.fillStyle = boss.s.rage ? '#ff4d4d' : '#ffb13b'; c.fillRect(bx3, 120, bw3 * clamp(boss.hp / boss.hp0, 0, 1), 40); text(boss.o.name || (CAT_BY_ID[boss.o.a] || {}).name || 'Boss', VW / 2, 82, 46, 'center', '#f4f1ea', 700); } }
    { let hy = 290; if (jumpsLeft >= 0) { text('Jumps ' + jumpsLeft, VW - hudR, hy, 50, 'right', '#7be3ff', 700); hy += 70; } if (RU.ammo > 0) { text('Shots ' + ammo, VW - hudR, hy, 50, 'right', '#ffd27a', 700); hy += 70; } if (RU.goalCoins > 0) { text('Collect ' + RU.goalCoins, VW - hudR, hy, 50, 'right', '#ffc93c', 700); hy += 70; } if (RU.coinShield) { text('Guard ' + purse, VW - hudR, hy, 50, 'right', purse > 0 ? '#ffc93c' : '#ff6a5c', 700); hy += 70; } if (RU.goalFar > 0) { text(Math.max(0, Math.ceil(RU.goalFar - player.x / TILE)) + ' to go', VW - hudR, hy, 50, 'right', '#7be3ff', 700); hy += 70; } if (RU.goalBreak) { text('Blocks ' + ents.filter(q => q.alive && q.role === 'breakable').length, VW - hudR, hy, 50, 'right', '#ffb13b', 700); hy += 70; } if (RU.goalScore > 0) { text('Reach ' + RU.goalScore, VW - hudR, hy, 50, 'right', '#ffc93c', 700); hy += 70; }
      if (RU.survive > 0) text('Hold on ' + fmtTime(Math.max(0, RU.survive - levelTime)), VW / 2, 200, 60, 'center', '#ffe08a', 800); }
    if (scene.timeLimit > 0) { const low = timeLeft < 10; text(fmtTime(Math.max(0, timeLeft)), VW - hudR, 200, low ? 70 + Math.sin(tGame * 12) * 6 : 58, 'right', low ? '#ff6a5c' : '#ffe08a', 800); }
    else text(fmtTime(levelTime), VW - hudR, 196, 50, 'right', '#d2cfc8', 600);
    if (banner > 0 && !ending && !ents.some(q => q.role === 'sign' && q.alive && q.s.near)) {
      c.globalAlpha = clamp(banner / 0.5, 0, 1) * clamp((2.6 - banner) / 0.25, 0, 1);
      const slide = Math.max(0, banner - 2.3) * 900;
      c.fillStyle = project.accent; c.fillRect(VW / 2 - 260 - slide, VH * 0.26 - 122, 520, 12);
      { const nm = W9(scene.name).toUpperCase(); c.font = '800 150px ' + FONT; text(nm, VW / 2 + slide, VH * 0.26, Math.min(150, 150 * VW * 0.9 / Math.max(1, c.measureText(nm).width)), 'center', '#ffffff', 800); }
      text('LEVEL ' + (sceneIx + 1) + ' OF ' + project.scenes.length, VW / 2 - slide, VH * 0.26 + 130, 54, 'center', project.accent, 700);
      c.globalAlpha = 1;
    }
    toasts.forEach((q, i) => { const k = clamp(Math.min(q.t, 4 - q.t) / 0.3, 0, 1), w9 = 760, x9 = VW - w9 * k - 20, y9 = 300 + i * 150; c.fillStyle = 'rgba(12,13,16,.92)'; c.fillRect(x9, y9, w9, 130); c.fillStyle = project.accent; c.fillRect(x9, y9, 12, 130); if (q.icon) { const d = CAT_BY_ID[q.icon] || { w: 100, h: 100 }, m = 90 / Math.max(d.w, d.h); drawObject(c, makeObject(CAT_BY_ID[q.icon] ? q.icon : 'sh-rect', x9 + 75, y9 + 65, { a: q.icon, w: d.w * m, h: d.h * m }), 0, null, project); } const tx9 = x9 + (q.icon ? 140 : 40); text(q.head, tx9, y9 + 38, 36, 'left', project.accent, 700); text(q.name, tx9, y9 + 88, Math.min(52, 52 * 18 / Math.max(18, q.name.length)), 'left', '#ffffff', 800); });
    if (hintT > 0 && hint) { c.globalAlpha = clamp(hintT / 0.4, 0, 1); text(hint, VW / 2, VH * 0.14, 64, 'center', '#ffffff', 700); c.globalAlpha = 1; }
    if (cheat.god || cheat.slow) text((cheat.god ? 'NO DAMAGE ' : '') + (cheat.slow ? 'SLOW MOTION' : ''), VW / 2, VH - 70, 44, 'center', '#f2b233', 700);
    c.restore();
  }

  /* ---------- size and picture quality ---------- */
  function resize() {
    const r = root.getBoundingClientRect(), W = r.width, H = r.height;
    if (!W || !H) return; if (st3) size3();
    let cw = W, ch = W * 9 / 16;
    if (ch > H) { ch = H; cw = H * 16 / 9; }
    hudR = H - ch > 120 ? 190 : clamp(Math.round((72 - (W - cw) / 2) * VW / cw), 190, 1100);   // keep the score clear of the pause button in small windows
    cv.style.width = Math.round(cw) + 'px'; cv.style.height = Math.round(ch) + 'px';
    const q = settings.quality in QUALITY ? settings.quality : 'auto';
    let bw = q === 'auto' ? clamp(Math.round(cw * (window.devicePixelRatio || 1) * autoScale), 640, VW) : QUALITY[q];
    bw = Math.round(bw / 16) * 16;
    const bh = Math.round(bw * 9 / 16);
    if (cv.width !== bw || cv.height !== bh) { cv.width = bw; cv.height = bh; }
    lookOf(); labels();
  }
  /* ---------- keys the player picks, and sight ---------- */
  for (const k of bubsIn(project)) wantFont(bubOf(k)[8]);
  /* ---------- the look of the screens ---------- */
  let ownNow = null, ownT = 0, ownSeen = -1;
  function dressBtn(b, id, size) {
    let cv9 = b.querySelector('canvas'); b.classList.toggle('bb', !!id); if (!id) { if (cv9) cv9.remove(); b.style.fontSize = ''; return; } b.classList.toggle('bn', bubOf(id)[9].indexOf('caps') < 0 && ['chunky', 'arcade', 'grand'].indexOf(bubOf(id)[8]) < 0); b.style.setProperty('--bk', bubInk(id)); b.style.setProperty('--bf', bubFont(id)); b.style.fontSize = size && size !== 1 ? 'max(14px,calc(var(--u)*' + (1.1 * size).toFixed(2) + '))' : '';
    if (!cv9) { cv9 = document.createElement('canvas'); b.appendChild(cv9); } const w = b.offsetWidth, h9 = b.offsetHeight, d = Math.min(2, window.devicePixelRatio || 1); if (!w) return; cv9.width = (w + 40) * d; cv9.height = (h9 + 40) * d; const x = cv9.getContext('2d'); x.scale(d, d); paintBub(x, id, 23, 23, w - 6, h9 - 6, clamp(h9 / 130, 0.25, 0.8), project.accent);
  }
  function dressScreen(name) {
    const L = project.screens || {}, sub = SIDE9.indexOf(name) >= 0, D = L[name], s = $('[data-screen="' + name + '"]'); if (!s) return; ownNow = null; const T = L.title, btn = sub ? (T && T.btn) || '' : D ? D.btn : '', size = D ? D.bsize : 1;
    s.classList.toggle('own', !!D); for (const q of ['left', 'right', 'low']) s.classList.toggle('pl-' + q, !!D && D.place === q); let bg = s.querySelector('canvas.sbg'); const hd = s.querySelector('h1,h2');
    if (D) {
      for (const k of bubsIn(project).map(q => bubOf(q)[8]).concat(D.hfont || [])) wantFont(k); s.style.setProperty('--tc', D.tcol); s.style.background = D.bg === 'game' ? 'rgba(12,13,16,' + D.dim / 100 + ')' : '#000';
      if (!bg) { bg = document.createElement('canvas'); bg.className = 'sbg'; bg.width = 1920; bg.height = 1080; s.insertBefore(bg, s.firstChild); } ownNow = { D: D, cv: bg }; ownT = 0; drawOwn(0);
      if (hd) { if (hd.dataset.t0 == null) hd.dataset.t0 = hd.textContent; hd.textContent = D.head || (name === 'title' ? project.name : name === 'won' && hd.dataset.t ? hd.textContent : hd.dataset.t0); hd.style.cssText = headCss(D); const bars = s.querySelector('.gds-bars'); if (bars) bars.hidden = !D.bars; }
      let tx = s.querySelector('.gds-own'); if (D.text && !tx) { tx = document.createElement('p'); tx.className = 'gds-own'; hd.after(tx); } if (tx) { tx.textContent = D.text; tx.hidden = !D.text; }
      for (const b of s.querySelectorAll('.gds-btn[data-act]')) { const a = b.dataset.act; if (D.names[a]) b.firstChild && b.firstChild.nodeType === 3 ? b.firstChild.data = D.names[a] : b.prepend(D.names[a]); if (D.off.indexOf(a) >= 0) { b.hidden = true; b.dataset.off = '1'; } else if (b.dataset.off) { b.hidden = false; delete b.dataset.off; } }
    } else if (bg) { bg.remove(); s.style.background = ''; if (hd) hd.style.cssText = ''; }
    for (const b of s.querySelectorAll('.gds-btn')) dressBtn(b, btn, size); if (btn) document.fonts && document.fonts.ready.then(() => { if (screen === name) for (const b of s.querySelectorAll('.gds-btn')) dressBtn(b, btn, size); });
  }
  function drawOwn(dt) { if (!ownNow) return; ownT += dt; const c9 = ownNow.cv.getContext('2d'); c9.setTransform(1, 0, 0, 1, 0, 0); c9.clearRect(0, 0, 1920, 1080); c9.setTransform(1920 / VW, 0, 0, 1080 / VH, 0, 0); paintScreen(c9, ownNow.D, project, ownT, true); }
  const SIDE9 = ['settings', 'levels', 'achs', 'times', 'comfort', 'keys'], keyDown9 = new Map(); let keyWait = '';
  function wearSight() { root.style.filter = sightFilter(settings.sight); root.classList.toggle('gds-plain', !!settings.contrast); if (st3) st3.cv.style.filter = (st3.cv.style.filter || '').replace(/ ?contrast\(1\.3\) saturate\(1\.25\)/, '') + (settings.contrast ? ' contrast(1.3) saturate(1.25)' : ''); }
  function fillKeys() {
    const box = $('.gds-keys'); box.textContent = ''; const at = keyWait;
    for (const q of KEYACTS) { const b = document.createElement('button'), n = document.createElement('span'), v = document.createElement('b'); b.className = 'gds-btn'; b.type = 'button'; b.dataset.key = q[0]; n.textContent = q[1]; v.textContent = at === q[0] ? 'Press a key…' : settings.keys[q[0]] ? keyWord(settings.keys[q[0]]) : q[3]; b.append(n, v); box.appendChild(b); if (at === q[0]) b.focus({ preventScroll: true }); }
    setT('keysay', at ? 'Press the key you want. Esc leaves it as it was.' : 'Choose an action, then press the key you want for it.');
  }
  function keyPick(e) {                              // first in line for every key: picks a key, or turns the player's key into the one the levels know
    if (destroyed || e.gds9) return; const k = e.code;
    if (keyWait && e.type === 'keydown') {
      e.preventDefault(); e.stopImmediatePropagation(); const a = keyWait; if (/^(Meta|OS|F\d)/.test(k)) return; keyWait = '';
      if (k !== 'Escape') { const own = KEYACTS.find(q => q[0] === a)[2]; for (const q in settings.keys) if (settings.keys[q] === k) delete settings.keys[q]; if (k === own) delete settings.keys[a]; else settings.keys[a] = k; saveSettings(settings); sfx('menu'); }
      fillKeys(); const b = $('[data-key="' + a + '"]'); if (b) b.focus({ preventScroll: true }); return;
    }
    let to = ''; if (e.type === 'keyup') { to = keyDown9.get(k) || ''; keyDown9.delete(k); } else if (state === 'play' && !talkNow && !/INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || '') && !e.metaKey) { for (const q of KEYACTS) if (settings.keys[q[0]] === k) to = q[2]; if (to) keyDown9.set(k, to); }
    if (!to) return; e.preventDefault(); e.stopImmediatePropagation(); const n = new KeyboardEvent(e.type, { code: to, key: to === 'Space' ? ' ' : to.replace('Key', '').toLowerCase(), repeat: e.repeat, bubbles: true, cancelable: true }); n.gds9 = 1; (e.target && e.target.dispatchEvent ? e.target : window).dispatchEvent(n);
  }
  function labels() {
    const onoff = v => v ? 'On' : 'Off';
    const set = (k, v) => { const b = $('[data-set="' + k + '"]'); if (b) { const c9 = b.querySelector('canvas'); b.textContent = v; if (c9) b.appendChild(c9); } };
    set('sound', 'Sound: ' + onoff(settings.sound)); set('music', 'Music: ' + onoff(settings.music));
    set('shake', 'Shake and rumble: ' + onoff(settings.shake)); set('quality', 'Picture: ' + QNAME[settings.quality]);
    set('effects', 'Effects: ' + (settings.effects ? 'Full' : 'Simple')); set('difficulty', 'Hearts: ' + ({ relaxed: 'Never run out', normal: 'Normal', hard: 'One only' })[settings.difficulty]);
    { const b = $('[data-set="lang"]'); if (b) b.hidden = LPICK.length < 2; } set('lang', 'Language: ' + LANGS[LG]);
    set('sight', 'Colors: ' + SIGHTS[settings.sight][0]); set('contrast', 'High contrast: ' + onoff(settings.contrast)); wearSight();
    set('size', 'Hearts, score and words: ' + ({ small: 'Small', normal: 'Normal', large: 'Large', huge: 'Very large' })[settings.size]);
    setT('res', 'Drawing at ' + cv.width + ' × ' + cv.height + (settings.quality === 'auto' ? ' to match this screen. Pick 4K to force 3840 × 2160.' : ''));
  }

  /* ---------- the world map, achievements and best times ---------- */
  const mapOn = () => !!(project.map && project.map.on && project.scenes.length > 1);
  function nodeAt(i) { const q = project.map.nodes.find(k => k.id === project.scenes[i].id); if (q) return q; const n = project.scenes.length, per = Math.max(3, Math.ceil(Math.sqrt(n * 1.8))), row = Math.floor(i / per), rows = Math.ceil(n / per), col = row % 2 ? per - 1 - i % per : i % per; return { x: 0.1 + 0.8 * (per > 1 ? col / (per - 1) : 0.5), y: rows > 1 ? 0.22 + 0.5 * row / (rows - 1) + (col % 2 ? 0.05 : 0) : 0.45 + (col % 2 ? 0.1 : -0.04) }; }
  const openLv = i => i <= progress.done || !!(progress.open && progress.open[project.scenes[i].id]);
  const secretsOf = sc => (sc.objects || []).filter(o => o.role === 'goal' && o.p && o.p.secret);
  function fillMap() {
    const M = project.map, s = $('[data-screen="map"]'), cv3 = s.querySelector('canvas'), x = cv3.getContext('2d'), box = s.querySelector('.gds-nodes'), r = s.getBoundingClientRect(); cv3.width = 1920; cv3.height = Math.max(400, Math.round(1920 * (r.height || 9) / (r.width || 16))); const W = cv3.width, H = cv3.height, P = i => { const q = nodeAt(i); return [q.x * W, q.y * H]; }; box.textContent = ''; LASTP.p = project;
    x.save(); const k = Math.max(W / VW, H / VH); x.scale(k, k); const im = M.pic ? getImage(project, M.pic.slice(4)) : null; if (im && im.complete && im.naturalWidth) { const z = Math.max(W / k / im.naturalWidth, H / k / im.naturalHeight); x.drawImage(im, (W / k - im.naturalWidth * z) / 2, (H / k - im.naturalHeight * z) / 2, im.naturalWidth * z, im.naturalHeight * z); } else drawBackdrop(x, { bg: M.bg, bgTop: '#4aa8f0', bgBottom: '#cfeeff', w: VW * 2, h: VH }, 0, 0, 0, true); x.restore();
    const road = (a, b, ok, secret) => { const A = P(a), C = P(b), mx = (A[0] + C[0]) / 2, my = (A[1] + C[1]) / 2 + (Math.abs(A[0] - C[0]) > Math.abs(A[1] - C[1]) ? 46 : 0) * (a % 2 ? -1 : 1); x.beginPath(); x.moveTo(A[0], A[1]); x.quadraticCurveTo(mx, my, C[0], C[1]); x.lineCap = 'round'; x.setLineDash([]); x.strokeStyle = 'rgba(20,18,30,.6)'; x.lineWidth = 22; x.stroke(); x.setLineDash(secret ? [4, 26] : ok ? [] : [18, 22]); x.strokeStyle = secret ? '#c8a8ff' : ok ? '#ffe9b0' : 'rgba(255,255,255,.55)'; x.lineWidth = 11; x.stroke(); x.setLineDash([]); };
    project.scenes.forEach((sc, i) => { if (i && !secretsOnly(i)) road(i - 1, i, openLv(i)); for (const g of secretsOf(sc)) { const to = Math.round(+g.p.toLevel || 0) - 1; if (to >= 0 && to < project.scenes.length && progress.secrets[sc.id]) road(i, to, true, true); } });
    const hero = (project.scenes.find(q => (q.objects || []).some(o => o.role === 'player')) || { objects: [] }).objects.find(o => o.role === 'player');
    project.scenes.forEach((sc, i) => { if (secretsOnly(i) && !openLv(i)) return; const q = nodeAt(i), b = document.createElement('button'), st = progress.stars[sc.id] || 0; b.type = 'button'; b.className = 'gds-node' + (st ? ' won' : ''); b.dataset.level = String(i); b.disabled = !openLv(i); b.textContent = String(i + 1); b.style.left = q.x * 100 + '%'; b.style.top = q.y * 100 + '%'; b.setAttribute('aria-label', sc.name); if (st) { const t9 = document.createElement('i'); t9.textContent = '★'.repeat(st) + (secretsOf(sc).length ? progress.secrets[sc.id] ? ' ◆' : ' ◇' : ''); b.appendChild(t9); } const tell = () => { setT('mapname', (i + 1) + '. ' + sc.name); setT('mapinfo', (progress.best[sc.id] ? 'Best time ' + fmtTime(progress.best[sc.id]) : openLv(i) ? 'Not finished yet' : 'Locked') + (secretsOf(sc).length ? progress.secrets[sc.id] ? ' · secret exit found' : ' · something is hidden here' : '')); }; b.addEventListener('focus', tell); b.addEventListener('pointerenter', tell); box.appendChild(b); });
    const at = clamp(mapAt, 0, project.scenes.length - 1), A = P(at); if (hero) { const m = 120 / Math.max(hero.w, hero.h); x.save(); x.translate(A[0], A[1] - 92); drawObject(x, Object.assign({}, hero, { x: 0, y: 0, w: hero.w * m, h: hero.h * m, rot: 0, glow: 0 }), 0, null, project); x.restore(); } const f = box.querySelector('[data-level="' + at + '"]') || box.querySelector('button:not([disabled])'); if (f) f.classList.add('gds-main');
  }
  let mapAt = 0; const secretsOnly = i => project.scenes.some((sc, k) => k !== i && secretsOf(sc).some(g => Math.round(+g.p.toLevel || 0) === i + 1)) && !project.scenes.some((sc, k) => (sc.objects || []).some(g => g.role === 'goal' && !(g.p && g.p.secret) && Math.round(+(g.p || {}).toLevel || 0) === i + 1)) && i > 0;     // a level only a secret exit leads to
  const nextOpen = i => { let j = i + 1; while (j < project.scenes.length && secretsOnly(j)) j++; return j; };
  function fillAchs() {
    const box = $('.gds-achs'); box.textContent = ''; for (const a of project.achs) { const got = !!progress.achs[a.id], b = document.createElement('div'), l = document.createElement('span'), r = document.createElement('span'); b.className = 'gds-btn'; b.dataset.got = got ? '1' : '0'; l.textContent = (got ? '★ ' : '☆ ') + a.name; r.textContent = a.text; b.append(l, r); box.appendChild(b); }
  }
  function fillTimes() {
    const box = $('.gds-times'); box.textContent = ''; setT('timehead', project.board && project.board.url ? 'From everyone who plays' : 'On this device'); const row = (a, b) => { const d = document.createElement('div'), l = document.createElement('span'), r = document.createElement('span'); d.className = 'gds-btn'; l.textContent = a; r.textContent = b; d.append(l, r); box.appendChild(d); return d; };
    project.scenes.forEach((sc, i) => { const d = row(String(i + 1).padStart(2, '0') + '  ' + sc.name, progress.best[sc.id] ? fmtTime(progress.best[sc.id]) : 'No time yet'); if (project.board && project.board.url) boardRead(sc.id).then(L => { if (L && L.length) d.lastChild.textContent = L.slice(0, 3).map(q => q.name + ' ' + fmtTime(q.time)).join(' · ') + (progress.best[sc.id] ? ' · you ' + fmtTime(progress.best[sc.id]) : ''); }); });
  }
  /* an online board is the creator's own: an address that gives and takes times. Without one, times stay on this device. */
  const boardHead = () => { const k = project.board.key; return k ? { apikey: k, Authorization: 'Bearer ' + k, 'Content-Type': 'application/json' } : { 'Content-Type': 'application/json' }; };
  function boardRead(level) { return fetch(project.board.url + '?select=name,time&game=eq.' + encodeURIComponent(project.id) + '&level=eq.' + encodeURIComponent(level) + '&order=time.asc&limit=10', { headers: boardHead() }).then(r => r.ok ? r.json() : []).catch(() => []); }
  function boardSend(level, time) { if (!project.board || !project.board.url || !opts.standalone) return; let n = ''; try { n = localStorage.getItem('gds4k.player') || ''; if (!n) { n = (window.prompt && window.prompt('A new best time! Your name for the board, up to 12 letters:', '') || '').slice(0, 12).trim(); if (n) localStorage.setItem('gds4k.player', n); } } catch (e) {} if (!n) return; fetch(project.board.url, { method: 'POST', headers: boardHead(), body: JSON.stringify({ game: project.id, level: level, name: n, time: +time.toFixed(2) }) }).catch(() => {}); }
  function fillQuests() { const box = $('.gds-quests'), L = project.quests.filter(q => q.auto || quest[q.id]); box.hidden = !L.length; box.textContent = ''; for (const q of L) { const d = document.createElement('div'), b = document.createElement('b'), done = quest[q.id] === 2; d.className = done ? 'ok' : ''; b.textContent = (done ? '✓ ' : '') + q.name; d.append(b, document.createElement('br'), document.createTextNode(q.text + (q.count && !done ? '  ' + Math.min(q.n, count[q.count] || 0) + ' of ' + q.n : ''))); box.appendChild(d); } }

  /* ---------- screens ---------- */
  function fillLevels() {
    const box = $('.gds-list'); box.textContent = '';
    project.scenes.forEach(function (sc, i) {
      const b = document.createElement('button'), l = document.createElement('span'), r = document.createElement('span');
      b.type = 'button'; b.className = 'gds-btn'; b.dataset.level = String(i); b.disabled = !openLv(i); if (secretsOnly(i) && !openLv(i)) return;
      l.textContent = String(i + 1).padStart(2, '0') + '  ' + sc.name;
      const st = progress.stars[sc.id] || 0;
      r.textContent = !openLv(i) ? 'Locked' : st ? '★'.repeat(st) + '☆'.repeat(3 - st) + '  ' + fmtTime(progress.best[sc.id] || 0) : 'New'; if (openLv(i) && secretsOf(sc).length) r.textContent += progress.secrets[sc.id] ? '  ◆ secret exit' : '  ◇ hidden exit';
      b.appendChild(l); b.appendChild(r); box.appendChild(b);
    });
  }
  function show(name) {
    if (padSeen) padHints(true);
    if (name === 'title' || name === 'done' || name === 'won' || name === 'over') { audio.quiet(); screenMusic(name); }
    const side9 = SIDE9.indexOf(name) >= 0; if (!side9) prevScreen = name; keyWait = '';
    screen = name; state = side9 ? state : name; root.classList.toggle('gds-live', state === 'play' && !screen);
    if (name === 'levels') fillLevels(); if (name === 'keys') fillKeys(); if (name === 'comfort') labels(); if (name === 'achs') fillAchs(); if (name === 'times') fillTimes(); if (name === 'pause') fillQuests();
    $$('.gds-screen').forEach(s => { s.hidden = s.dataset.screen !== name; });
    $('.gds-pause').hidden = true; if (name === 'map') fillMap();
    held.clear();
    const s = $('[data-screen="' + name + '"]');
    const b = s && (s.querySelector('.gds-main') || s.querySelector('button'));
    if (b) { try { b.focus({ preventScroll: true }); } catch (e) {} }
    if (name === 'pause') setT('where', scene.name + ' · level ' + (sceneIx + 1) + ' of ' + project.scenes.length);
    if (name === 'title') { setT('keys', keysHelp()); const pb = $('[data-act="play"]'); pb.textContent = progress.done > 0 && progress.done < project.scenes.length ? 'Continue' : 'Play'; $('[data-act="levels"]').hidden = project.scenes.length < 2; setT('story', project.story || ''); { const a9 = $('[data-act="achs"]'), n9 = project.achs.filter(a => progress.achs[a.id]).length; a9.hidden = !project.achs.length; a9.textContent = 'Achievements ' + n9 + ' of ' + project.achs.length; $('[data-act="times"]').hidden = !(project.best && opts.standalone && Object.keys(progress.best).length); } $('[data-act="two"]').hidden = !project.two; }
    dressScreen(name);
  }
  function keysHelp() {
    const own9 = KEYACTS.filter(q => settings.keys[q[0]]).map(q => q[1] + ': ' + keyWord(settings.keys[q[0]])); if (own9.length) return 'Your keys: ' + own9.join(' · ') + ' · the rest as before';
    if (project.scenes[0].kind === '3d') return 'Move: W A S D · Jump: Space · Look: mouse · Each level shows its own keys · Pause: Esc · Gamepad and touch work too';
    const top = project.scenes[0].gravity === false, pl = (project.scenes[0].objects.find(o => o.role === 'player') || {}).p || {};
    return (top ? 'Move: arrow keys or W A S D' : 'Move: arrow keys or A D · Jump: Space') + (pl.dash ? ' · Dash: Shift' : '') + (pl.shoot || pl.sword ? ' · Action: X' : '') + (pl.kit ? ' · Sword and talk: X · Tool: C · Change tool: Q and E' : '') + ' · Pause: Esc · Gamepad and touch work too';
  }
  function play() {
    screen = null; state = 'play'; root.classList.add('gds-live'); if (g3) { if (g3.paused) g3.pause(false); g3.inp.held = true; }
    $$('.gds-screen').forEach(s => { s.hidden = true; });
    $('.gds-pause').hidden = false;
    held.clear(); last = 0;
    try { root.focus({ preventScroll: true }); } catch (e) {}
    audio.wake();
  }
  function startHearts() { lives = settings.difficulty === 'hard' ? 1 : project.lives; }
  function startLevel(ix, fresh) {
    talkNow = null; talkBox.hidden = true; if (fresh) countReset();
    if (fresh) { score = 0; score0 = 0; totalTime = 0; startHearts(); }
    loadLevel(ix); play(); soundReset(); soundStep(1);
    if (!is3 && scene.intro && !opts.quiet) startTalk({ o: player.o, p: { talk: JSON.stringify({ sets: [{ lines: scene.intro.split(/\n\s*\n/).filter(Boolean).slice(0, 8).map(t => { const m = /^([^:\n]{1,24}):\s+/.exec(t); return { w: m ? m[1] : '', t: m ? t.slice(m[0].length) : t }; }) }] }) }, x: player.x, y: player.y, told: true });
  }
  function pause() { if (state !== 'play' || ending) return; if (is3) { if (g3 && !g3.paused) g3.pause(true); return; } audio.stopMusic(); audio.quiet(); zoomName(); show('pause'); }
  function act(a) {
    audio.wake(); sfx('menu');
    if (a === 'two') { twoOn = true; a = 'play'; } else if (a === 'play') twoOn = false;
    if (a === 'play' && mapOn()) { score = 0; score0 = 0; totalTime = 0; startHearts(); countReset(); mapAt = clamp(progress.done, 0, project.scenes.length - 1); show('map'); return; }
    if (a === 'title') { loadLevel(0); iris = 0; if (opts.standalone) show('title'); else if (opts.onExit) opts.onExit(); return; }
    if (a === 'achs' || a === 'times') { show(a); return; }
    if (a === 'play') { const at = progress.done > 0 && progress.done < project.scenes.length ? progress.done : 0; startLevel(at, true); }
    else if (a === 'resume') { play(); soundStep(1); }
    else if (a === 'retry' && kitOn() && !is3) { comeBack(); play(); soundReset(); soundStep(1); }
    else if (a === 'restart' || a === 'retry') { score = score0; count = Object.assign({}, count0); if (a === 'retry') startHearts(); else lives = Math.max(lives, 1); startLevel(sceneIx, false); score = score0; }
    else if (a === 'next' && mapOn()) { mapAt = jumpTo >= 0 ? jumpTo : Math.min(nextOpen(sceneIx), project.scenes.length - 1); show('map'); }
    else if (a === 'next') startLevel(jumpTo >= 0 ? jumpTo : nextOpen(sceneIx) < project.scenes.length ? nextOpen(sceneIx) : sceneIx + 1, false);
    else if (a === 'again') startLevel(0, true);
    else if (a === 'settings') { labels(); show('settings'); }
    else if (a === 'zoom') { const L = [0.5, 0.75, 1, 1.5, 2], i = L.findIndex(v => v > uz + 0.01); uz = i < 0 ? L[0] : L[i]; if (g3) g3.uz = uz; zoomName(); }
    else if (a === 'levels') show('levels');
    else if (a === 'comfort' || a === 'keys') show(a);
    else if (a === 'keysback') { settings.keys = {}; saveSettings(settings); sfx('menu'); fillKeys(); }
    else if (a === 'back' && screen === 'keys') show('comfort');
    else if (a === 'back' && screen === 'comfort') { labels(); show('settings'); }
    else if (a === 'back') show(prevScreen || 'pause');
    else if (a === 'full') {                         // some embeds refuse full screen: say so instead of doing nothing
      const btn = $('[data-act="full"]'), no = function () { btn.textContent = 'Full screen is not available here'; btn.disabled = true; };
      try {
        if (document.fullscreenElement) { document.exitFullscreen(); btn.textContent = 'Full screen'; }
        else { const f = root.requestFullscreen || root.webkitRequestFullscreen; if (!f) no(); else { const pr = f.call(root); if (pr && pr.then) pr.then(function () { btn.textContent = 'Leave full screen'; }, no); } }
      } catch (e) { no(); }
    }
    else if (a === 'quit') { if (opts.standalone) { audio.stopMusic(); audio.forget(); loadLevel(0); iris = 0; show('title'); } else if (opts.onExit) opts.onExit(); }
  }
  function setting(k) {
    if (k === 'quality') { const ks = ['auto', '720', '1080', '1440', '2160']; settings.quality = ks[(ks.indexOf(String(settings.quality)) + 1) % ks.length]; autoScale = 1; resize(); }
    else if (k === 'difficulty') { const ks = ['normal', 'relaxed', 'hard']; settings.difficulty = ks[(ks.indexOf(settings.difficulty) + 1) % 3]; }
    else if (k === 'size') { const ks = ['normal', 'large', 'huge', 'small']; settings.size = ks[(ks.indexOf(settings.size) + 1) % 4]; }
    else if (k === 'lang') { settings.lang = LPICK[(LPICK.indexOf(LG) + 1) % LPICK.length]; pickLang(); sayIn(root); }
    else if (k === 'sight') { const ks = Object.keys(SIGHTS); settings.sight = ks[(ks.indexOf(settings.sight) + 1) % ks.length]; }
    else settings[k] = !settings[k];
    saveSettings(settings); labels(); sfx('menu');
    if (k === 'music') { if (!settings.music) audio.stopMusic(); else if (prevScreen === 'title') screenMusic('title'); }
    if (k === 'sound' && !settings.sound) audio.quiet();
  }
  function moveFocus(d) {
    const s = screen && $('[data-screen="' + screen + '"]'); if (!s) return;
    const list = Array.prototype.slice.call(s.querySelectorAll('button')).filter(b => !b.hidden && !b.disabled);
    const i = list.indexOf(document.activeElement);
    const n = list[(i < 0 ? 0 : i + d + list.length) % list.length];
    if (n) n.focus();
  }

  /* ---------- input: keyboard, touch, gamepad ---------- */
  const JUMP = ['Space', 'ArrowUp', 'KeyW', 'KeyZ'];
  /* ---------- the player's own zoom: the wheel, plus and minus, 0 to go back, or the button on the pause screen ---------- */
  const freeZoom = () => is3 ? !!(g3 && g3.set && g3.set.free) : !!(scene.cam && scene.cam.zoomable);
  function zoomBy(k) { if (!freeZoom()) return false; uz = k ? clamp(uz * k, 0.4, 2.5) : 1; if (Math.abs(uz - 1) < 0.06) uz = 1; if (g3) g3.uz = uz; zoomName(); return true; }
  function zoomName() { const b = $('[data-act="zoom"]'); if (b) { b.hidden = !freeZoom(); b.textContent = 'Zoom: ' + Math.round(uz * 100) + '%'; } }
  root.addEventListener('wheel', function (e) { if (state === 'play' && zoomBy(e.deltaY < 0 ? 1.1 : 1 / 1.1)) e.preventDefault(); }, { passive: false });
  const P2KEYS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', 'NumpadEnter', 'Slash', 'Period', 'ShiftRight'];
  function forMate(fn) { const was = player; player = mates[0]; try { fn(); } finally { player = was; } }
  function onKeyDown(e) {
    if (destroyed || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.code;
    if (state === 'play' && (k === 'Equal' || k === 'NumpadAdd' || k === 'Minus' || k === 'NumpadSubtract' || k === 'Digit0' && uz !== 1)) { if (zoomBy(k === 'Digit0' ? 0 : k === 'Equal' || k === 'NumpadAdd' ? 1.2 : 1 / 1.2)) { e.preventDefault(); return; } }
    if (talkNow) { if (k === 'Escape') { endTalk(); e.preventDefault(); return; } if (k === 'ArrowDown' || k === 'ArrowRight' || k === 'KeyS') { talkMove(1); e.preventDefault(); return; } if (k === 'ArrowUp' || k === 'ArrowLeft' || k === 'KeyW') { talkMove(-1); e.preventDefault(); return; } if (['Space', 'Enter', 'KeyX', 'KeyE', 'KeyZ'].indexOf(k) >= 0) { if (!e.repeat) talkKey(true); e.preventDefault(); } return; }
    if (state === 'play' && is3) { if (k === 'Escape') pause(); return; }
    if (state === 'play' && mateMode === 'two' && mates.length && P2KEYS.indexOf(k) >= 0) {       // the second player has the arrow keys
      if (!e.repeat) { if (k === 'ArrowUp' && side && !(mates[0].climb || ladderAt(mates[0]))) mates[0].sincePress = 0; if (k === 'Enter' || k === 'Slash' || k === 'NumpadEnter') forMate(fire); if (k === 'ShiftRight' || k === 'Period') mates[0].wantDash = true; }
      held.add(k); e.preventDefault(); return;
    }
    if (state === 'play' && kitOn() && mateMode !== 'swap') { if (k === 'Tab' || k === 'KeyQ' || k === 'KeyE') { if (!e.repeat) kitNext(k === 'KeyQ' ? -1 : 1); e.preventDefault(); return; } const n9 = /^Digit([1-9])$/.exec(k); if (n9) { const q9 = TOOLKEYS.filter(j => TOOLS[j].use && tool(j))[n9[1] - 1]; if (q9) { kitSel = q9; sfx('switch'); } return; } }
    if (state === 'play' && mateMode === 'swap' && (k === 'Tab' || k === 'KeyQ' || k === 'KeyE')) { if (!e.repeat) swapHero(); e.preventDefault(); return; }
    if (state === 'play') {
      if (!e.repeat) {
        const climbing = player && (player.climb || (side && ladderAt(player) && (k === 'ArrowUp' || k === 'KeyW')));
        if (side && JUMP.indexOf(k) >= 0 && !(climbing && (k === 'ArrowUp' || k === 'KeyW'))) pressJump();
        if (k === 'KeyX' || k === 'KeyJ' || k === 'KeyF' || (!side && k === 'Space')) fire();
        if (k === 'ShiftLeft' || k === 'ShiftRight' || k === 'KeyC' || k === 'KeyK') { if (player) player.wantDash = true; }
        if (k === 'Escape' || k === 'KeyP') pause();
        if (k === 'KeyR') act('restart');
      }
      held.add(k);
      if (k.indexOf('Arrow') === 0 || k === 'Space') e.preventDefault();
    } else if (screen) {
      if (k === 'ArrowDown' || k === 'ArrowRight') { moveFocus(1); e.preventDefault(); }
      else if (k === 'ArrowUp' || k === 'ArrowLeft') { moveFocus(-1); e.preventDefault(); }
      else if (k === 'Escape') { if (SIDE9.indexOf(screen) >= 0) act('back'); else if (screen === 'map') act('title'); else if (screen === 'pause') act('resume'); }
    }
  }
  function onKeyUp(e) { held.delete(e.code); }
  function onBlur() { held.clear(); if (state === 'play' && opts.standalone && !(is3 && document.pointerLockElement)) pause(); }
  function readInput() {
    let x = 0, y = 0; const duo = mateMode === 'two' && mates.length > 0;
    if ((!duo && held.has('ArrowLeft')) || held.has('KeyA')) x -= 1;
    if ((!duo && held.has('ArrowRight')) || held.has('KeyD')) x += 1;
    if ((!duo && held.has('ArrowUp')) || held.has('KeyW')) y -= 1;
    if ((!duo && held.has('ArrowDown')) || held.has('KeyS')) y += 1;
    if (duo) { let a = (held.has('ArrowRight') ? 1 : 0) - (held.has('ArrowLeft') ? 1 : 0) + pad2.x, b = (held.has('ArrowDown') ? 1 : 0) - (held.has('ArrowUp') ? 1 : 0) + pad2.y; input2.x = Math.abs(a) < 0.3 ? 0 : clamp(a, -1, 1); input2.y = Math.abs(b) < 0.3 ? 0 : clamp(b, -1, 1); if (side) input2.x = input2.x ? Math.sign(input2.x) : 0; input2.jumpHeld = held.has('ArrowUp') || pad2.jump; input2.dashHeld = held.has('ShiftRight') || pad2.dash; }
    x += touch.x + pad.x; y += touch.y + pad.y;
    input.x = Math.abs(x) < 0.3 ? 0 : clamp(x, -1, 1); input.y = Math.abs(y) < 0.3 ? 0 : clamp(y, -1, 1);
    if (side) input.x = input.x ? Math.sign(input.x) : 0;
    const onLad = side && player && player.climb;
    input.dashHeld = held.has('ShiftLeft') || (!duo && held.has('ShiftRight')) || !!pad.dash;
    input.jumpHeld = (onLad ? held.has('Space') || held.has('KeyZ') : JUMP.some(k => held.has(k) && !(duo && k === 'ArrowUp'))) || touch.jump || pad.jump;
  }
  /* Controller. Every connected pad is read together, so an idle second device never blocks the one in your hands.
     Play: stick or D-pad move, A jump (A fires in top-down), X Y LB or LT fire, B RB or RT dash, Start pause.
     Menus: stick or D-pad move, A choose, B or Start go back. */
  const pad2 = { x: 0, y: 0, jump: false, dash: false, was: {} };
  function pollPad2(g) {
    const on = i => !!(g.buttons[i] && (g.buttons[i].pressed || g.buttons[i].value > 0.5)), gx = g.axes[0] || 0, gy = g.axes[1] || 0, now2 = { a: on(0), x: on(2) || on(3), b: on(1) || on(5), start: on(9) };
    pad2.x = on(14) ? -1 : on(15) ? 1 : Math.abs(gx) > 0.3 ? gx : 0; pad2.y = on(12) ? -1 : on(13) ? 1 : Math.abs(gy) > 0.3 ? gy : 0; pad2.jump = now2.a; pad2.dash = now2.b;
    if (now2.a && !pad2.was.a) { if (side) mates[0].sincePress = 0; else forMate(fire); } if (now2.x && !pad2.was.x) forMate(fire); if (now2.b && !pad2.was.b) mates[0].wantDash = true; if (now2.start && !pad2.was.start) pause(); pad2.was = now2;
  }
  let padOK = true, padNext = 0, padDev = null, padSeen = false;
  function rumble(ms, power) {
    if (!settings.shake || !padDev) return;
    try { const v = padDev.vibrationActuator; if (v && v.playEffect) v.playEffect('dual-rumble', { duration: ms, strongMagnitude: power, weakMagnitude: power * 0.6 }); } catch (e) {}
  }
  function padHints(on) {
    padSeen = on; root.classList.toggle('gds-pad', on);
    $$('.gds-padhint').forEach(n => { n.hidden = !on; n.textContent = side ? 'Controller: stick or D-pad to move, A jump, X fire, B or RB dash, Start pause' : 'Controller: stick or D-pad to move, A or X fire, B or RB dash, Start pause'; });
  }
  function pollPad(now) {
    if (!padOK) return;
    let list = [];
    try { const gs = navigator.getGamepads ? navigator.getGamepads() : []; for (let i = 0; i < gs.length; i++) if (gs[i] && gs[i].connected !== false && gs[i].buttons) list.push(gs[i]); } catch (e) { padOK = false; return; }
    if (!list.length) { pad.x = pad.y = 0; pad.jump = false; pad.was = {}; pad.primed = false; if (padSeen) padHints(false); padDev = null; return; }
    if (!padSeen) padHints(true);
    if (state === 'play' && !talkNow && mateMode === 'two' && mates.length) { const g = list.pop(); pollPad2(g); if (!list.length) { pad.x = pad.y = 0; pad.jump = false; return; } } else { pad2.x = pad2.y = 0; pad2.jump = pad2.dash = false; }     // with one controller it is the second player's, with two it is the last one
    let ax = 0, ay = 0; const down = {};
    for (const g of list) {
      const on = i => !!(g.buttons[i] && (g.buttons[i].pressed || g.buttons[i].value > 0.5));
      const gx = g.axes[0] || 0, gy = g.axes[1] || 0;
      if (Math.abs(gx) > Math.abs(ax)) ax = gx; if (Math.abs(gy) > Math.abs(ay)) ay = gy;
      for (const m of [['a', 0], ['b', 1], ['x', 2], ['x', 3], ['x', 4], ['x', 6], ['b', 5], ['b', 7], ['start', 9], ['du', 12], ['dd', 13], ['dl', 14], ['dr', 15]]) if (on(m[1])) { down[kitOn() && state === 'play' && (m[1] === 4 || m[1] === 5) ? (m[1] === 4 ? 'lb' : 'rb') : m[0]] = true; padDev = g; }
      if (Math.abs(gx) > 0.3 || Math.abs(gy) > 0.3) padDev = g;
    }
    if (!padDev) padDev = list[0];
    const now2 = { a: !!down.a, b: !!down.b, x: !!down.x, start: !!down.start, up: !!down.du || ay < -0.5, down: !!down.dd || ay > 0.5, left: !!down.dl || ax < -0.5, right: !!down.dr || ax > 0.5, lb: !!down.lb, rb: !!down.rb };
    if (!pad.primed) { pad.primed = true; pad.was = now2; return; }          // a button already held when the game starts is not a new press
    const hit = k => now2[k] && !pad.was[k];
    if (is3 && state === 'play') { pad.x = pad.y = 0; pad.was = now2; return; }        // the 3D engine reads the controller itself
    if (talkNow) { pad.x = pad.y = 0; pad.jump = false; if (hit('a') || hit('x')) talkKey(true); if (hit('b')) endTalk(); if (hit('down') || hit('right')) talkMove(1); if (hit('up') || hit('left')) talkMove(-1); pad.was = now2; return; }
    if (state === 'play') {
      pad.x = down.dl ? -1 : down.dr ? 1 : Math.abs(ax) > 0.3 ? ax : 0;
      pad.y = down.du ? -1 : down.dd ? 1 : Math.abs(ay) > 0.3 ? ay : 0;
      pad.jump = now2.a;
      if (hit('a')) audio.wake();
      if (hit('a') && side) pressJump();
      if (hit('x') || (hit('a') && !side)) fire();
      if (hit('b') && player) { if (mateMode === 'swap' && !(player.p.dash || player.p.blink || player.p.sprint || player.p.recall || player.p.grapple)) swapHero(); else player.wantDash = true; }
      if (kitOn() && mateMode !== 'swap') { if (hit('lb')) kitNext(-1); if (hit('rb')) kitNext(1); }
      if (hit('start')) pause();
    } else if (screen) {
      pad.x = pad.y = 0; pad.jump = false;
      const dir = now2.down || now2.right ? 1 : now2.up || now2.left ? -1 : 0;
      if (dir && now > padNext) { moveFocus(dir); padNext = now + (padNext ? 150 : 320); }
      if (!dir) padNext = 0;
      if (hit('a')) { audio.wake(); const f = document.activeElement; if (f && root.contains(f) && f.tagName === 'BUTTON') f.click(); else moveFocus(1); }
      if (hit('b') || hit('start')) { if (SIDE9.indexOf(screen) >= 0) act('back'); else if (screen === 'pause') act('resume'); else if (hit('start') && document.activeElement && root.contains(document.activeElement) && document.activeElement.tagName === 'BUTTON') document.activeElement.click(); }
    }
    pad.was = now2;
  }
  const zone = $('.gds-zone'), stick = $('.gds-stick'), knob = stick.firstChild;
  function stickMove(e) {
    const dx = e.clientX - touch.ox, dy = e.clientY - touch.oy, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 56);
    touch.x = dx / d * k; touch.y = dy / d * k;
    knob.style.transform = 'translate(' + (dx / d * k * 40) + 'px,' + (dy / d * k * 40) + 'px)';
  }
  zone.addEventListener('pointerdown', e => {
    if (state !== 'play') return;
    touch.id = e.pointerId; touch.ox = e.clientX; touch.oy = e.clientY;
    const r = zone.getBoundingClientRect(); stick.style.left = (e.clientX - r.left) + 'px'; stick.style.top = (e.clientY - r.top) + 'px';
    try { zone.setPointerCapture(e.pointerId); } catch (x) {}
    e.preventDefault();
  });
  zone.addEventListener('pointermove', e => { if (e.pointerId === touch.id) stickMove(e); });
  const stickEnd = e => { if (e.pointerId !== touch.id) return; touch.id = -1; touch.x = touch.y = 0; knob.style.transform = ''; stick.style.left = ''; stick.style.top = ''; };
  zone.addEventListener('pointerup', stickEnd); zone.addEventListener('pointercancel', stickEnd);
  $$('.gds-tb').forEach(b => {
    const kind = b.dataset.b;
    b.addEventListener('pointerdown', e => { e.preventDefault(); b.classList.add('on'); audio.wake(); if (kind === 'jump') { touch.jump = true; pressJump(); } else if (kind === 'next') { if (kitOn()) kitNext(1); } else if (kind === 'dash') { if (player) player.wantDash = true; } else fire(); });
    const up = () => { b.classList.remove('on'); if (kind === 'jump') touch.jump = false; };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('pointerleave', up);
  });
  talkBox.addEventListener('click', function () { talkKey(false); });
  root.addEventListener('click', e => {
    const b = e.target.closest ? e.target.closest('button') : null; if (!b || b.disabled) return;
    if (b.classList.contains('gds-pause')) pause();
    else if (b.dataset.level != null) { audio.wake(); const onMap = screen === 'map'; startLevel(+b.dataset.level, !onMap); }
    else if (b.dataset.act) act(b.dataset.act);
    else if (b.dataset.set) setting(b.dataset.set);
    else if (b.dataset.key) { keyWait = b.dataset.key; fillKeys(); }
  });
  root.addEventListener('pointerdown', e => { if (e.pointerType === 'touch' || e.pointerType === 'pen') $('.gds-touch').hidden = false; });
  root.addEventListener('contextmenu', e => e.preventDefault());
  window.addEventListener('keydown', keyPick, true); window.addEventListener('keyup', keyPick, true); wearSight();
  window.addEventListener('keydown', onKeyDown); window.addEventListener('keyup', onKeyUp); window.addEventListener('blur', onBlur);
  let ro = null;
  if (window.ResizeObserver) { ro = new ResizeObserver(resize); ro.observe(root); } else window.addEventListener('resize', resize);

  /* ---------- main loop: fixed 120 Hz steps, drawing blends between them ---------- */
  function frame(now) {
    if (destroyed) return;
    if (!opts.manual) raf = requestAnimationFrame(frame);
    let dt = Math.min(0.1, (now - (last || now)) / 1000); last = now;
    pollPad(now); if (ownNow && screen) { ownT += dt; if (ownT - ownSeen > 0.045 || ownT < ownSeen) { ownSeen = ownT; drawOwn(0); } }
    if (is3) { frame3(dt); tGame += dt; }
    else if (state === 'play') {
      for (const q of toasts) q.t -= dt; while (toasts.length && toasts[0].t <= 0) toasts.shift();
      if (talkNow) { typeLine(dt); acc = 0; }
      if (cheat.slow) dt *= 0.35;
      if (talkNow) { /* the world waits */ } else if (freeze > 0) freeze -= dt;
      else { acc += dt; let n = 0; while (acc >= STEP && n++ < 14) { step(STEP); acc -= STEP; } if (acc > STEP) acc = 0; }
      if (state === 'play') updateCamera(dt, false, acc / STEP);
      tGame += dt;
    } else if (state === 'title' || state === 'won' || state === 'done') tGame += dt;
    if (!is3) render(state === 'play' ? acc / STEP : 1);
    fpsN++; fpsT += dt;
    if (fpsT >= 0.5) {
      fps = fpsN / fpsT; fpsN = 0; fpsT = 0;
      if (settings.quality === 'auto' && state === 'play' && !cheat.slow && !is3) {          // drop the drawing size if this machine cannot keep up
        slow = fps < 40 ? slow + 1 : 0;
        if (slow >= 4 && autoScale > 0.5) { autoScale = Math.max(0.5, autoScale * 0.8); slow = 0; resize(); }
      }
      if (opts.onStats) opts.onStats({ fps: fps, w: is3 && st3 ? st3.screen.w : cv.width, h: is3 && st3 ? st3.screen.h : cv.height, state: state });
    }
  }

  for (const k of ['pointerdown', 'keydown']) root.addEventListener(k, function () { audio.wake(); }, true);
  const api = {
    screen: function (name, scr) { if (scr) project.screens = normScreens(scr, project); if (name) { labels(); show(name); } },      // for the screen editor
    start: function () {
      resize();
      if (opts.standalone) { countReset(); loadLevel(0); iris = 0; show('title'); }
      else { countReset(); twoOn = !!opts.two; score = 0; totalTime = 0; startHearts(); if (opts.difficulty === undefined && !opts.standalone) lives = project.lives; startLevel(opts.startScene || 0, false); }
      raf = requestAnimationFrame(frame);
      return api;
    },
    destroy: function () {
      if (wx3) { wx3.done(); wx3 = null; }
      destroyed = true; cancelAnimationFrame(raf); if (sty2) sty2.done(); if (sty3) sty3.done(); if (g3) { g3.dispose(); g3 = null; } if (st3) st3.cv.style.filter = ''; if (st3) { if (st3.res0 != null) { st3.screen.res = st3.res0; st3.screen.auto = st3.auto0; } st3.done(); } audio.close();
      window.removeEventListener('keydown', keyPick, true); window.removeEventListener('keyup', keyPick, true); window.removeEventListener('keydown', onKeyDown); window.removeEventListener('keyup', onKeyUp); window.removeEventListener('blur', onBlur);
      if (ro) ro.disconnect(); else window.removeEventListener('resize', resize);
      if (root.parentNode) root.parentNode.removeChild(root);
    },
    cheat: cheat,
    /* test hooks: used by the editor's own checks, harmless in a shipped game */
    debug: function (withEnts) {
      if (withEnts) return { ents: ents.map(e => ({ say: e.sayT > 0 ? e.saying : '', role: e.role, a: e.o.a, id: e.o.id, x: e.x, y: e.y, hw: e.hw, hh: e.hh, hoy: e.hoy, alive: e.alive && !(e.dying > 0) && !e.open && !(e.gone > 0), moving: !!e.m || e.role === 'crate', open: !!e.open, on: !!e.on, off: !!e.s.off, timed: e.role === 'hazard' && +e.p.on > 0 && +e.p.off > 0, hp: e.hp, surface: e.p.surface, ch: e.p.channel, hidden: !!e.hid2, gone: e.gone > 0, opened: !!e.opened, ice: e.iceT > 0, nap: !!e.s.nap, ghosted: !!e.ghosted, w: e.w, spin: e.s.spin || 0, grounded: !!e.grounded, rage: !!e.s.rage, st: e.st || 0 })) };
      const p = player || {};
      return { talking: !!talkNow, count: Object.assign({}, count), mates: mates.length, state: state, screen: screen, level: sceneIx, score: score, lives: lives, coins: coinsGot, coinsTotal: coinsTotal, keys: keys, x: p.x || 0, y: p.y || 0, vx: p.vx || 0, vy: p.vy || 0, grounded: !!p.grounded, w: cv.width, h: cv.height, fps: fps, ending: ending, camX: camX, camY: camY,
        kit: kitOn() ? Object.assign({ sel: kitSel, more: moreHearts }, kit) : null, climb: !!p.climb, inWater: !!p.inWater, dashT: p.dashT || 0, sliding: !!p.sliding, shield: !!p.shield, starT: p.starT || 0, speedT: p.speedT || 0, timeLeft: timeLeft, chan: Object.keys(chanOn).join(''), shots: shots.length, shot: shots[0] ? { x: shots[0].x, y: shots[0].y, vx: shots[0].vx, vy: shots[0].vy } : null, facing: p.facing, jumpsLeft: jumpsLeft, ammo: ammo, armor: p.armorLeft, air: p.airJumps, buff: Object.assign({}, p.buff), riseY: riseY, kills: kills, hits: hits, lastPower: lastPower, time: tLevel, low: !!p.low, inv: p.inv, combo: combo, jumpTo: jumpTo, gmul: gmul, dark: isDark(), purse: purse, hang: !!p.hang, zip: !!p.zip, held: p.grabT > 0, size: p.sz || 1, aim: p.aimA, clouds: p.cloudsLeft, flood: floodE ? floodE.top : 0, slow: slowT > 0, respawn: respawn.x, bombs: bombs.length, eb: ebul.slice(0, 8).map(b => ({ vx: b.vx, vy: b.vy })), bullets: ebul.length, frozen: frozenT > 0, parts: parts.length, vw: vw, zoom: zoom };
    },
    tick: function (dt, keysDown) { held.clear(); (keysDown || []).forEach(k => held.add(k)); last = 1; frame(1 + dt * 1000); },          // one picture at a time, for the lessons (opts.manual)
    advance: function (secs, keysDown, quiet) { held.clear(); (keysDown || []).forEach(k => held.add(k)); let n = Math.round(secs / STEP); if (is3) { if (g3) for (let i = Math.round(secs * 60); i > 0 && g3 && state === 'play'; i--) g3.tick(1 / 60); return; } if (talkNow) typeLine(secs); while (n-- > 0 && state === 'play' && !talkNow) step(STEP); updateCamera(0, true); if (!quiet) render(1); },
    press: function (what) { if (what === 'jump') pressJump(); else if (what === 'fire') fire(); else if (what === 'dash') { if (player) player.wantDash = true; } else if (what === 'pause') pause(); else if (what === 'swap') swapHero(); else if (what === 'talk') talkKey(true); else act(what); },
    ui: { show: show, move: moveFocus }, get three() { return g3; }, get stage() { return st3; }, get level() { return sceneIx; }, get is3() { return is3; }, audio: audio, music: () => ({ why: muWhy, ref: audio.state().ref || audio.held() || 'none' }),
    root: root, canvas: cv
  };
  return api;
}

