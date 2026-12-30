/* 4K Game Dev Studio - more models, part 9: five hundred fighters. Fifty kinds, ten of each, with their own names, looks, weight, speed and moves.
   Produced by Jack Orville Rose Jr. */
'use strict';
(() => { window.GDS3.KIT = 'rt-kit11.js';
const G = window.GDS3, { S } = G.kit, { o, two, rep, fam, mul, mix } = G.kit3, { person, SK } = G.kit5; G.GROUPS.push('Fighters');
/* id | kind | colors top/legs | hair | hats | clothes (- same color as top, = legs) | face | in the hand | width, weight, speed, jump | styles of move */
const K = `boxer|boxer|c8302c/f0ece0 2f5ad8/1c1c20 f0b02a/2a2c34 3a9a5a/f0ece0 1c1c20/c8302c|short bald afro mohawk|band||||1.1 104 7.4 2.5|plain star
kickfighter|kickboxer|1c1c20/e8412c 2f8ad8/f0ece0 e8e83a/1c1c20 8a3ab8/2a2c34 ffffff/2f5ad8|pony spiky short braids|band -||||1 92 8.6 3.1|wind plain
karateka|karate master|f4f0e8/f4f0e8 2a2c34/2a2c34 c8402c/f4f0e8 3a5a8a/3a5a8a e8d8b0/e8d8b0|short bun bald pony|band|||| 1 98 8 2.9|plain earth
wrestler|wrestler|d8203a/2f5ad8 3aa860/f0b02a f0801a/1c1c20 8a3ab8/ffd23a 2f7ad8/ffffff|bald long mohawk short||cape star|mask tache||1.26 124 6.6 2.2|earth plain
sumo|sumo wrestler|e0a57e/c8302c c98a5e/2f5ad8 f2c9a4/1c1c20 a5683f/f0ece0 e0a57e/3aa860|bun||belly|||1.42 138 5.6 2|earth water
capoeira|dance fighter|ffffff/f0b02a 3aa860/ffffff f0e060/2f8ad8 e86a3a/f4f0e4 2f9a92/ffffff|braids afro curly pony|band||||.96 90 8.8 3.3|wind star
streetbrawler|street brawler|4a5a7a/3a3e48 8a3a2a/2a3a5a 5a5e68/3a4a6a 2a2c34/5a4a3a c87a2a/2a3a5a|mohawk spiky short afro|cap beanie|vest|shades||1.08 106 7.2 2.6|plain fire
masked|masked champion|ffd23a/d8203a 2f5ad8/f0b02a d8203a/ffffff 3aa860/1c1c20 e86ab0/8a3ab8|bald||cape star|mask||1.14 112 7.4 2.7|star plain
ninjax|shadow ninja|1c1c20/1c1c20 2a2a4a/1c1c20 3a1c2a/1c1c20 1c3a2a/14201a 3a3a44/22222a|0|band|scarf|ninja|sword|.94 84 9.6 3.5|shadow thunder
kunoichi|storm runner|5a2a8a/2a1a4a 2a5a9a/1a2a4a 9a2a4a/2a1420 2a7a6a/14302a e8e8f0/3a3a4a|pony bun braids|band|scarf|ninja||.9 80 9.8 3.6|thunder light
samuraix|wandering samurai|8a2a2a/2a2c34 2a4a7a/1c1c20 3a5a3a/2a2c34 e8e0d0/3a3a4a 5a3a6a/1c1c20|bun long|samurai straw|robe||sword|1.04 102 7.4 2.7|plain wind
ronin|broken-blade ronin|5a5048/3a3430 3a4a5a/2a2c34 6a3a2a/2a1c18 4a4a3a/2a2a22 7a6a5a/3a3430|wild long|straw|robe scarf|beard|sword|1.06 104 7 2.6|shadow earth
swordmaid|sword dancer|e8486a/f0d8c0 3a8ad8/e0e8f0 f0b02a/5a3a1a 8a5ae8/2a2040 2fb8a8/e8f4f0|long pony|flower|dress||sword|.92 86 8.8 3.3|wind light
paladinx|sun paladin|f0ece0/b8a060 e8e0c0/8a7a50 ffffff/c8a850 f0d8a0/7a5a30 e0e8f0/a89a60|short long|knightv|plate cape||sword|1.16 118 6.6 2.4|light star
darkblade|night knight|2a2c34/1c1c20 3a1c2a/1c1418 1c2a3a/141c28 2c1c3a/18101f 303030/181818|0|knightv|plate cape||sword|1.2 122 6.4 2.3|shadow fire
frostknight|frost knight|a8d8f0/4a7aa0 c8e8f8/5a8ab0 8ac0e8/2a5a88 e0f0ff/7a9ab8 6ab0d8/30587a|0|knightv viking|plate fur||axe|1.18 120 6.5 2.4|ice
vikingx|sea raider|7a5a3a/4a3a2a 8a3a2a/3a2a20 3a5a6a/2a3a44 6a6a4a/3a3a2a 9a7a4a/4a3a28|long braids|viking|fur|longbeard|axe|1.2 119 6.8 2.4|earth ice
barbarianx|barbarian|a5683f/6a4a2a c98a5e/5a3a22 7c4a2c/3a2a1a e0a57e/6a5030 5a3420/4a3a2a|wild long mohawk||fur|beard|axe|1.24 121 6.9 2.4|earth fire
gladiatorx|arena champion|b8803a/8a2a2a c8a050/2f4a8a a86a3a/3a3a3a d8b870/6a2a5a 9a8a6a/2a6a4a|short||plate cape||sword|1.12 110 7.2 2.6|plain light
spearguard|spear guard|3a6a9a/d8c8a0 9a3a3a/d8c8a0 4a7a4a/d8c8a0 6a4a8a/d8c8a0 b8a040/5a4a30|short pony|knightv band|plate||trident|1.06 105 7.4 2.7|light water
archerx|forest archer|4a7a3a/6a5a3a 7a8a3a/4a3a2a 3a6a5a/5a4a30 8a6a3a/3a4a2a 5a8a5a/3a3a2a|long braids pony|elf hood|cape||staff|.94 86 8.8 3.2|wind light
flamedancer|flame dancer|f0501c/5a1c14 ffa02a/8a2a14 e83a4a/3a1018 ffd03a/a83a14 c83a1c/2a1010|long wild pony|flower|dress|||.94 86 8.8 3.2|fire
pyromancer|fire mage|c8302c/3a1c1c e8702a/4a2418 a82a4a/2a141c f0a02a/5a2a14 8a1c1c/200c0c|long short|wizard|robe|beard|staff|1 94 7.2 2.7|fire star
glacier|glacier warden|8ad0f0/3a6a90 b8e4f8/4a7a9a 6ab4e0/28587c d8f0ff/6a90b0 9ac8e8/3a6080|spiky long|hood|coat fur||staff|1.1 112 6.6 2.5|ice water
snowmaiden|snow caller|e8f4ff/a8c8e0 c8e0f8/7aa0c8 f4e8ff/b0a0d0 d0f0f0/80b0b8 ffffff/c0d0e0|long pigtails bun|beanie|gown||wand|.9 82 8 3.2|ice light
stormcaller|storm caller|5a4ab8/2a2450 3a5ae8/1c2a60 8a7ae8/3a3070 ffe04a/3a3a5a 4a8ad8/203a5a|spiky wild|hood|robe||staff|.98 92 8 2.9|thunder wind
voltpunk|volt punk|ffe03a/1c1c20 3ae8c8/2a2040 ff4aa8/1c1c30 a8f03a/20202a 5a8aff/1a1a24|mohawk spiky pigtails|phones|vest|shades||.96 88 9 3|thunder star
windmonk|wind monk|f0a040/c87a2a d8c070/a08a40 e8602a/9a3a14 b8d8a0/6a8a50 f4e4c0/b8a070|bald||robe|||1 94 8.4 3.4|wind
tidemage|tide mage|2a8ac8/1c4a78 3ab8b8/1c6068 4a6ae8/202c70 6ad0e8/2a6a88 2a6a9a/14304a|long curly|crown wizard|robe||staff|1 96 7.4 2.9|water ice
pearldiver|pearl diver|2fa8b8/1c5a68 e8706a/2a5a6a 3a7ad8/1c3a68 f0b84a/2a6a78 6ac0a0/2a5a50|bob short|diver|tank2|||1.08 106 7 2.8|water light
piratex|reef pirate|c8302c/2a2c34 f0ece0/3a2a20 2f5a8a/1c1c20 8a5a2a/2a2018 3a3a44/5a1c1c|long short|bandana top|coat|patch|sword|1.06 104 7.4 2.7|water plain
quarry|stone fist|9a948a/6a645c b0a898/7a7468 807a78/54504e a89878/6a5c48 8a94a0/545c66|0||belly|||1.38 136 5.6 2|earth
clayguardian|clay guardian|c87a4a/8a4a2a d8a070/9a6a42 a85a3a/6a3420 e0b890/a07850 b86a5a/703c30|0|turban|robe|||1.3 130 5.9 2.1|earth fire
sandwalker|sand walker|e8c888/b89858 d8a860/8a6a3a f0dcb0/c0a870 c8986a/7a5636 e0b070/9a7040|0 long|turban|scarf robe|ninja|sword|1 95 8.2 2.9|earth wind
beastkin|beast warrior|a87a4a/5a4028 7a7a84/40404a c8a070/6a5038 5a4a3a/302820 e0d0c0/8a7a6a|wild spiky||fur|fangs||1.12 108 8.4 3|plain shadow
wolfheart|wolf heart|6a7280/3a4048 8a8a90/4a4a50 4a5058/282c32 b0b4bc/6a6e78 5a4a44/302826|wild long||fur vest|fangs||1.08 103 8.8 3.1|shadow ice
druidx|grove keeper|5a8a3a/6a4a2a 7aa84a/5a3a20 3a7a4a/4a3a28 9ab05a/6a5a30 4a6a2a/3a2a1a|long braids|flower|robe|beard|staff|1.04 101 7 2.7|earth water
witchx|hex witch|5a2a7a/2a1440 3a2a5a/1c1430 7a2a5a/3a142c 2a4a4a/142626 4a1c6a/200c30|long wild|wizard|gown||broom|.94 87 8 3.1|shadow star
warlock|void warlock|2a1a4a/140c28 3a1a3a/1c0c1c 1a2a4a/0c1428 4a2a6a/20143a 1c1c2c/0e0e18|0|hood|robe|patch|staff|1.04 99 7.2 2.8|shadow
moonpriest|moon priest|c8c8f0/6a6aa0 a8b0e0/50588a e0d8f8/8078a8 9ac0e8/4a6890 f0f0ff/9090b8|long bun|hood crown|gown||wand|.96 90 7.6 3.1|light shadow
starsinger|star singer|ff7ac8/5a2a7a ffd23a/8a3a8a 7a8aff/3a2a8a ff9a5a/6a2a5a 5ae0d8/2a4a8a|pigtails curly bob|bow|dress star|||.88 80 8.8 3.4|star light
hero2|caped hero|d8202c/2f4ad8 2f5ad8/d8202c 3aa860/ffd23a 8a3ae8/2a2c34 f0801a/2a3a6a|short long||cape star|mask||1.12 109 8.2 3.2|star thunder
antihero|midnight vigilante|2a2c38/1c1c24 3a3a4a/20202c 1c2838/10161f 38242c/1c1216 2c3428/161a14|0 short|hood|cape|mask||1.06 102 8.2 3|shadow plain
cyborgx|cyborg|a8b4c0/4a5460 c8ccd4/3a3e48 7a8a9a/303840 e0a050/3a3230 6ab8c8/28404a|mohawk short||plate|goggles||1.16 116 7.2 2.6|thunder fire
mechpilot|mech pilot|f0702a/e8e8ec 3a8ae8/e8e8ec e8e03a/3a3e48 5ac88a/e8e8ec d84a8a/2a2c34|short pony|helmet|number|||1.02 99 7.8 2.8|thunder plain
spacemarine|star trooper|e8e8f0/8a8a98 4a6a8a/2a3a4a 8a4a3a/3a2420 4a7a5a/24382c 6a6a7a/34343e|0|space helmet|tank2|||1.2 118 6.8 2.7|star thunder
alienx|star visitor|6ae07a/2a5a3a 8ac8ff/2a4a7a d88aff/5a2a7a ffe07a/7a5a1c ff8a9a/7a2a3a|bald mohawk||belly|goggles||.96 88 8 3.4|star water
chefx|battle chef|ffffff/3a3e48 f4f0e8/8a2a2a e8f0f8/2a4a7a fff4e0/4a3a2a f0f8f0/2a5a3a|short bun|chef|apron|tache|dumb|1.18 114 6.8 2.4|fire plain
jesterx|trickster|c8202c/2f6ad8 8a3ae8/ffd23a 3aa860/d8203a f0801a/5a2a8a 2fb8a8/e8489a|0|jester|stripes|clown||.94 88 8.6 3.2|star shadow
bardx|battle bard|8a3a5a/3a4a6a 3a6a4a/6a4a2a c87a2a/3a3a5a 3a5aa8/5a4a3a a83a8a/2a2a4a|curly long|feather|cape vest|||.98 93 8 2.9|star wind`;
const A = 'Ar Bel Cor Dax El Fen Gar Hal Is Jor Kesh Lor Mav Nor Or Pell Quin Ras Sol Tor Ul Ves Wyn Yar Zan'.split(' '), B = 'a an ek el en eth i ia ik in ino is o on or ra ric us wyn yx'.split(' '), HC = ['#2a1a12', '#6a3a1c', '#c8803a', '#e0b860', '#a84a22', '#1c1c20', '#e8e8e8', '#d83a5a', '#3a7ad8', '#8a4ad8'], hx = c => '#' + c;
const rows = []; K.split('\n').forEach((l, a) => { const [id, kind, cols, hair, hats, body, face, hand, st, els] = l.split('|').map(s => s.trim()), C = cols.split(' ').map(c => c.split('/')), HR = hair.split(' '), HT = hats ? hats.split(' ').filter(h => h !== '-') : [], BD = body ? body.split(' ') : [], [w, wt, sp, jp] = st.split(' ').map(Number), E = els.split(' '); for (let i = 0; i < 10; i++) { const n = a * 10 + i, name = A[(n * 7 + (n / 25 | 0)) % 25] + B[(n / 25 | 0) % 20], [t, g] = C[i % 5], v = i > 4; rows.push(['fg_' + id + '_' + (i + 1), `${name}, ${kind}`, { t: hx(t), l: v ? mul(hx(g), .75) : hx(g), hair: HR[i % HR.length], hc: HC[(i * 3 + a) % 10], hat: HT.length && i % 3 !== 2 ? HT[i % HT.length] : null, body: BD.filter((_, k) => (i + k) % 4 !== 3), face: face && i % 5 !== 4 ? face.split(' ')[0] : null, hand, w: w * (1 + ((i * 7) % 5 - 2) * .025), s: SK[(i * 5 + a) % 6], n }, { seed: 100 + n, els: E, weight: Math.round(wt + ((i * 3) % 7 - 3) * 2), speed: +(sp + ((i * 5) % 7 - 3) * .12).toFixed(2), jump: +(jp + ((i * 2) % 5 - 2) * .08).toFixed(2) }]); } });
const TR = { cape: q => q.hue, scarf: q => q.hue, robe: q => q.t, gown: q => q.t, dress: q => q.t, coat: q => mul(q.t, .8), vest: q => q.l, plate: q => mix(q.t, '#c0c8d0', .5), fur: q => mul(q.hc, 1.2), belly: q => q.t, tank2: q => q.hue, apron: () => '#ffffff', stripes: q => q.l, number: () => '#ffffff', star: () => '#eabb50' };
fam('Fighters', rows, (k, q) => { q.hue = ['#d8302c', '#2f6ad8', '#f0b02a', '#3aa860', '#8a4ad8', '#e8703a', '#2fb8b0', '#e84a9a', '#e8e8f0', '#2a2c34'][q.n % 10]; const stone = /^fg_(quarry|clay)/.test(q.id || ''); person(k, { s: q.s, t: q.t, l: q.l, hc: q.hc, hr: q.hair === '0' ? (q.hat || q.face === 'ninja' ? 0 : 'short') : q.hair, hat: q.hat ? [q.hat, ['crown', 'viking', 'flower', 'feather', 'jester', 'chef', 'straw'].includes(q.hat) ? undefined : q.hat === 'knightv' ? mix(q.t, '#c0c8d0', .6) : q.hue] : null, f: q.face ? [q.face] : [], fc: q.face === 'ninja' || q.face === 'mask' ? q.t : undefined, body: q.body.map(b => [b, TR[b] ? TR[b](q) : q.t]), r: q.hand ? [q.hand, q.hand === 'staff' ? q.hue : undefined] : undefined, w: q.w, gl: q.n < 10 || q.n % 3 === 0 ? q.hue : undefined, b: mul(q.l, .6) }); }, (q, br) => ({ rig: 'human', h: 1.75, rad: .3, col: 0, brawl: br }));
})();
