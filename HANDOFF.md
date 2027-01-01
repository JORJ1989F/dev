# 4K Game Dev Studio: how to add to it

For anyone (or any chat) picking this up. Produced by Jack Orville Rose Jr.

## Where things are

| What | Where |
|---|---|
| The studio's source (work here) | `JORJ1989F/dev`, branch `main` |
| The live copy people open | `JORJ1989F/JORJ1989F44`, folder `games/game-dev-studio` |
| The library that lists it | `JORJ1989F/JORJ1989F10` (`library/games.json`, `games.json`, `picks/games.json`) |
| 2D half: runtime, editor, Godot scripts | `src/` |
| 3D half | `engine3d/` is **made by a script**. Change `tools/` instead, never `engine3d/` by hand |
| The fighting stages | `tools/stages.js` (the 100 stages, class Stage), `tools/brawl-stage.js` (the stage works on every fighter, web) and the `gp(...)` patches in `tools/merge3d.py` (the same in Godot), `src/editor-more9zm.js` (the window). Pictures: `tools/stagepics.py 0/1`, then `node tools/stagesheet.js > /tmp/stagepics/list.json` and `tools/stagesheet.py`. Test: `test/stages.py all` plays a whole match of four computer fighters on each |
| The 500 stock 3D maps | `tools/stock3d/`, one file for each theme, joined into `engine3d/stock3d.js`; window `src/editor-more9zs.js`; pictures `tools/thumbs/stock3d.jpg`, 12 across, same order; test `test/stock.py all bot` |
| The 3D world generators | `tools/worlds3.js` and `tools/worlds/` (maps in the window: `tools/worldpics.py`, test: `test/worlds.py`) |
| The level generators | `src/editor-more9za.js` to `9zi.js` (test: `test/algos.py`) |
| Characters and pieces from the finished games | `packs/<game>/` |
| New assets waiting to be added | `incoming/<set name>/` |
| Finished games made with the studio | `games/` |

## Build and check

```sh
sh build.sh          # joins src/ into the single page index.html
```

`build.sh` puts files together in name order: `src/runtime-art*.js`, `src/runtime-data*.js`, `src/runtime-play.js`, `src/runtime-tail.js`, then `src/editor.js`, `src/editor-more*.js`, `src/editor-tail.js`. A new file with a matching name is picked up by itself. Never edit `index.html` directly, because the next build replaces it.

Serve the folder (`python3 -m http.server 8000`) and open `http://localhost:8000/`. Opening the file by double-click leaves the game libraries out.

## Adding 3D maps

There are 184 already, so look at the names first: `grep -oh "^[a-z]*('[a-z0-9]*'.\{0,40\}" tools/worlds3.js tools/worlds/*.js`.

1. Make one **new file** such as `tools/worlds/x-mymaps.js`. Do not change the files that are there.

```js
(() => {
const G = window.GDS3, { clamp, smooth, lerp } = G, { def } = G.WTOOLS, { sin, cos, hypot, abs, max, min, pow, PI } = Math;
/* id, name, one sentence about it, the lands it suits, and what makes it. kind: hill, sea, dry, wet, town, maze or odd */
def('mymap', 'My map', 'What is special about it.', 'meadowland taiga', w => {
  w.each((x, z) => w.n(x, z, .01, 4) * 30);                      // height in meters at every spot. w.n is noise from 0 to 1, w.size is how wide the map is
  for (const p of w.spread(8, 40)) w.house('cottage', p[0], p[1], w.rr(0, 360));   // eight houses, 40 meters apart
  // also: w.water = 0 (sea level), w.rim = 'sea', w.put(model, x, z, turn, size), w.block(x, z, radius), w.street(points, width), w.trails, w.spots, w.start, w.end
}, { kind: 'hill' });
})();
```

2. Put it into the page: `cat tools/worlds3.js tools/worlds/*.js > engine3d/worlds3.js`, raise `src/version.txt` by 0.1, then `sh build.sh`.
3. Serve the folder, open Level, Ways to make a 3D world, and look for your map. Try it with a few numbers and all three sizes. Every gem must have a trail, and nothing may stand in the way.
4. `git pull --rebase`, then push to `main` here. Copy `index.html` and `engine3d/worlds3.js` to `games/game-dev-studio` in `JORJ1989F44` too.

A map without a picture still works. The pictures are made by the next build.

## Adding pieces to the Library (the easy, safe way)

Make a **new file** such as `src/runtime-art8z-myset.js` and leave every other file alone:

```js
/* My set. Produced by Jack Orville Rose Jr. */
ART['sc-mything'] = function (c, w, h, o, t) {     // draw inside a box w by h, with 0,0 in the middle
  c.fillStyle = o.color; c.fillRect(-w / 2, -h / 2, w, h);
};
add('sc-mything', 'My thing', 'Scenery', 240, 300, 'none', '#57c27a', '#8a5f3c', { sit: 1 });
```

* The name must sort **before** `runtime-art9.js`, so use `runtime-art8…`.
* `add(id, name, group, width, height, acts as, color, second color, extra)`
* Groups: Heroes, Enemies, Ground, Pick-ups, Power-ups, Level, Machines, Scenery, Shapes.
* Acts as: none, player, solid, platform, coin, life, key, door, enemy, hazard, goal, spring, checkpoint, sign, ladder, water, crumble, breakable, crate, switch, gate, teleport, fan, powerup, hill. The full list is `ROLES` in `runtime-art.js`, `runtime-art2.js` and `runtime-art7.js`.
* One tile is 120 pixels. A hero is about 92 by 124. Use `sit: 1` for things that stand on the ground and `tile: 1` for ground that stretches.
* Ids start with `hero-`, `en-`, `t-`, `it-`, `pu-`, `lv-`, `mc-` or `sc-`, and must be new.

Pictures instead of code: put PNG or WebP files with see-through backgrounds in `incoming/<set>/` with a `list.json` of `[{ "file": "fox.png", "name": "Fox", "group": "Enemies" }]`. They are added to the Library from there.

## Game libraries (`packs/`)

One folder per game. Small games have one file, `all.bin`. Bigger ones have `index.json`, `thumbs.webp` and `toys-1.bin`, `toys-2.bin` and so on. After adding or changing a folder run:

```sh
python3 tools/packindex.py     # makes the list the Library shows (packs/index.json, covers, names)
python3 test/packs.py <game>   # draws every piece of a game and says which are broken, if test/ is there
```

`tools/packsmall.py` makes the pictures of a folder smaller (`-q 45` gives smaller files, lower quality).

## Releasing

1. Raise the number in `src/version.txt`.
2. If that number or anything in `tools/` changed, the 3D half has to be made again with `tools/merge3d.py`. Run `python3 tools/merge3d.py tools/studio3d engine3d`. The 2D and 3D halves check that they carry the same number.
3. Run `sh build.sh`, open the page, place the new pieces, press Play, and check the browser console for errors.
4. Commit and push `dev`.
5. Copy `index.html`, `engine3d/` and `packs/` over the same names in `JORJ1989F44/games/game-dev-studio/`, commit and push.
6. The library in `JORJ1989F10` only needs a change when the name, version text or pictures change.

## What is still open

Kept up to date with each release. In this order:

1. Comfort and saving: backups outside the browser, a Publish to GitHub button, Windows and Android exports, double-click start with the game libraries working.
2. Looks: cutscene timeline, ground and skies that match the plush pieces, sharper big bosses.
3. Maps and map pieces from all games, each in its game's library.
4. Cutscene editor, background maker, 100 parallax backgrounds.
5. 500 animated things, scary pack of 200, 25 more of each Library group, 3D models and levels.
6. Import of an HTML game with an exact Godot copy.
7. Piece editor with versions, one level from up to 100 kinds, last 3D extras.
8. 99 demos, one for each art style.
9. Full tutorial mode (drafts are not in this repo).

Small things: speech bubbles in 3D levels, the animals of Green Hill (their colors come out green, so they are left out), 12 games with nothing to take yet: Critter Haven, Factory Floor, Hawaii Trails, Hundred Nodes, Inkbound, Lantern Lode, Manufacturing Point, Pelagic, The Quiet Within, Seamrippers 1b, Tide of Cinders, Verdigris Elsewhere.

## Please don't

* Rewrite or reformat existing files. Add new ones.
* Force-push, or change history.
* Touch `JORJ1989F33`.
* Use art from other companies' games.
