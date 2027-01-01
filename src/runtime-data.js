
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
const MAXW = 240;                         // the longest level, in screens
function plain(src, max) {              // keep only simple values from loaded data
  const out = {};
  if (!src || typeof src !== 'object') return out;
  let n = 0;
  for (const k of Object.keys(src)) {
    const v = src[k];
    if (typeof v === 'number' && isFinite(v)) out[k] = v;
    else if (typeof v === 'boolean') out[k] = v;
    else if (typeof v === 'string') out[k] = v.slice(0, k === 'hs' || k === 'text' ? 6000 : k === 'talk' ? 24000 : k === 'says' ? 1600 : 300);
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
  if (o.text != null) r.text = String(o.text).slice(0, 2000);
  if (o.lock) r.lock = true;
  if (o.hid) r.hid = true;
  if (o.depth != null && +o.depth !== 1) r.depth = num(o.depth, 1, 0.2, 1.6);
  if (o.clear && r.depth) r.clear = true; if (typeof o.grp === 'string' && o.grp) r.grp = o.grp.slice(0, 24); if (typeof o.link === 'string' && o.link) r.link = o.link.slice(0, 24);
  if (o.rep > 0) r.rep = num(o.rep, 240, 16, 8000); if (o.glow > 0) { r.glow = num(o.glow, 0.5, 0, 1); if (HEX.test(o.gc)) r.gc = o.gc; } if (o.snow > 0) r.snow = num(o.snow, 0.4, 0, 1);
  const p = plain(o.p); if (Object.keys(p).length) r.p = p;
  if (o.m && typeof o.m === 'object' && o.m.type && o.m.type !== 'none') {
    r.m = { type: ['slide', 'circle', 'bob', 'spin', 'swing', 'pass'].indexOf(o.m.type) >= 0 ? o.m.type : 'slide', dx: num(o.m.dx, 0, -40000, 40000), dy: num(o.m.dy, 0, -40000, 40000), period: num(o.m.period, 3, 0.2, 120), spin: num(o.m.spin, 90, -2000, 2000) };
    if (o.m.ride) r.m.ride = true; if (o.m.wait > 0) r.m.wait = num(o.m.wait, 0, 0, 120); if (o.m.start > 0) r.m.start = num(o.m.start, 0, 0, 1);
  }
  return r;
}
/* A sheet of frames: w, h one frame, c how many across, b the body inside a frame, and for each state [first frame, how many, times round in a second]. */
function normSheet(f) {
  if (!f || typeof f !== 'object' || !Array.isArray(f.b) || f.b.length !== 4 || !Array.isArray(f.idle)) return null;
  const r = { w: Math.round(num(f.w, 64, 4, 2048)), h: Math.round(num(f.h, 64, 4, 2048)), c: Math.round(num(f.c, 1, 1, 64)), b: f.b.map(v => num(v, 0, 0, 2048)) }; if (r.b[2] - r.b[0] < 1 || r.b[3] - r.b[1] < 1) return null;
  for (const k of ['idle', 'walk', 'jump', 'fall', 'hit', 'act', 'on']) if (Array.isArray(f[k])) { r[k] = [Math.round(num(f[k][0], 0, 0, 4000)), Math.round(num(f[k][1], 1, 1, 200))]; if (f[k][2] > 0) r[k].push(num(f[k][2], 1, 0.05, 30)); }
  return r;
}
/* A 3D level sits in the same list. Its world, land, roads, objects and rules are in d3, in the 3D engine's own form. */
function norm3(s) {
  const o = { id: typeof s.id === 'string' && s.id ? s.id.slice(0, 24) : uid(), kind: '3d', name: String(s.name || 'Level').slice(0, 60), w: VW, h: VH, bg: 'night', bgTop: '#20232a', bgBottom: '#3a3f4a', gravity: true, music: 'none', mus: {}, amb: 'none', ambVol: 0.5, weather: 'none', dark: false, zoom: 1, timeLimit: 0, gravityMul: 1, scroll: 0, rules: {}, objects: [] };
  if (typeof s.pic === 'string' && /^data:image\/(jpeg|png|webp);base64,/.test(s.pic) && s.pic.length < 60000) o.pic = s.pic;
  if (s.d3 && typeof s.d3 === 'object') o.d3 = s.d3; o.filter = normFilter(s.filter); o.style = normStyle(s.style); if (WEATHER[s.weather]) o.weather = s.weather; o.wx = normWx(s.wx);
  return o;
}
/* A level built in parts remembers them, so one part can be made again later. */
function normMade(m) {
  if (!m || typeof m !== 'object' || !Array.isArray(m.secs)) return undefined; const o = { v: 1 };
  for (const k of ['theme', 'diff', 'curve', 'story', 'own']) o[k] = typeof m[k] === 'string' ? m[k].slice(0, 300) : ''; o.seed = Math.round(num(m.seed, 1, 0, 1e9)); o.far = num(m.far, 4.5, 1, 20); o.top = num(m.top, 3.2, 1, 12);
  o.secs = m.secs.slice(0, 80).map(q => ({ k: String(q.k || 'rest').slice(0, 16), d: num(q.d, 3, 1, 10), seed: Math.round(num(q.seed, 1, 0, 1e9)), cp: q.cp ? 1 : 0, ch: Math.round(num(q.ch, 0, 0, 11)), x0: num(q.x0, 0, 0, 1e5), x1: num(q.x1, 1, 0, 1e5), r0: num(q.r0, 15, 0, 200), r1: num(q.r1, 15, 0, 200), ids: (Array.isArray(q.ids) ? q.ids : []).slice(0, 600).filter(i => typeof i === 'string').map(i => i.slice(0, 24)) })); return o;
}
function normProject(p) {
  p = p && typeof p === 'object' ? p : {};
  const out = {
    format: 2, app: '4K Game Dev Studio',
    id: typeof p.id === 'string' && /^[\w-]{1,40}$/.test(p.id) ? p.id : 'g' + uid() + uid(),
    name: String(p.name || 'Untitled game').slice(0, 80),
    credits: String(p.credits == null ? CREDIT : p.credits).slice(0, 160),
    accent: HEX.test(p.accent) ? p.accent : '#f2b233',
    lives: Math.round(num(p.lives, 3, 1, 9)), mode: typeof p.mode === 'string' && /^[a-z0-9]{1,20}$/.test(p.mode) ? p.mode : '',
    assets: {}, scenes: [], stamps: [], audio: normAudio(p.audio), langs: normLangs(p.langs)
  };
  if (p.assets && typeof p.assets === 'object') {
    for (const k of Object.keys(p.assets).slice(0, 600)) {
      const a = p.assets[k];
      if (a && typeof a.src === 'string' && IMG_SRC.test(a.src) && /^[a-z0-9]{1,24}$/i.test(k)) out.assets[k] = { id: k, name: String(a.name || 'Picture').slice(0, 60), src: a.src, w: num(a.w, 240, 1, 8192), h: num(a.h, 240, 1, 8192) };
      if (out.assets[k] && ROLES[a.role]) out.assets[k].role = a.role; if (out.assets[k] && a.dw > 0 && a.dh > 0) { out.assets[k].dw = num(a.dw, 240, 8, 4000); out.assets[k].dh = num(a.dh, 240, 8, 4000); } if (out.assets[k] && typeof a.of3 === 'string') out.assets[k].of3 = a.of3.slice(0, 40); if (out.assets[k]) { const f = normSheet(a.fr); if (f) out.assets[k].fr = f; if (typeof a.toy === 'string') out.assets[k].toy = a.toy.slice(0, 60); if (Array.isArray(a.gr) && a.gr.length === 3) out.assets[k].gr = [Math.round(num(a.gr[0], 64, 1, 4096)), num(a.gr[1], 0, 0, 2048), num(a.gr[2], 1, 0.05, 20)]; }
    }
  }
  LASTP.p = out; normStory(p, out);
  const scenes = Array.isArray(p.scenes) ? p.scenes.slice(0, 120) : [];
  for (const s of scenes) {
    if (!s || typeof s !== 'object') continue;
    if (s.kind === '3d') { out.scenes.push(norm3(s)); continue; }
    out.scenes.push({
      id: typeof s.id === 'string' && s.id ? s.id.slice(0, 24) : uid(),
      name: String(s.name || 'Level').slice(0, 60),
      w: Math.round(num(s.w, VW, VW, VW * MAXW)), h: Math.round(num(s.h, VH, VH, VH * 12)),
      bg: BG_BY_ID[s.bg] ? s.bg : 'day',
      bgTop: HEX.test(s.bgTop) ? s.bgTop : '#20232a', bgBottom: HEX.test(s.bgBottom) ? s.bgBottom : '#3a3f4a',
      gravity: s.gravity !== false,
      music: typeof s.music === 'string' && (SONGS[s.music] || /^(song|clip):[a-z0-9_]+$/i.test(s.music)) ? s.music : 'none', mus: plain(s.mus), amb: AMB[s.amb] ? s.amb : 'none', ambVol: num(s.ambVol, 0.5, 0, 1.5),
      weather: WEATHER[s.weather] ? s.weather : 'none', wx: normWx(s.wx), dark: !!s.dark, zoom: num(s.zoom, 1, 0.25, 4),
      timeLimit: Math.round(num(s.timeLimit, 0, 0, 3600)), gravityMul: num(s.gravityMul, 1, 0.2, 3), scroll: Math.round(num(s.scroll, 0, 0, 2000)), rules: plain(s.rules), cam: plain(s.cam), filter: normFilter(s.filter), style: normStyle(s.style), layers: normLayers(s.layers, out.assets), light: LIGHTING[s.light] ? s.light : 'none', intro: String(s.intro || '').slice(0, 1200), doneText: String(s.doneText || '').slice(0, 600), made: normMade(s.made),
      objects: (Array.isArray(s.objects) ? s.objects.slice(0, 16000) : []).map(o => normObject(o, out.assets))
    }); joinUp(out.scenes[out.scenes.length - 1].objects);
  }
  if (p.d3 && typeof p.d3 === 'object') out.d3 = p.d3;      // what the 3D levels share: their settings, models, songs
  if (Array.isArray(p.stamps)) for (const st of p.stamps.slice(0, 60)) if (st && Array.isArray(st.objects) && st.objects.length) out.stamps.push({ id: typeof st.id === 'string' ? st.id.slice(0, 24) : uid(), name: String(st.name || 'Stamp').slice(0, 40), objects: st.objects.slice(0, 400).map(o => normObject(o, out.assets)) });
  if (!out.scenes.length) out.scenes.push({ id: uid(), name: 'Level 1', w: VW, h: VH, bg: 'day', bgTop: '#20232a', bgBottom: '#3a3f4a', gravity: true, music: 'none', weather: 'none', dark: false, zoom: 1, timeLimit: 0, gravityMul: 1, scroll: 0, objects: [] });
  return out;
}

/* =====================================================================
   SOUND: every effect and tune is made with the Web Audio API, no files.
   ===================================================================== */
const WEATHER = { none: 'Clear' };                     // filled in runtime-data5.js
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

/* =====================================================================
   GAME SHELL CSS and markup (menus, pause, touch controls).
   ===================================================================== */
const GAME_CSS = [
  '.gds-game{position:absolute;inset:0;overflow:hidden;background:#000;color:#f4f1ea;font-family:' + FONT + ';container-type:size;--acc:#f2b233;--u:clamp(11px,min(2.3cqh,1.6cqw),34px);user-select:none;-webkit-user-select:none;touch-action:none;outline:none}',
  '.gds-game>canvas{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:block}',
  '.gds-game [hidden]{display:none!important}',
  '.gds-3d{position:absolute;inset:0;display:none;background:#0e1114;touch-action:none;--game-font:' + FONT + '}.gds-is3 .gds-3d{display:block}.gds-is3>canvas,.gds-is3 .gds-touch{display:none!important}.gds-3d>canvas{position:absolute!important;inset:0;left:0!important;top:0!important;transform:none!important;width:100%!important;height:100%!important;display:block;touch-action:none;outline:none}.gds-3d>p{position:absolute;inset:0;display:grid;place-items:center;text-align:center;padding:24px;margin:0;font-size:20px}.gds-game:not(.gds-live) .gx{visibility:hidden}.gds-is3 .gx .tr{top:66px}',
  '.gds-screen{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*.55);padding:calc(var(--u)*1.2);background:rgba(12,13,16,.82);text-align:center;overflow:auto}',
  '.gds-map{padding:0!important;background:#0c0d10!important}.gds-map>canvas{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.gds-nodes{position:absolute;inset:0}.gds-node{position:absolute;transform:translate(-50%,-50%);width:calc(var(--u)*2.9);height:calc(var(--u)*2.9);border-radius:50%;border:4px solid #17181a;background:var(--acc);color:#17181a;font:800 calc(var(--u)*1.15)/1 inherit;cursor:pointer;padding:0;box-shadow:0 5px 0 rgba(0,0,0,.45)}.gds-node:disabled{background:#6b7078;color:#2a2c31;cursor:default}.gds-node:focus-visible,.gds-node:focus{outline:5px solid #fff;outline-offset:3px}.gds-node i{position:absolute;left:50%;top:108%;transform:translateX(-50%);font-style:normal;font-size:.72em;color:#ffe08a;text-shadow:0 2px 3px #000;white-space:nowrap}.gds-node.won{background:#57c27a}.gds-mapbar{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:1em;padding:calc(var(--u)*.6) var(--u);background:rgba(12,13,16,.86);text-align:left}.gds-mapbar b{font-size:calc(var(--u)*1.4)}.gds-mapbar span{flex:1;color:#cfcdc7}.gds-mapbar .gds-btn{width:auto;min-width:0}.gds-quests{text-align:left;width:min(92%,30em);display:grid;gap:.35em;max-height:30%;overflow:auto}.gds-quests div{padding:.45em .7em;background:rgba(255,255,255,.07);border-left:4px solid var(--acc)}.gds-quests .ok{border-color:#57c27a;opacity:.75}.gds-achs .gds-btn,.gds-times .gds-btn{cursor:default}.gds-achs .gds-btn[data-got="0"]{opacity:.5}',
  '.gds-talk{position:absolute;left:50%;bottom:4%;transform:translateX(-50%);width:min(92%,1000px);display:flex;gap:calc(var(--u)*.9);align-items:flex-end;padding:calc(var(--u)*.9);background:rgba(12,13,16,.93);border-top:5px solid var(--acc);z-index:4;font-size:calc(var(--u)*1.15*var(--ts,1));line-height:1.35;text-align:left;max-height:70%;overflow:auto}.gds-talk canvas{flex:none;width:calc(var(--u)*7);height:calc(var(--u)*7);background:rgba(255,255,255,.07)}.gds-talk.me{flex-direction:row-reverse}.gds-talk>div{flex:1;min-width:0}.gds-talk b{color:var(--acc);font-weight:800}.gds-talk p{margin:.15em 0 .5em;min-height:2.7em;overflow-wrap:break-word}.gds-say{display:flex;flex-wrap:wrap;gap:8px;min-height:2.4em}.gds-say .gds-btn{width:auto;min-width:0;font-size:.92em;padding:.5em .9em}.gds-next{margin-left:auto;background:none;border:2px solid var(--acc);color:#fff;font:inherit;font-weight:700;padding:.35em 1em;cursor:pointer}.gds-next:focus-visible,.gds-next:focus{outline:3px solid #fff}.gds-story{max-width:36em;margin:0 auto;line-height:1.45;white-space:pre-line;font-size:calc(var(--u)*1.05)}',
  '.gds-talk.st{background:none;border:0;overflow:visible;max-height:none;color:var(--tk);font-family:var(--tf);padding:calc(var(--u)*1.3) calc(var(--u)*1.6)}.gds-talk.st b,.gds-talk.st .gds-next{color:var(--tk)}.gds-talk.st .gds-next{border-color:currentColor}.gds-talk>canvas.bg{position:absolute;inset:-30px;width:calc(100% + 60px);height:calc(100% + 60px);background:none;z-index:-1;pointer-events:none}' +
  '.gds-screen[data-screen=title]{background:linear-gradient(rgba(12,13,16,.68),rgba(12,13,16,.9))}',
  '.gds-screen{justify-content:safe center}',
  /* short, wide screens (a phone on its side): buttons sit side by side so nothing runs off the top or bottom */
  '@container (max-height:520px) and (min-width:560px){.gds-screen[data-screen=title],.gds-screen[data-screen=settings],.gds-screen[data-screen=comfort]{flex-direction:row;flex-wrap:wrap;align-content:safe center;justify-content:center}' +
  '.gds-screen[data-screen=title]>:not(.gds-btn),.gds-screen[data-screen=settings]>:not(.gds-btn),.gds-screen[data-screen=comfort]>:not(.gds-btn){flex:0 0 100%;max-width:none}.gds-screen[data-screen=title]>.gds-bars{flex:none}' +
  '.gds-screen[data-screen=title] .gds-btn{min-width:0;flex:0 1 22%}.gds-screen[data-screen=settings] .gds-btn,.gds-screen[data-screen=comfort] .gds-btn{min-width:0;flex:0 1 30%}.gds-screen[data-screen=settings] .gds-btn.gds-main,.gds-screen[data-screen=comfort] .gds-btn.gds-main{flex-basis:40%}.gds-screen h1{font-size:calc(var(--u)*3.4)}}',
  '.gds-screen.own{isolation:isolate}.gds-screen.own>canvas.sbg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;z-index:-1;pointer-events:none}.gds-screen.own p,.gds-screen.own small{color:var(--tc)}.gds-screen.pl-left{align-items:flex-start;text-align:left;padding-left:6%}.gds-screen.pl-right{align-items:flex-end;text-align:right;padding-right:6%}.gds-screen.pl-low{justify-content:safe flex-end;padding-bottom:4%}' +
  '.gds-btn.bb{position:relative;z-index:0;background:none!important;border-color:transparent!important;color:var(--bk)!important;font-family:var(--bf);letter-spacing:.02em}.gds-btn.bb.bn{text-transform:none}.gds-btn.bb>canvas{position:absolute;inset:-20px;width:calc(100% + 40px);height:calc(100% + 40px);z-index:-1;pointer-events:none}.gds-btn.bb.gds-main{transform:scale(1.07)}.gds-btn.bb:hover>canvas,.gds-btn.bb:focus>canvas{filter:brightness(1.1) saturate(1.1)}',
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
  '.gds-tb[data-b=next]{right:calc(max(22px,env(safe-area-inset-right)) + 138px);bottom:calc(max(26px,env(safe-area-inset-bottom)) + 92px);width:60px;height:60px;font-size:13px}',
  '.gds-tb[data-b=dash]{right:calc(max(22px,env(safe-area-inset-right)) + 52px);bottom:calc(max(26px,env(safe-area-inset-bottom)) + 100px);width:76px;height:76px}',
  '.gds-list{display:flex;flex-direction:column;gap:calc(var(--u)*.4);width:min(calc(var(--u)*26),92%);max-height:52%;overflow:auto;flex:none}',
  '.gds-list .gds-btn{display:flex;justify-content:space-between;gap:1em;text-align:left;width:100%;min-width:0}.gds-list .gds-btn[disabled]{opacity:.4;cursor:default}',
  '.gds-stars{font-size:calc(var(--u)*2.4);letter-spacing:.2em;color:var(--acc);line-height:1}'
].join('\n');

const BARS = ['#c8c8c8', '#c8c800', '#00c8c8', '#00c800', '#c800c8', '#c80000', '#0000c8'];
const GAME_HTML =
  '<canvas></canvas>' +
  '<div class="gds-touch" hidden><div class="gds-zone"><div class="gds-stick"><i></i></div></div>' +
  '<button class="gds-tb" data-b="next" type="button" hidden>NEXT</button><button class="gds-tb" data-b="dash" type="button" hidden>DASH</button><button class="gds-tb" data-b="fire" type="button" hidden>FIRE</button><button class="gds-tb" data-b="jump" type="button">JUMP</button></div>' +
  '<button class="gds-pause" type="button" aria-label="Pause" hidden><i></i><i></i></button>' +
  '<section class="gds-talk" aria-live="polite" hidden><canvas width="220" height="220"></canvas><div><b></b><p></p><div class="gds-say"></div></div></section>' +
  '<section class="gds-screen" data-screen="title" hidden><div class="gds-bars">' + BARS.map(b => '<i style="background:' + b + '"></i>').join('') + '</div>' +
  '<h1 data-t="name"></h1><p data-t="story" class="gds-story" hidden></p><p data-t="levels"></p>' +
  '<button class="gds-btn gds-main" data-act="play" type="button">Play</button><button class="gds-btn" data-act="two" type="button" hidden>Two players</button><button class="gds-btn" data-act="levels" type="button">Levels</button><button class="gds-btn" data-act="achs" type="button" hidden></button><button class="gds-btn" data-act="times" type="button" hidden>Best times</button><button class="gds-btn" data-act="settings" type="button">Settings</button><button class="gds-btn" data-act="full" type="button">Full screen</button>' +
  '<small data-t="keys"></small><small data-t="credits"></small></section>' +
  '<section class="gds-screen" data-screen="pause" hidden><h2>Paused</h2><p data-t="where"></p><small class="gds-padhint" hidden></small><div class="gds-quests" hidden></div>' +
  '<button class="gds-btn gds-main" data-act="resume" type="button">Resume</button><button class="gds-btn" data-act="restart" type="button">Restart level</button><button class="gds-btn" data-act="zoom" type="button" hidden></button><button class="gds-btn" data-act="settings" type="button">Settings</button><button class="gds-btn" data-act="quit" type="button"></button></section>' +
  '<section class="gds-screen" data-screen="settings" hidden><h2>Settings</h2>' +
  '<button class="gds-btn" data-set="sound" type="button"></button><button class="gds-btn" data-set="music" type="button"></button><button class="gds-btn" data-set="quality" type="button"></button><button class="gds-btn" data-set="effects" type="button"></button><button class="gds-btn" data-set="difficulty" type="button"></button><button class="gds-btn" data-set="lang" type="button" hidden></button><button class="gds-btn" data-act="comfort"type="button">Comfort and keys</button>' +
  '<small data-t="res"></small><button class="gds-btn gds-main" data-act="back" type="button">Back</button></section>' +
  '<section class="gds-screen" data-screen="comfort" hidden><h2>Comfort and keys</h2>' +
  '<button class="gds-btn" data-set="size" type="button"></button><button class="gds-btn" data-set="sight" type="button"></button><button class="gds-btn" data-set="contrast" type="button"></button><button class="gds-btn" data-set="shake" type="button"></button><button class="gds-btn" data-act="keys" type="button">Change the keys</button>' +
  '<button class="gds-btn gds-main" data-act="back" type="button">Back</button></section>' +
  '<section class="gds-screen" data-screen="keys" hidden><h2>Keys</h2><p data-t="keysay"></p><div class="gds-list gds-keys"></div><button class="gds-btn" data-act="keysback" type="button">Back to the first keys</button><button class="gds-btn gds-main" data-act="back" type="button">Back</button></section>' +
  '<section class="gds-screen" data-screen="levels" hidden><h2>Levels</h2><div class="gds-list"></div><button class="gds-btn gds-main" data-act="back" type="button">Back</button></section>' +
  '<section class="gds-screen gds-map" data-screen="map" hidden><canvas width="1920" height="1080"></canvas><div class="gds-nodes"></div><div class="gds-mapbar"><b data-t="mapname"></b><span data-t="mapinfo"></span><button class="gds-btn" data-act="title" type="button">Title screen</button></div></section>' +
  '<section class="gds-screen" data-screen="achs" hidden><h2>Achievements</h2><div class="gds-list gds-achs"></div><button class="gds-btn gds-main" data-act="back" type="button">Back</button></section>' +
  '<section class="gds-screen" data-screen="times" hidden><h2>Best times</h2><p data-t="timehead"></p><div class="gds-list gds-times"></div><button class="gds-btn gds-main" data-act="back" type="button">Back</button></section>' +
  '<section class="gds-screen" data-screen="done" hidden><h2>Level complete</h2><div class="gds-stars" data-t="stars"></div><p data-t="donetext" class="gds-story" hidden></p><p data-t="stats"></p><p data-t="record" hidden></p><button class="gds-btn gds-main" data-act="next" type="button">Next level</button></section>' +
  '<section class="gds-screen" data-screen="won" hidden><div class="gds-bars">' + BARS.map(b => '<i style="background:' + b + '"></i>').join('') + '</div><h1 data-t="endtitle">You win</h1><p data-t="endtext" class="gds-story" hidden></p><p data-t="stats"></p>' +
  '<button class="gds-btn gds-main" data-act="again" type="button">Play again</button><button class="gds-btn" data-act="quit" type="button"></button><small data-t="credits"></small></section>' +
  '<section class="gds-screen" data-screen="over" hidden><h2>Game over</h2><p data-t="stats"></p>' +
  '<button class="gds-btn gds-main" data-act="retry" type="button">Try again</button><button class="gds-btn" data-act="quit" type="button"></button></section>';

function injectCSS() {
  if (document.getElementById('gds-game-css')) return;
  const st = document.createElement('style'); st.id = 'gds-game-css'; st.textContent = GAME_CSS + FILTER_CSS + WX_CSS;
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
  const D9 = CAT_BY_ID[o.a], P = D9 && D9.role === role && D9.p && (D9.p.sw || D9.p.sh || D9.p.sy) ? Object.assign({}, D9.p, o.p) : o.p || {}; if (P.sw > 0) hw = w / 2 * num(P.sw, 100, 5, 200) / 100; if (P.sh > 0) hh = h / 2 * num(P.sh, 100, 2, 200) / 100; if (P.sy) hoy += h * num(P.sy, 0, -100, 100) / 100;      // the creator's own solid area
  return { hw: hw, hh: hh, hoy: hoy };
}

/* Movement feel, in world units (120 units = one tile, roughly one metre). */
const FEEL = { accel: 10800, stop: 13200, airControl: 0.65, timeUp: 0.36, fallBoost: 1.6, cutBoost: 2.4, maxFall: 2700, coyote: 0.09, buffer: 0.12 };
const STEP = 1 / 120;
const QUALITY = { auto: 0, 720: 1280, 1080: 1920, 1440: 2560, 2160: 3840 };
const QNAME = { auto: 'Auto', 720: '720p', 1080: '1080p', 1440: '1440p', 2160: '4K' };

function loadSettings() {
  const s = { sound: true, music: true, shake: true, quality: 'auto', effects: true, difficulty: 'normal', size: 'normal', sight: 'none', contrast: false, lang: '', keys: {} };
  try { const j = JSON.parse(localStorage.getItem('gds4k.settings') || 'null'); if (j) { for (const k of ['sound', 'music', 'shake', 'effects', 'contrast']) if (typeof j[k] === 'boolean') s[k] = j[k]; if (['relaxed', 'normal', 'hard'].indexOf(j.difficulty) >= 0) s.difficulty = j.difficulty; if (['small', 'normal', 'large', 'huge'].indexOf(j.size) >= 0) s.size = j.size; if (j.quality in QUALITY) s.quality = String(j.quality); if (SIGHTS[j.sight]) s.sight = j.sight; if (LANGS[j.lang]) s.lang = j.lang; if (j.keys && typeof j.keys === 'object') for (const q of KEYACTS) if (typeof j.keys[q[0]] === 'string' && /^[A-Za-z0-9]{1,24}$/.test(j.keys[q[0]])) s.keys[q[0]] = j.keys[q[0]]; } } catch (e) {}
  return s;
}
function saveSettings(s) { try { localStorage.setItem('gds4k.settings', JSON.stringify(s)); } catch (e) {} }

