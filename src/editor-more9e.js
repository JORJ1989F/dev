
/* =====================================================================
   PART 9e: camera placement, the screen strip, easier scrolling and the big Library
   ===================================================================== */
const SHOTS = [['room', 'Stays inside this frame'], ['follow', 'Follows, with this zoom'], ['still', 'Holds still on the middle'], ['shift', 'Follows, but looks aside'], ['look', 'Leans toward this point'], ['wall', 'Never looks past this line'], ['start', 'Opening shot, then glides to the hero']];
FIELDS.camera = [
  { k: 'shot', l: 'Camera', t: 'sel', rer: 1, o: SHOTS },
  { k: 'fit', l: 'Zoom to fit this frame', t: 'check', rer: 1, when: P => ['room', 'still', 'follow', 'shift'].indexOf(P.shot || 'room') >= 0 },
  { k: 'zoom', l: 'Zoom', min: 0, max: 2.5, step: 0.05, u: '×, 0 = as the level', when: P => ['look', 'wall'].indexOf(P.shot) < 0 && !P.fit },
  { k: 'speed', l: 'Moves', min: 0, max: 6, step: 0.1, u: '× speed, 0 = normal', when: P => ['room', 'still', 'follow', 'shift'].indexOf(P.shot || 'room') >= 0 },
  { k: 'dx', l: 'Looks across', min: -30, max: 30, step: 0.5, u: 'tiles', when: P => P.shot === 'shift' }, { k: 'dy', l: 'Looks down', min: -20, max: 20, step: 0.5, u: 'tiles', when: P => P.shot === 'shift' },
  { k: 'radius', l: 'Reach', min: 1, max: 60, step: 0.5, u: 'tiles', when: P => P.shot === 'look' }, { k: 'pull', l: 'Pull', min: 0.05, max: 1, step: 0.05, u: '1 = looks right at it', when: P => P.shot === 'look' },
  { k: 'hold', l: 'Holds for', min: 0, max: 20, step: 0.1, u: 'seconds', when: P => P.shot === 'start' }, { k: 'glide', l: 'Glides for', min: 0.1, max: 20, step: 0.1, u: 'seconds', when: P => P.shot === 'start' }, { k: 'wait', l: 'The hero waits for it', t: 'check', inv: 1, when: P => P.shot === 'start' }
].concat(WIRE);
const FOLLOWS = [['smooth', 'Smooth: leads the hero a little'], ['tight', 'Tight: hero always in the middle'], ['steady', 'Steady: no bobbing on jumps'], ['screens', 'Screen by screen']];
function viewBox() { const W = wrap.clientWidth / view.z, H = wrap.clientHeight / view.z; return { x: view.x, y: view.y, w: W, h: H, cx: view.x + W / 2, cy: view.y + H / 2 }; }
function addCamera(shot) {                           // a camera piece where you are looking right now
  const s = S(), v = viewBox(), sn = n => Math.round(n / T) * T, box = { room: ['cam-room', 0.86, 1], still: ['cam-still', 0.8, 1], wall: ['cam-wall', 0, 0], look: ['cam-look', 0, 0], start: ['cam-start', 0, 0] }[shot] || ['cam-room', 0.86, 1], o = newObject(box[0], clamp(v.cx, 0, s.w), clamp(v.cy, 0, s.h));
  if (box[1]) { let w = Math.min(v.w * box[1], s.w), hh = shot === 'still' ? w * 9 / 16 : Math.min(v.h * box[1], s.h); const zm = s.zoom || 1; if (shot === 'room') { w = Math.max(w, VW / zm * 0.999); hh = Math.max(hh, Math.min(s.h, VH / zm * 0.999)); } const x0 = clamp(sn(v.cx - w / 2), 0, Math.max(0, s.w - w)), y0 = clamp(sn(v.cy - hh / 2), 0, Math.max(0, s.h - hh)); o.w = Math.round(w); o.h = Math.round(hh); o.x = Math.round(x0 + o.w / 2); o.y = Math.round(y0 + o.h / 2); }
  if (shot === 'wall') { o.h = s.h; o.y = s.h / 2; o.x = sn(o.x); }
  s.objects.push(o); sel = new Set([o.id]); setTool('select'); commit(); refreshAll(); toast(nameOf(o) + ' added. Drag its corners to change what it covers.');
}
// How close the level is shown in the game, and whether the player may change it
function zoomRows(s) {
  const Z = s.zoom || 1, zv = h('b', { text: Math.round(Z * 100) + '%' }), zs = h('input', { id: 'lv-zoom', type: 'range', min: -2, max: 2, step: 0.05, value: Math.log2(Z), 'aria-label': 'Zoom in the game', oninput: function () { let z = Math.pow(2, +this.value); if (Math.abs(z - 1) < 0.04) z = 1; s.zoom = Math.round(z * 100) / 100; zv.textContent = Math.round(z * 100) + '%'; redraw(); }, onchange: function () { commit(); frameStart(); } }), zset = z => { s.zoom = clamp(Math.round(z * 1000) / 1000, 0.25, 4); commit(); refreshLevels(); frameStart(); }, zb = (t, z, tip) => h('button', { class: 'wide', type: 'button', text: t, title: tip, onclick: function () { zset(z()); } });
  return [field('lv-zoom', 'Zoom', h('span', { class: 'two zm' }, zs, zv)),
    [h('span'), h('div', { class: 'grid2' }, zb('Normal', () => 1, 'One screen is 3840 by 2160 stage pixels'), zb('Full height', () => VH / s.h, 'The whole height of the level fits the picture'), zb('Show all', () => Math.min(VW / s.w, VH / s.h), 'Everything at once, as far as the zoom goes'))],
    [h('span'), checkIn('cm-free', 'Players can zoom: wheel, + and -, pause menu', !!(s.cam && s.cam.zoomable), function (v) { const c = Object.assign({}, s.cam); if (v) c.zoomable = true; else delete c.zoomable; s.cam = c; commit(); })]];
}
function cameraSection(s) {
  const C = s.cam || {}, setC = function (k, v) { const c = Object.assign({}, s.cam); if (v === '' || v == null) delete c[k]; else c[k] = v; s.cam = c; commit(); }, list = h('div', { class: 'list' }), cams = s.objects.filter(o => o.role === 'camera');
  const go = (t, k, tip) => h('button', { class: 'wide', type: 'button', text: t, title: tip, onclick: function () { addCamera(k); } });
  for (const o of cams) list.appendChild(h('button', { class: 'item' + (sel.has(o.id) ? ' on' : ''), type: 'button', onclick: function () { sel = new Set([o.id]); frameRect(o.x - Math.max(o.w, 900) / 2, o.y - Math.max(o.h, 520) / 2, Math.max(o.w, 900), Math.max(o.h, 520), 0.8); selChanged(); } }, h('span', { class: 't', text: nameOf(o) }), h('span', { class: 'm', text: (SHOTS.find(q => q[0] === ((o.p || {}).shot || 'room')) || SHOTS[0])[1].split(',')[0] })));
  return sec('Camera',
    kv(field('cm-how', 'Follows', selIn('cm-how', C.follow || 'smooth', FOLLOWS, function (v) { setC('follow', v === 'smooth' ? '' : v); refreshLevels(); })),
      C.follow === 'screens' ? [] : field('cm-ahead', 'Looks ahead', h('span', { class: 'two' }, numIn('cm-ahead', C.ahead == null ? (C.follow === 'tight' ? 0 : 1) : C.ahead, function (v) { setC('ahead', v); }, { min: 0, max: 5, step: 0.1 }), h('span', { class: 'note', text: '×, 0 = never' }))),
      s.gravity === false || C.follow === 'screens' ? [] : field('cm-high', 'Hero sits at', h('span', { class: 'two' }, numIn('cm-high', Math.round((C.high || 0.6) * 100), function (v) { setC('high', clamp(v / 100, 0.3, 0.85)); }, { min: 30, max: 85, step: 5 }), h('span', { class: 'note', text: '% from the top' }))),
      C.follow === 'screens' ? [] : field('cm-speed', 'Catches up', h('span', { class: 'two' }, numIn('cm-speed', C.speed || (C.follow === 'tight' ? 2.6 : 1), function (v) { setC('speed', v); }, { min: 0.2, max: 6, step: 0.1 }), h('span', { class: 'note', text: '× speed' })))),
    h('p', { class: 'note', text: 'Place a camera where you are looking now:' }),
    h('div', { class: 'grid2' }, go('Keep in view', 'room', 'The camera stays inside this frame while the hero is in it'), go('Hold still', 'still', 'The camera does not move while the hero is in this frame'), go('Opening shot', 'start', 'The level starts here, then glides to the hero')),
    h('div', { class: 'grid2' }, go('Camera wall', 'wall', 'The camera never looks past this line'), go('Look here', 'look', 'The camera leans toward this point when the hero is near'), h('button', { class: 'wide', type: 'button', text: 'All cameras', onclick: function () { libCat = 'Cameras'; showTab('lib'); renderLibrary(); } })),
    cams.length ? list : null);
}
/* what the picked camera piece shows, drawn in the Inspector */
const inspect0 = renderInspector;
renderInspector = function () {
  inspect0(); const list = selected(); if (list.length !== 1 || list[0].role !== 'camera') return; const o = list[0], P = o.p || {}, s = S(); if (P.shot === 'wall') return;
  const z = P.fit ? clamp(Math.max(VW / o.w, VH / o.h), 0.4, 2.5) : P.zoom > 0 ? P.zoom : (s.zoom || 1), cv = h('canvas', { width: 512, height: 288, style: 'width:100%;aspect-ratio:16/9;border:1px solid var(--line);display:block' }), c = cv.getContext('2d'), vw = VW / z, vh = VH / z;
  const tmp = document.createElement('canvas'); tmp.width = Math.round(512 * Math.max(1, z)); tmp.height = Math.round(288 * Math.max(1, z));
  const x = clamp(o.x - vw / 2, 0, Math.max(0, s.w - vw)), y = clamp(o.y - vh / 2, 0, Math.max(0, s.h - vh)); if (z >= 1) { G.renderStill(tmp, project, s, x, y, 0); c.drawImage(tmp, 0, 0, tmp.width / z, tmp.height / z, 0, 0, 512, 288); } else { const n = Math.ceil(1 / z); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { G.renderStill(tmp, project, s, x + i * VW, y + j * VH, 0); c.drawImage(tmp, i * 512 * z, j * 288 * z, 512 * z, 288 * z); } }
  const box = $('insp'), first = box.querySelector('.sec'); const pv = sec('The camera sees', cv); if (first && first.nextSibling) box.insertBefore(pv, first.nextSibling); else box.appendChild(pv);
};
const levels0 = refreshLevels;
refreshLevels = function () { levels0(); const p = $('pane-levels'); if (!is3d(S())) { const rules = p.lastElementChild; p.insertBefore(cameraSection(S()), rules); } };

/* ---------- the strip under the stage: one picture for each screen of the level ---------- */
let strip9 = null, filmT = 0, filmKey = '', filmOn = true, wheelPans = true; try { filmOn = localStorage.getItem('gds.film') !== '0'; wheelPans = localStorage.getItem('gds.wheel') !== 'zoom'; } catch (e) {}
const filmPics = new Map();
function screenAt() { const v = viewBox(), s = S(), n = Math.ceil(s.w / VW), m = Math.ceil(s.h / VH); return { i: clamp(Math.floor(v.cx / VW), 0, n - 1), j: clamp(Math.floor(v.cy / VH), 0, m - 1), n: n, m: m }; }
function goScreen(i, j, keep) {                      // moves the view to one screen of the level
  const s = S(), n = Math.ceil(s.w / VW), m = Math.ceil(s.h / VH), W = wrap.clientWidth, H = wrap.clientHeight; i = clamp(i, 0, n - 1); j = clamp(j, 0, m - 1);
  const fits = VW * view.z <= W * 1.05 && VW * view.z >= W * 0.45; if (!keep && !fits) return frameRect(i * VW, j * VH, Math.min(VW, s.w), Math.min(VH, s.h), 0.94);
  const tx = i * VW + Math.min(VW, s.w - i * VW) / 2 - W / view.z / 2, ty = j * VH + Math.min(VH, s.h - j * VH) / 2 - H / view.z / 2, x0 = view.x, y0 = view.y, t0 = performance.now();
  const step = function () { const k = clamp((performance.now() - t0) / 220, 0, 1), e = 1 - Math.pow(1 - k, 3); view.x = x0 + (tx - x0) * e; view.y = y0 + (ty - y0) * e; redraw(); if (k < 1) requestAnimationFrame(step); }; step();
}
function growLevel(dir) { const s = S(); if (dir === 'w') { if (s.w >= VW * G.MAXW) return toast('That is as long as a level can be'); s.w = Math.min(VW * G.MAXW, s.w + VW); } else s.h = Math.min(VH * 12, s.h + VH); commit(); refreshAll(); const c = screenAt(); setTimeout(function () { if (dir === 'w') goScreen(Math.ceil(s.w / VW) - 1, c.j); }, 30); toast(dir === 'w' ? 'One more screen added at the end' : 'One more screen of height added below'); }
function buildFilm() {
  strip9 = h('div', { id: 'film', role: 'navigation', 'aria-label': 'Screens of this level' }); $('stageWrap').after(strip9);
  const b = (t, tip, f) => h('button', { type: 'button', class: 'fb', title: tip, 'aria-label': tip, text: t, onclick: f });
  strip9.append(b('⏮', 'Start of the level (Home)', function () { goScreen(0, screenAt().j); }), b('◀', 'One screen back (Page Up)', function () { const c = screenAt(); goScreen(c.i - 1, c.j); }), h('div', { class: 'fr', id: 'filmRow', tabindex: -1 }), b('▶', 'One screen on (Page Down)', function () { const c = screenAt(); goScreen(c.i + 1, c.j); }), b('⏭', 'End of the level (End)', function () { goScreen(1e6, screenAt().j); }), h('div', { class: 'fv' }, b('▲', 'One screen up', function () { const c = screenAt(); goScreen(c.i, c.j - 1); }), b('▼', 'One screen down', function () { const c = screenAt(); goScreen(c.i, c.j + 1); })), h('span', { class: 'fl', id: 'filmLbl' }));
  $('filmRow').addEventListener('wheel', function (e) { e.preventDefault(); this.scrollLeft += e.deltaX || e.deltaY; }, { passive: false });
  let drag = null; $('filmRow').addEventListener('pointerdown', function (e) { drag = { x: e.clientX, s: this.scrollLeft, moved: false }; }); window.addEventListener('pointermove', function (e) { if (!drag) return; const d = e.clientX - drag.x; if (Math.abs(d) > 5) { drag.moved = true; $('filmRow').scrollLeft = drag.s - d; } }); window.addEventListener('pointerup', function () { if (drag && drag.moved) $('filmRow').dataset.drag = '1'; setTimeout(function () { delete $('filmRow').dataset.drag; }, 0); drag = null; });
}
function drawFilm(force) {
  if (!strip9) buildFilm(); const s = S(), three = is3d(s); document.body.classList.toggle('nofilm', !filmOn || three); if (!filmOn || three || game) return;
  const c = screenAt(), row = $('filmRow'), key = s.id + ':' + c.n + ':' + c.m + ':' + c.j;
  if (key !== filmKey || force) {
    filmKey = key; const keep = row.scrollLeft; row.textContent = ''; for (let i = 0; i < c.n; i++) { const b = h('button', { type: 'button', class: 'fs', 'data-i': i, title: 'Go to screen ' + (i + 1), onclick: function () { if (row.dataset.drag) return; goScreen(i, screenAt().j); } }, h('canvas', { width: 128, height: 72 }), h('i', { text: String(i + 1) })); row.appendChild(b); }
    row.appendChild(h('button', { type: 'button', class: 'fs add', title: 'Make the level one screen longer', onclick: function () { growLevel('w'); } }, h('b', { text: '+' }), h('i', { text: 'Add a screen' }))); row.scrollLeft = keep; strip9.querySelector('.fv').hidden = c.m < 2; filmLook();
  }
  $('filmLbl').textContent = 'Screen ' + (c.i + 1) + ' of ' + c.n + (c.m > 1 ? ', row ' + (c.j + 1) + ' of ' + c.m : '');
  for (const b of row.querySelectorAll('.fs[data-i]')) { const on = +b.dataset.i === c.i; if (on !== b.classList.contains('on')) { b.classList.toggle('on', on); if (on) { const L = b.offsetLeft - row.offsetLeft; if (L < row.scrollLeft + 10 || L + b.offsetWidth > row.scrollLeft + row.clientWidth - 10) row.scrollTo({ left: L - row.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' }); } } }
}
let filmSee = null;
function filmLook() {                                // draws each picture when it comes into sight, and again a moment after a change
  if (filmSee) filmSee.disconnect(); const s = S(), j = screenAt().j; filmSee = new IntersectionObserver(function (E) { for (const e of E) if (e.isIntersecting) { filmSee.unobserve(e.target); const cv = e.target.firstChild, i = +e.target.dataset.i; try { G.renderStill(cv, project, s, i * VW, clamp(j * VH, 0, Math.max(0, s.h - VH)), 0); } catch (x) {} } }, { root: $('filmRow'), rootMargin: '0px 200px' });
  for (const b of $('filmRow').querySelectorAll('.fs[data-i]')) filmSee.observe(b);
}
const commit0 = commit; commit = function () { const r = commit0.apply(this, arguments); clearTimeout(filmT); filmT = setTimeout(function () { if (strip9 && filmOn && !is3d(S())) { drawFilm(); filmLook(); } }, 700); return r; };
const extras0 = drawStageExtras; drawStageExtras = function (c, W, H, et) { extras0(c, W, H, et); drawBars(c, W, H); drawFilm(); };
/* scroll bars on the stage itself */
function barRects() {
  const s = S(), W = wrap.clientWidth, H = wrap.clientHeight, z = view.z, pad = 0.08; if (is3d(s)) return {}; const X0 = Math.min(-s.w * 0.02, view.x), X1 = Math.max(s.w * 1.02, view.x + W / z), Y0 = Math.min(-s.h * 0.02, view.y), Y1 = Math.max(s.h * 1.02, view.y + H / z), out = {};
  if (s.w * z > W * 1.02) { const L = W - 34, k = L / (X1 - X0); out.x = { x: 18, y: H - 13, w: L, h: 11, k: k, o: X0, a: 18 + (view.x - X0) * k, b: Math.max(30, W / z * k) }; }
  if (s.h * z > H * 1.02) { const L = H - 34, k = L / (Y1 - Y0); out.y = { x: W - 13, y: 18, w: 11, h: L, k: k, o: Y0, a: 18 + (view.y - Y0) * k, b: Math.max(30, H / z * k) }; }
  return out;
}
function drawBars(c) {
  const B = barRects(); c.save(); for (const q in B) { const b = B[q]; c.fillStyle = 'rgba(16,17,19,.72)'; c.fillRect(b.x, b.y, b.w, b.h); const hot = ptr.mode === 'bar' + q; c.fillStyle = hot ? '#f2b233' : 'rgba(200,204,210,.75)'; if (q === 'x') c.fillRect(b.a, b.y + 2, b.b, b.h - 4); else c.fillRect(b.x + 2, b.a, b.w - 4, b.b); }
  c.restore();
}
stage.addEventListener('pointerdown', function (e) {
  if (game || e.button) return; const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, B = barRects(); let q = null; if (B.x && y >= B.x.y - 2 && x >= B.x.x && x <= B.x.x + B.x.w) q = 'x'; else if (B.y && x >= B.y.x - 2 && y >= B.y.y && y <= B.y.y + B.y.h) q = 'y'; if (!q) return;
  e.stopImmediatePropagation(); e.preventDefault(); const b = B[q], at = q === 'x' ? x : y; let grab = at - b.a; if (grab < 0 || grab > b.b) grab = b.b / 2; ptr.mode = 'bar' + q;
  const move = function (v) { const m = q === 'x' ? v.clientX - r.left : v.clientY - r.top; if (q === 'x') view.x = (m - grab - 18) / b.k + b.o; else view.y = (m - grab - 18) / b.k + b.o; redraw(); }; move(e);
  const up = function () { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); ptr.mode = null; redraw(); }; window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
}, true);
/* the wheel moves along the level; with Ctrl it zooms */
stage.addEventListener('wheel', function (e) {
  if (game || !wheelPans || e.ctrlKey || e.metaKey || e.altKey) return; const s = S(), W = wrap.clientWidth, H = wrap.clientHeight, wide = s.w * view.z > W * 1.02, tall = s.h * view.z > H * 1.02; if (!wide && !tall) return;
  e.preventDefault(); e.stopImmediatePropagation(); const k = e.deltaMode === 1 ? 30 : 1; let dx = e.deltaX * k, dy = e.deltaY * k; if (e.shiftKey && !dx) { dx = dy; dy = 0; } if (!dx && wide && (!tall || s.w / VW >= s.h / VH) && !e.shiftKey) { dx = dy; dy = 0; } if (!wide) dx = 0;
  view.x = clamp(view.x + dx / view.z, -W / view.z * 0.5, s.w - W / view.z * 0.5); view.y = clamp(view.y + dy / view.z, -H / view.z * 0.5, s.h - H / view.z * 0.5); redraw();
}, { passive: false, capture: true });
window.addEventListener('keydown', function (e) {
  if (game || in3d() || menuEl || !$('veil').hidden || browse || /INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '')) return; const c = screenAt(), k = e.key;
  if (k === 'Home') goScreen(0, c.j); else if (k === 'End') goScreen(1e6, c.j); else if (k === 'PageDown') goScreen(c.i + (e.shiftKey ? 0 : 1), c.j + (e.shiftKey ? 1 : 0)); else if (k === 'PageUp') goScreen(c.i - (e.shiftKey ? 0 : 1), c.j - (e.shiftKey ? 1 : 0));
  else if (/^Arrow/.test(k) && !sel.size) { const d = 160 / view.z * (e.shiftKey ? 3 : 1); if (k === 'ArrowLeft') view.x -= d; else if (k === 'ArrowRight') view.x += d; else if (k === 'ArrowUp') view.y -= d; else view.y += d; redraw(); } else return;
  e.preventDefault(); e.stopImmediatePropagation();
}, true);
/* dragging near an edge brings the next part of the level into view */
setInterval(function () {
  if (game || !ptr.mode || ['move', 'marquee', 'draw', 'resize'].indexOf(ptr.mode) < 0 || !ptr.edge) return; const W = wrap.clientWidth, H = wrap.clientHeight, e = ptr.edge, s = S(), near = 44, sp = q => Math.min(1, q / near) * 22 / view.z; let dx = 0, dy = 0;
  if (e.x > W - near && view.x < s.w - W / view.z * 0.6) dx = sp(e.x - W + near); else if (e.x < near && view.x > -W / view.z * 0.4) dx = -sp(near - e.x); if (e.y > H - near && view.y < s.h - H / view.z * 0.6) dy = sp(e.y - H + near); else if (e.y < near && view.y > -H / view.z * 0.4) dy = -sp(near - e.y); if (!dx && !dy) return;
  view.x += dx; view.y += dy; stage.dispatchEvent(new PointerEvent('pointermove', { pointerId: ptr.id, clientX: e.cx, clientY: e.cy, bubbles: true, altKey: e.alt, shiftKey: e.shift })); redraw();
}, 33);
stage.addEventListener('pointermove', function (e) { const r = stage.getBoundingClientRect(); ptr.edge = { x: e.clientX - r.left, y: e.clientY - r.top, cx: e.clientX, cy: e.clientY, alt: e.altKey, shift: e.shiftKey }; }, true);

/* ---------- the big Library: every piece on one page ---------- */
let browse = null, tileSize = 'm', browseStay = false; try { tileSize = localStorage.getItem('gds.tiles') || 'm'; browseStay = localStorage.getItem('gds.stay') === '1'; } catch (e) {}
const TSIZE = { s: [64, 48], m: [104, 78], l: [168, 126] };
function closeBrowse() { if (!browse) return; if (browse.see) browse.see.disconnect(); browse.el.remove(); browse = null; }
function openBrowse(cat) {
  if (libGame && (!PACK.has(libGame) || PACK.get(libGame).then)) { loadPack(libGame).then(function () { openBrowse(cat); }, function () {}); return; } closeBrowse(); const el = h('div', { id: 'browse', role: 'dialog', 'aria-label': 'All pieces' }), side = h('nav', { class: 'bs' }), main = h('div', { class: 'bm', tabindex: -1 }), q = h('input', { type: 'search', placeholder: 'Search all pieces', 'aria-label': 'Search all pieces', autocomplete: 'off' }), cnt = h('span', { class: 'note' }); browse = { el: el, main: main, see: null };
  const sizeB = Object.keys(TSIZE).map(k => h('button', { type: 'button', class: 'chip' + (k === tileSize ? ' on' : ''), text: { s: 'Small', m: 'Medium', l: 'Large' }[k], onclick: function () { tileSize = k; try { localStorage.setItem('gds.tiles', k); } catch (e) {} for (const b of sizeB) b.classList.toggle('on', b === this); draw(); } }));
  el.append(h('header', { class: 'bh' }, h('b', { text: libGame ? GLIBS.find(g => g[0] === libGame)[1] : 'All pieces' }), q, cnt, h('span', { class: 'grow' }), h('span', { class: 'chips' }, ...sizeB), h('label', { class: 'check' }, h('input', { type: 'checkbox', checked: browseStay, onchange: function () { browseStay = this.checked; try { localStorage.setItem('gds.stay', browseStay ? '1' : '0'); } catch (e) {} } }), h('span', { text: 'Keep open' })), h('button', { class: 'b', type: 'button', text: 'Close', onclick: closeBrowse })), side, main); $('app').appendChild(el);
  const all = function () { if (libGame) return PACK.get(libGame).list.map(d => d.id); return G.CATALOG.map(a => a.id).concat(Object.keys(project.assets).filter(k => !project.assets[k].toy).map(k => 'img:' + k)).concat(project.stamps.map(st => 'stamp:' + st.id)); };
  function draw() {
    const w = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean), by = new Map((libGame ? PACK.get(libGame).groups : CAT_ORDER).map(c => [c, []])), S2 = TSIZE[tileSize]; let n = 0; for (const a of all()) { const d = defOf(a), t = (d.name + ' ' + d.cat + ' ' + (G.ROLES[d.role] || {}).name + (d.style ? ' ' + d.style + ' ' + d.fam : '')).toLowerCase(), c9 = d.style && !libGame ? d.cat + ': ' + d.fam : d.cat; if (w.every(x => t.indexOf(x) >= 0)) { if (!by.has(c9)) by.set(c9, []); by.get(c9).push(a); n++; } } let fam9 = '';
    if (browse.see) browse.see.disconnect(); main.textContent = ''; side.textContent = ''; main.style.setProperty('--tw', (S2[0] + 26) + 'px'); cnt.textContent = n + (n === 1 ? ' piece' : ' pieces');
    browse.see = new IntersectionObserver(function (E) { for (const e of E) if (e.isIntersecting) { browse.see.unobserve(e.target); paintTile(e.target.firstChild, e.target.dataset.a, S2[0], S2[1]); } }, { root: main, rootMargin: '500px' });
    for (const [c, L] of by) { if (!L.length) continue; const id = 'bc-' + c.replace(/\W/g, ''), s9 = libGame ? null : defOf(L[0]), sc9 = s9 && s9.style ? s9.cat : '', head = h('h3', { id: id, text: c }, h('small', { text: String(L.length) })), g = h('div', { class: 'bg' }); let st9 = ''; if (sc9 && fam9 !== sc9) { fam9 = sc9; side.appendChild(h('div', { class: 'cathead', style: 'padding:10px 10px 4px;margin-top:8px', text: sc9 + ' by art style' })); } for (const a of L) { const d = defOf(a); if (d.style && d.style !== st9) { st9 = d.style; g.appendChild(h('div', { class: 'cathead', text: st9 })); } const b = h('button', { class: 'tile', type: 'button', 'data-a': a, title: d.name + ': ' + (d.stamp ? d.stamp.objects.length + ' pieces' : (G.ROLES[d.role] || G.ROLES.none).name), onclick: function () { if (d.toy) { armToy(a).then(function () { renderLibrary(); if (!browseStay) closeBrowse(); }, function () {}); return; } arm(a); renderLibrary(); if (!browseStay) closeBrowse(); else toast(d.name + ' is on the pointer'); } }, h('canvas', { style: 'width:' + S2[0] + 'px;height:' + S2[1] + 'px' }), h('span', { text: d.name })); g.appendChild(b); browse.see.observe(b); } const secEl = h('section', { style: 'contain-intrinsic-size:auto ' + (st9 ? new Set(L.map(a => defOf(a).style)).size * (38 + Math.ceil(L.length / new Set(L.map(a => defOf(a).style)).size / Math.max(1, Math.floor((main.clientWidth - 24) / (S2[0] + 34)))) * (S2[1] + 42)) + 40 : Math.ceil(L.length / 8) * (S2[1] + 40)) + 'px' }, head, g); main.appendChild(secEl); side.appendChild(h('button', { type: 'button', class: 'item', 'data-c': c, onclick: function () { const go9 = n => { main.scrollTo({ top: secEl.offsetTop - main.offsetTop }); if (n) requestAnimationFrame(() => go9(n - 1)); }; go9(4); } }, h('span', { class: 't', text: sc9 ? s9.fam : c }), h('span', { class: 'm', text: String(L.length) }))); }
    side.appendChild(h('button', { type: 'button', class: 'item', onclick: function () { closeBrowse(); libCat = '3D models'; showTab('lib'); renderLibrary(); } }, h('span', { class: 't', text: '3D models' }), h('span', { class: 'm', text: '3,684' }))); if (!n) main.appendChild(h('p', { class: 'note', text: 'Nothing matches that search.' })); mark();
  }
  function mark() { let on = null; for (const s of main.querySelectorAll('section')) if (s.offsetTop - main.offsetTop <= main.scrollTop + 60) on = s; for (const b of side.querySelectorAll('[data-c]')) b.classList.toggle('on', !!on && on.firstChild.id === 'bc-' + b.dataset.c.replace(/\W/g, '')); }
  main.addEventListener('scroll', mark, { passive: true }); q.addEventListener('input', draw); el.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); closeBrowse(); } });
  draw(); q.focus(); if (cat && cat !== 'All') { const b = side.querySelector('[data-c="' + cat + '"]'); if (b) b.click(); }
}
function paintTile(cv, a, w, hh) { const d = defOf(a); try { if (d.toy) toyTile(cv, d, w, hh); else if (d.stamp) stampThumb(cv, d.stamp, w, hh); else if (d.img) { const im = new Image(); im.onload = function () { thumb(cv, a, w, hh); }; im.src = project.assets[a.slice(4)].src; } else thumb(cv, a, w, hh); } catch (e) {} }

/* the side Library: search and groups stay on top, pictures are drawn as they come into sight, and the panel can be made wider */
let libSee = null;
const libTop = h('div', { id: 'libTop' }); { const p = $('pane-lib'); p.insertBefore(libTop, p.firstChild); libTop.append(h('div', { class: 'row', style: 'gap:4px' }, $('libSearch'), h('button', { class: 'wide', id: 'libAll', type: 'button', style: 'flex:0 0 76px', text: 'See all', title: 'Open every piece on one big page (O)', onclick: function () { openBrowse(libCat); } })), $('libCats')); }
{ const grip = h('div', { id: 'grip', title: 'Drag to make this panel wider', role: 'separator', 'aria-orientation': 'vertical' }); $('left').appendChild(grip); let w0 = 0; try { w0 = +localStorage.getItem('gds.leftw') || 0; } catch (e) {} const set = function (w) { w = clamp(w, 220, Math.min(720, innerWidth * 0.5)); document.documentElement.style.setProperty('--left', w + 'px'); try { localStorage.setItem('gds.leftw', String(Math.round(w))); } catch (e) {} redraw(); }; if (w0) set(w0);
  grip.addEventListener('pointerdown', function (e) { e.preventDefault(); grip.setPointerCapture(e.pointerId); const m = function (v) { set(v.clientX - $('left').getBoundingClientRect().left); }; const u = function () { grip.removeEventListener('pointermove', m); grip.removeEventListener('pointerup', u); }; grip.addEventListener('pointermove', m); grip.addEventListener('pointerup', u); }); grip.addEventListener('dblclick', function () { set(268); }); }
window.addEventListener('keydown', function (e) { if (e.key.toLowerCase() === 'o' && !e.ctrlKey && !e.metaKey && !game && !in3d() && $('veil').hidden && !browse && !/INPUT|TEXTAREA|SELECT/.test((e.target && e.target.tagName) || '')) { e.preventDefault(); openBrowse(libCat); } });
