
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
  if (d.m) o.m = Object.assign({}, d.m);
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
    if (++n >= (max || 240)) break;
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
  if (o.hid) r.hid = true;
  if (o.depth != null && +o.depth !== 1) r.depth = num(o.depth, 1, 0.2, 1.6);
  const p = plain(o.p); if (Object.keys(p).length) r.p = p;
  if (o.m && typeof o.m === 'object' && o.m.type && o.m.type !== 'none') {
    r.m = { type: ['slide', 'circle', 'bob', 'spin', 'swing'].indexOf(o.m.type) >= 0 ? o.m.type : 'slide', dx: num(o.m.dx, 0, -40000, 40000), dy: num(o.m.dy, 0, -40000, 40000), period: num(o.m.period, 3, 0.2, 120), spin: num(o.m.spin, 90, -2000, 2000) };
    if (o.m.ride) r.m.ride = true;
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
    assets: {}, scenes: [], stamps: []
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
      weather: WEATHER[s.weather] ? s.weather : 'none', dark: !!s.dark, zoom: num(s.zoom, 1, 0.5, 2),
      timeLimit: Math.round(num(s.timeLimit, 0, 0, 3600)), gravityMul: num(s.gravityMul, 1, 0.2, 3), scroll: Math.round(num(s.scroll, 0, 0, 2000)), rules: plain(s.rules),
      objects: (Array.isArray(s.objects) ? s.objects.slice(0, 4000) : []).map(o => normObject(o, out.assets))
    });
  }
  if (Array.isArray(p.stamps)) for (const st of p.stamps.slice(0, 60)) if (st && Array.isArray(st.objects) && st.objects.length) out.stamps.push({ id: typeof st.id === 'string' ? st.id.slice(0, 24) : uid(), name: String(st.name || 'Stamp').slice(0, 40), objects: st.objects.slice(0, 400).map(o => normObject(o, out.assets)) });
  if (!out.scenes.length) out.scenes.push({ id: uid(), name: 'Level 1', w: VW, h: VH, bg: 'day', bgTop: '#20232a', bgBottom: '#3a3f4a', gravity: true, music: 'none', weather: 'none', dark: false, zoom: 1, timeLimit: 0, gravityMul: 1, scroll: 0, objects: [] });
  return out;
}

/* =====================================================================
   SOUND: every effect and tune is made with the Web Audio API, no files.
   ===================================================================== */
const WEATHER = { none: 'Clear', rain: 'Rain', snow: 'Snow', leaves: 'Falling leaves', petals: 'Petals', embers: 'Embers', fireflies: 'Fireflies', bubbles: 'Bubbles', dust: 'Dust motes' };
const SONGS = {
  none: { name: 'No music' },
  hop: { name: 'Hop along', bpm: 124, lead: 'square', bass: 'triangle', every: 2, up: 12, drums: 1, chords: [[36, 64, 67, 72], [43, 62, 67, 71], [45, 64, 69, 72], [41, 65, 69, 72]] },
  drift: { name: 'Slow drift', bpm: 78, lead: 'sine', bass: 'sine', every: 4, up: 12, chords: [[45, 60, 64, 69], [41, 60, 65, 69], [48, 60, 64, 67], [43, 59, 62, 67]] },
  chase: { name: 'Close call', bpm: 148, lead: 'sawtooth', bass: 'square', every: 2, up: 0, drums: 1, chords: [[40, 64, 67, 71], [36, 64, 67, 72], [38, 62, 66, 69], [35, 63, 66, 71]] },
  march: { name: 'Hero march', bpm: 112, lead: 'square', bass: 'sawtooth', every: 2, up: 0, drums: 1, chords: [[38, 62, 66, 69], [43, 62, 67, 71], [45, 64, 69, 73], [38, 66, 69, 74]] },
  deep: { name: 'Deep water', bpm: 66, lead: 'sine', bass: 'sine', every: 4, up: 12, chords: [[38, 57, 62, 65], [34, 58, 62, 65], [36, 55, 60, 64], [33, 57, 60, 64]] },
  neon: { name: 'Neon drive', bpm: 132, lead: 'sawtooth', bass: 'sawtooth', every: 1, up: 0, drums: 1, chords: [[45, 69, 72, 76], [41, 69, 72, 77], [36, 67, 72, 76], [43, 67, 71, 74]] },
  spooky: { name: 'Creepy crawl', bpm: 92, lead: 'triangle', bass: 'square', every: 4, up: 0, chords: [[40, 64, 67, 70], [39, 63, 66, 70], [40, 64, 67, 71], [34, 62, 65, 70]] },
  bounce: { name: 'Bubble pop', bpm: 138, lead: 'triangle', bass: 'triangle', every: 2, up: 12, drums: 1, chords: [[41, 65, 69, 72], [46, 65, 70, 74], [43, 67, 70, 74], [48, 64, 67, 72]] },
  stars: { name: 'Star field', bpm: 100, lead: 'sine', bass: 'triangle', every: 2, up: 12, chords: [[40, 64, 68, 71], [45, 64, 69, 73], [42, 66, 69, 73], [47, 63, 66, 71]] }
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
    tick: () => tone('square', 520, 520, 0.03, 0.06),
    dash: () => { tone('sawtooth', 500, 1400, 0.1, 0.08); noise(0.08, 0.08); },
    swim: () => tone('sine', 300 * v(), 520, 0.12, 0.12),
    splash: () => { noise(0.22, 0.14); tone('sine', 500, 160, 0.2, 0.08); },
    'switch': () => { tone('square', 440, 440, 0.04, 0.12); tone('square', 660, 660, 0.06, 0.12, 0.05); },
    gate: () => tone('sawtooth', 110, 220, 0.22, 0.1),
    tele: () => { tone('sine', 300, 1500, 0.25, 0.14); tone('sine', 1500, 400, 0.2, 0.1, 0.12); },
    'break': () => { noise(0.16, 0.2); tone('square', 180 * v(), 70, 0.12, 0.12); },
    power: () => { [392, 523, 659, 784, 1047].forEach((f, i) => tone('square', f, f, 0.09, 0.09, i * 0.05)); },
    crumble: () => noise(0.3, 0.1),
    zap: () => tone('sawtooth', 1200 * v(), 200, 0.14, 0.07),
    boom: () => { noise(0.4, 0.3); tone('sine', 140, 40, 0.4, 0.25); },
    pop: () => tone('sine', 700 * v(), 900, 0.06, 0.1),
    shieldpop: () => { tone('triangle', 900, 300, 0.2, 0.15); noise(0.1, 0.1); }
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
      if (song.drums) { if (step % 8 === 0) toneAt('sine', 150, 45, 0.16, 0.9, nextT, mus); if (step % 8 === 4) toneAt('triangle', 240, 120, 0.08, 0.5, nextT, mus); if (step % 2 === 1) toneAt('square', 6000, 5200, 0.02, 0.05, nextT, mus); }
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
  '.gds-screen[data-screen=title]{background:linear-gradient(rgba(12,13,16,.68),rgba(12,13,16,.9))}',
  '.gds-screen{justify-content:safe center}',
  /* short, wide screens (a phone on its side): buttons sit side by side so nothing runs off the top or bottom */
  '@container (max-height:520px) and (min-width:560px){.gds-screen[data-screen=title],.gds-screen[data-screen=settings]{flex-direction:row;flex-wrap:wrap;align-content:safe center;justify-content:center}' +
  '.gds-screen[data-screen=title]>:not(.gds-btn),.gds-screen[data-screen=settings]>:not(.gds-btn){flex:0 0 100%;max-width:none}.gds-screen[data-screen=title]>.gds-bars{flex:none}' +
  '.gds-screen[data-screen=title] .gds-btn{min-width:0;flex:0 1 22%}.gds-screen[data-screen=settings] .gds-btn{min-width:0;flex:0 1 30%}.gds-screen[data-screen=settings] .gds-btn.gds-main{flex-basis:40%}.gds-screen h1{font-size:calc(var(--u)*3.4)}}',
  '.gds-screen h1,.gds-screen h2{margin:0;font-weight:800;line-height:.95;text-transform:uppercase;text-wrap:balance;max-width:18ch;overflow-wrap:anywhere}',
  '.gds-screen h1{font-size:calc(var(--u)*4)}.gds-screen h2{font-size:calc(var(--u)*2.7)}',
  '.gds-screen p{margin:0;font-size:max(14px,calc(var(--u)*1.05));color:#ebe8e1;max-width:46ch}',
  '.gds-screen small{font-size:max(14px,calc(var(--u)*.8));color:#cfd1d5;letter-spacing:.03em;max-width:60ch}',
  '.gds-bars{display:flex;width:calc(var(--u)*8);height:calc(var(--u)*.45);flex:none}.gds-bars i{flex:1}',
  '.gds-btn{appearance:none;-webkit-appearance:none;min-width:min(max(200px,calc(var(--u)*15)),86%);min-height:48px;padding:calc(var(--u)*.45) calc(var(--u)*1.2);font:700 max(14px,calc(var(--u)*1.1))/1.1 ' + FONT + ';letter-spacing:.08em;text-transform:uppercase;color:#f4f1ea;background:#1b1c1e;border:2px solid #555962;border-radius:0;cursor:pointer;flex:none}',
  '.gds-btn:hover{border-color:#f4f1ea}',
  '.gds-btn.gds-main{background:var(--acc);border-color:var(--acc);color:#141414}',
  '.gds-btn:focus-visible,.gds-pad .gds-btn:focus{outline:3px solid #fff;outline-offset:3px}',
  '.gds-pause{position:absolute;top:max(10px,env(safe-area-inset-top));right:max(10px,env(safe-area-inset-right));width:48px;height:48px;padding:0;border:2px solid rgba(255,255,255,.55);border-radius:0;background:rgba(12,13,16,.55);cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}',
  '.gds-pause i{display:block;width:6px;height:18px;background:#fff}',
  '.gds-pause:focus-visible{outline:3px solid #fff;outline-offset:2px}',
  '.gds-touch{position:absolute;inset:0;pointer-events:none}',
  '.gds-zone{position:absolute;left:0;bottom:0;width:50%;height:72%;pointer-events:auto}',
  '.gds-stick{position:absolute;width:124px;height:124px;margin:-62px 0 0 -62px;border:3px solid rgba(255,255,255,.55);border-radius:50%;background:rgba(0,0,0,.28);left:92px;top:calc(100% - 96px)}',
  '.gds-stick i{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px;border-radius:50%;background:rgba(255,255,255,.8)}',
  '.gds-tb{position:absolute;bottom:max(26px,env(safe-area-inset-bottom));width:88px;height:88px;border-radius:50%;border:3px solid rgba(255,255,255,.6);background:rgba(0,0,0,.3);color:#fff;font:700 15px/1 ' + FONT + ';letter-spacing:.06em;pointer-events:auto;padding:0}',
  '.gds-tb[data-b=jump]{right:max(22px,env(safe-area-inset-right))}.gds-tb[data-b=fire]{right:calc(max(22px,env(safe-area-inset-right)) + 104px);bottom:max(14px,env(safe-area-inset-bottom))}',
  '.gds-tb.on{background:rgba(255,255,255,.4)}',
  '.gds-tb[data-b=dash]{right:calc(max(22px,env(safe-area-inset-right)) + 52px);bottom:calc(max(26px,env(safe-area-inset-bottom)) + 100px);width:76px;height:76px}',
  '.gds-list{display:flex;flex-direction:column;gap:calc(var(--u)*.4);width:min(calc(var(--u)*26),92%);max-height:52%;overflow:auto;flex:none}',
  '.gds-list .gds-btn{display:flex;justify-content:space-between;gap:1em;text-align:left;width:100%;min-width:0}.gds-list .gds-btn[disabled]{opacity:.4;cursor:default}',
  '.gds-stars{font-size:calc(var(--u)*2.4);letter-spacing:.2em;color:var(--acc);line-height:1}'
].join('\n');

const BARS = ['#c8c8c8', '#c8c800', '#00c8c8', '#00c800', '#c800c8', '#c80000', '#0000c8'];
const GAME_HTML =
  '<canvas></canvas>' +
  '<div class="gds-touch" hidden><div class="gds-zone"><div class="gds-stick"><i></i></div></div>' +
  '<button class="gds-tb" data-b="dash" type="button" hidden>DASH</button><button class="gds-tb" data-b="fire" type="button" hidden>FIRE</button><button class="gds-tb" data-b="jump" type="button">JUMP</button></div>' +
  '<button class="gds-pause" type="button" aria-label="Pause" hidden><i></i><i></i></button>' +
  '<section class="gds-screen" data-screen="title" hidden><div class="gds-bars">' + BARS.map(b => '<i style="background:' + b + '"></i>').join('') + '</div>' +
  '<h1 data-t="name"></h1><p data-t="levels"></p>' +
  '<button class="gds-btn gds-main" data-act="play" type="button">Play</button><button class="gds-btn" data-act="levels" type="button">Levels</button><button class="gds-btn" data-act="settings" type="button">Settings</button><button class="gds-btn" data-act="full" type="button">Full screen</button>' +
  '<small data-t="keys"></small><small data-t="credits"></small></section>' +
  '<section class="gds-screen" data-screen="pause" hidden><h2>Paused</h2><p data-t="where"></p><small class="gds-padhint" hidden></small>' +
  '<button class="gds-btn gds-main" data-act="resume" type="button">Resume</button><button class="gds-btn" data-act="restart" type="button">Restart level</button><button class="gds-btn" data-act="settings" type="button">Settings</button><button class="gds-btn" data-act="quit" type="button"></button></section>' +
  '<section class="gds-screen" data-screen="settings" hidden><h2>Settings</h2>' +
  '<button class="gds-btn" data-set="sound" type="button"></button><button class="gds-btn" data-set="music" type="button"></button><button class="gds-btn" data-set="shake" type="button"></button><button class="gds-btn" data-set="quality" type="button"></button><button class="gds-btn" data-set="effects" type="button"></button><button class="gds-btn" data-set="difficulty" type="button"></button>' +
  '<small data-t="res"></small><button class="gds-btn gds-main" data-act="back" type="button">Back</button></section>' +
  '<section class="gds-screen" data-screen="levels" hidden><h2>Levels</h2><div class="gds-list"></div><button class="gds-btn gds-main" data-act="back" type="button">Back</button></section>' +
  '<section class="gds-screen" data-screen="done" hidden><h2>Level complete</h2><div class="gds-stars" data-t="stars"></div><p data-t="stats"></p><button class="gds-btn gds-main" data-act="next" type="button">Next level</button></section>' +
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
  let w = o.w, h = o.h;
  const q = Math.abs((((o.rot || 0) % 180) + 180) % 180 - 90) < 1;          // turned a quarter: swap the box
  if (q) { w = o.h; h = o.w; }
  let hw = w / 2, hh = h / 2, hoy = 0;
  if (role === 'player') { hw = w * 0.3; hh = h * 0.46; hoy = h * 0.04; }
  else if (role === 'enemy') { hw = w * 0.36; hh = h * 0.38; hoy = h * 0.12; }
  else if (role === 'hazard') {
    if (o.a === 'lv-saw' || o.a === 'mc-mine') { hw = w * 0.36; hh = h * 0.36; }
    else if (o.a === 'lv-lava') { hh = Math.max(4, h / 2 - 16); hoy = 16; }
    else if (o.a === 'mc-laser') { if (w >= h) hh = Math.max(4, h * 0.22); else hw = Math.max(4, w * 0.22); }
    else if (o.a === 'mc-pit') { hw = w * 0.3; hh = h * 0.3; }
    else if (q) { hw = w * 0.34; hh = Math.max(4, h / 2 - Math.min(16, h * 0.12)); }
    else { hw = Math.max(4, w / 2 - Math.min(16, w * 0.12)); hh = h * 0.34; hoy = h * 0.16; }
  } else if (role === 'coin' || role === 'life' || role === 'key' || role === 'powerup') { hw += 12; hh += 12; }
  else if (role === 'water') { hh = Math.max(4, h / 2 - 10); hoy = 10; }
  else if (role === 'switch' && o.a === 'mc-switch' && !q) { hh = h * 0.6; hoy = -h * 0.1; }
  return { hw: hw, hh: hh, hoy: hoy };
}

/* Movement feel, in world units (120 units = one tile, roughly one metre). */
const FEEL = { accel: 10800, stop: 13200, airControl: 0.65, timeUp: 0.36, fallBoost: 1.6, cutBoost: 2.4, maxFall: 2700, coyote: 0.09, buffer: 0.12 };
const STEP = 1 / 120;
const QUALITY = { auto: 0, 720: 1280, 1080: 1920, 1440: 2560, 2160: 3840 };
const QNAME = { auto: 'Auto', 720: '720p', 1080: '1080p', 1440: '1440p', 2160: '4K' };

function loadSettings() {
  const s = { sound: true, music: true, shake: true, quality: 'auto', effects: true, difficulty: 'normal' };
  try { const j = JSON.parse(localStorage.getItem('gds4k.settings') || 'null'); if (j) { for (const k of ['sound', 'music', 'shake', 'effects']) if (typeof j[k] === 'boolean') s[k] = j[k]; if (['relaxed', 'normal', 'hard'].indexOf(j.difficulty) >= 0) s.difficulty = j.difficulty; if (j.quality in QUALITY) s.quality = String(j.quality); } } catch (e) {}
  return s;
}
function saveSettings(s) { try { localStorage.setItem('gds4k.settings', JSON.stringify(s)); } catch (e) {} }

