/* ---------- twenty-five more ready-made sounds (the same layer recipe as the others) ---------- */
Object.assign(SFXX, {
  x_frog: ['Frog croak', [T1('sawtooth', 150, 210, 0.16, 0.2, 0, { vib: 42, vd: 0.3, lp: 1100, rep: 2, gap: 0.26 })]],
  x_owl: ['Owl hoot', [T1('sine', 390, 360, 0.2, 0.22, 0, { a: 0.05 }), T1('sine', 410, 340, 0.55, 0.22, 0.32, { a: 0.08, vib: 6, vd: 0.02 })]],
  x_bee: ['Bee buzz', [T1('sawtooth', 210, 250, 0.9, 0.1, 0, { a: 0.2, vib: 28, vd: 0.08, lp: 2400 }), T1('sawtooth', 215, 236, 0.9, 0.07, 0, { a: 0.2, lp: 1800 })]],
  x_rooster: ['Rooster', [T1('sawtooth', 620, 760, 0.12, 0.12, 0, { lp: 2600 }), T1('sawtooth', 700, 820, 0.12, 0.12, 0.16, { lp: 2600 }), T1('sawtooth', 980, 1060, 0.3, 0.13, 0.32, { lp: 3000 }), T1('sawtooth', 1020, 520, 0.6, 0.13, 0.62, { vib: 14, vd: 0.04, lp: 2600 })]],
  x_sheep: ['Sheep', [T1('sawtooth', 420, 350, 0.75, 0.15, 0, { a: 0.05, vib: 11, vd: 0.09, lp: 1900, hp: 300 })]],
  x_wolf: ['Wolf howl', [T1('triangle', 300, 620, 0.5, 0.2, 0, { a: 0.12 }), T1('triangle', 620, 400, 1.4, 0.22, 0.42, { a: 0.06, vib: 5, vd: 0.015 })]],
  x_horse: ['Galloping horse', [0, 0.11, 0.22].map((at, i) => T1('sine', 210 - i * 24, 70, 0.07, 0.34, at, { rep: 4, gap: 0.46 })).concat([N1(0.03, 0.07, 0, { lp: 1600, rep: 4, gap: 0.46 })])],
  x_train: ['Train whistle', [392, 494, 587].map(f => T1('pulse', f, f * 0.99, 0.42, 0.06, 0, { a: 0.05, lp: 2400 })).concat([392, 494, 587].map(f => T1('pulse', f, f * 0.95, 1.1, 0.06, 0.52, { a: 0.05, lp: 2400 })), [N1(1.5, 0.05, 0, { a: 0.1, hp: 1800 })])],
  x_chain: ['Rattling chain', [T1('triangle', 2900, 2300, 0.05, 0.12, 0, { rep: 9, gap: 0.075, step: -0.6 }), T1('square', 1750, 1500, 0.03, 0.05, 0.03, { rep: 8, gap: 0.085, step: 0.7 }), N1(0.03, 0.08, 0, { hp: 4000, rep: 9, gap: 0.075 })]],
  x_lever: ['Heavy lever', [T1('sawtooth', 120, 180, 0.3, 0.1, 0, { vib: 16, vd: 0.15, lp: 900 }), T1('square', 190, 90, 0.08, 0.2, 0.32, { lp: 1600 }), N1(0.05, 0.22, 0.32, { lp: 2600 })]],
  x_stone: ['Stone slides', [N1(1, 0.3, 0, { a: 0.15, lp: 420 }), T1('sawtooth', 48, 42, 1, 0.16, 0, { a: 0.1, vib: 21, vd: 0.25, lp: 300 }), T1('sine', 90, 45, 0.16, 0.3, 0.95)]],
  x_lock: ['Lock turns', [N1(0.02, 0.16, 0, { hp: 2000, rep: 3, gap: 0.1 }), T1('square', 320, 250, 0.03, 0.09, 0, { rep: 3, gap: 0.1, step: 2 }), T1('triangle', 480, 300, 0.1, 0.24, 0.36), N1(0.04, 0.2, 0.36, { lp: 3000 })]],
  x_page: ['Page turn', [N1(0.22, 0.26, 0, { a: 0.12, hp: 1700, lp: 7000 }), N1(0.06, 0.2, 0.2, { hp: 900, lp: 4000 })]],
  x_camera: ['Camera click', [N1(0.02, 0.24, 0, { hp: 1500 }), T1('square', 900, 500, 0.02, 0.07), N1(0.04, 0.16, 0.09, { hp: 1000, lp: 5000 }), T1('sawtooth', 300, 420, 0.22, 0.03, 0.16, { lp: 2000 })]],
  x_phone: ['Phone rings', [T1('square', 1320, 1320, 0.045, 0.1, 0, { rep: 9, gap: 0.09 }), T1('square', 1660, 1660, 0.045, 0.1, 0.045, { rep: 9, gap: 0.09 })]],
  x_alarm: ['Alarm', [T1('square', 660, 990, 0.3, 0.09, 0, { rep: 3, gap: 0.62, lp: 3200 }), T1('square', 990, 660, 0.3, 0.09, 0.31, { rep: 3, gap: 0.62, lp: 3200 })]],
  x_sonar: ['Sonar ping', [T1('sine', 1180, 1160, 0.9, 0.24, 0, { a: 0.005 }), T1('sine', 1180, 1150, 0.7, 0.07, 0.55), T1('sine', 590, 585, 0.5, 0.06)]],
  x_warp: ['Warp jump', [T1('sawtooth', 60, 1800, 0.7, 0.1, 0, { a: 0.2, lp: 3600 }), T1('sine', 120, 2600, 0.7, 0.14, 0, { a: 0.25 }), T1('sine', 2600, 90, 0.4, 0.2, 0.7), N1(0.5, 0.12, 0.7, { lp: 2400 })]],
  x_shield: ['Shield up', [T1('triangle', 330, 660, 0.4, 0.14, 0, { a: 0.05 }), T1('triangle', 495, 990, 0.4, 0.1, 0.05, { a: 0.05 }), T1('sine', 1320, 1320, 0.7, 0.09, 0.34, { vib: 8, vd: 0.01 })]],
  x_arrow: ['Bow and arrow', [T1('pulse', 240, 110, 0.14, 0.18, 0, { vib: 34, vd: 0.1, lp: 1800 }), N1(0.2, 0.12, 0.04, { hp: 2600, a: 0.02 }), T1('square', 170, 90, 0.05, 0.16, 0.3, { lp: 1500 }), N1(0.03, 0.18, 0.3, { lp: 3000 })]],
  x_fuse: ['Fuse and bang', [N1(0.9, 0.08, 0, { a: 0.1, hp: 4500 }), N1(0.7, 0.4, 0.9, { lp: 1100 }), T1('sine', 140, 34, 0.55, 0.42, 0.9), N1(0.12, 0.24, 0.9, { hp: 900 })]],
  x_firework: ['Firework', [T1('sine', 500, 2400, 0.55, 0.07, 0, { a: 0.1, vib: 20, vd: 0.02 }), N1(0.5, 0.26, 0.58, { lp: 2600 }), T1('sine', 170, 50, 0.25, 0.28, 0.58), N1(0.03, 0.12, 0.75, { hp: 4000, rep: 12, gap: 0.05 })]],
  x_glass: ['Glass breaks', [N1(0.12, 0.26, 0, { hp: 3200 }), T1('triangle', 3400, 2500, 0.16, 0.1, 0.02), T1('triangle', 4300, 3600, 0.14, 0.08, 0.06), T1('triangle', 2700, 2300, 0.12, 0.08, 0.12, { rep: 4, gap: 0.08, step: 3 }), N1(0.03, 0.08, 0.14, { hp: 5000, rep: 5, gap: 0.07 })]],
  x_heart: ['Heartbeat', [T1('sine', 78, 46, 0.14, 0.5, 0, { rep: 2, gap: 0.85 }), T1('sine', 68, 40, 0.16, 0.4, 0.22, { rep: 2, gap: 0.85 }), T1('triangle', 170, 90, 0.07, 0.16, 0, { rep: 2, gap: 0.85 }), T1('triangle', 150, 80, 0.07, 0.12, 0.22, { rep: 2, gap: 0.85 })]],
  x_boing: ['Cartoon boing', [T1('triangle', 140, 320, 0.7, 0.26, 0, { a: 0.005, vib: 13, vd: 0.3 }), T1('square', 280, 620, 0.35, 0.05, 0, { vib: 13, vd: 0.3, lp: 1800 })]],
});

/* ---------- letters: seventeen fonts that travel with the game, so it looks the same with no connection ---------- */
const FONTS = { clean: ['Clean', { 500: 'clean5', 600: 'clean6', 700: 'clean7', 800: 'clean8' }], round: ['Round', 'round'], chunky: ['Chunky', 'chunky'], comic: ['Comic', 'comic'], hand: ['Handwriting', 'hand'], marker: ['Marker', 'marker'], story: ['Storybook', 'story'], grand: ['Grand', 'grand'],
  fantasy: ['Fantasy', 'fantasy'], oldbook: ['Old book', 'oldbook'], spooky: ['Spooky', 'spooky'], typed: ['Typewriter', 'typed'], space: ['Space', 'space'], arcade: ['Arcade', 'arcade'], tiny: ['Tiny pixels', 'tiny'], screen: ['Old screen', 'screen'], code: ['Code', { 400: 'code4', 600: 'code' }] };
const FONT_BASE = 'Barlow Semi Condensed', fontOn = {};
function fontBytes(f) {
  let t = window.GDS_FONTS && window.GDS_FONTS[f]; if (!t) { const n = document.getElementById('font-' + f); t = n && n.textContent.trim(); } if (!t) return null;
  const b = atob(t), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u;
}
function fontFaces(family, id) {                        // the faces of one font under a family name
  const q = (FONTS[id] || FONTS.clean)[1], list = typeof q === 'string' ? [['100 900', q]] : Object.keys(q).map(w => [w, q[w]]), out = [];
  if (!window.FontFace || !document.fonts) return out;
  for (const [w, f] of list) { const u = fontBytes(f); if (u) try { out.push(new FontFace(family, u.buffer, { weight: w })); } catch (e) { /* the plain font is used */ } }
  return out;
}
function loadFont(family, id) {
  if (fontOn[family] && fontOn[family].id === id) return fontOn[family].p; const old = fontOn[family]; if (old) old.F.forEach(f => document.fonts.delete(f));
  const F = fontFaces(family, id), now = fontOn[family] = { id: id, F: F, p: null }; return now.p = Promise.all(F.map(f => { document.fonts.add(f); return f.load().catch(() => 0); }));
}
const fontName = id => id === 'clean' || !FONTS[id] ? FONT_BASE : 'GDS ' + id;       // a font by its own name, for one speech box
const wantFont = id => loadFont(fontName(id), FONTS[id] ? id : 'clean');
function gameFont(id) {                                 // the font of the whole game
  const a = [loadFont(FONT_BASE, 'clean')]; if (id && id !== 'clean' && FONTS[id]) a.push(loadFont('GDS Game', id)); else if (fontOn['GDS Game']) { fontOn['GDS Game'].F.forEach(f => document.fonts.delete(f)); delete fontOn['GDS Game']; } return Promise.all(a);
}
function bubsIn(p) {                                    // the box styles a game uses
  const h = (p && p.hud) || {}, s = new Set([h.bub, h.talkbox, h.signbox]); for (const q of (p && p.scenes) || []) for (const o of q.objects || []) if (o.p && o.p.bub) s.add(o.p.bub); for (const k in (p && p.screens) || {}) { const q = p.screens[k]; if (q && q.btn) s.add(q.btn); } return [...s].filter(k => BUBS[k]);
}
function fontsOf(p) {                                   // the font files a game needs
  const ids = new Set(['clean']), h = (p && p.hud) || {}; if (FONTS[h.font]) ids.add(h.font); for (const k of bubsIn(p)) ids.add(bubOf(k)[8]); for (const k in (p && p.screens) || {}) if (FONTS[p.screens[k].hfont]) ids.add(p.screens[k].hfont);
  const out = []; ids.forEach(id => { const q = FONTS[id][1]; if (typeof q === 'string') out.push(q); else out.push(...Object.keys(q).filter(w => w !== '500').map(w => q[w])); }); return out;
}
function fontScript(p) {                                // what goes into an exported page
  const o = {}; for (const f of fontsOf(p)) { const n = document.getElementById('font-' + f), t = (window.GDS_FONTS && window.GDS_FONTS[f]) || (n && n.textContent.trim()); if (t) o[f] = t; }
  const L = document.getElementById('font-licenses'), who = L ? L.textContent.split('\n').filter(l => Object.keys(o).some(f => l.indexOf(f + '  ') === 0)).map(l => '   ' + l).join('\n') : '';
  return '/* The letters of this game, so it looks the same with no connection. Free fonts:\n' + who.replace(/\*\//g, '') + '\n   Licenses: https://openfontlicense.org and https://www.apache.org/licenses/LICENSE-2.0 */\nwindow.GDS_FONTS = ' + JSON.stringify(o) + ';\n';
}
