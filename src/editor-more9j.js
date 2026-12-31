/* =====================================================================
   FILTERS IN THE EDITOR: the chooser with a picture of each, the strength, your own mix, and the preview on the stage.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
function setFilter(f, all) { f = G.normFilter(f); for (const s of all ? project.scenes : [S()]) if (f) s.filter = copyOf(f); else delete s.filter; commit(); redraw(); look3(); queueSave(); }
function look3() {                                   // the same look over the 3D view while building
  const v = $('view3'), cv = $('c3'); if (!v || !cv || game) return; const f = in3d() && showFilter ? S().filter : null; cv.style.filter = f ? G.filterUrl(f, (v.clientWidth || 960) / VW, 'ed3') : ''; let o = v.querySelector('.gds-fil'); if (!o) { o = h('div', { class: 'gds-fil' }); cv.after(o); } G.filterOver(f, o);
}
let basePic = null, baseKey = '';
function filterBase() {                              // the open level without its filter, small
  const s = S(), key = s.id + '|' + hIx + '|' + (PIC3.get(s.id) || '').length; if (basePic && key === baseKey) return basePic; const c = h('canvas', { width: 160, height: 90 }); baseKey = key; basePic = c; const x = c.getContext('2d');
  if (is3d(s)) { const u = PIC3.get(s.id); if (u) { const im = new Image(); im.onload = function () { x.drawImage(im, 0, 0, 160, 90); c.dispatchEvent(new Event('ready')); }; im.src = u; } else { G.renderStill(c, project, demoLevel(DEMO_BY_ID.apple, 0).scene, 0, 0, 0); } return c; }
  const v = viewBox(), z = s.zoom || 1; c._plain = true; x.save(); G.renderStill(c, project, s, clamp(v.cx - VW / z / 2, 0, Math.max(0, s.w - VW)), clamp(v.cy - VH / z / 2, 0, Math.max(0, s.h - VH)), 0); x.restore(); return c;
}
function filterBox(three) {
  const box = h('div', { class: 'filters' }), grid9 = h('div', { class: 'fgrid' }), more = h('div', {}), cur = () => S().filter || null, base = filterBase(), B = [];
  const paint = function () { const b0 = base; for (const q of B) { const c = q.querySelector('canvas'), x = c.getContext('2d'); x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(b0, 0, 0, 96, 54); if (q.dataset.f) G.filterCanvas(c, q.dataset.f === 'own' ? { id: 'own', k: 1, mix: (cur() && cur().id === 'own' ? cur().mix : null) || { sat: 1.3, con: 1.1, vig: 0.3 } } : { id: q.dataset.f, k: 1 }, 0, 0, 96, 54, 96 / VW * 3); } };
  const mark = () => { for (const q of B) q.setAttribute('aria-pressed', String((cur() || { id: '' }).id === q.dataset.f)); };
  for (const id of [''].concat(Object.keys(G.FILTERS))) { const b = h('button', { type: 'button', class: 'ftile', 'data-f': id, title: id ? G.FILTERS[id].n : 'No filter', onclick: function () { const was = cur(); setFilter(id ? { id: id, k: was ? was.k : 1, mix: id === 'own' ? (was && was.mix) || { sat: 1.3, con: 1.1, vig: 0.3 } : undefined } : null); mark(); side(); } }, h('canvas', { width: 96, height: 54 }), h('span', { text: id ? G.FILTERS[id].n : 'None' })); B.push(b); grid9.appendChild(b); }
  const slide = function (label, v, a, b, st, on) { const out = h('b', { text: String(v) }), i = h('input', { type: 'range', min: a, max: b, step: st, value: v, 'aria-label': label, oninput: function () { out.textContent = this.value; on(+this.value, false); }, onchange: function () { on(+this.value, true); } }); return h('label', { class: 'fsl' }, h('span', { text: label }), i, out); };
  let wait = 0; const push = (f, done) => { if (done) { clearTimeout(wait); setFilter(f); } else { S().filter = G.normFilter(f); clearTimeout(wait); wait = setTimeout(function () { redraw(); look3(); }, 30); } };
  const side = function () {
    more.textContent = ''; const f = cur(); if (!f) return; more.appendChild(slide('Strength', Math.round(f.k * 100), 5, 100, 5, (v, d) => push(Object.assign({}, cur(), { k: v / 100 }), d)));
    if (f.id === 'own') { for (const k in G.FKEYS) { const q = G.FKEYS[k]; more.appendChild(slide(q[0], f.mix[k] == null ? q[3] : f.mix[k], q[1], q[2], q[4], (v, d) => push(Object.assign({}, cur(), { mix: Object.assign({}, cur().mix, { [k]: v }) }), d))); }
      const t = f.mix.tint || ['#ffb347', 0]; more.appendChild(h('label', { class: 'fsl' }, h('span', { text: 'Tint' }), h('input', { type: 'color', value: t[0], 'aria-label': 'Tint color', onchange: function () { push(Object.assign({}, cur(), { mix: Object.assign({}, cur().mix, { tint: [this.value, (cur().mix.tint || ['', 0.25])[1] || 0.25] }) }), true); side(); } }))); more.appendChild(slide('Tint strength', t[1], 0, 1, 0.05, (v, d) => push(Object.assign({}, cur(), { mix: Object.assign({}, cur().mix, { tint: [(cur().mix.tint || ['#ffb347'])[0], v] }) }), d))); }
    more.appendChild(h('div', { class: three ? 'btns' : 'row' }, h('button', { class: three ? '' : 'wide', type: 'button', text: 'Use on every level', onclick: function () { setFilter(cur(), true); toast(G.FILTERS[cur().id].n + ' is on all ' + project.scenes.length + ' levels'); } })));
  };
  box.append(grid9, more); mark(); side(); base.addEventListener('ready', paint, { once: true }); requestAnimationFrame(paint); return box;
}
const filterSection = () => sec('Filter', h('p', { class: 'note', text: 'One look over the whole level. The score and the menus stay clear.' }), filterBox());
{ const lv0 = refreshLevels; refreshLevels = function () { lv0(); if (is3d(S())) return; const p = $('pane-levels'), cam = [...p.querySelectorAll('.sec h3')].find(q => q.textContent === 'Camera'); p.insertBefore(filterSection(), cam ? cam.closest('.sec') : p.lastElementChild); }; }
Object.assign(SHELL3, { filterBox: () => filterBox(true) });
{ const st0 = stopPlay, sy0 = sync3, re0 = restore; stopPlay = function () { st0(); look3(); }; sync3 = function () { sy0(); look3(); }; restore = function (q) { re0(q); look3(); }; }
if (window.ResizeObserver) new ResizeObserver(look3).observe($('view3'));
OPT9.filter = ['Show the filter while building', () => showFilter, v => { showFilter = v; redraw(); look3(); }];
MENUS.View = (old => () => { const L = old(); L.splice(L.length - 2, 0, flip9('filter')); return L; })(MENUS.View);
MENUS.Level = (old => () => { const L = old(), c = (S().filter || {}).id || ''; L.splice(2, 0, ['Filter', () => {}, c ? G.FILTERS[c].n : '', { sub: () => [['No filter', () => { setFilter(null); refreshAll(); }, '', { on: !c }], null].concat(Object.keys(G.FILTERS).filter(k => k !== 'own').map(k => [G.FILTERS[k].n, () => { setFilter({ id: k, k: 1 }); refreshAll(); if (in3d() && ed3 && ed3.tab === 'world') ed3.drawLeft(); }, '', { on: c === k }])) }], null); return L; })(MENUS.Level);
