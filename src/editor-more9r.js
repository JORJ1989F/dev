/* ---------- two more level checks: jumps that are too hard, and pieces that do not belong in the weather ---------- */
/* Produced by Jack Orville Rose Jr. */
const AIRHELP = ['jetpack', 'glide', 'fly', 'grapple', 'wallJump', 'wallClimb', 'hover', 'teleDash'], MOREHELP = new Set(['ladder', 'zip', 'cannon', 'teleport', 'field', 'water', 'bounce']);
function jumpReach(s, hero) {                         // how high and how far this hero can jump in this level, in pixels
  const d = defOf(hero.a), p = Object.assign({}, (G.ROLES.player || {}).p, d.p, hero.p), F = G.FEEL || { timeUp: 0.36, fallBoost: 1.6 };
  const H = (+p.jump || 3.2) * 120, v = +p.speed || 840, two = !!p.doubleJump || +p.airJumps > 0, up = F.timeUp, g = 2 * H / (up * up), top = two ? H * 1.85 : H;
  return { top: top, H: H, w: hero.w, far: dy => { if (dy > top) return -1; const t = (two ? up * 2 : up) + Math.sqrt(2 * (top - dy) / (g * F.fallBoost)); return v * t; }, free: AIRHELP.some(k => p[k]) };
}
function jumpCheck(s) {
  const hero = s.objects.find(o => o.role === 'player'), goals = s.objects.filter(o => o.role === 'goal'); if (!hero || !goals.length || s.gravity === false || s.kind === '3d') return [];
  const R = jumpReach(s, hero), help = R.free || s.objects.some(o => MOREHELP.has(o.role)) || ['lowGravity', 'flip', 'moon'].some(k => (s.rules || {})[k]); if (+(s.rules || {}).gravity > 0 && +(s.rules || {}).gravity !== 1) return [];
  const stands = new Set(['solid', 'platform', 'crumble', 'breakable', 'crate', 'hill', 'gate', 'door', 'switch', 'spring']), L = [];
  for (const o of s.objects) {
    if (!stands.has(o.role) || o.rot && Math.abs(o.rot % 180) > 12 || o.depth != null && o.depth !== 1) continue; const m = o.m && o.m.type !== 'none' ? o.m : null, mx = m ? Math.abs(m.dx || 0) : 0, my = m ? Math.abs(m.dy || 0) : 0, P = o.p || {};
    L.push({ o: o, x0: o.x - o.w / 2 - (m && m.type !== 'slide' ? mx : Math.max(0, -(m ? m.dx || 0 : 0))), x1: o.x + o.w / 2 + (m && m.type !== 'slide' ? mx : Math.max(0, m ? m.dx || 0 : 0)), y: o.y - o.h / 2, lo: o.y - o.h / 2 + my, hi: o.y - o.h / 2 - my, bot: o.y + o.h / 2, wall: o.role === 'solid' && !m, up: o.role === 'spring' ? Math.pow(+P.power || +(defOf(o.a).p || {}).power || 1.7, 2) : 0 });
  }
  if (L.length > 700 || !L.length) return [];
  const springs = L.filter(q => q.up); let start = null; for (const q of L) if (q.x0 <= hero.x + hero.w / 2 && q.x1 >= hero.x - hero.w / 2 && q.y >= hero.y && (!start || q.y < start.y)) start = q; if (!start) return [];
  const edge = hero.w * 0.7;
  const cost = function (a, b) {                     // 0 is a walk, 1 is the last pixel of the jump, more cannot be done
    const gap = Math.max(0, b.x0 - a.x1, a.x0 - b.x1), dy = a.hi - b.lo; let top = R.top; if (dy <= 0 && gap === 0) return 0;
    if (dy > 0) { const k = springs.find(q => q !== a && q.x1 > a.x0 - 60 && q.x0 < a.x1 + 60 && Math.abs(q.bot - a.y) < 30 || q === a); if (k) top = Math.max(top, k.up * R.H); }
    if (dy > top) return 9; const far = top === R.top ? R.far(Math.max(dy, -900)) + edge : R.far(0) + edge + top; let c = Math.max(gap / far, dy / top);
    if (gap > 0) { const g0 = b.x0 > a.x1 ? a.x1 : b.x1, g1 = b.x0 > a.x1 ? b.x0 : a.x0, roof = Math.min(a.hi, b.lo) - top; for (const w of L) if (w.wall && w !== a && w !== b && w.x1 > g0 + 4 && w.x0 < g1 - 4 && w.y < roof && w.bot > Math.min(a.y, b.y) - 60) return 9; }
    return c;
  };
  /* the easiest way through: the path whose hardest jump is as easy as it can be */
  const best = new Map([[start, 0]]), from = new Map(), open = new Set(L); let end = null, endC = 9;
  while (open.size) {
    let a = null, ac = 9; for (const q of open) { const c = best.has(q) ? best.get(q) : 9; if (c < ac) { ac = c; a = q; } } if (!a || ac >= 9) break; open.delete(a);
    for (const g of goals) { const t = { o: g, x0: g.x - g.w / 2, x1: g.x + g.w / 2, y: g.y + g.h / 2, lo: g.y + g.h / 2, hi: g.y + g.h / 2, bot: g.y + g.h / 2 }, k = cost(a, t), c = Math.max(ac, k); if (c < endC) { endC = c; end = a; from.set('goal', [a, k, g]); } }
    if (endC <= ac) break;
    for (const b of open) { const k = Math.max(ac, cost(a, b)); if (k < (best.has(b) ? best.get(b) : 9)) { best.set(b, k); from.set(b, [a, cost(a, b)]); } }
  }
  const out = [], tiles = v => (v / 120).toFixed(1).replace('.0', '');
  if (endC > 1) {                                    // no way with jumps alone
    if (help) return []; const near = [...best.keys()].filter(q => best.get(q) <= 1), far = near.sort((a, b) => b.x1 - a.x1)[0] || start; let nxt = null, nc = 99; for (const b of L) if (!(best.get(b) <= 1)) for (const a of near.slice(0, 60)) { const gap = Math.max(0, b.x0 - a.x1, a.x0 - b.x1), dy = a.hi - b.lo, c = Math.max(gap / (Math.max(1, R.far(Math.min(dy, R.top))) + edge), dy / R.top); if (c < nc) { nc = c; nxt = [a, b, gap, dy]; } }
    const why = nxt ? nxt[3] > R.top ? 'The next step is ' + tiles(nxt[3]) + ' tiles up and this hero jumps ' + tiles(R.top) + '.' : 'The next gap is ' + tiles(nxt[2]) + ' tiles wide and this hero jumps about ' + tiles(R.far(Math.max(0, nxt[3])) + edge) + '.' : '';
    out.push({ bad: 1, msg: 'Jump too hard: I found no way to the finish with this hero’s jump. ' + why, ids: nxt ? [nxt[0].o.id, nxt[1].o.id] : [far.o.id] }); return out;
  }
  { const l = [], f = from.get('goal'); let q = f && f[0], n = 0; while (q && n++ < 400) { l.unshift(q); const z = from.get(q); q = z && z[0]; } if (f) JUMPWAY = { list: l, goal: f[2], hero: hero }; }
  let at = from.get('goal'), to = at && at[2]; const hard = []; while (at) { if (at[1] > 0.82) hard.push([at[0].o, to && to.o || to, at[1]]); to = at[0]; at = from.get(at[0]); if (hard.length > 20) break; }
  if (hard.length) { const m = Math.round(Math.max(...hard.map(q => q[2])) * 100); out.push({ msg: (hard.length === 1 ? 'A hard jump: it takes ' + m + '%' : hard.length + ' hard jumps: they take up to ' + m + '%') + ' of this hero’s reach. Move those pieces a little closer if the level should be easy.', ids: [...new Set(hard.flatMap(q => [q[0].id, q[1].id]))] }); }
  return out;
}
/* what each piece belongs to, by its name */
const CLIMES = { cold: [/snow|\bice\b|\bicy|icicle|frost|frozen|igloo|penguin|aurora|arctic|winter|\bsled\b|polar|glacier|ice-|-ice/i, 'snowy'], hot: [/lava|magma|volcan|ember|cinder|molten|inferno|\bfire ?(bar|ball|pit|wall|jet)|firejet|flame/i, 'hot'], dry: [/cactus|desert|pyramid|camel|\bsand\b|-sand|dune|canyon|tumbleweed|oasis|scorpion/i, 'desert'], wet: [/coral|seaweed|kelp|\bfish\b|shark|octopus|submarine|anemone|underwater|deep sea|\breef\b/i, 'underwater'], warm: [/palm|jungle|tropic|parrot|toucan|coconut|hibiscus/i, 'tropical'] };
const CLASH = { cold: ['hot', 'dry', 'warm'], hot: ['cold', 'wet'], dry: ['cold', 'wet'], wet: ['hot', 'dry'], warm: ['cold'] };
function climeOf(d) { if (!d) return ''; if (d.clime9 !== undefined) return d.clime9; let r = ''; for (const k in CLIMES) if (CLIMES[k][0].test(d.name + ' ' + (d.style ? '' : d.id))) { r = k; break; } return (d.clime9 = r); }
function climeCheck(s) {
  if (s.kind === '3d') return []; const V = {}, vote = (k, n) => { if (k) V[k] = (V[k] || 0) + n; }, word = t => { for (const k in CLIMES) if (CLIMES[k][0].test(t)) return k; return ''; };
  const bg = G.BACKDROPS.find(b => b.id === s.bg) || {}; vote(word((bg.name || '') + ' ' + (bg.id || '')), 4); vote({ snow: 'cold', blizzard: 'cold', hail: 'cold', embers: 'hot', ash: 'hot', dust: 'dry', sandstorm: 'dry', bubbles: 'wet' }[s.weather] || word(s.weather || ''), 2);
  let area = 0; const A = {}; for (const o of s.objects) if (o.role === 'solid') { const a = o.w * o.h, k = climeOf(defOf(o.a)); area += a; if (k) A[k] = (A[k] || 0) + a; } for (const k in A) vote(k, A[k] / area * 4);
  const top = Object.keys(V).sort((a, b) => V[b] - V[a])[0]; if (!top || V[top] < 2.4) return []; const out = [];
  for (const k of CLASH[top]) {
    const L = s.objects.filter(o => climeOf(defOf(o.a)) === k && o.role !== 'player'); if (!L.length || V[k] >= V[top] * 0.8) continue; const names = [...new Set(L.map(o => defOf(o.a).name.toLowerCase()))], sub = {};
    for (const o of L) { const d = defOf(o.a); if (sub[o.a] === undefined) { const C = G.CATALOG.filter(q => q.role === o.role && q.cat === d.cat && climeOf(q) === top && q.id !== o.a && !q.style).concat(G.CATALOG.filter(q => q.role === o.role && climeOf(q) === top && q.id !== o.a)); sub[o.a] = C.sort((a, b) => Math.abs(Math.log(a.w / a.h * d.h / d.w)) - Math.abs(Math.log(b.w / b.h * d.h / d.w)))[0] || null; } }
    const can = L.filter(o => sub[o.a]);
    out.push({ msg: (L.length === 1 ? 'A ' + CLIMES[k][1] + ' piece' : L.length + ' ' + CLIMES[k][1] + ' pieces') + ' in ' + (top === 'wet' ? 'an ' : 'a ') + CLIMES[top][1] + ' level: ' + names.slice(0, 4).join(', ') + (names.length > 4 ? ' and ' + (names.length - 4) + ' more' : '') + '. Keep them if you mean it.', ids: L.map(o => o.id), fix: can.length ? ['Swap for ' + CLIMES[top][1] + ' ones', function () { for (const o of can) { const d = sub[o.a]; o.a = d.id; o.color = d.color; o.color2 = d.color2; if (!d.tile) { const f = o.y + o.h / 2; o.w = d.w; o.h = d.h; o.y = f - o.h / 2; } } commit(); refreshAll(); toast(can.length + (can.length === 1 ? ' piece' : ' pieces') + ' swapped'); }] : null });
  }
  return out;
}
{ const check0 = checkLevel; checkLevel = function (s) { const out = check0(s); for (const f of [jumpCheck, climeCheck]) try { out.push(...f(s)); } catch (e) { console.warn(e); } return out; }; }
{ const sec0 = levelCheckSection; levelCheckSection = function (s) { const box = sec0(s), res = checkLevel(s), B = [...box.querySelectorAll('button.issue')]; res.forEach((r, i) => { if (r.fix && B[i]) B[i].after(h('button', { class: 'wide', type: 'button', text: r.fix[0], onclick: r.fix[1] })); }); return box; }; }
{ const demo0 = demoProject; demoProject = function (id) { const P = demo0(id); for (const s of P.scenes || []) { if (s.kind === '3d' || !(s.objects || []).some(o => o.a === 'lv-lava')) continue; const r = climeCheck(s); if (!r.length) continue; const d = defOf('mc-pit'); for (const o of s.objects) if (o.a === 'lv-lava' && r.some(q => q.ids.indexOf(o.id) >= 0)) { o.a = d.id; o.color = d.color; o.color2 = d.color2; } } return P; }; }
