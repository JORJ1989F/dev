#!/usr/bin/env python3
"""Lists every game library for the studio: the names to search, one small picture strip for each game, and the list in src/editor-more9l9.js.
    python3 tools/packindex.py          run it after any change in packs/
Produced by Jack Orville Rose Jr."""
import json, pathlib
from PIL import Image
R = pathlib.Path(__file__).resolve().parent.parent; P = R / 'packs'; L = []
for f in P.glob('*/index.json'):
    j = json.load(open(f)); L.append((j['name'], f.parent.name, j))
L.sort(key=lambda q: q[0].lower().lstrip('! ')); S = 64; C = 6; at = Image.new('RGBA', (S * 3 * C, S * ((len(L) + C - 1) // C)), (0, 0, 0, 0)); names = {}
for n, (t, g, j) in enumerate(L):
    T = j['toys']; names[g] = '|'.join(r[1] for r in T); im = Image.open(P / g / 'thumbs.webp').convert('RGBA'); th, cols = j['th'], j['cols']; score = []
    for i, r in enumerate(T):
        q = im.crop(((i % cols) * th, (i // cols) * th, (i % cols + 1) * th, (i // cols + 1) * th)).resize((24, 24)); px = [p for p in q.getdata() if p[3] > 128]
        score.append((len({(p[0] >> 5, p[1] >> 5, p[2] >> 5) for p in px}) + min(len(px), 260) / 20, i, r[2]))
    score.sort(reverse=True); pick = []; grp = set()
    for s, i, k in score:
        if k not in grp: pick.append(i); grp.add(k)
        if len(pick) == 3: break
    for s, i, k in score:
        if len(pick) >= 3: break
        if i not in pick: pick.append(i)
    for k, i in enumerate(pick): at.paste(im.crop(((i % cols) * th, (i // cols) * th, (i % cols + 1) * th, (i // cols + 1) * th)).resize((S, S), Image.LANCZOS), ((n % C) * S * 3 + k * S, (n // C) * S))
at.save(P / 'covers.webp', quality=80, method=6); json.dump(names, open(P / 'names.json', 'w'), separators=(',', ':'), ensure_ascii=False)
(R / 'src/editor-more9l9.js').write_text('/* Every game library: its folder, its name and how many pieces. Made by tools/packindex.py, do not edit by hand. */\nconst GLIBS = ' + json.dumps([[g, t, len(j['toys'])] for t, g, j in L], ensure_ascii=False, separators=(',', ':')) + ';\n')
print(len(L), 'libraries,', sum(len(j['toys']) for _, _, j in L), 'pieces, covers', (P / 'covers.webp').stat().st_size // 1024, 'KB, names', (P / 'names.json').stat().st_size // 1024, 'KB')
t = R / 'repo/game-dev-studio.txt'
if t.exists():
    import re; s = t.read_text(); n = sum(len(j['toys']) for _, _, j in L); line = f'+ star All your games: {len(L)} games with {n:,} pieces of their own, each game in its own library. **See games** at the top of the Library shows them with pictures, and its search box finds a game or a thing in any of them.'
    s2 = re.sub(r'^\+ star All your games:.*$', line, s, flags=re.M) if '+ star All your games:' in s else s.replace('+ star Seamrippers:', line + '\n+ star Seamrippers:', 1); t.write_text(s2)
