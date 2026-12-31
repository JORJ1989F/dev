"""Packs one game's characters for the studio's game libraries.   python3 tools/packgame.py seam [per file]
Reads /home/claude/bake/out/<game>/*.json, writes packs/<game>/ (index.json, thumbs.webp, toys-N.bin).
A toy in a .bin file is: its frame and joint notes as JSON, its 2D sheet (webp), its 3D mesh (raw deflate).
Produced by Jack Orville Rose Jr."""
import sys, json, base64, io, pathlib, re, shutil
from PIL import Image
game = sys.argv[1]; per = int(sys.argv[2]) if len(sys.argv) > 2 else 5
root = pathlib.Path(__file__).resolve().parent.parent; src = pathlib.Path('/home/claude/bake/out') / game; meta = json.load(open(src / 'game.meta'))
out = root / 'packs' / game; shutil.rmtree(out, True); out.mkdir(parents=True)
have = {f.stem: json.load(open(f)) for f in src.glob('*.json')}; order = [i for g in meta['groups'] for i in g['ids'] if i in have]; of = {i: k for k, g in enumerate(meta['groups']) for i in g['ids']}
missing = [i for g in meta['groups'] for i in g['ids'] if i not in have]
if missing: print('not baked yet:', len(missing), missing[:6])
TH = 96; COLS = 20; atlas = Image.new('RGBA', (TH * COLS, TH * ((len(order) + COLS - 1) // COLS)), (0, 0, 0, 0)); rows = []; buf = b''; n = 0; fi = 0
OTHER = {}
def other(g):                                        # a piece that lives in another game's files as well
    if g not in OTHER: OTHER[g] = {r[0]: r for r in json.load(open(root / 'packs' / g / 'index.json'))['toys']}
    return OTHER[g]
def thumb(b, i):
    t = Image.open(io.BytesIO(base64.b64decode(b))).convert('RGBA'); t.thumbnail((TH, TH), Image.LANCZOS); atlas.paste(t, ((i % COLS) * TH + (TH - t.width) // 2, (i // COLS) * TH + (TH - t.height) // 2))
for i, k in enumerate(order):
    d = have[k]
    if d.get('link'):
        g, w = d['link']; r = list(other(g)[w]); r[0:5] = [k, d['n'], of[k], d.get('kind') or '', d.get('sew') or '']; r += [None] * (14 - len(r)); r.append(g); rows.append(r); thumb(json.load(open(f'/home/claude/bake/out/{g}/{w}.json'))['thumb'], i); continue
    sheet = base64.b64decode(d['sheet']); mesh = base64.b64decode(d['mesh']) if d.get('mesh') else b''; fw, fh, cols, fn, cx = d['fr']
    im = Image.open(io.BytesIO(sheet)).convert('RGBA'); a = im.crop((0, 0, fw, fh)).getchannel('A').point(lambda v: 255 if v > 90 else 0); x0, y0, x1, y1 = a.getbbox() or (0, 0, fw, fh); H = y1 - y0
    if d.get('prop'):                                # a thing's box takes in every frame, so it does not stretch when it moves
        for q in range(1, fn):
            z = im.crop(((q % cols) * fw, (q // cols) * fh, (q % cols + 1) * fw, (q // cols + 1) * fh)).getchannel('A').point(lambda v: 255 if v > 90 else 0).getbbox()
            if z: x0, y0, x1, y1 = min(x0, z[0]), min(y0, z[1]), max(x1, z[2]), max(y1, z[3])
        bx = [x0, y0, x1, y1]; H = y1 - y0
    elif d.get('wide'): w9 = (x1 - x0) * .08; bx = [x0 + w9, y0, x1 - w9, y1]
    else:
        half = max(H * .24, min(H * .36, (x1 - x0) / 2)); c = cx * fw; l = max(0, c - half); r = min(fw, c + half); bx = [l, y0, r, y1]
    anim = d.get('anim') or {'idle': [0, 2], 'walk': [2, 6], 'jump': [8, 1], 'fall': [9, 1], 'hit': [10, 1], 'act': [11, 1]}
    head = json.dumps({'fr': dict(anim, w=fw, h=fh, c=cols, b=[round(v, 1) for v in bx]), 'j': d.get('j'), **({'rig': d['rig']} if d.get('rig') else {}), **({'soft': 1} if d.get('soft') else {})}, separators=(',', ':')).encode()
    thumb(d['thumb'], i)
    if n == per: (out / f'toys-{fi}.bin').write_bytes(buf); buf = b''; n = 0; fi += 1
    name = d.get('n') or k[0].upper() + k[1:]; row = [k, name, of[k], d.get('kind') or '', d.get('sew') or '', fi, len(buf), len(head), len(sheet), len(mesh), round(d.get('tall') or 1.6, 2), round((bx[2] - bx[0]) / H, 3)]
    if d.get('prop'): row += ['prop', d.get('role') or 'none']
    elif d.get('as'): row.append(d['as'])
    rows.append(row); buf += head + sheet + mesh; n += 1
if buf: (out / f'toys-{fi}.bin').write_bytes(buf); fi += 1
atlas.save(out / 'thumbs.webp', quality=82, method=6)
(out / 'index.json').write_text(json.dumps({'by': 'Produced by Jack Orville Rose Jr.', 'id': game, 'name': meta['name'], 'about': meta['about'], 'groups': [g['name'] for g in meta['groups']], 'cols': COLS, 'th': TH, 'toys': rows}, separators=(',', ':'), ensure_ascii=False))
print(len(rows), 'toys,', fi, 'files,', sum(f.stat().st_size for f in out.iterdir()) // 1024, 'KB')
