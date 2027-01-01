
/* =====================================================================
   MORE ART: second and third helpings of the library.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
const CH = { A: '#f2b233', B: '#35c3e8', C: '#e85fd0', D: '#57c27a', E: '#ff7a4d', F: '#8e7bff', G: '#c6e04a', H: '#ff5a6e', I: '#4ad9b6', J: '#c9a27a', K: '#9fb4c8', L: '#f7f2e4' };          // switch and gate channel colours
const chan = o => CH[(o.p && o.p.channel) || 'A'] || CH.A;
function badge(c, x, y, r, o) {                 // channel letter on switches, gates, teleporters
  el(c, x, y, r, r); fs(c, '#17181a', chan(o), Math.max(3, r * 0.22));
  c.font = '800 ' + Math.round(r * 1.25) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = chan(o);
  c.fillText((o.p && o.p.channel) || 'A', x, y + r * 0.08);
}

/* ---------- heroes built from a list of features ---------- */
function hero2(sp) {
  return function (c, w, h, o, t, s) {
    const col = o.color, c2 = o.color2, ol = lit(col, -0.62), lw = olw(w, h);
    const moving = !!(s && s.grounded && Math.abs(s.vx) > 80), ph = s ? s.walk : 0, step = moving ? Math.sin(ph) : 0, air = !!(s && !s.grounded);
    const bob = moving ? Math.abs(Math.cos(ph)) * h * 0.025 : Math.sin(t * 2.4) * h * 0.008, st = s ? clamp(Math.abs(s.vy) / 9000, 0, 0.1) : 0;
    c.save(); c.translate(0, h / 2); c.scale(1 - st * 0.6, 1 + st); c.translate(0, -h / 2);
    const top = -h / 2 + (sp.hat ? h * 0.13 : sp.ears ? h * 0.1 : h * 0.02) - bob, headH = h * 0.52, lh = h * 0.16, by = top + headH - h * 0.05, bb = h / 2 - lh * 0.6, hw = w * 0.92, hx = -hw / 2;
    const skin = sp.skin || col, body = sp.body === 2 ? c2 : sp.body || col;
    if (sp.tail) { c.save(); c.translate(-w * 0.3, bb - h * 0.06); c.rotate(-0.9 + Math.sin(t * 4) * 0.15); rr(c, -w * 0.05, -h * 0.24, w * 0.1, h * 0.26, w * 0.05); fs(c, skin, ol, lw); c.restore(); }
    if (sp.cape) { pg(c, [-w * 0.26, by + h * 0.02, -w * (0.5 + (moving ? 0.1 : 0) + Math.sin(t * 5) * 0.03), bb + h * 0.06, -w * 0.1, bb]); fs(c, c2, lit(c2, -0.6), lw); }
    for (const p of [[-1, step], [1, -step]]) { const lift = air ? lh * 0.3 : Math.max(0, p[1]) * lh * 0.55; rr(c, p[0] * w * 0.17 - w * 0.1 + (moving ? p[1] * w * 0.07 : 0), h / 2 - lh - lift, w * 0.2, lh, w * 0.07); fs(c, lit(body, -0.38), ol, lw); }
    rr(c, -w * 0.3, by, w * 0.6, bb - by, w * 0.12); fs(c, body, ol, lw);
    if (sp.belt) { rr(c, -w * 0.3, by + (bb - by) * 0.55, w * 0.6, h * 0.045, 0); fs(c, c2); }
    c.save(); c.translate(w * 0.02, by + h * 0.07); c.rotate(air ? -0.9 : step * 0.6); rr(c, -w * 0.08, 0, w * 0.16, h * 0.19, w * 0.07); fs(c, lit(body, -0.15), ol, lw); c.restore();
    if (sp.ears === 'cat') for (const sx of [-1, 1]) { pg(c, [sx * hw * 0.46, top + headH * 0.32, sx * hw * 0.38, top - h * 0.1, sx * hw * 0.08, top + headH * 0.1]); fs(c, skin, ol, lw); }
    if (sp.ears === 'round') for (const sx of [-1, 1]) { el(c, sx * hw * 0.36, top + h * 0.01, w * 0.16, w * 0.16); fs(c, sp.earCol || skin, ol, lw); }
    if (sp.ears === 'long') for (const sx of [-1, 1]) { c.save(); c.translate(sx * hw * 0.22, top + h * 0.02); c.rotate(sx * 0.16 + Math.sin(t * 3) * 0.04); rr(c, -w * 0.09, -h * 0.24, w * 0.18, h * 0.28, w * 0.09); fs(c, skin, ol, lw); rr(c, -w * 0.04, -h * 0.2, w * 0.08, h * 0.18, w * 0.04); fs(c, '#ffc2d4'); c.restore(); }
    if (sp.ears === 'ant') for (const sx of [-1, 1]) { line(c, sx * hw * 0.2, top + 4, sx * hw * 0.32, top - h * 0.1, ol, lw); el(c, sx * hw * 0.32, top - h * 0.11, w * 0.06, w * 0.06); fs(c, c2, ol, lw * 0.7); }
    rr(c, hx, top, hw, headH, w * (sp.square ? 0.14 : 0.3)); fs(c, skin, ol, lw);
    if (sp.patch) for (const ex of [-w * 0.08, w * 0.26]) { el(c, ex, top + headH * 0.47, w * 0.14, w * 0.16); fs(c, '#22242c'); }
    if (sp.mask) { rr(c, hx + hw * 0.05, top + headH * 0.26, hw * 0.9, headH * 0.36, w * 0.08); fs(c, sp.mask); }
    if (sp.glass) { rr(c, hx + hw * 0.12, top + headH * 0.16, hw * 0.8, headH * 0.62, w * 0.24); fs(c, c2, '#39404d', lw * 0.8); rr(c, hx + hw * 0.2, top + headH * 0.23, hw * 0.3, headH * 0.1, 8); fs(c, 'rgba(255,255,255,.55)'); }
    if (sp.muzzle) { el(c, w * 0.1, top + headH * 0.72, hw * 0.3, headH * 0.2); fs(c, '#fff6e8'); el(c, w * 0.2, top + headH * 0.66, w * 0.05, w * 0.04); fs(c, '#1b1d2a'); }
    if (sp.big) { for (const ex of [-w * 0.1, w * 0.24]) { el(c, ex, top + headH * 0.46, w * 0.13, w * 0.17); fs(c, '#10121a'); el(c, ex + w * 0.04, top + headH * 0.4, w * 0.04, w * 0.05); fs(c, '#ffffff'); } }
    else eyes(c, -w * 0.08, w * 0.26, top + headH * 0.47, w * (sp.patch ? 0.06 : 0.085), t, 1);
    if (sp.patchEye) { el(c, w * 0.26, top + headH * 0.47, w * 0.11, w * 0.12); fs(c, '#17181a'); line(c, hx + 4, top + headH * 0.3, hx + hw - 4, top + headH * 0.42, '#17181a', lw * 0.8); }
    if (sp.beard) { c.beginPath(); c.moveTo(hx + hw * 0.1, top + headH * 0.66); c.quadraticCurveTo(w * 0.06, top + headH * 1.5, hx + hw * 0.95, top + headH * 0.66); c.closePath(); fs(c, '#f4f1ea', '#8a8d93', lw * 0.7); }
    if (sp.whisk) for (const k of [-1, 1]) { line(c, w * 0.2, top + headH * 0.7, w * 0.5, top + headH * (0.7 + k * 0.08), ol, lw * 0.5); }
    if (sp.hat === 'wizard') { pg(c, [-hw * 0.62, top + h * 0.03, w * 0.04, top - h * 0.3 + Math.sin(t * 3) * 2, hw * 0.62, top + h * 0.03]); fs(c, col, ol, lw); rr(c, -hw * 0.62, top - h * 0.005, hw * 1.24, h * 0.045, 4); fs(c, c2, lit(c2, -0.55), lw * 0.7); starPath(c, w * 0.03, top - h * 0.12, w * 0.07, w * 0.03, 5, 0); fs(c, c2); }
    if (sp.hat === 'band') { rr(c, hx - 2, top + headH * 0.1, hw + 4, headH * 0.16, 4); fs(c, c2, lit(c2, -0.55), lw * 0.7); pg(c, [hx, top + headH * 0.14, hx - w * 0.3, top + headH * (0.1 + Math.sin(t * 6) * 0.05), hx - w * 0.26, top + headH * 0.3]); fs(c, c2, lit(c2, -0.55), lw * 0.7); }
    if (sp.hat === 'crown') { pg(c, [-hw * 0.36, top + h * 0.02, -hw * 0.4, top - h * 0.13, -hw * 0.18, top - h * 0.05, 0, top - h * 0.16, hw * 0.18, top - h * 0.05, hw * 0.4, top - h * 0.13, hw * 0.36, top + h * 0.02]); fs(c, c2, lit(c2, -0.55), lw); el(c, 0, top - h * 0.04, w * 0.05, w * 0.05); fs(c, '#e5372b'); }
    if (sp.hat === 'helmet') { c.beginPath(); c.moveTo(hx - 3, top + headH * 0.3); c.bezierCurveTo(hx, top - h * 0.16, hx + hw, top - h * 0.16, hx + hw + 3, top + headH * 0.3); c.closePath(); fs(c, c2, lit(c2, -0.55), lw); rr(c, w * 0.1, top - h * 0.03, w * 0.24, h * 0.07, 4); fs(c, '#fff3b0', '#3b4450', lw * 0.7); }
    if (sp.hat === 'pirate') { c.beginPath(); c.moveTo(hx - w * 0.12, top + headH * 0.16); c.quadraticCurveTo(0, top - h * 0.3, hx + hw + w * 0.12, top + headH * 0.16); c.closePath(); fs(c, '#22242c', '#0c0d10', lw); el(c, w * 0.04, top - h * 0.03, w * 0.07, w * 0.07); fs(c, '#f4f1ea'); }
    if (sp.x) sp.x(c, { w: w, h: h, top: top, headH: headH, hw: hw, hx: hx, by: by, bb: bb, lw: lw, ol: ol, col: col, c2: c2, skin: skin, t: t });
    c.restore();
  };
}
ART['hero-cat'] = hero2({ ears: 'cat', tail: 1, whisk: 1, muzzle: 1 });
ART['hero-panda'] = hero2({ ears: 'round', earCol: '#22242c', patch: 1, skin: '#f4f1ea', body: '#22242c' });
ART['hero-bunny'] = hero2({ ears: 'long', muzzle: 1 });
ART['hero-ninja'] = hero2({ hat: 'band', mask: '#f3d2b3' });
ART['hero-wizard'] = hero2({ hat: 'wizard', skin: '#f3d2b3', beard: 1, cape: 1 });
ART['hero-pirate'] = hero2({ hat: 'pirate', skin: '#f3d2b3', patchEye: 1, belt: 1 });
ART['hero-royal'] = hero2({ hat: 'crown', skin: '#f3d2b3', cape: 1, belt: 1 });
ART['hero-alien'] = hero2({ ears: 'ant', big: 1 });
ART['hero-miner'] = hero2({ hat: 'helmet', skin: '#f3d2b3', belt: 1 });
ART['hero-diver'] = hero2({ glass: 1, skin: '#f2f4f8', body: '#f2f4f8', belt: 1 });
ART['hero-car'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.62), lw = olw(w, h);
  for (const p of [[-0.3, -0.5], [0.16, -0.5], [-0.3, 0.36], [0.16, 0.36]]) { rr(c, p[0] * w, p[1] * h, w * 0.2, h * 0.14, 4); fs(c, '#20242c'); }
  rr(c, -w / 2, -h * 0.4, w, h * 0.8, h * 0.2); fs(c, col, ol, lw);
  rr(c, -w * 0.16, -h * 0.3, w * 0.34, h * 0.6, h * 0.1); fs(c, o.color2, ol, lw * 0.7);
  for (const y of [-0.3, 0.16]) { rr(c, w * 0.4, y * h, w * 0.07, h * 0.14, 3); fs(c, '#fff3b0'); rr(c, -w * 0.5, y * h, w * 0.05, h * 0.14, 2); fs(c, '#e5372b'); }
  rr(c, -w * 0.4, -h * 0.05, w * 0.2, h * 0.1, 2); fs(c, lit(col, 0.35));
};
ART['hero-sub'] = function (c, w, h, o, t, s) {
  const col = o.color, ol = lit(col, -0.62), lw = olw(w, h);
  c.save(); c.translate(-w * 0.46, 0); c.rotate(t * 18 * (s && (s.vx || s.vy) ? 1 : 0.3)); rr(c, -w * 0.02, -h * 0.26, w * 0.04, h * 0.52, 3); fs(c, '#c9d1d9', '#3b4450', lw * 0.6); c.restore();
  rr(c, -w * 0.12, -h * 0.5, w * 0.2, h * 0.3, 6); fs(c, lit(col, -0.15), ol, lw); line(c, w * 0.02, -h * 0.5, w * 0.02, -h * 0.66, ol, lw); line(c, w * 0.02, -h * 0.66, w * 0.14, -h * 0.66, ol, lw);
  el(c, 0, h * 0.06, w * 0.46, h * 0.34); fs(c, col, ol, lw);
  for (const x of [-0.16, 0.1]) { el(c, x * w, h * 0.04, w * 0.09, w * 0.09); fs(c, o.color2, ol, lw * 0.7); el(c, x * w - w * 0.02, h * 0.01, w * 0.03, w * 0.03); fs(c, 'rgba(255,255,255,.7)'); }
  el(c, w * 0.34, h * 0.08, w * 0.05, w * 0.05); fs(c, '#fff3b0');
};
ART['hero-ufo'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.62), lw = olw(w, h);
  c.beginPath(); c.arc(0, -h * 0.04, w * 0.24, Math.PI, 0); c.closePath(); fs(c, o.color2, ol, lw); el(c, -w * 0.07, -h * 0.2, w * 0.05, h * 0.05); fs(c, 'rgba(255,255,255,.6)');
  el(c, 0, h * 0.06, w / 2, h * 0.2); fs(c, col, ol, lw); el(c, 0, 0, w * 0.34, h * 0.08); fs(c, lit(col, 0.3));
  for (let i = 0; i < 5; i++) { el(c, (i - 2) * w * 0.19, h * 0.1, w * 0.04, w * 0.04); fs(c, Math.floor(t * 4 + i) % 5 === 0 ? '#ffffff' : '#ffd23f'); }
  el(c, 0, h * 0.3, w * 0.12, h * 0.06); fs(c, lit(col, -0.3), ol, lw * 0.7);
};

/* ---------- more enemies ---------- */
ART['en-turret'] = function (c, w, h, o, t, s) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h), ch = s && s.charge ? s.charge : 0;
  pg(c, [-w * 0.4, h / 2, -w * 0.26, h * 0.1, w * 0.26, h * 0.1, w * 0.4, h / 2]); fs(c, lit(col, -0.25), ol, lw);
  c.save(); c.translate(0, -h * 0.08); if (s && s.aimA != null) c.rotate(s.aimA);
  rr(c, 0, -h * 0.12, w * (0.52 - ch * 0.08), h * 0.24, 5); fs(c, '#8f98a3', '#3b4450', lw); rr(c, w * (0.44 - ch * 0.08), -h * 0.16, w * 0.1, h * 0.32, 4); fs(c, '#c9d1d9', '#3b4450', lw);
  c.restore();
  el(c, 0, -h * 0.08, w * 0.26, w * 0.26); fs(c, col, ol, lw); el(c, 0, -h * 0.08, w * 0.11, w * 0.11); fs(c, ch > 0 ? lit(o.color2, ch * 0.6) : lit(o.color2, -0.35), ol, lw * 0.6);
};
ART['en-frog'] = function (c, w, h, o, t, s) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h), up = s && s.vy ? clamp(-s.vy / 3000, -0.2, 0.25) : 0;
  c.save(); c.translate(0, h / 2); c.scale(1 - up * 0.5, 1 + up); c.translate(0, -h / 2);
  for (const sx of [-1, 1]) { el(c, sx * w * 0.36, h * 0.36, w * 0.16, h * 0.12); fs(c, lit(col, -0.2), ol, lw); }
  el(c, 0, h * 0.12, w * 0.42, h * 0.34); fs(c, col, ol, lw); el(c, 0, h * 0.24, w * 0.28, h * 0.16); fs(c, lit(col, 0.4));
  for (const sx of [-1, 1]) { el(c, sx * w * 0.2, -h * 0.26, w * 0.14, w * 0.14); fs(c, col, ol, lw); el(c, sx * w * 0.2 + w * 0.03, -h * 0.26, w * 0.07, w * 0.08); fs(c, '#ffffff'); el(c, sx * w * 0.2 + w * 0.05, -h * 0.26, w * 0.035, w * 0.045); fs(c, '#1b1d2a'); }
  c.beginPath(); c.arc(w * 0.04, h * 0.06, w * 0.16, 0.2, Math.PI - 0.2); fs(c, null, ol, lw * 0.7);
  c.restore();
};
ART['en-ram'] = function (c, w, h, o, t, s) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h), ch = s && s.charge ? 1 : 0, k = Math.sin(t * (ch ? 24 : 9));
  for (const x of [-0.26, -0.08, 0.1, 0.26]) line(c, x * w, h * 0.24, x * w + k * w * 0.04 * (x > 0 ? 1 : -1), h * 0.48, ol, lw * 1.4);
  rr(c, -w * 0.44, -h * 0.3, w * 0.74, h * 0.6, h * 0.22); fs(c, col, ol, lw);
  rr(c, w * 0.16, -h * 0.36, w * 0.32, h * 0.5, h * 0.14); fs(c, lit(col, -0.18), ol, lw);
  c.beginPath(); c.arc(w * 0.26, -h * 0.34, h * 0.2, Math.PI * 0.9, Math.PI * 2.3); fs(c, null, '#3b4450', lw * 2.4); fs(c, null, o.color2, lw * 1.2);
  el(c, w * 0.34, -h * 0.12, w * 0.05, w * 0.06); fs(c, ch ? '#ff4d4d' : '#ffffff'); el(c, w * 0.36, -h * 0.12, w * 0.025, w * 0.03); fs(c, '#1b1d2a');
  line(c, w * 0.26, -h * 0.24, w * 0.42, -h * 0.18, ol, lw * 0.8);
};
ART['en-fish'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h), wag = Math.sin(t * 9) * 0.3;
  c.save(); c.translate(-w * 0.28, 0); c.rotate(wag); pg(c, [0, 0, -w * 0.22, -h * 0.36, -w * 0.22, h * 0.36]); fs(c, lit(col, -0.2), ol, lw); c.restore();
  pg(c, [-w * 0.06, -h * 0.3, w * 0.06, -h * 0.5, w * 0.16, -h * 0.28]); fs(c, lit(col, -0.2), ol, lw);
  el(c, w * 0.06, 0, w * 0.38, h * 0.36); fs(c, col, ol, lw);
  el(c, w * 0.22, -h * 0.08, w * 0.07, w * 0.07); fs(c, '#ffffff'); el(c, w * 0.24, -h * 0.08, w * 0.035, w * 0.035); fs(c, '#1b1d2a'); line(c, w * 0.12, -h * 0.22, w * 0.3, -h * 0.16, ol, lw * 0.8);
  pg(c, [w * 0.2, h * 0.1, w * 0.42, h * 0.06, w * 0.4, h * 0.14, w * 0.34, h * 0.08, w * 0.3, h * 0.18, w * 0.26, h * 0.1]); fs(c, '#ffffff', ol, lw * 0.5);
};
ART['en-bee'] = function (c, w, h, o, t) {
  const col = o.color, ol = '#3b2a10', lw = olw(w, h), f = Math.sin(t * 40) * 0.5;
  for (const sx of [-1, 1]) { c.save(); c.translate(sx * w * 0.06, -h * 0.2); c.rotate(sx * (0.5 + f * 0.4)); el(c, 0, -h * 0.2, w * 0.14, h * 0.26); fs(c, 'rgba(230,240,255,.8)', ol, lw * 0.5); c.restore(); }
  pg(c, [-w * 0.38, 0, -w * 0.52, -h * 0.03, -w * 0.38, h * 0.08]); fs(c, ol);
  c.save(); el(c, 0, h * 0.04, w * 0.4, h * 0.3); fs(c, col, ol, lw); c.clip(); c.fillStyle = '#2b2118'; for (const x of [-0.22, 0, 0.2]) c.fillRect(x * w - w * 0.05, -h, w * 0.1, h * 2); c.restore();
  el(c, 0, h * 0.04, w * 0.4, h * 0.3); fs(c, null, ol, lw);
  eyes(c, w * 0.2, w * 0.33, -h * 0.02, w * 0.055, t, 1);
};
ART['en-snail'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h), sl = Math.sin(t * 3) * w * 0.02;
  rr(c, -w * 0.46, h * 0.22, w * 0.92 + sl, h * 0.28, h * 0.14); fs(c, o.color2, lit(o.color2, -0.5), lw);
  for (const x of [0.26, 0.4]) { line(c, x * w + sl, h * 0.24, x * w + w * 0.04 + sl, -h * 0.1, lit(o.color2, -0.5), lw); el(c, x * w + w * 0.04 + sl, -h * 0.14, w * 0.045, w * 0.045); fs(c, '#ffffff', '#1b1d2a', lw * 0.6); }
  el(c, -w * 0.08, -h * 0.04, w * 0.34, h * 0.42); fs(c, col, ol, lw);
  c.beginPath(); for (let a = 0; a < 9; a += 0.3) { const r = w * 0.03 * a; c[a ? 'lineTo' : 'moveTo'](-w * 0.08 + Math.cos(a) * r, -h * 0.04 + Math.sin(a) * r * 1.2); } fs(c, null, ol, lw * 0.8);
};
ART['en-golem'] = function (c, w, h, o, t, s) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h), k = Math.sin(t * 4) * h * 0.012;
  for (const sx of [-1, 1]) { rr(c, sx * w * 0.5 - (sx > 0 ? w * 0.2 : 0), -h * 0.1 + k * sx, w * 0.2, h * 0.42, 8); fs(c, lit(col, -0.15), ol, lw); rr(c, sx * w * 0.2 - w * 0.12, h * 0.3, w * 0.24, h * 0.2, 6); fs(c, lit(col, -0.25), ol, lw); }
  rr(c, -w * 0.34, -h * 0.2, w * 0.68, h * 0.56, 12); fs(c, col, ol, lw);
  rr(c, -w * 0.26, -h * 0.5 + k, w * 0.52, h * 0.34, 10); fs(c, lit(col, 0.08), ol, lw);
  for (const x of [-0.1, 0.12]) { rr(c, x * w - w * 0.05, -h * 0.38 + k, w * 0.1, h * 0.07, 3); fs(c, o.color2); }
  line(c, -w * 0.16, h * 0.02, -w * 0.02, h * 0.16, ol, lw * 0.7); line(c, w * 0.2, -h * 0.1, w * 0.1, h * 0.06, ol, lw * 0.7);
  pg(c, [-w * 0.3, -h * 0.2, -w * 0.18, -h * 0.3, -w * 0.06, -h * 0.2]); fs(c, '#5fc45a');
};
ART['en-spider'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h), k = Math.sin(t * 7) * 0.12;
  line(c, 0, -h * 0.2, 0, -h * 1.6, 'rgba(240,240,255,.6)', lw * 0.5);
  for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) { const a = -0.5 + i * 0.36 + k * (i % 2 ? 1 : -1); c.beginPath(); c.moveTo(sx * w * 0.14, 0); c.lineTo(sx * w * (0.34 + Math.cos(a) * 0.08), -h * 0.16 + Math.sin(a) * h * 0.2); c.lineTo(sx * w * 0.5, h * (0.1 + i * 0.12)); fs(c, null, ol, lw * 0.9); }
  el(c, 0, 0, w * 0.26, h * 0.3); fs(c, col, ol, lw); el(c, 0, h * 0.2, w * 0.16, h * 0.16); fs(c, lit(col, -0.15), ol, lw);
  for (const x of [-0.1, 0.1]) { el(c, x * w, h * 0.18, w * 0.05, w * 0.06); fs(c, o.color2); }
};
ART['en-jelly'] = function (c, w, h, o, t) {
  const col = o.color, pul = Math.sin(t * 3) * 0.06;
  c.save(); c.globalAlpha *= 0.85; c.scale(1 + pul, 1 - pul);
  for (let i = 0; i < 5; i++) { const x = (i - 2) * w * 0.16; c.beginPath(); c.moveTo(x, 0); c.quadraticCurveTo(x + Math.sin(t * 4 + i) * w * 0.1, h * 0.25, x + Math.sin(t * 3 + i) * w * 0.06, h * 0.5); fs(c, null, lit(col, -0.2), olw(w, h) * 1.2); }
  c.beginPath(); c.moveTo(-w / 2, 0); c.bezierCurveTo(-w / 2, -h * 0.66, w / 2, -h * 0.66, w / 2, 0); c.closePath(); fs(c, col, lit(col, -0.5), olw(w, h));
  el(c, -w * 0.16, -h * 0.28, w * 0.1, h * 0.07); fs(c, lit(col, 0.5)); eyes(c, -w * 0.1, w * 0.12, -h * 0.14, w * 0.06, t, 0);
  c.restore();
};
ART['en-bird'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h), f = Math.sin(t * 12);
  pg(c, [-w * 0.3, 0, -w * 0.52, -h * 0.14, -w * 0.5, h * 0.12]); fs(c, lit(col, -0.2), ol, lw);
  el(c, 0, 0, w * 0.34, h * 0.3); fs(c, col, ol, lw);
  pg(c, [-w * 0.14, -h * 0.06, w * 0.02, -h * (0.1 + f * 0.42), w * 0.14, -h * 0.04]); fs(c, lit(col, -0.2), ol, lw);
  pg(c, [w * 0.3, -h * 0.04, w * 0.52, h * 0.04, w * 0.3, h * 0.12]); fs(c, o.color2, lit(o.color2, -0.5), lw * 0.7);
  el(c, w * 0.18, -h * 0.08, w * 0.06, w * 0.06); fs(c, '#ffffff'); el(c, w * 0.2, -h * 0.08, w * 0.03, w * 0.03); fs(c, '#1b1d2a'); line(c, w * 0.08, -h * 0.2, w * 0.26, -h * 0.15, ol, lw * 0.7);
};
ART['en-wisp'] = function (c, w, h, o, t) {
  const col = o.color, r = Math.min(w, h) / 2;
  for (let i = 3; i >= 0; i--) { el(c, Math.sin(t * 5 + i) * r * 0.1, -i * r * 0.22 + Math.cos(t * 6 + i) * r * 0.06, r * (0.7 - i * 0.14), r * (0.74 - i * 0.14)); fs(c, i ? alpha(col, 0.5) : col); }
  el(c, 0, 0, r * 0.4, r * 0.44); fs(c, '#ffffff'); for (const x of [-0.16, 0.16]) { el(c, x * r, -r * 0.04, r * 0.08, r * 0.12); fs(c, '#1b1d2a'); }
};
ART['en-guard'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h), k = Math.sin(t * 8);
  for (const sx of [-1, 1]) { rr(c, sx * w * 0.16 - w * 0.09, h * 0.3 + Math.max(0, k * sx) * -h * 0.05, w * 0.18, h * 0.2, 5); fs(c, lit(col, -0.3), ol, lw); }
  rr(c, -w * 0.32, -h * 0.12, w * 0.64, h * 0.46, 10); fs(c, col, ol, lw); rr(c, -w * 0.2, 0, w * 0.4, h * 0.1, 3); fs(c, lit(col, -0.35));
  rr(c, -w * 0.28, -h * 0.5, w * 0.56, h * 0.4, 10); fs(c, lit(col, 0.12), ol, lw); rr(c, -w * 0.2, -h * 0.4, w * 0.44, h * 0.16, 5); fs(c, '#1b1d2a'); rr(c, -w * 0.14 + (k + 1) * w * 0.12, -h * 0.36, w * 0.1, h * 0.08, 3); fs(c, o.color2);
  rr(c, w * 0.3, -h * 0.3, w * 0.08, h * 0.6, 3); fs(c, '#c9d1d9', '#3b4450', lw * 0.7);
};

/* ---------- more ground ---------- */
ART['t-ice'] = terrain(function (c, w, h, o) {
  c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(0, 0, w, Math.min(12, h));
  c.strokeStyle = 'rgba(255,255,255,.5)'; c.lineWidth = 6; c.lineCap = 'round';
  for (let j = 0; j * 60 < h; j++) for (let i = 0; i * 120 < w; i++) { const r = hash(i, j), x = i * 120 + r * 70, y = j * 60 + 34; c.beginPath(); c.moveTo(x, y + 12); c.lineTo(x + 26, y - 14); c.stroke(); if (r > 0.5) { c.beginPath(); c.moveTo(x + 22, y + 12); c.lineTo(x + 36, y - 2); c.stroke(); } }
  c.fillStyle = alpha(o.color2, 0.25); c.fillRect(0, h - 10, w, 10);
});
ART['t-rock'] = terrain(function (c, w, h, o) {
  for (let j = 0; j * 80 < h; j++) for (let i = 0; i * 100 < w + 100; i++) { const r = hash(i, j), x = i * 100 - (j % 2 ? 50 : 0), y = j * 80; pg(c, [x + 8, y + 70, x + 20 + r * 20, y + 10, x + 70, y + 6 + r * 10, x + 92, y + 60]); c.fillStyle = lit(o.color, r > 0.5 ? 0.12 : -0.16); c.fill(); }
  c.fillStyle = lit(o.color, 0.25); c.fillRect(0, 0, w, 6);
});
ART['t-lavarock'] = terrain(function (c, w, h, o, t) {
  c.strokeStyle = alpha(o.color2, 0.65 + Math.sin(t * 2) * 0.25); c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round';
  for (let j = 0; j * 120 < h; j++) for (let i = 0; i * 120 < w; i++) { const x = i * 120, y = j * 120, r = hash(i, j); c.beginPath(); c.moveTo(x + 10, y + 30 + r * 40); c.lineTo(x + 50, y + 50 + r * 20); c.lineTo(x + 70 + r * 20, y + 20); c.moveTo(x + 50, y + 50 + r * 20); c.lineTo(x + 60, y + 110); c.stroke(); }
  c.fillStyle = lit(o.color, 0.2); c.fillRect(0, 0, w, 6);
});
ART['t-tech'] = terrain(function (c, w, h, o, t) {
  const d = lit(o.color, -0.3);
  for (let j = 0; j * 120 < h; j++) for (let i = 0; i * 120 < w; i++) { const x = i * 120, y = j * 120, r = hash(i, j); c.strokeStyle = d; c.lineWidth = 5; c.strokeRect(x + 2.5, y + 2.5, 120, 120); c.fillStyle = lit(o.color, 0.14); c.fillRect(x + 12, y + 12, 96, 30); c.fillStyle = Math.floor(t * 2 + r * 9) % 3 ? o.color2 : lit(o.color2, 0.5); c.fillRect(x + 18, y + 20, 30 + r * 40, 12); c.fillStyle = d; c.fillRect(x + 12, y + 60, 96, 8); c.fillRect(x + 12, y + 80, 60, 8); }
});
ART['t-candy'] = terrain(function (c, w, h, o) {
  const cols = ['#ffffff', '#ffd23f', '#35c3e8', '#57c27a'];
  for (let j = 0; j * 60 < h; j++) for (let i = 0; i * 60 < w; i++) { const r = hash(i, j); if (r > 0.35) { c.save(); c.translate(i * 60 + r * 40, j * 60 + 30 + hash(j, i) * 20); c.rotate(r * 6); rr(c, -9, -3, 18, 7, 3); c.fillStyle = cols[Math.floor(r * 97) % 4]; c.fill(); c.restore(); } }
  const gh = Math.min(h, 46); c.beginPath(); c.moveTo(0, 0); c.lineTo(w, 0); c.lineTo(w, gh * 0.5);
  for (let x = w; x > 0; x -= 60) c.quadraticCurveTo(x - 30, gh * (1.1 + hash(x, 8) * 0.7), x - 60, gh * 0.5);
  c.closePath(); c.fillStyle = o.color2; c.fill(); c.fillStyle = 'rgba(255,255,255,.6)'; c.fillRect(0, 4, w, 6);
});
ART['t-leaf'] = terrain(function (c, w, h, o) {
  const d = lit(o.color, -0.28);
  c.strokeStyle = d; c.lineWidth = 5; c.beginPath(); for (let j = 0; j * 60 <= h; j++) { c.moveTo(0, j * 60); c.lineTo(w, j * 60); for (let x = (j % 2 ? 60 : 0); x < w; x += 120) { c.moveTo(x, j * 60); c.lineTo(x, j * 60 + 60); } } c.stroke();
  for (let i = 0; i * 40 < w; i++) { const r = hash(i, 6), x = i * 40; el(c, x + 20, 10 + r * 8, 26, 16 + r * 12); c.fillStyle = r > 0.5 ? o.color2 : lit(o.color2, -0.18); c.fill(); if (r > 0.6 && h > 80) { c.strokeStyle = lit(o.color2, -0.25); c.lineWidth = 6; c.beginPath(); c.moveTo(x + 20, 20); c.quadraticCurveTo(x + 30, 50, x + 18, 40 + r * 50); c.stroke(); } }
});
ART['t-belt'] = terrain(function (c, w, h, o, t) {
  const dir = o.p && o.p.surface === 'beltL' ? -1 : 1, off = ((t * 220 * dir) % 80 + 80) % 80;
  c.fillStyle = lit(o.color, 0.16); c.fillRect(0, 0, w, Math.min(h, 34));
  c.strokeStyle = o.color2; c.lineWidth = 7; c.lineJoin = 'miter'; c.beginPath();
  for (let x = -80 + off; x < w + 80; x += 80) { c.moveTo(x - dir * 10, 6); c.lineTo(x + dir * 8, 17); c.lineTo(x - dir * 10, 28); }
  c.stroke();
  for (let x = 30; x < w; x += 90) { el(c, x, Math.min(h - 24, 70), 18, 18); c.fillStyle = lit(o.color, -0.35); c.fill(); c.save(); c.translate(x, Math.min(h - 24, 70)); c.rotate(t * 5 * dir); c.fillStyle = lit(o.color, 0.3); c.fillRect(-3, -14, 6, 28); c.restore(); }
});
ART['t-crumble'] = terrain(function (c, w, h, o) {
  c.strokeStyle = lit(o.color, -0.4); c.lineWidth = 5; c.lineJoin = 'round';
  for (let i = 0; i * 120 < w; i++) { const x = i * 120, r = hash(i, 2); c.beginPath(); c.moveTo(x + 20 + r * 30, 0); c.lineTo(x + 50, h * 0.4); c.lineTo(x + 34 + r * 20, h * 0.7); c.lineTo(x + 60, h); c.moveTo(x + 50, h * 0.4); c.lineTo(x + 96, h * 0.55); c.stroke(); c.fillStyle = lit(o.color, -0.4); c.fillRect(x + 90 + r * 10, h - 14, 14, 14); }
  c.fillStyle = lit(o.color, 0.25); c.fillRect(0, 0, w, 7);
});
ART['t-break'] = terrain(function (c, w, h, o) {
  const nx = Math.max(1, Math.round(w / 120)), ny = Math.max(1, Math.round(h / 120)), cw = w / nx, ch = h / ny;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = i * cw, y = j * ch; c.strokeStyle = o.color2; c.lineWidth = 6; c.strokeRect(x + 3, y + 3, cw - 6, ch - 6); c.beginPath(); c.moveTo(x + 3, y + ch / 2); c.lineTo(x + cw - 3, y + ch / 2); c.moveTo(x + cw / 2, y + 3); c.lineTo(x + cw / 2, y + ch / 2); c.moveTo(x + cw / 4, y + ch / 2); c.lineTo(x + cw / 4, y + ch - 3); c.moveTo(x + cw * 0.75, y + ch / 2); c.lineTo(x + cw * 0.75, y + ch - 3); c.stroke(); c.strokeStyle = lit(o.color, -0.5); c.lineWidth = 4; c.beginPath(); c.moveTo(x + cw * 0.6, y + 8); c.lineTo(x + cw * 0.5, y + ch * 0.35); c.lineTo(x + cw * 0.64, y + ch * 0.6); c.stroke(); }
});
ART['t-bonus'] = terrain(function (c, w, h, o, t) {
  const nx = Math.max(1, Math.round(w / 120)), ny = Math.max(1, Math.round(h / 120)), cw = w / nx, ch = h / ny;
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const x = i * cw, y = j * ch; c.strokeStyle = lit(o.color, -0.35); c.lineWidth = 6; c.strokeRect(x + 3, y + 3, cw - 6, ch - 6); c.fillStyle = lit(o.color, 0.35); c.fillRect(x + 10, y + 10, cw - 20, 7); for (const p of [[14, 14], [cw - 14, 14], [14, ch - 14], [cw - 14, ch - 14]]) { el(c, x + p[0], y + p[1], 5, 5); c.fillStyle = lit(o.color, -0.4); c.fill(); } const k = 1 + Math.sin(t * 4 + i) * 0.06; starPath(c, x + cw / 2, y + ch / 2 + 2, cw * 0.26 * k, cw * 0.12 * k, 5, 0); c.fillStyle = o.color2; c.fill(); c.strokeStyle = lit(o.color, -0.45); c.lineWidth = 4; c.stroke(); }
});
ART['t-girder'] = function (c, w, h, o) {
  const ol = lit(o.color, -0.6); rr(c, -w / 2, -h / 2, w, h, 3); fs(c, o.color, ol, 5);
  c.save(); rr(c, -w / 2, -h / 2, w, h, 3); c.clip(); c.strokeStyle = lit(o.color, -0.35); c.lineWidth = 6; c.beginPath();
  for (let x = -w / 2; x < w / 2; x += h * 1.6) { c.moveTo(x, h / 2); c.lineTo(x + h * 0.8, -h / 2); c.lineTo(x + h * 1.6, h / 2); } c.stroke();
  c.fillStyle = lit(o.color, 0.3); c.fillRect(-w / 2, -h / 2, w, 6); c.fillStyle = o.color2; c.fillRect(-w / 2, h / 2 - 7, w, 7); c.restore();
};
ART['t-mud'] = terrain(function (c, w, h, o, t) {
  c.fillStyle = lit(o.color, -0.2); c.beginPath(); c.moveTo(0, 0); for (let x = 0; x <= w; x += 30) c.lineTo(x, 12 + Math.sin(x * 0.05 + t) * 5); c.lineTo(w, 0); c.closePath(); c.fill();
  for (let i = 0; i * 90 < w; i++) { const k = (t * 0.4 + hash(i, 3)) % 1; el(c, i * 90 + 30 + hash(i, 4) * 40, 26 + hash(i, 5) * Math.max(0, h - 50), 10 * (1 - k) + 4, 7 * (1 - k) + 3); c.fillStyle = o.color2; c.fill(); }
});
ART['t-cobble'] = terrain(function (c, w, h, o) {
  for (let j = 0; j * 44 < h; j++) for (let i = 0; i * 60 < w + 60; i++) { const r = hash(i, j), x = i * 60 - (j % 2 ? 30 : 0), y = j * 44; rr(c, x + 4, y + 4, 52, 36, 14); c.fillStyle = lit(o.color, (r - 0.5) * 0.36); c.fill(); }
});
ART['t-marble'] = terrain(function (c, w, h, o) {
  c.strokeStyle = alpha(o.color2, 0.55); c.lineWidth = 4;
  for (let i = 0; i * 110 < w + 110; i++) { const r = hash(i, 1); c.beginPath(); c.moveTo(i * 110 - 40, 0); c.bezierCurveTo(i * 110 + r * 60, h * 0.3, i * 110 - 60 + r * 40, h * 0.6, i * 110 + 20, h); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,.5)'; c.fillRect(0, 0, w, 8); c.fillStyle = 'rgba(0,0,0,.12)'; for (let x = 120; x < w; x += 120) c.fillRect(x - 2, 0, 4, h);
});
ART['t-glass'] = function (c, w, h, o) {
  c.save(); c.globalAlpha *= 0.5; rr(c, -w / 2, -h / 2, w, h, 6); fs(c, o.color); c.restore();
  rr(c, -w / 2, -h / 2, w, h, 6); fs(c, null, lit(o.color, -0.35), 5);
  c.save(); rr(c, -w / 2, -h / 2, w, h, 6); c.clip(); c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 9; for (let x = -w / 2 + 30; x < w / 2; x += 150) { c.beginPath(); c.moveTo(x, h / 2); c.lineTo(x + h * 0.7, -h / 2); c.stroke(); } c.restore();
};
ART['t-moon'] = terrain(function (c, w, h, o) {
  for (let j = 0; j * 100 < h; j++) for (let i = 0; i * 130 < w; i++) { const r = hash(i, j), x = i * 130 + 30 + r * 50, y = j * 100 + 40 + hash(j, i) * 30, k = 12 + r * 18; el(c, x, y, k, k * 0.7); c.fillStyle = lit(o.color, -0.25); c.fill(); el(c, x + 2, y + 3, k * 0.8, k * 0.5); c.fillStyle = lit(o.color, -0.08); c.fill(); }
  c.fillStyle = lit(o.color, 0.3); c.fillRect(0, 0, w, 7);
});
ART['t-checker'] = terrain(function (c, w, h, o) {
  c.fillStyle = o.color2; for (let j = 0; j * 60 < h; j++) for (let i = 0; i * 60 < w; i++) if ((i + j) % 2) c.fillRect(i * 60, j * 60, 60, 60);
});
ART['t-gold'] = terrain(function (c, w, h, o, t) {
  for (let j = 0; j * 60 < h; j++) for (let i = 0; i * 120 < w + 120; i++) { const x = i * 120 - (j % 2 ? 60 : 0), y = j * 60; pg(c, [x + 10, y + 54, x + 22, y + 8, x + 98, y + 8, x + 110, y + 54]); c.fillStyle = lit(o.color, 0.12); c.fill(); c.fillStyle = lit(o.color, 0.45); c.fillRect(x + 26, y + 12, 68, 6); }
  const g = ((t * 0.4) % 1) * (w + 200) - 100; c.fillStyle = 'rgba(255,255,255,.35)'; pg(c, [g, 0, g + 40, 0, g + 10, h, g - 30, h]); c.fill();
});
ART['t-pipe'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6), horiz = w >= h, g = horiz ? c.createLinearGradient(0, -h / 2, 0, h / 2) : c.createLinearGradient(-w / 2, 0, w / 2, 0);
  g.addColorStop(0, lit(col, 0.35)); g.addColorStop(0.4, col); g.addColorStop(1, lit(col, -0.35));
  rr(c, -w / 2, -h / 2, w, h, 6); fs(c, g, ol, 6);
  const cap = Math.min(horiz ? w : h, 40);
  if (horiz) { for (const sx of [-1, 1]) { rr(c, sx > 0 ? w / 2 - cap : -w / 2, -h / 2 - 8, cap, h + 16, 5); fs(c, g, ol, 6); } }
  else { for (const sy of [-1, 1]) { rr(c, -w / 2 - 8, sy > 0 ? h / 2 - cap : -h / 2, w + 16, cap, 5); fs(c, g, ol, 6); } }
};
ART['t-roof'] = terrain(function (c, w, h, o) {
  for (let j = 0; j * 40 < h; j++) for (let i = 0; i * 60 < w + 60; i++) { const x = i * 60 - (j % 2 ? 30 : 0), y = j * 40; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 60, y); c.lineTo(x + 60, y + 24); c.arc(x + 30, y + 24, 30, 0, Math.PI); c.closePath(); c.fillStyle = lit(o.color, hash(i, j) > 0.5 ? 0.1 : -0.1); c.fill(); c.strokeStyle = lit(o.color, -0.4); c.lineWidth = 3; c.stroke(); }
});
ART['t-mesh'] = function (c, w, h, o) {
  rr(c, -w / 2, -h / 2, w, h, 3); fs(c, alpha(o.color, 0.35), lit(o.color, -0.5), 5);
  c.save(); rr(c, -w / 2, -h / 2, w, h, 3); c.clip(); c.strokeStyle = o.color; c.lineWidth = 4; c.beginPath(); for (let x = -w / 2 - h; x < w / 2 + h; x += 30) { c.moveTo(x, h / 2); c.lineTo(x + h, -h / 2); c.moveTo(x, -h / 2); c.lineTo(x + h, h / 2); } c.stroke(); c.restore();
  rr(c, -w / 2, -h / 2, w, 8, 2); fs(c, o.color2);
};
ART['t-log'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6); rr(c, -w / 2, -h / 2, w, h, h / 2); fs(c, col, ol, 5);
  c.strokeStyle = lit(col, -0.3); c.lineWidth = 4; for (let x = -w / 2 + 50; x < w / 2 - 40; x += 90) { c.beginPath(); c.moveTo(x, -h * 0.2); c.quadraticCurveTo(x + 20, -h * 0.34, x + 44, -h * 0.18); c.stroke(); }
  el(c, w / 2 - h * 0.36, 0, h * 0.3, h * 0.42); fs(c, o.color2, ol, 5); el(c, w / 2 - h * 0.36, 0, h * 0.13, h * 0.2); fs(c, null, lit(o.color2, -0.3), 4);
};
ART['t-lily'] = function (c, w, h, o, t) {
  const col = o.color, y = Math.sin(t * 2 + w) * 3; c.save(); c.translate(0, y);
  c.beginPath(); c.ellipse(0, 0, w / 2, h / 2, 0, 0.25, TAU - 0.25); c.lineTo(0, 0); c.closePath(); fs(c, col, lit(col, -0.5), 5);
  el(c, -w * 0.12, -h * 0.12, w * 0.2, h * 0.12); fs(c, lit(col, 0.25));
  el(c, w * 0.2, -h * 0.5, h * 0.36, h * 0.36); fs(c, o.color2, lit(o.color2, -0.4), 4); c.restore();
};
ART['t-shroom'] = function (c, w, h, o, t, s) {
  const col = o.color, ol = lit(col, -0.6), sq = s && s.squash ? 1 - s.squash * 0.3 : 1;
  rr(c, -w * 0.14, -h * 0.1, w * 0.28, h * 0.6, w * 0.08); fs(c, o.color2, lit(o.color2, -0.5), 5);
  c.save(); c.translate(0, h * 0.06); c.scale(1, sq); c.beginPath(); c.moveTo(-w / 2, 0); c.bezierCurveTo(-w / 2, -h * 0.76, w / 2, -h * 0.76, w / 2, 0); c.closePath(); fs(c, col, ol, 6);
  for (const p of [[-0.26, -0.2, 0.08], [0.06, -0.36, 0.1], [0.3, -0.14, 0.06]]) { el(c, p[0] * w, p[1] * h, p[2] * w, p[2] * w * 0.8); fs(c, '#ffffff'); } c.restore();
};
ART['t-jelly'] = function (c, w, h, o, t, s) {
  const col = o.color, sq = Math.sin(t * 4) * 0.02 + (s && s.squash ? -s.squash * 0.18 : 0);
  c.save(); c.translate(0, h / 2); c.scale(1 - sq, 1 + sq); c.translate(0, -h / 2); c.globalAlpha *= 0.86;
  rr(c, -w / 2, -h / 2, w, h, Math.min(w, h) * 0.22); fs(c, col, lit(col, -0.5), 6);
  rr(c, -w / 2 + 14, -h / 2 + 12, w * 0.5, Math.min(18, h * 0.2), 9); fs(c, 'rgba(255,255,255,.6)'); c.restore();
};

/* ---------- more pick-ups, and power-ups ---------- */
ART['it-medal'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.55), lw = olw(w, h), r = Math.min(w, h) * 0.34;
  pg(c, [-r * 0.7, -h / 2, -r * 0.1, -h / 2, r * 0.3, -h * 0.05, -r * 0.3, -h * 0.05]); fs(c, o.color2, lit(o.color2, -0.5), lw * 0.7);
  pg(c, [r * 0.7, -h / 2, r * 0.1, -h / 2, -r * 0.3, -h * 0.05, r * 0.3, -h * 0.05]); fs(c, lit(o.color2, -0.2), lit(o.color2, -0.5), lw * 0.7);
  c.save(); c.translate(0, h * 0.14); c.scale(Math.abs(Math.cos(t * 2)) * 0.5 + 0.5, 1); el(c, 0, 0, r, r); fs(c, col, ol, lw); starPath(c, 0, 0, r * 0.6, r * 0.28, 5, 0); fs(c, lit(col, 0.45)); c.restore();
};
ART['it-ruby'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h); c.save(); c.translate(0, Math.sin(t * 3) * h * 0.04);
  pg(c, [-w * 0.3, -h / 2, w * 0.3, -h / 2, w / 2, 0, w * 0.3, h / 2, -w * 0.3, h / 2, -w / 2, 0]); fs(c, col, ol, lw);
  pg(c, [-w * 0.18, -h * 0.3, w * 0.18, -h * 0.3, w * 0.3, 0, w * 0.18, h * 0.3, -w * 0.18, h * 0.3, -w * 0.3, 0]); fs(c, lit(col, 0.25)); pg(c, [-w * 0.18, -h * 0.3, w * 0.18, -h * 0.3, 0, 0]); fs(c, lit(col, 0.5)); c.restore();
};
ART['it-pearl'] = function (c, w, h, o, t) {
  const r = Math.min(w, h) * 0.3;
  for (const k of [-1, 1]) { c.beginPath(); c.arc(0, h * 0.1, w * 0.48, k > 0 ? 0.1 : Math.PI + 0.1, k > 0 ? Math.PI - 0.1 : -0.1); c.closePath(); fs(c, k > 0 ? o.color2 : lit(o.color2, 0.2), lit(o.color2, -0.5), olw(w, h)); }
  el(c, 0, h * 0.02 + Math.sin(t * 3) * 2, r, r); fs(c, o.color, lit(o.color, -0.3), 4); el(c, -r * 0.3, -r * 0.3, r * 0.3, r * 0.24); fs(c, '#ffffff');
};
ART['it-crown'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.55), lw = olw(w, h); c.save(); c.translate(0, Math.sin(t * 3) * h * 0.04);
  pg(c, [-w * 0.44, h * 0.36, -w / 2, -h * 0.3, -w * 0.22, 0, 0, -h * 0.46, w * 0.22, 0, w / 2, -h * 0.3, w * 0.44, h * 0.36]); fs(c, col, ol, lw);
  rr(c, -w * 0.44, h * 0.2, w * 0.88, h * 0.18, 3); fs(c, lit(col, 0.25), ol, lw * 0.7);
  for (const p of [[-0.5, -0.3], [0, -0.46], [0.5, -0.3]]) { el(c, p[0] * w, p[1] * h, w * 0.07, w * 0.07); fs(c, o.color2, lit(o.color2, -0.5), lw * 0.6); } c.restore();
};
ART['it-cherry'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.55), lw = olw(w, h);
  c.beginPath(); c.moveTo(-w * 0.2, h * 0.1); c.quadraticCurveTo(-w * 0.1, -h * 0.3, w * 0.16, -h * 0.44); c.quadraticCurveTo(w * 0.24, -h * 0.1, w * 0.22, h * 0.16); fs(c, null, o.color2, lw * 0.9);
  el(c, w * 0.26, -h * 0.4, w * 0.16, h * 0.08); fs(c, o.color2);
  for (const p of [[-0.2, 0.22], [0.22, 0.26]]) { el(c, p[0] * w, p[1] * h, w * 0.24, w * 0.24); fs(c, col, ol, lw); el(c, p[0] * w - w * 0.08, p[1] * h - w * 0.08, w * 0.06, w * 0.05); fs(c, lit(col, 0.6)); }
};
ART['it-battery'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h);
  rr(c, -w * 0.16, -h / 2, w * 0.32, h * 0.12, 3); fs(c, '#c9d1d9', '#3b4450', lw * 0.7); rr(c, -w * 0.34, -h * 0.4, w * 0.68, h * 0.9, 8); fs(c, '#2b2f36', '#0f1114', lw);
  rr(c, -w * 0.24, -h * 0.3 + h * 0.7 * (1 - (0.6 + Math.sin(t * 3) * 0.3)), w * 0.48, h * 0.7 * (0.6 + Math.sin(t * 3) * 0.3), 4); fs(c, col);
  pg(c, [w * 0.06, -h * 0.2, -w * 0.12, h * 0.08, 0, h * 0.08, -w * 0.06, h * 0.34, w * 0.14, 0, w * 0.02, 0]); fs(c, o.color2, ol, lw * 0.5);
};
function powerup(icon) {
  return function (c, w, h, o, t) {
    const col = o.color, r = Math.min(w, h) / 2, y = Math.sin(t * 3) * r * 0.08;
    c.save(); c.translate(0, y);
    el(c, 0, 0, r, r); fs(c, alpha(col, 0.28)); el(c, 0, 0, r * 0.86, r * 0.86); fs(c, '#17181a', col, r * 0.1);
    c.save(); c.rotate(t * 1.2); for (let i = 0; i < 4; i++) { c.rotate(TAU / 4); el(c, r * 0.94, 0, r * 0.07, r * 0.07); fs(c, col); } c.restore();
    icon(c, r * 0.58, o, t); c.restore();
  };
}
ART['pu-shield'] = powerup(function (c, r, o) { c.beginPath(); c.moveTo(-r, -r * 0.8); c.lineTo(r, -r * 0.8); c.lineTo(r, 0); c.quadraticCurveTo(r * 0.9, r * 0.8, 0, r * 1.1); c.quadraticCurveTo(-r * 0.9, r * 0.8, -r, 0); c.closePath(); fs(c, o.color, '#ffffff', r * 0.14); rr(c, -r * 0.14, -r * 0.5, r * 0.28, r * 1.2, 2); fs(c, '#ffffff'); rr(c, -r * 0.6, -r * 0.2, r * 1.2, r * 0.28, 2); fs(c, '#ffffff'); });
ART['pu-boots'] = powerup(function (c, r, o) { pg(c, [-r * 0.5, -r, r * 0.1, -r, r * 0.1, r * 0.2, r, r * 0.4, r, r, -r * 0.5, r]); fs(c, o.color, '#ffffff', r * 0.12); for (let i = 0; i < 3; i++) { pg(c, [-r * 0.5, -r * 0.6 + i * r * 0.4, -r * 1.3, -r * 0.9 + i * r * 0.4, -r * 0.5, -r * 0.2 + i * r * 0.4]); fs(c, '#ffffff'); } });
ART['pu-magnet'] = powerup(function (c, r, o) { c.beginPath(); c.arc(0, -r * 0.1, r * 0.7, Math.PI, 0); c.lineTo(r * 0.7, r * 0.9); c.lineTo(r * 0.24, r * 0.9); c.lineTo(r * 0.24, -r * 0.1); c.arc(0, -r * 0.1, r * 0.24, 0, Math.PI, true); c.lineTo(-r * 0.24, r * 0.9); c.lineTo(-r * 0.7, r * 0.9); c.closePath(); fs(c, o.color, '#ffffff', r * 0.1); c.fillStyle = '#ffffff'; c.fillRect(-r * 0.7, r * 0.5, r * 0.46, r * 0.4); c.fillRect(r * 0.24, r * 0.5, r * 0.46, r * 0.4); });
ART['pu-power'] = powerup(function (c, r, o, t) { c.save(); c.rotate(Math.sin(t * 3) * 0.2); starPath(c, 0, 0, r * 1.15, r * 0.52, 5, 0); fs(c, 'hsl(' + Math.round(t * 140 % 360) + ',95%,62%)', '#ffffff', r * 0.12); c.restore(); for (const x of [-0.25, 0.25]) { rr(c, x * r - r * 0.07, -r * 0.2, r * 0.14, r * 0.36, 2); fs(c, '#17181a'); } });
ART['pu-feather'] = powerup(function (c, r, o) { c.save(); c.rotate(0.6); c.beginPath(); c.moveTo(0, r * 1.2); c.quadraticCurveTo(-r * 0.9, 0, 0, -r * 1.2); c.quadraticCurveTo(r * 0.9, 0, 0, r * 1.2); fs(c, o.color, '#ffffff', r * 0.1); line(c, 0, r * 1.3, 0, -r * 1.1, '#ffffff', r * 0.12); for (let i = -2; i <= 2; i++) line(c, 0, i * r * 0.36, (i % 2 ? 1 : -1) * r * 0.36, i * r * 0.36 - r * 0.26, '#ffffff', r * 0.08); c.restore(); });
ART['pu-blaster'] = powerup(function (c, r, o) { rr(c, -r, -r * 0.5, r * 1.6, r * 0.6, r * 0.2); fs(c, o.color, '#ffffff', r * 0.1); pg(c, [-r * 0.8, 0, -r * 0.2, 0, -r * 0.4, r, -r, r]); fs(c, o.color, '#ffffff', r * 0.1); el(c, r * 0.9, -r * 0.2, r * 0.26, r * 0.26); fs(c, '#fff3b0', '#ffffff', r * 0.08); rr(c, -r * 0.3, -r * 0.85, r * 0.7, r * 0.3, 3); fs(c, '#ffffff'); });
ART['pu-clock'] = powerup(function (c, r, o, t) { el(c, 0, 0, r, r); fs(c, '#ffffff', o.color, r * 0.16); line(c, 0, 0, 0, -r * 0.66, '#17181a', r * 0.14); c.save(); c.rotate(t * 2); line(c, 0, 0, r * 0.5, 0, o.color, r * 0.12); c.restore(); el(c, 0, 0, r * 0.1, r * 0.1); fs(c, '#17181a'); });
ART['pu-jet'] = powerup(function (c, r, o, t) { for (const x of [-0.5, 0.5]) { rr(c, x * r - r * 0.32, -r, r * 0.64, r * 1.5, r * 0.3); fs(c, o.color, '#ffffff', r * 0.1); pg(c, [x * r - r * 0.24, r * 0.5, x * r, r * (1.1 + Math.sin(t * 30 + x) * 0.2), x * r + r * 0.24, r * 0.5]); fs(c, '#ffb13b'); } rr(c, -r * 0.2, -r * 0.5, r * 0.4, r * 0.3, 3); fs(c, '#ffffff'); });
ART['pu-freeze'] = powerup(function (c, r, o, t) { c.save(); c.rotate(t * 0.6); for (let i = 0; i < 6; i++) { c.rotate(TAU / 6); line(c, 0, 0, 0, -r * 1.1, '#ffffff', r * 0.14); line(c, 0, -r * 0.6, -r * 0.3, -r * 0.9, '#ffffff', r * 0.1); line(c, 0, -r * 0.6, r * 0.3, -r * 0.9, '#ffffff', r * 0.1); } c.restore(); el(c, 0, 0, r * 0.2, r * 0.2); fs(c, o.color); });
ART['pu-double'] = powerup(function (c, r, o) { c.font = '800 ' + Math.round(r * 1.7) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = r * 0.2; c.strokeStyle = '#ffffff'; c.lineJoin = 'round'; c.strokeText('×2', 0, r * 0.08); c.fillStyle = o.color; c.fillText('×2', 0, r * 0.08); });

/* ---------- machines ---------- */
ART['mc-switch'] = function (c, w, h, o, t, s) {
  const on = !!(s && s.on), col = chan(o), lw = olw(w, h);
  rr(c, -w * 0.34, h / 2 - h * (on ? 0.32 : 0.62), w * 0.68, h * 0.5, 6); fs(c, on ? lit(col, 0.2) : col, lit(col, -0.6), lw);
  rr(c, -w / 2, h / 2 - h * 0.3, w, h * 0.3, 5); fs(c, o.color, lit(o.color, -0.6), lw);
  badge(c, 0, h / 2 - h * 0.15, Math.min(w * 0.12, h * 0.12), o);
};
ART['mc-lever'] = function (c, w, h, o, t, s) {
  const on = !!(s && s.on), col = chan(o), lw = olw(w, h);
  c.save(); c.translate(0, h * 0.26); c.rotate(on ? 0.7 : -0.7); rr(c, -w * 0.05, -h * 0.66, w * 0.1, h * 0.66, 4); fs(c, '#c9d1d9', '#3b4450', lw); el(c, 0, -h * 0.68, w * 0.13, w * 0.13); fs(c, col, lit(col, -0.6), lw); c.restore();
  rr(c, -w / 2, h * 0.16, w, h * 0.34, 8); fs(c, o.color, lit(o.color, -0.6), lw); badge(c, 0, h * 0.33, Math.min(w, h) * 0.11, o);
};
ART['mc-timer'] = function (c, w, h, o, t, s) {
  const on = !!(s && s.on), col = chan(o), lw = olw(w, h), r = Math.min(w, h) * 0.42;
  el(c, 0, 0, r, r); fs(c, o.color, lit(o.color, -0.6), lw); el(c, 0, 0, r * 0.74, r * 0.74); fs(c, on ? col : '#17181a', lit(col, -0.4), lw * 0.7);
  if (on && s.left != null) { c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, r * 0.7, -Math.PI / 2, -Math.PI / 2 + TAU * clamp(1 - s.left, 0, 1)); c.closePath(); fs(c, '#17181a'); }
  line(c, 0, 0, 0, -r * 0.5, on ? '#17181a' : col, lw); badge(c, r * 0.7, r * 0.7, r * 0.3, o);
};
ART['mc-gate'] = function (c, w, h, o, t, s) {
  const open = s && s.open ? s.open : 0, col = chan(o), lw = olw(w, h), vert = h >= w, n = Math.max(2, Math.round((vert ? w : h) / 40));
  c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip(); c.globalAlpha *= 1 - open * 0.55;
  if (vert) c.translate(0, -h * 0.82 * open); else c.translate(-w * 0.82 * open, 0);
  for (let i = 0; i < n; i++) { if (vert) rr(c, -w / 2 + (i + 0.25) * w / n, -h / 2, w / n * 0.5, h, 5); else rr(c, -w / 2, -h / 2 + (i + 0.25) * h / n, w, h / n * 0.5, 5); fs(c, o.color, lit(o.color, -0.6), lw * 0.8); }
  for (const k of [-0.3, 0.3]) { if (vert) rr(c, -w / 2, k * h - 8, w, 16, 3); else rr(c, k * w - 8, -h / 2, 16, h, 3); fs(c, col, lit(col, -0.6), lw * 0.7); }
  c.restore();
  if (vert) { rr(c, -w / 2 - 6, -h / 2, w + 12, 18, 4); fs(c, lit(o.color, -0.3), lit(o.color, -0.65), lw * 0.8); badge(c, 0, -h / 2 + 9, Math.min(22, w * 0.3), o); }
  else { rr(c, -w / 2, -h / 2 - 6, 18, h + 12, 4); fs(c, lit(o.color, -0.3), lit(o.color, -0.65), lw * 0.8); badge(c, -w / 2 + 9, 0, Math.min(22, h * 0.3), o); }
};
ART['mc-coingate'] = function (c, w, h, o, t, s) {
  const open = s && s.open ? s.open : 0, lw = olw(w, h);
  c.save(); c.globalAlpha *= 1 - open * 0.75; rr(c, -w / 2, -h / 2, w, h, 8); fs(c, o.color, lit(o.color, -0.6), lw);
  el(c, 0, -h * 0.08, Math.min(w, h) * 0.26, Math.min(w, h) * 0.26); fs(c, o.color2, lit(o.color2, -0.5), lw * 0.8);
  c.font = '800 ' + Math.round(Math.min(w, h) * 0.26) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#17181a'; c.fillText(String((o.p && o.p.need) || 5), 0, -h * 0.06); c.restore();
};
ART['mc-valve'] = function (c, w, h, o, t) {
  const col = o.color, lw = olw(w, h), k = ((t * 1.5) % 1);
  rr(c, -w / 2, -h / 2, w, h, 6); fs(c, alpha(col, 0.3), lit(col, -0.4), lw);
  c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h); c.clip();
  for (let j = -1; j < Math.ceil(h / 60) + 1; j++) { const y = -h / 2 + j * 60 + 30; pg(c, [-w * 0.3 + k * w * 0.2, y - 18, w * 0.1 + k * w * 0.2, y, -w * 0.3 + k * w * 0.2, y + 18]); fs(c, alpha(o.color2, 0.85 - k * 0.6)); }
  c.restore();
};
ART['mc-tele'] = function (c, w, h, o, t) {
  const col = chan(o), lw = olw(w, h);
  for (let i = 0; i < 3; i++) { const k = ((t * 0.7 + i / 3) % 1); el(c, 0, h * 0.34 - k * h * 0.8, w * 0.4 * (1 - k * 0.5), h * 0.07); c.strokeStyle = alpha(col, 1 - k); c.lineWidth = lw; c.stroke(); }
  el(c, 0, h * 0.36, w / 2, h * 0.14); fs(c, o.color, lit(o.color, -0.6), lw); el(c, 0, h * 0.33, w * 0.36, h * 0.08); fs(c, col);
  badge(c, 0, h * 0.36, Math.min(w, h) * 0.1, o);
};
ART['mc-fan'] = function (c, w, h, o, t) {
  const col = o.color, lw = olw(Math.min(w, 160), 160), bh = Math.min(h * 0.3, 70);
  c.save(); c.beginPath(); c.rect(-w / 2, -h / 2, w, h - bh); c.clip(); c.strokeStyle = alpha(o.color2, 0.5); c.lineWidth = 6; c.lineCap = 'round';
  for (let i = 0; i < Math.max(3, Math.round(w / 50)); i++) { const x = -w / 2 + (i + 0.5) * w / Math.max(3, Math.round(w / 50)), k = (t * (0.8 + hash(i, 1) * 0.6) + hash(i, 2)) % 1, y = h / 2 - bh - k * (h - bh); c.globalAlpha = 1 - k; c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - 60 - hash(i, 3) * 60); c.stroke(); }
  c.restore();
  rr(c, -w / 2, h / 2 - bh, w, bh, 8); fs(c, col, lit(col, -0.6), lw);
  c.save(); c.translate(0, h / 2 - bh / 2); c.scale(1, 0.4); c.rotate(t * 14); for (let i = 0; i < 3; i++) { c.rotate(TAU / 3); el(c, Math.min(w * 0.2, 44), 0, Math.min(w * 0.2, 44), 14); fs(c, o.color2, lit(col, -0.6), lw * 0.6); } c.restore();
};
ART['mc-crate'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.62), lw = olw(w, h);
  rr(c, -w / 2, -h / 2, w, h, 8); fs(c, col, ol, lw); rr(c, -w / 2 + 12, -h / 2 + 12, w - 24, h - 24, 4); fs(c, lit(col, 0.14), lit(col, -0.3), lw * 0.7);
  for (const p of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { pg(c, [p[0] * w / 2, p[1] * h / 2, p[0] * (w / 2 - 30), p[1] * h / 2, p[0] * w / 2, p[1] * (h / 2 - 30)]); fs(c, o.color2, ol, lw * 0.6); }
  for (const sx of [-1, 1]) { pg(c, [sx * w * 0.1, -h * 0.12, sx * w * 0.26, 0, sx * w * 0.1, h * 0.12]); fs(c, ol); }
};
ART['mc-ladder'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6);
  for (const sx of [-1, 1]) { rr(c, sx * w * 0.36 - 9, -h / 2, 18, h, 6); fs(c, col, ol, 5); }
  for (let y = -h / 2 + 30; y < h / 2 - 10; y += 60) { rr(c, -w * 0.36, y - 8, w * 0.72, 16, 5); fs(c, o.color2, ol, 5); }
};
ART['mc-vine'] = function (c, w, h, o, t) {
  const col = o.color, sw = Math.sin(t * 1.6) * 4;
  for (const k of [-0.18, 0.18]) { c.beginPath(); c.moveTo(k * w, -h / 2); for (let y = -h / 2; y <= h / 2; y += 30) c.lineTo(k * w + Math.sin(y * 0.03 + k * 9) * w * 0.14 + sw * (y + h / 2) / h, y); fs(c, null, lit(col, -0.45), 16); fs(c, null, col, 9); }
  for (let y = -h / 2 + 30; y < h / 2; y += 70) { const sx = (Math.round(y / 70) % 2 ? 1 : -1); c.save(); c.translate(sx * w * 0.24 + sw * (y + h / 2) / h, y); c.rotate(sx * 0.6); el(c, sx * 18, 0, 26, 12); fs(c, o.color2, lit(o.color2, -0.45), 4); c.restore(); }
};
ART['mc-rope'] = function (c, w, h, o) {
  rr(c, -9, -h / 2, 18, h, 6); fs(c, o.color, lit(o.color, -0.55), 5);
  c.strokeStyle = lit(o.color, -0.35); c.lineWidth = 4; for (let y = -h / 2 + 12; y < h / 2; y += 22) { c.beginPath(); c.moveTo(-8, y); c.lineTo(8, y + 10); c.stroke(); }
  el(c, 0, h / 2 - 10, 16, 12); fs(c, o.color2, lit(o.color2, -0.5), 4);
};
ART['mc-laser'] = function (c, w, h, o, t, s) {
  const col = o.color, off = !!(s && s.off), warn = !!(s && s.warn), horiz = w >= h, L = horiz ? w : h, T = horiz ? h : w;
  c.save(); if (!horiz) c.rotate(Math.PI / 2);
  if (!off) { c.fillStyle = alpha(col, 0.3); c.fillRect(-L / 2 + 20, -T * 0.34, L - 40, T * 0.68); c.fillStyle = col; c.fillRect(-L / 2 + 20, -T * 0.16 - Math.sin(t * 40) * 2, L - 40, T * 0.32); c.fillStyle = '#ffffff'; c.fillRect(-L / 2 + 20, -T * 0.05, L - 40, T * 0.1); }
  else if (warn && Math.floor(t * 12) % 2) { c.fillStyle = alpha(col, 0.5); c.fillRect(-L / 2 + 20, -2, L - 40, 4); }
  for (const sx of [-1, 1]) { rr(c, sx > 0 ? L / 2 - 30 : -L / 2, -T / 2, 30, T, 5); fs(c, o.color2, lit(o.color2, -0.6), 5); el(c, sx * (L / 2 - 15), 0, 7, 7); fs(c, off ? lit(col, -0.5) : col); }
  c.restore();
};
ART['mc-icicle'] = function (c, w, h, o) {
  const col = o.color, n = Math.max(1, Math.round(w / 50)), sw = w / n;
  for (let i = 0; i < n; i++) { const x = -w / 2 + i * sw, k = 0.6 + hash(i, 7) * 0.4; pg(c, [x + 3, -h / 2, x + sw - 3, -h / 2, x + sw / 2, -h / 2 + h * k]); fs(c, col, lit(col, -0.4), 4); pg(c, [x + sw * 0.3, -h / 2 + 4, x + sw * 0.46, -h / 2 + 4, x + sw * 0.46, -h / 2 + h * k * 0.6]); fs(c, '#ffffff'); }
};
ART['mc-crusher'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.62), lw = olw(w, h), n = Math.max(2, Math.round(w / 50));
  for (let i = 0; i < n; i++) { const x = -w / 2 + i * w / n; pg(c, [x + 2, h * 0.3, x + w / n / 2, h / 2, x + w / n - 2, h * 0.3]); fs(c, '#c9d1d9', '#3b4450', 4); }
  rr(c, -w / 2, -h / 2, w, h * 0.82, 8); fs(c, col, ol, lw); rr(c, -w / 2 + 10, -h / 2 + 10, w - 20, 8, 3); fs(c, lit(col, 0.3));
  for (const sx of [-1, 1]) { pg(c, [sx * w * 0.3, -h * 0.2, sx * w * 0.08, -h * 0.1, sx * w * 0.28, -h * 0.02]); fs(c, o.color2); }
  rr(c, -w * 0.2, h * 0.08, w * 0.4, h * 0.08, 2); fs(c, ol);
};
ART['mc-bumper'] = function (c, w, h, o, t, s) {
  const r = Math.min(w, h) / 2 * (1 + (s && s.squash ? s.squash * 0.16 : 0)), col = o.color;
  el(c, 0, 0, r, r); fs(c, lit(col, -0.3), lit(col, -0.65), 6); el(c, 0, 0, r * 0.76, r * 0.76); fs(c, col, lit(col, -0.5), 5); starPath(c, 0, 0, r * 0.46, r * 0.2, 5, t); fs(c, o.color2);
};
ART['mc-mine'] = function (c, w, h, o, t, s) {
  const r = Math.min(w, h) / 2, col = o.color, hot = s && s.fuse ? Math.floor(t * 14) % 2 : 0;
  for (let i = 0; i < 8; i++) { const a = i * TAU / 8; line(c, Math.cos(a) * r * 0.5, Math.sin(a) * r * 0.5, Math.cos(a) * r, Math.sin(a) * r, '#3b4450', 8); }
  el(c, 0, 0, r * 0.68, r * 0.68); fs(c, col, lit(col, -0.6), 6); el(c, 0, 0, r * 0.26, r * 0.26); fs(c, hot ? '#ffffff' : o.color2, lit(col, -0.6), 4);
};
ART['mc-nest'] = function (c, w, h, o, t, s) {
  const col = o.color, ol = lit(col, -0.6), lw = olw(w, h);
  c.beginPath(); c.moveTo(-w / 2, h / 2); c.bezierCurveTo(-w / 2, -h * 0.7, w / 2, -h * 0.7, w / 2, h / 2); c.closePath(); fs(c, col, ol, lw);
  el(c, 0, h * 0.14, w * 0.24, h * 0.3); fs(c, '#17181a', ol, lw * 0.7);
  for (const x of [-0.08, 0.08]) { el(c, x * w, h * 0.06, w * 0.03, w * 0.04); fs(c, s && s.charge ? '#ffffff' : o.color2); }
};
ART['mc-pit'] = function (c, w, h, o) {
  rr(c, -w / 2, -h / 2, w, h, 10); fs(c, '#0b0c0f', lit(o.color, -0.3), 6);
  rr(c, -w / 2 + 8, -h / 2 + 8, w - 16, Math.min(22, h * 0.3), 6); fs(c, o.color);
};
ART['mc-cannon'] = function (c, w, h, o, t, s) {
  const col = o.color, ol = lit(col, -0.62), lw = olw(w, h), k = s && s.squash ? s.squash : 0;
  rr(c, -w * 0.32, -h / 2 - k * h * 0.06, w * 0.64, h * 0.72, w * 0.12); fs(c, col, ol, lw); rr(c, -w * 0.38, -h / 2 - k * h * 0.06, w * 0.76, h * 0.14, 5); fs(c, lit(col, 0.2), ol, lw);
  el(c, 0, h * 0.26, w * 0.44, h * 0.24); fs(c, lit(col, -0.2), ol, lw); pg(c, [0, -h * 0.24, -w * 0.14, 0, w * 0.14, 0]); fs(c, o.color2);
};
function floorArt(kind) {
  return function (c, w, h, o, t) {
    c.save(); rr(c, -w / 2, -h / 2, w, h, 6); fs(c, alpha(o.color, kind === 'ice' ? 0.55 : 0.75), lit(o.color, -0.3), 4); c.clip();
    if (kind === 'belt') { const off = (t * 200) % 80; c.strokeStyle = o.color2; c.lineWidth = 9; c.beginPath(); for (let x = -w / 2 - 80 + off; x < w / 2 + 80; x += 80) for (let y = -h / 2 + 40; y < h / 2; y += 80) { c.moveTo(x - 14, y - 20); c.lineTo(x + 10, y); c.lineTo(x - 14, y + 20); } c.stroke(); }
    else if (kind === 'ice') { c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 6; for (let x = -w / 2; x < w / 2; x += 110) for (let y = -h / 2 + 30; y < h / 2; y += 90) { c.beginPath(); c.moveTo(x + 20, y + 20); c.lineTo(x + 50, y - 10); c.stroke(); } }
    else { for (let x = -w / 2 + 30; x < w / 2; x += 80) for (let y = -h / 2 + 30; y < h / 2; y += 70) { el(c, x + hash(x, y) * 20, y, 16, 10); c.fillStyle = o.color2; c.fill(); } }
    c.restore();
  };
}
ART['fl-ice'] = floorArt('ice'); ART['fl-belt'] = floorArt('belt'); ART['fl-mud'] = floorArt('mud');

/* ---------- more scenery ---------- */
const deco = (c, w, h) => olw(w, h);
ART['sc-palm'] = function (c, w, h, o, t) {
  const col = o.color, sw = Math.sin(t * 1.4) * 0.05;
  c.beginPath(); c.moveTo(-w * 0.06, h / 2); c.quadraticCurveTo(-w * 0.2, 0, w * 0.04, -h * 0.3); c.lineTo(w * 0.14, -h * 0.28); c.quadraticCurveTo(-w * 0.04, 0, w * 0.1, h / 2); c.closePath(); fs(c, o.color2, lit(o.color2, -0.55), deco(c, w, h));
  for (let i = 0; i < 6; i++) { c.save(); c.translate(w * 0.08, -h * 0.3); c.rotate(-2.6 + i * 0.85 + sw * (i % 2 ? 1 : -1)); c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(w * 0.3, -h * 0.16, w * 0.52, h * 0.04); c.quadraticCurveTo(w * 0.26, -h * 0.02, 0, 0); fs(c, i % 2 ? lit(col, -0.12) : col, lit(col, -0.6), 5); c.restore(); }
  for (const p of [[0.02, -0.26], [0.14, -0.24]]) { el(c, p[0] * w, p[1] * h, w * 0.06, w * 0.06); fs(c, '#8a5a30', '#3d2613', 4); }
};
ART['sc-deadtree'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6); c.strokeStyle = ol; c.lineCap = 'round'; c.lineJoin = 'round';
  const br = (x1, y1, x2, y2, k) => { line(c, x1 * w, y1 * h, x2 * w, y2 * h, ol, k + 8); line(c, x1 * w, y1 * h, x2 * w, y2 * h, col, k); };
  br(0, 0.5, 0, -0.1, w * 0.12); br(0, -0.1, -0.3, -0.4, w * 0.07); br(0, -0.1, 0.26, -0.46, w * 0.07); br(-0.3, -0.4, -0.44, -0.3, w * 0.04); br(-0.16, -0.26, -0.14, -0.5, w * 0.04); br(0.26, -0.46, 0.44, -0.44, w * 0.04); br(0.12, -0.28, 0.3, -0.2, w * 0.04);
};
ART['sc-maple'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = deco(c, w, h);
  rr(c, -w * 0.07, 0, w * 0.14, h * 0.5, 6); fs(c, o.color2, lit(o.color2, -0.55), lw);
  starPath(c, 0, -h * 0.14, w * 0.5, w * 0.36, 9, Math.sin(t) * 0.03); fs(c, col, ol, lw); starPath(c, -w * 0.06, -h * 0.2, w * 0.26, w * 0.18, 7, 0.4); fs(c, lit(col, 0.22));
  for (let i = 0; i < 3; i++) { const k = (t * 0.2 + i / 3) % 1; c.save(); c.translate(-w * 0.3 + i * w * 0.3 + Math.sin(k * 9) * 14, -h * 0.1 + k * h * 0.6); c.rotate(k * 8); rr(c, -7, -5, 14, 10, 3); fs(c, alpha(col, 1 - k)); c.restore(); }
};
ART['sc-vines'] = function (c, w, h, o, t) {
  const n = Math.max(2, Math.round(w / 50));
  for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * w / n, L = h * (0.5 + hash(i, 3) * 0.5), sw = Math.sin(t * 1.5 + i) * 10; c.beginPath(); c.moveTo(x, -h / 2); c.quadraticCurveTo(x + sw, -h / 2 + L * 0.5, x + sw * 1.6, -h / 2 + L); fs(c, null, lit(o.color, -0.3), 7); for (let k = 0.3; k < 1; k += 0.3) { el(c, x + sw * k * 1.4 + (i % 2 ? 12 : -12), -h / 2 + L * k, 14, 8); fs(c, o.color); } }
};
ART['sc-stalactite'] = function (c, w, h, o) {
  const n = Math.max(1, Math.round(w / 70)), sw = w / n;
  for (let i = 0; i < n; i++) { const x = -w / 2 + i * sw, k = 0.5 + hash(i, 5) * 0.5; pg(c, [x, -h / 2, x + sw, -h / 2, x + sw * 0.5, -h / 2 + h * k]); fs(c, o.color, lit(o.color, -0.5), 5); pg(c, [x + sw * 0.2, -h / 2, x + sw * 0.4, -h / 2, x + sw * 0.46, -h / 2 + h * k * 0.6]); fs(c, lit(o.color, 0.2)); }
};
ART['sc-column'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.5), lw = deco(c, w, h);
  rr(c, -w * 0.32, -h * 0.4, w * 0.64, h * 0.8, 4); fs(c, col, ol, lw); for (const x of [-0.16, 0, 0.16]) line(c, x * w, -h * 0.36, x * w, h * 0.36, lit(col, -0.2), lw * 0.8);
  rr(c, -w / 2, -h / 2, w, h * 0.12, 5); fs(c, lit(col, 0.12), ol, lw); rr(c, -w / 2, h / 2 - h * 0.12, w, h * 0.12, 5); fs(c, lit(col, 0.12), ol, lw);
  pg(c, [w * 0.1, -h * 0.4, w * 0.32, -h * 0.4, w * 0.32, -h * 0.2]); fs(c, o.color2);
};
ART['sc-statue'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.5), lw = deco(c, w, h);
  rr(c, -w / 2, h * 0.3, w, h * 0.2, 5); fs(c, lit(col, -0.15), ol, lw); rr(c, -w * 0.2, -h * 0.12, w * 0.4, h * 0.44, 10); fs(c, col, ol, lw);
  el(c, 0, -h * 0.28, w * 0.2, w * 0.2); fs(c, col, ol, lw); line(c, w * 0.18, -h * 0.02, w * 0.4, -h * 0.34, ol, lw * 2); line(c, w * 0.18, -h * 0.02, w * 0.4, -h * 0.34, col, lw); starPath(c, w * 0.4, -h * 0.4, w * 0.1, w * 0.04, 5, 0); fs(c, o.color2);
};
ART['sc-barrel'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6), lw = deco(c, w, h);
  c.beginPath(); c.moveTo(-w * 0.36, -h / 2); c.lineTo(w * 0.36, -h / 2); c.quadraticCurveTo(w * 0.6, 0, w * 0.36, h / 2); c.lineTo(-w * 0.36, h / 2); c.quadraticCurveTo(-w * 0.6, 0, -w * 0.36, -h / 2); c.closePath(); fs(c, col, ol, lw);
  for (const y of [-0.28, 0.28]) { rr(c, -w * 0.46, y * h - 7, w * 0.92, 14, 3); fs(c, o.color2, lit(o.color2, -0.5), 4); } for (const x of [-0.16, 0.16]) line(c, x * w, -h * 0.46, x * w * 1.2, h * 0.46, lit(col, -0.3), 4);
};
ART['sc-windmill'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.55), lw = deco(c, w, h);
  pg(c, [-w * 0.2, h / 2, -w * 0.12, -h * 0.2, w * 0.12, -h * 0.2, w * 0.2, h / 2]); fs(c, col, ol, lw); pg(c, [-w * 0.16, -h * 0.2, 0, -h * 0.36, w * 0.16, -h * 0.2]); fs(c, o.color2, lit(o.color2, -0.5), lw);
  rr(c, -w * 0.05, h * 0.26, w * 0.1, h * 0.24, 4); fs(c, lit(col, -0.4), ol, lw * 0.7);
  c.save(); c.translate(0, -h * 0.2); c.rotate(t * 0.9); for (let i = 0; i < 4; i++) { c.rotate(Math.PI / 2); rr(c, -w * 0.04, -h * 0.3, w * 0.12, h * 0.26, 3); fs(c, '#f3e6cf', ol, lw * 0.7); line(c, 0, 0, 0, -h * 0.3, ol, lw); } el(c, 0, 0, w * 0.04, w * 0.04); fs(c, ol); c.restore();
};
ART['sc-tent'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6), lw = deco(c, w, h);
  pg(c, [-w / 2, h / 2, 0, -h / 2, w / 2, h / 2]); fs(c, col, ol, lw); pg(c, [-w * 0.14, h / 2, 0, -h * 0.1, w * 0.14, h / 2]); fs(c, '#22242c'); pg(c, [0, -h / 2, w * 0.2, -h * 0.4, 0, -h * 0.3]); fs(c, o.color2);
  line(c, 0, -h / 2, 0, -h * 0.3, ol, lw * 0.7);
};
ART['sc-campfire'] = function (c, w, h, o, t) {
  const g = c.createRadialGradient(0, 0, 4, 0, 0, w * 1.2); g.addColorStop(0, alpha(o.color2, 0.4)); g.addColorStop(1, alpha(o.color2, 0)); el(c, 0, 0, w * 1.2, w * 1.2); c.fillStyle = g; c.fill();
  for (const a of [-0.4, 0.4]) { c.save(); c.translate(0, h * 0.36); c.rotate(a); rr(c, -w * 0.44, -h * 0.07, w * 0.88, h * 0.14, 6); fs(c, o.color, lit(o.color, -0.6), 5); c.restore(); }
  for (let i = 0; i < 3; i++) { const f = Math.sin(t * (11 + i * 3) + i) * 0.08, k = 1 - i * 0.28; c.beginPath(); c.moveTo(-w * 0.3 * k, h * 0.3); c.quadraticCurveTo(-w * 0.4 * k, -h * 0.1 * k, w * f, -h * (0.5 * k + f * 0.3)); c.quadraticCurveTo(w * 0.4 * k, -h * 0.1 * k, w * 0.3 * k, h * 0.3); c.closePath(); fs(c, ['#ff5a1f', o.color2, '#fff3b0'][i]); }
};
ART['sc-banner'] = function (c, w, h, o, t) {
  const col = o.color, lw = deco(c, w, h);
  rr(c, -w * 0.46, -h / 2, w * 0.1, h, 4); fs(c, '#d7dde3', '#3b4450', lw);
  c.beginPath(); c.moveTo(-w * 0.36, -h * 0.46); for (let i = 0; i <= 8; i++) c.lineTo(-w * 0.36 + i * w * 0.1, -h * 0.46 + Math.sin(t * 4 + i * 0.6) * h * 0.012 * i); for (let i = 8; i >= 0; i--) c.lineTo(-w * 0.36 + i * w * 0.1, h * (i % 2 ? 0.1 : 0.2) + Math.sin(t * 4 + i * 0.6) * h * 0.012 * i); c.closePath(); fs(c, col, lit(col, -0.6), lw);
  starPath(c, w * 0.04, -h * 0.18, w * 0.16, w * 0.07, 5, 0); fs(c, o.color2);
};
ART['sc-arrow'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6), lw = deco(c, w, h);
  rr(c, -w * 0.06, -h * 0.1, w * 0.12, h * 0.6, 4); fs(c, lit(col, -0.25), ol, lw);
  pg(c, [-w / 2, -h * 0.4, w * 0.2, -h * 0.4, w / 2, -h * 0.18, w * 0.2, h * 0.04, -w / 2, h * 0.04]); fs(c, col, ol, lw); pg(c, [-w * 0.3, -h * 0.24, w * 0.1, -h * 0.24, w * 0.1, -h * 0.32, w * 0.3, -h * 0.18, w * 0.1, -h * 0.04, w * 0.1, -h * 0.12, -w * 0.3, -h * 0.12]); fs(c, o.color2);
};
ART['sc-coral'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.55); const br = (x, y, a, L, k) => { if (k < 1) return; const x2 = x + Math.sin(a) * L, y2 = y - Math.cos(a) * L; line(c, x, y, x2, y2, ol, k * 5 + 8); line(c, x, y, x2, y2, col, k * 5); br(x2, y2, a - 0.5, L * 0.7, k - 1); br(x2, y2, a + 0.45, L * 0.66, k - 1); };
  br(0, h / 2, 0, h * 0.34, 3); for (const p of [[-0.2, -0.2], [0.24, -0.1], [0, -0.4]]) { el(c, p[0] * w, p[1] * h, 9, 9); fs(c, o.color2); }
};
ART['sc-seaweed'] = function (c, w, h, o, t) {
  for (let i = 0; i < 3; i++) { const x = (i - 1) * w * 0.28, k = 1 - Math.abs(i - 1) * 0.25; c.beginPath(); c.moveTo(x, h / 2); for (let y = 0; y <= 1; y += 0.1) c.lineTo(x + Math.sin(y * 5 + t * 2 + i) * w * 0.14 * y, h / 2 - y * h * k); fs(c, null, lit(o.color, -0.45), 26); fs(c, null, i % 2 ? o.color2 : o.color, 18); }
};
ART['sc-asteroid'] = function (c, w, h, o, t) {
  const col = o.color; c.save(); c.rotate(t * 0.15);
  pg(c, [-w * 0.5, -h * 0.1, -w * 0.3, -h * 0.44, w * 0.1, -h * 0.5, w * 0.46, -h * 0.2, w * 0.5, h * 0.2, w * 0.16, h * 0.5, -w * 0.3, h * 0.42]); fs(c, col, lit(col, -0.55), deco(c, w, h));
  for (const p of [[-0.2, -0.1, 0.12], [0.2, 0.1, 0.09], [0.06, -0.28, 0.06]]) { el(c, p[0] * w, p[1] * h, p[2] * w, p[2] * w * 0.8); fs(c, lit(col, -0.25)); } c.restore();
};
ART['sc-satellite'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.55), lw = deco(c, w, h); c.save(); c.rotate(Math.sin(t * 0.5) * 0.1);
  for (const sx of [-1, 1]) { rr(c, sx > 0 ? w * 0.14 : -w * 0.5, -h * 0.2, w * 0.36, h * 0.4, 3); fs(c, o.color2, lit(o.color2, -0.55), lw * 0.7); for (let i = 1; i < 3; i++) line(c, (sx > 0 ? w * 0.14 : -w * 0.5) + i * w * 0.12, -h * 0.2, (sx > 0 ? w * 0.14 : -w * 0.5) + i * w * 0.12, h * 0.2, lit(o.color2, -0.4), 3); }
  rr(c, -w * 0.14, -h * 0.3, w * 0.28, h * 0.6, 6); fs(c, col, ol, lw); el(c, 0, -h * 0.42, w * 0.1, h * 0.1); fs(c, col, ol, lw * 0.7); el(c, 0, 0, w * 0.04, w * 0.04); fs(c, (t % 1) < 0.5 ? '#ff4d4d' : '#5a1010'); c.restore();
};
ART['sc-terminal'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = deco(c, w, h);
  rr(c, -w * 0.3, h * 0.2, w * 0.6, h * 0.3, 5); fs(c, lit(col, -0.2), ol, lw); rr(c, -w / 2, -h / 2, w, h * 0.72, 8); fs(c, col, ol, lw); rr(c, -w * 0.42, -h * 0.42, w * 0.84, h * 0.56, 4); fs(c, '#0d1a14');
  c.fillStyle = o.color2; for (let i = 0; i < 4; i++) c.fillRect(-w * 0.36, -h * 0.36 + i * h * 0.12, w * (0.2 + hash(i, Math.floor(t * 2)) * 0.5), h * 0.05);
  if ((t % 1) < 0.5) c.fillRect(w * 0.24, h * 0.02, w * 0.08, h * 0.05);
};
ART['sc-building'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.55); rr(c, -w / 2, -h / 2, w, h, 4); fs(c, col, ol, 6);
  const nx = Math.max(1, Math.floor(w / 70)), ny = Math.max(1, Math.floor(h / 90));
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { rr(c, -w / 2 + (i + 0.2) * w / nx, -h / 2 + (j + 0.22) * h / ny, w / nx * 0.6, h / ny * 0.5, 3); fs(c, hash(i + Math.round(w), j) > 0.42 ? o.color2 : lit(col, -0.35)); }
  rr(c, -w / 2 - 6, -h / 2 - 8, w + 12, 16, 3); fs(c, lit(col, -0.2), ol, 5);
};
ART['sc-snowman'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.35), lw = deco(c, w, h);
  el(c, 0, h * 0.26, w * 0.44, h * 0.24); fs(c, col, ol, lw); el(c, 0, -h * 0.06, w * 0.32, h * 0.18); fs(c, col, ol, lw); el(c, 0, -h * 0.32, w * 0.24, h * 0.14); fs(c, col, ol, lw);
  rr(c, -w * 0.22, -h / 2, w * 0.44, h * 0.1, 3); fs(c, '#22242c'); rr(c, -w * 0.3, -h * 0.41, w * 0.6, h * 0.03, 2); fs(c, '#22242c');
  for (const x of [-0.08, 0.1]) { el(c, x * w, -h * 0.34, w * 0.03, w * 0.03); fs(c, '#22242c'); } pg(c, [w * 0.02, -h * 0.3, w * 0.3, -h * 0.27, w * 0.02, -h * 0.25]); fs(c, o.color2); rr(c, -w * 0.3, -h * 0.22, w * 0.6, h * 0.05, 4); fs(c, '#e5372b');
};
ART['sc-candycane'] = function (c, w, h, o) {
  c.lineCap = 'round'; const path = () => { c.beginPath(); c.moveTo(-w * 0.2, h / 2); c.lineTo(-w * 0.2, -h * 0.2); c.arc(w * 0.06, -h * 0.2, w * 0.26, Math.PI, 0); c.lineTo(w * 0.32, -h * 0.06); };
  path(); fs(c, null, lit(o.color, -0.5), w * 0.3); path(); fs(c, null, o.color2, w * 0.22); c.save(); path(); c.setLineDash([w * 0.16, w * 0.2]); fs(c, null, o.color, w * 0.22); c.restore();
};
ART['sc-pumpkin'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = deco(c, w, h);
  rr(c, -w * 0.05, -h / 2, w * 0.1, h * 0.2, 3); fs(c, '#3f9e4a', '#1f4f25', 4);
  for (const x of [-0.26, 0.26, 0]) { el(c, x * w, h * 0.08, w * (x ? 0.24 : 0.28), h * 0.4); fs(c, x ? lit(col, -0.1) : col, ol, lw); }
  const g = 0.75 + Math.sin(t * 7) * 0.2; c.fillStyle = alpha(o.color2, g); for (const sx of [-1, 1]) { pg(c, [sx * w * 0.08, 0, sx * w * 0.24, -h * 0.02, sx * w * 0.16, -h * 0.14]); c.fill(); } pg(c, [-w * 0.22, h * 0.16, -w * 0.1, h * 0.26, 0, h * 0.18, w * 0.1, h * 0.26, w * 0.22, h * 0.16, w * 0.1, h * 0.32, -w * 0.1, h * 0.32]); c.fill();
};
ART['sc-grave'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.55), lw = deco(c, w, h);
  c.beginPath(); c.moveTo(-w * 0.36, h / 2); c.lineTo(-w * 0.36, -h * 0.14); c.arc(0, -h * 0.14, w * 0.36, Math.PI, 0); c.lineTo(w * 0.36, h / 2); c.closePath(); fs(c, col, ol, lw);
  rr(c, -w * 0.04, -h * 0.28, w * 0.08, h * 0.36, 2); fs(c, lit(col, -0.3)); rr(c, -w * 0.16, -h * 0.16, w * 0.32, h * 0.07, 2); fs(c, lit(col, -0.3)); el(c, -w * 0.3, h * 0.46, w * 0.16, h * 0.06); fs(c, o.color2);
};
ART['sc-well'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.55), lw = deco(c, w, h);
  for (const sx of [-1, 1]) { rr(c, sx * w * 0.36 - 7, -h * 0.34, 14, h * 0.5, 3); fs(c, o.color2, lit(o.color2, -0.5), 4); } pg(c, [-w / 2, -h * 0.3, 0, -h / 2, w / 2, -h * 0.3]); fs(c, '#b5553c', '#5e2a1d', lw);
  line(c, 0, -h * 0.3, 0, h * 0.04, '#d7c8a0', 4); rr(c, -w * 0.08, 0, w * 0.16, h * 0.12, 3); fs(c, o.color2, lit(o.color2, -0.5), 4); rr(c, -w * 0.44, h * 0.14, w * 0.88, h * 0.36, 8); fs(c, col, ol, lw);
  for (let i = 0; i < 4; i++) line(c, -w * 0.44 + (i + 0.5) * w * 0.22, h * 0.16, -w * 0.44 + (i + 0.5) * w * 0.22, h * 0.48, lit(col, -0.25), 4);
};
ART['sc-bench'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6); for (const sx of [-1, 1]) { rr(c, sx * w * 0.36 - 8, -h * 0.1, 16, h * 0.6, 3); fs(c, o.color2, lit(o.color2, -0.55), 4); }
  for (const y of [-0.46, -0.24, 0.02]) { rr(c, -w / 2, y * h, w, h * 0.16, 5); fs(c, col, ol, 5); }
};
ART['sc-cone'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.6); rr(c, -w / 2, h * 0.36, w, h * 0.14, 4); fs(c, lit(col, -0.2), ol, 5); pg(c, [-w * 0.34, h * 0.38, -w * 0.08, -h / 2, w * 0.08, -h / 2, w * 0.34, h * 0.38]); fs(c, col, ol, 5);
  pg(c, [-w * 0.24, h * 0.06, -w * 0.17, -h * 0.16, w * 0.17, -h * 0.16, w * 0.24, h * 0.06]); fs(c, o.color2);
};
ART['sc-lighthouse'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.55), lw = deco(c, w, h), a = Math.sin(t * 0.8);
  c.save(); c.globalAlpha *= 0.3; pg(c, [0, -h * 0.36, a * w * 1.6 - w * 0.5, -h * 0.6, a * w * 1.6 + w * 0.5, -h * 0.2]); fs(c, '#fff3b0'); c.restore();
  pg(c, [-w * 0.3, h / 2, -w * 0.18, -h * 0.26, w * 0.18, -h * 0.26, w * 0.3, h / 2]); fs(c, col, ol, lw); c.save(); pg(c, [-w * 0.3, h / 2, -w * 0.18, -h * 0.26, w * 0.18, -h * 0.26, w * 0.3, h / 2]); c.clip(); c.fillStyle = o.color2; for (let i = 0; i < 3; i++) c.fillRect(-w, -h * 0.14 + i * h * 0.24, w * 2, h * 0.1); c.restore();
  rr(c, -w * 0.24, -h * 0.3, w * 0.48, h * 0.05, 2); fs(c, lit(col, -0.3), ol, 4); rr(c, -w * 0.14, -h * 0.42, w * 0.28, h * 0.12, 3); fs(c, '#fff3b0', ol, lw * 0.8); pg(c, [-w * 0.2, -h * 0.42, 0, -h / 2, w * 0.2, -h * 0.42]); fs(c, o.color2, lit(o.color2, -0.55), lw * 0.8);
};
ART['sc-boat'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = deco(c, w, h); c.save(); c.rotate(Math.sin(t * 1.6) * 0.04);
  line(c, 0, h * 0.2, 0, -h / 2, '#6e4a2a', lw * 1.2); pg(c, [w * 0.03, -h * 0.46, w * 0.36, h * 0.1, w * 0.03, h * 0.1]); fs(c, o.color2, lit(o.color2, -0.4), lw * 0.8); pg(c, [-w * 0.03, -h * 0.3, -w * 0.26, h * 0.1, -w * 0.03, h * 0.1]); fs(c, lit(o.color2, -0.1), lit(o.color2, -0.4), lw * 0.8);
  pg(c, [-w / 2, h * 0.18, w / 2, h * 0.18, w * 0.34, h / 2, -w * 0.34, h / 2]); fs(c, col, ol, lw); rr(c, -w * 0.46, h * 0.18, w * 0.92, h * 0.07, 2); fs(c, lit(col, 0.25)); c.restore();
};
ART['sc-shell'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.5); c.beginPath(); c.moveTo(0, h / 2); c.bezierCurveTo(-w * 0.7, h * 0.2, -w * 0.5, -h * 0.6, 0, -h / 2); c.bezierCurveTo(w * 0.5, -h * 0.6, w * 0.7, h * 0.2, 0, h / 2); fs(c, col, ol, 5);
  for (let i = -2; i <= 2; i++) line(c, 0, h * 0.44, i * w * 0.16, -h * 0.34 + Math.abs(i) * h * 0.08, lit(col, -0.25), 4); el(c, 0, h * 0.44, w * 0.1, h * 0.07); fs(c, o.color2, ol, 4);
};
ART['sc-chest'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.6), lw = deco(c, w, h);
  starPath(c, 0, -h * 0.34, w * 0.12, w * 0.05, 4, t * 2); fs(c, alpha('#fff3b0', 0.6 + Math.sin(t * 5) * 0.4));
  rr(c, -w / 2, -h * 0.06, w, h * 0.56, 6); fs(c, col, ol, lw); c.beginPath(); c.moveTo(-w / 2, 0); c.bezierCurveTo(-w / 2, -h * 0.5, w / 2, -h * 0.5, w / 2, 0); c.closePath(); fs(c, lit(col, 0.1), ol, lw);
  for (const x of [-0.32, 0.32]) { rr(c, x * w - 7, -h * 0.34, 14, h * 0.84, 2); fs(c, o.color2, lit(o.color2, -0.5), 3); } rr(c, -w * 0.08, -h * 0.04, w * 0.16, h * 0.2, 4); fs(c, o.color2, lit(o.color2, -0.5), 4);
};
ART['sc-rocket'] = function (c, w, h, o, t) {
  const col = o.color, ol = lit(col, -0.55), lw = deco(c, w, h);
  for (const sx of [-1, 1]) { pg(c, [sx * w * 0.2, h * 0.1, sx * w * 0.5, h * 0.44, sx * w * 0.2, h * 0.36]); fs(c, o.color2, lit(o.color2, -0.55), lw); }
  c.beginPath(); c.moveTo(0, -h / 2); c.bezierCurveTo(w * 0.4, -h * 0.2, w * 0.3, h * 0.2, w * 0.22, h * 0.4); c.lineTo(-w * 0.22, h * 0.4); c.bezierCurveTo(-w * 0.3, h * 0.2, -w * 0.4, -h * 0.2, 0, -h / 2); fs(c, col, ol, lw);
  el(c, 0, -h * 0.1, w * 0.13, w * 0.13); fs(c, '#35c3e8', ol, lw * 0.8); rr(c, -w * 0.16, h * 0.4, w * 0.32, h * 0.1, 3); fs(c, '#3b4450');
};
ART['sc-gear'] = function (c, w, h, o, t) {
  const r = Math.min(w, h) / 2, col = o.color; c.save(); c.rotate(t * 0.8);
  c.beginPath(); for (let i = 0; i < 24; i++) { const a = i * TAU / 24, rad = i % 2 ? r : r * 0.8; c.lineTo(Math.cos(a - 0.07) * rad, Math.sin(a - 0.07) * rad); c.lineTo(Math.cos(a + 0.07) * rad, Math.sin(a + 0.07) * rad); } c.closePath(); fs(c, col, lit(col, -0.55), 5);
  el(c, 0, 0, r * 0.5, r * 0.5); fs(c, lit(col, -0.25), lit(col, -0.55), 4); el(c, 0, 0, r * 0.16, r * 0.16); fs(c, o.color2); c.restore();
};
ART['sc-neon'] = function (c, w, h, o, t) {
  const col = o.color, on = Math.sin(t * 3) > -0.8 ? 1 : 0.35;
  rr(c, -w / 2, -h / 2, w, h, 10); fs(c, '#15161a', '#3b3e43', 6); c.save(); c.globalAlpha *= on; rr(c, -w / 2 + 14, -h / 2 + 14, w - 28, h - 28, 6); fs(c, null, alpha(col, 0.35), 18); fs(c, null, col, 7);
  c.font = '800 ' + Math.round(h * 0.42) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineWidth = 12; c.strokeStyle = alpha(o.color2, 0.35); const txt = String(o.text || 'OPEN'); c.strokeText(txt, 0, 4, w - 60); c.fillStyle = o.color2; c.fillText(txt, 0, 4, w - 60); c.restore();
};
ART['sc-igloo'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.35), lw = deco(c, w, h);
  c.beginPath(); c.moveTo(-w / 2, h / 2); c.bezierCurveTo(-w / 2, -h * 0.72, w / 2, -h * 0.72, w / 2, h / 2); c.closePath(); fs(c, col, ol, lw);
  c.save(); c.clip(); c.strokeStyle = lit(col, -0.2); c.lineWidth = 4; for (let j = 0; j < 5; j++) { const y = h / 2 - j * h * 0.2; c.beginPath(); c.moveTo(-w, y); c.lineTo(w, y); c.stroke(); for (let x = -w / 2 + (j % 2 ? 40 : 0); x < w / 2; x += 80) { c.beginPath(); c.moveTo(x, y); c.lineTo(x, y - h * 0.2); c.stroke(); } } c.restore();
  c.beginPath(); c.moveTo(-w * 0.16, h / 2); c.lineTo(-w * 0.16, h * 0.2); c.arc(0, h * 0.2, w * 0.16, Math.PI, 0); c.lineTo(w * 0.16, h / 2); c.closePath(); fs(c, '#22303f', ol, lw);
};
ART['sc-lollipop'] = function (c, w, h, o, t) {
  const r = Math.min(w, h * 0.5) / 2; rr(c, -6, -h * 0.1, 12, h * 0.6, 4); fs(c, '#f4f1ea', '#9a9c9f', 4);
  c.save(); c.translate(0, -h / 2 + r); el(c, 0, 0, r, r); fs(c, o.color, lit(o.color, -0.5), 5); c.rotate(t * 0.5); c.beginPath(); for (let a = 0; a < 14; a += 0.25) c.lineTo(Math.cos(a) * r * a / 15, Math.sin(a) * r * a / 15); fs(c, null, o.color2, r * 0.16); c.restore();
};
ART['sc-totem'] = function (c, w, h, o) {
  const cols = [o.color, o.color2, lit(o.color, -0.2)], ol = lit(o.color, -0.6);
  for (let i = 0; i < 3; i++) { const y = -h / 2 + i * h / 3; rr(c, -w * (0.36 + (i === 1 ? 0.14 : 0)), y, w * (0.72 + (i === 1 ? 0.28 : 0)), h / 3, 8); fs(c, cols[i], ol, 5); for (const x of [-0.16, 0.16]) { el(c, x * w, y + h * 0.12, w * 0.08, w * 0.08); fs(c, '#ffffff', ol, 4); el(c, x * w, y + h * 0.12, w * 0.03, w * 0.03); fs(c, ol); } rr(c, -w * 0.18, y + h * 0.22, w * 0.36, h * 0.05, 3); fs(c, ol); }
};
ART['sc-pyramid'] = function (c, w, h, o) {
  const col = o.color, ol = lit(col, -0.5); pg(c, [-w / 2, h / 2, 0, -h / 2, w / 2, h / 2]); fs(c, col, ol, 6); pg(c, [0, -h / 2, w / 2, h / 2, w * 0.12, h / 2]); fs(c, 'rgba(0,0,0,.16)');
  c.save(); pg(c, [-w / 2, h / 2, 0, -h / 2, w / 2, h / 2]); c.clip(); c.strokeStyle = lit(col, -0.2); c.lineWidth = 4; for (let y = -h / 2 + 50; y < h / 2; y += 50) { c.beginPath(); c.moveTo(-w, y); c.lineTo(w, y); c.stroke(); } c.restore();
  rr(c, -w * 0.05, h * 0.28, w * 0.1, h * 0.22, 3); fs(c, o.color2);
};

/* ---------- more shapes ---------- */
const shp = (c, o, w, h) => fs(c, o.color, lit(o.color, -0.55), olw(w, h));
ART['sh-arrow'] = function (c, w, h, o) { pg(c, [-w / 2, -h * 0.2, w * 0.1, -h * 0.2, w * 0.1, -h / 2, w / 2, 0, w * 0.1, h / 2, w * 0.1, h * 0.2, -w / 2, h * 0.2]); shp(c, o, w, h); };
ART['sh-heart'] = function (c, w, h, o) { heartPath(c, w, h); shp(c, o, w, h); };
ART['sh-diamond'] = function (c, w, h, o) { pg(c, [0, -h / 2, w / 2, 0, 0, h / 2, -w / 2, 0]); shp(c, o, w, h); };
ART['sh-ring'] = function (c, w, h, o) { const k = Math.min(w, h) * 0.16; c.beginPath(); c.ellipse(0, 0, w / 2 - k / 2, h / 2 - k / 2, 0, 0, TAU); fs(c, null, lit(o.color, -0.55), k + olw(w, h) * 2); fs(c, null, o.color, k); };
ART['sh-bubble'] = function (c, w, h, o) {
  c.beginPath(); c.moveTo(-w / 2 + 20, -h / 2); c.lineTo(w / 2 - 20, -h / 2); c.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + 20); c.lineTo(w / 2, h * 0.2); c.quadraticCurveTo(w / 2, h * 0.3, w / 2 - 20, h * 0.3); c.lineTo(-w * 0.1, h * 0.3); c.lineTo(-w * 0.3, h / 2); c.lineTo(-w * 0.26, h * 0.3); c.lineTo(-w / 2 + 20, h * 0.3); c.quadraticCurveTo(-w / 2, h * 0.3, -w / 2, h * 0.2); c.lineTo(-w / 2, -h / 2 + 20); c.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + 20, -h / 2); c.closePath(); shp(c, o, w, h);
  if (o.text) { c.font = '700 ' + Math.round(h * 0.3) + 'px ' + FONT; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = o.color2; c.fillText(String(o.text), 0, -h * 0.1, w - 50); }
};
ART['sh-panel'] = function (c, w, h, o) { const g = c.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, o.color); g.addColorStop(1, o.color2); rr(c, -w / 2, -h / 2, w, h, 0); fs(c, g); };
ART['sh-cross'] = function (c, w, h, o) { const a = w * 0.17, b = h * 0.17; pg(c, [-a, -h / 2, a, -h / 2, a, -b, w / 2, -b, w / 2, b, a, b, a, h / 2, -a, h / 2, -a, b, -w / 2, b, -w / 2, -b, -a, -b]); shp(c, o, w, h); };
ART['sh-half'] = function (c, w, h, o) { c.beginPath(); c.ellipse(0, h / 2, w / 2, h, 0, Math.PI, 0); c.closePath(); shp(c, o, w, h); };
ART['sh-cloud'] = function (c, w, h, o) { c.beginPath(); c.moveTo(-w * 0.3, h * 0.4); c.bezierCurveTo(-w * 0.62, h * 0.4, -w * 0.56, -h * 0.14, -w * 0.3, -h * 0.1); c.bezierCurveTo(-w * 0.3, -h * 0.6, w * 0.14, -h * 0.6, w * 0.16, -h * 0.2); c.bezierCurveTo(w * 0.56, -h * 0.3, w * 0.62, h * 0.4, w * 0.3, h * 0.4); c.closePath(); shp(c, o, w, h); };
ART['sh-bolt'] = function (c, w, h, o) { pg(c, [w * 0.14, -h / 2, -w * 0.4, h * 0.08, -w * 0.02, h * 0.08, -w * 0.16, h / 2, w * 0.4, -h * 0.1, w * 0.02, -h * 0.1]); shp(c, o, w, h); };

/* ---------- catalog: the new pieces ---------- */
const HEROES2 = [['hero-cat', 'Cat', '#f2a23c', '#ffffff'], ['hero-panda', 'Panda', '#f4f1ea', '#22242c'], ['hero-bunny', 'Bunny', '#e9e2f5', '#ff9fb5'], ['hero-ninja', 'Ninja', '#2c3142', '#e5372b'], ['hero-wizard', 'Wizard', '#6b4fd6', '#ffd23f'], ['hero-pirate', 'Pirate', '#b5553c', '#ffd23f'], ['hero-royal', 'Royal', '#c0392b', '#ffd23f'], ['hero-alien', 'Alien', '#69d86a', '#ff6bd6'], ['hero-miner', 'Miner', '#4a7bd0', '#ffc93c'], ['hero-diver', 'Diver', '#f2f4f8', '#2b6fa8']];
const MORE = HEROES2.map(a => ({ id: a[0], name: a[1], cat: 'Heroes', w: 92, h: 124, role: 'player', color: a[2], color2: a[3] })).concat([
  { id: 'hero-car', name: 'Car', cat: 'Heroes', w: 170, h: 100, role: 'player', steer: 1, color: '#e5372b', color2: '#bfe6ff' },
  { id: 'hero-sub', name: 'Submarine', cat: 'Heroes', w: 170, h: 110, role: 'player', color: '#ffc93c', color2: '#35c3e8' },
  { id: 'hero-ufo', name: 'Saucer', cat: 'Heroes', w: 160, h: 110, role: 'player', color: '#9aa7b8', color2: '#7be3ff' },

  { id: 'en-turret', name: 'Turret', cat: 'Enemies', w: 130, h: 110, role: 'enemy', color: '#6f7c8f', color2: '#ff4d4d', p: { move: 'turret', speed: 0, stomp: false, hp: 2, rate: 2.2, aim: true } },
  { id: 'en-frog', name: 'Hopper', cat: 'Enemies', w: 110, h: 90, role: 'enemy', color: '#57c27a', color2: '#ffffff', p: { move: 'hop', speed: 260, stomp: true } },
  { id: 'en-ram', name: 'Charger', cat: 'Enemies', w: 150, h: 110, role: 'enemy', color: '#a8744a', color2: '#f3e6cf', p: { move: 'charge', speed: 200, stomp: true, hp: 2 } },
  { id: 'en-fish', name: 'Piranha', cat: 'Enemies', w: 130, h: 90, role: 'enemy', color: '#e85f5f', color2: '#ffffff', p: { move: 'fly', speed: 260, range: 360, stomp: false } },
  { id: 'en-bee', name: 'Bee', cat: 'Enemies', w: 110, h: 90, role: 'enemy', color: '#ffc93c', color2: '#ffffff', p: { move: 'fly', speed: 340, range: 300, stomp: true } },
  { id: 'en-snail', name: 'Snail', cat: 'Enemies', w: 120, h: 90, role: 'enemy', color: '#c98a4a', color2: '#e8d38a', p: { move: 'patrol', speed: 80, stomp: true, hp: 2 } },
  { id: 'en-golem', name: 'Golem', cat: 'Enemies', w: 220, h: 260, role: 'enemy', color: '#8c939c', color2: '#7be3ff', p: { move: 'patrol', speed: 120, stomp: true, hp: 4 } },
  { id: 'en-spider', name: 'Spider', cat: 'Enemies', w: 110, h: 100, role: 'enemy', color: '#3a3350', color2: '#ff4d4d', p: { move: 'still', speed: 0, stomp: true }, m: { type: 'slide', dx: 0, dy: 360, period: 3, spin: 90 } },
  { id: 'en-jelly', name: 'Jellyfish', cat: 'Enemies', w: 110, h: 130, role: 'enemy', color: '#e85fd0', color2: '#ffffff', p: { move: 'still', speed: 0, stomp: false }, m: { type: 'bob', dx: 0, dy: 90, period: 3.4, spin: 90 } },
  { id: 'en-bird', name: 'Swooper', cat: 'Enemies', w: 130, h: 90, role: 'enemy', color: '#4a7bd0', color2: '#ffc93c', p: { move: 'swoop', speed: 420, stomp: true } },
  { id: 'en-wisp', name: 'Wisp', cat: 'Enemies', w: 100, h: 110, role: 'enemy', color: '#7be3ff', color2: '#ffffff', p: { move: 'chase', speed: 200, stomp: false } },
  { id: 'en-guard', name: 'Guard bot', cat: 'Enemies', w: 120, h: 160, role: 'enemy', color: '#7d8a99', color2: '#ff4d4d', p: { move: 'patrol', speed: 180, stomp: true, hp: 3 } },

  { id: 't-ice', name: 'Ice', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#9fd6f2', color2: '#3f8fd0', p: { surface: 'ice' } },
  { id: 't-rock', name: 'Cave rock', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#5b5560', color2: '#ffffff' },
  { id: 't-lavarock', name: 'Lava rock', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#3a2a2c', color2: '#ff7a2f' },
  { id: 't-tech', name: 'Tech panel', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#3d4a5c', color2: '#35e0c3' },
  { id: 't-candy', name: 'Candy', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#f291b8', color2: '#fff3fa' },
  { id: 't-leaf', name: 'Jungle stone', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#7b8a6a', color2: '#3fae5a' },
  { id: 't-cobble', name: 'Cobbles', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#8a8f99', color2: '#ffffff' },
  { id: 't-marble', name: 'Marble', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#e9e6ee', color2: '#a79fc0' },
  { id: 't-moon', name: 'Moon rock', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#a9adb8', color2: '#ffffff' },
  { id: 't-checker', name: 'Checkers', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#f4f1ea', color2: '#22242c' },
  { id: 't-gold', name: 'Gold', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#e6b422', color2: '#ffffff' },
  { id: 't-roof', name: 'Roof tiles', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#b5553c', color2: '#ffffff' },
  { id: 't-glass', name: 'Glass', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#9fe3ff', color2: '#ffffff' },
  { id: 't-pipe', name: 'Pipe', cat: 'Ground', w: 120, h: 240, role: 'solid', tile: 1, color: '#3fae5a', color2: '#ffffff' },
  { id: 't-belt', name: 'Conveyor', cat: 'Ground', w: 360, h: 60, role: 'solid', tile: 1, color: '#4a4f58', color2: '#f2b233', p: { surface: 'beltR' } },
  { id: 't-mud', name: 'Mud', cat: 'Ground', w: 120, h: 120, role: 'solid', tile: 1, color: '#7a5636', color2: '#9a744e', p: { surface: 'sticky' } },
  { id: 't-jelly', name: 'Bouncy jelly', cat: 'Ground', w: 240, h: 120, role: 'solid', tile: 1, color: '#e85fd0', color2: '#ffffff', p: { surface: 'bouncy' } },
  { id: 't-crumble', name: 'Crumbling block', cat: 'Ground', w: 120, h: 60, role: 'crumble', tile: 1, color: '#c9a777', color2: '#ffffff', p: { delay: 0.5, back: 4 } },
  { id: 't-break', name: 'Breakable block', cat: 'Ground', w: 120, h: 120, role: 'breakable', tile: 1, color: '#c9744a', color2: '#7a3a22', p: { drop: 'none' } },
  { id: 't-bonus', name: 'Bonus block', cat: 'Ground', w: 120, h: 120, role: 'breakable', tile: 1, color: '#f2b233', color2: '#fff3b0', p: { drop: 'coin' } },
  { id: 't-girder', name: 'Girder', cat: 'Ground', w: 360, h: 44, role: 'platform', tile: 1, color: '#c0563c', color2: '#7a2f20' },
  { id: 't-mesh', name: 'Grate', cat: 'Ground', w: 360, h: 36, role: 'platform', tile: 1, color: '#8f98a3', color2: '#c9d1d9' },
  { id: 't-log', name: 'Log', cat: 'Ground', w: 360, h: 60, role: 'platform', tile: 1, color: '#9b6a44', color2: '#e3bd76' },
  { id: 't-lily', name: 'Lily pad', cat: 'Ground', w: 200, h: 40, role: 'platform', color: '#57c27a', color2: '#ff9fb5' },
  { id: 't-shroom', name: 'Bounce shroom', cat: 'Ground', w: 240, h: 150, role: 'platform', color: '#e5372b', color2: '#f3e6cf', p: { surface: 'bouncy' } },

  { id: 'it-cherry', name: 'Cherries', cat: 'Pick-ups', w: 80, h: 84, role: 'coin', color: '#e5372b', color2: '#3f9e4a', p: { points: 20 } },
  { id: 'it-battery', name: 'Battery', cat: 'Pick-ups', w: 64, h: 96, role: 'coin', color: '#57e08a', color2: '#ffd23f', p: { points: 30 } },
  { id: 'it-ruby', name: 'Ruby', cat: 'Pick-ups', w: 80, h: 80, role: 'coin', color: '#e5375a', color2: '#ffffff', p: { points: 75 } },
  { id: 'it-pearl', name: 'Pearl', cat: 'Pick-ups', w: 100, h: 84, role: 'coin', color: '#f6f0ff', color2: '#e58fb5', p: { points: 150 } },
  { id: 'it-medal', name: 'Medal', cat: 'Pick-ups', w: 90, h: 120, role: 'coin', color: '#ffc93c', color2: '#e5372b', p: { points: 250 } },
  { id: 'it-crown', name: 'Crown', cat: 'Pick-ups', w: 110, h: 90, role: 'coin', color: '#ffc93c', color2: '#e5375a', p: { points: 500 } },

  { id: 'pu-shield', name: 'Shield', cat: 'Power-ups', w: 96, h: 96, role: 'powerup', color: '#3f9bff', color2: '#ffffff', p: { kind: 'shield', secs: 0 } },
  { id: 'pu-boots', name: 'Speed boots', cat: 'Power-ups', w: 96, h: 96, role: 'powerup', color: '#ff8a3c', color2: '#ffffff', p: { kind: 'speed', secs: 8 } },
  { id: 'pu-magnet', name: 'Coin magnet', cat: 'Power-ups', w: 96, h: 96, role: 'powerup', color: '#e5372b', color2: '#ffffff', p: { kind: 'magnet', secs: 10 } },
  { id: 'pu-power', name: 'Power star', cat: 'Power-ups', w: 96, h: 96, role: 'powerup', color: '#ffd23f', color2: '#ffffff', p: { kind: 'star', secs: 8 } },
  { id: 'pu-feather', name: 'High jump', cat: 'Power-ups', w: 96, h: 96, role: 'powerup', color: '#7be3ff', color2: '#ffffff', p: { kind: 'feather', secs: 10 } },
  { id: 'pu-blaster', name: 'Blaster', cat: 'Power-ups', w: 96, h: 96, role: 'powerup', color: '#57c27a', color2: '#ffffff', p: { kind: 'blaster', secs: 12 } },
  { id: 'pu-jet', name: 'Jet pack', cat: 'Power-ups', w: 96, h: 96, role: 'powerup', color: '#c9d1d9', color2: '#ffffff', p: { kind: 'jet', secs: 6 } },
  { id: 'pu-freeze', name: 'Freeze', cat: 'Power-ups', w: 96, h: 96, role: 'powerup', color: '#35c3e8', color2: '#ffffff', p: { kind: 'freeze', secs: 6 } },
  { id: 'pu-double', name: 'Double points', cat: 'Power-ups', w: 96, h: 96, role: 'powerup', color: '#e85fd0', color2: '#ffffff', p: { kind: 'double', secs: 15 } },
  { id: 'pu-clock', name: 'Extra time', cat: 'Power-ups', w: 96, h: 96, role: 'powerup', color: '#f2b233', color2: '#ffffff', p: { kind: 'time', secs: 15 } },

  { id: 'mc-switch', name: 'Floor switch', cat: 'Machines', w: 120, h: 44, role: 'switch', color: '#6f7c8f', color2: '#ffffff', p: { channel: 'A', mode: 'hold', secs: 5 } },
  { id: 'mc-lever', name: 'Lever', cat: 'Machines', w: 100, h: 110, role: 'switch', color: '#6f7c8f', color2: '#ffffff', p: { channel: 'A', mode: 'toggle', secs: 5 } },
  { id: 'mc-timer', name: 'Timer button', cat: 'Machines', w: 100, h: 100, role: 'switch', color: '#6f7c8f', color2: '#ffffff', p: { channel: 'A', mode: 'timer', secs: 5 } },
  { id: 'mc-gate', name: 'Gate', cat: 'Machines', w: 60, h: 240, role: 'gate', tile: 1, color: '#8f98a3', color2: '#ffffff', p: { channel: 'A', invert: false, need: 0 } },
  { id: 'mc-coingate', name: 'Coin gate', cat: 'Machines', w: 120, h: 240, role: 'gate', color: '#6b4fd6', color2: '#ffc93c', p: { channel: 'A', invert: false, need: 5 } },
  { id: 'mc-valve', name: 'One-way door', cat: 'Machines', w: 60, h: 240, role: 'valve', tile: 1, color: '#35c3e8', color2: '#ffffff' },
  { id: 'mc-tele', name: 'Teleporter', cat: 'Machines', w: 150, h: 170, role: 'teleport', color: '#3d4a5c', color2: '#ffffff', p: { channel: 'A' } },
  { id: 'mc-fan', name: 'Fan', cat: 'Machines', w: 240, h: 720, role: 'fan', tile: 1, color: '#6f7c8f', color2: '#e9f6ff', p: { power: 1 } },
  { id: 'mc-cannon', name: 'Launcher', cat: 'Machines', w: 130, h: 150, role: 'spring', color: '#3d4a5c', color2: '#f2b233', p: { power: 2.4 } },
  { id: 'mc-bumper', name: 'Bumper', cat: 'Machines', w: 130, h: 130, role: 'spring', color: '#e85fd0', color2: '#ffffff', p: { power: 1.2, radial: true } },
  { id: 'mc-crate', name: 'Push crate', cat: 'Machines', w: 120, h: 120, role: 'crate', color: '#c99857', color2: '#8f98a3' },
  { id: 'mc-ladder', name: 'Ladder', cat: 'Machines', w: 90, h: 360, role: 'ladder', tile: 1, color: '#b98450', color2: '#e3bd76' },
  { id: 'mc-vine', name: 'Climbing vine', cat: 'Machines', w: 90, h: 360, role: 'ladder', tile: 1, color: '#3fae5a', color2: '#7bd66a' },
  { id: 'mc-rope', name: 'Rope', cat: 'Machines', w: 60, h: 360, role: 'ladder', tile: 1, color: '#d7b77a', color2: '#b5553c' },
  { id: 'mc-laser', name: 'Laser', cat: 'Machines', w: 480, h: 50, role: 'hazard', tile: 1, color: '#ff3b5c', color2: '#6f7c8f', p: { on: 1.6, off: 1.6, drop: false } },
  { id: 'mc-crusher', name: 'Crusher', cat: 'Machines', w: 240, h: 200, role: 'hazard', color: '#6f7c8f', color2: '#ff4d4d', m: { type: 'slide', dx: 0, dy: 360, period: 2.6, spin: 90 } },
  { id: 'mc-icicle', name: 'Icicle', cat: 'Machines', w: 100, h: 130, role: 'hazard', color: '#bfe9ff', color2: '#ffffff', p: { on: 0, off: 0, drop: true } },
  { id: 'mc-mine', name: 'Mine', cat: 'Machines', w: 100, h: 100, role: 'hazard', color: '#3d4a5c', color2: '#ff4d4d', p: { on: 0, off: 0, drop: false, mine: true } },
  { id: 'mc-pit', name: 'Pit', cat: 'Machines', w: 120, h: 120, role: 'hazard', tile: 1, color: '#5b5560', color2: '#ffffff', p: { on: 0, off: 0, drop: false, fill: true } },
  { id: 'mc-nest', name: 'Enemy nest', cat: 'Machines', w: 170, h: 130, role: 'spawner', color: '#7a5636', color2: '#ff4d4d', p: { kind: 'en-slime', every: 5, max: 3 } },
  { id: 'fl-ice', name: 'Ice floor', cat: 'Machines', w: 240, h: 240, role: 'floor', tile: 1, color: '#9fd6f2', color2: '#ffffff', p: { surface: 'ice' } },
  { id: 'fl-belt', name: 'Belt floor', cat: 'Machines', w: 240, h: 240, role: 'floor', tile: 1, color: '#4a4f58', color2: '#f2b233', p: { surface: 'belt' } },
  { id: 'fl-mud', name: 'Mud floor', cat: 'Machines', w: 240, h: 240, role: 'floor', tile: 1, color: '#7a5636', color2: '#9a744e', p: { surface: 'sticky' } }
]);
const SCEN2 = [['sc-palm', 'Palm', 300, 420, '#3fae5a', '#b98450'], ['sc-deadtree', 'Bare tree', 300, 380, '#6b5a4c', '#ffffff'], ['sc-maple', 'Autumn tree', 300, 380, '#e8792f', '#7a4f2b'], ['sc-vines', 'Hanging vines', 300, 260, '#3fae5a', '#ffffff'], ['sc-stalactite', 'Stalactites', 300, 180, '#6b6270', '#ffffff'],
  ['sc-column', 'Column', 130, 420, '#d9d4c7', '#57c27a'], ['sc-statue', 'Statue', 200, 320, '#b9c2cc', '#ffd23f'], ['sc-barrel', 'Barrel', 110, 140, '#b98450', '#6f7c8f'], ['sc-windmill', 'Windmill', 360, 520, '#e8d8b8', '#b5553c'], ['sc-tent', 'Tent', 320, 240, '#e5a23c', '#e5372b'],
  ['sc-campfire', 'Campfire', 150, 130, '#8a5a30', '#ffb13b'], ['sc-banner', 'Banner', 220, 360, '#3f6fd6', '#ffd23f'], ['sc-arrow', 'Arrow sign', 200, 180, '#c99857', '#ffffff'], ['sc-coral', 'Coral', 220, 240, '#ff7a8a', '#ffffff'], ['sc-seaweed', 'Seaweed', 160, 300, '#2f9e6a', '#57c27a'],
  ['sc-asteroid', 'Asteroid', 260, 220, '#7a7480', '#ffffff'], ['sc-satellite', 'Satellite', 360, 200, '#c9d1d9', '#3f6fd6'], ['sc-terminal', 'Computer', 200, 220, '#4a5568', '#57e08a'], ['sc-building', 'Building', 420, 700, '#4a4f6b', '#ffe08a'], ['sc-snowman', 'Snowman', 180, 280, '#f4f8ff', '#ff8a3c'],
  ['sc-candycane', 'Candy cane', 140, 280, '#e5372b', '#ffffff'], ['sc-pumpkin', 'Pumpkin', 170, 150, '#f2892f', '#ffe08a'], ['sc-grave', 'Gravestone', 130, 170, '#8c939c', '#4fae56'], ['sc-well', 'Well', 220, 280, '#9a9aa5', '#8a5a30'], ['sc-bench', 'Bench', 260, 130, '#b98450', '#3b4450'],
  ['sc-cone', 'Traffic cone', 90, 120, '#ff7a2f', '#ffffff'], ['sc-lighthouse', 'Lighthouse', 260, 640, '#f4f1ea', '#e5372b'], ['sc-boat', 'Boat', 320, 300, '#b5553c', '#f4f1ea'], ['sc-shell', 'Shell', 110, 100, '#ffc2d4', '#ffffff'], ['sc-chest', 'Treasure chest', 180, 150, '#a8744a', '#ffc93c'],
  ['sc-rocket', 'Rocket', 220, 420, '#f2f4f8', '#e5372b'], ['sc-gear', 'Gear', 240, 240, '#8f98a3', '#f2b233'], ['sc-neon', 'Neon sign', 360, 170, '#e85fd0', '#7be3ff'], ['sc-igloo', 'Igloo', 340, 220, '#e9f4ff', '#ffffff'], ['sc-lollipop', 'Lollipop', 130, 300, '#e85fd0', '#ffffff'],
  ['sc-totem', 'Totem', 150, 400, '#c0563c', '#e9c46a'], ['sc-pyramid', 'Pyramid', 700, 480, '#e3bd76', '#5a3d1e']];
for (const a of SCEN2) MORE.push({ id: a[0], name: a[1], cat: 'Scenery', w: a[2], h: a[3], role: 'none', color: a[4], color2: a[5], text: a[0] === 'sc-neon' ? 'OPEN' : undefined, tile: a[0] === 'sc-vines' || a[0] === 'sc-stalactite' ? 1 : undefined });
const SHAPE2 = [['sh-arrow', 'Arrow', 240, 140, '#f2b233'], ['sh-heart', 'Heart shape', 160, 150, '#ff4d6d'], ['sh-diamond', 'Diamond', 160, 200, '#35c3e8'], ['sh-ring', 'Ring', 180, 180, '#ffd23f'], ['sh-bubble', 'Speech bubble', 420, 220, '#ffffff'],
  ['sh-panel', 'Fade panel', 480, 240, '#3f6fd6'], ['sh-cross', 'Cross', 160, 160, '#57c27a'], ['sh-half', 'Half circle', 240, 120, '#8e5cf7'], ['sh-cloud', 'Cloud shape', 300, 170, '#ffffff'], ['sh-bolt', 'Lightning', 140, 220, '#ffd23f']];
for (const a of SHAPE2) MORE.push({ id: a[0], name: a[1], cat: 'Shapes', w: a[2], h: a[3], role: 'none', color: a[4], color2: a[0] === 'sh-panel' ? '#17181a' : '#22242c', text: a[0] === 'sh-bubble' ? 'Hi!' : undefined });
for (const a of MORE) { CATALOG.push(a); CAT_BY_ID[a.id] = a; }
CAT_BY_ID['lv-water'].role = 'water';

/* ---------- behaviours added in the big update ---------- */
Object.assign(ROLES.player.p, { wallJump: false, dash: false, glide: false, pound: false, sword: false, autoRun: false });
ROLES.solid.p = { surface: 'normal' }; ROLES.platform.p = { surface: 'normal' };
Object.assign(ROLES.enemy.p, { hp: 1, rate: 2.2, aim: true, split: false });
ROLES.hazard.p = { on: 0, off: 0, drop: false };
Object.assign(ROLES.goal.p, { needFoes: false, needScore: 0 });
Object.assign(ROLES, {
  ladder: { name: 'Ladder', help: 'Hold Up or Down to climb. Jump to let go.' },
  water: { name: 'Water', help: 'The player swims here: tap jump to stroke upward.' },
  crumble: { name: 'Crumbling block', help: 'Falls away shortly after the player lands on it, then comes back.', p: { delay: 0.5, back: 4 } },
  breakable: { name: 'Breakable block', help: 'Breaks when hit from below, dashed into, pounded or shot.', p: { drop: 'none' } },
  crate: { name: 'Pushable crate', help: 'The player pushes it. It holds floor switches down and fills pits.' },
  'switch': { name: 'Switch', help: 'Turns its channel on. Gates on the same channel open.', p: { channel: 'A', mode: 'hold', secs: 5 } },
  gate: { name: 'Gate', help: 'Solid until its channel is on, or until enough collectibles are found.', p: { channel: 'A', invert: false, need: 0 } },
  valve: { name: 'One-way door', help: 'Lets the player through in the direction it points only. Flip it to reverse.' },
  teleport: { name: 'Teleporter', help: 'Sends the player to the next teleporter on the same channel.', p: { channel: 'A' } },
  fan: { name: 'Wind', help: 'Blows the player the way it points. Its box is the area it reaches.', p: { power: 1 } },
  powerup: { name: 'Power-up', help: 'Gives the player a power for a while.', p: { kind: 'shield', secs: 8 } },
  floor: { name: 'Floor effect', help: 'Top-down levels: ice, mud or a moving belt under the player. Turn a belt to aim it.', p: { surface: 'ice' } },
  spawner: { name: 'Enemy nest', help: 'Sends out a new enemy every few seconds, up to a limit.', p: { kind: 'en-slime', every: 5, max: 3 } }
});

/* ---------- backdrops built from layers ---------- */
const LAY = {
  ridge(c, L, px, vy) { ridge(c, px(L.p) + (L.o || 0), L.y + vy, L.a, L.f1 || 0.0011, L.f2 || 0.0027, L.c, L.sharp); },
  mesa(c, L, px, vy) { const off = px(L.p) + (L.o || 0), sp = L.s || 560, first = Math.floor(off / sp) - 1; c.fillStyle = L.c; for (let i = first; i < first + VW / sp + 3; i++) { const x = i * sp - off, hh = L.a * (0.4 + hash(i, 61) * 0.6), ww = sp * (0.45 + hash(i, 62) * 0.4); pg(c, [x - 50, L.y + vy, x, L.y + vy - hh, x + ww, L.y + vy - hh, x + ww + 50, L.y + vy]); c.fill(); } c.fillRect(0, L.y + vy - 2, VW, VH); },
  skyline(c, L, px, vy, t) { const off = px(L.p) + (L.o || 0), sp = L.s || 260, first = Math.floor(off / sp) - 1; for (let i = first; i < first + VW / sp + 3; i++) { const x = i * sp - off, bw = sp * (0.6 + hash(i, 71) * 0.36), bh = L.a * (0.35 + hash(i, 72) * 0.65), y = VH + vy - bh; c.fillStyle = L.c; c.fillRect(x, y, bw, bh + 400); if (L.w) { c.fillStyle = L.w; for (let wy = y + 40; wy < VH; wy += 70) for (let wx = x + 24; wx < x + bw - 30; wx += 56) if (hash(Math.round(wx + i * 977), Math.round(wy)) > 0.55) c.fillRect(wx, wy, 26, 34); } } },
  trees(c, L, px, vy, t) { const off = px(L.p) + (L.o || 0), sp = L.s || 240, first = Math.floor(off / sp) - 1, base = VH + vy - (L.b || 0); c.fillStyle = L.c; for (let i = first; i < first + VW / sp + 3; i++) { const x = i * sp - off + hash(i, 81) * sp * 0.4, hh = L.a * (0.55 + hash(i, 82) * 0.45);
    if (L.kind === 'round') { c.fillRect(x - 14, base - hh, 28, hh); el(c, x, base - hh, hh * 0.42, hh * 0.46); c.fill(); }
    else if (L.kind === 'palm') { c.fillRect(x - 12, base - hh, 24, hh); for (let k = 0; k < 5; k++) { c.save(); c.translate(x, base - hh); c.rotate(-2.4 + k * 0.9); el(c, hh * 0.24, 0, hh * 0.26, hh * 0.06); c.fill(); c.restore(); } }
    else if (L.kind === 'dead') { c.strokeStyle = L.c; c.lineWidth = 22; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, base); c.lineTo(x, base - hh * 0.6); c.lineTo(x - hh * 0.22, base - hh); c.moveTo(x, base - hh * 0.6); c.lineTo(x + hh * 0.26, base - hh * 0.92); c.moveTo(x, base - hh * 0.4); c.lineTo(x + hh * 0.2, base - hh * 0.56); c.stroke(); }
    else if (L.kind === 'leaf') { for (let k = 0; k < 3; k++) { c.save(); c.translate(x, base); c.rotate(-0.5 + k * 0.5 + Math.sin(t * 0.8 + i) * 0.03); el(c, 0, -hh * 0.5, hh * 0.16, hh * 0.5); c.fill(); c.restore(); } }
    else pg(c, [x, base - hh, x + sp * 0.36, base, x - sp * 0.36, base]), c.fill(); } },
  spikes(c, L, px, vy) { const off = px(L.p), sp = L.s || 300, first = Math.floor(off / sp) - 1; c.fillStyle = L.c; for (let i = first; i < first + VW / sp + 3; i++) { const x = i * sp - off; if (L.top !== false) pg(c, [x - sp * 0.5, 0, x + sp * 0.5, 0, x + hash(i, 91) * 60 - 30, L.a * (0.4 + hash(i, 92) * 0.6)]), c.fill(); if (L.bottom !== false) pg(c, [x + 10, VH, x + sp + 10, VH, x + sp * 0.5, VH - L.a * (0.3 + hash(i, 93) * 0.6)]), c.fill(); } },
  stars(c, L, px, vy, t) { starfield(c, px(L.p || 0.03), L.n || 120, L.seed || 3, t, L.c || '#ffffff'); },
  clouds(c, L, px, vy, t) { skyClouds(c, px(L.p || 0.08), t, L.c, L.y || 220); },
  disc(c, L) { if (L.g) { const g = c.createRadialGradient(L.x, L.y, L.r * 0.5, L.x, L.y, L.r * 3); g.addColorStop(0, L.g); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(L.x - L.r * 3, L.y - L.r * 3, L.r * 6, L.r * 6); } el(c, L.x, L.y, L.r, L.r); c.fillStyle = L.c; c.fill(); if (L.bite) { el(c, L.x + L.r * 0.4, L.y - L.r * 0.26, L.r * 0.86, L.r * 0.86); c.fillStyle = L.bite; c.fill(); } },
  rays(c, L, px, vy, t) { for (let i = 0; i < 7; i++) { const x = ((i * 640 - px(L.p || 0.05)) % (VW + 600) + VW + 600) % (VW + 600) - 300, a = (L.al || 0.1) * (0.6 + Math.sin(t * 0.6 + i * 1.7) * 0.4); c.fillStyle = alpha(L.c, Math.max(0, a)); pg(c, [x, 0, x + 180, 0, x - 500, VH, x - 900, VH]); c.fill(); } },
  aurora(c, L, px, vy, t) { for (let b = 0; b < 3; b++) { const g = c.createLinearGradient(0, L.y - 300, 0, L.y + 520); g.addColorStop(0, alpha(b === 1 ? L.c2 : L.c, 0)); g.addColorStop(0.3, alpha(b === 1 ? L.c2 : L.c, 0.4)); g.addColorStop(1, alpha(L.c, 0)); c.fillStyle = g; c.beginPath(); c.moveTo(0, L.y + 600); for (let x = 0; x <= VW; x += 120) c.lineTo(x, L.y + b * 120 + Math.sin(x * 0.0016 + t * 0.25 + b * 2) * 150 + Math.sin(x * 0.004 + t * 0.4) * 50); c.lineTo(VW, L.y + 600); c.closePath(); c.fill(); } },
  bubbles(c, L, px, vy, t) { c.strokeStyle = L.c; c.lineWidth = 4; for (let i = 0; i < (L.n || 40); i++) { const x = ((hash(i, 101) * VW - px(0.2)) % VW + VW) % VW + Math.sin(t + i) * 30, y = VH - ((t * (60 + hash(i, 102) * 120) + hash(i, 103) * VH) % VH), r = 8 + hash(i, 104) * 22; el(c, x, y, r, r); c.stroke(); } },
  gears(c, L, px, vy, t) { for (let i = 0; i < 6; i++) { const x = ((i * 760 + 200 - px(L.p || 0.2)) % (VW + 800) + VW + 800) % (VW + 800) - 400, y = 500 + hash(i, 111) * 1100, r = 180 + hash(i, 112) * 220; c.save(); c.translate(x, y); c.rotate(t * (i % 2 ? 0.2 : -0.2)); c.fillStyle = L.c; c.beginPath(); for (let k = 0; k < 20; k++) { const a = k * TAU / 20, rad = k % 2 ? r : r * 0.84; c.lineTo(Math.cos(a - 0.08) * rad, Math.sin(a - 0.08) * rad); c.lineTo(Math.cos(a + 0.08) * rad, Math.sin(a + 0.08) * rad); } c.closePath(); c.fill(); el(c, 0, 0, r * 0.3, r * 0.3); c.fillStyle = L.c2; c.fill(); c.restore(); } },
  grid(c, L, px, vy, t) { const hz = L.y + vy; c.fillStyle = L.g || '#0a0518'; c.fillRect(0, hz, VW, VH - hz); c.strokeStyle = L.c; c.lineWidth = 4; c.beginPath(); for (let i = -14; i <= 14; i++) { c.moveTo(VW / 2 + i * 60, hz); c.lineTo(VW / 2 + i * 620 - (px(0.3) % 620), VH); } for (let k = 0; k < 9; k++) { const z = ((k + (t * 0.4) % 1) / 9), y = hz + z * z * (VH - hz); c.moveTo(0, y); c.lineTo(VW, y); } c.stroke(); },
  sea(c, L, px, vy, t) { c.fillStyle = L.c; c.fillRect(0, L.y + vy, VW, VH); c.strokeStyle = L.c2; c.lineWidth = 6; for (let j = 0; j < 5; j++) { const y = L.y + vy + 50 + j * j * 34; c.beginPath(); for (let x = 0; x <= VW; x += 60) c[x ? 'lineTo' : 'moveTo'](x, y + Math.sin(x * 0.006 + t * 1.2 + j) * 8); c.globalAlpha = 0.5 - j * 0.08; c.stroke(); } c.globalAlpha = 1; },
  pillars(c, L, px, vy) { const off = px(L.p), sp = L.s || 700, first = Math.floor(off / sp) - 1; for (let i = first; i < first + VW / sp + 3; i++) { const x = i * sp - off; c.fillStyle = L.c; c.fillRect(x, 0, L.w || 130, VH); c.fillRect(x - 30, 0, (L.w || 130) + 60, 80); c.fillRect(x - 30, VH - 110, (L.w || 130) + 60, 110); if (L.win) { c.fillStyle = L.win; c.beginPath(); c.moveTo(x + sp * 0.4, 1100); c.lineTo(x + sp * 0.4, 520); c.arc(x + sp * 0.5 + 10, 520, sp * 0.1 + 10, Math.PI, 0); c.lineTo(x + sp * 0.6 + 20, 1100); c.closePath(); c.fill(); } } },
  fog(c, L, px, vy, t) { for (let i = 0; i < 4; i++) { const y = L.y + i * 150 + Math.sin(t * 0.3 + i) * 30; const g = c.createLinearGradient(0, y - 120, 0, y + 120); g.addColorStop(0, alpha(L.c, 0)); g.addColorStop(0.5, alpha(L.c, L.al || 0.2)); g.addColorStop(1, alpha(L.c, 0)); c.fillStyle = g; c.fillRect(0, y - 120, VW, 240); } },
  lights(c, L, px, vy, t) { for (let i = 0; i < (L.n || 30); i++) { const x = ((hash(i, 121) * VW - px(L.p || 0.1) + Math.sin(t * 0.5 + i) * 80) % VW + VW) % VW, y = (L.y || 400) + hash(i, 122) * (L.h || 1400) + Math.cos(t * 0.7 + i * 2) * 40, a = 0.5 + Math.sin(t * 2 + i * 3) * 0.5; el(c, x, y, 22, 22); c.fillStyle = alpha(L.c, 0.18 * a); c.fill(); el(c, x, y, 7, 7); c.fillStyle = alpha(L.c, 0.9 * a); c.fill(); } },
  beams(c, L, px, vy) { const off = px(L.p), sp = L.s || 620, first = Math.floor(off / sp) - 1; c.fillStyle = L.c; for (let i = first; i < first + VW / sp + 3; i++) { const x = i * sp - off; c.fillRect(x, 300, 46, VH); c.fillRect(x - 60, 300, sp + 60, 46); pg(c, [x + 46, 500, x + 46, 440, x + 260, 346, x + 320, 346]); c.fill(); } },
  volcano(c, L, px, vy, t) { const x = 2500 - px(L.p || 0.08), y = L.y + vy; c.fillStyle = L.c; pg(c, [x - 1200, y + 700, x - 220, y, x + 220, y, x + 1200, y + 700]); c.fill(); c.fillStyle = L.c2; pg(c, [x - 220, y, x + 220, y, x + 120, y + 60, x - 120, y + 60]); c.fill(); c.strokeStyle = L.c2; c.lineWidth = 26; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - 60, y + 40); c.quadraticCurveTo(x - 200, y + 300, x - 120, y + 640); c.moveTo(x + 80, y + 40); c.quadraticCurveTo(x + 260, y + 240, x + 340, y + 520); c.stroke(); const g = c.createRadialGradient(x, y - 40, 20, x, y - 40, 700); g.addColorStop(0, alpha(L.c2, 0.45 + Math.sin(t * 1.5) * 0.1)); g.addColorStop(1, alpha(L.c2, 0)); c.fillStyle = g; c.fillRect(x - 700, y - 740, 1400, 1400); },
  earth(c, L) { el(c, L.x, L.y, L.r, L.r); c.fillStyle = '#2f6fd0'; c.fill(); c.save(); el(c, L.x, L.y, L.r, L.r); c.clip(); c.fillStyle = '#3fae5a'; el(c, L.x - L.r * 0.3, L.y - L.r * 0.2, L.r * 0.5, L.r * 0.34); c.fill(); el(c, L.x + L.r * 0.4, L.y + L.r * 0.36, L.r * 0.44, L.r * 0.3); c.fill(); c.fillStyle = 'rgba(255,255,255,.7)'; el(c, L.x + L.r * 0.1, L.y - L.r * 0.6, L.r * 0.6, L.r * 0.12); c.fill(); c.fillStyle = 'rgba(0,0,10,.45)'; el(c, L.x + L.r * 0.7, L.y + L.r * 0.3, L.r, L.r); c.fill(); c.restore(); }
};
const BG2 = [
  ['dawn', 'Dawn', '#ff9eb5', '#ffe7b8', [{ k: 'disc', x: 1900, y: 1560, r: 260, c: '#fff1c9', g: 'rgba(255,241,201,.5)' }, { k: 'clouds', c: 'rgba(255,255,255,.6)', y: 260 }, { k: 'ridge', p: 0.12, y: 1500, a: 300, c: '#e79ab0' }, { k: 'fog', y: 1300, c: '#fff3e0', al: 0.3 }, { k: 'ridge', p: 0.28, o: 700, y: 1800, a: 220, c: '#c9788f' }]],
  ['storm', 'Storm', '#1b2130', '#525c6e', [{ k: 'clouds', c: 'rgba(20,24,34,.75)', y: 120 }, { k: 'clouds', p: 0.14, c: 'rgba(60,68,84,.7)', y: 360 }, { k: 'ridge', p: 0.14, y: 1560, a: 420, c: '#2a3142', sharp: 1 }, { k: 'ridge', p: 0.3, o: 500, y: 1840, a: 200, c: '#1d2331' }]],
  ['underwater', 'Underwater', '#0f6aa3', '#031c33', [{ k: 'rays', c: '#bfe9ff', al: 0.12 }, { k: 'ridge', p: 0.12, y: 1640, a: 240, c: '#0a3f66' }, { k: 'trees', kind: 'leaf', p: 0.22, s: 300, a: 520, c: '#08314f' }, { k: 'ridge', p: 0.34, o: 900, y: 1900, a: 150, c: '#062840' }, { k: 'bubbles', c: 'rgba(200,235,255,.35)' }]],
  ['volcano', 'Volcano', '#1c0c12', '#b3391f', [{ k: 'stars', n: 60, c: '#ffb38a' }, { k: 'volcano', y: 900, c: '#2b1418', c2: '#ff7a2f' }, { k: 'ridge', p: 0.2, y: 1680, a: 300, c: '#3a1a1c', sharp: 1 }, { k: 'ridge', p: 0.36, o: 400, y: 1900, a: 160, c: '#22090c' }, { k: 'lights', c: '#ffb13b', n: 40, y: 300, h: 1600 }]],
  ['jungle', 'Jungle', '#2e8b6f', '#c7f0c0', [{ k: 'rays', c: '#f4ffd0', al: 0.14 }, { k: 'trees', kind: 'round', p: 0.1, s: 420, a: 1300, c: '#3f9e78' }, { k: 'trees', kind: 'leaf', p: 0.2, s: 260, a: 900, c: '#2f8562' }, { k: 'trees', kind: 'palm', p: 0.34, s: 520, a: 1500, c: '#226a4c' }, { k: 'spikes', p: 0.3, s: 240, a: 300, c: '#1d5a40', bottom: false }]],
  ['city', 'City night', '#0c1230', '#4a3578', [{ k: 'stars', n: 70 }, { k: 'disc', x: 3000, y: 460, r: 150, c: '#f3efd9', g: 'rgba(243,239,217,.25)' }, { k: 'skyline', p: 0.1, s: 300, a: 1300, c: '#1a1f47', w: 'rgba(255,224,138,.5)' }, { k: 'skyline', p: 0.24, o: 150, s: 240, a: 900, c: '#11153a', w: 'rgba(255,224,138,.85)' }]],
  ['candy', 'Candy land', '#ffc2e2', '#fff3d6', [{ k: 'clouds', c: 'rgba(255,255,255,.9)', y: 200 }, { k: 'ridge', p: 0.12, y: 1500, a: 280, c: '#ffd9a0', f1: 0.0016 }, { k: 'trees', kind: 'round', p: 0.2, s: 520, a: 640, c: '#ff9fc7', b: 300 }, { k: 'ridge', p: 0.3, o: 600, y: 1800, a: 220, c: '#b5e8c9', f1: 0.0019 }]],
  ['aurora', 'Northern lights', '#050a24', '#12305a', [{ k: 'stars', n: 150 }, { k: 'aurora', y: 420, c: '#57e08a', c2: '#8e5cf7' }, { k: 'ridge', p: 0.12, y: 1480, a: 460, c: '#1c3660', sharp: 1 }, { k: 'ridge', p: 0.28, o: 700, y: 1820, a: 200, c: '#e9f4ff' }]],
  ['factory', 'Factory', '#22262e', '#3d4450', [{ k: 'pillars', p: 0.1, s: 900, w: 90, c: '#2a2f38', win: 'rgba(255,214,140,.14)' }, { k: 'gears', p: 0.2, c: '#30353f', c2: '#22262e' }, { k: 'beams', p: 0.34, c: '#1b1e25' }, { k: 'fog', y: 1500, c: '#8fa0b8', al: 0.1 }]],
  ['canyon', 'Canyon', '#f0a35e', '#ffdfae', [{ k: 'disc', x: 760, y: 420, r: 190, c: '#fff3c4', g: 'rgba(255,243,196,.4)' }, { k: 'mesa', p: 0.1, y: 1700, a: 900, c: '#e08a4f' }, { k: 'mesa', p: 0.2, o: 300, y: 1860, a: 640, s: 480, c: '#c56a3a' }, { k: 'ridge', p: 0.34, y: 2000, a: 120, c: '#9e4c2a' }]],
  ['beach', 'Beach', '#4fb8f0', '#d9f4ff', [{ k: 'disc', x: 3100, y: 380, r: 170, c: '#fff6c2', g: 'rgba(255,246,194,.45)' }, { k: 'clouds', c: 'rgba(255,255,255,.9)', y: 240 }, { k: 'sea', y: 1300, c: '#2f8fd6', c2: '#bfe9ff' }, { k: 'trees', kind: 'palm', p: 0.26, s: 900, a: 1000, c: '#2f8a57', b: 160 }, { k: 'ridge', p: 0.34, y: 1980, a: 110, c: '#f1d59a', f1: 0.0008 }]],
  ['autumn', 'Autumn', '#f7c56b', '#fff0cf', [{ k: 'clouds', c: 'rgba(255,255,255,.7)', y: 220 }, { k: 'ridge', p: 0.12, y: 1520, a: 260, c: '#e6a04f' }, { k: 'trees', kind: 'round', p: 0.2, s: 340, a: 760, c: '#d9702f', b: 200 }, { k: 'trees', kind: 'round', p: 0.3, o: 160, s: 400, a: 900, c: '#b84f24' }, { k: 'ridge', p: 0.36, y: 1960, a: 120, c: '#8f5a2f' }]],
  ['swamp', 'Swamp', '#2f4a3d', '#8fb08a', [{ k: 'fog', y: 900, c: '#cfe8c0', al: 0.16 }, { k: 'trees', kind: 'dead', p: 0.12, s: 520, a: 1200, c: '#3a5a48' }, { k: 'trees', kind: 'dead', p: 0.26, o: 260, s: 460, a: 1500, c: '#22382d' }, { k: 'ridge', p: 0.34, y: 1940, a: 110, c: '#1a2b22' }, { k: 'lights', c: '#d8ff7a', n: 34, y: 700, h: 1100 }]],
  ['moon', 'Moon base', '#02030a', '#151a2e', [{ k: 'stars', n: 200 }, { k: 'earth', x: 2900, y: 560, r: 260 }, { k: 'ridge', p: 0.1, y: 1600, a: 240, c: '#6c7080', f1: 0.0007 }, { k: 'mesa', p: 0.2, y: 1820, a: 260, s: 700, c: '#8a8e9c' }, { k: 'ridge', p: 0.32, y: 1980, a: 90, c: '#a9adb8', f1: 0.0009 }]],
  ['castle', 'Castle hall', '#2a2233', '#4d3f55', [{ k: 'pillars', p: 0.12, s: 820, w: 150, c: '#3a3044', win: 'rgba(255,208,130,.22)' }, { k: 'rays', c: '#ffd9a0', al: 0.07 }, { k: 'pillars', p: 0.3, s: 1100, w: 190, c: '#241c2c' }, { k: 'lights', c: '#ffb13b', n: 14, y: 700, h: 500 }]],
  ['skyhigh', 'Above the clouds', '#2f7fe0', '#bfe6ff', [{ k: 'disc', x: 2800, y: 420, r: 180, c: '#fff6c2', g: 'rgba(255,246,194,.5)' }, { k: 'clouds', p: 0.06, c: 'rgba(255,255,255,.7)', y: 500 }, { k: 'ridge', p: 0.14, y: 1700, a: 170, c: 'rgba(255,255,255,.75)', f1: 0.002, f2: 0.0052 }, { k: 'ridge', p: 0.3, o: 900, y: 1900, a: 150, c: '#ffffff', f1: 0.0024, f2: 0.006 }]],
  ['neon', 'Neon grid', '#12062e', '#ff5fa2', [{ k: 'stars', n: 90 }, { k: 'disc', x: 1920, y: 1180, r: 420, c: '#ffd23f', g: 'rgba(255,95,162,.35)' }, { k: 'ridge', p: 0.1, y: 1400, a: 260, c: '#2a0f52', sharp: 1 }, { k: 'grid', y: 1400, c: '#35e0ff', g: '#0d0424' }]],
  ['reef', 'Coral reef', '#35c3e8', '#0f6aa3', [{ k: 'rays', c: '#ffffff', al: 0.16 }, { k: 'ridge', p: 0.14, y: 1620, a: 220, c: '#1f8fb8' }, { k: 'trees', kind: 'round', p: 0.24, s: 300, a: 360, c: '#e8789a', b: 0 }, { k: 'trees', kind: 'leaf', p: 0.32, s: 220, a: 420, c: '#157a8f' }, { k: 'bubbles', c: 'rgba(255,255,255,.45)', n: 30 }]],
  ['mine', 'Old mine', '#15100c', '#3d2b1c', [{ k: 'spikes', p: 0.1, s: 340, a: 420, c: '#231810' }, { k: 'beams', p: 0.22, c: '#3a2817' }, { k: 'lights', c: '#ffc93c', n: 12, y: 500, h: 400 }, { k: 'spikes', p: 0.34, s: 420, a: 300, c: '#120c08', top: false }]],
  ['spooky', 'Spooky night', '#120a24', '#3a2a55', [{ k: 'stars', n: 60 }, { k: 'disc', x: 2700, y: 520, r: 230, c: '#f6efc9', g: 'rgba(246,239,201,.3)' }, { k: 'trees', kind: 'dead', p: 0.14, s: 600, a: 1300, c: '#22163d' }, { k: 'fog', y: 1500, c: '#b9a6ff', al: 0.16 }, { k: 'trees', kind: 'dead', p: 0.3, o: 300, s: 500, a: 1700, c: '#0d0719' }, { k: 'lights', c: '#b9ffb0', n: 16, y: 900, h: 800 }]]
];
for (const b of BG2) {
  const def = { id: b[0], name: b[1], top: b[2], bottom: b[3] }, layers = b[4];
  BACKDROPS.splice(BACKDROPS.length - 1, 0, def); BG_BY_ID[def.id] = def;
  BG_DRAW[def.id] = function (c, px, vy, t) { for (const L of layers) LAY[L.k](c, L, px, vy, t); };
}
