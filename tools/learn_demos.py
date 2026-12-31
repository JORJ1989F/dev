"""Makes src/editor-more9l1.js: a tiny level and the keys to press for each 2D option, taken from the mechanics tests (test/mech.py), so the lessons show what is really tested.
python3 tools/learn_demos.py      Produced by Jack Orville Rose Jr."""
import re, glob, json, pathlib
from playwright.sync_api import sync_playwright
src = open('test/mech.py').read(); JS = src[src.index('JS = r"""') + 9:]; JS = JS[:JS.index('"""')]
JS = JS.replace('/*EXTRA*/', '\n'.join(open(f).read() for f in sorted(glob.glob('test/mech_*.js'))))
JS = JS.replace('function game(objs, so) {', """let REC = null;
function game(objs, so) {
  const pack = o => { const base = O(o.a, o.x, o.y), q = {}; for (const k in o) if (k !== 'id' && k !== 'a' && k !== 'x' && k !== 'y' && JSON.stringify(o[k]) !== JSON.stringify(base[k])) q[k] = o[k]; if (q.p) { const p = {}; for (const k in q.p) if (JSON.stringify(q.p[k]) !== JSON.stringify((base.p || {})[k])) p[k] = q.p[k]; q.p = p; } return [o.a, Math.round(o.x), Math.round(o.y)].concat(Object.keys(q).length ? [q] : []); };
  const one = { o: objs.map(pack), s: so || {}, k: [], x: [1e9, -1e9, 1e9, -1e9] }; REC.push(one); const g = game0(objs, so);
  const look = () => { const s = g.debug(); if (s.x != null) { one.x[0] = Math.min(one.x[0], s.x); one.x[1] = Math.max(one.x[1], s.x); one.x[2] = Math.min(one.x[2], s.y); one.x[3] = Math.max(one.x[3], s.y); } }; look();
  return new Proxy(g, { get: (t, k) => k === 'advance' ? (s, keys, q) => { for (let left = s; left > 1e-6; left -= 0.1) { t.advance(Math.min(0.1, left), keys, q); look(); } one.k.push([+s.toFixed(3), keys || []]); } : k === 'press' ? w => { one.k.push(w); t.press(w); } : typeof t[k] === 'function' ? t[k].bind(t) : t[k] });
}
function game0(objs, so) {""")
JS = JS[:JS.index('window.runMech')] + "window.rec = () => { const out = []; for (const k of Object.keys(tests)) { REC = []; try { tests[k](); } catch (e) { out.push([k, 'ERR ' + e.message]); continue; } out.push([k, REC]); } if (cur) cur.destroy(); if (host) host.remove(); return out; };"
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader"]); pg = b.new_page(viewport={"width": 960, "height": 540})
    pg.clock.install(time=0); pg.add_init_script("window.__quiet = 1"); pg.goto(pathlib.Path('index.html').resolve().as_uri()); pg.clock.pause_at(1000)
    # which demos and which kinds of game use an option
    USE = pg.evaluate("""() => { const out = {}, F = __gds.FIELDS, sel = {}; for (const r in F) for (const f of F[r]) if (f.t === 'sel' && !f.ref) sel[r + '.' + f.k] = 1; const add = (k, who, i) => { const L = out[k] = out[k] || { d: [], m: [] }; if (typeof who === 'number') { if (L.m.indexOf(who) < 0) L.m.push(who); } else if (L.d.length < 5 && !L.d.some(q => q[0] === who)) L.d.push([who, i]); };
      const scan = (p, who) => p.scenes.forEach((s, i) => { if (s.kind === '3d') return; for (const k in s.rules || {}) if (s.rules[k]) add('rule.' + k, who, i); if (s.dark) add('level.dark', who, i); if (s.scroll) add('level.scroll', who, i); if (s.timeLimit) add('level.timeLimit', who, i); if (s.gravity === false) add('level.view', who, i); if (s.weather && s.weather !== 'none') add('level.weather', who, i); if (s.gravityMul && s.gravityMul !== 1) add('level.gravityMul', who, i); if (s.cam && s.cam.follow) add('camera.follow=' + s.cam.follow, who, i);
        for (const o of s.objects) { add(o.role, who, i); if (o.m && o.m.type && o.m.type !== 'none') add('motion', who, i); const base = (GDS.ROLES[o.role] || {}).p || {}; for (const k in o.p || {}) { const v = o.p[k]; if (v === false || v === 0 || v === '' || v == null || v === 'none') continue; if (sel[o.role + '.' + k]) { add(o.role + '.' + k + '=' + v, who, i); add(o.role + '.' + k, who, i); if (k === 'wire') add('wiring', who, i); } else if (JSON.stringify(v) !== JSON.stringify(base[k])) add(o.role + '.' + k, who, i); } } });
      __gds.MODES.forEach((m, i) => { if (m.d === 3 || m.id === 'blank2' || m.id === 'mixed') return; try { scan(m.make ? m.make() : __gds.demoProject(m.ex), i); } catch (e) {} }); for (const d of __gds.demos) try { const p = __gds.demoProject(d.id); if (p) scan(p, d.id); } catch (e) {} return out; }""")
    pg.evaluate("() => {" + JS + "}"); R = dict((r[0], r[1]) for r in pg.evaluate("rec()")); b.close()
T = [l for l in open('src/editor-more9l2.txt').read().split('\n') if l]; need = {}
def pick(name, key):
    G = R[name]; k = key.split('.')[-1].split('=')[0]; rule = key.startswith('rule.')
    hit = [g for g in G if (rule and (g['s'].get('rules') or {}).get(k)) or (not rule and any((o[3].get('p') or {}).get(k) for o in g['o'] if len(o) > 3))]; g = dict((hit or G)[0]); K = []
    for q in g['k']:
        if isinstance(q, list) and K and isinstance(K[-1], list) and K[-1][1] == q[1]: K[-1] = [round(K[-1][0] + q[0], 3), q[1]]
        elif isinstance(q, str) or q[0] > 0: K.append(q)
    short = {'ArrowRight': 'R', 'ArrowLeft': 'L', 'ArrowUp': 'U', 'ArrowDown': 'D', 'Space': 'S', 'ShiftLeft': 'H', 'KeyX': 'X'}; return {'o': g['o'], 's': g['s'], 'k': [q if isinstance(q, str) else [q[0], ''.join(short.get(z, '?' + z) for z in q[1])] for q in K], 'x': [round(v) for v in g['x']]}
for l in T:
    if l[0] == '@': continue
    key, d = l.split('~')[:2]; d = d.split('|')[0]
    if d[0] in '#*': continue
    need.setdefault(d, pick(d, key))
use = {k: [v['d'], v['m']] for k, v in USE.items() if any(l.split('~')[0] == k for l in T)}
out = '/* The lessons of the tutorial: words, the tiny level behind each one, and which demos use it. Made by tools/learn_demos.py; edit src/editor-more9l2.txt instead. Produced by Jack Orville Rose Jr. */\n'
out += 'const LTEXT = ' + json.dumps('\n'.join(T), ensure_ascii=False) + ';\nconst LDEMO = ' + json.dumps(need, separators=(',', ':')) + ';\nconst LUSE = ' + json.dumps(use, separators=(',', ':')) + ';\n'
open('src/editor-more9l1.js', 'w').write(out); print(len(T), 'lines,', len(need), 'levels,', len(use), 'used in demos,', len(out), 'bytes')
