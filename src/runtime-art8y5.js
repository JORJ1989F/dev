
/* =====================================================================
   HEROES IN EIGHTY ART STYLES: five more for each of the first twenty,
   written in the words of the dressing-up box. Name, two colours, words.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
ARTSTYLE.read = function (text) { const set = {}; let k = ''; for (const l of text.trim().split('\n')) { if (l[0] === '=') { const a = l.slice(1).split('|'); k = a[0].trim(); set[k] = [a[1].trim(), []]; } else if (l.trim()) { const a = l.split(','); set[k][1].push([a[0].trim(), '#' + a[1], '#' + a[2], a[3]]); } } ARTSTYLE.join(set); };
ARTSTYLE.read(`
=pixel|Pixel art
Moss Miner,5f8a4a,f2b233,kid:A:u lamp:y beard:u belt hammer
Goo Knight,6fd05a,d84a4a,ghost:A helm:s shield:B
Pixel Punk,3a3a4a,ff4fa0,kid:A:n sk:4 mohawk:B shades guitar:B
Turnip Tim,f2e6f4,b05fc0,thing:onion:A:g:u leaf:g
Arcade Ape,8a5a3a,ff8a2f,brute:A:A:u hd:A hu:A-2 round:A muzzle:u+5 cap:B medal
=sketch|Pencil sketch
Scribble Sally,ff8a5c,3f8fd0,dress:A:1:b pigt:o fringe:o bloom:m
Notebook Ned,f4f1e4,3f6fd6,thing:booky:B:k:r mortar:k
Pencil Pony,c9a070,8e5cf7,quad:A hoof:k cat:A hmane:B fringe:B tbush:B hsnout
Smudge the Cat,6a6a76,ffd23f,critter:A cat:A tthin:A whisk bowtie:B belly:w
Comet Kid,3f4f8a,ffd23f,kid:A:n:w sk:2 spiky:k+1 cape:B star:B goggles:u
=paper|Paper cut-out
Papercup Percy,f4f1e8,e5533c,thing:cup:A:k:B stache:u
Snippy Crab,e5603c,f2b84a,crab:A top:k
Folded Fiona,7fb8a8,e8695a,dress:A:3:r afro:k+1 flower:y brolly:B
Kite Kit,35a8d8,ffd23f,thing:kitey:A:k:r grin
Patch the Turtle,7bb86a,8a5a30,critter:A shellb:B straw:y-1 scarf:r
=glass|Stained glass
Glass Owl Queen,6b4fd6,f2c84a,bird:A tuft:A crown:B eyebag:B beak:B
Lily Bearer,f4f1ff,4fa05a,robe:A sk:2 lhair:k+1 veil:w bloom:m
Ruby Dragon,c0303f,f2a02c,rex:A horn:B spines:B batw:B tspike snout:A+1 belly:B
Prism Fish,35a8c8,f26a5a,fish:A frill:B
Lantern Monk,8a5a30,f2c84a,robe:A:k:u hood:A-2 lantern:B
=lowpoly|Low poly
Facet Bear,8a5f42,e8d0a8,bulk:A round:A muzzle:B tstub:A
Polygon Pirate,2f4f7a,d8402f,coat:A:k sk:4 pirate:k eyepatch goatee:u sword
Gem Gecko,4fc08a,ffd23f,low:A spots:B spines:B
Crystal Cub,7fb8e8,f4f1ff,critter:A cat:A muzzle:B gem:c belly:B
Boulder Bea,c98a5a,5a7a8a,dress:B:2:u bun:u fringe:u glasses hammer
=neon|Neon sign
Neon Cowboy,ff8a3c,35e0ff,coat:B:A cowboy:A scarf:A lasso:A
Disco Dot,ff4fd0,ffe14a,thing:ball:A:B:B shades:B halo:B
Laser Lizard,6bff6a,ff4fa0,rex:A spines:B tspike visor:B
Motel Mermaid,35e0c8,ff8ad0,dress:A:B:B lhair:B flower:y tiara:y harp:y
Night Rider Rae,8e7bff,ff5f5f,kid:A:A:B space:A jet:B boltc:y
=water|Watercolour
Harbour Gull,f4f4f0,e8a03c,bird:A beak:B sailor:w scarf:b
Tulip Nan,f08aa8,6fa85a,robe:A:B:B sk:4 bun:w petals:A glasses cane
Drizzle Dragon,7fb0d8,c8e0f0,snake:A horn:B mane:B stache:B
Meadow Fox,e08a4a,fff4e4,critter:A cat:A tbush:A muzzle:B bloom:y wreath:b+3
Lilypad Lou,7fb86a,f2a8c0,stout:A:A:g hd:A hu:g flower:m tie:B
=clay|Clay
Plum Pudge,8a5aa8,6fbf5a,thing:ball:A:k:B leaf:B
Kiln Ken,c05f3a,f2c86a,stout:B:n sk:2 chef:w stache:k apron:w fryer
Clay Crocodile,5fa85a,f2e6a8,rex:A jaws:A spines:B tspike belly:B
Marmalade Moe,f2953c,f4ecd8,critter:A cat:A stripes:B whisk tthin:A overall:b
Button Nose Nell,e88ab0,ffd23f,dress:A:1:r curls:y bow:B clown:r ball:b
=woodcut|Woodcut
Harvest Hand,b8863c,7a3a2a,kid:B:n sk:2 straw:A overall:n broom:A
Woodcut Badger,3a3430,e8dcc0,critter:A round:A stripes:B muzzle:B vest:r lantern
Old Mill Goat,d8ccb0,7a4a2a,critter:A horn:B goatee:w snout:A bag:B
Timber Wolf,7a7266,b0452f,quad:A cat:A snout:A+2 tbush:A scarf:B
Winter Witch,2f2a34,8fa85a,robe:A wiz:A lhair:w-1 broom:y-1
=pop|Pop art
Wham Wrestler,ff8a2f,35a8e8,brute:4:A:B mask:B belt:y cape:B
Zing Zebra,ffffff,22242c,critter:A cat:A mohawk:B stripes:B muzzle:k+4 shades:r
Cola Clara,e5372b,35c3e8,dress:B:1:A bhair:A fringe:A lips mug:A
Bubblegum Ben,ff7ab8,ffe14a,kid:B:b:w pomp:k+1 glasses balloon:A
Astro Ape,7a5236,35c3e8,brute:w:w:r hd:A hu:A round:A muzzle:4 jet:r visor:B
=chalk|Chalkboard
Chalk Wizard,b8a0ff,ffe08a,robe:A wiz:A lbeard:w wand:B
Abacus Abe,8fd0ff,ffb07a,kid:A:b:w sk:4 glasses bowtie:B short:y book:B
Doodle Dragonfly,8ff0c0,ff9ab8,bug:A beew:B ant:A
Chalk Snowman,f4f8ff,ff9a6a,stout:A:A hd:A hu:B top:B+2 beak:B scarf:B buttons:B
Recess Rex,ffb0c8,ffe08a,critter:A bolt tspike:B spines:B ball:B
=origami|Origami
Origami Wolf,8f9ab0,f4f1ea,quad:A tuft:A snout:B tbush:B
Paper Princess,e87aa8,f2d06a,dress:A:1:B lhair:k+1 tiara:B fan:B
Origami Penguin,2f3a55,f4f1ea,bird:A belly:B beak:o bow:r
Folded Fisher,4f8fb0,e8c48f,kid:A:u cone:B rod:r
Origami Crab,e5604a,ffd0a0,crab:A
=voxel|Voxel blocks
Voxel Viking,5a7ab0,f2c84a,stout:A:u viking:s beard:o axe
Voxel Robot,8fa0b0,ff8a2f,bot:A bolt:B visor:B dial:w
Voxel Bee,ffd23f,2a2a33,critter:A beew ant:B stripes:B lines:B
Voxel Chef,f4f1ea,d8402f,kid:A:n sk:3 chef:w stache:k fryer:k
Voxel Penguin,2f3a50,ffb03c,bird:A belly:w beak:B beanie:r
=stitch|Cross-stitch
Gingham Gran,8fb0d8,d84a5a,dress:A:4:k bun:s+3 curls:s+3 glasses apron:w
Cross-stitch Hen,b5653c,f2c84a,bird:A comb:r beak:B apron:B
Sampler Stag,8a5f3c,c0392b,neck:A antler:u+3 scarf:B hsnout
Posy Pete,4f8f5a,f2d06a,kid:A:u sk:4 straw:B short:o overall:b bloom:r
Cross-stitch Whale,3f7fa8,e8f0f4,fish:A prop:B
=deco|Art deco
Deco Panther,2a2f3f,ecc968,quad:A cat:A tthin:A tiara:B
Skyscraper Kate,1f6f6a,ecc968,tall:A:k:B sk:4 cloche:A scarf:B fan:B
Trumpet Duke,3a2f5a,ecc968,coat:A:k sk:3 top:k bowtie:B horn2:B
Deco Koi,c0482f,ecc968,fish:A crestf:B
Sun Dial Sol,d89a3c,1f3f6a,thing:sunny:A:k:B
=mosaic|Mosaic
Mosaic Triton,3f9fa8,e8c46a,brute:A:A:A hd:2 hu:2 lbeard:w crown:B trident:B
Mosaic Lion,d8953c,8a3f24,bulk:A mane:B muzzle:w tthin:A
Mosaic Octopus,c0507a,f2c04a,octo:A spots:B
Mosaic Baker,f0e6d0,b5392f,kid:A:u sk:2 laurel:g beard:u apron:w pizza:B
Mosaic Crane Girl,5f8fc0,f4f0e0,dress:A:4:u braid:k+1 fringe:k+1 angel:B
=hose|Old cartoon
Teapot Tully,d8d0c0,8a7a6a,thing:teapot:A:k:B bowler:k
Radio Rod,8a6a4a,e8dcc0,thing:telly:A:k:u grin
Bowling Barry,f0ece0,c0392b,thing:belly2:A:k:B fez:B
Cactus Cal,8aa878,e8c8a0,thing:cactus:A:k:u cowboy:u stache:k
Chimney Chuck,a87a6a,d8ccb0,thing:house:A:k:k top:k
=blueprint|Blueprint
Piston Pete,1f5aa8,ffffff,bot:s:s hd:s+3 hard:w wrench:w
Beetle Buggy,24508f,ffe9a8,bug:s ant:s
Submarine Sid,1a4a88,bfe6ff,fish:s prop:s
Blueprint Giraffe,274f9a,ffd9a0,neck:s+2 horn:s spots:s-3 hsnout
Drone Dave,2a5a7a,ffffff,thing:ball:s+3:s:s prop:w visor:k
=felt|Felt patchwork
Felt Fox,d8743a,f4e6d0,critter:A cat:A tbush:A muzzle:B scarf:t
Patchwork Pup,c9a070,5a8fb0,quad:A flop:B muzzle:w tstub:A patch:B
Quilted Cow,f4ece0,5a4038,bulk:A bull:y+4 flop:B pignose:m+2 spots:B
Felt Robin,8a6a50,d8553c,bird:A belly:B beak:y beanie:g
Denim Dan Doll,4f6fa8,e0603a,kid:B:A:u pomp:u overall:A patch:y+2
=shadow|Shadow play
Shade Raven,2f2f4a,a8c8ff,bird:A hook:A cape:A top:A
Gloom Golem,3a4a3a,b8ff6a,brute:A:A:A hd:A hu:A bull:A
Dusk Dancer,5a2f5a,ffa0e0,dress:A:A:A hd:A hu:A lhair:A tiara:A fan:A
Night Stag,2a3f5a,8fe0ff,neck:A antler:A hsnout
Wisp Reaper,3a2f4a,c8a0ff,ghost:A hood:A axe:A
`);
