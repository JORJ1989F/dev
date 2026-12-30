
/* =====================================================================
   THIRD ART SET, PART FIVE: twenty more power-ups.
   ===================================================================== */
const PU2 = {
  heal: [function (c, r) { c.save(); c.translate(0, -r * 0.1); heartPath(c, r * 2, r * 1.9); fs(c, '#ff4d6d', '#ffffff', r * 0.12); c.restore(); }, 'Full hearts', '#ff4d6d', 0],
  ghost: [function (c, r) { Qf(c, [-r * 0.8, r, -r * 0.8, -r * 1.1, 0, -r * 1.1, r * 0.8, -r * 1.1, r * 0.8, r, r * 0.5, r * 0.6, r * 0.27, r, 0, r * 0.6, -r * 0.27, r, -r * 0.5, r * 0.6, -r * 0.8, r], '#f4f1ea', '#9aa7b8', r * 0.1); for (const k of [-1, 1]) Ef(c, k * r * 0.3, -r * 0.2, r * 0.13, r * 0.2, '#17181a'); }, 'Ghost cloak', '#c9d1d9', 8],
  spread: [function (c, r, o) { for (const a of [-0.5, 0, 0.5]) { c.save(); c.rotate(a); line(c, -r * 0.8, 0, r * 0.7, 0, '#ffffff', r * 0.16); Ef(c, r * 0.9, 0, r * 0.2, r * 0.2, o.color); c.restore(); } }, 'Spread shot', '#ffb13b', 12],
  rapid: [function (c, r, o) { for (let i = -1; i <= 1; i++) Pf(c, [i * r * 0.6 - r * 0.3, -r * 0.7, i * r * 0.6 + r * 0.3, 0, i * r * 0.6 - r * 0.3, r * 0.7], null, i ? '#ffffff' : o.color, r * 0.2); }, 'Rapid fire', '#ffd23f', 12],
  pierce: [function (c, r, o) { Ef(c, 0, 0, r * 0.5, r * 0.8, null, o.color, r * 0.16); line(c, -r, 0, r * 0.7, 0, '#ffffff', r * 0.16); Pf(c, [r * 0.5, -r * 0.4, r * 1.1, 0, r * 0.5, r * 0.4], '#ffffff'); }, 'Piercing shots', '#7be3ff', 12],
  homing: [function (c, r, o) { for (const q of [1, 0.55]) Ef(c, 0, 0, r * q, r * q, null, q === 1 ? '#ffffff' : o.color, r * 0.14); line(c, -r * 1.2, 0, r * 1.2, 0, '#ffffff', r * 0.1); line(c, 0, -r * 1.2, 0, r * 1.2, '#ffffff', r * 0.1); Ef(c, 0, 0, r * 0.16, r * 0.16, o.color); }, 'Seeking shots', '#ff6a5c', 12],
  bounce: [function (c, r, o) { c.beginPath(); c.moveTo(-r, r * 0.6); c.lineTo(-r * 0.3, -r * 0.7); c.lineTo(r * 0.3, r * 0.6); c.lineTo(r * 0.9, -r * 0.6); fs(c, null, '#ffffff', r * 0.18); Ef(c, r * 0.9, -r * 0.6, r * 0.24, r * 0.24, o.color); }, 'Bouncing shots', '#57c27a', 12],
  bomb: [function (c, r, o, t) { Ef(c, -r * 0.1, r * 0.2, r * 0.75, r * 0.75, '#2b2f38', '#ffffff', r * 0.1); Qf(c, [r * 0.3, -r * 0.4, r * 0.6, -r * 1.0, r * 0.9, -r * 0.8], null, '#c9a04a', r * 0.14); Ef(c, r * 0.9, -r * 0.8, r * 0.2, r * 0.2, Math.floor(t * 6) % 2 ? '#ffd23f' : '#ff6a3c'); }, 'Bombs', '#6f7c8f', 12],
  wings: [function (c, r, o) { for (const k of [-1, 1]) { c.save(); c.scale(k, 1); Qf(c, [r * 0.1, r * 0.3, r * 0.3, -r * 1.2, r * 1.2, -r * 0.8, r * 1.0, -r * 0.2, r * 0.9, r * 0.1, r * 0.7, r * 0.3, r * 0.6, r * 0.5, r * 0.3, r * 0.5, r * 0.1, r * 0.3], '#ffffff', o.color, r * 0.1); c.restore(); } }, 'Wings', '#ffd23f', 8],
  slow: [function (c, r, o) { Pf(c, [-r * 0.7, -r, r * 0.7, -r, r * 0.1, 0, r * 0.7, r, -r * 0.7, r, -r * 0.1, 0], '#ffffff', o.color, r * 0.14); Pf(c, [-r * 0.4, r * 0.85, r * 0.4, r * 0.85, 0, r * 0.3], o.color); }, 'Slow motion', '#7be3ff', 6],
  invis: [function (c, r, o) { Qf(c, [-r * 1.1, 0, 0, -r * 1.0, r * 1.1, 0, 0, r * 1.0, -r * 1.1, 0], '#ffffff', o.color, r * 0.1); Ef(c, 0, 0, r * 0.36, r * 0.36, o.color); line(c, -r * 0.9, r * 0.9, r * 0.9, -r * 0.9, '#ff4d4d', r * 0.2); }, 'Unseen', '#8e5cf7', 8],
  nuke: [function (c, r, o, t) { c.save(); c.rotate(t); starPath(c, 0, 0, r * 1.2, r * 0.5, 8, 0); fs(c, '#ffd23f', '#ff6a3c', r * 0.12); c.restore(); Ef(c, 0, 0, r * 0.3, r * 0.3, '#ffffff'); }, 'Screen clearer', '#ff6a3c', 0],
  coins: [function (c, r) { for (const p of [[-0.5, 0.4], [0.5, 0.4], [0, -0.4]]) { Ef(c, p[0] * r, p[1] * r, r * 0.5, r * 0.5, '#ffc93c', '#8a6a10', r * 0.1); Rf(c, p[0] * r - r * 0.07, p[1] * r - r * 0.25, r * 0.14, r * 0.5, 2, '#fff3b0'); } }, 'Coin shower', '#ffc93c', 0],
  jump: [function (c, r, o) { Pf(c, [0, -r * 1.1, r * 0.8, -r * 0.1, r * 0.3, -r * 0.1, r * 0.3, r, -r * 0.3, r, -r * 0.3, -r * 0.1, -r * 0.8, -r * 0.1], '#ffffff', o.color, r * 0.12); }, 'Extra air jump', '#57c27a', 0],
  save: [function (c, r, o) { line(c, -r * 0.5, -r, -r * 0.5, r, '#ffffff', r * 0.16); Pf(c, [-r * 0.5, -r, r * 0.9, -r * 0.55, -r * 0.5, -r * 0.1], o.color, '#ffffff', r * 0.08); }, 'Save point token', '#35c3e8', 0],
  dizzy: [function (c, r, o, t) { c.save(); c.rotate(-t * 3); c.beginPath(); for (let i = 0; i < 50; i++) { const a = i * 0.36, q = r * i / 50 * 1.1; c[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } fs(c, null, '#ffffff', r * 0.16); c.restore(); }, 'Dizzy spell', '#b04ad6', 6],
  heavy: [function (c, r, o) { Pf(c, [-r * 0.6, -r * 0.3, r * 0.6, -r * 0.3, r, r, -r, r], '#6f7c8f', '#ffffff', r * 0.1); Ef(c, 0, -r * 0.6, r * 0.34, r * 0.34, null, '#ffffff', r * 0.14); }, 'Lead weight', '#6f7c8f', 6],
  bubble: [function (c, r, o) { Ef(c, 0, 0, r, r, alpha(o.color, 0.35), '#ffffff', r * 0.1); Ef(c, -r * 0.4, -r * 0.4, r * 0.2, r * 0.14, '#ffffff'); }, 'Bubble', '#7fd0ff', 5],
  wallClimb: [function (c, r, o) { Rf(c, -r * 0.6, -r * 0.3, r * 1.2, r * 1.3, r * 0.3, o.color, '#ffffff', r * 0.1); for (let i = -1; i <= 1; i++) Rf(c, i * r * 0.4 - r * 0.16, -r * 1.1, r * 0.32, r * 0.9, r * 0.14, o.color, '#ffffff', r * 0.08); Rf(c, -r * 1.0, r * 0.0, r * 0.5, r * 0.36, r * 0.14, o.color, '#ffffff', r * 0.08); }, 'Climbing gloves', '#e8792f', 10],
  mystery: [function (c, r, o) { c.font = '800 ' + Math.round(r * 2.2) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = r * 0.2; c.strokeStyle = '#ffffff'; c.lineJoin = 'round'; c.strokeText('?', 0, r * 0.1); c.fillStyle = o.color; c.fillText('?', 0, r * 0.1); }, 'Mystery box', '#e85fd0', 8]
};
for (const k in PU2) { const q = PU2[k]; ART['pu-' + k] = powerup(q[0]); add('pu-' + k, q[1], 'Power-ups', 96, 96, 'powerup', q[2], '#ffffff', { p: { kind: k, secs: q[3] } }); }

/* ---------- new machines: fields, chests, shops, cannons and friends ---------- */
Object.assign(ROLES, {
  field: { name: 'Field', help: 'An area that changes how things work inside it: gravity, speed, healing and more.', p: { kind: 'lowgrav' } },
  chest: { name: 'Chest', help: 'Opens on touch and gives points. It can need a key and hold a prize.', p: { coins: 5, locked: false, gives: 'none' } },
  shop: { name: 'Shop', help: 'Trades points for something useful.', p: { cost: 50, gives: 'heart' } },
  cannon: { name: 'Cannon', help: 'Loads the player and fires them the way it points.', p: { power: 2.2, delay: 0.6 } }
});
const chev = (c, x, y, s, col, lw) => { c.beginPath(); c.moveTo(x - s, y - s); c.lineTo(x, y); c.lineTo(x - s, y + s); fs(c, null, col, lw); };
ART['mc-field'] = function (c, w, h, o, t) {
  const col = o.color; Rf(c, -w / 2, -h / 2, w, h, 18, alpha(col, 0.16), alpha(col, 0.7), 5);
  c.save(); rr(c, -w / 2, -h / 2, w, h, 18); c.clip(); c.fillStyle = alpha(col, 0.55);
  for (let i = 0, n = Math.min(60, Math.ceil(w * h / 26000) + 3); i < n; i++) { const x = (hash(i, 3) - 0.5) * w, y = (0.5 - (hash(3, i) + t * 0.12 * (1 + hash(i, i))) % 1) * h; c.beginPath(); c.arc(x, y, 7, 0, TAU); c.fill(); }
  c.restore();
};
ART['mc-chest'] = function (c, w, h, o, t, s) {
  const open = s && s.on; Rf(c, -w * 0.46, -h * 0.05, w * 0.92, h * 0.55, 6, o.color, dk(o.color), 5);
  c.save(); if (open) { c.translate(0, -h * 0.3); } Qf(c, [-w * 0.46, -h * 0.05, -w * 0.46, -h * 0.5, 0, -h * 0.5, w * 0.46, -h * 0.5, w * 0.46, -h * 0.05], lit(o.color, 0.1), dk(o.color), 5); c.restore();
  if (open) { Rf(c, -w * 0.4, -h * 0.3, w * 0.8, h * 0.26, 2, '#17181a'); for (let i = -1; i <= 1; i++) Ef(c, i * w * 0.2, -h * 0.2 + Math.abs(i) * 6, w * 0.1, w * 0.1, '#ffc93c', '#8a6a10', 3); }
  for (const k of [-1, 1]) Rf(c, k * w * 0.3 - 6, -h * 0.05, 12, h * 0.55, 2, o.color2);
  Rf(c, -w * 0.08, h * 0.02, w * 0.16, h * 0.2, 4, o.color2, dk(o.color2), 3);
};
ART['mc-shop'] = function (c, w, h, o, t) {
  Rf(c, -w * 0.44, 0, w * 0.88, h * 0.5, 4, '#b98450', '#3d2412', 5); for (const k of [-1, 1]) Rf(c, k * w * 0.4 - 6, -h * 0.34, 12, h * 0.4, 2, '#8a5a30');
  c.save(); Rf(c, -w / 2, -h / 2, w, h * 0.2, 6, o.color, dk(o.color), 5); rr(c, -w / 2, -h / 2, w, h * 0.2, 6); c.clip(); c.fillStyle = o.color2; for (let x = -w / 2; x < w / 2; x += 60) c.fillRect(x, -h / 2, 30, h * 0.2); c.restore();
  Ef(c, 0, h * 0.24, h * 0.14, h * 0.14, '#ffc93c', '#8a6a10', 4); Rf(c, -4, h * 0.16, 8, h * 0.16, 2, '#fff3b0');
};
ART['mc-barrel'] = function (c, w, h, o, t, s) {
  const k = 1 - (s && s.squash ? s.squash * 0.25 : 0);
  Rf(c, -w * 0.3, -h * 0.5 * k, w * 0.6, h * 0.8 * k, w * 0.12, o.color, dk(o.color, -0.5), 6); Rf(c, -w * 0.36, -h * 0.5 * k, w * 0.72, h * 0.14, 6, lit(o.color, 0.2), dk(o.color, -0.5), 5);
  Ef(c, 0, h * 0.26, w * 0.34, w * 0.34, o.color2, dk(o.color2), 6); Ef(c, 0, h * 0.26, w * 0.1, w * 0.1, '#17181a');
};
ART['mc-tnt'] = function (c, w, h, o) { Rf(c, -w / 2 + 3, -h / 2 + 3, w - 6, h - 6, 6, o.color, dk(o.color), 5); Rf(c, -w / 2 + 3, -h * 0.18, w - 6, h * 0.36, 0, '#f4f1ea'); c.fillStyle = '#17181a'; c.font = '800 ' + Math.round(h * 0.3) + 'px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TNT', 0, 2); };
ART['mc-iceblock'] = function (c, w, h, o) { Rf(c, -w / 2 + 3, -h / 2 + 3, w - 6, h - 6, 10, o.color, dk(o.color), 5); Pf(c, [-w * 0.3, -h * 0.34, -w * 0.06, -h * 0.34, -w * 0.34, h * 0.0, -w * 0.34, -h * 0.2], 'rgba(255,255,255,.7)'); line(c, w * 0.1, h * 0.3, w * 0.3, h * 0.1, 'rgba(255,255,255,.6)', 6); };
ART['mc-fallplat'] = function (c, w, h, o) { Rf(c, -w / 2, -h / 2, w, h, 8, o.color, dk(o.color), 5); for (let x = -w / 2 + 40; x < w / 2 - 10; x += 70) { c.save(); c.translate(x, 0); c.rotate(Math.PI / 2); chev(c, h * 0.2, 0, h * 0.2, o.color2, 5); c.restore(); } };
ART['mc-sinkplat'] = function (c, w, h, o, t) { Rf(c, -w / 2, -h / 2, w, h, h / 2, o.color, dk(o.color), 5); for (let x = -w / 2 + 30; x < w / 2 - 10; x += 50) Ef(c, x, 0, 7, 7, o.color2); };
ART['t-boost'] = function (c, w, h, o, t) { Rf(c, -w / 2, -h / 2, w, h, 6, o.color, dk(o.color, -0.5), 5); c.save(); rr(c, -w / 2, -h / 2, w, h, 6); c.clip(); const off = (t * 240) % 80; for (let x = -w / 2 - 80 + off; x < w / 2 + 40; x += 80) chev(c, x + 40, -h / 2 + Math.min(h * 0.25, 30), Math.min(h * 0.18, 22), o.color2, 8); c.restore(); };
ART['t-hot'] = function (c, w, h, o, t) { Rf(c, -w / 2, -h / 2, w, h, 6, o.color, dk(o.color, -0.5), 5); const g = 0.6 + Math.sin(t * 4) * 0.3; for (let x = -w / 2 + 20; x < w / 2 - 30; x += 90) { const y = -h / 2 + 18 + hash(Math.round(x), 2) * Math.max(0, h - 50); line(c, x, y, x + 34, y + 14, alpha(o.color2, g), 7); line(c, x + 34, y + 14, x + 60, y + 2, alpha(o.color2, g), 7); } Rf(c, -w / 2, -h / 2, w, 10, 4, alpha(o.color2, g * 0.8)); };
ART['mc-target'] = function (c, w, h, o, t, s) { const on = s && s.on; for (const q of [[0.48, '#f4f1ea'], [0.36, on ? '#57c27a' : o.color], [0.24, '#f4f1ea'], [0.12, on ? '#57c27a' : o.color]]) Ef(c, 0, 0, w * q[0], h * q[0], q[1], q[0] === 0.48 ? '#39404d' : null, 5); };
ART['mc-warp'] = function (c, w, h, o, t) { Qf(c, [-w * 0.44, h / 2, -w * 0.44, -h / 2, 0, -h / 2, w * 0.44, -h / 2, w * 0.44, h / 2], dk(o.color, -0.3), dk(o.color), 6); Qf(c, [-w * 0.32, h / 2, -w * 0.32, -h * 0.36, 0, -h * 0.36, w * 0.32, -h * 0.36, w * 0.32, h / 2], '#17181a'); for (let i = 0; i < 5; i++) { const p = (t * 0.5 + i / 5) % 1; Ef(c, Math.sin(i * 2.4 + t) * w * 0.18, h * 0.4 - p * h * 0.7, 5, 5, alpha(o.color2, 1 - p)); } Ef(c, w * 0.2, h * 0.1, 6, 6, o.color2); };
ART['t-hidden'] = function (c, w, h, o) { Rf(c, -w / 2 + 3, -h / 2 + 3, w - 6, h - 6, 8, o.color, dk(o.color), 5); c.fillStyle = o.color2; c.font = '800 ' + Math.round(h * 0.6) + 'px sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('!', 0, 3); };
add('mc-field', 'Field', 'Machines', 480, 480, 'field', '#8e5cf7', '#ffffff', { tile: 1, p: { kind: 'lowgrav' } });
add('mc-chest', 'Chest', 'Machines', 150, 130, 'chest', '#a8744a', '#ffc93c', { sit: 1, p: { coins: 5, locked: false, gives: 'none' } });
add('mc-shop', 'Shop', 'Machines', 260, 240, 'shop', '#e5372b', '#f4f1ea', { sit: 1, p: { cost: 50, gives: 'heart' } });
add('mc-barrel', 'Barrel cannon', 'Machines', 150, 190, 'cannon', '#4a5568', '#c0392b', { sit: 1, p: { power: 2.2, delay: 0.6 } });
add('mc-tnt', 'TNT crate', 'Machines', 120, 120, 'crate', '#c0392b', '#ffffff', { sit: 1, p: { tnt: true } });
add('mc-iceblock', 'Sliding ice block', 'Machines', 120, 120, 'crate', '#9fd8f0', '#ffffff', { sit: 1, p: { slide: true } });
add('mc-fallplat', 'Falling step', 'Machines', 360, 48, 'platform', '#c98f4e', '#3d2412', { tile: 1, p: { fall: true, back: 4 } });
add('mc-sinkplat', 'Sinking step', 'Machines', 360, 48, 'platform', '#7fb8d6', '#ffffff', { tile: 1, p: { sinks: true, sinkBy: 480 } });
add('t-boost', 'Speed strip', 'Ground', 240, 120, 'solid', '#2b2f38', '#7bff9a', { tile: 1, p: { surface: 'boostR' } });
add('t-hot', 'Hot coals', 'Ground', 240, 120, 'solid', '#3a2a28', '#ff8a3c', { tile: 1, p: { surface: 'hot' } });
add('mc-target', 'Target', 'Machines', 110, 110, 'switch', '#e5372b', '#ffffff', { p: { channel: 'A', mode: 'shot', secs: 5 } });
add('mc-warp', 'Warp door', 'Machines', 150, 220, 'teleport', '#6b4a8a', '#c8a8ff', { sit: 1, p: { channel: 'A', enter: true } });
add('t-hidden', 'Hidden block', 'Ground', 120, 120, 'solid', '#c9a04a', '#ffffff', { tile: 1, p: { hidden: true } });
