# 4K Game Dev Studio

A game-making tool that runs in the browser. Build levels on a stage that is 3840 x 2160 pixels per screen, give each piece a behaviour, play-test at up to 4K, and export the game.

Produced by Jack Orville Rose Jr.

## Use it

Open `index.html` in a browser. With GitHub Pages switched on for this repository, it runs at the repository's Pages address.

- **Library:** pick a piece, then click the stage to place it. Drag to stretch ground or lay out a row.
- **Inspector:** set what a selected piece does (player, solid ground, enemy, key, door, spring, finish and so on) and how it moves.
- **Play:** runs the level in place. "Play at" forces 1080p, 1440p or 4K.
- **File menu:** new game from a sample, save and open project files, import pictures, and export.

## Exports

- **Web app with assets (.zip):** page, engine, levels, each imported picture as a file in `assets/`, icons, install manifest, offline support and a README.
- **Single-file game (.html):** one self-contained page.
- **4K picture (.png):** the level's start view at 3840 x 2160.
- **Project file (.gds.json):** reopen it later with File, Open.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app in one page. This is the file to host. |
| `src/head.html` | Page markup and styles |
| `src/runtime-*.js` | The game engine: vector art, physics, menus, export |
| `src/editor*.js` | The editor |
| `build.sh` | Joins the `src` parts into `index.html` (no bundling or minifying) |

To rebuild after changing anything in `src`, run `./build.sh`.
