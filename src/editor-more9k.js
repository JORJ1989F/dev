/* =====================================================================
   WEATHER IN THE EDITOR: the chooser with every effect moving, the sliders, and the preview over the 2D stage and the 3D view.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
let showWx = true, wxSound = true; const calm9 = matchMedia('(prefers-reduced-motion: reduce)');
const wxOn = s => showWx && s && s.weather && s.weather !== 'none' && !!G.WX[s.weather];
function setWeather(id, all) {
  for (const s of all ? project.scenes : [S()]) {
    const was = G.WX[s.weather], now = G.WX[id]; s.weather = now ? id : 'none';
    if (!is3d(s) && (s.amb === 'none' || !s.amb || (was && was.amb === s.amb))) s.amb = now && wxSound && now.amb ? now.amb : 'none';
    if (all) s.wx = copyOf(S().wx || null);
  }
  commit(); redraw(); queueSave();
}
/* the sliders: amount, speed, wind, size, strength, comes and goes */
function weatherSliders(done) {
  const box = h('div', { class: 'wxs' }); let wait = 0;
  const push = function (k, v, end) { const s = S(), o = Object.assign({}, s.wx || {}); o[k] = v; s.wx = G.normWx(o); clearTimeout(wait); if (end) { commit(); queueSave(); if (done) done(); } else wait = setTimeout(redraw, 20); };
  for (const k in G.WXO) { const q = G.WXO[k], v = (S().wx || {})[k], show = v => k === 'cyc' ? (v > 0 ? v + ' s' : 'off') : k === 'w' ? (v === 0 ? '0' : (v < 0 ? '← ' : '→ ') + Math.abs(v)) : String(v), out = h('b', { text: show(v == null ? q[3] : v) }); box.appendChild(h('label', { class: 'fsl' }, h('span', { text: q[0] }), h('input', { type: 'range', id: 'wx-' + k, min: q[1], max: q[2], step: q[4], value: v == null ? q[3] : v, 'aria-label': 'Weather: ' + q[0], oninput: function () { out.textContent = show(+this.value); push(k, +this.value); }, onchange: function () { push(k, +this.value, true); } }), out)); }
  return box;
}
function weatherBox(three) {
  const s = S(), cur = s.weather || 'none', sel9 = h('select', { id: 'lv-weather', 'aria-label': 'Weather', onchange: function () { setWeather(this.value); again(); } }, h('option', { value: 'none', text: 'Clear' })), again = () => { if (three) ed3.drawLeft(); else refreshLevels(); };
  G.WXG.forEach(function (g, i) { const og = h('optgroup', { label: g }); for (const k in G.WX) if (G.WX[k].g === i) og.appendChild(h('option', { value: k, text: G.WX[k].n })); sel9.appendChild(og); }); sel9.value = cur;
  return h('div', { class: 'wxbox' }, h('div', { class: 'row', style: 'gap:4px' }, sel9, h('button', { class: 'wide', type: 'button', id: 'wxAll', style: 'flex:0 0 76px', text: 'See all', title: 'Every weather effect, moving', onclick: () => weatherDialog(again) })),
    cur === 'none' ? null : weatherSliders(), cur === 'none' ? null : h('div', { class: three ? 'btns' : 'row' }, h('button', { class: three ? '' : 'wide', type: 'button', text: 'Use on every level', onclick: function () { setWeather(S().weather, true); toast(G.WX[S().weather].n + ' is on all ' + project.scenes.length + ' levels'); } })));
}
/* every effect in one window, all of them moving */
function weatherDialog(done) {
  let group = -1, find = '', timer = 0; const base = filterBase(), grid9 = h('div', { class: 'wxgrid' }), chips = h('div', { class: 'chips' }), side = h('div', { class: 'wxside' }), search = h('input', { type: 'search', id: 'wxFind', placeholder: 'Search the weather', 'aria-label': 'Search the weather', oninput: function () { find = this.value.trim().toLowerCase(); list(); } }), seen = new Set();
  const eye = new IntersectionObserver(function (L) { for (const e of L) if (e.isIntersecting) seen.add(e.target); else seen.delete(e.target); }, { root: null, rootMargin: '40px' });
  const paint = function (b, t) { const c = b.firstChild.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.drawImage(base, 0, 0, 144, 81); if (b.dataset.w === 'none') return; c.fillStyle = 'rgba(16,20,34,.28)'; c.fillRect(0, 0, 144, 81); c.scale(144 / VW, 144 / VW); G.drawWeather(c, b.dataset.w, t, 0, 0, { n: 0.42, z: G.WX[b.dataset.w].L.some(l => l.k === 'soft' || l.k === 'funnel') ? 1.2 : 2.3, s: 1 }); };
  const mark = function () { for (const b of grid9.children) if (b.dataset.w) b.setAttribute('aria-pressed', String((S().weather || 'none') === b.dataset.w)); side.textContent = ''; const W = G.WX[S().weather]; side.append(h('h3', { text: W ? W.n : 'Clear' }), h('p', { class: 'note', text: W ? 'It runs on the level behind this window. Change it here, or later under ' + (is3d(S()) ? 'World' : 'Levels') + ', Weather.' : 'Pick an effect to put it on this level.' })); if (W) side.append(weatherSliders()); if (!is3d(S())) side.append(checkIn('wx-snd', 'Play its sound too', wxSound, function (v) { wxSound = v; setWeather(S().weather); })); if (W) side.append(h('button', { class: 'wide', type: 'button', text: 'Use on every level', onclick: function () { setWeather(S().weather, true); toast(W.n + ' is on all ' + project.scenes.length + ' levels'); } }), h('button', { class: 'wide', type: 'button', text: 'Back to normal settings', onclick: function () { S().wx = null; commit(); redraw(); mark(); } })); };
  const list = function () { eye.disconnect(); seen.clear(); grid9.textContent = ''; for (const k of ['none'].concat(Object.keys(G.WX))) { const W = G.WX[k], n = W ? W.n : 'Clear'; if (group >= 0 && W && W.g !== group) continue; if (find && (n + ' ' + (W ? G.WXG[W.g] : '')).toLowerCase().indexOf(find) < 0) continue; const b = h('button', { type: 'button', class: 'ftile', 'data-w': k, onclick: function () { setWeather(k); mark(); } }, h('canvas', { width: 144, height: 81 }), h('span', { text: n })); grid9.appendChild(b); paint(b, 3.2); eye.observe(b); } if (!grid9.children.length) grid9.appendChild(h('p', { class: 'note', text: 'Nothing has that name.' })); mark(); };
  [['All', -1]].concat(G.WXG.map((g, i) => [g, i])).forEach(q => chips.appendChild(h('button', { type: 'button', class: 'chip', 'aria-pressed': String(q[1] === group), text: q[0], onclick: function () { group = q[1]; for (const b of chips.children) b.setAttribute('aria-pressed', String(b === this)); list(); } })));
  dialog('Weather: ' + Object.keys(G.WX).length + ' effects', [h('div', { class: 'wxtop' }, search, chips), h('div', { class: 'wxwin' }, grid9, side)], [['Done', function () { clearInterval(timer); eye.disconnect(); if (done) done(); }, 'primary']]); $('dlg').classList.add('big'); list();
  let turn = 0; timer = setInterval(function () { if (!grid9.isConnected || $('veil').hidden) { clearInterval(timer); eye.disconnect(); return; } if (calm9.matches || document.hidden) return; const A = [...seen]; if (!A.length) return; const t = performance.now() / 1000 + 3, q = Math.min(A.length, 14); for (let i = 0; i < q; i++) paint(A[(turn + i) % A.length], t); turn = (turn + q) % A.length; }, 50);
}
/* ---------- the preview while building ---------- */
const wxCv = h('canvas', { id: 'wxStage', 'aria-hidden': 'true' }); stage.after(wxCv); let wx3d = null, wxAt = 0;
const wxNow = () => calm9.matches ? 3.2 : performance.now() / 1000;
function wxStage(c, s, part) { const q = startCam(), z = s.zoom || 1; c.save(); c.translate(q.x, q.y); c.scale(1 / z, 1 / z); c.beginPath(); c.rect(0, 0, VW, VH); c.clip(); G.drawWeather(c, s.weather, wxNow(), q.x, q.y, s.wx, part); c.restore(); }
function wxBack(c, s) { if (wxOn(s) && G.WX[s.weather].L.some(l => l.back)) wxStage(c, s, 'back'); }
function wxTick() {
  requestAnimationFrame(wxTick); const now = performance.now(); if (now - wxAt < 40 || document.hidden) return; wxAt = now; const s = project && S(), on = wxOn(s) && !game;
  if (in3d() && !game) { wxCv.hidden = true; if (on && ed3 && ed3.world && cur3) { if (!wx3d) wx3d = G.weather3($('view3'), ed3.world); wx3d.draw(s.weather, s.wx, wxNow(), $('c3').style.filter); if (ed3.wake) ed3.wake(); } else if (wx3d) wx3d.hide(); return; }
  if (wx3d) wx3d.hide(); wxCv.hidden = !on; if (!on) return; if (wxCv.width !== stage.width || wxCv.height !== stage.height) { wxCv.width = stage.width; wxCv.height = stage.height; }
  const c = wxCv.getContext('2d'), k = (window.devicePixelRatio || 1) * view.z; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, wxCv.width, wxCv.height); c.setTransform(k, 0, 0, k, -view.x * k, -view.y * k); wxStage(c, s, 'front'); if (G.WX[s.weather].L.some(l => l.back) && !calm9.matches && Math.floor(now / 100) !== wxTick.b) { wxTick.b = Math.floor(now / 100); redraw(); }
}
requestAnimationFrame(wxTick);
{ const lv0 = refreshLevels; refreshLevels = function () { lv0(); if (is3d(S())) return; const p = $('pane-levels'), f = [...p.querySelectorAll('.sec h3')].find(q => q.textContent === 'Filter'); p.insertBefore(sec('Weather', weatherBox()), f ? f.closest('.sec') : p.lastElementChild); }; }
Object.assign(SHELL3, { weatherBox: () => weatherBox(true) });
OPT9.weather = ['Show the weather while building', () => showWx, v => { showWx = v; redraw(); }];
MENUS.View = (old => () => { const L = old(); L.splice(L.length - 2, 0, flip9('weather')); return L; })(MENUS.View);
MENUS.Level = (old => () => { const L = old(), W = G.WX[S().weather], again = () => { if (in3d()) ed3.drawLeft(); else refreshAll(); }; L.splice(3, 0, ['Weather', () => {}, W ? W.n : '', { sub: () => [['See all ' + Object.keys(G.WX).length + '…', () => weatherDialog(again)], ['Clear', () => { setWeather('none'); again(); }, '', { on: !W }], null].concat(G.WXG.map((g, i) => [g, () => { weatherDialog(again); const b = [...document.querySelectorAll('.wxtop .chip')].find(q => q.textContent === g); if (b) b.click(); }, String(Object.keys(G.WX).filter(k => G.WX[k].g === i).length)])) }]); return L; })(MENUS.Level);
