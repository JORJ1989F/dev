
/* =====================================================================
   PROJECT DATA: create, copy and repair.
   ===================================================================== */
const HEX = /^#[0-9a-fA-F]{6}$/;
function uid() { return 'o' + Math.random().toString(36).slice(2, 10); }
function num(v, d, a, b) { v = +v; if (!isFinite(v)) v = d; return clamp(v, a, b); }

function makeObject(a, x, y, extra) {
  const d = CAT_BY_ID[a] || CAT_BY_ID['sh-rect'];
  const o = { id: uid(), a: d.id, x: x, y: y, w: d.w, h: d.h, rot: 0, flip: false, op: 1, color: d.color, color2: d.color2, role: d.role };
  if (d.p) o.p = Object.assign({}, d.p);
  if (d.text) o.text = d.text;
  return Object.assign(o, extra || null);
}
function plain(src, max) {              // keep only simple values from loaded data
  const out = {};
  if (!src || typeof src !== 'object') return out;
  let n = 0;
  for (const k of Object.keys(src)) {
    const v = src[k];
    if (typeof v === 'number' && isFinite(v)) out[k] = v;
    else if (typeof v === 'boolean') out[k] = v;
    else if (typeof v === 'string') out[k] = v.slice(0, 300);
    if (++n >= (max || 12)) break;
  }
  return out;
}
function normObject(o, assets) {
  o = o && typeof o === 'object' ? o : {};
  let a = typeof o.a === 'string' ? o.a : 'sh-rect', def = CAT_BY_ID[a];
  if (!def) {
    if (a.indexOf('img:') === 0 && assets[a.slice(4)]) def = { w: 240, h: 240, color: '#ffffff', color2: '#ffffff', role: 'none' };
    else { a = 'sh-rect'; def = CAT_BY_ID[a]; }
  }
  const r = {
    id: typeof o.id === 'string' && o.id ? o.id.slice(0, 24) : uid(), a: a,
    x: num(o.x, 0, -200000, 200000), y: num(o.y, 0, -200000, 200000),
    w: num(o.w, def.w, 8, 40000), h: num(o.h, def.h, 8, 40000),
    rot: num(o.rot, 0, -360, 360), flip: !!o.flip, op: num(o.op, 1, 0.05, 1),
    color: HEX.test(o.color) ? o.color : def.color, color2: HEX.test(o.color2) ? o.color2 : def.color2,
    role: ROLES[o.role] ? o.role : def.role
  };
  if (o.name) r.name = String(o.name).slice(0, 60);
  if (o.text != null) r.text = String(o.text).slice(0, 200);
  if (o.lock) r.lock = true;
  const p = plain(o.p); if (Object.keys(p).length) r.p = p;
  if (o.m && typeof o.m === 'object' && o.m.type && o.m.type !== 'none') {
    r.m = { type: ['slide', 'circle', 'bob', 'spin'].indexOf(o.m.type) >= 0 ? o.m.type : 'slide', dx: num(o.m.dx, 0, -40000, 40000), dy: num(o.m.dy, 0, -40000, 40000), period: num(o.m.period, 3, 0.2, 120), spin: num(o.m.spin, 90, -2000, 2000) };
  }
  return r;
}
function normProject(p) {
  p = p && typeof p === 'object' ? p : {};
  const out = {
    format: 1, app: '4K Game Dev Studio',
    name: String(p.name || 'Untitled game').slice(0, 80),
    credits: String(p.credits == null ? CREDIT : p.credits).slice(0, 160),
    accent: HEX.test(p.accent) ? p.accent : '#f2b233',
    lives: Math.round(num(p.lives, 3, 1, 9)),
    assets: {}, scenes: []
  };
  if (p.assets && typeof p.assets === 'object') {
    for (const k of Object.keys(p.assets).slice(0, 200)) {
      const a = p.assets[k];
      if (a && typeof a.src === 'string' && IMG_SRC.test(a.src) && /^[a-z0-9]{1,24}$/i.test(k)) out.assets[k] = { id: k, name: String(a.name || 'Picture').slice(0, 60), src: a.src, w: num(a.w, 240, 1, 8192), h: num(a.h, 240, 1, 8192) };
    }
  }
  const scenes = Array.isArray(p.scenes) ? p.scenes.slice(0, 60) : [];
  for (const s of scenes) {
    if (!s || typeof s !== 'object') continue;
    out.scenes.push({
      id: typeof s.id === 'string' && s.id ? s.id.slice(0, 24) : uid(),
      name: String(s.name || 'Level').slice(0, 60),
      w: Math.round(num(s.w, VW, VW, VW * 40)), h: Math.round(num(s.h, VH, VH, VH * 12)),
      bg: BG_BY_ID[s.bg] ? s.bg : 'day',
      bgTop: HEX.test(s.bgTop) ? s.bgTop : '#20232a', bgBottom: HEX.test(s.bgBottom) ? s.bgBottom : '#3a3f4a',
      gravity: s.gravity !== false,
      music: SONGS[s.music] ? s.music : 'none',
      objects: (Array.isArray(s.objects) ? s.objects.slice(0, 4000) : []).map(o => normObject(o, out.assets))
    });
  }
  if (!out.scenes.length) out.scenes.push({ id: uid(), name: 'Level 1', w: VW, h: VH, bg: 'day', bgTop: '#20232a', bgBottom: '#3a3f4a', gravity: true, music: 'none', objects: [] });
  return out;
}

/* =====================================================================
   SOUND: every effect and tune is made with the Web Audio API, no files.
   ===================================================================== */
const SONGS = {
  none: { name: 'No music' },
  hop: { name: 'Hop along', bpm: 124, lead: 'square', bass: 'triangle', every: 2, up: 12, chords: [[36, 64, 67, 72], [43, 62, 67, 71], [45, 64, 69, 72], [41, 65, 69, 72]] },
  drift: { name: 'Slow drift', bpm: 78, lead: 'sine', bass: 'sine', every: 4, up: 12, chords: [[45, 60, 64, 69], [41, 60, 65, 69], [48, 60, 64, 67], [43, 59, 62, 67]] },
  chase: { name: 'Close call', bpm: 148, lead: 'sawtooth', bass: 'square', every: 2, up: 0, chords: [[40, 64, 67, 71], [36, 64, 67, 72], [38, 62, 66, 69], [35, 63, 66, 71]] }
};
function makeAudio(settings) {
  let ac = null, out = null, mus = null, timer = 0, step = 0, nextT = 0, song = null;
  function ctx() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        ac = new AC();
        out = ac.createGain(); out.gain.value = 0.5; out.connect(ac.destination);
        mus = ac.createGain(); mus.gain.value = 0.22; mus.connect(out);
      } catch (e) { ac = null; return null; }
    }
    if (ac.state === 'suspended') { try { const p = ac.resume(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
    return ac;
  }
  function toneAt(type, f0, f1, dur, vol, t0, dest) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t0);
    if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(dest || out); o.start(t0); o.stop(t0 + dur + 0.03);
  }
  function tone(type, f0, f1, dur, vol, delay) { const a = ctx(); if (a) toneAt(type, f0, f1, dur, vol, a.currentTime + (delay || 0)); }
  function noise(dur, vol) {
    const a = ctx(); if (!a) return;
    const n = Math.floor(a.sampleRate * dur), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = a.createBufferSource(), g = a.createGain(); s.buffer = b; g.gain.value = vol; s.connect(g); g.connect(out); s.start();
  }
  const v = () => 1 + (Math.random() - 0.5) * 0.07;      // small pitch change so repeats do not grate
  const SFX = {
    jump: () => tone('square', 290 * v(), 600, 0.13, 0.1),
    coin: () => { const k = v(); tone('triangle', 988 * k, 988 * k, 0.07, 0.2); tone('triangle', 1319 * k, 1319 * k, 0.14, 0.2, 0.06); },
    life: () => { tone('triangle', 523, 523, 0.09, 0.2); tone('triangle', 659, 659, 0.09, 0.2, 0.08); tone('triangle', 784, 784, 0.16, 0.2, 0.16); },
    key: () => { tone('square', 660, 880, 0.1, 0.1); tone('square', 990, 1320, 0.14, 0.1, 0.09); },
    door: () => { tone('sawtooth', 160, 90, 0.25, 0.14); noise(0.14, 0.12); },
    hurt: () => { tone('sawtooth', 300, 70, 0.28, 0.2); noise(0.1, 0.16); },
    stomp: () => { tone('square', 220 * v(), 90, 0.12, 0.16); noise(0.06, 0.14); },
    spring: () => tone('sine', 220, 900, 0.22, 0.2),
    check: () => { tone('triangle', 660, 660, 0.08, 0.16); tone('triangle', 880, 880, 0.14, 0.16, 0.08); },
    shoot: () => tone('square', 900 * v(), 300, 0.09, 0.08),
    win: () => { [523, 659, 784, 1047].forEach((f, i) => tone('triangle', f, f, 0.2, 0.2, i * 0.11)); },
    over: () => { [392, 330, 262, 196].forEach((f, i) => tone('sawtooth', f, f * 0.97, 0.26, 0.12, i * 0.16)); },
    tick: () => tone('square', 520, 520, 0.03, 0.06)
  };
  function sfx(n) { if (settings.sound && SFX[n]) { try { SFX[n](); } catch (e) {} } }
  const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
  function pump() {
    if (!song || !ac) return;
    const sd = 60 / song.bpm / 4;
    if (nextT < ac.currentTime) nextT = ac.currentTime + 0.05;
    while (nextT < ac.currentTime + 0.3) {
      const ch = song.chords[Math.floor(step / 16) % song.chords.length];
      if (step % 8 === 0 || (song.bpm > 100 && step % 4 === 0)) toneAt(song.bass, mtof(ch[0]), mtof(ch[0]), sd * 3.4, 0.5, nextT, mus);
      if (step % song.every === 0) {
        const i = Math.floor(step / song.every) % 4, n = ch[1 + (i === 3 ? 1 : i)] + song.up;
        toneAt(song.lead, mtof(n), mtof(n), sd * song.every * 0.9, song.lead === 'sine' ? 0.4 : 0.16, nextT, mus);
      }
      nextT += sd; step++;
    }
  }
  function music(id) {
    stopMusic();
    if (!settings.music || !SONGS[id] || !SONGS[id].bpm) return;
    if (!ctx()) return;
    song = SONGS[id]; step = 0; nextT = 0;
    timer = setInterval(pump, 90); pump();
  }
  function stopMusic() { if (timer) clearInterval(timer); timer = 0; song = null; }
  return { sfx: sfx, music: music, stopMusic: stopMusic, wake: ctx, close: function () { stopMusic(); try { if (ac) ac.close(); } catch (e) {} ac = null; } };
}

/* =====================================================================
   GAME SHELL CSS and markup (menus, pause, touch controls).
   ===================================================================== */
const GAME_CSS = [
  '.gds-game{position:absolute;inset:0;overflow:hidden;background:#000;color:#f4f1ea;font-family:' + FONT + ';container-type:size;--acc:#f2b233;--u:clamp(11px,min(2.3cqh,1.6cqw),34px);user-select:none;-webkit-user-select:none;touch-action:none;outline:none}',
  '.gds-game canvas{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:block}',
  '.gds-game [hidden]{display:none!important}',
  '.gds-screen{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*.55);padding:calc(var(--u)*1.2);background:rgba(12,13,16,.82);text-align:center;overflow:auto}',
  '.gds-screen[data-screen=title]{background:linear-gradient(rgba(12,13,16,.5),rgba(12,13,16,.88))}',
  '.gds-screen h1,.gds-screen h2{margin:0;font-weight:800;line-height:.95;text-transform:uppercase;text-wrap:balance;max-width:18ch;overflow-wrap:anywhere}',
  '.gds-screen h1{font-size:calc(var(--u)*4)}.gds-screen h2{font-size:calc(var(--u)*2.7)}',
  '.gds-screen p{margin:0;font-size:max(14px,calc(var(--u)*1.05));color:#dedbd4;max-width:46ch}',
  '.gds-screen small{font-size:max(14px,calc(var(--u)*.8));color:#cfd1d5;letter-spacing:.03em;max-width:60ch}',
  '.gds-bars{display:flex;width:calc(var(--u)*8);height:calc(var(--u)*.45);flex:none}.gds-bars i{flex:1}',
  '.gds-btn{appearance:none;-webkit-appearance:none;min-width:min(max(200px,calc(var(--u)*15)),86%);min-height:48px;padding:calc(var(--u)*.45) calc(var(--u)*1.2);font:700 max(14px,calc(var(--u)*1.1))/1.1 ' + FONT + ';letter-spacing:.08em;text-transform:uppercase;color:#f4f1ea;background:#1b1c1e;border:2px solid #555962;border-radius:0;cursor:pointer;flex:none}',
  '.gds-btn:hover{border-color:#f4f1ea}',
  '.gds-btn.gds-main{background:var(--acc);border-color:var(--acc);color:#141414}',
  '.gds-btn:focus-visible{outline:3px solid #fff;outline-offset:3px}',
  '.gds-pause{position:absolute;top:max(10px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));width:48px;height:48px;padding:0;border:2px solid rgba(255,255,255,.55);border-radius:0;background:rgba(12,13,16,.55);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}',
  '.gds-pause i{display:block;width:6px;height:18px;background:#fff}',
  '.gds-pause:focus-visible{outline:3px solid #fff;outline-offset:2px}',
  '.gds-touch{position:absolute;inset:0;pointer-events:none}',
  '.gds-zone{position:absolute;left:0;bottom:0;width:50%;height:72%;pointer-events:auto}',
  '.gds-stick{position:absolute;width:124px;height:124px;margin:-62px 0 0 -62px;border:3px solid rgba(255,255,255,.55);border-radius:50%;background:rgba(0,0,0,.28);left:92px;top:calc(100% - 96px)}',
  '.gds-stick i{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px;border-radius:50%;background:rgba(255,255,255,.8)}',
  '.gds-tb{position:absolute;bottom:max(26px,env(safe-area-inset-bottom));width:88px;height:88px;border-radius:50%;border:3px solid rgba(255,255,255,.6);background:rgba(0,0,0,.3);color:#fff;font:700 15px/1 ' + FONT + ';letter-spacing:.06em;pointer-events:auto;padding:0}',
  '.gds-tb[data-b=jump]{right:max(22px,env(safe-area-inset-right))}.gds-tb[data-b=fire]{right:calc(max(22px,env(safe-area-inset-right)) + 104px);bottom:max(14px,env(safe-area-inset-bottom))}',
  '.gds-tb.on{background:rgba(255,255,255,.4)}'
].join('\n');

const BARS = ['#c8c8c8', '#c8c800', '#00c8c8', '#00c800', '#c800c8', '#c80000', '#0000c8'];
const GAME_HTML =
  '<canvas></canvas>' +
  '<div class="gds-touch" hidden><div class="gds-zone"><div class="gds-stick"><i></i></div></div>' +
  '<button class="gds-tb" data-b="fire" type="button" hidden>FIRE</button><button class="gds-tb" data-b="jump" type="button">JUMP</button></div>' +
  '<button class="gds-pause" type="button" aria-label="Pause" hidden><i></i><i></i></button>' +
  '<section class="gds-screen" data-screen="title" hidden><div class="gds-bars">' + BARS.map(b => '<i style="background:' + b + '"></i>').join('') + '</div>' +
  '<h1 data-t="name"></h1><p data-t="levels"></p>' +
  '<button class="gds-btn gds-main" data-act="play" type="button">Play</button><button class="gds-btn" data-act="settings" type="button">Settings</button><button class="gds-btn" data-act="full" type="button">Full screen</button>' +
  '<small data-t="keys"></small><small data-t="credits"></small></section>' +
  '<section class="gds-screen" data-screen="pause" hidden><h2>Paused</h2><p data-t="where"></p>' +
  '<button class="gds-btn gds-main" data-act="resume" type="button">Resume</button><button class="gds-btn" data-act="restart" type="button">Restart level</button><button class="gds-btn" data-act="settings" type="button">Settings</button><button class="gds-btn" data-act="quit" type="button"></button></section>' +
  '<section class="gds-screen" data-screen="settings" hidden><h2>Settings</h2>' +
  '<button class="gds-btn" data-set="sound" type="button"></button><button class="gds-btn" data-set="music" type="button"></button><button class="gds-btn" data-set="shake" type="button"></button><button class="gds-btn" data-set="quality" type="button"></button>' +
  '<small data-t="res"></small><button class="gds-btn gds-main" data-act="back" type="button">Back</button></section>' +
  '<section class="gds-screen" data-screen="done" hidden><h2>Level complete</h2><p data-t="stats"></p><button class="gds-btn gds-main" data-act="next" type="button">Next level</button></section>' +
  '<section class="gds-screen" data-screen="won" hidden><div class="gds-bars">' + BARS.map(b => '<i style="background:' + b + '"></i>').join('') + '</div><h1>You win</h1><p data-t="stats"></p>' +
  '<button class="gds-btn gds-main" data-act="again" type="button">Play again</button><button class="gds-btn" data-act="quit" type="button"></button><small data-t="credits"></small></section>' +
  '<section class="gds-screen" data-screen="over" hidden><h2>Game over</h2><p data-t="stats"></p>' +
  '<button class="gds-btn gds-main" data-act="retry" type="button">Try again</button><button class="gds-btn" data-act="quit" type="button"></button></section>';

function injectCSS() {
  if (document.getElementById('gds-game-css')) return;
  const st = document.createElement('style'); st.id = 'gds-game-css'; st.textContent = GAME_CSS;
  document.head.appendChild(st);
}

/* The upright box an object uses for touching and blocking. Kinder than the drawing:
   the player and dangers are a little smaller, pick-ups a little bigger. */
function hitboxOf(o) {
  const role = o.role || 'none';
  let hw = o.w / 2, hh = o.h / 2, hoy = 0;
  if (role === 'player') { hw = o.w * 0.3; hh = o.h * 0.46; hoy = o.h * 0.04; }
  else if (role === 'enemy') { hw = o.w * 0.36; hh = o.h * 0.38; hoy = o.h * 0.12; }
  else if (role === 'hazard') {
    if (o.a === 'lv-saw') { hw = o.w * 0.36; hh = o.h * 0.36; }
    else if (o.a === 'lv-lava') { hh = Math.max(4, o.h / 2 - 16); hoy = 16; }
    else { hw = Math.max(4, o.w / 2 - Math.min(16, o.w * 0.12)); hh = o.h * 0.34; hoy = o.h * 0.16; }
  } else if (role === 'coin' || role === 'life' || role === 'key') { hw += 12; hh += 12; }
  return { hw: hw, hh: hh, hoy: hoy };
}

/* Movement feel, in world units (120 units = one tile, roughly one metre). */
const FEEL = { accel: 10800, stop: 13200, airControl: 0.65, timeUp: 0.36, fallBoost: 1.6, cutBoost: 2.4, maxFall: 2700, coyote: 0.09, buffer: 0.12 };
const STEP = 1 / 120;
const QUALITY = { auto: 0, 720: 1280, 1080: 1920, 1440: 2560, 2160: 3840 };
const QNAME = { auto: 'Auto', 720: '720p', 1080: '1080p', 1440: '1440p', 2160: '4K' };

function loadSettings() {
  const s = { sound: true, music: true, shake: true, quality: 'auto' };
  try { const j = JSON.parse(localStorage.getItem('gds4k.settings') || 'null'); if (j) { for (const k of ['sound', 'music', 'shake']) if (typeof j[k] === 'boolean') s[k] = j[k]; if (j.quality in QUALITY) s.quality = String(j.quality); } } catch (e) {}
  return s;
}
function saveSettings(s) { try { localStorage.setItem('gds4k.settings', JSON.stringify(s)); } catch (e) {} }

/* =====================================================================
   THE GAME. host = element to fill. opts.standalone shows a title screen.
   ===================================================================== */
function createGame(host, projectIn, opts) {
  opts = opts || {};
  const project = normProject(projectIn);
  const settings = loadSettings();
  if (opts.quality && opts.quality in QUALITY) settings.quality = String(opts.quality);
  const audio = makeAudio(settings);
  injectCSS();
  const root = document.createElement('div');
  root.className = 'gds-game'; root.tabIndex = -1;
  root.style.setProperty('--acc', project.accent);
  root.innerHTML = GAME_HTML;                       // fixed markup only; names go in with textContent below
  host.appendChild(root);
  const cv = root.querySelector('canvas'), c = cv.getContext('2d', { alpha: false });
  const $ = s => root.querySelector(s), $$ = s => Array.prototype.slice.call(root.querySelectorAll(s));
  const setT = (k, v) => $$('[data-t="' + k + '"]').forEach(n => { n.textContent = v; n.hidden = !v; });

  let state = 'boot', screen = null, prevScreen = null, destroyed = false;
  let sceneIx = 0, scene = project.scenes[0], ents = [], solids = [], plats = [], movers = [], player = null, noPlayer = false;
  let score = 0, score0 = 0, lives = project.lives, keys = 0, coinsGot = 0, coinsTotal = 0, totalTime = 0, levelTime = 0, tLevel = 0, tGame = 0;
  let camX = 0, camY = 0, lead = 0, shake = 0, freeze = 0, parts = [], shots = [], hint = '', hintT = 0, banner = 0, ending = 0, endKind = '', respawn = { x: 0, y: 0 };
  let raf = 0, last = 0, acc = 0, autoScale = 1, slow = 0, fpsN = 0, fpsT = 0, fps = 60;
  const held = new Set(), touch = { x: 0, y: 0, jump: false, id: -1, ox: 0, oy: 0 }, pad = { x: 0, y: 0, jump: false, was: {} };
  const input = { x: 0, y: 0, jumpHeld: false };

  setT('name', project.name);
  setT('credits', project.credits);
  setT('levels', project.scenes.length === 1 ? '1 level' : project.scenes.length + ' levels');
  $$('[data-act="quit"]').forEach(b => { b.textContent = opts.standalone ? 'Quit to title' : 'Back to editor'; });

  /* ---------- entities ---------- */
  function makeEnt(o) {
    const def = CAT_BY_ID[o.a] || {}, role = o.role || 'none';
    const e = { o: o, role: role, x: o.x, y: o.y, bx: o.x, by: o.y, px: o.x, py: o.y, w: o.w, h: o.h, vx: 0, vy: 0, alive: true, dir: o.flip ? -1 : 1, grounded: false, ground: null, mdx: 0, mdy: 0, dying: 0, s: {} };
    e.p = Object.assign({}, ROLES[role] && ROLES[role].p, def.role === role ? def.p : null, o.p);
    e.m = o.m && o.m.type && o.m.type !== 'none' ? o.m : null;
    const hb = hitboxOf(o); e.hw = hb.hw; e.hh = hb.hh; e.hoy = hb.hoy;
    return e;
  }
  const ovl = (a, b) => a.x - a.hw < b.x + b.hw && a.x + a.hw > b.x - b.hw && a.y + a.hoy - a.hh < b.y + b.hoy + b.hh && a.y + a.hoy + a.hh > b.y + b.hoy - b.hh;

  function loadLevel(ix) {
    sceneIx = clamp(ix | 0, 0, project.scenes.length - 1);
    scene = project.scenes[sceneIx];
    ents = scene.objects.map(o => makeEnt(JSON.parse(JSON.stringify(o))));   // copies: play never edits the project
    player = ents.find(e => e.role === 'player') || null;
    noPlayer = !player;
    if (!player) {                                // no hero placed: give a free camera so the scene can still be seen
      player = makeEnt({ a: 'sh-rect', x: VW / 2, y: scene.h - VH / 2, w: 40, h: 40, role: 'player', color: '#ffffff', color2: '#ffffff' });
      player.ghost = true;
    }
    for (const e of ents) if (e.role === 'player' && e !== player) e.role = 'none';
    solids = ents.filter(e => e.role === 'solid' || e.role === 'door');
    plats = ents.filter(e => e.role === 'platform');
    movers = ents.filter(e => e.m);
    coinsTotal = ents.filter(e => e.role === 'coin').length; coinsGot = 0; keys = 0;
    Object.assign(player, { facing: player.o.flip ? -1 : 1, sinceGround: 9, sincePress: 9, jumping: false, airJumps: 0, inv: 0, kb: 0, cool: 0, walk: 0, aimA: 0, gone: false });
    respawn = { x: player.x, y: player.y };
    tLevel = 0; levelTime = 0; parts = []; shots = []; hint = ''; hintT = 0; ending = 0; shake = 0; freeze = 0; lead = 0; acc = 0;
    score0 = score;
    banner = 2.6;
    if (noPlayer) say('This level has no Player. Add a hero from the Library.', 6);
    updateCamera(0, true);
    $('.gds-tb[data-b="fire"]').hidden = !player.p.shoot;
    $('.gds-tb[data-b="jump"]').hidden = scene.gravity === false;
  }
  function say(text, secs) { hint = text; hintT = secs || 2.4; }
  function burst(x, y, col, n, speed) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * TAU, v = (speed || 700) * (0.3 + Math.random() * 0.7);
      parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 200, life: 0.5 + Math.random() * 0.3, max: 0.8, col: col, size: 10 + Math.random() * 14 });
    }
    if (parts.length > 400) parts.splice(0, parts.length - 400);
  }

  /* ---------- movement and collision (upright boxes; rotation is for looks only) ---------- */
  function moveX(e, dx) {
    if (!dx) return false;
    e.x += dx; let hit = false;
    for (const s of solids) {
      if (!s.alive || s === e || !ovl(e, s)) continue;
      e.x = dx > 0 ? s.x - s.hw - e.hw - 0.01 : s.x + s.hw + e.hw + 0.01; hit = true;
    }
    return hit;
  }
  function moveY(e, dy, top) {
    const prevB = e.y + e.hoy + e.hh;
    e.y += dy; e.grounded = false; e.ground = null;
    for (const s of solids) {
      if (!s.alive || s === e || !ovl(e, s)) continue;
      if (dy > 0) { e.y = s.y - s.hh - e.hh - e.hoy - 0.01; if (!top) { e.grounded = true; e.ground = s; } }
      else e.y = s.y + s.hh + e.hh - e.hoy + 0.01;
      e.vy = 0;
    }
    if (dy > 0 && !top) {
      for (const s of plats) {
        if (!s.alive) continue;
        const t = s.y - s.hh;
        if (prevB <= t + 3 + Math.abs(s.mdy) && e.y + e.hoy + e.hh >= t && e.x + e.hw > s.x - s.hw && e.x - e.hw < s.x + s.hw) {
          e.y = t - e.hh - e.hoy - 0.01; e.vy = 0; e.grounded = true; e.ground = s;
        }
      }
    }
  }
  function unstick(e) {                             // a moving block pushed into the player: slide them out the short way
    for (const s of solids) {
      if (!s.alive || !s.m || !ovl(e, s)) continue;
      const ox = e.hw + s.hw - Math.abs(e.x - s.x), cy = e.y + e.hoy, oy = e.hh + s.hh - Math.abs(cy - s.y);
      if (ox < oy) e.x += e.x < s.x ? -ox - 0.01 : ox + 0.01;
      else if (cy < s.y) { e.y -= oy + 0.01; e.vy = Math.min(e.vy, 0); e.grounded = true; e.ground = s; }
      else { e.y += oy + 0.01; e.vy = Math.max(e.vy, 0); }
    }
  }
  function updateMovers() {
    for (const e of movers) {
      if (!e.alive) continue;
      const m = e.m, ph = tLevel / Math.max(0.2, +m.period || 3) * TAU;
      let nx = e.bx, ny = e.by;
      if (m.type === 'slide') { const k = 0.5 - 0.5 * Math.cos(ph); nx += (+m.dx || 0) * k; ny += (+m.dy || 0) * k; }
      else if (m.type === 'circle') { const r = +m.dx || 240; nx += Math.cos(ph) * r; ny += Math.sin(ph) * (+m.dy || r); }
      else if (m.type === 'bob') ny += Math.sin(ph) * (+m.dy || 24);
      else if (m.type === 'spin') e.s.spin = (tLevel * (+m.spin || 90)) % 360;
      e.px = e.x; e.py = e.y; e.mdx = nx - e.x; e.mdy = ny - e.y; e.x = nx; e.y = ny;
    }
  }

  /* ---------- the player ---------- */
  function jumpV() { const jh = clamp(+player.p.jump || 3.2, 0.5, 14) * TILE; return { g: 2 * jh / (FEEL.timeUp * FEEL.timeUp), v0: 2 * jh / FEEL.timeUp }; }
  function pressJump() { if (player) player.sincePress = 0; }
  function fire() {
    const p = player;
    if (!p || !p.p.shoot || p.cool > 0 || state !== 'play' || ending) return;
    p.cool = 0.26;
    const side = scene.gravity !== false, a = side ? (p.facing > 0 ? 0 : Math.PI) : p.aimA;
    shots.push({ x: p.x + Math.cos(a) * p.hw, y: p.y + Math.sin(a) * p.hh * 0.6, vx: Math.cos(a) * 2500, vy: Math.sin(a) * 2500, life: 1.1 });
    audio.sfx('shoot');
  }
  function stepPlayer(dt) {
    const p = player, P = p.p, side = scene.gravity !== false, speed = clamp(+P.speed || 840, 60, 4000);
    p.px = p.x; p.py = p.y;
    if (p.gone) return;
    if (p.inv > 0) p.inv -= dt;
    if (p.cool > 0) p.cool -= dt;
    if (p.ground && p.ground.alive && (p.ground.mdx || p.ground.mdy)) { p.x += p.ground.mdx; p.y += p.ground.mdy; }
    const ix = p.kb > 0 ? 0 : input.x, iy = p.kb > 0 ? 0 : input.y;
    if (p.kb > 0) p.kb -= dt;
    if (side && !p.ghost) {
      const rate = (ix ? FEEL.accel : FEEL.stop) * (p.grounded ? 1 : FEEL.airControl) * dt;
      if (p.kb <= 0) p.vx += clamp(ix * speed - p.vx, -rate, rate);
      if (ix) p.facing = ix > 0 ? 1 : -1;
      const j = jumpV();
      p.sinceGround = p.grounded ? 0 : p.sinceGround + dt;
      if (p.grounded) p.airJumps = P.doubleJump ? 1 : 0;
      if (p.sincePress <= FEEL.buffer) {
        if (p.sinceGround <= FEEL.coyote && !p.jumping) { p.vy = -j.v0; p.jumping = true; p.grounded = false; p.sincePress = 9; p.sinceGround = 9; audio.sfx('jump'); }
        else if (p.airJumps > 0 && !p.grounded) { p.airJumps--; p.vy = -j.v0 * 0.9; p.jumping = true; p.sincePress = 9; audio.sfx('jump'); burst(p.x, p.y + p.hh, '#ffffff', 5, 260); }
      }
      p.sincePress += dt;
      const pull = j.g * (p.vy > 0 ? FEEL.fallBoost : (p.jumping && !input.jumpHeld ? FEEL.cutBoost : 1));
      p.vy = Math.min(FEEL.maxFall, p.vy + pull * dt);
      const wasAir = !p.grounded, fall = p.vy;
      moveX(p, p.vx * dt) && (p.vx = 0);
      moveY(p, p.vy * dt, false);
      if (p.grounded) { p.jumping = false; if (wasAir && fall > 1500) burst(p.x, p.y + p.hoy + p.hh, '#ffffff', 5, 240); }
    } else {
      let nx = ix, ny = iy; const n = Math.hypot(nx, ny);
      if (n > 1) { nx /= n; ny /= n; }
      const rate = ((nx || ny) ? FEEL.accel : FEEL.stop) * 0.55 * dt, sp = p.ghost ? 2200 : speed;
      p.vx += clamp(nx * sp - p.vx, -rate, rate); p.vy += clamp(ny * sp - p.vy, -rate, rate);
      if (nx || ny) { p.aimA = Math.atan2(ny, nx); if (nx) p.facing = nx > 0 ? 1 : -1; }
      if (p.ghost) { p.x += p.vx * dt; p.y += p.vy * dt; }
      else { moveX(p, p.vx * dt) && (p.vx = 0); moveY(p, p.vy * dt, true); }
      p.y = clamp(p.y, p.hh, scene.h - p.hh);
      p.grounded = true;
    }
    p.x = clamp(p.x, p.hw, scene.w - p.hw);
    unstick(p);
    p.walk += Math.abs(p.vx) * dt * 0.022 + (side ? 0 : Math.abs(p.vy) * dt * 0.022);
    if (side && !p.ghost && p.y - p.hh > scene.h + 240) hurt(true, p.x);
  }
  function hurt(pit, srcX, srcY) {
    const p = player;
    if (state !== 'play' || ending || p.gone || p.ghost) return;
    if (p.inv > 0 && !pit) return;
    lives--; audio.sfx('hurt'); freeze = 0.08;
    if (settings.shake) shake = 0.22;
    burst(p.x, clamp(p.y, 0, scene.h), '#ffffff', 12);
    if (lives <= 0) { p.gone = true; ending = 0.9; endKind = 'over'; audio.stopMusic(); audio.sfx('over'); return; }
    p.inv = 1.4;
    if (pit) { p.x = respawn.x; p.y = respawn.y; p.vx = p.vy = 0; p.px = p.x; p.py = p.y; p.jumping = false; updateCamera(0, true); return; }
    p.kb = 0.2; p.jumping = false;
    if (scene.gravity !== false) { p.vx = (p.x < srcX ? -1 : 1) * 640; p.vy = -jumpV().v0 * 0.55; p.grounded = false; }
    else { const dx = p.x - srcX, dy = p.y - (srcY == null ? p.y : srcY), d = Math.hypot(dx, dy) || 1; p.vx = dx / d * 900; p.vy = dy / d * 900; }
  }

  /* ---------- enemies ---------- */
  function standing(x, y) {
    for (const s of solids) if (s.alive && x > s.x - s.hw && x < s.x + s.hw && y > s.y - s.hh && y < s.y + s.hh) return true;
    for (const s of plats) if (s.alive && x > s.x - s.hw && x < s.x + s.hw && y > s.y - s.hh && y < s.y + s.hh) return true;
    return false;
  }
  function stepEnemy(e, dt) {
    if (e.dying > 0) { e.dying -= dt; e.s.sy = Math.max(0.08, e.dying / 0.25); if (e.dying <= 0) e.alive = false; return; }
    if (e.m) { e.s.facing = 1; return; }
    e.px = e.x; e.py = e.y;
    const P = e.p, sp = clamp(+P.speed || 0, 0, 3000), side = scene.gravity !== false, mv = P.move || 'patrol';
    if (mv === 'patrol') {
      if (e.ground && e.ground.alive && (e.ground.mdx || e.ground.mdy)) { e.x += e.ground.mdx; e.y += e.ground.mdy; }
      if (side) { e.vy = Math.min(FEEL.maxFall, e.vy + 5600 * dt); moveY(e, e.vy * dt, false); }
      let turn = moveX(e, e.dir * sp * dt);
      if (!turn && side && e.grounded && !standing(e.x + e.dir * (e.hw + 8), e.y + e.hoy + e.hh + 14)) { turn = true; e.x = e.px; }
      const rg = +P.range || 0;
      if (!turn && rg > 0 && (e.x - e.bx) * e.dir > rg) turn = true;
      if (!turn && (e.x - e.hw < 0 || e.x + e.hw > scene.w)) { turn = true; e.x = e.px; }
      if (turn) e.dir = -e.dir;
      if (e.y > scene.h + 800) e.alive = false;
    } else if (mv === 'fly') {
      const rg = +P.range || 360;
      if (moveX(e, e.dir * sp * dt) || (e.x - e.bx) * e.dir > rg) e.dir = -e.dir;
      e.y = e.by + Math.sin(tLevel * 2.4 + e.bx * 0.01) * 36;
    } else if (mv === 'chase') {
      let dx = player.x - e.x, dy = player.y - e.y, d = Math.hypot(dx, dy), k = 1;
      if (d > 1500 || player.gone || player.ghost) { dx = e.bx - e.x; dy = e.by - e.y; d = Math.hypot(dx, dy); k = 0.5; }
      if (d > 4) { e.x += dx / d * sp * k * dt; e.y += dy / d * sp * k * dt; if (Math.abs(dx) > 6) e.dir = dx > 0 ? 1 : -1; }
    }
    e.s.facing = e.dir;
  }
  function killEnemy(e) {
    e.dying = 0.25; score += 50; audio.sfx('stomp'); freeze = 0.04;
    burst(e.x, e.y, e.o.color, 10, 600);
  }

  /* ---------- what happens when the player touches things ---------- */
  function touches() {
    const p = player, side = scene.gravity !== false;
    if (p.gone || p.ghost) return;
    for (const e of ents) {
      if (!e.alive || e === p || e.role === 'none' || e.role === 'solid' || e.role === 'platform') continue;
      const r = e.role;
      if (r === 'door') {
        if (keys > 0 && p.x + p.hw + 14 > e.x - e.hw && p.x - p.hw - 14 < e.x + e.hw && p.y + p.hoy + p.hh + 14 > e.y - e.hh && p.y + p.hoy - p.hh - 14 < e.y + e.hh) {
          keys--; e.alive = false; audio.sfx('door'); burst(e.x, e.y, e.o.color, 14, 500);
        }
        continue;
      }
      if (r === 'sign') { e.s.near = Math.abs(p.x - e.x) < e.w / 2 + 260 && Math.abs(p.y - e.y) < e.h / 2 + 300; continue; }
      if (r === 'enemy' && e.dying > 0) continue;
      if (!ovl(p, e)) continue;
      if (r === 'coin') { e.alive = false; coinsGot++; score += Math.round(+e.p.points || 0); audio.sfx('coin'); burst(e.x, e.y, e.o.color, 6, 420); }
      else if (r === 'life') { e.alive = false; lives = Math.min(9, lives + 1); audio.sfx('life'); burst(e.x, e.y, e.o.color, 8, 420); }
      else if (r === 'key') { e.alive = false; keys++; audio.sfx('key'); burst(e.x, e.y, e.o.color, 8, 420); }
      else if (r === 'hazard') hurt(e.o.a === 'lv-lava', e.x, e.y);
      else if (r === 'enemy') {
        const stomp = side && e.p.stomp !== false && p.vy > 100 && p.py + p.hoy + p.hh <= e.y + e.hoy - e.hh + e.hh * 0.9;
        if (stomp) { killEnemy(e); p.vy = -jumpV().v0 * (input.jumpHeld ? 0.85 : 0.6); p.jumping = false; p.grounded = false; }
        else hurt(false, e.x, e.y);
      } else if (r === 'spring') {
        if (side ? p.vy >= 0 : true) {
          if (side) { p.vy = -jumpV().v0 * clamp(+e.p.power || 1.7, 0.3, 5); p.jumping = false; p.grounded = false; p.sinceGround = 9; }
          else { const a = p.aimA; p.vx = Math.cos(a) * 2400; p.vy = Math.sin(a) * 2400; }
          if (!(e.s.squash > 0.5)) audio.sfx('spring');
          e.s.squash = 1;
        }
      } else if (r === 'checkpoint') {
        if (!e.s.on) { for (const o of ents) if (o.role === 'checkpoint') o.s.on = false; e.s.on = true; respawn = { x: e.x, y: e.y + e.h / 2 - p.hh - p.hoy - 2 }; audio.sfx('check'); burst(e.x, e.y - e.h / 2, e.o.color2, 8, 420); }
      } else if (r === 'goal') {
        if (e.p.needAll && coinsGot < coinsTotal) { if (hintT <= 0) say('Collect everything first: ' + (coinsTotal - coinsGot) + ' left'); }
        else { ending = 1.1; endKind = sceneIx >= project.scenes.length - 1 ? 'won' : 'done'; audio.stopMusic(); audio.sfx('win'); burst(e.x, e.y, project.accent, 26, 900); burst(p.x, p.y, '#ffffff', 12, 700); score += 100; }
      }
    }
  }
  function stepShots(dt) {
    for (let i = shots.length - 1; i >= 0; i--) {
      const s = shots[i]; s.x += s.vx * dt; s.y += s.vy * dt; s.life -= dt;
      let dead = s.life <= 0;
      if (!dead) for (const b of solids) if (b.alive && s.x > b.x - b.hw && s.x < b.x + b.hw && s.y > b.y - b.hh && s.y < b.y + b.hh) { dead = true; break; }
      if (!dead) for (const e of ents) if (e.alive && e.role === 'enemy' && !(e.dying > 0) && Math.abs(s.x - e.x) < e.hw + 16 && Math.abs(s.y - e.y - e.hoy) < e.hh + 16) { killEnemy(e); dead = true; break; }
      if (dead) { burst(s.x, s.y, '#fff3b0', 3, 240); shots.splice(i, 1); }
    }
  }

  function step(dt) {
    tLevel += dt;
    if (!ending) { levelTime += dt; totalTime += dt; }
    readInput();
    updateMovers();
    if (!ending || endKind === 'over') stepPlayer(dt);
    else { player.px = player.x; player.py = player.y; }
    for (const e of ents) {
      if (!e.alive) continue;
      if (e.role === 'enemy') stepEnemy(e, dt);
      if (e.s.squash > 0) e.s.squash = Math.max(0, e.s.squash - dt * 5);
    }
    if (!ending) touches();
    stepShots(dt);
    for (let i = parts.length - 1; i >= 0; i--) {
      const q = parts[i]; q.life -= dt;
      if (q.life <= 0) { parts.splice(i, 1); continue; }
      q.vy += 2400 * dt; q.x += q.vx * dt; q.y += q.vy * dt;
    }
    if (hintT > 0) hintT -= dt;
    if (banner > 0) banner -= dt;
    if (shake > 0) shake -= dt;
    if (ending) { ending -= dt; if (ending <= 0) { ending = 0; finish(); } }
  }
  function fmtTime(t) { const m = Math.floor(t / 60), s = t - m * 60; return m + ':' + (s < 10 ? '0' : '') + s.toFixed(1); }
  function finish() {
    const stats = 'Score ' + score + ' · Time ' + fmtTime(endKind === 'won' ? totalTime : levelTime) + (coinsTotal ? ' · Collected ' + coinsGot + ' of ' + coinsTotal : '');
    setT('stats', endKind === 'over' ? 'You reached ' + scene.name + ' with ' + score0 + ' points.' : stats);
    show(endKind);
    if (opts.onEvent) opts.onEvent(endKind, { level: sceneIx, score: score, time: levelTime });
  }

  /* ---------- camera ---------- */
  function updateCamera(dt, snap, a) {
    const p = player; if (!p) return;
    a = a == null ? 1 : a;
    const px = lerp(p.px, p.x, a), py = lerp(p.py, p.y, a), side = scene.gravity !== false;
    const wantLead = side ? p.facing * (Math.abs(p.vx) > 120 ? 300 : 90) : 0;
    lead = snap ? wantLead : lerp(lead, wantLead, 1 - Math.exp(-dt * 2.2));
    const tx = px + lead - VW / 2;
    let ty;
    if (!side) ty = py - VH / 2;
    else if (snap) ty = py - VH * 0.6;
    else if (py - camY < VH * 0.32) ty = py - VH * 0.32;
    else if (py - camY > VH * 0.66) ty = py - VH * 0.66;
    else ty = camY;
    camX = snap ? tx : lerp(camX, tx, 1 - Math.exp(-dt * 7));
    camY = snap ? ty : lerp(camY, ty, 1 - Math.exp(-dt * 6));
    camX = clamp(camX, 0, Math.max(0, scene.w - VW)); camY = clamp(camY, 0, Math.max(0, scene.h - VH));
  }

  /* ---------- drawing ---------- */
  function text(str, x, y, size, align, col, weight) {
    c.font = (weight || 700) + ' ' + size + 'px ' + FONT; c.textAlign = align || 'left'; c.textBaseline = 'middle';
    c.lineJoin = 'round'; c.lineWidth = size * 0.2; c.strokeStyle = 'rgba(12,13,16,.85)'; c.strokeText(str, x, y);
    c.fillStyle = col || '#ffffff'; c.fillText(str, x, y);
  }
  function wrap(str, max) {
    const words = String(str).split(/\s+/), lines = []; let cur = '';
    for (const w of words) { if ((cur + ' ' + w).trim().length > max && cur) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
    if (cur) lines.push(cur);
    return lines.slice(0, 5);
  }
  function render(a) {
    const bw = cv.width, bh = cv.height;
    c.setTransform(bw / VW, 0, 0, bh / VH, 0, 0);
    c.globalAlpha = 1;
    drawBackdrop(c, scene, camX, camY, tGame);
    let sx = 0, sy = 0;
    if (shake > 0) { sx = (Math.random() - 0.5) * 36 * (shake / 0.22); sy = (Math.random() - 0.5) * 36 * (shake / 0.22); }
    c.save(); c.translate(-camX + sx, -camY + sy);
    const side = scene.gravity !== false;
    for (const e of ents) {
      if (!e.alive) continue;
      const m = Math.max(e.w, e.h) / 2 + 420;
      if (e.x + m < camX || e.x - m > camX + VW || e.y + m < camY || e.y - m > camY + VH) continue;
      const s = e.s;
      s.dx = lerp(e.px, e.x, a); s.dy = lerp(e.py, e.y, a);
      if (e === player) {
        if (e.gone) continue;
        s.vx = e.vx; s.vy = side ? e.vy : 0; s.grounded = side ? e.grounded : true; s.walk = e.walk;
        s.blink = e.inv > 0 && Math.floor(e.inv * 12) % 2 === 0;
        if (!side && e.o.a === 'hero-ship') { s.aim = e.aimA; s.facing = e.o.flip ? -1 : 1; } else { s.aim = null; s.facing = e.facing; }
      }
      drawObject(c, e.o, tGame, s, project);
    }
    if (player.ghost) { c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 6; c.strokeRect(lerp(player.px, player.x, a) - 30, lerp(player.py, player.y, a) - 30, 60, 60); }
    for (const s of shots) { c.fillStyle = '#fff3b0'; c.fillRect(s.x - 22, s.y - 9, 44, 18); c.fillStyle = '#ffb13b'; c.fillRect(s.x - 22 - Math.sign(s.vx || 1) * 16, s.y - 5, 16, 10); }
    for (const q of parts) { c.globalAlpha = clamp(q.life / q.max * 1.4, 0, 1); c.fillStyle = q.col; c.fillRect(q.x - q.size / 2, q.y - q.size / 2, q.size, q.size); }
    c.globalAlpha = 1;
    for (const e of ents) {                          // sign messages
      if (!e.alive || e.role !== 'sign' || !e.s.near) continue;
      const lines = wrap(e.p.text || e.o.text || '', 26);
      if (!lines.length) continue;
      c.font = '600 58px ' + FONT;
      let w = 0; for (const l of lines) w = Math.max(w, c.measureText(l).width);
      const bw2 = w + 96, bh2 = lines.length * 74 + 56, bx = clamp(e.x - bw2 / 2, camX + 30, camX + VW - bw2 - 30), by = e.y - e.h / 2 - bh2 - 40;
      c.fillStyle = 'rgba(12,13,16,.9)'; c.fillRect(bx, by, bw2, bh2);
      c.fillStyle = project.accent; c.fillRect(bx, by, bw2, 10);
      c.fillStyle = '#f4f1ea'; c.textAlign = 'left'; c.textBaseline = 'middle';
      lines.forEach((l, i) => c.fillText(l, bx + 48, by + 70 + i * 74));
    }
    c.restore();
    if (state === 'play' || state === 'pause' || ending) drawHUD();
  }
  function drawHUD() {
    for (let i = 0; i < Math.max(lives, 0); i++) {
      c.save(); c.translate(110 + i * 96, 110);
      heartPath(c, 78, 74); fs(c, '#ff4d6d', 'rgba(12,13,16,.85)', 9);
      c.restore();
    }
    let y = 220;
    if (coinsTotal) {
      el(c, 110, y, 32, 32); fs(c, '#ffc93c', 'rgba(12,13,16,.85)', 9);
      text(coinsGot + ' / ' + coinsTotal, 164, y + 2, 62, 'left');
      y += 100;
    }
    for (let i = 0; i < keys; i++) { c.save(); c.translate(104 + i * 70, y); ART['it-key'](c, 48, 80, { color: '#ffc93c', color2: '#ffffff' }, 0); c.restore(); }
    text(String(score).padStart(5, '0'), VW - 190, 110, 76, 'right');
    text(fmtTime(levelTime), VW - 190, 196, 50, 'right', '#d2cfc8', 600);
    if (banner > 0 && !ending) {
      c.globalAlpha = clamp(banner / 0.5, 0, 1) * clamp((2.6 - banner) / 0.25, 0, 1);
      text(scene.name.toUpperCase(), VW / 2, VH * 0.26, 150, 'center', '#ffffff', 800);
      text('LEVEL ' + (sceneIx + 1) + ' OF ' + project.scenes.length, VW / 2, VH * 0.26 + 130, 54, 'center', project.accent, 700);
      c.globalAlpha = 1;
    }
    if (hintT > 0 && hint) { c.globalAlpha = clamp(hintT / 0.4, 0, 1); text(hint, VW / 2, VH * 0.14, 64, 'center', '#ffffff', 700); c.globalAlpha = 1; }
  }

  /* ---------- size and picture quality ---------- */
  function resize() {
    const r = root.getBoundingClientRect(), W = r.width, H = r.height;
    if (!W || !H) return;
    let cw = W, ch = W * 9 / 16;
    if (ch > H) { ch = H; cw = H * 16 / 9; }
    cv.style.width = Math.round(cw) + 'px'; cv.style.height = Math.round(ch) + 'px';
    const q = settings.quality in QUALITY ? settings.quality : 'auto';
    let bw = q === 'auto' ? clamp(Math.round(cw * (window.devicePixelRatio || 1) * autoScale), 640, VW) : QUALITY[q];
    bw = Math.round(bw / 16) * 16;
    const bh = Math.round(bw * 9 / 16);
    if (cv.width !== bw || cv.height !== bh) { cv.width = bw; cv.height = bh; }
    labels();
  }
  function labels() {
    const onoff = v => v ? 'On' : 'Off';
    const set = (k, v) => { const b = $('[data-set="' + k + '"]'); if (b) b.textContent = v; };
    set('sound', 'Sound: ' + onoff(settings.sound)); set('music', 'Music: ' + onoff(settings.music));
    set('shake', 'Screen shake: ' + onoff(settings.shake)); set('quality', 'Picture: ' + QNAME[settings.quality]);
    setT('res', 'Drawing at ' + cv.width + ' × ' + cv.height + (settings.quality === 'auto' ? ' to match this screen. Pick 4K to force 3840 × 2160.' : ''));
  }

  /* ---------- screens ---------- */
  function show(name) {
    if (name !== 'settings') prevScreen = name;
    screen = name; state = name === 'settings' ? state : name;
    $$('.gds-screen').forEach(s => { s.hidden = s.dataset.screen !== name; });
    $('.gds-pause').hidden = true;
    held.clear();
    const s = $('[data-screen="' + name + '"]');
    const b = s && (s.querySelector('.gds-main') || s.querySelector('button'));
    if (b) { try { b.focus({ preventScroll: true }); } catch (e) {} }
    if (name === 'pause') setT('where', scene.name + ' · level ' + (sceneIx + 1) + ' of ' + project.scenes.length);
    if (name === 'title') setT('keys', keysHelp());
  }
  function keysHelp() {
    const top = project.scenes[0].gravity === false;
    return (top ? 'Move: arrow keys or W A S D' : 'Move: arrow keys or A D · Jump: Space') + ' · Pause: Esc · Gamepad and touch work too';
  }
  function play() {
    screen = null; state = 'play';
    $$('.gds-screen').forEach(s => { s.hidden = true; });
    $('.gds-pause').hidden = false;
    held.clear(); last = 0;
    try { root.focus({ preventScroll: true }); } catch (e) {}
    audio.wake();
  }
  function startLevel(ix, fresh) {
    if (fresh) { score = 0; score0 = 0; totalTime = 0; lives = project.lives; }
    loadLevel(ix); play(); audio.music(scene.music);
  }
  function pause() { if (state !== 'play' || ending) return; audio.stopMusic(); show('pause'); }
  function act(a) {
    audio.wake(); audio.sfx('tick');
    if (a === 'play') startLevel(0, true);
    else if (a === 'resume') { play(); audio.music(scene.music); }
    else if (a === 'restart' || a === 'retry') { score = score0; lives = a === 'retry' ? project.lives : Math.max(lives, 1); startLevel(sceneIx, false); score = score0; }
    else if (a === 'next') startLevel(sceneIx + 1, false);
    else if (a === 'again') startLevel(0, true);
    else if (a === 'settings') { labels(); show('settings'); }
    else if (a === 'back') show(prevScreen || 'pause');
    else if (a === 'full') {                         // some embeds refuse full screen: say so instead of doing nothing
      const btn = $('[data-act="full"]'), no = function () { btn.textContent = 'Full screen is not available here'; btn.disabled = true; };
      try {
        if (document.fullscreenElement) { document.exitFullscreen(); btn.textContent = 'Full screen'; }
        else { const f = root.requestFullscreen || root.webkitRequestFullscreen; if (!f) no(); else { const pr = f.call(root); if (pr && pr.then) pr.then(function () { btn.textContent = 'Leave full screen'; }, no); } }
      } catch (e) { no(); }
    }
    else if (a === 'quit') { if (opts.standalone) { audio.stopMusic(); loadLevel(0); show('title'); } else if (opts.onExit) opts.onExit(); }
  }
  function setting(k) {
    if (k === 'quality') { const ks = ['auto', '720', '1080', '1440', '2160']; settings.quality = ks[(ks.indexOf(String(settings.quality)) + 1) % ks.length]; autoScale = 1; resize(); }
    else settings[k] = !settings[k];
    saveSettings(settings); labels(); audio.sfx('tick');
    if (k === 'music' && !settings.music) audio.stopMusic();
  }
  function moveFocus(d) {
    const s = screen && $('[data-screen="' + screen + '"]'); if (!s) return;
    const list = Array.prototype.slice.call(s.querySelectorAll('button')).filter(b => !b.hidden);
    const i = list.indexOf(document.activeElement);
    const n = list[(i < 0 ? 0 : i + d + list.length) % list.length];
    if (n) n.focus();
  }

  /* ---------- input: keyboard, touch, gamepad ---------- */
  const JUMP = ['Space', 'ArrowUp', 'KeyW', 'KeyZ'];
  function onKeyDown(e) {
    if (destroyed || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.code;
    if (state === 'play') {
      if (!e.repeat) {
        const side = scene.gravity !== false;
        if (side && JUMP.indexOf(k) >= 0) pressJump();
        if (k === 'KeyX' || k === 'KeyJ' || k === 'KeyF' || (!side && k === 'Space')) fire();
        if (k === 'Escape' || k === 'KeyP') pause();
        if (k === 'KeyR') act('restart');
      }
      held.add(k);
      if (k.indexOf('Arrow') === 0 || k === 'Space') e.preventDefault();
    } else if (screen) {
      if (k === 'ArrowDown' || k === 'ArrowRight') { moveFocus(1); e.preventDefault(); }
      else if (k === 'ArrowUp' || k === 'ArrowLeft') { moveFocus(-1); e.preventDefault(); }
      else if (k === 'Escape') { if (screen === 'settings') act('back'); else if (screen === 'pause') act('resume'); }
    }
  }
  function onKeyUp(e) { held.delete(e.code); }
  function onBlur() { held.clear(); if (state === 'play' && opts.standalone) pause(); }
  function readInput() {
    let x = 0, y = 0;
    if (held.has('ArrowLeft') || held.has('KeyA')) x -= 1;
    if (held.has('ArrowRight') || held.has('KeyD')) x += 1;
    if (held.has('ArrowUp') || held.has('KeyW')) y -= 1;
    if (held.has('ArrowDown') || held.has('KeyS')) y += 1;
    x += touch.x + pad.x; y += touch.y + pad.y;
    input.x = Math.abs(x) < 0.3 ? 0 : clamp(x, -1, 1); input.y = Math.abs(y) < 0.3 ? 0 : clamp(y, -1, 1);
    if (scene.gravity !== false) input.x = input.x ? Math.sign(input.x) : 0;
    input.jumpHeld = JUMP.some(k => held.has(k)) || touch.jump || pad.jump;
  }
  let padOK = true, padNext = 0;
  function pollPad(now) {
    if (!padOK) return;
    let g = null;
    try { const gs = navigator.getGamepads ? navigator.getGamepads() : []; for (let i = 0; i < gs.length; i++) if (gs[i]) { g = gs[i]; break; } } catch (e) { padOK = false; return; }
    if (!g) { pad.x = pad.y = 0; pad.jump = false; return; }
    const on = i => !!(g.buttons[i] && g.buttons[i].pressed), ax = g.axes[0] || 0, ay = g.axes[1] || 0;
    const now2 = { a: on(0), b: on(1), x: on(2), start: on(9), up: on(12) || ay < -0.5, down: on(13) || ay > 0.5 };
    const hit = k => now2[k] && !pad.was[k];
    if (state === 'play') {
      pad.x = on(14) ? -1 : on(15) ? 1 : Math.abs(ax) > 0.3 ? ax : 0;
      pad.y = on(12) ? -1 : on(13) ? 1 : Math.abs(ay) > 0.3 ? ay : 0;
      pad.jump = now2.a;
      if (hit('a') && scene.gravity !== false) pressJump();
      if (hit('x') || hit('b') || (hit('a') && scene.gravity === false)) fire();
      if (hit('start')) pause();
    } else if (screen) {
      pad.x = pad.y = 0; pad.jump = false;
      if ((now2.up || now2.down) && now > padNext) { moveFocus(now2.down ? 1 : -1); padNext = now + 220; }
      if (!now2.up && !now2.down) padNext = 0;
      if (hit('a') && document.activeElement && root.contains(document.activeElement)) document.activeElement.click();
      if (hit('b') || hit('start')) { if (screen === 'settings') act('back'); else if (screen === 'pause') act('resume'); }
    }
    pad.was = now2;
  }
  const zone = $('.gds-zone'), stick = $('.gds-stick'), knob = stick.firstChild;
  function stickMove(e) {
    const dx = e.clientX - touch.ox, dy = e.clientY - touch.oy, d = Math.hypot(dx, dy) || 1, k = Math.min(1, d / 56);
    touch.x = dx / d * k; touch.y = dy / d * k;
    knob.style.transform = 'translate(' + (dx / d * k * 40) + 'px,' + (dy / d * k * 40) + 'px)';
  }
  function onPointer(e) {
    if (e.pointerType === 'touch' || e.pointerType === 'pen') $('.gds-touch').hidden = false;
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
    b.addEventListener('pointerdown', e => { e.preventDefault(); b.classList.add('on'); audio.wake(); if (kind === 'jump') { touch.jump = true; pressJump(); } else fire(); });
    const up = () => { b.classList.remove('on'); if (kind === 'jump') touch.jump = false; };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('pointerleave', up);
  });
  root.addEventListener('click', e => {
    const b = e.target.closest ? e.target.closest('button') : null; if (!b) return;
    if (b.classList.contains('gds-pause')) pause();
    else if (b.dataset.act) act(b.dataset.act);
    else if (b.dataset.set) setting(b.dataset.set);
  });
  root.addEventListener('pointerdown', onPointer);
  root.addEventListener('contextmenu', e => e.preventDefault());
  window.addEventListener('keydown', onKeyDown); window.addEventListener('keyup', onKeyUp); window.addEventListener('blur', onBlur);
  let ro = null;
  if (window.ResizeObserver) { ro = new ResizeObserver(resize); ro.observe(root); } else window.addEventListener('resize', resize);

  /* ---------- main loop: fixed 120 Hz steps, drawing blends between them ---------- */
  function frame(now) {
    if (destroyed) return;
    raf = requestAnimationFrame(frame);
    const dt = Math.min(0.1, (now - (last || now)) / 1000); last = now;
    pollPad(now);
    if (state === 'play') {
      if (freeze > 0) freeze -= dt;
      else { acc += dt; let n = 0; while (acc >= STEP && n++ < 14) { step(STEP); acc -= STEP; } if (acc > STEP) acc = 0; }
      if (state === 'play') updateCamera(dt, false, acc / STEP);
      tGame += dt;
    } else if (state === 'title' || state === 'won' || state === 'done') tGame += dt;
    render(state === 'play' ? acc / STEP : 1);
    fpsN++; fpsT += dt;
    if (fpsT >= 0.5) {
      fps = fpsN / fpsT; fpsN = 0; fpsT = 0;
      if (settings.quality === 'auto' && state === 'play') {          // drop the drawing size if this machine cannot keep up
        slow = fps < 40 ? slow + 1 : 0;
        if (slow >= 4 && autoScale > 0.5) { autoScale = Math.max(0.5, autoScale * 0.8); slow = 0; resize(); }
      }
      if (opts.onStats) opts.onStats({ fps: fps, w: cv.width, h: cv.height, state: state });
    }
  }

  const api = {
    start: function () {
      resize();
      if (opts.standalone) { loadLevel(0); show('title'); }
      else { score = 0; totalTime = 0; lives = project.lives; startLevel(opts.startScene || 0, false); }
      raf = requestAnimationFrame(frame);
      return api;
    },
    destroy: function () {
      destroyed = true; cancelAnimationFrame(raf); audio.close();
      window.removeEventListener('keydown', onKeyDown); window.removeEventListener('keyup', onKeyUp); window.removeEventListener('blur', onBlur);
      if (ro) ro.disconnect(); else window.removeEventListener('resize', resize);
      if (root.parentNode) root.parentNode.removeChild(root);
    },
    /* test hooks: used by the editor's own checks, harmless in a shipped game */
    debug: function (withEnts) { return withEnts ? { ents: ents.map(e => ({ role: e.role, a: e.o.a, x: e.x, y: e.y, hw: e.hw, hh: e.hh, hoy: e.hoy, alive: e.alive && !(e.dying > 0), moving: !!e.m })) } : { state: state, screen: screen, level: sceneIx, score: score, lives: lives, coins: coinsGot, coinsTotal: coinsTotal, keys: keys, x: player ? player.x : 0, y: player ? player.y : 0, vx: player ? player.vx : 0, vy: player ? player.vy : 0, grounded: player ? player.grounded : false, w: cv.width, h: cv.height, fps: fps, ending: ending, camX: camX, camY: camY }; },
    advance: function (secs, keysDown) { held.clear(); (keysDown || []).forEach(k => held.add(k)); let n = Math.round(secs / STEP); while (n-- > 0 && state === 'play') step(STEP); updateCamera(0, true); render(1); },
    press: function (what) { if (what === 'jump') pressJump(); else if (what === 'fire') fire(); else if (what === 'pause') pause(); else act(what); },
    ui: { show: show, move: moveFocus },
    root: root, canvas: cv
  };
  return api;
}

/* Draw one still frame of a scene (4K screenshots, level thumbnails). */
function renderStill(canvas, project, scene, camX, camY, t) {
  const c = canvas.getContext('2d');
  c.setTransform(canvas.width / VW, 0, 0, canvas.height / VH, 0, 0);
  drawBackdrop(c, scene, camX, camY, t || 0);
  c.save(); c.translate(-camX, -camY);
  for (const o of scene.objects) drawObject(c, o, t || 0, null, project);
  c.restore();
  c.setTransform(1, 0, 0, 1, 0, 0);
}

/* Build a self-contained playable web page: this runtime plus the project. */
function esc(s) { return String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]); }
function exportHTML(project, runtimeSource) {
  /* The tag names are split up so this file can itself sit inside a script element. */
  const p = normProject(project), lt = '<', open = lt + 'script', close = lt + '/script>';
  const json = JSON.stringify(p).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  return lt + '!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
    '<title>' + esc(p.name) + '</title>\n' + lt + '!-- Made with 4K Game Dev Studio. ' + esc(p.credits).replace(/--/g, '- -') + ' --' + '>\n' +
    '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link href="https://fonts.googleapis.com/css2?family=Barlow+Semi+Condensed:wght@600;700;800&display=swap" rel="stylesheet">\n' +
    '<style>html,body{margin:0;height:100%;background:#000;overflow:hidden}#game{position:fixed;inset:0}</style>\n</head>\n<body>\n<div id="game"></div>\n' +
    open + ' id="gds-runtime">\n' + runtimeSource + '\n' + close + '\n' +
    open + ' id="gds-project" type="application/json">' + json + close + '\n' +
    open + '>GDS.boot(document.getElementById("game"), JSON.parse(document.getElementById("gds-project").textContent));' + close + '\n</body>\n</html>\n';
}
function boot(host, project) { return createGame(host, project, { standalone: true }).start(); }

return {
  VW: VW, VH: VH, TILE: TILE, CREDIT: CREDIT, FONT: FONT,
  CATALOG: CATALOG, CAT_BY_ID: CAT_BY_ID, ROLES: ROLES, BACKDROPS: BACKDROPS, SONGS: SONGS, ART: ART, QUALITY: QUALITY, QNAME: QNAME,
  uid: uid, makeObject: makeObject, hitboxOf: hitboxOf, normProject: normProject, normObject: normObject,
  drawObject: drawObject, drawBackdrop: drawBackdrop, renderStill: renderStill, preload: preload,
  createGame: createGame, exportHTML: exportHTML, boot: boot, lit: lit
};
})();
