"""Reads and writes a game library kept as one file, packs/<game>/all.bin: GDSP, the length of the list, the list (JSON), the length of the thumbnails, the thumbnails (webp), then every piece.
    python3 tools/packio.py GAME ...      joins index.json, thumbs.webp and toys-N.bin of a game into its all.bin
Produced by Jack Orville Rose Jr."""
import json, io, struct, sys, pathlib
P = pathlib.Path(__file__).resolve().parent.parent / 'packs'
def read(d):                                         # -> list, thumbnails (bytes), piece(row) -> (notes, sheet, model)
    d = pathlib.Path(d); f = d / 'all.bin'
    if f.exists():
        b = f.read_bytes(); n = struct.unpack('<I', b[4:8])[0]; j = json.loads(b[8:8 + n]); m = struct.unpack('<I', b[8 + n:12 + n])[0]; th = b[12 + n:12 + n + m]; o = 12 + n + m; get = lambda r: b[o:]; body = b[o:]; get = lambda r: body
    else:
        j = json.loads((d / 'index.json').read_text()); th = (d / 'thumbs.webp').read_bytes(); C = {}
        def get(r):
            k = (r[14] if len(r) > 14 and r[14] else d.name, r[5]); C[k] = C.get(k) or (d.parent / k[0] / f'toys-{k[1]}.bin').read_bytes(); return C[k]
    def piece(r): b, a = get(r), r[6]; h, s, m = r[7:10]; return b[a:a + h], b[a + h:a + h + s], b[a + h + s:a + h + s + m]
    return j, th, piece
def join(g):
    d = P / g; j, th, piece = read(d)
    if (d / 'all.bin').exists(): return
    out = b''
    for r in j['toys']:
        if len(r) > 14 and r[14] and r[14] != g: raise SystemExit(g + ' borrows pieces')
        b = b''.join(piece(r)); r[5] = 0; r[6] = len(out); out += b
    t = json.dumps(j, separators=(',', ':'), ensure_ascii=False).encode(); (d / 'all.bin').write_bytes(b'GDSP' + struct.pack('<I', len(t)) + t + struct.pack('<I', len(th)) + th + out)
    for f in [d / 'index.json', d / 'thumbs.webp', *d.glob('toys-*.bin')]: f.unlink()
if __name__ == '__main__':
    for g in sys.argv[1:]: join(g); print(g, (P / g / 'all.bin').stat().st_size // 1024, 'KB')
