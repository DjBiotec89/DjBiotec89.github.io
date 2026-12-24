// WildNutz – bosses of worlds 2 to 12. They share one frame (intro, three phases with a health floor, defeat) and a library of attacks (ATK).
// A boss is data: three phases with a list of attacks [name, options], its own signature move, what it sheds, what the sky does.
// Rules: every attack is announced (trembling, lit lanes, marks, arrows), there is always a gap, all bullets are pink.
(function () {
  'use strict';
  const MODS = window.FLITZ_MODS || (window.FLITZ_MODS = []);
  MODS.push(function (G) {
    const Z = G.Z, GY = G.GROUND_Y, clamp = G.clamp, SND = G.SND, YM = G.YM, R = G.rand, TIRE = 45;
    const flat = (n, o) => { const s = G.Spr.get(n, o); s.mesh.visible = false; return s; }, home = () => G.VW - 76, mid = e => e.y + e.h / 2, cx = e => e.x + e.w / 2;
    const to = (e, x, y, k, dt) => { e.x += (x - e.x) * Math.min(1, dt * k); e.y += (y - e.y) * Math.min(1, dt * k); };
    const chase = (e, sp, dt) => { const d = clamp(G.pcy() - e.h / 2, YM(30), GY - e.h - 4) - e.y; e.y += clamp(d * 3, -sp * Z, sp * Z) * dt; };

    // ================================================================ attacks: go(e, q, o) once, upd(e, q, o, dt) until it returns true. q.t is the time inside the attack.
    const ATK = {
      // aimed fan, n bullets, repeated
      fan: { upd(e, q, o, dt) { q.hot = q.t < 0.4; const k = Math.floor((q.t - 0.4) / (o.every || 0.5)); if (q.t > 0.4 && k >= q.k && q.k < (o.rep || 1)) { q.k++; e.pop = 0.18; G.fan(o.f || 'spike', e.x - 2, mid(e), (o.sp || 108) * q.bs, (o.n || 3) + (q.k & 1 ? 0 : o.alt || 0), o.w || 0.6); SND.sfx('throw'); } return q.k >= (o.rep || 1) && q.t > 0.5 + (o.rep || 1) * (o.every || 0.5); } },
      // arcs that fall down in a row in front of the boss
      lob: { upd(e, q, o, dt) { q.hot = q.t < 0.4; if (q.t > 0.4 && !q.k) { q.k = 1; e.pop = 0.18; for (let i = 0; i < (o.n || 4); i++) G.eshot(o.f || 'slime', e.x + 4, e.y + 6, -46 - i * (o.gap || 46), -(o.up || 150) - (i & 1) * 16, 290); SND.sfx('glob'); } return q.t > 1.1; } },
      // rotating arms
      spin: { upd(e, q, o, dt) { q.hot = true; if (q.t < 0.5) return false; q.s = (q.s || 0) - dt; if (q.s <= 0 && q.t < 0.5 + (o.dur || 2)) { q.s = o.every || 0.19; const a0 = q.t * (o.v || 1.4) * (q.flip ? -1 : 1); for (let i = 0; i < (o.arms || 3); i++) { const a = a0 + i * 6.283 / (o.arms || 3); G.eshot(o.f || 'ering', cx(e), mid(e), Math.cos(a) * 72 * q.bs, Math.sin(a) * 72 * q.bs); } if (G.L.snd <= 0) { SND.sfx('throw'); G.L.snd = 0.1; } } if (q.t > 0.9 + (o.dur || 2)) { q.flip = !q.flip; return true; } return false; } },
      // wall of bullets with one marked gap
      wall: { go(e, q, o) { q.gaps = []; for (let i = 0; i < (o.rep || 1); i++) q.gaps.push(YM(40 + Math.floor(R() * 4) * 24)); }, upd(e, q, o, dt) { const k = Math.floor((q.t - 0.8) / 1.15); q.gap = q.gaps[Math.min(q.gaps.length - 1, q.k)]; q.hot = q.t - 0.8 - q.k * 1.15 > -0.35; if (q.t > 0.8 && k >= q.k && q.k < q.gaps.length) { for (let y = 28; y < GY - 6; y += 15) if (Math.abs(y - q.gap) > 23) G.eshot(o.f || 'ball', e.x + 4, y, -82 * q.bs, 0); q.k++; e.pop = 0.18; SND.sfx('throw'); q.keep = 1.3; q.keepG = q.gap; } const end = q.k >= q.gaps.length; if (end) q.gap = q.keepG; return end && q.t > 0.8 + q.gaps.length * 1.15 + 0.3; } },
      // dive along a lit lane, comes back from the right side
      dive: { upd(e, q, o, dt) {
        if (q.m === 0) { q.hot = true; if (q.t < 0.55) chase(e, 110, dt); q.lane = [[0, e.x + 6, mid(e), e.h * 0.8]]; if (q.t > (o.tell || 0.95)) { q.m = 1; q.lane = null; SND.sfx('dive'); } }
        else if (q.m === 1) { e.x -= (o.v || 440) * Z * dt; q.rot = o.roll ? (q.rot || 0) + dt * 16 : 0.16; if (Math.random() < dt * 40) G.part(q.D.shed, cx(e), e.y + Math.random() * e.h, 50, -20, 0.6, 80); if (e.x < -e.w - 14) { q.m = 2; e.x = G.VW + 20; q.rot = 0; q.k++; G.feel(0.3, 0.03); if (q.k < (o.rep || 1)) { q.m = 3; q.s = 0; } } }
        else if (q.m === 3) { q.s += dt; q.hot = true; if (q.s < 0.6) chase(e, 190, dt); q.lane = [[0, G.VW, mid(e), e.h * 0.8]]; if (q.s > 0.95) { q.m = 1; q.lane = null; SND.sfx('dive'); } }
        else { to(e, home(), YM(66), 3.2, dt); return Math.abs(e.x - home()) < 5; } return false; } },
      // one to three lanes light up, then a dense stream flies through them
      lanes: { go(e, q, o) { const all = [0, 1, 2, 3, 4], n = o.n || 2; q.ys = []; for (let i = 0; i < n; i++) q.ys.push(YM(36 + all.splice(Math.floor(R() * all.length), 1)[0] * 21)); }, upd(e, q, o, dt) { q.hot = true; if (q.t < 0.9) { q.lane = q.ys.map(y => [0, e.x + 6, y, 15]); return false; } q.lane = null; q.s = (q.s || 0) - dt; if (q.s <= 0 && q.t < 0.9 + (o.dur || 0.8)) { q.s = 0.17; q.ys.forEach(y => G.eshot(o.f || 'spike', e.x + 2, y, -170 * q.bs, 0)); if (G.L.snd <= 0) { SND.sfx('laser'); G.L.snd = 0.12; } } return q.t > 1.2 + (o.dur || 0.8); } },
      // marked columns, then something falls: lightning, icicles, webs
      columns: { go(e, q, o) { q.xs = []; const n = o.n || 3, a = R(); for (let i = 0; i < n; i++) q.xs.push(i ? 24 + (((a + i / n) % 1) * (G.VW * 0.72)) : clamp(G.pcx(), 24, G.VW * 0.78)); if (o.bolt) q.xs.forEach(x => G.lightning(x)); else q.xs.forEach((x, i) => q.drops.push({ x: x - 5, y: -34, w: 10, h: 20, vy: 0, wait: 0.85 + i * (o.lag || 0.12), s: G.Spr.get(o.fr || 'icefall', 34), m: G.Spr.get('bosswarn', 36), stick: o.stick })); SND.sfx('warn'); }, upd(e, q, o) { q.hot = q.t < 0.8; return q.t > (o.wait || 1.6); } },
      // helpers; never more than a handful
      call: { upd(e, q, o) { q.hot = q.t < 0.5; if (q.t > 0.5 && !q.k) { q.k = 1; e.pop = 0.18; SND.sfx('swarm'); if (G.L.enemies.length < 6) o.who.forEach((t, i) => { const w = G.spawnFly({ type: t, y: YM(42 + (i * 34) % 88), ph: i * 0.6 }); if (w && !w.def.ground && w.type !== 'fish' && w.type !== 'spark' && w.type !== 'bat') w.x = Math.max(w.x, G.VW + 6 + i * 16); }); } return q.t > 1; } },
      // drops from above on the plane (spider): leaves at the top, a column lights up, falls, climbs again
      pounce: { upd(e, q, o, dt) {
        if (q.m === 0) { e.y -= 210 * Z * dt; if (e.y < -e.h - 10) { q.m = 1; q.s = 0; e.x = clamp(G.pcx() - e.w / 2 + 10, 4, G.VW - e.w - 20); } }
        else if (q.m === 1) { q.s += dt; if (q.s < 0.45) e.x += clamp(G.pcx() - cx(e), -1, 1) * 70 * Z * dt; e.y = -e.h - 10; q.lane = [[cx(e) - e.w * 0.4, cx(e) + e.w * 0.4, (GY - 4) / 2, GY - 4]]; if (q.s > 0.95) { q.m = 2; q.lane = null; SND.sfx('dive'); } }
        else if (q.m === 2) { e.y += 430 * Z * dt; if (e.y > GY - e.h - 8) { e.y = GY - e.h - 8; q.m = 3; q.s = 0; q.k++; G.feel(0.5, 0.05); G.burst('smoke', cx(e), GY - 6, 7, 90, 0.5); [-1, 1].forEach(d => { for (let i = 0; i < 2; i++) G.eshot('ball', cx(e), GY - 14, d * (60 + i * 44) * q.bs, -30 - i * 34, 60); }); SND.sfx('stomp'); } }
        else if (q.m === 3) { q.s += dt; if (q.s > 0.55) { e.y -= 200 * Z * dt; if (e.y < -e.h - 10) { if (q.k < (o.rep || 1)) { q.m = 1; q.s = 0; e.x = clamp(G.pcx() - e.w / 2 + 10, 4, G.VW - e.w - 20); } else { q.m = 4; e.x = home(); } } } }
        else { e.y += 170 * Z * dt; return e.y > YM(50); } return false; } },
      // vanishes and shows up elsewhere; the false copies burst when shot, only the real one casts a shadow and fires
      blink: { go(e, q, o) { SND.sfx('sk_magic'); G.burst(q.D.shed, cx(e), mid(e), 10, 110, 0.7, 40); q.spots = []; const n = o.n || 3; for (let i = 0; i < n; i++) q.spots.push([home() - (i % 2) * 46, YM(28) + i * (GY - YM(28) - e.h) / Math.max(1, n - 1)]); q.me = Math.floor(R() * n); }, upd(e, q, o) {
        if (q.t < 0.7) { e.hid = true; e.lock = 0.1; q.fade = 0; e.y = -200; return false; } if (q.m === 0) { q.m = 1; e.hid = false; e.lock = 0; e.x = q.spots[q.me][0]; e.y = q.spots[q.me][1]; q.ghosts = q.spots.map((p, i) => i === q.me ? null : { x: p[0], y: p[1], s: G.Spr.get(e.def.f + '0', 20), hp: 4 * G.hpScale() }).filter(Boolean); SND.sfx('puff'); e.by = e.y; }
        q.hot = q.t > 1.3 && q.t < 1.75; if (q.t > 1.75 && !q.k) { q.k = 1; e.pop = 0.18; G.fan(o.f || 'spike', e.x, mid(e), 108 * q.bs, o.shots || 3, 0.7); SND.sfx('throw'); } return q.t > 2.5; } },
      // frog: big leaps over the water, every landing sends two low waves
      hop: { upd(e, q, o, dt) {
        const g = 620 * Z; if (q.m === 0) { q.hot = true; e.y += (GY - e.h - 4 - e.y) * Math.min(1, dt * 6); if (q.t > 0.7) { q.m = 1; q.s = 0; q.sx0 = e.x; q.ex = q.k === 0 ? G.VW * 0.52 : q.k < (o.rep || 2) - 1 ? G.VW * 0.3 + 40 : home(); e.vy0 = -Math.sqrt(2 * g * (GY - e.h - 4 - YM(26))); SND.sfx('jump'); } }
        else if (q.m === 1) { q.s += dt; const T = -2 * e.vy0 / g, k = Math.min(1, q.s / T); e.x = q.sx0 + (q.ex - q.sx0) * k; e.y = GY - e.h - 4 + e.vy0 * q.s + g * q.s * q.s / 2; if (k >= 1) { e.y = GY - e.h - 4; q.m = 0; q.t = 0.25; q.k++; G.feel(0.45, 0.04); G.burst('pxb', cx(e), GY, 16, 130, 0.6, 300); SND.sfx('splash'); [-1, 1].forEach(d => { for (let i = 0; i < 3; i++) G.eshot('slime', cx(e), GY - 14, d * (50 + i * 36) * q.bs, -52 - i * 34, 150); }); if (q.k >= (o.rep || 2)) { q.m = 2; } } }
        else { to(e, home(), YM(66), 2.6, dt); return Math.abs(e.y - YM(66)) < 8 && Math.abs(e.x - home()) < 8; } return false; } },
      // whale: breathes in (pulls the plane), then blows everything out
      inhale: { upd(e, q, o, dt) { const p = G.P; q.hot = true; if (q.t < 1.9) { if (!p.dead) p.pushX = Math.min(p.pushX + 260 * dt, 58 * Z); if (Math.random() < dt * 50) G.part('px', e.x - 40 - Math.random() * 180, mid(e) + (Math.random() - 0.5) * 130, 220, 0, 0.5, 0); if (!q.snd) { q.snd = 1; SND.sfx('swoop'); G.pop('Er holt Luft!', G.VW / 2, 74, ''); } return false; } if (!q.k) { q.k = 1; e.pop = 0.18; p.pushX = -150; G.feel(0.5, 0.04); SND.sfx('roar'); G.env.gust = -1; for (let i = 0; i < (o.n || 7); i++) { const a = Math.PI + (i - ((o.n || 7) - 1) / 2) * 0.2; if (Math.abs(i - (q.flip ? 1 : (o.n || 7) - 2)) > 0.5) G.eshot('ball', e.x, mid(e) + 6, Math.cos(a) * 96 * q.bs, Math.sin(a) * 96 * q.bs); } q.flip = !q.flip; } if (q.t > 2.8) { G.env.gust = 0; return true; } return false; } },
      // whale: sinks below the clouds and leaps in a high arc across the picture
      leap: { upd(e, q, o, dt) {
        if (q.m === 0) { e.y += 190 * Z * dt; q.hot = true; if (e.y > GY + 14) { q.m = 1; q.s = 0; SND.sfx('warn'); } } else if (q.m === 1) { q.s += dt; e.y = GY + 60; e.x = G.VW * 0.74; const a = []; for (let i = 0; i < 7; i++) { const k = i / 6; a.push([G.VW * (0.74 - 0.7 * k) + 20, GY - 6 - Math.sin(k * Math.PI) * (GY - YM(46))]); } q.arc = a; if (q.s > 1.05) { q.m = 2; q.s = 0; q.arc = null; SND.sfx('splash'); } }
        else if (q.m === 2) { q.s += dt / 1.5; e.x = G.VW * (0.74 - 0.7 * q.s); const y0 = e.y; e.y = GY - 6 - Math.sin(q.s * Math.PI) * (GY - YM(46)) - e.h / 2; q.rot = clamp((y0 - e.y) * -0.1, -0.7, 0.7) * -1; if (Math.random() < dt * 40) G.part(q.D.shed, cx(e), e.y + e.h, 20, 30, 0.6, 100); if (q.s >= 1) { q.m = 3; q.rot = 0; e.x = G.VW + 30; e.y = YM(66); G.burst(q.D.shed, 20, GY, 12, 130, 0.6, 260); } } else { to(e, home(), YM(66), 3, dt); return Math.abs(e.x - home()) < 5; } return false; } },
      // steady wind for a while; the plane has to hold against it
      gust: { upd(e, q, o, dt) { const d = o.d || -1; if (!q.snd) { q.snd = 1; SND.sfx('swoop'); G.pop(d < 0 ? 'Gegenwind!' : 'Rückenwind!', G.VW / 2, 74, ''); } const p = G.P; G.env.gust = d; if (!p.dead) p.x = clamp(p.x + d * 26 * Z * dt, 4, G.VW - 34); q.s = (q.s || 0.5) - dt; if (q.s <= 0) { q.s = 0.42; G.eshot(o.f || 'ball', G.VW + 4, YM(30 + R() * 96), -118 * q.bs, (R() - 0.5) * 16); } if (q.t > (o.dur || 2.6)) { G.env.gust = 0; return true; } return false; } },
      // sticky webs: slow you down, do not hurt
      webs: { upd(e, q, o) { q.hot = q.t < 0.4; if (q.t > 0.4 && !q.k) { q.k = 1; e.pop = 0.18; SND.sfx('web'); for (let i = 0; i < (o.n || 3); i++) q.drops.push({ x: e.x, y: mid(e) - 6, w: 14, h: 14, vx: -(120 + i * 46) * Z, vy: (i - 1) * 34, wait: 0, web: true, life: 3, s: G.Spr.get('ob_web', 33) }); } return q.t > 1; } },
      // rooster: crows, rings of sound run outwards; each has a hole, arrows show it beforehand
      crow: { go(e, q, o) { q.n = o.rep || 2; q.hs = []; for (let i = 0; i < q.n; i++) q.hs.push(Math.PI + (i & 1 ? -1 : 1) * (0.1 + R() * 0.4)); }, upd(e, q, o, dt) {
        const k = Math.floor((q.t - 0.9) / 0.95), h = q.hs[Math.min(q.k, q.n - 1)], a = []; q.hot = true; for (let i = 0; i < 7; i++) a.push([cx(e) + Math.cos(h) * (50 + i * 48), mid(e) + Math.sin(h) * (50 + i * 48)]); q.arc = q.k < q.n ? a : null;
        if (q.t > 0.9 && k >= q.k && q.k < q.n) { q.k++; e.pop = 0.18; SND.sfx('roar'); G.feel(0.25, 0); if (q.k === 1) G.pop('Kikeriki!', G.VW / 2, 74, ''); const n = o.n || 22; for (let i = 0; i < n; i++) { const v = h + 0.34 + i / (n - 1) * (6.283 - 0.68); if (Math.cos(v) < 0.55) G.eshot('ering', cx(e) - 8, mid(e) - 8, Math.cos(v) * 74 * q.bs, Math.sin(v) * 74 * q.bs); } } return q.k >= q.n && q.t > 1.4 + q.n * 0.95; } },
      // cat: a lane lights up, then a huge paw shoots through it and is pulled back
      paw: { upd(e, q, o, dt) {
        const w = 140, h = 24; if (q.m === 0) { if (!q.s) { q.py = clamp(G.pcy(), YM(42), GY - 16); q.s = 0.01; } q.s += dt; q.hot = true; if (q.s < 0.45) q.py = clamp(q.py + clamp(G.pcy() - q.py, -1, 1) * 60 * Z * dt, YM(42), GY - 16); q.lane = [[0, G.VW, q.py, h + 8]]; if (q.s > (o.tell || 0.95)) { q.m = 1; q.s = 0; q.lane = null; SND.sfx('swoop'); } }
        else { q.s += dt; const T = 0.95, k = q.s / T, reach = Math.sin(Math.min(1, k) * Math.PI), x = G.VW - reach * (G.VW - 10); q.paw = [x, q.py]; const len = G.VW - x + 20; if (!G.P.dead && G.hit(G.P, { x: x + 3, y: q.py - h / 2 + 3, w: len, h: h - 6 })) G.flyHurt('boss'); if (k >= 1) { q.paw = null; q.k++; if (q.k >= (o.rep || 1)) return true; q.m = 0; q.s = 0; } } return false; } },
      // cat: balls of yarn bounce along the ground
      yarn: { upd(e, q, o) { q.hot = q.t < 0.5; const k = Math.floor((q.t - 0.5) / 0.55); if (q.t > 0.5 && k >= q.k && q.k < (o.n || 3)) { q.k++; e.pop = 0.18; SND.sfx('throw'); q.drops.push({ x: e.x - 4, y: mid(e), w: 13, h: 13, vx: -(92 + (q.k & 1) * 30) * Z, vy: -60, wait: 0, ball: true, life: 7, s: G.Spr.get('yarn', 33) }); } return q.t > 0.9 + (o.n || 3) * 0.55; } },
      rest: { upd: (e, q, o) => q.t > (o.t || 0.6) }
    };

    // ================================================================ the bosses
    const F = (n, w, rep, x) => ['fan', Object.assign({ n: n, w: w, rep: rep || 1 }, x || {})];
    const DEF = {
      beetle: { title: 'Der Käferkönig', shed: 'waxp', song: 'boss', names: ['Panzer auf!', 'Rollalarm!'], after: 'room', say: 'Krone poliert!', ph: [
        [F(3, 0.5, 2, { f: 'ball' }), ['lob', { n: 4 }], ['call', { who: ['mosq', 'mosq', 'mosq'] }], F(3, 0.6, 1, { f: 'ball' })],
        [['dive', { roll: 1 }], ['lob', { n: 5 }], F(4, 0.8, 2, { f: 'ball' }), ['wall', {}], ['call', { who: ['mosq', 'snail'] }]],
        [['dive', { roll: 1, rep: 2, v: 480 }], ['spin', { arms: 3, dur: 1.8, f: 'ball' }], ['lob', { n: 6, gap: 40 }], ['dive', { roll: 1 }], ['wall', {}]]] },
      robot: { title: 'Der Aufzieh-Roboter', shed: 'scrap', song: 'boss', names: ['Zweiter Gang!', 'Überdreht!'], after: 'roomeve', say: 'Schlüssel gezogen!', ph: [
        [['wall', {}], F(3, 0.4, 2), ['call', { who: ['firework', 'firework'] }], ['lanes', { n: 1 }]],
        [['lanes', { n: 2 }], ['wall', { rep: 2 }], ['spin', { arms: 2, dur: 2, v: 1.1 }], ['call', { who: ['ufo'] }]],
        [['lanes', { n: 3 }], ['spin', { arms: 4, dur: 1.7, v: 1 }], ['dive', { v: 400 }], ['wall', { rep: 2 }], ['lanes', { n: 2, dur: 1.2 }]]] },
      spider: { title: 'Die Riesenspinne', shed: 'smoke', song: 'boss', names: ['Fadenspiel!', 'Acht Beine Wut!'], after: 'cave', say: 'Netz zerrissen!', thread: true, ph: [
        [['webs', { n: 3 }], F(3, 0.8, 2, { f: 'ball' }), ['pounce', {}], F(1, 0, 3, { f: 'ball', every: 0.4 })],
        [['pounce', { rep: 2 }], ['webs', { n: 3 }], ['columns', { n: 3, fr: 'egg', lag: 0.15 }], F(4, 1, 1, { f: 'ball' }), ['call', { who: ['bat', 'bat'] }]],
        [['pounce', { rep: 3 }], ['spin', { arms: 4, dur: 1.6, v: 0.9 }], ['webs', { n: 4 }], ['columns', { n: 5, fr: 'egg', lag: 0.14 }], F(5, 1.1, 2, { f: 'ball', every: 0.7 })]] },
      crow: { title: 'Die freche Krähe', shed: 'smoke', song: 'boss', names: ['Alles meins!', 'Sturmkrähe!'], weather: [null, 'storm', 'thunder'], after: 'dusk', say: 'Beute zurück!', ph: [
        [F(3, 0.7, 2, { f: 'ering' }), ['lob', { n: 4, f: 'egg' }], ['dive', {}], F(5, 1, 1)],
        [['dive', { rep: 2 }], ['gust', { d: -1, f: 'spike' }], ['lob', { n: 5, f: 'egg' }], ['call', { who: ['pplane', 'pplane', 'pplane'] }]],
        [['columns', { n: 3, bolt: 1 }], ['dive', { rep: 2, v: 480 }], ['spin', { arms: 3, dur: 2 }], ['columns', { n: 4, bolt: 1 }], ['lob', { n: 6, f: 'egg', gap: 40 }]]] },
      owl: { title: 'Die Geistereule', shed: 'feath', song: 'boss2', names: ['Wo bin ich?', 'Schuhuuu!'], weather: ['night', null, 'fog'], after: 'dawn', say: 'Spuk vorbei!', mad: true, ph: [
        [F(3, 0.6, 2, { f: 'ering' }), ['blink', { n: 2 }], ['call', { who: ['wisp', 'wisp'] }], ['wall', { f: 'ering' }]],
        [['blink', { n: 3 }], ['dive', {}], F(5, 1, 2, { every: 0.8 }), ['call', { who: ['owlet', 'wisp'] }]],
        [['blink', { n: 3, shots: 5 }], ['spin', { arms: 4, dur: 1.8, v: 1 }], ['dive', { rep: 2 }], ['wall', { f: 'ering', rep: 2 }]]] },
      baron: { title: 'Baron Frosch', shed: 'pxb', song: 'boss', names: ['Hüpfstunde!', 'Quaaak!'], weather: [null, 'rain', 'storm'], after: 'sun', say: 'Hut ab!', mad: true, ph: [
        [['lob', { n: 4 }], ['lanes', { n: 1 }], F(3, 0.6, 1, { f: 'ball' }), ['hop', { rep: 2 }]],
        [['hop', { rep: 3 }], ['lanes', { n: 2 }], ['call', { who: ['dfly', 'dfly'] }], ['lob', { n: 6, gap: 38 }]],
        [['lanes', { n: 3 }], ['hop', { rep: 3 }], ['spin', { arms: 3, dur: 1.8, f: 'ball' }], ['lob', { n: 6, gap: 40 }], ['call', { who: ['fish', 'fish'] }]]] },
      eagle: { title: 'Der Frostadler', shed: 'feaw', song: 'boss2', names: ['Eiszapfen!', 'Schneesturm!'], weather: ['aurora', 'snow', 'blizzard'], after: 'aurora', say: 'Eis gebrochen!', mad: true, ph: [
        [['dive', {}], F(3, 0.6, 2), ['columns', { n: 3 }], ['wall', {}]],
        [['columns', { n: 5 }], ['dive', { rep: 2 }], F(5, 0.9, 2, { every: 0.8 }), ['call', { who: ['pengu', 'pengu'] }]],
        [['gust', { d: -1, dur: 3 }], ['columns', { n: 6, lag: 0.16 }], ['dive', { rep: 3, v: 480 }], ['spin', { arms: 4, dur: 1.7, v: 1 }]]] },
      whale: { title: 'Der Donnerwal', shed: 'puff', song: 'boss2', names: ['Tiefer Atem!', 'Donnerwetter!'], weather: ['storm', null, 'thunder'], after: 'dusk', say: 'Himmel klar!', mad: true, ph: [
        [['inhale', {}], ['columns', { n: 2, bolt: 1 }], F(4, 0.8, 1, { f: 'ball' }), ['call', { who: ['sheep'] }]],
        [['leap', {}], ['inhale', { n: 9 }], ['columns', { n: 3, bolt: 1 }], ['wall', {}]],
        [['leap', {}], ['columns', { n: 4, bolt: 1 }], ['spin', { arms: 4, dur: 1.8, v: 1.1, f: 'ball' }], ['inhale', { n: 9 }], ['call', { who: ['spark'] }]]] },
      dragon: { title: 'Der Origami-Drache', shed: 'papr', song: 'boss3', names: ['Umgefaltet!', 'Letzte Seite!'], weather: ['dusk', 'night', 'autumn'], after: 'sun', say: 'Papierheld!', mad: true, ph: [
        [F(4, 0.8, 2), ['lanes', { n: 2 }], ['blink', { n: 2 }], ['wall', {}]],
        [['dive', { rep: 2 }], ['blink', { n: 3 }], ['lanes', { n: 3 }], ['call', { who: ['crane', 'crane'] }], ['spin', { arms: 3, dur: 2 }]],
        [['columns', { n: 5, fr: 'egg' }], ['dive', { rep: 3, v: 490 }], ['spin', { arms: 5, dur: 1.8, v: 0.9 }], ['blink', { n: 3, shots: 5 }], ['lanes', { n: 3, dur: 1.2 }], ['wall', { rep: 2 }]]] },
      rooster: { title: 'Der Riesengockel', shed: 'feaw', song: 'boss', names: ['Kikeriki!', 'Hahnenkampf!'], weather: ['dawn', 'cloudy', 'storm'], after: 'sun', say: 'Ausgekräht!', mad: true, ph: [
        [['crow', { rep: 1 }], ['lob', { n: 4, f: 'egg' }], F(4, 0.8, 1), ['call', { who: ['hen', 'hen'] }]],
        [['dive', {}], ['crow', { rep: 2 }], ['columns', { n: 5, fr: 'egg' }], ['call', { who: ['pigl'] }], F(5, 1, 2, { every: 0.8 })],
        [['crow', { rep: 3 }], ['dive', { rep: 2, v: 480 }], ['columns', { n: 6, fr: 'egg', lag: 0.15 }], ['spin', { arms: 4, dur: 1.7, v: 1 }], ['lob', { n: 6, f: 'egg', gap: 40 }]]] },
      tomcat: { title: 'Kater Krümel', shed: 'smoke', song: 'boss3', names: ['Krallen raus!', 'Miau-Attacke!'], weather: ['dusk', 'night', 'thunder'], after: 'sun', say: 'Schmusekater!', mad: true, ph: [
        [['paw', {}], ['yarn', { n: 2 }], F(4, 0.8, 2, { f: 'ball' }), ['call', { who: ['parc'] }]],
        [['paw', { rep: 2 }], ['yarn', { n: 3 }], ['pounce', { rep: 1 }], ['lanes', { n: 2 }], ['wall', {}]],
        [['paw', { rep: 3, tell: 0.85 }], ['pounce', { rep: 2 }], ['spin', { arms: 4, dur: 1.8, v: 1 }], ['yarn', { n: 4 }], ['lanes', { n: 3 }], ['call', { who: ['parc', 'parc'] }]]] }
    };

    const make = D => {
      const M = {
        start(e) {
          const q = e.q = { D: D, ph: 0, st: 'intro', t: 0, i: 0, k: 0, m: 0, bs: 1, wait: 0, drops: [], ghosts: [], lanes: [0, 1, 2].map(() => flat('lane', 15)), chev: [0, 1, 2, 3, 4, 5].map(() => flat('chev', 14)), ang: flat('anger', 24), thr: D.thread ? flat('thread', 9) : null, pw: D === DEF.tomcat ? flat('paw', 21) : null, pa: D === DEF.tomcat ? flat('parm', 20.9) : null };
          e.lock = 3; e.floor = e.max * 0.66; e.x = G.VW + 60; e.y = YM(66); SND.music(null); SND.sfx('warn'); if (D.weather && D.weather[0]) G.setWeather(D.weather[0]); q.bs = G.L.def.bul;
        },
        phase(e, n) {
          const q = e.q; q.ph = n; q.st = 'shift'; q.t = 0; q.rot = 0; q.lane = q.gap = q.arc = q.paw = null; q.hot = false; q.i = 0; e.hid = false; e.lock = 1.6; e.floor = n === 2 ? e.max * 0.33 : 0; G.env.gust = 0; G.clearShots(); q.ghosts.forEach(g => g.s.kill()); q.ghosts = [];
          G.boomFx(cx(e), mid(e), 2.2); G.burst(D.shed, cx(e), mid(e), 16, 150, 0.9, 160); G.feel(0.7, 0.12, true); G.L.slowmo = 0.5; SND.sfx('roar'); G.pop(D.names[n - 2], G.VW / 2, 74, 'big'); if (SND.inten) SND.inten(n === 2 ? 1 : 1.2); if (D.weather && D.weather[n - 1]) G.setWeather(D.weather[n - 1]);
          G.flyItem(n === 3 ? 'heart' : 'honey', G.VW * 0.7, YM(80), {});
        },
        next(e) { const q = e.q, P = D.ph[q.ph - 1], a = P[q.i++ % P.length]; q.a = ATK[a[0]]; q.o = a[1]; q.st = 'atk'; q.t = 0; q.k = 0; q.m = 0; q.s = 0; q.snd = 0; q.name = a[0]; if (q.a.go) q.a.go(e, q, q.o); },
        upd(e, dt) {
          const q = e.q, p = G.P, L = G.L, bf = L.def.bfire || 1, y0 = e.y; q.t += dt; if (e.lock > 0) e.lock -= dt;
          if (q.st === 'intro') {
            if (q.t > 0.5) to(e, home(), YM(66) + Math.sin(q.t * 3) * 6, 2.4, dt); if (q.t > 1.4 && !q.r) { q.r = 1; SND.sfx('roar'); G.feel(0.6, 0, false); G.pop(D.title, G.VW / 2, 78, 'big boss'); SND.music(D.song); if (SND.inten) SND.inten(0.7); }
            if (q.t > 2.6) { q.ph = 1; q.st = 'idle'; q.t = 0; q.wait = 0.4; e.lock = 0; } e.t = 0; e.life = 0;
          } else if (q.st === 'shift') { to(e, home(), YM(66), 3, dt); if (q.t > 1.6) { q.st = 'idle'; q.t = 0; q.wait = 0.3; } }
          else if (q.st === 'idle') {
            q.hot = false; q.rot = 0; const v = [1.2, 1.5, 1.9][q.ph - 1]; to(e, home() + Math.sin(e.t * 0.8) * 10, clamp(YM(70) + Math.sin(e.t * v) * 42 * G.KB, YM(28), GY - e.h - 6), 3, dt);
            if (q.t > q.wait * bf) M.next(e);
          } else if (q.st === 'atk') { const calm = q.name === 'fan' || q.name === 'lob' || q.name === 'call' || q.name === 'webs' || q.name === 'columns' || q.name === 'gust' || q.name === 'spin' || q.name === 'wall'; if (calm) e.y = clamp(e.y + Math.cos(e.t * 1.4) * 34 * dt, YM(28), GY - e.h - 6); if (q.a.upd(e, q, q.o, dt)) { q.st = 'idle'; q.t = 0; q.hot = false; q.lane = q.gap = q.arc = null; q.wait = [0.85, 0.65, 0.5][q.ph - 1]; q.ghosts.forEach(g => { G.burst(D.shed, g.x + e.w / 2, g.y + e.h / 2, 6, 80, 0.6, 60); g.s.kill(); }); q.ghosts = []; } }
          if (dt > 0) e.vyy = clamp((e.y - y0) / dt, -200, 200);
          // falling and sticky things
          for (let i = q.drops.length - 1; i >= 0; i--) {
            const o = q.drops[i]; if (!o) continue; let end = false;      // a revive blast can clear the list in the middle of this loop
            if (o.wait > 0) { o.wait -= dt; if (o.wait <= 0 && o.m) { o.m.kill(); o.m = null; o.vy = 60; } } else {
              if (o.ball) { o.life -= dt; o.vy += 420 * Z * dt; o.x += o.vx * dt; o.y += o.vy * dt; if (o.y > GY - o.h && o.vy > 0) { o.y = GY - o.h; o.vy = -(250 + (o.vx < -110 * Z ? 40 : 0)) * Z * 0.9; if (L.snd <= 0) { SND.sfx('jump'); L.snd = 0.1; } } if (!p.dead && G.hit(p, o)) { G.flyHurt('boss'); end = true; } if (o.x < -20 || o.life < 0) end = true; }
              else if (o.web) { o.life -= dt; o.x += o.vx * dt; o.y += o.vy * dt; if (!p.dead && p.evT <= 0 && G.hit(p, o)) { p.sticky = 1.2; SND.sfx('web'); G.burst('px', G.pcx(), G.pcy(), 8, 60, 0.5, 120); end = true; } if (o.x < -20 || o.life < 0) end = true; }
              else { o.vy += 420 * Z * dt; o.y += o.vy * dt; if (!p.dead && G.hit(p, o)) { G.flyHurt('boss'); end = true; } if (o.y > GY - 16) { end = true; G.burst(D.shed === 'feaw' ? 'snowf' : 'px', o.x + 5, GY - 4, 6, 80, 0.4, 200); if (L.snd <= 0) { SND.sfx('hit'); L.snd = 0.06; } } }
            } if (end) { o.s.kill(); if (o.m) o.m.kill(); if (q.drops[i] === o) q.drops.splice(i, 1); }
          }
          // false copies soak up a few shots
          for (let i = q.ghosts.length - 1; i >= 0; i--) { const g = q.ghosts[i]; for (const n of L.nuts) if (!n.gone && !n.raw && n.gh !== g && n.x < g.x + e.w && n.x + n.w > g.x && n.y < g.y + e.h && n.y + n.h > g.y) { n.gh = g; if (!n.pierce) n.gone = true; g.hp -= n.dmg; g.fl = 0.08; } if (g.hp <= 0) { G.burst(D.shed, g.x + e.w / 2, g.y + e.h / 2, 9, 100, 0.7, 60); G.dropAcorns(g.x + e.w / 2, g.y + e.h / 2, 2); SND.sfx('puff'); g.s.kill(); q.ghosts.splice(i, 1); } }
          if (!e.tired && e.life > TIRE) { e.tired = true; G.toast(D.title + ' wird müde!', 2); SND.sfx('powerup'); }
          if (q.ph > 0 && q.ph < 3 && (q.st === 'idle' || q.st === 'atk') && e.hp <= e.floor + 0.01) M.phase(e, q.ph + 1);
        },
        draw(e, c0, time) {
          const q = e.q, s = e.spr, def = e.def, mad = D.mad && (q.ph === 3 || q.st === 'shift'), shake = q.hot || q.st === 'shift' ? Math.round(Math.sin(time * 70) * 1.4) : 0; e.pop = Math.max(0, e.pop - 0.016); const k = e.pop / 0.18, fr = Math.floor(time * (q.m === 1 && q.name === 'dive' ? 20 : q.ph === 3 ? 11 : 8)) & 1;
          const put = (S, x, y, fl) => { S.set(def.f + (mad ? 'a' : '') + fr); S.pos(c0 + x + e.w / 2 - def.cx / 2, y + e.h / 2 - def.cy / 2); S.mesh.visible = true; S.mesh.material = fl ? G.flashMat : G.atlasMat; };
          s.sx = 1 + k * 0.08; s.sy = 1 - k * 0.08; put(s, e.x + (e.kb || 0) + shake, e.y, e.flash > 0 && Math.floor(time * 30) % 2); s.mesh.visible = !e.hid; s.mesh.rotation.z = q.rot || 0;
          q.ghosts.forEach((g, i) => { g.fl = (g.fl || 0) - 0.016; put(g.s, g.x, g.y + Math.sin(time * 2 + i) * 3, g.fl > 0); g.s.mesh.visible = Math.floor(time * 24 + i) % 5 > 0; });
          q.lanes.forEach((l, i) => { const o = q.lane && q.lane[i]; l.mesh.visible = !!o; if (!o) return; l.mesh.material = G.laneMat; const w = o[1] - o[0]; l.sx = w / l.w; l.sy = o[3] / l.h; l.mid(c0 + o[0] + w / 2, o[2]); }); if (q.lane) G.laneMat.opacity = 0.26 + 0.24 * Math.sin(time * 24);
          q.chev.forEach((c, i) => { const y = q.gap || (q.name === 'wall' && q.st === 'atk' ? q.keepG : null); c.mesh.visible = !!(y || q.arc); c.sc = 1 + 0.25 * Math.sin(time * 12 - i); c.mesh.rotation.z = 0; if (q.arc) { const a = q.arc[i], b = q.arc[i + 1]; c.mid(c0 + a[0], a[1]); c.mesh.rotation.z = Math.atan2(b[1] - a[1], a[0] - b[0]); } else if (y) { const x = (G.VW - 90) * (i + 0.5) / 6 - (time * 60) % 20; c.mid(c0 + x, y); } });
          q.drops.forEach(o => { o.s.mesh.visible = !(o.wait > 0); o.s.sc = o.web ? 0.5 : 1; o.s.mid(c0 + o.x + o.w / 2, o.y + o.h / 2); if (o.web || o.ball) o.s.mesh.rotation.z = time * 5; if (o.m) { o.m.mesh.visible = Math.floor(time * 12) % 3 > 0; o.m.mid(c0 + o.x + o.w / 2, 34); } });
          q.ang.mesh.visible = q.ph === 3 && !e.hid; if (q.ang.mesh.visible) { q.ang.sc = 1 + 0.2 * Math.sin(time * 9); q.ang.mid(c0 + e.x + e.w - 2, e.y - 6); }
          if (q.pw) { const o = q.paw; q.pw.mesh.visible = !!o; const x2 = o ? o[0] + q.pw.w - 14 : 0, len = G.VW + 30 - x2; q.pa.mesh.visible = !!o && len > 0; if (o) { q.pw.mid(c0 + o[0] + q.pw.w / 2, o[1]); if (len > 0) { q.pa.sx = len / q.pa.w; q.pa.mid(c0 + x2 + len / 2, o[1]); } } }
          if (q.thr) { const len = Math.max(1, e.y); q.thr.mesh.visible = !e.hid && e.y > 0; q.thr.sy = len / q.thr.h; q.thr.mid(c0 + cx(e), len / 2); }
        },
        clean(e) { const q = e.q; [q.lanes, q.chev].forEach(a => a.forEach(s => s.kill())); q.ang.kill(); if (q.thr) q.thr.kill(); if (q.pw) { q.pw.kill(); q.pa.kill(); } q.drops.forEach(o => { o.s.kill(); if (o.m) o.m.kill(); }); q.ghosts.forEach(g => g.s.kill()); q.drops = []; q.ghosts = []; G.env.gust = 0; },
        end(e) {
          M.clean(e); if (D.after) G.setWeather(D.after); G.L.slowmo = 1.3; for (let i = 0; i < 24; i++) { const f = G.part(i % 3 ? D.shed : 'tr_star', e.x + Math.random() * e.w, e.y + Math.random() * e.h, (Math.random() - 0.5) * 220, -60 - Math.random() * 150, 1.8, 140); f.spin = (Math.random() - 0.5) * 9; }
          G.style(200); G.pop(D.say, G.VW / 2, 80, 'myth'); G.gainAcorns(25 + 5 * G.L.def.world); if (SND.inten) SND.inten(1);
        }
      };
      return M;
    };
    Object.keys(DEF).forEach(k => { G.BOSSM[k] = make(DEF[k]); });
    return { bosses: DEF, attacks: ATK };
  });
})();
