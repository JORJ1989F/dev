
/* =====================================================================
   SOUND: the Sound tab, choosing music and sounds, and the sound effect maker.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
const LOOPS = Object.keys(G.AMB).filter(k => k !== 'none').map(k => [k, G.AMB[k]]);
let prev = null, prevRef = '';
function audioSettings() { const a = project.audio; return { events: a.events, sounds: a.sounds, musicVol: a.musicVol, soundVol: a.soundVol, fade: a.fade, resume: a.resume, steps: a.steps, stay: a.stay }; }
function ear() { if (!prev) prev = G.makeAudio({ sound: true, music: true }, project); return prev; }
function soundStop() { if (prev) { prev.stopMusic(0); prev.quiet(); } if (prevRef) { prevRef = ''; markPlaying(); } }
function markPlaying() { document.querySelectorAll('.mini.go').forEach(function (b) { const on = !!prevRef && b.dataset.ref === prevRef; b.classList.toggle('on', on); b.textContent = on ? '■' : '▶'; }); }
function soundPlay(ref) {
  const a = ear(); a.setProject(project); if (!ref || ref === 'none') return soundStop();
  const again = prevRef === ref; soundStop(); if (again) return;
  if (G.AMB[ref]) { prevRef = ref; a.ambience(ref, 0.8); } else if (G.SONGS[ref] || ref.indexOf('song:') === 0) { prevRef = ref; a.music(ref, { restart: true, from: 0, fade: 0 }); }
  else if (ref.indexOf('clip:') === 0) { prevRef = ref; a.music(ref, { restart: true, from: 0, fade: 0, loop: false, onEnd: function () { if (prevRef === ref) { prevRef = ''; markPlaying(); } } }); } else a.play(ref);
  markPlaying();
}
function goBtn(ref, name) { return h('button', { class: 'mini go' + (ref && prevRef === ref ? ' on' : ''), type: 'button', 'data-ref': ref, title: 'Listen', 'aria-label': 'Listen to ' + (name || 'this sound'), text: ref && prevRef === ref ? '■' : '▶', onclick: function () { soundPlay(this.dataset.ref); } }); }
function refName(ref) {
  if (!ref) return ''; if (ref === 'none') return 'Silence'; const A = project.audio, m = /^(song|clip|sfx):(.+)$/.exec(ref);
  if (m) { const x = A[m[1] === 'song' ? 'songs' : m[1] === 'clip' ? 'clips' : 'sfx'][m[2]]; return x ? x.name : 'Missing sound'; }
  return G.SONGS[ref] ? G.SONGS[ref].name : G.AMB[ref] ? G.AMB[ref] : (G.SFXD[ref] || G.SFXX[ref] || [ref])[0];
}
/* A list of everything that can play here, in groups, with a button to hear it. kind: song, sound, spot or amb */
function refSel(id, value, kind, on, lead) {
  const A = project.audio, s = h('select', { id: id }), known = new Set(), put = (box, v, t) => { known.add(v); box.appendChild(h('option', { value: v, text: t })); }, group = (label, list) => { if (!list.length) return; const g = h('optgroup', { label: label }); for (const q of list) put(g, q[0], q[1]); s.appendChild(g); };
  if (lead != null) put(s, '', lead); if (kind !== 'spot') put(s, 'none', kind === 'song' ? 'Silence' : 'None');
  const mine = Object.keys(A.songs).map(k => ['song:' + k, A.songs[k].name]), files = Object.keys(A.clips).map(k => ['clip:' + k, A.clips[k].name]), tunes = Object.keys(G.SONGS).filter(k => k !== 'none').map(k => [k, G.SONGS[k].name]);
  if (kind === 'song') { group('My songs', mine); group('My audio files', files); group('Built-in tunes', tunes); }
  else if (kind === 'amb') group('Ambience', LOOPS);
  else { if (kind === 'spot') group('Runs all the time', LOOPS); group('My sound effects', Object.keys(A.sfx).map(k => ['sfx:' + k, A.sfx[k].name])); group('My audio files', files); group('Sound effects', Object.keys(G.SFXX).map(k => [k, G.SFXX[k][0]])); group('Game sounds', Object.keys(G.SFXD).map(k => [k, G.SFXD[k][0]])); }
  if (!known.has(value)) put(s, value, refName(value) || 'Missing'); s.value = value;
  const go = goBtn(value, 'this'), sync = function () { go.dataset.ref = s.value; go.disabled = !s.value || s.value === 'none'; go.classList.toggle('on', !!prevRef && prevRef === s.value); }; sync();
  s.addEventListener('change', function () { sync(); on(this.value); });
  return h('div', { class: 'refrow' }, s, go);
}
function showTab(k) { const t = document.querySelector('.tab[data-tab="' + k + '"]'); if (t) t.click(); if (innerWidth <= 900) $('left').classList.add('open'); }
function songLen(s) { const sec = G.tempoMap(s).sec(s.end); return Math.floor(sec / 60) + ':' + String(Math.floor(sec % 60)).padStart(2, '0'); }
function dropRef(ref) {                             // a deleted sound leaves no loose ends behind
  const A = project.audio; for (const g of [A.events, A.sounds]) for (const k in g) if (g[k] === ref) delete g[k];
  for (const s of project.scenes) { if (s.music === ref) s.music = 'none'; if (s.mus) for (const k in s.mus) if (s.mus[k] === ref) delete s.mus[k]; for (const o of s.objects) if (o.p) for (const k of ['snd', 'song', 'theme', 'call']) if (o.p[k] === ref) delete o.p[k]; }
}
function usesOf(ref) { let n = 0; const A = project.audio; for (const g of [A.events, A.sounds]) for (const k in g) if (g[k] === ref) n++; for (const s of project.scenes) { if (s.music === ref) n++; if (s.mus) for (const k in s.mus) if (s.mus[k] === ref) n++; for (const o of s.objects) if (o.p) for (const k of ['snd', 'song', 'theme', 'call']) if (o.p[k] === ref) n++; } return n; }
function removeSound(kind, id) {
  const A = project.audio, box = A[kind === 'song' ? 'songs' : kind === 'clip' ? 'clips' : 'sfx'], ref = kind + ':' + id, n = usesOf(ref);
  dialog('Delete ' + box[id].name + '?', [h('p', { text: (n ? 'It is used in ' + n + (n === 1 ? ' place' : ' places') + '. Those go back to the usual sound. ' : '') + 'This cannot be undone.' })], [['Cancel'], ['Delete', function () { soundStop(); dropRef(ref); delete box[id]; keepClips(); commit(); queueSave(); refreshLists(); renderInspector(); }, 'primary']]);
}
function renameSound(kind, id) {
  const box = project.audio[kind === 'song' ? 'songs' : kind === 'clip' ? 'clips' : 'sfx'], inp = h('input', { id: 'rn', type: 'text', value: box[id].name, maxlength: 60 }), c = box[id], vol = kind === 'clip' ? numIn('rn-vol', c.vol, function (v) { c.vol = v; }, { min: 0, max: 2, step: 0.05 }) : null;
  dialog(kind === 'clip' ? 'Audio file' : 'Rename', [kv(field('rn', 'Name', inp), vol ? field('rn-vol', 'Loudness', vol) : []), kind === 'clip' ? h('p', { class: 'note', text: 'Length ' + Math.floor(c.dur / 60) + ':' + String(Math.floor(c.dur % 60)).padStart(2, '0') + '. Audio files play as recorded. The MIDI editor works with Guitar Pro, MIDI and Power Tab files.' }) : h('span')], [['Cancel'], ['Save', function () { c.name = inp.value.trim() || c.name; queueSave(); refreshLists(); renderInspector(); }, 'primary']]);
}
function newSongId() { return G.uid().replace(/[^a-z0-9]/gi, '').slice(0, 10) + Math.random().toString(36).slice(2, 5); }

function refreshSound() {
  const p = $('pane-sound'), y = p.scrollTop; p.textContent = ''; const A = project.audio, s = S(), ids = Object.keys(A.songs), files = Object.keys(A.clips), list = h('div', { class: 'list' });
  for (const id of ids) { const g = A.songs[id], ref = 'song:' + id; list.appendChild(h('div', { class: 'srow' }, goBtn(ref, g.name), h('button', { class: 'item', type: 'button', title: 'Open in the MIDI editor', onclick: function () { openMidi(id); } }, h('span', { class: 't', text: g.name }), h('span', { class: 'm', text: g.chans.length + ' ch · ' + songLen(g) })), h('button', { class: 'mini', type: 'button', title: 'Delete', 'aria-label': 'Delete ' + g.name, text: '✕', onclick: function () { removeSound('song', id); } }))); }
  for (const id of files) { const c = A.clips[id], ref = 'clip:' + id; list.appendChild(h('div', { class: 'srow' }, goBtn(ref, c.name), h('button', { class: 'item', type: 'button', title: 'Rename, or change how loud it is', onclick: function () { renameSound('clip', id); } }, h('span', { class: 't', text: c.name }), h('span', { class: 'm', text: c.src ? 'file · ' + Math.floor(c.dur / 60) + ':' + String(Math.floor(c.dur % 60)).padStart(2, '0') : 'missing' })), h('button', { class: 'mini', type: 'button', title: 'Delete', 'aria-label': 'Delete ' + c.name, text: '✕', onclick: function () { removeSound('clip', id); } }))); }
  if (!ids.length && !files.length) list.appendChild(h('p', { class: 'note', text: 'No songs yet. Import one, write one, or start from a built-in tune.' }));
  const from = h('select', { id: 'snd-from', 'aria-label': 'Copy a built-in tune', onchange: function () { const k = this.value; if (!k) return; const g = JSON.parse(JSON.stringify(G.builtinSong(k))), id = newSongId(); g.id = id; A.songs[id] = g; queueSave(); refreshSound(); openMidi(id); } }, h('option', { value: '', text: 'Edit a copy of a built-in tune' })); for (const k in G.SONGS) if (k !== 'none') from.appendChild(h('option', { value: k, text: G.SONGS[k].name }));
  p.appendChild(sec('Songs', list, h('div', { class: 'row' }, h('button', { class: 'wide primary', type: 'button', id: 'snd-import', text: 'Import', title: IMPORT_NOTE, onclick: function () { $('fileSong').click(); } }), h('button', { class: 'wide', type: 'button', id: 'snd-new', text: 'New song', onclick: newSong })), from,
    h('div', { class: 'row' }, h('button', { class: 'wide', type: 'button', text: '3D songs', onclick: tunes2 }), h('button', { class: 'wide', type: 'button', text: '3D sounds', onclick: noises2 })),
    h('p', { class: 'note', text: 'Opens ' + IMPORT_NOTE + '.' })));

  const setS = function (k, v) { s[k] = v; commit(); refreshLists(); }, setM = function (k, v) { s.mus = Object.assign({}, s.mus); if (v) s.mus[k] = v; else delete s.mus[k]; commit(); };
  const own = k => refSel('sm-' + k, (s.mus && s.mus[k]) || '', 'song', function (v) { setM(k, v); }, 'Same as the whole game');
  p.appendChild(sec('Music in ' + s.name, kv(field('sm-level', 'Level', refSel('sm-level', s.music, 'song', function (v) { setS('music', v); })), field('sm-boss', 'Boss fight', own('boss')), field('sm-battle', 'Enemies near', own('battle')), s.gravity === false ? [] : field('sm-water', 'Under water', own('water')), field('sm-star', 'Power star', own('star')), field('sm-low', 'Last heart', own('low')), s.timeLimit ? field('sm-hurry', 'Last 15 s', own('hurry')) : [], field('sm-done', 'Finished', own('done')),
    field('sm-amb', 'Ambience', refSel('sm-amb', s.amb || 'none', 'amb', function (v) { setS('amb', v); })), field('sm-ambv', 'Its loudness', numIn('sm-ambv', s.ambVol == null ? 0.5 : s.ambVol, function (v) { setS('ambVol', v); }, { min: 0, max: 1.5, step: 0.05 }))),
    h('button', { class: 'wide', type: 'button', text: 'Copy these to every level', onclick: function () { for (const q of project.scenes) if (q !== s) { q.music = s.music; q.mus = Object.assign({}, s.mus); q.amb = s.amb; q.ambVol = s.ambVol; } commit(); toast('Every level now has the same sound settings'); } })));

  const areas = h('div', { class: 'list' }), found = s.objects.filter(o => o.role === 'music' || o.role === 'sound' || (o.role === 'enemy' && o.p && o.p.theme));
  for (const o of found.slice(0, 60)) { const ref = o.role === 'music' ? o.p.song : o.role === 'sound' ? o.p.snd : o.p.theme; areas.appendChild(h('div', { class: 'srow' }, goBtn(ref || '', nameOf(o)), h('button', { class: 'item' + (sel.has(o.id) ? ' on' : ''), type: 'button', title: 'Select it on the stage', onclick: function () { sel.clear(); sel.add(o.id); selChanged(); view.x = o.x - wrap.clientWidth / view.z / 2; view.y = o.y - wrap.clientHeight / view.z / 2; redraw(); refreshSound(); } }, h('span', { class: 't', text: nameOf(o) + (o.role === 'enemy' ? ' music' : '') }), h('span', { class: 'm', text: refName(ref).slice(0, 16) })))); }
  if (!found.length) areas.appendChild(h('p', { class: 'note', text: 'None in this level yet. Add one, stretch it over a part of the level, then pick its song in the Inspector.' }));
  const put = (a, msg) => function () { const f = frameCentre(), o = newObject(a, f.x, f.y); s.objects.push(o); sel.clear(); sel.add(o.id); commit(); selChanged(); refreshSound(); toast(msg); };
  p.appendChild(sec('Areas and encounters', areas, h('div', { class: 'row' }, h('button', { class: 'wide', type: 'button', id: 'snd-area', text: 'Music area', onclick: put('so-area', 'Drag its corners to cover a place. The song plays inside it.') }), h('button', { class: 'wide', type: 'button', id: 'snd-fight', text: 'Encounter', onclick: put('so-fight', 'Cover some enemies with it. The song plays until they are beaten.') })), h('div', { class: 'row' }, h('button', { class: 'wide', type: 'button', text: 'Sound spot', onclick: put('so-spot', 'It makes a sound when the player is near') }), h('button', { class: 'wide', type: 'button', text: 'Sound trigger', onclick: put('so-trig', 'It makes a sound when the player walks in') })), h('p', { class: 'note', text: 'Any enemy can also have its own encounter music: select it and look under Sound.' })));

  const ev = G.EVENTS.map(function (q) { const cur = A.events[q[0]]; return field('se-' + q[0], q[1], refSel('se-' + q[0], cur != null ? cur : q[2], 'song', function (v) { A.events[q[0]] = v; commit(); }, ['title', 'won', 'over', 'done'].indexOf(q[0]) >= 0 ? 'No music' : 'Keep the level music')); });
  p.appendChild(sec('Music in the whole game', kv.apply(null, ev)));

  const fx = h('div', { class: 'list' });
  for (const k in G.SFXD) { const cur = A.sounds[k] || k; fx.appendChild(h('div', { class: 'knob', style: 'grid-template-columns:76px minmax(0,1fr) 34px;gap:4px;align-items:center' }, h('label', { for: 'fx-' + k, text: G.SFXD[k][0] }), refSel('fx-' + k, cur, 'sound', function (v) { if (v === k) delete A.sounds[k]; else A.sounds[k] = v; commit(); }), h('button', { class: 'mini', style: 'height:28px', type: 'button', title: 'Change this sound in the sound maker', 'aria-label': 'Edit ' + G.SFXD[k][0], text: 'Edit', onclick: function () { const r = A.sounds[k] || k; soundMaker(r, function (ref) { A.sounds[k] = ref; commit(); }); } }))); }
  const mine = h('div', { class: 'list' }); for (const id of Object.keys(A.sfx)) { const q = A.sfx[id], ref = 'sfx:' + id; mine.appendChild(h('div', { class: 'srow' }, goBtn(ref, q.name), h('button', { class: 'item', type: 'button', title: 'Open in the sound maker', onclick: function () { soundMaker(ref); } }, h('span', { class: 't', text: q.name }), h('span', { class: 'm', text: q.l.length + (q.l.length === 1 ? ' layer' : ' layers') })), h('button', { class: 'mini', type: 'button', title: 'Delete', 'aria-label': 'Delete ' + q.name, text: '✕', onclick: function () { removeSound('sfx', id); } }))); }
  p.appendChild(sec('My sound effects', mine, h('button', { class: 'wide', type: 'button', id: 'snd-make', text: 'Make a sound effect', onclick: function () { soundMaker(''); } })));
  p.appendChild(sec('Game sounds', fx));
  const mix = (k, l, min, max, step, u) => field('mx-' + k, l, h('span', { class: 'two' }, numIn('mx-' + k, A[k], function (v) { A[k] = v; if (prev) prev.level(); commit(); }, { min: min, max: max, step: step }), h('span', { class: 'note', text: u })));
  p.appendChild(sec('Mix', kv(mix('musicVol', 'Music', 0, 1.5, 0.05, '1 = full'), mix('soundVol', 'Effects', 0, 1.5, 0.05, '1 = full'), mix('fade', 'Crossfade', 0, 8, 0.1, 'seconds'), mix('stay', 'Fight music', 0, 30, 0.5, 's after the fight'), [h('span'), checkIn('mx-resume', 'Songs carry on where they stopped', A.resume, function (v) { A.resume = v; commit(); })], [h('span'), checkIn('mx-steps', 'Footsteps', A.steps, function (v) { A.steps = v; commit(); })])));
  p.scrollTop = y;
}
function frameCentre() { return { x: Math.round(clamp(view.x + wrap.clientWidth / view.z / 2, 0, S().w) / T) * T, y: Math.round(clamp(view.y + wrap.clientHeight / view.z / 2, 0, S().h) / T) * T }; }
function newSong() {
  const id = newSongId(), g = G.normSong({ name: 'New song', tempos: [[0, 120]], end: G.PPQ * 16, chans: [{ name: 'Lead', syn: 'lead', vol: 0.8, n: [] }, { name: 'Bass', syn: 'bass', vol: 0.8, n: [] }, { name: 'Drums', syn: 'drums', vol: 0.8, n: [] }] });
  g.id = id; project.audio.songs[id] = g; queueSave(); refreshSound(); openMidi(id);
}

/* ---------- inspector rows ---------- */
FIELDS.music = [{ k: 'song', l: 'Song', t: 'sel', ref: 'song', lead: 'No change', o: [['', ''], ['grove', ''], ['march', '']] }, { k: 'foes', l: 'Encounter: only while enemies inside it are alive', t: 'check', rer: 1 }, { k: 'reach', l: 'Heard from', min: 0, max: 60, step: 0.5, u: 'tiles beyond its edge' }, { k: 'keep', l: 'Keeps playing after leaving', t: 'check', when: P => !P.foes }, { k: 'fade', l: 'Fade', min: 0, max: 10, step: 0.1, u: 'seconds', when: P => !P.foes }, { k: 'seen', l: 'Shows in the game', t: 'check' }];
FIELDS.sound = [{ k: 'snd', l: 'Sound', t: 'sel', ref: 'spot', o: [['river', ''], ['x_bell', ''], ['coin', '']] }, { k: 'mode', l: 'Plays', t: 'sel', rer: 1, o: [['near', 'All the time while near'], ['repeat', 'Again and again'], ['random', 'Now and then'], ['enter', 'When the player walks in']] }, { k: 'every', l: 'Every', min: 0.2, max: 120, step: 0.1, u: 'seconds', when: P => P.mode === 'repeat' || P.mode === 'random' || P.mode === 'near' }, { k: 'radius', l: 'Heard within', min: 1, max: 80, step: 0.5, u: 'tiles', when: P => P.mode !== 'enter' }, { k: 'vol', l: 'Loudness', min: 0, max: 1.5, step: 0.05 }, { k: 'once', l: 'Only the first time', t: 'check', when: P => P.mode === 'enter' }, { k: 'seen', l: 'Shows in the game', t: 'check' }];
for (const r of ['music', 'sound']) FIELDS[r] = FIELDS[r].concat(WIRE);
const SND = { k: 'snd', l: 'Own sound', t: 'sel', ref: 'sound', lead: 'The usual one', o: [['', ''], ['x_bell', ''], ['x_cash', '']] };
for (const r of ['coin', 'life', 'key', 'door', 'spring', 'checkpoint', 'powerup', 'breakable', 'switch', 'gate', 'teleport', 'chest']) FIELDS[r] = (FIELDS[r] || []).concat([{ t: 'head', l: 'Sound' }, SND]);
FIELDS.enemy.push({ t: 'head', l: 'Sound' }, { k: 'theme', l: 'Encounter music', t: 'sel', ref: 'song', lead: 'None of its own', o: [['', ''], ['battle', ''], ['bossfight', '']] }, { k: 'call', l: 'When it sees you', t: 'sel', ref: 'sound', lead: 'Nothing', o: [['', ''], ['x_growl', ''], ['x_roar', '']] }, Object.assign({}, SND, { l: 'When beaten' }));

/* ---------- the sound effect maker ---------- */
function knob(label, value, min, max, step, on, unit, curve) {      // a slider with its value; curve > 1 gives finer control at the low end
  const c = curve || 1, to = v => Math.pow((v - min) / (max - min || 1), 1 / c) * 1000, from = p => min + Math.pow(p / 1000, c) * (max - min), fmt = v => (Math.abs(v) >= 100 ? Math.round(v) : +v.toFixed(step < 0.01 ? 3 : step < 0.1 ? 2 : step < 1 ? 2 : 0)) + (unit || ''), b = h('b', { text: fmt(value) });
  const r = h('input', { type: 'range', min: 0, max: 1000, step: 1, 'aria-label': label, value: String(to(clamp(value, min, max))), oninput: function () { let v = from(+this.value); v = clamp(Math.round(v / step) * step, min, max); b.textContent = fmt(v); on(v); } });
  return h('div', { class: 'knob' }, h('span', { text: label }), b, r);
}
const R1 = (a, b) => a + Math.random() * (b - a), PICK = l => l[Math.floor(Math.random() * l.length)];
const SFX_KINDS = {
  'Pick-up': () => { const f = R1(600, 1300), w = PICK(['triangle', 'square', 'sine']), k = PICK([1.25, 1.335, 1.5, 2]); return [{ w: w, f0: f, f1: f, d: R1(0.05, 0.1), v: 0.14, at: 0 }, { w: w, f0: f * k, f1: f * k, d: R1(0.1, 0.25), v: 0.14, at: R1(0.05, 0.09) }]; },
  Jump: () => { const f = R1(180, 420); return [{ w: PICK(['square', 'triangle', 'sine', 'pulse']), f0: f, f1: f * R1(1.6, 3), d: R1(0.1, 0.24), v: 0.13, at: 0 }]; },
  Laser: () => { const f = R1(700, 2400); return [{ w: PICK(['square', 'sawtooth', 'pulse']), f0: f, f1: f * R1(0.08, 0.35), d: R1(0.09, 0.3), v: 0.1, at: 0, rep: PICK([1, 1, 2, 3]), gap: 0.07 }]; },
  Explosion: () => [{ w: 'noise', f0: 0, f1: 0, d: R1(0.3, 1.1), v: 0.3, at: 0, lp: R1(500, 5000) }, { w: 'sine', f0: R1(90, 200), f1: R1(25, 50), d: R1(0.25, 0.7), v: 0.28, at: 0 }],
  Hit: () => [{ w: PICK(['square', 'sawtooth']), f0: R1(180, 420), f1: R1(50, 120), d: R1(0.08, 0.18), v: 0.16, at: 0 }, { w: 'noise', f0: 0, f1: 0, d: R1(0.03, 0.1), v: 0.18, at: 0, lp: R1(1200, 6000) }],
  'Power-up': () => { const f = R1(300, 600), w = PICK(['square', 'triangle', 'pulse']); return [{ w: w, f0: f, f1: f * R1(1, 1.3), d: 0.09, v: 0.1, at: 0, rep: PICK([4, 5, 6, 8]), gap: R1(0.05, 0.08), step: PICK([2, 3, 4, 5]) }]; },
  Blip: () => { const f = R1(400, 1400); return [{ w: PICK(['square', 'triangle', 'sine']), f0: f, f1: f * PICK([1, 1, 1.2, 0.8]), d: R1(0.03, 0.08), v: 0.12, at: 0 }]; },
  Magic: () => { const f = R1(700, 1500); return [{ w: 'sine', f0: f, f1: f * R1(1.3, 2.2), d: R1(0.1, 0.2), v: 0.1, at: 0, rep: PICK([5, 7, 9]), gap: R1(0.05, 0.09), step: PICK([2, 3, -2, 5]) }, { w: 'noise', f0: 0, f1: 0, d: R1(0.4, 0.9), v: 0.04, at: 0, hp: 5000, a: 0.2 }]; },
  Creature: () => { const f = R1(70, 500); return [{ w: 'sawtooth', f0: f, f1: f * R1(0.4, 1.4), d: R1(0.15, 0.9), v: 0.18, at: 0, vib: R1(5, 34), vd: R1(0.05, 0.3), lp: R1(500, 2400), a: 0.03 }]; },
  Machine: () => { const f = R1(50, 200); return [{ w: PICK(['sawtooth', 'square']), f0: f, f1: f * R1(0.7, 2.4), d: R1(0.3, 1.1), v: 0.12, at: 0, vib: R1(18, 50), vd: R1(0.03, 0.2), lp: R1(500, 2000) }, { w: 'noise', f0: 0, f1: 0, d: R1(0.2, 0.8), v: 0.07, at: 0, lp: 900 }]; },
  Weather: () => [{ w: 'noise', f0: 0, f1: 0, d: R1(0.8, 2.2), v: 0.24, at: 0, a: R1(0.1, 0.7), lp: R1(250, 2400) }]
};
function nudgeSound(l) { for (const q of l) { const j = (k, a, lo, hi) => { if (q[k]) q[k] = clamp(q[k] * R1(1 - a, 1 + a), lo, hi); }; j('f0', 0.18, 20, 12000); j('f1', 0.25, 20, 12000); j('d', 0.25, 0.01, 5); j('v', 0.12, 0.01, 0.6); j('lp', 0.3, 80, 16000); j('vib', 0.3, 0.5, 60); j('vd', 0.3, 0.01, 1); j('gap', 0.2, 0.02, 1); } return l; }
function soundMaker(ref, done) {
  soundStop(); const A = project.audio, old = ref && ref.indexOf('sfx:') === 0 ? A.sfx[ref.slice(4)] : null, base = ref && ref.indexOf('clip:') !== 0 ? G.sfxLayers(A, ref) : null;
  let name = old ? old.name : base ? base[0] + (ref in G.SFXD ? ' (mine)' : ' 2') : 'My sound', L = base ? JSON.parse(JSON.stringify(base[1])) : SFX_KINDS['Pick-up'](), vary = base ? base[2] || 0 : 0, back = [], tm = 0;
  const cv = h('canvas', { class: 'wavecv', 'aria-label': 'Shape of the sound' }), layers = h('div', { style: 'display:flex;flex-direction:column;gap:8px' }), nm = h('input', { type: 'text', class: 'sfxname', style: 'flex:1', value: name, maxlength: 40, 'aria-label': 'Name of the sound', oninput: function () { name = this.value; } });
  const play = function () { const a = ear(), ac = a.ctx(); if (ac) G.playLayers(ac, a.main(), L, { vol: project.audio.soundVol, rate: 1 + (Math.random() - 0.5) * vary }); };
  const look = function () { clearTimeout(tm); tm = setTimeout(function () { G.renderSfx(L, 16000).then(function (r) { const w = cv.width = 1000, hh = cv.height = 160, c = cv.getContext('2d'), d = r.chans[0], n = d.length; c.fillStyle = '#101113'; c.fillRect(0, 0, w, hh); let pk = 0.02; for (const v of d) pk = Math.max(pk, Math.abs(v)); c.fillStyle = '#f2b233'; for (let x = 0; x < w; x++) { let m = 0; for (let i = Math.floor(x * n / w); i < (x + 1) * n / w; i++) m = Math.max(m, Math.abs(d[i] || 0)); const q = Math.max(1, m / pk * hh * 0.46); c.fillRect(x, hh / 2 - q, 1, q * 2); } c.fillStyle = '#a1a4a8'; c.font = '20px monospace'; c.fillText(G.sfxLen(L).toFixed(2) + ' s', 10, 24); }).catch(function () {}); }, 60); };
  const keep = () => { back.push(JSON.stringify(L)); if (back.length > 60) back.shift(); };
  const draw = function () {
    layers.textContent = '';
    L.forEach(function (q, i) {
      const ch = (k) => function (v) { if (!q._t) { keep(); q._t = 1; setTimeout(function () { delete q._t; }, 600); } q[k] = v; look(); clearTimeout(draw.t); draw.t = setTimeout(play, 140); }, tone = q.w !== 'noise';
      const ws = selIn('ly-' + i, q.w, G.WAVES.filter(w => w[0] !== 'pluck'), function (v) { keep(); q.w = v; if (v !== 'noise' && !(q.f0 > 0)) { q.f0 = 440; q.f1 = 440; } draw(); play(); }); ws.setAttribute('aria-label', 'Wave of layer ' + (i + 1));
      layers.appendChild(h('div', { class: 'layerbox' }, h('div', { class: 'top' }, h('b', { text: 'Layer ' + (i + 1) }), ws, h('button', { class: 'mini', style: 'height:28px;width:48px', type: 'button', text: 'Copy', disabled: L.length >= 8, onclick: function () { keep(); L.splice(i + 1, 0, Object.assign({}, q)); draw(); } }), h('button', { class: 'mini', style: 'height:28px;width:58px', type: 'button', text: 'Remove', disabled: L.length < 2, onclick: function () { keep(); L.splice(i, 1); draw(); play(); } })),
        h('div', { class: 'knobs' }, tone ? knob('Starts at pitch', q.f0, 20, 6000, 1, ch('f0'), ' Hz', 2.4) : null, tone ? knob('Ends at pitch', q.f1 || q.f0, 20, 6000, 1, ch('f1'), ' Hz', 2.4) : null, knob('Length', q.d, 0.01, 4, 0.005, ch('d'), ' s', 2.4), knob('Loudness', q.v, 0, 0.6, 0.005, ch('v')), knob('Begins after', q.at || 0, 0, 3, 0.005, ch('at'), ' s', 2), knob('Fades in', q.a || 0, 0, 2, 0.005, ch('a'), ' s', 2),
          knob('Cuts highs above', q.lp || 16000, 80, 16000, 10, function (v) { ch('lp')(v >= 15900 ? 0 : v); }, ' Hz', 2.4), knob('Cuts lows below', q.hp || 0, 0, 8000, 10, ch('hp'), ' Hz', 2.2), tone ? knob('Wobble speed', q.vib || 0, 0, 60, 0.5, ch('vib'), ' Hz', 1.5) : null, tone ? knob('Wobble depth', q.vd || 0, 0, 1, 0.01, ch('vd'), '', 1.6) : null, knob('Repeats', q.rep || 1, 1, 24, 1, ch('rep'), '×'), knob('Time between', q.gap || 0.1, 0.02, 1, 0.005, ch('gap'), ' s', 1.5), tone ? knob('Pitch step', q.step || 0, -12, 12, 1, ch('step'), '') : null)));
    }); look();
  };
  const kinds = h('div', { class: 'chips' }); for (const k in SFX_KINDS) kinds.appendChild(h('button', { class: 'chip', type: 'button', text: k, title: 'A new random ' + k.toLowerCase(), onclick: function () { keep(); L = SFX_KINDS[k](); draw(); play(); } }));
  dialog('Sound maker', [h('div', { class: 'row', style: 'flex-wrap:wrap' }, nm, h('button', { class: 'wide primary', style: 'flex:0 0 90px', type: 'button', id: 'sm-play', text: 'Play', onclick: play }), h('button', { class: 'wide', style: 'flex:0 0 130px', type: 'button', text: 'Change a little', onclick: function () { keep(); nudgeSound(L); draw(); play(); } }), h('button', { class: 'wide', style: 'flex:0 0 74px', type: 'button', text: 'Undo', onclick: function () { if (back.length) { L = JSON.parse(back.pop()); draw(); play(); } } })), h('p', { class: 'note', text: 'Roll a new one of a kind, then shape its layers.' }), kinds, cv,
    h('div', { style: 'max-height:44vh;overflow:auto' }, layers), h('div', { class: 'row' }, h('button', { class: 'wide', type: 'button', text: 'Add a tone', onclick: function () { if (L.length >= 8) return toast('Eight layers is the most'); keep(); L.push({ w: 'triangle', f0: 440, f1: 440, d: 0.15, v: 0.12, at: 0 }); draw(); } }), h('button', { class: 'wide', type: 'button', text: 'Add noise', onclick: function () { if (L.length >= 8) return toast('Eight layers is the most'); keep(); L.push({ w: 'noise', f0: 0, f1: 0, d: 0.15, v: 0.12, at: 0 }); draw(); } }), h('div', {}, knob('Different each time', vary, 0, 0.6, 0.01, function (v) { vary = v; })))],
    [['Cancel'], ['Save as .wav file', function () { G.renderSfx(L, 44100).then(r => saveFile((name || 'sound').toLowerCase().replace(/[^a-z0-9]+/g, '-') + '.wav', new Blob([G.wavBytes(r.chans, r.rate)], { type: 'audio/wav' }), 'audio/wav')); soundMakerDone(false); }], ['Save sound', function () { soundMakerDone(true); }, 'primary']]);
  $('dlg').classList.add('big');
  function soundMakerDone(put) { L.forEach(q => { delete q._t; }); const id = old ? old.id : newSongId(); if (put || old) { A.sfx[id] = { id: id, name: (name || 'My sound').trim().slice(0, 40), vary: vary, l: L }; queueSave(); if (put && done) done('sfx:' + id); refreshLists(); renderInspector(); if (put) toast('Saved ' + A.sfx[id].name); } }
  draw();
}

/* ---------- keeping imported audio files: they are too big for ordinary browser storage ---------- */
let idb = null;
function store() {
  if (!idb) idb = new Promise(function (res) { try { const r = indexedDB.open('gds4k', 1); r.onupgradeneeded = function () { r.result.createObjectStore('clips'); }; r.onsuccess = function () { res(r.result); }; r.onerror = r.onblocked = function () { res(null); }; } catch (e) { res(null); } });
  return idb;
}
const kept = new Set();
function keepable() { const p = Object.assign({}, project), a = Object.assign({}, project.audio), c = {}; for (const k in a.clips) c[k] = kept.has(k) ? Object.assign({}, a.clips[k], { src: '' }) : a.clips[k]; a.clips = c; p.audio = a; return p; }
function keepClips() {
  const c = project.audio.clips, todo = Object.keys(c).filter(k => !kept.has(k) && c[k].src); if (!todo.length) return Promise.resolve();
  return store().then(function (db) { if (!db) return; return Promise.all(todo.map(k => new Promise(function (res) { try { const t = db.transaction('clips', 'readwrite'); t.objectStore('clips').put(c[k].src, k); t.oncomplete = function () { kept.add(k); res(); }; t.onerror = t.onabort = function () { res(); }; } catch (e) { res(); } }))).then(queueSave); });
}
function findClips() {                               // after a reload: put the saved files back, and clear out ones no longer used
  const c = project.audio.clips, need = Object.keys(c).filter(k => !c[k].src);
  return store().then(function (db) {
    if (!db) return; const snaps = readSnaps().map(q => q.data).join(''), t = db.transaction('clips', 'readwrite'), os = t.objectStore('clips');
    for (const k of need) { const r = os.get(k); r.onsuccess = function () { if (typeof r.result === 'string' && G.AUD_SRC.test(r.result)) { c[k].src = r.result; kept.add(k); } }; }
    const all = os.getAllKeys(); all.onsuccess = function () { for (const k of all.result) if (!c[k] && snaps.indexOf('"' + k + '"') < 0) os.delete(k); };
    return new Promise(function (res) { t.oncomplete = t.onerror = function () { const lost = need.filter(k => !c[k].src).length; if (lost) toast(lost + (lost === 1 ? ' imported audio file was' : ' imported audio files were') + ' not kept by this browser. Open your saved project file to get ' + (lost === 1 ? 'it' : 'them') + ' back.', 7000); if (!$('pane-sound').hidden) refreshSound(); res(); }; });
  }).catch(function () {});
}
