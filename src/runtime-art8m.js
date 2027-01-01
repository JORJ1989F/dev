/* A speech spot: a place where somebody says something. Produced by Jack Orville Rose Jr. */
add('lv-say', 'Speech spot', 'Level', 480, 480, 'none', '#3fd0ff', '#ffffff', { flat: 1, unseen: 1, p: { spot: true, says: 'Hello there!', who: 'hero' } });
ART['lv-say'] = function (c, w, h, o) {
  c.save(); c.strokeStyle = o.color || '#3fd0ff'; c.lineWidth = 7; c.setLineDash([26, 18]); c.globalAlpha = 0.9; c.beginPath(); c.roundRect(-w / 2 + 5, -h / 2 + 5, w - 10, h - 10, 24); c.stroke(); c.setLineDash([]); c.globalAlpha = 0.14; c.fillStyle = o.color || '#3fd0ff'; c.fill(); c.globalAlpha = 1;
  const s = Math.min(1, w / 260, h / 260); c.scale(s, s); c.fillStyle = '#ffffff'; c.strokeStyle = '#17181a'; c.lineWidth = 8; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-84, -60); c.quadraticCurveTo(-84, -84, -60, -84); c.lineTo(60, -84); c.quadraticCurveTo(84, -84, 84, -60); c.lineTo(84, 12); c.quadraticCurveTo(84, 36, 60, 36); c.lineTo(-6, 36); c.lineTo(-44, 78); c.lineTo(-38, 36); c.lineTo(-60, 36); c.quadraticCurveTo(-84, 36, -84, 12); c.closePath(); c.fill(); c.stroke();
  c.fillStyle = '#17181a'; for (const x of [-38, 0, 38]) { c.beginPath(); c.arc(x, -24, 11, 0, 7); c.fill(); } c.restore();
};
