/* ---------- the test player: plays a side-view level by itself, to show that it can be finished ---------- */
/* Produced by Jack Orville Rose Jr. */
/* Where to stand, one after the other, for a level that was not made in parts: the easiest chain of jumps from jumpCheck. */
function wayOf(sc) {
  JUMPWAY = null; jumpCheck(sc); const J = JUMPWAY; if (!J) return null; const out = [], goal = J.goal, L = J.list; let px = J.hero.x;
  L.forEach(function (q, i) {
    const o = q.o, nx = i + 1 < L.length ? L[i + 1] : null, m = o.m && o.m.type !== 'none', x0 = o.x - o.w / 2, x1 = o.x + o.w / 2, y = o.y - o.h / 2, inn = Math.min(60, o.w / 3);
    if (m) { out.push({ x: o.x, y: y, o: o.id, ride: 1 }); px = o.x; return; }
    const a = clamp(px, x0 + inn, x1 - inn); out.push({ x: a, y: y, spring: o.role === 'spring' ? 1 : 0, o: o.role === 'spring' ? o.id : undefined }); px = a; if (nx) { const t = nx.o.x < o.x - 1 ? Math.max(x0 + inn, Math.min(x1 - inn, nx.o.x + nx.o.w / 2)) : Math.min(x1 - inn, Math.max(x0 + inn, nx.o.x - nx.o.w / 2)); if (Math.abs(t - a) > 90) { out.push({ x: t, y: y }); px = t; } }
  });
  out.push({ x: goal.x, y: goal.y + goal.h / 2, goal: 1 }); return out;
}
let JUMPWAY = null;
/* Plays the level out of sight, faster than real time. Resolves to what happened. */
function testPlay(sc, opts) {
  opts = opts || {}; const way = opts.way || wayOf(sc), P = G.normProject(Object.assign({}, project, { lives: 9, scenes: [JSON.parse(JSON.stringify(sc))] })), S1 = P.scenes[0];
  const hero = S1.objects.find(o => o.role === 'player'), res = { won: false, time: 0, hits: 0, falls: 0, trail: [], at: [], part: 0, stuck: null, tries: 1 };
  if (!hero || !way || !way.length || S1.gravity === false) return Promise.resolve(Object.assign(res, { none: true }));
  hero.p = Object.assign({}, hero.p, { hp: 9 }); S1.timeLimit = 0;
  const host = h('div', { style: 'position:fixed;left:-9999px;top:0;width:320px;height:180px;visibility:hidden', 'aria-hidden': 'true' }); document.body.appendChild(host);
  const g = G.createGame(host, P, { startScene: 0, quiet: true, manual: true, god: false, quality: '720' }); g.start();
  const objs = {}; for (const o of S1.objects) objs[o.id] = o; const Rn = rngOf(opts.seed || 5), R9 = jumpReach(S1, hero), spd = +((hero.p || {}).speed) || 840, G0 = 2 * R9.H / (0.36 * 0.36), V0 = 2 * R9.H / 0.36, DT = 1 / 60;
  let t = 0, wi = 0, hold = 0, aim = null, lastX = null, lastY = 0, prog = 0, progT = 0, jit = 1, wait = 0, hitsWas = 0, step = null, air = 0, best = 0, done = false, prev = null, lives = 99, offT = 0, offW = -1, replans = 0; const hist = {}, MAXT = opts.max || 60 + way.length * 7, tried = {};
  const fly = dy => { if (dy > R9.top) return -1; return 0.36 + Math.sqrt(Math.max(0, 2 * (R9.H - dy) / (G0 * 1.6))); };
  const tick = function () {
    const d = g.debug(); if (d.state !== 'play') { if (d.state === 'won' || d.state === 'done' || d.state === 'next' || d.state === 'title') done = 'won'; else if (d.state === 'over') done = 'over'; else done = d.state; return; }
    if (d.ending > 0) { res.won = true; done = 'won'; return; }
    const E = g.debug(true).ents, me = E.find(e => e.role === 'player'); if (!me) { done = 'lost'; return; } const feet = d.y + me.hoy + me.hh, head = feet - me.hh * 2, keys = []; let W = way[wi];
    /* things that move: remember where they were, a whole turn is enough to know what comes next */
    for (const e of E) { const o = objs[e.id]; if (!o || !o.m || o.m.type === 'none' || !o.m.period || e.role !== 'hazard') continue; (hist[e.id] = hist[e.id] || { p: Math.max(0.2, +o.m.period), l: [] }).l.push([e.x, e.y]); }
    const later = (e, s) => { const q = hist[e.id]; if (!q) return [e.x, e.y]; const n = q.l.length - 1 + Math.round(s / DT) - Math.round(q.p / DT); return n < 0 ? null : q.l[Math.min(n, q.l.length - 1)]; };
    /* sent back to a checkpoint? find the place again */
    if (d.hits > hitsWas) { res.hits += d.hits - hitsWas; hitsWas = d.hits; res.at.push([Math.round(d.x), Math.round(feet), 'hit']); jit = 0.75 + Rn() * 0.6; wait = Rn() * 0.5; }
    if (lastX != null && Math.hypot(d.x - lastX, d.y - lastY) > 420 && !(step && step.tele)) {
      const fell = lastY > d.y + 200 || d.x < lastX - 200; if (fell) { res.falls++; offT = t - 9; offW = -1; res.at.push([Math.round(lastX), Math.round(Math.min(lastY, S1.h - 60)), 'fall']); let b = 0, bd = 1e9; for (let i = 0; i <= Math.min(way.length - 1, wi); i++) { const q = Math.hypot(way[i].x - d.x, way[i].y - feet); if (q < bd) { bd = q; b = i; } } wi = b; step = null; aim = null; jit = 0.7 + Rn() * 0.7; wait = Rn() * 0.9; W = way[wi]; }
    }
    lastX = d.x; lastY = d.y; if (Math.round(t * 60) % 6 === 0) res.trail.push([Math.round(d.x), Math.round(feet)]);
    if (d.x > best + 60) { best = d.x; progT = t; } if (wi > prog) { prog = wi; progT = t; }
    const ground = E.filter(e => e.alive && !e.ghosted && (e.role === 'solid' || e.role === 'platform' || e.role === 'crumble' || e.role === 'breakable' || e.role === 'crate' || e.role === 'hill' || e.role === 'door' || e.role === 'gate'));
    const supp = (x, y0, y1) => ground.some(e => x > e.x - e.hw && x < e.x + e.hw && e.y - e.hh >= y0 && e.y - e.hh <= y1);
    /* a part with its own way of playing it */
    if (W.steps) {
      if (!step) step = { i: 0, t0: 0, x0: d.x }; const st = W.steps[step.i];
      if (!st) { step = null; wi++; return; }
      if (!step.t0) { step.t0 = t + 1e-6; if (st[0].indexOf('!') >= 0) g.press('jump'); if (st[0].indexOf('x') >= 0) g.press('dash'); }
      const el = t - step.t0, ox = W.ox, oy = W.oy; let ok = false;
      if (!st.f) { try { st.f = new Function('x', 'y', 'g', 'd', 'el', 'E', 'return (' + st[1] + ')'); } catch (e) { st.f = () => true; } }
      const E2 = /E\./.test(st[1]) ? E.map(e => Object.assign({}, e, { x: e.x - ox, y: e.y - oy })) : E; try { ok = !!st.f((d.x - ox) / T, (d.y - oy) / T, d.grounded, Object.assign({}, d, { x: d.x - ox, y: d.y - oy }), el, E2); } catch (e) { ok = true; }
      if (ok || el > (st[2] || 8)) { if (!ok && step.i < W.steps.length - 1) { tried[wi] = (tried[wi] || 0) + 1; } step.i++; step.t0 = 0; return; }
      const M = { R: 'ArrowRight', L: 'ArrowLeft', U: 'ArrowUp', D: 'ArrowDown', J: 'Space' }; for (const ch of st[0]) if (M[ch]) keys.push(M[ch]); if (st[0].indexOf('j') >= 0 && Math.round(el * 60) % 16 === 0) g.press('jump'); if (st[0].indexOf('f') >= 0 && Math.round(el * 60) % 12 === 0) g.press('fire');
      step.tele = true; g.advance(DT, keys, true); t += DT; return;
    }
    /* where to */
    const live = W.o ? E.find(e => e.id === W.o) : null; let tx = live ? live.x : W.x, ty = live ? live.y - live.hh : W.y; if (live && !W.ride && W.x) tx = live.x;
    const on = live && d.grounded && Math.abs(live.y - live.hh - feet) < 24 && Math.abs(d.x - live.x) < live.hw + me.hw * 0.6, here = W.ride ? on : d.grounded && Math.abs(feet - ty) < 40 && Math.abs(d.x - tx) < (live ? Math.max(40, live.hw - 20) : W.fine ? 20 : 50);
    if (W.goal ? false : W.spring ? d.vy < -1500 || (feet < ty - 220) : here) { wi++; aim = null; wait = 0; return; }
    /* a later mark is already under the feet: the hero got ahead */
    if (d.grounded) for (let k = Math.min(way.length - 1, wi + 3); k > wi; k--) { const q = way[k]; if (q.steps || q.spring || q.o || q.goal || way.slice(wi, k).some(z => z.steps)) continue; if (Math.abs(q.y - feet) < 30 && d.x > q.x - 20 && d.x < q.x + 160) { wi = k; aim = null; return; } }
    const key9 = W.y && !W.goal && E.find(e => e.alive && e.role === 'door'); void key9;
    const nx9 = way[wi + 1]; if (!d.grounded && nx9 && !nx9.steps && d.vy < -V0 * 1.12 && nx9.y < W.y - 60) { wi++; aim = null; return; }      // thrown up by a spring: on to the place above
    let dx = tx - d.x, dir = dx > 14 ? 1 : dx < -14 ? -1 : 0; if (d.grounded && !W.goal && feet - ty > R9.top * 1.02) { const sp9 = E.filter(e => e.role === 'spring' && Math.abs(e.y + e.hh - feet) < 70 && Math.abs(e.x - d.x) < 9 * T).sort((a, b) => Math.abs(a.x - d.x) - Math.abs(b.x - d.x))[0]; if (sp9) { dx = sp9.x - d.x; dir = Math.sign(dx) || 1; tx = sp9.x; ty = feet; } }
    if (!d.grounded) {
      air += DT; let go = dir; if (aim != null) { const q = aim - d.x; go = q > 22 ? 1 : q < -22 ? -1 : 0; }
      if (W.ride || W.o) { const vx = live && prev && prev[W.o] != null ? (live.x - prev[W.o]) / DT : 0, left = Math.max(0.05, (d.vy + Math.sqrt(Math.max(0, d.vy * d.vy + 2 * G0 * 1.6 * Math.max(0, ty - feet)))) / (G0 * 1.6)), q = (live ? live.x : tx) + vx * Math.min(left, 0.4) - d.x; go = q > 26 ? 1 : q < -26 ? -1 : 0; }
      if (go) keys.push(go > 0 ? 'ArrowRight' : 'ArrowLeft'); if (hold > 0) { keys.push('Space'); hold -= DT; }
    } else {
      air = 0; const leap = function (to, short) { if (W.fine != null && feet - ty < 30 && Math.abs(dx) < 3.05 * T + Math.max(0, ty - feet) * 0.5 && ground.some(e => e.role === 'platform' && e.y - e.hh < feet - 60 && e.y - e.hh > feet - R9.H - 20 && e.x + e.hw > Math.min(d.x, tx) && e.x - e.hw < Math.max(d.x, tx))) short = true; g.press('jump'); hold = short ? (Math.abs(dx) > 2.4 * T ? 0.15 : 0.1) : 0.5; aim = to; };      // a low hop under a step: a full jump would land on it
      let go = dir, act = false; const riding = ground.find(e => e.moving && Math.abs(e.y - e.hh - feet) < 24 && Math.abs(d.x - e.x) < e.hw + me.hw), zone = live ? live.hw - 46 : 60;
      if (wait > 0 && !riding) { wait -= DT; go = 0; act = true; }
      if (!act && dir) {
        /* trouble ahead */
        let D = null, dd = 1e9;
        for (const e of E) {
          if (!e.alive || (e.role !== 'hazard' && e.role !== 'enemy')) continue; const o = objs[e.id], P9 = (o && o.p) || {}, near = dir > 0 ? e.x - e.hw - (d.x + me.hw) : d.x - me.hw - (e.x + e.hw); if (near > 520 || (dir > 0 ? e.x + e.hw < d.x - me.hw : e.x - e.hw > d.x + me.hw)) continue;
          if (hist[e.id]) { if (near > 260) continue; const run = (Math.max(0, near) + e.hw * 2 + me.hw * 2 + 30) / spd; let bad = false; for (let s = Math.max(0, near / spd - 0.1); s <= run + 0.12; s += 0.05) { const q = later(e, s); if (!q || (q[1] + e.hoy + e.hh > head - 24 && q[1] + e.hoy - e.hh < feet)) { bad = true; break; } } if (bad && near < 150 * jit) { if (near > 20) { go = 0; act = true; } else if (near > -20) { go = -dir; act = true; } } continue; }
          const top = e.y + e.hoy - e.hh, bot = e.y + e.hoy + e.hh; if (e.timed) { const a = +P9.on, b = +P9.off, ph = d.time % (a + b), need = (Math.max(0, near) + e.hw * 2 + me.hw * 2 + 20) / spd + 0.1; if (near < 190 && near > -me.hw && bot > head && top < feet + 20 && !(ph >= a && a + b - ph > need)) { if (near > 30) { go = 0; act = true; } } continue; }
          if (P9.drop && e.y < feet - 260) continue; if (bot < head - (e.role === 'enemy' ? 30 : 0) || top > feet + 10) continue; if (e.role === 'enemy' && (e.nap || e.ghosted)) continue;
          if (near < dd) { dd = near; D = e; }
        }
        if (!act && D) {
          const foe = D.role === 'enemy', close = (foe ? 250 : 60 + Math.min(120, D.hw)) * jit; if (dd < close) { const far = dir > 0 ? D.x + D.hw + 90 + me.hw : D.x - D.hw - 90 - me.hw, reach = spd * fly(0); leap(foe && D.hh < 130 && Rn() < 0.7 ? D.x + dir * 30 : d.x + dir * Math.min(reach, Math.abs(far - d.x) + 20), false); act = true; }
        }
      }
      if (!act) {
        const up = feet - ty, rng = fly(up) * spd, edge = Math.max(0, Math.abs(tx - d.x) - (live ? zone : 0)), walk = Math.abs(up) < 30 && (() => { const n = Math.ceil(Math.abs(dx) / 60); for (let i = 1; i <= Math.min(n, 9); i++) if (!supp(d.x + dir * i * 60, feet - 20, feet + 40)) return false; return true; })();
        const wall = ground.some(e => e.role !== 'platform' && (dir > 0 ? e.x - e.hw < d.x + me.hw + 70 && e.x + e.hw > d.x + me.hw : e.x + e.hw > d.x - me.hw - 70 && e.x - e.hw < d.x - me.hw) && e.y - e.hh < feet - 14 && e.y + e.hh > head + 10);
        const lip = !supp(d.x + dir * (me.hw + 24), feet - 20, feet + 60), lower = up < -30;
        if (W.goal) { if (wall) leap(null); else if (lip) leap(null); }
        else if (W.ride && !on) { const v = live && prev && prev[W.o] != null ? (live.x - prev[W.o]) / DT : 0, gap = Math.abs(live.x - d.x) - live.hw; if (gap < 200 && (Math.abs(v) < 200 || v * dir < 0) || gap < 40) leap(live.x); else if (lip) go = 0; }
        else if (riding && !walk) { const gap = Math.max(0, Math.abs(tx - d.x) - (live ? Math.max(0, zone - 20) : 30)), v = prev && prev[riding.id] != null ? (riding.x - prev[riding.id]) / DT : 0, side = objs[riding.id] && objs[riding.id].m && Math.abs(objs[riding.id].m.dx || 0) > 60, k = Math.min(1, jit + 0.1), rng2 = fly(Math.max(-600, up)) * spd; const lowNow = up > R9.H * 0.84;
          go = side ? (Math.abs(riding.x - d.x) > 50 ? Math.sign(riding.x - d.x) : 0) : lip ? 0 : dir; if (!lowNow && rng2 > 0 && (gap < rng2 * 0.72 * k || (!side && lip) || (gap < rng2 * 0.9 && v * dir <= 0))) leap(tx); }
        else if (W.o && !W.spring && !lower && !walk) { const fastV = live && live.moving, close = edge < rng * 0.78; if (close && (!fastV || (live.y - live.hh > feet - R9.H * 0.86)) && (lip || up > 60 && Math.abs(dx) < rng * 0.8)) leap(tx); else if (lip) { if (close || !fastV) { if (!fastV) leap(tx); else go = 0; } else go = 0; } }
        else if (up > 30) { if (wall || lip || Math.abs(dx) < Math.min(rng * 0.7, 330)) leap(tx); }
        else if (lower) { if (lip && (!supp(d.x + dir * 150, feet, feet + 2400) || W.fine != null && Math.abs(dx) - 90 > spd * Math.sqrt(-2 * up / (G0 * 1.6)))) leap(tx); else if (lip) aim = tx; }
        else if (!walk && lip) leap(Math.abs(tx - d.x) < rng * 0.95 ? tx : null);
        else if (wall) leap(tx);
      }
      if (go) keys.push(go > 0 ? 'ArrowRight' : 'ArrowLeft'); if (hold > 0) { keys.push('Space'); hold -= DT; }
    }
    prev = {}; for (const e of E) if (e.moving) prev[e.id] = e.x;
    g.advance(DT, keys, true); t += DT;
    if (opts.replan && d.grounded && (t - progT > 3.5 || wi !== offW && Math.abs(feet - W.y) > 260 && Math.abs(d.x - W.x) > 330 && t - offT > 0.8)) { offT = t; offW = wi; const N = opts.replan(d.x, feet); if (N && replans++ < 24) { if (t - progT > 3.5) { jit = 0.7 + Rn() * 0.7; wait = Rn() * 0.6; } progT = t; way.length = 0; way.push(...N); wi = 0; prog = 0; aim = null; } }
    if (t - progT > 9) { progT = t; jit = 0.6 + Rn() * 0.9; wait = Rn(); step = null; res.tries++; if (res.tries > (opts.tries || 7)) { done = 'stuck'; } else if (way[wi - 1]) { let b = wi, bd = 1e9; for (let i = Math.max(0, wi - 6); i <= wi; i++) { const q = Math.hypot(way[i].x - d.x, (way[i].y - feet) * 2); if (q < bd && !way[i].o) { bd = q; b = i; } } wi = b; } }
    res.part = W.part == null ? res.part : W.part;
  };
  return new Promise(function (ok) {
    const end = function () { const d = g.debug(); res.won = res.won || done === 'won'; res.time = t; res.why = done || 'time'; if (!res.won) res.stuck = { x: d.x || lastX, y: d.y || lastY, part: res.part, wi: wi }; res.coins = d.coins; try { g.destroy(); } catch (e) {} host.remove(); ok(res); };
    const run = function () {
      const t0 = performance.now(); try { while (!done && t < MAXT && performance.now() - t0 < (opts.slice || 24)) tick(); } catch (e) { done = 'error'; res.err = String(e && e.stack || e).slice(0, 400); }
      if (done || t >= MAXT || (opts.stop && opts.stop())) { end(); return; } if (opts.on) opts.on(clamp((lastX || 0) / S1.w, 0, 1), t); setTimeout(run, 0);
    }; run();
  });
}
