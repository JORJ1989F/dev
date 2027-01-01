/* ---------- comfort: keys the player can change, colors for color-blind players, high contrast ---------- */
/* Produced by Jack Orville Rose Jr.
   Each action has one key code that every kind of level understands. A key the player picks is turned into that code
   before any level sees it, so 2D, 3D and two-player levels all follow the same choice. */
const KEYACTS = [
  ['jump', 'Jump', 'Space', 'Space'], ['left', 'Left', 'KeyA', 'A'], ['right', 'Right', 'KeyD', 'D'], ['up', 'Up, climb, go', 'KeyW', 'W'], ['down', 'Down, duck, brake', 'KeyS', 'S'],
  ['fire', 'Shoot, hit, talk', 'KeyJ', 'X or J'], ['dash', 'Dash or run', 'ShiftLeft', 'Shift'], ['use', 'Use, next tool, swap hero', 'KeyE', 'E'], ['restart', 'Start the level again', 'KeyR', 'R'], ['pause', 'Pause', 'KeyP', 'P or Esc']
];
const KEYWORDS = { Space: 'Space', ArrowLeft: 'Left arrow', ArrowRight: 'Right arrow', ArrowUp: 'Up arrow', ArrowDown: 'Down arrow', ShiftLeft: 'Left Shift', ShiftRight: 'Right Shift', ControlLeft: 'Left Ctrl', ControlRight: 'Right Ctrl', AltLeft: 'Left Alt', AltRight: 'Right Alt', Enter: 'Enter', NumpadEnter: 'Number pad Enter', Tab: 'Tab', Backspace: 'Backspace', Comma: ',', Period: '.', Slash: '/', Semicolon: ';', Quote: "'", BracketLeft: '[', BracketRight: ']', Backslash: '\\', Minus: '-', Equal: '=', Backquote: '`', CapsLock: 'Caps Lock' };
const keyWord = c => KEYWORDS[c] || (/^Key([A-Z])$/.exec(c) || /^Digit(\d)$/.exec(c) || [])[1] || (/^Numpad(.+)$/.exec(c) ? 'Number pad ' + c.slice(6) : c);
/* Three kinds of color-blind sight (how each one sees, from Machado, Oliveira and Fernandes, 2009). The part that gets lost is moved into colors that can be seen. */
const SIGHTS = {
  none: ['Normal'],
  deutan: ['Red and green, type 1', [0.367322, 0.860646, -0.227968, 0.280085, 0.672501, 0.047413, -0.01182, 0.04294, 0.968881], [0, 0, 0, 0.7, 1, 0, 0.7, 0, 1]],
  protan: ['Red and green, type 2', [0.152286, 1.052583, -0.204868, 0.114503, 0.786281, 0.099216, -0.003882, -0.048116, 1.051998], [0, 0, 0, 0.7, 1, 0, 0.7, 0, 1]],
  tritan: ['Blue and yellow', [1.255528, -0.076749, -0.178779, -0.078411, 0.930809, 0.147602, 0.004733, 0.691367, 0.3039], [1, 0, 0.7, 0, 1, 0.7, 0, 0, 0]]
};
function sightMatrix(k) {                            // nine numbers, for colors in linear light
  const s = SIGHTS[k]; if (!s || !s[1]) return null; const d = s[1].map((v, i) => (i % 4 === 0 ? 1 : 0) - v), E = s[2], m = [];
  for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) m.push(+((r === q ? 1 : 0) + E[r * 3] * d[q] + E[r * 3 + 1] * d[3 + q] + E[r * 3 + 2] * d[6 + q]).toFixed(4));
  return m;
}
function sightFilter(k) {                            // a filter for the whole game, menus too
  const m = sightMatrix(k); if (!m) return ''; const id = 'gds-sight-' + k;
  if (!document.getElementById(id)) { const h = document.createElement('div'); h.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden'; h.innerHTML = '<svg width="0" height="0" aria-hidden="true"><filter id="' + id + '" color-interpolation-filters="linearRGB"><feColorMatrix type="matrix" values="' + [0, 3, 6].map(i => m.slice(i, i + 3).join(' ') + ' 0 0').join(' ') + ' 0 0 0 1 0"/></filter></svg>'; document.body.appendChild(h); }
  return 'url(#' + id + ')';
}
/* What high contrast does to the pieces of a 2D level: one clear color for each job. */
const PLAINCOL = { hero: '#ffffff', bad: '#ff4136', good: '#ffe14a', way: '#3fd0ff', ground: '#c9d1dc' };
function plainKind(e, me) {
  if (me || e.role === 'player') return 'hero'; const r = e.role;
  if (r === 'enemy' || r === 'hazard' || r === 'spawner' || r === 'cannon') return 'bad';
  if (r === 'coin' || r === 'key' || r === 'life' || r === 'powerup' || r === 'item') return 'good';
  if (r === 'goal' || r === 'checkpoint' || r === 'door' || r === 'gate' || r === 'switch' || r === 'spring' || r === 'ladder' || r === 'teleport' || r === 'lever' || r === 'npc') return 'way';
  return r === 'solid' || r === 'platform' || r === 'crumble' || r === 'breakable' || r === 'crate' || r === 'hill' ? 'ground' : '';
}
