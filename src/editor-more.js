
/* =====================================================================
   EDITOR, PART TWO: the features added in the big update.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */

/* ---------- behaviour settings shown in the inspector ---------- */
const CHS = [['A', 'A amber'], ['B', 'B blue'], ['C', 'C pink'], ['D', 'D green']];
const SURF = [['normal', 'Normal'], ['ice', 'Ice: slippery'], ['sticky', 'Mud: slow'], ['bouncy', 'Bouncy'], ['beltR', 'Belt to the right'], ['beltL', 'Belt to the left']];
const FIELDS = {
  player: [{ k: 'speed', l: 'Speed', min: 60, max: 4000, step: 20 }, { k: 'jump', l: 'Jump height', min: 0.5, max: 14, step: 0.1, u: 'tiles' }, { k: 'doubleJump', l: 'Double jump', t: 'check' }, { k: 'wallJump', l: 'Wall slide and wall jump', t: 'check' }, { k: 'dash', l: 'Dash (Shift)', t: 'check' }, { k: 'glide', l: 'Glide (hold jump)', t: 'check' }, { k: 'pound', l: 'Ground pound (Down in the air)', t: 'check' }, { k: 'shoot', l: 'Can shoot (X)', t: 'check' }, { k: 'sword', l: 'Sword swing (X)', t: 'check' }, { k: 'autoRun', l: 'Runs by itself', t: 'check' }],
  solid: [{ k: 'surface', l: 'Surface', t: 'sel', o: SURF }], platform: [{ k: 'surface', l: 'Surface', t: 'sel', o: SURF }],
  coin: [{ k: 'points', l: 'Points', min: 0, max: 100000, step: 10 }],
  enemy: [{ k: 'move', l: 'Moves', t: 'sel', rer: 1, o: [['patrol', 'Walks back and forth'], ['fly', 'Flies back and forth'], ['hop', 'Hops along'], ['charge', 'Charges when it sees you'], ['chase', 'Chases the player'], ['swoop', 'Swoops down'], ['turret', 'Stays and shoots'], ['still', 'Stays put']] },
    { k: 'speed', l: 'Speed', min: 0, max: 3000, step: 20, when: P => P.move !== 'still' && P.move !== 'turret' }, { k: 'range', l: 'Reach', t: 'tiles', min: 0, max: 200, step: 0.5, u: 'tiles, 0 = edge', when: P => P.move === 'patrol' || P.move === 'fly' },
    { k: 'rate', l: 'Fires every', min: 0.4, max: 30, step: 0.1, u: 'seconds', when: P => P.move === 'turret' }, { k: 'aim', l: 'Aims at the player', t: 'check', inv: 1, when: P => P.move === 'turret' },
    { k: 'hp', l: 'Hits to beat', min: 1, max: 50 }, { k: 'stomp', l: 'Can be jumped on', t: 'check', inv: 1 }, { k: 'split', l: 'Splits in two when beaten', t: 'check' }],
  hazard: [{ k: 'on', l: 'On for', min: 0, max: 60, step: 0.1, u: 's, 0 = always' }, { k: 'off', l: 'Off for', min: 0, max: 60, step: 0.1, u: 'seconds' }, { k: 'drop', l: 'Falls when the player is under it', t: 'check' }, { k: 'mine', l: 'Blows up when the player is near', t: 'check' }, { k: 'fill', l: 'Pit: a pushed crate fills it', t: 'check' }],
  goal: [{ k: 'needAll', l: 'Needs every collectible first', t: 'check' }, { k: 'needFoes', l: 'Needs every enemy beaten', t: 'check' }, { k: 'needScore', l: 'Needs score', min: 0, max: 1000000, step: 50 }],
  spring: [{ k: 'power', l: 'Bounce', min: 0.3, max: 6, step: 0.1, u: '× a jump' }, { k: 'radial', l: 'Pushes away in every direction', t: 'check' }],
  crumble: [{ k: 'delay', l: 'Falls after', min: 0.05, max: 10, step: 0.05, u: 'seconds' }, { k: 'back', l: 'Comes back', min: 0, max: 120, step: 0.5, u: 's, 0 = never' }],
  breakable: [{ k: 'drop', l: 'Drops', t: 'sel', o: [['none', 'Nothing'], ['coin', 'A coin'], ['gem', 'A gem'], ['heart', 'A heart'], ['star', 'A power star']] }],
  'switch': [{ k: 'channel', l: 'Channel', t: 'sel', o: CHS }, { k: 'mode', l: 'Works as', t: 'sel', rer: 1, o: [['hold', 'On while stood on'], ['toggle', 'Flips each visit'], ['once', 'Stays on'], ['timer', 'On for a while']] }, { k: 'secs', l: 'Stays on', min: 0.5, max: 120, step: 0.5, u: 'seconds', when: P => P.mode === 'timer' }],
  gate: [{ k: 'channel', l: 'Channel', t: 'sel', o: CHS }, { k: 'invert', l: 'Open until switched on', t: 'check' }, { k: 'need', l: 'Or opens at', min: 0, max: 999, u: 'collectibles' }],
  teleport: [{ k: 'channel', l: 'Channel', t: 'sel', o: CHS }],
  fan: [{ k: 'power', l: 'Strength', min: 0.2, max: 4, step: 0.1 }],
  powerup: [{ k: 'kind', l: 'Gives', t: 'sel', o: [['shield', 'Shield: blocks one hit'], ['speed', 'Speed'], ['magnet', 'Coin magnet'], ['star', 'Power star: unbeatable'], ['feather', 'High jump'], ['blaster', 'Blaster'], ['jet', 'Jet pack'], ['freeze', 'Freeze enemies'], ['double', 'Double points'], ['time', 'Extra time']] }, { k: 'secs', l: 'Lasts', min: 1, max: 120, u: 'seconds', when: P => P.kind !== 'shield' }],
  floor: [{ k: 'surface', l: 'Effect', t: 'sel', o: [['ice', 'Ice: slippery'], ['sticky', 'Mud: slow'], ['belt', 'Belt: moves things']] }],
  spawner: [{ k: 'kind', l: 'Sends out', t: 'sel', o: G.CATALOG.filter(a => a.role === 'enemy').map(a => [a.id, a.name]) }, { k: 'every', l: 'Every', min: 1, max: 120, step: 0.5, u: 'seconds' }, { k: 'max', l: 'At most', min: 1, max: 12 }]
};
function fieldRow(f, P, setP) {
  const id = 'p-' + f.k;
  if (f.t === 'check') return [h('span'), checkIn(id, f.l, f.inv ? P[f.k] !== false : !!P[f.k], function (v) { setP(f.k, v, f.rer); })];
  if (f.t === 'sel') return field(id, f.l, selIn(id, String(P[f.k] == null ? f.o[0][0] : P[f.k]), f.o, function (v) { setP(f.k, v, f.rer); }));
  const sc = f.t === 'tiles' ? T : 1, input = numIn(id, +((+P[f.k] || 0) / sc).toFixed(2), function (v) { setP(f.k, f.t === 'tiles' ? Math.round(v * T) : v); }, { min: f.min, max: f.max, step: f.step || 1 });
  return field(id, f.l, f.u ? h('span', { class: 'two' }, input, h('span', { class: 'note', text: f.u })) : input);
}

/* ---------- colour swatches, paint tool, pick up ---------- */
const PALETTE = ['#e5372b', '#f2892f', '#f2b233', '#ffd23f', '#57c27a', '#2f8a57', '#35c3e8', '#3f6fd6', '#8e5cf7', '#e85fd0', '#ff9fb5', '#8a5a30', '#c9d1d9', '#6f7c8f', '#22242c', '#ffffff', '#b5553c', '#7bd66a'];
function swatches(apply) {
  const box = h('div', { class: 'sws', role: 'group', 'aria-label': 'Colour swatches. Click for the main colour, Shift and click for the detail colour.' });
  for (const col of PALETTE) box.appendChild(h('button', { class: 'sw', type: 'button', style: 'background:' + col, title: col + ': click for Colour, Shift and click for Detail', 'aria-label': 'Colour ' + col, onclick: function (e) { const k = e.shiftKey ? 'color2' : 'color'; apply(function (q) { q[k] = col; }, true); brush[k] = col; } }));
  return h('div', { style: 'display:flex;flex-direction:column;gap:6px' }, box, h('div', { class: 'row' },
    h('button', { class: 'wide', type: 'button', text: 'Use as paint', title: 'The paint tool and new pieces will use these two colours', onclick: function () { const o = selected()[0]; brush.on = true; brush.color = o.color; brush.color2 = o.color2; setTool('paint'); toast('Paint colours picked up. Click pieces to recolour them.'); } }),
    h('button', { class: 'wide', type: 'button', text: 'Colour all alike', title: 'Give every piece of this kind in the level the same colours', onclick: function () { const o = selected()[0]; let n = 0; for (const q of S().objects) if (q.a === o.a) { q.color = o.color; q.color2 = o.color2; n++; } commit(); toast(n + ' pieces recoloured'); } })));
}
function paintAt(w) { const o = hitTest(w.x, w.y); if (o && (o.color !== brush.color || o.color2 !== brush.color2)) { o.color = brush.color; o.color2 = brush.color2; ptr.changed = true; redraw(); } }
function pickUp() {
  const w = ptr.at, o = w && hitTest(w.x, w.y);
  if (!o) { toast('Point at a piece, then press I to pick it up'); return; }
  brush.on = true; brush.color = o.color; brush.color2 = o.color2;
  if (o.a.indexOf('img:') !== 0) arm(o.a);
  toast('Picked up ' + nameOf(o) + ' and its colours');
}
function scatterOf(o) { if (!scatter || defOf(o.a).tile) return o; const k = 0.8 + Math.random() * 0.45, hh = o.h; o.w = Math.round(o.w * k); o.h = Math.round(o.h * k); o.y += (hh - o.h) / 2; o.flip = Math.random() < 0.5; return o; }

/* ---------- align, distribute, turn, flip, swap, stamps ---------- */
function alignSel(how) {
  const list = selected().filter(o => !o.lock); if (list.length < 2) return;
  const L = Math.min.apply(null, list.map(o => o.x - o.w / 2)), R = Math.max.apply(null, list.map(o => o.x + o.w / 2)), Tp = Math.min.apply(null, list.map(o => o.y - o.h / 2)), Bt = Math.max.apply(null, list.map(o => o.y + o.h / 2));
  for (const o of list) {
    if (how === 'left') o.x = L + o.w / 2; else if (how === 'right') o.x = R - o.w / 2; else if (how === 'centre') o.x = (L + R) / 2;
    else if (how === 'top') o.y = Tp + o.h / 2; else if (how === 'bottom') o.y = Bt - o.h / 2; else if (how === 'middle') o.y = (Tp + Bt) / 2;
    o.x = Math.round(o.x); o.y = Math.round(o.y);
  }
  if (how === 'spreadX' || how === 'spreadY') {
    const ax = how === 'spreadX' ? 'x' : 'y', sorted = list.slice().sort((p, q) => p[ax] - q[ax]), a0 = sorted[0][ax], a1 = sorted[sorted.length - 1][ax];
    sorted.forEach(function (o, i) { o[ax] = Math.round(a0 + (a1 - a0) * i / (sorted.length - 1)); });
  }
  commit(); liveNumbers();
}
function turnSel(deg) { const list = selected().filter(o => !o.lock); if (!list.length) return; for (const o of list) { let r = ((o.rot || 0) + deg) % 360; if (r > 180) r -= 360; if (r <= -180) r += 360; o.rot = r; } commit(); renderInspector(); }
function flipSel() { const list = selected().filter(o => !o.lock); if (!list.length) return; for (const o of list) o.flip = !o.flip; commit(); renderInspector(); }
function mirrorSel() {
  const list = selected().filter(o => !o.lock); if (list.length < 2) return flipSel();
  const L = Math.min.apply(null, list.map(o => o.x - o.w / 2)), R = Math.max.apply(null, list.map(o => o.x + o.w / 2));
  for (const o of list) { o.x = Math.round(L + R - o.x); o.flip = !o.flip; if (o.m && o.m.dx) o.m.dx = -o.m.dx; }
  commit();
}
function swapSel() {
  const list = selected(), d = defOf(armed);
  if (!list.length || d.stamp) return;
  for (const o of list) { const keepSize = d.tile; o.a = d.id; o.color = d.color; o.color2 = d.color2; o.role = d.role; if (d.p) o.p = Object.assign({}, d.p); else delete o.p; if (!keepSize) { const bottom = o.y + o.h / 2; o.w = d.w; o.h = d.h; o.y = bottom - o.h / 2; } if (d.text && o.text == null) o.text = d.text; }
  commit(); refreshAll(); toast(list.length + (list.length === 1 ? ' piece' : ' pieces') + ' swapped to ' + d.name);
}
function selectSame() { const o = selected()[0]; if (!o) return; sel = new Set(S().objects.filter(q => q.a === o.a && !q.lock && !q.hid).map(q => q.id)); selChanged(); toast(sel.size + ' ' + nameOf(o) + ' pieces selected'); }
function stampBounds(st) { let L = 1e9, R = -1e9, Tp = 1e9, Bt = -1e9; for (const o of st.objects) { L = Math.min(L, o.x - o.w / 2); R = Math.max(R, o.x + o.w / 2); Tp = Math.min(Tp, o.y - o.h / 2); Bt = Math.max(Bt, o.y + o.h / 2); } return { x: L, y: Tp, w: Math.max(8, R - L), h: Math.max(8, Bt - Tp) }; }
function saveStamp() {
  const list = selected(); if (!list.length) return;
  const b = stampBounds({ objects: list }), copy = list.map(function (o) { const q = JSON.parse(JSON.stringify(o)); q.x -= b.x + b.w / 2; q.y -= b.y + b.h; delete q.lock; delete q.hid; return q; });
  project.stamps.push({ id: G.uid(), name: (list.length === 1 ? nameOf(list[0]) : nameOf(list[0]) + ' group') + ' ' + (project.stamps.length + 1), objects: copy });
  commit(); libCat = 'My stamps'; renderLibrary(); toast('Stamp saved under My stamps in the Library');
}
function placeStamp(st, w) {
  const x = snap ? Math.floor(w.x / grid) * grid + grid / 2 : w.x, y = snap ? Math.floor(w.y / grid) * grid + grid : w.y, made = [];
  for (const o of st.objects) { const q = JSON.parse(JSON.stringify(o)); q.id = G.uid(); q.x = Math.round(q.x + x); q.y = Math.round(q.y + y); S().objects.push(q); made.push(q); }
  sel = new Set(made.map(q => q.id)); redraw();
}
function stampThumb(cv, st, wCss, hCss) {
  const dpr = Math.min(2, window.devicePixelRatio || 1), b = stampBounds(st);
  cv.width = wCss * dpr; cv.height = hCss * dpr;
  const c = cv.getContext('2d'), k = Math.min(cv.width / b.w, cv.height / b.h) * 0.86;
  c.translate(cv.width / 2, cv.height / 2); c.scale(k, k); c.translate(-(b.x + b.w / 2), -(b.y + b.h / 2));
  for (const o of st.objects) G.drawObject(c, o, 0, null, project);
}
function arrangeTools(list, apply) {
  const many = list.length > 1, B = (text, fn, title) => h('button', { class: 'wide', type: 'button', text: text, title: title || text, onclick: fn });
  const s = sec('Tools for this selection');
  if (many) {
    s.appendChild(h('div', { class: 'grid3' }, B('Left', () => alignSel('left'), 'Line up left edges'), B('Centre', () => alignSel('centre'), 'Line up centres'), B('Right', () => alignSel('right'), 'Line up right edges'), B('Top', () => alignSel('top'), 'Line up top edges'), B('Middle', () => alignSel('middle'), 'Line up middles'), B('Bottom', () => alignSel('bottom'), 'Line up bottom edges')));
    s.appendChild(h('div', { class: 'row' }, B('Space across', () => alignSel('spreadX'), 'Even gaps from left to right'), B('Space down', () => alignSel('spreadY'), 'Even gaps from top to bottom')));
  }
  s.appendChild(h('div', { class: 'grid4' }, B('Turn', () => turnSel(90), 'Turn a quarter (R)'), B('Flip', flipSel, 'Flip left to right (M)'), B('Mirror', mirrorSel, 'Mirror the whole selection'), B('Alike', selectSame, 'Select every piece of this kind')));
  s.appendChild(h('div', { class: 'row' }, B('Save as stamp', saveStamp, 'Keep this selection in the Library to place again'), B('Swap to ' + defOf(armed).name, swapSel, 'Change the selected pieces into the piece picked in the Library')));
  return s;
}

/* ---------- live preview, rulers, minimap ---------- */
function livePose(o, et) {
  const m = o.m; if (!m || m.type === 'none') return null;
  const ph = et / Math.max(0.2, +m.period || 3) * Math.PI * 2, s = { dx: o.x, dy: o.y };
  if (m.type === 'slide') { const k = 0.5 - 0.5 * Math.cos(ph); s.dx += (m.dx || 0) * k; s.dy += (m.dy || 0) * k; }
  else if (m.type === 'circle') { const r = m.dx || 240; s.dx += Math.cos(ph) * r; s.dy += Math.sin(ph) * (m.dy || r); }
  else if (m.type === 'bob') s.dy += Math.sin(ph) * (m.dy || 24);
  else if (m.type === 'spin') s.spin = (et * (m.spin || 90)) % 360;
  else if (m.type === 'swing') { const L = Math.max(60, Math.abs(m.dy || 360)), a = Math.sin(ph) * Math.asin(clamp(Math.abs(m.dx || 240) / L, 0, 1)); s.dx += Math.sin(a) * L; s.dy += Math.cos(a) * L - L; }
  return s;
}
function miniRect() {
  const s = S(), W = wrap.clientWidth, H = wrap.clientHeight;
  if (!minimap || W < 420 || (s.w * view.z <= W + 2 && s.h * view.z <= H + 2)) return null;
  const mw = Math.min(240, W * 0.3), k = Math.min(mw / s.w, 110 / s.h);
  return { x: W - s.w * k - 12, y: H - s.h * k - 12, w: s.w * k, h: s.h * k, k: k };
}
function miniHit(sx, sy) { const r = miniRect(); return !!r && sx >= r.x - 4 && sx <= r.x + r.w + 4 && sy >= r.y - 4 && sy <= r.y + r.h + 4; }
function miniGo(sx, sy) { const r = miniRect(); if (!r) return; view.x = (sx - r.x) / r.k - wrap.clientWidth / view.z / 2; view.y = (sy - r.y) / r.k - wrap.clientHeight / view.z / 2; redraw(); }
const ROLE_TINT = { player: '#ffffff', enemy: '#ff5a4d', hazard: '#ff5a4d', solid: '#8f98a3', platform: '#8f98a3', crumble: '#8f98a3', breakable: '#c9744a', coin: '#ffc93c', goal: '#57c27a', water: '#2f8fd6' };
function drawStageExtras(c, W, H) {
  const s = S(), z = view.z;
  if (rulers && W > 300) {
    const step = [10, 20, 50, 100, 200, 500, 1000, 2000, 5000].find(v => v * z >= 60) || 5000;
    c.fillStyle = 'rgba(23,24,26,.92)'; c.fillRect(0, 0, W, 16); c.fillRect(0, 0, 16, H);
    c.strokeStyle = '#6a6d73'; c.fillStyle = '#a1a4a8'; c.lineWidth = 1; c.font = '10px "JetBrains Mono",ui-monospace,monospace'; c.textBaseline = 'top'; c.textAlign = 'left';
    c.beginPath();
    for (let x = Math.floor(view.x / step) * step; x < view.x + W / z; x += step) { const sx = Math.round((x - view.x) * z) + 0.5; if (sx < 16) continue; c.moveTo(sx, 8); c.lineTo(sx, 16); c.fillText(String(x), sx + 3, 2); }
    for (let y = Math.floor(view.y / step) * step; y < view.y + H / z; y += step) { const sy = Math.round((y - view.y) * z) + 0.5; if (sy < 16) continue; c.moveTo(8, sy); c.lineTo(16, sy); c.save(); c.translate(2, sy + 3); c.rotate(Math.PI / 2); c.fillText(String(y), 0, -10); c.restore(); }
    c.stroke();
    if (ptr.at) { c.fillStyle = '#f2b233'; c.fillRect(ptr.at.sx - 0.5, 0, 1.5, 16); c.fillRect(0, ptr.at.sy - 0.5, 16, 1.5); }
    c.fillStyle = '#17181a'; c.fillRect(0, 0, 16, 16);
  }
  const r = miniRect();
  if (r) {
    c.fillStyle = 'rgba(16,17,19,.9)'; c.fillRect(r.x - 4, r.y - 4, r.w + 8, r.h + 8);
    const bg = G.BACKDROPS.find(b => b.id === s.bg) || G.BACKDROPS[0], g = c.createLinearGradient(0, r.y, 0, r.y + r.h);
    g.addColorStop(0, s.bg === 'plain' ? s.bgTop : bg.top); g.addColorStop(1, s.bg === 'plain' ? s.bgBottom : bg.bottom); c.fillStyle = g; c.fillRect(r.x, r.y, r.w, r.h);
    for (const o of s.objects) { const col = ROLE_TINT[o.role]; if (!col) continue; c.fillStyle = col; c.fillRect(r.x + (o.x - o.w / 2) * r.k, r.y + (o.y - o.h / 2) * r.k, Math.max(1.5, o.w * r.k), Math.max(1.5, o.h * r.k)); }
    c.strokeStyle = '#3fd0ff'; c.lineWidth = 1.5;
    const vx = clamp(view.x, 0, s.w), vy = clamp(view.y, 0, s.h), vx2 = clamp(view.x + W / z, 0, s.w), vy2 = clamp(view.y + H / z, 0, s.h);
    c.strokeRect(r.x + vx * r.k, r.y + vy * r.k, Math.max(3, (vx2 - vx) * r.k), Math.max(3, (vy2 - vy) * r.k));
    c.strokeStyle = '#6a6d73'; c.lineWidth = 1; c.strokeRect(r.x - 3.5, r.y - 3.5, r.w + 7, r.h + 7);
  }
}
function levelThumb(cv, sc) {
  cv.width = 128; cv.height = 72;
  const keep = sceneIx; sceneIx = project.scenes.indexOf(sc); const cam = startCam(); sceneIx = keep;
  const zm = sc.zoom || 1, c = cv.getContext('2d');
  c.save(); c.scale(zm, zm); G.renderStill(cv, project, sc, cam.x, cam.y, 0); c.restore();
}
function toggleLive() { live = !live; toast(live ? 'Live preview on: moving pieces follow their paths' : 'Live preview off'); redraw(); }
function toggleZen() { document.body.classList.toggle('zen'); redraw(); }
function playHere() {
  const list = selected(), W = wrap.clientWidth, H = wrap.clientHeight;
  playSpawn = list.length ? { x: list[0].x, y: list[0].y - list[0].h / 2 - 80 } : ptr.at ? { x: ptr.at.x, y: ptr.at.y } : { x: view.x + W / view.z / 2, y: view.y + H / view.z / 2 };
  if (game) stopPlay(); startPlay();
}
$('viewBtn').addEventListener('click', function () {
  const tick = v => v ? 'On' : 'Off';
  openMenu(this, [['Rulers', function () { rulers = !rulers; redraw(); }, tick(rulers)], ['Minimap', function () { minimap = !minimap; redraw(); }, tick(minimap)], ['Live preview', toggleLive, tick(live) + '  L'], ['Scatter while painting', function () { scatter = !scatter; toast(scatter ? 'Scatter on: painted scenery varies in size and flips' : 'Scatter off'); }, tick(scatter)], ['Paint colours onto new pieces', function () { brush.on = !brush.on; }, tick(brush.on)], null,
    ['Hide the side panels', toggleZen, 'Tab'], ['Fit the whole level', frameAll, 'F'], ['Go to the start view', frameStart]]);
});
$('testBtn').addEventListener('click', function () {
  const tick = v => v ? 'On' : 'Off', flip = k => function () { testOpt[k] = !testOpt[k]; if (game && game.cheat) game.cheat[k] = testOpt[k]; };
  openMenu(this, [['Play from here', playHere, 'P'], ['Play this level from its start', function () { if (game) stopPlay(); startPlay(); }, 'Ctrl+Enter'], null,
    ['No damage', flip('god'), tick(testOpt.god)], ['Slow motion', flip('slow'), tick(testOpt.slow)], ['Show hit boxes while playing', flip('boxes'), tick(testOpt.boxes)]]);
});

/* ---------- level checker ---------- */
function checkLevel(s) {
  const out = [], by = r => s.objects.filter(o => o.role === r), ids = l => l.map(o => o.id), P = o => Object.assign({}, G.ROLES[o.role] && G.ROLES[o.role].p, defOf(o.a).role === o.role ? defOf(o.a).p : null, o.p);
  const players = by('player'), goals = by('goal'), coins = by('coin'), gates = by('gate'), sw = by('switch'), tele = by('teleport'), doors = by('door'), keys = by('key'), foes = by('enemy');
  if (!players.length) out.push({ bad: 1, msg: 'No player. Add a hero from the Library.' });
  if (players.length > 1) out.push({ msg: players.length + ' players: only the first one is used.', ids: ids(players.slice(1)) });
  if (!goals.length) out.push({ bad: 1, msg: 'No finish. Add a flag or portal so the level can end.' });
  for (const g of goals) { const p = P(g); if (p.needAll && !coins.length) out.push({ msg: 'A finish needs every collectible, but the level has none.', ids: [g.id] }); if (p.needFoes && !foes.length) out.push({ msg: 'A finish needs every enemy beaten, but the level has none.', ids: [g.id] }); }
  for (const ch of ['A', 'B', 'C', 'D']) {
    const g = gates.filter(o => !(P(o).need > 0) && P(o).channel === ch), w = sw.filter(o => P(o).channel === ch), t = tele.filter(o => P(o).channel === ch);
    if (g.length && !w.length) out.push({ bad: 1, msg: 'Gate on channel ' + ch + ' has no switch, so it never opens.', ids: ids(g) });
    if (w.length && !g.length) out.push({ msg: 'Switch on channel ' + ch + ' has no gate to open.', ids: ids(w) });
    if (t.length === 1) out.push({ bad: 1, msg: 'Teleporter on channel ' + ch + ' has no partner.', ids: ids(t) });
  }
  if (doors.length > keys.length) out.push({ bad: 1, msg: doors.length + ' locked doors but only ' + keys.length + ' keys.', ids: ids(doors) });
  const off = s.objects.filter(o => o.x < -o.w || o.x > s.w + o.w || o.y < -o.h * 2 || o.y > s.h + o.h);
  if (off.length) out.push({ msg: off.length + (off.length === 1 ? ' piece is' : ' pieces are') + ' outside the level.', ids: ids(off) });
  if (players.length && s.gravity !== false) { const p = players[0], under = s.objects.some(o => (o.role === 'solid' || o.role === 'platform' || o.role === 'crumble' || o.role === 'breakable') && Math.abs(o.x - p.x) < o.w / 2 && o.y > p.y); if (!under) out.push({ bad: 1, msg: 'Nothing solid under the player: they will fall at the start.', ids: [p.id] }); }
  if (s.objects.length > 1500) out.push({ msg: s.objects.length + ' pieces: big levels can run slowly at 4K. Stretch ground blocks instead of placing many small ones.' });
  return out;
}
function levelCheckSection(s) {
  const res = checkLevel(s), box = sec('Level check: ' + s.name);
  if (!res.length) box.appendChild(h('div', { class: 'issue ok' }, h('span', { text: 'No problems found. ' + s.objects.length + ' pieces.' })));
  for (const r of res) box.appendChild(h('button', { class: 'issue' + (r.bad ? ' bad' : ''), type: 'button', title: r.ids ? 'Click to select' : '', onclick: function () { if (!r.ids) return; sel = new Set(r.ids); selChanged(); const o = byId(r.ids[0]); if (o) { view.x = o.x - wrap.clientWidth / view.z / 2; view.y = o.y - wrap.clientHeight / view.z / 2; redraw(); } } }, h('span', { text: r.msg })));
  box.appendChild(h('button', { class: 'wide primary', type: 'button', text: 'Play this level', onclick: togglePlay }));
  return box;
}

/* ---------- level generator ---------- */
const THEMES = {
  meadow: { name: 'Meadow', ground: 't-grass', bg: 'day', music: 'hop', step: 't-cloud', foes: ['en-slime', 'en-frog', 'en-bee'], deco: ['sc-tree', 'sc-bush', 'sc-flower', 'sc-tuft', 'sc-rock'], weather: 'none' },
  autumn: { name: 'Autumn wood', ground: 't-grass', bg: 'autumn', music: 'march', step: 't-log', foes: ['en-snail', 'en-frog', 'en-bird'], deco: ['sc-maple', 'sc-bush', 'sc-mushroom', 'sc-pumpkin', 'sc-rock'], weather: 'leaves' },
  snow: { name: 'Snowfield', ground: 't-snow', bg: 'aurora', music: 'stars', step: 't-cloud', foes: ['en-slime', 'en-bat', 'en-frog'], deco: ['sc-pine', 'sc-snowman', 'sc-crystal', 'sc-igloo', 'sc-rock'], weather: 'snow' },
  desert: { name: 'Desert', ground: 't-sand', bg: 'canyon', music: 'march', step: 't-plank', foes: ['en-crab', 'en-snail', 'en-bee'], deco: ['sc-cactus', 'sc-rock', 'sc-palm', 'sc-pyramid', 'sc-totem'], weather: 'dust' },
  candy: { name: 'Candy land', ground: 't-candy', bg: 'candy', music: 'bounce', step: 't-jelly', foes: ['en-slime', 'en-bee', 'en-frog'], deco: ['sc-lollipop', 'sc-candycane', 'sc-mushroom', 'sc-flower'], weather: 'petals' },
  cave: { name: 'Lava cave', ground: 't-lavarock', bg: 'volcano', music: 'chase', step: 't-girder', foes: ['en-bat', 'en-slime', 'en-spiky'], deco: ['sc-crystal', 'sc-rock', 'sc-torch', 'sc-stalactite'], weather: 'embers' },
  city: { name: 'Rooftops', ground: 't-roof', bg: 'city', music: 'neon', step: 't-girder', foes: ['en-drone', 'en-guard', 'en-bird'], deco: ['sc-lamp', 'sc-bench', 'sc-cone', 'sc-neon', 'sc-barrel'], weather: 'rain' },
  jungle: { name: 'Jungle', ground: 't-leaf', bg: 'jungle', music: 'bounce', step: 't-log', foes: ['en-frog', 'en-bee', 'en-snail'], deco: ['sc-palm', 'sc-bush', 'sc-totem', 'sc-flower', 'sc-tuft'], weather: 'fireflies' },
  tech: { name: 'Space station', ground: 't-tech', bg: 'moon', music: 'stars', step: 't-mesh', foes: ['en-drone', 'en-guard', 'en-turret'], deco: ['sc-terminal', 'sc-satellite', 'sc-barrel', 'sc-gear'], weather: 'none' },
  spooky: { name: 'Haunted hill', ground: 't-cobble', bg: 'spooky', music: 'spooky', step: 't-plank', foes: ['en-ghost', 'en-bat', 'en-spider'], deco: ['sc-grave', 'sc-deadtree', 'sc-pumpkin', 'sc-lamp'], weather: 'fireflies' }
};
function rngOf(seed) { let a = (seed >>> 0) || 1; return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/* Builds a side-view level that is always passable: gaps are at most 3 tiles and steps at most 2. */
function genLevel(o) {
  const th = THEMES[o.theme] || THEMES.meadow, R = rngOf(o.seed), ri = (a, b) => a + Math.floor(R() * (b - a + 1)), pick = l => l[Math.floor(R() * l.length)];
  const cols = Math.round(clamp(o.screens, 2, 12) * 32), hard = o.diff === 'hard' ? 1 : o.diff === 'easy' ? -1 : 0, objs = [], deco = [], top = [];
  const hero = o.hero || 'hero-bot';
  let x = 0, row = 16, lastCheck = 0, n = 0;
  const flat = function (len, safe) {
    objs.push(blk(th.ground, x, row, len, 18 - row + 1));
    for (let i = 1; i < len - 1; i++) if (R() < 0.3) { const d = pick(th.deco), dd = G.CAT_BY_ID[d]; if (dd.w <= len * T) deco.push(SIT.has(d) ? sit(d, x + i, row - 1) : mid(d, x + i, row - 3)); }
    if (!safe && len >= 6) {
      const r = R();
      if (r < 0.34 + hard * 0.1) { const f = pick(th.foes), fd = G.CAT_BY_ID[f], fx = x + ri(3, len - 3); top.push(SIT.has(f) ? sit(f, fx, row - 1, { p: Object.assign({}, fd.p, fd.p.move === 'patrol' ? { range: Math.max(120, (Math.min(fx - x, x + len - fx) - 1.5) * T) } : null) }) : mid(f, fx, row - 4)); }
      else if (r < 0.5 + hard * 0.1) { const sx = x + ri(2, len - 4); top.push(G.makeObject('lv-spikes', (sx + 1) * T, row * T - 30, { w: 240 })); top.push(mid('it-coin', sx, row - 3), mid('it-coin', sx + 1, row - 3)); }
      else if (r < 0.62) { const bx = x + ri(1, len - 3); top.push(blk(R() < 0.5 ? 't-bonus' : 't-break', bx, row - 4, 1, 1), blk('t-bonus', bx + 1, row - 4, 1, 1)); }
      else if (r < 0.74) { const px = x + ri(1, len - 4); top.push(G.makeObject(th.step, (px + 1.5) * T, (row - 3) * T + 35, { w: 360 })); for (let i = 0; i < 3; i++) top.push(mid(i === 1 ? 'it-gem' : 'it-coin', px + i, row - 4)); }
      else if (r < 0.8) top.push(mid(pick(['pu-shield', 'pu-magnet', 'pu-boots', 'pu-double', 'pu-feather']), x + ri(1, len - 2), row - 2));
      else for (let i = 1; i < len - 1; i++) if (R() < 0.5) top.push(mid('it-coin', x + i, row - 1));
    }
    if (x - lastCheck > 26 && !safe && len >= 4) { top.push(sit('lv-check', x + 1, row - 1)); lastCheck = x; }
    x += len;
  };
  flat(8, true);
  top.push(sit('lv-sign', 4, 15, { p: { text: 'A generated level. Run right and reach the flag.' } }));
  while (x < cols - 14 && n++ < 400) {
    const r = R();
    if (r < 0.2 + hard * 0.06) { const g = ri(2, 3); for (let i = 0; i < g; i++) top.push(mid('it-coin', x + i, row - (i === 0 || i === g - 1 ? 3 : 4))); x += g; flat(ri(4, 7)); }
    else if (r < 0.34 && row > 10) { row -= ri(1, 2); flat(ri(4, 8)); }
    else if (r < 0.46 && row < 16) { row = Math.min(16, row + ri(1, 3)); flat(ri(4, 8)); }
    else if (r < 0.54 && x < cols - 30 && !o.simple) { flat(3, true); const g = ri(6, 8); objs.push(G.makeObject('lv-lava', (x + g / 2) * T, 18 * T - 70, { w: g * T, h: 140 })); top.push(G.makeObject(th.step === 't-jelly' ? 't-cloud' : th.step, (x + 1.5) * T, row * T + 30, { w: 360, h: 60, role: 'solid', name: 'Moving step', m: { type: 'slide', dx: (g - 3) * T, dy: 0, period: 4.6, spin: 90 } })); for (let i = 1; i < g; i += 2) top.push(mid('it-coin', x + i, row - 2)); x += g; flat(ri(5, 7), true); }
    else if (r < 0.6 && row > 9 && x < cols - 26) { flat(4, true); top.push(sit('lv-spring', x - 1, row - 1)); row = Math.max(6, row - (o.simple ? ri(2, 3) : ri(3, 5))); flat(ri(6, 9), true); }
    else flat(ri(5, 10));
  }
  flat(cols - x, true);
  top.push(sit('lv-flag', cols - 5, row - 1));
  const all = deco.concat(objs, top, [sit(hero, 2, 15, o.heroP ? { p: o.heroP } : undefined)]);
  return { id: G.uid(), name: o.name || th.name + ' ' + (o.seed % 1000), w: cols * T, h: 18 * T, bg: th.bg, bgTop: '#20232a', bgBottom: '#3a3f4a', gravity: true, music: th.music, weather: th.weather, dark: false, zoom: 1, timeLimit: 0, gravityMul: 1, scroll: 0, objects: all };
}
function generatorDialog() {
  const st = { theme: 'meadow', screens: 4, diff: 'normal', seed: Math.floor(Math.random() * 9000) + 1000 };
  const cv = h('canvas', { style: 'width:100%;aspect-ratio:16/9;border:1px solid var(--line);display:block' }); cv.width = 640; cv.height = 360;
  let sc = null;
  const draw2 = function () { sc = G.normProject({ scenes: [genLevel(st)] }).scenes[0]; G.renderStill(cv, project, sc, 0, 0, 0); };
  const seedIn = numIn('gen-seed', st.seed, function (v) { st.seed = Math.round(v); draw2(); }, { min: 1, max: 999999 });
  dialog('Generate a level', [
    h('p', { text: 'Builds a side-view level you can then edit. Every gap and step can be jumped, so it is always passable.' }), cv,
    kv(field('gen-theme', 'Theme', selIn('gen-theme', st.theme, Object.keys(THEMES).map(k => [k, THEMES[k].name]), function (v) { st.theme = v; draw2(); })),
      field('gen-len', 'Length', h('span', { class: 'two' }, numIn('gen-len', st.screens, function (v) { st.screens = v; draw2(); }, { min: 2, max: 12, step: 1 }), h('span', { class: 'note', text: 'screens' }))),
      field('gen-diff', 'Difficulty', selIn('gen-diff', st.diff, [['easy', 'Easy'], ['normal', 'Normal'], ['hard', 'Hard']], function (v) { st.diff = v; draw2(); })),
      field('gen-seed', 'Seed', h('span', { class: 'two' }, seedIn, h('button', { class: 'wide', type: 'button', text: 'Roll again', onclick: function () { st.seed = Math.floor(Math.random() * 999000) + 1000; seedIn.value = st.seed; draw2(); } }))))
  ], [['Cancel'], ['Add as a new level', function () { project.scenes.splice(sceneIx + 1, 0, sc); sceneIx++; sel.clear(); commit(); refreshAll(); frameStart(); toast('Level added: ' + sc.name); }, 'primary']]);
  draw2();
}

/* ---------- snapshots, merging, more exports ---------- */
const SNAP_KEY = 'gds4k.snapshots.v1';
function readSnaps() { try { const j = JSON.parse(localStorage.getItem(SNAP_KEY) || '[]'); return Array.isArray(j) ? j : []; } catch (e) { return []; } }
function snapshotsDialog() {
  const list = readSnaps(), box = h('div', { class: 'list' });
  if (!list.length) box.appendChild(h('p', { class: 'note', text: 'No snapshots yet. A snapshot is a restore point kept in this browser, without imported pictures.' }));
  list.forEach(function (sn, i) {
    box.appendChild(h('div', { class: 'lrow' }, h('div', { class: 'item', style: 'cursor:default' }, h('span', { class: 't', text: sn.name }), h('span', { class: 'm', text: sn.when })),
      h('button', { class: 'mini', style: 'width:64px', type: 'button', text: 'Restore', onclick: function () { try { const p = G.normProject(JSON.parse(sn.data)); p.assets = project.assets; closeDialog(); setProject(G.normProject(p)); toast('Restored ' + sn.name); } catch (e) { toast('That snapshot could not be read'); } } }),
      h('button', { class: 'mini', style: 'width:56px', type: 'button', text: 'Delete', onclick: function () { list.splice(i, 1); try { localStorage.setItem(SNAP_KEY, JSON.stringify(list)); } catch (e) {} snapshotsDialog(); } })));
  });
  dialog('Snapshots', [h('p', { text: 'Save a restore point before a big change. Up to six are kept in this browser; use File, Save project for a copy you can rely on.' }), box], [['Close'], ['Save a snapshot now', function () {
    const d = new Date(), when = d.toLocaleDateString() + ' ' + d.toLocaleTimeString().slice(0, 5);
    list.unshift({ name: project.name + ' · ' + project.scenes.length + ' levels', when: when, data: JSON.stringify(Object.assign({}, project, { assets: {} })) });
    while (list.length > 6) list.pop();
    try { localStorage.setItem(SNAP_KEY, JSON.stringify(list)); toast('Snapshot saved'); } catch (e) { toast('This browser has no room for another snapshot'); }
  }, 'primary']]);
}
$('fileMerge').addEventListener('change', function () {
  const f = this.files && this.files[0]; this.value = ''; if (!f) return;
  const r = new FileReader();
  r.onload = function () {
    try {
      const j = G.normProject(JSON.parse(String(r.result)));
      for (const k of Object.keys(j.assets)) if (!project.assets[k]) project.assets[k] = j.assets[k];
      for (const sc of j.scenes) { sc.id = G.uid(); project.scenes.push(sc); }
      project = G.normProject(project); commit(); refreshAll(); toast(j.scenes.length + ' levels added from ' + j.name);
    } catch (e) { dialog('That file did not open', [h('p', { text: 'It is not a 4K Game Dev Studio project. Choose a .gds.json file made with File, Save project.' })]); }
  };
  r.readAsText(f);
});
function pngOf(cv) { return new Promise(function (res) { cv.toBlob(function (b) { if (!b) return res(null); b.arrayBuffer().then(buf => res(new Uint8Array(buf))); }, 'image/png'); }); }
async function exportAllPictures() {
  await G.preload(project);
  const entries = [], keep = sceneIx;
  for (let i = 0; i < project.scenes.length; i++) {
    const cv = document.createElement('canvas'); cv.width = VW; cv.height = VH;
    sceneIx = i; const cam = startCam(), zm = S().zoom || 1, c = cv.getContext('2d');
    c.save(); c.scale(zm, zm); G.renderStill(cv, project, S(), cam.x, cam.y, 0); c.restore();
    const png = await pngOf(cv); if (png) entries.push({ name: String(i + 1).padStart(2, '0') + '-' + (S().name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'level') + '-4k.png', data: png });
  }
  sceneIx = keep;
  if (await saveFile(slug() + '-4k-pictures.zip', zipStore(entries), 'application/zip')) toast(entries.length + ' pictures at 3840 × 2160 saved in one zip', 5000);
}
async function exportPanorama() {
  await G.preload(project);
  const s = S(), k = Math.min(1, 15000 / s.w, 8000 / s.h), cv = document.createElement('canvas');
  cv.width = Math.round(s.w * k); cv.height = Math.round(s.h * k);
  const c = cv.getContext('2d'); c.scale(k, k);
  for (let j = 0; j * VH < s.h; j++) for (let i = 0; i * VW < s.w; i++) { c.save(); c.translate(i * VW, j * VH); c.beginPath(); c.rect(0, 0, VW + 1, VH + 1); c.clip(); G.drawBackdrop(c, s, i * VW, j * VH, 0, true); c.restore(); }
  for (const pass of [0, 1, 2]) for (const o of s.objects) { const d = o.depth == null ? 1 : o.depth; if ((d < 1 ? 0 : d > 1 ? 2 : 1) === pass) G.drawObject(c, o, 0, null, project); }
  const png = await pngOf(cv);
  if (png && await saveFile(slug() + '-level-' + (sceneIx + 1) + '-whole.png', new Blob([png], { type: 'image/png' }), 'image/png')) toast('Whole level saved at ' + cv.width + ' × ' + cv.height, 5000);
}
function shortcutsDialog() {
  const keys = h('div', { class: 'keys' });
  for (const k of [['V  B  E  C  H', 'Select, draw, erase, paint, pan'], ['Scroll', 'Zoom in and out'], ['Space + drag', 'Move the view'], ['Arrow keys', 'Nudge the selection (Shift: 1 pixel)'], ['Shift + drag', 'With the draw tool: fill a box with the piece'], ['Alt + drag', 'Drag a copy'], ['Ctrl+D  Ctrl+C  Ctrl+V', 'Duplicate, copy, paste'], ['Ctrl+A', 'Select everything'], ['Ctrl+Z  Ctrl+Shift+Z', 'Undo, redo'], ['Delete', 'Remove'], ['R  M', 'Turn a quarter, flip'], ['[  ]', 'Send back, bring forward'], ['I', 'Pick up the piece under the pointer'], ['G', 'Snap on or off'], ['F  1', 'Fit level, true 4K size'], ['L', 'Live preview on or off'], ['Tab', 'Hide or show the side panels'], ['P', 'Play from the pointer or selection'], ['Ctrl+Enter', 'Play or stop'], ['Ctrl+S', 'Save the project file'], ['?', 'This list']]) keys.appendChild(h('kbd', { text: k[0] })), keys.appendChild(h('span', { text: k[1] }));
  dialog('Keyboard shortcuts', [keys, h('p', { text: 'In a game: arrows or A D to move, Space to jump, Shift to dash, X for the blaster or sword, Up and Down on ladders, Esc to pause.' }),
    h('p', { text: 'Controller in the editor: left stick or D-pad moves a pointer, A places or grabs, B cancels, X changes tool, Y undoes, LB and RB step through the Library, right stick pans, triggers zoom, Start plays, Back opens the File menu, pressing the left stick deletes. In a game: stick or D-pad to move, A jump, X fire, B or RB dash, Start pause.' })]);
}

/* =====================================================================
   MORE STARTER GAMES
   ===================================================================== */
const P_HERO = (extra) => Object.assign({ speed: 840, jump: 3.2, doubleJump: false, shoot: false }, extra);
function tplAdventure() {
  const a = [], roof = 't-rock';
  a.push(sit('sc-palm', 3, 11), sit('sc-palm', 9, 11), sit('sc-shell', 6, 11), sit('sc-coral', 17, 15), sit('sc-seaweed', 20, 15), sit('sc-seaweed', 24, 15), sit('sc-chest', 22, 15), sit('sc-boat', 30, 11, { depth: 0.8 }), sit('sc-lighthouse', 62, 1));
  a.push(blk('t-sand', 0, 12, 15, 6), blk('t-sand', 15, 16, 12, 2), blk('t-sand', 27, 12, 7, 6), blk(roof, 34, 6, 6, 12), blk(roof, 45, 6, 13, 12), blk(roof, 58, 2, 10, 16), blk(roof, 49, 0, 3, 4));
  a.push(blk('lv-water', 15, 12.2, 12, 3.8), blk('mc-ladder', 33, 6, 1, 6), blk('t-crumble', 40, 6, 1, 0.5), blk('t-crumble', 41, 6, 1, 0.5), blk('t-crumble', 42, 6, 1, 0.5), blk('t-crumble', 43, 6, 1, 0.5), blk('t-crumble', 44, 6, 1, 0.5), blk('mc-fan', 54, -2, 4, 8));
  for (const p of [[5, 11], [7, 11], [17, 13], [19, 14], [21, 13], [23, 14], [25, 13], [30, 11], [36, 5], [41, 5], [43, 5], [47, 5], [55, 3], [56, 1]]) a.push(mid('it-coin', p[0], p[1]));
  a.push(mid('it-pearl', 21, 15), mid('it-medal', 38, 4), mid('it-heart', 46, 5));
  a.push(sit('lv-sign', 2, 11, { p: { text: 'Tap Space in water to swim up. Hold Up on a ladder to climb.' } }), sit('lv-sign', 52, 5, { p: { text: 'Fans lift you. Hold right against the wall and ride the wind up.' } }),
    sit('mc-switch', 47, 5, { p: { channel: 'A', mode: 'once', secs: 5 } }), sit('mc-gate', 50, 5, { p: { channel: 'A', invert: false, need: 0 } }), sit('lv-check', 35, 5), sit('lv-portal', 63, 1));
  a.push(mid('en-fish', 20, 15, { p: { move: 'fly', speed: 220, range: 360, stomp: false } }), mid('en-jelly', 25, 14));
  a.push(sit('hero-cat', 1, 11, { p: P_HERO({ wallJump: true, dash: true }) }));

  const b = [];
  b.push(sit('sc-terminal', 3, 15), sit('sc-barrel', 17, 15), sit('sc-gear', 30, 12, { depth: 0.8 }), sit('sc-terminal', 43, 7), sit('sc-neon', 60, 2, { text: 'EXIT' }));
  b.push(blk('t-tech', 0, 16, 6, 2), blk('t-belt', 6, 16, 9, 2, { p: { surface: 'beltR' } }), blk('t-tech', 15, 16, 21, 2), blk('t-tech', 38, 8, 9, 1), blk('t-tech', 50, 3, 22, 1), blk('t-tech', 36, 9, 2, 9));
  b.push(G.makeObject('mc-laser', 11.5 * T, 15 * T, { w: 60, h: 240, p: { on: 1.3, off: 1.7, drop: false } }), blk('t-mesh', 47, 8, 3, 0.3, { role: 'solid', name: 'Lift', m: { type: 'slide', dx: 0, dy: -5 * T, period: 5, ride: true, spin: 90 } }));
  for (const p of [[8, 15], [9, 15], [13, 15], [14, 15], [19, 15], [20, 15], [25, 13], [26, 13], [40, 7], [41, 7], [42, 7], [48, 5], [54, 2], [55, 2], [56, 2], [61, 2]]) b.push(mid('it-coin', p[0], p[1]));
  b.push(mid('pu-shield', 17, 15), mid('pu-power', 52, 2), mid('it-battery', 30, 15), mid('it-battery', 44, 7));
  b.push(sit('lv-sign', 2, 15, { p: { text: 'The belt carries you. Wait for the laser to blink off, or jump it.' } }), sit('lv-sign', 39, 7, { p: { text: 'Stand on the lift and it rises.' } }), sit('mc-tele', 32, 15, { p: { channel: 'B' } }), sit('mc-tele', 39.5, 7, { p: { channel: 'B' } }), sit('lv-check', 41, 7), sit('lv-flag', 68, 2));
  b.push(sit('en-turret', 23, 15, { flip: true, p: { move: 'turret', speed: 0, stomp: false, hp: 2, rate: 2.6, aim: false } }), sit('en-guard', 58, 2, { p: { move: 'patrol', speed: 160, stomp: true, hp: 2, range: 300 } }), sit('en-frog', 64, 2, { p: { move: 'hop', speed: 220, stomp: true } }));
  b.push(sit('hero-cat', 1, 15, { p: P_HERO({ wallJump: true, dash: true }) }));

  const c = [];
  c.push(sit('sc-pine', 4, 15, { color: '#2a6f7f' }), sit('sc-snowman', 9, 15), sit('sc-igloo', 15, 15, { depth: 0.8 }), sit('sc-pine', 30, 15, { color: '#2a6f7f' }), sit('sc-crystal', 36, 15), sit('sc-pine', 52, 12, { color: '#2a6f7f' }));
  c.push(blk('t-snow', 0, 16, 12, 2), blk('t-ice', 12, 16, 10, 2, { p: { surface: 'ice' } }), blk('t-snow', 22, 16, 22, 2), blk('t-snow', 23, 0, 3, 14), blk('t-break', 24, 14, 1, 2), blk('t-snow', 47, 13, 17, 5), blk('t-snow', 36, 6, 1, 7), blk('t-snow', 39, 4, 1, 9));
  c.push(sit('t-shroom', 44.5, 15), cloud(30, 13));
  for (const p of [[5, 15], [6, 15], [14, 15], [16, 15], [18, 15], [20, 15], [27, 15], [28, 15], [31, 12], [45, 11], [50, 12], [51, 12], [56, 12]]) c.push(mid('it-coin', p[0], p[1]));
  c.push(mid('it-medal', 37.5, 5), mid('it-ruby', 37.5, 9), mid('pu-clock', 34, 15), mid('pu-feather', 10, 15), mid('it-heart', 31, 11));
  c.push(sit('lv-sign', 2, 15, { p: { text: 'Beat the clock. Ice is slippery. Press Shift to dash through cracked blocks.' } }), sit('lv-sign', 41, 15, { p: { text: 'Jump on the mushroom and hold jump to bounce high. The narrow shaft behind you is a wall-jump bonus.' } }), sit('lv-check', 27, 15), sit('lv-portal', 60, 12));
  c.push(sit('en-frog', 17, 15, { p: { move: 'hop', speed: 200, stomp: true } }), sit('en-snail', 31, 15, { p: { move: 'patrol', speed: 80, stomp: true, hp: 2, range: 200 } }), sit('en-ram', 55, 12, { flip: true, p: { move: 'charge', speed: 170, stomp: true, hp: 2 } }));
  c.push(sit('hero-cat', 1, 15, { p: P_HERO({ wallJump: true, dash: true }) }));
  const sc = (name, cols, bg, music, objs, ex) => Object.assign(scene(name, cols, 18, bg, true, music, objs), ex);
  return G.normProject({ name: 'Sample game: Deep and High', lives: 4, accent: '#35c3e8', scenes: [sc('Tide Pools', 68, 'beach', 'deep', a, { weather: 'none' }), sc('Gale Works', 72, 'factory', 'neon', b, { weather: 'dust' }), sc('Summit Dash', 64, 'aurora', 'stars', c, { weather: 'snow', timeLimit: 90 })] });
}
function tplPuzzle() {
  const wall = (col, row, cols, rows, ex) => blk('t-tech', col, row, cols, rows, ex), box = function (l, w, hh) { l.push(wall(0, 0, w, 1), wall(0, hh - 1, w, 1), wall(0, 1, 1, hh - 2), wall(w - 1, 1, 1, hh - 2)); };
  const hero = (col, row) => mid('hero-alien', col, row, { p: { speed: 760, jump: 3.2, doubleJump: false, shoot: false } });
  const a = []; box(a, 32, 18);
  a.push(wall(16, 1, 1, 7), wall(16, 10, 1, 7), blk('mc-gate', 16, 8, 1, 2, { p: { channel: 'A', invert: false, need: 0 } }));
  a.push(mid('mc-switch', 12, 9, { w: 120, h: 120, p: { channel: 'A', mode: 'hold', secs: 5 } }), mid('mc-crate', 8, 9), mid('lv-sign', 4, 6, { p: { text: 'Push the crate onto the floor switch. It holds the gate open.' } }), mid('lv-portal', 26, 9));
  for (const p of [[6, 4], [10, 14], [20, 4], [22, 13], [27, 5]]) a.push(mid('it-coin', p[0], p[1]));
  a.push(hero(4, 9));

  const b = []; box(b, 32, 18);
  b.push(wall(10, 1, 1, 12), wall(20, 5, 1, 12), blk('fl-belt', 1, 13, 9, 2, { rot: 0 }), blk('fl-ice', 11, 1, 9, 4), blk('mc-pit', 11, 13, 1, 2), blk('mc-gate', 20, 1, 1, 4, { p: { channel: 'B', invert: false, need: 0 } }));
  b.push(mid('mc-lever', 15, 10, { p: { channel: 'B', mode: 'toggle', secs: 5 } }), mid('mc-tele', 26, 14, { p: { channel: 'C' } }), mid('mc-tele', 4, 3, { p: { channel: 'C' } }), mid('lv-sign', 4, 6, { p: { text: 'The belt slides you past the wall. Mind the pit. Flip the lever to open the top gate.' } }), mid('lv-portal', 26, 4, { p: { needAll: true } }));
  for (const p of [[5, 10], [14, 3], [17, 3], [13, 8], [17, 14], [26, 10]]) b.push(mid('it-gem', p[0], p[1]));
  b.push(mid('en-drone', 24, 8, { p: { move: 'fly', speed: 260, range: 300, stomp: false } }));
  b.push(hero(3, 9));

  const c = []; box(c, 32, 18);
  c.push(wall(11, 1, 1, 6), wall(11, 9, 1, 8), wall(21, 1, 1, 8), wall(21, 11, 1, 6), blk('mc-gate', 11, 7, 1, 2, { p: { channel: 'A', invert: false, need: 0 } }), blk('mc-gate', 21, 9, 1, 2, { p: { channel: 'D', invert: false, need: 0 } }));
  c.push(mid('mc-switch', 8, 8, { w: 120, h: 120, p: { channel: 'A', mode: 'hold', secs: 5 } }), mid('mc-crate', 5, 8), mid('mc-switch', 18, 10, { w: 120, h: 120, p: { channel: 'D', mode: 'hold', secs: 5 } }), mid('mc-crate', 15, 10), wall(25, 1, 1, 8), wall(25, 11, 1, 6), blk('mc-pit', 25, 9, 1, 2), mid('mc-crate', 23, 9.5), mid('it-key', 15, 3), mid('lv-door', 28, 12, { w: 120, h: 120 }), wall(27, 12, 1, 1), wall(29, 12, 1, 1), wall(27, 14, 3, 1), wall(27, 13, 1, 1), wall(29, 13, 1, 1));
  c.push(G.makeObject('mc-laser', 16 * T, 6 * T, { w: 8 * T, h: 50, p: { on: 1.4, off: 2, drop: false } }), mid('lv-sign', 3, 4, { p: { text: 'Two crates, two switches. The third crate fills the pit. The key behind the laser opens the vault.' } }), mid('lv-portal', 28, 4, { p: { needAll: true } }));
  for (const p of [[3, 14], [15, 14], [18, 3], [24, 14], [28, 13]]) c.push(mid('it-gem', p[0], p[1]));
  c.push(hero(3, 8));
  const sc = (name, bg, music, objs) => Object.assign(scene(name, 32, 18, bg, false, music, objs), {});
  return G.normProject({ name: 'Sample game: Crate Works', lives: 3, accent: '#57c27a', scenes: [sc('First Push', 'lab', 'drift', a), sc('Belts and Blink', 'lab', 'bounce', b), sc('The Vault', 'lab', 'spooky', c)] });
}
function tplRunner() {
  const hp = P_HERO({ doubleJump: true, autoRun: true });
  const l1 = genLevel({ theme: 'city', screens: 5, diff: 'easy', seed: 4117, name: 'Rooftop Rush', hero: 'hero-ninja', heroP: hp, simple: true }), l2 = genLevel({ theme: 'cave', screens: 5, diff: 'normal', seed: 8842, name: 'Ember Sprint', hero: 'hero-ninja', heroP: hp, simple: true });
  for (const l of [l1, l2]) { const sg = l.objects.find(o => o.role === 'sign'); if (sg) sg.p = { text: 'You run by yourself. Space jumps, and jumps again in the air. Hold left to brake.' }; }
  return G.normProject({ name: 'Sample game: Night Runner', lives: 4, accent: '#e85fd0', scenes: [l1, l2] });
}
function tplGarden() {
  const hp = P_HERO({ glide: true, pound: true });
  const l1 = genLevel({ theme: 'candy', screens: 4, diff: 'easy', seed: 2203, name: 'Sugar Hills', hero: 'hero-bunny', heroP: hp }), l2 = genLevel({ theme: 'jungle', screens: 5, diff: 'normal', seed: 6071, name: 'Firefly Canopy', hero: 'hero-bunny', heroP: hp });
  l2.dark = true;
  for (const l of [l1, l2]) { const sg = l.objects.find(o => o.role === 'sign'); if (sg) sg.p = { text: 'Hold Space while falling to glide. Press Down in the air to pound cracked and bonus blocks.' }; }
  for (let i = 0; i < 12; i++) l2.objects.unshift(mid('sc-torch', 6 + i * 13, 13));
  return G.normProject({ name: 'Sample game: Glide Garden', lives: 4, accent: '#ff9fb5', scenes: [l1, l2] });
}
function newGameDialog() {
  const pick = function (make, msg) { return function () { closeDialog(); setProject(make()); showCoach(msg); }; };
  const card = (title, text, make, msg) => h('button', { class: 'card', type: 'button', onclick: pick(make, msg) }, h('b', { text: title }), h('span', { text: text }));
  dialog('Start a new game', [
    h('p', { text: 'This replaces the game on the stage. Save it first from the File menu if you want to keep it.' }),
    h('div', { class: 'cards' },
      card('Flag Run', 'Side view. Three run-and-jump levels with slimes, lava, a key and a portal.', tplPlatformer, 'Sample game loaded: Flag Run, three side-view levels. Press Play to try it, then change anything.'),
      card('Deep and High', 'Side view. Swimming, ladders, fans, lifts, lasers, a dash and a timed climb.', tplAdventure, 'Sample game loaded: Deep and High, three levels that use the newer mechanics.'),
      card('Night Runner', 'Side view. The hero runs alone across rooftops and a lava cave: you only jump.', tplRunner, 'Sample game loaded: Night Runner, two auto-run levels.'),
      card('Glide Garden', 'Side view. Gliding and ground pounds through candy hills and a dark, torch-lit jungle.', tplGarden, 'Sample game loaded: Glide Garden. The second level is dark: only lights show the way.'),
      card('Star Courier', 'Top-down. Two fly-and-shoot levels with drones, ghosts and a key gate.', tplTopDown, 'Sample game loaded: Star Courier, two top-down levels. Press Play to try it.'),
      card('Crate Works', 'Top-down puzzles. Push crates onto switches, ride belts, fill pits, open the vault.', tplPuzzle, 'Sample game loaded: Crate Works, three top-down puzzle levels.'),
      card('Empty level', 'One 4K screen with ground, a hero and a finish flag.', tplEmpty, 'Empty level with ground, a robot and a flag. Pick pieces in the Library to build.'))
  ], [['Cancel']]);
}

/* =====================================================================
   CONTROLLER IN THE EDITOR
   Left stick or D-pad moves a pointer over the stage. A is the mouse button (place, grab, drag).
   B cancel, X next tool, Y undo, LB and RB step through the Library, right stick pans,
   triggers zoom, Start plays, Back opens the File menu, press the left stick to delete.
   In a menu or dialog: stick or D-pad moves, A chooses, B closes.
   During a play-test the game reads the controller itself.
   ===================================================================== */
const padEd = { x: 0, y: 0, was: {}, on: false, down: false, t: 0, rep: 0 };
const padCur = h('div', { id: 'padCursor', hidden: true, 'aria-hidden': 'true' }); wrap.appendChild(padCur);
function padEvt(type, pressed) {
  const r = stage.getBoundingClientRect();
  stage.dispatchEvent(new PointerEvent(type, { clientX: r.left + padEd.x, clientY: r.top + padEd.y, pointerId: 77, pointerType: 'mouse', button: 0, buttons: pressed ? 1 : 0, bubbles: true, isPrimary: true }));
}
function padStepPiece(d) {
  const tiles = Array.prototype.slice.call(document.querySelectorAll('#libGrid .tile')); if (!tiles.length) return;
  let i = tiles.findIndex(t => t.dataset.a === armed); i = (i < 0 ? 0 : i + d + tiles.length) % tiles.length;
  arm(tiles[i].dataset.a); renderLibrary(); const el2 = document.querySelector('#libGrid .tile.on'); if (el2 && el2.scrollIntoView) el2.scrollIntoView({ block: 'nearest' });
  toast(defOf(armed).name);
}
function padEditor(now) {
  requestAnimationFrame(padEditor);
  let list = [];
  try { const gs = navigator.getGamepads ? navigator.getGamepads() : []; for (let i = 0; i < gs.length; i++) if (gs[i] && gs[i].connected !== false && gs[i].buttons) list.push(gs[i]); } catch (e) { return; }
  const dt = Math.min(0.05, (now - (padEd.t || now)) / 1000); padEd.t = now;
  if (!list.length) { if (padEd.on) { padEd.on = false; padCur.hidden = true; $('padHelp').hidden = true; } return; }
  let ax = 0, ay = 0, rx = 0, ry = 0; const d = {};
  for (const g of list) {
    const on = i => !!(g.buttons[i] && (g.buttons[i].pressed || g.buttons[i].value > 0.5)), big = (a, b) => Math.abs(b) > Math.abs(a) ? b : a;
    ax = big(ax, g.axes[0] || 0); ay = big(ay, g.axes[1] || 0); rx = big(rx, g.axes[2] || 0); ry = big(ry, g.axes[3] || 0);
    ['a', 'b', 'x', 'y', 'lb', 'rb', 'lt', 'rt', 'back', 'start', 'ls', 'rs', 'du', 'dd', 'dl', 'dr'].forEach((k, i) => { if (on(i)) d[k] = true; });
  }
  const hit = k => d[k] && !padEd.was[k];
  if (!padEd.on) { padEd.on = true; padEd.x = wrap.clientWidth / 2; padEd.y = wrap.clientHeight / 2; $('padHelp').hidden = false; toast('Controller connected. A places or grabs, Start plays.', 4000); }
  if (game) { padCur.hidden = true; if (padEd.down) { padEd.down = false; } padEd.was = d; return; }          // the game has the controller
  const over = menuEl || (!$('veil').hidden ? $('dlg') : null);
  if (over) {
    padCur.hidden = true;
    const items = Array.prototype.slice.call(over.querySelectorAll('button,select,input,textarea,[role=menuitem]')).filter(n => !n.disabled && n.offsetParent !== null);
    const dir = d.dd || d.dr || ay > 0.5 || ax > 0.5 ? 1 : d.du || d.dl || ay < -0.5 || ax < -0.5 ? -1 : 0;
    if (dir && now > padEd.rep) { const i = items.indexOf(document.activeElement); const n = items[(i < 0 ? (dir > 0 ? 0 : items.length - 1) : i + dir + items.length) % items.length]; if (n) n.focus(); padEd.rep = now + (padEd.rep ? 160 : 340); }
    if (!dir) padEd.rep = 0;
    if (hit('a')) { const f = document.activeElement; if (f && over.contains(f)) f.click(); else if (items[0]) items[0].focus(); }
    if (hit('b') || hit('back')) { if (menuEl) closeMenu(); else closeDialog(); }
    padEd.was = d; return;
  }
  padCur.hidden = false;
  let moved = false;
  const mag = Math.hypot(ax, ay);
  if (mag > 0.2) { const sp = 1100 * mag * mag * dt / mag; padEd.x += ax * sp; padEd.y += ay * sp; moved = true; }
  const sx = d.dr ? 1 : d.dl ? -1 : 0, sy = d.dd ? 1 : d.du ? -1 : 0;
  if ((sx || sy) && now > padEd.rep) { const st = Math.max(6, grid * view.z); padEd.x += sx * st; padEd.y += sy * st; moved = true; padEd.rep = now + (padEd.rep ? 90 : 300); }
  if (!sx && !sy) padEd.rep = 0;
  const W = wrap.clientWidth, H = wrap.clientHeight;
  for (const e of [['x', W], ['y', H]]) { const v = padEd[e[0]]; if (v < 24) { view[e[0]] -= (24 - v) / view.z; padEd[e[0]] = 24; redraw(); } else if (v > e[1] - 24) { view[e[0]] += (v - e[1] + 24) / view.z; padEd[e[0]] = e[1] - 24; redraw(); } }
  if (Math.hypot(rx, ry) > 0.25) { view.x += rx * 1400 * dt / view.z; view.y += ry * 1400 * dt / view.z; redraw(); moved = true; }
  if (d.rt) { zoomAt(1 + dt * 1.6, padEd.x, padEd.y); moved = true; }
  if (d.lt) { zoomAt(1 - dt * 1.4, padEd.x, padEd.y); moved = true; }
  padCur.style.transform = 'translate(' + Math.round(padEd.x) + 'px,' + Math.round(padEd.y) + 'px)'; padCur.classList.toggle('down', !!d.a);
  if (hit('a')) { padEvt('pointerdown', true); padEd.down = true; }
  else if (moved) padEvt('pointermove', padEd.down);
  if (!d.a && padEd.down) { padEvt('pointerup', false); padEd.down = false; }
  if (hit('b')) { if (tool !== 'select') setTool('select'); else if (sel.size) { sel.clear(); selChanged(); } }
  if (hit('x')) setTool(tool === 'select' ? 'draw' : tool === 'draw' ? 'erase' : tool === 'erase' ? 'paint' : 'select');
  if (hit('y')) undo();
  if (hit('lb')) padStepPiece(-1);
  if (hit('rb')) padStepPiece(1);
  if (hit('ls')) del();
  if (hit('rs')) frameAll();
  if (hit('back')) $('fileBtn').click();
  if (hit('start')) togglePlay();
  padEd.was = d;
}
requestAnimationFrame(padEditor);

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
  if (!project) { project = tplPlatformer(); fresh = true; }
  setProject(project, true);
  if (data && typeof data.sceneIx === 'number') sceneIx = clamp(data.sceneIx | 0, 0, project.scenes.length - 1);
  refreshAll();
  requestAnimationFrame(function () { frameStart(); loop(); });
  if (fresh) showCoach('Sample game loaded: Flag Run, three levels. Press Play to try it, then change anything. File, New game starts something else.');
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { renderLibrary(); redraw(); });
}
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) hot.snapshot(function () {
  const big = JSON.stringify(project.assets).length > 600000;      // pictures stay in browser storage; the levels travel
  return { project: big ? Object.assign({}, project, { assets: {} }) : project, assetsFrom: big ? 'saved' : '', sceneIx: sceneIx };
});
if (hot && hot.ready) hot.ready(start); else start((hot && hot.data) || {});

/* for automated checks */
window.__gds = { get project() { return project; }, get sceneIx() { return sceneIx; }, get sel() { return Array.from(sel); }, view: view, templates: { platformer: tplPlatformer, topdown: tplTopDown, empty: tplEmpty, adventure: tplAdventure, puzzle: tplPuzzle, runner: tplRunner, garden: tplGarden }, genLevel: genLevel, checkLevel: checkLevel, THEMES: THEMES, setProject: setProject, toWorldScreen: toScreen, startPlay: startPlay, stopPlay: stopPlay, goScene: function (i) { sceneIx = i; sel.clear(); refreshAll(); frameStart(); } };
})();
