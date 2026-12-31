
/* =====================================================================
   ONE GODOT PROJECT FOR BOTH KINDS OF LEVEL
   The 2D game sits at the top of the project, the 3D levels in world3d/, and scripts/run.gd
   passes the run between them. Produced by Jack Orville Rose Jr.
   ===================================================================== */
const JOIN3 = [                                      // [file, old, new]: where the 3D game hands over to run.gd
  ['scripts/game.gd', '\tcard(head if head != "" else ("You won" if won else "Game over"), text, "Play again", restart)', '\tif Run.at >= 0:\n\t\tRun.over(won, text, _to)\n\t\t_to = -1\n\telse:\n\t\tcard(head if head != "" else ("You won" if won else "Game over"), text, "Play again", restart)'],
  ['scripts/game.gd', 'var won_it := false\n', 'var won_it := false\nvar _to := -1\n'],
  ['scripts/game.gd', '\tif main.next_scene == "":\n', '\tif main.next_scene == "" or Run.at >= 0:\n'],
  ['scripts/game.gd', 'text if text != "" else "You finished', 'text if text != "" or Run.at >= 0 else "You finished'],
  ['scripts/game.gd', '\tif main.skip_intro or not carried.is_empty():\n\t\tstart()\n', '\tif main.skip_intro or not carried.is_empty():\n\t\tstart()\n\t\tRun.begun()\n'],
  ['scripts/game.gd', '\t\tcard("Paused", "", "Keep playing", _pause)\n', '\t\tcard("Paused", "", "Keep playing", _pause)\n\t\tRun.more(_card)\n'],
  ['scripts/acts.gd', '\t\t"level":\n', '\t\t"level":\n\t\t\tif Run.at >= 0:\n\t\t\t\tGame._to = int(n) - 1\n\t\t\t\tGame.end(true, "")\n\t\t\t\treturn\n']
];
async function godotBoth(say) {
  const F = await final3(), all = F.all, order = F.project.scenes.map((s, i) => is3d(s) ? i : -1).filter(i => i >= 0), out = [], enc = new TextEncoder(), dec = new TextDecoder(), DIR = 'world3d/', worlds = {}, Real = GDS3.Zip, w = ed3.world;
  order.forEach(function (si, k) { const d = F.project.scenes[si].d3 || {}; worlds[si] = { scene: 'res://' + DIR + (k ? 'level' + (k + 1) : 'main') + '.tscn', from: String(d.from || '') }; });
  /* the 3D half, written by its own exporter into a folder of its own */
  const L = []; pull3(); GDS3.Zip = class { async add(n, d) { L.push([n, d instanceof Blob ? new Uint8Array(await d.arrayBuffer()) : d instanceof ArrayBuffer ? new Uint8Array(d) : d]); } };
  try { if (all.levels.length < 2) { w.editor = false; w.load(GDS3.pickLevel(all, 0)); w.tick(0.05, new THREE.Vector3()); } await GDS3.godotZip(w, all, +(JSON.parse(localStorage.getItem('gds.gtex') || '"2048"')) || 2048, t => say('3D levels: ' + t)); }
  finally { GDS3.Zip = Real; const now = S(); w.editor = true; if (is3d(now)) { cur3 = now.id; ed3.show(compose3(now)); } }
  const text = /\.(gd|gdshader|tscn|tres|json|import|gltf)$/, seen = new Set();
  for (const e of L) {
    if (/^(project\.godot|README\.txt|\.gitignore|icon\.png|default_bus_layout\.tres)$/.test(e[0])) continue; let d = e[1];
    if (text.test(e[0])) { d = typeof d === 'string' ? d : dec.decode(d); if (!/\.gltf$/.test(e[0])) d = d.split('res://').join('res://' + DIR); JOIN3.forEach(function (j, i) { if (j[0] !== e[0]) return; const a = d.split(j[1]); if (a.length !== 2) throw new Error('the 3D scripts changed and no longer fit (' + (i + 1) + ')'); d = a.join(j[2]); seen.add(i); }); }
    out.push({ name: DIR + e[0], data: typeof d === 'string' ? enc.encode(d) : d });
  }
  if (seen.size !== JOIN3.length) throw new Error('a part of the 3D game is missing');
  /* the 2D half, which also has the title, the menus and the ending */
  const E2 = await godotEntries(F.project, say, { worlds: worlds, cover: async function (si, add) {
    say('Picture of ' + F.project.scenes[si].name); const s = project.scenes.find(q => q.id === F.project.scenes[si].id), b = s && await picture3(s); if (!b) return ''; const m = await createImageBitmap(b), c = document.createElement('canvas'); c.width = 3840; c.height = 2160; c.getContext('2d').drawImage(m, 0, 0, 3840, 2160); const f = 'art/cover-' + (si + 1) + '.jpg'; add(f, await canvasBytes(c, 'image/jpeg', 0.9)); return f;
  } });
  for (const e of E2) {
    if (e.name === 'project.godot') e.data = enc.encode(dec.decode(e.data).replace('PackedStringArray("4.2")', 'PackedStringArray("4.3", "Forward Plus")').replace('\n[display]\n', '\n[autoload]\n\nRun="*res://scripts/run.gd"\nGame="*res://' + DIR + 'scripts/game.gd"\n\n[display]\n').replace('common/physics_ticks_per_second=120\n', 'common/physics_ticks_per_second=120\ncommon/max_physics_steps_per_frame=8\n').replace(/renderer\/rendering_method=.*\nrenderer\/rendering_method\.mobile=.*\n/, 'lights_and_shadows/directional_shadow/size=4096\nlights_and_shadows/directional_shadow/soft_shadow_filter_quality=3\ntextures/default_filters/anisotropic_filtering_level=4\nanti_aliasing/quality/msaa_3d=2\n'));
    if (e.name === 'README.txt') e.data = enc.encode(dec.decode(e.data).replace('Get Godot 4.2 or newer', 'Get Godot 4.3 or newer').replace('scripts/    the game, in GDScript\r\n', 'scripts/    the 2D game, in GDScript. run.gd passes the score, hearts and items between 2D and 3D levels.\r\nworld3d/    the 3D levels: scenes, models, textures, music, sounds and scripts. main.tscn there is the first one.\r\n').replace('Move: arrows or A D.', 'In 2D levels: move with arrows or A D.').replace('A gamepad works too.', 'A gamepad works too.\r\nIn 3D levels the controls show when the level starts. Pause: P or Esc.'));
  }
  { const a = all.audio || {}, e = E2.find(q => q.name === 'sound/sources.json'), M9 = JSON.parse(dec.decode(e.data)); for (const q of out) { const m = /^world3d\/(music|sounds)\/([^/]+)\.(ogg|wav)$/.exec(q.name); if (!m) continue; const L9 = m[1] === 'music' ? a.songs || {} : a.sounds || {}, id = Object.keys(L9).find(k => k.replace(/\W/g, '_') === m[2]); M9[q.name] = text9(id ? L9[id] : [m[2], q.data.length]); } e.data = enc.encode(JSON.stringify(M9, null, 1)); }
  E2.push({ name: 'scripts/run.gd', data: enc.encode($('godot-run').textContent.replace(/^\n/, '')) }); return E2.concat(out);
}
