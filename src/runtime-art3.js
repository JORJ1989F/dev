
/* =====================================================================
   THIRD ART SET. Kits that build many pieces from short descriptions:
   hero features, creatures, ground patterns, plants, buildings, tokens.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
const ADD = [];
const add = (id, name, cat, w, h, role, color, color2, extra) => { ADD.push(Object.assign({ id: id, name: name, cat: cat, w: w, h: h, role: role, color: color, color2: color2 }, extra)); };
const dk = (col, a) => lit(col, a == null ? -0.6 : a);
const Pf = (c, p, f, s, l) => { pg(c, p); fs(c, f, s, l); };
const Rf = (c, x, y, w, h, r, f, s, l) => { rr(c, x, y, w, h, r); fs(c, f, s, l); };
const Ef = (c, x, y, rx, ry, f, s, l) => { el(c, x, y, rx, ry); fs(c, f, s, l); };
const Qf = (c, d, f, s, l) => { c.beginPath(); c.moveTo(d[0], d[1]); for (let i = 2; i < d.length; i += 4) c.quadraticCurveTo(d[i], d[i + 1], d[i + 2], d[i + 3]); if (f) c.closePath(); fs(c, f, s, l); };
const SKIN = '#f3d2b3', INK = '#22242c', BONE = '#f4f1ea';

/* ---------- hero features: each draws on the head or body of a hero2 figure ---------- */
const HX = {
  cap(c, g) { Qf(c, [g.hx - 2, g.top + g.headH * 0.24, g.hx, g.top - g.h * 0.12, 0, g.top - g.h * 0.12, g.hx + g.hw, g.top - g.h * 0.12, g.hx + g.hw + 2, g.top + g.headH * 0.24], g.c2, dk(g.c2), g.lw); Rf(c, g.w * 0.12, g.top + g.headH * 0.16, g.w * 0.5, g.h * 0.045, 5, g.c2, dk(g.c2), g.lw * 0.8); },
  tophat(c, g) { Rf(c, -g.hw * 0.34, g.top - g.h * 0.24, g.hw * 0.68, g.h * 0.27, 4, INK, '#0c0d10', g.lw); Rf(c, -g.hw * 0.58, g.top - g.h * 0.005, g.hw * 1.16, g.h * 0.045, 4, INK, '#0c0d10', g.lw * 0.8); Rf(c, -g.hw * 0.34, g.top - g.h * 0.075, g.hw * 0.68, g.h * 0.04, 0, g.c2); },
  cowboy(c, g) { Ef(c, 0, g.top + g.h * 0.03, g.hw * 0.8, g.h * 0.05, g.c2, dk(g.c2), g.lw); c.beginPath(); c.moveTo(-g.hw * 0.38, g.top + g.h * 0.02); c.bezierCurveTo(-g.hw * 0.36, g.top - g.h * 0.26, -g.hw * 0.06, g.top - g.h * 0.12, 0, g.top - g.h * 0.16); c.bezierCurveTo(g.hw * 0.06, g.top - g.h * 0.12, g.hw * 0.36, g.top - g.h * 0.26, g.hw * 0.38, g.top + g.h * 0.02); c.closePath(); fs(c, g.c2, dk(g.c2), g.lw); },
  chef(c, g) { for (const k of [-1, 1, 0]) Ef(c, k * g.hw * 0.28, g.top - g.h * 0.15 - (k ? 0 : g.h * 0.04), g.hw * 0.26, g.h * 0.1, '#ffffff', '#9aa0a8', g.lw * 0.8); Rf(c, -g.hw * 0.4, g.top - g.h * 0.11, g.hw * 0.8, g.h * 0.14, 4, '#ffffff', '#9aa0a8', g.lw * 0.8); },
  viking(c, g) { for (const k of [-1, 1]) Qf(c, [k * g.hw * 0.42, g.top + g.headH * 0.12, k * g.hw * 0.86, g.top - g.h * 0.02, k * g.hw * 0.62, g.top - g.h * 0.2, k * g.hw * 0.5, g.top - g.h * 0.04, k * g.hw * 0.3, g.top + g.headH * 0.04], BONE, '#8a8d93', g.lw * 0.8); Qf(c, [g.hx - 3, g.top + g.headH * 0.26, g.hx, g.top - g.h * 0.13, 0, g.top - g.h * 0.13, g.hx + g.hw, g.top - g.h * 0.13, g.hx + g.hw + 3, g.top + g.headH * 0.26], g.c2, dk(g.c2), g.lw); Rf(c, -g.w * 0.04, g.top - g.h * 0.09, g.w * 0.08, g.headH * 0.5, 3, dk(g.c2, -0.3)); },
  santa(c, g) { Qf(c, [g.hx, g.top + g.headH * 0.14, -g.hw * 0.2, g.top - g.h * 0.24, -g.hw * 0.7, g.top - g.h * 0.1, -g.hw * 0.2, g.top - g.h * 0.12, g.hx + g.hw, g.top + g.headH * 0.14], '#d6352b', dk('#d6352b'), g.lw); Rf(c, g.hx - 3, g.top + g.headH * 0.06, g.hw + 6, g.h * 0.06, 8, '#ffffff', '#b9c2cc', g.lw * 0.7); Ef(c, -g.hw * 0.7, g.top - g.h * 0.1, g.w * 0.08, g.w * 0.08, '#ffffff', '#b9c2cc', g.lw * 0.7); },
  party(c, g) { Pf(c, [-g.hw * 0.3, g.top + g.h * 0.02, g.w * 0.02, g.top - g.h * 0.28, g.hw * 0.3, g.top + g.h * 0.02], g.c2, dk(g.c2), g.lw); line(c, -g.hw * 0.16, g.top - g.h * 0.08, g.hw * 0.2, g.top - g.h * 0.06, '#ffffff', g.lw * 0.7); Ef(c, g.w * 0.02, g.top - g.h * 0.29, g.w * 0.06, g.w * 0.06, '#ffffff', '#b9c2cc', g.lw * 0.6); },
  bow(c, g) { for (const k of [-1, 1]) Pf(c, [0, g.top - g.h * 0.01, k * g.hw * 0.36, g.top - g.h * 0.1, k * g.hw * 0.36, g.top + g.h * 0.07], g.c2, dk(g.c2), g.lw * 0.8); Ef(c, 0, g.top - g.h * 0.01, g.w * 0.06, g.w * 0.06, g.c2, dk(g.c2), g.lw * 0.8); },
  phones(c, g) { c.beginPath(); c.arc(0, g.top + g.headH * 0.4, g.hw * 0.56, Math.PI * 1.08, Math.PI * 1.92); fs(c, null, INK, g.lw * 1.4); for (const k of [-1, 1]) Rf(c, k * g.hw * 0.52 - g.w * 0.07, g.top + g.headH * 0.3, g.w * 0.14, g.headH * 0.36, g.w * 0.05, g.c2, dk(g.c2), g.lw * 0.8); },
  halo(c, g) { el(c, 0, g.top - g.h * 0.1 + Math.sin(g.t * 3) * 2, g.hw * 0.42, g.h * 0.035); fs(c, null, '#ffd23f', g.lw * 1.2); },
  flower(c, g) { for (let i = 0; i < 5; i++) Ef(c, g.hw * 0.2 + Math.cos(i * 1.257) * g.w * 0.07, g.top + g.h * 0.01 + Math.sin(i * 1.257) * g.w * 0.07, g.w * 0.055, g.w * 0.055, g.c2); Ef(c, g.hw * 0.2, g.top + g.h * 0.01, g.w * 0.045, g.w * 0.045, '#ffd23f'); },
  beanie(c, g) { Qf(c, [g.hx - 2, g.top + g.headH * 0.2, g.hx, g.top - g.h * 0.16, 0, g.top - g.h * 0.16, g.hx + g.hw, g.top - g.h * 0.16, g.hx + g.hw + 2, g.top + g.headH * 0.2], g.c2, dk(g.c2), g.lw); Rf(c, g.hx - 4, g.top + g.headH * 0.08, g.hw + 8, g.h * 0.07, 6, lit(g.c2, 0.25), dk(g.c2), g.lw * 0.8); Ef(c, 0, g.top - g.h * 0.17, g.w * 0.08, g.w * 0.08, lit(g.c2, 0.25), dk(g.c2), g.lw * 0.7); },
  beret(c, g) { Ef(c, -g.w * 0.04, g.top + g.h * 0.0, g.hw * 0.6, g.h * 0.075, g.c2, dk(g.c2), g.lw); Rf(c, -g.w * 0.03, g.top - g.h * 0.1, g.w * 0.05, g.h * 0.04, 2, dk(g.c2)); },
  grad(c, g) { Pf(c, [-g.hw * 0.66, g.top - g.h * 0.03, 0, g.top - g.h * 0.13, g.hw * 0.66, g.top - g.h * 0.03, 0, g.top + g.h * 0.06], INK, '#0c0d10', g.lw); line(c, g.hw * 0.44, g.top - g.h * 0.03, g.hw * 0.5, g.top + g.h * 0.12, g.c2, g.lw * 0.8); Ef(c, g.hw * 0.5, g.top + g.h * 0.13, g.w * 0.035, g.w * 0.05, g.c2); },
  straw(c, g) { Ef(c, 0, g.top + g.h * 0.035, g.hw * 0.86, g.h * 0.045, '#e8c36a', '#8a6a2a', g.lw); Qf(c, [-g.hw * 0.4, g.top + g.h * 0.03, -g.hw * 0.4, g.top - g.h * 0.14, 0, g.top - g.h * 0.14, g.hw * 0.4, g.top - g.h * 0.14, g.hw * 0.4, g.top + g.h * 0.03], '#e8c36a', '#8a6a2a', g.lw); Rf(c, -g.hw * 0.4, g.top - g.h * 0.02, g.hw * 0.8, g.h * 0.035, 0, g.c2); },
  pith(c, g) { Qf(c, [g.hx - g.w * 0.08, g.top + g.headH * 0.2, g.hx, g.top - g.h * 0.2, 0, g.top - g.h * 0.2, g.hx + g.hw, g.top - g.h * 0.2, g.hx + g.hw + g.w * 0.16, g.top + g.headH * 0.2], '#e8dcb8', '#8a7a4a', g.lw); Rf(c, g.hx, g.top + g.headH * 0.04, g.hw, g.h * 0.035, 0, g.c2); },
  fire(c, g) { Qf(c, [g.hx - g.w * 0.2, g.top + g.headH * 0.26, g.hx - g.w * 0.04, g.top - g.h * 0.16, 0, g.top - g.h * 0.17, g.hx + g.hw, g.top - g.h * 0.15, g.hx + g.hw + g.w * 0.06, g.top + g.headH * 0.22], g.c2, dk(g.c2), g.lw); Pf(c, [g.w * 0.04, g.top - g.h * 0.1, g.w * 0.2, g.top - g.h * 0.06, g.w * 0.16, g.top + g.h * 0.03, g.w * 0.08, g.top + g.h * 0.03], '#ffd23f', '#8a6a10', g.lw * 0.6); },
  pilot(c, g) { Qf(c, [g.hx - 2, g.top + g.headH * 0.4, g.hx, g.top - g.h * 0.1, 0, g.top - g.h * 0.1, g.hx + g.hw, g.top - g.h * 0.1, g.hx + g.hw + 2, g.top + g.headH * 0.2], '#8a5a30', '#3d2412', g.lw); for (const k of [0, 1]) Ef(c, -g.w * 0.02 + k * g.w * 0.26, g.top + g.headH * 0.12, g.w * 0.11, g.w * 0.09, g.c2, '#39404d', g.lw * 0.8); },
  fedora(c, g) { Ef(c, 0, g.top + g.h * 0.03, g.hw * 0.72, g.h * 0.04, g.c2, dk(g.c2), g.lw); Qf(c, [-g.hw * 0.42, g.top + g.h * 0.02, -g.hw * 0.4, g.top - g.h * 0.17, 0, g.top - g.h * 0.13, g.hw * 0.4, g.top - g.h * 0.17, g.hw * 0.42, g.top + g.h * 0.02], g.c2, dk(g.c2), g.lw); Rf(c, -g.hw * 0.42, g.top - g.h * 0.025, g.hw * 0.84, g.h * 0.035, 0, INK); },
  tiara(c, g) { Pf(c, [-g.hw * 0.3, g.top + g.h * 0.03, -g.hw * 0.22, g.top - g.h * 0.04, -g.hw * 0.1, g.top + g.h * 0.0, 0, g.top - g.h * 0.09, g.hw * 0.1, g.top + g.h * 0.0, g.hw * 0.22, g.top - g.h * 0.04, g.hw * 0.3, g.top + g.h * 0.03], '#ffd23f', '#8a6a10', g.lw * 0.8); Ef(c, 0, g.top - g.h * 0.03, g.w * 0.035, g.w * 0.035, g.c2); },
  hood(c, g) { c.beginPath(); c.arc(0, g.top + g.headH * 0.5, g.hw * 0.62, Math.PI * 0.95, Math.PI * 2.05); c.lineTo(g.hw * 0.42, g.top + g.headH * 0.5); c.arc(0, g.top + g.headH * 0.52, g.hw * 0.42, 0, Math.PI, true); c.closePath(); fs(c, g.c2, dk(g.c2), g.lw); },
  antlers(c, g) { for (const k of [-1, 1]) { line(c, k * g.hw * 0.24, g.top + 4, k * g.hw * 0.4, g.top - g.h * 0.2, '#8a5a30', g.lw * 1.3); line(c, k * g.hw * 0.32, g.top - g.h * 0.08, k * g.hw * 0.56, g.top - g.h * 0.12, '#8a5a30', g.lw * 1.1); line(c, k * g.hw * 0.37, g.top - g.h * 0.15, k * g.hw * 0.22, g.top - g.h * 0.22, '#8a5a30', g.lw); } },
  horns(c, g) { for (const k of [-1, 1]) Qf(c, [k * g.hw * 0.2, g.top + g.h * 0.02, k * g.hw * 0.28, g.top - g.h * 0.14, k * g.hw * 0.46, g.top - g.h * 0.13, k * g.hw * 0.4, g.top - g.h * 0.03, k * g.hw * 0.4, g.top + g.h * 0.04], g.c2, dk(g.c2), g.lw * 0.8); },
  unihorn(c, g) { Pf(c, [g.w * 0.08, g.top + g.h * 0.03, g.w * 0.22, g.top - g.h * 0.24, g.w * 0.26, g.top + g.h * 0.03], '#ffd23f', '#8a6a10', g.lw * 0.8); for (let i = 0; i < 4; i++) Ef(c, g.hx + g.hw * (0.02 + i * 0.07), g.top + g.headH * (0.05 + i * 0.22), g.w * 0.1, g.w * 0.1, ['#ff7ab8', '#8e5cf7', '#35c3e8', '#57c27a'][i]); },
  mohawk(c, g) { for (let i = 0; i < 5; i++) Pf(c, [-g.hw * 0.3 + i * g.hw * 0.14, g.top + 4, -g.hw * 0.22 + i * g.hw * 0.14, g.top - g.h * (0.12 + (i === 2 ? 0.06 : i % 2 ? 0.04 : 0)), -g.hw * 0.1 + i * g.hw * 0.14, g.top + 4], g.c2, dk(g.c2), g.lw * 0.8); },
  pony(c, g) { c.save(); c.translate(g.hx + 2, g.top + g.headH * 0.2); c.rotate(-0.5 + Math.sin(g.t * 5) * 0.08); Rf(c, -g.w * 0.3, -g.w * 0.07, g.w * 0.3, g.w * 0.14, g.w * 0.07, g.c2, dk(g.c2), g.lw * 0.8); c.restore(); Qf(c, [g.hx - 2, g.top + g.headH * 0.3, g.hx, g.top - g.h * 0.06, 0, g.top - g.h * 0.06, g.hx + g.hw, g.top - g.h * 0.06, g.hx + g.hw + 2, g.top + g.headH * 0.16, 0, g.top + g.headH * 0.06, g.hx - 2, g.top + g.headH * 0.3], g.c2, dk(g.c2), g.lw * 0.8); },
  hair(c, g) { Rf(c, g.hx - g.w * 0.05, g.top + g.headH * 0.1, g.w * 0.16, g.headH * 1.05, g.w * 0.07, g.c2, dk(g.c2), g.lw * 0.8); Qf(c, [g.hx - 3, g.top + g.headH * 0.34, g.hx - 2, g.top - g.h * 0.07, 0, g.top - g.h * 0.07, g.hx + g.hw, g.top - g.h * 0.07, g.hx + g.hw + 3, g.top + g.headH * 0.2, g.w * 0.1, g.top + g.headH * 0.04, g.hx - 3, g.top + g.headH * 0.34], g.c2, dk(g.c2), g.lw * 0.8); },
  puffs(c, g) { for (const k of [-1, 1]) for (const j of [0, 1]) Ef(c, k * g.hw * (0.5 + j * 0.06), g.top + g.headH * (0.12 + j * 0.28), g.w * 0.13, g.w * 0.13, g.c2, dk(g.c2), g.lw * 0.7); },
  glasses(c, g) { for (const x of [-g.w * 0.08, g.w * 0.26]) Ef(c, x, g.top + g.headH * 0.47, g.w * 0.13, g.w * 0.13, 'rgba(255,255,255,.25)', INK, g.lw * 0.7); line(c, g.w * 0.05, g.top + g.headH * 0.47, g.w * 0.13, g.top + g.headH * 0.47, INK, g.lw * 0.7); },
  shades(c, g) { Rf(c, -g.w * 0.22, g.top + g.headH * 0.36, g.w * 0.26, g.headH * 0.2, 5, INK); Rf(c, g.w * 0.12, g.top + g.headH * 0.36, g.w * 0.28, g.headH * 0.2, 5, INK); line(c, g.hx, g.top + g.headH * 0.4, g.hx + g.hw, g.top + g.headH * 0.4, INK, g.lw * 0.7); },
  stache(c, g) { for (const k of [-1, 1]) Qf(c, [g.w * 0.1, g.top + g.headH * 0.72, g.w * 0.1 + k * g.w * 0.12, g.top + g.headH * 0.64, g.w * 0.1 + k * g.w * 0.24, g.top + g.headH * 0.74, g.w * 0.1 + k * g.w * 0.1, g.top + g.headH * 0.84, g.w * 0.1, g.top + g.headH * 0.72], g.mc || '#4a2f1c'); },
  fangs(c, g) { for (const k of [-1, 1]) Pf(c, [g.w * 0.1 + k * g.w * 0.09, g.top + g.headH * 0.74, g.w * 0.1 + k * g.w * 0.06, g.top + g.headH * 0.9, g.w * 0.1 + k * g.w * 0.03, g.top + g.headH * 0.74], '#ffffff', '#9aa0a8', g.lw * 0.4); line(c, -g.w * 0.02, g.top + g.headH * 0.74, g.w * 0.22, g.top + g.headH * 0.74, g.ol, g.lw * 0.6); },
  stitch(c, g) { line(c, g.hx + g.hw * 0.1, g.top + g.headH * 0.16, g.hx + g.hw * 0.42, g.top + g.headH * 0.22, INK, g.lw * 0.6); for (let i = 0; i < 4; i++) line(c, g.hx + g.hw * (0.14 + i * 0.08), g.top + g.headH * 0.12 + i * 2, g.hx + g.hw * (0.13 + i * 0.08), g.top + g.headH * 0.27 + i * 2, INK, g.lw * 0.5); line(c, 0, g.top + g.headH * 0.8, g.w * 0.22, g.top + g.headH * 0.8, INK, g.lw * 0.6); },
  wraps(c, g) { for (let i = 0; i < 5; i++) { if (i === 2) continue; line(c, g.hx + 3, g.top + g.headH * (0.12 + i * 0.19), g.hx + g.hw - 3, g.top + g.headH * (0.06 + i * 0.19 + (i % 2 ? 0.08 : 0)), '#b8ad8f', g.lw * 0.6); } for (let i = 0; i < 3; i++) line(c, -g.w * 0.28, g.by + (g.bb - g.by) * (0.2 + i * 0.3), g.w * 0.28, g.by + (g.bb - g.by) * (0.3 + i * 0.3), '#b8ad8f', g.lw * 0.6); },
  skull(c, g) { for (const x of [-g.w * 0.08, g.w * 0.26]) Ef(c, x, g.top + g.headH * 0.47, g.w * 0.12, g.w * 0.14, '#17181a'); Pf(c, [g.w * 0.07, g.top + g.headH * 0.62, g.w * 0.11, g.top + g.headH * 0.7, g.w * 0.03, g.top + g.headH * 0.7], '#17181a'); for (let i = 0; i < 5; i++) line(c, -g.w * 0.1 + i * g.w * 0.085, g.top + g.headH * 0.8, -g.w * 0.1 + i * g.w * 0.085, g.top + g.headH * 0.95, '#17181a', g.lw * 0.5); },
  pumpkin(c, g) { Rf(c, -g.w * 0.04, g.top - g.h * 0.07, g.w * 0.09, g.h * 0.08, 3, '#4d8a3a', '#274a1c', g.lw * 0.7); for (const k of [-1, 1]) Qf(c, [k * g.hw * 0.2, g.top + 4, k * g.hw * 0.34, g.top + g.headH * 0.5, k * g.hw * 0.2, g.top + g.headH - 4], null, dk(g.skin, -0.3), g.lw * 0.6); Pf(c, [-g.w * 0.06, g.top + g.headH * 0.74, g.w * 0.0, g.top + g.headH * 0.84, g.w * 0.07, g.top + g.headH * 0.76, g.w * 0.14, g.top + g.headH * 0.84, g.w * 0.24, g.top + g.headH * 0.74, g.w * 0.1, g.top + g.headH * 0.92], '#3a1a05'); },
  carrot(c, g) { Pf(c, [g.w * 0.14, g.top + g.headH * 0.58, g.w * 0.5, g.top + g.headH * 0.66, g.w * 0.14, g.top + g.headH * 0.72], '#ff8a2f', '#9a4a10', g.lw * 0.6); for (let i = 0; i < 3; i++) Ef(c, 0, g.by + (g.bb - g.by) * (0.2 + i * 0.3), g.w * 0.035, g.w * 0.035, INK); },
  nose(c, g) { Ef(c, g.w * 0.12, g.top + g.headH * 0.66, g.w * 0.085, g.w * 0.085, g.nc || '#e5372b', dk(g.nc || '#e5372b'), g.lw * 0.6); },
  frill(c, g) { for (let i = 0; i < 5; i++) Ef(c, -g.w * 0.26 + i * g.w * 0.13, g.by + g.h * 0.015, g.w * 0.08, g.w * 0.07, '#ffffff', '#9aa0a8', g.lw * 0.5); },
  beak(c, g) { Pf(c, [g.w * 0.16, g.top + g.headH * 0.6, g.w * 0.56, g.top + g.headH * 0.7, g.w * 0.16, g.top + g.headH * 0.82], g.bc || '#ffb13b', dk(g.bc || '#ffb13b'), g.lw * 0.7); },
  bill(c, g) { Rf(c, g.w * 0.08, g.top + g.headH * 0.62, g.w * 0.5, g.headH * 0.2, g.w * 0.08, '#ffb13b', '#9a5a10', g.lw * 0.7); },
  snout(c, g) { Ef(c, g.w * 0.12, g.top + g.headH * 0.7, g.w * 0.17, g.headH * 0.15, lit(g.skin, 0.2), g.ol, g.lw * 0.7); for (const k of [-1, 1]) Ef(c, g.w * 0.12 + k * g.w * 0.06, g.top + g.headH * 0.7, g.w * 0.025, g.w * 0.035, dk(g.skin)); },
  bignose(c, g) { Ef(c, g.w * 0.1, g.top + g.headH * 0.66, g.w * 0.1, g.headH * 0.14, INK); },
  dogears(c, g) { for (const k of [-1, 1]) { c.save(); c.translate(k * g.hw * 0.44, g.top + g.headH * 0.08); c.rotate(k * (0.25 + Math.sin(g.t * 4) * 0.05)); Rf(c, -g.w * 0.1, 0, g.w * 0.2, g.headH * 0.6, g.w * 0.1, g.c2, dk(g.c2), g.lw * 0.8); c.restore(); } },
  bigears(c, g) { for (const k of [-1, 1]) { Ef(c, k * g.hw * 0.46, g.top + g.h * 0.0, g.w * 0.24, g.w * 0.24, g.skin, g.ol, g.lw); Ef(c, k * g.hw * 0.46, g.top + g.h * 0.0, g.w * 0.13, g.w * 0.13, '#ffc2d4'); } },
  tufts(c, g) { for (const k of [-1, 1]) Pf(c, [k * g.hw * 0.46, g.top + g.headH * 0.2, k * g.hw * 0.56, g.top - g.h * 0.1, k * g.hw * 0.2, g.top + 2], g.skin, g.ol, g.lw); },
  stripes(c, g) { for (const k of [-1, 1]) for (let i = 0; i < 3; i++) Pf(c, [k * g.hw * 0.48, g.top + g.headH * (0.2 + i * 0.22), k * g.hw * 0.22, g.top + g.headH * (0.26 + i * 0.22), k * g.hw * 0.48, g.top + g.headH * (0.32 + i * 0.22)], g.sc || INK); },
  spots(c, g) { for (const p of [[-0.3, 0.2, 0.12], [0.34, 0.14, 0.09], [-0.36, 0.72, 0.08], [0.02, 0.06, 0.07]]) Ef(c, p[0] * g.hw, g.top + g.headH * p[1], g.w * p[2], g.w * p[2] * 0.8, g.sc || INK); Ef(c, -g.w * 0.1, g.by + (g.bb - g.by) * 0.4, g.w * 0.1, g.w * 0.08, g.sc || INK); },
  mane(c, g) { for (let i = 0; i < 9; i++) { const a = Math.PI * (0.92 + i * 0.145); Ef(c, Math.cos(a) * g.hw * 0.56, g.top + g.headH * 0.5 + Math.sin(a) * g.headH * 0.56, g.w * 0.14, g.w * 0.14, g.c2, dk(g.c2), g.lw * 0.7); } },
  wings(c, g) { for (const j of [0, 1]) { c.save(); c.translate(-g.w * 0.26, g.by + g.h * 0.06); c.rotate(-0.5 - j * 0.5 + Math.sin(g.t * 9) * 0.2); Ef(c, -g.w * 0.22, 0, g.w * 0.26, g.h * 0.07, g.wc || 'rgba(255,255,255,.85)', '#9aa0a8', g.lw * 0.6); c.restore(); } },
  dragonwings(c, g) { c.save(); c.translate(-g.w * 0.24, g.by + g.h * 0.04); c.rotate(-0.3 + Math.sin(g.t * 6) * 0.15); Pf(c, [0, 0, -g.w * 0.5, -g.h * 0.2, -g.w * 0.42, -g.h * 0.02, -g.w * 0.5, g.h * 0.1, -g.w * 0.26, g.h * 0.06, -g.w * 0.2, g.h * 0.16, 0, g.h * 0.08], g.c2, dk(g.c2), g.lw * 0.8); c.restore(); },
  backspikes(c, g) { for (let i = 0; i < 4; i++) Pf(c, [g.hx + g.hw * (0.08 + i * 0.2), g.top + 3, g.hx + g.hw * (0.16 + i * 0.2), g.top - g.h * 0.09, g.hx + g.hw * (0.26 + i * 0.2), g.top + 3], g.c2, dk(g.c2), g.lw * 0.7); },
  shell(c, g) { c.beginPath(); c.arc(-g.w * 0.22, (g.by + g.bb) / 2, (g.bb - g.by) * 0.56, Math.PI * 0.5, Math.PI * 1.5); c.closePath(); fs(c, g.c2, dk(g.c2), g.lw); },
  scarf(c, g) { Rf(c, -g.w * 0.32, g.by - g.h * 0.01, g.w * 0.64, g.h * 0.06, g.h * 0.03, g.c2, dk(g.c2), g.lw * 0.8); c.save(); c.translate(-g.w * 0.26, g.by + g.h * 0.03); c.rotate(0.3 + Math.sin(g.t * 5) * 0.12); Rf(c, -g.w * 0.3, -g.h * 0.025, g.w * 0.3, g.h * 0.05, 4, g.c2, dk(g.c2), g.lw * 0.8); c.restore(); },
  tie(c, g) { Pf(c, [g.w * 0.02, g.by + 2, g.w * 0.1, g.by + (g.bb - g.by) * 0.2, g.w * 0.06, g.by + (g.bb - g.by) * 0.75, g.w * 0.02, g.by + (g.bb - g.by) * 0.9, -g.w * 0.02, g.by + (g.bb - g.by) * 0.75, -g.w * 0.06, g.by + (g.bb - g.by) * 0.2], g.c2, dk(g.c2), g.lw * 0.6); },
  badge(c, g) { starPath(c, g.w * 0.1, g.by + (g.bb - g.by) * 0.34, g.w * 0.09, g.w * 0.04, 5, -Math.PI / 2); fs(c, '#ffd23f', '#8a6a10', g.lw * 0.5); },
  emblem(c, g) { Pf(c, [0, g.by + (g.bb - g.by) * 0.16, g.w * 0.16, g.by + (g.bb - g.by) * 0.34, 0, g.by + (g.bb - g.by) * 0.72, -g.w * 0.16, g.by + (g.bb - g.by) * 0.34], '#ffd23f', '#8a6a10', g.lw * 0.6); },
  apron(c, g) { Rf(c, -g.w * 0.2, g.by + (g.bb - g.by) * 0.2, g.w * 0.4, (g.bb - g.by) * 0.8, 4, '#ffffff', '#9aa0a8', g.lw * 0.6); },
  wool(c, g) { for (let i = 0; i < 7; i++) { const a = Math.PI * (1 + i / 6); Ef(c, Math.cos(a) * g.hw * 0.42, g.top + g.headH * 0.3 + Math.sin(a) * g.headH * 0.34, g.w * 0.15, g.w * 0.15, '#ffffff', '#b9c2cc', g.lw * 0.6); } for (const k of [-1, 0, 1]) Ef(c, k * g.w * 0.16, g.by + (g.bb - g.by) * 0.5, g.w * 0.14, g.w * 0.14, '#ffffff', '#b9c2cc', g.lw * 0.6); },
  visor(c, g) { Rf(c, g.hx + g.hw * 0.08, g.top + g.headH * 0.3, g.hw * 0.84, g.headH * 0.3, 6, '#10141c', '#39404d', g.lw * 0.7); for (const x of [-g.w * 0.08, g.w * 0.24]) Ef(c, x, g.top + g.headH * 0.45, g.w * 0.07, g.w * 0.07, g.c2); },
  bolts(c, g) { for (const k of [-1, 1]) Rf(c, k * g.hw * 0.5 - g.w * 0.05, g.top + g.headH * 0.42, g.w * 0.1, g.headH * 0.18, 3, '#9aa7b8', '#39404d', g.lw * 0.6); }
};
const hero3 = (sp, names, more) => hero2(Object.assign({}, sp, { x: function (c, g) { if (more) Object.assign(g, more); for (const n of names.split(' ')) HX[n](c, g); } }));
const HERO3 = [
  ['hero-dog', 'Dog', '#c98a4a', '#7a4a22', { muzzle: 1, tail: 1 }, 'dogears'], ['hero-mouse', 'Mouse', '#b9b4c2', '#ff9fb5', { muzzle: 1, tail: 1, whisk: 1 }, 'bigears'],
  ['hero-bear', 'Bear', '#8a5a30', '#f3e6cf', { ears: 'round', muzzle: 1 }, 'scarf'], ['hero-frog', 'Frog', '#57c27a', '#ffd23f', { big: 1, ears: 'round' }, 'tie'],
  ['hero-penguin', 'Penguin', '#2c3142', '#ffb13b', { body: '#2c3142' }, 'beak apron'], ['hero-duck', 'Duck', '#ffd23f', '#ff8a2f', {}, 'bill'],
  ['hero-owl', 'Owl', '#9a6a3a', '#ffd23f', { big: 1 }, 'tufts beak', { bc: '#ffd23f' }], ['hero-pig', 'Pig', '#ff9fb5', '#e85f8a', { ears: 'cat' }, 'snout'],
  ['hero-tiger', 'Tiger', '#ff9a2f', '#22242c', { ears: 'cat', muzzle: 1, tail: 1, whisk: 1 }, 'stripes'], ['hero-koala', 'Koala', '#9aa0a8', '#ffffff', { ears: 'round' }, 'bigears bignose'],
  ['hero-monkey', 'Monkey', '#8a5a30', '#f3d2b3', { ears: 'round', muzzle: 1, tail: 1 }, 'cap'], ['hero-unicorn', 'Unicorn', '#f7f2ff', '#ff7ab8', { muzzle: 1, tail: 1 }, 'unihorn'],
  ['hero-reindeer', 'Reindeer', '#a8744a', '#e5372b', { muzzle: 1 }, 'antlers nose scarf'], ['hero-dino', 'Dino', '#4fae5a', '#ffb13b', { tail: 1, big: 1 }, 'backspikes'],
  ['hero-dragon', 'Dragon', '#c0392b', '#ffb13b', { tail: 1 }, 'dragonwings horns fangs'], ['hero-lion', 'Lion', '#f2b84a', '#b5652a', { muzzle: 1, tail: 1, whisk: 1 }, 'mane'],
  ['hero-raccoon', 'Raccoon', '#8f98a3', '#22242c', { ears: 'cat', patch: 1, tail: 1 }, 'stripes', { sc: '#5a626c' }], ['hero-sheep', 'Sheep', '#3a3440', '#ffffff', { body: '#3a3440' }, 'wool'],
  ['hero-cow', 'Cow', '#f4f1ea', '#f2b233', {}, 'horns spots snout', { sc: '#3a3440' }], ['hero-turtle', 'Turtle', '#7bc86a', '#3f8a4a', { big: 1 }, 'shell'],
  ['hero-chef', 'Chef', '#f4f1ea', '#e5372b', { skin: SKIN }, 'chef stache apron'], ['hero-cowboy', 'Cowboy', '#3f6fd6', '#a8744a', { skin: SKIN, belt: 1 }, 'cowboy scarf badge'],
  ['hero-viking', 'Viking', '#6f7c8f', '#9aa7b8', { skin: SKIN, beard: 1, belt: 1 }, 'viking'], ['hero-santa', 'Santa', '#d6352b', '#ffffff', { skin: SKIN, beard: 1, belt: 1 }, 'santa'],
  ['hero-elf', 'Elf', '#3fae5a', '#e5372b', { skin: SKIN, belt: 1 }, 'party tufts', null], ['hero-vampire', 'Vampire', '#2a2233', '#c0392b', { skin: '#e9e2f5', cape: 1 }, 'fangs hair'],
  ['hero-mummy', 'Mummy', '#e8dcb8', '#b8ad8f', {}, 'wraps'], ['hero-skeleton', 'Skeleton', '#f4f1ea', '#22242c', { big: 0 }, 'skull'],
  ['hero-zombie', 'Zombie', '#8fbf7a', '#5a4a6a', { body: 2 }, 'stitch'], ['hero-pumpkin', 'Pumpkin kid', '#ff8a2f', '#3a3440', { body: 2 }, 'pumpkin'],
  ['hero-snowkid', 'Snow kid', '#f4f8ff', '#e5372b', {}, 'tophat carrot scarf'], ['hero-clown', 'Clown', '#ffd23f', '#e5372b', { skin: '#fff6e8' }, 'puffs nose frill'],
  ['hero-super', 'Superhero', '#3f6fd6', '#e5372b', { skin: SKIN, cape: 1, mask: '#22242c', belt: 1 }, 'emblem'], ['hero-detective', 'Detective', '#a8845a', '#6b4a2a', { skin: SKIN, belt: 1 }, 'fedora stache'],
  ['hero-firefighter', 'Firefighter', '#e8b23c', '#c0392b', { skin: SKIN, belt: 1 }, 'fire'], ['hero-pilot', 'Pilot', '#6b5a4c', '#bfe6ff', { skin: SKIN }, 'pilot scarf'],
  ['hero-explorer', 'Explorer', '#c9b27a', '#b5553c', { skin: SKIN, belt: 1 }, 'pith'], ['hero-rocker', 'Rocker', '#22242c', '#e85fd0', { skin: SKIN }, 'mohawk shades'],
  ['hero-scholar', 'Scholar', '#3a3f6b', '#ffd23f', { skin: SKIN }, 'grad glasses'], ['hero-farmer', 'Farmer', '#3f6fd6', '#e5372b', { skin: SKIN }, 'straw'],
  ['hero-painter', 'Painter', '#f4f1ea', '#e5372b', { skin: SKIN }, 'beret stache apron'], ['hero-skater', 'Skater', '#57c27a', '#8e5cf7', { skin: SKIN }, 'beanie phones'],
  ['hero-princess', 'Princess', '#ff7ab8', '#f2c84a', { skin: SKIN, cape: 1 }, 'hair tiara'], ['hero-fairy', 'Fairy', '#8fe0c0', '#ff7ab8', { skin: SKIN }, 'wings flower'],
  ['hero-angel', 'Angel', '#ffffff', '#ffd23f', { skin: SKIN }, 'wings halo'], ['hero-imp', 'Imp', '#e5372b', '#22242c', { tail: 1 }, 'horns fangs'],
  ['hero-monk', 'Hooded traveller', '#8a5a30', '#5a3a20', { skin: SKIN, belt: 1 }, 'hood'], ['hero-bolt', 'Bolt bot', '#9aa7b8', '#35e0ff', { square: 1, ears: 'ant' }, 'visor bolts'],
  ['hero-girl', 'Kid with ponytail', '#ffd23f', '#8a5a30', { skin: SKIN }, 'pony'], ['hero-boy', 'Kid with cap', '#35c3e8', '#e5372b', { skin: SKIN }, 'cap']
];
for (const a of HERO3) { ART[a[0]] = hero3(a[4], a[5], a[6]); add(a[0], a[1], 'Heroes', 92, 124, 'player', a[2], a[3], { sit: 1 }); }

/* ---------- vehicles to ride: drawn side-on, facing right ---------- */
ART['hero-plane'] = function (c, w, h, o, t) {
  const col = o.color, ol = dk(col), lw = olw(w, h);
  Pf(c, [-w * 0.46, -h * 0.34, -w * 0.3, -h * 0.34, -w * 0.2, -h * 0.02, -w * 0.4, -h * 0.02], o.color2, dk(o.color2), lw);
  Qf(c, [-w * 0.44, 0, -w * 0.4, -h * 0.26, w * 0.2, -h * 0.26, w * 0.46, -h * 0.2, w * 0.46, h * 0.04, w * 0.3, h * 0.26, -w * 0.3, h * 0.2, -w * 0.44, h * 0.14, -w * 0.44, 0], col, ol, lw);
  Rf(c, w * 0.02, -h * 0.2, w * 0.22, h * 0.2, 8, '#bfe6ff', '#39404d', lw * 0.7); Pf(c, [-w * 0.16, h * 0.04, w * 0.14, h * 0.04, -w * 0.02, h * 0.4, -w * 0.24, h * 0.4], o.color2, dk(o.color2), lw);
  Ef(c, w * 0.47, -h * 0.04, w * 0.03, h * 0.42 * Math.abs(Math.cos(t * 30)) + 3, '#d9e2ec', '#39404d', lw * 0.6); Ef(c, w * 0.45, -h * 0.04, w * 0.035, h * 0.07, INK);
};
ART['hero-boat'] = function (c, w, h, o, t) {
  const col = o.color, ol = dk(col), lw = olw(w, h), bob = Math.sin(t * 2.4) * h * 0.02;
  c.save(); c.translate(0, bob); c.rotate(Math.sin(t * 1.8) * 0.03);
  Rf(c, -w * 0.02, -h * 0.46, w * 0.04, h * 0.6, 2, '#8a5a30', '#3d2412', lw * 0.6); Pf(c, [w * 0.03, -h * 0.44, w * 0.34, h * 0.06, w * 0.03, h * 0.06], o.color2, dk(o.color2), lw * 0.8); Pf(c, [-w * 0.03, -h * 0.36, -w * 0.26, h * 0.06, -w * 0.03, h * 0.06], lit(o.color2, -0.1), dk(o.color2), lw * 0.8);
  Qf(c, [-w * 0.48, h * 0.12, -w * 0.4, h * 0.46, 0, h * 0.46, w * 0.36, h * 0.46, w * 0.48, h * 0.12], col, ol, lw); Rf(c, -w * 0.44, h * 0.14, w * 0.88, h * 0.07, 0, lit(col, 0.3)); c.restore();
};
ART['hero-bike'] = function (c, w, h, o, t, s) {
  const col = o.color, ol = dk(col), lw = olw(w, h), sp = s && s.vx ? s.walk || t * 8 : 0;
  for (const k of [-1, 1]) { Ef(c, k * w * 0.3, h * 0.26, h * 0.24, h * 0.24, '#2b2f38', '#0c0d10', lw); Ef(c, k * w * 0.3, h * 0.26, h * 0.1, h * 0.1, '#9aa7b8'); line(c, k * w * 0.3, h * 0.26, k * w * 0.3 + Math.cos(sp) * h * 0.2, h * 0.26 + Math.sin(sp) * h * 0.2, '#9aa7b8', lw * 0.5); }
  Pf(c, [-w * 0.3, h * 0.2, -w * 0.08, -h * 0.12, w * 0.2, -h * 0.12, w * 0.32, h * 0.22, w * 0.06, h * 0.22, -w * 0.02, h * 0.06], col, ol, lw); Rf(c, -w * 0.22, -h * 0.24, w * 0.26, h * 0.12, 6, INK); line(c, w * 0.2, -h * 0.12, w * 0.26, -h * 0.34, ol, lw); line(c, w * 0.18, -h * 0.34, w * 0.34, -h * 0.34, INK, lw);
  Ef(c, w * 0.32, -h * 0.04, w * 0.05, h * 0.07, '#fff3b0', '#8a6a10', lw * 0.5);
};
ART['hero-tank'] = function (c, w, h, o, t, s) {
  const col = o.color, ol = dk(col), lw = olw(w, h);
  Rf(c, -w * 0.48, h * 0.1, w * 0.96, h * 0.38, h * 0.19, '#2b2f38', '#0c0d10', lw); for (let i = 0; i < 5; i++) Ef(c, -w * 0.36 + i * w * 0.18, h * 0.29, h * 0.11, h * 0.11, '#6f7c8f', '#0c0d10', lw * 0.5);
  Rf(c, -w * 0.4, -h * 0.14, w * 0.8, h * 0.3, 8, col, ol, lw); Rf(c, w * 0.06, -h * 0.34, w * 0.44, h * 0.1, 4, lit(col, -0.2), ol, lw * 0.8); Qf(c, [-w * 0.24, -h * 0.12, -w * 0.22, -h * 0.46, 0, -h * 0.46, w * 0.16, -h * 0.46, w * 0.2, -h * 0.12], lit(col, 0.12), ol, lw); starPath(c, -w * 0.02, -h * 0.26, h * 0.1, h * 0.045, 5, -Math.PI / 2); fs(c, o.color2);
};
ART['hero-balloon'] = function (c, w, h, o, t) {
  const col = o.color, ol = dk(col), lw = olw(w, h);
  c.save(); c.translate(0, Math.sin(t * 1.6) * h * 0.015);
  for (const k of [-1, 1]) line(c, k * w * 0.2, h * 0.1, k * w * 0.12, h * 0.3, '#6b4a2a', lw * 0.5);
  c.beginPath(); c.moveTo(0, -h * 0.5); c.bezierCurveTo(w * 0.66, -h * 0.5, w * 0.5, h * 0.06, w * 0.14, h * 0.16); c.lineTo(-w * 0.14, h * 0.16); c.bezierCurveTo(-w * 0.5, h * 0.06, -w * 0.66, -h * 0.5, 0, -h * 0.5); fs(c, col, ol, lw);
  c.save(); c.clip(); c.fillStyle = o.color2; for (const k of [-1, 1]) { c.beginPath(); c.ellipse(k * w * 0.3, -h * 0.16, w * 0.12, h * 0.4, 0, 0, TAU); c.fill(); } c.restore();
  Rf(c, -w * 0.14, h * 0.3, w * 0.28, h * 0.19, 6, '#b98450', '#5a3a1c', lw); line(c, -w * 0.14, h * 0.38, w * 0.14, h * 0.38, '#5a3a1c', lw * 0.5); c.restore();
};
ART['hero-heli'] = function (c, w, h, o, t) {
  const col = o.color, ol = dk(col), lw = olw(w, h);
  Rf(c, -w * 0.48, -h * 0.08, w * 0.3, h * 0.1, 4, lit(col, -0.2), ol, lw * 0.8); Ef(c, -w * 0.46, -h * 0.03, h * 0.14 * Math.abs(Math.sin(t * 26)) + 3, h * 0.14, '#d9e2ec', '#39404d', lw * 0.5);
  Qf(c, [-w * 0.22, 0, -w * 0.2, -h * 0.3, w * 0.12, -h * 0.3, w * 0.44, -h * 0.28, w * 0.44, h * 0.06, w * 0.4, h * 0.3, w * 0.06, h * 0.3, -w * 0.2, h * 0.3, -w * 0.22, 0], col, ol, lw);
  Qf(c, [w * 0.08, -h * 0.22, w * 0.36, -h * 0.22, w * 0.38, h * 0.04, w * 0.08, h * 0.04, w * 0.08, -h * 0.22], '#bfe6ff', '#39404d', lw * 0.7); Rf(c, w * 0.08, -h * 0.42, w * 0.04, h * 0.14, 2, ol);
  Ef(c, w * 0.1, -h * 0.43, w * 0.46 * Math.abs(Math.cos(t * 24)) + 4, h * 0.03, '#d9e2ec', '#39404d', lw * 0.5); for (const k of [-1, 1]) line(c, w * 0.1 + k * w * 0.14, h * 0.3, w * 0.1 + k * w * 0.14, h * 0.42, ol, lw * 0.7); line(c, -w * 0.14, h * 0.44, w * 0.36, h * 0.44, ol, lw);
};
ART['hero-kart'] = function (c, w, h, o, t, s) {
  const col = o.color, ol = dk(col), lw = olw(w, h);
  for (const k of [-1, 1]) Ef(c, k * w * 0.3, h * 0.26, h * 0.22, h * 0.22, '#2b2f38', '#0c0d10', lw);
  Qf(c, [-w * 0.46, h * 0.2, -w * 0.46, -h * 0.06, -w * 0.2, -h * 0.06, 0, -h * 0.06, w * 0.14, h * 0.02, w * 0.46, h * 0.04, w * 0.48, h * 0.24, 0, h * 0.26, -w * 0.46, h * 0.2], col, ol, lw);
  Rf(c, -w * 0.5, -h * 0.28, w * 0.1, h * 0.26, 3, o.color2, dk(o.color2), lw * 0.7); Ef(c, -w * 0.08, -h * 0.22, h * 0.2, h * 0.2, o.color2, dk(o.color2), lw); Rf(c, -w * 0.06, -h * 0.28, h * 0.22, h * 0.1, 4, '#10141c'); line(c, w * 0.08, -h * 0.02, w * 0.16, -h * 0.2, INK, lw);
};
ART['hero-rocket'] = function (c, w, h, o, t, s) {
  const col = o.color, ol = dk(col), lw = olw(w, h), fl = 0.7 + Math.sin(t * 40) * 0.3;
  Pf(c, [-w * 0.34, -h * 0.16, -w * 0.34 - w * 0.2 * fl, 0, -w * 0.34, h * 0.16], '#ffb13b', '#ff5a1f', lw * 0.6);
  for (const k of [-1, 1]) Pf(c, [-w * 0.34, k * h * 0.14, -w * 0.48, k * h * 0.46, -w * 0.1, k * h * 0.24], o.color2, dk(o.color2), lw);
  Qf(c, [-w * 0.36, -h * 0.26, 0, -h * 0.34, w * 0.2, -h * 0.3, w * 0.44, -h * 0.2, w * 0.5, 0, w * 0.44, h * 0.2, w * 0.2, h * 0.3, 0, h * 0.34, -w * 0.36, h * 0.26], col, ol, lw); Ef(c, w * 0.12, 0, h * 0.16, h * 0.16, '#bfe6ff', '#39404d', lw * 0.8);
};
for (const a of [['hero-plane', 'Plane', 180, 110, '#e5372b', '#f4f1ea'], ['hero-boat', 'Sailboat', 170, 150, '#b5553c', '#f4f1ea'], ['hero-bike', 'Motorbike', 170, 110, '#3f6fd6', '#ffd23f'], ['hero-tank', 'Toy tank', 180, 120, '#57a05a', '#ffd23f', { steer: 1 }],
  ['hero-balloon', 'Hot-air balloon', 150, 200, '#e5372b', '#ffd23f'], ['hero-heli', 'Helicopter', 190, 130, '#ffc93c', '#22242c'], ['hero-kart', 'Go-kart', 160, 100, '#57c27a', '#e5372b', { steer: 1 }], ['hero-rocket', 'Rocket ship', 170, 100, '#e9edf2', '#e5372b']])
  add(a[0], a[1], 'Heroes', a[2], a[3], 'player', a[4], a[5], Object.assign({ sit: 1 }, a[6]));

/* ---------- creatures: one builder, many bodies ---------- */
function mob(sp) {
  return function (c, w, h, o, t, s) {
    const col = o.color, c2 = o.color2, ol = dk(col), lw = olw(w, h), wob = Math.sin(t * 6 + (o.x || 0) * 0.01), vy = s && s.vy ? clamp(-s.vy / 3000, -0.2, 0.25) : 0, run = s && Math.abs(s.vx || 0) > 20 ? 1 : 0;
    c.save(); c.translate(0, h / 2); c.scale(1 - vy * 0.5, 1 + vy); c.translate(0, -h / 2);
    const bw = w * (sp.bw || 0.82), bh = h * (sp.bh || 0.7), by = h / 2 - bh / 2 - (sp.legs ? h * 0.13 : 0) - (sp.tent ? h * 0.2 : 0) - (sp.fly ? h * 0.05 + Math.sin(t * 5 + (o.x || 0)) * h * 0.04 : 0);
    if (sp.wings) for (const k of [-1, 1]) { c.save(); c.translate(k * bw * 0.3, by - bh * 0.18); c.rotate(k * (0.45 + Math.sin(t * (sp.fly ? 24 : 5)) * 0.45)); if (sp.wings === 3) Pf(c, [0, 0, k * bw * 0.66, -bh * 0.3, k * bw * 0.52, bh * 0.02, k * bw * 0.62, bh * 0.22, k * bw * 0.3, bh * 0.1], c2, dk(c2), lw * 0.8); else Ef(c, k * bw * 0.34, 0, bw * 0.38, bh * 0.2, sp.wings === 2 ? 'rgba(235,245,255,.8)' : c2, ol, lw * 0.7); c.restore(); }
    if (sp.tail) { c.save(); c.translate(-bw * 0.42, by + bh * 0.22); c.rotate(-0.4 + wob * 0.2); if (sp.tail === 2) Qf(c, [0, 0, -bw * 0.3, -bh * 0.1, -bw * 0.34, -bh * 0.44], null, col, lw * 2.2); else Pf(c, [0, -bh * 0.1, -bw * 0.36, -bh * 0.3, -bw * 0.26, 0, -bw * 0.36, bh * 0.16, 0, bh * 0.1], col, ol, lw); c.restore(); }
    if (sp.legs) for (let i = 0; i < sp.legs; i++) { const lx = sp.legs > 1 ? -bw * 0.34 + bw * 0.68 * i / (sp.legs - 1) : 0, up = Math.max(0, Math.sin(t * 11 + i * 2.1)) * h * 0.06 * run; if (sp.legs > 4) line(c, lx * 0.5, by + bh * 0.2, lx * 1.5, h / 2 - up - 3, ol, lw * 1.2); else Rf(c, lx - w * 0.055, h / 2 - h * 0.22 - up, w * 0.11, h * 0.22, w * 0.045, dk(col, -0.35), ol, lw); }
    if (sp.tent) for (let i = 0; i < sp.tent; i++) { const tx = -bw * 0.34 + bw * 0.68 * i / (sp.tent - 1); Qf(c, [tx, by + bh * 0.2, tx + Math.sin(t * 3 + i) * w * 0.08, by + bh * 0.6, tx + Math.sin(t * 3 + i + 1) * w * 0.05, h / 2 - 3], null, col, lw * 1.6); }
    if (sp.shape === 'box') Rf(c, -bw / 2, by - bh / 2, bw, bh, w * 0.09, col, ol, lw);
    else if (sp.shape === 'tri') Pf(c, [-bw / 2, by + bh / 2, 0, by - bh / 2, bw / 2, by + bh / 2], col, ol, lw);
    else if (sp.shape === 'drop') { c.beginPath(); c.moveTo(0, by - bh / 2); c.bezierCurveTo(bw * 0.7, by - bh * 0.1, bw * 0.5, by + bh / 2, 0, by + bh / 2); c.bezierCurveTo(-bw * 0.5, by + bh / 2, -bw * 0.7, by - bh * 0.1, 0, by - bh / 2); fs(c, col, ol, lw); }
    else if (sp.shape === 'dome') { c.beginPath(); c.moveTo(-bw / 2, by + bh / 2); c.bezierCurveTo(-bw / 2, by - bh * 0.86, bw / 2, by - bh * 0.86, bw / 2, by + bh / 2); c.closePath(); fs(c, col, ol, lw); }
    else if (sp.shape === 'star') { starPath(c, 0, by, bw / 2, bw * 0.3, 8, t * 0.6); fs(c, col, ol, lw); }
    else if (sp.shape === 'diamond') Pf(c, [0, by - bh / 2, bw / 2, by, 0, by + bh / 2, -bw / 2, by], col, ol, lw);
    else Ef(c, 0, by, bw / 2, bh / 2, col, ol, lw);
    if (sp.belly) Ef(c, w * 0.02, by + bh * 0.16, bw * 0.3, bh * 0.25, lit(col, 0.4));
    if (sp.band) { c.save(); if (sp.shape === 'box') rr(c, -bw / 2, by - bh / 2, bw, bh, w * 0.09); else el(c, 0, by, bw / 2, bh / 2); c.clip(); c.fillStyle = c2; for (let i = 0; i < sp.band; i++) c.fillRect(-bw * 0.42 + i * bw * 0.84 / sp.band, by - bh, bw * 0.4 / sp.band, bh * 2); c.restore(); }
    if (sp.shell) { c.beginPath(); c.arc(-bw * 0.04, by + bh * 0.02, bw * 0.42, Math.PI, 0); c.closePath(); fs(c, c2, dk(c2), lw); for (const k of [-1, 0, 1]) line(c, k * bw * 0.16 - bw * 0.04, by, k * bw * 0.26 - bw * 0.04, by - bh * 0.3, dk(c2), lw * 0.6); }
    if (sp.spikes) for (let i = 0; i < sp.spikes; i++) { const a = Math.PI * (1.12 + 0.76 * i / (sp.spikes - 1 || 1)), x = Math.cos(a) * bw * 0.47, y = by + Math.sin(a) * bh * 0.47; c.save(); c.translate(x, y); c.rotate(a + Math.PI / 2); Pf(c, [-w * 0.06, 2, 0, -h * 0.17, w * 0.06, 2], c2, dk(c2), lw * 0.7); c.restore(); }
    if (sp.horns) for (const k of [-1, 1]) Pf(c, [k * bw * 0.16, by - bh * 0.42, k * bw * 0.36, by - bh * 0.8, k * bw * 0.36, by - bh * 0.32], c2, dk(c2), lw * 0.8);
    if (sp.ears) for (const k of [-1, 1]) { if (sp.ears === 2) Pf(c, [k * bw * 0.16, by - bh * 0.42, k * bw * 0.34, by - bh * 0.78, k * bw * 0.42, by - bh * 0.28], col, ol, lw); else Ef(c, k * bw * 0.34, by - bh * 0.42, bw * 0.13, bh * 0.17, col, ol, lw); }
    if (sp.ant) for (const k of [-1, 1]) { line(c, k * bw * 0.14, by - bh * 0.44, k * bw * 0.26, by - bh * 0.78 + wob * 3, ol, lw * 0.7); Ef(c, k * bw * 0.26, by - bh * 0.8 + wob * 3, w * 0.045, w * 0.045, c2, ol, lw * 0.6); }
    if (sp.prop) { Rf(c, -w * 0.02, by - bh * 0.64, w * 0.04, bh * 0.16, 2, ol); Ef(c, 0, by - bh * 0.66, bw * 0.42 * Math.abs(Math.cos(t * 30)) + 3, h * 0.03, c2, ol, lw * 0.6); }
    if (sp.fin) Pf(c, [-bw * 0.1, by - bh * 0.42, bw * 0.02, by - bh * 0.84, bw * 0.2, by - bh * 0.4], c2, dk(c2), lw * 0.8);
    if (sp.hat) { Rf(c, -bw * 0.3, by - bh * 0.56, bw * 0.6, bh * 0.1, 3, c2, dk(c2), lw * 0.7); Rf(c, -bw * 0.18, by - bh * 0.86, bw * 0.36, bh * 0.32, 4, c2, dk(c2), lw * 0.7); }
    if (sp.flame) for (let i = 0; i < 3; i++) Pf(c, [(i - 1) * bw * 0.22 - bw * 0.1, by - bh * 0.4, (i - 1) * bw * 0.22 + Math.sin(t * 9 + i) * 4, by - bh * (0.8 + (i === 1 ? 0.16 : 0) + Math.sin(t * 12 + i * 2) * 0.05), (i - 1) * bw * 0.22 + bw * 0.1, by - bh * 0.4], c2, dk(c2, -0.3), lw * 0.5);
    const ey = by - bh * (sp.eyeY == null ? 0.08 : sp.eyeY), er = w * (sp.eye || 0.085);
    if (sp.eyes === 1) { Ef(c, w * 0.05, ey, er * 1.6, er * 1.7, '#ffffff', ol, lw * 0.6); Ef(c, w * 0.05 + er * 0.45, ey, er * 0.75, er * 0.85, sp.iris || '#1b1d2a'); }
    else if (sp.eyes === 3) for (const k of [-1, 0, 1]) { Ef(c, w * 0.04 + k * er * 1.9, ey - (k ? 0 : er * 0.7), er * 0.78, er * 0.88, '#ffffff'); Ef(c, w * 0.04 + k * er * 1.9 + er * 0.2, ey - (k ? 0 : er * 0.7), er * 0.38, er * 0.46, '#1b1d2a'); }
    else if (sp.eyes === 'glow') for (const x of [-w * 0.06, w * 0.16]) { Ef(c, x, ey, er * 1.5, er * 1.5, alpha(sp.gc || c2, 0.35)); Ef(c, x, ey, er * 0.8, er * 0.8, sp.gc || c2); }
    else if (sp.eyes === 'slit') for (const x of [-w * 0.06, w * 0.16]) { Ef(c, x, ey, er, er * 0.8, '#ffe95a'); Ef(c, x + er * 0.1, ey, er * 0.22, er * 0.75, '#1b1d2a'); }
    else if (sp.eyes !== 0) eyes(c, -w * 0.06, w * 0.16, ey, er, t, 1);
    if (sp.angry) { line(c, -w * 0.17, ey - er * 2.1, -w * 0.0, ey - er * 1.25, ol, lw * 0.8); line(c, w * 0.1, ey - er * 1.25, w * 0.27, ey - er * 2.1, ol, lw * 0.8); }
    if (sp.mouth === 'teeth') { Rf(c, -w * 0.11, by + bh * 0.13, w * 0.34, bh * 0.17, 4, '#3a1020', ol, lw * 0.6); for (let i = 0; i < 4; i++) Pf(c, [-w * 0.1 + i * w * 0.08, by + bh * 0.13, -w * 0.06 + i * w * 0.08, by + bh * 0.23, -w * 0.02 + i * w * 0.08, by + bh * 0.13], '#ffffff'); }
    else if (sp.mouth === 'fang') { c.beginPath(); c.arc(w * 0.05, by + bh * 0.08, w * 0.13, 0.15, Math.PI - 0.15); fs(c, null, ol, lw * 0.7); for (const k of [-1, 1]) Pf(c, [w * 0.05 + k * w * 0.09, by + bh * 0.15, w * 0.05 + k * w * 0.06, by + bh * 0.32, w * 0.05 + k * w * 0.02, by + bh * 0.19], '#ffffff', '#9aa0a8', lw * 0.3); }
    else if (sp.mouth === 'beak') Pf(c, [w * 0.18, by - bh * 0.02, w * 0.5, by + bh * 0.08, w * 0.18, by + bh * 0.2], '#ffb13b', dk('#ffb13b'), lw * 0.7);
    else if (sp.mouth === 'o') Ef(c, w * 0.06, by + bh * 0.2, w * 0.05, w * 0.06, '#3a1020');
    else if (sp.mouth === 'grin') { c.beginPath(); c.arc(w * 0.05, by + bh * 0.06, w * 0.17, 0.1, Math.PI - 0.1); c.closePath(); fs(c, '#3a1020', ol, lw * 0.6); Rf(c, -w * 0.08, by + bh * 0.07, w * 0.26, bh * 0.06, 2, '#ffffff'); }
    else if (sp.mouth !== 0) { c.beginPath(); c.arc(w * 0.05, by + bh * 0.1, w * 0.1, 0.25, Math.PI - 0.25); fs(c, null, ol, lw * 0.7); }
    if (sp.claws) for (const k of [-1, 1]) { c.save(); c.translate(k * bw * 0.5, by + bh * 0.1); c.rotate(k * (0.3 + wob * 0.15)); Ef(c, k * w * 0.08, 0, w * 0.1, h * 0.1, c2, dk(c2), lw * 0.7); Pf(c, [k * w * 0.1, -h * 0.02, k * w * 0.22, -h * 0.1, k * w * 0.2, h * 0.04], col, ol, lw * 0.6); c.restore(); }
    c.restore();
  };
}
const MOBS = [
  ['en-boar', 'Boar', 150, 110, '#8a5a40', '#f4f1ea', { legs: 4, bw: 0.84, bh: 0.6, horns: 1, angry: 1, mouth: 0, tail: 2, eyeY: 0.04 }, { move: 'charge', speed: 220, stomp: true, hp: 2 }],
  ['en-wolf', 'Wolf', 150, 120, '#7c8794', '#e9edf2', { legs: 4, bw: 0.8, bh: 0.56, ears: 2, tail: 1, angry: 1, mouth: 'fang', belly: 1 }, { move: 'chase', speed: 240, stomp: true, hp: 2 }],
  ['en-scorpion', 'Scorpion', 150, 100, '#c9703a', '#5a2a10', { legs: 6, bw: 0.7, bh: 0.5, claws: 1, tail: 2, angry: 1, mouth: 0 }, { move: 'patrol', speed: 150, stomp: false, hp: 2 }],
  ['en-beetle', 'Beetle', 120, 90, '#3f6fd6', '#22242c', { legs: 6, bw: 0.8, bh: 0.62, shell: 1, ant: 1, mouth: 0 }, { move: 'patrol', speed: 120, stomp: true, hp: 1 }],
  ['en-mole', 'Mole', 110, 100, '#6b5a4c', '#ffc2d4', { shape: 'dome', bw: 0.84, bh: 0.86, belly: 1, mouth: 'teeth', eye: 0.05 }, { move: 'still', speed: 0, stomp: true, hp: 1 }],
  ['en-penguin', 'Ice penguin', 100, 120, '#2c3142', '#ffffff', { shape: 'drop', bw: 0.8, bh: 0.86, belly: 1, mouth: 'beak', legs: 2 }, { move: 'patrol', speed: 140, stomp: true, hp: 1 }],
  ['en-yeti', 'Yeti', 200, 240, '#e9f4ff', '#7bd0ff', { shape: 'dome', legs: 2, bw: 0.86, bh: 0.74, horns: 1, angry: 1, mouth: 'teeth', belly: 1 }, { move: 'patrol', speed: 110, stomp: true, hp: 4 }],
  ['en-cactus', 'Walking cactus', 100, 150, '#4fae5a', '#ff7ab8', { shape: 'box', legs: 2, bw: 0.6, bh: 0.76, spikes: 5, mouth: 'o', hat: 0 }, { move: 'patrol', speed: 90, stomp: false, hp: 2 }],
  ['en-mummy', 'Mummy', 100, 150, '#e8dcb8', '#b8ad8f', { shape: 'box', legs: 2, bw: 0.62, bh: 0.72, band: 4, eyes: 'glow', gc: '#ff7a2f', mouth: 0 }, { move: 'chase', speed: 120, stomp: true, hp: 2 }],
  ['en-zombie', 'Zombie', 100, 150, '#8fbf7a', '#5a4a6a', { shape: 'box', legs: 2, bw: 0.62, bh: 0.72, mouth: 'teeth', eyes: 1 }, { move: 'chase', speed: 100, stomp: true, hp: 2 }],
  ['en-skull', 'Floating skull', 110, 110, '#f4f1ea', '#ff5a4d', { fly: 1, bw: 0.84, bh: 0.84, eyes: 'glow', mouth: 'teeth', flame: 0 }, { move: 'chase', speed: 200, stomp: false, hp: 1 }],
  ['en-pumpkin', 'Jack-o-hopper', 120, 110, '#ff8a2f', '#ffd23f', { bw: 0.9, bh: 0.8, eyes: 'glow', mouth: 'grin', hat: 0, fin: 0 }, { move: 'hop', speed: 240, stomp: true, hp: 1 }],
  ['en-witch', 'Witch', 120, 150, '#6b4fd6', '#22242c', { fly: 1, shape: 'tri', bw: 0.8, bh: 0.66, hat: 1, mouth: 'grin', eyeY: -0.02 }, { move: 'swoop', speed: 300, stomp: true, hp: 2 }],
  ['en-fireball', 'Fire sprite', 100, 110, '#ff7a2f', '#ffd23f', { fly: 1, bw: 0.76, bh: 0.7, flame: 1, mouth: 'o' }, { move: 'fly', speed: 300, range: 360, stomp: false, hp: 1 }],
  ['en-icicle', 'Frost sprite', 100, 110, '#bfe9ff', '#ffffff', { fly: 1, shape: 'diamond', bw: 0.74, bh: 0.86, mouth: 0, eye: 0.07 }, { move: 'fly', speed: 240, range: 420, stomp: false, hp: 1 }],
  ['en-cloud', 'Storm cloud', 170, 110, '#6f7c8f', '#ffd23f', { fly: 1, bw: 0.94, bh: 0.62, angry: 1, mouth: 0, ears: 1 }, { move: 'turret', speed: 0, stomp: false, hp: 3, rate: 2.6, aim: true }],
  ['en-eye', 'Watcher', 110, 110, '#e85fd0', '#35e0ff', { fly: 1, bw: 0.84, bh: 0.84, eyes: 1, iris: '#35e0ff', mouth: 0, wings: 3 }, { move: 'chase', speed: 180, stomp: false, hp: 2 }],
  ['en-ufo', 'Mini saucer', 150, 90, '#9aa7b8', '#7be3ff', { fly: 1, shape: 'dome', bw: 0.9, bh: 0.6, eyes: 3, mouth: 0, ant: 1 }, { move: 'turret', speed: 0, stomp: false, hp: 2, rate: 1.8, aim: true }],
  ['en-robot', 'Patrol robot', 110, 140, '#9aa7b8', '#ff4d4d', { shape: 'box', legs: 2, bw: 0.74, bh: 0.64, eyes: 'glow', mouth: 'teeth', ant: 1 }, { move: 'patrol', speed: 170, stomp: true, hp: 3 }],
  ['en-drill', 'Driller', 130, 110, '#e8b23c', '#6f7c8f', { shape: 'box', legs: 4, bw: 0.7, bh: 0.6, fin: 1, angry: 1, mouth: 0 }, { move: 'charge', speed: 260, stomp: false, hp: 3 }],
  ['en-copter', 'Copter bot', 120, 120, '#57c27a', '#22242c', { fly: 1, shape: 'box', bw: 0.7, bh: 0.56, prop: 1, eyes: 1, mouth: 0 }, { move: 'swoop', speed: 320, stomp: true, hp: 1 }],
  ['en-shark', 'Shark', 190, 110, '#6f8fb0', '#ffffff', { bw: 0.9, bh: 0.6, fin: 1, tail: 1, mouth: 'teeth', angry: 1, belly: 1 }, { move: 'fly', speed: 320, range: 600, stomp: false, hp: 3 }],
  ['en-octo', 'Octopus', 140, 140, '#e85f8a', '#ffc2d4', { shape: 'dome', bw: 0.8, bh: 0.56, tent: 5, mouth: 'o', eyeY: 0 }, { move: 'fly', speed: 160, range: 300, stomp: false, hp: 2 }],
  ['en-puffer', 'Puffer fish', 120, 110, '#ffd23f', '#ff8a2f', { bw: 0.82, bh: 0.8, spikes: 7, tail: 1, mouth: 'o' }, { move: 'fly', speed: 120, range: 240, stomp: false, hp: 1 }],
  ['en-eel', 'Eel', 200, 70, '#3fae8a', '#ffe95a', { bw: 0.96, bh: 0.6, tail: 1, eyes: 'slit', mouth: 'fang', band: 5 }, { move: 'fly', speed: 380, range: 540, stomp: false, hp: 2 }],
  ['en-turtle', 'Snapper', 140, 100, '#7bc86a', '#3f8a4a', { legs: 4, bw: 0.82, bh: 0.6, shell: 1, mouth: 'beak', eyeY: -0.04 }, { move: 'patrol', speed: 90, stomp: true, hp: 3 }],
  ['en-mushroom', 'Sporeling', 100, 110, '#e5372b', '#f4f1ea', { shape: 'dome', legs: 2, bw: 0.9, bh: 0.66, mouth: 0, eye: 0.07, eyeY: -0.14 }, { move: 'patrol', speed: 130, stomp: true, hp: 1 }],
  ['en-slug', 'Lava slug', 150, 80, '#ff7a2f', '#ffd23f', { shape: 'dome', bw: 0.94, bh: 0.8, ant: 1, mouth: 0, band: 3 }, { move: 'patrol', speed: 70, stomp: false, hp: 2 }],
  ['en-rat', 'Rat', 120, 80, '#8f8a96', '#ffc2d4', { legs: 4, bw: 0.84, bh: 0.6, ears: 1, tail: 2, mouth: 'teeth', eye: 0.06 }, { move: 'patrol', speed: 260, stomp: true, hp: 1 }],
  ['en-crow', 'Crow', 120, 100, '#2c3142', '#ffb13b', { fly: 1, bw: 0.7, bh: 0.6, wings: 1, mouth: 'beak', angry: 1, tail: 1 }, { move: 'swoop', speed: 360, stomp: true, hp: 1 }],
  ['en-moth', 'Moth', 120, 100, '#c9b27a', '#8a5a30', { fly: 1, bw: 0.5, bh: 0.6, wings: 2, ant: 1, mouth: 0 }, { move: 'fly', speed: 200, range: 300, stomp: true, hp: 1 }],
  ['en-dragon', 'Dragonling', 170, 150, '#c0392b', '#ffb13b', { fly: 1, bw: 0.7, bh: 0.6, wings: 3, horns: 1, tail: 1, mouth: 'fang', eyes: 'slit', belly: 1 }, { move: 'turret', speed: 0, stomp: false, hp: 4, rate: 2.2, aim: true }],
  ['en-knight', 'Dark knight', 120, 160, '#4a5568', '#c0392b', { shape: 'box', legs: 2, bw: 0.7, bh: 0.7, horns: 1, eyes: 'glow', mouth: 0, fin: 1 }, { move: 'charge', speed: 200, stomp: true, hp: 4 }],
  ['en-imp', 'Imp', 100, 110, '#e5372b', '#22242c', { fly: 1, bw: 0.7, bh: 0.64, horns: 1, wings: 3, tail: 2, mouth: 'grin', angry: 1 }, { move: 'swoop', speed: 340, stomp: true, hp: 1 }],
  ['en-blobking', 'King blob', 260, 220, '#8e5cf7', '#ffd23f', { shape: 'dome', bw: 0.96, bh: 0.9, horns: 0, hat: 0, spikes: 5, mouth: 'grin', belly: 1, eye: 0.06 }, { move: 'hop', speed: 200, stomp: true, hp: 6 }],
  ['en-starfish', 'Spinner', 120, 120, '#ff9a2f', '#ffd23f', { fly: 1, shape: 'star', bw: 0.96, bh: 0.9, mouth: 'o', eye: 0.06, eyeY: 0 }, { move: 'fly', speed: 280, range: 480, stomp: false, hp: 2 }]
];
for (const a of MOBS) { ART[a[0]] = mob(a[6]); add(a[0], a[1], 'Enemies', a[2], a[3], 'enemy', a[4], a[5], { p: a[7], sit: a[6].fly ? 0 : 1 }); }
/* friendly animals for scenery, from the same builder */
const PETS = [
  ['sc-cat', 'Sitting cat', 110, 110, '#f2a23c', '#ffffff', { shape: 'drop', bw: 0.7, bh: 0.86, ears: 2, tail: 2, belly: 1 }], ['sc-dog', 'Puppy', 130, 100, '#c98a4a', '#7a4a22', { legs: 4, bw: 0.8, bh: 0.56, ears: 1, tail: 2, belly: 1 }],
  ['sc-cow', 'Cow', 190, 140, '#f4f1ea', '#3a3440', { legs: 4, bw: 0.86, bh: 0.56, horns: 1, band: 2, tail: 2, mouth: 'o' }], ['sc-sheep', 'Sheep', 150, 120, '#ffffff', '#3a3440', { legs: 4, bw: 0.86, bh: 0.64, ears: 1, eyeY: 0.02 }],
  ['sc-chicken', 'Chicken', 90, 100, '#ffffff', '#e5372b', { legs: 2, bw: 0.7, bh: 0.62, fin: 1, mouth: 'beak', tail: 1 }], ['sc-duck', 'Duck', 100, 90, '#ffd23f', '#ff8a2f', { bw: 0.8, bh: 0.64, mouth: 'beak', tail: 1 }],
  ['sc-owl', 'Owl', 100, 120, '#9a6a3a', '#ffd23f', { shape: 'drop', bw: 0.8, bh: 0.9, ears: 2, mouth: 'beak', belly: 1, eye: 0.1 }], ['sc-butterfly', 'Butterfly', 90, 80, '#ff7ab8', '#ffd23f', { fly: 1, bw: 0.24, bh: 0.6, wings: 1, ant: 1, eyes: 0, mouth: 0 }],
  ['sc-bird', 'Songbird', 80, 70, '#35c3e8', '#ffffff', { bw: 0.74, bh: 0.7, mouth: 'beak', tail: 1, belly: 1, wings: 1 }], ['sc-fishes', 'Little fish', 90, 60, '#ff9a2f', '#ffffff', { fly: 1, bw: 0.8, bh: 0.7, tail: 1, mouth: 0, band: 2 }],
  ['sc-turtle', 'Garden turtle', 120, 80, '#7bc86a', '#3f8a4a', { legs: 4, bw: 0.82, bh: 0.6, shell: 1, eyeY: -0.04 }], ['sc-rabbit', 'Rabbit', 90, 110, '#e9e2f5', '#ff9fb5', { shape: 'drop', bw: 0.74, bh: 0.7, ears: 2, belly: 1, legs: 2 }],
  ['sc-pig', 'Pig', 140, 100, '#ff9fb5', '#e85f8a', { legs: 4, bw: 0.84, bh: 0.6, ears: 2, tail: 2, mouth: 'o' }], ['sc-hedgehog', 'Hedgehog', 110, 80, '#c9a27a', '#6b4a2a', { legs: 4, bw: 0.84, bh: 0.64, spikes: 7, eye: 0.06 }]
];
for (const a of PETS) { ART[a[0]] = mob(a[6]); add(a[0], a[1], 'Scenery', a[2], a[3], 'none', a[4], a[5], { sit: a[6].fly ? 0 : 1 }); }
