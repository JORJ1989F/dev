/* =====================================================================
   3D LEVELS: the same game, drawn and run by the 3D engine (GDS3, in the engine3d folder).
   A project can hold both kinds of level. p.d3 is what its 3D levels share, scene.d3 is one level.
   ===================================================================== */
const has3 = p => p.scenes.some(s => s.kind === '3d');
const deep = v => v == null ? v : JSON.parse(JSON.stringify(v));
function level3(p, s) {                              // one level as the 3D engine wants it: a small project of its own
  const N = window.GDS3 && GDS3.newProject ? GDS3.newProject(p.name) : { game: {} }, g = deep(p.d3) || {}, l = deep(s.d3) || {}, q = Object.assign(N, g, l);
  q.v = 1; q.id = p.id; q.name = p.name; q.credit = p.credits; q.world = Object.assign({}, GDS3.newProject().world, l.world); q.game = Object.assign({}, GDS3.newProject().game, g.game, l.cam, { title: p.name, accent: (l.cam && l.cam.accent) || (g.game && g.game.accent) || p.accent });
  q.objects = q.objects || []; q.roads = q.roads || []; q.rules = q.rules || []; q.terrain = q.terrain || { h: '', p: '' }; delete q.levels; delete q.at; delete q.cam; delete q.view; return q;
}
function stage3(p) {                                 // a finished game makes its own 3D view, once
  const cv = document.createElement('canvas'), phone = matchMedia('(pointer:coarse)').matches, scr = new GDS3.Screen(cv), g = (p.d3 && p.d3.game) || {};
  const world = new GDS3.World(scr, { tex: phone ? 1024 : g.tex || 2048, quality: phone ? { shadow: 2048, grass: 22000, ext: 34 } : undefined });
  scr.res = phone ? '1080p' : g.res || '4K'; return { world: world, screen: scr, sfx: new GDS3.Sfx(), cv: cv, done: function () {} };
}
