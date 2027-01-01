#!/usr/bin/env node
/* Turns the rules of the 2D engine (src/runtime-play.js) into GDScript, so a game exported to Godot follows the very same rules.
     node tools/js2gd.js            writes src/godot-rules.gd and src/godot-thing.gd
   It knows the part of JavaScript those rules are written in and stops with the line number on anything else.
   Needs acorn (npm install acorn) only when the rules change. Produced by Jack Orville Rose Jr. */
'use strict';
const fs = require('fs'), path = require('path'), ROOT = path.join(__dirname, '..');
let acorn; for (const p of ['acorn', '/opt/npm-tools/node_modules/acorn', '/opt/node-tools/node_modules/acorn']) { try { acorn = require(p); break; } catch (e) {} } if (!acorn) throw new Error('npm install acorn first');
const src = fs.readFileSync(ROOT + '/src/runtime-play.js', 'utf8'), comments = [];
const ast = acorn.parse(src, { ecmaVersion: 2022, locations: true, onComment: comments });
const text = n => src.slice(n.start, n.end), die = (n, m) => { throw new Error('runtime-play.js:' + n.loc.start.line + ' ' + m + ': ' + text(n).slice(0, 140)); };

/* what to take: everything these need, except what Godot does its own way */
const START = ['countReset', 'addCount', 'startQuest', 'enough', 'swapHero', 'tally', 'give', 'step', 'loadLevel', 'fire', 'pressJump', 'updateCamera', 'pickMusic', 'lightOf', 'groundBelow', 'canFire', 'isDark', 'comeBack', 'kitNext', 'kitStart'];
const HAND = new Set(['hillLine', 'onlySecret', 'startTalk', 'storyNote', 'storyEvent', 'counterOf', 'readInput', 'soundStep', 'finish', 'rumble', 'sfx', 'show', 'setT', 'near', 'nearPlats', 'live', 'eventSong', 'startMax', 'makeObject', 'hitboxOf', 'load3', 'leave3', 'lookOf', 'audio', 'settings', 'opts', '$', '$$', 'cheat', 'project', 'say3']);
const OUTER = { clamp: 'num', lerp: 'num', TILE: 'num', VW: 'num', VH: 'num', TAU: 'num', STEP: 'num', FEEL: 'dict', CAT_BY_ID: 'dict', ROLES: 'dict', LIGHTS: 'dict', CH: 'dict', hash: 'num', makeObject: 'dict', hillLine: 'arr', hitboxOf: 'thing', AMB: 'dict', EVENTS: 'arr', uid: 'str', near: 'arr', nearPlats: 'arr', live: 'arr', rumble: 'any', sfx: 'any', readInput: 'any', soundStep: 'any', finish: 'any', eventSong: 'str', startMax: 'num', TOOLS: 'dict', TOOLKEYS: 'arr' };
const FEEL = { accel: 10800, stop: 13200, airControl: 0.65, timeUp: 0.36, fallBoost: 1.6, cutBoost: 2.4, maxFall: 2700, coyote: 0.09, buffer: 0.12 };
const DICTPROP = new Set(['p', 'm', 'o', 's', 'buff']), DICTVAR = new Set(['count', 'count0', 'quest', 'RU', 'scene', 'keyBag', 'chanOn', 'coinChan', 'zones', 'muHold', 'project', 'AU', 'CAT_BY_ID', 'ROLES', 'LIGHTS', 'CH', 'AMB', 'PNAME', 'TOOLS', 'kit', 'settings', 'opts']);
const DROP = /\$\(|\$\$\(|\bopts\b|\bis3\b|load3|leave3|lookOf|setT\(/;
const RET = { ovl: 'bool', blocks: 'bool', active: 'bool', has: 'bool', isDark: 'bool', standing: 'bool', hazardOn: 'bool', pushCrate: 'bool', tool: 'bool', kitOn: 'bool', inDark: 'bool', sameRoom: 'bool', kitGive: 'bool' };
const RESERVED = new Set(('in is as self super var func pass and or not match when signal class enum static const extends tool await yield void null true false if elif else for while break continue return assert breakpoint preload PI TAU INF NAN ' +
  'range str int float bool len load print abs ceil floor round sign sin cos tan min max pow sqrt exp log wrap snapped randf fmod posmod move_toward hash lerp clamp char ord step get set free call script notification dict num').split(' '));

/* the functions and variables of createGame */
const make = ast.body.find(n => n.type === 'FunctionDeclaration' && n.id.name === 'createGame'), decl = new Map();
for (const n of make.body.body) {
  if (n.type === 'FunctionDeclaration') decl.set(n.id.name, { kind: 'fn', params: n.params, body: n.body, node: n });
  else if (n.type === 'VariableDeclaration') for (const d of n.declarations) { if (d.id.type !== 'Identifier') continue; const f = d.init && d.init.type === 'ArrowFunctionExpression'; decl.set(d.id.name, f ? { kind: 'fn', params: d.init.params, body: d.init.body, node: n } : { kind: 'var', init: d.init, node: d }); }
}
const kids = n => { const out = []; for (const k in n) { if (k === 'loc') continue; const v = n[k]; if (Array.isArray(v)) out.push(...v.filter(x => x && x.type)); else if (v && v.type) out.push(v); } return out; };
const walk = (n, f) => { if (f(n) === false) return; for (const k of kids(n)) walk(k, f); };
const used = new Set(); let reach = name => {
  if (used.has(name) || HAND.has(name)) return; const d = decl.get(name); if (!d) return; used.add(name);
  const own = new Set((d.params || []).map(q => q.name)); walk(d.kind === 'fn' ? d.body : d.init || { type: 'x' }, n => { if (n.type === 'VariableDeclarator' && n.id.name) own.add(n.id.name); if (n.type === 'ArrowFunctionExpression') n.params.forEach(q => own.add(q.name)); }); const reachAll = reach; reach = q => { if (!own.has(q)) reachAll(q); };
  walk(d.kind === 'fn' ? d.body : d.init || { type: 'x' }, n => { if (n.type === 'ExpressionStatement' && DROP.test(text(n))) return false; if (n.type === 'MemberExpression' && !n.computed) { walk(n.object, m => { if (m.type === 'Identifier') reach(m.name); }); return false; } if (n.type === 'Property' && !n.computed) { walk(n.value, m => { if (m.type === 'Identifier') reach(m.name); }); return n.value.type !== 'Identifier' ? undefined : false; } if (n.type === 'Identifier') reach(n.name); });
  reach = reachAll;
};
START.forEach(reach);

/* kinds learned in one pass help the next one */
let seenVar = new Map(), seenProp = new Map(), seenArg = new Map(), nullProp = new Set(), nullVar = new Set(), allProp = new Set(), minArgs = new Map(), retKind = new Map();
let oldVar, oldProp, oldArg, oldRet, oldMin;
const learn = (m, k, t) => { if (!m.has(k)) m.set(k, new Set()); m.get(k).add(t); };
const kind = (m, k) => { const s = m && m.get(k); if (!s || s.size !== 1) return 'any'; return [...s][0]; };
const NUMPROP = new Set('x y bx by px py w h hw hh hoy vx vy dir facing dashDir w0 h0 hh0 hoy0 hw0 safeX safeY top bvx x0 chargeT mdx mdy'.split(' ')), NUMARG = new Set(['dt', 'dx', 'dy']), DICTARG = new Set(['makeEnt/0', 'hitboxOf/0', 'makeObject/3']);
const propKind = k => DICTPROP.has(k) ? 'dict' : NUMPROP.has(k) ? 'num' : nullProp.has(k) ? 'any' : kind(oldProp, k);

let scope, fnName, inLambda, loops;
const find = name => { for (let s = scope; s; s = s.up) if (s.v.has(name)) return s.v.get(name); return null; };
const taken = name => { for (let s = scope; s; s = s.up) for (const v of s.v.values()) if (v.gd === name) return true; return false; };
function declare(node, name, t) { let gd = RESERVED.has(name) ? name + '_' : name, i = 2; while (taken(gd) || (used.has(name) && gd === name) || gd in OUTER) gd = name + i++; const v = { gd: gd, key: node, t: t || 'any', lam: inLambda }; scope.v.set(name, v); return v; }
const push = () => { scope = { up: scope, v: new Map() }; }, pull = () => { scope = scope.up; };
const varKind = v => nullVar.has(v.key) ? 'any' : v.fixed || kind(oldVar, v.key);

const E = (s, t, a) => ({ s: s, t: t || 'any', a: !!a });             // code, kind, atom (needs no brackets)
const B = x => x.a ? x.s : '(' + x.s + ')', W = x => !x.a && / if /.test(x.s) ? '(' + x.s + ')' : x.s;
const N = x => x.t === 'num' ? B(x) : 'N(' + x.s + ')';
const str = v => JSON.stringify(v).replace(/\\u([0-9a-f]{4})/g, (m, h) => '\\u' + h);
const numLit = v => { let s = String(v); if (/^-?\d+$/.test(s)) s += '.0'; return s; };
const isNull = n => n.type === 'Literal' && n.value === null && !n.regex || n.type === 'Identifier' && n.name === 'undefined';
const isDict = n => { if (n.type === 'Identifier') { const v = find(n.name); return v ? v.t === 'dict' || varKind(v) === 'dict' : DICTVAR.has(n.name); } if (n.type === 'MemberExpression') return !n.computed && DICTPROP.has(n.property.name) && !(n.object.type === 'Identifier' && n.object.name === 'FEEL') || !n.computed && n.property.name === 'rules'; if (n.type === 'LogicalExpression') return isDict(n.left); if (n.type === 'ConditionalExpression') return isDict(n.consequent); return false; };
const pure = n => { let ok = true; walk(n, m => { if (m.type === 'CallExpression' && !(m.callee.type === 'MemberExpression' && m.callee.object.name === 'Math') && !/^(has|active|blocks|ovl|startMax|eventSong|isDark|standing|beltDir)$/.test(m.callee.name)) ok = false; }); return ok; };

function member(n) {                                   // reading a.b or a[b]
  if (!n.computed) {
    const k = n.property.name, o = n.object;
    if (o.type === 'Identifier' && !find(o.name)) { if (o.name === 'FEEL') return E(numLit(FEEL[k]), 'num', 1); if (o.name === 'Math') return E(k === 'PI' ? 'PI' : die(n, 'Math.' + k), 'num', 1); }
    if (k === 'length') { const x = expr(o); return E(B(x) + '.size()', 'num', 1); }
    if (o.type === 'Identifier' && !find(o.name) && o.name === 'settings') return E('settings.' + k, k === 'difficulty' ? 'str' : 'bool', 1);
    if (o.type === 'Identifier' && !find(o.name) && o.name === 'input') return E('input.' + k, k === 'jumpHeld' || k === 'dashHeld' ? 'bool' : 'num', 1);
    const x = expr(o); if (isDict(o)) return E(B(x) + '.get(' + str(k) + ')', 'any', 1);
    allProp.add(k); return E(B(x) + '.' + safe(k), propKind(k), 1);
  }
  if (n.object.type === 'ObjectExpression') return E(dict(n.object).s + '.get(' + expr(n.property).s + ')', 'any', 1);
  const x = expr(n.object); if (isDict(n.object)) return E(B(x) + '.get(' + expr(n.property).s + ')', 'any', 1);
  if (x.t === 'thing' || (n.object.type === 'Identifier' && n.object.name === 'p')) return E(B(x) + '.get(' + expr(n.property).s + ')', 'any', 1);
  return E('at(' + x.s + ', ' + expr(n.property).s + ')', 'any', 1);
}
const safe = k => ['script', 'set', 'get', 'free', 'call', 'hash'].includes(k) ? k + '_' : k;
function target(n) {                                   // the place an assignment writes to
  if (n.type === 'Identifier') { const v = find(n.name); if (v) { if (inLambda !== v.lam) die(n, 'a small function changes an outer variable'); return { s: v.gd, t: varKind(v), learn: t => learn(seenVar, v.key, t) }; } if (!decl.has(n.name)) die(n, 'unknown name'); return { s: n.name, t: kindOf(n.name), learn: t => learn(seenVar, n.name, t) }; }
  if (n.type !== 'MemberExpression') die(n, 'cannot write there');
  if (!n.computed) { const k = n.property.name, o = expr(n.object); if (n.object.type === 'Identifier' && n.object.name === 'input' && !find('input')) return { s: 'input.' + k, t: 'num', learn: () => {} }; if (isDict(n.object)) return { s: B(o) + '[' + str(k) + ']', t: 'any', read: B(o) + '.get(' + str(k) + ')', learn: () => {} }; allProp.add(k); return { s: B(o) + '.' + safe(k), t: propKind(k), learn: t => learn(seenProp, k, t), prop: k, obj: B(o) }; }
  const o = expr(n.object), k = expr(n.property); if (isDict(n.object)) return { s: B(o) + '[' + k.s + ']', t: 'any', read: B(o) + '.get(' + k.s + ')', learn: () => {} };
  if (o.t === 'thing' || (n.object.type === 'Identifier' && n.object.name === 'p')) return { s: null, t: 'any', read: B(o) + '.get(' + k.s + ')', write: v => B(o) + '.set(' + k.s + ', ' + v + ')', learn: () => {} };
  return { s: B(o) + '[int(' + k.s + ')]', t: 'any', learn: () => {} };
}
const kindOf = name => { if (DICTVAR.has(name)) return 'dict'; if (nullVar.has(name)) return 'any'; const d = decl.get(name); if (d && d.kind === 'fn') return 'fn'; return kind(oldVar, name); };

const MATH1 = { sin: 'sin', cos: 'cos', sqrt: 'sqrt', abs: 'absf', floor: 'floorf', ceil: 'ceilf', exp: 'exp', asin: 'asin', acos: 'acos', tan: 'tan', atan: 'atan', round: 'rnd', sign: 'signf' };
function lambda(n) {
  const was = inLambda; inLambda = n; push(); const ps = n.params.map(q => { if (q.type !== 'Identifier') die(q, 'parameter'); const v = declare(q, q.name); v.lam = n; return v.gd; }); let s;
  if (n.body.type === 'BlockStatement') { const save = out, ind = depth; out = []; depth = ind + 1; block(n.body.body); s = 'func(' + ps.map((q, i) => i ? q + ' = null' : q).join(', ') + '):\n' + out.join('\n'); out = save; depth = ind; }
  else s = 'func(' + ps.join(', ') + '): return ' + expr(n.body).s; pull(); inLambda = was; return E(s, 'fn');
}
function call(n) {
  const c = n.callee, A = n.arguments, a = i => expr(A[i]);
  if (c.type === 'Identifier') {
    const v = find(c.name); if (v) return E(v.gd + '.call(' + A.map(x => expr(x).s).join(', ') + ')', 'any', 1);
    if (c.name === 'clamp') return E('clampf(' + A.map(x => { const q = expr(x); return q.t === 'num' ? q.s : N(q); }).join(', ') + ')', 'num', 1); if (c.name === 'lerp') return E('lerpf(' + A.map(x => { const q = expr(x); return q.t === 'num' ? q.s : N(q); }).join(', ') + ')', 'num', 1);
    if (c.name === 'String') return E('S(' + a(0).s + ')', 'str', 1); if (c.name === 'Set') return E('{}', 'dict', 1);
    if (!decl.has(c.name) && !(c.name in OUTER)) die(n, 'unknown function');
    const d = decl.get(c.name), args = A.map((x, i) => { const q = DICTARG.has(c.name + '/' + i) && x.type === 'ObjectExpression' ? dict(x) : expr(x); if (d && d.kind === 'fn' && d.params[i]) { learn(seenArg, c.name + '/' + i, isNull(x) ? 'any' : q.t); } return q.s; }); if (d) minArgs.set(c.name, Math.min(minArgs.has(c.name) ? minArgs.get(c.name) : 99, A.length));
    return E((c.name === 'hash' ? 'hash2' : c.name) + '(' + args.join(', ') + ')', RET[c.name] || (oldRet && d && oldRet.get(c.name)) || (OUTER[c.name]) || 'any', 1);
  }
  if (c.type !== 'MemberExpression' || c.computed) die(n, 'call');
  const m = c.property.name, o = c.object;
  if (o.type === 'Identifier' && !find(o.name)) {
    if (o.name === 'Math') {
      if (m === 'random') return E('dice()', 'num', 1); if (MATH1[m]) { const q = a(0); return E(MATH1[m] + '(' + (q.t === 'num' ? q.s : N(q)) + ')', 'num', 1); }
      const q = A.map(x => { const e = expr(x); return e.t === 'num' ? e.s : N(e); });
      if (m === 'min' || m === 'max') return E(q.reduce((l, r) => m + 'f(' + l + ', ' + r + ')'), 'num', 1); if (m === 'hypot') return E('hyp(' + q.join(', ') + ')', 'num', 1); if (m === 'atan2') return E('atan2(' + q.join(', ') + ')', 'num', 1); if (m === 'pow') return E('pow(' + q.join(', ') + ')', 'num', 1); die(n, 'Math.' + m);
    }
    if (o.name === 'JSON' && m === 'parse') return E(expr(A[0].arguments[0]).s + '.duplicate(true)', 'dict', 1);
    if (o.name === 'Object') {
      if (m === 'keys') return E(B(a(0)) + '.keys()', 'arr', 1); if (m === 'values') return E(B(a(0)) + '.values()', 'arr', 1);
      if (m === 'assign') { if (A[0].type === 'ObjectExpression' && !A[0].properties.length) return E('merged([' + A.slice(1).map(x => expr(x).s).join(', ') + '])', 'dict', 1); return E('put(' + A.map((x, i) => i && x.type === 'ObjectExpression' ? dict(x).s : expr(x).s).join(', ') + ')', 'thing', 1); }
    }
    if (o.name === 'audio') return E('audio_' + m + '(' + A.map(x => x.type === 'ObjectExpression' ? dict(x).s : expr(x).s).join(', ') + ')', 'any', 1);
  }
  if (m === 'test' && (o.type === 'Literal' && o.regex || o.type === 'Identifier')) return E('rx(' + (o.regex ? str(o.regex.pattern) : o.name) + ', ' + a(0).s + ')', 'bool', 1);
  const x = B(expr(o));
  switch (m) {
    case 'push': return E(A.length === 1 ? x + '.append(' + a(0).s + ')' : x + '.append_array([' + A.map(q => expr(q).s).join(', ') + '])', 'any', 1);
    case 'shift': return E(x + '.pop_front()', 'any', 1); case 'pop': return E(x + '.pop_back()', 'any', 1);
    case 'splice': if (A[1].type === 'Literal' && A[1].value === 1 && A.length === 2) return E(x + '.remove_at(int(' + a(0).s + '))', 'any', 1); return E('cut(' + x + ', ' + A.map(q => expr(q).s).join(', ') + ')', 'any', 1);
    case 'concat': return E(x + ' + ' + B(a(0)), 'arr'); case 'some': return E(x + '.any(' + a(0).s + ')', 'bool', 1); case 'every': return E(x + '.all(' + a(0).s + ')', 'bool', 1);
    case 'filter': return E(x + '.filter(' + a(0).s + ')', 'arr', 1); case 'map': return E(x + '.map(' + a(0).s + ')', 'arr', 1); case 'find': return E('find_in(' + x + ', ' + a(0).s + ')', 'any', 1);
    case 'indexOf': return E(x + '.find(' + a(0).s + ')', 'num', 1); case 'includes': return E(x + '.has(' + a(0).s + ')', 'bool', 1); case 'slice': return E(x + '.slice(' + A.map(q => 'int(' + expr(q).s + ')').join(', ') + ')', 'arr', 1);
    case 'keys': return E(x + '.keys()', 'arr', 1); case 'has': return E(x + '.has(' + a(0).s + ')', 'bool', 1); case 'sort': return E('sorted(' + x + ', ' + a(0).s + ')', 'arr', 1);
    case 'split': return E('S(' + x + ').split(' + a(0).s + ')', 'arr', 1);
  }
  die(n, 'method ' + m);
}
function dict(n) { return E('{' + n.properties.map(q => { if (q.type !== 'Property' || q.computed) die(q, 'object'); return str(q.key.name || String(q.key.value)) + ': ' + (q.value.type === 'ObjectExpression' ? dict(q.value) : expr(q.value)).s; }).join(', ') + '}', 'dict', 1); }
function thing(n) { if (!n.properties.length) return E('{}', 'dict', 1); for (const q of n.properties) { const k = q.key.name; allProp.add(k); learn(seenProp, k, isNull(q.value) ? 'null' : expr(q.value).t); if (isNull(q.value)) nullProp.add(k); } return E('thing(' + dict(n).s + ')', 'thing', 1); }
const REL = { '<': 1, '>': 1, '<=': 1, '>=': 1 };
const stringy = n => n.type === 'Literal' && typeof n.value === 'string' || n.type === 'BinaryExpression' && n.operator === '+' && (stringy(n.left) || stringy(n.right)) || n.type === 'CallExpression' && n.callee.name === 'String' || n.type === 'ConditionalExpression' && (stringy(n.consequent) || stringy(n.alternate));
function cond(n) {                                     // a yes or no
  if (n.type === 'LogicalExpression' && n.operator !== '??') { const f = m => { const q = cond(m); return m.type === 'LogicalExpression' && m.operator !== n.operator || !q.a && /^not | if /.test(q.s) && m.type !== 'UnaryExpression' ? '(' + q.s + ')' : q.s; }; return E(f(n.left) + (n.operator === '&&' ? ' and ' : ' or ') + f(n.right), 'bool'); }
  if (n.type === 'UnaryExpression' && n.operator === '!') { if (n.argument.type === 'UnaryExpression' && n.argument.operator === '!') return cond(n.argument.argument); const q = cond(n.argument); return E('not ' + B(q), 'bool'); }
  if (n.type === 'UnaryExpression' && n.operator === '+') return expr(n);
  return expr(n);
}
function expr(n) {
  switch (n.type) {
    case 'Literal': if (n.regex) return E(str(n.regex.pattern), 'str', 1); if (n.value === null) return E('null', 'any', 1); if (typeof n.value === 'number') return E(numLit(n.value), 'num', n.value >= 0); if (typeof n.value === 'boolean') return E(String(n.value), 'bool', 1); return E(str(n.value), 'str', 1);
    case 'Identifier': { const v = find(n.name); if (v) return E(v.gd, v.t !== 'any' ? v.t : varKind(v), 1); if (n.name === 'undefined') return E('null', 'any', 1); if (n.name === 'Infinity') return E('INF', 'num', 1); if (decl.has(n.name)) return E(n.name, n.name === 'player' ? 'thing' : kindOf(n.name), 1); if (n.name in OUTER) return E(n.name, OUTER[n.name], 1); return die(n, 'unknown name'); }
    case 'MemberExpression': return member(n);
    case 'CallExpression': return call(n);
    case 'NewExpression': if (n.callee.name === 'Set') return E('{}', 'dict', 1); return die(n, 'new');
    case 'ArrowFunctionExpression': return lambda(n);
    case 'ArrayExpression': return E('[' + n.elements.map(x => expr(x).s).join(', ') + ']', 'arr', 1);
    case 'ObjectExpression': return thing(n);
    case 'ConditionalExpression': { const c = cond(n.test), a = expr(n.consequent), b = expr(n.alternate); const t = a.t === b.t ? a.t : 'any'; return E(W(a) + ' if ' + W(c) + ' else ' + b.s, t); }
    case 'UnaryExpression': {
      if (n.operator === '!') { if (n.argument.type === 'UnaryExpression' && n.argument.operator === '!') { const q = cond(n.argument.argument); return q.t === 'bool' ? q : E('T(' + q.s + ')', 'bool', 1); } return cond(n); }
      const x = expr(n.argument); if (n.operator === '-') return x.a && x.t === 'num' && n.argument.type === 'Literal' ? E('-' + x.s, 'num', 1) : E('-' + N(x), 'num'); if (n.operator === '+') return E(x.t === 'num' ? x.s : 'N(' + x.s + ')', 'num', x.t === 'num' ? x.a : 1);
      if (n.operator === 'typeof') return E('kind_of(' + x.s + ')', 'str', 1); return die(n, 'operator');
    }
    case 'LogicalExpression': {
      const r = n.right, L = n.left;
      if (n.operator === '||' && r.type === 'Literal' && typeof r.value === 'number') { const x = expr(L.type === 'UnaryExpression' && L.operator === '+' ? L.argument : L); return r.value === 0 ? (x.t === 'num' ? x : E('N(' + x.s + ')', 'num', 1)) : E('num(' + x.s + ', ' + numLit(r.value) + ')', 'num', 1); }
      if (n.operator === '||' && L.type === 'UnaryExpression' && L.operator === '+' && pure(r)) { const q = expr(r); if (q.t === 'num') return E('num(' + expr(L.argument).s + ', ' + q.s + ')', 'num', 1); }
      if (n.operator === '||' && r.type === 'ObjectExpression' && !r.properties.length) return E('orr(' + expr(L).s + ', {})', 'dict', 1);
      const a = expr(L), b = expr(r); if (a.t === 'bool' && b.t === 'bool') return cond(n);
      if (!pure(L) && !(L.type === 'CallExpression')) die(n, 'both sides would run twice'); const t = a.t === b.t ? a.t : 'any';
      if (n.operator === '||') return L.type === 'CallExpression' ? E('orr(' + a.s + ', ' + b.s + ')', t, 1) : E(B(a) + ' if ' + W(cond(L)) + ' else ' + b.s, t);
      if (n.operator === '&&') return E(W(b) + ' if ' + W(cond(L)) + ' else ' + (a.t === 'bool' ? 'false' : B(a)), a.t === 'bool' && b.t === 'bool' ? 'bool' : 'any'); return die(n, 'operator');
    }
    case 'BinaryExpression': {
      const op = n.operator;
      if (op === '+' && stringy(n)) { const f = m => m.type === 'BinaryExpression' && m.operator === '+' && stringy(m) ? f(m.left) + ' + ' + f(m.right) : m.type === 'Literal' && typeof m.value === 'string' ? str(m.value) : 'S(' + expr(m).s + ')'; return E(f(n), 'str'); }
      if (['===', '==', '!==', '!='].includes(op)) { for (const [x, y] of [[n.left, n.right], [n.right, n.left]]) if (isNull(y)) { if (x.type === 'MemberExpression' && !x.computed && !isDict(x.object)) nullProp.add(x.property.name); if (x.type === 'Identifier') { const v = find(x.name); nullVar.add(v ? v.key : x.name); } } const a = expr(n.left), b = expr(n.right); const mix = (a.t === 'any' && b.t === 'str' && n.right.value === '') || (b.t === 'any' && a.t === 'str'); if (mix) return E((op[0] === '!' ? 'not ' : '') + 'same(' + a.s + ', ' + b.s + ')', 'bool', op[0] !== '!'); return E(B(a) + (op[0] === '=' ? ' == ' : ' != ') + B(b), 'bool'); }
      if (op === 'in') return E(B(expr(n.right)) + '.has(' + expr(n.left).s + ')', 'bool', 1);
      const a = expr(n.left), b = expr(n.right);
      if (REL[op]) {                                   // nothing compared with a number is never true in the web version, not even with 0
        const zero = (m, q, other, flip) => { const l = other.type === 'Literal' ? other.value : other.type === 'UnaryExpression' && other.operator === '-' && other.argument.type === 'Literal' ? -other.argument.value : null; if (l === null) return ''; const o = flip ? { '<': '>', '>': '<', '<=': '>=', '>=': '<=' }[op] : op, yes = o === '<' ? 0 < l : o === '>' ? 0 > l : o === '<=' ? 0 <= l : 0 >= l; if (!yes) return ''; const c = m.type === 'UnaryExpression' && m.operator === '+' ? expr(m.argument) : q; return c.t === 'num' || /^N\(/.test(c.s) || m.type === 'BinaryExpression' ? '' : B(c) + ' != null and '; };
        const z = zero(n.left, a, n.right, false) + zero(n.right, b, n.left, true); return E((z ? '(' + z : '') + N(a) + ' ' + op + ' ' + N(b) + (z ? ')' : ''), 'bool', z ? 1 : 0);
      }
      if (op === '%') return E('fmod(' + (a.t === 'num' ? a.s : N(a)) + ', ' + (b.t === 'num' ? b.s : N(b)) + ')', 'num', 1); if (op === '|' && n.right.value === 0) return E('floorf(' + (a.t === 'num' ? a.s : N(a)) + ')', 'num', 1); if (op === '**') return E('pow(' + N(a) + ', ' + N(b) + ')', 'num', 1);
      if ('+-*/'.includes(op)) { const tight = (m, q, right) => q.a || q.t !== 'num' ? N(q) : m.type === 'BinaryExpression' && ('*/'.includes(m.operator) && '+-'.includes(op) || '+-'.includes(m.operator) && '+-'.includes(op) && !right || '*/'.includes(m.operator) && op === '*' && !right) ? q.s : '(' + q.s + ')'; return E(tight(n.left, a) + ' ' + op + ' ' + tight(n.right, b, true), 'num'); } return die(n, 'operator');
    }
    case 'UpdateExpression': { const t = target(n.argument); if (n.prefix && n.operator === '--' && t.prop) { t.learn('num'); return E('less(' + t.obj + ', ' + str(t.prop) + ', 1.0)', 'num', 1); } return die(n, 'a change inside a sum'); }
    case 'AssignmentExpression': { const t = target(n.left); if (n.operator === '-=' && t.prop) { t.learn('num'); return E('less(' + t.obj + ', ' + str(t.prop) + ', ' + expr(n.right).s + ')', 'num', 1); } return die(n, 'a change inside a sum'); }
  }
  return die(n, n.type);
}

let out = [], depth = 1;
const line = s => out.push('\t'.repeat(depth) + s);
function assign(n) {                                   // a = b = c, a += b
  const op = n.operator; if (n.right.type === 'AssignmentExpression') { const inner = assign(n.right), t = target(n.left); t.learn(inner.t); if (op !== '=') die(n, 'chain'); line(t.write ? t.write(inner.s) : t.s + ' = ' + inner.s); return { s: t.read || t.s, t: inner.t }; }
  const t = target(n.left);
  if (op === '=') { const nul = isNull(n.right), r = n.right.type === 'ObjectExpression' && n.left.type === 'Identifier' && DICTVAR.has(n.left.name) && n.right.properties.length ? dict(n.right) : expr(n.right); if (nul) { if (t.prop) nullProp.add(t.prop); else if (n.left.type === 'Identifier') { const v = find(n.left.name); nullVar.add(v ? v.key : n.left.name); } } t.learn(nul ? 'null' : r.t); line(t.write ? t.write(r.s) : t.s + ' = ' + r.s); return { s: t.read || t.s, t: r.t }; }
  if (op === '||=') die(n, 'operator'); const o = op[0], r = expr(n.right), s = n.operator === '+=' && stringy(n.right); if (s) { line(t.s + ' = S(' + (t.read || t.s) + ') + ' + r.s); t.learn('str'); return t; } t.learn('num');
  const cur = t.read || t.s; if (t.write) line(t.write(N(E(cur, 'any', 1)) + ' ' + o + ' ' + N(r))); else if (t.t === 'num' || (!t.read && oldProp && t.t === 'num')) line(t.s + ' ' + op + ' ' + (r.t === 'num' ? r.s : N(r))); else line(t.s + ' = N(' + cur + ') ' + o + ' ' + N(r)); return { s: cur, t: 'num' };
}
function stmtExpr(n) {
  if (n.type === 'SequenceExpression') return n.expressions.forEach(stmtExpr);
  if (n.type === 'AssignmentExpression' && n.left.type === 'MemberExpression' && n.left.property.name === 'length') { line(B(expr(n.left.object)) + '.clear()'); return; }
  if (n.type === 'AssignmentExpression') { assign(n); return; }
  if (n.type === 'UpdateExpression') { const t = target(n.argument); t.learn('num'); const o = n.operator[0]; if (t.t === 'num') line(t.s + ' ' + o + '= 1.0'); else line(t.write ? t.write('N(' + t.read + ') ' + o + ' 1.0') : t.s + ' = N(' + (t.read || t.s) + ') ' + o + ' 1.0'); return; }
  if (n.type === 'UnaryExpression' && n.operator === 'delete') { const m = n.argument; line(B(expr(m.object)) + '.erase(' + (m.computed ? expr(m.property).s : str(m.property.name)) + ')'); return; }
  if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && n.callee.object.name === 'Object' && n.callee.property.name === 'assign' && n.arguments.length === 2 && n.arguments[1].type === 'ObjectExpression' && n.arguments[0].type === 'Identifier') {
    const o = B(expr(n.arguments[0])); for (const q of n.arguments[1].properties) { const k = q.key.name; allProp.add(k); const nul = isNull(q.value), v = expr(q.value); if (nul) nullProp.add(k); learn(seenProp, k, nul ? 'null' : v.t); line(o + '.' + safe(k) + ' = ' + v.s); } return;
  }
  if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && n.callee.property.name === 'forEach') { const f = n.arguments[0]; push(); const v = declare(f.params[0], f.params[0].name); line('for ' + v.gd + ' in ' + expr(n.callee.object).s + ':'); depth++; if (f.body.type === 'BlockStatement') block(f.body.body); else stmtExpr(f.body); depth--; pull(); return; }
  if (n.type === 'LogicalExpression' && n.operator === '&&') { line('if ' + cond(n.left).s + ':'); depth++; stmtExpr(n.right); depth--; return; }
  if (n.type === 'ConditionalExpression') { line('if ' + cond(n.test).s + ':'); depth++; stmtExpr(n.consequent); depth--; line('else:'); depth++; stmtExpr(n.alternate); depth--; return; }
  if (n.type !== 'CallExpression') die(n, 'statement'); line(expr(n).s);
}
function block(list) { push(); const at = out.length; for (const s of list) stmt(s); if (out.length === at) line('pass'); pull(); }
const body = n => { depth++; block(n.type === 'BlockStatement' ? n.body : [n]); depth--; };
const bare = s => s.replace(/^\((.*)\)$/, (m, q) => { let d = 0; for (const c of q) { if (c === '(') d++; if (c === ')' && --d < 0) return m; } return q; });
function writes(n, name) { let w = false; walk(n, m => { if ((m.type === 'AssignmentExpression' && m.left.name === name) || (m.type === 'UpdateExpression' && m.argument.name === name)) w = true; }); return w; }
const wrong = new Map();
function stmt(n, chained) { const sc = scope, d = depth, l = inLambda; try { stmt1(n, chained); } catch (e) { if (!/^runtime/.test(e.message)) throw e; wrong.set(e.message, 1); scope = sc; depth = d; inLambda = l; } }
function stmt1(n, chained) {
  if (n.type !== 'BlockStatement' && n.type !== 'IfStatement' && n.type !== 'ForOfStatement' && DROP.test(text(n)) || n.type === 'IfStatement' && DROP.test(text(n.test))) return;
  switch (n.type) {
    case 'EmptyStatement': return;
    case 'BlockStatement': { push(); for (const s of n.body) stmt(s); pull(); return; }
    case 'ExpressionStatement': stmtExpr(n.expression); return;
    case 'VariableDeclaration': for (const d of n.declarations) {
      if (d.id.type === 'ArrayPattern') { const src2 = expr(d.init), tmp = declare(d, 'pair'); line('var ' + tmp.gd + ' = ' + src2.s); d.id.elements.forEach((q, i) => { const v = declare(q, q.name); line('var ' + v.gd + ' = at(' + tmp.gd + ', ' + i + ')'); }); continue; }
      const dk = d.init && isDict(d.init); let r = d.init ? expr(d.init) : null; const late = taken(d.id.name); void late; const v = declare(d, d.id.name, dk || r && r.t === 'dict' ? 'dict' : r && r.t === 'thing' ? 'thing' : 'any'); v.lam = inLambda; if (r) { const nul = isNull(d.init); if (nul) nullVar.add(d); learn(seenVar, d, nul ? 'null' : r.t); } else nullVar.has(d) || learn(seenVar, d, kind(oldVar, d) === 'num' ? 'num' : 'none');
      line('var ' + v.gd + ' = ' + (r ? r.s : kind(oldVar, d) === 'num' ? '0.0' : 'null'));
    } return;
    case 'ReturnStatement': if (n.argument && n.argument.type === 'AssignmentExpression') { assign(n.argument); line('return'); return; } if (n.argument) { const r = !inLambda && RET[fnName] === 'bool' ? cond(n.argument) : expr(n.argument); if (!inLambda) learn(retKind, fnName, isNull(n.argument) ? 'any' : r.t); line('return ' + r.s); } else { if (!inLambda) learn(retKind, fnName, 'none'); line('return'); } return;
    case 'IfStatement': {
      const c = cond(n.test); line((chained ? 'elif ' : 'if ') + bare(c.s) + ':'); body(n.consequent); if (n.alternate) { if (n.alternate.type === 'IfStatement' && !DROP.test(text(n.alternate.test))) stmt(n.alternate, true); else { line('else:'); body(n.alternate); } } return;
    }
    case 'ForOfStatement': case 'ForInStatement': {
      const it = expr(n.right), dk = n.type === 'ForInStatement'; push(); const id = n.left.declarations[0].id; if (id.type !== 'Identifier') { const v = declare(id, 'pair'); line('for ' + v.gd + ' in ' + it.s + ':'); loops.push(null); depth++; push(); id.elements.forEach((q, i) => { const w = declare(q, q.name); line('var ' + w.gd + ' = at(' + v.gd + ', ' + i + ')'); }); block(n.body.type === 'BlockStatement' ? n.body.body : [n.body]); pull(); depth--; loops.pop(); pull(); return; }
      const v = declare(id, id.name); if (n.right.type === 'ArrayExpression' && n.right.elements.every(x => expr(x).t === 'num')) learn(seenVar, id, 'num'); line('for ' + v.gd + ' in ' + it.s + (dk ? '.keys()' : '') + ':'); loops.push(null); body(n.body); loops.pop(); pull(); return;
    }
    case 'ForStatement': {
      const d = n.init && n.init.type === 'VariableDeclaration' && n.init.declarations.length === 1 && n.init.declarations[0], t = n.test, u = n.update; push();
      if (d && t && t.type === 'BinaryExpression' && t.left.name === d.id.name && u && u.type === 'UpdateExpression' && u.argument.name === d.id.name && !writes(n.body, d.id.name) && (u.operator === '++' && t.operator === '<' || u.operator === '--' && t.operator === '>=')) {
        const a = expr(d.init), b = expr(t.right), v = declare(d, d.id.name); learn(seenVar, d, 'num'); const I = q => /^-?\d+\.0$/.test(q.s) ? q.s.slice(0, -2) : 'int(' + q.s + ')'; line('for ' + v.gd + ' in range(' + (u.operator === '++' ? (a.s === '0.0' ? '' : I(a) + ', ') + I(b) : I(a) + ', ' + I(b) + ' - 1, -1') + '):'); loops.push(null); body(n.body); loops.pop(); pull(); return;
      }
      if (n.init) { if (n.init.type === 'VariableDeclaration') stmt(n.init); else stmtExpr(n.init); } line('while ' + (t ? cond(t).s : 'true') + ':'); loops.push(u); depth++; block(n.body.type === 'BlockStatement' ? n.body.body : [n.body]); if (u) stmtExpr(u); depth--; loops.pop(); pull(); return;
    }
    case 'WhileStatement': line('while ' + cond(n.test).s + ':'); loops.push(null); body(n.body); loops.pop(); return;
    case 'ContinueStatement': { const u = loops[loops.length - 1]; if (u) stmtExpr(u); line('continue'); return; }
    case 'BreakStatement': line('break'); return;
  }
  die(n, n.type);
}

function note(node, open) {                            // the comments of a function: the line above it, and the one after its first bracket
  const L = node.loc.start.line, c = comments.filter(q => q.loc.end.line === L - 1 || q.type === 'Line' && q.loc.start.line === L).map(q => q.value.replace(/-{4,}/g, '').replace(/={4,}/g, '').split('\n').map(s => s.trim()).filter(Boolean).join(' ').trim()).filter(Boolean); void open; return c.map(s => '## ' + s[0].toUpperCase() + s.slice(1));
}
function pass() {
  seenVar = new Map(); seenProp = new Map(); seenArg = new Map(); minArgs = new Map(); retKind = new Map(); wrong.clear(); const fns = [], vars = [];
  for (const name of used) {
    const d = decl.get(name); scope = null; inLambda = null; loops = []; out = []; depth = 1; fnName = name;
    if (d.kind === 'var') { if (name === 'scene') { vars.push([name, '{}', d.node]); continue; } push(); let r = null; if (d.init) { r = d.init.type === 'ObjectExpression' ? (d.init.properties.length ? (DICTVAR.has(name) ? dict(d.init) : thing(d.init)) : E('{}', 'dict')) : expr(d.init); const nul = isNull(d.init); if (nul) nullVar.add(name); learn(seenVar, name, nul ? 'null' : r.t); } pull(); vars.push([name, r ? r.s : 'null', d.node]); continue; }
    push(); const ps = d.params.map((q, i) => { if (q.type !== 'Identifier') die(q, 'parameter'); const v = declare(q, q.name); const k = oldMin && i >= oldMin.get(name) ? 'any' : DICTARG.has(name + '/' + i) ? 'dict' : NUMARG.has(q.name) ? 'num' : kind(oldArg, name + '/' + i); if (k !== 'any' && k !== 'null') v.fixed = k; if (v.fixed === 'dict' || v.fixed === 'thing') v.t = v.fixed; return v.gd; });
    if (d.body.type === 'BlockStatement') block(d.body.body); else { const r = RET[name] === 'bool' ? cond(d.body) : expr(d.body); learn(retKind, name, r.t); line('return ' + r.s); }
    pull(); if (name === 'index') line('sort_ground()'); fns.push([name, ps, out, d.node]);
  }
  return { fns: fns, vars: vars };
}
let R; for (let i = 0; i < 7; i++) { R = pass(); oldVar = seenVar; oldProp = seenProp; oldArg = seenArg; oldMin = new Map(minArgs); oldRet = new Map([...retKind].map(([k, s]) => [k, s.size === 1 && !s.has('none') ? [...s][0] : 'any'])); }

if (wrong.size) { console.error([...wrong.keys()].join('\n')); process.exit(1); }
const HEAD = '## Made by tools/js2gd.js from the engine of 4K Game Dev Studio: the same rules as the web version, line for line.\n## Produced by Jack Orville Rose Jr.\n';
const NAMES = '##\n## Short names: x y middle, hw hh half width and height, hoy how far the box sits below the middle, vx vy speed, px py where it was,\n## p options set in the studio, s how it looks right now, o the piece as it was placed, RU the rules of the level.\n';
let g = 'extends "res://scripts/rules_base.gd"\n## Everything that happens in a 2D level, one step at a time.\n' + HEAD + NAMES + '\n';
const nullable = new Set([...nullVar].filter(x => typeof x === 'string'));
for (const [name, s, node] of R.vars) { const upper = /^[A-Z_0-9]+$/.test(name) && !/\bdice\b|[a-z_]+\(/.test(s) && !nullable.has(name) && name !== 'RU'; g += (upper ? 'const ' : 'var ') + name + ' = ' + s + '\n'; }
for (const [name, ps, body2, node] of R.fns) { const min = minArgs.has(name) ? minArgs.get(name) : ps.length; g += '\n\n' + note(node).map(s => s + '\n').join('') + 'func ' + name + '(' + ps.map((q, i) => q + (i >= min ? ' = null' : '')).join(', ') + '):\n' + body2.join('\n') + '\n'; }
fs.writeFileSync(ROOT + '/src/godot-rules.gd', g.replace(/\.zoomable/g, '.get("zoomable")'));
const def = k => { if (k === 'x' || k === 'y') return '0.0'; const t = propKind(k); return DICTPROP.has(k) ? '{}' : t === 'num' ? '0.0' : t === 'bool' ? 'false' : t === 'str' ? '""' : 'null'; };
for (const k of ['dashHeld', 'jumpHeld']) { allProp.add(k); learn(oldProp, k, 'bool'); }
const props = [...allProp].filter(k => !['length'].includes(k)).sort();
fs.writeFileSync(ROOT + '/src/godot-thing.gd', 'extends RefCounted\n## Anything in a level: the hero, a coin, an enemy, a shot, a spark.\n' + HEAD + '\nvar node: Node2D = null                                 ## its picture in the level, if it has one\n' + props.filter(k => k !== 'node').map(k => 'var ' + safe(k) + ' = ' + def(k) + '\n').join(''));
console.log(R.fns.length + ' functions, ' + R.vars.length + ' variables, ' + props.length + ' properties, ' + g.split('\n').length + ' lines'); if (process.argv[2] === '-v') console.log([...used].join(' '));
