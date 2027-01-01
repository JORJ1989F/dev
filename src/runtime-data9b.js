/* ---------- fifty ways to put words on the screen: speech bubbles, conversations, signs and buttons ---------- */
/* Produced by Jack Orville Rose Jr.
   Every style is a shape, two colors, a line, a letter and a few extras. One painter draws them all, for the game,
   the pickers and the pictures that go into a Godot project.
   id: [name, group, shape, top color, bottom color, words, line, line width, letters, extras, tail] */
const BUBS = {
  plain: ['Plain card', 'Talking', 'rect', '#0e0f13', '#0e0f13', '#f4f1ea', 'acc', 0, 'clean', 'bar', 'point'],
  classic: ['Classic bubble', 'Talking', 'round', '#ffffff', '#ffffff', '#17181a', '#17181a', 7, 'comic', '', 'curve'],
  soft: ['Soft cloud white', 'Talking', 'pill', '#ffffff', '#eef3fb', '#2b3140', '#c5d0e2', 5, 'round', 'shadow', 'curve'],
  oval: ['Comic oval', 'Talking', 'oval', '#ffffff', '#ffffff', '#17181a', '#17181a', 8, 'comic', '', 'point'],
  chat: ['Chat message', 'Talking', 'round', '#3b82f6', '#2563eb', '#ffffff', '#1d4ed8', 0, 'clean', 'shadow', 'curve'],
  caption: ['Comic caption', 'Talking', 'rect', '#ffe79a', '#ffd95e', '#2a2112', '#17181a', 6, 'comic', 'shadow', 'none'],
  halftone: ['Pop art', 'Talking', 'round', '#fff3b0', '#ffe14a', '#1b1b1b', '#1b1b1b', 9, 'chunky', 'dots', 'point'],
  doodle: ['Pencil doodle', 'Talking', 'wobble', '#fffdf6', '#fffdf6', '#33363d', '#33363d', 5, 'hand', 'double', 'curve'],
  think: ['Thinking', 'Feelings', 'cloud', '#ffffff', '#f2f6ff', '#2b3140', '#4a5366', 6, 'round', '', 'dots'],
  shout: ['Shouting', 'Feelings', 'burst', '#fff7c2', '#ffd23f', '#a31515', '#17181a', 8, 'chunky', 'caps', 'point'],
  angry: ['Angry', 'Feelings', 'burst', '#ff7a5c', '#d92b1e', '#ffffff', '#4a0d08', 9, 'chunky', 'caps', 'bolt'],
  whisper: ['Whisper', 'Feelings', 'round', 'rgba(255,255,255,.86)', 'rgba(255,255,255,.86)', '#5a6270', '#8a94a6', 5, 'hand', 'dash', 'curve'],
  love: ['In love', 'Feelings', 'pill', '#ffe3ee', '#ffb8d4', '#a3144f', '#ff5c97', 7, 'round', 'hearts', 'curve'],
  scared: ['Scared', 'Feelings', 'shiver', '#e9e4ff', '#cfc6ff', '#3a2a7a', '#5b47b8', 6, 'spooky', '', 'point'],
  sleepy: ['Sleepy', 'Feelings', 'cloud', '#dfe8ff', '#b9c8f5', '#2f3f7a', '#6f83c9', 6, 'hand', 'moon', 'dots'],
  singing: ['Singing', 'Feelings', 'wave', '#fff0fb', '#ffd0f0', '#7a1f6a', '#d94fb5', 6, 'story', 'notes', 'curve'],
  note: ['Sticky note', 'Paper', 'rect', '#fff49a', '#ffe65c', '#3a3320', '#e0c437', 0, 'marker', 'shadow tape', 'none'],
  lined: ['Notebook page', 'Paper', 'rect', '#fffef8', '#fbf8ec', '#26406e', '#c9c2a8', 3, 'hand', 'lines holes', 'point'],
  parchment: ['Old parchment', 'Paper', 'torn', '#f3e2b8', '#dfc48a', '#4a3216', '#8a6a34', 5, 'oldbook', 'shade', 'point'],
  scroll: ['Scroll', 'Paper', 'scroll', '#f7e8c4', '#ead49c', '#4a3216', '#8a6030', 6, 'fantasy', '', 'none'],
  torn: ['Torn paper', 'Paper', 'torn', '#ffffff', '#f1eee6', '#2a2a2a', '#c8c2b4', 3, 'typed', 'shadow', 'point'],
  news: ['Newspaper', 'Paper', 'rect', '#f4f0e4', '#e8e2d0', '#1c1a16', '#1c1a16', 4, 'grand', 'columns', 'none'],
  ticket: ['Ticket', 'Paper', 'ticket', '#ffcf6b', '#f7a93b', '#5a2a08', '#8a4a12', 5, 'typed', 'dashin', 'none'],
  postcard: ['Airmail letter', 'Paper', 'rect', '#fffdf5', '#f6f1e2', '#23355e', '#d8d0ba', 2, 'hand', 'airmail', 'none'],
  card: ['Cardboard', 'Paper', 'wobble', '#d9a86c', '#c08c4e', '#3e2510', '#7a5226', 7, 'marker', 'ridges', 'point'],
  book: ['Storybook', 'Paper', 'round', '#fdf6e3', '#f4e6c4', '#4a2f1a', '#b9853f', 6, 'story', 'corners', 'curve'],
  wood: ['Wooden sign', 'Made of', 'plank', '#b9834a', '#8a5a2c', '#fff3d9', '#4a2c12', 9, 'chunky', 'grain nails', 'post'],
  stone: ['Stone tablet', 'Made of', 'chip', '#a8adb5', '#7c828c', '#1f2329', '#4a4f58', 8, 'fantasy', 'cracks', 'point'],
  metal: ['Steel plate', 'Made of', 'notch', '#c3cbd6', '#8792a1', '#1b2028', '#4b5563', 7, 'space', 'nails shine', 'point'],
  gold: ['Gold plaque', 'Made of', 'notch', '#ffe9a3', '#d9a032', '#4a2f06', '#8a5a10', 8, 'grand', 'dashin shine', 'point'],
  stitched: ['Stitched felt', 'Made of', 'round', '#ef7d9d', '#d95a80', '#fff6f8', '#a83a5c', 6, 'round', 'stitch', 'curve'],
  quilt: ['Patchwork', 'Made of', 'round', '#f6d9a8', '#f0c27e', '#4a2c18', '#9a6a34', 7, 'round', 'patches stitch', 'curve'],
  brick: ['Toy bricks', 'Made of', 'studs', '#ff5148', '#d9281f', '#ffffff', '#8a140e', 7, 'chunky', '', 'point'],
  glassy: ['Frosted glass', 'Made of', 'round', 'rgba(255,255,255,.62)', 'rgba(215,232,255,.5)', '#13233d', 'rgba(255,255,255,.95)', 5, 'clean', 'shine', 'curve'],
  ice: ['Ice block', 'Nature', 'icicle', '#e6faff', '#9fdcf5', '#0f4560', '#4fa9cf', 7, 'chunky', 'shine', 'point'],
  snow: ['Snow on top', 'Nature', 'round', '#3f6fae', '#2b4f86', '#ffffff', '#1a3259', 7, 'round', 'snowcap', 'curve'],
  leaf: ['Green leaf', 'Nature', 'leaf', '#a9dd6a', '#5fa836', '#16380b', '#2f6a1a', 7, 'story', 'veins', 'curve'],
  water: ['Water bubble', 'Nature', 'pill', 'rgba(150,222,255,.82)', 'rgba(60,160,230,.82)', '#04263f', '#e8fbff', 6, 'round', 'shine drops', 'drops'],
  lava: ['Lava rock', 'Nature', 'chip', '#3a2622', '#1c1210', '#ffd27a', '#ff5a1f', 8, 'chunky', 'lavacracks', 'bolt'],
  slime: ['Dripping slime', 'Nature', 'drip', '#b6f36a', '#6ccb2f', '#14380a', '#2f7a12', 7, 'chunky', 'shine', 'none'],
  terminal: ['Green terminal', 'Screens', 'rect', '#04140a', '#04140a', '#5dff9a', '#1f8a4c', 5, 'screen', 'scan', 'point'],
  pixel: ['Pixel box', 'Screens', 'pixel', '#1f2a5a', '#1f2a5a', '#ffffff', '#ffffff', 10, 'arcade', '', 'pixel'],
  hud: ['Space helmet', 'Screens', 'notch', 'rgba(6,26,40,.86)', 'rgba(6,40,58,.86)', '#9ff3ff', '#3fd0ff', 5, 'space', 'brackets glow', 'point'],
  neon: ['Neon sign', 'Screens', 'round', '#150b26', '#0d0719', '#ff9bf3', '#ff3fd8', 7, 'round', 'glow', 'point'],
  radio: ['Radio call', 'Screens', 'round', '#2b2f38', '#1b1e25', '#ffd98a', '#ffb13b', 5, 'code', 'waves', 'bolt'],
  blueprint: ['Blueprint', 'Screens', 'rect', '#1f5aa8', '#184a8f', '#ffffff', '#dcebff', 4, 'code', 'grid', 'point'],
  chalk: ['Chalkboard', 'Screens', 'rect', '#2f4a3c', '#263d31', '#f6fbf2', '#9a6a3a', 14, 'marker', 'dust', 'none'],
  magic: ['Magic', 'Strange', 'wave', '#5a2fa8', '#2c1464', '#ffeaff', '#ffd23f', 6, 'fantasy', 'stars glow', 'curve'],
  spooky: ['Haunted', 'Strange', 'shiver', '#241a33', '#120c1c', '#c9ffb0', '#7bdc4a', 6, 'spooky', 'drips', 'point'],
  candy: ['Candy', 'Strange', 'scallop', '#fff0f6', '#ffd6e8', '#a3195b', '#ff5c97', 9, 'chunky', 'stripes', 'curve']
};
const BUBGROUPS = ['Talking', 'Feelings', 'Paper', 'Made of', 'Nature', 'Screens', 'Strange'];
const bubRand = s => { let a = s >>> 0 || 7; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const bubOf = k => BUBS[k] || BUBS.plain, bubFont = k => { const f = bubOf(k)[8]; return f === 'clean' ? FONT : "'" + fontName(f) + "'," + FONT; }, bubInk = k => bubOf(k)[5];
/* the edge of a box */
function bubPath(c, f, x, y, w, h, k) {
  const r = Math.min(34 * k, h / 2, w / 2), X = x + w, Y = y + h, R = bubRand(Math.round(w * 3 + h)), side = (x0, y0, x1, y1, n, fn) => { for (let i = 1; i <= n; i++) { const t = i / n, q = fn(t, i, i === n); c.lineTo(x0 + (x1 - x0) * t + q[0], y0 + (y1 - y0) * t + q[1]); } }, all = (step, fn) => { const a = Math.max(2, Math.round(w / step)), b = Math.max(1, Math.round(h / step)); c.moveTo(x, y); side(x, y, X, y, a, (t, i, e) => fn(0, -1, i, e)); side(X, y, X, Y, b, (t, i, e) => fn(1, 0, i, e)); side(X, Y, x, Y, a, (t, i, e) => fn(0, 1, i, e)); side(x, Y, x, y, b, (t, i, e) => fn(-1, 0, i, e)); };
  c.beginPath();
  if (f === 'round') return c.roundRect(x, y, w, h, r); if (f === 'pill') return c.roundRect(x, y, w, h, Math.min(h / 2, 90 * k)); if (f === 'oval') c.ellipse(x + w / 2, y + h / 2, w / 2 + 14 * k, h / 2 + 12 * k, 0, 0, Math.PI * 2);
  else if (f === 'cloud' || f === 'scallop') { const s = (f === 'cloud' ? 78 : 46) * k, a = Math.max(2, Math.round(w / s)), b = Math.max(1, Math.round(h / s)), up = f === 'cloud' ? 0.62 : 0.55; c.moveTo(x, y); for (let i = 0; i < a; i++) c.quadraticCurveTo(x + w * (i + 0.5) / a, y - s * up, x + w * (i + 1) / a, y); for (let i = 0; i < b; i++) c.quadraticCurveTo(X + s * up, y + h * (i + 0.5) / b, X, y + h * (i + 1) / b); for (let i = a; i > 0; i--) c.quadraticCurveTo(x + w * (i - 0.5) / a, Y + s * up, x + w * (i - 1) / a, Y); for (let i = b; i > 0; i--) c.quadraticCurveTo(x - s * up, y + h * (i - 0.5) / b, x, y + h * (i - 1) / b); }
  else if (f === 'burst') { const n = Math.max(14, Math.round((w + h) / (62 * k))), cx = x + w / 2, cy = y + h / 2; for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * Math.PI * 2 - Math.PI / 2, m = i % 2 ? 1.0 : 1.17 + R() * 0.12, co = Math.cos(a), si = Math.sin(a), e = 1 / Math.hypot(co / (w / 2 * 1.02), si / (h / 2 * 1.3)), d = e * m + (i % 2 ? 0 : 16 * k * (1 - Math.abs(co) * 0.5)); c.lineTo(cx + co * d, cy + si * d); } }
  else if (f === 'wobble') all(150 * k, (a, b, i, e) => [(R() - 0.5) * 9 * k, (R() - 0.5) * 9 * k]); else if (f === 'shiver') all(26 * k, (a, b, i, e) => e ? [0, 0] : [a * (i % 2 ? 9 : -2) * k, b * (i % 2 ? 9 : -2) * k]);
  else if (f === 'torn') all(24 * k, (a, b, i, e) => e ? [0, 0] : [a * (R() * 15 - 7) * k, b * (R() * 15 - 7) * k]); else if (f === 'chip') all(70 * k, (a, b, i, e) => e ? [-(a || 0) * 8 * k, -(b || 0) * 8 * k] : [a * (R() * 12 - 9) * k, b * (R() * 12 - 9) * k]);
  else if (f === 'notch') { const n = 26 * k; c.moveTo(x + n, y); c.lineTo(X - n, y); c.lineTo(X, y + n); c.lineTo(X, Y - n); c.lineTo(X - n, Y); c.lineTo(x + n, Y); c.lineTo(x, Y - n); c.lineTo(x, y + n); }
  else if (f === 'pixel') { const p = 12 * k; c.moveTo(x + p * 2, y); for (const q of [[X - p * 2, y], [X - p * 2, y + p], [X - p, y + p], [X - p, y + p * 2], [X, y + p * 2], [X, Y - p * 2], [X - p, Y - p * 2], [X - p, Y - p], [X - p * 2, Y - p], [X - p * 2, Y], [x + p * 2, Y], [x + p * 2, Y - p], [x + p, Y - p], [x + p, Y - p * 2], [x, Y - p * 2], [x, y + p * 2], [x + p, y + p * 2], [x + p, y + p], [x + p * 2, y + p]]) c.lineTo(q[0], q[1]); }
  else if (f === 'ticket') { const n = 20 * k, m = Math.max(1, Math.floor(h / (54 * k))), s = h / m; c.moveTo(x, y); c.lineTo(X, y); for (let i = 0; i < m; i++) { c.lineTo(X, y + s * (i + 0.5) - n / 2); c.arc(X, y + s * (i + 0.5), n / 2, -Math.PI / 2, Math.PI / 2, true); } c.lineTo(X, Y); c.lineTo(x, Y); for (let i = m - 1; i >= 0; i--) { c.lineTo(x, y + s * (i + 0.5) + n / 2); c.arc(x, y + s * (i + 0.5), n / 2, Math.PI / 2, -Math.PI / 2, true); } }
  else if (f === 'scroll') { const n = 22 * k; c.moveTo(x, y); c.lineTo(X, y); c.bezierCurveTo(X + n * 1.6, y, X + n * 1.6, y + n * 2, X, y + n * 2); c.lineTo(X, Y); c.lineTo(x, Y); c.bezierCurveTo(x - n * 1.6, Y, x - n * 1.6, Y - n * 2, x, Y - n * 2); }
  else if (f === 'wave') all(40 * k, (a, b, i, e) => e ? [0, 0] : [a * Math.sin(i * 1.57) * 9 * k, b * Math.sin(i * 1.57) * 9 * k]);
  else if (f === 'plank') { const m = Math.max(1, Math.round(h / (96 * k))), s = h / m; c.moveTo(x, y); c.lineTo(X + 10 * k, y + 4 * k); for (let i = 0; i < m; i++) { const q = (i % 2 ? -8 : 10) * k; c.lineTo(X + q, y + s * i + 6 * k); c.lineTo(X + q - 4 * k, y + s * (i + 1) - 4 * k); } c.lineTo(x - 6 * k, Y - 2 * k); for (let i = m - 1; i >= 0; i--) { const q = (i % 2 ? 7 : -11) * k; c.lineTo(x + q, y + s * (i + 1) - 6 * k); c.lineTo(x + q + 3 * k, y + s * i + 5 * k); } }
  else if (f === 'studs') { const s = 74 * k, n = Math.max(1, Math.floor((w - 20 * k) / s)), x0 = x + (w - n * s) / 2; c.moveTo(x, y); for (let i = 0; i < n; i++) { const a = x0 + i * s + s * 0.2; c.lineTo(a, y); c.lineTo(a, y - 16 * k); c.lineTo(a + s * 0.6, y - 16 * k); c.lineTo(a + s * 0.6, y); } c.lineTo(X, y); c.lineTo(X, Y); c.lineTo(x, Y); }
  else if (f === 'icicle' || f === 'drip') { const s = (f === 'drip' ? 62 : 40) * k, n = Math.max(3, Math.round(w / s)); c.moveTo(x + r * 0.5, y); c.lineTo(X - r * 0.5, y); c.quadraticCurveTo(X, y, X, y + r * 0.5); c.lineTo(X, Y); for (let i = n; i > 0; i--) { const a = x + w * i / n, b = x + w * (i - 1) / n, d = (f === 'drip' ? 16 + R() * 52 : 10 + R() * 34) * k; if (f === 'drip') { if (i % 2) c.bezierCurveTo(a - s * 0.1, Y + d * 1.25, b + s * 0.1, Y + d * 1.25, b, Y); else c.quadraticCurveTo((a + b) / 2, Y - 10 * k, b, Y); } else { c.lineTo((a + b) / 2, Y + d); c.lineTo(b, Y); } } c.lineTo(x, y + r * 0.5); c.quadraticCurveTo(x, y, x + r * 0.5, y); }
  else if (f === 'leaf') { c.moveTo(x - 26 * k, Y + 6 * k); c.quadraticCurveTo(x - 30 * k, y - 22 * k, x + w * 0.42, y - 14 * k); c.quadraticCurveTo(X - 10 * k, y - 10 * k, X + 30 * k, y - 10 * k); c.quadraticCurveTo(X + 30 * k, Y + 18 * k, x + w * 0.58, Y + 14 * k); c.quadraticCurveTo(x + 10 * k, Y + 10 * k, x - 26 * k, Y + 6 * k); }
  else c.rect(x, y, w, h);
  c.closePath();
}
/* the box of a style: w and h are the room for the words and a margin */
function paintBub(c, id, x, y, w, h, k, acc) {
  const S = bubOf(id), [, , f, c0, c1, ink, ln, lw, , ex] = S, X = x + w, Y = y + h, has = t => (' ' + ex + ' ').indexOf(' ' + t + ' ') >= 0, R = bubRand(11), line = ln === 'acc' ? acc || '#f2b233' : ln, LW = lw * k; k = k || 1; c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
  if (has('shadow')) { c.save(); c.translate(8 * k, 12 * k); bubPath(c, f, x, y, w, h, k); c.fillStyle = 'rgba(10,12,20,.28)'; c.fill(); c.restore(); }
  if (has('tape')) { c.save(); c.translate(x + w / 2, y); c.rotate(-0.05); }
  if (has('tape')) c.restore();
  const g = c.createLinearGradient(0, y, 0, Y); g.addColorStop(0, c0); g.addColorStop(1, c1);
  if (has('glow')) { c.save(); c.shadowColor = line; c.shadowBlur = 34 * k; bubPath(c, f, x, y, w, h, k); c.strokeStyle = line; c.lineWidth = LW; c.stroke(); c.restore(); }
  bubPath(c, f, x, y, w, h, k); c.fillStyle = g; c.fill(); if (LW) { c.strokeStyle = line; c.lineWidth = LW; if (has('dash')) c.setLineDash([18 * k, 14 * k]); c.stroke(); c.setLineDash([]); }
  c.save(); bubPath(c, f, x, y, w, h, k); c.clip();
  const L = (x0, y0, x1, y1, col, wd) => { c.strokeStyle = col; c.lineWidth = wd; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
  if (has('bar')) { c.fillStyle = acc || '#f2b233'; c.fillRect(x, y, w, 10 * k); }
  if (has('dots')) { c.fillStyle = 'rgba(255,120,60,.28)'; for (let j = 0, q = Y; q > y + h * 0.35; q -= 17 * k, j++) for (let a = x + (j % 2) * 9 * k; a < X; a += 18 * k) { c.beginPath(); c.arc(a, q, Math.max(0.5, (q - y) / h * 7 * k), 0, 7); c.fill(); } }
  if (has('lines')) { for (let q = y + 64 * k; q < Y; q += 37 * k) L(x, q, X, q, 'rgba(90,130,200,.3)', 2.5 * k); L(x + 62 * k, y, x + 62 * k, Y, 'rgba(230,80,80,.45)', 3 * k); }
  if (has('columns')) { L(x + 20 * k, y + 18 * k, X - 20 * k, y + 18 * k, 'rgba(28,26,22,.75)', 5 * k); L(x + 20 * k, y + 27 * k, X - 20 * k, y + 27 * k, 'rgba(28,26,22,.6)', 2 * k); L(x + 20 * k, Y - 18 * k, X - 20 * k, Y - 18 * k, 'rgba(28,26,22,.6)', 2 * k); }
  if (has('airmail')) { const s = 34 * k; for (let i = -1, a = x - s; a < X + Y; a += s, i++) { c.fillStyle = i % 2 ? '#d9453a' : '#2f5fb0'; for (const q of [y, Y - 15 * k]) { c.beginPath(); c.moveTo(a, q + 15 * k); c.lineTo(a + 10 * k, q); c.lineTo(a + s * 0.62 + 10 * k, q); c.lineTo(a + s * 0.62, q + 15 * k); c.fill(); } } for (let i = 0, q = y; q < Y; q += s, i++) { c.fillStyle = i % 2 ? '#d9453a' : '#2f5fb0'; c.fillRect(x, q, 13 * k, s * 0.62); c.fillRect(X - 13 * k, q + s * 0.2, 13 * k, s * 0.62); } }
  if (has('ridges')) for (let a = x; a < X; a += 15 * k) L(a, y, a, Y, 'rgba(90,55,20,.12)', 6 * k);
  if (has('grain')) { for (let i = 0; i < h / (13 * k); i++) { const q = y + (i + R() * 0.7) * 13 * k; c.strokeStyle = 'rgba(60,32,10,' + (0.1 + R() * 0.16).toFixed(2) + ')'; c.lineWidth = (1.5 + R() * 2.5) * k; c.beginPath(); c.moveTo(x - 20 * k, q); c.bezierCurveTo(x + w * 0.3, q + (R() - 0.5) * 18 * k, x + w * 0.6, q + (R() - 0.5) * 18 * k, X + 20 * k, q); c.stroke(); } const m = Math.max(1, Math.round(h / (96 * k))); for (let i = 1; i < m; i++) L(x - 20 * k, y + h * i / m, X + 20 * k, y + h * i / m, 'rgba(40,20,5,.6)', 5 * k); }
  if (has('cracks') || has('lavacracks')) { const hot = has('lavacracks'); for (let i = 0; i < 7; i++) { let a = x + (i % 2 ? w * (0.78 + R() * 0.25) : w * R() * 0.2), b = i % 3 ? (i % 2 ? y : Y) : y + R() * h; c.beginPath(); c.moveTo(a, b); for (let j = 0; j < 4; j++) { a += (R() - (i % 2 ? 0.7 : 0.3)) * 60 * k; b += (R() - 0.5) * 60 * k; c.lineTo(a, b); } if (hot) { c.save(); c.shadowColor = '#ff7a1f'; c.shadowBlur = 16 * k; c.strokeStyle = '#ff8a2f'; c.lineWidth = 5 * k; c.stroke(); c.restore(); } else { c.strokeStyle = 'rgba(30,34,40,.5)'; c.lineWidth = 3 * k; c.stroke(); } } }
  if (has('patches')) { const C2 = ['rgba(232,95,138,.32)', 'rgba(95,178,201,.34)', 'rgba(140,200,90,.34)', 'rgba(255,255,255,.3)'], s = 92 * k; for (let j = 0, q = y; q < Y; q += s, j++) for (let i = 0, a = x; a < X; a += s, i++) { c.fillStyle = C2[(i * 3 + j * 2) % 4]; c.fillRect(a, q, s, s); } }
  if (has('scan')) for (let q = y; q < Y; q += 8 * k) { c.fillStyle = 'rgba(120,255,170,.07)'; c.fillRect(x, q, w, 4 * k); }
  if (has('grid')) { for (let a = x; a < X; a += 34 * k) L(a, y, a, Y, 'rgba(255,255,255,.16)', 2 * k); for (let q = y; q < Y; q += 34 * k) L(x, q, X, q, 'rgba(255,255,255,.16)', 2 * k); }
  if (has('dust')) for (let i = 0; i < 26; i++) { c.fillStyle = 'rgba(255,255,255,' + (0.03 + R() * 0.05).toFixed(3) + ')'; c.beginPath(); c.ellipse(x + R() * w, y + R() * h, (40 + R() * 90) * k, (8 + R() * 18) * k, -0.4, 0, 7); c.fill(); }
  if (has('shade')) { const q = c.createRadialGradient(x + w / 2, y + h / 2, Math.min(w, h) * 0.3, x + w / 2, y + h / 2, Math.max(w, h) * 0.62); q.addColorStop(0, 'rgba(120,74,24,0)'); q.addColorStop(1, 'rgba(120,74,24,.42)'); c.fillStyle = q; c.fillRect(x - 20 * k, y - 20 * k, w + 40 * k, h + 40 * k); }
  if (has('stripes')) { for (let a = x - h; a < X + h; a += 44 * k) { c.strokeStyle = 'rgba(255,92,151,.2)'; c.lineWidth = 18 * k; c.beginPath(); c.moveTo(a, Y + 30 * k); c.lineTo(a + h, y - 30 * k); c.stroke(); } }
  if (has('veins')) { L(x - 10 * k, Y, X + 20 * k, y, 'rgba(30,80,15,.28)', 6 * k); for (let i = 1; i < 7; i++) { const a = x + w * i / 7, b = Y - h * i / 7; L(a, b, a + 34 * k, b - h * 0.02 - 40 * k, 'rgba(30,80,15,.2)', 4 * k); L(a, b, a + 50 * k, b + 26 * k, 'rgba(30,80,15,.2)', 4 * k); } }
  if (has('shine')) { c.fillStyle = 'rgba(255,255,255,.34)'; c.beginPath(); c.roundRect(x + 20 * k, y + 12 * k, w - 40 * k, Math.min(h * 0.22, 26 * k), 13 * k); c.fill(); }
  if (has('snowcap')) { c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(x - 10 * k, y - 10 * k); c.lineTo(X + 10 * k, y - 10 * k); const n = Math.round(w / (64 * k)); c.lineTo(X + 10 * k, y + 20 * k); for (let i = n; i > 0; i--) c.quadraticCurveTo(x + w * (i - 0.5) / n, y + (26 + (i % 3) * 13) * k, x + w * (i - 1) / n, y + 14 * k); c.fill(); }
  if (has('drips')) { c.fillStyle = 'rgba(123,220,74,.5)'; for (let i = 0; i < 9; i++) { const a = x + w * (i + 0.5) / 9, d = (10 + R() * 40) * k; c.beginPath(); c.roundRect(a - 5 * k, y - 4 * k, 10 * k, d, 5 * k); c.fill(); } }
  c.restore();
  const star = (a, b, r, col) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < 8; i++) { const t = i * Math.PI / 4, q = i % 2 ? r * 0.36 : r; c.lineTo(a + Math.cos(t) * q, b + Math.sin(t) * q); } c.fill(); }, heart = (a, b, s, col) => { c.fillStyle = col; c.beginPath(); c.moveTo(a, b + s * 0.9); c.bezierCurveTo(a - s * 1.5, b - s * 0.2, a - s * 0.7, b - s * 1.1, a, b - s * 0.3); c.bezierCurveTo(a + s * 0.7, b - s * 1.1, a + s * 1.5, b - s * 0.2, a, b + s * 0.9); c.fill(); };
  if (has('double')) { bubPath(c, f, x + 5 * k, y + 4 * k, w - 7 * k, h - 9 * k, k); c.strokeStyle = 'rgba(51,54,61,.35)'; c.lineWidth = 3 * k; c.stroke(); }
  if (has('stitch') || has('dashin')) { const q = has('stitch'); c.strokeStyle = q ? 'rgba(255,255,255,.85)' : 'rgba(90,50,10,.55)'; c.lineWidth = (q ? 5 : 3.5) * k; c.setLineDash(q ? [16 * k, 12 * k] : [9 * k, 8 * k]); bubPath(c, f === 'ticket' ? 'rect' : f, x + 15 * k, y + 13 * k, w - 30 * k, h - 26 * k, k * 0.8); c.stroke(); c.setLineDash([]); }
  if (has('tape')) { c.save(); c.translate(x + w / 2, y + 2 * k); c.rotate(-0.06); c.fillStyle = 'rgba(255,255,255,.62)'; c.fillRect(-62 * k, -17 * k, 124 * k, 34 * k); c.restore(); }
  if (has('holes')) { c.fillStyle = 'rgba(40,40,50,.55)'; for (let q = y + 34 * k; q < Y - 20 * k; q += 60 * k) { c.beginPath(); c.arc(x + 30 * k, q, 9 * k, 0, 7); c.fill(); } }
  if (has('nails')) for (const q of [[x + 24 * k, y + 24 * k], [X - 24 * k, y + 24 * k], [x + 24 * k, Y - 24 * k], [X - 24 * k, Y - 24 * k]]) { c.fillStyle = '#3c3f46'; c.beginPath(); c.arc(q[0], q[1], 8 * k, 0, 7); c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; c.beginPath(); c.arc(q[0] - 2.5 * k, q[1] - 2.5 * k, 3 * k, 0, 7); c.fill(); }
  if (has('corners')) for (const q of [[x + 20 * k, y + 20 * k, 1, 1], [X - 20 * k, y + 20 * k, -1, 1], [x + 20 * k, Y - 20 * k, 1, -1], [X - 20 * k, Y - 20 * k, -1, -1]]) { c.save(); c.translate(q[0], q[1]); c.scale(q[2] * k, q[3] * k); c.strokeStyle = '#b9853f'; c.lineWidth = 4; c.beginPath(); c.moveTo(0, 46); c.quadraticCurveTo(0, 0, 46, 0); c.moveTo(12, 34); c.bezierCurveTo(8, 12, 30, 10, 24, 24); c.stroke(); c.restore(); }
  if (has('brackets')) { c.strokeStyle = line; c.lineWidth = 9 * k; for (const q of [[x, y, 1, 1], [X, y, -1, 1], [x, Y, 1, -1], [X, Y, -1, -1]]) { c.beginPath(); c.moveTo(q[0] + q[2] * 62 * k, q[1]); c.lineTo(q[0] + q[2] * 26 * k, q[1]); c.lineTo(q[0], q[1] + q[3] * 26 * k); c.lineTo(q[0], q[1] + q[3] * 50 * k); c.stroke(); } }
  if (has('hearts')) { heart(X - 10 * k, y - 4 * k, 24 * k, '#ff3f7f'); heart(X + 22 * k, y - 40 * k, 14 * k, '#ff7aa8'); heart(x + 4 * k, Y - 4 * k, 15 * k, '#ff5c97'); }
  if (has('stars')) { star(X - 6 * k, y + 2 * k, 30 * k, '#ffe98a'); star(x + 10 * k, y - 10 * k, 20 * k, '#ffffff'); star(X + 20 * k, Y - 20 * k, 16 * k, '#ffd23f'); star(x - 12 * k, Y - 30 * k, 14 * k, '#ffe98a'); }
  if (has('moon')) { c.fillStyle = '#ffe9a3'; c.beginPath(); c.arc(X - 4 * k, y - 8 * k, 24 * k, 0.6, 5.2); c.arc(X + 8 * k, y - 14 * k, 21 * k, 4.9, 1, true); c.fill(); }
  if (has('notes')) { c.fillStyle = '#d94fb5'; c.strokeStyle = '#d94fb5'; c.lineWidth = 5 * k; for (const q of [[X + 4 * k, y - 4 * k, 1], [x - 6 * k, Y - 34 * k, 0.8]]) { c.beginPath(); c.ellipse(q[0], q[1], 13 * k * q[2], 9 * k * q[2], -0.4, 0, 7); c.fill(); c.beginPath(); c.moveTo(q[0] + 11 * k * q[2], q[1]); c.lineTo(q[0] + 11 * k * q[2], q[1] - 42 * k * q[2]); c.lineTo(q[0] + 28 * k * q[2], q[1] - 32 * k * q[2]); c.stroke(); } }
  if (has('drops')) { for (const q of [[X + 4 * k, y + 6 * k, 15], [X + 26 * k, y - 20 * k, 9], [x - 12 * k, Y - 30 * k, 11]]) { c.fillStyle = 'rgba(150,222,255,.8)'; c.strokeStyle = '#e8fbff'; c.lineWidth = 3 * k; c.beginPath(); c.arc(q[0], q[1], q[2] * k, 0, 7); c.fill(); c.stroke(); } }
  if (has('waves')) { c.strokeStyle = '#ffb13b'; c.lineWidth = 5 * k; for (let i = 1; i < 4; i++) { c.beginPath(); c.arc(X - 8 * k, y + 8 * k, (16 + i * 13) * k, -1.25, -0.25); c.stroke(); } }
  c.restore();
}
/* the tail: from the edge of the box at (x, y) down (or up) to the one who speaks */
function paintTail(c, id, x, y, len, dir, lean, k, acc) {
  const S = bubOf(id), t = S[10], LW = Math.max(S[7], S[7] ? 4 : 0) * k, line = S[6] === 'acc' ? acc || '#f2b233' : S[6], fill = dir > 0 ? S[4] : S[3], X = x + lean, Y = y + dir * len, b = 24 * k, over = (S[7] / 2 + 3) * k, low = S[2] === 'burst' ? 1 : 0, y0 = y - dir * over + (low ? dir * 22 * k : 0); if (t === 'none' || len < 14 * k) return;
  c.save(); c.lineJoin = 'round'; c.lineCap = 'round'; c.fillStyle = fill; c.strokeStyle = line; c.lineWidth = LW;
  if (t === 'dots' || t === 'drops') { for (const q of [[0.24, 17], [0.58, 12], [0.9, 7]]) { c.beginPath(); c.arc(x + lean * q[0], y + dir * (len * q[0] + 8 * k), q[1] * k, 0, 7); c.fill(); if (LW) c.stroke(); } c.restore(); return; }
  if (t === 'post') { c.fillStyle = '#7a4d24'; c.beginPath(); c.rect(x - 15 * k, y - dir * 2, 30 * k, dir * len); c.fill(); c.stroke(); c.restore(); return; }
  if (t === 'pixel') { const p = 12 * k; c.fillStyle = S[6]; c.fillRect(x - p * 3, y, p * 6, dir * p); c.fillRect(x - p * 2, y + dir * p, p * 4, dir * p); c.fillRect(x - p, y + dir * p * 2, p * 2, dir * p); c.fillStyle = fill; c.fillRect(x - p * 2, y - dir * p * 0.6, p * 4, dir * p * 1.6); c.fillRect(x - p, y + dir * p, p * 2, dir * p); c.restore(); return; }
  c.beginPath(); const path = t === 'curve' ? () => { c.moveTo(x - b, y0); c.quadraticCurveTo(x - b * 0.5, y + dir * len * 0.55, X, Y); c.quadraticCurveTo(x + b * 0.9, y + dir * len * 0.5, x + b, y0); } : t === 'bolt' ? () => { c.moveTo(x - b, y0); c.lineTo(x + lean * 0.4 - b * 0.2, y + dir * len * 0.5); c.lineTo(x + lean * 0.4 - b * 0.9, y + dir * len * 0.5); c.lineTo(X, Y); c.lineTo(x + lean * 0.5 + b * 1.1, y + dir * len * 0.36); c.lineTo(x + lean * 0.5 + b * 0.2, y + dir * len * 0.36); c.lineTo(x + b, y0); } : () => { c.moveTo(x - b, y0); c.lineTo(X, Y); c.lineTo(x + b, y0); };
  path(); c.fill(); if (LW) { c.beginPath(); path(); c.stroke(); } c.restore();
}
/* words cut into lines of about n letters */
function bubWrap(s, n) { const out = []; for (const part of String(s).split('\n')) { let cur = ''; for (const w of part.split(' ')) { if ((cur + ' ' + w).trim().length > n && cur) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); } out.push(cur); } return out.slice(0, 9); }
/* measures a bubble: its lines, its size and its letters. K is the size of the words, 1 for normal */
function bubSize(c, id, str, K, n) {
  const S = bubOf(id), caps = S[9].indexOf('caps') >= 0, f = { arcade: 0.62, chunky: 0.94, comic: 0.9, space: 0.84, typed: 0.86, code: 0.82, hand: 1.14, grand: 0.9, tiny: 1.1, screen: 1.05 }[S[8]] || 1, fs = 58 * K * f, lh = 74 * K * Math.max(0.86, f), lines = bubWrap(caps ? String(str).toUpperCase() : str, n || 26), font = '600 ' + fs + 'px ' + bubFont(id); c.font = font; let w = 0; for (const l of lines) w = Math.max(w, c.measureText(l).width);
  const wide = { oval: 1.28, burst: 1.2, cloud: 1.02, leaf: 1.08 }[S[2]] || 1, side = (S[9].indexOf('holes') >= 0 ? 66 : 0) * K; return { lines: lines, fs: fs, lh: lh, font: font, w: w * wide + 96 * K + side, h: lines.length * lh * (S[2] === 'oval' || S[2] === 'burst' ? 1.2 : 1) + (S[9].indexOf('snowcap') >= 0 ? 76 : 56) * K, left: 48 * K + w * (wide - 1) / 2 + side, mid: S[2] === 'oval' || S[2] === 'burst' || S[2] === 'cloud' || S[2] === 'pill', top: (S[9].indexOf('snowcap') >= 0 ? 18 : 0) * K };
}
function paintWords(c, id, B, x, y, ink) { c.font = B.font; c.fillStyle = ink || bubInk(id); c.textBaseline = 'middle'; c.textAlign = B.mid ? 'center' : 'left'; const y0 = y + B.top + (B.h - B.top) / 2 - (B.lines.length - 1) * B.lh / 2 + B.fs * 0.04; B.lines.forEach((l, i) => c.fillText(l, B.mid ? x + B.w / 2 : x + B.left, y0 + i * B.lh)); }
SFXD.say = ['Somebody speaks', [T1('triangle', 420, 560, 0.05, 0.1, 0, { rep: 2, gap: 0.07, step: 2 })], 0.05];

/* ---------- the screens of a game: title, pause, level complete, you win and game over, each with a look of its own ---------- */
const SCREENS = { title: ['Title screen', 'play two levels achs times settings full'], pause: ['Pause', 'resume restart zoom settings quit'], done: ['Level complete', 'next'], won: ['You win', 'again quit'], over: ['Game over', 'retry quit'] };
const SCREENACTS = { play: 'Play', two: 'Two players', levels: 'Levels', achs: 'Achievements', times: 'Best times', settings: 'Settings', full: 'Full screen', resume: 'Resume', restart: 'Restart level', zoom: 'Zoom', quit: 'Quit to title', next: 'Next level', again: 'Play again', retry: 'Try again' };
function normScreens(S, p) {
  const out = {}; if (!S || typeof S !== 'object') return out; const col = (v, d) => /^#[0-9a-f]{6}$/i.test(v) ? v : d, T9 = (v, n) => typeof v === 'string' ? v.slice(0, n) : '';
  for (const k in SCREENS) { const q = S[k]; if (!q || typeof q !== 'object') continue; const acts = SCREENS[k][1].split(' '), names = {}; for (const a of acts) if (q.names && typeof q.names[a] === 'string' && q.names[a].trim()) names[a] = q.names[a].slice(0, 40);
    out[k] = { bg: ['game', 'color', 'back', 'pic'].indexOf(q.bg) >= 0 ? q.bg : 'game', c0: col(q.c0, '#2a3a6a'), c1: col(q.c1, '#0f1428'), back: BG_BY_ID[q.back] ? q.back : 'day', pic: T9(q.pic, 60), dim: clamp(Math.round(+q.dim >= 0 ? +q.dim : q.bg === 'game' || !q.bg ? 70 : 0), 0, 95), head: T9(q.head, 80), hfont: FONTS[q.hfont] ? q.hfont : '', hsize: clamp(+q.hsize || 1, 0.4, 2.6), hcol: col(q.hcol, '#ffffff'), hcol2: col(q.hcol2, '#17181a'), hstyle: ['plain', 'outline', 'shadow', 'glow'].indexOf(q.hstyle) >= 0 ? q.hstyle : 'plain', upper: q.upper !== false, tcol: col(q.tcol, '#f4f1ea'), place: ['mid', 'left', 'right', 'low'].indexOf(q.place) >= 0 ? q.place : 'mid', btn: BUBS[q.btn] ? q.btn : '', bsize: clamp(+q.bsize || 1, 0.6, 1.7), names: names, off: acts.slice(1).filter(a => Array.isArray(q.off) && q.off.indexOf(a) >= 0), text: T9(q.text, 400), bars: q.bars !== false,
      art: (Array.isArray(q.art) ? q.art.slice(0, 40) : []).filter(a => a && typeof a.a === 'string').map(a => ({ a: a.a.slice(0, 80), x: clamp(+a.x || 0, -0.5, 1.5), y: clamp(+a.y || 0, -0.5, 1.5), w: clamp(+a.w || 0.15, 0.01, 2.5), f: !!a.f, r: clamp(+a.r || 0, -180, 180) })) }; }
  return out;
}
function screenArt(a, p) {                             // a piece or picture of a screen, as something to draw
  const as = p.assets && p.assets[String(a.a).slice(4)], d = CAT_BY_ID[a.a] || (as ? { w: as.dw || as.w || 300, h: as.dh || as.h || 300 } : null); if (!d) return null; const w = a.w * VW, o = makeObject(CAT_BY_ID[a.a] ? a.a : 'sh-rect', a.x * VW, a.y * VH, { w: w, h: w * d.h / d.w }); o.a = a.a; o.flip = a.f; o.rot = a.r || 0; return o;
}
function paintScreen(c, D, p, t, clear) {              // what is behind the words and buttons, in the 3840 by 2160 of the stage
  if (D.bg === 'color') { const g = c.createLinearGradient(0, 0, 0, VH); g.addColorStop(0, D.c0); g.addColorStop(1, D.c1); c.fillStyle = g; c.fillRect(0, 0, VW, VH); }
  else if (D.bg === 'back') drawBackdrop(c, { bg: D.back, bgTop: '#4aa8f0', bgBottom: '#cfeeff', w: VW * 2, h: VH, layers: [], objects: [] }, t * 40 % VW, 0, t);
  else if (D.bg === 'pic') { c.fillStyle = '#0c0d10'; c.fillRect(0, 0, VW, VH); const im = D.pic ? getImage(p, D.pic.replace(/^pic:/, '')) : null; if (im && im.complete && im.naturalWidth) { const z = Math.max(VW / im.naturalWidth, VH / im.naturalHeight); c.drawImage(im, (VW - im.naturalWidth * z) / 2, (VH - im.naturalHeight * z) / 2, im.naturalWidth * z, im.naturalHeight * z); } }
  if (D.dim && !(clear && D.bg === 'game')) { c.fillStyle = 'rgba(10,11,15,' + D.dim / 100 + ')'; c.fillRect(0, 0, VW, VH); }
  for (const a of D.art) { const o = screenArt(a, p); if (o) { c.save(); drawObject(c, o, t, null, p); c.restore(); } }
}
function headCss(D) { const u = 'calc(var(--u)*'; return (D.hstyle === 'outline' ? '-webkit-text-stroke:' + u + '.34) ' + D.hcol2 + ';paint-order:stroke fill;' : D.hstyle === 'shadow' ? 'text-shadow:' + u + '.16) ' + u + '.2) 0 ' + D.hcol2 + ';' : D.hstyle === 'glow' ? 'text-shadow:0 0 ' + u + '.5) ' + D.hcol2 + ',0 0 ' + u + '1.1) ' + D.hcol2 + ';' : '') + 'color:' + D.hcol + ';' + (D.hfont ? "font-family:'" + fontName(D.hfont) + "'," + FONT.replace(/"/g, "'") + ';' : '') + (D.upper ? '' : 'text-transform:none;') + 'font-size:' + u + (4 * D.hsize).toFixed(2) + ');line-height:1.05;'; }
