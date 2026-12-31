/* =====================================================================
   CAMERA PIECES: where the picture stays, holds still, looks or stops. Seen only in the editor.
   ===================================================================== */
ROLES.camera = { name: 'Camera', help: 'Tells the camera what to do while the player is here. Not seen in the game.', p: { shot: 'room' } };
const camIcon = (c, x, y, s, col) => { Rf(c, x - s * 0.62, y - s * 0.34, s * 0.86, s * 0.68, s * 0.12, col); Pf(c, [x + s * 0.3, y - s * 0.08, x + s * 0.64, y - s * 0.32, x + s * 0.64, y + s * 0.32, x + s * 0.3, y + s * 0.08], col); Ef(c, x - s * 0.4, y - s * 0.52, s * 0.2, s * 0.2, null, col, s * 0.1); Ef(c, x + s * 0.02, y - s * 0.52, s * 0.2, s * 0.2, null, col, s * 0.1); };
const SHOTNAME = { room: 'CAMERA STAYS IN HERE', still: 'CAMERA HOLDS STILL', shift: 'CAMERA LOOKS ASIDE', close: 'CLOSE-UP', start: 'OPENING SHOT', look: 'LOOK HERE', wall: 'CAMERA WALL' };
function cameraArt(c, w, h, o) {
  const col = o.color, P = o.p || {}, shot = P.shot || 'room', s = clamp(Math.min(w, h) * 0.12, 34, 150);
  if (shot === 'wall') { Rf(c, -w / 2, -h / 2, w, h, Math.min(w, h) / 2, alpha(col, 0.28), col, 6); const up = h >= w; for (let i = -2; i <= 2; i++) { const x = up ? 0 : i * w * 0.18, y = up ? i * h * 0.18 : 0; camIcon(c, x, y, Math.min(w, h) * 0.7, '#16130a'); } return; }
  if (shot === 'look') { const r = Math.min(w, h) / 2; Ef(c, 0, 0, r * 0.94, r * 0.94, alpha(col, 0.16), col, r * 0.07); Ef(c, 0, 0, r * 0.62, r * 0.36, '#f4f6f8', col, r * 0.06); Ef(c, 0, 0, r * 0.26, r * 0.26, col); Ef(c, 0, 0, r * 0.12, r * 0.12, '#16130a'); return; }
  Rf(c, -w / 2, -h / 2, w, h, 10, alpha(col, 0.07)); c.save(); c.setLineDash([44, 18, 8, 18]); rr(c, -w / 2 + 5, -h / 2 + 5, w - 10, h - 10, 10); fs(c, null, alpha(col, 0.95), 9); c.restore();
  const L = Math.min(w, h) * 0.12; for (const sx of [-1, 1]) for (const sy of [-1, 1]) { c.beginPath(); c.moveTo(sx * w / 2, sy * (h / 2 - L)); c.lineTo(sx * w / 2, sy * h / 2); c.lineTo(sx * (w / 2 - L), sy * h / 2); fs(c, null, col, 22); }
  line(c, -s * 0.5, 0, s * 0.5, 0, alpha(col, 0.8), 6); line(c, 0, -s * 0.5, 0, s * 0.5, alpha(col, 0.8), 6);
  if (P.zoom > 0 && !P.fit && shot !== 'room' || shot === 'start') { const z = P.zoom > 0 ? +P.zoom : 1, vw = 3840 / z, vh = 2160 / z; if (vw < w * 1.6 || shot === 'start') { c.save(); c.setLineDash([16, 14]); c.strokeStyle = alpha('#ffffff', 0.8); c.lineWidth = 6; c.strokeRect(-vw / 2, -vh / 2, vw, vh); c.restore(); } }
  c.save(); c.translate(-w / 2 + s * 0.9, -h / 2 + s * 1.02); Rf(c, -s * 0.72, -s * 0.76, s * 1.44, s * 1.4, s * 0.2, col); camIcon(c, 0, s * 0.1, s * 0.86, '#16130a'); c.restore();
  if (w > 520) { c.fillStyle = col; c.font = '800 ' + Math.round(s * 0.52) + 'px ' + FONT; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText((SHOTNAME[shot] || 'CAMERA') + (P.zoom > 0 && !P.fit ? '  ' + P.zoom + '×' : ''), -w / 2 + s * 1.85, -h / 2 + s * 1.0); }
}
for (const q of [
  ['cam-room', 'Camera room', 3840, 2160, '#35c3e8', { shot: 'room' }], ['cam-still', 'Still camera', 3840, 2160, '#f2b233', { shot: 'still', fit: true }], ['cam-close', 'Close-up area', 1920, 1080, '#e85fd0', { shot: 'follow', zoom: 1.6 }],
  ['cam-wide', 'Wide view area', 3840, 2160, '#57c27a', { shot: 'follow', zoom: 0.6 }], ['cam-ahead', 'Look-aside area', 1920, 1440, '#9b7bff', { shot: 'shift', dx: 6, dy: 0 }], ['cam-look', 'Look-here point', 240, 240, '#ff8a3a', { shot: 'look', radius: 14, pull: 0.6 }],
  ['cam-wall', 'Camera wall', 60, 2160, '#e5372b', { shot: 'wall' }], ['cam-floor', 'Camera floor', 3840, 60, '#e5372b', { shot: 'wall' }], ['cam-start', 'Opening shot', 960, 540, '#ffffff', { shot: 'start', hold: 1, glide: 1.8, wait: true }]
]) { ART[q[0]] = cameraArt; add(q[0], q[1], 'Cameras', q[2], q[3], 'camera', q[4], '#16130a', { p: q[5] }); }
