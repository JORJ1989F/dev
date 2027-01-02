"""Takes the 3D studio (its files, as they came) and makes the 3D half of the joined studio: python3 tools/merge3d.py <folder> engine3d
Every change is listed here, and the script stops if one no longer fits, so a newer 3D studio can be joined the same way.
Produced by Jack Orville Rose Jr."""
import json, re, sys, pathlib, shutil
src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2]); shutil.rmtree(out, True); out.mkdir(parents=True)
IDS = 'bar bProj pName pState gEdit bUndo bRedo tools bPlay bHere gPlay bRestart bMute bRec bFull bRes bPhoto bExport bShare bHelp main left right tabs lbody rbody view c load lp lt hint grid2 toast openFile menu libSearch'.split()
files = {}
for f in sorted(src.glob('*.js')): files[f.name] = f.read_text()
def sub(name, old, new, n=1):
    s = files[name]; k = s.count(old)
    if k != n: sys.exit('%s: expected %d of this, found %d:\n%s' % (name, n, k, old[:160]))
    files[name] = s.replace(old, new)
def cut(name, start, end, new):                      # from the start of one line to the start of another
    s = files[name]; a = s.find(start); b = s.find(end, a + 1)
    if a < 0 or b < 0 or s.count(start) != 1: sys.exit('%s: cannot find %s ... %s' % (name, start[:80], end[:80]))
    files[name] = s[:a] + new + s[b:]
for k in files: files[k] = re.sub(r'\bGDS\b', 'GDS3', files[k])

# ---- the editor becomes one half of the joined editor
E = 'editor.js'
files[E] = re.sub(r"#(" + '|'.join(sorted(IDS, key=len, reverse=True)) + r")(?![\w-])", r'#\g<1>3', files[E])
sub(E, "id: 'menu'", "id: 'menu3'"); sub(E, "id: 'libSearch'", "id: 'libSearch3'")
sub(E, 'document.body.append(m)', 'G.pop.append(m)'); sub(E, 'document.body.append(d)', 'G.pop.append(d)')
sub(E, "document.querySelectorAll('.lib button')", "document.querySelectorAll('#main3 .lib button')")
sub(E, "let orb_", "let orb_", 0)
cut(E, 'async function save() {', 'function thumb() {', '''async function save() { if (!P || game) return; P.view = viewOf(); G.shell.changed(); state('Kept in this browser'); }
''')
sub(E, "const state = s => { $('#pState3').textContent = s; }", "const state = s => { G.shell.state(s); }")
sub(E, 'function open(p) { P = p; if (P.levels) { P.levels = P.levels.map((l, i) => ({ name: l.name || \'Level \' + (i + 1), ...l })); P.at = P.at || 0; }', '''/* a whole game goes to the shell, which cuts it into levels. show() puts one level on this stage. */
const open = p => G.shell.game(p);
function show(p) { P = p;''')
cut(E, 'function play() {\n', 'const playIcon =', '''const play = () => G.shell.play(), begin = () => G.shell.again();
let here = null;
/* the shell borrows the view while a game runs, 3D levels included */
function lend() { if (game) return LOAN; cancelPlace(); quiet(); sel.clear(); marks(); tc.detach(); roadHandles(); world.terrain.u.uCur.value.w = 0; hint(''); if (P) P.view = viewOf(); hand && hand.clear(); if (gridH) gridH.visible = false; world.editor = false; game = 1; return LOAN; }
function giveBack() { if (!game) return; game = null; if (rec) record(); view.prepend(cv); if (gridH) gridH.visible = true; world.editor = true; if (P) { world.load(P); setView(P.view); marks(); gizmo(); roadHandles(); } size(); wake(80); }
const LOAN = { get world() { return world; }, get screen() { return world.screen; }, get sfx() { return sfx; }, cv, done: giveBack };
''')
sub(E, "(game || document.body.classList.contains('playing') ? svg('stop') + 'Stop' : svg('play') + 'Play')", "svg('play') + 'Play'")
sub(E, "function size() { const r = view.getBoundingClientRect(); if (r.width < 2) return;", "function size() { if (game) return; const r = view.getBoundingClientRect(); if (r.width < 2) return;")
cut(E, 'const KEYS = G.LEVEL_KEYS, stash =', '/* ---------------- ready-made maps */', '''const stash = () => { P.view = viewOf(); G.shell.changed(); }, goLevel = i => G.shell.go(i), addLevel = copy => G.shell.add(copy);
function levelList() { const L = G.shell.levels(), at = G.shell.at(); return [el('div', { class: 'list' }, L.map((l, i) => el('div', { class: 'row lv' + (i === at ? ' on' : '') }, el('button', { on: { click: () => goLevel(i) } }, el('span', { class: 'kd', textContent: l.d3 ? '3D' : '2D' }), `${i + 1}. ${l.name}`)))), text('Name of this level', L[at].name, v => { G.shell.rename(v); drawLeft(); }), el('div', { class: 'btns' }, btn('Add a 3D level', () => addLevel()), btn('Add a 2D level', () => G.shell.add2()), btn('Copy this level', () => addLevel(true)), btn('Generate a level', () => genDialog()), btn('Add a kart race', () => kartDialog()), L.length > 1 ? btn('Earlier', () => G.shell.move(-1)) : null, L.length > 1 ? btn('Later', () => G.shell.move(1)) : null, L.length > 1 ? btn('Delete this level', () => G.shell.drop(), 'del') : null), note('Levels play in this order, 2D and 3D alike. A goal, or the rule "Go to the next level", moves on. Hearts, score and items come along.')].filter(Boolean); }

''')
sub(E, "function addLevelFrom(p) { if (!P.levels)", "function addLevelFrom(p) { return G.shell.addFrom(p); }\nfunction addLevelFrom0(p) { if (!P.levels)")
sub(E, "const TABS = [['add', 'Add'], ['objects', 'Objects'], ['world', 'World'], ['sound', 'Sound'], ['game', 'Game'], ['edit', 'Edit', 1]];", "const TABS = [['add', 'Library'], ['levels', 'Levels'], ['objects', 'Layers'], ['world', 'World'], ['sound', 'Sound'], ['game', 'Rules'], ['edit', 'Edit', 1]];")
sub(E, "world: worldTab, sound: soundTab, game: gameTab,", "levels: () => [H('Levels'), ...levelList(), ...G.shell.extra(el, btn, note, H)], world: worldTab, sound: soundTab, game: gameTab,")
sub(E, "H('Levels'), ...levelList(), H('Check')", "H('Check')")
sub(E, "P.name = v || 'Untitled'; title(); commit(); })", "G.shell.title(v || 'Untitled'); title(); commit(); })")
sub(E, "const p = JSON.parse(JSON.stringify(x.data)); open(p); later(); toast(x.name + ' is back');", "const p = JSON.parse(JSON.stringify(x.data)); show(p); later(); toast(x.name + ' is back');")
sub(E, "dialog('Export', el('div', { class: 'ex' }, row('Web page', 'One HTML file that plays anywhere, even offline.', 'Get web page', () => G.exportWeb(clean())), row('Web app', 'A zip with separate models, textures, code and icons. Put it on any web host. Players can install it and play offline.', 'Get web app', s => G.exportApp(world, clean(), Math.min(2048, +o.tex), s)), row('Godot project', 'A zip for Godot 4.3 or newer, with a real scene, models and scripts you can edit.', 'Get Godot zip', s => G.exportGodot(world, clean(), +o.tex, s), opts('Textures', o.tex, texs, v => { o.tex = v; store.set('gtex', v); })),", "dialog('Export 3D models and pictures', el('div', { class: 'ex' }, row('This 3D level as a web app with its models', 'A zip with this one level, its models, textures, code and icons as separate files, so each can be swapped.', 'Get level zip', s => G.exportApp(world, clean(), Math.min(2048, +o.tex), s)), row('This 3D level as a Godot project', 'A zip with just this level: a real scene, models and scripts you can edit. File, Export Godot project gives the whole game.', 'Get Godot zip', s => G.exportGodot(world, clean(), +o.tex, s), opts('Textures', o.tex, texs, v => { o.tex = v; store.set('gtex', v); })),")
sub(E, "row('Project file', 'Keep a backup, or open it on another computer.', 'Get project', () => {", "row('This 3D level as a project file', 'Open it here again as a game of its own, or add it to another game.', 'Get level', () => {")
sub(E, "    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); return play(); } if (game", "    if (!G.on) return; if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); return play(); } if (game")
sub(E, "document.body.classList.add('playing')", "", 0)
sub(E, "const p = centre(); here = [p.x, p.y + .1, p.z]; play(); }", "const p = centre(); G.shell.play([p.x, p.y + .1, p.z]); }")
sub(E, "open(p); later(); toast(p.name + ' opened'); } catch (_)", "open(p); toast(p.name + ' opened'); } catch (_)")
sub(E, "addEventListener('visibilitychange', () => { if (document.hidden && P && !game && $('#pState3').textContent === 'Saving') { clearTimeout(saveT); save(); } });", "addEventListener('visibilitychange', () => { if (document.hidden && P && !game && G.on) { clearTimeout(saveT); save(); } });")
sub(E, "  requestAnimationFrame(frame); const ms = Math.max(0, t - lt); if (document.hidden || G.busy) { lt = t; return; } if (!game) padEdit(Math.min(.05, (t - pdT) / 1000)); else pdB = null; pdT = t; if (game) { lt = t; const dt = Math.min(.1, ms / 1000); game.tick(dt); world.screen.render(dt); if (world.screen.pace(ms)) resText(); return; }", "  requestAnimationFrame(frame); const ms = Math.max(0, t - lt); if (document.hidden || G.busy || game || !G.on) { lt = pdT = t; pdB = null; return; } padEdit(Math.min(.05, (t - pdT) / 1000)); pdT = t;")
s = files[E]; a = s.index("let p = null; const last = store.get('last');"); b = s.index("window.STUDIO = {", a); files[E] = s[:a] + "size(); $('#load3').remove(); requestAnimationFrame(frame); " + s[b:]
sub(E, "group, ungroup, mirror,", "wake, hearSong, hearSound, importSong, importSound, takeMedia, photo, show, lend, giveBack, stash, thumb, picture: (id, w, t) => picture(id, w, t), DB, Cloud, dialog, H, el, btn, note, toast, drawLeft, drawRight, setTab: t => { tab = t; drawLeft(); }, resetSize: size, get hist() { return [hi, hist.length]; }, cancelPlace, help, resMenu, record, exportDialog: exporter, checkDialog, versions, quiet, get busy() { return !!game; }, group, ungroup, mirror,")
sub(E, "boot().catch(e => { console.error(e); const l = $('#load3'); if (l) l.replaceChildren(el('b', { textContent: 'The studio could not start' }), el('span', { textContent: String(e.message || e) })); });", '''/* one model as a see-through picture, for the 2D levels: seen from the side, the way 2D pieces are */
async function picture(id, w = 512, turn) {
  const a = G.ASSETS[id], r = world.r, g = new T.Group(), G0 = G.geo(id), nodes = {}, S = new T.Scene(); const l = new T.DirectionalLight('#fff4e0', 3.2); l.position.set(3, 5, 4); const l2 = new T.DirectionalLight('#cfe0ff', .8); l2.position.set(-4, 2, -2); S.add(l, l2, new T.HemisphereLight('#dfeaff', '#8a8478', 1.3));
  for (const n of G0.nodes) { const m = n.geo.attributes.position.count ? new T.Mesh(n.geo, a.zone ? new T.MeshBasicMaterial({ color: a.zone, transparent: true, opacity: .45 }) : world.materials({}, n, a)) : new T.Group(); m.position.set(...n.pos); nodes[n.name] = m; (n.parent ? nodes[n.parent] : g).add(m); } if (a.rig === 'human' && nodes.ArmL) { nodes.ArmL.rotation.z = .2; nodes.ArmR.rotation.z = -.2; }
  g.rotation.y = turn ?? (a.rig === 'car' || a.rig === 'fly' || a.group === 'Racing' ? 1.45 : a.rig ? .85 : .5); S.add(g); g.updateMatrixWorld(true); const b = new T.Box3().setFromObject(g), s = b.getSize(new V3()), c = b.getCenter(new V3()), k = w / Math.max(s.x, s.y, .01), W = Math.max(8, Math.round(s.x * k)), H2 = Math.max(8, Math.round(s.y * k)), cam = new T.OrthographicCamera(-s.x / 2, s.x / 2, s.y / 2, -s.y / 2, .01, s.z + 20); cam.position.set(c.x, c.y, b.max.z + 5); cam.lookAt(c.x, c.y, c.z);
  const rt = new T.WebGLRenderTarget(W * 2, H2 * 2, { samples: 4 }), o = [r.getRenderTarget(), r.toneMapping], ca = r.getClearAlpha(); r.shadowMap.autoUpdate = false; r.setRenderTarget(rt); r.setClearAlpha(0); r.toneMapping = T.NoToneMapping; r.clear(); r.render(S, cam); const px = new Uint8Array(W * H2 * 16); r.readRenderTargetPixels(rt, 0, 0, W * 2, H2 * 2, px); r.setRenderTarget(o[0]); r.toneMapping = o[1]; r.setClearAlpha(ca); r.shadowMap.autoUpdate = true; rt.dispose();
  const img = new ImageData(W, H2); for (let y = 0; y < H2; y++) for (let x = 0; x < W; x++) { let R = 0, Gg = 0, B = 0, A = 0; for (const v of [0, 1]) for (const u of [0, 1]) { const i = (((H2 - 1 - y) * 2 + v) * W * 2 + x * 2 + u) * 4; R += px[i]; Gg += px[i + 1]; B += px[i + 2]; A += px[i + 3]; } const j = (y * W + x) * 4, f = q => { const l = A ? q / A : 0; return 255 * Math.pow(l * 1.05 / (l * .28 + .86), .4545); }; img.data[j] = f(R); img.data[j + 1] = f(Gg); img.data[j + 2] = f(B); img.data[j + 3] = A / 4; }
  const cvs = el('canvas', { width: W, height: H2 }); cvs.getContext('2d').putImageData(img, 0, 0); return { url: cvs.toDataURL('image/png'), w: W, h: H2, meters: [s.x, s.y], name: a.name };
}
G.ready = boot().catch(e => { console.error(e); const l = $('#load3'); if (l) l.replaceChildren(el('b', { textContent: 'The 3D side could not start' }), el('span', { textContent: String(e.message || e) })); throw e; });''')

sub(E, "function soundTab() {", "const gset = () => P.cam ? new Proxy(P.game, { get: (t, k) => k in P.cam ? P.cam[k] : t[k], set: (t, k, v) => { if (k in P.cam) P.cam[k] = v; else t[k] = v; return true; } }) : P.game;\nfunction soundTab() {")
sub(E, "X = Object.entries(a.sounds || {}), g = P.game,", "X = Object.entries(a.sounds || {}), g = gset(),")
sub(E, "songPick(P.levels ? 'This level' : 'The level',", "songPick('This level',")
sub(E, "['Games', projects]", "['Games', () => G.shell.gallery()]")
sub(E, "$('#bRedo3').disabled = hi >= hist.length - 1; };", "$('#bRedo3').disabled = hi >= hist.length - 1; G.shell.sync(); };")
sub(E, "async function photo(w = 3840, h = 2160) {", "async function photo(w = 3840, h = 2160, keep) {")
sub(E, "await G.saveFile(slug(P.name) + (w > 3840 ? '-8K' : '-4K') + '.png', b);", "if (keep) return b; await G.saveFile(slug(P.name) + (w > 3840 ? '-8K' : '-4K') + '.png', b);")
sub(E, "btn('Write a song', writeDialog),", "btn('Take a 2D tune', () => G.shell.tunes()), btn('Write a song', writeDialog),")
sub(E, "btn('Import sounds', () => pickFile('audio/*', importSound, true))", "btn('Import sounds', () => pickFile('audio/*', importSound, true)), btn('Take a 2D sound', () => G.shell.noises())")
sub('maps.js', 'at: [12, 8]', 'at: [24, 8]')          # River valley: the hero stood in the stream and lost every heart
# ---- mechanics of the 2D half as abilities of 3D objects (tools/rt-from2d.js)
sub('export.js', "if (b.t === 'spawner') {", "if (b.t === 'moves' && b.clouds) s.add('cloudplat'); if (b.t === 'tricks' && b.summon) s.add('slime'); if (b.t === 'twist') { if (b.rise) s.add('f2_lavasea'); if (b.gifts) s.add('star'); if (b.arrivals) s.add('goblin'); } if (b.t === 'spawner') {")
sub('export.js', "'rt-audio.js', ...(fight ?", "'rt-audio.js', ...(levels(p).some(l => l.objects.some(o => /^f2_/.test(o.asset) || (o.b || []).some(b => ['moves', 'guard', 'weapon', 'tricks', 'field', 'cannon', 'twist', 'camspot'].includes(b.t)))) ? ['rt-from2d.js'] : []), ...(fight ?")
sub(E, "Object.entries(G.BEH).filter(([k]) => !(o.b || []).some(b => b.t === k)).map(([k, d]) => el('option', { value: k, textContent: d.name }))", "Object.entries(G.BEH).filter(([k, d]) => !d.from2 && !(o.b || []).some(b => b.t === k)).map(([k, d]) => el('option', { value: k, textContent: d.name })), el('optgroup', { label: 'From the 2D side' }, Object.entries(G.BEH).filter(([k, d]) => d.from2 && !(o.b || []).some(b => b.t === k)).map(([k, d]) => el('option', { value: k, textContent: d.name })))")
# a camera spot where the 3D view is right now
sub(E, "H('Camera'), pick('View', g.camera, VIEWS, v => S('camera', v)),", "H('Camera'), pick('View', g.camera, VIEWS, v => S('camera', v)), btn('Place a camera spot here', () => { const c = world.cam, e = new T.Euler().setFromQuaternion(c.quaternion.clone().multiply(new T.Quaternion(0, 1, 0, 0)), 'YXZ'), o = addAt('f2_camera', c.position.clone(), { r: [+(e.x * 180 / Math.PI).toFixed(1), +(e.y * 180 / Math.PI).toFixed(1), 0], name: 'Camera spot' }); select([o.id]); commit(); toast('The camera moves here when the hero is near. Change when, and what it looks at, on the right.', 5); }, 'wide'),")
# a stomp needs the feet to be near the enemy, not anywhere above it
sub('rt-game.js', "if (P.v.y < -1.5 && P.p.y > e.p.y + e.h * .45) {", "if (P.v.y < -1.5 && P.p.y > e.p.y + e.h * .45 && P.p.y < e.p.y + e.h + .6) {")
# ---- the 500 extra colours, shared by both kinds of level
sub(E, "on: { click: () => { paint(c, true); drawRight(); } } }))), colour('Any color',", "on: { click: () => { paint(c, true); drawRight(); } } }))), G.shell.colours(c => { paint(c, true); drawRight(); }), colour('Any color',")
sub(E, "reskin(L, k => { for (const p of parts) if (p === q || p.tint && p.color === q.color) k[p.key] = { ...k[p.key], c }; }); drawRight(); } } }))), pick('Whole model',", "reskin(L, k => { for (const p of parts) if (p === q || p.tint && p.color === q.color) k[p.key] = { ...k[p.key], c }; }); drawRight(); } } }))), G.shell.colours(c => { const q = parts.find(p => p.tint) || parts[0]; reskin(L, k => { for (const p of parts) if (p === q || p.tint && p.color === q.color) k[p.key] = { ...k[p.key], c }; }); drawRight(); }), pick('Whole model',")
# ---- 2D pieces in the 3D library, as solid cut-outs
sub(E, "s.value = lib.q;\n  const tile", "s.value = lib.q; if (lib.g === '2D pieces') return [s, groupPick(), ...G.shell.pieces(lib.q, id => startPlace(id), el, note)];\n  const tile")
sub(E, "['My models', 'My models'],", "['2D pieces', '2D pieces (' + G.shell.pieceCount() + ')'], ['My models', 'My models'],")
sub(E, "L.length > 60 ? end : null].filter(Boolean);", "L.length > 60 ? end : null, ...(lib.g === 'All' && lib.q ? G.shell.pieces(lib.q, id => startPlace(id), el, note, true) : [])].filter(Boolean);")
sub(E, ".filter(a => (lib.g === 'All' || a.group === lib.g) &&", ".filter(a => !a.cut && (lib.g === 'All' || a.group === lib.g) &&")
sub(E, "Object.values(G.ASSETS).filter(a => !a.variant).length.toLocaleString('en-US')", "Object.values(G.ASSETS).filter(a => !a.variant && !a.cut).length.toLocaleString('en-US')")
sub('rt-kit.js', "G.useVariants = p => { for", """/* a 2D piece as a solid cut-out: its picture in cells, given some thickness. c.px is runs of cells, "count x color", 0 is empty. */
G.cut = c => { if (A[c.id]) return A[c.id]; return A[c.id] = { id: c.id, name: c.name, group: '2D pieces', cut: 1, beh: c.b || [], src: G.KIT, build: k => {
  const W = c.w, H = c.h, g = new Uint8Array(W * H), s = c.m / Math.max(W, H), d = c.d / 2, col = c.pal.map(h => C(h)), P = [], N = [], X = [], I = []; let i = 0; for (const r of c.px.split(' ')) { const q = r.split('x'); g.fill(+q[1], i, i += +q[0]); }
  const at = (x, y) => x < 0 || y < 0 || x >= W || y >= H ? 0 : g[y * W + x], quad = (v, n, q, f) => { const b = P.length / 3, z = col[q - 1]; for (const p of v) { P.push((p[0] - W / 2) * s, (H - p[1]) * s, p[2]); N.push(...n); X.push(z.r * f, z.g * f, z.b * f); } I.push(b, b + 1, b + 2, b, b + 2, b + 3); };
  const done = new Uint8Array(W * H); for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = at(x, y); if (!q || done[y * W + x]) continue; let w = 1, h = 1; while (at(x + w, y) === q && !done[y * W + x + w]) w++; grow: while (y + h < H) { for (let j = 0; j < w; j++) if (at(x + j, y + h) !== q || done[(y + h) * W + x + j]) break grow; h++; } for (let v = 0; v < h; v++) done.fill(1, (y + v) * W + x, (y + v) * W + x + w); quad([[x, y + h, d], [x + w, y + h, d], [x + w, y, d], [x, y, d]], [0, 0, 1], q, 1); quad([[x + w, y + h, -d], [x, y + h, -d], [x, y, -d], [x + w, y, -d]], [0, 0, -1], q, 1); }
  for (const u of [-1, 1]) { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const q = at(x, y); if (!q || at(x, y + u)) continue; let w = 1; while (at(x + w, y) === q && !at(x + w, y + u)) w++; const Y = u < 0 ? y : y + 1; quad(u < 0 ? [[x, Y, d], [x + w, Y, d], [x + w, Y, -d], [x, Y, -d]] : [[x, Y, -d], [x + w, Y, -d], [x + w, Y, d], [x, Y, d]], [0, -u, 0], q, .82); x += w - 1; }
    for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) { const q = at(x, y); if (!q || at(x + u, y)) continue; let h = 1; while (at(x, y + h) === q && !at(x + u, y + h)) h++; const Z = u < 0 ? x : x + 1; quad(u > 0 ? [[Z, y + h, d], [Z, y + h, -d], [Z, y, -d], [Z, y, d]] : [[Z, y + h, -d], [Z, y + h, d], [Z, y, d], [Z, y, -d]], [u, 0, 0], q, .74); y += h - 1; } }
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new T.Float32BufferAttribute(N, 3)); o.setAttribute('color', new T.Float32BufferAttribute(X, 3)); o.setIndex(I); k.add(o, 'plain', '#fff', { part: 1 }); if (!(c.b || []).some(b => /^(goal|checkpoint|collect|teleport|powerup|zone|ladder|bounce|boost|hazard|heal)$/.test(b.t))) k.cbox(0, H * s / 2, 0, W * s, H * s, Math.max(c.d, .2));
} }; };
G.useVariants = p => { for (const c of p.cuts || []) G.cut(c); for""")
# ---- the song editor opens over the joined page
sub('songed.js', 'document.body.append(d)', 'G.pop.append(d)')

# ---- a 3D level tells the shell when it is paused, won or lost
g = 'rt-game.js'
sub(g, "  end(win, text, title) { if (this.state === 'end') return;", "  end(win, text, title) { if (this.state === 'end') return; if (this.o.shell) this.won = win;")
sub(g, "this.after(win ? .9 : .3, () => this.hud.card(title ||", "if (this.o.shell) { this.after(win ? 1.4 : .9, () => this.o.shell.end(win, text, title)); return; } this.after(win ? .9 : .3, () => this.hud.card(title ||")
sub(g, "  pause(v) { this.paused = v; if (v) {", "  pause(v) { if (this.o.shell && v && !this.paused) { this.paused = v; this.sfx.stop(); if (document.pointerLockElement) document.exitPointerLock(); this.o.shell.pause(); return; } this.paused = v; if (v) {")

# ---- its files live in the engine3d folder, and the joined exports need a few of its helpers
sub('tabs.js', "s.src = 'vendor/tab-reader.min.js'", "s.src = 'engine3d/vendor/tab-reader.min.js'")
sub('godot.js', "s.src = 'vendor/ogg-writer.min.js'", "s.src = 'engine3d/vendor/ogg-writer.min.js'")
sub('export.js', "const r = await fetch(f); if (!r.ok) throw new Error('the game engine", "const r = await fetch('engine3d/' + f); if (!r.ok) throw new Error('the game engine")
sub('export.js', "const E = s => String(s)", "G.srcs = srcs; G.codeOf = get; const E = s => String(s)")
sub('export.js', "G.webPage = async p =>", "G.withMedia = withMedia; G.webPage = async p =>")
sub(g, "G.extTex = ext; } catch (_) { } G.boot(p);", "G.extTex = ext; } catch (_) { } (G.bootWith || G.boot)(p);")
sub(g, "p = await (await fetch(file)).json(); const pic", "if (file) p = await (await fetch(file)).json(); const pic")

sub('rt-audio.js', "this.mb.gain.value = (v.music ?? .7) * (this.duck ?? 1);", "this.mb.gain.value = this.musicOff ? 0 : (v.music ?? .7) * (this.duck ?? 1);")

# ---- look: one theme for both halves
css = (src / 'studio.css').read_text()
css = re.sub(r"#(" + '|'.join(sorted(IDS, key=len, reverse=True)) + r")(?![\w-])", r'#\g<1>3', css)
css = re.sub(r'/\*.*?\*/', '', css, flags=re.S)
def selectors(t):                                     # split at commas that are not inside brackets
    o, d, c = [], 0, ''
    for ch in t:
        if ch in '([': d += 1
        if ch in ')]': d -= 1
        if ch == ',' and d == 0: o.append(c); c = ''
        else: c += ch
    return o + [c]
def fix(sel):
    s = sel.strip()
    if s in ('html', 'body') or s.startswith(':root'): return None
    if s.startswith('*'): return '.ed3 ' + s
    if '.playing' in s: return None
    if re.match(r'#(main3|bar3)(?![\w-])', s): return s
    return '.ed3 ' + s
def walk(t):
    o, i = '', 0
    while i < len(t):
        j = t.find('{', i)
        if j < 0: break
        head = t[i:j].strip(); d, k = 1, j + 1
        while d: d += (t[k] == '{') - (t[k] == '}'); k += 1
        body = t[j + 1:k - 1]; i = k
        if head.startswith('@media') or head.startswith('@container') or head.startswith('@supports'):
            w = walk(body)
            if w: o += head + '{' + w + '}\n'
        elif head.startswith('@'): o += head + '{' + body + '}\n'
        else:
            L = [x for x in map(fix, selectors(head)) if x]
            if L: o += ','.join(L) + '{' + body.strip() + '}\n'
    return o
cls = lambda t: set(re.findall(r'\.([a-zA-Z][\w-]*)', re.sub(r'\{[^}]*\}', '{}', t)))
shell = (pathlib.Path(__file__).parent.parent / 'src/head.html').read_text(); shell = shell[shell.index('<style>'):shell.index('</style>')]
both = sorted(cls(shell) & cls(css)); print('classes both halves use:', ' '.join(both))
theme = (pathlib.Path(__file__).parent / 'theme3d.css').read_text()
sub(E, "H('Grass'), el('div', { class: 'cols' }, slider('Height', w.grass", "H('Weather'), G.shell.weatherBox(), H('Art style'), G.shell.styleBox(), H('Filter'), G.shell.filterBox(), H('Grass'), el('div', { class: 'cols' }, slider('Height', w.grass")
# the engine's own few falling things sit in the world itself; the 124 weather effects are drawn over the picture
sub(E, "pick('Weather', w.weather || 'none'", "pick('Falling in the world', w.weather || 'none'")
# zoom: closer or further away, set for the level, and by the player where the level lets them
sub('rt-game.js', "tz = P.p.z, d = s.dist;", "tz = P.p.z, zm = (s.zoom || 1) * (this.uz || 1), d = s.dist / zm; if (s.camera === 'first') c.fov = Math.min(120, s.fov / zm);")
sub('godot.js', "camera_distance: n4(g.dist),", "camera_distance: n4(g.dist / (g.zoom || 1)),")
sub(E, "slider('Distance', g.dist, 2, 40, .1,", "slider('Zoom', g.zoom || 1, .25, 4, .05, (v, d) => { g.zoom = v; d && commit(); }), toggle('Players can zoom (wheel, + and -)', !!g.free, v => { g.free = v; commit(); }), slider('Distance', g.dist, 2, 40, .1,")
# toys: characters and pieces from finished games (tools/rt-toy.js)
sub('rt-world.js', "const m = n.geo.attributes.position.count ? new T.Mesh(n.geo, this.materials(o, n, asset)) : new T.Group();", "const m = n.geo.attributes.position.count && !k.skin ? new T.Mesh(n.geo, this.materials(o, n, asset)) : new T.Group();")
sub('rt-core.js', "this.bp.enabled = this.bloom > .01; this.comp.render(dt); }", "this.bp.enabled = this.bloom > .01; this.comp.render(dt); if (this.after) this.after(dt); }")
sub('rt-core.js', "rubber: { rough: .9 } };", "rubber: { rough: .9 }, plush: { rough: 1, sheen: 1 } };")
sub('rt-core.js', "      else if (p.glow) { m = new", "      else if (p.sheen) m = new T.MeshPhysicalMaterial({ ...o, sheen: .55, sheenRoughness: .55, sheenColor: new T.Color('#fff2e2') });\n      else if (p.glow) { m = new")
sub('export.js', "if (p.leaf) m.doubleSided = true;", "if (p.leaf || G.toys2 && ['matte', 'plush', 'gloss', 'glow'].includes(name)) m.doubleSided = true;")
sub('export.js', "'rt-world.js', 'rt-game.js',", "'rt-world.js', ...(p.toys && p.toys.length ? ['rt-toy.js'] : []), 'rt-game.js',")
sub(E, "const { terrain, levels, audio, ...r } = P;", "const { terrain, levels, audio, toys, ...r } = P;")
sub(E, "if (s.a) n.audio = s.a; sfx", "if (s.a) n.audio = s.a; if (P.toys) n.toys = P.toys; sfx")
sub(E, "function addTab() {", """/* what a toy does when it is placed: the hero of the level, an enemy, or somebody walking about */
const isMe = b => b.t === 'player' || (b.t === 'kart' || b.t === 'brawler') && b.who === 'p1', toyJob = (a, b) => { const has = P.objects.some(o => (o.b || []).some(q => isMe(q))); if (a.as === 'player' && !has) b.push({ t: 'player', kind: 'adventure', speed: 7 }); else if (a.as === 'enemy') { const q = G.foeStats(a.id); b.push({ t: 'enemy', ai: q[3], speed: q[0], health: q[1], damage: q[2] }); } else if (a.as !== 'prop') b.push({ t: 'wander' }); };
function toyPlace(id, as, name) {
  const a = G.ASSETS[id]; a.as = as; if (as === 'player') { const o = P.objects.find(o => (o.b || []).some(b => isMe(b))); if (o) { const k = o.b.find(b => b.t === 'kart'), r = G.ASSETS[o.asset]; if (k) k.driver = id; else if (r && ['car', 'fly', 'boat', 'ball'].includes(r.rig)) { toast('The hero of this level is a ' + r.name.toLowerCase() + '. ' + name + ' is on the pointer to walk around instead.'); return startPlace(id); } else { if (r && o.name.replace(/ \\d+$/, '') === r.name) { const old = o.name; o.name = named(name, o); renamed(old, o.name); } o.asset = id; delete o.color; delete o.mat; o.s = [1, 1, 1]; } world.refresh(o); select([o.id]); commit(); drawLeft(); wake(30); return toast(name + (k ? ' drives in this level now' : ' is the hero of this level now')); } }
  if (phone) { const o = addAt(id, centre()); setTool('move'); select([o.id]); commit(); toast(name + ' added'); } else startPlace(id);
}
function addTab() {
  const gl = G.shell.games(el, pick, note, { text: lib.q, q: v => { lib.q = v; drawLeft(); const n = $('#libSearch3'); if (n) { n.focus(); n.setSelectionRange(99, 99); } }, place: toyPlace }); if (gl.length > 1) return gl; return [...gl, ...mainTab()];
}
function mainTab() {""")
sub(E, "b = JSON.parse(JSON.stringify(a.beh || [])); if (a.rig) {", "b = JSON.parse(JSON.stringify(a.beh || [])); if (a.toy) toyJob(a, b); else if (a.rig) {")
# the kind of game being made: its models first, its abilities first, and what it still needs
sub(E, "!a.cut && (lib.g === 'All' || a.group === lib.g) &&", "!a.cut && (lib.g === 'All' || a.group === lib.g || (lib.g === G.shell.MODECAT && G.shell.mode()?.groups.includes(a.group))) &&")
sub(E, "if (lib.g === 'My models') return myModels(); const q", "if (lib.g === G.shell.MODECAT && !G.shell.mode()) lib.g = 'All'; if (lib.g === 'My models') return myModels(); const q")
sub(E, "[['All', 'All models'], ['2D pieces',", "[...(G.shell.mode() ? [[G.shell.MODECAT, 'For: ' + G.shell.mode().name]] : []), ['All', 'All models'], ['2D pieces',")
sub(E, "if (!L.length) return [H('View'),", "if (!L.length) return [G.shell.modeBox(), H('View'),")
sub(E, "group, ungroup, mirror, arrange, finder,", "libGroup: g => { lib.g = g; lib.q = ''; if (tab === 'add') drawLeft(); }, showGrid, get gridOn() { return !!gridH; }, libFind: q => { lib.g = 'All'; lib.q = q; tab = 'add'; drawLeft(); }, get placing() { return placing && placing.asset; }, look3: v => { setView(v); wake(20); }, get tab() { return tab; }, group, ungroup, mirror, arrange, finder,")
sub(E, "el('option', { value: '', textContent: 'Add an ability' }), Object.entries(G.BEH)", "el('option', { value: '', textContent: 'Add an ability' }), G.shell.mode() ? el('optgroup', { label: 'For: ' + G.shell.mode().name }, G.shell.mode().abil.filter(k => G.BEH[k] && !(o.b || []).some(b => b.t === k)).map(k => el('option', { value: k, textContent: G.BEH[k].name }))) : '', Object.entries(G.BEH)")
(out / 'studio3d.css').write_text('/* 4K Game Dev Studio, the 3D half. Produced by Jack Orville Rose Jr. */\n' + ''.join(':where(.ed3) .%s{all:revert}' % c for c in both) + '\n' + walk(css) + theme)

# ---- the same mechanics in the Godot export of 3D levels (tools/gd3)
gd = json.loads('{' + files['godot-files.js'].split('window.GDS3.GODOT = {', 1)[1].rsplit('}', 1)[0].rstrip().rstrip(',') + '}')
def gsub(f, old, new, n=1):
    k = 'scripts/' + f; assert gd[k].count(old) == n, (f, gd[k].count(old), old[:90]); gd[k] = gd[k].replace(old, new)
P, F = 'player.gd', 'enemy.gd'
# the sky keeps its own clock: the compatibility renderer, which web exports use, has no TIME in a sky shader
gd['shaders/sky.gdshader'] = gd['shaders/sky.gdshader'].replace('TIME', 'clock').replace('uniform vec3 top;', 'uniform float clock = 0.;\nuniform vec3 top;', 1)
gsub('game.gd', 'func _process(dt: float) -> void:\n', '''func _process(dt: float) -> void:
\tvar air: Node = main.get_node_or_null("Environment") if main and is_instance_valid(main) else null
\tif air and air.environment and air.environment.sky:
\t\tair.environment.sky.sky_material.set_shader_parameter("clock", fmod(Time.get_ticks_msec() / 1000.0, 3600.0))
''')
gsub(P, 'var size := 1.0\n', 'var size := 1.0\n## The mechanics from the 2D side, when this level uses any.\nvar more: Node\n')
gsub(P, '\tGame.player = self\n', '\tGame.player = self\n\tmore = Game.main.get_node_or_null("From2D")\n')
gsub(P, '\tvar yaw: float = Game.main.get_node("Camera").yaw\n', '\tif more and more.before(self, dt, playing):\n\t\treturn\n\tvar yaw: float = Game.main.get_node("Camera").yaw\n')
gsub(P, '* (0.35 if atk > 0.3 and is_on_floor() else 1.0)\n', '* (0.35 if atk > 0.3 and is_on_floor() else 1.0) * (more.speed() if more else 1.0)\n')
gsub(P, '* Game.acts.jump_mul\n', '* Game.acts.jump_mul * (more.jump() if more else 1.0)\n')
gsub(P, '\tif buffer > 0.0 and can_wall_jump and is_on_wall_only():\n', '\tif more:\n\t\tmore.in_air(self, dt, playing)\n\t\tif more.field("nojump") > 0.0:\n\t\t\tbuffer = 0.0\n\tif buffer > 0.0 and can_wall_jump and is_on_wall_only():\n')
gsub(P, '\tif Input.is_action_just_released("jump") and velocity.y > 3.0', '\telif buffer > 0.0 and more and coyote <= 0.0 and not swim and not climbing and more.more_jump(self):\n\t\tbuffer = 0.0\n\tif Input.is_action_just_released("jump") and velocity.y > 3.0')
gsub(P, 'velocity.y > 3.0 and wind.y <= 0.0:', 'velocity.y > 3.0 and wind.y <= 0.0 and not (more and more.flying > 0.0):')
gsub(P, 'atk < 0.35 and Input.is_action_just_pressed("hit"):', 'atk < 0.35 and Input.is_action_just_pressed("hit") and (more == null or more.may_hit(self)):')
gsub(P, 'or not Input.is_action_pressed("hit"):', 'or not Input.is_action_pressed("hit") or (more and not more.may_hit(self)):')
gsub(P, '\tmove_and_slide()\n', '\tvar fall_speed := velocity.y\n\tmove_and_slide()\n\tif more:\n\t\tmore.after(self, dt, playing, fall_speed)\n')
gsub(P, '* Game.acts.size_mul,', '* Game.acts.size_mul * (more.size if more else 1.0),')
gsub(P, 'or Game.has_power("shield"):\n\t\treturn\n', 'or Game.has_power("shield"):\n\t\treturn\n\tif more and more.took(self):\n\t\treturn\n')
gsub(P, '\tvelocity = d.normalized() * 8.0 + Vector3.UP * 5.0\n\tif health <= 0:\n', '\tvelocity = d.normalized() * 8.0 + Vector3.UP * 5.0\n\tif more:\n\t\tmore.hurt_done(self, from)\n\tif health <= 0 and not (more and more.second(self)):\n')
gsub(F, 'var called := false\n', 'var called := false\n## Asleep or frozen for this many seconds.\nvar nap := 0.0\nvar tricks: Node\nvar more: Node\n')
gsub(F, '\tmost = health\n', '\tmost = health\n\tif tricks:\n\t\ttricks.base = speed\n\tmore = Game.main.get_node_or_null("From2D")\n')
gsub(F, '\tif Game.acts.foes_frozen > 0.0 and not dead:\n', '\tnap = maxf(0.0, nap - dt)\n\tif (Game.acts.foes_frozen > 0.0 or nap > 0.0) and not dead:\n')
gsub(F, '\tif boss and not dead and _boss(dt):\n', '\tif tricks and not dead and tricks.step(dt):\n\t\treturn\n\tif boss and not dead and _boss(dt):\n')
gsub(F, '\t\t\tp.bounce(1.6)\n\t\t\thurt(maxi(2, p.damage), Vector3.ZERO)\n', '\t\t\tp.bounce(1.6)\n\t\t\tif tricks and tricks.on("nostomp"):\n\t\t\t\tp.hurt(damage, global_position)\n\t\t\telse:\n\t\t\t\thurt(maxi(2, p.damage), Vector3.ZERO)\n')
gsub(F, 'func hurt(n: int, dir: Vector3) -> void:\n\tif dead:\n', 'func hurt(n: int, dir: Vector3) -> void:\n\tif dead or (n < 900 and more and not more.may_hurt(self)):\n')
gsub(F, '\tif health <= 0:\n\t\tdead = true\n', '\tif tricks and health > 0:\n\t\ttricks.hurt()\n\tif health <= 0:\n\t\tdead = true\n\t\tif more:\n\t\t\tmore.beaten(self)\n\t\tif tricks:\n\t\t\ttricks.beaten()\n')
gsub('shot.gd', '< e.wide + 0.4:\n', '< e.wide + 0.4 and not (e.tricks and e.tricks.ghost):\n\t\t\t\tif e.tricks and e.tricks.blocks(velocity):\n\t\t\t\t\tlife = 0.0\n\t\t\t\t\tbreak\n')
gsub('camera.gd', 'var still := Vector3.INF\n', '''var still := Vector3.INF
var spot: Node3D
var blend := 1.0
var spot_ease := 0.8
var from := Transform3D.IDENTITY
var from_lens := 60.0

## Camera spots placed in the level take over here.
func _spots(p: Node3D, dt: float) -> void:
	var on: Node3D
	var best := 1.0
	for s in get_tree().get_nodes_in_group("camspot"):
		var w: float = s.want(p.global_position)
		if w < best:
			best = w
			on = s
	if on != spot:
		blend = 0.0 if from != Transform3D.IDENTITY else 1.0
		spot_ease = maxf(0.001, (on if on else spot).ease_in)
		spot = on
	else:
		blend = minf(1.0, blend + dt / spot_ease)
	if spot:
		global_position = p.global_position - spot.ahead() * spot.dist + Vector3.UP if spot.view == "side" else spot.global_position
		var to: Vector3 = p.global_position + Vector3.UP if spot.view == "hero" else global_position + spot.ahead()
		if to.distance_to(global_position) > 0.05:
			look_at(to, Vector3.UP if absf((to - global_position).normalized().y) < 0.99 else Vector3.FORWARD)
		if spot.lens > 0.0:
			fov = spot.lens
		var f := -global_basis.z
		var y := atan2(-f.x, -f.z)
		if Vector2(f.x, f.z).length() > 0.15 and (Input.get_vector("left", "right", "back", "go").length() < 0.2 or absf(wrapf(y - yaw, -PI, PI)) < 1.0):
			yaw = y
	if blend < 1.0:
		var k := smoothstep(0.0, 1.0, blend)
		global_transform = from.interpolate_with(global_transform, k)
		fov = lerpf(from_lens, fov, k)
	else:
		from = global_transform
		from_lens = fov
''')
gsub('camera.gd', '\tGame.acts.film(self)', '\t_spots(p, dt)\n\tGame.acts.film(self)')
# day and night: the studio's own sky, read every half hour, goes along as a table; Godot moves between the rows
gsub('main.gd', '@export var hour := 12.0\n', '@export var hour := 12.0\n## Seconds for a whole day and night. 0 leaves the light as it is.\n@export var day_length := 0.0\n## The sky, the sun and the air for every half hour: top, horizon, glow, direction, stars, disc, light, strength, ambient, fog.\n@export var day_table: Array = []\nvar shown_hour := -9.0\n')
gsub('main.gd', 'func set_hour(h: float) -> void:\n', '''func set_hour(h: float) -> void:
\tif absf(h - shown_hour) < 0.04:
\t\treturn
\tshown_hour = h
\tif not day_table.is_empty():
\t\tvar k := fposmod(h, 24.0) * day_table.size() / 24.0
\t\tvar one: Array = day_table[int(k) % day_table.size()]
\t\tvar two: Array = day_table[(int(k) + 1) % day_table.size()]
\t\tvar t := k - floorf(k)
\t\tvar q := []
\t\tfor i in one.size():
\t\t\tq.append(lerpf(one[i], two[i], t))
\t\tvar d1 := Vector3(one[9], one[10], one[11])
\t\tvar d2 := Vector3(two[9], two[10], two[11])
\t\tvar to := d1.lerp(d2, t)
\t\tif d1.dot(d2) < 0.6:                                # the sun goes down and the moon takes over
\t\t\tto = d1 if t < 0.5 else d2
\t\t\tq[17] *= absf(t * 2.0 - 1.0)
\t\tto = to.normalized()
\t\tvar air: Environment = $Environment.environment
\t\tvar m: ShaderMaterial = air.sky.sky_material
\t\tm.set_shader_parameter("top", Vector3(q[0], q[1], q[2]))
\t\tm.set_shader_parameter("horizon", Vector3(q[3], q[4], q[5]))
\t\tm.set_shader_parameter("sun_colour", Vector3(q[6], q[7], q[8]))
\t\tm.set_shader_parameter("sun_dir", to)
\t\tm.set_shader_parameter("stars", q[12])
\t\tm.set_shader_parameter("disc", q[13])
\t\t$Sun.look_at_from_position(Vector3(to.x, maxf(to.y, 0.06), to.z).normalized() * 50.0, Vector3.ZERO)
\t\t$Sun.light_color = Color(q[14], q[15], q[16])
\t\t$Sun.light_energy = q[17]
\t\tair.ambient_light_energy = q[18]
\t\tair.ambient_light_color = Color(0.36, 0.46, 0.8)              # moonlight, so a night can still be played
\t\tair.ambient_light_sky_contribution = 1.0 - 0.72 * clampf(1.0 - (q[17] - 0.18) * 6.0, 0.0, 1.0)
\t\tair.fog_light_color = Color(q[19], q[20], q[21])
\t\tair.fog_density = q[22]
\t\treturn
''')
gsub('acts.gd', '\tif day_seconds > 0.0:\n\t\tGame.hour = fmod(Game.hour + dt * 24.0 / day_seconds, 24.0)\n', '\tvar turn: float = day_seconds if day_seconds > 0.0 else Game.main.day_length\n\tif turn > 0.0:\n\t\tGame.hour = fmod(Game.hour + dt * 24.0 / turn, 24.0)\n')
sub('godot.js', "hour: n4(w.hour),", "hour: n4(w.hour), day_length: w.dayLength > 0 ? n4(w.dayLength) : undefined, day_table: DAY.length ? '[' + DAY.map(q => '[' + q.join(', ') + ']').join(', ') + ']' : undefined,")
sub('godot.js', "  node('Main', 'Node3D', null,", "  const DAY = []; if (w.dayLength > 0 || p.rules.some(r => r.a === 'hour' || r.a === 'dayrun')) { const S0 = world.sky, pm0 = S0.pm, rt0 = S0.rt, mk = () => ({ texture: rt0.texture, dispose() {} }); S0.pm = { fromScene: mk }; S0.rt = mk(); try { for (let h = 0; h < 24; h += .5) { S0.set({ ...w, hour: h }); const sr = c => c.clone().convertLinearToSRGB().toArray(); DAY.push([...S0.u.uTop.value.toArray(), ...S0.u.uHor.value.toArray(), ...S0.u.uSunC.value.toArray(), ...S0.dir.toArray(), S0.u.uStar.value, S0.u.uDisc.value, ...sr(S0.sun.color), S0.sun.intensity / Math.PI * 1.05, world.scene.environmentIntensity * 1.1, ...sr(S0.fog), world.scene.fog.density * .55].map(v => +(+v).toFixed(4))); } } finally { S0.pm = pm0; S0.rt = rt0; S0.set(w); } }\n  node('Main', 'Node3D', null,")
sub('godot.js', "ambient_light_source: 3, ambient_light_energy:", "ambient_light_source: 3, ambient_light_color: 'Color(0.36, 0.46, 0.8, 1)', ambient_light_sky_contribution: n4(1 - .72 * Math.max(0, Math.min(1, 1 - (S.sun.intensity / Math.PI * 1.05 - .18) * 6))), ambient_light_energy:")
sub('godot.js', "The day and night cycle runs in the web version only. In Godot the light stays as it was in the studio.", "A level with a day and night cycle keeps it here: main.gd moves the sky, the sun and the air.")
for f in sorted((pathlib.Path(__file__).parent / 'gd3').glob('*.gd')): gd['scripts/' + f.name] = f.read_text()
# fighting stages: everything on the stage works for every fighter, in Godot too
def gp(name, *prs):
    t = gd[name]
    for x, y in prs:
        assert t.count(x) == 1, (name, t.count(x), x[:70]); t = t.replace(x, y)
    gd[name] = t
gp('scripts/brawl.gd',
   ("var depth := 0.0\n", "var depth := 0.0\nvar slip := 1.0\nvar door_rest := 0.0\n"),
   ("\t_fight(dt)\n\tglobal_position.z = depth\n", "\t_fight(dt)\n\tslip = 1.0\n\tglobal_position.z = depth\n"),
   ("\t\t\t_think(dt)\n", "\t\t\t_think(dt)\n\t\t\t_climb()\n"),
   # between two decisions a computer fighter goes on with what it was doing, as on the web. It used to stand still
   ("\twant = {}\n\tway = Vector2.ZERO\n\tif go and", "\tif who == \"cpu\" and go:\n\t\twant = {\"shield_held\": want.get(\"shield_held\", false), \"jump_held\": want.get(\"jump_held\", false)}\n\telse:\n\t\twant = {}\n\t\tway = Vector2.ZERO\n\tif go and"),
   ("\tvar p := global_position\n\twant = {}\n\tstrong = Vector2.ZERO\n", "\tvar p := global_position\n\tstrong = Vector2.ZERO\n"),
   ("\tthink = lerpf(0.34, 0.05, level / 9.0) * randf_range(0.6, 1.4)\n", "\tthink = lerpf(0.34, 0.05, level / 9.0) * randf_range(0.6, 1.4)\n\twant[\"shield_held\"] = false\n"),
   ("func _slow(to: float, rate: float, dt: float) -> void:\n", "func _slow(to: float, rate: float, dt: float) -> void:\n\tif slip < 1.0 and is_on_floor():\n\t\trate *= minf(1.0, slip * 1.6)\n"),
   ("\tvar home := signf(centre.x - p.x)\n", "\tvar home := signf(centre.x - p.x)\n\tif under.is_empty() or under.position.y < p.y - 14.0:\n\t\thome = signf(_floor_near(p) - p.x)\n"),
   ("func _think(dt: float) -> void:\n", """## Where the nearest floor is: a stage can have a hole in the middle.
func _floor_near(p: Vector3) -> float:
\tvar best := centre.x
\tvar least := 1e9
\tvar d := 0.0
\twhile d < 20.0:
\t\tfor s in [-1.0, 1.0]:
\t\t\tvar x: float = p.x + s * d
\t\t\tif absf(x - centre.x) > zone.x * 0.8:
\t\t\t\tcontinue
\t\t\tvar hit := _floor_at(x, p.y + 4.5)
\t\t\tif hit.is_empty() or hit.position.y < centre.y + zone.z + 1.0 or hit.position.y < p.y - 12.0:
\t\t\t\tcontinue
\t\t\tvar v: float = d + maxf(0.0, hit.position.y - p.y) * 0.5
\t\t\tif v < least:
\t\t\t\tleast = v
\t\t\t\tbest = x + s * 0.8
\t\td += 0.8
\treturn best

## Jumps again in the air to get up to a rival, or over a wall.
func _climb() -> void:
\tif is_on_floor() or hang != Vector3.INF or jumps >= 2 or velocity.y > 1.5:
\t\treturn
\tvar foe: Node3D
\tvar best := 16.0
\tfor o in all:
\t\tif o != self and o.stocks > 0 and o.gone <= 0.0 and not _friend(o):
\t\t\tvar d: float = absf(o.global_position.x - global_position.x) + absf(o.global_position.y - global_position.y)
\t\t\tif d < best:
\t\t\t\tbest = d
\t\t\t\tfoe = o
\tif foe and foe.global_position.y - global_position.y > 0.9 and randf() < 0.25:
\t\twant["jump"] = true
\t\twant["jump_held"] = true
\t\tway.x = signf(foe.global_position.x - global_position.x)

## Wind on the stage.
func blown(push: Vector3, dt: float) -> void:
\tvelocity.x += push.x * dt
\tif push.y != 0.0:
\t\tvelocity.y = minf(velocity.y + (push.y + (GRAVITY * 0.2 if push.y > 0.0 else 0.0)) * dt, 13.0)
\t\tif push.y > 20.0:
\t\t\thop = maxf(hop, 0.05)

func _think(dt: float) -> void:
"""),
   ("\tvelocity = Vector3.ZERO\n\tsafe = 2.4\n", "\tvar floor_hit := _floor_at(global_position.x, global_position.y)\n\tif floor_hit.is_empty() or floor_hit.position.y < centre.y + zone.z + 1.0:\n\t\tglobal_position.x = _floor_near(global_position)\n\tvelocity = Vector3.ZERO\n\tsafe = 2.4\n"))
gp('scripts/touch.gd',
   ("var passed := false\n", "var passed := false\nvar seen := {}\n"),
   ("\tif p == null or Game.state != \"play\" or not get_parent().visible:\n\t\treturn\n", "\tif p != null and \"is_fighter\" in p and what in [\"hazard\", \"bounce\", \"teleport\", \"wind\", \"conveyor\", \"slippery\"]:\n\t\t_fighters(p.all, dt)\n\t\treturn\n\tif p == null or Game.state != \"play\" or not get_parent().visible:\n\t\treturn\n"))
gd['scripts/touch.gd'] = gd['scripts/touch.gd'].rstrip('\n') + """

## In a fight, what is on the stage does the same to everybody.
func _fighters(everyone: Array, dt: float) -> void:
\tif Game.state != "play" or not get_parent().visible:
\t\tseen.clear()
\t\treturn
\tfor f in everyone:
\t\tif f.gone > 0.0 or f.stocks <= 0 or not overlaps_body(f):
\t\t\tseen.erase(f)
\t\t\tcontinue
\t\tvar first := not seen.has(f)
\t\tseen[f] = true
\t\tmatch what:
\t\t\t"hazard":
\t\t\t\tif amount >= 100.0:
\t\t\t\t\tf.fall()
\t\t\t\telse:
\t\t\t\t\tf.hurt(int(amount), global_position)
\t\t\t"bounce":
\t\t\t\tif f.velocity.y <= 0.5:
\t\t\t\t\tf.bounce(amount)
\t\t\t\t\tGame.play_sound("bounce")
\t\t\t"wind":
\t\t\t\tf.blown(push, dt)
\t\t\t"conveyor":
\t\t\t\tif f.is_on_floor():
\t\t\t\t\tf.global_position += global_basis.z.normalized() * amount * dt
\t\t\t"slippery":
\t\t\t\tf.slip = amount
\t\t\t"teleport":
\t\t\t\tvar to: Node3D = Game.main.find_object(text)
\t\t\t\tif first and to and Game.time > f.door_rest:
\t\t\t\t\tf.door_rest = Game.time + 0.8
\t\t\t\t\tfor c in to.get_children():
\t\t\t\t\t\tif "seen" in c:
\t\t\t\t\t\t\tc.seen[f] = true
\t\t\t\t\tGame.main.puff(f.global_position + Vector3.UP, Color(0.7, 0.5, 1.0), 24)
\t\t\t\t\tf.global_position = Vector3(to.global_position.x, to.global_position.y + 0.25, f.depth)
\t\t\t\t\tf.velocity = Vector3.ZERO
\t\t\t\t\tGame.play_sound("power")
"""
gp('scripts/game.gd',
   ("\tfor axis in plan:\n\t\tvar m := InputEventJoypadMotion.new()\n", "\tfor axis in plan:\n\t\tif not InputMap.has_action(plan[axis]):\n\t\t\tcontinue\n\t\tvar m := InputEventJoypadMotion.new()\n"),
   ("\tfor a in [\"go\", \"back\", \"hit\", \"run\", \"jump\"]:\n\t\tfor e in", "\tfor a in [\"go\", \"back\", \"hit\", \"run\", \"jump\"].filter(func(n): return InputMap.has_action(n)):\n\t\tfor e in"),
   ("func _help() -> String:\n\tif Input.get_connected_joypads().size() > 0:\n", "func _help() -> String:\n\tif player and \"is_fighter\" in player:\n\t\tif Input.get_connected_joypads().size() > 0:\n\t\t\treturn \"Left stick to move, A to attack, B for a special move, Y to jump, a trigger to shield, RB to throw, Start to pause\"\n\t\treturn \"A and D to move, Space to jump, J to attack, K for a special move, L to shield, U to throw. Hold W or S with J or K for other moves\"\n\tif Input.get_connected_joypads().size() > 0:\n"))
gp('scripts/crumble.gd',
   ("\t\t\tif p and Game.state == \"play\" and p is CharacterBody3D and p.is_on_floor():\n\t\t\t\tfor i in p.get_slide_collision_count():\n\t\t\t\t\tif p.get_slide_collision(i).get_collider() == o and p.get_slide_collision(i).get_normal().y > 0.5:\n\t\t\t\t\t\tstage = 1\n\t\t\t\t\t\tt = delay\n",
    "\t\t\tvar who: Array = p.all if p and \"is_fighter\" in p else [p]\n\t\t\tfor q in who:\n\t\t\t\tif stage == 0 and q and Game.state == \"play\" and q is CharacterBody3D and q.is_on_floor():\n\t\t\t\t\tfor i in q.get_slide_collision_count():\n\t\t\t\t\t\tif q.get_slide_collision(i).get_collider() == o and q.get_slide_collision(i).get_normal().y > 0.5:\n\t\t\t\t\t\t\tstage = 1\n\t\t\t\t\t\t\tt = delay\n"))
files['godot-files.js'] = '/* The scripts and shaders that go into every Godot export. Produced by Jack Orville Rose Jr. */\nwindow.GDS3.GODOT = {\n' + ',\n'.join(json.dumps(k) + ': ' + json.dumps(v, ensure_ascii=False) for k, v in gd.items()) + '\n};\n'
sub('godot.js', "node('Objects', 'Node3D', '.'); const taken", "{ const S2 = b => { const d = G.BEH[b.t].p, o = {}; for (const k in d) { const v = b[k] ?? d[k].d; if (v !== d[k].d || !(v === 0 || v === false)) o[k] = v; } return o; }, all = p.objects.flatMap(o => (o.b || []).filter(b => G.FROM2D && G.FROM2D.includes(b.t)).map(b => [o, b])), hero = p.objects.find(o => G.beh(o, 'player')), of = t => { const q = all.find(([o, b]) => b.t === t && (t === 'twist' || o === hero)); return q ? S2(q[1]) : {}; }; if (all.length) node('From2D', 'Node', '.', { script: script('from2d'), moves: val(of('moves')), guard: val(of('guard')), weapon: val(of('weapon')), twist: val(of('twist')) }); }\n  node('Objects', 'Node3D', '.'); const taken")
sub('godot.js', "if (B.breakable) node('Breakable',", "if (B.tricks && (B.enemy || B.boss)) node('Tricks', 'Node', path, { script: script('tricks'), t: val(B.tricks) }); if (B.field) node('Field', 'Node3D', path, { script: script('field'), kind: str(B.field.kind), power: n4(B.field.power), box: `AABB(${[bc.x - bs.x / 2, bc.y - bs.y / 2, bc.z - bs.z / 2, bs.x, bs.y, bs.z].map(n4).join(', ')})` }); if (B.cannon) node('Cannon', 'Node3D', path, { script: script('cannon'), power: n4(B.cannon.power), up: n4(B.cannon.up), wait: n4(B.cannon.wait), reach: `Vector2(${n4(.35 + .9 * s[0])}, ${n4(1.9 * s[1])})` });\n    if (B.camspot) node('CameraSpot', 'Node3D', path, { script: script('camspot'), when: str(B.camspot.when), reach: n4(B.camspot.reach), view: str(B.camspot.view), dist: n4(B.camspot.dist), lens: n4(B.camspot.fov), ease_in: n4(B.camspot.ease), hold: n4(B.camspot.hold), box: `AABB(${[bc.x - bs.x / 2, bc.y - bs.y / 2, bc.z - bs.z / 2, bs.x, bs.y, bs.z].map(n4).join(', ')})` });\n    if (B.breakable) node('Breakable',")
sub(E, '/* ---------------- picking */', (pathlib.Path(__file__).parent / 'grips3.js').read_text() + '/* ---------------- picking */')
sub(E, 'orbit.update(); sizeHandles();', 'orbit.update(); sizeHandles(); grips();')
files['starters4.js'] = (pathlib.Path(__file__).parent / 'starters4.js').read_text()
files['worlds3.js'] = ''.join(f.read_text() for f in [pathlib.Path(__file__).parent / 'worlds3.js'] + sorted((pathlib.Path(__file__).parent / 'worlds').glob('*.js')))
files['stock3d.js'] = ''.join(f.read_text() for f in sorted((pathlib.Path(__file__).parent / 'stock3d').glob('*.js')))
files['rt-from2d.js'] = (pathlib.Path(__file__).parent / 'rt-from2d.js').read_text()
# two kinds of water that lie on the land, for streams and ponds above the lake level
_k = files['rt-kit2.js']; _i = _k.rindex('})();')
files['rt-kit2.js'] = _k[:_i] + "def('ld_pond', 'Pond water', 'Nature', k => { k.add(new T.CylinderGeometry(1, 1, .06, 48), 'water', '#4aa8c8', T1); });\ndef('ld_stream', 'Stream water', 'Nature', k => { k.add(new T.BoxGeometry(2, .06, 2), 'water', '#4aa8c8', T1); });\n" + _k[_i:]
files['rt-brawl.js'] += (pathlib.Path(__file__).parent / 'brawl-stage.js').read_text()
files['starters3.js'] += (pathlib.Path(__file__).parent / 'stages.js').read_text()
files['rt-toy.js'] = (pathlib.Path(__file__).parent / 'rt-toy.js').read_text()
V = (pathlib.Path(__file__).parent.parent / 'src/version.txt').read_text().strip()
files['rt-core.js'] = files['rt-core.js'].replace('G = window.GDS3 = window.GDS3 || {};', "G = window.GDS3 = window.GDS3 || {}; G.BUILD = '" + V + "';", 1); assert 'G.BUILD' in files['rt-core.js']
for k, v in files.items(): (out / k).write_text(v)
for d in ('thumbs', 'vendor'): shutil.copytree(src / d, out / d)
for f in (pathlib.Path(__file__).parent / 'thumbs').glob('*.jpg'): shutil.copy(f, out / 'thumbs')
print(len(files), 'scripts,', sum(f.stat().st_size for f in out.rglob('*') if f.is_file()) // 1024, 'KB')
