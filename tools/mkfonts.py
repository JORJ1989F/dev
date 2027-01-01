#!/usr/bin/env python3
# Makes the small font files in src/fonts from the full fonts (npm packages @expo-google-fonts/* unpacked in a folder).
#   python3 tools/mkfonts.py FOLDER_WITH_TTF FOLDER_WITH_LICENSES
# Each font keeps the letters of the European languages. The inner name is changed, as the Open Font License asks for changed copies.
# Produced by Jack Orville Rose Jr.
import sys, glob, os
from fontTools import subset
from fontTools.ttLib import TTFont
src, lic = sys.argv[1:3]
out = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'src', 'fonts')
FONTS = [('clean5', 'BarlowSemiCondensed_500Medium', ''), ('clean6', 'BarlowSemiCondensed_600SemiBold', 'barlow-semi-condensed'), ('clean7', 'BarlowSemiCondensed_700Bold', ''), ('clean8', 'BarlowSemiCondensed_800ExtraBold', ''),
  ('round', 'Fredoka_600SemiBold', 'fredoka'), ('chunky', 'LuckiestGuy_400Regular', 'luckiest-guy'), ('comic', 'Bangers_400Regular', 'bangers'), ('hand', 'PatrickHand_400Regular', 'patrick-hand'),
  ('marker', 'PermanentMarker_400Regular', 'permanent-marker'), ('story', 'Lora_700Bold', 'lora'), ('grand', 'Cinzel_700Bold', 'cinzel'), ('fantasy', 'Almendra_700Bold', 'almendra'), ('oldbook', 'UncialAntiqua_400Regular', 'uncial-antiqua'),
  ('spooky', 'Creepster_400Regular', 'creepster'), ('typed', 'SpecialElite_400Regular', 'special-elite'), ('space', 'Orbitron_700Bold', 'orbitron'), ('arcade', 'PressStart2P_400Regular', 'press-start-2p'),
  ('tiny', 'Silkscreen_400Regular', 'silkscreen'), ('screen', 'VT323_400Regular', 'vt323'), ('code', 'JetBrainsMono_600SemiBold', 'jetbrains-mono'), ('code4', 'JetBrainsMono_400Regular', '')]
# how much bigger each is drawn, so every font takes about the same room
BIG = dict(chunky=1.02, comic=1.1, hand=1.12, marker=.94, story=.94, grand=.92, fantasy=1.06, oldbook=.9, spooky=1.14, typed=.9, space=.8, arcade=.62, tiny=.8, screen=1.2, code=.86, code4=1)
U = 'U+20-7E,U+A0-17F,U+192,U+1A0-1A1,U+1AF-1B0,U+218-21B,U+2C6-2DD,U+1E9E,U+2010-2027,U+2030,U+2032-2033,U+2039-203A,U+2044,U+20AC,U+2116,U+2122,U+2190-2193,U+2212,U+2605,U+2713'
notes, whole = [], {}
for id, file, pkg in FONTS:
    path = glob.glob(os.path.join(src, '**', file + '.ttf'), recursive=True)[0]
    o = subset.Options(); o.flavor = 'woff2'; o.name_IDs = ['*']; o.hinting = False; o.layout_features = ['kern', 'liga', 'mark', 'mkmk', 'ccmp', 'locl']; o.notdef_outline = True
    f = subset.load_font(path, o); s = subset.Subsetter(o); s.populate(unicodes=subset.parse_unicodes(U)); s.subset(f)
    for n in f['name'].names:
        if n.nameID in (1, 16): n.string = 'GDS ' + id
        elif n.nameID == 4: n.string = 'GDS ' + id
        elif n.nameID == 6: n.string = 'GDS-' + id
    f['head'].unitsPerEm = round(f['head'].unitsPerEm / BIG.get(id, 1))
    subset.save_font(f, os.path.join(out, id + '.woff2'), o)
    if pkg:
        t = open(glob.glob(os.path.join(lic, 'fontsource-' + pkg + '-[0-9]*', 'LICENSE'))[0], encoding='utf-8-sig').read().strip()
        if 'Apache' in t[:400]: whole['a'] = t; notes.append('%s  made from %s (Apache License 2.0)' % (id, file))
        else: cut = t.find('This Font Software is licensed'); notes.append('%s  made from %s. %s (SIL Open Font License 1.1)' % (id, file, ' '.join(t[:cut].split()))); whole.setdefault('o', t[cut:])
    print(id, os.path.getsize(os.path.join(out, id + '.woff2')))
open(os.path.join(out, 'LICENSES.txt'), 'w').write('The fonts in this game are smaller copies of free fonts. Each keeps its own license.\n\n' + '\n'.join(notes) + '\n\n\n==================== SIL OPEN FONT LICENSE ====================\n\n' + whole['o'] + '\n\n\n==================== APACHE LICENSE ====================\n\n' + whole['a'] + '\n')
