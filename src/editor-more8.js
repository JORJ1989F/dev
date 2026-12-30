
/* =====================================================================
   IMPORT: audio files, and songs written as notes.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
const IMPORT_NOTE = 'Guitar Pro (gp3, gp4, gp5, gpx, gp), MIDI, Power Tab, MP3, WAV, OGG, M4A and FLAC';
const PARSERS = [];                                  // [test(bytes, name), parse(bytes, name)]
function audioKind(b, name) {
  const s = (i, n) => String.fromCharCode.apply(null, b.subarray(i, i + n)), ext = (/\.([a-z0-9]+)$/i.exec(name) || [])[1];
  if (s(0, 4) === 'RIFF' && s(8, 4) === 'WAVE') return 'wav'; if (s(0, 4) === 'OggS') return 'ogg'; if (s(0, 4) === 'fLaC') return 'flac'; if (s(4, 4) === 'ftyp') return 'mp4'; if (s(0, 3) === 'ID3' || (b[0] === 255 && (b[1] & 0xe0) === 0xe0 && (b[1] & 6))) return 'mpeg'; if (b[0] === 255 && (b[1] & 0xf6) === 0xf0) return 'aac'; if (b[0] === 0x1a && b[1] === 0x45) return 'webm';
  return { mp3: 'mpeg', aac: 'aac' }[(ext || '').toLowerCase()] || '';
}
function b64(u8) { let s = ''; for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode.apply(null, u8.subarray(i, i + 32768)); return btoa(s); }
const tidyName = n => n.replace(/\.[^.]+$/, '').replace(/[_]+/g, ' ').trim().slice(0, 60) || 'Song';
async function importOne(name, bytes) {              // gives back { ref } or throws an error a person can read
  const p = PARSERS.find(q => q[0](bytes, name));
  if (p) { const g = G.normSong(p[1](bytes, name)); if (!g.chans.length || !g.chans.some(c => c.n.length)) throw new Error('it has no notes in it'); g.name = (g.name && g.name !== 'Song' ? g.name : tidyName(name)).slice(0, 60); const id = newSongId(); g.id = id; project.audio.songs[id] = g; return { ref: 'song:' + id, id: id, song: g }; }
  const kind = audioKind(bytes, name); if (!kind) throw new Error('this kind of file is not supported');
  if (bytes.length > 40e6) throw new Error('it is over 40 MB');
  let dur = 0; try { const ac = ear().ctx(), b = await ac.decodeAudioData(bytes.slice().buffer); dur = b.duration; } catch (e) { throw new Error('this browser could not read the sound in it'); }
  const id = newSongId(); project.audio.clips[id] = { id: id, name: tidyName(name), src: 'data:audio/' + kind + ';base64,' + b64(bytes), dur: dur, vol: 1 }; await keepClips(); return { ref: 'clip:' + id, id: id };
}
async function importFiles(list) {
  const done = [], bad = [];
  for (const f of list) { try { done.push(await importOne(f.name, new Uint8Array(await f.arrayBuffer()))); } catch (e) { bad.push(f.name + ': ' + (e && e.message || 'it could not be read')); } }
  if (done.length) { queueSave(); showTab('sound'); refreshSound(); if (!$('insp').contains(document.activeElement)) renderInspector(); }
  if (bad.length) dialog(done.length ? 'Some files did not open' : 'That did not open', bad.map(t => h('p', { text: t })));
  else if (done.length) toast(done.length === 1 ? 'Added ' + refName(done[0].ref) + '. Pick it anywhere music is chosen.' : done.length + ' songs added', 4000);
  return { done: done, bad: bad };
}
$('fileSong').addEventListener('change', function () { const l = Array.from(this.files || []); this.value = ''; if (l.length) importFiles(l); });

/* ---------- reading bytes ---------- */
function bytesOf(u) {
  const d = new DataView(u.buffer, u.byteOffset, u.byteLength), r = { p: 0, n: u.length, u: u, left: () => u.length - r.p };
  const need = k => { if (r.p + k > u.length) throw new Error('the file ends too early'); };
  r.u8 = () => { need(1); return u[r.p++]; }; r.i8 = () => { need(1); return (u[r.p++] << 24) >> 24; }; r.u16 = () => { need(2); r.p += 2; return d.getUint16(r.p - 2, true); }; r.i16 = () => { need(2); r.p += 2; return d.getInt16(r.p - 2, true); }; r.i32 = () => { need(4); r.p += 4; return d.getInt32(r.p - 4, true); }; r.u32 = () => { need(4); r.p += 4; return d.getUint32(r.p - 4, true); };
  r.b16 = () => { need(2); r.p += 2; return d.getUint16(r.p - 2); }; r.b32 = () => { need(4); r.p += 4; return d.getUint32(r.p - 4); };
  r.skip = k => { need(k); r.p += k; }; r.str = k => { need(k); let s = ''; for (let i = 0; i < k; i++) s += String.fromCharCode(u[r.p + i]); r.p += k; return s; };
  return r;
}

/* ---------- from bars to a song: repeats played out, ties joined, bends turned into steps ----------
   score = { name, from, bars: [{ num, den, open, times, alt, len, tempos: [[tick, bpm]] }], tracks: [{ name, prog, drum, vol, pan, bars: [[note]] }] }
   note = { t, d, m, v, s string, tie, lr let ring, pm palm mute, dead, st staccato, bend [from, to] in semitones } */
function playOrder(src) {
  const bars = src.map(b => ({ open: b.open, times: b.times, alt: b.alt })), N = bars.length, secEnd = i => { let j = i + 1; while (j < N && !bars[j].open) j++; return j; };
  for (let i = 0; i < N;) {                          // tidy each repeated section first
    const e = secEnd(i); let last = -1, a = 0; for (let k = i; k < e; k++) if (bars[k].times > 1) last = k;
    for (let k = i; k < e; k++) { if (last < 0) bars[k].alt = 0; else if (bars[k].alt) a = bars[k].alt; else if (k <= last) bars[k].alt = a; }     // an ending marked on its first bar runs up to the next mark or the last repeat sign
    i = e;
  }
  const out = [], later = (i, f) => { for (let k = i, e = secEnd(i); k < e; k++) if (f(bars[k])) return true; return false; }; let i = 0, start = 0, pass = 1, inAlt = false;
  while (i < N && out.length < 4000) {
    const b = bars[i];
    if (b.open && i !== start) { start = i; pass = 1; inAlt = false; }
    if (b.alt) { inAlt = true; if (!(b.alt & (1 << (pass - 1)))) { if (b.times > 1 && pass < b.times && !(i + 1 < N && !bars[i + 1].open && later(i + 1, q => q.alt & (1 << (pass - 1))))) { pass++; i = start; inAlt = false; } else i++; continue; } }
    else if (inAlt) { inAlt = false; if (!later(i, q => q.times > 1)) { pass = 1; start = i; } }
    out.push(i);
    if (b.times > 1) { if (pass < b.times) { pass++; i = start; inAlt = false; continue; } if (!b.alt) { pass = 1; start = i + 1; } }
    i++;
  }
  return out;
}
const HARM = { 2: 36, 3: 31, 4: 28, 5: 24, 7: 19, 8: 36, 9: 28, 10: 34, 12: 12, 14: 34, 15: 31, 16: 28, 17: 36, 19: 19, 24: 24 };       // how far above the open string a natural harmonic rings, by fret
function buildSong(sc) {
  const Q = G.PPQ, order = playOrder(sc.bars), at = [], tempos = [], sigs = []; let t = 0, lastSig = '', bpm = 0;
  for (const ix of order) { const b = sc.bars[ix], sig = b.num + '/' + b.den; at.push(t); if (sig !== lastSig) { sigs.push([t, b.num, b.den]); lastSig = sig; } for (const q of b.tempos || []) if (q[1] > 0 && q[1] !== bpm) { bpm = q[1]; tempos.push([t + q[0], bpm]); } t += b.len || Q * 4 * b.num / b.den; }
  const chans = sc.tracks.map(function (tr, ti) {
    const list = [], last = {};
    order.forEach(function (ix, k) {
      const end = at[k] + (sc.bars[ix].len || Q * 4 * sc.bars[ix].num / sc.bars[ix].den);
      for (const n of (tr.bars[ix] || []).slice().sort((a, b) => a.t - b.t)) {
        const key = tr.drum ? 'd' + n.m : 's' + (n.s == null ? n.m : n.s), was = last[key], T0 = Math.max(0, at[k] + n.t);
        if (n.tie && was) { was.d = Math.max(was.d, T0 + n.d - was.t); if (n.lr) was.end = end; continue; } if (n.tie && n.m == null) continue;
        let d = n.d, v = n.v == null ? 0.7 : n.v; if (n.dead) { d = Math.min(d, Q / 8); v *= 0.6; } else if (n.pm) d = Math.min(d, Math.max(Q / 5, d * 0.55)); else if (n.st) d *= 0.5; if (n.ghost) v *= 0.65; if (n.acc) v = Math.min(1, v * 1.2);
        const o = { t: T0, d: d, m: n.m, v: v, key: key, end: n.lr ? end : 0, bend: n.bend, trem: n.trem, trill: n.trill }; last[key] = o; list.push(o);
      }
    });
    list.sort((a, b) => a.t - b.t); const next = {}; for (let i = list.length - 1; i >= 0; i--) { const o = list[i]; if (o.end) o.d = Math.max(o.d, Math.min(o.end, next[o.key] == null ? 1e12 : next[o.key]) - o.t); else if (next[o.key] != null && !tr.drum) o.d = Math.min(o.d, Math.max(10, next[o.key] - o.t)); next[o.key] = o.t; }
    const n = [], put = (t0, d, m, v) => { if (m >= 0 && m <= 127 && d > 0) n.push(Math.round(t0), Math.max(1, Math.round(d)), m, clamp(v, 0.05, 1)); };
    for (const o of list) { const sp = o.trem || (o.trill && o.trill[1]); if (sp > 20 && o.d > sp * 1.4) { for (let x = 0, i = 0; x < o.d - 4; x += sp, i++) put(o.t + x, Math.min(sp, o.d - x), o.trill && i % 2 ? o.trill[0] : o.m, o.v); continue; } if (o.bend && (o.bend[0] || o.bend[1]) && o.d > 40) { const a = o.bend[0] || 0, b = o.bend[1] || 0; if (a === b) put(o.t, o.d, o.m + a, o.v); else { const q = Math.min(o.d * 0.4, Q / 3), k = Math.max(1, Math.min(4, Math.round(Math.abs(b - a)))); put(o.t, q, o.m + a, o.v); for (let i = 1; i <= k; i++) { const mid = Math.round((a + (b - a) * i / k) * 2) / 2, s0 = o.t + q * (1 + (i - 1) / k * 0.5), s1 = i === k ? o.t + o.d : o.t + q * (1 + i / k * 0.5); put(s0, s1 - s0, o.m + mid, o.v * 0.9); } } } else put(o.t, o.d, o.m, o.v); }
    return { name: tr.name || 'Track ' + (ti + 1), syn: G.gmSyn(tr.prog || 0, tr.drum), vol: tr.vol == null ? 0.8 : tr.vol, pan: tr.pan || 0, n: n };
  });
  return { name: sc.name, from: sc.from, tempos: tempos.length ? tempos : [[0, 120]], sigs: sigs, end: t, chans: chans.filter(c => c.n.length) };
}

/* ---------- MIDI ---------- */
function parseMidi(u) {
  const r = bytesOf(u); if (r.str(4) === 'RIFF') { r.skip(16); } else r.p = 0; if (r.str(4) !== 'MThd') throw new Error('it is not a MIDI file');
  const hl = r.b32(), fmt = r.b16(), nt = r.b16(), div = r.b16(); r.skip(Math.max(0, hl - 6)); const smpte = div & 0x8000, tpb = smpte ? (256 - (div >> 8)) * (div & 255) / 2 : div || 480, k = G.PPQ / tpb;
  const tempos = [], sigs = [], ch = new Map(); let end = 0;
  for (let ti = 0; ti < nt && r.left() >= 8; ti++) {
    const id = r.str(4), len = Math.min(r.b32(), r.left()), stop = r.p + len; if (id !== 'MTrk') { r.p = stop; ti--; continue; }
    let t = 0, run = 0, name = ''; const st = [], S = c => st[c] || (st[c] = { prog: 0, vol: 100, pan: 64, on: {}, ped: false, held: [] }), vlq = () => { let v = 0, b; do { b = r.u8(); v = v * 128 + (b & 127); } while (b & 128); return v; };
    const off = (c, m) => { const s = S(c), o = s.on[m]; if (!o) return; delete s.on[m]; if (s.ped) s.held.push(o); else o.d = t - o.t; };
    try { while (r.p < stop) {
      t += vlq(); let b = r.u8(); if (b < 128) { r.p--; b = run; if (!b) throw new Error('it is damaged'); } else if (b < 240) run = b;
      const c = b & 15, hi = b & 240;
      if (b === 255) { const ty = r.u8(), n = vlq(), p0 = r.p; if (ty === 3 && !name) name = r.str(n).trim(); else if (ty === 0x51 && n >= 3 && !smpte) tempos.push([t * k, 6e7 / (r.u8() * 65536 + r.u8() * 256 + r.u8())]); else if (ty === 0x58 && n >= 2) sigs.push([t * k, r.u8(), 1 << r.u8()]); r.p = p0 + n; if (ty === 0x2f) break; }
      else if (b === 0xf0 || b === 0xf7) r.skip(vlq()); else if (hi === 0x90 || hi === 0x80) { const m = r.u8() & 127, v = r.u8(), s = S(c); off(c, m); if (hi === 0x90 && v > 0) { const key = ti + '|' + c + '|' + s.prog; if (!ch.has(key)) ch.set(key, { ti: ti, c: c, prog: s.prog, vol: s.vol, pan: s.pan, notes: [], name: () => name }); const o = { t: t, d: 0, m: m, v: v / 127 }; ch.get(key).notes.push(o); s.on[m] = o; } }
      else if (hi === 0xb0) { const n = r.u8(), v = r.u8(), s = S(c); if (n === 7) s.vol = v; else if (n === 10) s.pan = v; else if (n === 64) { s.ped = v >= 64; if (!s.ped) { for (const o of s.held) o.d = t - o.t; s.held = []; } } } else if (hi === 0xc0) S(c).prog = r.u8() & 127; else if (hi === 0xd0) r.skip(1); else if (hi === 0xa0 || hi === 0xe0) r.skip(2); else throw new Error('it is damaged');
    } } catch (e) { if (!ch.size) throw e; }
    for (const s of st) if (s) { for (const m in s.on) s.on[m].d = t - s.on[m].t; for (const o of s.held) o.d = t - o.t; } end = Math.max(end, t); r.p = stop;
  }
  const chans = Array.from(ch.values()).map(function (q) { const n = []; q.notes.sort((a, b) => a.t - b.t); for (const o of q.notes) n.push(Math.round(o.t * k), Math.max(8, Math.round(o.d * k)), o.m, o.v); const syn = G.gmSyn(q.prog, q.c === 9); return { name: q.name() || (q.c === 9 ? 'Drums' : G.SYN[syn][0]), syn: syn, vol: q.vol / 127, pan: clamp((q.pan - 64) / 63, -1, 1), n: n }; });
  return { name: '', from: 'MIDI', tempos: tempos, sigs: sigs, end: Math.ceil(end * k / G.PPQ) * G.PPQ, chans: chans };
}
PARSERS.push([(b) => { const s = String.fromCharCode.apply(null, b.subarray(0, 24)); return s.slice(0, 4) === 'MThd' || (s.slice(0, 4) === 'RIFF' && s.slice(8, 12) === 'RMID'); }, parseMidi]);

/* ---------- Guitar Pro 3, 4 and 5 ---------- */
function parseGp345(u) {
  const r = bytesOf(u), Q = G.PPQ, bstr = k => { const n = r.u8(), s = r.str(k); return s.slice(0, Math.min(n, k)); }, istr = () => { const n = r.i32(); if (n < 1 || n > 1e6) return ''; return bstr(n - 1); };
  const ver = bstr(30), mv = /v(\d)\.(\d+)/.exec(ver); if (!mv || !/GUITAR PRO/i.test(ver)) throw new Error('it is not a Guitar Pro file'); const V = +mv[1], sub = +mv[2], v510 = V > 5 || (V === 5 && sub >= 10);
  if (V < 3 || V > 5) throw new Error('Guitar Pro ' + V + ' files of this kind are not supported');
  const name = istr(); istr(); const artist = istr(); istr(); istr(); if (V >= 5) istr(); istr(); istr(); istr(); for (let n = r.i32(); n > 0; n--) istr();
  if (V < 5) r.u8(); if (V >= 4) { r.i32(); for (let i = 0; i < 5; i++) { r.i32(); r.skip(Math.max(0, r.i32())); } }
  if (V === 5) { if (v510) r.skip(4 + 4 + 11); r.skip(4 * 7 + 2); for (let i = 0; i < 10; i++) istr(); istr(); }
  let bpm = r.i32(); if (V === 5) { if (v510) r.u8(); r.i8(); r.i32(); } else { r.i32(); if (V === 4) r.i8(); }
  const mc = []; for (let i = 0; i < 64; i++) { const prog = r.i32(), vol = r.i8(), pan = r.i8(); r.skip(6); mc.push({ prog: clamp(prog, 0, 127), vol: vol, pan: pan }); }
  if (V === 5) { r.skip(38); r.i32(); }
  const nb = r.i32(), nt = r.i32(); if (nb < 1 || nb > 20000 || nt < 1 || nt > 256) throw new Error('it is damaged');
  const bars = []; let num = 4, den = 4;
  for (let i = 0; i < nb; i++) {
    if (V === 5 && i) r.skip(1); const f = r.u8(), b = { open: !!(f & 4), times: 0, alt: 0, tempos: [] }; if (f & 1) num = r.i8(); if (f & 2) den = r.i8(); b.num = num; b.den = den;
    if (f & 8) b.times = V === 5 ? r.i8() : r.i8() + 1; if (V < 5 && f & 16) { const v = r.u8(); let have = 0; for (let k = i - 1; k >= 0; k--) { have |= bars[k].alt; if (bars[k].open) break; } b.alt = ((1 << v) - 1) ^ have; }
    if (f & 32) { istr(); r.skip(4); } if (f & 64) r.skip(2); if (V === 5) { if (f & 16) b.alt = r.u8(); if (f & 3) r.skip(4); if (!(f & 16)) r.skip(1); r.u8(); } bars.push(b);
  }
  bars[0].tempos.push([0, bpm]);
  const tracks = [], rseInst = () => { r.skip(12); if (v510) r.skip(4); else r.skip(3); };
  for (let i = 0; i < nt; i++) {
    if (V === 5 && (i === 0 || !v510)) r.skip(1); const f = r.u8(), tr = { name: bstr(40).trim(), drum: !!(f & 1), bars: [], str: [] }, ns = r.i32(); for (let k = 0; k < 7; k++) { const m = r.i32(); if (k < ns) tr.str.push(m); }
    r.i32(); const c = r.i32() - 1; r.i32(); r.i32(); tr.capo = r.i32(); r.skip(4); const q = mc[c]; if (q) { tr.prog = q.prog; tr.vol = clamp(q.vol / 13, 0, 1.2); tr.pan = clamp((q.pan - 8) / 8, -1, 1); } if (c % 16 === 9) tr.drum = true; if (V === 5 && f & 32) tr.vol = 0;
    if (V === 5) { r.skip(2 + 1 + 1 + 1 + 4 + 4 + 4 + 12); rseInst(); if (v510) { r.skip(4); istr(); istr(); } } tracks.push(tr);
  }
  if (V === 5) r.skip(v510 ? 1 : 2);
  const TUP = { 3: 2, 5: 4, 6: 4, 7: 4, 9: 8, 10: 8, 11: 8, 12: 8, 13: 8 }, vel = d => clamp(0.16 + d * 0.1, 0.2, 1);
  const bendOf = () => { r.i8(); r.i32(); const n = r.i32(); let a = 0, z = 0, top = 0; for (let i = 0; i < n; i++) { r.i32(); const v = r.i32() / 50; r.u8(); if (!i) a = v; z = v; if (Math.abs(v) > Math.abs(top)) top = v; } return n ? [a, Math.abs(z) < 0.1 && a === 0 ? top : z] : null; };
  const chord = () => {
    if (V === 3) { if (!r.u8()) { istr(); if (r.i32()) r.skip(24); return; } r.skip(4 + 4 * 5 + 1); bstr(22); r.skip(4 * 4 + 24 + 4 + 24 + 7 + 1); return; }
    if (!r.u8()) { istr(); if (r.i32()) r.skip(24); return; } r.skip(4 + 3 + 8 + 1); bstr(22); r.skip(3 + 4 + 28 + 1 + 15 + 7 + 1 + 7 + 1);
  };
  const beat = function (tr, bar, t, out) {
    const f = r.u8(), st = f & 64 ? r.u8() : 1; let d = Q * Math.pow(2, -r.i8()); if (f & 1) d *= 1.5; if (f & 32) { const n = r.i32(); d = d * (TUP[n] || n) / (n || 1); }
    let harm = 0; if (f & 2) chord(); if (f & 4) istr();
    if (f & 8) { const a = r.u8(), b = V >= 4 ? r.u8() : 0; if (V === 3) { if (a & 32) { r.u8(); r.i32(); } if (a & 64) r.skip(2); if (a & 12) harm = 1; } else { if (a & 32) r.i8(); if (b & 4) bendOf(); if (a & 64) r.skip(2); if (b & 2) r.i8(); } }
    if (f & 16) { r.i8(); if (V === 5) { rseInst(); if (!v510) r.skip(1); } const c = [r.i8(), r.i8(), r.i8(), r.i8(), r.i8(), r.i8()]; if (V === 5) istr(); const tp = r.i32(); for (const v of c) if (v >= 0) r.i8(); if (tp >= 0) { r.i8(); if (v510) r.u8(); if (tp > 0) bars[bar].tempos.push([t, tp]); } if (V >= 4) r.i8(); if (V === 5) { r.i8(); if (v510) { istr(); istr(); } } }
    const sf = r.u8();
    for (let s = 0; s < 7; s++) {
      if (!(sf & (1 << (6 - s)))) continue; const q = r.u8(), n = { t: t, d: d, s: s, v: 0.7 }; let kind = 1, fret = 0, grace = null; n.ghost = !!(q & 4); n.acc = !!(q & 64) || !!(V === 5 && q & 2);
      if (q & 32) kind = r.u8(); if (V < 5 && q & 1) r.skip(2); if (q & 16) n.v = vel(r.i8()); if (q & 32) fret = r.i8(); if (q & 128) r.skip(2); if (V === 5) { if (q & 1) r.skip(8); r.u8(); }
      let h = harm;
      if (q & 8) {
        const a = r.u8(), b = V >= 4 ? r.u8() : 0; n.lr = !!(a & 8); n.st = !!(b & 1); n.pm = !!(b & 2); if (a & 1) n.bend = bendOf();
        if (a & 16) { const gf = V === 5 ? r.u8() : r.i8(), gv = r.u8(); let gd = 0, dead = gf === -1 || gf === 255; if (V === 5) { r.u8(); gd = r.u8(); if (r.u8() & 1) dead = true; } else { gd = r.u8(); r.i8(); } grace = { fret: gf, v: vel(gv), dead: dead, d: Q / 8 }; }
        if (V >= 4) { if (b & 4) n.trem = Q * [0, 0.5, 0.25, 0.125][clamp(r.i8(), 0, 3)]; if (b & 8) r.i8(); if (b & 16) { h = r.i8(); if (V === 5) { if (h === 2) r.skip(3); else if (h === 3) r.skip(1); } } if (b & 32) { const tf = r.i8(), ts = r.i8(); if (!tr.drum && tf > 0 && s < tr.str.length) n.trill = [tr.str[s] + (tr.capo || 0) + tf, Q * [0, 0.25, 0.125, 0.0625][clamp(ts, 0, 3)]]; } }
      }
      if (s >= tr.str.length) continue; const base = tr.drum ? 0 : tr.str[s] + (tr.capo || 0); if (kind === 2) n.tie = true; else { n.m = base + clamp(fret, 0, 99); n.dead = kind === 3 && !tr.drum; if (h && !tr.drum) n.m += h === 1 && HARM[fret] ? HARM[fret] - fret : 12; }
      if (grace && !grace.dead) out.push({ t: t - grace.d, d: grace.d, s: s, m: base + grace.fret, v: grace.v }); if (st !== 0 && st !== 2) out.push(n);
    }
    if (V === 5) { const g = r.i16(); if (g & 2048) r.u8(); } return st === 0 && V >= 5 ? 0 : st === 0 ? 0 : d;
  };
  try { for (let b = 0; b < nb; b++) for (const tr of tracks) { const out = []; for (let v = 0; v < (V === 5 ? 2 : 1); v++) { let t = 0; for (let n = r.i32(); n > 0; n--) t += beat(tr, b, t, out); } if (V === 5 && r.left()) r.u8(); tr.bars[b] = out; } } catch (e) { if (!tracks.some(t => t.bars.length > 1)) throw e; }
  return buildSong({ name: (name || '') + (name && artist ? ' (' + artist + ')' : ''), from: 'Guitar Pro ' + V, bars: bars, tracks: tracks });
}
PARSERS.push([b => /GUITAR PRO/i.test(String.fromCharCode.apply(null, b.subarray(1, 31))), parseGp345]);

/* ---------- unpacking: zip archives (gp) and the older gpx container ---------- */
function inflateRaw(src) {
  let out = new Uint8Array(Math.max(4096, src.length * 4)), n = 0, p = 0, bit = 0, hold = 0;
  const bits = k => { while (bit < k) { if (p >= src.length) throw new Error('the archive is damaged'); hold |= src[p++] << bit; bit += 8; } const v = hold & ((1 << k) - 1); hold >>>= k; bit -= k; return v; }, put = b => { if (n >= out.length) { const o = new Uint8Array(out.length * 2); o.set(out); out = o; } out[n++] = b; };
  const tree = L => { const c = new Uint16Array(16), s = [], off = new Uint16Array(16); for (const l of L) c[l]++; c[0] = 0; for (let i = 1; i < 16; i++) off[i] = off[i - 1] + c[i - 1]; L.forEach((l, i) => { if (l) s[off[l]++] = i; }); return { c: c, s: s }; }, sym = t => { let code = 0, first = 0, ix = 0; for (let l = 1; l < 16; l++) { code |= bits(1); const c = t.c[l]; if (code - c < first) return t.s[ix + code - first]; ix += c; first = (first + c) << 1; code <<= 1; } throw new Error('the archive is damaged'); };
  const LB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], LX = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0], DB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577];
  let last = 0;
  while (!last) {
    last = bits(1); const ty = bits(2);
    if (ty === 0) { hold = 0; bit = 0; const len = src[p] | src[p + 1] << 8; p += 4; for (let i = 0; i < len; i++) put(src[p++]); continue; } if (ty === 3) throw new Error('the archive is damaged');
    let lt, dt; if (ty === 1) { const L = []; for (let i = 0; i < 288; i++) L.push(i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8); lt = tree(L); dt = tree(new Array(30).fill(5)); }
    else { const hl = bits(5) + 257, hd = bits(5) + 1, hc = bits(4) + 4, cl = new Array(19).fill(0), O = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]; for (let i = 0; i < hc; i++) cl[O[i]] = bits(3); const ct = tree(cl), L = []; while (L.length < hl + hd) { const s = sym(ct); if (s < 16) L.push(s); else { const v = s === 16 ? L[L.length - 1] : 0, k = s === 16 ? 3 + bits(2) : s === 17 ? 3 + bits(3) : 11 + bits(7); for (let i = 0; i < k; i++) L.push(v); } } lt = tree(L.slice(0, hl)); dt = tree(L.slice(hl)); }
    for (;;) { const s = sym(lt); if (s < 256) put(s); else if (s === 256) break; else { const len = LB[s - 257] + bits(LX[s - 257]), q = sym(dt), dist = DB[q] + bits(q < 4 ? 0 : (q >> 1) - 1); if (dist > n) throw new Error('the archive is damaged'); for (let i = 0; i < len; i++) put(out[n - dist]); } if (n > 2e8) throw new Error('the archive is too big'); }
  }
  return out.slice(0, n);
}
function unzipOne(u, want) {
  const d = new DataView(u.buffer, u.byteOffset, u.byteLength); let e = u.length - 22; while (e >= 0 && d.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error('the archive is damaged'); let p = d.getUint32(e + 16, true);
  for (let i = d.getUint16(e + 10, true); i > 0; i--) { const m = d.getUint16(p + 10, true), cs = d.getUint32(p + 20, true), nl = d.getUint16(p + 28, true), xl = d.getUint16(p + 30, true), cl = d.getUint16(p + 32, true), lo = d.getUint32(p + 42, true), name = String.fromCharCode.apply(null, u.subarray(p + 46, p + 46 + nl)); if (want.test(name)) { const q = lo + 30 + d.getUint16(lo + 26, true) + d.getUint16(lo + 28, true), raw = u.subarray(q, q + cs); return m === 0 ? raw : inflateRaw(raw); } p += 46 + nl + xl + cl; }
  throw new Error('there is no score in it');
}
function gpxScore(u) {
  let tag = String.fromCharCode.apply(null, u.subarray(0, 4)), data = u.subarray(4);
  if (tag === 'BCFZ') {
    const want = data[0] | data[1] << 8 | data[2] << 16 | data[3] << 24; if (want < 0 || want > 2e8) throw new Error('it is damaged'); const out = new Uint8Array(want + 65536); let n = 0, p = 32; const total = data.length * 8, bit = () => { if (p >= total) throw 0; const v = data[p >> 3] >> (7 - (p & 7)) & 1; p++; return v; }, big = k => { let v = 0; while (k--) v = v << 1 | bit(); return v; }, rev = k => { let v = 0; for (let i = 0; i < k; i++) v |= bit() << i; return v; };
    try { while (n < want) { if (bit()) { const w = big(4), off = rev(w), len = Math.min(off, rev(w)), s = n - off; if (s < 0) break; for (let i = 0; i < len; i++) out[n++] = out[s + i]; } else for (let i = rev(2); i > 0; i--) out[n++] = big(8); } } catch (e) { if (e !== 0) throw e; }
    data = out.subarray(4, n);
  } else if (tag !== 'BCFS') throw new Error('it is not a Guitar Pro 6 file');
  const i32 = p => data[p] | data[p + 1] << 8 | data[p + 2] << 16 | data[p + 3] << 24;
  for (let o = 4096; o + 3 < data.length; o += 4096) { if (i32(o) !== 2) continue; let nm = ''; for (let i = 0; i < 127 && data[o + 4 + i]; i++) nm += String.fromCharCode(data[o + 4 + i]); if (nm !== 'score.gpif') continue; const size = i32(o + 0x8c), buf = new Uint8Array(size + 4096); let n = 0; for (let q = o + 0x94; n < size; q += 4) { const s = i32(q); if (!s) break; const part = data.subarray(s * 4096, Math.min(data.length, s * 4096 + 4096)); buf.set(part.subarray(0, Math.max(0, buf.length - n)), n); n += 4096; } return buf.subarray(0, size); }
  throw new Error('there is no score in it');
}

/* ---------- Guitar Pro 6, 7 and 8 ---------- */
function parseGpif(bytes, from) {
  const doc = new DOMParser().parseFromString(new TextDecoder('utf-8').decode(bytes).replace(/\u0000+$/, ''), 'text/xml'), root = doc.documentElement; if (!root || root.nodeName !== 'GPIF') throw new Error('its score could not be read');
  const Q = G.PPQ, kid = (n, path) => { for (const k of path.split('/')) { if (!n) return null; let f = null; for (const c of n.children) if (c.nodeName === k) { f = c; break; } n = f; } return n; }, tx = (n, path) => { const k = path ? kid(n, path) : n; return k ? k.textContent.trim() : ''; }, all = (n, path) => { const i = path.lastIndexOf('/'), p = i < 0 ? n : kid(n, path.slice(0, i)), k = path.slice(i + 1); return p ? Array.from(p.children).filter(c => c.nodeName === k) : []; }, ids = s => s ? s.split(/\s+/).filter(Boolean) : [], byId = path => { const m = {}; for (const n of all(root, path)) m[n.getAttribute('id')] = n; return m; }, prop = (n, k) => all(n, 'Properties/Property').find(p => p.getAttribute('name') === k);
  const TR = byId('Tracks/Track'), BA = byId('Bars/Bar'), VO = byId('Voices/Voice'), BE = byId('Beats/Beat'), NO = byId('Notes/Note'), RH = byId('Rhythms/Rhythm'), masters = all(root, 'MasterBars/MasterBar'), order = ids(tx(root, 'MasterTrack/Tracks')).filter(i => TR[i]);
  const G6 = [[36, 36, 36], [38, 38, 37], [56, 56, 56], [56, 56, 56], [56, 56, 56], [43, 43, 43], [45, 45, 45], [47, 47, 47], [48, 48, 48], [50, 50, 50], [42, 46, 46], [44, 44, 44], [57, 57, 57], [49, 49, 49], [55, 55, 55], [51, 51, 53], [52, 52, 52]], NV = { Long: 0.25, Whole: 1, Half: 2, Quarter: 4, Eighth: 8, '16th': 16, '32nd': 32, '64th': 64, '128th': 128, '256th': 256 }, DY = { PPP: 0.2, PP: 0.3, P: 0.42, MP: 0.55, MF: 0.68, F: 0.8, FF: 0.9, FFF: 1 };
  const tracks = [], lanes = [];                     // a lane is one staff: bars are listed lane by lane
  for (const id of (order.length ? order : Object.keys(TR))) {
    const n = TR[id], gm = kid(n, 'GeneralMidi'), inst = kid(n, 'Instrument'), ref = inst ? inst.getAttribute('ref') || '' : '', staves = all(n, 'Staves/Staff'), drum = (gm && gm.getAttribute('table') === 'Percussion') || /drum/i.test(tx(n, 'InstrumentSet/Type')) || /drumkit/i.test(ref), par = ids(tx(n, 'RSE/ChannelStrip/Parameters')).map(Number);
    const tr = { name: tx(n, 'Name').replace(/\s+/g, ' '), drum: drum, prog: +(tx(n, 'GeneralMidi/Program') || tx(n, 'Sounds/Sound/MIDI/Program') || 0), vol: par.length > 12 ? clamp(0.35 + par[12] * 0.75, 0, 1.2) : 0.8, pan: par.length > 11 ? clamp(par[11] * 2 - 1, -1, 1) : 0, bars: [], art: [] }; if (tx(n, 'PlaybackState') === 'Mute') tr.vol = 0;
    for (const e of all(n, 'InstrumentSet/Elements/Element')) for (const a of all(e, 'Articulations/Articulation')) tr.art.push(+(tx(a, 'OutputMidiNumber') || ids(tx(a, 'InputMidiNumbers'))[0] || 38));
    const src = staves.length ? staves : /-gs$|GrandStaff$/.test(ref) ? [n, n] : [n]; tracks.push(tr);
    for (const q of src) { const tu = prop(q, 'Tuning') || prop(n, 'Tuning'), cp = prop(q, 'CapoFret') || prop(n, 'CapoFret'); lanes.push({ tr: tr, li: lanes.length, str: tu ? ids(tx(tu, 'Pitches')).map(Number) : [], capo: cp ? +tx(cp, 'Fret') || 0 : 0 }); }
  }
  const bars = masters.map(function (m) { const t = tx(m, 'Time').split('/'), rp = kid(m, 'Repeat'), b = { num: +t[0] || 4, den: +t[1] || 4, open: !!rp && rp.getAttribute('start') === 'true', times: rp && rp.getAttribute('end') === 'true' ? Math.max(2, +rp.getAttribute('count') || 2) : 0, alt: 0, tempos: [] }; for (const a of ids(tx(m, 'AlternateEndings'))) b.alt |= 1 << (+a - 1); return b; });
  for (const a of all(root, 'MasterTrack/Automations/Automation')) if (tx(a, 'Type') === 'Tempo') { const b = bars[+tx(a, 'Bar')], v = ids(tx(a, 'Value')); if (b && +v[0] > 0) b.tempos.push([Math.round((+tx(a, 'Position') || 0) * Q * 4 * b.num / b.den), +v[0] * ([0, 0.5, 1, 1.5, 2, 3][+v[1]] || 1)]); }
  for (const b of bars) b.tempos.sort((x, y) => x[0] - y[0]);
  masters.forEach(function (m, bi) {
    let longest = 0;
    ids(tx(m, 'Bars')).forEach(function (bid, li) {
      const lane = lanes[li], bar = BA[bid]; if (!lane || !bar) return; const out = lane.tr.bars[bi] || (lane.tr.bars[bi] = []), sim = tx(bar, 'SimileMark'), bk = sim === 'Simple' ? 1 : /Double/.test(sim) ? 2 : 0;
      if (bk && lane.tr.bars[bi - bk]) { for (const q of lane.tr.bars[bi - bk]) out.push(Object.assign({}, q)); return; }
      for (const vid of ids(tx(bar, 'Voices'))) {
        const vo = VO[vid]; if (!vo) continue; let t = 0;
        for (const id of ids(tx(vo, 'Beats'))) {
          const be = BE[id]; if (!be) continue; const rn = kid(be, 'Rhythm'), rh = rn && RH[rn.getAttribute('ref')]; let d = Q * 4 / (NV[tx(rh, 'NoteValue')] || 4); const dot = rh && kid(rh, 'AugmentationDot'), tup = rh && kid(rh, 'PrimaryTuplet'), tu2 = rh && kid(rh, 'SecondaryTuplet'); if (dot) d *= 2 - Math.pow(0.5, +dot.getAttribute('count') || 1);
          for (const q of [tup, tu2]) if (q) { const nn = +(q.getAttribute('num') || tx(q, 'Num')), dd = +(q.getAttribute('den') || tx(q, 'Den')); if (nn && dd) d = d * dd / nn; }
          const gr = !!kid(be, 'GraceNotes'), vel = DY[tx(be, 'Dynamic')] || 0.68, dur = gr ? Math.min(d, Q / 8) : d;
          for (const nid of ids(tx(be, 'Notes'))) {
            const no = NO[nid]; if (!no) continue; const P = {}; for (const p of all(no, 'Properties/Property')) P[p.getAttribute('name')] = p; const pv = (k, c) => P[k] ? tx(P[k], c) : '', n = { t: gr ? t - dur : t, d: dur, v: vel }, tie = kid(no, 'Tie'), sx = pv('String', 'String');
            if (tie && tie.getAttribute('destination') === 'true') n.tie = true; if (kid(no, 'LetRing')) n.lr = true; if (P.PalmMuted) n.pm = true; if (P.Muted) n.dead = !lane.tr.drum; const ac = +tx(no, 'Accent') || 0; if (ac & 1) n.st = true; if (ac & 12) n.acc = true; if (kid(no, 'AntiAccent') && tx(no, 'AntiAccent') !== 'None') n.ghost = true;
            if (lane.tr.drum) { if (P.Element) n.m = (G6[+pv('Element', 'Element')] || [38])[+pv('Variation', 'Variation') || 0] || 38; else { const a = +tx(no, 'InstrumentArticulation'), f = pv('Fret', 'Fret'); n.m = lane.tr.art.length ? lane.tr.art[a] || lane.tr.art[0] : f !== '' ? +f : a >= 27 ? a : 38; } }
            else { if (sx !== '' && lane.str.length) { n.s = li + '.' + sx; n.m = (lane.str[+sx] || 0) + (+pv('Fret', 'Fret') || 0) + lane.capo; } else if (P.Midi) n.m = +pv('Midi', 'Number'); else if (P.Tone) n.m = (+pv('Octave', 'Number') || 0) * 12 + (+pv('Tone', 'Step') || 0); if (n.m == null) continue;
              if (P.HarmonicType) { const ht = pv('HarmonicType', 'HType') || tx(P.HarmonicType), hf = +pv('HarmonicFret', 'HFret'); if (/Natural/i.test(ht)) { const up = HARM[Math.round(hf || +pv('Fret', 'Fret'))]; if (up) n.m = n.m - (+pv('Fret', 'Fret') || 0) + up; } else if (ht && !/none/i.test(ht)) n.m += HARM[Math.round(hf)] || 12; }
              const tq = tx(no, 'Trill'); if (tq !== '' && +tq > 0) n.trill = [+tq, Q / 8]; const tm = /1\/(\d+)/.exec(tx(be, 'Tremolo')); if (tm) n.trem = Q * 4 / +tm[1];
              if (P.Bended) { const f = k => (+pv(k, 'Float') || 0) / 50, a = f('BendOriginValue'), z = f('BendDestinationValue'), mid = f('BendMiddleValue'); n.bend = [a, Math.abs(z) < 0.1 && a === 0 ? mid : z]; } }
            out.push(n);
          }
          if (!gr) t += d;
        }
        longest = Math.max(longest, t);
      }
    });
    if (longest > 0 && kid(m, 'Anacrusis') == null && bi === 0 && kid(root, 'MasterTrack/Anacrusis')) bars[0].len = Math.round(longest);
  });
  const ti = tx(root, 'Score/Title').replace(/\s+/g, ' '), ar = tx(root, 'Score/Artist').replace(/\s+/g, ' '); return buildSong({ name: ti + (ti && ar ? ' (' + ar + ')' : ''), from: from, bars: bars, tracks: tracks });
}
PARSERS.push([b => b[0] === 66 && b[1] === 67 && b[2] === 70, u => parseGpif(gpxScore(u), 'Guitar Pro 6')]);
PARSERS.push([(b, name) => b[0] === 80 && b[1] === 75 && !/\.(zip|jar)$/i.test(name), u => parseGpif(unzipOne(u, /(^|\/)score\.gpif$/i), 'Guitar Pro 7')]);

/* ---------- Power Tab ---------- */
function parsePtb(u) {
  const r = bytesOf(u), Q = G.PPQ; if (r.str(4) !== 'ptab') throw new Error('it is not a Power Tab file'); const V = r.u16(); if (V < 1 || V > 4) throw new Error('this version of Power Tab is not supported');
  const cs = () => { let n = r.u8(); if (n === 255) { n = r.u16(); if (n === 65535) n = r.u32(); } return r.str(n); }, count = () => { const n = r.u16(); return n === 65535 ? r.u32() : n; };
  const tag = () => { const w = r.u16(); if (w === 0x7fff) r.u32(); else if (w === 0xffff) { r.u16(); r.skip(r.u16()); } }, vec = f => { const n = count(), l = []; if (n > 100000) throw new Error('it is damaged'); for (let i = 0; i < n; i++) { tag(); l.push(f()); } return l; }, small = f => { const l = []; for (let n = r.u8(); n > 0; n--) l.push(f()); return l; };
  let title = '', artist = '';
  if (V === 4) {
    if (r.u8() === 0) { r.u8(); title = cs(); artist = cs(); const rel = r.u8(); if (rel === 0) { r.u8(); cs(); r.u16(); r.u8(); } else if (rel === 1) { cs(); r.u8(); } else if (rel === 2) { cs(); r.skip(6); } if (r.u8() === 0) { cs(); cs(); } for (let i = 0; i < 7; i++) cs(); }
    else { title = cs(); cs(); r.u16(); r.u8(); artist = cs(); cs(); cs(); }
  } else { title = cs(); artist = cs(); r.u8(); cs(); r.u8(); cs(); cs(); cs(); if (V < 3) cs(); r.u16(); r.u8(); cs(); cs(); if (V < 3) cs(); }
  const rect = () => r.skip(16), font = () => { cs(); r.skip(8 + 3 + 4); }, chordName = () => { if (V < 3) r.skip(1 + 1 + 2 + 1); else r.skip(2 + 1 + 2 + 1); }, sym = () => ({ sys: r.u16(), pos: r.u8(), data: r.u32() });
  const position = () => ({ pos: r.u8(), beam: r.u16(), data: r.u32(), cx: small(r.u32), notes: vec(() => { const s = r.u8(), f = r.u16(); return { s: s >> 5, fret: s & 31, f: f, cx: small(r.u32) }; }) }), barline = () => { const b = { pos: r.u8() }; if (V < 3) { const q = r.u16() & 255; b.type = q >> 5; b.n = q & 31; } else { const q = r.u8(); b.type = q >> 5; b.n = q & 31; r.u8(); b.ts = r.u32(); r.u8(); r.u8(); cs(); } return b; };
  const score = () => ({
    guitars: vec(() => { const g = { num: r.u8(), name: cs(), prog: r.u8(), vol: r.u8(), pan: r.u8() }; r.skip(4); g.capo = r.u8(); cs(); r.u8(); g.str = small(r.u8); return g; }), chords: vec(() => { chordName(); r.u8(); small(r.u8); }), texts: vec(() => { cs(); rect(); r.u8(); font(); }), ins: vec(() => ({ sys: r.u16(), staff: r.u8(), pos: r.u8(), data: r.u16() })), tempos: vec(() => { const q = sym(); cs(); return q; }),
    dyn: vec(() => { r.skip(4); if (V < 3) r.u8(); else r.u16(); }), alts: vec(sym),
    systems: vec(() => { rect(); const s = {}; if (V < 3) { r.u8(); const e = r.u16(); s.end = { type: e >> 8, n: e & 255 }; r.skip(4); s.start = { pos: 0, type: 0, n: 0 }; } else { const e = r.u8(); s.end = { type: e >> 5, n: e & 31 }; r.skip(4); s.start = barline(); } vec(() => { r.u8(); small(r.u16); }); vec(() => { r.u8(); chordName(); }); vec(() => { r.skip(6); }); s.staffs = vec(() => { r.skip(5); return [vec(position), vec(position)]; }); s.bars = vec(barline); return s; })
  });
  const parts = [score()]; try { parts.push(score()); } catch (e) {}
  const BT = [2, 3, 1, 1.5, 0.5, 0.75, 0.25, 0.375, 0.125, 0.1875], tempoOf = q => { const d = q.data; if (V < 3) { const hi = d >>> 16, b = [4, 5, 2, 3, 0, 1][hi >> 8]; return (d & 65535) * (BT[b == null ? 2 : b] || 1); } const ty = d >>> 27 & 3; return ty === 1 ? (d & 65535) * (BT[d >>> 23 & 15] || 1) : 0; };
  const read = function (P) {                       // one part (guitar or bass) laid out bar by bar
    const bars = [], tracks = P.guitars.map(g => ({ name: g.name || 'Guitar ' + (g.num + 1), prog: g.prog, vol: clamp(g.vol / 110, 0, 1.2), pan: clamp((g.pan - 64) / 64, -1, 1), bars: [], str: g.str, capo: g.capo })), at = {}, line = {}; let num = 4, den = 4, first = true;
    P.systems.forEach(function (S, si) {
      const cuts = [Object.assign({}, S.start, { pos: -1 })].concat(S.bars.slice().sort((a, b) => a.pos - b.pos)).filter((b, i, l) => !i || b.pos > 0 || l.length === 1);
      cuts.forEach(function (b, bi) {
        const to = bi + 1 < cuts.length ? cuts[bi + 1].pos : 1e9, close = bi + 1 < cuts.length ? cuts[bi + 1] : S.end; if (b.ts != null && (b.ts & 0x100000 || first)) { if (b.ts & 0x400000) num = den = 4; else if (b.ts & 0x800000) num = den = 2; else { num = (b.ts >>> 27) + 1; den = 1 << (b.ts >>> 24 & 7); } first = false; }
        const bar = { num: num, den: den, open: b.type === 3, times: close.type === 4 ? Math.max(2, close.n || 2) : 0, alt: 0, tempos: [], sys: si, from: b.pos, to: to }, ix = bars.length; let longest = 0, multi = 1; const spots = [];
        for (const a of P.alts) if (a.sys === si && a.pos >= b.pos && a.pos < to) bar.alt = (a.data >>> 16) & 255;
        S.staffs.forEach(function (voices, st) {
          voices.forEach(function (list, vi) {
            let t = 0;
            for (const p of list) {
              if (p.pos < b.pos || p.pos >= to) continue; for (const g of P.ins) if (g.sys === si && g.staff === st && g.pos <= p.pos && !g.done) { g.done = true; at[st] = g.data & 255 ? g.data & 255 : at[st]; }
              const f = p.data, ty = f >>> 24 || 4; let d = Q * 4 / ty; if (f & 1) d *= 1.5; else if (f & 2) d *= 1.75; const a = (p.beam >> 3 & 15) + 1, o = (p.beam & 7) + 1; if (a > 1 && f & 0xe00000) d = d * o / a; const grace = !!(f & 0x10000); if (grace) d = Q / 8;
              const mb = p.cx.find(c => c >>> 24 === 106); if (mb && list.filter(q => q.pos >= b.pos && q.pos < to).length === 1) multi = Math.max(multi, mb & 255); spots.push([p.pos, t]); const mask = at[st] == null ? 1 << Math.min(st, tracks.length - 1) : at[st];
              if (!(f & 4)) for (let gi = 0; gi < tracks.length; gi++) { if (!(mask >> (P.guitars[gi].num) & 1)) continue; const tr = tracks[gi], out = tr.bars[ix] || (tr.bars[ix] = []); for (const n of p.notes) { if (n.s >= tr.str.length) continue; const q = { t: grace ? t - d : t, d: d, s: st + '.' + vi + '.' + n.s, m: tr.str[n.s] + n.fret + tr.capo, v: 0.7, tie: !!(n.f & 1), dead: !!(n.f & 2), pm: !!(f & 0x2000), st: !!(f & 0x200), lr: !!(f & 0x80000), acc: !!(f & 0xc00), ghost: !!(n.f & 128) }; if (n.f & 0x40) q.m += HARM[n.fret] ? HARM[n.fret] - n.fret : 12; if (f & 0x1000) q.trem = Q / 8; if (n.f & 0x100) q.m += 12; if (n.f & 0x200) q.m += 24; if (n.f & 0x400) q.m -= 12; if (n.f & 0x800) q.m -= 24; for (const c of n.cx) if (c >>> 24 === 101) { const bt = c >>> 20 & 15, bp = (c >>> 4 & 15) / 2, rp = (c & 15) / 2; q.bend = bt === 0 || bt === 2 ? [0, bp] : bt === 1 ? [0, bp] : bt === 3 || bt === 5 ? [bp, bp] : bt === 4 ? [bp, rp] : null; } out.push(q); } }
              if (!grace) t += d;
            }
            longest = Math.max(longest, t);
          });
        });
        if (longest > 0) bar.len = Math.round(longest); for (const q of P.tempos) if (q.sys === si && q.pos >= b.pos && q.pos < to) { const v = tempoOf(q); if (v > 0) { const s = spots.filter(z => z[0] >= q.pos).sort((x, y) => x[0] - y[0])[0]; bar.tempos.push([s ? Math.round(s[1]) : 0, v]); } }
        bars.push(bar); for (let k = 1; k < multi; k++) bars.push({ num: num, den: den, open: false, times: 0, alt: 0, tempos: [] }); if (multi > 1) { bars[bars.length - 1].times = bar.times; bar.times = 0; bar.len = 0; }
      });
    });
    for (let i = 0, a = 0; i < bars.length; i++) { if (bars[i].alt) a = bars[i].alt; else if (a) bars[i].alt = a; if (bars[i].times || bars[i].open || (a && i + 1 < bars.length && bars[i + 1].open)) a = 0; }     // an ending lasts until the repeat sign
    return { name: title + (title && artist ? ' (' + artist + ')' : ''), from: 'Power Tab', bars: bars, tracks: tracks };
  };
  const songs = parts.filter(p => p.systems.length && p.guitars.length).map(p => buildSong(read(p))).filter(s => s.chans.length); if (!songs.length) throw new Error('it has no notes in it');
  const a = songs[0], b = songs[1]; if (b) { a.chans = a.chans.concat(b.chans); a.end = Math.max(a.end, b.end); } return a;
}
PARSERS.push([b => b[0] === 112 && b[1] === 116 && b[2] === 97 && b[3] === 98, parsePtb]);

/* ---------- writing a MIDI file ---------- */
function midiBytes(song) {
  const trk = ev => { const o = [], vl = v => { const b = [v & 127]; while (v >>= 7) b.unshift(v & 127 | 128); o.push.apply(o, b); }; ev.sort((a, b) => a[0] - b[0] || a[1] - b[1]); let t = 0; for (const e of ev) { vl(e[0] - t); t = e[0]; for (const b of e[2]) o.push(b); } o.push(0, 255, 47, 0); const n = o.length; return [77, 84, 114, 107, n >>> 24 & 255, n >>> 16 & 255, n >>> 8 & 255, n & 255].concat(o); };
  const GMP = { piano: 0, epiano: 4, harpsi: 6, glock: 9, bell: 14, marimba: 12, organ: 19, accordion: 21, nylon: 24, steel: 25, clean: 27, muted: 28, over: 29, dist: 30, bass: 33, pickbass: 34, synbass: 38, strings: 48, pizz: 45, choir: 52, brass: 61, sax: 65, reed: 71, flute: 73, sqlead: 80, chip: 80, pulse: 80, lead: 81, pad: 89, space: 99, sitar: 104, kalimba: 108, hit: 55, soft: 80, chiptri: 80 };
  const txt = s => Array.from(unescape(encodeURIComponent(s))).map(c => c.charCodeAt(0)).slice(0, 120), head = [[0, 0, [255, 3, txt(song.name).length].concat(txt(song.name))]]; for (const q of song.tempos) { const v = Math.round(6e7 / q[1]); head.push([q[0], 1, [255, 81, 3, v >> 16 & 255, v >> 8 & 255, v & 255]]); } for (const q of song.sigs) head.push([q[0], 1, [255, 88, 4, q[1], Math.round(Math.log2(q[2])), 24, 8]]);
  const tracks = [trk(head)]; let nc = 0;
  song.chans.forEach(function (c) { const drum = c.syn === 'drums', ch = drum ? 9 : (nc = (nc % 16 === 9 ? nc + 1 : nc), nc++ % 16), ev = [[0, 0, [255, 3, txt(c.name).length].concat(txt(c.name))], [0, 1, [192 | ch, GMP[c.syn] || 0]], [0, 1, [176 | ch, 7, Math.round(clamp(c.vol, 0, 1) * 127)]], [0, 1, [176 | ch, 10, Math.round(64 + c.pan * 63)]]]; for (let i = 0; i < c.n.length; i += 4) { const m = Math.round(c.n[i + 2]), v = clamp(Math.round(c.n[i + 3] * 127), 1, 127); ev.push([c.n[i], 3, [144 | ch, m, v]], [c.n[i] + c.n[i + 1], 2, [128 | ch, m, 0]]); } tracks.push(trk(ev)); });
  return new Uint8Array([77, 84, 104, 100, 0, 0, 0, 6, 0, 1, 0, tracks.length, G.PPQ >> 8, G.PPQ & 255].concat.apply([77, 84, 104, 100, 0, 0, 0, 6, 0, 1, 0, tracks.length, G.PPQ >> 8, G.PPQ & 255], tracks));
}
