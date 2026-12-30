
/* =====================================================================
   DEMOS YOU CAN START FROM
   Six are built by hand (above). The rest are short recipes: a builder, a look, a hero and a twist.
   Every level of every demo is played to the end by the automatic test player before release.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
const run = (theme, screens, diff, name, more) => Object.assign({ g: 'run', theme: theme, screens: screens, diff: diff, name: name }, more);
const DARK = { rules: { dark: true }, torches: 1 };
const DEMOS = [
  { id: 'platformer', name: 'Flag Run', kind: 'Run', n: 3, blurb: 'Three run-and-jump levels with slimes, lava, a key and a portal.', make: tplPlatformer, msg: 'Sample game loaded: Flag Run, three side-view levels. Press Play to try it, then change anything.' },
  { id: 'adventure', name: 'Deep and High', kind: 'Run', n: 3, blurb: 'Swimming, ladders, fans, lifts, lasers, a dash and a timed climb.', make: tplAdventure, msg: 'Sample game loaded: Deep and High, three levels that use the newer mechanics.' },
  { id: 'runner', name: 'Night Runner', kind: 'Auto-run', n: 2, blurb: 'The hero runs alone across rooftops and a lava cave: you only jump.', make: tplRunner, msg: 'Sample game loaded: Night Runner, two auto-run levels.' },
  { id: 'garden', name: 'Glide Garden', kind: 'Run', n: 2, blurb: 'Gliding and ground pounds through candy hills and a dark, torch-lit jungle.', make: tplGarden, msg: 'Sample game loaded: Glide Garden. The second level is dark: only lights show the way.' },
  { id: 'topdown', name: 'Star Courier', kind: 'Arena', n: 2, blurb: 'Top-down. Two fly-and-shoot levels with drones, ghosts and a key gate.', make: tplTopDown, msg: 'Sample game loaded: Star Courier, two top-down levels. Press Play to try it.' },
  { id: 'puzzle', name: 'Crate Works', kind: 'Puzzle', n: 3, blurb: 'Top-down puzzles. Push crates onto switches, ride belts, fill pits, open the vault.', make: tplPuzzle, msg: 'Sample game loaded: Crate Works, three top-down puzzle levels.' },
  { id: 'empty', name: 'Empty level', kind: 'Blank', n: 1, blurb: 'One 4K screen with ground, a hero and a finish flag.', make: tplEmpty, msg: 'Empty level with ground, a robot and a flag. Pick pieces in the Library to build.' },

  { id: 'apple', name: 'Apple Dash', kind: 'Run', hero: 'hero-farmer', lives: 5, accent: '#e5372b', blurb: 'A gentle first game: orchards and a farm, apples to grab, nothing but run and jump.', sign: 'Run right, jump the gaps, reach the flag. Apples are points.',
    L: [run('orchard', 3, 'easy', 'Blossom Lane'), run('farm', 4, 'easy', 'Back Forty'), run('orchard', 4, 'normal', 'Last Basket', { rules: { bg: 'sunset' } })] },
  { id: 'savanna', name: 'Savanna Sprint', kind: 'Run', hero: 'hero-lion', heroP: { dash: true }, lives: 4, accent: '#f2892f', blurb: 'Dust, scorpions and a dash on Shift. Ends in sand ruins.', sign: 'Shift is a dash. It carries you over short gaps and through cracked blocks.',
    L: [run('savanna', 4, 'normal', 'Tall Grass'), run('savanna', 5, 'normal', 'Dry River'), run('ruins', 5, 'hard', 'Lion Gate')] },
  { id: 'bog', name: 'Bog Hopper', kind: 'Run', hero: 'hero-frog', heroP: { doubleJump: true }, lives: 4, accent: '#57c27a', blurb: 'A frog with a second jump in the air. The last pond is dark.', sign: 'Jump again in the air for a second hop.',
    L: [run('bog', 4, 'easy', 'Lily Reach'), run('bog', 5, 'normal', 'Sunk Logs'), run('bog', 5, 'normal', 'Lantern Mire', DARK)] },
  { id: 'glacier', name: 'Glacier Glide', kind: 'Run', hero: 'hero-penguin', heroP: { glide: true }, lives: 4, accent: '#35c3e8', blurb: 'Hold jump while falling to glide over ice fields under the northern lights.', sign: 'Hold Space while falling to glide.',
    L: [run('glacier', 4, 'easy', 'First Frost'), run('snow', 5, 'normal', 'Aurora Flats'), run('glacier', 5, 'hard', 'Blue Crevasse')] },
  { id: 'ash', name: 'Ash Run', kind: 'Run', hero: 'hero-dragon', heroP: { shoot: true }, lives: 4, accent: '#e5471f', blurb: 'A small dragon that spits fire, crossing basalt and lava caves.', sign: 'X or F breathes fire. Burn what blocks the way.',
    L: [run('ashlands', 4, 'normal', 'Cinder Path'), run('cave', 5, 'normal', 'Molten Hall'), run('ashlands', 5, 'hard', 'Crater Rim')] },
  { id: 'crystal', name: 'Crystal Echo', kind: 'Run', hero: 'hero-miner', heroP: { wallJump: true }, lives: 4, accent: '#8e5cf7', blurb: 'Glowing caves in the dark, with wall jumps for the brave.', sign: 'Slide down a wall and press jump to kick off it.',
    L: [run('crystal', 4, 'normal', 'Glitter Vein', DARK), run('crystal', 5, 'normal', 'Echo Gallery', DARK), run('mine', 5, 'hard', 'Shaft Nine', DARK)] },
  { id: 'mars', name: 'Red Planet Hop', kind: 'Run', hero: 'hero-astro', lives: 4, accent: '#c0563a', blurb: 'Low gravity. Jumps are long and slow, and saucers are watching.', sign: 'Gravity is weak here. Jumps go far, so start them early.',
    L: [run('mars', 4, 'easy', 'Landing Site', { rules: { gravityMul: 0.7 } }), run('mars', 5, 'normal', 'Dust Basin', { rules: { gravityMul: 0.7 } }), run('alien', 5, 'normal', 'Strange Garden', { rules: { gravityMul: 0.7 } })] },
  { id: 'neon', name: 'Neon Nights', kind: 'Run', hero: 'hero-skater', heroP: { dash: true, doubleJump: true }, lives: 4, accent: '#e85fd0', blurb: 'Rain, robots and rooftops with a dash and a double jump.', sign: 'Shift dashes, and you can jump twice.',
    L: [run('neon', 4, 'normal', 'Wet Pavement'), run('city', 5, 'normal', 'Fire Escape'), run('neon', 6, 'hard', 'Last Train')] },
  { id: 'market', name: 'Market Day', kind: 'Run', hero: 'hero-chef', lives: 5, accent: '#ffc93c', blurb: 'Beat the clock through the old town before the bread goes cold.', sign: 'The clock at the top is running. Reach the flag before it stops.',
    L: [run('town', 3, 'easy', 'Baker Street', { rules: { timeLimit: 90 } }), run('town', 4, 'easy', 'Clock Square', { rules: { timeLimit: 110 } }), run('kitchen', 4, 'normal', 'Back Kitchen', { rules: { timeLimit: 120 } })] },
  { id: 'rampart', name: 'Rampart Run', kind: 'Run', hero: 'hero-knight', heroP: { pound: true }, lives: 4, accent: '#9aa7b8', blurb: 'Castle walls, charging knights and a ground pound for bonus blocks.', sign: 'Press Down in the air to pound cracked and bonus blocks.',
    L: [run('castle', 4, 'normal', 'Outer Wall'), run('castle', 5, 'normal', 'Banner Walk'), run('castle', 6, 'hard', 'Throne Run')] },
  { id: 'dock', name: 'Dockside', kind: 'Run', hero: 'hero-pirate', heroP: { doubleJump: true }, lives: 4, accent: '#3f6fd6', blurb: 'Decks, rope bridges and a walk across the dry seabed for gold.', sign: 'Gold bars and maps are points. Jump twice to reach the high ones.',
    L: [run('pirate', 4, 'easy', 'Low Tide'), run('pirate', 5, 'normal', 'Rope Walk'), run('seabed', 5, 'normal', 'Sea Floor')] },
  { id: 'sugar', name: 'Sugar Rush', kind: 'Run', hero: 'hero-clown', heroP: { glide: true }, lives: 4, accent: '#ff7ab8', blurb: 'Cakes, gumdrops and a glide, against the clock.', sign: 'Hold Space while falling to glide. Mind the clock.',
    L: [run('sweets', 4, 'easy', 'Frosting Hills', { rules: { timeLimit: 120 } }), run('candy', 5, 'normal', 'Jelly Mile', { rules: { timeLimit: 140 } }), run('sweets', 5, 'normal', 'Cherry Top', { rules: { timeLimit: 140 } })] },
  { id: 'toys', name: 'Toy Box Trail', kind: 'Run', hero: 'hero-bear', heroP: { pound: true }, lives: 5, accent: '#35c3e8', blurb: 'A teddy among blocks, trains and wind-up robots. Seen from further back.', sign: 'The camera sits further back here, so you can see more of the path.',
    L: [run('toybox', 4, 'easy', 'Play Mat', { rules: { zoom: 0.85 } }), run('toybox', 5, 'normal', 'Block City', { rules: { zoom: 0.85 } }), run('toybox', 5, 'normal', 'Under the Bed', Object.assign({ rules: { zoom: 0.85, dark: true }, torches: 1 }))] },
  { id: 'graves', name: 'Midnight Graves', kind: 'Run', hero: 'hero-vampire', heroP: { glide: true }, lives: 4, accent: '#8e5cf7', blurb: 'A caped glide past pumpkins and skulls, by lantern light.', sign: 'Hold Space while falling and the cape carries you.',
    L: [run('graveyard', 4, 'normal', 'Church Gate', DARK), run('spooky', 5, 'normal', 'Hollow Hill'), run('graveyard', 5, 'hard', 'Open Crypt', DARK)] },
  { id: 'clouds', name: 'Cloud Hopper', kind: 'Run', hero: 'hero-angel', heroP: { doubleJump: true, glide: true }, lives: 4, accent: '#ffd23f', blurb: 'Sky islands with a double jump and a glide. A long way down.', sign: 'Jump twice, then hold Space to glide.',
    L: [run('skyland', 4, 'easy', 'Morning Step'), run('skyland', 5, 'normal', 'Kite Lines'), run('skyland', 6, 'hard', 'Sun Gate')] },
  { id: 'bamboo', name: 'Bamboo Path', kind: 'Run', hero: 'hero-panda', heroP: { wallJump: true }, lives: 4, accent: '#57c27a', blurb: 'A calm grove with petals, lanterns and a panda that can wall jump.', sign: 'Slide down a wall and press jump to kick off it.',
    L: [run('bamboo', 4, 'easy', 'Quiet Gate'), run('bamboo', 5, 'normal', 'Lantern Row'), run('jungle', 5, 'normal', 'Green Deep')] },
  { id: 'shaft', name: 'Deep Shaft', kind: 'Run', hero: 'hero-explorer', heroP: { dash: true }, lives: 4, accent: '#c9a04a', blurb: 'Rail tracks, drills and moles down a mine, with a dash.', sign: 'Shift is a dash. Use it to slip past drills.',
    L: [run('mine', 4, 'normal', 'Cage Lift'), run('mine', 5, 'normal', 'Rail Level'), run('crystal', 5, 'hard', 'Gem Seam')] },
  { id: 'assembly', name: 'Assembly Line', kind: 'Run', hero: 'hero-bot', heroP: { shoot: true }, lives: 4, accent: '#6f7c8f', blurb: 'A robot with a blaster in a factory that builds more robots.', sign: 'X or F fires the blaster.',
    L: [run('works', 4, 'normal', 'Shift Start'), run('tech', 5, 'normal', 'Clean Room'), run('works', 6, 'hard', 'Final Check')] },
  { id: 'kitchen', name: 'Kitchen Caper', kind: 'Run', hero: 'hero-mouse', heroP: { speed: 960 }, lives: 4, accent: '#ffc93c', blurb: 'A fast mouse on a giant kitchen floor, after the cheese.', sign: 'You are quick. Cheese and pizza are points.',
    L: [run('kitchen', 4, 'easy', 'Crumb Trail'), run('kitchen', 5, 'normal', 'Counter Top'), run('sweets', 5, 'normal', 'Pantry Raid')] },
  { id: 'quiet', name: 'Quiet Please', kind: 'Run', hero: 'hero-scholar', heroP: { doubleJump: true }, lives: 4, accent: '#a8744a', blurb: 'An old library after hours. Books for ground, moths for trouble.', sign: 'Jump again in the air to reach the high shelves.',
    L: [run('study', 4, 'easy', 'Reading Room'), run('study', 5, 'normal', 'Map Stacks'), run('study', 5, 'hard', 'Locked Wing')] },
  { id: 'fair', name: 'Winter Fair', kind: 'Run', hero: 'hero-santa', lives: 5, accent: '#e5372b', blurb: 'Presents, penguins and fairy lights in the snow.', sign: 'Sweets and hearts are points. Mind the icicles.',
    L: [run('yule', 4, 'easy', 'Gift Row'), run('snow', 4, 'normal', 'Sleigh Track'), run('yule', 5, 'normal', 'Midnight Bells')] },
  { id: 'ruins', name: 'Lost Ruins', kind: 'Run', hero: 'hero-cowboy', heroP: { dash: true }, lives: 4, accent: '#caa56a', blurb: 'Desert, canyon and a buried temple, with a dash.', sign: 'Shift is a dash.',
    L: [run('desert', 4, 'normal', 'Trail Head'), run('ruins', 5, 'normal', 'Sand Stairs'), run('ruins', 6, 'hard', 'Sun Temple')] },
  { id: 'eyes', name: 'Garden of Eyes', kind: 'Run', hero: 'hero-alien', heroP: { shoot: true }, lives: 4, accent: '#7bff9a', blurb: 'An alien garden in low gravity where the plants look back.', sign: 'Gravity is weak. X or F fires.',
    L: [run('alien', 4, 'normal', 'Soft Landing', { rules: { gravityMul: 0.75 } }), run('alien', 5, 'normal', 'Watching Field', { rules: { gravityMul: 0.75 } }), run('mars', 5, 'hard', 'Signal Hill', { rules: { gravityMul: 0.75 } })] },

  { id: 'dawn', name: 'Dawn Patrol', kind: 'Auto-run', hero: 'hero-dog', heroP: { autoRun: true, doubleJump: true }, lives: 4, accent: '#ffb13b', blurb: 'The dog runs alone through town and farm. You only jump.', sign: 'You run by yourself. Space jumps, and jumps again in the air. Hold left to brake.',
    L: [run('town', 5, 'easy', 'Paper Round'), run('farm', 5, 'normal', 'Chicken Run')] },
  { id: 'reefrun', name: 'Shore Leave', kind: 'Auto-run', hero: 'hero-duck', heroP: { autoRun: true, doubleJump: true }, lives: 4, accent: '#35c3e8', blurb: 'A duck that will not stop running, along docks and the dry seabed.', sign: 'You run by yourself. Space jumps, and jumps again in the air. Hold left to brake.',
    L: [run('pirate', 5, 'easy', 'Gangplank'), run('seabed', 5, 'normal', 'Low Water')] },
  { id: 'frostdash', name: 'Frost Dash', kind: 'Auto-run', hero: 'hero-reindeer', heroP: { autoRun: true, doubleJump: true }, lives: 4, accent: '#bfe6ff', blurb: 'A reindeer at full gallop across the glacier and the winter fair.', sign: 'You run by yourself. Space jumps, and jumps again in the air. Hold left to brake.',
    L: [run('glacier', 5, 'easy', 'White Out'), run('yule', 5, 'normal', 'Sleigh Bells')] },
  { id: 'circuit', name: 'Circuit Break', kind: 'Auto-run', hero: 'hero-bolt', heroP: { autoRun: true, doubleJump: true }, lives: 4, accent: '#ffd23f', blurb: 'A spark that cannot stand still, through neon streets and the works.', sign: 'You run by yourself. Space jumps, and jumps again in the air. Hold left to brake.',
    L: [run('neon', 5, 'easy', 'Live Wire'), run('works', 5, 'normal', 'Overload')] },

  { id: 'hedge', name: 'Hedge Maze', kind: 'Maze', lives: 4, accent: '#57c27a', blurb: 'Seen from above. Three garden mazes that grow, with strawberries in the dead ends.',
    L: [{ g: 'maze', theme: 'hedge', hero: 'hero-bunny', cw: 8, ch: 5, gems: 5, name: 'Kitchen Garden' }, { g: 'maze', theme: 'hedge', hero: 'hero-bunny', cw: 10, ch: 6, gems: 6, name: 'Long Walk' }, { g: 'maze', theme: 'hedge', hero: 'hero-bunny', cw: 13, ch: 7, gems: 8, name: 'Great Maze' }] },
  { id: 'tomb', name: 'Tomb of Keys', kind: 'Maze', lives: 4, accent: '#caa56a', blurb: 'Every tomb has one key and one gate. Find the first to pass the second.',
    L: [{ g: 'maze', theme: 'tomb', hero: 'hero-explorer', cw: 9, ch: 5, gems: 4, door: 1, name: 'Antechamber' }, { g: 'maze', theme: 'tomb', hero: 'hero-explorer', cw: 11, ch: 6, gems: 6, door: 1, name: 'False Doors' }, { g: 'maze', theme: 'tomb', hero: 'hero-explorer', cw: 13, ch: 7, gems: 7, door: 1, hearts: 1, name: 'King Room' }] },
  { id: 'lightsout', name: 'Lights Out', kind: 'Maze', lives: 4, accent: '#f2b233', blurb: 'A dungeon in the dark. Torches mark some corners, the rest you learn.',
    L: [{ g: 'maze', theme: 'dungeon', hero: 'hero-knight', cw: 8, ch: 5, gems: 4, dark: 1, name: 'Cell Block' }, { g: 'maze', theme: 'dungeon', hero: 'hero-knight', cw: 10, ch: 6, gems: 5, dark: 1, door: 1, name: 'Lower Ward' }, { g: 'maze', theme: 'dungeon', hero: 'hero-knight', cw: 12, ch: 6, gems: 6, dark: 1, door: 1, name: 'Black Stair' }] },
  { id: 'icepalace', name: 'Ice Palace', kind: 'Maze', lives: 4, accent: '#35c3e8', blurb: 'Frozen halls against the clock. Short, sharp and cold.',
    L: [{ g: 'maze', theme: 'ice', hero: 'hero-penguin', cw: 8, ch: 5, gems: 4, time: 60, name: 'Entry Hall' }, { g: 'maze', theme: 'ice', hero: 'hero-penguin', cw: 10, ch: 5, gems: 5, time: 75, name: 'Mirror Rooms' }, { g: 'maze', theme: 'ice', hero: 'hero-penguin', cw: 11, ch: 6, gems: 6, time: 95, name: 'Throne of Frost' }] },
  { id: 'ghostarcade', name: 'Ghost Arcade', kind: 'Maze', lives: 5, accent: '#e85fd0', blurb: 'Neon mazes where drones drift through the walls after you. Space fires.',
    L: [{ g: 'maze', theme: 'arcade', hero: 'hero-bot', cw: 9, ch: 5, gems: 6, foes: 1, name: 'Stage One' }, { g: 'maze', theme: 'arcade', hero: 'hero-bot', cw: 10, ch: 6, gems: 7, foes: 2, hearts: 1, name: 'Stage Two' }, { g: 'maze', theme: 'arcade', hero: 'hero-bot', cw: 12, ch: 6, gems: 8, foes: 2, hearts: 1, name: 'Final Stage' }] },
  { id: 'stacks', name: 'The Stacks', kind: 'Maze', lives: 4, accent: '#a8744a', blurb: 'Big library mazes seen from further back, with more than one way round.',
    L: [{ g: 'maze', theme: 'books', hero: 'hero-scholar', cw: 12, ch: 7, gems: 7, loops: 0.2, zoom: 0.8, name: 'Ground Floor' }, { g: 'maze', theme: 'books', hero: 'hero-scholar', cw: 14, ch: 8, gems: 9, loops: 0.2, zoom: 0.8, name: 'Mezzanine' }, { g: 'maze', theme: 'books', hero: 'hero-scholar', cw: 16, ch: 9, gems: 10, loops: 0.2, zoom: 0.75, door: 1, name: 'Rare Books' }] },
  { id: 'sweetmaze', name: 'Sweet Shop', kind: 'Maze', lives: 5, accent: '#ff7ab8', blurb: 'Chocolate walls, a key, a gate and bees that want the sweets back.',
    L: [{ g: 'maze', theme: 'candy', hero: 'hero-clown', cw: 9, ch: 5, gems: 6, door: 1, name: 'Front Counter' }, { g: 'maze', theme: 'candy', hero: 'hero-clown', cw: 10, ch: 6, gems: 7, door: 1, foes: 1, name: 'Stock Room' }, { g: 'maze', theme: 'candy', hero: 'hero-clown', cw: 12, ch: 6, gems: 8, door: 1, foes: 2, hearts: 1, name: 'Factory Floor' }] },

  { id: 'starfield', name: 'Star Field', kind: 'Arena', lives: 5, accent: '#35c3e8', blurb: 'Fly a ship round hull plates and saws, collect every star, shoot what follows.',
    L: [{ g: 'arena', theme: 'space', hero: 'hero-ship', cw: 7, ch: 4, gems: 8, foes: 2, name: 'Outer Ring' }, { g: 'arena', theme: 'space', hero: 'hero-ship', cw: 10, ch: 6, gems: 12, foes: 4, hearts: 2, name: 'Inner Dock' }] },
  { id: 'reefpatrol', name: 'Reef Patrol', kind: 'Arena', lives: 5, accent: '#2a8fb5', blurb: 'A little submarine among coral and wrecks, gathering pearls.',
    L: [{ g: 'arena', theme: 'reef', hero: 'hero-sub', cw: 7, ch: 4, gems: 8, foes: 2, name: 'Shallows' }, { g: 'arena', theme: 'reef', hero: 'hero-sub', cw: 10, ch: 5, gems: 11, foes: 4, hearts: 2, name: 'Drop Off' }] },
  { id: 'barndance', name: 'Barn Dance', kind: 'Arena', lives: 5, accent: '#9cc46a', blurb: 'No weapons: a pig, a yard full of hay bales and all the corn you can find.',
    L: [{ g: 'arena', theme: 'barn', hero: 'hero-pig', cw: 7, ch: 4, gems: 9, foes: 1, shoot: false, speed: 760, name: 'Front Yard', sign: 'Collect all the corn, then reach the portal. Keep clear of rats and crows.' }, { g: 'arena', theme: 'barn', hero: 'hero-pig', cw: 9, ch: 5, gems: 12, foes: 2, hearts: 2, shoot: false, speed: 760, name: 'Back Field', sign: 'Collect all the corn, then reach the portal. Keep clear of rats and crows.' }] },
  { id: 'blitz', name: 'Arcade Blitz', kind: 'Arena', lives: 5, accent: '#e85fd0', blurb: 'A saucer, a timer and a lot of robots. Fast and loud.',
    L: [{ g: 'arena', theme: 'arcade', hero: 'hero-ufo', cw: 7, ch: 4, gems: 8, foes: 3, time: 60, name: 'Round One' }, { g: 'arena', theme: 'arcade', hero: 'hero-ufo', cw: 9, ch: 5, gems: 10, foes: 4, hearts: 2, time: 80, name: 'Round Two' }] },
  { id: 'keepsweep', name: 'Keep Sweep', kind: 'Arena', lives: 5, accent: '#9aa7b8', blurb: 'Clear the castle yard of rats and bats and bring back the crowns.',
    L: [{ g: 'arena', theme: 'keep', hero: 'hero-wizard', cw: 7, ch: 4, gems: 7, foes: 2, speed: 760, name: 'Lower Yard' }, { g: 'arena', theme: 'keep', hero: 'hero-wizard', cw: 9, ch: 6, gems: 10, foes: 4, hearts: 2, speed: 760, name: 'Upper Yard' }] },
  { id: 'snowdrift', name: 'Snow Drift', kind: 'Arena', lives: 5, accent: '#bfe3f2', blurb: 'A kart on a frozen lake, weaving round ice blocks for snowflakes.',
    L: [{ g: 'arena', theme: 'ice', hero: 'hero-kart', cw: 7, ch: 4, gems: 9, foes: 1, shoot: false, speed: 980, name: 'Practice Lap', sign: 'Collect every snowflake, then drive into the portal.' }, { g: 'arena', theme: 'ice', hero: 'hero-kart', cw: 10, ch: 5, gems: 13, foes: 2, hearts: 1, shoot: false, speed: 980, name: 'Long Lake', sign: 'Collect every snowflake, then drive into the portal.' }] },

  { id: 'switchyard', name: 'Switch Yard', kind: 'Puzzle', lives: 3, accent: '#57c27a', blurb: 'Rooms in a row. Crates on switches, levers and keys open each wall.',
    L: [{ g: 'rooms', theme: 'lab', rooms: ['crate', 'lever'], name: 'Two Rooms' }, { g: 'rooms', theme: 'lab', rooms: ['lever', 'crate', 'key'], name: 'Three Rooms' }, { g: 'rooms', theme: 'lab', rooms: ['key', 'crate', 'lever', 'crate'], name: 'Four Rooms' }] },
  { id: 'laservault', name: 'Laser Vault', kind: 'Puzzle', lives: 3, accent: '#e85fd0', blurb: 'Doorways with blinking lasers. Wait, watch, then go.',
    L: [{ g: 'rooms', theme: 'arcade', rooms: ['laser', 'key'], name: 'Outer Vault' }, { g: 'rooms', theme: 'arcade', rooms: ['laser', 'lever', 'laser'], name: 'Middle Vault' }, { g: 'rooms', theme: 'arcade', rooms: ['key', 'laser', 'crate', 'laser'], name: 'Inner Vault' }] },
  { id: 'castlekeys', name: 'Castle Keys', kind: 'Puzzle', lives: 3, accent: '#9aa7b8', blurb: 'Keys, coin gates and pits to fill with crates, in a stone keep.',
    L: [{ g: 'rooms', theme: 'keep', hero: 'hero-knight', rooms: ['key', 'pit'], name: 'Gatehouse' }, { g: 'rooms', theme: 'keep', hero: 'hero-knight', rooms: ['coins', 'key', 'pit'], name: 'Great Hall' }, { g: 'rooms', theme: 'keep', hero: 'hero-knight', rooms: ['pit', 'lever', 'coins', 'key'], name: 'Treasury' }] },
  { id: 'sweetlogic', name: 'Sweet Logic', kind: 'Puzzle', lives: 3, accent: '#ff7ab8', blurb: 'Teleporters through solid chocolate walls, and sweets that open gates.',
    L: [{ g: 'rooms', theme: 'candy', hero: 'hero-clown', rooms: ['tele', 'coins'], name: 'Truffle Box' }, { g: 'rooms', theme: 'candy', hero: 'hero-clown', rooms: ['coins', 'tele', 'crate'], name: 'Toffee Lane' }, { g: 'rooms', theme: 'candy', hero: 'hero-clown', rooms: ['tele', 'lever', 'tele', 'coins'], name: 'Sugar Works' }] },
  { id: 'tombtrials', name: 'Tomb Trials', kind: 'Puzzle', lives: 3, accent: '#caa56a', blurb: 'One long tomb per level, every trick in turn.',
    L: [{ g: 'rooms', theme: 'tomb', hero: 'hero-explorer', rooms: ['pit', 'laser', 'key'], name: 'First Trial' }, { g: 'rooms', theme: 'tomb', hero: 'hero-explorer', rooms: ['crate', 'tele', 'laser', 'pit'], name: 'Second Trial' }, { g: 'rooms', theme: 'tomb', hero: 'hero-explorer', rooms: ['lever', 'pit', 'tele', 'coins', 'laser'], name: 'Last Trial' }] },

  { id: 'castleclimb', name: 'Castle Climb', kind: 'Tower', hero: 'hero-knight', lives: 4, accent: '#9aa7b8', blurb: 'Straight up the inside of a tower on ledges, ladders and springs.',
    L: [{ g: 'tower', theme: 'castle', screens: 3, diff: 'easy', name: 'West Tower' }, { g: 'tower', theme: 'castle', screens: 5, diff: 'normal', name: 'High Keep' }] },
  { id: 'beanstalk', name: 'Beanstalk', kind: 'Tower', hero: 'hero-monkey', heroP: { doubleJump: true }, lives: 4, accent: '#57c27a', blurb: 'Leaves for ledges and vines for ladders, up through the canopy.',
    L: [{ g: 'tower', theme: 'jungle', screens: 3, diff: 'easy', ladder: 'mc-vine', name: 'Lower Canopy' }, { g: 'tower', theme: 'bamboo', screens: 5, diff: 'normal', ladder: 'mc-vine', name: 'Above the Mist' }] },
  { id: 'icespire', name: 'Ice Spire', kind: 'Tower', hero: 'hero-snowkid', lives: 4, accent: '#35c3e8', blurb: 'A cold climb against the clock.',
    L: [{ g: 'tower', theme: 'glacier', screens: 3, diff: 'normal', name: 'Frozen Stair', rules: { timeLimit: 100 } }, { g: 'tower', theme: 'snow', screens: 4, diff: 'normal', name: 'Summit Needle', rules: { timeLimit: 130 } }] },
  { id: 'scaffold', name: 'Scaffold', kind: 'Tower', hero: 'hero-firefighter', heroP: { wallJump: true }, lives: 4, accent: '#f2892f', blurb: 'Girders and ladders up a building site, then the factory chimney.',
    L: [{ g: 'tower', theme: 'city', screens: 4, diff: 'normal', name: 'Site Lift' }, { g: 'tower', theme: 'works', screens: 5, diff: 'hard', name: 'Chimney' }] },
  { id: 'skystair', name: 'Sky Stair', kind: 'Tower', hero: 'hero-fairy', heroP: { doubleJump: true, glide: true }, lives: 4, accent: '#ffd23f', blurb: 'Magic carpets and clouds, higher than the birds.',
    L: [{ g: 'tower', theme: 'skyland', screens: 4, diff: 'easy', name: 'First Cloud' }, { g: 'tower', theme: 'skyland', screens: 6, diff: 'normal', name: 'Top of the Sky' }] },
  { id: 'belfry', name: 'Haunted Belfry', kind: 'Tower', hero: 'hero-skeleton', lives: 4, accent: '#8e5cf7', blurb: 'Bone bridges up a bell tower, with spikes where you least want them.',
    L: [{ g: 'tower', theme: 'graveyard', screens: 3, diff: 'normal', name: 'Bell Ropes' }, { g: 'tower', theme: 'spooky', screens: 5, diff: 'hard', name: 'The Great Bell' }] },

  { id: 'coraldeep', name: 'Coral Deep', kind: 'Swim', hero: 'hero-diver', lives: 4, accent: '#2a8fb5', blurb: 'Swim through gaps in the reef. Tap to rise, let go to sink.',
    L: [{ g: 'swim', theme: 'reef', screens: 3, diff: 'easy', name: 'Sunlit Reef' }, { g: 'swim', theme: 'reef', screens: 5, diff: 'normal', name: 'Blue Hole' }] },
  { id: 'sunkenship', name: 'Sunken Ship', kind: 'Swim', hero: 'hero-frog', lives: 4, accent: '#6b4a2a', blurb: 'Through the ribs of a wreck for its gold, with eels and sharks about.',
    L: [{ g: 'swim', theme: 'wreck', screens: 3, diff: 'normal', name: 'Broken Hull' }, { g: 'swim', theme: 'wreck', screens: 5, diff: 'hard', name: 'Captain Hold' }] },
  { id: 'underice', name: 'Under the Ice', kind: 'Swim', hero: 'hero-penguin', lives: 4, accent: '#bfe6ff', blurb: 'A penguin under the ice sheet, where it swims better than it walks.',
    L: [{ g: 'swim', theme: 'ice', screens: 3, diff: 'easy', name: 'Seal Hole' }, { g: 'swim', theme: 'ice', screens: 4, diff: 'normal', name: 'Glass Ceiling' }] },
  { id: 'grotto', name: 'Crystal Grotto', kind: 'Swim', hero: 'hero-turtle', lives: 4, accent: '#8e5cf7', blurb: 'A flooded cave lit by crystals.',
    L: [{ g: 'swim', theme: 'grotto', screens: 3, diff: 'normal', name: 'Still Pool' }, { g: 'swim', theme: 'grotto', screens: 5, diff: 'normal', name: 'Bright Vein' }] }
];
/* Seeds chosen by the test player: each one is a layout it finished with the demo's own hearts. */
/*SEEDS*/const SEEDS = {"apple":[2334,2411,2488],"savanna":[2722,2799,2913],"bog":[2079,2156,2233],"glacier":[2638,2715,2829],"ash":[2072,2149,2226],"crystal":[2610,2687,2764],"mars":[2287,2364,2441],"neon":[2294,2371,2485],"market":[2549,2626,2703],"rampart":[2715,2792,2869],"dock":[2224,2301,2378],"sugar":[2460,2537,2614],"toys":[2336,2413,2490],"graves":[2507,2584,2661],"clouds":[2479,2593,2633],"bamboo":[2472,2549,2626],"shaft":[2460,2537,2614],"assembly":[2727,2804,2955],"kitchen":[2666,2743,2820],"quiet":[2446,2523,2600],"fair":[2238,2315,2392],"ruins":[2453,2530,2607],"eyes":[2231,2345,2385],"dawn":[2224,2301],"reefrun":[2715,2792],"frostdash":[2893,2970],"circuit":[2610,2687],"hedge":[2383,2460,2537],"tomb":[2336,2413,2490],"lightsout":[2935,3012,3089],"icepalace":[2914,2991,3068],"ghostarcade":[3162,3239,3316],"stacks":[2591,2668,2745],"sweetmaze":[2984,3061,3138],"starfield":[2984,3061],"reefpatrol":[3108,3185],"barndance":[2865,2942],"blitz":[2341,2418],"keepsweep":[2928,3005],"snowdrift":[2984,3061],"switchyard":[3115,3192,3269],"laservault":[3066,3143,3220],"castlekeys":[3003,3080,3157],"sweetlogic":[3115,3192,3269],"tombtrials":[3122,3199,3276],"castleclimb":[3134,3211],"beanstalk":[2865,2942],"icespire":[2857,2860],"scaffold":[2853,2930],"skystair":[2853,2930],"belfry":[2472,2549],"coraldeep":[2872,2949],"sunkenship":[3115,3192],"underice":[2867,2944],"grotto":[2507,2584],"funfair":[2631,2708,2785],"clockwork":[2872,2949,3026],"gamenight":[2900,2977,3054],"moonlab":[2680,2757,2834],"siteworks":[2984,3061,3138],"attic":[2334,2411,2488],"quake":[2446,2523,2641],"meteors":[2721,2839],"hive":[2252,2329],"highstreet":[3038,3115,3192],"roadtrip":[2846,2923],"honeymaze":[2907,2984],"gearfield":[2900,2977],"cardtable":[2872,2949],"highrise":[2776,2853],"fishtank":[2762,2839]};/*END*/
const DEMO_BY_ID = {}; for (const d of DEMOS) DEMO_BY_ID[d.id] = d;
function demoSpec(d, i) {
  const sp = d.L[i], seeds = SEEDS[d.id] || [];
  return Object.assign({ hero: d.hero, heroP: d.heroP ? P_HERO(d.heroP) : undefined, sign: d.sign, seed: seeds[i] || 1000 + i * 77 + d.id.length * 131 + d.id.charCodeAt(0) * 7 }, sp);
}
function demoLevel(d, i) {
  const sp = demoSpec(d, i), L = buildLevel(sp);
  if (sp.torches) for (let x = 5; x < L.scene.w / T - 3; x += 9) L.scene.objects.unshift(mid('sc-torch', x, 12));
  return L;
}
function demoProject(id) {
  const d = DEMO_BY_ID[id];
  if (d.make) return d.make();
  return G.normProject({ name: 'Sample game: ' + d.name, lives: d.lives || 4, accent: d.accent || '#f2b233', scenes: d.L.map((sp, i) => demoLevel(d, i).scene) });
}
const KIND_NOTE = { Run: 'Side view', 'Auto-run': 'Side view', Tower: 'Side view', Swim: 'Side view', Tricks: 'Side view', Maze: 'Top-down', Arena: 'Top-down', Drive: 'Top-down', Puzzle: 'Top-down', Blank: 'Side view' };
const demoThumbs = new Map();
function demoThumb(d) {
  let cv = demoThumbs.get(d.id);
  if (cv) return cv;
  cv = h('canvas', { 'aria-hidden': 'true' }); cv.width = 392; cv.height = 220; demoThumbs.set(d.id, cv); cv._todo = true;
  return cv;
}
function paintThumb(d, cv) {
  cv._todo = false;
  try {
    const pr = d.make ? d.make() : G.normProject({ scenes: [demoLevel(d, 0).scene] }), sc = pr.scenes[0], me = sc.objects.find(o => o.role === 'player') || { x: 0, y: 0 };
    const vw = G.VW, vh = G.VH, cx = clamp(me.x - vw * 0.3, 0, Math.max(0, sc.w - vw)), cy = clamp(me.y - vh * 0.6, 0, Math.max(0, sc.h - vh));
    G.renderStill(cv, pr, sc, cx, cy, 1.2);
  } catch (e) { /* a missing picture never blocks the list */ }
}
function newGameDialog() {
  let kind = 'All', q = '', timer = 0, into = false, mine = [];
  const kinds = ['All', 'Your games', '3D games', '3D maps', 'Run', 'Auto-run', 'Tricks', 'Tower', 'Swim', 'Maze', 'Arena', 'Drive', 'Puzzle'];
  const grid = h('div', { class: 'gal' }), count = h('span', { class: 'note' });
  const pick = function (d) { return function () { clearTimeout(timer); closeDialog(); if (d.three) return d.go(into); if (into) return addGame(demoProject(d.id)); setProject(demoProject(d.id)); showCoach(d.msg || ('Sample game loaded: ' + d.name + ', ' + d.L.length + ' levels. ' + d.blurb + ' Press Play to try it, then change anything.')); }; };
  const paintSome = function () {
    if (!grid.isConnected) return;
    let n = 0;
    for (const b of grid.children) { const cv = b.querySelector('canvas'); if (cv && cv._todo) { paintThumb(DEMO_BY_ID[b.dataset.id], cv); if (++n >= 2) break; } }
    if (n) timer = setTimeout(paintSome, 30);
  };
  const draw3 = function () {
    grid.textContent = ''; let n = 0, n3 = 0;
    const see = d => (kind === 'All' || d.group === kind) && (!q || (d.name + ' ' + d.blurb + ' 3d ' + d.kind).toLowerCase().indexOf(q) >= 0);
    for (const d of mine.concat(CARDS3)) if (see(d) && (d.group !== 'Your games' || kind === 'Your games' || q)) { grid.appendChild(card3(d, pick(d), function () { mine = mine.filter(x => x !== d); draw3(); })); n++; if (d.group !== 'Your games') n3++; }
    for (const d of DEMOS) {
      if (kind !== 'All' && d.kind !== kind) continue;
      if (q && (d.name + ' ' + d.blurb + ' ' + d.kind).toLowerCase().indexOf(q) < 0) continue;
      const nl = d.n || d.L.length;
      grid.appendChild(h('button', { class: 'card', type: 'button', 'data-id': d.id, onclick: pick(d) }, demoThumb(d), h('i', { text: d.kind + ' · ' + KIND_NOTE[d.kind] + ' · ' + nl + (nl === 1 ? ' level' : ' levels') }), h('b', { text: d.name }), h('span', { text: d.blurb })));
      n++;
    }
    if (!n) grid.appendChild(h('p', { class: 'note', text: kind === 'Your games' ? 'Games you change are kept here by themselves.' : 'Nothing matches. Clear the search or pick another group.' }));
    const nd = Array.prototype.filter.call(grid.children, b => b.dataset && b.dataset.id && DEMO_BY_ID[b.dataset.id].kind !== 'Blank').length;
    count.textContent = [nd ? nd + (nd === 1 ? ' 2D demo' : ' 2D demos') : '', n3 ? n3 + ' in 3D' : ''].filter(Boolean).join(', ');
    clearTimeout(timer); timer = setTimeout(paintSome, 30);
  };
  const chips = h('div', { class: 'chips', role: 'group', 'aria-label': 'Kind of game', id: 'galKinds' });
  for (const k of kinds) chips.appendChild(h('button', { class: 'chip', type: 'button', text: k, 'aria-pressed': k === kind ? 'true' : 'false', onclick: function () { kind = k; for (const c of chips.querySelectorAll('.chip')) c.setAttribute('aria-pressed', c.textContent === k ? 'true' : 'false'); draw3(); } }));
  const find = h('input', { type: 'search', id: 'demoFind', placeholder: 'Search the demos', 'aria-label': 'Search the demos', oninput: function () { q = this.value.trim().toLowerCase(); draw3(); } });
  chips.appendChild(find); chips.appendChild(count);
  const how = h('div', { class: 'chips', role: 'group', 'aria-label': 'What to do with it' });
  for (const k of [[false, 'Start a new game'], [true, 'Add its levels to this game']]) how.appendChild(h('button', { class: 'chip', type: 'button', text: k[1], 'aria-pressed': k[0] === into ? 'true' : 'false', onclick: function () { into = k[0]; for (const c of how.children) c.setAttribute('aria-pressed', c === this ? 'true' : 'false'); } }));
  myGames().then(function (l) { mine = l; if (grid.isConnected && (kind === 'Your games' || q)) draw3(); });
  dialog('Start something', [
    h('p', { text: 'Pick a 2D or 3D game, map or course. Your games are kept under Your games, so starting a new one loses nothing.' }),
    how, chips, grid
  ], [['Surprise me', function () { const l = DEMOS.filter(d => d.kind !== 'Blank').concat(CARDS3.filter(d => d.make3)); pick(l[Math.floor(Math.random() * l.length)])(); }], ['Cancel']]);
  $('dlg').classList.add('big');
  draw3();
  const f = grid.querySelector('.card'); if (f) f.focus();
}

/* ---------- generate one level of any kind ---------- */
const GEN_KINDS = [['run', 'Run and jump'], ['tower', 'Tower climb'], ['swim', 'Swim'], ['tricks', 'Trick course'], ['maze', 'Maze (top-down)'], ['arena', 'Open field (top-down)'], ['track', 'Race track (top-down)'], ['rooms', 'Puzzle rooms (top-down)']];
function genSpec(st) {
  const k = st.kind, big = clamp(st.screens, 2, 12), hard = st.diff === 'hard' ? 2 : st.diff === 'easy' ? 0 : 1, R = rngOf(st.seed + 17);
  if (k === 'maze') return { g: 'maze', theme: st.theme, seed: st.seed, cw: 6 + big * 2, ch: 4 + big, gems: 3 + big * 2, door: hard > 0, foes: hard > 1 ? 2 : 0, hearts: hard > 1 ? 1 : 0 };
  if (k === 'arena') return { g: 'arena', theme: st.theme, seed: st.seed, cw: 5 + big, ch: Math.min(9, 3 + Math.ceil(big / 2)), gems: 5 + big * 2, foes: hard * 2, hearts: 1 + hard };
  if (k === 'track') return { g: 'track', theme: st.theme, seed: st.seed, cw: Math.min(12, 3 + big), ch: Math.min(6, 2 + Math.ceil(big / 3)), slick: hard * 0.3, foes: hard > 1 ? 1 : 0, speed: 780 + hard * 80 };
  if (k === 'rooms') { const l = []; for (let i = 0; i < Math.min(8, big + hard); i++) l.push(ROOM_KINDS[Math.floor(R() * ROOM_KINDS.length)]); return { g: 'rooms', theme: st.theme, seed: st.seed, rooms: l }; }
  if (k === 'tricks') { const l = [], all = Object.keys(TRICKS).filter(q => q !== 'foe' && q !== 'chest'); for (let i = 0; i < big * 2; i++) l.push(all[Math.floor(R() * all.length)]); return { g: 'tricks', theme: st.theme, seed: st.seed, tricks: l, foes: hard, heroP: P_HERO({ shoot: true, crouch: true }) }; }
  return { g: k, theme: st.theme, seed: st.seed, screens: k === 'tower' ? Math.min(8, big) : big, diff: st.diff };
}
function generatorDialog() {
  const st = { kind: 'run', theme: 'meadow', screens: 4, diff: 'normal', seed: Math.floor(Math.random() * 9000) + 1000 };
  const cv = h('canvas', { style: 'width:100%;aspect-ratio:16/9;border:1px solid var(--line);display:block' }); cv.width = 640; cv.height = 360;
  let sc = null;
  const looks = () => st.kind === 'run' || st.kind === 'tower' || st.kind === 'tricks' ? Object.keys(THEMES).map(k => [k, THEMES[k].name]) : st.kind === 'swim' ? Object.keys(SEAS).map(k => [k, SEAS[k].name]) : Object.keys(TDT).map(k => [k, TDT[k].name]);
  const draw2 = function () {
    sc = G.normProject({ scenes: [buildLevel(genSpec(st)).scene] }).scenes[0];
    const me = sc.objects.find(o => o.role === 'player') || { x: 0, y: 0 };
    G.renderStill(cv, project, sc, clamp(me.x - G.VW * 0.3, 0, Math.max(0, sc.w - G.VW)), clamp(me.y - G.VH * 0.6, 0, Math.max(0, sc.h - G.VH)), 0);
  };
  const seedIn = numIn('gen-seed', st.seed, function (v) { st.seed = Math.round(v); draw2(); }, { min: 1, max: 999999 });
  const themeSel = selIn('gen-theme', st.theme, looks(), function (v) { st.theme = v; draw2(); });
  const fill = function () { themeSel.textContent = ''; const l = looks(); for (const o of l) themeSel.appendChild(h('option', { value: o[0], text: o[1] })); st.theme = l[0][0]; themeSel.value = st.theme; };
  dialog('Generate a level', [
    h('p', { text: 'Builds a level you can then edit. Eight kinds, each in many looks. Every one is laid out so it can be finished.' }), cv,
    kv(field('gen-kind', 'Kind', selIn('gen-kind', st.kind, GEN_KINDS, function (v) { st.kind = v; fill(); draw2(); })),
      field('gen-theme', 'Look', themeSel),
      field('gen-len', 'Size', h('span', { class: 'two' }, numIn('gen-len', st.screens, function (v) { st.screens = v; draw2(); }, { min: 2, max: 12, step: 1 }), h('span', { class: 'note', text: 'screens' }))),
      field('gen-diff', 'Difficulty', selIn('gen-diff', st.diff, [['easy', 'Easy'], ['normal', 'Normal'], ['hard', 'Hard']], function (v) { st.diff = v; draw2(); })),
      field('gen-seed', 'Seed', h('span', { class: 'two' }, seedIn, h('button', { class: 'wide', type: 'button', text: 'Roll again', onclick: function () { st.seed = Math.floor(Math.random() * 999000) + 1000; seedIn.value = st.seed; draw2(); } }))))
  ], [['Cancel'], ['Add as a new level', function () { project.scenes.splice(sceneIx + 1, 0, sc); sceneIx++; sel.clear(); commit(); refreshAll(); frameStart(); toast('Level added: ' + sc.name); }, 'primary']]);
  draw2();
}
