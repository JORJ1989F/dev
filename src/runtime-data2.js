/* =====================================================================
   SOUND ENGINE: songs with a synth for every channel, sound effects made of
   layers, ambience, and imported audio files. Everything but the imported
   files is worked out by the Web Audio API. The same code plays live and
   renders to audio files for exports.
   Produced by Jack Orville Rose Jr.
   ===================================================================== */
const PPQ = 480;
const AUD_SRC = /^(data:(audio|video)\/[a-z0-9.+-]+(;codecs=[a-z0-9.,"-]+)?;base64,|assets\/[A-Za-z0-9._\/-]+\.(mp3|wav|ogg|oga|m4a|aac|flac|opus|webm)$)/i;
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);

/* ---------- synth sounds ----------
   w, w2 waves   oct2 second wave up or down in semitones   det cents apart   mix how much of the second
   fmr, fma   a second sine that bends the first (bells, electric pianos)
   a d s r envelope   cut res env low-pass filter and how far the envelope opens it (octaves)
   vr vd vibrato rate and depth   drive amp distortion   echo verb sends   gain loudness */
const SYN0 = { w: 'sawtooth', w2: 'none', oct2: 0, det: 0, mix: 0.4, fmr: 2, fma: 0, a: 0.01, d: 0.2, s: 0.7, r: 0.15, cut: 9000, res: 0.7, env: 0, vr: 5, vd: 0, drive: 0, echo: 0, verb: 0.12, gain: 1 };
const SYN = {
  chip: ['Chip square', { w: 'square', a: 0.004, d: 0.1, s: 0.75, r: 0.05, gain: 0.5, verb: 0.04 }], pulse: ['Chip pulse', { w: 'pulse', a: 0.004, d: 0.12, s: 0.7, r: 0.05, gain: 0.85, verb: 0.04 }], chiptri: ['Chip triangle', { w: 'triangle', a: 0.004, d: 0.1, s: 0.9, r: 0.05, gain: 1.1, verb: 0.02 }],
  soft: ['Soft sine', { w: 'sine', a: 0.02, d: 0.3, s: 0.6, r: 0.3, gain: 1.1, verb: 0.25 }], piano: ['Piano', { w: 'triangle', w2: 'pluck', mix: 0.55, a: 0.003, d: 1.1, s: 0.12, r: 0.25, cut: 5200, env: 0.8, gain: 1.5, verb: 0.16 }], epiano: ['Electric piano', { w: 'sine', fmr: 14, fma: 0.5, w2: 'sine', oct2: 12, mix: 0.15, a: 0.003, d: 1.4, s: 0.15, r: 0.3, gain: 1.1, verb: 0.18 }],
  harpsi: ['Harpsichord', { w: 'pluck', w2: 'sawtooth', oct2: 12, mix: 0.18, a: 0.002, d: 0.7, s: 0.05, r: 0.12, gain: 1.4 }], bell: ['Bell', { w: 'sine', fmr: 3.5, fma: 1.6, a: 0.002, d: 1.8, s: 0, r: 0.8, gain: 0.8, verb: 0.4 }], glock: ['Music box', { w: 'sine', fmr: 5, fma: 0.7, a: 0.002, d: 0.8, s: 0, r: 0.4, gain: 0.9, verb: 0.3 }], marimba: ['Marimba', { w: 'sine', fmr: 4, fma: 0.5, a: 0.002, d: 0.32, s: 0, r: 0.1, gain: 1.3 }],
  organ: ['Organ', { w: 'organ', a: 0.012, d: 0.1, s: 0.95, r: 0.06, vr: 6, vd: 6, gain: 0.75, verb: 0.2 }], accordion: ['Accordion', { w: 'square', w2: 'square', det: 12, mix: 0.5, a: 0.04, d: 0.1, s: 0.9, r: 0.08, cut: 3200, gain: 0.65 }],
  nylon: ['Nylon guitar', { w: 'pluck', a: 0.002, d: 1.6, s: 0.1, r: 0.12, cut: 3600, gain: 1.8, verb: 0.16 }], steel: ['Steel guitar', { w: 'pluck', w2: 'pluck', oct2: 0, det: 7, mix: 0.4, a: 0.002, d: 1.8, s: 0.12, r: 0.12, cut: 8000, gain: 1.9, verb: 0.14 }], clean: ['Clean electric guitar', { w: 'pluck', a: 0.002, d: 1.9, s: 0.2, r: 0.1, cut: 5200, drive: 0.08, echo: 0.12, gain: 1.9, verb: 0.14 }], muted: ['Muted guitar', { w: 'pluck', a: 0.002, d: 0.14, s: 0, r: 0.04, cut: 2400, gain: 2 }],
  over: ['Overdriven guitar', { w: 'pluck', w2: 'sawtooth', mix: 0.18, a: 0.003, d: 2.4, s: 0.5, r: 0.1, cut: 5200, drive: 0.5, gain: 0.8, verb: 0.1 }], dist: ['Distortion guitar', { w: 'pluck', w2: 'sawtooth', mix: 0.35, a: 0.003, d: 3, s: 0.7, r: 0.08, cut: 5600, drive: 0.95, gain: 0.62, verb: 0.08 }],
  bass: ['Finger bass', { w: 'triangle', w2: 'pluck', mix: 0.5, a: 0.004, d: 0.7, s: 0.45, r: 0.08, cut: 1500, env: 1, gain: 1.6, verb: 0.02 }], pickbass: ['Pick bass', { w: 'pluck', w2: 'sawtooth', mix: 0.2, a: 0.002, d: 0.9, s: 0.4, r: 0.06, cut: 2600, drive: 0.12, gain: 2.1, verb: 0.02 }], synbass: ['Synth bass', { w: 'sawtooth', w2: 'square', oct2: -12, mix: 0.4, a: 0.004, d: 0.25, s: 0.4, r: 0.07, cut: 500, res: 6, env: 2.4, gain: 1.35, verb: 0.02 }],
  strings: ['Strings', { w: 'sawtooth', w2: 'sawtooth', det: 14, mix: 0.5, a: 0.12, d: 0.2, s: 0.85, r: 0.35, cut: 3200, vr: 5, vd: 9, gain: 0.95, verb: 0.35 }], pizz: ['Plucked strings', { w: 'pluck', a: 0.002, d: 0.3, s: 0, r: 0.1, cut: 2600, gain: 1.8, verb: 0.25 }], choir: ['Choir', { w: 'triangle', w2: 'sawtooth', det: 10, mix: 0.25, a: 0.15, d: 0.2, s: 0.85, r: 0.4, cut: 1600, vr: 5, vd: 12, gain: 1.1, verb: 0.45 }],
  brass: ['Brass', { w: 'sawtooth', w2: 'sawtooth', det: 8, mix: 0.4, a: 0.05, d: 0.15, s: 0.8, r: 0.12, cut: 1200, env: 1.6, vr: 5, vd: 5, gain: 1.15, verb: 0.2 }], sax: ['Saxophone', { w: 'sawtooth', w2: 'square', mix: 0.25, a: 0.03, d: 0.1, s: 0.85, r: 0.1, cut: 2200, res: 2, env: 0.6, vr: 5.5, vd: 14, gain: 0.9, verb: 0.2 }], reed: ['Oboe and clarinet', { w: 'square', a: 0.03, d: 0.1, s: 0.9, r: 0.1, cut: 2600, vr: 5, vd: 8, gain: 0.6, verb: 0.2 }], flute: ['Flute', { w: 'triangle', w2: 'noise', mix: 0.04, a: 0.05, d: 0.1, s: 0.9, r: 0.12, vr: 5, vd: 12, gain: 1, verb: 0.3 }],
  lead: ['Saw lead', { w: 'sawtooth', w2: 'sawtooth', det: 12, mix: 0.4, a: 0.006, d: 0.2, s: 0.75, r: 0.1, cut: 5200, env: 0.6, echo: 0.18, gain: 0.9 }], sqlead: ['Square lead', { w: 'square', w2: 'square', oct2: -12, mix: 0.25, a: 0.006, d: 0.2, s: 0.8, r: 0.1, cut: 6000, vr: 5.5, vd: 8, echo: 0.15, gain: 0.45 }], pad: ['Warm pad', { w: 'sawtooth', w2: 'triangle', oct2: 12, mix: 0.4, det: 9, a: 0.35, d: 0.4, s: 0.8, r: 0.8, cut: 1400, env: 0.7, gain: 1.05, verb: 0.5 }], space: ['Space pad', { w: 'sine', fmr: 1.5, fma: 0.7, w2: 'triangle', oct2: 7, mix: 0.3, a: 0.5, d: 0.6, s: 0.7, r: 1.2, vr: 0.4, vd: 14, gain: 1, verb: 0.6, echo: 0.25 }],
  sitar: ['Sitar', { w: 'pluck', w2: 'pulse', mix: 0.12, a: 0.002, d: 1.3, s: 0.1, r: 0.15, cut: 7000, res: 4, gain: 1.6, verb: 0.2 }], kalimba: ['Kalimba', { w: 'sine', fmr: 6, fma: 0.35, a: 0.002, d: 0.6, s: 0, r: 0.2, gain: 1.2, verb: 0.22 }], hit: ['Orchestra hit', { w: 'sawtooth', w2: 'noise', mix: 0.25, a: 0.004, d: 0.35, s: 0, r: 0.15, cut: 4000, env: 1, gain: 1.2, verb: 0.35 }],
  drums: ['Drum kit', { kit: 'studio', tune: 0, decay: 1, snap: 1, gain: 1, echo: 0, verb: 0.08, drive: 0 }]
};
const KITS = [['studio', 'Studio kit'], ['rock', 'Big rock kit'], ['808', 'Drum machine'], ['chip', 'Chip kit']];
const WAVES = [['sine', 'Sine'], ['triangle', 'Triangle'], ['square', 'Square'], ['pulse', 'Narrow pulse'], ['sawtooth', 'Saw'], ['organ', 'Organ'], ['pluck', 'Plucked string'], ['noise', 'Noise']];
const synOf = (ch) => Object.assign({}, SYN0, (SYN[ch.syn] || SYN.chip)[1], ch.p);
function gmSyn(prog, drum) {
  if (drum) return 'drums';
  const T = [[3, 'piano'], [5, 'epiano'], [7, 'harpsi'], [9, 'glock'], [10, 'glock'], [11, 'bell'], [13, 'marimba'], [15, 'bell'], [20, 'organ'], [23, 'accordion'], [24, 'nylon'], [25, 'steel'], [27, 'clean'], [28, 'muted'], [29, 'over'], [30, 'dist'], [31, 'glock'], [33, 'bass'], [34, 'pickbass'], [37, 'pickbass'], [39, 'synbass'], [44, 'strings'], [45, 'pizz'], [46, 'nylon'], [47, 'hit'], [51, 'strings'], [54, 'choir'], [55, 'hit'], [63, 'brass'], [67, 'sax'], [71, 'reed'], [79, 'flute'], [80, 'sqlead'], [87, 'lead'], [95, 'pad'], [103, 'space'], [104, 'sitar'], [107, 'pizz'], [108, 'kalimba'], [111, 'reed'], [119, 'marimba'], [127, 'hit']];
  for (const q of T) if (prog <= q[0]) return q[1];
  return 'piano';
}
const DRUMS = { 35: 'Low kick', 36: 'Kick', 37: 'Rim', 38: 'Snare', 39: 'Clap', 40: 'Snare 2', 41: 'Floor tom', 42: 'Closed hat', 43: 'Low tom', 44: 'Pedal hat', 45: 'Tom 3', 46: 'Open hat', 47: 'Tom 2', 48: 'Tom 1', 49: 'Crash', 50: 'High tom', 51: 'Ride', 52: 'China', 53: 'Ride bell', 54: 'Tambourine', 55: 'Splash', 56: 'Cowbell', 57: 'Crash 2', 59: 'Ride 2', 60: 'High bongo', 61: 'Low bongo', 62: 'Conga mute', 63: 'High conga', 64: 'Low conga', 69: 'Cabasa', 70: 'Maracas', 75: 'Claves', 76: 'High block', 77: 'Low block' };

function synthEngine(ac, out, cap) {
  const ks = new Map(), waves = {}, curves = {}; let nz = null, echo = null, verb = null, live = 0;
  function noiseBuf() { if (!nz) { nz = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); const d = nz.getChannelData(0); let s = 1234567; for (let i = 0; i < d.length; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; d[i] = s / 0x3fffffff - 1; } } return nz; }
  function pluckBuf(m) {                            // a plucked string: a burst of noise going round a short loop that dulls it
    const key = Math.round(m * 2); let b = ks.get(key);
    if (!b) {
      const sr = ac.sampleRate, f = mtof(key / 2), n = Math.max(2, Math.round(sr / f - 0.5)), len = Math.floor(sr * clamp(5 - m / 30, 1.2, 4)), buf = new Float32Array(n), d = new Float32Array(len); let s = 7919 * (key + 3), lp = 0;
      for (let i = 0; i < n; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; const v = s / 0x3fffffff - 1; lp += (v - lp) * 0.55; buf[i] = lp; }
      let mean = 0; for (const v of buf) mean += v; mean /= n; for (let i = 0; i < n; i++) buf[i] -= mean;
      const damp = Math.pow(0.001, 1 / (f * clamp(5.2 - m / 24, 0.9, 4))); let k = 0, peak = 0.001;
      for (let i = 0; i < len; i++) { const a = buf[k], nx = k + 1 === n ? 0 : k + 1; d[i] = a; buf[k] = (a * 0.5 + buf[nx] * 0.5) * damp; k = nx; if (i < 4000) peak = Math.max(peak, Math.abs(a)); }
      for (let i = 0; i < len; i++) d[i] *= 0.9 / peak; for (let i = 0; i < 400; i++) d[len - 1 - i] *= i / 400;
      b = ac.createBuffer(1, len, sr); b.copyToChannel(d, 0); b.f = sr / (n + 0.5); if (ks.size > 160) ks.clear(); ks.set(key, b);
    }
    return b;
  }
  function wave(k) {
    if (!waves[k]) { const n = 24, re = new Float32Array(n), im = new Float32Array(n); if (k === 'pulse') for (let i = 1; i < n; i++) im[i] = 2 / (i * Math.PI) * Math.sin(Math.PI * i * 0.22); else { im[1] = 1; im[2] = 0.7; im[3] = 0.5; im[4] = 0.4; im[6] = 0.25; im[8] = 0.3; } waves[k] = ac.createPeriodicWave(re, im); }
    return waves[k];
  }
  function curve(k) { const q = Math.round(k * 20); if (!curves[q]) { const c = new Float32Array(1024), g = 1 + Math.pow(q / 20, 2) * 60; for (let i = 0; i < 1024; i++) { const x = i / 511.5 - 1; c[i] = Math.tanh(x * g) / Math.tanh(g) * (x < 0 ? 0.94 : 1); } curves[q] = c; } return curves[q]; }
  function echoIn() { if (!echo) { echo = ac.createGain(); const d = ac.createDelay(1), f = ac.createGain(), lp = ac.createBiquadFilter(); d.delayTime.value = 0.32; f.gain.value = 0.36; lp.type = 'lowpass'; lp.frequency.value = 2600; echo.connect(d); d.connect(lp); lp.connect(f); f.connect(d); lp.connect(out); } return echo; }
  function verbIn() {
    if (!verb) { verb = ac.createConvolver(); const n = Math.floor(ac.sampleRate * 1.5), b = ac.createBuffer(2, n, ac.sampleRate); let s = 99; for (let q = 0; q < 2; q++) { const d = b.getChannelData(q); let lp = 0; for (let i = 0; i < n; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; lp += ((s / 0x3fffffff - 1) - lp) * 0.5; d[i] = lp * Math.pow(1 - i / n, 2.6); } } verb.buffer = b; const g = ac.createGain(); g.gain.value = 0.9; verb.connect(g); g.connect(out); }
    return verb;
  }
  /* one channel strip: amp, volume, left or right, sends */
  function strip(P, vol, pan) {
    const st = { in: ac.createGain(), nodes: [] };
    const build = function (P2, v, pn) {
      for (const n of st.nodes) { try { n.disconnect(); } catch (e) {} } st.nodes = []; try { st.in.disconnect(); } catch (e) {}
      let last = st.in; const add = n => { last.connect(n); st.nodes.push(n); last = n; return n; };
      if (P2.drive > 0.01) { const pre = add(ac.createGain()); pre.gain.value = 0.6 + P2.drive * 1.6; const ws = add(ac.createWaveShaper()); ws.curve = curve(P2.drive); const hp = add(ac.createBiquadFilter()); hp.type = 'highpass'; hp.frequency.value = 90; const lp = add(ac.createBiquadFilter()); lp.type = 'lowpass'; lp.frequency.value = 5200 - P2.drive * 900; const po = add(ac.createGain()); po.gain.value = 0.62 - P2.drive * 0.22; }
      st.vol = add(ac.createGain()); st.vol.gain.value = v;
      if (ac.createStereoPanner) { const pp = add(ac.createStereoPanner()); pp.pan.value = clamp(pn, -1, 1); }
      last.connect(out);
      if (P2.echo > 0.01) { const g = ac.createGain(); g.gain.value = P2.echo; last.connect(g); g.connect(echoIn()); st.nodes.push(g); }
      if (P2.verb > 0.01) { const g = ac.createGain(); g.gain.value = P2.verb; last.connect(g); g.connect(verbIn()); st.nodes.push(g); }
      st.sig = [P2.drive, P2.echo, P2.verb].join();
    };
    st.set = function (P2, v, pn) { if ([P2.drive, P2.echo, P2.verb].join() !== st.sig || pn !== st.pan) { st.pan = pn; build(P2, v, pn); } else st.vol.gain.setTargetAtTime(v, ac.currentTime, 0.02); };
    st.kill = function () { for (const n of st.nodes.concat(st.in)) { try { n.disconnect(); } catch (e) {} } };
    st.pan = pan; build(P, vol, pan); return st;
  }
  function source(w, m, P, t, end) {                // one wave: gives back a node to connect
    if (w === 'noise') { const s = ac.createBufferSource(); s.buffer = noiseBuf(); s.loop = true; s.start(t); s.stop(end); return s; }
    if (w === 'pluck') { const b = pluckBuf(m), s = ac.createBufferSource(); s.buffer = b; s.playbackRate.value = mtof(m) / b.f; if (P.vd > 0) vib(s.detune, P, t, end); s.start(t); s.stop(end); return s; }
    const o = ac.createOscillator(); if (w === 'pulse' || w === 'organ') o.setPeriodicWave(wave(w)); else o.type = w === 'none' ? 'sine' : w; o.frequency.value = mtof(m);
    if (P.vd > 0) vib(o.detune, P, t, end); o.start(t); o.stop(end); return o;
  }
  function vib(param, P, t, end) { const l = ac.createOscillator(), g = ac.createGain(); l.frequency.value = P.vr; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(P.vd, t + 0.25); l.connect(g); g.connect(param); l.start(t); l.stop(end); }
  function note(st, P, m, vel, t, dur) {
    if (P.kit) return drum(st, P, m, vel, t);
    if (live > (cap || 90)) return; live++;
    const r = clamp(P.r, 0.01, 5), end = t + dur + r + 0.05, g = ac.createGain(), pk = vel * P.gain * 0.5, a = clamp(P.a, 0.001, 4), su = pk * clamp(P.s, 0, 1);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(pk, t + a);
    const atOff = dur <= a ? pk * dur / a : su + (pk - su) * Math.exp(-(dur - a) / Math.max(0.01, P.d * 0.4));
    if (dur > a) g.gain.setTargetAtTime(su, t + a, Math.max(0.01, P.d * 0.4));
    if (g.gain.cancelAndHoldAtTime) g.gain.cancelAndHoldAtTime(t + dur); else { g.gain.cancelScheduledValues(t + dur); g.gain.setValueAtTime(atOff, t + dur); }
    g.gain.setTargetAtTime(0, t + dur, r * 0.3);
    let into = g;
    if (P.cut < 15000 || P.env) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = P.res; const base = clamp(P.cut * (0.6 + vel * 0.5), 60, 18000); f.frequency.setValueAtTime(clamp(base * Math.pow(2, P.env), 60, 18000), t); f.frequency.setTargetAtTime(base, t + a, Math.max(0.02, P.d * 0.5)); f.connect(g); into = f; }
    g.connect(st.in);
    const one = source(P.w, m, P, t, end); let first = one;
    if (P.fma > 0.01 && one.frequency) { const mo = ac.createOscillator(), mg = ac.createGain(), f = mtof(m); mo.frequency.value = f * P.fmr; mg.gain.setValueAtTime(f * P.fmr * P.fma * vel, t); mg.gain.exponentialRampToValueAtTime(Math.max(1, f * P.fma * 0.05), t + Math.max(0.05, P.d)); mo.connect(mg); mg.connect(one.frequency); mo.start(t); mo.stop(end); }
    if (P.w2 && P.w2 !== 'none' && P.mix > 0) {
      const g1 = ac.createGain(), g2 = ac.createGain(); g1.gain.value = 1 - P.mix; g2.gain.value = P.mix; one.connect(g1); g1.connect(into);
      const two = source(P.w2, m + P.oct2, P, t, end); if (P.det && two.detune) two.detune.value = P.det; two.connect(g2); g2.connect(into);
    } else one.connect(into);
    first.onended = function () { live--; try { g.disconnect(); } catch (e) {} };
  }
  function hitNoise(st, t, dur, vol, type, freq, q) { const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf(); s.loop = true; f.type = type; f.frequency.value = freq; f.Q.value = q || 0.8; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); s.connect(f); f.connect(g); g.connect(st.in); s.start(t, (freq * 7 % 1000) / 700); s.stop(t + dur + 0.02); }
  function hitTone(st, t, dur, vol, type, f0, f1) { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur * 0.5); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur); o.connect(g); g.connect(st.in); o.start(t); o.stop(t + dur + 0.02); }
  function drum(st, P, n, vel, t) {
    const v = vel * P.gain * 0.8, D = clamp(P.decay, 0.2, 3), k = Math.pow(2, P.tune / 12), big = P.kit === 'rock' ? 1.35 : 1, chip = P.kit === 'chip', ms = P.kit === '808', sn = clamp(P.snap, 0, 2);
    const metal = (dur, vol, f) => chip ? hitNoise(st, t, dur * 0.7, vol * 0.8, 'highpass', 5000) : (hitNoise(st, t, dur, vol, 'highpass', f), ms || hitTone(st, t, dur * 0.3, vol * 0.12, 'square', f * 0.62 * k, f * 0.6 * k));
    if (n === 35 || n === 36) { hitTone(st, t, (ms ? 0.6 : 0.26) * D * big, v * 1.15, chip ? 'triangle' : 'sine', (ms ? 110 : 165) * k, 44 * k); if (!ms) hitNoise(st, t, 0.02, v * 0.4 * sn, 'lowpass', 3000); }
    else if (n === 38 || n === 40) { hitTone(st, t, 0.13 * D, v * 0.5, 'triangle', 235 * k, 160 * k); hitNoise(st, t, (ms ? 0.16 : 0.2) * D * big, v * 0.75 * sn, chip ? 'bandpass' : 'highpass', chip ? 2600 : 1500); }
    else if (n === 37) { hitTone(st, t, 0.04, v * 0.5, 'square', 820 * k, 700 * k); hitNoise(st, t, 0.03, v * 0.3, 'bandpass', 2600, 3); }
    else if (n === 39) { for (const d of [0, 0.012, 0.024]) hitNoise(st, t + d, d === 0.024 ? 0.16 * D : 0.02, v * 0.55, 'bandpass', 1300 * k, 1.4); }
    else if (n === 42 || n === 44) metal(0.045 * D, v * 0.36, 7500 * k); else if (n === 46) metal(0.32 * D, v * 0.34, 7000 * k);
    else if (n === 49 || n === 57 || n === 52 || n === 55) metal((n === 55 ? 0.5 : 1.3) * D, v * 0.4, 4200 * k); else if (n === 51 || n === 59) metal(0.5 * D, v * 0.24, 6000 * k); else if (n === 53) { hitTone(st, t, 0.5 * D, v * 0.18, 'square', 900 * k, 890 * k); metal(0.4 * D, v * 0.14, 6500); }
    else if (n === 54 || n === 69 || n === 70) hitNoise(st, t, 0.08 * D, v * 0.35, 'highpass', 6000 * k); else if (n === 56) { hitTone(st, t, 0.2 * D, v * 0.24, 'square', 560 * k, 555 * k); hitTone(st, t, 0.2 * D, v * 0.18, 'square', 845 * k, 840 * k); }
    else if (n === 75 || n === 76 || n === 77) hitTone(st, t, 0.06 * D, v * 0.6, 'sine', (n === 77 ? 760 : n === 75 ? 2400 : 1050) * k, (n === 77 ? 740 : n === 75 ? 2350 : 1000) * k);
    else if (n >= 60 && n <= 68) hitTone(st, t, 0.22 * D, v * 0.7, 'sine', (420 - (n - 60) * 40) * k, (330 - (n - 60) * 32) * k);
    else if (n >= 41 && n <= 50) { const f = { 41: 90, 43: 108, 45: 130, 47: 155, 48: 185, 50: 215 }[n] || 140; hitTone(st, t, 0.34 * D * big, v * 0.95, chip ? 'triangle' : 'sine', f * 1.5 * k, f * k); hitNoise(st, t, 0.03, v * 0.2 * sn, 'lowpass', 2400); }
    else hitTone(st, t, 0.08 * D, v * 0.4, 'triangle', mtof(n) * k, mtof(n - 3) * k);
  }
  return { strip: strip, note: note, noiseBuf: noiseBuf, kill: function () { for (const n of [echo, verb]) if (n) try { n.disconnect(); } catch (e) {} } };
}

/* ---------- songs ----------
   { name, tempos: [[tick, bpm]], sigs: [[tick, over, under]], end, loop: [from, to] or null, chans: [{ name, syn, p, vol, pan, mute, solo, drum, n: [tick, length, note, strength, ...] }] }   480 ticks to a beat */
function normSong(s) {
  s = s && typeof s === 'object' ? s : {};
  const out = { name: String(s.name || 'Song').slice(0, 60), from: String(s.from || '').slice(0, 20), tempos: [], sigs: [], end: 0, loop: null, chans: [] };
  for (const q of (Array.isArray(s.tempos) ? s.tempos : []).slice(0, 2000)) if (Array.isArray(q) && isFinite(q[0]) && isFinite(q[1])) out.tempos.push([Math.max(0, Math.round(q[0])), clamp(+q[1], 10, 999)]);
  out.tempos.sort((a, b) => a[0] - b[0]); if (!out.tempos.length || out.tempos[0][0] > 0) out.tempos.unshift([0, out.tempos.length ? out.tempos[0][1] : 120]);
  for (const q of (Array.isArray(s.sigs) ? s.sigs : []).slice(0, 2000)) if (Array.isArray(q) && isFinite(q[0])) out.sigs.push([Math.max(0, Math.round(q[0])), clamp(Math.round(+q[1] || 4), 1, 64), [1, 2, 4, 8, 16, 32].indexOf(+q[2]) >= 0 ? +q[2] : 4]);
  if (!out.sigs.length || out.sigs[0][0] > 0) out.sigs.unshift([0, 4, 4]);
  let total = 0, last = 0;
  for (const c of (Array.isArray(s.chans) ? s.chans : []).slice(0, 64)) {
    if (!c || typeof c !== 'object') continue;
    const n = [], src = Array.isArray(c.n) ? c.n : []; for (let i = 0; i + 3 < src.length && total < 120000; i += 4) { const t = Math.round(+src[i]), d = Math.round(+src[i + 1]), m = Math.round(+src[i + 2] * 2) / 2, v = +src[i + 3]; if (!(t >= 0) || !(d > 0) || !(m >= 0 && m <= 127)) continue; n.push(t, d, m, clamp(v || 0.7, 0.02, 1)); total++; last = Math.max(last, t + d); }
    const p = plain(c.p, 30); for (const k in p) if (typeof p[k] === 'number' && !isFinite(p[k])) delete p[k];
    out.chans.push({ name: String(c.name || 'Channel').slice(0, 40), syn: SYN[c.syn] ? c.syn : 'chip', p: p, vol: num(c.vol, 0.8, 0, 1.5), pan: num(c.pan, 0, -1, 1), mute: !!c.mute, solo: !!c.solo, n: n });
  }
  out.end = Math.max(PPQ, Math.round(num(s.end, 0, 0, 1e8)), s.end > 0 ? 0 : Math.ceil(last / (PPQ * 4)) * PPQ * 4);
  if (Array.isArray(s.loop) && s.loop[1] > s.loop[0]) out.loop = [clamp(Math.round(s.loop[0]), 0, out.end - 1), clamp(Math.round(s.loop[1]), 1, out.end)];
  if (s.id) out.id = String(s.id).slice(0, 24);
  return out;
}
function tempoMap(song) {
  const l = []; let sec = 0;
  song.tempos.forEach(function (q, i) { if (i) sec += (q[0] - song.tempos[i - 1][0]) * 60 / (song.tempos[i - 1][1] * PPQ); l.push([q[0], sec, q[1]]); });
  return { sec: function (t) { let i = l.length - 1; while (i > 0 && l[i][0] > t) i--; return l[i][1] + (t - l[i][0]) * 60 / (l[i][2] * PPQ); }, tick: function (s) { let i = l.length - 1; while (i > 0 && l[i][1] > s) i--; return l[i][0] + (s - l[i][1]) * l[i][2] * PPQ / 60; } };
}
function songEvents(song) {
  const ev = [], solo = song.chans.some(c => c.solo);
  song.chans.forEach(function (c, ci) { if (c.mute || (solo && !c.solo)) return; for (let i = 0; i < c.n.length; i += 4) if (c.n[i] < song.end) ev.push([c.n[i], ci, c.n[i + 1], c.n[i + 2], c.n[i + 3]]); });
  return ev.sort((a, b) => a[0] - b[0]);
}
/* Plays a song a little ahead of the clock. pump() is called often; it never blocks. */
function songPlayer(ac, dest, song, o) {
  o = o || {}; const out = ac.createGain(); out.gain.value = o.vol == null ? 1 : o.vol; out.connect(dest);
  const eng = synthEngine(ac, out), map = tempoMap(song), loop = o.loop === false ? null : song.loop || [0, song.end], strips = song.chans.map(c => eng.strip(synOf(c), c.vol, c.pan));
  let ev = songEvents(song), P = song.chans.map(synOf), i = 0, base = ac.currentTime + 0.06, done = false, dead = false;
  const L0 = loop ? map.sec(loop[0]) : 0, L1 = loop ? map.sec(loop[1]) : map.sec(song.end); let from = o.from || 0; if (loop && from >= L1) from = L0;
  base -= from; i = ev.findIndex(e => map.sec(e[0]) >= from - 0.001); if (i < 0) i = ev.length;
  const pump = function (ahead) {
    if (done || dead) return; const until = ac.currentTime + (ahead || 0.3); let guard = 0;
    while (guard++ < 4000) {
      const e = ev[i], at = e ? base + map.sec(e[0]) : 1e9;
      if (!e || (loop && e[0] >= loop[1])) { const endAt = base + L1; if (endAt > until) return; if (!loop) { done = true; if (o.onEnd) setTimeout(o.onEnd, Math.max(0, (endAt - ac.currentTime) * 1000)); return; } base += L1 - L0; i = ev.findIndex(q => q[0] >= loop[0]); if (i < 0) { i = ev.length; if (L1 - L0 < 0.05) return; } continue; }
      if (at > until) return;
      if (at >= ac.currentTime - 0.08) { const off = map.sec(e[0] + e[2]) - map.sec(e[0]); eng.note(strips[e[1]], P[e[1]], e[3], e[4], Math.max(at, ac.currentTime), Math.max(0.02, off)); }
      i++;
    }
  };
  return { pump: pump, gain: out.gain, pos: () => { const s = ac.currentTime - base; return loop && s < 0 ? 0 : Math.max(0, s); }, tick: function () { return map.tick(this.pos()); }, isDone: () => done, ref: o.ref,
    refresh: function () { const now = map.tick(Math.max(0, ac.currentTime - base) + 0.02); ev = songEvents(song); P = song.chans.map(synOf); while (strips.length < song.chans.length) { const c = song.chans[strips.length]; strips.push(eng.strip(synOf(c), c.vol, c.pan)); } song.chans.forEach((c, k) => strips[k].set(P[k], c.vol, c.pan)); i = ev.findIndex(e => e[0] >= now); if (i < 0) i = ev.length; },
    try: function (ch, m, v, dur) { eng.note(strips[ch], P[ch], m, v == null ? 0.8 : v, ac.currentTime, dur || 0.4); },
    kill: function () { dead = true; try { out.disconnect(); } catch (e) {} strips.forEach(s => s.kill()); eng.kill(); } };
}
/* Works a song out as sound samples, for exports. With loop, the tail that rings on past the end is folded back into the start.
   Long songs are worked out eight seconds at a time, so only a few hundred notes are open at once. */
function renderSong(song, o) {
  o = o || {}; song = normSong(song); const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, rate = o.rate || 32000, map = tempoMap(song), loop = song.loop || [0, song.end];
  const s0 = o.loop ? map.sec(loop[0]) : 0, len = Math.min(o.max || 600, (o.loop ? map.sec(loop[1]) : map.sec(song.end)) - s0), tail = 1.6, n = Math.max(1, Math.floor(len * rate)), total = n + Math.floor(tail * rate), L = new Float32Array(total), R = new Float32Array(total);
  const lim = o.loop ? loop[1] : song.end, P = song.chans.map(synOf), ev = songEvents(song).map(e => [map.sec(e[0]) - s0, e[1], map.sec(e[0] + e[2]) - map.sec(e[0]), e[3], e[4], e[0]]).filter(e => e[0] >= -0.001 && e[5] < lim && e[0] < len), SEG = 8; let i = 0, notes = 0;
  const next = function (k) {
    const t0 = k * SEG; if (t0 >= len) return Promise.resolve(); const part = []; let far = t0 + 0.1; while (i < ev.length && ev[i][0] < t0 + SEG) { const e = ev[i++]; part.push(e); far = Math.max(far, e[0] + e[2] + Math.min(1.5, P[e[1]].r || 0.3)); } if (!part.length) return next(k + 1);
    const ac = new OC(2, Math.ceil(Math.min(far - t0 + tail, len + tail - t0) * rate) + 64, rate), master = ac.createGain(); master.gain.value = 0.5; master.connect(ac.destination); const eng = synthEngine(ac, master, 1e9), st = {};
    for (const e of part) { const c = song.chans[e[1]]; if (!st[e[1]]) st[e[1]] = eng.strip(P[e[1]], c.vol, c.pan); eng.note(st[e[1]], P[e[1]], e[3], e[4], Math.max(0, e[0] - t0), Math.max(0.02, e[2])); notes++; }
    return ac.startRendering().then(function (b) { const at = Math.round(t0 * rate), l = b.getChannelData(0), r = b.getChannelData(1), m = Math.min(l.length, total - at); for (let q = 0; q < m; q++) { L[at + q] += l[q]; R[at + q] += r[q]; } if (o.onStep) o.onStep(Math.min(1, (t0 + SEG) / len)); return next(k + 1); });
  };
  return next(0).then(function () {
    if (o.loop) for (let q = n; q < total; q++) { const k = q - n; if (k < n) { L[k] += L[q]; R[k] += R[q]; } }
    return { rate: rate, chans: [L.slice(0, o.loop ? n : total), R.slice(0, o.loop ? n : total)], notes: notes };
  });
}
/* A .wav file from samples: 16 bit, with loop points if asked. Also evens the loudness out so nothing clips. */
function wavBytes(chans, rate, loop, norm) {
  const n = chans[0].length, cc = chans.length; let pk = 0; for (const c of chans) for (let i = 0; i < n; i++) { const v = Math.abs(c[i]); if (v > pk) pk = v; }
  const k = norm === false ? Math.min(1, 0.99 / (pk || 1)) : pk > 0 ? Math.min(6, 0.89 / pk) : 1, data = n * cc * 2, sm = loop ? 68 : 0, b = new ArrayBuffer(44 + data + sm), d = new DataView(b), str = (o, s) => { for (let i = 0; i < s.length; i++) d.setUint8(o + i, s.charCodeAt(i)); };
  str(0, 'RIFF'); d.setUint32(4, 36 + data + sm, true); str(8, 'WAVEfmt '); d.setUint32(16, 16, true); d.setUint16(20, 1, true); d.setUint16(22, cc, true); d.setUint32(24, rate, true); d.setUint32(28, rate * cc * 2, true); d.setUint16(32, cc * 2, true); d.setUint16(34, 16, true); str(36, 'data'); d.setUint32(40, data, true);
  let o = 44; for (let i = 0; i < n; i++) for (const c of chans) { d.setInt16(o, clamp(c[i] * k, -1, 1) * 32767, true); o += 2; }
  if (loop) { str(o, 'smpl'); d.setUint32(o + 4, 60, true); d.setUint32(o + 16, Math.round(1e9 / rate), true); d.setUint32(o + 20, 60, true); d.setUint32(o + 36, 1, true); d.setUint32(o + 52, 0, true); d.setUint32(o + 56, n - 1, true); }
  return new Uint8Array(b);
}

/* ---------- sound effects: each is a stack of up to eight layers ----------
   w wave or noise   f0 f1 pitch at the start and end   d length   v loudness   at when it starts
   a fade-in   lp hp filters   vib wobble (Hz)   vd how far (0 to 1)   rep times repeated   gap between repeats   step pitch change per repeat (semitones) */
const T1 = (w, f0, f1, d, v, at, ex) => Object.assign({ w: w, f0: f0, f1: f1, d: d, v: v, at: at || 0 }, ex), N1 = (d, v, at, ex) => T1('noise', 0, 0, d, v, at, ex);
const SFXD = {
  jump: ['Jump', [T1('square', 290, 600, 0.13, 0.1)], 0.07], coin: ['Collect', [T1('triangle', 988, 988, 0.07, 0.2), T1('triangle', 1319, 1319, 0.14, 0.2, 0.06)], 0.07], life: ['Extra heart', [T1('triangle', 523, 523, 0.09, 0.2), T1('triangle', 659, 659, 0.09, 0.2, 0.08), T1('triangle', 784, 784, 0.16, 0.2, 0.16)]],
  key: ['Key', [T1('square', 660, 880, 0.1, 0.1), T1('square', 990, 1320, 0.14, 0.1, 0.09)]], door: ['Door opens', [T1('sawtooth', 160, 90, 0.25, 0.14), N1(0.14, 0.12)]], hurt: ['Hero is hurt', [T1('sawtooth', 300, 70, 0.28, 0.2), N1(0.1, 0.16)]], stomp: ['Enemy beaten or hit', [T1('square', 220, 90, 0.12, 0.16), N1(0.06, 0.14)], 0.07],
  spring: ['Spring', [T1('sine', 220, 900, 0.22, 0.2)]], check: ['Checkpoint', [T1('triangle', 660, 660, 0.08, 0.16), T1('triangle', 880, 880, 0.14, 0.16, 0.08)]], shoot: ['Hero shoots', [T1('square', 900, 300, 0.09, 0.08)], 0.07], win: ['Level finished', [523, 659, 784, 1047].map((f, i) => T1('triangle', f, f, 0.2, 0.2, i * 0.11))], over: ['Out of hearts', [392, 330, 262, 196].map((f, i) => T1('sawtooth', f, f * 0.97, 0.26, 0.12, i * 0.16))],
  tick: ['Tick', [T1('square', 520, 520, 0.03, 0.06)]], dash: ['Dash or sword', [T1('sawtooth', 500, 1400, 0.1, 0.08), N1(0.08, 0.08)]], swim: ['Swim stroke', [T1('sine', 300, 520, 0.12, 0.12)], 0.07], splash: ['Splash', [N1(0.22, 0.14), T1('sine', 500, 160, 0.2, 0.08)]], 'switch': ['Switch', [T1('square', 440, 440, 0.04, 0.12), T1('square', 660, 660, 0.06, 0.12, 0.05)]], gate: ['Gate', [T1('sawtooth', 110, 220, 0.22, 0.1)]],
  tele: ['Teleport', [T1('sine', 300, 1500, 0.25, 0.14), T1('sine', 1500, 400, 0.2, 0.1, 0.12)]], 'break': ['Block breaks', [N1(0.16, 0.2), T1('square', 180, 70, 0.12, 0.12)], 0.07], power: ['Power-up', [392, 523, 659, 784, 1047].map((f, i) => T1('square', f, f, 0.09, 0.09, i * 0.05))], crumble: ['Ground crumbles', [N1(0.3, 0.1)]], zap: ['Enemy shoots', [T1('sawtooth', 1200, 200, 0.14, 0.07)], 0.07], boom: ['Explosion', [N1(0.4, 0.3), T1('sine', 140, 40, 0.4, 0.25)]], pop: ['Pop', [T1('sine', 700, 900, 0.06, 0.1)], 0.07], shieldpop: ['Shield breaks', [T1('triangle', 900, 300, 0.2, 0.15), N1(0.1, 0.1)]],
  land: ['Hard landing', [T1('sine', 130, 50, 0.1, 0.16), N1(0.05, 0.06, 0, { lp: 900 })]], step: ['Footstep', [N1(0.035, 0.05, 0, { lp: 1400 })], 0.2], menu: ['Menu button', [T1('triangle', 700, 900, 0.05, 0.12)]], talk: ['Sign read', [T1('square', 520, 520, 0.03, 0.05, 0, { rep: 4, gap: 0.05, step: 2 })]], bossin: ['Boss appears', [T1('sawtooth', 70, 110, 0.7, 0.2), T1('sawtooth', 74, 116, 0.7, 0.16), N1(0.5, 0.08, 0.1, { lp: 700 })]], alarm: ['Time running out', [T1('square', 880, 880, 0.08, 0.08, 0, { rep: 2, gap: 0.14 })]], low: ['Down to the last heart', [T1('sine', 90, 60, 0.12, 0.3, 0, { rep: 2, gap: 0.2 })]]
};
/* More ready-made sounds to choose from. They are not used by the engine until picked. */
const SFXX = {
  x_laser: ['Laser', [T1('sawtooth', 1800, 160, 0.22, 0.12)]], x_blaster: ['Heavy blaster', [T1('square', 700, 80, 0.25, 0.14), N1(0.12, 0.12, 0, { lp: 3000 })]], x_bell: ['Bell', [T1('sine', 880, 880, 0.9, 0.2), T1('sine', 2420, 2420, 0.5, 0.08)]], x_chime: ['Chimes', [T1('sine', 1047, 1047, 0.5, 0.12, 0, { rep: 5, gap: 0.09, step: 4 })]], x_door: ['Creaky door', [T1('sawtooth', 90, 140, 0.5, 0.1, 0, { vib: 18, vd: 0.3, lp: 1200 })]], x_thunder: ['Thunder', [N1(1.6, 0.4, 0, { lp: 420, a: 0.05 }), N1(0.2, 0.2, 0, { lp: 2400 })]],
  x_growl: ['Growl', [T1('sawtooth', 95, 60, 0.7, 0.2, 0, { vib: 24, vd: 0.25, lp: 700 }), N1(0.6, 0.06, 0, { lp: 600 })]], x_roar: ['Roar', [T1('sawtooth', 160, 55, 1.1, 0.24, 0, { vib: 30, vd: 0.3, lp: 1000 }), N1(1, 0.14, 0, { lp: 1200 })]], x_bark: ['Bark', [T1('sawtooth', 520, 220, 0.09, 0.18, 0, { lp: 1800, rep: 2, gap: 0.2 })]], x_meow: ['Meow', [T1('sawtooth', 620, 480, 0.42, 0.1, 0, { a: 0.08, lp: 2200, vib: 6, vd: 0.05 })]], x_quack: ['Quack', [T1('square', 420, 300, 0.12, 0.12, 0, { lp: 1600, rep: 2, gap: 0.17 })]], x_bird: ['Bird call', [T1('sine', 2400, 3200, 0.09, 0.1, 0, { rep: 3, gap: 0.13, step: -1 })]],
  x_robot: ['Robot talk', [T1('square', 330, 330, 0.06, 0.08, 0, { rep: 5, gap: 0.08, step: 3 })]], x_magic: ['Magic sparkle', [T1('sine', 1200, 2400, 0.14, 0.09, 0, { rep: 6, gap: 0.06, step: 2 })]], x_potion: ['Bubbles', [T1('sine', 300, 700, 0.07, 0.12, 0, { rep: 5, gap: 0.09, step: 1.5 })]], x_slice: ['Slice', [N1(0.16, 0.18, 0, { hp: 3000, a: 0.02 })]], x_punch: ['Punch', [T1('sine', 180, 60, 0.12, 0.3), N1(0.05, 0.2, 0, { lp: 2000 })]], x_clank: ['Metal clank', [T1('square', 1250, 1230, 0.25, 0.06), T1('square', 1870, 1860, 0.2, 0.05), N1(0.04, 0.1, 0, { hp: 4000 })]],
  x_engine: ['Engine rev', [T1('sawtooth', 70, 190, 0.7, 0.16, 0, { vib: 40, vd: 0.12, lp: 900 })]], x_horn: ['Car horn', [T1('square', 392, 392, 0.4, 0.08), T1('square', 494, 494, 0.4, 0.08)]], x_whistle: ['Whistle', [T1('sine', 1900, 1900, 0.4, 0.14, 0, { vib: 22, vd: 0.05 })]], x_cheer: ['Crowd cheer', [N1(1.3, 0.16, 0, { a: 0.25, lp: 2600, hp: 500 }), T1('sawtooth', 420, 560, 0.9, 0.03, 0.1, { vib: 9, vd: 0.12, lp: 1800 })]], x_clap: ['Clap', [N1(0.03, 0.2, 0, { hp: 900 }), N1(0.12, 0.2, 0.03, { hp: 900, lp: 5000 })]], x_drum: ['Drum roll', [N1(0.05, 0.14, 0, { rep: 14, gap: 0.05, lp: 3200 })]],
  x_error: ['Wrong', [T1('sawtooth', 160, 150, 0.16, 0.14, 0, { rep: 2, gap: 0.2 })]], x_right: ['Right answer', [T1('triangle', 784, 784, 0.1, 0.18), T1('triangle', 1175, 1175, 0.22, 0.18, 0.1)]], x_secret: ['Secret found', [T1('square', 587, 587, 0.09, 0.08, 0, { rep: 6, gap: 0.09, step: 3 })]], x_cash: ['Cash register', [N1(0.04, 0.16, 0, { hp: 3000 }), T1('triangle', 2093, 2093, 0.3, 0.14, 0.08), T1('triangle', 2637, 2637, 0.35, 0.12, 0.12)]], x_wind: ['Gust', [N1(1.2, 0.2, 0, { a: 0.5, lp: 900 })]], x_ghost: ['Ghost', [T1('sine', 420, 300, 1.1, 0.14, 0, { a: 0.3, vib: 5, vd: 0.12 })]],
  x_drip: ['Water drip', [T1('sine', 900, 1700, 0.05, 0.16)]], x_fire: ['Whoosh of fire', [N1(0.7, 0.22, 0, { a: 0.12, lp: 1500 })]], x_ice: ['Ice crack', [N1(0.03, 0.2, 0, { hp: 2500 }), T1('triangle', 2600, 1500, 0.12, 0.1, 0.03), T1('triangle', 3300, 2100, 0.14, 0.08, 0.07)]], x_tada: ['Ta-da', [T1('square', 523, 523, 0.12, 0.08), T1('square', 523, 523, 0.5, 0.07, 0.16), T1('square', 659, 659, 0.5, 0.07, 0.16), T1('square', 784, 784, 0.5, 0.07, 0.16)]]
};
function playLayers(ac, dest, layers, o) {
  o = o || {}; const t0 = o.t == null ? ac.currentTime : o.t, rate = o.rate || 1, vol = o.vol == null ? 1 : o.vol; let end = t0;
  for (const l of layers.slice(0, 8)) {
    const reps = clamp(Math.round(l.rep || 1), 1, 24);
    for (let r = 0; r < reps; r++) {
      const t = t0 + (l.at || 0) + r * (l.gap || 0.1), d = clamp(l.d || 0.1, 0.01, 6), k = rate * Math.pow(2, r * (l.step || 0) / 12), g = ac.createGain(), v = clamp(l.v || 0, 0, 1) * vol, a = clamp(l.a || (l.w === 'noise' ? 0.001 : 0.01), 0.001, d * 0.9); end = Math.max(end, t + d);
      let src;
      if (l.w === 'noise') { const n = Math.max(1, Math.floor(ac.sampleRate * d)), b = ac.createBuffer(1, n, ac.sampleRate), q = b.getChannelData(0); let sd = n * 31 + 7; const rn = ac.startRendering ? () => (sd = (sd * 16807) % 2147483647) / 2147483647 : Math.random; for (let i = 0; i < n; i++) q[i] = (rn() * 2 - 1) * (1 - i / n); src = ac.createBufferSource(); src.buffer = b; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + a); }
      else { src = ac.createOscillator(); if (l.w === 'pulse' || l.w === 'organ') { const im = new Float32Array(16), re = new Float32Array(16); for (let i = 1; i < 16; i++) im[i] = l.w === 'pulse' ? 2 / (i * Math.PI) * Math.sin(Math.PI * i * 0.22) : [0, 1, 0.7, 0.5, 0.4, 0, 0.25][i] || 0; src.setPeriodicWave(ac.createPeriodicWave(re, im)); } else src.type = WAVES.some(q => q[0] === l.w) && l.w !== 'pluck' ? l.w : 'square';
        src.frequency.setValueAtTime(clamp(l.f0 * k, 20, 18000), t); if (l.f1 && l.f1 !== l.f0) src.frequency.exponentialRampToValueAtTime(clamp(l.f1 * k, 20, 18000), t + d);
        if (l.vib > 0 && l.vd > 0) { const o2 = ac.createOscillator(), g2 = ac.createGain(); o2.frequency.value = l.vib; g2.gain.value = l.f0 * k * l.vd; o2.connect(g2); g2.connect(src.frequency); o2.start(t); o2.stop(t + d + 0.03); }
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(Math.max(0.0001, v), t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + d); }
      let last = src; if (l.lp > 0) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = l.lp; last.connect(f); last = f; } if (l.hp > 0) { const f = ac.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = l.hp; last.connect(f); last = f; }
      last.connect(g); g.connect(dest); src.start(t); src.stop(t + d + 0.03);
    }
  }
  return end - t0;
}
const sfxLen = layers => layers.reduce((m, l) => Math.max(m, (l.at || 0) + (l.d || 0) + ((l.rep || 1) - 1) * (l.gap || 0.1)), 0.05);
function renderSfx(layers, rate) { rate = rate || 32000; const OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, ac = new OC(1, Math.ceil((sfxLen(layers) + 0.06) * rate), rate), g = ac.createGain(); g.gain.value = 1; g.connect(ac.destination); playLayers(ac, g, layers, { t: 0 }); return ac.startRendering().then(b => ({ rate: rate, chans: [b.getChannelData(0).slice()] })); }

/* ---------- ambience: eight seconds of samples that join up end to start ---------- */
const AMB = { none: 'None', wind: 'Wind', rain: 'Rain', storm: 'Rain and thunder', sea: 'Waves on a beach', river: 'Running water', birds: 'Birds', crickets: 'Night crickets', cave: 'Dripping cave', fire: 'Crackling fire', machine: 'Machine hum', space: 'Deep space', crowd: 'Crowd murmur', city: 'City traffic' };
function ambSamples(k, rate) {
  rate = rate || 22050; const L = 8, n = L * rate, x = Math.floor(rate * 0.7), d = new Float32Array(n + x); let s = 424243; const rnd = () => (s = (s * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const noise = (vol, f, mod, hp) => { let lp = 0, lq = 0, h = 0; const c = 1 - Math.exp(-TAU * f / rate), ch = hp ? 1 - Math.exp(-TAU * hp / rate) : 0; for (let i = 0; i < d.length; i++) { lp += ((rnd() * 2 - 1) - lp) * c; lq += (lp - lq) * c; let v = lq; if (hp) { h += (v - h) * ch; v -= h; } d[i] += v * vol * (mod ? mod(i / rate) : 1); } };
  const tone = (at, dur, f0, f1, vol, vib) => { let ph = 0; const a = Math.floor(at * rate), m = Math.floor(dur * rate); for (let i = 0; i < m && a + i < d.length; i++) { const u = i / m, f = f0 * Math.pow(f1 / f0, u) * (1 + (vib ? Math.sin(u * dur * TAU * vib) * 0.04 : 0)); ph += TAU * f / rate; d[a + i] += Math.sin(ph) * vol * Math.sin(Math.PI * Math.min(1, u * 1.02)); } };
  const click = (at, vol, len) => { const a = Math.floor(at * rate), m = Math.floor(len * rate); for (let i = 0; i < m && a + i < d.length; i++) d[a + i] += (rnd() * 2 - 1) * vol * Math.pow(1 - i / m, 3); };
  const w = (p, lo) => t => lo + (1 - lo) * (0.5 - 0.5 * Math.cos(TAU * t * p / L));
  if (k === 'wind') { noise(2.4, 420, w(1, 0.35)); noise(1.2, 900, w(2, 0.1)); } else if (k === 'rain' || k === 'storm') { noise(0.5, 6000, null, 900); for (let i = 0; i < 260; i++) click(rnd() * L, 0.05 + rnd() * 0.1, 0.006); if (k === 'storm') { noise(7, 90, t => Math.exp(-Math.pow((t - 2.4) / 0.9, 2))); noise(5, 120, t => Math.exp(-Math.pow((t - 5.9) / 0.6, 2))); } }
  else if (k === 'sea') { noise(1.1, 1300, w(1, 0.12)); noise(0.5, 3400, t => Math.pow(w(1, 0)(t), 3), 700); } else if (k === 'river') { noise(0.9, 1700, w(4, 0.8), 300); for (let i = 0; i < 70; i++) { const f = 400 + rnd() * 900; tone(rnd() * L, 0.05 + rnd() * 0.05, f, f * 1.7, 0.03); } }
  else if (k === 'birds') { noise(0.25, 700, w(1, 0.6)); for (let i = 0; i < 11; i++) { const at = rnd() * L, f = 2200 + rnd() * 1900; for (let q = 0; q < 2 + rnd() * 4; q++) tone(at + q * 0.13, 0.08, f * (1 + rnd() * 0.2), f * (0.8 + rnd() * 0.5), 0.09, 30); } }
  else if (k === 'crickets') { noise(0.2, 600, null); for (let b = 0; b < 16; b++) for (let q = 0; q < 3; q++) { tone(b * 0.5 + q * 0.06, 0.045, 4300, 4300, 0.08); if (b % 2) tone(b * 0.5 + 0.21 + q * 0.05, 0.04, 3700, 3700, 0.05); } }
  else if (k === 'cave') { noise(1, 130, w(1, 0.6)); for (let i = 0; i < 9; i++) { const at = rnd() * L, f = 700 + rnd() * 900; for (let q = 0; q < 4; q++) tone(at + q * 0.21, 0.07, f, f * 1.9, 0.16 / Math.pow(2, q)); } } else if (k === 'fire') { noise(1.6, 260, w(3, 0.6)); for (let i = 0; i < 130; i++) click(rnd() * L, 0.05 + rnd() * 0.3, 0.004 + rnd() * 0.01); }
  else if (k === 'machine') { for (const q of [[55, 0.14], [110, 0.09], [165, 0.05], [220, 0.03]]) for (let i = 0; i < d.length; i++) d[i] += Math.sin(TAU * q[0] * i / rate) * q[1] * (1 + 0.3 * Math.sin(TAU * 4 * i / rate)); noise(0.4, 900, null); for (let b = 0; b < 8; b++) click(b, 0.16, 0.05); }
  else if (k === 'space') { for (const q of [[55, 0.14, 1], [82.5, 0.09, 2], [110, 0.05, 3], [165, 0.03, 1]]) for (let i = 0; i < d.length; i++) d[i] += Math.sin(TAU * q[0] * i / rate) * q[1] * (0.6 + 0.4 * Math.sin(TAU * q[2] * i / rate / L)); noise(1, 160, w(1, 0.4)); }
  else if (k === 'crowd') { noise(1.3, 600, w(3, 0.7), 180); for (let i = 0; i < 60; i++) { const f = 140 + rnd() * 240; tone(rnd() * L, 0.12 + rnd() * 0.2, f, f * (0.8 + rnd() * 0.4), 0.035, 6); } } else if (k === 'city') { noise(2, 170, w(2, 0.5)); noise(0.3, 1200, w(1, 0.4), 200); tone(1.4, 0.35, 392, 392, 0.05); tone(1.4, 0.35, 494, 494, 0.05); tone(5.6, 0.2, 440, 440, 0.03); }
  const o = d.slice(0, n); for (let i = 0; i < x; i++) { const u = i / x; o[i] = d[i] * Math.sqrt(u) + d[n + i] * Math.sqrt(1 - u); } let pk = 0; for (const v of o) pk = Math.max(pk, Math.abs(v)); if (pk > 0) for (let i = 0; i < n; i++) o[i] *= 0.6 / pk; return { rate: rate, chans: [o] };
}

/* ---------- the built-in tunes, written as chords and patterns and turned into songs when first needed ---------- */
const TUNES = {
  title: { name: 'Curtain up', bpm: 116, lead: 'brass', bass: 'bass', pad: 'strings', every: 2, up: 0, drums: 2, mel: 5, chords: [[41, 65, 69, 72], [48, 64, 67, 72], [46, 65, 70, 74], [48, 64, 67, 76], [38, 65, 69, 74], [46, 65, 70, 74], [43, 67, 70, 74], [48, 67, 72, 76]] },
  bossfight: { name: 'Big trouble', bpm: 156, lead: 'dist', bass: 'pickbass', pad: 'choir', every: 2, up: -12, drums: 3, mel: 9, chords: [[28, 64, 67, 71], [28, 64, 67, 72], [31, 62, 67, 71], [30, 61, 66, 70]] },
  battle: { name: 'Crossed swords', bpm: 144, lead: 'strings', bass: 'pickbass', pad: 'brass', every: 1, up: 0, drums: 3, mel: 2, chords: [[33, 64, 69, 72], [29, 65, 69, 72], [31, 62, 67, 71], [28, 64, 68, 71]] },
  hurry: { name: 'Out of time', bpm: 176, lead: 'pulse', bass: 'chiptri', every: 1, up: 0, drums: 1, mel: 4, chords: [[40, 64, 67, 71], [41, 65, 69, 72], [40, 64, 68, 71], [38, 62, 65, 69]] },
  victory: { name: 'Victory lap', bpm: 138, lead: 'brass', bass: 'bass', pad: 'strings', every: 2, up: 0, drums: 2, mel: 7, chords: [[48, 64, 67, 72], [41, 65, 69, 72], [43, 67, 71, 74], [48, 67, 72, 76]] },
  lightsout: { name: 'Lights out', bpm: 70, lead: 'piano', bass: 'strings', every: 4, up: 0, mel: 3, chords: [[45, 60, 64, 69], [41, 60, 65, 69], [38, 62, 65, 69], [40, 59, 64, 68]] },
  shop: { name: 'Penny shop', bpm: 108, lead: 'accordion', bass: 'bass', pad: 'nylon', every: 2, up: 0, drums: 1, mel: 6, chords: [[43, 62, 67, 71], [40, 64, 67, 71], [45, 64, 69, 72], [38, 62, 66, 69]] },
  grove: { name: 'Hidden grove', bpm: 84, lead: 'flute', bass: 'nylon', pad: 'pad', every: 4, up: 12, mel: 8, chords: [[38, 57, 62, 66], [43, 59, 62, 67], [35, 59, 62, 66], [45, 57, 61, 64]] },
  frost: { name: 'Cold front', bpm: 96, lead: 'glock', bass: 'bass', pad: 'space', every: 2, up: 12, mel: 11, chords: [[40, 59, 64, 67], [36, 60, 64, 67], [43, 59, 62, 67], [38, 57, 62, 66]] },
  dunes: { name: 'Desert wind', bpm: 104, lead: 'sitar', bass: 'nylon', pad: 'strings', every: 2, up: 0, drums: 4, mel: 13, chords: [[40, 64, 68, 71], [41, 65, 69, 72], [40, 64, 68, 71], [38, 62, 65, 69]] },
  clock: { name: 'Clock tower', bpm: 120, lead: 'harpsi', bass: 'pizz', pad: 'bell', every: 1, up: 0, mel: 14, chords: [[45, 64, 69, 72], [40, 64, 68, 71], [41, 65, 69, 72], [40, 64, 68, 74]] },
  finale: { name: 'Final gate', bpm: 128, lead: 'choir', bass: 'synbass', pad: 'strings', every: 2, up: 0, drums: 3, mel: 15, chords: [[38, 62, 65, 69], [34, 62, 65, 70], [41, 60, 65, 69], [36, 60, 64, 67], [43, 62, 67, 70], [34, 62, 65, 70], [45, 61, 64, 69], [45, 61, 67, 69]] },
  street: { name: 'Side street', bpm: 92, lead: 'epiano', bass: 'bass', pad: 'organ', every: 2, up: 0, drums: 5, mel: 17, chords: [[41, 60, 64, 69], [40, 59, 62, 67], [38, 60, 65, 69], [43, 59, 65, 71]] },
  arcadia: { name: 'High score', bpm: 150, lead: 'chip', bass: 'chiptri', pad: 'pulse', every: 1, up: 12, drums: 6, mel: 18, chords: [[36, 64, 67, 72], [43, 62, 67, 71], [45, 64, 69, 72], [41, 65, 69, 72], [36, 64, 67, 72], [43, 62, 67, 74], [41, 65, 69, 76], [43, 67, 71, 74]] }
};
for (const k in TUNES) SONGS[k] = TUNES[k];
const tuneCache = {};
function builtinSong(id) {
  if (tuneCache[id]) return tuneCache[id];
  const S = SONGS[id]; if (!S || !S.bpm) return null;
  const st = PPQ / 4, bars = S.chords.length, L = [], B = [], D = [], Pd = [], Me = [], wide = S.mel != null, WS = { sine: 'soft', square: 'chip', triangle: 'chiptri', sawtooth: 'lead' };
  let seed = (S.mel || 1) * 7919; const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const total = wide ? bars * 2 : bars; let prev = 0;
  for (let b = 0; b < total; b++) {
    const ch = S.chords[b % bars], at = b * 16 * st;
    for (let s = 0; s < 16; s++) {
      const t = at + s * st;
      if (s % 8 === 0 || (S.bpm > 100 && s % 4 === 0)) B.push(t, Math.round(st * 3.4), ch[0] + (wide && s === 12 ? 7 : 0), 0.8);
      if (s % S.every === 0) { const i = Math.floor(s / S.every) % 4; L.push(t, Math.max(30, Math.round(st * S.every * 0.9)), ch[1 + (i === 3 ? 1 : i)] + S.up, wide ? 0.45 + (s % 4 === 0 ? 0.12 : 0) : 0.62); }
      const dr = S.drums || 0;
      if (dr === 1) { if (s % 8 === 0) D.push(t, 60, 36, 0.8); if (s % 8 === 4) D.push(t, 60, 38, 0.55); if (s % 2 === 1) D.push(t, 60, 42, 0.35); }
      else if (dr === 2) { if (s === 0 || s === 8 || s === 10) D.push(t, 60, 36, 0.85); if (s === 4 || s === 12) D.push(t, 60, 38, 0.75); if (s % 2 === 0) D.push(t, 60, 42, 0.4); if (b % 4 === 0 && s === 0) D.push(t, 60, 49, 0.6); if (b % 4 === 3 && s >= 12) D.push(t, 60, [50, 48, 45, 43][s - 12], 0.7); }
      else if (dr === 3) { if (s % 4 === 0 || s === 14) D.push(t, 60, 36, 0.9); if (s % 8 === 4) D.push(t, 60, 38, 0.85); D.push(t, 60, 42, s % 2 ? 0.25 : 0.45); if (b % 4 === 0 && s === 0) D.push(t, 60, 49, 0.7); }
      else if (dr === 4) { if (s === 0 || s === 6 || s === 10) D.push(t, 60, 64, 0.8); if (s === 3 || s === 12 || s === 14) D.push(t, 60, 63, 0.6); if (s % 2 === 0) D.push(t, 60, 54, 0.3); }
      else if (dr === 5) { if (s === 0 || s === 7 || s === 10) D.push(t, 60, 36, 0.85); if (s === 4 || s === 12) D.push(t, 60, 38, 0.65); if (s % 2 === 0) D.push(t, 60, s === 14 ? 46 : 42, 0.32); }
      else if (dr === 6) { if (s % 4 === 0) D.push(t, 60, 36, 0.8); if (s % 8 === 4) D.push(t, 60, 38, 0.7); if (s % 4 === 2) D.push(t, 60, 46, 0.35); }
    }
    if (wide) {
      for (let q = 1; q < 4; q++) Pd.push(at, 15 * st, ch[q] - (ch[q] > 66 ? 12 : 0), 0.4);
      if (b >= bars || bars > 4 || S.bpm < 100) { let s = 0; while (s < 16) { const l = [2, 2, 4, 4, 6, 3][Math.floor(rnd() * 6)], tones = [ch[1], ch[2], ch[3], ch[1] + 12, ch[3] + (rnd() < 0.3 ? 2 : 0)]; let m = tones[Math.floor(rnd() * tones.length)]; if (prev && Math.abs(m - prev) > 7) m = tones.slice().sort((x, y) => Math.abs(x - prev) - Math.abs(y - prev))[Math.floor(rnd() * 2)]; if (rnd() < 0.86) Me.push(at + s * st, Math.round(Math.min(l, 16 - s) * st * 0.92), m + (S.up > 0 ? S.up : 0), 0.72); prev = m; s += l; } }
    }
  }
  const bassV = S.bass === 'sine' ? 1 : S.bass === 'triangle' ? 0.9 : 0.42, leadV = S.lead === 'sine' ? 0.8 : 0.44;
  const chans = wide ? [{ name: 'Melody', syn: S.lead, vol: 0.85, pan: 0, n: Me }, { name: 'Pattern', syn: S.lead, vol: 0.4, pan: 0.25, n: L }, { name: 'Bass', syn: S.bass, vol: 0.85, n: B }] : [{ name: 'Lead', syn: WS[S.lead], p: S.lead === 'triangle' || S.lead === 'sine' ? {} : { gain: 0.5, echo: 0 }, vol: leadV * 1.5, n: L }, { name: 'Bass', syn: WS[S.bass], p: S.bass === 'square' || S.bass === 'sawtooth' ? { cut: 1200, echo: 0, det: 0 } : {}, vol: bassV * 1.3, n: B }];
  if (wide && S.pad) chans.push({ name: 'Chords', syn: S.pad, vol: 0.42, pan: -0.2, n: Pd }); if (D.length) chans.push({ name: 'Drums', syn: 'drums', p: id === 'arcadia' || !wide ? { kit: 'chip' } : id === 'bossfight' || id === 'battle' || id === 'finale' ? { kit: 'rock' } : {}, vol: wide ? 0.75 : 0.6, n: D });
  return (tuneCache[id] = normSong({ name: S.name, tempos: [[0, S.bpm]], end: total * 16 * st, chans: chans }));
}

/* ---------- what a game's sound is made of ---------- */
const EVENTS = [['title', 'Title screen', ''], ['boss', 'Boss fight', 'bossfight'], ['battle', 'Enemies close by', ''], ['star', 'Power star', ''], ['hurry', 'Last 15 seconds', 'hurry'], ['water', 'Under water', ''], ['low', 'Last heart', ''], ['fast', 'Speed boost', ''], ['done', 'Level finished', ''], ['won', 'Game won', 'victory'], ['over', 'Game over', 'lightsout']];
function normAudio(a) {
  a = a && typeof a === 'object' ? a : {};
  const out = { songs: {}, clips: {}, sfx: {}, events: {}, sounds: {}, musicVol: num(a.musicVol, 0.8, 0, 1.5), soundVol: num(a.soundVol, 1, 0, 1.5), fade: num(a.fade, 0.8, 0, 8), resume: a.resume !== false, steps: !!a.steps, stay: num(a.stay, 3, 0, 30) }, okId = k => /^[a-z0-9_]{1,24}$/i.test(k);
  if (a.songs && typeof a.songs === 'object') for (const k of Object.keys(a.songs).slice(0, 200)) if (okId(k)) { const s = normSong(a.songs[k]); s.id = k; out.songs[k] = s; }
  if (a.clips && typeof a.clips === 'object') for (const k of Object.keys(a.clips).slice(0, 200)) { const c = a.clips[k]; if (okId(k) && c) out.clips[k] = { id: k, name: String(c.name || 'Sound').slice(0, 60), src: typeof c.src === 'string' && AUD_SRC.test(c.src) ? c.src : '', dur: num(c.dur, 0, 0, 36000), vol: num(c.vol, 1, 0, 2) }; }
  if (a.sfx && typeof a.sfx === 'object') for (const k of Object.keys(a.sfx).slice(0, 300)) { const s = a.sfx[k]; if (okId(k) && s && Array.isArray(s.l)) out.sfx[k] = { id: k, name: String(s.name || 'Sound').slice(0, 40), vary: num(s.vary, 0, 0, 1), l: s.l.slice(0, 8).map(q => Object.assign({ w: 'square', f0: 440, f1: 440, d: 0.1, v: 0.1, at: 0 }, plain(q, 20))) }; }
  for (const k of ['events', 'sounds']) if (a[k] && typeof a[k] === 'object') for (const q of Object.keys(a[k]).slice(0, 80)) if (typeof a[k][q] === 'string') out[k][q.slice(0, 20)] = a[k][q].slice(0, 40);
  return out;
}
/* References: a built-in name, song:id, clip:id or sfx:id */
function sfxLayers(A, ref) { if (!ref || ref === 'none') return null; if (ref.indexOf('sfx:') === 0) { const s = A.sfx[ref.slice(4)]; return s ? [s.name, s.l, s.vary] : null; } return SFXD[ref] || SFXX[ref] || null; }
function audioRefs(p) {                               // everything a game can ask for, so exports carry only that
  const u = new Set(), A = p.audio, add = r => { if (r && r !== 'none') u.add(r); };
  for (const k in A.events) add(A.events[k]); for (const e of EVENTS) if (A.events[e[0]] == null) add(e[2]); for (const k in A.sounds) add(A.sounds[k]);
  for (const s of p.scenes) { add(s.music); if (s.mus) for (const k in s.mus) add(s.mus[k]); for (const o of s.objects) if (o.p) { add(o.p.snd); add(o.p.song); add(o.p.theme); } }
  return u;
}
function pruneAudio(p) { const u = audioRefs(p), A = p.audio; for (const k of Object.keys(A.songs)) if (!u.has('song:' + k)) delete A.songs[k]; for (const k of Object.keys(A.clips)) if (!u.has('clip:' + k)) delete A.clips[k]; for (const k of Object.keys(A.sfx)) if (!u.has('sfx:' + k)) delete A.sfx[k]; return p; }
function dataBytes(src) { const b = atob(src.slice(src.indexOf(',') + 1)), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }

function makeAudio(settings, projectIn) {
  let A = (projectIn && projectIn.audio) || normAudio(null), ac = null, out = null, mus = null, timer = 0, cur = null, fading = [], at = {}, hold = null, amb = null, spots = new Map(), log = [], lastAt = {};
  const buf = new Map(), urls = {};
  function ctx() {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
      try { ac = new AC(); out = ac.createGain(); out.gain.value = 0.5; const lim = ac.createDynamicsCompressor(); lim.threshold.value = -8; lim.ratio.value = 12; lim.attack.value = 0.003; lim.release.value = 0.15; out.connect(lim); lim.connect(ac.destination); mus = ac.createGain(); mus.gain.value = 0.44 * A.musicVol; mus.connect(out); } catch (e) { ac = null; return null; }
    }
    if (ac.state === 'suspended') { try { const p = ac.resume(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }
    return ac;
  }
  function awake() { return !navigator.userActivation || navigator.userActivation.hasBeenActive; }
  function note(kind, ref) { log.push([kind, ref]); if (log.length > 60) log.shift(); }
  /* imported files: decoded once for effects; music streams from an audio element, or is decoded if the page will not allow that */
  function clipBuffer(id) {
    if (!buf.has(id)) { const c = A.clips[id]; if (!c || !c.src || !ctx()) return Promise.resolve(null); const bytes = c.src.indexOf('data:') === 0 ? Promise.resolve(dataBytes(c.src).buffer) : fetch(c.src).then(r => r.arrayBuffer()); buf.set(id, bytes.then(b => ac.decodeAudioData(b)).catch(() => null)); }
    return buf.get(id);
  }
  function clipUrl(id) { const c = A.clips[id]; if (!c || !c.src) return ''; if (c.src.indexOf('data:') !== 0) return c.src; if (!urls[id]) urls[id] = URL.createObjectURL(new Blob([dataBytes(c.src)], { type: /^data:([^;,]+)/.exec(c.src)[1] })); return urls[id]; }
  function playClip(id, vol, pan) {
    const c = A.clips[id]; if (!c || !ctx()) return;
    clipBuffer(id).then(function (b) {
      if (!ac) return; const v = (vol == null ? 1 : vol) * c.vol * A.soundVol;
      if (b) { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; g.gain.value = v; s.connect(g); if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); g.connect(p); p.connect(out); } else g.connect(out); s.start(); }
      else if (c.src) { const el = new Audio(clipUrl(id)); el.volume = clamp(v * 0.5, 0, 1); const q = el.play(); if (q && q.catch) q.catch(function () {}); }
    });
  }
  function clipPlayer(id, o) {
    const c = A.clips[id], el = new Audio(); let v = 0, node = null, gain = null, b0 = 0, bufd = null, stopped = false, waiting = false;
    el.src = clipUrl(id); el.loop = o.loop !== false; el.preload = 'auto'; try { el.currentTime = o.from || 0; } catch (e) {}
    const lvl = () => clamp(v * c.vol * A.musicVol * 0.5, 0, 1);
    const fallback = function () { if (node || stopped) return; clipBuffer(id).then(function (b) { if (!b || stopped || !ac || node) return; bufd = b; node = ac.createBufferSource(); gain = ac.createGain(); node.buffer = b; node.loop = o.loop !== false; gain.gain.value = v * c.vol; node.connect(gain); gain.connect(mus); b0 = ac.currentTime - (o.from || 0); node.start(0, (o.from || 0) % b.duration); if (o.loop === false && o.onEnd) node.onended = o.onEnd; }); };
    el.addEventListener('error', fallback); if (o.loop === false && o.onEnd) el.addEventListener('ended', o.onEnd);
    const start = function () { waiting = false; el.volume = lvl(); const q = el.play(); if (q && q.catch) q.catch(function (e) { if (e && e.name === 'NotAllowedError') waiting = true; else if (!stopped) fallback(); }); }; start();
    return { ref: o.ref, kind: 'clip', pump: function () { if (waiting && navigator.userActivation && navigator.userActivation.hasBeenActive) start(); }, setVol: function (x) { v = x; if (gain) gain.gain.value = v * c.vol; else el.volume = lvl(); }, pos: () => node ? (ac.currentTime - b0) % bufd.duration : el.currentTime || 0, playing: () => node ? true : !el.paused, wake: function () { if (waiting) start(); },
      kill: function () { stopped = true; try { el.pause(); el.removeAttribute('src'); el.load(); } catch (e) {} if (node) { try { node.stop(); } catch (e) {} gain.disconnect(); } } };
  }
  function songOf(ref) { if (!ref || ref === 'none') return null; if (ref.indexOf('song:') === 0) return A.songs[ref.slice(5)] || null; return builtinSong(ref); }
  function open(ref, o) {
    if (ref.indexOf('clip:') === 0) return A.clips[ref.slice(5)] && A.clips[ref.slice(5)].src ? clipPlayer(ref.slice(5), Object.assign({ ref: ref }, o)) : null;
    const s = songOf(ref); if (!s) return null; const p = songPlayer(ac, mus, s, Object.assign({ ref: ref, vol: 0.0001 }, o)); return { ref: ref, kind: 'song', p: p, pump: p.pump, pos: p.pos, playing: () => !p.isDone(), setVol: x => { p.gain.value = Math.max(0.0001, x); }, kill: p.kill, wake: function () {} };
  }
  function tick() {
    if (!ac) return; const now = ac.state === 'running' || !cur || cur.kind === 'clip' ? performance.now() : performance.now();
    if (cur) { if (cur.lv < 1) { cur.lv = Math.min(1, cur.t1 <= 0 ? 1 : (now - cur.t0) / cur.t1); cur.pl.setVol(cur.lv); } cur.pl.pump(); }
    for (let i = fading.length - 1; i >= 0; i--) { const f = fading[i], k = f.t1 <= 0 ? 1 : (now - f.t0) / f.t1; if (k >= 1) { f.pl.kill(); fading.splice(i, 1); } else { f.pl.setVol(f.lv * (1 - k)); f.pl.pump(); } }
    if (!cur && !fading.length && timer) { clearInterval(timer); timer = 0; }
  }
  function drop(sec) { if (!cur) return; at[cur.pl.ref] = cur.pl.pos(); fading.push({ pl: cur.pl, lv: cur.lv, t0: performance.now(), t1: (sec || 0) * 1000 }); cur = null; if (!(sec > 0)) tick(); }
  /* music(ref) crossfades to another piece. With resume it picks up where that piece last stopped. */
  function music(ref, o) {
    o = o || {}; ref = ref || 'none';
    if (!settings.music) { hold = ref; stopMusic(0); hold = ref; return; } hold = null;
    if (cur ? cur.pl.ref === ref && !o.restart : ref === 'none') return; const sec = o.fade == null ? A.fade : o.fade;
    if (!ac && !awake()) { hold = ref; return; }       // browsers allow sound only after a click or key: start then
    drop(cur ? sec : 0); note('music', ref); if (ref === 'none') return; if (!ctx()) return;
    let pl = null; try { pl = open(ref, { loop: o.loop, from: o.from != null ? o.from : A.resume && !o.restart ? at[ref] || 0 : 0, onEnd: function () { if (cur && cur.pl === pl) { cur = null; pl.kill(); if (o.onEnd) o.onEnd(); } } }); } catch (e) { pl = null; }
    if (!pl) return; cur = { pl: pl, lv: 0, t0: performance.now(), t1: (fading.length ? sec : Math.min(sec, 0.15)) * 1000 }; if (!timer) timer = setInterval(tick, 70); tick();
  }
  function stopMusic(sec) { hold = null; drop(sec == null ? 0.25 : sec); if (cur == null && !fading.length && timer) { clearInterval(timer); timer = 0; } }
  function playRef(ref, o) {                          // any sound by reference
    o = o || {}; if (!settings.sound || !ref || ref === 'none') return; note('sfx', ref); if (!ac && !awake()) return;
    if (ref.indexOf('clip:') === 0) return playClip(ref.slice(5), o.vol, o.pan);
    const d = sfxLayers(A, ref); if (!d || !ctx()) return; const k = performance.now(); if (lastAt[ref] && k - lastAt[ref] < 24) return; lastAt[ref] = k;
    let dest = out; if (o.pan && ac.createStereoPanner) { dest = ac.createStereoPanner(); dest.pan.value = clamp(o.pan, -1, 1); dest.connect(out); }
    try { playLayers(ac, dest, d[1], { vol: (o.vol == null ? 1 : o.vol) * A.soundVol, rate: 1 + (Math.random() - 0.5) * (d[2] || 0) }); } catch (e) {}
  }
  function sfx(n, own) { playRef(own || (A.sounds[n] != null && A.sounds[n] !== '' ? A.sounds[n] : n)); }
  function loopNode(ref) {                            // ambience and looping spots
    const g = ac.createGain(); g.gain.value = 0; let pan = null; if (ac.createStereoPanner) { pan = ac.createStereoPanner(); g.connect(pan); pan.connect(out); } else g.connect(out);
    const h = { ref: ref, g: g, pan: pan, src: null, dead: false }, start = b => { if (!b || h.dead) return; h.src = ac.createBufferSource(); h.src.buffer = b; h.src.loop = true; h.src.connect(g); h.src.start(0, Math.random() * b.duration); };
    if (AMB[ref]) { const key = 'amb:' + ref; if (!buf.has(key)) { const s = ambSamples(ref), b = ac.createBuffer(1, s.chans[0].length, s.rate); b.copyToChannel(s.chans[0], 0); buf.set(key, b); } start(buf.get(key)); } else if (ref.indexOf('clip:') === 0) clipBuffer(ref.slice(5)).then(start);
    h.kill = function (sec) { h.dead = true; const t = ac ? ac.currentTime : 0; try { g.gain.setTargetAtTime(0, t, (sec || 0.4) / 3); if (h.src) h.src.stop(t + (sec || 0.4) + 0.2); } catch (e) {} setTimeout(function () { try { g.disconnect(); if (pan) pan.disconnect(); } catch (e) {} }, (sec || 0.4) * 1000 + 400); };
    return h;
  }
  function ambience(ref, vol) {
    if (ref === 'none' || !settings.sound) ref = ''; if (amb && amb.ref !== ref) { amb.kill(1); amb = null; } if (!ref || (!ac && !awake())) return; if (!ctx()) return;
    if (!amb) { amb = loopNode(ref); note('amb', ref); } amb.g.gain.setTargetAtTime((vol == null ? 0.5 : vol) * A.soundVol, ac.currentTime, 0.4);
  }
  function spot(key, ref, vol, pan) { let h = spots.get(key); if (!settings.sound || !ref || !(vol > 0.004)) { if (h) { h.kill(0.3); spots.delete(key); } return; } if ((!ac && !awake()) || !ctx()) return; if (!h || h.ref !== ref) { if (h) h.kill(0.2); h = loopNode(ref); spots.set(key, h); note('spot', ref); } h.g.gain.setTargetAtTime(vol * A.soundVol, ac.currentTime, 0.08); if (h.pan) h.pan.pan.setTargetAtTime(clamp(pan || 0, -1, 1), ac.currentTime, 0.08); }
  function quiet() { ambience(''); for (const k of Array.from(spots.keys())) spot(k, ''); }
  function level() { if (mus) mus.gain.value = 0.44 * A.musicVol; if (cur && cur.pl.kind === 'clip') cur.pl.setVol(cur.lv); }
  return { mute: function (off) { if (ctx()) out.gain.value = off ? 0 : 0.5; }, tap: function () { if (!ctx()) return null; const d = ac.createMediaStreamDestination(); out.connect(d); return { stream: d.stream, stop: function () { try { out.disconnect(d); } catch (e) {} } }; },
    sfx: sfx, play: playRef, music: music, stopMusic: stopMusic, ambience: ambience, spot: spot, quiet: quiet, setProject: function (p) { A = p.audio; for (const k in urls) { URL.revokeObjectURL(urls[k]); delete urls[k]; } for (const k of Array.from(buf.keys())) if (k.indexOf('amb:') !== 0) buf.delete(k); level(); }, level: level, forget: () => { at = {}; },
    wake: function () { ctx(); if (cur) cur.pl.wake(); else if (hold && settings.music) { const h = hold; hold = null; music(h); } return ac; }, held: () => hold, current: () => cur ? cur.pl : null, state: () => ({ ref: cur ? cur.pl.ref : null, kind: cur ? cur.pl.kind : null, playing: !!cur && cur.pl.playing(), pos: cur ? cur.pl.pos() : 0, vol: cur ? cur.lv : 0, fading: fading.map(f => f.pl.ref), amb: amb ? amb.ref : '', spots: Array.from(spots.values()).map(h => h.ref), ctx: ac ? ac.state : 'none', log: log.slice() }),
    ctx: ctx, bus: () => { ctx(); return mus; }, main: () => { ctx(); return out; }, clipBuffer: clipBuffer,
    close: function () { drop(0); for (const f of fading) f.pl.kill(); fading = []; quiet(); if (timer) clearInterval(timer); timer = 0; for (const k in urls) URL.revokeObjectURL(urls[k]); const x = ac; ac = null; try { if (x) x.close(); } catch (e) {} } };
}
