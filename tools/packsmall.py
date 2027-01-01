#!/usr/bin/env python3
"""Makes the game libraries smaller: pictures a little tighter, and models written so that they pack better (corners in the order they are used, only the difference from the one before).
    python3 tools/packsmall.py [-q 62] GAME ...
The studio puts a model back with unpack9 in src/editor-more9m.js. Produced by Jack Orville Rose Jr."""
import sys, json, io, zlib, struct, pathlib
import numpy as np
from PIL import Image
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent)); from packio import P, read
al = lambda o: (o + 3) & ~3
def zig(a): a = a.astype(np.int32); return np.where(a >= 0, a * 2, -a * 2 - 1).astype(np.uint32)
def two(a): a = a.astype(np.uint32); return (a & 255).astype(np.uint8).tobytes() + ((a >> 8) & 255).astype(np.uint8).tobytes()
def small(mesh, J):
    b = zlib.decompress(mesh, -15); out = []
    for mat, m, ic, off in J['g']:
        o = off; p = np.frombuffer(b, np.int16, m * 3, o).reshape(m, 3); o = al(o + m * 6); n = np.frombuffer(b, np.int8, m * 3, o).reshape(m, 3); o = al(o + m * 3); c = np.frombuffer(b, np.uint8, m * 3, o).reshape(m, 3); o = al(o + m * 3); w = np.frombuffer(b, np.uint8, m * 3, o).reshape(m, 3); o = al(o + m * 3); x = np.frombuffer(b, np.uint32 if m > 65535 else np.uint16, ic, o).astype(np.int64)
        if m > 65535: return None
        p = np.clip(np.round(p / 16), -2047, 2047).astype(np.int16); n = (np.round(n.astype(np.int16) / 8) * 1).astype(np.int8); c = np.minimum(255, np.round(c.astype(np.int16) / 4)).astype(np.uint8); w = w.copy(); w[:, 2] = np.round(w[:, 2] / 15)      # a 4096th of its size, 32 steps of slope, 64 of color, 17 of bend: finer than a screen shows
        u, first = np.unique(x, return_index=True); order = u[np.argsort(first)]; rest = np.setdiff1d(np.arange(m), order, assume_unique=True); order = np.concatenate([order, rest]); inv = np.empty(m, np.int64); inv[order] = np.arange(m); x = inv[x]; p, n, c, w = p[order], n[order], c[order], w[order]
        hw = np.maximum.accumulate(np.concatenate([[-1], x]))[:-1] + 1; code = hw - x
        d = np.diff(p.astype(np.int32), axis=0, prepend=np.zeros((1, 3), np.int32)); d = ((d + 32768) & 65535) - 32768; q = b''.join(two(zig(d[:, k])) for k in range(3))
        q += b''.join(np.diff(a[:, k].astype(np.int16), prepend=np.int16(0)).astype(np.uint8).tobytes() for a in (n, c, w) for k in range(3)) + two(code); out.append(q)
    return zlib.compress(b''.join(out), 9, -15)[0:] if False else (lambda z: z.compress(b''.join(out)) + z.flush())(zlib.compressobj(9, 8, -15, 9))
def sheet(s, q):
    im = Image.open(io.BytesIO(s)).convert('RGBA'); b = io.BytesIO(); im.save(b, 'WEBP', quality=q, alpha_quality=80, method=5); return b.getvalue() if len(b.getvalue()) < len(s) * .93 else s
def go(g, q):
    d = P / g; j, th, piece = read(d); was = sum(f.stat().st_size for f in d.iterdir()); C = {}; L = []
    for r in j['toys']:
        h, s, m = piece(r); H = json.loads(h); k = (r[14] if len(r) > 14 and r[14] else '', r[5], r[6])
        if k not in C:
            if not H.get('z'):
                s = sheet(s, q) if q else s
                if m:
                    z = small(m, H['j'])
                    if z and len(z) < len(m): m = z; H['z'] = 1
            h = json.dumps(H, separators=(',', ':')).encode(); C[k] = len(L); L.append((h, s, m))
        r[5] = C[k]; del r[14:]
    size = sum(len(x) for l in L for x in l); CH = 2_000_000; files = []; at = []; buf = b''
    for h, s, m in L:
        if size > 4_500_000 and len(buf) > CH: files.append(buf); buf = b''
        at.append([len(files), len(buf), len(h), len(s), len(m)]); buf += h + s + m
    files.append(buf)
    for r in j['toys']: r[5:10] = at[r[5]]
    t = json.dumps(j, separators=(',', ':'), ensure_ascii=False).encode(); keep = set()
    def put(n, b): (d / (n + '.new')).write_bytes(b); (d / (n + '.new')).replace(d / n); keep.add(n)
    if len(files) == 1: put('all.bin', b'GDSP' + struct.pack('<I', len(t)) + t + struct.pack('<I', len(th)) + th + files[0])
    else:
        put('index.json', t); put('thumbs.webp', th)
        for n, b in enumerate(files): put(f'toys-{n}.bin', b)
    for f in list(d.iterdir()):
        if f.name not in keep: f.unlink()
    now = sum(f.stat().st_size for f in d.iterdir()); return was, now, len(files)
if __name__ == '__main__':
    A = sys.argv[1:]; q = 60; T = [0, 0]
    if A[0] == '-q': q = int(A[1]); A = A[2:]
    for g in A: was, now, n = go(g, q); T[0] += was; T[1] += now; print(g, was >> 10, '->', now >> 10, 'KB in', n, 'files', flush=True)
    print('all', T[0] >> 20, '->', T[1] >> 20, 'MB')
