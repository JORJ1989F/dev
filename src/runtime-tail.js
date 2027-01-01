/* Draw one still frame of a scene (4K screenshots, level thumbnails). */
function renderStill(canvas, project, scene, camX, camY, t) {
  const c = canvas.getContext('2d');
  c.setTransform(canvas.width / VW, 0, 0, canvas.height / VH, 0, 0);
  drawBackdrop(c, scene, camX, camY, t || 0); const wx = scene.weather && scene.weather !== 'none' && !canvas._plain; if (wx) drawWeather(c, scene.weather, (t || 0) + 3.2, camX, camY, scene.wx, 'back');
  c.save(); c.translate(-camX, -camY);
  for (const pass of [0, 1, 2]) for (const o of scene.objects) { if (o.role === 'camera' || (o.role === 'music' || o.role === 'sound') && !(o.p && o.p.seen)) continue; const d = o.depth == null ? 1 : o.depth; if ((d < 1 ? 0 : d > 1 ? 2 : 1) === pass) drawObject(c, o, t || 0, null, project); }
  c.restore(); if (scene.light && scene.light !== 'none') { lightOver(c, scene.light); c.save(); c.translate(-camX, -camY); lampsOver(c, scene, t || 0); c.restore(); } if (wx) drawWeather(c, scene.weather, (t || 0) + 3.2, camX, camY, scene.wx, 'front');
  c.setTransform(1, 0, 0, 1, 0, 0); if (scene.style && !canvas._plain) styleCanvas(canvas, scene.style, 0, 0, 0, 0, { x: camX / 2, y: camY / 2, t: t || 0 }); if (scene.filter && !canvas._plain) filterCanvas(canvas, scene.filter);
}

/* Build a self-contained playable web page: this runtime plus the project. */
function esc(s) { return String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]); }
function exportHTML(project, runtimeSource, engine) {        // engine: the 3D engine's scripts, only when the game has 3D levels
  /* The tag names are split up so this file can itself sit inside a script element. */
  const p = pruneAudio(normProject(project)), lt = '<', open = lt + 'script', close = lt + '/script>';
  const json = JSON.stringify(p).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');
  return lt + '!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">\n' +
    '<title>' + esc(p.name) + '</title>\n' + lt + '!-- Made with 4K Game Dev Studio. ' + esc(p.credits).replace(/--/g, '- -') + ' --' + '>\n' +
    '<style>html,body{margin:0;height:100%;background:#000;overflow:hidden}#game{position:fixed;inset:0}</style>\n</head>\n<body>\n<div id="game"></div>\n' +
    (engine || []).map(t => open + '>' + t.replace(/<\/script/gi, '<\\/script') + close + '\n').join('') +
    open + '>\n' + fontScript(p) + close + '\n' +
    open + ' id="gds-runtime">\n' + runtimeSource + '\n' + close + '\n' +
    open + ' id="gds-project" type="application/json">' + json + close + '\n' +
    open + '>GDS.boot(document.getElementById("game"), JSON.parse(document.getElementById("gds-project").textContent));' + close + '\n</body>\n</html>\n';
}
function boot(host, project) { gameFont(project && project.hud && project.hud.font); return createGame(host, project, { standalone: true }).start(); }

return {
  VW: VW, VH: VH, MAXW: MAXW, TILE: TILE, CREDIT: CREDIT, FONT: FONT,
  CATALOG: CATALOG, CAT_BY_ID: CAT_BY_ID, ROLES: ROLES, BACKDROPS: BACKDROPS, SONGS: SONGS, ART: ART, QUALITY: QUALITY, QNAME: QNAME,
  uid: uid, makeObject: makeObject, hitboxOf: hitboxOf, CH: CH, WEATHER: WEATHER, drawWeather: drawWeather, WX: WX, WXG: WXG, WXO: WXO, normWx: normWx, weatherData: weatherData, weather3: weather3, normProject: normProject, normObject: normObject,
  drawObject: drawObject, drawBackdrop: drawBackdrop, renderStill: renderStill, preload: preload,
  LIGHTS: LIGHTS, PPQ: PPQ, SYN: SYN, SYN0: SYN0, KITS: KITS, WAVES: WAVES, DRUMS: DRUMS, synOf: synOf, gmSyn: gmSyn, SFXD: SFXD, SFXX: SFXX, AMB: AMB, EVENTS: EVENTS, AUD_SRC: AUD_SRC, normSong: normSong, normAudio: normAudio, tempoMap: tempoMap, builtinSong: builtinSong, songPlayer: songPlayer, synthEngine: synthEngine, playLayers: playLayers, sfxLen: sfxLen, renderSong: renderSong, renderSfx: renderSfx, ambSamples: ambSamples, wavBytes: wavBytes, sfxLayers: sfxLayers, audioRefs: audioRefs, pruneAudio: pruneAudio, makeAudio: makeAudio, loadSettings: loadSettings, dataBytes: dataBytes,
  STYLES: STYLES, STYLE_GROUPS: STYLE_GROUPS, normStyle: normStyle, styleCode: styleCode, styleCanvas: styleCanvas, TOOLS: TOOLS, stylist: stylist, wearStyle: wearStyle,
  FILTERS: FILTERS, FKEYS: FKEYS, normFilter: normFilter, filterOf: filterOf, filterUrl: filterUrl, filterOver: filterOver, filterCanvas: filterCanvas,
  getImage: getImage, SHOTS: SHOTS, shotPic: shotPic, talkOf: talkOf, normStory: normStory, joinUp: joinUp, lightOver: lightOver, lampsOver: lampsOver, LIGHTING: LIGHTING, hillLine: hillLine,
  has3: has3, level3: level3, stage3: stage3, norm3: norm3,
  LANGS: LANGS, uiDict: uiDict, wordIn: wordIn, normLangs: normLangs, BUBS: BUBS, bubsIn: bubsIn, SCREENS: SCREENS, SCREENACTS: SCREENACTS, normScreens: normScreens, screenArt: screenArt, paintScreen: paintScreen, BUBGROUPS: BUBGROUPS, bubOf: bubOf, bubFont: bubFont, bubInk: bubInk, bubSize: bubSize, paintBub: paintBub, paintTail: paintTail, paintWords: paintWords, KEYACTS: KEYACTS, SIGHTS: SIGHTS,
  FONTS: FONTS, loadFont: loadFont, wantFont: wantFont, gameFont: gameFont, fontName: fontName, fontsOf: fontsOf, fontScript: fontScript, fontBytes: fontBytes,
  createGame: createGame, exportHTML: exportHTML, boot: boot, lit: lit
};
})();
