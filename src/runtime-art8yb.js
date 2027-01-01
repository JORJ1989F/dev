
/* =====================================================================
   ENEMIES IN EIGHTY ART STYLES: twenty-five for every style, the last of
   each a boss. Name, two colours, words, how it behaves, size.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
ARTSTYLE.foes(`
=pixel|Pixel art
Chunky Goblin,5aa84a,a8703f,hunch:k+2 sk:A elf:A glow:y+3 fangs loin club,walk
Dotted Spy Drone,8f9db0,b8322f,drone:A,stalk
Blocky Fire Hound,3a3b46,e0702a,quad:A cat:A glow:B fire:o hsnout:A+1 fangs tdevil crackb:o hoof:A-3,rush
Eight-Bit Bandit,d8402f,2f3038,kid:A:u:k sk:1 braid:u hood bmask evil belt sack,thief
Square Slime,5aa84a,ffd75a,blob:A evil grinz leaf,hop
Chunky Skeleton,f2ecdc,2f3038,tall:A:A-1:A-2 sk:A socket ribs bandana:B rag:B sword,back
Dotted Cave Bat,8e5cf7,b8322f,bat:A cat:A evil fangs,fly
Blocky Snap Flower,8e5cf7,ffd75a,snap:A evil,pop
Eight-Bit Goblin Archer,5aa84a,b8322f,hunch:g-2 sk:A elf:A hood evil under sash bowa,shoot
Square Biting Chest,8a5a34,ffd75a,thing:chest:A:k:k glow:y+3 maw dhorn,lurk
Chunky Web Spinner,3a3b46,b8322f,spider:A eyes6 mand,hop
Dotted Highway Robber,2f3f6a,b8322f,coat:A:k:k sk:4 top bmask rag:B scarf blaster,shoot
Blocky Skeleton Archer,f2ecdc,7fc05a,tall:A:A-1:A-2 sk:A socket:y+2 ribs hood:B quiver sash bowa,shoot
Eight-Bit Piranha,d8402f,e4dcc8,fish:A evil maw fin:B,zip
Square Goblin Bomber,5aa84a,b8322f,hunch:u sk:A elf:A goggles glow:o+2 grinz belt keg,lob
Chunky Grim Wolf,8f9db0,b8322f,quad:A cat:A evil snout:A+2 fangs tbush:A scar,hunt
Dotted Gun Turret,8f9db0,e0702a,gun:A glow:B nomouth,gun
Blocky Pirate Raider,d8402f,ffd75a,coat:A:k:k sk:2 braid:k+1 pirate eyepatch beard:k+1 lines:w sword,hunt
Eight-Bit Blue Snapper,3f78d6,ffd75a,snap:A eyes3 horn:w,pop
Square Vampire Bat,d8402f,b8322f,bat:A:B-2 elf:A glow:y+3 fangs iron,dive
Chunky Skeleton Knight,f2ecdc,a8b4c4,brute:k+2:A-1:k sk:A knights:s-3 socket rag:B armor:s-3 axe,guard
Dotted Rock Golem,8f9db0,6ac8ee,rock:A:A-1 glow:B nomouth moss crest:A+1,plod
Blocky Hobgoblin,f08a2c,2f3038,kid:k+1:u:k sk:A elf:A iron evil fangs armor:s-2 mace,brawl
Eight-Bit Cursed Book,8e5cf7,ffd75a,haunt:booky:A:k:k glow:B maw dhorn batw:A-2,haunt
Square Dragon King,d8402f,ffd75a,drake:A iron:y evil jaws:A+1 spines:B,bossfly,1.9
=handheld|Retro handheld
Mono Orc,7f9a34,c8d86a,brute:k+1:u:k sk:A horn:w evil under spk axe,plod
Dotmatrix Battle Tank,9ab03f,c8d86a,tank:A glow:B nomouth,homing
Pea-Green Razorback,8fa83a,c8d86a,bulk:A cat:A spikes:B spines:B evil pignose:m-2 tusks tcurl scar,rush
Pocket Smuggler,7f9a34,c8d86a,coat:A:u:k sk:w braid:u+2 beanie evil beard:u+2 pack:u belt lantern,back
Mint Spiky Slime,9ab03f,c8d86a,blob:A spines:B spikes:B evil grinz,hop
Mono Bone Mage,8fa83a,c8d86a,robe:B-2 sk:A hood:B-3 socket ribs hex:B,beam
Dotmatrix Crooked Crow,7f9a34,c8d86a,bird:A crestf:A-1 evil beak:o scarf,bomb
Pea-Green Thorn Walker,9ab03f,c8d86a,ent:A-1 spikes:B antler:g-2 glow:B maw spines:B,ring
Pocket Orc Captain,8fa83a,c8d86a,brute:n:k:k sk:A spikedh evil tusks rag:B skullb mace,rush
Mint Cursed Candle,7f9a34,c8d86a,thing:candle:A:k:k evil frown chains,shoot
Mono Scorpion,9ab03f,c8d86a,scorp:A evil mand,shoot
Dotmatrix Burglar,8fa83a,c8d86a,kid:k+2:k:k sk:w beanie:k bmask grinz lines:w sack,trot
Pea-Green Zombie,7f9a34,c8d86a,kid:B:u-1:k sk:A+1 sl:A hu:A short:k+1 evil:w maw sew sewb,walk
Pocket Mean Shark,9ab03f,c8d86a,fish:A fin:A evil maw bandana:B,swoop
Mint Troll,8fa83a,c8d86a,ogre:A sk:A elf:A weeds evil under loin club,brawl
Mono Angry Bull,7f9a34,c8d86a,bulk:A bull:w evil hsnout:A+2 ring tthin hoof:k,rush
Dotmatrix Strider Mech,9ab03f,c8d86a,mech:A glow:B nomouth bolt,plod
Pea-Green Poacher,8fa83a,c8d86a,kid:w:u:k sk:w curls:k+1 cowboy evil stache:k+1 camo net,guard
Pocket Poison Shroom,7f9a34,c8d86a,thing:shroom:A:B:k glow:B lick,walk
Mint Harpy,9ab03f,c8d86a,bird:A lhair:B evil lips tplume:B,circle
Mono Zombie Miner,8fa83a,c8d86a,kid:u-1:n-1:k sk:A+1 hu:A lamp:y-1 evil:w maw overall:n pickx,plod
Dotmatrix Lava Golem,7f9a34,c8d86a,rock:A:A-1 glow:B maw crackb:B core:B fire:B,lob
Pea-Green Bridge Troll,9ab03f,c8d86a,ogre:A sk:A weeds:g-1 evil maw wart loin:u club,plod
Pocket Evil Clock,8fa83a,c8d86a,haunt:clocky:A:k:k evil grinz crest:B scythe,phase
Mint Ogre Chief,7f9a34,c8d86a,ogre:A sk:A iron:y evil under spk mouthb cape:B mace,bosswalk,2.1
=voxel|Voxel blocks
Boxy Ogre,6f4a30,353f48,ogre:A sk:A horn:w evil tusks loin club,lob
Blockhead Saw Wheel,e5533c,d8803a,sawb:A evil grinz,crawl
Cubed Sewer Rat,76869a,c84a88,critter:A big:A evil hsnout:A+1 fangs whisk tthin:m-1 drips:g,crawl
Cubic Dark Knight,4a4654,c0384a,brute:A:A-1:k sk:A-2 knights:A glow nomouth rag:B armor:A+1 spk:A sword,guard
Stacked Royal Slime,a86fe0,f6dc7a,blob:A iron:y one grinz rag:B,bound
Boxy Zombie Cook,3f8a4f,c0384a,stout:w-1:k+2:k sk:A+1 hu:A chef:w-1 evil:w maw sew apron:B cleaver,hunt
Blockhead Night Owl,6f4a30,f6dc7a,bird:A tuft:A glow:B hook:y belly:A+3 horn:A-1,stalk
Cubed Wicked Gourd,ff9a3f,353f48,haunt:gourd:A:k:k glow:y+3 maw hag rag:B scythe,haunt
Cubic Cyclops,2f5fb0,f6dc7a,ogre:A sk:A uni:w one maw loin club,slam
Stacked Bad Dice,f8f4ea,353f48,thing:die:A:k:k evil grinz top cane,cast
Boxy Horn Beetle,27345a,f6dc7a,bug:A uni:B evil mand ant:k plates:B,bull
Blockhead Spiked Knight,76869a,c0384a,brute:A-1:k:k sk:A spikedh:A glow:B nomouth spk:A-1 plates:A mace,bull
Cubed Mummy,f8f4ea,7ad4e0,kid:A:A-1:A-1 sk:A wraps wrapb glow:B nomouth rag:A-2 staff:y,plod
Cubic Angler,4a4654,f6dc7a,fish:A lure evil maw crest:B,drift
Stacked Imp,e5533c,f6dc7a,imp:A dhorn glow:y+3 grinz tdevil batw trident,dive
Boxy Bad Badger,76869a,d8d4cc,critter:A round:A stripes:w evil snout:A+2 fangs tstub scarf club,brawl
Blockhead Sky Mine,4a4654,c0384a,mine:A glow:B grinz bolt,float
Cubed Night Archer,a86fe0,9ac84f,tall:A:k:k sk:1 lhair:k hood:A-1 glow:B scarfm:B quiver belt bowa,shoot
Cubic Grumpy Stump,6f4a30,9ac84f,thing:stump:A:A-2:A-3 evil under axe,plod
Stacked Angry Wasp,e8b02f,353f48,sting:A ant:k evil mand crown,dive
Boxy Ghoul,76869a,c0384a,hunch:k+1 sk:A+2 elf:A lhair:k glow:y+3 maw loin:B-1 claws,lurk
Blockhead Ice Golem,b8ecff,d8d4cc,rock:A:A-1 glow:B-1 under shards:A+3 crest:A+3,chill
Cubed Gremlin,2f8f94,c84a88,imp:A big evil grinz tthin crest wrench,ape
Cubic Angry Anvil,76869a,c0384a,haunt:anvil:A:k:k evil under,slam
Stacked Slime Emperor,3f8a4f,f6dc7a,blob:A crown evil maw rag:B,bosshop,2.7
=lowpoly|Low poly
Flint Boggart,b88a58,5aa84a,imp:A lhair:B elf glow:y+3 maw loin:B bone,hunt
Polygon Guard Robot,9a9aa8,d8402f,bot:A:A-2:k glow:B bolt core:B blaster,walk
Angular Cave Bear,b88a58,f08a2c,bulk:A round:A evil snout:A+2 maw scar tstub spk,plod
Faceted Hired Sword,b88a58,d8402f,kid:A:u:k sk:4 curls:u bandana evil beard:u armor:s-1 sword,guard
Shard Helmet Slime,5ac8b4,8f9db0,blob:A helm:s evil frown,hop
Flint Vampire,353f48,d8402f,coat:A-1:k:k sk:w-1 pomp:k elf:w-1 evil:r+3 fangs cape:B-1 medal cane,swoop
Polygon Giant Mosquito,9a9aa8,8fdcff,sting:A ant:A-2 glow:r+2 lbeak:k,stalk
Angular Grumpy Tree,b88a58,5aa84a,ent:A evil maw moss,shoot
Faceted Kobold,c0384a,f2c53a,hunch:r-2 sk:A horn:B evil hsnout:A+1 tdevil belt spear,walk
Shard Haunted Teapot,6ab0f0,f2c53a,thing:teapot:A:k:k evil maw,lob
Flint Soldier Ant,c0384a,8f9db0,critter:A:A-2:k sk:A ant:A-1 helm:s evil mand plates:B spear,guard
Polygon Henchman,46588f,f2c53a,brute:A:k:k sk:2 bowler shades:k frown tie club,brawl
Angular Wailing Ghost,d8d4cc,3f78d6,ghost:A-1 weeds:A-2 glow:B-1 maw chains,phase
Faceted Sting Jelly,c84a88,f2ecdc,jelf:A evil frown iron:y,lift
Shard Minotaur,b88a58,f2c53a,were:A bull:w evil hsnout:A+2 ring tthin skullb axe,rush
Flint Night Panther,353f48,8fdcff,quad:A cat:A glow:B fangs whisk:s tthin:A spines:B,leap
Polygon Rust Bot,b88a58,8fdcff,bot:A:s-2:k glow:B grinz pot core:B wrench,hunt
Angular Big Bruiser,c0384a,3a3b46,brute:A:n:k sk:3 bald evil under overall club,rush
Faceted Cactus Crook,9ac84f,f07ab8,thing:cactus:A:g-3:u cowboy bmask grinz blaster,thorn
Shard Dart Fly,5ac8b4,8fdcff,sting:A ant:A-2 goggles:k mand,wave
Flint Mean Ghost,7ad4e0,3a3b46,ghost:A dhorn:A-1 evil maw chains lantern,shy
Polygon Crystal Golem,6a3f9a,f2ecdc,rock:A:A-1 glow:w nomouth shards:B crest:B core:B,plod
Angular Snow Beast,d8d4cc,8fdcff,ogre:A sk:A dhorn:B-2 evil maw moss:w loin:B club:c+2,chill
Faceted Spiteful Jar,7ad4e0,3a3b46,thing:jar:A:k:k evil maw brain tents:A-1,lob
Shard Skeleton King,d8d4cc,d8402f,robe:B-1:k:k sk:A iron:y socket:B+3 cape:B-2 ribs scythe,bosswalk,2.3
=glitch|Glitch
Flickering Werewolf,8f9db0,e0702a,were:A cat:A evil snout:A+2 fangs tbush:A vest:r-1 claws,rush
Buffering Spring Bot,d8402f,2f3038,spring:A glow:B+3 grinz bolt blaster,bound
Corrupt Mean Goose,f2ecdc,e0702a,bird:A evil bill:o helm:s scarf:B,pace
Jittery Masked Ninja,3a3b46,b8322f,kid:A:A-1:k sk:2 exec:A-1 glow:w nomouth sash:B sword,stalk
Scrambled Ooze Man,5aa84a,ffd75a,ooze:A drips:A+2 evil maw core:B,split
Flickering Wraith,3a3b46,6ac8ee,ghost:A-1 hood:A-3 glow:B nomouth rag:A-3 scythe,haunt
Buffering Dust Moth,8a5a34,e0702a,bug:A flyw:B ant:A-2 glow:B mand mane:A+3,wave
Corrupt Rotten Onion,8e5cf7,7fc05a,haunt:onion:A:k:k eyebag maw drips:g,aura
Jittery Gargoyle,8f9db0,a8b4c4,were:A dhorn:A+2 glow:B fangs dwing:A-2 tdevil cracks claws,slam
Scrambled Haunted House,8e5cf7,2f3038,haunt:house:A:k:k glow:y+3 maw chimney dhorn bone,shy
Flickering Mantis,5aa84a,b8322f,mant:A ant:A-1 glow:B mand,leap
Buffering Warlock,8e5cf7,7fc05a,robe:A sk:4 lbeard:o wiz:A-1 glow:B collar:B skullst,cast
Corrupt Ghost Pirate,8fdcff,ffd75a,ghost:A pirate:k eyepatch beard:A+3 belt sword,haunt
Jittery Kraken Spawn,8e5cf7,e0702a,octo:A evil maw dhorn:A-2,float
Scrambled Fire Fiend,d8402f,ffd75a,were:A dhorn:k+1 fire:o glow:y+4 maw dwing:k+2 crackb:y trident:k+2,rush
Flickering Spitting Cobra,5aa84a,b8322f,snake:A frill:B evil fangs spit stripes:B,lob
Buffering Laser Bot,2f3f6a,b8322f,tall:A:A-1:k sk:A-1 helm:A visor:B nomouth core:B blaster,shoot
Corrupt Swamp Witch,8e5cf7,7fc05a,dress:A:k:k sk:g+3 lhair:k+2 hag evil grinz wart rag:B broom,bomb
Jittery Turnip Terror,f2ecdc,7fc05a,thing:root:A:A-2:A-3 evil maw band dagger,jump
Scrambled Flying Eye,8e5cf7,5a9ae8,orb:A batw:A-2 dhorn:w,stalk
Flickering Grim Reaper,3a3b46,b8322f,robe:A-3 sk:w-1 hood:A-3 socket:B+2 rag:A-3 collar:B scythe,phase
Buffering Moss Golem,5aa84a,ffd75a,rock:A-1:A-2 sk:A hd:A glow:B under moss:g wreath,brawl
Corrupt Tusk Brute,8a5a34,b8322f,brute:u:A-1:A-3 sk:A round:A evil tusks pignose:A+2 spk hammer,rush
Jittery Cursed Bell,f2c53a,2f3038,haunt:bell:A:k:k evil maw batw:B,bounce
Scrambled Two-Headed Giant,2fa89a,2f3038,twin:A sk:A dhorn evil maw chains mace,bossrush,2
=term|Terminal text
Command Bog Lurker,4affb0,ffe08a,ooze:A weeds glow:y+3 maw moss:g-2 tents:g-3,sticky
Kernel Saw Bot,b0ff8a,ffffff,bot:A:s-3:k evil maw chimney bolt gearc sawh,brawl
Cursor Rattler,4ae0ff,ff6ac0,snake:A horn:B-1 evil fangs stripes:B,back
Ascii Grave Caller,8aff4a,ff6ac0,robe:A-1 sk:w-1 hood:A-2 socket rag:A-3 ribs skullst,beam
Login Tar Blob,35ff7a,ffd23f,blob:A drips:A+2 glow:B maw,lurk
Command Bone King,ff9a4a,ff8a5a,robe:B-2:k:k sk:A iron:y socket:B+3 cape:B-1 ribs skullst,cast
Kernel Floating Eye,ffc04a,ffe08a,orb:A iron,lift
Cursor Mean Melon,4affb0,ffffff,thing:melon:A:g-2:k evil grinz helm:s mace,bounce
Ascii Mud Lump,b0ff8a,ffffff,ooze:A leaf:g evil maw moss,split
Login Boot Stomper,4ae0ff,ff6ac0,thing:boot:A:k:k evil grinz spk,bound
Command Cave Centipede,8aff4a,ffd23f,pillar:A ant:B dhorn:B eyes6 mand,crawl
Kernel Hooded Stranger,35ff7a,ff8a5a,robe:A-2:k:k sk:k hood:A-2 glow:B nomouth belt:B staff,phase
Cursor Banshee,ff9a4a,ffe08a,dress:A:k:A sk:A+2 lhair:B glow:w maw rag:A-2 tutu:A-1 hex:B,beam
Ascii Claw Crab,ffc04a,ffe08a,crab:A evil maw spikes:B,hunt
Login Lizard Raider,4affb0,ffffff,rex:A spines:B crest:B evil snout:A+1 fangs tspike plates spear,guard
Command Swamp Croc,b0ff8a,ff6ac0,low:A spines:B evil jaws:A+1 weeds,rush
Kernel Robot Hound,4ae0ff,ffd23f,quad:A cat:A-1 glow:B snout:A+2 grinz tthin:s-2 core:B hoof:k,rush
Cursor Mad Inventor,8aff4a,ff8a5a,coat:A:n:k sk:4 spiky:w goggles glasses grinz belt potion:g,shoot
Ascii Poison Pear,35ff7a,ff8a5a,thing:pear:A:k:k glow:r+2 lick hag hex,lob
Login Sky Ray,ff9a4a,ffe08a,ray:A evil grinz,zip
Command Flying Skull,ffc04a,ffffff,skul:A fire:B,dive
Kernel Sand Golem,4affb0,ff6ac0,rock:A:A-1 glow:B maw chains,plod
Cursor Rat Crook,b0ff8a,ffd23f,critter:A big:A bandana bmask hsnout:A+1 tthin:m vest:B dagger,trot
Ascii Barrel Brute,4ae0ff,ffd23f,thing:barrel:A:k:k evil under pirate club,brawl
Login Iron Giant Mech,8aff4a,ff8a5a,mech:A glow:B grinz horn:s chimney,bosswalk,2.1
=holo|Hologram
Beamed Boar Warrior,5fc8ff,ff9ae0,brute:A:A-1:k sk:A cat:A hmane:B evil pignose:m-2 tusks armor:s-2 axe,bull
Hologram Robot Spider,35e0ff,ff9ae0,spider:A glow:B mand:s bolt,crawl
Cyan Razor Raptor,7a9cff,b0f0ff,rex:A crest:B evil snout:A+1 maw tspike stripes:B spines:B claws,leap
Virtual Bad Clown,6ae8ff,b0f0ff,kid:A:B:r sk:w curls:r evil clown grinz ruff balloon:k,jump
Projected Acid Blob,4affe0,b0f0ff,blob:A brain:A-2 glow:B-1 spit maw,lob
Beamed Skull Bat,4ae8d0,b0f0ff,skul:A batw:B dhorn:B-1,swoop
Hologram Bad Pixie,8ad0ff,ffffff,imp:A beew:B lhair:B elf:A evil grinz tutu:B wand:k,circle
Cyan Corn Creep,5fc8ff,ffffff,thing:corn:A:g-2:g-3 glow:r+2 grinz trident:s,back
Virtual Crow Crook,35e0ff,ffffff,bird:A crestf:A-1 glow:y+3 beak:B rag:B,swoop
Projected Grim Moon,7a9cff,ffffff,haunt:moon:A glow:B frown night:B batw:k,float
Beamed Flea Jumper,6ae8ff,ffe08a,bug:A spikes:A-1 evil mand,leap
Hologram Plague Doctor,4affe0,ffe08a,coat:A-1:k:k sk:k fedora:k plague rag:A-3 belt cane,walk
Cyan Bone Hound,4ae8d0,ffe08a,quad:A cat:A socket snout:A+1 ribs tthin:A spines:A-1,leap
Virtual Shock Eel,8ad0ff,ffe08a,serp:A fins:B evil fangs,wave
Projected Shark Bruiser,5fc8ff,ff9ae0,brute:A:A-2:A-3 sk:A fin:A evil maw belly:w hammer,brawl
Beamed Horned Lizard,35e0ff,ff9ae0,low:A dhorn:B rhino:B evil hsnout:A+1 spines:B tspike cracks,rush
Hologram Robot Crab,7a9cff,ff9ae0,crab:A glow:B grinz bolt,trot
Cyan Headsman,6ae8ff,ff9ae0,brute:A-1:k:k sk:1 exec:k+1 glow:B nomouth skullb axe,plod
Virtual Acorn Thug,4affe0,b0f0ff,thing:acorn:A:k:k evil under rag:B club,brawl
Projected Fire Drake,4ae8d0,b0f0ff,rex:A dwing:B dhorn:B-1 evil snout:A+1 fangs tdevil belly:B+2,swoop
Beamed Bone Snake,8ad0ff,b0f0ff,snake:A socket:B+2 fangs hood:B,lurk
Hologram Metal Golem,5fc8ff,b0f0ff,rock:A:A-1 glow:B grinz plates:A+2 bolt chimney,guard
Cyan Croc Guard,35e0ff,ffffff,rex:A spines:B helm:s evil jaws:A+1 tspike armor:s-2 spear,guard
Virtual Scorched Sun,7a9cff,ffffff,haunt:sunny:A glow:r maw fire:o,aura
Projected Spider Queen,6ae8ff,ffffff,spider:A eyes6 mand iron:y spines:B,bossleap,2.3
=heat|Heat camera
Thermal Toad Hexer,ffa83a,1f3f8a,critter:A hag eyebag:y lick wart rag:B skullst,hop
Red-Hot Clockwork Soldier,ffb02f,1f2f9a,kid:A:n:k sk:s+2 top:k evil:w grinz buttons:y sword,guard
Radiant Fire Salamander,ffc83a,2a1f6a,low:A fire:B glow:k spots:B spines:B lick crackb:y,shoot
Infrared Jailer,ffe04a,1f3f8a,stout:y:k:k sk:4 bald evil stache:u+2 chains key,walk
Glowing Jelly Block,ffd23f,4a1f8a,cubey:A evil grinz party,pull
Thermal Grave Hand,ffa83a,2f1f8a,haunt:hand:A glow:B maw chains,sticky
Red-Hot Storm Cloud,ffb02f,5a1f7a,storm:A evil maw,rain
Radiant Spore Puff,ffc83a,4a1f8a,mine:A:B glow:k frown shroomc:B,drift
Infrared Goat Fiend,ffe04a,2f1f8a,were:A ram:B-1 glow:y+3 hsnout:A+2 goatee:A+3 rag:r-2 scythe,cast
Glowing Cursed Gem,ffd23f,5a1f7a,haunt:gemy:A:k:k evil nomouth iron rag:k hex,beam
Thermal Burrow Worm,ffa83a,1f3f8a,worm:A dhorn:B-1 nomouth maw,lurk
Red-Hot Spy Captain,ffb02f,1f2f9a,coat:r:k:k sk:2 fedora shades:k stache:o scarf blaster,homing
Radiant Scarecrow,ffc83a,2a1f6a,tall:u-1:u:u sk:y+3 straw:y-2 evil sew grinz patch scythe,guard
Infrared Spike Puffer,ffe04a,1f3f8a,mine:A:B fins:B evil grinz,grow
Glowing Fox Trickster,ffd23f,1f2f9a,critter:A cat:A tuft:B bmask:B-2 snout:A+2 tbush:A+2 collar dagger,thief
Thermal Basilisk,ffa83a,2a1f6a,snake:A iron glow:r+2 fangs frill:B,ring
Red-Hot Steam Brute,ffb02f,5a1f7a,brute:A:A-2:k sk:A-1 chimney helm:A-2 glow:B maw core:B hammer,rush
Radiant Saboteur,ffc83a,4a1f8a,kid:A-1:k:k sk:k beanie:A-2 gas pack:u belt keg,bomb
Infrared Mean Pineapple,ffe04a,2f1f8a,thing:pine:A:k:k evil grinz spk mace,brawl
Glowing Lightning Sprite,ffd23f,5a1f7a,imp:A spikes:B glow:w grinz boltc:B batw:B hex:y,dive
Thermal Haunted Armour,ffa83a,4a1f8a,brute:A:A-1:A-2 sk:k knights:A glow:B nomouth armor:A+1 spk:A-1 sword,phase
Red-Hot Fire Spirit,ffb02f,2f1f8a,wisp:A evil maw dhorn:B,dive
Radiant Weasel Crook,ffc83a,2a1f6a,tall:n:u:k sk:A round:A fedora:k bmask hsnout:A+2 fangs tie dagger,shoot
Infrared Killer Kite,ffe04a,1f3f8a,haunt:kitey:A evil maw batw:B dhorn,dive
Glowing Kraken Lord,ffd23f,1f2f9a,octo:A eyes3 maw iron:y tents:A-1,bossfly,2.5
=pop|Pop art
Zappy Hyena Crook,f2c53a,a8703f,critter:A round:A mohawk:B spots:B evil snout:A+1 grinz tstub chains bone,trot
Bold Hacked Telly,3a3b46,7fc05a,haunt:telly:A:k:k evil grinz hammer,shy
Dotty Cockatrice,d8402f,ffd75a,bird:A comb:r dhorn:B evil hook:y dwing:B tspike,jump
Punchy Torch Goon,f08a2c,2f3038,kid:A:u:k sk:1 buns:y fringe:y evil grinz belt torch,hunt
Comic Ghost Slime,f2ecdc,5a9ae8,blob:A halo:B glow:B-1 maw batw:A-1,fly
Zappy Patchwork Brute,2fa89a,ffd75a,brute:u-1:n-1:k sk:A+1 short:k evil:w under sew sewb bolt:s chains hammer,brawl
Bold Cave Bat,353f48,f07ab8,bat:A elf:A glow:B fangs,swoop
Dotty Snap Flower,c84a88,3a3b46,snap:A glow:y+3,pop
Punchy Vulture Scout,3a3b46,d85a9a,bird:A collar:w bald:m-1 glow:y+3 hook:y-1 rag:A-2,circle
Comic Junk Bag,3a3b46,ffd75a,thing:bagy:A:k:k evil maw weeds bone,lurk
Zappy Fat Grub,f2ecdc,e0702a,pillar:A evil mand,plod
Bold Ice Raider,3f78d6,a8b4c4,kid:A:n:k sk:4 beard:w ushanka evil scarfm:B fringeb:w axe:c+3,chill
Dotty Skeleton,d8d4cc,d8402f,kid:A:A-1:A-2 sk:A socket:g+3 ribs bandana:B belt bone,back
Punchy Sea Serpent,5aa84a,e0702a,serp:A dhorn:B-1 evil snout:A+1 maw spines:B,wave
Comic Wolf Soldier,8f9db0,b8322f,kid:n:k:k sk:A cat:A helm:s-1 evil snout:A+2 fangs tbush:A armor:s-1 shield:B,shoot
Zappy Chimera,f08a2c,b8322f,quad:A mane:B ram:w-1 evil snout:A+2 maw dwing:B tsting hoof:k,beam
Bold Mad Phone,3a3b46,7fc05a,thing:phone:A:k:k evil maw dhorn blaster,boing
Dotty Sky Raider,8a5a34,b8322f,kid:A:u:k sk:2 lhair:u-3 goggles:u evil grinz jet belt blaster,beam
Punchy Blue Snapper,5ac8b4,f07ab8,snap:A shades horn:w,lob
Comic Vampire Bat,353f48,f2ecdc,bat:A:B-2 cat:A evil:r+3 fangs,dive
Zappy Skeleton Archer,9a9aa8,d8402f,tall:A:A-1:A-2 sk:A socket:g+3 ribs band quiver belt bowa,back
Bold Water Spirit,3f78d6,6ac8ee,wisp:A glow:n frown fins:B,rise
Dotty Two-Headed Ogre,5aa84a,b8322f,twin:A sk:A dhorn evil under loin club,plod
Punchy Cold Flake,8fdcff,3a4a80,thing:flake:A:n:k evil grinz hex:c,chill
Comic Snapper Mother,8e5cf7,ffd75a,snap:A evil crown,bossgun,2
=manga|Manga
Chibi Goblin,f4f4f0,f2b02f,hunch:k+2 sk:A elf:A evil under loin dagger,hunt
Inked Cranky Camera,2f2f3a,57c27a,thing:cam:A:k:k evil grinz hex:y,guard
Screentone Rhino Rammer,ffb0d0,e84f9a,bulk:A rhino cat:A evil hsnout:A+1 tthin plates:B scar,grind
Speedline Space Raider,c8c8d0,f2b02f,kid:A:A-2:k sk:g+2 space:A-1 glow:B nomouth core:B blaster,shoot
Panel Eye Slime,5a5a6a,7a4fd6,blob:A one:B lick ant,beam
Chibi Skeleton Knight,8a8a94,35a8e8,kid:k+2:A-1:k sk:A spikedh socket rag:B armor:s-3 sword,guard
Inked Crooked Crow,f4f4f0,c0302f,bird:A top glow:B beak:o bowtie,swoop
Screentone Thorn Walker,2f2f3a,7a4fd6,ent:A-1 spikes:B glow:B maw spines:B,thorn
Speedline Goblin Archer,ffb0d0,35a8e8,hunch:g-2 sk:A elf:A band evil under belt bowa,shoot
Panel Bad Hydrant,c8c8d0,c0302f,thing:hydrant:A:k:k evil maw wrench,shoot
Chibi Cave Leech,5a5a6a,f2b02f,slug:A maw drips:A-2 tents:A-1,lurk
Inked Cruel Cook,8a8a94,57c27a,stout:A:k:k sk:w chef evil stache:s+2 apron:B cleaver,lob
Screentone Bone Mage,f4f4f0,e84f9a,robe:B-2 sk:A iron socket collar:B hex:B,cast
Speedline Ink Squid,2f2f3a,f2b02f,octo:A fin:A-1 glow:B nomouth spots:B,lift
Panel Goblin Bomber,ffb0d0,57c27a,hunch:u sk:A elf:A pot glow:o+2 grinz belt keg,lob
Chibi Snapping Turtle,c8c8d0,e84f9a,tort:A evil hook:y-1 spines:w-1 weeds,roll
Inked Flying Saucer,5a5a6a,c0302f,haunt:saucer:A glow:B nomouth,cloud
Screentone Wild Fighter,8a8a94,7a4fd6,brute:A:u:u sk:w lhair boneh evil beard:k+1 paint:B spk axe,leap
Speedline Poison Shroom,f4f4f0,35a8e8,thing:shroom:A:B:k one grinz,walk
Panel Harpy,2f2f3a,c0302f,bird:A crestf:B evil maw tplume:B tiara,swoop
Chibi Zombie,ffb0d0,7a4fd6,coat:B:u-1:k sk:A+1 sl:A hu:A short:k+1 evil:w lick sew patch,hunt
Inked Wind Spirit,c8c8d0,35a8e8,wisp:A glow:B-2 maw horn:B,circle
Screentone Hobgoblin,5a5a6a,e84f9a,kid:k+1:u:k sk:A elf:A mohawk evil fangs spk spear,guard
Speedline Castle Crusher,8a8a94,f2b02f,thing:castle:A:A-2:k evil maw mace spk,plod
Panel Storm Lord,f4f4f0,57c27a,storm:A evil maw iron:y,bossfly,2.3
=noir|Noir
Midnight Orc,e8e8e4,2f8fc0,brute:k+1:u:k sk:A bandana evil under spk club,rush
Alley Rogue Rocket,4a4a52,f2c02f,haunt:rocket:A evil maw,zip
Shadowy Porcupine Pest,26272f,d8202f,critter:A spikes:B spines:B evil hsnout:A+2 fangs belly:A+3 tspike,ring
Backstreet Gate Guard,f0f0ec,d8202f,kid:A:n:k sk:w helm:s evil stache:u+2 armor:s spear,guard
Moonlit Slime,3a3a44,c0302f,blob:A one maw,walk
Midnight Zombie Miner,d8d8d4,57a84a,stout:u-1:n-1:k sk:A+1 hu:A lamp:y-1 evil:w maw belt hammer,plod
Alley Night Owl,e8e8e4,2f8fc0,bird:A tuft:A evil hook:y spk horn:A-1,swoop
Shadowy Wicked Gourd,4a4a52,f2c02f,haunt:gourd:A:k:k glow:r+2 grinz iron rag:B lantern,haunt
Backstreet Orc Captain,26272f,f2c02f,brute:n:k:k sk:A iron evil tusks rag:B sash sword,rush
Moonlit Wicked Cup,f0f0ec,d8202f,thing:cup:A:k:k evil grinz drips:g batw,thief
Midnight Kitchen Roach,3a3a44,c0302f,bug:A ant:A-2 evil mand chef,trot
Alley Rocket Goon,d8d8d4,57a84a,kid:A:k:k sk:w helm:B shades grinz jet:s numb blaster,dive
Shadowy Zombie Cook,e8e8e4,2f8fc0,kid:w-1:k+2:k sk:A+1 hu:A chef:w-1 evil:w maw sew sewb hammer:k+2,lob
Backstreet Sea Mine,4a4a52,2f8fc0,mine:A glow:B frown sailor:w,lift
Moonlit Troll,26272f,f2c02f,ogre:A sk:A elf:A curls:B evil maw moss bone,brawl
Midnight Skunk Stinker,f0f0ec,d8202f,critter:A cat:A tbush:B evil hsnout:A+2 grinz stripes:B belly:B,aura
Alley Bad Battery,3a3a44,c0302f,thing:battery:A:k:k evil grinz hex:y,hunt
Shadowy Biker Goon,d8d8d4,57a84a,brute:A-1:n:k sk:w beard:k+1 bandana:B shades vest:k+2 club,rush
Backstreet Grumpy Stump,e8e8e4,57a84a,thing:stump:A:A-2:A-3 glow:y+3 maw club,rush
Moonlit Angry Wasp,4a4a52,2f8fc0,sting:A ant:k glow:r+2 frown helm:s,zip
Midnight Mummy,26272f,f2c02f,tall:A:A-1:A-1 sk:A wraps wrapb glow:B nomouth collar:y claws:A,plod
Alley Shadow Spirit,f0f0ec,d8202f,wisp:A glow:B nomouth dhorn:A+1,stalk
Shadowy Bridge Troll,3a3a44,c0302f,ogre:A sk:A shroomc evil maw wart moss:g spear,plod
Backstreet Sour Milk,d8d8d4,c0302f,thing:carton:A:k:k eyebag lick drips:g+1 club,hunt
Moonlit Skull Lord,e8e8e4,57a84a,skul:A iron:y batw:B,bossswoop,2.4
=hose|Old cartoon
Vintage Ogre,8aa878,5a4038,ogre:A sk:A band evil maw loin mace,plod
Rubbery Junk Robot,8a6a4a,8f98a3,bot:A:s-2:k glow:B grinz patch club,split
Reel Fire Hound,d8b88a,e8dcc0,quad:A horn:B glow:B fire:o hsnout:A+1 fangs tbush:o spines:o hoof:A-3,rush
Jazzy Sand Raider,a87a6a,e8dcc0,coat:A:u:u sk:4 bhair:y goggles:u evil scarfm:B sash spear,hunt
Bouncy Spiky Slime,b5764a,7a4a2f,blob:A spines:B crest:B eyes3 maw,thorn
Vintage Ghoul,6a7a8a,c0392b,hunch:k+1 sk:A+2 elf:A weeds:k glow:y+3 maw chains bone,leap
Rubbery Giant Mosquito,e8dcc0,5a4038,sting:A ant:A-2 eyes6 lbeak:k goggles:k,zip
Reel Grumpy Tree,c9ccd2,8f98a3,ent:A glow:B frown,plod
Jazzy Cyclops,8aa878,8f98a3,ogre:A sk:A horn:w one under chains bone,plod
Bouncy Stale Loaf,8a6a4a,e8dcc0,thing:loaf:A:k:k evil under cleaver,plod
Vintage Armoured Snail,d8b88a,7a4a2f,snail:A evil frown spikedh,roll
Rubbery Swamp Raider,a87a6a,c0392b,kid:A:g-3:k sk:2 weeds evil beard:g-1 camo net,brawl
Reel Vampire,b5764a,5a4038,tall:A-1:k:k sk:w-1 short:k elf:w-1 evil:r+3 fangs batw:k bowtie hex:r,swoop
Jazzy Deep Raider,6a7a8a,5a4038,mer:s-2 sk:A+1 fins:B evil maw armor:s-2 trident,stalk
Bouncy Imp,e8dcc0,8f98a3,imp:A horn evil grinz tdevil dwing hex,swoop
Vintage Grim Wolf,c9ccd2,e8dcc0,quad:A tuft:A glow:B snout:A+2 fangs tbush:A spikes:A-2,hunt
Rubbery Evil Toaster,8aa878,7a4a2f,thing:toast:A:k:k evil maw trident:s,hop
Reel Wicked Queen,8a6a4a,c0392b,dress:A:k:k sk:3 lhair:k iron evil lips cape:B ruff hex:B,beam
Jazzy Cactus Crook,d8b88a,c0392b,thing:cactus:A:g-3:u bandana:r evil stache:k club,thorn
Bouncy Dart Fly,a87a6a,5a4038,sting:A evil mand,zip
Vintage Wailing Ghost,b5764a,8f98a3,ghost:A-1 lhair:A+1 socket maw chains,haunt
Rubbery Poison Spirit,6a7a8a,e8dcc0,wisp:A socket:B maw brain:A-1,float
Reel Gremlin,e8dcc0,7a4a2f,imp:A elf eyes3 lick tthin crest keg,thief
Jazzy Mouldy Cheese,c9ccd2,7a4a2f,thing:cheese:A:k:k evil grinz drips:g spear,trot
Bouncy Crab Warlord,8aa878,c0392b,crab:A evil maw iron:y,bossleap,2.4
=kawaii|Kawaii sticker
Blushing Boggart,9a9aa8,f08a2c,imp:A mohawk horn glow:y+3 maw loin:B claws,shy
Pastel Spy Drone,353f48,8fdcff,drone:A ant:s,beam
Snuggly Razorback,353f48,f08a2c,bulk:A cat:A mohawk:B spines:B evil pignose:m-2 tusks tcurl,rush
Cutie Cruel Prince,8e5cf7,ffd75a,kid:A:w:k sk:1 bhair:y crown evil frown cape:B sash sword,guard
Sugar Royal Slime,c84a88,d8402f,blob:A tiara evil maw rag:B,split
Blushing Mean Ghost,6a3f9a,d8402f,ghost:A iron glow:B grinz bowtie hex,haunt
Pastel Dust Moth,d8d4cc,8e5cf7,bug:A flyw:B ant:A-2 glow:B mand,fly
Snuggly Rotten Onion,d8d4cc,3a3b46,thing:onion:A:k:k evil lick,hunt
Cutie Kobold,d8803a,8f9db0,hunch:r-2 sk:A crest evil hsnout:A+1 tdevil vest pickx,trot
Sugar Bad Burger,f08a2c,b8322f,thing:burger:A:k:k evil maw dhorn trident:s,bound
Blushing Acid Slug,5aa84a,7a4ab8,slug:A ant:A-1 glow:B spit maw spines:B,lob
Pastel Evil Puppet,8a5a34,b8322f,kid:A:B:r sk:u+4 curls:r evil:w grinz sewb chains dagger,ape
Snuggly Wraith,46588f,5aa84a,ghost:A-1 exec:A-2 glow:w nomouth rag:A-3 hex:B,haunt
Cutie Drowned Sailor,2fa89a,3a4a80,kid:n:n-1:k sk:A+2 hu:A sailor:w-1 evil:w beard:g-1 lines:b-2 cane:s,hunt
Sugar Minotaur,353f48,8f9db0,were:A fhorn:w glow:r+2 hsnout:A+2 ring tthin loin hammer,rush
Blushing Angry Bull,b88a58,f2ecdc,bulk:A fhorn:w glow:B hsnout:A+2 ring tthin hoof:k,rush
Pastel Gun Turret,9ac84f,d8402f,gun:A one grinz bolt,homing
Snuggly Bandit,b88a58,d8402f,coat:A:u:k sk:4 bhair:o bowler:k bmask evil pouch dagger,walk
Cutie Turnip Terror,6a3f9a,d8402f,thing:root:A:A-2:A-3 glow:r+2 grinz trident:s,jump
Sugar Flying Eye,c0384a,5aa84a,orb:A dwing:A-2 horn:A-2,stalk
Blushing Ghost Pirate,5ac8b4,d8402f,ghost:A bandana:B socket grinz sash cane:s,float
Pastel Little Meteor,3a3b46,e0702a,mine:A:A-1 glow:B maw fire:B,rain
Snuggly Snow Beast,6ab0f0,2fa89a,ogre:A sk:A curls:A-1 evil maw moss:w chains claws:B,chill
Cutie Cursed Doll,f07ab8,2f3038,dress:A:w:k sk:w-1 pigt:k fringe:k+1 evil:w grinz sewb dagger,back
Sugar Swamp Titan,5aa84a,ffd75a,ooze:A weeds glow:B maw moss mouthb,bosswalk,2.3
=graffiti|Graffiti
Backwall Werewolf,8a5a34,e4dcc8,were:A tuft:A glow:y snout:A+2 fangs tbush:A scarf claws,hunt
Aerosol Battle Tank,8f9db0,ffd75a,tank:A evil frown helm:A-1,gun
Sprayed Sewer Rat,8a5a34,7fc05a,quad:A big:A glow:r+2 hsnout:A+1 fangs whisk tthin:m-1 scar,crawl
Drippy Highway Robber,3a3b46,ffd75a,tall:A:k:k sk:2 pirate bmask rag:B belt sword,shoot
Tagged Helmet Slime,f08a2c,b8322f,blob:A spikedh glow:k under,plod
Backwall Grim Reaper,2f3f6a,6ac8ee,robe:A-3 sk:w-1 hood:A-2 socket:B+2 rag:A-3 chains scythe:B+2,cast
Aerosol Floating Eye,2fa89a,5a9ae8,orb:A,lift
Sprayed Mean Melon,f07ab8,2f3038,thing:melon:A:g-2:k one maw club,roll
Drippy Gargoyle,3f78d6,e0702a,were:A horn:A+3 evil fangs dwing:A-2 tdevil collar spear,guard
Tagged Smashed Bottle,7fc05a,e8b02f,haunt:bottle:A:k:k evil maw pirate,bounce
Backwall Shield Bug,3fc0a8,e8b02f,bug:A ant:k evil frown helm:s spines:B,thorn
Aerosol Pirate Raider,2f3f6a,b8322f,stout:A:k:k sk:3 lhair:y pirate eyepatch grinz sash axe,brawl
Sprayed Bone King,f2ecdc,b8322f,coat:B-2:k:k sk:A crown socket:B+3 cape:B-1 collar:y hex:B,beam
Drippy Fish Soldier,e0702a,e5533c,rex:A:A-1:A-2 sk:A fins:B fin:B evil maw plates:s spear,jump
Tagged Fire Fiend,f08a2c,e0702a,were:A fhorn:k+2 fire:o glow:y+4 maw dwing:k+2 crackb:y mace,beam
Backwall Bad Badger,3a3b46,b8322f,bulk:A round:A stripes:w evil snout:A+2 fangs tstub vest:B claws,brawl
Aerosol Strider Mech,3f78d6,b8322f,mech:A eyes3:B grinz ant:s,lob
Sprayed Smuggler,2f3f6a,e0702a,stout:A:u:k sk:1 bucket evil stache:o-2 sack belt bag,walk
Drippy Poison Pear,f2c53a,2f3038,thing:pear:A:k:k evil maw fedora:k potion,cast
Tagged Sky Ray,8e5cf7,e4dcc8,ray:A glow:B frown horn:B,zip
Backwall Banshee,f2ecdc,7a4ab8,dress:A:k:A sk:A+2 weeds:B glow:w maw rag:A-2 fringeb claws,beam
Aerosol Rock Golem,8a5a34,ffd75a,rock:A:A-1 glow:B maw,plod
Sprayed Tusk Brute,8f9db0,7fc05a,brute:u:A-1:A-3 sk:A round:A evil tusks pignose:A+2 plates cleaver,rush
Drippy Biting Chest,d8402f,a8b4c4,thing:chest:A:k:k evil maw dhorn,lurk
Tagged War Tank,7fc05a,e5533c,tank:A glow:B grinz helm:A-1,bossgun,2.1
=stencil|Street stencil
Undercover Bog Lurker,3a3a42,35a84a,ooze:A weeds evil maw moss:g-2 tents:g-3,sticky
Cutout Saw Wheel,4a4a52,8e5cf7,sawb:A glow:B maw,grind
Kerbside Cave Bear,5a5a62,f2b02f,were:A round:A evil snout:A+2 maw boneh tstub spines:A-2,plod
Brickwall Burglar,2a2a30,ff8a2f,tall:A:k:k sk:w night bmask grinz lines:w lantern,trot
Sprayline Ooze Man,3a3a42,35c3e8,ooze:A dhorn:A+2 eyes3 grinz skullb,sticky
Undercover Flying Skull,4a4a52,35a84a,skul:A dhorn,haunt
Cutout Bad Pixie,5a5a62,8e5cf7,imp:A flyw:B spiky:B elf:A evil grinz hex:B,circle
Kerbside Corn Creep,2a2a30,f2b02f,thing:corn:A:g-2:g-3 evil maw cap:B scythe,hunt
Brickwall Mud Lump,3a3a42,ff8a2f,ooze:A drips:A-2 one maw moss,split
Sprayline Cursed Book,4a4a52,35c3e8,haunt:booky:A:k:k evil lick,haunt
Undercover Web Spinner,5a5a62,e0302f,spider:A eyes6:y fangs crest:B,hop
Cutout Poacher,2a2a30,ff5fa0,stout:A:u:k sk:w braid:u bucket evil beard:u quiver bowa,guard
Kerbside Skull Bat,3a3a42,f2b02f,skul:A dwing:B cat:B,swoop
Brickwall Piranha,4a4a52,ff8a2f,fish:A glow:B maw,fly
Sprayline Lizard Raider,5a5a62,35c3e8,rex:A spines:B band evil snout:A+1 fangs tspike armor:s-2 sword,hunt
Undercover Night Panther,2a2a30,e0302f,quad:A cat:A glow:B fangs whisk:s tthin:A stripes:B,leap
Cutout Sky Mine,3a3a42,ff5fa0,mine:A one:B nomouth,lift
Kerbside Dark Knight,4a4a52,35a84a,kid:A:A-1:k sk:A-2 helm:A-1 glow nomouth rag:B armor:A+1 spk:A spear,brawl
Brickwall Acorn Thug,5a5a62,8e5cf7,thing:acorn:A:k:k bmask grinz chains hammer,jump
Sprayline Fire Drake,2a2a30,35c3e8,rex:A dwing:B crest:B evil snout:A+1 fangs tspike belly:B+2,swoop
Undercover Bone Hound,3a3a42,e0302f,quad:A cat:A socket snout:A+1 ribs tthin:A spikes:A,leap
Cutout Lava Golem,4a4a52,ff5fa0,rock:A:A-1 evil maw crackb:B core:B fire:B,lob
Kerbside Rat Crook,5a5a62,35a84a,critter:A big:A fedora:k bmask hsnout:A+1 tthin:m scarf sack,trot
Brickwall Cursed Candle,2a2a30,8e5cf7,haunt:candle:A:k:k glow:k maw horn:k,aura
Sprayline Night Duke,3a3a42,f2b02f,coat:A-1:k:k sk:w-1 pomp:k elf:w-1 evil:r+3 fangs cape:B-1 medal sword,bossleap,2.2
=tattoo|Tattoo flash
Inkneedle Boar Warrior,4a4654,f6dc7a,brute:A:A-1:k sk:A cat:A hmane:B evil pignose:m-2 tusks spk mace,bull
Flash Guard Robot,2f5fb0,f6dc7a,bot:A:A-2:k visor:B grinz helm:s core:B blaster,guard
Parlour Mean Goose,76869a,c0384a,wade:A evil bill:o collar,pace
Bold-Line Spiked Knight,4a4654,d8803a,stout:A-1:k:k sk:A spikedh:A glow:B nomouth spk:A-1 armor:A hammer,thorn
Sleeve Tar Blob,4a4654,f6dc7a,ooze:A eyes6:B grinz,sticky
Inkneedle Bone Snake,f8f4ea,c0384a,snake:A socket:B+2 fangs crest:A-1,lurk
Flash Storm Cloud,27345a,e8b02f,storm:A glow:B frown iron:y,rain
Parlour Spore Puff,3f8a4f,d8803a,mine:A:B evil lick leaf,drift
Bold-Line Crow Crook,27345a,f6dc7a,bird:A fedora bmask beak:B scarf,thief
Sleeve Evil Clock,4a4654,7ad4e0,haunt:clocky:A:k:k glow:B maw iron hammer,phase
Inkneedle Scorpion,4a4654,f6dc7a,scorp:A glow:B frown spikes:B,thorn
Flash Night Archer,4a4654,6a3f9a,kid:A:k:k sk:4 bhair:u+2 hood:A-1 glow:B scarfm:B quiver belt bowa,shoot
Parlour Grave Hand,76869a,6a3f9a,haunt:hand:A one grinz moss,sticky
Bold-Line Mean Shark,2f5fb0,c0384a,fish:A fin:A scar maw,zip
Sleeve Shark Bruiser,2f5fb0,d8d4cc,brute:A:A-2:A-3 sk:A fin:A evil maw chains mace,brawl
Inkneedle Spitting Cobra,6f4a30,353f48,snake:A hood:A-1 glow:r+2 fangs spit stripes:B,lob
Flash Rust Bot,ff9a3f,f6dc7a,bot:A:s-2:k one:B maw bolt core:B wrench,back
Parlour Hired Sword,76869a,f6dc7a,brute:A:u:k sk:2 helm:s-1 evil grinz belt axe,hunt
Bold-Line Mean Pineapple,ff9a3f,353f48,thing:pine:A:k:k shades maw chains keg,ring
Sleeve Lightning Sprite,b8ecff,f6dc7a,imp:A spiky:B evil grinz boltc:B batw:B hex:B,dive
Inkneedle Scarecrow,6f4a30,9ac84f,kid:u-1:u:u sk:y+3 straw:u evil sew grinz overall trident:s,guard
Flash Ice Golem,2f5fb0,46588f,rock:A:A-1 evil maw shards:A+3 iron:c,chill
Parlour Croc Guard,2f8f94,9a9aa8,rex:A spines:B spikedh evil jaws:A+1 tspike skullb trident,guard
Bold-Line Bad Dice,e5533c,f6dc7a,thing:die:A:k:k glow:B maw dhorn mace,roll
Sleeve Serpent Queen,9ac84f,f2c53a,naga:A:A sk:A+2 snakes:B-1 crown evil fangs medal trident,bosswalk,2.2
=sketch|Pencil sketch
Scribbled Toad Hexer,b88a58,f07ab8,critter:A wiz:k+1 eyebag:y lick wart rag:B staff,hop
Shaded Spring Bot,f6dc7a,f08a2c,spring:A evil frown ant:s blaster,jump
Smudged Rattler,b88a58,d8402f,snake:A crest:B evil fangs stripes:B,back
Penciled Henchman,353f48,f08a2c,stout:A:k:k sk:3 beanie shades:k frown bowtie wrench,shoot
Doodled Acid Blob,f6dc7a,3a3b46,ooze:A drips:A-2 eyes3 spit maw,split
Scribbled Haunted Armour,353f48,d8402f,brute:A:A-1:A-2 sk:k helm:A glow:B nomouth armor:A+1 rag:B spear,phase
Shaded Cave Bat,27345a,ff9ac8,bat:A big:A evil fangs,fly
Smudged Snap Flower,ff9a3f,46588f,snap:A one leaf,pop
Penciled Goat Fiend,b88a58,f2c53a,were:A dhorn evil hsnout:A+2 goatee:A+3 rag:r-2 torch,jump
Doodled Angry Anvil,353f48,f08a2c,thing:anvil:A:k:k glow:B grinz horn:w,slam
Scribbled Horn Beetle,b88a58,8f9db0,bug:A rhino:B glow:B mand ant:k stripes:B,rush
Shaded Big Bruiser,9ac84f,f2c53a,brute:A:n:k sk:1 mohawk evil grinz chains mace,rush
Smudged Patchwork Brute,9ac84f,d8402f,ogre:u-1:n-1:k sk:A+1 bald:A evil:w under sew sewb scar chains bone,plod
Penciled Angler,6a3f9a,8fdcff,fish:A lure glow:w maw spines:B,stalk
Doodled Fox Trickster,d8d4cc,8e5cf7,critter:A cat:A party bmask:B-2 snout:A+2 tbush:A+2 scarf wand,ape
Scribbled Swamp Croc,5ac8b4,f08a2c,low:A spines:B glow:B jaws:A+1 crest:B,rush
Shaded Laser Bot,353f48,5aa84a,bot:A:A-1:k sk:A-1 phones visor:B nomouth armor:A+1 hex:B,homing
Smudged Masked Ninja,46588f,f2c53a,tall:A:A-1:k sk:2 exec:A-1 glow:w nomouth belt dagger,cast
Penciled Blue Snapper,b8ecff,ff9ac8,snap:A eyes3,pop
Doodled Vampire Bat,a86fe0,f8f4ea,bat:A:B-2 elf:A evil:r+3 fangs bowtie,dive
Scribbled Skeleton,f8f4ea,e5533c,tall:A:A-1:A-2 sk:A socket:g+3 ribs bandana:B rag:B spear,back
Shaded Crystal Golem,c84a88,8fdcff,rock:A:A-1 one:B grinz shards:B core:B,ring
Smudged Weasel Crook,d8803a,d8402f,tall:n:u:k sk:A round:A bowler bmask hsnout:A+2 fangs vest blaster,shoot
Penciled Haunted Teapot,d8d4cc,8e5cf7,haunt:teapot:A:k:k glow:B grinz hag,haunt
Doodled Furnace Golem,3a3b46,e0702a,rock:A:A-1 glow:B maw core:B chimney iron,bosswalk,2.1
=crayon|Crayon
Colored Hyena Crook,f08a2c,2f3038,critter:A round:A mohawk:B spots:B evil snout:A+1 grinz tstub vest:r-1 bone,trot
Fridge-Door Saw Bot,f2c53a,6ac8ee,mech:A:s-3:k glow:B grinz chimney hard:y gearc sawh,rush
Wobbly Razor Raptor,5aa84a,2f3038,rex:A mohawk:B evil snout:A+1 maw tspike stripes:B spines:B claws,leap
Waxy Warlock,2f3f6a,e0702a,coat:A sk:2 goatee:u-3 horn:B glow:B medal staff,cast
Scrawled Jelly Block,5aa84a,2f3038,cubey:A one maw,plod
Colored Skeleton Archer,d8d4cc,c0384a,tall:A:A-1:A-2 sk:A socket:g+3 ribs feather quiver sash bowa,back
Fridge-Door Crooked Crow,9a9aa8,c0384a,bird:A crestf:A-1 glow:B beak:o collar,bomb
Wobbly Thorn Walker,5ac8b4,c84a88,ent:A-1 spikes:B evil grinz spines:B,ring
Waxy Vulture Scout,8a5a34,e4dcc8,bird:A collar:w goggles:u glow:y+3 hook:y-1 sash,circle
Scrawled Spiteful Jar,5aa84a,b8322f,thing:jar:A:k:k eyes6 lick weeds,split
Colored Soldier Ant,3a3b46,ffd75a,kid:A:A-2:k sk:A ant:A-1 evil mand belt shield:B,hunt
Fridge-Door Swamp Witch,3a3b46,e0702a,robe:A:k:k sk:3 lhair:o hag evil fangs wart rag:B hex:B,swoop
Wobbly Skeleton Knight,d8d4cc,6a3f9a,brute:s-2:A-1:k sk:A knights:s-3 socket rag:B spk mace,back
Waxy Sting Jelly,8fdcff,ffd75a,jelf:A glow:B-1 maw,lift
Scrawled Wolf Soldier,2f3f6a,ffd75a,kid:n:k:k sk:A cat:A beret evil snout:A+2 fangs tbush:A belt spear,guard
Colored Horned Lizard,f08a2c,e4dcc8,low:A fhorn:B rhino:B evil hsnout:A+1 spines:B tspike cracks,rush
Fridge-Door Robot Hound,3a3b46,6ac8ee,quad:A ant:s visor:B snout:A+2 grinz tthin:s-2 plates:A-2 hoof:k,leap
Wobbly Grave Caller,8e5cf7,6ac8ee,robe:A-1 sk:w-1 boneh socket rag:A-3 ribs lantern:g+3,cast
Waxy Poison Shroom,353f48,f07ab8,thing:shroom:A:B:k eyes3 fangs,walk
Scrawled Harpy,5ac8b4,d8803a,bird:A spiky:B evil grinz tplume:B,circle
Colored Bone Mage,d8d4cc,3f78d6,robe:B-2 sk:A hood:B-3 socket skullb skullst,beam
Fridge-Door Moss Golem,8a5a34,d85a9a,rock:A-1:A-2 sk:A hd:A glow:B frown moss:g leaf,brawl
Wobbly Two-Headed Ogre,f08a2c,2f3038,twin:A sk:A horn evil under skullb axe,plod
Waxy Haunted House,8f9db0,e0702a,thing:house:A:k:k evil grinz batw:k,plod
Scrawled Tree Titan,a8703f,3f8a4f,ent:A glow:y+3 maw iron:y moss,bosswalk,2.1
=chalk|Chalkboard
Chalky Goblin,9fcd96,e89086,hunch:r-1 sk:A elf:A glow:y+3 grinz belt torch,trot
Pavement Robot Spider,86878c,90bb99,spider:A eyes6:B nomouth,shoot
Dusty Fire Salamander,edac83,96949c,low:A fire:B glow:k spots:B spines:B maw crackb:y,shoot
Playground Hooded Stranger,cdd4dd,f09b8e,coat:A-2:k:k sk:k exec:A-1 glow:B nomouth sash dagger,lurk
Blackboard Ghost Slime,a9dff5,f09b8e,blob:A veil eyes6:B maw batw:A-1,shy
Chalky Zombie,9fcd96,90b1e7,stout:u:u-1:k sk:A+1 sl:A hu:A short:k+1 eyebag:w under sew sewb,hunt
Pavement Night Owl,8d8d94,f6bb85,bird:A tuft:A evil hook:y collar,stalk
Dusty Wicked Gourd,f7f4eb,bda0fa,haunt:gourd:A:k:k glow:y+3 grinz hag rag:B scythe,haunt
Playground Goblin Archer,9fcd96,f7dd8d,hunch:k+2 sk:A elf:A bandana evil under sash bowa,shoot
Blackboard Cursed Bell,edac83,f09b8e,thing:bell:A:k:k glow:r+2 grinz iron rag:B,bounce
Chalky Mantis,90dacd,96949c,mant:A ant:A-1 evil mand crest:B,stalk
Pavement Mad Inventor,cdd4dd,f09b8e,kid:A:n:k sk:2 afro:s+3 spiky:u+2 one grinz apron:u keg,shoot
Dusty Zombie Miner,9fcd96,f7dd8d,kid:B-2:n-1:k sk:A+1 hu:A lamp:y-1 evil:w under sewb lantern,hunt
Playground Kraken Spawn,d68886,ffc4df,octo:A eyes3 mand crest:B,float
Blackboard Goblin Bomber,9fcd96,f6bb85,hunch:p-2 sk:A elf:A spikedh glow:o+2 grinz belt keg,lob
Chalky Basilisk,90dacd,f09b8e,low:A crest:B eyes3:r+2 fangs frill:B,ring
Pavement Robot Crab,edac83,f2d186,crab:A eyes3:B nomouth hard:B,lob
Dusty Bad Clown,e89fc4,86a2d1,stout:A:B:r sk:w afro:g evil clown grinz collar mace,ape
Playground Grumpy Stump,bb9f89,f6bb85,thing:stump:A:A-2:A-3 one under,plod
Blackboard Angry Wasp,e89086,f2ecdc,sting:A ant:k evil grinz,dive
Chalky Zombie Cook,9fcd96,f7f4eb,stout:w-1:k+2:k sk:A+1 hu:A chef:w-1 evil:w lick sew apron:B cleaver,hunt
Pavement Sand Golem,cdac90,f09b8e,ooze:A:A-1 evil frown crest:A-2 core:B,split
Dusty Hobgoblin,9fcd96,bb9f89,kid:n-1:u:k sk:A elf:A iron evil under loin sword,walk
Playground Boot Stomper,cdac90,f2d186,thing:boot:A:k:k glow:B maw helm:s chains,jump
Blackboard Werewolf Chief,96949c,da8c96,were:A cat:A glow:B snout:A+2 fangs tbush:A cape:B spk iron claws,bossleap,2.2
=water|Watercolour
Soft Orc,90dacd,cdac90,brute:r-2:u:k sk:A mohawk evil under armor:s-3 hammer,brawl
Misty Clockwork Soldier,86a2d1,e8e6e1,tall:A:n:k sk:s+2 helm:B evil:w under buttons:y spear,ape
Dewy Cockatrice,90bb99,9fdfd4,bird:A comb:r elf:B evil hook:y dwing:B tspike,jump
Washy Plague Doctor,ab9687,da8c96,robe:A-1:k:k sk:k hood:k plague rag:A-3 medal potion:g,walk
Puddled Eye Slime,90bb99,9fdfd4,blob:A eyes6:B maw lure,ring
Soft Mummy,efebdf,f09b8e,brute:A:A-1:A-1 sk:A wraps wrapb glow:B nomouth medal:y bone,hunt
Misty Giant Mosquito,b5da9f,b296d6,sting:A ant:A-2 eyes6 lbeak:k,stalk
Dewy Grumpy Tree,cdd4dd,ffc4df,ent:A glow:y+3 maw antler,shoot
Washy Orc Captain,cdac90,ffe89f,brute:k+1:k:k sk:A spikedh evil tusks rag:B armor:k+2 axe,rush
Puddled Barrel Brute,ffc490,8a9095,thing:barrel:A:k:k glow:y+3 grinz hard:B club,roll
Soft Cave Centipede,ab9687,8a9095,pillar:A ant:B glow:y mand,trot
Misty Headsman,f09b8e,c4c4cd,brute:A-1:k:k sk:2 exec:B-2 glow:B nomouth chains cleaver,plod
Dewy Ghoul,b5da9f,cdac90,hunch:n-1 sk:A+2 elf:A curls:k glow:y+3 fangs ribs claws,leap
Washy Claw Crab,ffc490,faebb2,crab:A eyes3 grinz crest:B,trot
Puddled Troll,b5da9f,e89fc4,ogre:A sk:A elf:A mohawk evil under chains hammer,brawl
Soft Chimera,f2d186,c4df99,quad:A mane:B dhorn evil snout:A+2 maw batw:B tdevil hoof:k,beam
Misty Steam Brute,b0b9c4,faebb2,rock:A:A-2:k sk:A-1 chimney hard:B glow:B maw dial wrench,brawl
Dewy Jailer,ab9687,c4c4cd,brute:A:k:k sk:2 cap:A-2 evil beard:o-2 belt lantern,guard
Washy Cactus Crook,b5da9f,f2d186,thing:cactus:A:g-3:u straw evil frown dagger,thorn
Puddled Dart Fly,b5da9f,ffe89f,sting:A evil frown,wave
Soft Vampire,b296d6,ffe89f,kid:A-1:k:k sk:w-1 pomp:k elf:w-1 evil:r+3 fangs cape:B-1 ruff cane,swoop
Misty Metal Golem,96949c,e8b58d,rock:A:A-1 visor:B nomouth plates:A+2 spikedh chimney,guard
Dewy Bridge Troll,cdac90,f2ecdc,ogre:A sk:A weeds:g-1 evil maw wart loin:u lantern,plod
Washy Grim Moon,b0b9c4,949ebe,haunt:moon:A evil grinz iron batw:k,circle
Puddled Wizard Tyrant,a990c4,f7dd8d,robe:A sk:3 lbeard:s+4 wiz:A-1 glow:B cape:B spk hex:B,bosswalk,2.3
=oil|Oil paint
Painterly Ogre,9774b3,b45e4f,ogre:A sk:A bun:k evil fangs skullb bone,rush
Impasto Hacked Telly,a18566,c681a3,haunt:telly:A:k:k glow:B maw bolt mace,beam
Gallery Rhino Rammer,7a9fc2,c48851,bulk:A rhino cat:A evil hsnout:A+1 tthin spk helm:s-1,grind
Brushed Spy Captain,4f5674,ded9ce,tall:A:k:k sk:3 shades:k goatee:u-3 tie mic,homing
Canvas Slime,d79bb3,e4e0d8,blob:A eyes3 lick leaf,split
Painterly Wailing Ghost,415b87,9774b3,ghost:A-1 veil socket maw chains,haunt
Impasto Dust Moth,777e87,9774b3,bug:A flyw:B ant:A-2 evil frown,wave
Gallery Rotten Onion,507a56,4c474d,haunt:onion:A:k:k glow:r+2 maw weeds,aura
Brushed Cyclops,d39761,b45e4f,ogre:A sk:A curls:B one fangs loin hammer,lob
Canvas Scorched Sun,974750,3f3d41,haunt:sunny:A evil grinz dhorn:k,aura
Painterly Flea Jumper,3c3f43,d2b564,bug:A crest:B glow:B mand ant,jump
Impasto Saboteur,98b16a,d2b564,tall:A-1:k:k sk:k hard:B gas pack:u pouch blaster,bomb
Gallery Mean Ghost,d79bb3,b45e4f,ghost:A fire:B evil lick collar lantern,haunt
Brushed Shock Eel,98b16a,9ac4d7,serp:A crest:B glow:B fangs,zip
Canvas Imp,d39761,4c474d,imp:A fhorn glow:y+3 grinz tdevil batw torch,fly
Painterly Snapping Turtle,a18566,c48851,tort:A scar maw moss spikedh,roll
Impasto Mad Phone,7a9fc2,a74e43,thing:phone:A:k:k glow:B grinz phones dagger,hunt
Gallery Torch Goon,a18566,c48851,stout:A:u:k sk:4 hood evil beard:s+2 vest torch,walk
Brushed Turnip Terror,d79bb3,b45e4f,thing:root:A:A-2:A-3 eyes3 maw iron spear,jump
Canvas Flying Eye,507a56,974750,orb:A flyw dhorn:w,stalk
Painterly Wraith,9774b3,974750,ghost:A-1 hood:A-3 glow:w nomouth rag:A-3 scythe,haunt
Impasto Fire Spirit,b48055,ded9ce,wisp:A glow:k grinz iron,haunt
Gallery Gremlin,415b87,9774b3,imp:A tuft evil fangs tthin mohawk dagger,jump
Brushed Cursed Gem,974750,d2b564,thing:gemy:A:k:k one grinz dhorn,pull
Canvas Dragon King,98b16a,c48851,drake:A crown glow:B jaws:A+1 spines:B,bossswoop,1.9
=points|Pointillist
Dabbed Boggart,3c3f43,b48055,imp:A weeds horn glow:y+3 maw rag:B club,lurk
Stippled Cranky Camera,8c929c,7db2c5,thing:cam:A:k:k glow:B frown fedora,shoot
Freckled Porcupine Pest,3f3d41,dec57c,quad:A spikes:B spines:B evil hsnout:A+2 fangs belly:A+3,ring
Spotted Ice Raider,9ac4d7,434a67,brute:A:n:k sk:2 hood:w evil scarfm:B belt spear,chill
Speckled Spiky Slime,98b16a,daca8f,blob:A spines:B crest:B glow:k fangs,hop
Dabbed Ghost Pirate,939197,974750,ghost:A pirate:k eyepatch maw chains sword,float
Stippled Floating Eye,daca8f,8264ba,orb:A crest:B,lift
Freckled Mean Melon,daca8f,3c3f43,thing:melon:A:g-2:k evil maw bandana:B,bounce
Spotted Kobold,a18566,939197,hunch:k+2 sk:A horn:B evil hsnout:A+1 tdevil belt torch,shoot
Speckled Killer Kite,d2b564,6b8db8,haunt:kitey:A glow:B grinz flyw,dive
Dabbed Burrow Worm,c48851,90413e,worm:A eyes3 maw,pop
Stippled Sky Raider,8c929c,5ea696,coat:A:u:k sk:3 bhair:u+2 goggles:u evil scarfm jet:B vest sword,bomb
Freckled Grim Reaper,a18566,67925b,robe:A-1 sk:w-1 hood:A-2 socket:B+2 rag:A-3 collar:B scythe,cast
Spotted Spike Puffer,4e9187,d1cabd,mine:A:B fins:B glow:k frown pirate,grow
Speckled Minotaur,974750,939197,were:A dhorn glow:r+2 hsnout:A+2 ring tthin spk mace,rush
Dabbed Skunk Stinker,394057,85a86c,critter:A cat:A tbush:B evil hsnout:A+2 grinz stripes:B belly:B vest:r,aura
Stippled Flying Saucer,8264ba,90413e,haunt:saucer:A eyes3 grinz iron,beam
Freckled Space Raider,8264ba,85a86c,brute:A:A-2:k sk:p+2 phones eyes3 nomouth zip blaster,beam
Spotted Poison Pear,624779,3c3f43,thing:pear:A:k:k eyes3 lick dagger,lob
Speckled Sky Ray,71aea1,d2b564,ray:A eyes3 grinz crest:B,zip
Dabbed Bone King,c8c3bd,67925b,robe:B-2:k:k sk:A iron:y socket:B+3 cape:B-1 ribs sword,cast
Stippled Water Spirit,9ac4d7,d1cabd,wisp:A evil maw drips:B,haunt
Freckled Snow Beast,939197,71aea1,ogre:A sk:A dhorn:B-2 evil maw moss:w loin:B bone,chill
Spotted Junk Bag,67925b,90413e,haunt:bagy:A:k:k glow:y+3 grinz broom,aura
Speckled Ogre Chief,c48851,dec57c,ogre:A sk:A boneh evil under spk skullb rag:B axe,bossrush,2.1
=inkwash|Ink wash
Scroll Werewolf,4a4a50,c0302a,were:A cat:A glow:y snout:A+2 fangs tbush:A scar claws,leap
Inky Rogue Rocket,d8d4c8,c0302a,haunt:rocket:A glow:B grinz bolt,rise
Bamboo Fire Hound,8a8a8a,c0302a,quad:A horn:B glow:B fire:o hsnout:A+1 fangs tbush:o spines:o hoof:A-3 scar,rush
Brushstroke Cruel Cook,6a6e68,c0302a,kid:A:k:k sk:w chef bhair:k+1 fringe:k+1 evil grinz apron:w hammer:k+2,lob
Rice-Paper Royal Slime,e4e0d4,c0302a,blob:A crown evil stache:k rag:B,bound
Scroll Banshee,b8b4a8,c0302a,dress:A:k:A sk:A+2 lhair:B glow:w maw veil:A tutu:A-1 hex:B,haunt
Inky Bad Pixie,4a4a50,c0302a,imp:A batw lhair:B elf:A evil grinz tutu:B dagger,circle
Bamboo Corn Creep,d8d4c8,c0302a,thing:corn:A:g-2:g-3 shades grinz crest:B spear,back
Brushstroke Gargoyle,8a8a8a,c0302a,were:A cat:A evil fangs dwing:A-2 tdevil cracks claws,swoop
Rice-Paper Cold Flake,6a6e68,c0302a,thing:flake:A:n:k glow:B frown dhorn:B,chill
Scroll Fat Grub,e4e0d4,c0302a,pillar:A one maw drips:A-2,grow
Inky Wild Fighter,b8b4a8,c0302a,kid:A:u:u sk:w spiky viking evil beard:y scar loin club,leap
Bamboo Flying Skull,4a4a50,c0302a,skul:A iron,haunt
Brushstroke Sea Serpent,d8d4c8,c0302a,serp:A fins:B glow:B snout:A+1 maw spines:B,wave
Rice-Paper Fire Fiend,8a8a8a,c0302a,were:A dhorn:k+1 fire:o glow:y+4 maw tdevil crackb:y hex:o,haunt
Scroll Grim Wolf,6a6e68,c0302a,quad:A cat:A glow:B snout:A+2 fangs tbush:A collar:B,hunt
Inky Bad Battery,e4e0d4,c0302a,thing:battery:A:k:k glow:B maw spikes:y+2 hammer,jump
Bamboo Gate Guard,b8b4a8,c0302a,tall:A:n:k sk:w spikedh evil frown plates trident,plod
Brushstroke Acorn Thug,4a4a50,c0302a,thing:acorn:A:k:k scar under axe,brawl
Rice-Paper Fire Drake,d8d4c8,c0302a,rex:A dwing:B crest:B evil snout:A+1 fangs tspike belly:B+2 scar,swoop
Scroll Skull Bat,8a8a8a,c0302a,skul:A batw:B cat:B,swoop
Inky Wind Spirit,6a6e68,c0302a,wisp:A evil grinz weeds:A-1,shy
Bamboo Tusk Brute,e4e0d4,c0302a,brute:k+1:A-1:A-3 sk:A round:A evil tusks pignose:A+2 armor:s-2 club,rush
Brushstroke Bad Hydrant,b8b4a8,c0302a,thing:hydrant:A:k:k glow:B spit cap:k,root
Rice-Paper Slime Emperor,4a4a50,c0302a,blob:A iron:y eyes3 maw rag:B,bosshop,2.7
=scratch|Scratch art
Prism Bog Lurker,e0e0e0,787878,ooze:A weeds evil maw moss:g-2,sticky
Foilcard Junk Robot,a8a8a8,787878,bot:A:s-3:k one:B maw weeds chains wrench,lob
Etched Razorback,c8c8c8,5a5a5a,bulk:A cat:A mohawk:B spines:B evil pignose:m-2 tusks tcurl scar,rush
Rainbow Rocket Goon,909090,5a5a5a,stout:A:k:k sk:w goggles:k shades grinz jet:s boltc keg,zip
Scratched Helmet Slime,d8d8d8,5a5a5a,blob:A pot glow:k grinz,hop
Prism Bone Hound,e0e0e0,5a5a5a,quad:A cat:A socket snout:A+1 ribs tthin:A collar:B,rush
Foilcard Storm Cloud,a8a8a8,303030,storm:A evil maw dhorn:y,rain
Etched Spore Puff,c8c8c8,303030,mine:A:B one lick,drift
Rainbow Mud Lump,909090,303030,ooze:A antler:u evil maw moss,split
Scratched Castle Crusher,d8d8d8,303030,thing:castle:A:A-2:k glow:B grinz spikes:B hammer chains,plod
Prism Cave Leech,e0e0e0,f0f0f0,slug:A glow:r+2 maw tents:A-1,sticky
Foilcard Biker Goon,a8a8a8,f0f0f0,stout:A-1:n:k sk:w lbeard:u mohawk:B shades chains wrench,rush
Etched Bone Snake,c8c8c8,f0f0f0,snake:A socket:B+2 fangs iron,back
Rainbow Ink Squid,909090,f0f0f0,octo:A cone:A-1 evil nomouth spots:B,lift
Scratched Lizard Raider,d8d8d8,787878,rex:A spines:B band evil snout:A+1 fangs tspike armor:s-2 sword scar,shoot
Prism Angry Bull,e0e0e0,787878,bulk:A bull:w glow:B hsnout:A+2 ring spines:A-2 hoof:k,rush
Foilcard Evil Toaster,a8a8a8,787878,thing:toast:A:k:k glow:B grinz chef cleaver,lob
Etched Sand Raider,c8c8c8,787878,robe:A:u:u sk:w braid:s+2 cowboy evil scarfm:B belt whip,lurk
Rainbow Mean Pineapple,909090,5a5a5a,thing:pine:A:k:k eyepatch grinz axe,brawl
Scratched Lightning Sprite,d8d8d8,5a5a5a,imp:A crest:B evil grinz boltc:B hex:y,dive
Prism Grave Hand,e0e0e0,5a5a5a,haunt:hand:A evil grinz ring,sticky
Foilcard Shadow Spirit,a8a8a8,5a5a5a,wisp:A eyes6:B maw tents:A+1,phase
Etched Rat Crook,c8c8c8,303030,critter:A big:A bandana bmask hsnout:A+1 tthin:m vest:B key,trot
Rainbow Wicked Cup,909090,303030,thing:cup:A:k:k glow:B maw dhorn,lob
Scratched Skeleton King,d8d8d8,303030,brute:B-1:k:k sk:A crown socket:B+3 cape:B-2 ribs skullst,bosswalk,2.3
=woodcut|Woodcut
Almanac Boar Warrior,777e87,c6a559,brute:A:A-1:k sk:A cat:A hmane:B evil pignose:m-2 tusks skullb axe,bull
Carved-Ink Spy Drone,e4e0d8,98b16a,drone:A jet:s,fly
Block Sewer Rat,4c474d,507a56,critter:A big:A glow:r+2 hsnout:A+1 fangs whisk tthin:m-1 bandana:B,crawl
Rustic Swamp Raider,71aea1,d2b564,brute:A:g-3:k sk:3 hood:g-2 evil scarfm moss spear,brawl
Gouged Ooze Man,497e7f,d79bb3,ooze:A antler:A-1 glow:y+3 lick,plod
Almanac Scarecrow,d39761,507a56,tall:B-1:u:u sk:y+3 straw:y-2 evil sew grinz fringeb:y torch,ape
Carved-Ink Cave Bat,916f51,90413e,bat:A cat:A glow:B maw collar:B,swoop
Block Snap Flower,dec57c,353336,snap:A glow:y+3 leaf,pop
Rustic Crow Crook,9774b3,c6a559,bird:A hood:B bmask beak:B collar,circle
Gouged Sour Milk,8abcc1,67925b,thing:carton:A:k:k evil maw weeds,hunt
Almanac Kitchen Roach,b48055,9ac4d7,bug:A ant:A-2 shades mand chef,thief
Carved-Ink Wicked Queen,974750,c681a3,robe:A:k:k sk:1 bhair:r-2 tiara evil lips rag:B medal staff,beam
Block Haunted Armour,32374b,98b16a,brute:A:A-1:A-2 sk:k knights:A glow:B nomouth armor:A+1 spk:A-1 axe,guard
Rustic Sea Mine,939197,d2b564,mine:A evil maw pot,lift
Gouged Shark Bruiser,497e7f,e4e0d8,brute:A:A-2:A-3 sk:A fin:A evil maw belly:w cane:s,brawl
Almanac Bad Badger,777e87,b45e4f,critter:A round:A stripes:w evil snout:A+2 fangs tstub spk claws,brawl
Carved-Ink Gun Turret,4c474d,8abcc1,gun:A evil nomouth,gun
Block Cruel Prince,4f5674,ded9ce,coat:A:w:k sk:4 short:k+1 laurel evil frown cape:B medal cane,cast
Rustic Blue Snapper,434a67,dec57c,snap:A evil horn:w,lob
Gouged Vampire Bat,90413e,f2ecdc,bat:A:B-2 cat:A evil:r+3 fangs iron,dive
Almanac Patchwork Brute,9774b3,b45e4f,brute:A:n-1:k sk:A+1 short:k evil:w under sew sewb bolt:s chains club,brawl
Carved-Ink Poison Spirit,daca8f,3f3d41,wisp:A glow:B-1 lick drips:A-2,beam
Block Croc Guard,507a56,777e87,rex:A spines:B helm:s evil jaws:A+1 tspike plates mace,guard
Rustic Stale Loaf,b48055,3f3d41,thing:loaf:A:k:k one maw club,plod
Gouged Two-Headed Giant,a18566,d2b564,twin:A sk:A iron evil maw skullb axe,bosswalk,2
=ukiyo|Ukiyo-e print
Floating Toad Hexer,624779,a25879,critter:A shroomc:B eyebag:y lick wart collar:B hex,hop
Wave Battle Tank,a18566,c48851,tank:A glow:B nomouth horn:s,homing
Edo Cave Bear,939197,974750,bulk:A round:A evil snout:A+2 maw scar tstub collar:B,plod
Print Evil Puppet,a74e43,6b8db8,kid:A:B:r sk:u+4 cap:B evil:w grinz sewb chains hammer,back
Lantern Tar Blob,3c3f43,ded9ce,blob:A drips:A+2 eyes6:B nomouth,lurk
Floating Skeleton,e4e0d8,4c474d,kid:A:A-1:A-2 sk:A socket:g+3 ribs iron belt bone,back
Wave Crooked Crow,4c474d,c6a559,bird:A top glow:B hook:B scarf,swoop
Edo Thorn Walker,507a56,b45e4f,ent:A-1 spikes:B antler:g-2 evil grinz spines:B,thorn
Print Goat Fiend,c8c3bd,daca8f,were:A fhorn evil hsnout:A+2 goatee:A+3 chains skullst,rush
Lantern Mouldy Cheese,c48851,6b8db8,thing:cheese:A:k:k eyes6 maw,trot
Floating Armoured Snail,8264ba,90413e,snail:A glow:B grinz ant:A-1,plod
Wave Bandit,98b16a,974750,stout:A:u:k sk:2 bhair:u-3 bandana bmask evil sash torch,walk
Edo Skeleton Archer,777e87,507a56,tall:A:A-1:A-2 sk:A socket:g+3 ribs hood:B quiver belt bowa,shoot
Print Deep Raider,67925b,dec57c,mer:s-2 sk:A+1 crest:B evil maw plates net,stalk
Lantern Fox Trickster,974750,624779,critter:A cat:A tuft:B bmask:B-2 snout:A+2 tbush:A+2 vest hex,cast
Floating Night Panther,624779,a74e43,quad:A cat:A glow:B fangs whisk:s tthin:A collar:B,leap
Wave Strider Mech,98b16a,9ac4d7,mech:A one:B grinz bolt,shoot
Edo Highway Robber,624779,daca8f,coat:A:k:k sk:3 fedora:k bmask cape:B scarf sack,thief
Print Poison Shroom,b8d4dd,507a56,thing:shroom:A:B:k glow:B grinz,walk
Lantern Harpy,644d3c,c6a559,bird:A lhair:B evil grinz tplume:B tiara,swoop
Floating Skeleton Knight,e4e0d8,777e87,kid:s-2:A-1:k sk:A spikedh socket:c+2 rag:B spk sword,guard
Wave Little Meteor,795c44,dec57c,mine:A:A-1 evil grinz fire:o,roll
Edo Weasel Crook,939197,974750,tall:r-2:u:k sk:A round:A cap:B bmask hsnout:A+2 fangs belt blaster,shoot
Print Bad Burger,795c44,85a86c,thing:burger:A:k:k glow:r+2 lick cleaver,grow
Lantern Iron Giant Mech,3f3d41,dec57c,mech:A eyes3:B maw iron chimney,bossleap,2.1
=engrave|Banknote engraving
Mint Hyena Crook,3f6a4a,2f5f7a,critter:A round:A mohawk:B spots:B evil snout:A+1 grinz tstub vest:r-1 club,trot
Crosshatch Saw Wheel,3a5a6a,2f5f7a,sawb:A one grinz,roll
Guilloche Mean Goose,5a3f6a,a8742f,bird:A evil bill:o cap:B vest,pace
Steelplate Pirate Raider,6a4a3a,a8742f,kid:A:k:k sk:w lhair:s+2 pirate eyepatch beard:s+2 belt keg,lob
Treasury Acid Blob,4a5f4a,a8742f,blob:A weeds glow:B-1 spit maw,lob
Mint Bone Mage,3f5a7a,a8742f,robe:B-2 sk:A iron socket:g+3 ribs skullst,beam
Crosshatch Night Owl,3f6a4a,8a3f2f,bird:A tuft:A evil hook:y belly:A+3,swoop
Guilloche Wicked Gourd,3a5a6a,8a3f2f,haunt:gourd:A:k:k glow:r+2 grinz batw:k lantern,haunt
Steelplate Vulture Scout,5a3f6a,8a3f2f,bird:A collar:w goggles:u glow:y+3 hook:y-1 rag:A-2,circle
Treasury Cursed Doll,6a4a3a,8a3f2f,kid:A:w:k sk:1 curls:r bow evil:w lips collar balloon:k,back
Mint Acid Slug,4a5f4a,8a5a2f,slug:A horn:B evil spit maw spines:B,sticky
Crosshatch Smuggler,3f5a7a,8a5a2f,kid:A:u:k sk:w cap evil beard:k+1 pack:u belt lantern,walk
Guilloche Zombie,3f6a4a,8a5a2f,dress:u:u-1:k sk:A+1 sl:A hu:A bald eyebag:w under sew patch,walk
Steelplate Drowned Sailor,3a5a6a,8a5a2f,stout:n:n-1:k sk:A+2 hu:A sailor:w-1 evil:w maw chains lantern,back
Treasury Wolf Soldier,5a3f6a,2f5f7a,kid:r-2:k:k sk:A cat:A spikedh evil snout:A+2 fangs tbush:A armor:s-1 sword,hunt
Mint Spitting Cobra,6a4a3a,2f5f7a,snake:A frill:B glow:r+2 fangs spit crest:B,lob
Crosshatch Sky Mine,4a5f4a,2f5f7a,mine:A evil grinz bolt,drift
Guilloche Burglar,3f5a7a,2f5f7a,stout:A:k:k sk:w lhair:u+2 cap:k bmask grinz lines:w wrench,thief
Steelplate Grumpy Stump,3f6a4a,a8742f,thing:stump:A:A-2:A-3 evil maw moss axe,rush
Treasury Angry Wasp,3a5a6a,a8742f,sting:A ant:k glow:r+2 grinz crown,zip
Mint Zombie Miner,5a3f6a,a8742f,stout:B-2:n-1:k sk:A+1 hu:A hard:y-1 glow:w under sewb pickx,plod
Crosshatch Rock Golem,6a4a3a,a8742f,rock:A:A-1 glow:B nomouth cracks helm:s-2,plod
Guilloche Two-Headed Ogre,4a5f4a,8a3f2f,twin:A sk:A dhorn evil under loin mace,plod
Steelplate Smashed Bottle,3f5a7a,8a3f2f,haunt:bottle:A:k:k glow:y+3 grinz fire:g mace,dive
Treasury Spider Queen,3f6a4a,8a3f2f,spider:A eyes6:y fangs tiara spines:B,bossleap,2.3
=riso|Riso print
Two-Ink Goblin,2f8f6f,ffb02f,hunch:r-1 sk:A elf:A evil fangs belt dagger,walk
Zine Guard Robot,ff5f5f,ff5fa0,bot:A:A-2:k eyes3:B maw bolt core:B sawh,shoot
Offset Rattler,d8503f,ff6a4a,snake:A cowboy evil fangs stripes:B,back
Overprint Poacher,ff8a2f,2f6f9f,coat:A:u:k sk:w lhair:o straw evil stache:o camo net,guard
Grainy Jelly Block,2f5fd0,3f4fb0,cubey:A eyes3 grinz party,bounce
Two-Ink Zombie Cook,2f4fb0,ffb02f,kid:w-1:k+2:k sk:A+1 hu:A chef:w-1 eyebag lick sew sewb hammer:k+2,hunt
Zine Giant Mosquito,8e4fb0,ff5fa0,sting:A ant:A-2 glow:r+2 lbeak:k goggles:k,zip
Offset Grumpy Tree,2f8f6f,ff6a4a,ent:A evil frown antler,plod
Overprint Goblin Archer,ff5f5f,2f6f9f,hunch:k+2 sk:A elf:A bandana evil under belt bowa,shoot
Grainy Biting Chest,d8503f,3f4fb0,thing:chest:A:k:k one maw dhorn,hop
Two-Ink Shield Bug,ff8a2f,ffc03a,bug:A ant:k evil frown spikedh,guard
Zine Dark Knight,2f5fd0,35a89a,tall:A:A-1:k sk:A-2 knights:A glow nomouth cape:B armor:A+1 spk:A spear,brawl
Offset Mummy,2f4fb0,ff6a4a,kid:A:A-1:A-1 sk:A wraps wrapb evil:B+3 nomouth medal:y staff:y,hunt
Overprint Fish Soldier,8e4fb0,2f6f9f,brute:A:A-1:A-2 sk:A fins:B fin:B evil maw belt trident,guard
Grainy Goblin Bomber,2f8f6f,3f4fb0,hunch:p-2 sk:A elf:A spikedh evil grinz belt keg,lob
Two-Ink Swamp Croc,ff5f5f,ffc03a,low:A spines:B glow:B jaws:A+1 scar,rush
Zine Rust Bot,d8503f,35a89a,bot:A:s-2:k eyebag:B grinz pot core:B club,plod
Offset Spiked Knight,ff8a2f,ffb02f,brute:A-1:k:k sk:A spikedh:A glow:B nomouth spk:A-1 plates:A spear,bull
Overprint Cactus Crook,2f5fd0,ff5fa0,thing:cactus:A:g-3:u evil frown blaster,thorn
Grainy Dart Fly,2f4fb0,3f4fb0,sting:A ant:A-2 goggles:k frown,zip
Two-Ink Ghoul,8e4fb0,ffc03a,hunch:n-1 sk:A+2 elf:A curls:k evil:w fangs ribs bone,leap
Zine Lava Golem,2f8f6f,35a89a,rock:A:A-1 glow:B maw crackb:B core:B dhorn:A-1,lob
Offset Hobgoblin,ff5f5f,ffb02f,kid:n-1:u:k sk:A elf:A horn:w evil under spk spear,brawl
Overprint Cursed Book,d8503f,ff5fa0,haunt:booky:A:k:k one maw wiz:k+1 rag:B,beam
Grainy Kraken Lord,ff8a2f,ff6a4a,octo:A one maw dhorn tents:A-1,bossfly,2.5
=news|Newsprint
Column Orc,a8a090,c0302f,brute:r-2:u:k sk:A bandana evil tusks armor:s-3 club,plod
Gazette Spring Bot,c8c0b0,c0302f,spring:A one grinz blaster,hop
Headline Razor Raptor,d8d0c0,3f6fd6,rex:A crestf:B evil snout:A+1 maw tspike stripes:B spines:B claws,leap
Tabloid Night Archer,4a463f,3f6fd6,dress:A:k:k sk:w lhair:o-2 fringe:o-2 hood:A-1 glow:B scarfm:B quiver belt bowa,shoot
Front-Page Ghost Slime,e8e0d0,3f6fd6,blob:A dhorn:A-1 eyes6:B maw batw:A-1,phase
Column Vampire,8a8478,3f6fd6,coat:A-1:k:k sk:w-1 short:k elf:w-1 evil:r+3 fangs batw:k medal hex:r,cast
Gazette Dust Moth,a8a090,2f8a4a,bug:A flyw:B ant:A-2 evil frown mane:A+3,fly
Headline Rotten Onion,c8c0b0,2f8a4a,thing:onion:A:k:k eyebag lick weeds,hunt
Tabloid Orc Captain,d8d0c0,2f8a4a,brute:k+1:k:k sk:A iron glow:r+2 under rag:B armor:k+2 mace,rush
Front-Page Cursed Candle,4a463f,2f8a4a,haunt:candle:A:k:k glow:r+2 frown rag:B,aura
Column Web Spinner,e8e0d0,d8902f,spider:A eyes6 fangs,hop
Gazette Hired Sword,8a8478,d8902f,coat:A:u:k sk:w lhair:u-3 band evil beard:u-3 vest spear,hunt
Headline Wailing Ghost,a8a090,d8902f,ghost:A-1 weeds:A-2 socket maw rag:A,phase
Tabloid Piranha,c8c0b0,d8902f,fish:A scar maw crest:B,zip
Front-Page Troll,d8d0c0,c0302f,ogre:A sk:A elf:A mohawk one maw chains club,brawl
Column Horned Lizard,4a463f,c0302f,low:A fhorn:B rhino:B evil hsnout:A+1 spines:B tspike cracks scar,rush
Gazette Laser Bot,e8e0d0,c0302f,bot:A:A-1:k sk:A-1 phones glow:B nomouth armor:A+1 hex:B,shoot
Headline Henchman,8a8478,c0302f,tall:A:k:k sk:w bowler shades:k frown tie blaster,brawl
Tabloid Turnip Terror,a8a090,3f6fd6,thing:root:A:A-2:A-3 evil grinz iron dagger,jump
Front-Page Flying Eye,c8c0b0,3f6fd6,orb:A batw:A-2 horn:A-2,stalk
Column Mean Ghost,d8d0c0,3f6fd6,ghost:A tuft:A glow:B lick chains hex,haunt
Gazette Ice Golem,4a463f,3f6fd6,rock:A:A-1 glow:B-1 under shards:A+3 dhorn:A+2,chill
Headline Bridge Troll,e8e0d0,2f8a4a,ogre:A sk:A shroomc eyes3 under wart moss:g club,plod
Tabloid Evil Clock,8a8478,2f8a4a,thing:clocky:A:k:k one grinz crest:B,hop
Front-Page Snapper Mother,a8a090,2f8a4a,snap:A eyes3 iron:y,bossgun,2
=paper|Paper cut-out
Cutpaper Ogre,e8b02f,4a4654,ogre:A sk:A band glow:y tusks skullb mace,lob
Snipped Saw Bot,c0384a,7ad4e0,bot:A:s-3:k evil grinz chimney spikedh core:B sawh,brawl
Layered Fire Salamander,c0384a,353f48,low:A fire:B glow:k spots:B spines:B maw crackb:y scar,shoot
Collage Big Bruiser,6ab0f0,f6dc7a,brute:A:n:k sk:4 bald evil beard:s+2 overall hammer,rush
Tissue Eye Slime,6a3f9a,5ac8b4,blob:A one:B lick tents:A-1,hop
Cutpaper Wraith,4a4654,3f8a4f,ghost:A-1 exec:A-2 glow:w nomouth tents:A-2 hex:B,stalk
Snipped Floating Eye,3f8a4f,2f5fb0,orb:A fire:B,lift
Layered Mean Melon,e5533c,3f8a4f,thing:melon:A:g-2:k one maw bandana:B mace,roll
Collage Cyclops,ff9ac8,e8b02f,ogre:A sk:A horn:w one maw chains hammer,slam
Tissue Bad Dice,6ab0f0,f6dc7a,thing:die:A:k:k shades grinz,roll
Cutpaper Scorpion,c0384a,f6dc7a,scorp:A eyes3 frown,shoot
Snipped Masked Ninja,c0384a,f6dc7a,kid:A:A-1:k sk:2 exec:A-1 glow:w nomouth sash:B cane:s,stalk
Layered Ghost Pirate,b8ecff,e8b02f,ghost:A bandana:B socket maw belt cane:s,haunt
Collage Mean Shark,46588f,c0384a,fish:A fin:A evil maw helm:s,swoop
Tissue Imp,ff9ac8,e8b02f,imp:A dhorn evil fangs tdevil dwing torch,dive
Cutpaper Basilisk,6a3f9a,c0384a,snake:A crown eyes3:r+2 fangs frill:B,ring
Snipped Robot Hound,6ab0f0,f2c53a,quad:A cat:A-1 visor:B snout:A+2 grinz tspike core:B hoof:k,rush
Layered Warlock,9ac84f,d8803a,robe:A sk:3 lbeard:u+2 hood:A-1 glow:B collar:B hex:B,beam
Collage Poison Pear,3f8a4f,e5533c,thing:pear:A:k:k glow:r+2 maw hex,cast
Tissue Sky Ray,27345a,f8f4ea,ray:A evil frown crest:B,zip
Cutpaper Grim Reaper,4a4654,b8ecff,robe:A-1 sk:w-1 hood:A-2 socket:B+2 batw:k chains scythe:B+2,cast
Snipped Crystal Golem,5ac8b4,7ad4e0,rock:A:A-1 glow:w grinz shards:B uni:B,pull
Layered Gremlin,e8b02f,ff9ac8,imp:A big eyes3 fangs tthin mohawk dagger,ape
Collage Angry Anvil,46588f,d8803a,haunt:anvil:A:k:k scar under helm:s,slam
Tissue Storm Lord,8f9db0,6ac8ee,storm:A glow:B grinz dhorn:y,bossfly,2.3
=origami|Origami
Creased Boggart,b88a58,9ac84f,imp:A lhair:B horn evil grinz rag:B club,hunt
Pleated Robot Spider,d8402f,ffd75a,spider:A one:B nomouth bolt,hop
Crisp Cockatrice,f08a2c,2fa89a,bird:A comb:r elf:B evil hook:y batw:B tspike,jump
Tucked Swamp Witch,5aa84a,f08a2c,dress:A:k:k sk:p+3 lhair:k+2 hag evil grinz wart rag:B broom,cast
Squarefold Slime,6a3f9a,f6dc7a,blob:A glow:k+1 maw drips:A+2,hop
Creased Bone King,d8d4cc,c0384a,coat:B-2:k:k sk:A crown socket:B+3 cape:B-1 collar:y sword,cast
Pleated Bad Pixie,7ad4e0,f6dc7a,imp:A beew:B spiky:B elf:A evil grinz wand:k,circle
Crisp Corn Creep,f6dc7a,353f48,thing:corn:A:g-2:g-3 glow:r+2 maw crest:B trident:s,hunt
Tucked Kobold,c0384a,f6dc7a,hunch:k+2 sk:A crest glow:y hsnout:A+1 tdevil vest spear,walk
Squarefold Haunted Teapot,d8402f,8e5cf7,haunt:teapot:A:k:k one maw,haunt
Creased Horn Beetle,5aa84a,8f9db0,bug:A uni:B glow:B mand ant:k plates:B,bull
Pleated Grave Caller,5aa84a,8fdcff,robe:A-1 sk:w-1 hood:A-2 socket rag:A-3 skullb scythe,cast
Crisp Banshee,7ad4e0,6ab0f0,dress:A:k:A sk:A+2 weeds:B evil:B maw fringeb claws,haunt
Tucked Angler,2f3f6a,8fdcff,fish:A lure glow:w maw,drift
Squarefold Minotaur,b88a58,f6dc7a,were:A bull:w glow:r+2 hsnout:A+2 ring tthin spk axe,rush
Creased Chimera,8a5a34,5aa84a,quad:A mane:B dhorn evil snout:A+2 maw dwing:B tsting hoof:k,beam
Pleated Robot Crab,3f78d6,7fc05a,crab:A visor:B grinz ant:s,hunt
Crisp Hooded Stranger,3a3b46,d8402f,robe:A-1:k:k sk:k exec:A-1 glow:B nomouth belt:B lantern,phase
Tucked Acorn Thug,d8803a,c0384a,thing:acorn:A:k:k evil grinz club,jump
Squarefold Fire Drake,6ab0f0,f6dc7a,rex:A dwing:B dhorn:B-1 evil snout:A+1 fangs tdevil belly:B+2 scar,swoop
Creased Flying Skull,f6dc7a,9ac84f,skul:A bandana,haunt
Pleated Moss Golem,5aa84a,f07ab8,rock:A-2:A-2 sk:A hd:A glow:B maw moss:g antler,brawl
Crisp Snow Beast,d8d4cc,7ad4e0,ogre:A sk:A curls:A-1 glow:B fangs moss:w chains club:c+2,chill
Tucked Spiteful Jar,8e5cf7,d8402f,thing:jar:A:k:k one maw brain batw,split
Squarefold Skull Lord,ffd75a,3f8a4f,skul:A dhorn dwing:B,bossfly,2.4
=quill|Quilling
Curled Werewolf,8f9db0,f08a2c,were:A tuft:A glow:y snout:A+2 fangs tbush:A scar claws,rush
Rolled Clockwork Soldier,7fc05a,e4dcc8,kid:A:n:k sk:s+2 top:k evil:w stache:o dial blaster,walk
Spiral Rhino Rammer,a8703f,e0702a,bulk:A rhino cat:A evil hsnout:A+1 tthin armor:s scar,grind
Ribbon Mad Inventor,7fc05a,b8322f,coat:w:n:k sk:3 spiky:w brain evil stache:o-2 belt wrench,shoot
Coiled Spiky Slime,2fa89a,f2ecdc,blob:A spines:B crest:B glow:k grinz,thorn
Curled Skull Bat,f2ecdc,d8402f,skul:A dwing:B dhorn:B-1,stalk
Rolled Storm Cloud,8e5cf7,e8b02f,storm:A glow:B frown dhorn:y,rain
Spiral Spore Puff,f2c53a,f2ecdc,mine:A:B glow:k lick,drift
Ribbon Gargoyle,8f9db0,f2ecdc,were:A dhorn:A+2 evil under batw:A-2 tdevil collar spear,slam
Coiled Haunted House,a8703f,e0702a,thing:house:A:k:k eyes3 grinz hag bone,plod
Curled Soldier Ant,a8703f,ffd75a,critter:A:A-2:k sk:A ant:A-1 spikedh evil mand armor:s-1 sword,guard
Rolled Bad Clown,7a4ab8,5a9ae8,tall:A:B:r sk:w pigt:b evil clown grinz dots pie,jump
Spiral Bone Hound,f2ecdc,3a3b46,quad:A cat:A socket snout:A+1 ribs tthin:A collar:B scar,rush
Ribbon Sting Jelly,7a4ab8,ffd75a,jelf:A one frown drips:A+2,lift
Coiled Fire Fiend,f08a2c,f2c53a,were:A fhorn:k+2 fire:o glow:y+4 maw tdevil crackb:y trident:k+2,rush
Curled Snapping Turtle,3fc0a8,e0702a,tort:A evil maw crest:B,roll
Rolled Steam Brute,2f3038,ffd75a,brute:A:A-2:k sk:A-1 chimney bowler glow:B grinz gearc mace,plod
Spiral Plague Doctor,3a4a80,b8322f,coat:A-2:k:k sk:k fedora:k plague rag:A-3 belt lantern,cast
Ribbon Mean Pineapple,f2c53a,d8402f,thing:pine:A:k:k evil maw mace,ring
Coiled Lightning Sprite,8e5cf7,f2ecdc,imp:A spikes:B evil grinz boltc:B hex:B,dive
Curled Bone Snake,f2ecdc,d8402f,snake:A socket:B+2 fangs horn:A,lurk
Rolled Sand Golem,ffd75a,2f5fb0,rock:A:A-1 glow:B frown iron,lurk
Spiral Tusk Brute,8a5a34,d8402f,brute:k+1:A-1:A-3 sk:A round:A evil under pignose:A+2 armor:s-2 hammer,rush
Ribbon Cursed Bell,a8b4c4,b8322f,haunt:bell:A:k:k one maw dhorn,slam
Coiled Crab Warlord,ff9a3f,9a9aa8,crab:A eyes3 grinz spikedh,bossleap,2.4
=card|Cardboard
Taped Bog Lurker,7fc05a,a8703f,ooze:A weeds glow:y+3 maw moss:g-2,sticky
Parcel Hacked Telly,76869a,7ad4e0,thing:telly:A:k:k eyes3 grinz dhorn,cast
Carton Porcupine Pest,76869a,e8b02f,quad:A spikes:B spines:B glow:r+2 hsnout:A+2 fangs belly:A+3,ring
Corrugated Headsman,27345a,76869a,brute:A-1:k:k sk:3 exec:B-2 glow:B nomouth skullb axe,plod
Boxed Royal Slime,e0702a,ffd75a,blob:A iron:y evil stache:k medal,split
Taped Grave Hand,7fc05a,a8703f,haunt:hand:A glow:B grinz ring,lurk
Parcel Cave Bat,8e5cf7,c0384a,bat:A elf:A evil maw collar:B,fly
Carton Snap Flower,2fa89a,2f3f6a,snap:A one,pop
Corrugated Mud Lump,a8703f,7fc05a,ooze:A leaf:g one lick core:o,split
Boxed Boot Stomper,e5533c,e8b02f,thing:boot:A:k:k scar grinz spikes:B,jump
Taped Mantis,e8b02f,4a4654,mant:A ant:A-1 evil mand band,leap
Parcel Jailer,27345a,76869a,stout:A:k:k sk:3 bald evil frown chains club,guard
Carton Scarecrow,ffd75a,b8322f,kid:B-1:u:u sk:y+3 straw:u glow:o sew grinz fringeb:y scythe,ape
Corrugated Kraken Spawn,2f8f94,ff9ac8,octo:A one maw iron,float
Boxed Lizard Raider,7fc05a,b8322f,rex:A spines:B crest:B evil snout:A+1 fangs tspike plates spear scar,guard
Taped Skunk Stinker,a86fe0,3f8a4f,critter:A cat:A tbush:B evil hsnout:A+2 grinz stripes:B belly:B vest:r scar,aura
Parcel Mad Phone,ff9ac8,e5533c,thing:phone:A:k:k one maw,ape
Carton Spy Captain,76869a,f8f4ea,coat:A:k:k sk:1 shades:k frown scarf bag:k,shoot
Corrugated Blue Snapper,3f78d6,f6dc7a,snap:A shades,pop
Boxed Vampire Bat,3a3b46,c0384a,bat:A:B-2 elf:A evil:r+3 fangs,dive
Taped Haunted Armour,a8b4c4,b8322f,brute:A:A-1:A-2 sk:k helm:A glow:B nomouth armor:A+1 rag:B mace,phase
Parcel Metal Golem,27345a,7ad4e0,rock:A:A-1 glow:B nomouth plates:A+2 helm:A-1,guard
Carton Rat Crook,a8b4c4,b8322f,critter:A big:A fedora:k bmask hsnout:A+1 tthin:m scarf dagger,trot
Corrugated Barrel Brute,e5533c,4a4654,thing:barrel:A:k:k eyepatch under pirate club,roll
Boxed Swamp Titan,b88a58,f08a2c,ooze:A antler eyes3 maw moss mouthb,bosshop,2.3
=stitch|Cross-stitch
Sampler Boar Warrior,644d3c,b45e4f,brute:A:A-1:k sk:A cat:A hmane:B scar pignose:m-2 tusks armor:s-2 mace,bull
Needlework Cranky Camera,974750,8abcc1,thing:cam:A:k:k shades grinz cane,guard
Embroidered Fire Hound,b45e4f,d39761,quad:A cat:A glow:B fire:o hsnout:A+1 fangs tdevil crackb:o hoof:A-3 scar,rush
Threaded Saboteur,b48055,daca8f,kid:A-1:k:k sk:k hard:B gas pack:u belt wrench,bomb
Hooped Helmet Slime,415b87,777e87,blob:A hard:B glow:k grinz,plod
Sampler Patchwork Brute,644d3c,c6a559,ogre:A:n-1:k sk:A+1 bald:A evil:w under sew sewb scar chains club,brawl
Needlework Crooked Crow,434a67,d2b564,bird:A crestf:A-1 glow:B hook:B bowtie,bomb
Embroidered Thorn Walker,916f51,a74e43,ent:A-1 spikes:B antler:g-2 evil grinz spines:B scar,ring
Threaded Crow Crook,4c474d,d39761,bird:A crestf:A-1 bmask hook:B rag:B,swoop
Hooped Grim Moon,624779,4f5674,haunt:moon:A eyebag frown night:B batw:k,circle
Sampler Cave Centipede,624779,3c3f43,pillar:A ant:B evil mand,crawl
Needlework Torch Goon,974750,b48055,brute:A:u:k sk:2 pomp:k+1 evil scarfm:B belt torch,walk
Embroidered Skeleton,d1cabd,3f3d41,tall:A:A-1:A-2 sk:A socket:g+3 ribs iron rag:B spear,back
Threaded Claw Crab,506aa3,daca8f,crab:A eyepatch maw spikes:B,hunt
Hooped Shark Bruiser,777e87,b45e4f,brute:A:A-2:A-3 sk:A fin:A scar maw chains cane:s,brawl
Sampler Grim Wolf,777e87,b45e4f,quad:A tuft:A glow:B snout:A+2 fangs tbush:A collar:B,hunt
Needlework Flying Saucer,71aea1,d2b564,haunt:saucer:A evil nomouth,circle
Embroidered Ice Raider,c8c3bd,4f5674,coat:A:n:k sk:3 braid:y viking evil scarfm:B fringeb:w hammer,guard
Threaded Poison Shroom,6f528f,b06688,thing:shroom:A:B:k one fangs,walk
Hooped Harpy,b06688,d2b564,bird:A crestf:B evil lips tplume:B,circle
Sampler Skeleton Archer,d1cabd,67925b,tall:A:A-1:A-2 sk:A socket:g+3 ribs band quiver sash bowa,back
Needlework Fire Spirit,daca8f,c8c3bd,wisp:A eyes3 maw,fly
Embroidered Croc Guard,497e7f,c6a559,rex:A spines:B spikedh evil jaws:A+1 tspike plates spear,guard
Threaded Scorched Sun,daca8f,3c3f43,haunt:sunny:A shades maw,rise
Hooped War Tank,3f3d41,b6734a,tank:A evil frown bolt,bossgun,2.1
=knit|Knitted
Chunky-Knit Toad Hexer,9ac84f,6a3f9a,critter:A hag eyebag:y lick wart collar:B hex,hop
Woolly Rogue Rocket,f2c53a,f08a2c,haunt:rocket:A shades maw helm:s,dive
Purled Razorback,b88a58,d8d4cc,bulk:A cat:A mohawk:B spines:B evil pignose:m-2 tusks tcurl spk,rush
Cabled Sky Raider,f08a2c,2fa89a,dress:A:u:k sk:1 lhair:o-2 fringe:o-2 goggles:u evil grinz jet sash blaster,fly
Cosy Ooze Man,353f48,f6dc7a,ooze:A drips:A+2 eyes3 lick core:B,split
Chunky-Knit Skeleton Knight,f8f4ea,a8b4c4,brute:k+2:A-1:k sk:A knights:s-3 socket:c+2 rag:B armor:s-3 mace,guard
Woolly Night Owl,6f4a30,ffd75a,bird:A tuft:A glow:B hook:y collar horn:A-1,stalk
Purled Wicked Gourd,3f8a4f,2f3038,haunt:gourd:A:k:k glow:y+3 grinz crest:B batw:k scythe,haunt
Cabled Goat Fiend,353f48,c0384a,were:A ram:B-1 evil hsnout:A+2 goatee:A+3 chains skullst,cast
Cosy Cursed Gem,2fa89a,f2c53a,thing:gemy:A:k:k glow:B nomouth batw:k hex,pull
Chunky-Knit Flea Jumper,d8402f,f2c53a,bug:A spikes:A-1 glow:B mand band,leap
Woolly Space Raider,2fa89a,5aa84a,tall:A:A-2:k sk:b+2 space:A-1 evil nomouth core:B blaster,shoot
Purled Bone Mage,f8f4ea,2f5fb0,robe:B-2 sk:A hood:B-3 socket:g+3 collar:B hex:B,cast
Cabled Shock Eel,3a3b46,8fdcff,serp:A fins:B glow:B fangs,wave
Cosy Fox Trickster,d8803a,9ac84f,critter:A cat:A party evil snout:A+2 tbush:A+2 vest dagger,thief
Chunky-Knit Angry Bull,353f48,f6dc7a,bulk:A fhorn:w glow:B hsnout:A+2 ring spines:A-2 hoof:k,rush
Woolly Bad Battery,5aa84a,f2ecdc,thing:battery:A:k:k one grinz blaster,ring
Purled Cruel Cook,5aa84a,f2ecdc,stout:w:k:k sk:2 chef evil stache:u apron:B club:u+3,hunt
Cabled Grumpy Stump,6f4a30,7fc05a,thing:stump:A:A-2:A-3 glow:y+3 under moss club,plod
Cosy Angry Wasp,ff9a3f,2f3038,sting:A ant:k evil mand helm:s,dive
Chunky-Knit Zombie,3f8a4f,a8703f,kid:n-1:u-1:k sk:A+1 sl:A hu:A bald evil:w maw sew sewb,hunt
Woolly Water Spirit,2fa89a,f2ecdc,wisp:A one frown,wave
Purled Weasel Crook,b88a58,353f48,tall:r-2:u:k sk:A round:A cap:B bmask hsnout:A+2 fangs tie blaster,shoot
Cabled Killer Kite,2fa89a,3f78d6,haunt:kitey:A one maw bow:k,stalk
Cosy Night Duke,7a4ab8,e8b02f,brute:A-1:k:k sk:w-1 short:k elf:w-1 evil:r+3 fangs cape:B-1 ruff hex:r,bosswalk,2.2
=felt|Felt patchwork
Patched Hyena Crook,f2c53a,8a5a34,critter:A round:A mohawk:B spots:B evil snout:A+1 grinz tstub chains club,trot
Buttoned Junk Robot,7fc05a,b8ecff,bot:A:s-2:k evil grinz gearc club,hunt
Stuffed Sewer Rat,8f9db0,f07ab8,quad:A big:A glow:r+2 hsnout:A+1 fangs whisk tthin:m-1 drips:g,crawl
Stitched Wild Fighter,b8322f,5a9ae8,brute:A:u:u sk:3 lhair band evil grinz paint:B fringeb axe,leap
Cuddly Tar Blob,3a3b46,f2c53a,ooze:A eyes6:B nomouth boneh,sticky
Patched Zombie Miner,9ac84f,ff9a3f,kid:u-1:n-1:k sk:A+1 hu:A hard:y-1 glow:w maw overall:n hammer,plod
Buttoned Giant Mosquito,c0384a,b8ecff,sting:A ant:A-2 glow:r+2 lbeak:k scar,stalk
Stuffed Grumpy Tree,353f48,c84a88,ent:A glow:B maw moss,shoot
Stitched Vulture Scout,3a3b46,f07ab8,bird:A collar:w goggles:u evil hook:y-1 sash,circle
Cuddly Junk Bag,a8703f,b8322f,haunt:bagy:A:k:k one maw weeds,aura
Patched Burrow Worm,a8703f,b8322f,worm:A crest:B evil maw,lurk
Buttoned Gate Guard,7fc05a,ffd75a,brute:A:n:k sk:1 helm:s evil nomouth armor:s shield:B,plod
Stuffed Zombie Cook,9ac84f,e5533c,stout:w-1:k+2:k sk:A+1 hu:A chef:w-1 eyebag maw sew apron:B cleaver,lob
Stitched Spike Puffer,e0702a,e4dcc8,mine:A:B fins:B glow:k maw cap:B,grow
Cuddly Wolf Soldier,8f9db0,d8402f,kid:r-2:k:k sk:A cat:A spikedh evil snout:A+2 fangs tbush:A belt sword,shoot
Patched Bad Badger,3a3b46,f2ecdc,bulk:A round:A stripes:w evil snout:A+2 fangs tstub scarf claws,brawl
Buttoned Evil Toaster,b8322f,2f3038,thing:toast:A:k:k one maw bolt,shoot
Stuffed Rocket Goon,5a9ae8,e0702a,kid:A:k:k sk:4 helm:B shades grinz jet:B numb blaster,dive
Stitched Cactus Crook,9ac84f,f6dc7a,thing:cactus:A:g-3:u cowboy evil grinz club,thorn
Cuddly Dart Fly,5ac8b4,b8ecff,sting:A evil frown scar,wave
Patched Mummy,d8d4cc,c0384a,tall:A:A-1:A-1 sk:A wraps wrapb evil:B+3 nomouth rag:A-2 claws:A,hunt
Buttoned Wind Spirit,7fc05a,5a9ae8,wisp:A glow:B-2 maw halo:B,zip
Stuffed Two-Headed Ogre,8a5a34,d8402f,twin:A sk:A horn evil under skullb mace,plod
Stitched Cold Flake,e4dcc8,7a4ab8,haunt:flake:A:n:k one grinz iron:s spear,drift
Cuddly Serpent Queen,a86fe0,c0384a,naga:A:A sk:A+2 snakes:g crown evil fangs armor:y-1 hex:B,bosswalk,2.2
=string|String art
Looped Goblin,5aa84a,b88a58,hunch:n sk:A elf:A one under scarf torch,hunt
Pinned Spy Drone,3a4a80,6ac8ee,drone:A lure:r+2,bomb
Twined Cave Bear,a8703f,e0702a,were:A round:A evil snout:A+2 maw boneh tstub spk,plod
Nailhead Biker Goon,27345a,ff9a3f,brute:A-1:n:k sk:2 beard:o helm:k shades vest:k+2 mace,rush
Strung Acid Blob,ffd75a,7a4ab8,ooze:A brain:A-2 eyes3 spit lick,split
Looped Ghoul,3f78d6,c0384a,hunch:u-2 sk:A+2 elf:A lhair:k evil:w maw loin:B-1 claws,hunt
Pinned Dust Moth,8a5a34,d8803a,bug:A flyw:B ant:A-2 evil frown scar,wave
Twined Rotten Onion,f2ecdc,9ac84f,haunt:onion:A:k:k evil maw drips:g,aura
Nailhead Goblin Archer,5aa84a,c0384a,hunch:u-1 sk:A elf:A hood evil under sash bowa,shoot
Strung Bad Hydrant,2f5fb0,4a4654,thing:hydrant:A:k:k scar maw helm:s mace,root
Looped Fat Grub,3f8a4f,6f4a30,pillar:A glow:r+2 mand ant:A-2,plod
Pinned Sand Raider,ff9a3f,2f8f94,kid:A:u:u sk:3 braid:k+1 cone evil scarfm:B quiver blaster,lurk
Twined Vampire,d8402f,c0384a,tall:A-1:k:k sk:w-1 pomp:k elf:w-1 evil:r+3 fangs cape:B-1 bowtie cane,cast
Nailhead Sea Serpent,2f5fb0,e8b02f,serp:A ram:B glow:B snout:A+1 maw beard:B,wave
Strung Goblin Bomber,5aa84a,c0384a,hunch:k+2 sk:A elf:A goggles evil grinz belt keg,lob
Looped Night Panther,2f3038,ffd75a,quad:A cat:A glow:B fangs whisk:s tthin:A collar:B scar,leap
Pinned Gun Turret,3a4a80,e8b02f,gun:A glow:B grinz helm:s,homing
Twined Swamp Raider,6f4a30,e8b02f,tall:A:g-3:k sk:1 weeds evil grinz camo trident,lurk
Nailhead Turnip Terror,f2ecdc,9ac84f,thing:root:A:A-2:A-3 glow:r+2 maw band trident:s,jump
Strung Flying Eye,f08a2c,5aa84a,orb:A dwing:A-2 dhorn:w,stalk
Looped Wailing Ghost,8fdcff,6ab0f0,ghost:A-1 lhair:A+1 socket maw rag:A,haunt
Pinned Shadow Spirit,a86fe0,c0384a,wisp:A eyes3:B nomouth hood:A-2,haunt
Twined Hobgoblin,d8402f,353f48,kid:u-2:u:k sk:A elf:A spikedh evil fangs loin sword,guard
Nailhead Castle Crusher,6f4a30,e8b02f,thing:castle:A:A-2:k one maw iron club spk,plod
Strung Furnace Golem,c0384a,f2c53a,rock:A:A-1 glow:B maw core:B chimney helm:A-1,bossrush,2.1
=sequin|Sequin
Glitter Orc,a8b4c4,d8402f,brute:u-1:u:k sk:A mohawk evil tusks chains hammer,rush
Shimmering Battle Tank,4a4654,e8b02f,tank:A glow:B nomouth beret:B,gun
Showtime Mean Goose,f8f4ea,ff9a3f,wade:A evil bill:o cap:B scarf:B,pace
Sparkly Wicked Queen,353f48,c84a88,dress:A:k:k sk:4 lhair:k crown evil lips cape:B ruff hex:B,beam
Dazzling Jelly Block,a86fe0,e5533c,cubey:A glow:k maw bowler,pull
Glitter Mean Ghost,6ac8ee,3a3b46,ghost:A dhorn:A-1 evil maw bowtie lantern,phase
Shimmering Floating Eye,2f3038,7a4ab8,orb:A halo:B,lift
Showtime Mean Melon,d85a9a,5aa84a,thing:melon:A:g-2:k evil maw helm:s club,bounce
Sparkly Orc Captain,3fc0a8,d8402f,brute:r-1:k:k sk:A spikedh glow:r+2 under rag:B skullb sword,rush
Dazzling Wicked Cup,353f48,c84a88,thing:cup:A:k:k one grinz drips:g rag:B,lob
Glitter Cave Leech,c0384a,9ac84f,slug:A evil maw horn:B tents:A-1,lurk
Shimmering Cruel Prince,c0384a,d8d4cc,tall:A:w:k sk:2 bhair:y iron evil grinz cape:B ruff sword,cast
Showtime Wraith,3a4a80,b8322f,ghost:A-1 hood:A-3 glow:w nomouth tents:A-2 scythe,stalk
Sparkly Ink Squid,c84a88,f6dc7a,octo:A top glow:B nomouth spots:B,lift
Dazzling Troll,5a9ae8,f08a2c,ogre:A sk:A elf:A weeds one under loin bone,brawl
Glitter Spitting Cobra,2f8f94,e5533c,snake:A hood:A-1 glow:r+2 fangs spit crest:B,lob
Shimmering Strider Mech,ff9a3f,e5533c,mech:A glow:B grinz horn:s,plod
Showtime Evil Puppet,f6dc7a,6ab0f0,kid:A:B:r sk:u+4 curls:r evil:w grinz buttons chains balloon:k,ape
Sparkly Poison Pear,ffd75a,d8402f,thing:pear:A:k:k evil lick hag potion,lob
Dazzling Sky Ray,5a9ae8,ffd75a,ray:A glow:B grinz,zip
Glitter Ghost Pirate,3fc0a8,f2c53a,ghost:A pirate:k eyepatch beard:A+3 sash sword,float
Shimmering Poison Spirit,6a3f9a,353f48,wisp:A evil maw horn:B,aura
Showtime Bridge Troll,a8b4c4,f08a2c,ogre:A sk:A weeds:g-1 eyes3 under wart loin:u spear,plod
Sparkly Sour Milk,9ac84f,f2ecdc,thing:carton:A:k:k glow:r+2 lick drips:g+1 dagger,sticky
Dazzling Tree Titan,3a3b46,b8322f,ent:A evil under crown moss,bosswalk,2.1
=fur|Fuzzy fur
Bushy Ogre,6f4a30,2f3038,ogre:A sk:A bun:k glow:y maw mouthb bone,plod
Fuzzy Saw Wheel,9ac84f,d8803a,sawb:A eyes3 maw,crawl
Fluffy Rattler,f6dc7a,353f48,snake:A horn:B-1 evil lick spots:B,back
Shaggy Bandit,46588f,353f48,kid:A:u:k sk:3 bandana scarfm:B evil sash sack,walk
Tufted Ghost Slime,d8d4cc,6ab0f0,blob:A halo:B eyes6:B lick flyw,fly
Bushy Grim Reaper,27345a,3f8a4f,robe:A-2 sk:w-1 hood:A-2 socket:B+2 batw:k collar:B scythe,float
Fuzzy Bad Pixie,ff9ac8,ffd75a,imp:A flyw:B lhair:B elf:A evil grinz tutu:B hex:B,circle
Fluffy Corn Creep,ff9a3f,2f3038,thing:corn:A:g-2:g-3 evil grinz scythe,back
Shaggy Cyclops,2f5fb0,ffd75a,ogre:A sk:A curls:B one under loin club,plod
Tufted Stale Loaf,f2c53a,3a3b46,thing:loaf:A:k:k eyebag under,brawl
Bushy Kitchen Roach,3a3b46,8fdcff,bug:A ant:A-2 shades grinz bowler,trot
Fuzzy Highway Robber,46588f,c0384a,tall:A:k:k sk:1 lhair:o fedora:k bmask cape:B belt blaster,thief
Fluffy Bone King,f8f4ea,3f8a4f,robe:B-2:k:k sk:A iron:y socket:B+3 cape:B-1 ribs hex:B,beam
Shaggy Sea Mine,2f3f6a,f2c53a,mine:A one frown,lift
Tufted Imp,e5533c,ffd75a,imp:A horn glow:y+3 fangs tdevil batw trident,swoop
Bushy Swamp Croc,9ac84f,f6dc7a,low:A spines:B glow:B jaws:A+1 weeds,rush
Fuzzy Sky Mine,46588f,c0384a,mine:A glow:B nomouth lure:B,float
Fluffy Pirate Raider,b88a58,f6dc7a,coat:A:k:k sk:4 bandana evil grinz belt axe,brawl
Shaggy Acorn Thug,6f4a30,b8322f,thing:acorn:A:k:k bmask under rag:B hammer,brawl
Tufted Fire Drake,2f8f94,ffd75a,rex:A dwing:B crest:B evil snout:A+1 fangs tspike belly:B+2 spk,swoop
Bushy Banshee,f8f4ea,5a9ae8,dress:A:k:A sk:A+2 lhair:B evil:B maw rag:A-2 tutu:A-1 hex:B,haunt
Fuzzy Little Meteor,d8402f,f2c53a,mine:A:A-1 glow:B maw crackb:B,dive
Fluffy Gremlin,2f8f94,d85a9a,imp:A elf evil grinz tthin crest wrench,thief
Shaggy Mouldy Cheese,5aa84a,3f78d6,haunt:cheese:A:k:k one grinz drips:g dagger,aura
Tufted Werewolf Chief,a8b4c4,e8b02f,were:A cat:A evil snout:A+2 fangs tbush:A rag:B skullb scar claws,bossrush,2.2
=denim|Denim
Double-Denim Boggart,9a9aa8,3f8a4f,imp:A mohawk horn evil grinz loin:B bone,shy
Stonewashed Guard Robot,3a3b46,f2c53a,bot:A:A-2:k glow:B grinz ant:s chains sawh,walk
Riveted Razor Raptor,2fa89a,3f78d6,rex:A mohawk:B evil snout:A+1 maw tspike stripes:B spines:B claws scar,leap
Indigo Smuggler,8a5a34,f2c53a,coat:A:u:k sk:2 braid:y cap shades stache:y sack belt bag,walk
Faded Eye Slime,f08a2c,3f78d6,blob:A eyes6:B maw tents:A-1,beam
Double-Denim Flying Skull,d8d4cc,7ad4e0,skul:A dhorn scar,bounce
Stonewashed Storm Cloud,9a9aa8,f2c53a,storm:A glow:B frown,rain
Riveted Spore Puff,c84a88,f8f4ea,mine:A:B evil lick shroomc:B,drift
Indigo Kobold,d8803a,e8b02f,hunch:u-2 sk:A horn:B glow:y hsnout:A+1 tdevil belt pickx,trot
Faded Bad Burger,ffd75a,7fc05a,thing:burger:A:k:k one maw dhorn,grow
Double-Denim Armoured Snail,e0702a,b8322f,snail:A evil grinz helm:s,roll
Stonewashed Burglar,3a3b46,f2ecdc,kid:A:k:k sk:3 cap:k bmask grinz lines:w sack,thief
Riveted Skull Bat,d8d4cc,353f48,skul:A dwing:B dhorn:B-1 scar,stalk
Indigo Deep Raider,5a9ae8,ffd75a,mer:B-1 sk:A+1 fins:B evil maw armor:s-2 spear,stalk
Faded Minotaur,353f48,e8b02f,were:A fhorn:w glow:r+2 hsnout:A+2 ring tthin skullb hammer,rush
Double-Denim Horned Lizard,8a5a34,f2c53a,low:A dhorn:B rhino:B evil hsnout:A+1 spines:B tspike cracks scar,rush
Stonewashed Rust Bot,5aa84a,f2c53a,bot:A:s-2:k glow:B maw moss club,hunt
Riveted Poacher,5aa84a,8a5a34,kid:A:u:k sk:1 braid:u-3 straw monocle beard:u-3 quiver net,shoot
Indigo Mean Pineapple,d8803a,e5533c,thing:pine:A:k:k shades grinz spk keg,brawl
Faded Lightning Sprite,f6dc7a,f8f4ea,imp:A spiky:B evil grinz boltc:B batw:B hex:y,dive
Double-Denim Bone Hound,d8d4cc,9a9aa8,quad:A cat:A socket snout:A+1 ribs tthin:A spines:A-1 scar,rush
Stonewashed Rock Golem,8a5a34,f2c53a,rock:A:A-1 glow:B maw cracks crest:A+1,plod
Riveted Snow Beast,6ab0f0,b8ecff,ogre:A sk:A dhorn:B-2 glow:B fangs moss:w loin:B claws:B,chill
Indigo Cursed Doll,b8322f,e4dcc8,dress:A:w:k sk:4 lhair:u evil:w grinz apron hex,ape
Faded Wizard Tyrant,27345a,7ad4e0,robe:A sk:1 lbeard:k+2 wiz:A-1 glow:B cape:B collar:B skullst,bossfly,2.3
=tartan|Tartan
Plaid Werewolf,7b4f33,be6f39,were:A cat:A glow:y snout:A+2 fangs tbush:A vest:r-1 claws,hunt
Checked Spring Bot,6d41a5,2d2b37,spring:A glow:B+3 frown party,bound
Highland Fire Salamander,c5622b,e0ba54,low:A fire:B glow:k spots:B spines:B lick crackb:y scar,shoot
Woven Dark Knight,2d2b37,a32c2f,brute:A:A-1:k sk:A-2 helm:A-1 glow:B nomouth cape:B armor:A+1 spk:A mace,brawl
Clan Slime,d3782d,d8bf70,blob:A evil lick bow,walk
Plaid Bone Snake,d5ccc4,7f51db,snake:A socket:B+2 fangs iron scar,lurk
Checked Cave Bat,323845,e086b3,bat:A big:A glow:B maw collar:B,swoop
Highland Snap Flower,60388b,d8bf70,snap:A evil leaf,pop
Woven Gargoyle,3b69bf,898697,were:A horn:A+3 evil under batw:A-2 tdevil cracks claws,guard
Clan Smashed Bottle,644130,443e4f,haunt:bottle:A:k:k eyepatch maw cane:s,dive
Plaid Acid Slug,e086b3,443e4f,slug:A ant:A-1 glow:B spit maw,lob
Checked Spiked Knight,959caf,a32c2f,stout:A-1:k:k sk:A spikedh:A glow:y nomouth spk:A-1 armor:A mace,thorn
Highland Grave Hand,7f889e,a37852,haunt:hand:A one grinz chains,lurk
Woven Drowned Sailor,3b784b,c9493a,coat:w-2:n-1:k sk:A+2 hu:A sailor:w-1 evil:w beard:g-1 moss oar,hunt
Clan Fire Fiend,be382f,d8bf70,were:A dhorn:k+1 fire:o glow:y+4 maw dwing:k+2 crackb:y mace,beam
Plaid Basilisk,72a754,e0ba54,low:A iron eyes3:r+2 jaws:A+1 spines:B,ring
Checked Laser Bot,c9bfb3,72a754,tall:A:A-1:k sk:A-1 helm:A glow:B nomouth core:B blaster,homing
Highland Night Archer,6d41a5,72a754,tall:A:k:k sk:3 lhair:k+1 hood:B evil scarfm:B quiver belt bowa,stalk
Woven Blue Snapper,52ada2,e086b3,snap:A eyes3 horn:w scar,lob
Clan Vampire Bat,60388b,dad3d0,bat:A:B-2 cat:A glow:y+3 fangs bowtie,dive
Plaid Scarecrow,7b4f33,aa3246,tall:u-1:u:u sk:y+3 straw:y-2 glow:o sew grinz patch trident:s,ape
Checked Lava Golem,a32c2f,c5622b,rock:A:A-1 evil maw crackb:B core:B dhorn:A-1,lob
Highland Tusk Brute,7f889e,aa3246,brute:A-2:A-1:A-3 sk:A round:A evil under pignose:A+2 spk cleaver,rush
Woven Biting Chest,6d41a5,e0ba54,thing:chest:A:k:k glow:y+3 maw spikes:B,hop
Clan Dragon King,9561c7,e0863d,drake:A dhorn glow:B jaws:A+1,bossfly,1.9
=tiedye|Tie-dye
Groovy Bog Lurker,7fc05a,8a5a34,ooze:A weeds glow:y+3 maw moss:g-2 tents:g-3 scar,sticky
Festival Saw Bot,76869a,4a4654,mech:A:s-3:k glow:B grinz bolt core:B sawh,rush
Sunburst Cockatrice,e5533c,e8b02f,bird:A comb:r elf:B glow:B hook:y batw:B tspike,jump
Twirly Hired Sword,6f4a30,e5533c,kid:A:u:k sk:1 band scar grinz vest sword,hunt
Swirly Spiky Slime,b8322f,f2ecdc,blob:A spines:B crest:B evil maw,hop
Groovy Haunted Armour,2f3038,7fc05a,brute:A:A-1:A-2 sk:k helm:A glow:B nomouth armor:A+1 rag:B mace scar,phase
Festival Crooked Crow,8f9db0,c0384a,bird:A top evil hook:B collar,swoop
Sunburst Thorn Walker,2fa89a,c84a88,ent:A-1 spikes:B glow:B maw spines:B scar,thorn
Twirly Mud Lump,a8703f,5aa84a,ooze:A drips:A-2 evil lick core:o,split
Swirly Cursed Book,27345a,e8b02f,haunt:booky:A:k:k eyes3 lick wiz:k+1 batw:A-2,beam
Groovy Shield Bug,6ab0f0,9a9aa8,bug:A ant:k evil mand plates:B spikedh,thorn
Festival Henchman,e5533c,e8b02f,brute:A:k:k sk:4 beanie evil stache:o bowtie blaster,shoot
Sunburst Patchwork Brute,3fc0a8,f2c53a,brute:k+2:n-1:k sk:A+1 short:k evil:w under sew sewb bolt:s chains hammer,plod
Twirly Fish Soldier,9a9aa8,f6dc7a,rex:A:A-1:A-2 sk:A fins:B fin:B evil maw armor:s-1 mace,jump
Swirly Lizard Raider,3fc0a8,d8402f,rex:A spines:B band evil snout:A+1 fangs tspike armor:s-2 sword spk,hunt
Groovy Chimera,ff9a3f,e5533c,quad:A mane:B ram:w-1 evil snout:A+2 maw batw:B tdevil hoof:k,beam
Festival Robot Hound,e5533c,b8ecff,quad:A ant:s visor:B snout:A+2 fangs tspike plates:A-2 hoof:k,leap
Sunburst Big Bruiser,ff9a3f,4a4654,brute:A:n:k sk:2 mohawk scar under chains hammer,brawl
Twirly Poison Shroom,2fa89a,f2c53a,thing:shroom:A:B:k eyes3 lick,walk
Swirly Harpy,8e5cf7,d8803a,bird:A spiky:B evil maw tplume:B tiara,swoop
Groovy Skeleton,f2ecdc,c0384a,kid:A:A-1:A-2 sk:A socket ribs iron belt mace,back
Festival Ice Golem,2f5fb0,f8f4ea,rock:A:A-1 evil maw shards:A+3 crest:A+3,chill
Sunburst Rat Crook,a8703f,d8402f,critter:A big:A bandana bmask hsnout:A+1 tthin:m vest:B sack,trot
Twirly Cursed Candle,4a4654,ff9a3f,thing:candle:A:k:k evil maw chains,hunt
Swirly Ogre Chief,b88a58,f6dc7a,ogre:A sk:A boneh evil tusks spk skullb rag:B axe,bosswalk,2.1
=clay|Clay
Kneaded Boar Warrior,4a4654,b8322f,brute:A:A-1:k sk:A cat:A hmane:B scar pignose:m-2 tusks spk axe,bull
Molded Robot Spider,46588f,9ac84f,spider:A glow:B nomouth ant:s,crawl
Putty Rhino Rammer,9a9aa8,c0384a,bulk:A rhino cat:A evil hsnout:A+1 tthin armor:s helm:s-1,grind
Squishy Masked Ninja,6a3f9a,c0384a,tall:A:A-1:k sk:2 exec:A-1 evil:w nomouth belt sword,leap
Thumbed Royal Slime,a86fe0,ffd75a,blob:A tiara evil grinz medal,bound
Kneaded Skeleton Archer,a8b4c4,d8402f,tall:A:A-1:A-2 sk:A socket:y+2 ribs feather quiver belt bowa,back
Molded Night Owl,3a4a80,f08a2c,bird:A tuft:A glow:B hook:y spk,swoop
Putty Wicked Gourd,e4dcc8,8e5cf7,haunt:gourd:A:k:k glow:r+2 maw batw:k lantern,haunt
Squishy Crow Crook,27345a,e0702a,bird:A fedora bmask hook:B scarf,thief
Thumbed Evil Clock,9ac84f,f6dc7a,thing:clocky:A:k:k evil maw scythe,hop
Kneaded Web Spinner,b88a58,c0384a,spider:A eyes6:y fangs,hop
Molded Warlock,6a3f9a,9ac84f,coat:A sk:1 goatee:o-2 hood:A-1 evil medal hex:B,beam
Putty Skeleton Knight,e4dcc8,8e5cf7,kid:k+2:A-1:k sk:A spikedh socket:c+2 rag:B armor:s-3 scythe,back
Squishy Piranha,6ab0f0,d8d4cc,fish:A evil maw crest:B,fly
Thumbed Shark Bruiser,2f5fb0,b8322f,brute:A:A-2:A-3 sk:A fin:A scar maw belly:w hammer,brawl
Kneaded Snapping Turtle,9ac84f,353f48,tort:A scar maw weeds,roll
Molded Robot Crab,5ac8b4,f6dc7a,crab:A glow:B nomouth ant:s,trot
Putty Swamp Witch,6a3f9a,9ac84f,robe:A:k:k sk:g+3 lhair:o hag evil fangs wart rag:B hex:B,swoop
Squishy Grumpy Stump,a8703f,f08a2c,thing:stump:A:A-2:A-3 one maw moss,rush
Thumbed Angry Wasp,b8322f,d8402f,sting:A ant:k glow:r+2 frown,zip
Kneaded Bone Mage,e4dcc8,7a4ab8,robe:B-2 sk:A iron socket:g+3 skullb hex:B,beam
Molded Crystal Golem,9ac84f,d8d4cc,rock:A:A-1 one:B grinz shards:B crest:B,plod
Putty Croc Guard,3f8a4f,ffd75a,rex:A spines:B helm:s evil jaws:A+1 tspike armor:s-2 trident,guard
Squishy Bad Dice,353f48,f2ecdc,haunt:die:A:k:k evil maw cane,bounce
Thumbed Slime Emperor,f07ab8,d8402f,blob:A crown eyes3 maw rag:B,bosshop,2.7
=foil|Foil balloon
Floating-Foil Toad Hexer,b88a58,a86fe0,critter:A wiz:k+1 eyebag:y lick wart rag:B skullst,hop
Party Clockwork Soldier,3a3b46,f2c53a,tall:A:n:k sk:s+2 helm:B glow:y grinz dial spear,guard
Shiny Porcupine Pest,8a5a34,f2ecdc,critter:A spikes:B spines:B glow:r+2 hsnout:A+2 fangs belly:A+3 tspike,ring
Inflated Grave Caller,3a3b46,5aa84a,robe:A-1 sk:w-1 boneh glow:B collar:B skullb scythe,cast
Crinkly Helmet Slime,5ac8b4,76869a,blob:A helm:s glow:k frown,hop
Floating-Foil Zombie,2f8f94,5a9ae8,coat:n-1:u-1:k sk:A+1 sl:A hu:A bald evil:w lick sew patch,hunt
Party Giant Mosquito,3f8a4f,7a4ab8,sting:A ant:A-2 eyes6 lbeak:k scar,zip
Shiny Grumpy Tree,76869a,3f8a4f,ent:A glow:y+3 frown,plod
Inflated Goat Fiend,b88a58,e5533c,were:A dhorn evil hsnout:A+2 goatee:A+3 rag:r-2 scythe,jump
Crinkly Angry Anvil,8a5a34,d8402f,thing:anvil:A:k:k evil grinz helm:s,slam
Floating-Foil Scorpion,f2c53a,3a3b46,scorp:A evil frown crest:B,thorn
Party Hooded Stranger,d8402f,f2c53a,coat:A-1:k:k sk:k exec:A-1 glow:B nomouth sash lantern,lurk
Shiny Zombie Miner,76869a,ffd75a,stout:u-1:n-1:k sk:A+1 hu:A hard:y-1 glow:w maw belt lantern,hunt
Inflated Mean Shark,8f9db0,f2ecdc,fish:A fin:A scar maw bandana:B,zip
Crinkly Fox Trickster,d8d4cc,3f8a4f,critter:A cat:A tuft:B evil snout:A+2 tbush:A+2 collar wand,ape
Floating-Foil Skunk Stinker,3a3b46,f2ecdc,critter:A cat:A tbush:B evil hsnout:A+2 grinz stripes:B belly:B scar,aura
Party Steam Brute,d8402f,f08a2c,rock:A:A-2:k sk:A-1 chimney bowler evil grinz gearc hammer,rush
Shiny Mad Inventor,f2ecdc,5aa84a,kid:w:n:k sk:1 afro:s+3 brain glasses stache:k+1 apron:u keg,lob
Inflated Cactus Crook,2f8f94,ff9ac8,thing:cactus:A:g-3:u bandana:r bmask stache:k dagger,thorn
Crinkly Dart Fly,2f5fb0,ffd75a,sting:A ant:A-2 goggles:k mand scar,zip
Floating-Foil Zombie Cook,2f8f94,e4dcc8,kid:w-1:k+2:k sk:A+1 hu:A chef:w-1 eyebag maw sew sewb hammer:k+2,hunt
Party Moss Golem,8a5a34,f2c53a,rock:A-2:A-2 sk:A hd:A one under moss:g leaf,brawl
Shiny Weasel Crook,d8803a,4a4654,tall:k+1:u:k sk:A round:A fedora:k bmask hsnout:A+2 fangs vest blaster,shoot
Inflated Haunted Teapot,2fa89a,f2c53a,haunt:teapot:A:k:k evil grinz halo:B,shy
Crinkly Skeleton King,e4dcc8,2f5fb0,robe:B-1:k:k sk:A crown socket:B+3 cape:B-2 skullb sword,bosswalk,2.3
=jelly|Jelly
Sticky Hyena Crook,f08a2c,b88a58,critter:A round:A mohawk:B spots:B evil snout:A+1 grinz tstub vest:r-1 club scar,trot
Wobbly-Jelly Hacked Telly,5a9ae8,d85a9a,haunt:telly:A:k:k one maw dhorn hammer,shy
Gummy Fire Hound,3a3b46,d8803a,quad:A horn:B glow:B fire:o hsnout:A+1 fangs tbush:o spines:o hoof:A-3 spk,rush
Fruity Bad Clown,3fc0a8,b8322f,kid:A:B:r sk:w afro:g evil clown grinz dots mace,lob
Jiggly Ooze Man,5aa84a,f6dc7a,ooze:A dhorn:A+2 glow:y+3 maw skullb,sticky
Sticky Mummy,d8d4cc,7ad4e0,brute:A:A-1:A-1 sk:A wraps wrapb evil:B+3 nomouth collar:y bone,back
Wobbly-Jelly Dust Moth,d8d4cc,a86fe0,bug:A flyw:B ant:A-2 glow:B mand mane:A+3 scar,fly
Gummy Rotten Onion,9ac84f,4a4654,thing:onion:A:k:k glow:r+2 lick,hunt
Fruity Vulture Scout,8a5a34,c84a88,bird:A collar:w goggles:u evil hook:y-1 rag:A-2,circle
Jiggly Spiteful Jar,d85a9a,2f3038,thing:jar:A:k:k evil lick tents:A-1,lob
Sticky Horn Beetle,b8322f,ffd75a,bug:A rhino:B evil mand ant:k stripes:B,rush
Wobbly-Jelly Plague Doctor,2f3038,7fc05a,robe:A-2:k:k sk:k hood:k plague sack medal potion:g,cast
Gummy Ghoul,9ac84f,6f4a30,hunch:u-2 sk:A+2 elf:A weeds:k evil:w maw chains bone,hunt
Fruity Angler,a8703f,ffd75a,fish:A lure glow:w maw crest:B,stalk
Jiggly Wolf Soldier,2f3f6a,c0384a,kid:A-2:k:k sk:A cat:A helm:s-1 evil snout:A+2 fangs tbush:A armor:s-1 shield:B,guard
Sticky Grim Wolf,3a3b46,c0384a,quad:A cat:A glow:B snout:A+2 fangs tbush:A scar,hunt
Wobbly-Jelly Mad Phone,e4dcc8,7fc05a,thing:phone:A:k:k evil grinz blaster,boing
Gummy Headsman,2f3038,b8322f,brute:A-1:k:k sk:1 exec:B-2 evil:w nomouth chains cleaver,rush
Fruity Turnip Terror,6a3f9a,e5533c,thing:root:A:A-2:A-3 eyes3 grinz spear,jump
Jiggly Flying Eye,6ab0f0,c0384a,orb:A flyw horn:A-2,stalk
Sticky Vampire,6a3f9a,e8b02f,kid:A-1:k:k sk:w-1 short:k elf:w-1 evil:r+3 fangs batw:k ruff hex:r,cast
Wobbly-Jelly Sand Golem,a8703f,b8322f,ooze:A:A-1 evil frown iron chains,plod
Gummy Two-Headed Ogre,5aa84a,c0384a,twin:A sk:A dhorn evil under loin axe,plod
Fruity Haunted House,2f3038,f2ecdc,haunt:house:A:k:k glow:y+3 grinz dhorn,phase
Jiggly Two-Headed Giant,e5533c,e8b02f,twin:A sk:A iron evil maw chains hammer,bossrush,2
=ginger|Gingerbread
Iced Goblin,b06e36,a86fe0,hunch:n sk:A elf:A evil grinz scarf bone,trot
Frosted Cranky Camera,b9773c,ff9ad0,thing:cam:A:k:k evil frown hex:y,shoot
Spiced Razorback,a8683a,57c27a,bulk:A cat:A spikes:B spines:B evil pignose:m-2 tusks tcurl scar spk,rush
Biscuit Jailer,c88a48,8fe0c0,brute:w:k:k hd:A hu:A cap:A-2 evil stache:B belt club,guard
Crunchy Tar Blob,b06e36,ffffff,blob:A drips:A+2 eyes6:B maw,lurk
Iced Wailing Ghost,b9773c,a86fe0,ghost:A-1 veil glow:B-1 maw rag:A,haunt
Frosted Floating Eye,a8683a,ff9ad0,orb:A drips:A-2,lift
Spiced Mean Melon,c88a48,57c27a,thing:melon:A:g-2:k one grinz,roll
Biscuit Goblin Archer,b06e36,8fe0c0,hunch:u-1 sk:A elf:A band evil under belt bowa,shoot
Crunchy Cursed Bell,b9773c,ffffff,thing:bell:A:k:k evil grinz dhorn batw:B,slam
Iced Soldier Ant,a8683a,ffd23f,kid:A:A-2:k sk:A ant:A-1 spikedh evil mand armor:s-1 spear,hunt
Frosted Spy Captain,c88a48,ff5f6a,tall:A:k:k hd:A hu:A lhair:A-2 monocle stache:A-2 tie bag:k,shoot
Spiced Mean Ghost,b06e36,57c27a,ghost:A iron glow:B grinz collar hex,phase
Biscuit Sting Jelly,b9773c,8fe0c0,jelf:A eyes3 maw drips:A+2,lift
Crunchy Goblin Bomber,a8683a,ffffff,hunch:k+2 sk:A elf:A pot evil grinz belt keg,lob
Iced Angry Bull,c88a48,ffd23f,bulk:A bull:w glow:B hsnout:A+2 ring tthin hoof:k,rush
Frosted Flying Saucer,b06e36,ff5f6a,haunt:saucer:A one grinz ant:g+2,cloud
Spiced Saboteur,b9773c,a86fe0,tall:A-1:k:k sk:k hard:B gas jet pouch wrench,lob
Biscuit Poison Pear,a8683a,ff9ad0,thing:pear:A:k:k eyes3 maw fedora:k dagger,cast
Crunchy Sky Ray,c88a48,ffffff,ray:A eyes3 frown horn:B,zip
Iced Wraith,b06e36,ffd23f,ghost:A-1 exec:A-2 glow:B nomouth tents:A-2 hex:B,stalk
Frosted Metal Golem,b9773c,ff5f6a,rock:A:A-1 visor:B nomouth core:B bolt,guard
Spiced Hobgoblin,a8683a,a86fe0,kid:u-2:u:k sk:A elf:A horn:w evil fangs chains axe,walk
Biscuit Boot Stomper,c88a48,ff9ad0,haunt:boot:A:k:k evil maw spikes:B spk,slam
Crunchy Iron Giant Mech,b06e36,57c27a,mech:A glow:B maw spikedh chimney,bosswalk,2.1
=beads|Fuse beads
Ironed Orc,3fc0a8,8a5a34,brute:u-1:u:k sk:A horn:w evil tusks chains cleaver,brawl
Pegboard Rogue Rocket,353f48,9a9aa8,haunt:rocket:A evil grinz helm:s,zip
Melted-Bead Sewer Rat,6f4a30,d85a9a,critter:A big:A glow:r+2 hsnout:A+1 fangs whisk tthin:m-1 scar,crawl
Pony Torch Goon,d8803a,353f48,kid:A:u:k sk:3 hood evil grinz vest torch,walk
Beaded Acid Blob,3f8a4f,7a4ab8,blob:A drips:A-2 glow:B-1 spit lick,lob
Ironed Ghost Pirate,a8b4c4,d8402f,ghost:A bandana:B socket grinz chains cane:s,float
Pegboard Bad Pixie,7fc05a,3a3b46,imp:A batw spiky:B elf:A evil grinz dagger,circle
Melted-Bead Corn Creep,7a4ab8,d8402f,thing:corn:A:g-2:g-3 shades maw cap:B spear,hunt
Pony Orc Captain,a8703f,f2c53a,brute:r-1:k:k sk:A iron glow:r+2 under rag:B sash axe,rush
Beaded Barrel Brute,9a9aa8,f2ecdc,thing:barrel:A:k:k evil grinz keg,brawl
Ironed Mantis,9ac84f,c0384a,mant:A ant:A-1 evil fangs,stalk
Pegboard Ice Raider,6ab0f0,9a9aa8,kid:A:n:k sk:1 braid:s+2 viking evil scarfm:B belt axe:c+3,guard
Melted-Bead Grim Reaper,a8703f,b8322f,robe:A-2 sk:w-1 hood:A-3 socket:B+2 batw:k chains scythe:B+2,float
Pony Kraken Spawn,46588f,d8803a,octo:A evil mand iron,float
Beaded Troll,7fc05a,f07ab8,ogre:A sk:A elf:A curls:B one maw moss hammer,brawl
Ironed Bad Badger,76869a,e4dcc8,critter:A round:A stripes:w evil snout:A+2 fangs tstub vest:B claws,brawl
Pegboard Bad Battery,353f48,f2ecdc,thing:battery:A:k:k evil maw bolt hex:y,hunt
Melted-Bead Sky Raider,b88a58,c0384a,kid:A:u:k sk:4 helm:s evil scarfm jet:B belt sword,bomb
Pony Acorn Thug,e0702a,3a3b46,thing:acorn:A:k:k scar grinz chains axe,jump
Beaded Fire Drake,b8322f,f08a2c,rex:A dwing:B dhorn:B-1 evil snout:A+1 fangs tdevil belly:B+2 spk,swoop
Ironed Bone King,e4dcc8,7a4ab8,coat:B-2:k:k sk:A crown socket:B+3 cape:B-1 collar:y skullst,cast
Pegboard Fire Spirit,c0384a,f6dc7a,wisp:A evil grinz,dive
Melted-Bead Bridge Troll,a8703f,8a5a34,ogre:A sk:A shroomc eyes3 under wart moss:g lantern,plod
Pony Grim Moon,7ad4e0,6ab0f0,haunt:moon:A glow:B grinz,beam
Beaded Spider Queen,d8402f,f2c53a,spider:A eyes6 fangs crown spines:B,bossleap,2.3
=bricks|Toy bricks
Snap-Together Ogre,ff9a3f,b8322f,ogre:A sk:A horn:w glow:y fangs mouthb cleaver,rush
Clicky Junk Robot,f08a2c,d8402f,bot:A:s-3:k glow:B maw pot patch wrench,split
Baseplate Cave Bear,353f48,ff9a3f,bulk:A round:A evil snout:A+2 maw scar tstub spines:A-2,plod
Brickbuilt Space Raider,f2ecdc,d8402f,kid:A:A-2:k sk:g+2 phones evil nomouth zip blaster,fly
Studded Jelly Block,f6dc7a,e5533c,cubey:A evil grinz iron,plod
Snap-Together Banshee,3f8a4f,7a4ab8,dress:A:k:A sk:A+2 weeds:B evil:B maw rag:A-2 fringeb claws,shy
Clicky Storm Cloud,27345a,e8b02f,storm:A evil maw scar,rain
Baseplate Spore Puff,3f8a4f,e0702a,mine:A:B one frown leaf,drift
Brickbuilt Cyclops,2f8f94,b8322f,ogre:A sk:A uni:w one fangs chains bone,lob
Studded Scorched Sun,f08a2c,d8402f,haunt:sunny:A glow:r grinz,rise
Snap-Together Cave Centipede,f08a2c,f2c53a,pillar:A ant:B eyes6 mand,trot
Clicky Cruel Cook,f2ecdc,d8402f,kid:w:k:k sk:y chef lhair:o evil grinz apron:w cleaver,hunt
Baseplate Flying Skull,e8b02f,e5533c,skul:A iron scar,bounce
Brickbuilt Claw Crab,2fa89a,f2ecdc,crab:A evil grinz helm:s,trot
Studded Imp,a86fe0,2f3038,imp:A fhorn evil fangs tdevil dwing hex,fly
Snap-Together Night Panther,46588f,c0384a,quad:A cat:A glow:B fangs whisk:s tthin:A spines:B scar,leap
Clicky Evil Toaster,2fa89a,d8402f,thing:toast:A:k:k evil grinz bolt trident:s,hop
Baseplate Wild Fighter,8a5a34,f2c53a,kid:A:u:u sk:y spiky band evil grinz scar spk club,rush
Brickbuilt Mean Pineapple,3f8a4f,2f3038,thing:pine:A:k:k eyepatch maw chains axe,ring
Studded Lightning Sprite,b8ecff,ffd75a,imp:A crest:B glow:w grinz boltc:B batw:B hex:B,dive
Snap-Together Skull Bat,f8f4ea,a86fe0,skul:A batw:B cat:B scar,stalk
Clicky Water Spirit,3f78d6,8fdcff,wisp:A glow:n maw,rise
Baseplate Gremlin,3f8a4f,7a4ab8,imp:A tuft eyes3 lick tthin crest keg,jump
Brickbuilt Cursed Gem,3f78d6,f2ecdc,thing:gemy:A:k:k eyes3 grinz rag:k,bounty
Studded Kraken Lord,b8322f,ffd75a,octo:A evil maw pirate tents:A-1,bossfly,2.5
=bubble|Soap bubble
Soapy Boggart,b0f0e0,ffd070,imp:A weeds elf evil grinz loin:B claws,lurk
Poppable Spy Drone,ffe0c0,8fb8f0,drone:A party,stalk
Floaty Mean Goose,ffb0c8,d0a0f0,bird:A evil bill:o helm:s collar,pace
Foamy Gate Guard,b8f0c8,b8a0f0,kid:A:n:k hd:A hu:A spikedh evil stache:B plates shield:B,plod
Iridescent Ghost Slime,e0b8ff,a8e8b0,blob:A veil eyes6:B lick flyw,shy
Soapy Bone Hound,b0f0e0,ff9ad0,quad:A cat:A socket snout:A+1 ribs tthin:A spines:A-1 spk,back
Poppable Cave Bat,ffe0c0,ffe08a,bat:A elf:A glow:B fangs scar,fly
Floaty Snap Flower,ffb0c8,ffc8e0,snap:A one crest:B,pop
Foamy Kobold,b8f0c8,f0a0c8,hunch:u-2 sk:A crest glow:y hsnout:A+1 tdevil vest torch,shoot
Iridescent Killer Kite,e0b8ff,a8d8a0,haunt:kitey:A evil grinz dhorn,stalk
Soapy Flea Jumper,b0f0e0,90d8d0,bug:A crest:B glow:B mand,jump
Poppable Rocket Goon,ffe0c0,a0d0ff,stout:A:k:k hd:A hu:A goggles:k evil frown jet:B boltc keg,zip
Floaty Bone Snake,ffb0c8,90c0e0,snake:A socket:B+2 fangs crest:A-1 scar,back
Foamy Shock Eel,b8f0c8,d0a0f0,serp:A crest:B glow:B maw spines:B,zip
Iridescent Minotaur,e0b8ff,b8a0f0,were:A dhorn evil hsnout:A+2 ring tthin loin mace,rush
Soapy Spitting Cobra,b0f0e0,a8e8b0,snake:A frill:B glow:r+2 fangs spit stripes:B,lob
Poppable Gun Turret,ffe0c0,ff9ad0,gun:A one nomouth ant:s,gun
Floaty Biker Goon,ffb0c8,ffe08a,stout:A-1:n:k hd:A hu:A lbeard:A-2 helm:k evil chains mace,trot
Foamy Blue Snapper,b8f0c8,ffc8e0,snap:A evil scar,pop
Iridescent Vampire Bat,e0b8ff,f0a0c8,bat:A:B-2 elf:A evil:r+3 fangs iron,dive
Soapy Grave Hand,b0f0e0,a8d8a0,haunt:hand:A evil maw moss,lurk
Poppable Wind Spirit,ffe0c0,90d8d0,wisp:A evil grinz halo:B,circle
Floaty Snow Beast,ffb0c8,a0d0ff,ogre:A sk:A curls:A-1 glow:B fangs moss:w chains bone,chill
Foamy Junk Bag,b8f0c8,90c0e0,thing:bagy:A:k:k evil grinz fish bone,hunt
Iridescent Snapper Mother,e0b8ff,ffb080,snap:A eyes3 iron:y scar,bossgun,2
=marble|Marble statue
Plinth Werewolf,e6e0d4,d8b04a,were:A tuft:A evil snout:A+2 fangs tbush:A scarf claws,leap
Chiselled Battle Tank,f4f1ea,d8b04a,tank:A evil frown,homing
Alabaster Rattler,ece8de,d8b04a,snake:A crest:B evil lick spots:B,back
Gallery-Stone Sand Raider,f8f4ee,d8b04a,coat:A:u:u hd:w hu:w cone glow:w scarfm:B quiver spear,lurk
Polished Eye Slime,e6e0d4,d8b04a,blob:A one:B lick lure,ring
Plinth Scarecrow,f4f1ea,d8b04a,kid:u-1:u:u sk:y+3 straw:u glow:o sew grinz overall torch,boing
Chiselled Crooked Crow,ece8de,d8b04a,bird:A crestf:A-1 glow:B beak:o scarf,bomb
Alabaster Thorn Walker,f8f4ee,d8b04a,ent:A-1 spikes:B antler:g-2 glow:B maw spines:B scar,ring
Gallery-Stone Gargoyle,e6e0d4,d8b04a,were:A cat:A glow:B under batw:A-2 tdevil collar spear,swoop
Polished Cold Flake,f4f1ea,d8b04a,haunt:flake:A:n:k evil frown iron:s hex:c,drift
Plinth Burrow Worm,ece8de,d8b04a,worm:A dhorn:B-1 eyes3 maw cracks,pop
Chiselled Swamp Raider,f8f4ee,d8b04a,kid:A:g-3:k hd:w hu:w hood:g-2 evil beard:g-1 moss trident,lurk
Alabaster Haunted Armour,e6e0d4,d8b04a,brute:A:A-1:A-2 sk:k knights:A glow:B nomouth armor:A+1 spk:A-1 axe scar,guard
Gallery-Stone Spike Puffer,f4f1ea,d8b04a,mine:A:B fins:B glow:k maw,grow
Polished Fire Fiend,ece8de,d8b04a,were:A fhorn:k+2 fire:o glow:y+4 maw dwing:k+2 crackb:y hex:o,haunt
Plinth Swamp Croc,f8f4ee,d8b04a,low:A spines:B evil jaws:A+1 scar,rush
Chiselled Strider Mech,e6e0d4,d8b04a,mech:A eyes3:B grinz,lob
Alabaster Wicked Queen,f4f1ea,d8b04a,robe:A:k:k hd:w hu:w bhair:r-2 crown evil lips rag:B medal staff,cast
Gallery-Stone Poison Shroom,ece8de,d8b04a,thing:shroom:A:B:k glow:B fangs,walk
Polished Harpy,f8f4ee,d8b04a,bird:A lhair:B evil maw tplume:B,circle
Plinth Patchwork Brute,e6e0d4,d8b04a,ogre:k+2:n-1:k sk:A+1 bald:A evil:w under sew sewb scar chains bone,brawl
Chiselled Shadow Spirit,f4f1ea,d8b04a,wisp:A glow:B maw hood:A-2,stalk
Alabaster Tusk Brute,ece8de,d8b04a,brute:A-2:A-1:A-3 sk:A round:A evil under pignose:A+2 plates club,rush
Gallery-Stone Bad Hydrant,f8f4ee,d8b04a,thing:hydrant:A:k:k evil spit helm:s wrench,guard
Polished Storm Lord,e6e0d4,d8b04a,storm:A evil grinz crown,bossfly,2.3
=wood|Carved wood
Whittled Bog Lurker,85a86c,c48851,ooze:A weeds evil maw moss:g-2 scar,sticky
Timber Saw Wheel,4c474d,b6734a,sawb:A glow:B maw scar,grind
Knotty Razor Raptor,d39761,6b8db8,rex:A crestf:B evil snout:A+1 maw tspike stripes:B spines:B claws scar,leap
Oaken Cruel Prince,624779,daca8f,kid:A:w:k sk:3 short:k+1 iron evil grinz cape:B sash cane,cast
Carpentered Slime,5ea696,ded9ce,blob:A one grinz drips:A+2,split
Whittled Skeleton,ded9ce,b45e4f,tall:A:A-1:A-2 sk:A socket:g+3 ribs rag:B spear,back
Timber Night Owl,3f3d41,d39761,bird:A tuft:A glow:B hook:y spk scar,stalk
Knotty Wicked Gourd,c48851,9774b3,haunt:gourd:A:k:k glow:y+3 grinz iron rag:B scythe,haunt
Oaken Mud Lump,916f51,c48851,ooze:A antler:u one lick core:o,split
Carpentered Castle Crusher,624779,974750,thing:castle:A:A-2:k evil grinz iron mace chains,plod
Whittled Fat Grub,c8c3bd,b48055,pillar:A evil maw ant:A-2,grow
Timber Evil Puppet,c8c3bd,974750,kid:A:B:r sk:u+4 cap:B evil:w grinz buttons chains dagger,back
Knotty Skeleton Archer,ded9ce,b45e4f,tall:A:A-1:A-2 sk:A socket:g+3 ribs hood:B quiver sash bowa,shoot
Oaken Sea Serpent,624779,b48055,serp:A dhorn:B-1 glow:B snout:A+1 maw beard:B,wave
Carpentered Lizard Raider,b6734a,d2b564,rex:A spines:B crest:B evil snout:A+1 fangs tspike plates spear spk,shoot
Whittled Horned Lizard,d39761,dec57c,low:A fhorn:B rhino:B evil hsnout:A+1 spines:B tspike cracks spk,rush
Timber Sky Mine,507a56,90413e,mine:A one:B grinz ant:s,lift
Knotty Bandit,b45e4f,353336,coat:A:u:k sk:1 hood scarfm:B evil belt dagger,thief
Oaken Grumpy Stump,795c44,d39761,thing:stump:A:A-2:A-3 glow:y+3 maw club scar,plod
Carpentered Angry Wasp,d2b564,b45e4f,sting:A ant:k evil frown crown,dive
Whittled Skeleton Knight,ded9ce,9774b3,kid:s-2:A-1:k sk:A spikedh socket rag:B spk scythe,guard
Timber Poison Spirit,98b16a,624779,wisp:A socket:B lick horn:B,float
Knotty Rat Crook,353336,c681a3,critter:A big:A fedora:k bmask hsnout:A+1 tthin:m scarf key,trot
Oaken Wicked Cup,974750,daca8f,haunt:cup:A:k:k evil maw batw,haunt
Carpentered Skull Lord,ded9ce,6f528f,skul:A fire:B batw:B,bossswoop,2.4
=ice|Ice sculpture
Glacial Boar Warrior,7fc0f0,c8b8ff,brute:A:A-1:k sk:A cat:A hmane:B scar pignose:m-2 tusks skullb mace,bull
Icy Guard Robot,a8d8f8,a0f0e0,bot:A:A-2:k visor:B maw chains hammer,guard
Crystal Fire Salamander,d8eefc,f0a8d0,low:A fire:B glow:k spots:B spines:B lick crackb:y spk,shoot
Frozen Highway Robber,b8e8e0,f0a8d0,coat:A:k:k hd:A hu:A top bmask rag:B scarf sword,thief
Frosty Spiky Slime,f0faff,4f7fc8,blob:A spines:B spikes:B eyes3 fangs,thorn
Glacial Bone Mage,5f9fd8,dff4ff,robe:B-2 sk:A hood:B-3 socket ribs skullst,beam
Icy Giant Mosquito,8fd0ff,c8b8ff,sting:A ant:A-2 glow:r+2 lbeak:k goggles:k scar,stalk
Crystal Grumpy Tree,7fc0f0,a0f0e0,ent:A evil maw,shoot
Frozen Crow Crook,a8d8f8,a0f0e0,bird:A hood:B glow:y+3 hook:B collar,circle
Frosty Sour Milk,d8eefc,f0a8d0,thing:carton:A:k:k eyebag maw club,sticky
Glacial Cave Leech,b8e8e0,4f7fc8,slug:A maw horn:B,sticky
Icy Pirate Raider,f0faff,dff4ff,stout:A:k:k hd:A hu:A bhair:A-2 bandana evil beard:A-2 lines:w keg,lob
Crystal Zombie,5f9fd8,c8b8ff,stout:B-1:u-1:k sk:A+1 sl:A hu:A brain eyebag:w lick sew sewb,walk
Frozen Ink Squid,8fd0ff,c8b8ff,octo:A fin:A-1 evil mand,lift
Frosty Shark Bruiser,7fc0f0,a0f0e0,brute:A:A-2:A-3 sk:A fin:A scar maw chains mace,brawl
Glacial Basilisk,a8d8f8,f0a8d0,snake:A crest:B eyes3:r+2 jaws:A+1 spines:B,ring
Icy Rust Bot,d8eefc,4f7fc8,bot:A:s-2:k one:B grinz weeds moss sawh,back
Crystal Smuggler,b8e8e0,dff4ff,stout:A:u:k hd:A hu:A beanie shades beard:B pack:u belt lantern,back
Frozen Cactus Crook,f0faff,dff4ff,thing:cactus:A:g-3:u straw evil stache:k blaster,thorn
Frosty Dart Fly,5f9fd8,c8b8ff,sting:A evil mand scar,wave
Glacial Zombie Miner,8fd0ff,a0f0e0,kid:B-2:n-1:k sk:A+1 hu:A lamp:y-1 evil:w under belt pickx,plod
Icy Little Meteor,7fc0f0,f0a8d0,mine:A:A-1 evil grinz crackb:B,rain
Crystal Croc Guard,a8d8f8,4f7fc8,rex:A spines:B spikedh evil jaws:A+1 tspike skullb mace,guard
Frozen Stale Loaf,d8eefc,4f7fc8,thing:loaf:A:k:k evil maw shroomc:g cleaver,brawl
Frosty Crab Warlord,b8e8e0,dff4ff,crab:A eyepatch grinz pirate,bossleap,2.4
=sand|Sandcastle
Dune Toad Hexer,e0a860,d8604a,critter:A shroomc:B eyebag:y lick wart rag:B staff,hop
Shoreline Spring Bot,d8b070,c0503a,spring:A evil grinz helm:s,jump
Sandpit Cockatrice,c8b080,3f8fa8,bird:A comb:r elf:B glow:B hook:y dwing:B tspike,jump
Sandy Burglar,e8c890,d8604a,tall:A:k:k hd:A hu:A beanie:k bmask grinz lines:w lantern,thief
Beachy Royal Slime,e2bd78,e8a02f,blob:A crown one maw medal,split
Dune Zombie Cook,e0a860,57a05a,kid:w-1:k+2:k sk:A+1 hu:A chef:w-1 evil:w lick sew sewb hammer:k+2,hunt
Shoreline Dust Moth,d8b070,5f8fc0,bug:A flyw:B ant:A-2 glow:B mand scar,wave
Sandpit Rotten Onion,c8b080,e8a02f,haunt:onion:A:k:k eyebag maw,aura
Sandy Goat Fiend,e8c890,57a05a,were:A fhorn glow:y+3 hsnout:A+2 goatee:A+3 rag:r-2 torch,rush
Beachy Mouldy Cheese,e2bd78,5f8fc0,haunt:cheese:A:k:k evil maw shroomc:B spear,aura
Dune Kitchen Roach,e0a860,d8604a,bug:A ant:A-2 evil grinz bowler,thief
Shoreline Poacher,d8b070,c0503a,stout:B:u:k hd:A hu:A braid:A-2 cowboy monocle stache:A-2 camo bowa,shoot
Sandpit Mummy,c8b080,3f8fa8,kid:A:A-1:A-1 sk:A wraps wrapb glow:B nomouth collar:y staff:y,back
Sandy Sea Mine,e8c890,d8604a,mine:A glow:B maw,lift
Beachy Fox Trickster,e2bd78,c0503a,critter:A cat:A party evil snout:A+2 tbush:A+2 scarf hex,cast
Dune Chimera,e0a860,3f8fa8,quad:A mane:B ram:w-1 evil snout:A+2 maw batw:B tdevil hoof:k scar,beam
Shoreline Laser Bot,d8b070,5f8fc0,bot:A:A-1:k sk:A-1 phones glow:B nomouth armor:A+1 hex:B scar,shoot
Sandpit Dark Knight,c8b080,e8a02f,kid:A:A-1:k sk:A-2 knights:A glow:B nomouth rag:B armor:A+1 spk:A mace,guard
Sandy Turnip Terror,e8c890,57a05a,thing:root:A:A-2:A-3 evil maw dagger,jump
Beachy Flying Eye,e2bd78,5f8fc0,orb:A dwing:A-2 horn:A-2 scar,stalk
Dune Ghoul,e0a860,e8a02f,hunch:k+1 sk:A+2 elf:A weeds:k glow:y+3 fangs chains claws,hunt
Shoreline Rock Golem,d8b070,57a05a,rock:A:A-1 glow:B nomouth moss,plod
Sandpit Weasel Crook,c8b080,3f8fa8,tall:k+1:u:k sk:A round:A bowler bmask hsnout:A+2 fangs belt dagger,shoot
Sandy Bad Burger,e8c890,d8604a,thing:burger:A:k:k evil lick iron trident:s,brawl
Beachy Swamp Titan,e2bd78,c0503a,ooze:A shroomc eyes3 maw moss core:B,bosswalk,2.3
=china|Porcelain
Teacup Hyena Crook,2f6f9a,e8b84a,critter:A round:A mohawk:B spots:B evil snout:A+1 grinz tstub chains bone scar,trot
Kintsugi Saw Bot,3a6ab8,e8b84a,bot:A:s-3:k evil grinz hard:y gearc sawh,brawl
Glazed Rhino Rammer,2f5fb0,e8b84a,bulk:A rhino cat:A evil hsnout:A+1 tthin spk scar,grind
Delft Spiked Knight,1f4f9a,e8b84a,brute:A-1:k:k sk:A spikedh:A glow:y nomouth spk:A-1 plates:A hammer,plod
Cobalt Helmet Slime,2a5aa8,e8b84a,blob:A spikedh evil under,plod
Teacup Vampire,2f6f9a,e8b84a,coat:w:k:k sk:w-1 pomp:k elf:w-1 evil:r+3 fangs cape:B-1 medal cane,phase
Kintsugi Floating Eye,3a6ab8,e8b84a,orb:A scar,lift
Glazed Mean Melon,2f5fb0,e8b84a,thing:melon:A:g-2:k evil maw mace,bounce
Delft Vulture Scout,1f4f9a,e8b84a,bird:A collar:w bald:m-1 evil hook:y-1 sash,circle
Cobalt Cursed Doll,2a5aa8,e8b84a,kid:A:w:k sk:w-1 curls:r eyes6 lips apron dagger,ape
Teacup Armoured Snail,2f6f9a,e8b84a,snail:A glow:B grinz helm:s,plod
Kintsugi Night Archer,3a6ab8,e8b84a,kid:A:k:k sk:w lhair:y hood:B evil scarfm:B quiver belt bowa,stalk
Glazed Wailing Ghost,2f5fb0,e8b84a,ghost:A-1 weeds:A-2 socket maw chains,phase
Delft Deep Raider,1f4f9a,e8b84a,mer:B-1 sk:A+1 crest:B glow:y+3 fangs plates spear,stalk
Cobalt Wolf Soldier,2a5aa8,e8b84a,kid:A-2:k:k sk:A cat:A beret evil snout:A+2 fangs tbush:A belt spear,hunt
Teacup Snapping Turtle,2f6f9a,e8b84a,tort:A evil maw spines:w-1 spikedh,roll
Kintsugi Robot Hound,3a6ab8,e8b84a,quad:A cat:A-1 visor:B snout:A+2 fangs tthin:s-2 core:B hoof:k,rush
Glazed Hired Sword,2f5fb0,e8b84a,brute:w:u:k sk:w bandana scar beard:o-2 armor:s-1 axe,guard
Delft Poison Pear,1f4f9a,e8b84a,thing:pear:A:k:k glow:r+2 lick fedora:k hex,lob
Cobalt Sky Ray,2a5aa8,e8b84a,ray:A evil grinz horn:B,zip
Teacup Mean Ghost,2f6f9a,e8b84a,ghost:A fire:B evil grinz chains lantern,phase
Kintsugi Lava Golem,3a6ab8,e8b84a,rock:A:A-1 evil maw crackb:B core:B fire:B scar,lob
Glazed Two-Headed Ogre,2f5fb0,e8b84a,twin:A sk:A horn evil under skullb club,plod
Delft Smashed Bottle,1f4f9a,e8b84a,thing:bottle:A:k:k evil grinz,lob
Cobalt War Tank,2a5aa8,e8b84a,tank:A glow:B frown spikedh,bossgun,2.1
=wicker|Wicker
Reed Goblin,d8b060,d84a3a,hunch:u sk:A elf:A evil fangs vest torch,walk
Woven-Cane Robot Spider,a07a4a,d8503f,spider:A eyes6:B nomouth lure:B,shoot
Basketweave Porcupine Pest,9aa85a,e0803a,quad:A spikes:B spines:B glow:r+2 hsnout:A+2 fangs belly:A+3 scar,ring
Rattan Henchman,b8864a,d84a3a,stout:A:k:k sk:2 bowler evil stache:u-3 tie club,walk
Willow Ooze Man,c89a5a,5a6fa0,ooze:A antler:A-1 evil grinz,plod
Reed Wraith,b8b860,6f8a4a,ghost:A-1 exec:A-2 glow:B nomouth rag:A-3 hex:B,phase
Woven-Cane Bad Pixie,a88a68,f0e0c0,imp:A flyw:B spiky:B elf:A evil grinz hex:B scar,circle
Basketweave Corn Creep,d8b060,5a6fa0,thing:corn:A:g-2:g-3 glow:r+2 grinz cap:B trident:s,back
Rattan Goblin Archer,a07a4a,6f8a4a,hunch:g-2 sk:A elf:A band evil under sash bowa,shoot
Willow Biting Chest,9aa85a,f0e0c0,thing:chest:A:k:k evil maw spikes:B,lurk
Reed Acid Slug,b8864a,d84a3a,slug:A horn:B evil spit lick,sticky
Woven-Cane Big Bruiser,c89a5a,d8503f,brute:A:n:k sk:3 bald scar grinz overall club,brawl
Basketweave Ghost Pirate,b8b860,e0803a,ghost:A pirate:k eyepatch grinz belt sword,haunt
Rattan Drowned Sailor,a88a68,d84a3a,kid:w-2:n-1:k sk:A+2 hu:A weeds eyebag maw moss cane:s,back
Willow Goblin Bomber,d8b060,d8503f,hunch:u sk:A elf:A spikedh glow:o+2 grinz belt keg,lob
Reed Skunk Stinker,a07a4a,e0803a,critter:A cat:A tbush:B evil hsnout:A+2 grinz stripes:B belly:B vest:r spk,aura
Woven-Cane Robot Crab,9aa85a,f0e0c0,crab:A eyes3:B grinz bolt,lob
Basketweave Masked Ninja,b8864a,5a6fa0,kid:A:A-1:k sk:2 exec:A-1 evil:w nomouth sash:B dagger,stalk
Rattan Acorn Thug,c89a5a,6f8a4a,thing:acorn:A:k:k evil under chains club,brawl
Willow Fire Drake,b8b860,f0e0c0,rex:A dwing:B crest:B evil snout:A+1 fangs tspike belly:B+2 chains,swoop
Reed Grim Reaper,a88a68,5a6fa0,robe:A-3 sk:w-1 hood:A-2 socket:B+2 rag:A-3 collar:B scythe,float
Woven-Cane Ice Golem,d8b060,6f8a4a,rock:A:A-1 glow:B-1 under shards:A+3 iron:c,chill
Basketweave Hobgoblin,a07a4a,e0803a,kid:k+1:u:k sk:A elf:A mohawk evil under loin sword,brawl
Rattan Cursed Book,9aa85a,d84a3a,thing:booky:A:k:k glow:B maw dhorn,cast
Willow Night Duke,b8864a,d8503f,coat:A-1:k:k sk:w-1 short:k elf:w-1 evil:r+3 fangs cape:B-1 armor:k+2 sword,bossleap,2.2
=topiary|Topiary
Leafy Orc,6fa83a,c88aff,brute:k+1:u:k sk:A mohawk evil under skullb hammer,plod
Clipped Clockwork Soldier,3f8f5a,ff7a9a,kid:A:n:k sk:s+2 top:k glow:y under gearc blaster,ape
Hedgerow Fire Hound,5fb04f,ff8a5a,quad:A cat:A glow:B fire:o hsnout:A+1 fangs tdevil crackb:o hoof:A-3 spk,rush
Blooming Warlock,468a3a,c88aff,robe:A hd:A+2 hu:A+2 lbeard:B wiz:A-1 evil collar:B skullst,beam
Evergreen Tar Blob,57a84a,ffd86a,ooze:A glow:B grinz,sticky
Leafy Bone King,4f9a3f,f29ab8,coat:B-2:k:k sk:A crown socket:B+3 cape:B-1 collar:y hex:B scar,cast
Clipped Storm Cloud,6fa83a,ffffff,storm:A glow:B frown iron:y scar,rain
Hedgerow Spore Puff,3f8f5a,ffd86a,mine:A:B glow:k lick leaf,drift
Blooming Orc Captain,5fb04f,f29ab8,brute:n:k:k sk:A spikedh evil tusks rag:B sash mace,rush
Evergreen Cursed Candle,468a3a,ffffff,thing:candle:A:k:k glow:k frown,hunt
Leafy Shield Bug,57a84a,c88aff,bug:A ant:k evil mand plates:B helm:s spines:B,guard
Clipped Swamp Witch,4f9a3f,ff7a9a,dress:A:k:k hd:A+2 hu:A+2 lhair:k+2 hag evil grinz wart rag:B broom,cast
Hedgerow Banshee,6fa83a,ff8a5a,dress:A:k:A sk:A+2 weeds:B glow:w maw fringeb claws,shy
Blooming Fish Soldier,3f8f5a,c88aff,brute:A:A-1:A-2 sk:A fins:B fin:B glow:w maw armor:s-1 spear,guard
Evergreen Troll,5fb04f,ff7a9a,ogre:A sk:A elf:A curls:B evil under moss club,brawl
Leafy Grim Wolf,468a3a,ff8a5a,quad:A tuft:A evil snout:A+2 fangs tbush:A spikes:A-2,hunt
Clipped Steam Brute,57a84a,ffffff,brute:A:A-2:k sk:A-1 chimney helm:A-2 evil maw core:B wrench,brawl
Hedgerow Grave Caller,4f9a3f,ffd86a,robe:A-1 sk:w-1 hood:A-2 glow:B collar:B ribs skullst,beam
Blooming Mean Pineapple,6fa83a,f29ab8,thing:pine:A:k:k evil grinz chains mace,brawl
Evergreen Lightning Sprite,3f8f5a,ffffff,imp:A spikes:B evil grinz boltc:B hex:y,dive
Leafy Flying Skull,5fb04f,ffd86a,skul:A bandana scar,bounce
Clipped Crystal Golem,468a3a,f29ab8,rock:A:A-1 glow:w grinz shards:B core:B,ring
Hedgerow Bridge Troll,57a84a,ff8a5a,ogre:A sk:A shroomc evil maw wart moss:g spear scar,plod
Blooming Evil Clock,4f9a3f,c88aff,thing:clocky:A:k:k glow:B grinz batw:k hammer,back
Evergreen Serpent Queen,6fa83a,ff7a9a,naga:A:A sk:A+2 snakes:g crown evil lips medal staff,bosswalk,2.2
=chrome|Liquid chrome
Liquid Ogre,b0c0d0,ff7ab8,ogre:A sk:A bun:k evil tusks spk bone,lob
Quicksilver Hacked Telly,c8d4e0,8e5cf7,haunt:telly:A:k:k evil grinz mace,beam
Gleaming Razorback,98b8b8,ff8a2f,bulk:A cat:A mohawk:B spines:B evil pignose:m-2 tusks tcurl chains,rush
Mercury Hooded Stranger,d0b050,ff4f4f,robe:A-2:k:k sk:k exec:A-1 glow:B nomouth belt:B staff,walk
Mirrored Acid Blob,8f9aa8,57e08a,ooze:A weeds eyes3 spit lick,split
Liquid Skull Bat,a8b8c8,ff7ab8,skul:A dwing:B dhorn:B-1 spk,fly
Quicksilver Cave Bat,d8b8c8,8e5cf7,bat:A big:A evil fangs scar,swoop
Gleaming Snap Flower,b0c0d0,ff8a2f,snap:A glow:y+3 crest:B,pop
Mercury Cyclops,c8d4e0,ff4f4f,ogre:A sk:A curls:B one maw loin bone,slam
Mirrored Bad Dice,98b8b8,57e08a,thing:die:A:k:k glow:B grinz top mace,bounce
Liquid Web Spinner,d0b050,35e0ff,spider:A eyes6 fangs boneh,hop
Quicksilver Mad Inventor,8f9aa8,ffd23f,coat:A:n:k hd:A hu:A spiky:w goggles one grinz belt wrench,lob
Gleaming Bone Hound,a8b8c8,ff8a2f,quad:A cat:A socket snout:A+1 ribs tthin:A spikes:A scar,back
Mercury Piranha,d8b8c8,ff4f4f,fish:A glow:B maw fin:B,zip
Mirrored Imp,b0c0d0,57e08a,imp:A dhorn glow:y+3 grinz tdevil batw hex,dive
Liquid Angry Bull,c8d4e0,35e0ff,bulk:A fhorn:w evil hsnout:A+2 ring tthin hoof:k,rush
Quicksilver Mad Phone,98b8b8,ffd23f,thing:phone:A:k:k glow:B maw dhorn dagger,hunt
Gleaming Bad Clown,d0b050,ff7ab8,stout:A:B:r sk:w pigt:b evil clown grinz ruff pie,jump
Mercury Blue Snapper,8f9aa8,8e5cf7,snap:A shades horn:w scar,lob
Mirrored Vampire Bat,a8b8c8,57e08a,bat:A:B-2 cat:A glow:y+3 fangs,dive
Liquid Bone Snake,d8b8c8,35e0ff,snake:A socket:B+2 fangs hood:B scar,lurk
Quicksilver Moss Golem,b0c0d0,ffd23f,rock:u-1:A-2 sk:A hd:A one frown moss:g antler,brawl
Gleaming Gremlin,c8d4e0,ff7ab8,imp:A big evil lick tthin mohawk keg,ape
Mercury Angry Anvil,98b8b8,8e5cf7,haunt:anvil:A:k:k glow:B under,slam
Mirrored Furnace Golem,d0b050,ff8a2f,rock:A:A-1 glow:B maw core:B fire:B helm:A-1,bosswalk,2.1
=brass|Steampunk brass
Steam Boggart,6a4a3a,d8502f,imp:A lhair:B horn glow:y+3 maw rag:B claws,hunt
Copper Cranky Camera,7a3f2f,d8502f,thing:cam:A:k:k glow:B grinz beret:B,guard
Piston Sewer Rat,5a4a6a,5f8f7a,quad:A big:A evil hsnout:A+1 fangs whisk tthin:m-1 bandana:B,crawl
Clockwork Plague Doctor,4f5f4a,5f8f7a,coat:A-1:k:k sk:k fedora:k plague sack belt lantern,cast
Riveted-Brass Jelly Block,8a3f5a,5f8f7a,cubey:A one maw bowler,bounce
Steam Grave Hand,8a5a3a,5f8f7a,haunt:hand:A glow:B grinz moss,pop
Copper Crooked Crow,a8703a,e8c06a,bird:A top evil beak:o bowtie,swoop
Piston Thorn Walker,3f5a5a,e8c06a,ent:A-1 spikes:B antler:g-2 glow:B maw spines:B spk,thorn
Clockwork Kobold,6a4a3a,e8c06a,hunch:r-2 sk:A crest evil hsnout:A+1 tdevil vest pickx scar,walk
Riveted-Brass Haunted Teapot,7a3f2f,e8c06a,haunt:teapot:A:k:k glow:B maw crest:B,shy
Steam Scorpion,5a4a6a,e8b04a,scorp:A glow:B frown iron,shoot
Copper Headsman,4f5f4a,e8b04a,brute:A-1:k:k sk:2 exec:B-2 evil:w nomouth skullb axe,rush
Piston Scarecrow,8a3f5a,e8b04a,tall:B-1:u:u sk:y+3 straw:y-2 evil sew grinz overall scythe,boing
Clockwork Mean Shark,8a5a3a,e8b04a,fish:A fin:A evil maw,swoop
Riveted-Brass Minotaur,a8703a,d8502f,were:A bull:w glow:r+2 hsnout:A+2 ring tthin loin axe,rush
Steam Bad Badger,3f5a5a,d8502f,bulk:A round:A stripes:w evil snout:A+2 fangs tstub spk club,brawl
Copper Flying Saucer,6a4a3a,d8502f,haunt:saucer:A glow:B nomouth brain,beam
Piston Jailer,7a3f2f,d8502f,stout:A:k:k sk:4 bald evil beard:s+2 chains key,walk
Clockwork Poison Shroom,5a4a6a,5f8f7a,thing:shroom:A:B:k one lick,walk
Riveted-Brass Harpy,4f5f4a,5f8f7a,bird:A crestf:B evil grinz tplume:B tiara,swoop
Steam Haunted Armour,8a3f5a,5f8f7a,brute:A:A-1:A-2 sk:k helm:A glow:B nomouth armor:A+1 rag:B mace spk,phase
Copper Sand Golem,8a5a3a,5f8f7a,rock:A:A-1 glow:B frown core:B,split
Piston Snow Beast,a8703a,e8c06a,ogre:A sk:A curls:A-1 evil maw moss:w chains claws:B scar,chill
Clockwork Spiteful Jar,3f5a5a,e8c06a,thing:jar:A:k:k eyes6 maw drips,lob
Riveted-Brass Tree Titan,6a4a3a,e8c06a,ent:A one under antler moss,bosswalk,2.1
=scrap|Scrap metal
Salvaged Werewolf,9a9088,ffb52f,were:A cat:A glow:y snout:A+2 fangs tbush:A scarf claws,rush
Dented Rogue Rocket,8f98a3,57e08a,haunt:rocket:A glow:B maw,rise
Rusty Cave Bear,a86a44,ff5f3c,were:A round:A evil snout:A+2 maw boneh tstub collar:B,plod
Welded Spy Captain,7a8a9a,ffb52f,coat:A:k:k hd:s+1 hu:s+1 lhair:s-3 monocle goatee:s-3 scarf blaster,shoot
Junkyard Ghost Slime,6f7680,ffd23f,blob:A dhorn:A-1 glow:B-1 lick flyw,phase
Salvaged Patchwork Brute,7a7f88,ff7ab8,brute:u-1:n-1:k sk:A+1 short:k evil:w under sew sewb bolt:s chains bone,brawl
Dented Night Owl,8a7a6a,35e0c8,bird:A tuft:A glow:B hook:y collar horn:A-1 scar,swoop
Rusty Wicked Gourd,9a9088,ffd23f,haunt:gourd:A:k:k glow:r+2 maw hag rag:B lantern,haunt
Welded Gargoyle,8f98a3,ff7ab8,were:A dhorn:A+2 evil fangs dwing:A-2 tdevil cracks claws,slam
Junkyard Haunted House,a86a44,35e0c8,haunt:house:A:k:k evil grinz chimney bone,phase
Salvaged Horn Beetle,7a8a9a,ffb52f,bug:A rhino:B evil mand ant:k stripes:B scar,bull
Dented Saboteur,6f7680,57e08a,kid:A-1:k:k sk:k hard:B gas jet belt keg,lob
Rusty Skeleton,7a7f88,ff5f3c,kid:A:A-1:A-2 sk:A socket ribs belt mace,back
Welded Angler,8a7a6a,ffb52f,fish:A lure evil maw,drift
Junkyard Fire Fiend,9a9088,57e08a,were:A dhorn:k+1 fire:o glow:y+4 maw tdevil crackb:y trident:k+2,rush
Salvaged Night Panther,8f98a3,ff5f3c,quad:A cat:A glow:B fangs whisk:s tthin:A spines:B spk,leap
Dented Bad Battery,a86a44,35e0c8,thing:battery:A:k:k glow:B grinz hammer,jump
Rusty Torch Goon,7a8a9a,ffd23f,stout:A:u:k hd:s+1 hu:s+1 bhair:s-3 fringe:s-3 evil beard:s-3 belt torch,hunt
Welded Grumpy Stump,6f7680,ff7ab8,thing:stump:A:A-2:A-3 one under scar,rush
Junkyard Angry Wasp,7a7f88,35e0c8,sting:A ant:k glow:r+2 grinz helm:s,zip
Salvaged Skeleton Archer,8a7a6a,ffd23f,tall:A:A-1:A-2 sk:A socket:y+2 ribs band quiver belt bowa,back
Dented Metal Golem,9a9088,ff7ab8,rock:A:A-1 glow:B nomouth core:B spikedh chimney,guard
Rusty Tusk Brute,8f98a3,ff5f3c,brute:u:A-1:A-3 sk:A round:A evil tusks pignose:A+2 plates hammer,rush
Welded Cursed Bell,a86a44,ffb52f,thing:bell:A:k:k glow:r+2 maw rag:B,ring
Junkyard Werewolf Chief,7a8a9a,57e08a,were:A cat:A evil snout:A+2 fangs tbush:A cape:B spk scar claws,bossleap,2.2
=wire|Bent wire
Coiled-Wire Bog Lurker,c88a54,ffb52f,ooze:A weeds glow:y+3 maw moss:g-2 scar,sticky
Bent Junk Robot,9aa4b0,e8503c,bot:A:s-2:k one:B grinz chains club,lob
Twisted Mean Goose,a8b0bc,a88aff,wade:A evil bill:o vest,pace
Coathanger Ice Raider,c07a3a,57c27a,brute:A:n:k hd:A hu:A braid:A-2 ushanka evil scarfm:B fringeb:w spear,guard
Springy Eye Slime,b87a44,f4f0e0,blob:A eyes6:B maw ant,hop
Coiled-Wire Skeleton Knight,d8a84a,ffb52f,brute:s-2:A-1:k sk:A knights:s-3 socket:c+2 rag:B spk axe,guard
Bent Giant Mosquito,c8823f,e8503c,sting:A ant:A-2 glow:r+2 lbeak:k spk,zip
Twisted Grumpy Tree,c88a54,a88aff,ent:A glow:B frown antler,plod
Coathanger Mud Lump,9aa4b0,57c27a,ooze:A drips:A-2 one maw moss scar,split
Springy Boot Stomper,a8b0bc,f4f0e0,thing:boot:A:k:k glow:B grinz chains,slam
Coiled-Wire Soldier Ant,c07a3a,ff7ab8,critter:A:A-2:k sk:A ant:A-1 helm:s evil mand plates:B shield:B,guard
Bent Sky Raider,b87a44,35a8c8,coat:A:u:k hd:A hu:A helm:s evil grinz jet vest blaster,fly
Twisted Bone Mage,d8a84a,a88aff,robe:B-2 sk:A iron socket collar:B skullst,cast
Coathanger Sting Jelly,c8823f,57c27a,jelf:A one frown,lift
Springy Lizard Raider,c88a54,f4f0e0,rex:A spines:B band evil snout:A+1 fangs tspike armor:s-2 sword chains,guard
Coiled-Wire Spitting Cobra,9aa4b0,ff7ab8,snake:A hood:A-1 evil fangs spit stripes:B,lob
Bent Evil Toaster,a8b0bc,35a8c8,thing:toast:A:k:k glow:B maw cleaver,lob
Twisted Space Raider,c07a3a,ffb52f,brute:A:A-2:k sk:p+2 space:A-1 glow:B nomouth core:B blaster,shoot
Coathanger Cactus Crook,b87a44,e8503c,thing:cactus:A:g-3:u bmask frown club,thorn
Springy Dart Fly,d8a84a,f4f0e0,sting:A ant:A-2 goggles:k mand spk,zip
Coiled-Wire Zombie,c8823f,ff7ab8,dress:B-1:u-1:k sk:A+1 sl:A hu:A brain eyebag:w under sew patch,hunt
Bent Fire Spirit,c88a54,35a8c8,wisp:A glow:k maw dhorn:B,haunt
Twisted Rat Crook,9aa4b0,ffb52f,critter:A big:A fedora:k bmask hsnout:A+1 tthin:m scarf sack spk,trot
Coathanger Barrel Brute,a8b0bc,e8503c,thing:barrel:A:k:k glow:y+3 under bandana:B keg,brawl
Springy Wizard Tyrant,c07a3a,a88aff,robe:A hd:A hu:A lbeard:k+2 wiz:A-1 glow:B cape:B medal hex:B,bosswalk,2.3
=enamel|Enamel pin
Pinned-Enamel Boar Warrior,4f6fe0,d8a08a,brute:A:A-1:k sk:A cat:A hmane:B evil pignose:m-2 tusks spk mace scar,bull
Lapel Spy Drone,e85f3c,e8b84a,drone:A scar,beam
Glossy Rattler,5fb8d8,c8d0d8,snake:A cowboy evil lick spots:B,back
Collector Cruel Cook,e5372b,c8d0d8,stout:A:k:k sk:1 chef evil stache:u-3 apron:B hammer:k+2,hunt
Badge Slime,57c27a,e8b84a,blob:A eyes3 lick,hop
Pinned-Enamel Zombie Miner,4f6fe0,e8b84a,stout:B-2:n-1:k sk:A+1 hu:A lamp:y-1 evil:w under sewb hammer,plod
Lapel Dust Moth,e85f3c,d8a08a,bug:A flyw:B ant:A-2 glow:B mand mane:A+3 spk,fly
Glossy Rotten Onion,5fb8d8,e8b84a,thing:onion:A:k:k evil lick weeds,hunt
Collector Crow Crook,e5372b,e8b84a,bird:A crestf:A-1 bmask beak:B rag:B,swoop
Badge Grim Moon,57c27a,c8d0d8,haunt:moon:A evil frown hood:k,beam
Pinned-Enamel Mantis,4f6fe0,e8b84a,mant:A ant:A-1 evil fangs crest:B,leap
Lapel Wild Fighter,e85f3c,e8b84a,brute:A:u:u sk:4 lhair boneh evil beard:u paint:B loin axe,rush
Glossy Zombie Cook,5fb8d8,d8a08a,stout:w-1:k+2:k sk:A+1 hu:A chef:w-1 eyebag lick sew apron:B cleaver,lob
Collector Kraken Spawn,e5372b,d8a08a,octo:A eyes3 maw dhorn:A-2,float
Badge Shark Bruiser,57c27a,e8b84a,brute:A:A-2:A-3 sk:A fin:A evil maw belly:w mace,brawl
Pinned-Enamel Swamp Croc,4f6fe0,c8d0d8,low:A spines:B evil jaws:A+1 crest:B,rush
Lapel Gun Turret,e85f3c,e8b84a,gun:A evil grinz helm:s,homing
Glossy Gate Guard,5fb8d8,e8b84a,tall:A:n:k sk:2 helm:s evil frown armor:s spear,guard
Collector Turnip Terror,e5372b,e8b84a,thing:root:A:A-2:A-3 glow:r+2 grinz iron trident:s,jump
Badge Flying Eye,57c27a,d8a08a,orb:A flyw dhorn:w scar,stalk
Pinned-Enamel Mummy,4f6fe0,e8b84a,tall:A:A-1:A-1 sk:A wraps wrapb glow:B nomouth medal:y claws:A,back
Lapel Water Spirit,e85f3c,c8d0d8,wisp:A evil frown fins:B,haunt
Glossy Croc Guard,5fb8d8,e8b84a,rex:A spines:B helm:s evil jaws:A+1 tspike skullb spear,guard
Collector Scorched Sun,e5372b,e8b84a,thing:sunny:A:k:k evil maw fire:o,ring
Badge Dragon King,57c27a,e8b84a,drake:A iron:y glow:B snout:A+1,bossswoop,1.9
=circuit|Circuit board
Wired Toad Hexer,5a3f8a,ffb04a,critter:A hag eyebag:y lick wart collar:B staff,hop
Silicon Battle Tank,1a6a6a,ffb04a,tank:A glow:B nomouth helm:A-1,gun
Printed Razor Raptor,2a8a5a,ffd27a,rex:A crest:B evil snout:A+1 maw tspike stripes:B spines:B claws scar,leap
Microchip Rocket Goon,3a8f4a,ffd27a,kid:A:k:k hd:A+3 hu:A+3 helm:B evil frown jet:s numb blaster,rise
Soldered Spiky Slime,2f7f3f,ffd27a,blob:A spines:B crest:B eyes3 grinz,hop
Wired Ghoul,1f7a4a,ffd27a,hunch:k+1 sk:A+2 elf:A curls:k glow:y+3 fangs ribs bone,lurk
Silicon Floating Eye,2a5a8a,f2d86a,orb:A crest:B scar,lift
Printed Mean Melon,1f6a5a,f2d86a,thing:melon:A:g-2:k one grinz bandana:B club,roll
Microchip Goat Fiend,5a3f8a,f2d86a,were:A ram:B-1 evil hsnout:A+2 goatee:A+3 chains torch,cast
Soldered Cursed Gem,1a6a6a,f2d86a,thing:gemy:A:k:k evil nomouth iron hex,bounty
Wired Cave Centipede,2a8a5a,f2c84a,pillar:A ant:B dhorn:B glow:y mand,crawl
Silicon Biker Goon,3a8f4a,f2c84a,brute:A-1:n:k hd:A+3 hu:A+3 beard:B bandana:B evil vest:k+2 club,trot
Printed Vampire,2f7f3f,f2c84a,kid:A-1:k:k sk:w-1 pomp:k elf:w-1 evil:r+3 fangs cape:B-1 ruff cane scar,phase
Microchip Claw Crab,1f7a4a,f2c84a,crab:A eyes3 maw pirate,hunt
Soldered Fox Trickster,2a5a8a,ffb04a,critter:A cat:A tuft:B bmask:B-2 snout:A+2 tbush:A+2 scarf dagger,thief
Wired Horned Lizard,1f6a5a,ffb04a,low:A dhorn:B rhino:B evil hsnout:A+1 spines:B tspike cracks spk,rush
Silicon Strider Mech,5a3f8a,ffb04a,mech:A one:B nomouth horn:s,shoot
Printed Sand Raider,1a6a6a,ffb04a,robe:A:u:u hd:A+3 hu:A+3 goggles:u glow:w scarfm:B sash whip,hunt
Microchip Poison Pear,2a8a5a,ffd27a,thing:pear:A:k:k evil maw potion,cast
Soldered Sky Ray,3a8f4a,ffd27a,ray:A glow:B frown crest:B,zip
Wired Wailing Ghost,2f7f3f,ffd27a,ghost:A-1 lhair:A+1 glow:B-1 maw chains,haunt
Silicon Wind Spirit,1f7a4a,ffd27a,wisp:A glow:B-2 maw weeds:A-1,shy
Printed Weasel Crook,2a5a8a,f2d86a,tall:n:u:k sk:A round:A bowler bmask hsnout:A+2 fangs tie blaster,shoot
Microchip Killer Kite,1f6a5a,f2d86a,haunt:kitey:A glow:B maw batw:B,wave
Soldered Ogre Chief,5a3f8a,f2d86a,ogre:A sk:A iron:y evil tusks spk mouthb cape:B mace,bossrush,2.1
=blueprint|Blueprint
Measured Hyena Crook,1f5aa8,bfe6ff,critter:A round:A mohawk:B spots:B evil snout:A+1 grinz tstub vest:r-1 bone scar,trot
Planned Saw Wheel,3a4a8a,bfe6ff,sawb:A one grinz scar,roll
Engineered Fire Salamander,274f9a,ffd9a0,low:A fire:B glow:k spots:B spines:B maw crackb:y spk,shoot
Drafted Swamp Raider,2a5a7a,ffd9a0,brute:s+2:g-3:k hd:s+3 hu:s+3 weeds evil scarfm camo net,lurk
Schematic Royal Slime,1a4a88,ffd9a0,blob:A iron:y evil maw rag:B,bound
Measured Mean Ghost,24508f,ffd9a0,ghost:A tuft:A glow:B lick bowtie hex,shy
Planned Bad Pixie,1f5aa8,ffffff,imp:A batw lhair:B elf:A evil grinz tutu:B dagger scar,circle
Engineered Corn Creep,3a4a8a,ffffff,thing:corn:A:g-2:g-3 evil maw crest:B scythe,hunt
Drafted Vulture Scout,274f9a,ffffff,bird:A collar:w bald:m-1 glow:y+3 hook:y-1 sash,circle
Schematic Junk Bag,2a5a7a,ffffff,thing:bagy:A:k:k glow:y+3 maw pot broom,hunt
Measured Flea Jumper,1a4a88,ffe9a8,bug:A spikes:A-1 glow:B mand ant,leap
Planned Wicked Queen,24508f,ffe9a8,dress:s-2:k:k hd:s+3 hu:s+3 lhair:k iron evil lips cape:B ruff hex:B,cast
Engineered Wraith,1f5aa8,ffe9a8,ghost:A-1 hood:A-3 glow:B nomouth tents:A-2 scythe,phase
Drafted Shock Eel,3a4a8a,ffe9a8,serp:A fins:B glow:B maw spines:B,wave
Schematic Wolf Soldier,274f9a,bfe6ff,kid:n:k:k sk:A cat:A beret evil snout:A+2 fangs tbush:A armor:s-1 spear,shoot
Measured Basilisk,2a5a7a,bfe6ff,low:A crown glow:r+2 jaws:A+1 spines:B,ring
Planned Sky Mine,1a4a88,bfe6ff,mine:A evil nomouth lure:B,drift
Engineered Cruel Prince,24508f,bfe6ff,coat:s:w:k hd:s+3 hu:s+3 bhair:y crown evil frown cape:B medal sword,guard
Drafted Acorn Thug,1f5aa8,ffd9a0,thing:acorn:A:k:k bmask grinz hammer,jump
Schematic Fire Drake,3a4a8a,ffd9a0,rex:A dwing:B dhorn:B-1 evil snout:A+1 fangs tdevil belly:B+2 chains,swoop
Measured Ghost Pirate,274f9a,ffd9a0,ghost:A bandana:B socket maw sash cane:s,float
Planned Shadow Spirit,2a5a7a,ffd9a0,wisp:A eyes6:B nomouth dhorn:A+1,phase
Engineered Two-Headed Ogre,1a4a88,ffffff,twin:A sk:A horn evil under skullb axe scar,plod
Drafted Cold Flake,24508f,ffffff,haunt:flake:A:n:k glow:B grinz,rain
Schematic Slime Emperor,1f5aa8,ffffff,blob:A iron:y eyes3 grinz medal,bosshop,2.7
=glass|Stained glass
Sunlit Goblin,2d928b,644130,hunch:u sk:A elf:A glow:y+3 under vest bone,hunt
Rosette Guard Robot,c9493a,f2ecdc,bot:A:A-2:k eyes3:B ant:s chains hammer,shoot
Leaded Cockatrice,e0863d,3ba797,bird:A comb:r dhorn:B glow:B hook:y dwing:B tspike,jump
Cathedral Evil Puppet,a37852,c9493a,kid:A:B:r sk:u+4 curls:r evil:w grinz bowtie chains hammer,jump
Jewelled Helmet Slime,72a754,aa3246,blob:A pot glow:k under,hop
Sunlit Grim Reaper,2d3862,aa3246,robe:A-3 sk:w-1 hood:A-3 socket:B+2 rag:A-3 chains scythe:B+2,phase
Rosette Storm Cloud,7f51db,cc992f,storm:A evil maw dhorn:y scar,rain
Leaded Spore Puff,d5ab39,dad3d0,mine:A:B evil frown,drift
Cathedral Goblin Archer,7b4f33,c9493a,hunch:g-2 sk:A elf:A bandana evil under belt bowa,shoot
Jewelled Bad Hydrant,aa3246,6a758b,thing:hydrant:A:k:k glow:B maw,guard
Sunlit Burrow Worm,b0417c,dad3d0,worm:A evil maw cracks,lurk
Rosette Bandit,644130,a32c2f,stout:A:u:k sk:4 bowler:k scarfm:B evil pouch torch,thief
Leaded Bone King,d5ccc4,60388b,robe:B-2:k:k sk:A iron:y socket:B+3 cape:B-1 ribs sword scar,beam
Cathedral Spike Puffer,d8bf70,644130,mine:A:B fins:B glow:k grinz pirate,grow
Jewelled Goblin Bomber,7f51db,c9493a,hunch:p-2 sk:A elf:A goggles glow:o+2 grinz belt keg,lob
Sunlit Chimera,644130,72a754,quad:A mane:B dhorn evil snout:A+2 maw dwing:B tsting hoof:k scar,beam
Rosette Rust Bot,e0863d,a3cce2,bot:A:s-2:k eyebag:B maw moss sawh,plod
Leaded Highway Robber,9561c7,e0ba54,tall:A:k:k sk:2 bhair:u+2 pirate bmask rag:B belt sack,shoot
Cathedral Mean Pineapple,d3782d,c9493a,thing:pine:A:k:k shades maw keg,ring
Jewelled Lightning Sprite,7f51db,dad3d0,imp:A spiky:B glow:w grinz boltc:B hex:B,dive
Sunlit Banshee,d5ccc4,2d539e,dress:A:k:A sk:A+2 lhair:B evil:B maw veil:A tutu:A-1 hex:B,shy
Rosette Poison Spirit,d8bf70,9561c7,wisp:A glow:B-1 maw brain:A-1,beam
Leaded Hobgoblin,be382f,443e4f,kid:k+1:u:k sk:A elf:A iron evil under chains axe,guard
Cathedral Castle Crusher,aa3246,c9493a,thing:castle:A:A-2:k glow:B maw hammer spk,plod
Jewelled Skeleton King,d5ccc4,7f51db,brute:B-1:k:k sk:A crown socket:B+3 cape:B-2 skullb sword,bosswalk,2.3
=mosaic|Mosaic
Fountain Orc,a2a6ae,974750,brute:k+1:u:k sk:A horn:w evil under skullb cleaver,rush
Tiled Spring Bot,98b16a,d39761,spring:A one frown bolt,hop
Tessellated Rhino Rammer,a18566,d39761,bulk:A rhino cat:A evil hsnout:A+1 tthin plates:B helm:s-1,grind
Roman Pirate Raider,4f5674,b45e4f,kid:A:k:k sk:3 braid:o bandana evil grinz sash cane:s,hunt
Pebbled Ooze Man,497e7f,c681a3,ooze:A drips:A+2 glow:y+3 grinz core:B,split
Fountain Flying Skull,dec57c,a74e43,skul:A fire:B scar,dive
Tiled Cave Bat,8264ba,90413e,bat:A cat:A glow:B maw collar:B scar,fly
Tessellated Snap Flower,d2b564,3c3f43,snap:A evil crest:B,pop
Roman Orc Captain,5ea696,974750,brute:n:k:k sk:A iron evil tusks rag:B armor:k+2 sword,rush
Pebbled Wicked Cup,5171a4,daca8f,haunt:cup:A:k:k glow:B grinz fire:g,haunt
Fountain Fat Grub,d2b564,b48055,pillar:A one mand,plod
Tiled Smuggler,98b16a,d39761,kid:A:u:k sk:1 bucket shades stache:k+1 sack belt bag,back
Tessellated Skull Bat,d1cabd,8264ba,skul:A batw:B dhorn:B-1 scar,fly
Roman Sea Serpent,67925b,b48055,serp:A ram:B evil snout:A+1 maw spines:B,wave
Pebbled Troll,6b8db8,b48055,ogre:A sk:A elf:A mohawk evil maw chains bone,brawl
Fountain Snapping Turtle,71aea1,d39761,tort:A scar hook:y-1 moss crest:B,roll
Tiled Laser Bot,4f5674,974750,tall:A:A-1:k sk:A-1 helm:A visor:B nomouth core:B blaster scar,homing
Tessellated Burglar,939197,b45e4f,stout:A:k:k sk:4 braid:y night bmask grinz lines:w wrench,trot
Roman Blue Snapper,5171a4,dec57c,snap:A eyes3 scar,pop
Pebbled Vampire Bat,8264ba,90413e,bat:A:B-2 elf:A glow:y+3 fangs bowtie,dive
Fountain Bone Hound,d1cabd,a74e43,quad:A cat:A socket snout:A+1 ribs tthin:A collar:B spk,back
Tiled Little Meteor,795c44,b48055,mine:A:A-1 glow:B maw fire:o,roll
Tessellated Bridge Troll,a2a6ae,b48055,ogre:A sk:A weeds:g-1 evil maw wart loin:u lantern scar,plod
Roman Sour Milk,ded9ce,974750,thing:carton:A:k:k evil lick bandana:B,boing
Pebbled Two-Headed Giant,5ea696,353336,twin:A sk:A iron evil under skullb hammer,bosswalk,2
=greek|Greek vase
Amphora Ogre,3a2018,d0743a,ogre:A sk:A horn:w evil maw spk cleaver,plod
Mythic Saw Bot,1f1714,d0743a,mech:A:s-3:k glow:B maw spikedh gearc sawh,rush
Terracotta Porcupine Pest,2a1c16,c86a34,critter:A spikes:B spines:B evil hsnout:A+2 fangs belly:A+3 tspike scar,ring
Ancient Poacher,241a15,c86a34,coat:A:u:k hd:A hu:A pomp:A-2 bucket monocle beard:A-2 quiver net,shoot
Laurelled Tar Blob,3a2018,c86a34,blob:A drips:A+2 eyes6:B grinz,lurk
Amphora Bone Snake,1f1714,c86a34,snake:A socket:B+2 fangs crest:A-1 spk,lurk
Mythic Crooked Crow,2a1c16,cc7038,bird:A crestf:A-1 evil beak:o collar,bomb
Terracotta Thorn Walker,241a15,cc7038,ent:A-1 spikes:B antler:g-2 evil grinz spines:B spk,ring
Ancient Cyclops,3a2018,cc7038,ogre:A sk:A uni:w one under chains hammer,plod
Laurelled Stale Loaf,1f1714,cc7038,thing:loaf:A:k:k one under helm:s club,plod
Amphora Cave Leech,2a1c16,c8682e,slug:A glow:r+2 maw drips:A-2,lurk
Mythic Dark Knight,241a15,c8682e,tall:A:A-1:k sk:A-2 helm:A-1 glow:B nomouth rag:B armor:A+1 spk:A sword,guard
Terracotta Grave Hand,3a2018,c8682e,haunt:hand:A one maw ring,pop
Ancient Ink Squid,1f1714,c8682e,octo:A cone:A-1 glow:B mand,lift
Laurelled Imp,2a1c16,d0743a,imp:A horn evil grinz tdevil dwing torch,swoop
Amphora Skunk Stinker,241a15,d0743a,critter:A cat:A tbush:B evil hsnout:A+2 grinz stripes:B belly:B spk,aura
Mythic Robot Hound,3a2018,d0743a,quad:A ant:s glow:B snout:A+2 fangs tthin:s-2 plates:A-2 hoof:k,leap
Terracotta Spiked Knight,1f1714,d0743a,stout:A-1:k:k sk:A spikedh:A glow:y nomouth spk:A-1 armor:A spear,thorn
Ancient Poison Shroom,2a1c16,c86a34,thing:shroom:A:B:k eyes3 maw,walk
Laurelled Harpy,241a15,c86a34,bird:A spiky:B evil lips tplume:B,circle
Amphora Scarecrow,3a2018,c86a34,kid:B-1:u:u sk:y+3 straw:u evil sew grinz fringeb:y trident:s,boing
Mythic Rock Golem,1f1714,c86a34,rock:A:A-1 glow:B maw helm:s-2,plod
Terracotta Gremlin,2a1c16,cc7038,imp:A elf eyes3 fangs tthin mohawk dagger,thief
Ancient Mouldy Cheese,241a15,cc7038,thing:cheese:A:k:k eyes6 grinz ant:g,split
Laurelled Iron Giant Mech,3a2018,cc7038,mech:A eyes3:B maw spikedh,bossleap,2.1
=page|Illuminated page
Scribed Boggart,6a2f8a,e8c04a,imp:A mohawk elf glow:y+3 maw rag:B club,shy
Marginal Robot Spider,c0303f,e8c04a,spider:A one:B mand:s ant:s,hop
Parchment Fire Hound,8a2f6a,e8c04a,quad:A horn:B glow:B fire:o hsnout:A+1 fangs tbush:o spines:o hoof:A-3 chains,rush
Manuscript Night Archer,5a3f9a,e8c04a,dress:A:k:k sk:4 lhair:k hood:B evil scarfm:B quiver belt bowa,stalk
Gilded Acid Blob,7a2f3f,e8c04a,ooze:A drips:A-2 eyes3 spit maw scar,lob
Scribed Haunted Armour,6a2f8a,e8c04a,brute:A:A-1:A-2 sk:k knights:A glow:B nomouth armor:A+1 spk:A-1 sword scar,phase
Marginal Night Owl,c0303f,e8c04a,bird:A tuft:A glow:B hook:y belly:A+3 horn:A-1 scar,stalk
Parchment Wicked Gourd,8a2f6a,e8c04a,haunt:gourd:A:k:k glow:y+3 maw iron rag:B scythe,haunt
Manuscript Kobold,5a3f9a,e8c04a,hunch:k+2 sk:A horn:B evil hsnout:A+1 tdevil belt torch scar,trot
Gilded Bad Burger,7a2f3f,e8c04a,thing:burger:A:k:k glow:r+2 maw fire:B cleaver,brawl
Scribed Kitchen Roach,6a2f8a,e8c04a,bug:A ant:A-2 evil mand,trot
Marginal Hired Sword,c0303f,e8c04a,coat:A:u:k sk:2 pomp:k+1 helm:s-1 scar grinz belt spear,guard
Parchment Patchwork Brute,8a2f6a,e8c04a,ogre:u-1:n-1:k sk:A+1 bald:A evil:w under sew sewb scar chains club,plod
Manuscript Sea Mine,5a3f9a,e8c04a,mine:A evil frown sailor:w,lift
Gilded Minotaur,7a2f3f,e8c04a,were:A fhorn:w evil hsnout:A+2 ring tthin spk hammer,rush
Scribed Grim Wolf,6a2f8a,e8c04a,quad:A cat:A glow:B snout:A+2 fangs tbush:A spikes:A-2,hunt
Marginal Robot Crab,c0303f,e8c04a,crab:A visor:B nomouth hard:B,hunt
Parchment Henchman,8a2f6a,e8c04a,tall:A:k:k sk:3 beanie evil stache:u+2 bowtie wrench,shoot
Manuscript Grumpy Stump,5a3f9a,e8c04a,thing:stump:A:A-2:A-3 evil maw moss axe scar,plod
Gilded Angry Wasp,7a2f3f,e8c04a,sting:A ant:k evil mand,dive
Scribed Skeleton,6a2f8a,e8c04a,tall:A:A-1:A-2 sk:A socket ribs rag:B sword,back
Marginal Lava Golem,c0303f,e8c04a,rock:A:A-1 glow:B maw crackb:B core:B dhorn:A-1 scar,lob
Parchment Snow Beast,8a2f6a,e8c04a,ogre:A sk:A dhorn:B-2 evil maw moss:w loin:B bone scar,chill
Manuscript Cursed Doll,5a3f9a,e8c04a,dress:A:w:k sk:1 lhair:u fringe:k+1 eyes6 grinz sewb balloon:k,cast
Gilded Spider Queen,7a2f3f,e8c04a,spider:A eyes6:y fangs crown rag:B,bossleap,2.3
=cave|Cave painting
Painted Werewolf,8a3a1f,2a1a14,were:A tuft:A evil snout:A+2 fangs tbush:A scar claws,hunt
Firelit Clockwork Soldier,c0662f,e8c88a,tall:A:n:k sk:s+2 helm:B glow:y stache:A-2 gearc drum:r,walk
Stone-Age Razorback,9a4a24,2a1a14,bulk:A cat:A spikes:B spines:B evil pignose:m-2 tusks tcurl scar chains,rush
Ochre Big Bruiser,a8502a,3a2018,brute:A:n:k hd:A hu:A mohawk scar beard:A-2 chains mace,brawl
Ancient-Wall Jelly Block,6a3018,2a1a14,cubey:A eyes3 grinz,pull
Painted Skeleton Archer,7a4024,3a2018,tall:A:A-1:A-2 sk:A socket:y+2 ribs feather quiver sash bowa,back
Firelit Giant Mosquito,b8582a,e8c88a,sting:A ant:A-2 glow:r+2 lbeak:k chains,stalk
Stone-Age Grumpy Tree,8a3a1f,3a2018,ent:A glow:y+3 maw moss,shoot
Ochre Gargoyle,c0662f,e8c88a,were:A horn:A+3 glow:B fangs dwing:A-2 tdevil collar spear,guard
Ancient-Wall Smashed Bottle,9a4a24,2a1a14,thing:bottle:A:k:k glow:y+3 maw pirate mace,lob
Painted Armoured Snail,a8502a,e8c88a,snail:A evil grinz spikedh,roll
Firelit Masked Ninja,6a3018,2a1a14,tall:A:A-1:k sk:2 exec:A-1 evil:w nomouth belt cane:s,leap
Stone-Age Skeleton Knight,7a4024,3a2018,kid:k+2:A-1:k sk:A spikedh socket:c+2 rag:B armor:s-3 scythe scar,back
Ochre Deep Raider,b8582a,2a1a14,mer:s-2 sk:A+1 fins:B glow:y+3 fangs armor:s-2 trident,stalk
Ancient-Wall Fire Fiend,8a3a1f,3a2018,were:A fhorn:k+2 fire:o glow:y+4 maw tdevil crackb:y mace,beam
Painted Angry Bull,c0662f,e8c88a,bulk:A fhorn:w evil hsnout:A+2 ring spines:A-2 hoof:k,rush
Firelit Steam Brute,9a4a24,3a2018,rock:A:A-2:k sk:A-1 chimney hard:B evil maw dial mace,plod
Stone-Age Warlock,a8502a,e8c88a,coat:A hd:A hu:A goatee:A-2 horn:B evil medal staff,cast
Ochre Cactus Crook,6a3018,2a1a14,thing:cactus:A:g-3:u cowboy bmask grinz dagger,thorn
Ancient-Wall Dart Fly,7a4024,e8c88a,sting:A evil frown spk,wave
Painted Bone Mage,b8582a,2a1a14,robe:B-2 sk:A hood:B-3 socket skullb hex:B,beam
Firelit Ice Golem,8a3a1f,3a2018,rock:A:A-1 evil maw shards:A+3 dhorn:A+2,chill
Stone-Age Tusk Brute,c0662f,2a1a14,brute:u:A-1:A-3 sk:A round:A evil tusks pignose:A+2 armor:s-2 cleaver,rush
Ochre Biting Chest,9a4a24,3a2018,thing:chest:A:k:k one maw spikes:B,lurk
Ancient-Wall Kraken Lord,a8502a,e8c88a,octo:A eyes3 maw pirate tents:A-1,bossfly,2.5
=folk|Folk art
Fabled Bog Lurker,7a4a34,d8402f,ooze:A weeds glow:y+3 maw moss:g-2 tents:g-3 spk,sticky
Harvest Hacked Telly,2f6f5a,d8402f,thing:telly:A:k:k glow:B maw bolt,cast
Festive Sewer Rat,c8402f,e88a7a,critter:A big:A glow:r+2 hsnout:A+1 fangs whisk tthin:m-1 drips:g,crawl
Flowered Swamp Witch,8a4a7a,e88a7a,robe:A:k:k sk:p+3 lhair:o hag evil fangs wart rag:B hex:B,bomb
Village Ghost Slime,2f5a8a,f2a03c,blob:A halo:B eyes6:B maw batw:A-1,fly
Fabled Zombie,2f3f6a,f2c04a,kid:B:u-1:k sk:A+1 sl:A hu:A brain evil:w maw sew sewb,hunt
Harvest Dust Moth,d89a3c,d8402f,bug:A flyw:B ant:A-2 evil frown spk,wave
Festive Rotten Onion,2f6f8a,2f6f5a,haunt:onion:A:k:k glow:r+2 maw drips:g,aura
Flowered Mud Lump,7a4a34,2f6f5a,ooze:A antler:u evil maw moss scar,split
Village Cursed Book,2f6f5a,e88a7a,thing:booky:A:k:k evil lick rag:B,cast
Fabled Acid Slug,c8402f,f2a03c,slug:A ant:A-1 glow:B spit lick spines:B,lob
Harvest Grave Caller,8a4a7a,f2c04a,robe:A-1 sk:w-1 boneh glow:B collar:B ribs lantern:g+3,beam
Festive Zombie Miner,2f5a8a,d8402f,kid:u-1:n-1:k sk:A+1 hu:A lamp:y-1 evil:w maw overall:n lantern,hunt
Flowered Drowned Sailor,2f3f6a,d8402f,stout:B:n-1:k sk:A+2 hu:A weeds eyebag beard:g-1 lines:b-2 lantern,hunt
Village Lizard Raider,d89a3c,2f6f5a,rex:A spines:B crest:B evil snout:A+1 fangs tspike plates spear chains,hunt
Fabled Bad Badger,2f6f8a,e88a7a,critter:A round:A stripes:w evil snout:A+2 fangs tstub scarf claws,brawl
Harvest Mad Phone,7a4a34,f2a03c,thing:phone:A:k:k one grinz phones,ape
Festive Hooded Stranger,2f6f5a,f2c04a,coat:A-2:k:k sk:k hood:A-2 glow:B nomouth sash dagger,lurk
Flowered Turnip Terror,c8402f,f2c04a,thing:root:A:A-2:A-3 eyes3 maw band spear,jump
Village Flying Eye,8a4a7a,d8402f,orb:A batw:A-2 horn:A-2 scar,stalk
Fabled Zombie Cook,2f5a8a,2f6f5a,kid:w-1:k+2:k sk:A+1 hu:A chef:w-1 eyebag maw sew sewb hammer:k+2 scar,hunt
Harvest Crystal Golem,2f3f6a,e88a7a,rock:A:A-1 one:B nomouth shards:B uni:B core:B,pull
Festive Rat Crook,d89a3c,f2a03c,critter:A big:A bandana bmask hsnout:A+1 tthin:m vest:B key scar,trot
Flowered Cursed Candle,2f6f8a,f2a03c,thing:candle:A:k:k glow:r+2 maw horn:k rag:B,shoot
Village Snapper Mother,7a4a34,f2c04a,snap:A evil crown scar,bossgun,2
=deco|Art deco
Gilt-Edge Boar Warrior,5a3a2f,ecc968,brute:A:A-1:k sk:A cat:A hmane:B evil pignose:m-2 tusks skullb axe scar,bull
Golden Cranky Camera,2f5a8a,ecc968,thing:cam:A:k:k shades frown cane,shoot
Ballroom Cave Bear,2a2f3f,ecc968,were:A round:A evil snout:A+2 maw boneh tstub spines:A-2 scar,plod
Elegant Mad Inventor,1f4f3f,ecc968,kid:A:n:k sk:2 afro:s+3 lhair:s+2 fringe:s+2 evil grinz apron:u blaster,lob
Skyline Eye Slime,3a2f5a,ecc968,blob:A eyes6:B maw lure scar,beam
Gilt-Edge Mummy,1f6f6a,ecc968,brute:A:A-1:A-1 sk:A wraps wrapb glow:B nomouth rag:A-2 bone,plod
Golden Floating Eye,7a2f3f,ecc968,orb:A fire:B scar,lift
Ballroom Mean Melon,c0482f,ecc968,thing:melon:A:g-2:k evil grinz helm:s,bounce
Elegant Crow Crook,5a3a2f,ecc968,bird:A fedora glow:y+3 beak:B scarf,thief
Skyline Evil Clock,2f5a8a,ecc968,thing:clocky:A:k:k one maw,back
Gilt-Edge Shield Bug,2a2f3f,ecc968,bug:A ant:k evil mand plates:B spikedh scar,thorn
Golden Bad Clown,1f4f3f,ecc968,tall:A:B:r sk:w curls:r evil clown grinz collar hammer,lob
Ballroom Ghoul,3a2f5a,ecc968,hunch:n-1 sk:A+2 elf:A lhair:k glow:y+3 maw loin:B-1 claws,lurk
Elegant Fish Soldier,1f6f6a,ecc968,rex:A:A-1:A-2 sk:A fins:B fin:B glow:w maw plates:s trident,jump
Skyline Shark Bruiser,7a2f3f,ecc968,brute:A:A-2:A-3 sk:A fin:A evil maw chains cane:s,brawl
Gilt-Edge Night Panther,c0482f,ecc968,quad:A cat:A glow:B fangs whisk:s tthin:A stripes:B scar,leap
Golden Flying Saucer,5a3a2f,ecc968,haunt:saucer:A eyes3 grinz ant:g+2,circle
Ballroom Plague Doctor,2f5a8a,ecc968,robe:A-1:k:k sk:k hood:k plague sack medal scythe,walk
Elegant Poison Pear,2a2f3f,ecc968,thing:pear:A:k:k eyes3 lick hag dagger,lob
Skyline Sky Ray,1f4f3f,ecc968,ray:A eyes3 grinz,zip
Gilt-Edge Vampire,3a2f5a,ecc968,coat:A-1:k:k sk:w-1 short:k elf:w-1 evil:r+3 fangs batw:k medal hex:r scar,phase
Golden Moss Golem,1f6f6a,ecc968,rock:u-1:A-2 sk:A hd:A one maw moss:g shroomc:r,brawl
Ballroom Croc Guard,7a2f3f,ecc968,rex:A spines:B spikedh evil jaws:A+1 tspike plates trident,guard
Elegant Bad Dice,c0482f,ecc968,thing:die:A:k:k shades maw dhorn,cast
Skyline Storm Lord,5a3a2f,ecc968,storm:A glow:B grinz crown,bossfly,2.3
=bauhaus|Bauhaus
Geometric Toad Hexer,1f4f9e,1b1a1e,critter:A wiz:k+1 eyebag:y lick wart collar:B hex,hop
Primary Rogue Rocket,f2b51d,1b1a1e,haunt:rocket:A shades grinz bolt,dive
Modernist Mean Goose,d8342b,f2b51d,bird:A evil bill:o scarf:B,pace
Balanced Headsman,9aa0a8,d8342b,brute:A-1:k:k sk:3 exec:k+1 evil:w nomouth chains cleaver,rush
Workshop Slime,f3ead6,1f4f9e,blob:A glow:k+1 grinz leaf,walk
Geometric Wailing Ghost,1b1a1e,d8342b,ghost:A-1 veil glow:B-1 maw chains,haunt
Primary Bad Pixie,1f4f9e,1b1a1e,imp:A beew:B spiky:B elf:A evil grinz wand:k scar,circle
Modernist Corn Creep,f2b51d,1b1a1e,thing:corn:A:g-2:g-3 shades grinz spear,back
Balanced Goat Fiend,d8342b,f2b51d,were:A dhorn glow:y+3 hsnout:A+2 goatee:A+3 chains skullst,jump
Workshop Angry Anvil,9aa0a8,d8342b,thing:anvil:A:k:k scar grinz horn:w,slam
Geometric Web Spinner,f3ead6,1f4f9e,spider:A eyes6:y mand,hop
Primary Jailer,1b1a1e,d8342b,brute:A:k:k sk:w cap:A-2 evil frown belt lantern,walk
Modernist Mean Ghost,1f4f9e,1b1a1e,ghost:A dhorn:A-1 evil maw collar lantern,shy
Balanced Piranha,f2b51d,1b1a1e,fish:A scar maw,fly
Workshop Fox Trickster,d8342b,f2b51d,critter:A cat:A party bmask:B-2 snout:A+2 tbush:A+2 vest wand,ape
Geometric Spitting Cobra,9aa0a8,d8342b,snake:A hood:A-1 evil fangs spit crest:B,lob
Primary Bad Battery,f3ead6,1f4f9e,thing:battery:A:k:k one maw bolt blaster,ring
Modernist Spy Captain,1b1a1e,d8342b,tall:A:k:k sk:w fedora monocle frown tie mic,homing
Balanced Acorn Thug,1f4f9e,d8342b,thing:acorn:A:k:k scar under rag:B axe,brawl
Workshop Fire Drake,f2b51d,1b1a1e,rex:A dwing:B crest:B evil snout:A+1 fangs tspike belly:B+2 skullb,swoop
Geometric Wraith,d8342b,f2b51d,ghost:A-1 exec:A-2 glow:B nomouth tents:A-2 hex:B scar,phase
Primary Sand Golem,9aa0a8,d8342b,ooze:A:A-1 evil maw crest:A-2,lurk
Modernist Weasel Crook,f3ead6,1f4f9e,tall:n:u:k sk:A round:A cap:B bmask hsnout:A+2 fangs vest dagger,shoot
Balanced Haunted Teapot,1b1a1e,1f4f9e,thing:teapot:A:k:k one grinz halo:B,lob
Workshop Skull Lord,1f4f9e,d8342b,skul:A iron:y dwing:B,bossfly,2.4
=cubist|Cubist
Angled Hyena Crook,c48851,644d3c,critter:A round:A mohawk:B spots:B evil snout:A+1 grinz tstub chains bone spk,trot
Abstract Junk Robot,644d3c,c6a559,bot:A:s-3:k evil maw pot gearc wrench,hunt
Split-View Rattler,dec57c,974750,snake:A crest:B evil fangs stripes:B scar,back
Cafe Saboteur,d39761,dec57c,tall:A-1:k:k sk:k beanie:A-2 gas jet pouch blaster,lob
Fractured Spiky Slime,4e9187,e4e0d8,blob:A spines:B spikes:B glow:k maw,thorn
Angled Ghost Pirate,939197,d2b564,ghost:A pirate:k eyepatch beard:A+3 chains sword,float
Abstract Storm Cloud,939197,d2b564,storm:A glow:B frown dhorn:y scar,rain
Split-View Spore Puff,a25879,ded9ce,mine:A:B one frown shroomc:B,drift
Cafe Vulture Scout,795c44,d79bb3,bird:A collar:w bald:m-1 evil hook:y-1 rag:A-2,circle
Fractured Spiteful Jar,b8d4dd,90413e,thing:jar:A:k:k one lick batw,split
Angled Scorpion,4c474d,dec57c,scorp:A eyes3 mand crest:B,thorn
Abstract Torch Goon,b45e4f,b6734a,brute:A:u:k sk:4 hood evil scarfm:B vest torch,hunt
Split-View Grim Reaper,a18566,b8d4dd,robe:A-1 sk:w-1 hood:A-3 socket:B+2 rag:A-3 collar:B scythe,phase
Cafe Mean Shark,32374b,90413e,fish:A fin:A scar maw helm:s,zip
Fractured Wolf Soldier,394057,b45e4f,kid:n:k:k sk:A cat:A spikedh evil snout:A+2 fangs tbush:A belt sword,guard
Angled Swamp Croc,85a86c,b48055,low:A spines:B evil jaws:A+1 crest:B scar,rush
Abstract Evil Toaster,777e87,353336,thing:toast:A:k:k one grinz chef,shoot
Split-View Ice Raider,e4e0d8,434a67,coat:A:n:k sk:2 beard:w hood:w evil scarfm:B belt hammer,chill
Cafe Mean Pineapple,98b16a,a74e43,thing:pine:A:k:k eyepatch grinz spk axe,brawl
Fractured Lightning Sprite,daca8f,ded9ce,imp:A crest:B glow:w grinz boltc:B batw:B hex:y,dive
Angled Bone King,c8c3bd,b45e4f,coat:B-2:k:k sk:A crown socket:B+3 cape:B-1 collar:y sword scar,cast
Abstract Metal Golem,32374b,b45e4f,rock:A:A-1 visor:B grinz core:B helm:A-1 chimney,guard
Split-View Two-Headed Ogre,795c44,b45e4f,twin:A sk:A dhorn evil under loin mace scar,plod
Cafe Haunted House,9774b3,b6734a,haunt:house:A:k:k eyes3 maw batw:k hag,shy
Fractured Crab Warlord,a74e43,d2b564,crab:A evil grinz pirate,bossleap,2.4
=psyche|Psychedelic
Kaleidoscope Goblin,5aa84a,a8703f,hunch:k+2 sk:A elf:A evil grinz loin club,trot
Technicolor Spy Drone,76869a,7fc05a,drone:A ant:s scar,fly
Far-Out Razor Raptor,a86fe0,3a3b46,rex:A mohawk:B evil snout:A+1 maw tspike stripes:B spines:B claws spk,leap
Trippy Sky Raider,d8803a,2f8f94,dress:A:u:k sk:3 curls:s+2 helm:s evil scarfm jet:B sash sword,beam
Wavy Royal Slime,e0702a,f6dc7a,blob:A tiara one stache:k rag:B,split
Kaleidoscope Banshee,5aa84a,5a9ae8,dress:A:k:A sk:A+2 weeds:B evil:B maw rag:A-2 fringeb claws scar,beam
Technicolor Cave Bat,353f48,f07ab8,bat:A elf:A evil maw collar:B scar,swoop
Far-Out Snap Flower,5ac8b4,ffd75a,snap:A glow:y+3 scar,pop
Trippy Goblin Archer,5aa84a,b8322f,hunch:k+2 sk:A elf:A hood evil under sash bowa,shoot
Wavy Cursed Bell,d8803a,e5533c,thing:bell:A:k:k one grinz iron,ring
Kaleidoscope Horn Beetle,b88a58,76869a,bug:A uni:B glow:B mand ant:k plates:B scar,rush
Technicolor Space Raider,6a3f9a,3f8a4f,tall:A:A-2:k sk:b+2 phones eyes3 nomouth zip blaster,fly
Far-Out Flying Skull,f2ecdc,9ac84f,skul:A dhorn spk,dive
Trippy Angler,6a3f9a,b8ecff,fish:A lure evil maw spines:B,stalk
Wavy Goblin Bomber,5aa84a,b8322f,hunch:p-2 sk:A elf:A goggles evil grinz belt keg,lob
Kaleidoscope Horned Lizard,6f4a30,f2ecdc,low:A fhorn:B rhino:B evil hsnout:A+1 spines:B tspike cracks chains,rush
Technicolor Gun Turret,76869a,e8b02f,gun:A glow:B nomouth bolt,gun
Far-Out Cruel Cook,9ac84f,3f8a4f,kid:A:k:k sk:4 chef braid:u+2 evil grinz apron:w club:u+3,lob
Trippy Blue Snapper,5ac8b4,f07ab8,snap:A evil horn:w scar,lob
Wavy Vampire Bat,c0384a,f2ecdc,bat:A:B-2 cat:A glow:y+3 fangs iron,dive
Kaleidoscope Skull Bat,f2ecdc,c0384a,skul:A dwing:B dhorn:B-1 chains,fly
Technicolor Fire Spirit,f6dc7a,f8f4ea,wisp:A eyes3 grinz iron,fly
Far-Out Hobgoblin,5aa84a,2f3038,kid:n-1:u:k sk:A elf:A mohawk evil fangs armor:s-2 mace,walk
Trippy Boot Stomper,353f48,e8b02f,thing:boot:A:k:k scar maw helm:s,bound
Wavy Swamp Titan,a8703f,ffd75a,ooze:A weeds eyes3 maw moss core:B,bosshop,2.3
=neon|Neon sign
Glowtube Orc,35e0c8,ff4fd0,brute:r-2:u:k sk:A helm:s-2 evil under spk axe,brawl
Midnight-Neon Battle Tank,c8ff4a,ff4fa0,tank:A evil frown horn:s,homing
Electric Fire Salamander,ffe14a,35e0ff,low:A fire:B glow:k spots:B spines:B maw crackb:y chains,shoot
Buzzing Wild Fighter,5dff9a,ffe14a,kid:A:u:u sk:2 spiky viking evil beard:o scar fringeb club,rush
Motel Helmet Slime,ff4fd0,6bff6a,blob:A hard:B evil grinz,plod
Glowtube Bone Hound,ff7ad8,b45cff,quad:A cat:A socket snout:A+1 ribs tthin:A collar:B chains,leap
Midnight-Neon Crooked Crow,6bff6a,ff8ad0,bird:A top evil hook:B scarf,swoop
Electric Thorn Walker,ff5f5f,35e0ff,ent:A-1 spikes:B antler:g-2 evil grinz spines:B chains,thorn
Buzzing Orc Captain,ffc03c,35e0ff,brute:k+1:k:k sk:A spikedh evil tusks rag:B skullb axe,rush
Motel Barrel Brute,35e0ff,ff8a3c,thing:barrel:A:k:k eyepatch grinz keg,roll
Glowtube Soldier Ant,b45cff,ffe14a,kid:A:A-2:k sk:A ant:A-1 evil mand belt sword,hunt
Midnight-Neon Gate Guard,8e7bff,5dff9a,brute:A:n:k sk:3 spikedh evil nomouth plates trident,guard
Electric Bone Snake,4fa0ff,ff4fa0,snake:A socket:B+2 fangs horn:A scar,back
Buzzing Sting Jelly,ff4fa0,ffe14a,jelf:A glow:B-1 maw iron:y,lift
Motel Troll,ff8a3c,6bff6a,ogre:A sk:A elf:A weeds evil under loin hammer,brawl
Glowtube Basilisk,35e0c8,ff4fd0,snake:A iron eyes3:r+2 fangs frill:B,ring
Midnight-Neon Strider Mech,c8ff4a,ff4fa0,mech:A glow:B grinz ant:s,plod
Electric Rocket Goon,ffe14a,35e0ff,stout:A:k:k sk:1 goggles:k evil frown jet:s boltc keg,zip
Buzzing Poison Shroom,5dff9a,ffe14a,thing:shroom:A:B:k one maw,walk
Motel Harpy,ff4fd0,6bff6a,bird:A lhair:B evil lips tplume:B tiara,swoop
Glowtube Grave Hand,ff7ad8,b45cff,haunt:hand:A evil maw chains,pop
Midnight-Neon Water Spirit,6bff6a,ff8ad0,wisp:A one maw drips:B,wave
Electric Bridge Troll,ff5f5f,35e0ff,ogre:A sk:A shroomc eyes3 under wart moss:g club scar,plod
Buzzing Grim Moon,ffc03c,35e0ff,haunt:moon:A eyebag grinz,float
Motel War Tank,35e0ff,ff8a3c,tank:A evil frown spikedh,bossgun,2.1
=synth|Synthwave
Laser Ogre,ffd24a,8a4fff,ogre:A sk:A bald evil fangs loin club,rush
Retrowave Saw Wheel,ff7a4a,29e7ff,sawb:A eyes3 maw scar,crawl
Sunset Cockatrice,8a5cff,ff5f8a,bird:A comb:r dhorn:B evil hook:y batw:B tspike,jump
Turbo Biker Goon,ffb04a,ff3fa0,stout:A-1:n:k sk:4 lbeard:o-2 mohawk:B evil chains wrench,trot
Gridline Ooze Man,ff5fa8,35c8ff,ooze:A dhorn:A+2 evil lick skullb,sticky
Laser Scarecrow,4affc8,8a4fff,tall:u-1:u:u sk:y+3 straw:y-2 evil sew grinz patch torch,guard
Retrowave Night Owl,ff4fd0,29e7ff,bird:A tuft:A glow:B hook:y spk chains,swoop
Sunset Wicked Gourd,5fd0ff,ff5f8a,haunt:gourd:A:k:k glow:r+2 maw crest:B batw:k lantern,haunt
Turbo Cyclops,ffd24a,ff3fa0,ogre:A sk:A fhorn one fangs loin club,lob
Gridline Scorched Sun,ff7a4a,35c8ff,thing:sunny:A:k:k shades grinz dhorn:k,ring
Laser Mantis,8a5cff,4f6fff,mant:A ant:A-1 glow:B fangs band,stalk
Retrowave Sand Raider,ffb04a,8e4fff,kid:A:u:u sk:2 bhair:u-3 cowboy glow:w scarfm:B belt blaster,hunt
Sunset Haunted Armour,ff5fa8,ff5f8a,brute:A:A-1:A-2 sk:k helm:A glow:B nomouth armor:A+1 rag:B mace chains,guard
Turbo Kraken Spawn,4affc8,ff3fa0,octo:A one mand crest:B,float
Gridline Imp,ff4fd0,35c8ff,imp:A fhorn glow:y+3 grinz tdevil batw trident,fly
Laser Chimera,5fd0ff,4f6fff,quad:A mane:B ram:w-1 evil snout:A+2 maw batw:B tdevil hoof:k spk,beam
Retrowave Sky Mine,ffd24a,8e4fff,mine:A glow:B grinz,float
Sunset Swamp Raider,ff7a4a,8a4fff,tall:A:g-3:k sk:3 hood:g-2 evil grinz moss spear,brawl
Turbo Grumpy Stump,8a5cff,29e7ff,thing:stump:A:A-2:A-3 glow:y+3 under moss club scar,rush
Gridline Angry Wasp,ffb04a,35c8ff,sting:A ant:k glow:r+2 mand crown,zip
Laser Patchwork Brute,ff5fa8,4f6fff,brute:A:n-1:k sk:A+1 short:k evil:w under sew sewb bolt:s chains hammer,brawl
Retrowave Wind Spirit,4affc8,8e4fff,wisp:A evil grinz horn:B,zip
Sunset Gremlin,ff4fd0,8a4fff,imp:A tuft evil grinz tthin crest wrench,jump
Turbo Cursed Gem,5fd0ff,29e7ff,haunt:gemy:A:k:k one grinz dhorn batw:k,beam
Gridline Night Duke,ffd24a,ff5f8a,brute:A-1:k:k sk:w-1 short:k elf:w-1 evil:r+3 fangs cape:B-1 medal hex:r,bosswalk,2.2
=galaxy|Galaxy
Cosmic Boggart,3a2f6a,c88aff,imp:A weeds elf glow:y+3 maw loin:B bone,lurk
Starry Guard Robot,3f4fa0,8fffc8,bot:A:A-2:k glow:B maw helm:s dial wrench,walk
Nebula Rhino Rammer,2f7f9a,c88aff,bulk:A rhino cat:A evil hsnout:A+1 tthin spk helm:s-1 scar,grind
Stellar Wicked Queen,8a4fc0,8fffc8,robe:A:k:k hd:A hu:A bhair:r-2 tiara evil lips rag:B medal staff,cast
Orbiting Tar Blob,6a4fc0,c88aff,ooze:A glow:B nomouth,sticky
Cosmic Skeleton,a04fb0,8fffc8,kid:A:A-1:A-2 sk:A socket ribs helm:s-2 belt mace,back
Starry Giant Mosquito,2f6fb0,ffe08a,sting:A ant:A-2 glow:r+2 lbeak:k goggles:k spk,zip
Nebula Grumpy Tree,4f5fd0,ff8ad0,ent:A evil frown moss,plod
Stellar Kobold,3a2f6a,ffe08a,hunch:k+2 sk:A crest glow:y hsnout:A+1 tdevil vest spear scar,shoot
Orbiting Killer Kite,3f4fa0,ff8ad0,haunt:kitey:A one grinz flyw bow:k,wave
Cosmic Cave Centipede,2f7f9a,ffe08a,pillar:A ant:B dhorn:B evil mand,trot
Starry Cruel Prince,8a4fc0,ff8ad0,tall:A:w:k hd:A hu:A short:k+1 laurel evil frown cape:B ruff cane,guard
Nebula Skeleton Archer,6a4fc0,ffe08a,tall:A:A-1:A-2 sk:A socket:y+2 ribs hood:B quiver belt bowa,shoot
Stellar Claw Crab,a04fb0,ff8ad0,crab:A eyepatch grinz helm:s,trot
Orbiting Minotaur,2f6fb0,ffb04a,were:A dhorn evil hsnout:A+2 ring tthin skullb mace,rush
Cosmic Snapping Turtle,4f5fd0,8fe0ff,tort:A evil maw moss weeds,roll
Starry Rust Bot,3a2f6a,ffb04a,bot:A:s-2:k glow:B grinz bolt patch mace,hunt
Nebula Evil Puppet,3f4fa0,8fe0ff,kid:A:B:r sk:u+4 cap:B evil:w grinz bowtie chains balloon:k,back
Stellar Cactus Crook,2f7f9a,ffb04a,thing:cactus:A:g-3:u bandana:r bmask grinz blaster,thorn
Orbiting Dart Fly,8a4fc0,8fe0ff,sting:A ant:A-2 goggles:k frown scar,zip
Cosmic Skeleton Knight,6a4fc0,ffb04a,brute:s-2:A-1:k sk:A knights:s-3 socket:c+2 rag:B spk axe scar,guard
Starry Shadow Spirit,a04fb0,8fe0ff,wisp:A eyes3:B maw tents:A+1,haunt
Nebula Snow Beast,2f6fb0,7fe0d8,ogre:A sk:A curls:A-1 glow:B fangs moss:w chains club:c+2 scar,chill
Stellar Junk Bag,4f5fd0,ffd88a,thing:bagy:A:k:k one grinz fish,lurk
Orbiting Serpent Queen,3a2f6a,7fe0d8,naga:A:A sk:A+2 snakes:g tiara glow:B lips armor:y-1 trident,bosswalk,2.2
=lava|Molten lava
Molten Werewolf,5f3a34,ff7a1f,were:A tuft:A evil snout:A+2 fangs tbush:A vest:r-1 claws,leap
Smouldering Spring Bot,6a3a34,ffb03a,spring:A glow:B+3 grinz ant:s mace,bound
Volcanic Porcupine Pest,5a3430,ff8a1f,quad:A spikes:B spines:B evil hsnout:A+2 fangs belly:A+3 scar,ring
Basalt Bandit,7a3f3a,ff7a1f,kid:A:u:k hd:A hu:A bowler:k bmask evil pouch sack,thief
Magma Acid Blob,4a3236,ff4f3a,blob:A weeds glow:B-1 spit maw scar,split
Molten Bone Mage,5f3a34,ff6a1f,robe:B-2 sk:A iron socket:g+3 ribs hex:B,beam
Smouldering Dust Moth,6a3a34,ffa02f,bug:A flyw:B ant:A-2 evil frown mane:A+3 scar,fly
Volcanic Rotten Onion,5a3430,ff4f3a,thing:onion:A:k:k eyebag lick drips:g,hunt
Basalt Gargoyle,7a3f3a,ff6a1f,were:A cat:A glow:B fangs dwing:A-2 tdevil cracks claws,swoop
Magma Cold Flake,4a3236,ffa02f,haunt:flake:A:n:k one frown dhorn:B spear,rain
Molten Flea Jumper,5f3a34,ff7a1f,bug:A crest:B evil mand band,jump
Smouldering Highway Robber,6a3a34,ffb03a,coat:A:k:k hd:A hu:A bhair:A-2 pirate bmask cape:B scarf blaster,shoot
Volcanic Zombie,5a3430,ff8a1f,coat:B:u-1:k sk:A+1 sl:A hu:A weeds:k evil:w maw sew patch,walk
Basalt Shock Eel,7a3f3a,ff7a1f,serp:A crest:B evil maw spines:B,zip
Magma Fire Fiend,4a3236,ffb03a,were:A dhorn:k+1 fire:o glow:y+4 maw dwing:k+2 crackb:y hex:o,haunt
Molten Skunk Stinker,5f3a34,ff8a1f,critter:A cat:A tbush:B evil hsnout:A+2 grinz stripes:B belly:B vest:r chains,aura
Smouldering Laser Bot,6a3a34,ffa02f,bot:A:A-1:k sk:A-1 phones visor:B nomouth armor:A+1 hex:B scar,shoot
Volcanic Pirate Raider,5a3430,ff4f3a,coat:A:k:k hd:A hu:A pirate eyepatch beard:A-2 sash keg,lob
Basalt Turnip Terror,7a3f3a,ff6a1f,thing:root:A:A-2:A-3 evil grinz band dagger,jump
Magma Flying Eye,4a3236,ffa02f,orb:A dwing:A-2 dhorn:w scar,stalk
Molten Zombie Miner,5f3a34,ff4f3a,stout:u-1:n-1:k sk:A+1 hu:A hard:y-1 glow:w maw overall:n pickx,plod
Smouldering Poison Spirit,6a3a34,ff6a1f,wisp:A evil lick drips:A-2,aura
Volcanic Tusk Brute,5a3430,ff8a1f,brute:k+1:A-1:A-3 sk:A round:A evil tusks pignose:A+2 spk club,rush
Basalt Bad Hydrant,7a3f3a,ff7a1f,thing:hydrant:A:k:k scar spit cap:k mace,shoot
Magma Furnace Golem,4a3236,ffb03a,rock:A:A-1 glow:B maw core:B fire:B iron,bossrush,2.1
=flame|Living flame
Fiery Bog Lurker,a85fff,f0d0ff,ooze:A weeds glow:y+3 maw moss:g-2 tents:g-3 chains,sticky
Ember Saw Bot,3f8fff,c8f4ff,bot:A:s-3:k evil grinz chimney bolt core:B sawh,brawl
Scorching Fire Hound,ff7a2f,ffe06a,quad:A cat:A glow:B fire:o hsnout:A+1 fangs tdevil crackb:o hoof:A-3 chains,rush
Blazing Smuggler,57c25a,e8ffb0,coat:A:u:k hd:B hu:B bucket evil beard:A pack:u belt lantern,back
Flickering-Flame Jelly Block,ff5a2f,ffcf3a,cubey:A glow:k maw party,plod
Fiery Zombie Cook,ff6a2f,ffd23f,stout:w-1:k+2:k sk:A+1 hu:A chef:w-1 eyebag lick sew apron:B cleaver scar,hunt
Ember Floating Eye,e8402f,ffb03a,orb:A halo:B scar,lift
Scorching Mean Melon,ff8a3c,fff08a,thing:melon:A:g-2:k one grinz helm:s mace,roll
Blazing Mud Lump,a85fff,f0d0ff,ooze:A leaf:g one lick core:o scar,split
Flickering-Flame Castle Crusher,3f8fff,c8f4ff,thing:castle:A:A-2:k one grinz spikes:B club chains,plod
Fiery Burrow Worm,ff7a2f,ffe06a,worm:A crest:B nomouth maw cracks,pop
Ember Burglar,57c25a,e8ffb0,kid:A:k:k hd:B hu:B braid:A night bmask grinz lines:w sack,trot
Scorching Mummy,ff5a2f,ffcf3a,kid:A:A-1:A-1 sk:A wraps wrapb evil:B+3 nomouth rag:A-2 staff:y,plod
Blazing Spike Puffer,ff6a2f,ffd23f,mine:A:B fins:B evil frown cap:B,grow
Flickering-Flame Lizard Raider,e8402f,ffb03a,rex:A spines:B band evil snout:A+1 fangs tspike armor:s-2 sword skullb,shoot
Fiery Grim Wolf,ff8a3c,fff08a,quad:A tuft:A evil snout:A+2 fangs tbush:A collar:B,hunt
Ember Robot Hound,a85fff,f0d0ff,quad:A ant:s glow:B snout:A+2 grinz tspike plates:A-2 hoof:k,rush
Scorching Poacher,3f8fff,c8f4ff,kid:A:u:k hd:B hu:B bucket evil stache:A camo net,guard
Blazing Poison Pear,ff7a2f,ffe06a,thing:pear:A:k:k glow:r+2 maw hag hex,cast
Flickering-Flame Sky Ray,57c25a,e8ffb0,ray:A evil frown,zip
Fiery Ghoul,ff5a2f,ffcf3a,hunch:n-1 sk:A+2 elf:A lhair:k evil:w maw loin:B-1 bone,lurk
Ember Little Meteor,ff6a2f,ffd23f,mine:A:A-1 evil grinz fire:B,dive
Scorching Rat Crook,e8402f,ffb03a,critter:A big:A fedora:k bmask hsnout:A+1 tthin:m scarf dagger spk,trot
Blazing Wicked Cup,ff8a3c,fff08a,thing:cup:A:k:k one maw rag:B,thief
Flickering-Flame Tree Titan,a85fff,f0d0ff,ent:A glow:y+3 under antler moss,bosswalk,2.1
=shadow|Shadow play
Lurking Boar Warrior,3f3f5a,a8c8ff,brute:A:A-1:k sk:A cat:A hmane:B scar pignose:m-2 tusks armor:s-2 mace spk,bull
Dusky Robot Spider,4a2f6a,ffcf6a,spider:A glow:B nomouth,crawl
Gloomy Razorback,3a3f6a,d8e0ff,bulk:A cat:A spikes:B spines:B evil pignose:m-2 tusks tcurl scar skullb,rush
Silhouette Dark Knight,2f2f4a,8fe0ff,brute:A:A-1:k sk:A-2 knights:A glow nomouth cape:B armor:A+1 spk:A spear,guard
Twilight Ghost Slime,6a2f2a,ffb04a,blob:A veil glow:B-1 maw batw:A-1,shy
Lurking Vampire,2f5a4a,ff6a6a,tall:A-1:k:k sk:w-1 pomp:k elf:w-1 evil:r+3 fangs cape:B-1 bowtie cane scar,swoop
Dusky Bad Pixie,5a2f5a,ff8ad8,imp:A flyw:B lhair:B elf:A evil grinz tutu:B hex:B scar,circle
Gloomy Corn Creep,3f3f5a,ff6a6a,thing:corn:A:g-2:g-3 glow:r+2 maw trident:s,hunt
Silhouette Crow Crook,4a2f6a,ff8ad8,bird:A hood:B glow:y+3 beak:B collar,circle
Twilight Sour Milk,3a3f6a,c8a0ff,thing:carton:A:k:k glow:r+2 maw dagger,boing
Lurking Fat Grub,2f2f4a,8fffc0,pillar:A glow:r+2 maw drips:A-2,grow
Dusky Spiked Knight,6a2f2a,a8c8ff,stout:A-1:k:k sk:A spikedh:A glow:B nomouth spk:A-1 armor:A hammer scar,plod
Gloomy Wailing Ghost,2f5a4a,ffcf6a,ghost:A-1 weeds:A-2 glow:B-1 maw rag:A,phase
Silhouette Sea Serpent,5a2f5a,d8e0ff,serp:A fins:B evil snout:A+1 maw beard:B,wave
Twilight Shark Bruiser,3f3f5a,8fe0ff,brute:A:A-2:A-3 sk:A fin:A scar maw chains hammer,brawl
Lurking Angry Bull,4a2f6a,ffb04a,bulk:A bull:w evil hsnout:A+2 ring spines:A-2 hoof:k,rush
Dusky Robot Crab,3a3f6a,8fe0ff,crab:A glow:B grinz hard:B,trot
Gloomy Night Archer,2f2f4a,ffb04a,tall:A:k:k hd:A hu:A hood:A-1 glow:B scarfm:B quiver belt bowa,shoot
Silhouette Acorn Thug,6a2f2a,ff6a6a,thing:acorn:A:k:k evil grinz rag:B club,jump
Twilight Fire Drake,2f5a4a,ff8ad8,rex:A dwing:B dhorn:B-1 evil snout:A+1 fangs tdevil belly:B+2 skullb,swoop
Lurking Mean Ghost,5a2f5a,c8a0ff,ghost:A iron glow:B maw chains hex,shy
Dusky Rock Golem,3f3f5a,8fffc0,rock:A:A-1 glow:B nomouth crest:A+1,plod
Gloomy Croc Guard,4a2f6a,a8c8ff,rex:A spines:B helm:s evil jaws:A+1 tspike armor:s-2 mace,guard
Silhouette Stale Loaf,3a3f6a,ffcf6a,thing:loaf:A:k:k eyebag maw shroomc:g,plod
Twilight Werewolf Chief,2f2f4a,d8e0ff,were:A cat:A evil snout:A+2 fangs tbush:A rag:B skullb scar axe,bossrush,2.2
=contour|Contour map
Trailside Toad Hexer,6a5a3a,e8a03c,critter:A shroomc:B eyebag:y lick wart rag:B skullst,hop
Mapped Clockwork Soldier,7a5a3a,e8a03c,kid:A:n:k sk:s+2 top:k evil:w grinz sash blaster,guard
Hillside Sewer Rat,4a6a5a,e8603c,quad:A big:A evil hsnout:A+1 fangs whisk tthin:m-1 scar,crawl
Ridgeline Hired Sword,5a4a6a,e8603c,kid:t:u:k sk:3 helm:s-1 evil beard:y belt sword,guard
Summit Eye Slime,3a5a7a,e8603c,blob:A one:B lick tents:A-1 scar,ring
Trailside Wraith,6a5a3a,e8603c,ghost:A-1 hood:A-3 glow:B nomouth tents:A-2 scythe scar,haunt
Mapped Storm Cloud,7a5a3a,c0503a,storm:A evil maw spk,rain
Hillside Spore Puff,4a6a5a,c0503a,mine:A:B evil frown leaf,drift
Ridgeline Goat Fiend,5a4a6a,c0503a,were:A fhorn glow:y+3 hsnout:A+2 goatee:A+3 rag:r-2 scythe,rush
Summit Mouldy Cheese,3a5a7a,c0503a,thing:cheese:A:k:k one maw shroomc:B dagger,split
Trailside Cave Leech,6a5a3a,3f7fa8,slug:A evil maw,sticky
Mapped Henchman,7a5a3a,3f7fa8,brute:b+3:k:k sk:1 bowler shades:k frown tie wrench,walk
Hillside Ghost Pirate,4a6a5a,3f7fa8,ghost:A bandana:B socket beard:A+3 belt cane:s,haunt
Ridgeline Ink Squid,5a4a6a,3f7fa8,octo:A top evil mand,lift
Summit Fox Trickster,3a5a7a,e8a03c,critter:A cat:A tuft:B bmask:B-2 snout:A+2 tbush:A+2 collar hex,cast
Trailside Bad Badger,6a5a3a,e8a03c,bulk:A round:A stripes:w evil snout:A+2 fangs tstub vest:B club,brawl
Mapped Steam Brute,7a5a3a,e8a03c,brute:A:A-2:k sk:A-1 chimney hard:B glow:B grinz dial hammer,rush
Hillside Big Bruiser,4a6a5a,e8a03c,brute:u+2:n:k sk:4 bald evil under overall mace,rush
Ridgeline Mean Pineapple,5a4a6a,e8603c,thing:pine:A:k:k evil maw spk mace,ring
Summit Lightning Sprite,3a5a7a,e8603c,imp:A spikes:B glow:w grinz boltc:B batw:B hex:B,dive
Trailside Grim Reaper,6a5a3a,e8603c,robe:A-1 sk:w-1 hood:A-3 socket:B+2 batw:k chains scythe:B+2,phase
Mapped Lava Golem,7a5a3a,e8603c,rock:A:A-1 evil maw crackb:B core:B dhorn:A-1 scar,lob
Hillside Weasel Crook,4a6a5a,c0503a,tall:r-2:u:k sk:A round:A fedora:k bmask hsnout:A+2 fangs belt dagger,shoot
Ridgeline Bad Burger,5a4a6a,c0503a,thing:burger:A:k:k one lick iron,bound
Summit Wizard Tyrant,3a5a7a,c0503a,robe:y-1 sk:2 lbeard:k+2 iron:y evil cape:B medal skullst,bossfly,2.3
`);
