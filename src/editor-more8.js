
/* =====================================================================
   IMPORT: audio files, and songs written as notes.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
const IMPORT_NOTE = 'MP3, WAV, OGG, M4A and FLAC';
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
function openMidi(id) { renameSound('song', id); }
