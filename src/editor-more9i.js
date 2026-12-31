/* =====================================================================
   EXPORT ONLY WHAT CHANGED since the last export: the new and changed files, in their own folders,
   and a list that also names the files to delete. Works for the web app and the Godot project.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
const EXP9 = { web: ['Web app', '-web-app', /(^|\/)index\.html$/], godot: ['Godot project', '-godot', /(^|\/)project\.godot$/] }, ALWAYS9 = /^(sw\.js)$/;   // sw.js carries the date of the export, so it only counts next to other changes
let only9 = false;
/* songs come out of the synths a hair different each time, so sound/sources.json keeps a mark of what each one was made from, and that is what is compared */
const SRC9 = 'sound/sources.json', text9 = v => crc32(new TextEncoder().encode(JSON.stringify(v))).toString(36);
const mark9 = d => crc32(d).toString(36) + '.' + d.length.toString(36), list9e = L => { const o = {}; for (const e of L) o[e.name] = mark9(e.data); const s = L.find(e => e.name === SRC9); return s ? marks9(o, s.data) : o; };
function marks9(o, data) { try { const m = JSON.parse(new TextDecoder().decode(data)); for (const n in m) if (n in o) o[n] = '=' + m[n]; } catch (e) {} return o; }
function unzipNamed(u, end) { const d = new DataView(u.buffer, u.byteOffset, u.byteLength); let e = u.length - 22; while (d.getUint32(e, true) !== 0x06054b50) e--; let p = d.getUint32(e + 16, true); for (let i = d.getUint16(e + 10, true); i > 0; i--) { const nl = d.getUint16(p + 28, true), name = new TextDecoder().decode(u.subarray(p + 46, p + 46 + nl)); if (name.endsWith(end)) { const lo = d.getUint32(p + 42, true), at = lo + 30 + d.getUint16(lo + 26, true) + d.getUint16(lo + 28, true), raw = u.subarray(at, at + d.getUint32(p + 20, true)); return d.getUint16(p + 10, true) ? inflateRaw(raw) : raw; } p += 46 + nl + d.getUint16(p + 30, true) + d.getUint16(p + 32, true); } return null; }
const expKey = k => 'gds.exp.' + k + '.' + project.id;
function lastExport(k) { try { return JSON.parse(localStorage.getItem(expKey(k)) || 'null'); } catch (e) { return null; } }
function keepExport(k, files) {
  const v = JSON.stringify({ t: Date.now(), files: files }); try { localStorage.setItem(expKey(k), v); } catch (e) { try { for (const q of Object.keys(localStorage)) if (q.indexOf('gds.exp.') === 0) localStorage.removeItem(q); localStorage.setItem(expKey(k), v); } catch (x) {} }
}
function compare9(was, now) {
  const add = [], change = [], gone = []; for (const n in now) if (!(n in was)) add.push(n); else if (was[n] !== now[n]) change.push(n); for (const n in was) if (!(n in now) && !/(^|\/)(CHANGES\.txt|\.DS_Store|Thumbs\.db|desktop\.ini)$|\.(import|uid)$|^\.(git|godot)\//.test(n)) gone.push(n);
  const real = L => L.filter(n => !ALWAYS9.test(n)); return { add: add, change: real(add).length || real(change).length || gone.length ? change : real(change), gone: gone };
}
/* the last export can also be a zip or a folder the person picks: a zip lists the checksum of every file, so nothing has to be unpacked */
function zipList(u) {
  const d = new DataView(u.buffer, u.byteOffset, u.byteLength), o = {}; let e = u.length - 22; while (e >= 0 && d.getUint32(e, true) !== 0x06054b50) e--; if (e < 0) throw new Error('That is not a zip file'); let p = d.getUint32(e + 16, true); const dec = new TextDecoder();
  for (let i = d.getUint16(e + 10, true); i > 0 && d.getUint32(p, true) === 0x02014b50; i--) { const nl = d.getUint16(p + 28, true), name = dec.decode(u.subarray(p + 46, p + 46 + nl)); if (!/\/$/.test(name)) o[name] = d.getUint32(p + 16, true).toString(36) + '.' + d.getUint32(p + 24, true).toString(36); p += 46 + nl + d.getUint16(p + 30, true) + d.getUint16(p + 32, true); } return o;
}
function atRoot(files, k) { const r = Object.keys(files).filter(n => EXP9[k][2].test(n) && !/^world3d\//.test(n)).sort((a, b) => a.split('/').length - b.split('/').length)[0]; if (!r) throw new Error('There is no ' + EXP9[k][0] + ' in it'); const cut = r.lastIndexOf('/') + 1, top = r.slice(0, cut), o = {}; for (const n in files) if (n.indexOf(top) === 0) o[n.slice(cut)] = files[n]; return o; }
function pickLast(k, folder) {
  return new Promise(function (ok, no) {
    const i = h('input', { type: 'file', style: 'display:none' }); if (folder) i.webkitdirectory = true; else i.accept = '.zip'; document.body.appendChild(i); i.addEventListener('cancel', () => { i.remove(); ok(null); });
    i.addEventListener('change', async function () { const L = [...i.files]; i.remove(); if (!L.length) return ok(null); try { let f = {}; let src = null; if (folder) for (const q of L) { const b = new Uint8Array(await q.arrayBuffer()), n = q.webkitRelativePath || q.name; f[n] = mark9(b); if (n.endsWith(SRC9)) src = b; } else { const u = new Uint8Array(await L[0].arrayBuffer()); f = zipList(u); src = unzipNamed(u, SRC9); } f = atRoot(f, k); ok({ t: L[0].lastModified, name: folder ? L[0].webkitRelativePath.split('/')[0] : L[0].name, files: src ? marks9(f, src) : f }); } catch (e) { no(e); } }); i.click();
  });
}
async function deliver9(k, entries, name, pack) {     // every full export comes through here and is remembered
  if (only9) { only9 = false; changes9(k, entries, name, pack, lastExport(k)); return false; } const ok = await saveFile(name, await pack(entries), 'application/zip'); if (ok) keepExport(k, list9e(entries)); return ok;
}
function changes9(k, entries, name, pack, was) {
  const now = list9e(entries), T9 = EXP9[k][0], again = folder => async function () { try { const b = await pickLast(k, folder); changes9(k, entries, name, pack, b || was); } catch (e) { toast(e.message, 5000); changes9(k, entries, name, pack, was); } };
  if (!was) return dialog('Nothing to compare with yet', [h('p', { text: 'This browser has not made a full ' + T9.toLowerCase() + ' of this game. Pick the zip or the folder of your last export, or make a full one now. After that, only the changes are needed.' })], [['Cancel'], ['Compare with a folder', again(true)], ['Compare with a zip', again(false)], ['Full export', () => { k === 'web' ? exportWebApp() : exportGodot(); }, 'primary']]);
  const c = compare9(was.files, now), n = c.add.length + c.change.length, when = was.t ? new Date(was.t).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : '', size = L => L.reduce((s, q) => s + (entries.find(e => e.name === q) || { data: '' }).data.length, 0), kb = b => b > 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB';
  const rows = [], part = (t2, L, cls) => { if (!L.length) return; rows.push(h('div', { class: 'cathead', text: t2 + ' (' + L.length + ')' })); for (const f of L.slice(0, 200)) rows.push(h('div', { class: 'chg ' + cls, text: f })); if (L.length > 200) rows.push(h('div', { class: 'note', text: 'and ' + (L.length - 200) + ' more' })); };
  part('Changed: replace these', c.change, 'c'); part('New: add these', c.add, 'n'); part('Gone: delete these', c.gone, 'g');
  dialog(T9 + ': what changed', [h('p', { text: (was.name ? 'Compared with ' + was.name : 'Compared with your export of ' + when) + '. ' + (n || c.gone.length ? n + ' of ' + entries.length + ' files are needed, ' + kb(size(c.add.concat(c.change))) + ' in all.' : 'Nothing has changed since then.') }), h('div', { class: 'chgs' }, ...rows)],
    [['Cancel'], ['Compare with a folder', again(true)], ['Compare with a zip', again(false)]].concat(n || c.gone.length ? [['Save the changes', async function () {
      const L = c.add.concat(c.change), pickE = entries.filter(e => L.indexOf(e.name) >= 0), nl = '\r\n', txt = project.name + ': changes since ' + (was.name || when) + nl + 'Made with 4K Game Dev Studio. ' + G.CREDIT + '.' + nl + nl + 'Copy everything in this zip except CHANGES.txt over your copy of the game. The folders are the same.' + nl + (c.gone.length ? 'Then delete the files under GONE.' + nl : '') + (k === 'godot' ? 'Godot imports the new files again when you go back to its window.' + nl : '') + nl + (c.change.length ? 'CHANGED' + nl + c.change.map(f => '  ' + f + nl).join('') + nl : '') + (c.add.length ? 'NEW' + nl + c.add.map(f => '  ' + f + nl).join('') + nl : '') + (c.gone.length ? 'GONE' + nl + c.gone.map(f => '  ' + f + nl).join('') : '');
      if (await saveFile(name.replace(/\.zip$/, '-changes.zip'), await pack(pickE.concat([{ name: 'CHANGES.txt', data: new TextEncoder().encode(txt) }])), 'application/zip')) { keepExport(k, now); toast(n + (n === 1 ? ' file' : ' files') + ' in the zip, in the same folders. The next one starts from here.', 6000); }
    }, 'primary']] : [])); $('dlg').classList.add('big');
}
MENUS.File = (old => () => { const L = old(), x = L.find(q => q && q[0] === 'Export'), sub0 = x[3].sub; x[3].sub = () => { const S2 = sub0(), at = S2.findIndex(q => q[0] === 'Export Godot project') + 1, seen = k => { const w = lastExport(k); return w ? 'since ' + new Date(w.t).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : 'pick the last one'; }; S2.splice(at, 0, 'Only what changed', ['Web app: changed files', () => checkPlayers(() => { only9 = true; exportWebApp(); }), seen('web')], ['Godot project: changed files', () => checkPlayers(() => { only9 = true; exportGodot(); }), seen('godot')]); return S2; }; return L; })(MENUS.File);
