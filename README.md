# 4K Game Dev Studio

A game-making tool that runs in the browser, for 2D and 3D games. Build levels of both kinds in one game, play them on the spot at up to 4K, and export the game.

Produced by Jack Orville Rose Jr.

## One engine for 2D and 3D

Version 5 joins the 2D studio and the 3D studio into one.

- **One game, both kinds of level.** The Levels tab lists 2D and 3D levels together, in any order. Hearts, score and time carry from one to the next, with one title screen, pause menu, level select and settings.
- **The 2D side:** 1,141 pieces, 349 tested mechanics, 30 backdrops, 97 demos with 250 levels, eight level builders.
- **The 3D side:** 3,684 models, 63 abilities, 157 actions, 62 skies, 40 kinds of ground, land shaping and roads, 500 fighting moves, 50 kart tracks, fourteen sample games, eight maps, a level maker with 15 methods, 78 songs and 214 sounds.
- **One gallery.** File, Open a demo or a map shows 2D demos, 3D games, 3D maps and your own saved games. Each can start a new game or add its levels to the open one.
- **Shared pieces.** The 2D Library has a 3D models chip: any of the 3,684 models can be placed in a 2D level as a see-through picture, with a job such as enemy, coin or platform. The 3D Library has a 2D pieces group: a 2D piece stands in the world as a solid cut-out.
- **2D mechanics in 3D levels.** Eight abilities under "From the 2D side" hold 79 options: extra moves, toughness and weapons for the hero, enemy tricks, force fields, cannons, level twists and camera spots. Two sample games, Petalwind Cannons and Cinder Stair, are built from them. The Library group of the same name has 22 pieces with them switched on. They work in the web exports and in Godot.
- **Shared sound.** On the Sound tab, take a song or sound from the other side. Songs come over note for note and stay editable.
- **One export.** The web app, the single page and the Godot project hold both kinds of level. The 3D engine is only packed in when the game has a 3D level.
- **One Godot project.** The 2D game is at the top, the 3D levels in `world3d/`, and `scripts/run.gd` passes score, hearts and items between them. A game with 3D levels needs Godot 4.3 or newer.
- Games made in the separate 3D studio open here with File, Open project file.

The 3D engine is in `engine3d` and loads the first time a 3D level is opened. `tools/merge3d.py` is the script that joined it and lists every change made to it.

## Use it

Open `index.html` in a browser. With GitHub Pages switched on for this repository, it runs at the repository's Pages address.

- **Menu bar:** File, Edit, Add, View, Level, Game, Play, Options and Help, for 2D and 3D levels. F10 opens it, the arrow keys move through it. On a phone it is one button.
- **Kinds of game:** 32 of them (17 in 2D, 14 in 3D, one with both). Each loads its own mode: an example or an empty start, the pieces that suit it, the level settings, the builder and a checklist. `test/modes.py` starts every one both ways.
- **Guided demos:** one for each kind of game, 15 to 24 steps. An example is taken apart and put back together by hand, with a ring on the real button for each step, then played. "Do it for me" does a step, "Watch" does them all. `test/guides.py` runs all of them.
- **Library:** 1,141 vector pieces in eleven groups (heroes, enemies, ground, pick-ups, power-ups, level pieces, machines, cameras, sound, scenery, shapes), plus your own pictures and stamps. Pick a piece, then click the stage to place it. Drag to stretch ground or lay out a row; hold Shift and drag to fill a box.
- **Inspector:** set what a selected piece does and how it moves, recolour it, align, turn, flip, mirror, swap it for another piece, or save the selection as a stamp.
- **Cameras:** nine camera pieces (one screen at a time, stand still, close up, wide, look ahead, look at this, stop here, this floor, opening shot) and four ways to follow the hero. In 3D levels, a camera spot can be placed from the current view. They work in the web exports and in Godot.
- **Getting around long levels:** a strip of pictures, one for each screen; scroll bars; the wheel, Home, End and Page keys; levels up to 240 screens. "See all" opens the whole Library in one large window.
- **Game libraries:** the list at the top of the Library switches it to one of your finished games. `packs/<game>/` holds an index, one picture with all thumbnails, and files with five characters each: a sheet of frames and a skinned model. Things keep a job (switch, crate, hazard and so on), and a level lever has one frame for off and one for on. `tools/packgame.py` makes them, `src/editor-more9m.js` shows them, `tools/rt-toy.js` builds the 3D model. A game file keeps only the characters it uses. `test/toys.py` and `test/toys3.py` check them.
- **Weather:** 124 effects for 2D and 3D levels, each a short list of numbers in `src/runtime-data5.js`. `src/runtime-data6.js` draws them on a page and `src/godot-weather.gd` does the same sums in Godot. In 3D, rainbows, lightning and stars stand behind the world. `test/weather.py` compares page and Godot, `test/wxui.py` tests the chooser
- **Zoom:** every level has its own, 25% to 400%, in 2D and 3D, on a page and in Godot. A level can also let the player zoom with the wheel, plus and minus, 0 or the pause menu
- **Filters:** 31 looks for a whole level, 2D or 3D, each with a strength, and a mix of your own with 17 controls. An SVG filter draws them on a page and a shader in Godot, from the same numbers. `test/filters.py` compares the two.
- **Sound:** a song for each level, area, encounter, boss, the last seconds, the title, winning and losing, with crossfades. Every built-in tune is played by synth channels. Ambience, sound spots and triggers. All 33 game sounds can be swapped or rebuilt in the sound effect maker, and MP3, WAV, OGG, M4A and FLAC files can be used. Songs and sounds go along in every export: the web app, the single HTML file and the Godot project.
- **MIDI editor:** a piano roll for imported songs, built-in tunes and new ones. Draw, move, stretch, copy and undo notes; set loudness; mark a loop; change tempo, time signature and length. Every channel has its own synth: 35 instruments and 4 drum kits, two waves, filter, envelope, wobble, drive, echo and room. Saves .mid and .wav files.
- **Godot export:** File, Export, Godot project makes a Godot 4.2+ project. Each level is a normal scene, each piece a 4K picture, and each song and sound an audio file. Everything a 2D level can do carries over: the rules in `scripts/rules.gd` are made from the studio's own engine by `tools/js2gd.js`, and all 349 mechanics tests pass in Godot 4.2.2 and 4.4.1. Music, sound, weather, drifting backdrops, dark levels with lamps and touch buttons are there as well. The soft shadows under pieces are left out.
- **Song import:** Guitar Pro 3 to 8 (gp3, gp4, gp5, gpx, gp), MIDI and Power Tab files become songs with a synth for each track. Repeats and endings are played out. Bends become steps between notes. D.C. and D.S. jumps and swing feel are not followed.
- **Levels:** 30 backdrops, 23 tunes, weather, dark levels lit by lamps, camera zoom, time limit, gravity and auto-scroll. A level check lists problems such as a gate with no switch.
- **Play:** runs the level in place. "Play at" forces 1080p, 1440p or 4K. The Play menu plays from the pointer and has no-damage, slow-motion and hit-box options.
- **View:** rulers, minimap, live preview of moving pieces, scatter brush, and a mode that hides the side panels.
- **File menu:** 97 demos to start from (250 levels, each finished by the automatic test player), eight level builders (run, trick course, tower, swim, maze, open field, race track, puzzle rooms) in 83 looks, snapshots, save and open project files, add levels from another project, import pictures, and export.

## What games can do

Side view or top-down. Run, jump, double jump, wall jump, dash, glide, ground pound, swim, climb ladders, shoot, swing a sword, or run by itself. Ground can be ice, mud, bouncy, a moving belt, crumbling or breakable. Machines include switches and gates on four channels, levers, timers, coin gates, one-way valves, teleporters, fans, push crates, pits that crates fill, lasers, falling icicles, crushers, mines, cannons and enemy nests. Ten power-ups: shield, speed, magnet, power star, high jump, blaster, jet pack, freeze, double points and extra time. Enemies patrol, fly, hop, charge, chase, swoop or stay and shoot.

**349 mechanics in all, each with its own automatic test** (`test/mech.py` and `test/mech_b*.js`). Since version 2.5 that includes 33 more hero abilities (air jumps, hover, flight, jet pack, wall climb, blink, eleven weapon options, armour, healing and others), 13 more enemy moves and 12 enemy traits (bosses, shields, mortars, helpers), 20 more power-ups, 12 kinds of field (gravity, speed, healing, poison, currents, quicksand, camera zoom), wiring that makes any piece appear, vanish or run from a switch channel, coloured keys, chests, shops, barrel cannons, TNT, hidden blocks, warp doors, and 24 level rules (win conditions, bonuses, limits, wind, rising lava, wrap-round, mirror controls). Version 3.1 added 18 hero abilities, 14 level rules, 11 enemy moves and traits and 12 options for pieces. `test/fields.py` sets every Inspector option and level rule once and checks that it is saved.

A controller works throughout: in the editor it drives a pointer (A places or grabs, B cancels, X changes tool, Y undoes, LB and RB step through the Library, Start plays), and in games it moves, jumps, fires, dashes, pauses and works the menus, with rumble when you are hurt.

Exported games have a title screen, level select with stars and best times, pause and settings (sound, music, picture quality, effects, hearts), and work with keyboard, gamepad and touch.

## Exports

- **Web app with assets (.zip):** page, engine, levels, each imported picture as a file in `assets/`, icons, install manifest, offline support and a README.
- **Only what changed (.zip):** for the web app and the Godot project. It holds the new and changed files in their own folders, and `CHANGES.txt` with what to replace, add and delete. It compares with the last full export made in this browser, or with a zip or folder you pick.
- **Single-file game (.html):** one self-contained page.
- **4K picture (.png):** the level's start view at 3840 x 2160, every level's picture in one zip, or the whole level as one wide picture.
- **Project file (.gds.json):** reopen it later with File, Open.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app in one page. This is the file to host. |
| `src/head.html` | Page markup and styles |
| `src/runtime-art*.js` | Vector art for every piece and backdrop, and the list of behaviours |
| `src/runtime-data.js` | Project format, music and sound, game menus |
| `src/runtime-play.js` | The game engine: movement, collisions, mechanics, drawing |
| `src/runtime-tail.js` | Still pictures and the single-file export |
| `src/editor.js`, `src/editor-more.js` | The editor |
| `engine3d/` | The 3D engine and its editor |
| `src/editor-more9c.js`, `src/runtime-data3.js` | Where the two halves meet: levels, saving, playing and exporting |
| `tools/merge3d.py` | Joins a newer 3D studio in the same way |
| `tools/rt-from2d.js`, `tools/gd3/` | The 2D mechanics for 3D levels, for the web and for Godot |
| `tools/js2gd.js` | Makes the Godot rules from the engine. Run it after a change to `src/runtime-play.js` |
| `build.sh` | Joins the `src` parts into `index.html` (no bundling or minifying) |

To rebuild after changing anything in `src`, run `./build.sh`.
