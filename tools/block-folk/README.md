# Block Folk

The 500 brick characters in `packs/block-folk/`, and how they are made. Produced by Jack Orville Rose Jr.

- `folk1.txt` to `folk4.txt`: 437 people, robots, monsters and animal people, one line each: name, skin or head, face, hair, hat, top, legs, right hand, left hand, gloves, back, size. Parts are separated by `|`, colors by `:`.
- `beasts.js`: 63 animals and creatures.
- `kit.js`, `parts.js`, `things.js`, `extra.js`: the bricks, faces, hair, hats, clothes, heads, things to hold and things to wear on the back.
- `bake.html` and `bake.mjs` draw twelve frames, a small picture and a 3D model of each one into `out/`. Paths in both are for the computer they were made on.
- `pack.py out ../..` writes the pack. Then run `tools/packsmall.py -q 72 block-folk`, `tools/packindex.py` and `build.sh`.

To add one, add a line to a `folk` file and run it again. When `src/version.txt` changes, `BUILD` in `engine3d/rt-core.js` has to say the same.
