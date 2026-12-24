// WildNutz – boss modules. One entry per boss in G.BOSSM: start (intro), upd (phases + attacks), draw, end (defeat).
// Shared frame: PHASES with a health floor – the bar stops there, the boss is locked for a moment, bullets vanish, the next phase starts.
// The Brummkönigin is the reference; the other bosses still use the shorter behaviour in game.js.
(function () {
  'use strict';
  const MODS = window.FLITZ_MODS || (window.FLITZ_MODS = []);
  MODS.push(function (G) {
    const Z = G.Z, GY = G.GROUND_Y, clamp = G.clamp, SND = G.SND, YM = G.YM;
    const flat = (name, order) => { const s = G.Spr.get(name, order); s.mesh.visible = false; return s; };
    // ================================================================ Brummkönigin
    const Q = {
      start(e) {
        e.q = { ph: 0, t: 0, st: 'intro', n: 0, a: 1.2, lane: flat('lane', 15), plates: [], bees: [], chev: [], glob: [], wind: 0, windT: 6, rot: 0, look: 0, spin: 0 }; e.lock = 3; e.floor = e.max * 0.66; e.y = YM(70); e.x = G.VW + 60;
        G.setHive(true); G.setWeather('hive'); SND.music(null); SND.sfx('swarm'); G.L.slowmo = 0; const q = e.q;
        for (let i = 0; i < 12; i++) { const s = G.Spr.get('wasp0', 9); s.sc = 0.5 + (i % 3) * 0.12; s.flip = true; q.bees.push({ s: s, x: G.VW + 20 + i * 22 + Math.random() * 30, y: 40 + Math.random() * 130, v: 90 + Math.random() * 90, p: i }); }
      },
      phase(e, n) {
        const q = e.q; q.ph = n; q.st = 'shift'; q.t = 0; e.lock = 1.7; e.floor = n === 2 ? e.max * 0.33 : n === 3 ? 0 : e.floor; G.clearShots(); G.boomFx(e.x + e.w / 2, e.y + e.h / 2, 2.2); G.burst('waxp', e.x + 20, e.y + 12, 16, 150, 0.9, 200); G.burst('honeyd', e.x + 20, e.y + 12, 12, 120, 0.9, 260);
        G.feel(0.7, 0.12, true); G.L.slowmo = 0.5; SND.sfx('roar'); G.pop(n === 2 ? 'Honigzorn!' : 'Königliche Wut!', G.VW / 2, 74, 'big'); if (SND.inten) SND.inten(n === 2 ? 1 : 1.2); q.lane.mesh.visible = false; q.look = 0;
        G.flyItem(n === 3 ? 'heart' : 'honey', e.x, YM(80), {});
        if (n === 3) for (let i = 0; i < 3; i++) q.plates.push({ s: G.Spr.get('comb0', 23), hp: 9 * G.hpScale(), max: 9 * G.hpScale(), x: 0, y: 0, a: i * 2.094 });
      },
      upd(e, dt) {
        const q = e.q, p = G.P, L = G.L, bs = L.def.bul, bf = L.def.bfire || 1, mx = e.x - 2, my = e.y + e.h / 2, X0 = G.VW - 74, top = YM(44), bot = GY - e.h - 6, y0 = e.y; q.t += dt; q.rot += dt * 1.5;
        if (e.lock > 0) e.lock -= dt;
        const chase = (sp, off) => { const ty = clamp(G.pcy() - e.h / 2 + (off || 0), top, bot), d = ty - e.y; e.y += clamp(d * 2, -sp * Z, sp * Z) * dt; };
        if (q.st === 'intro') {
          if (q.t > 1.1) { e.x += (X0 - e.x) * Math.min(1, dt * 2.4); e.y = YM(70) + Math.sin(q.t * 3) * 8; } if (q.t > 1.9 && !q.r) { q.r = 1; SND.sfx('roar'); G.feel(0.6, 0, false); G.pop('Die Brummkönigin', G.VW / 2, 78, 'big boss'); SND.music('queen'); if (SND.inten) SND.inten(0.7); }
          if (q.t > 3) { q.ph = 1; q.st = 'fight'; q.t = 0; q.a = 0.5; e.lock = 0; } e.t = 0; e.life = 0;
        } else if (q.st === 'shift') { e.x += (X0 - e.x) * Math.min(1, dt * 3); e.y += (YM(70) - e.y) * Math.min(1, dt * 2); if (q.t > 1.7) { q.st = 'fight'; q.t = 0; q.a = 0.4; e.lock = 0; } }
        else if (q.st === 'fight') {
          q.a -= dt; e.x += (X0 + Math.sin(e.t * 0.8) * 10 - e.x) * Math.min(1, dt * 2);
          if (q.ph === 1) {                                // calm: aims, follows slowly, sends little swarms
            chase(30, Math.sin(e.t * 1.3) * 34); q.look = q.a < 0.4 ? 1 : 0;
            if (q.a <= 0) { q.n++; if (q.n % 4 === 0) { q.a = 2.4 * bf; const y = 40 + G.rand() * 70; for (let i = 0; i < 4; i++) { const w = G.spawnFly({ type: i % 2 ? 'moth' : 'wasp', y: YM(y), ph: i * 0.5 }); if (w) w.x = e.x + i * 22; } SND.sfx('swarm'); } else { q.a = 1.25 * bf; G.fan('spike', mx, my, 112 * bs, 3, 0.5); SND.sfx('throw'); } e.pop = 0.18; }
          } else if (q.ph === 2) {                         // honey: sticky globs, a comb wall with a gap, guards
            e.y = clamp(YM(70) + Math.sin(e.t * 1.5) * 48 * G.KB, top, bot); q.look = q.a < 0.35 ? 1 : 0;
            if (q.a <= 0) {
              const k = q.n++ % 5; e.pop = 0.18; SND.sfx('throw');
              if (k === 0 || k === 3) { q.a = 1.15 * bf; for (let i = 0; i < 4; i++) q.glob.push({ s: G.Spr.get('honeyd', 33), x: mx, y: my, vx: -90 - i * 52 - G.rand() * 20, vy: -150 - G.rand() * 60 }); SND.sfx('glob'); }
              else if (k === 1) { q.a = 1.9 * bf; q.wall = { t: 0.7, gap: YM(40 + Math.floor(G.rand() * 4) * 24) }; }
              else if (k === 2) { q.a = 1.2 * bf; G.fan('spike', mx, my, 116 * bs, 5, 1); }
              else { q.a = 1.6 * bf; if (L.enemies.length < 6) for (let i = 0; i < 2; i++) { const w = G.spawnFly({ type: 'guard', y: YM(46 + i * 56) }); if (w) w.x = e.x; } }
            }
          } else {                                         // fury: dives, turning rings, shield combs, changing wind
            q.windT -= dt; if (q.windT < 0) { q.windT = 7; q.wind = q.wind > 0 ? -1 : 1; SND.sfx('swoop'); G.pop(q.wind > 0 ? 'Rückenwind!' : 'Gegenwind!', G.VW / 2, 70, ''); } G.env.gust = q.wind; p.x = clamp(p.x + q.wind * 17 * dt, 4, G.VW - 34);
            e.y = clamp(YM(70) + Math.sin(e.t * 1.9) * 44 * G.KB, top, bot);
            if (q.a <= 0) { const k = q.n++ % 4; if (k === 0 || k === 2) { q.st = 'aim'; q.t = 0; } else if (k === 1) { q.st = 'spin'; q.t = 0; q.spin = 0; } else { q.a = 1.9 * bf; q.wall = { t: 0.7, gap: YM(40 + Math.floor(G.rand() * 4) * 24) }; } }
          }
        } else if (q.st === 'aim') {                       // announces the dive: trembles, lane lights up, then locks its height
          q.look = 1; if (q.t < 0.55) chase(95); if (q.t > 0.95) { q.st = 'dive'; q.t = 0; SND.sfx('dive'); }
        } else if (q.st === 'dive') { e.x -= 470 * Z * dt; if (Math.random() < dt * 40) G.part('honeyd', e.x + e.w, e.y + Math.random() * e.h, 40, 0, 0.4, 100); if (e.x < 6) { q.st = 'back'; q.t = 0; G.feel(0.4, 0.04); G.burst('waxp', 8, e.y + 10, 8, 120, 0.6, 200); } }
        else if (q.st === 'back') { if (q.t > 0.35) { e.y += (YM(46) - e.y) * Math.min(1, dt * 3); e.x += 210 * Z * dt; } if (e.x >= X0) { q.st = 'fight'; q.a = 0.7 * bf; q.look = 0; } }
        else if (q.st === 'spin') { q.look = 1; q.spin -= dt; if (q.spin <= 0) { q.spin = 0.17; for (let i = 0; i < 3; i++) { const a = q.t * 1.5 + i * 2.094; G.eshot('ering', e.x + e.w / 2, my, Math.cos(a) * 74 * bs, Math.sin(a) * 74 * bs); } if (L.snd <= 0) { SND.sfx('throw'); L.snd = 0.1; } } if (q.t > 2.3) { q.st = 'fight'; q.a = 0.9 * bf; q.look = 0; } }
        if (dt > 0) e.vyy = (e.y - y0) / dt;
        // comb wall: the safe gap is marked before the bullets start
        if (q.wall) { q.wall.t -= dt; if (q.wall.t <= 0) { for (let y = 30; y < GY - 6; y += 14) if (Math.abs(y - q.wall.gap) > 21) G.eshot('ball', mx + 6, y, -84 * bs, 0); SND.sfx('throw'); q.wallS = { gap: q.wall.gap, t: 1.6 }; q.wall = null; } }
        if (q.wallS) { q.wallS.t -= dt; if (q.wallS.t <= 0) q.wallS = null; }
        // honey globs stick, they do not hurt
        for (let i = q.glob.length - 1; i >= 0; i--) { const g = q.glob[i]; g.vy += 270 * dt; g.x += g.vx * dt; g.y += g.vy * dt; const on = !p.dead && p.evT <= 0 && g.x < p.x + p.w + 3 && g.x + 6 > p.x - 3 && g.y < p.y + p.h + 3 && g.y + 8 > p.y - 3; if (on) { p.sticky = 1.3; SND.sfx('web'); G.burst('honeyd', G.pcx(), G.pcy(), 6, 60, 0.5, 200); } if (on || g.y > GY - 6) { if (!on) { G.addObj('honey', g.x - 12); SND.sfx('glob'); } g.s.kill(); q.glob.splice(i, 1); } }
        // shield combs: orbit the queen, soak up shots, break one after the other
        for (let i = q.plates.length - 1; i >= 0; i--) { const c = q.plates[i], a = c.a + q.rot; c.x = e.x + e.w / 2 + Math.cos(a) * 42; c.y = my + Math.sin(a) * 36; for (const n of L.nuts) if (!n.gone && !n.raw && n.x < c.x + 11 && n.x + n.w > c.x - 11 && n.y < c.y + 11 && n.y + n.h > c.y - 11 && n.cb !== c) { n.cb = c; c.hp -= n.dmg; if (!n.pierce) n.gone = true; if (L.snd <= 0) { SND.sfx('wax'); L.snd = 0.07; } } if (c.hp <= 0) { G.burst('waxp', c.x, c.y, 10, 120, 0.7, 240); SND.sfx('waxbreak'); G.style(20, 'Wabe geknackt!'); G.dropAcorns(c.x, c.y, 2); c.s.kill(); q.plates.splice(i, 1); } }
        if (q.ph > 0 && q.ph < 3 && q.st === 'fight' && e.hp <= e.floor + 0.01) Q.phase(e, q.ph + 1);
      },
      draw(e, c0, time) {
        const q = e.q, s = e.spr, def = e.def, mad = q.ph === 3 || q.st === 'shift'; e.pop = Math.max(0, e.pop - 0.016); const k = e.pop / 0.18, shake = q.st === 'aim' || q.st === 'shift' ? Math.round(Math.sin(time * 70) * 1.5) : 0;
        s.set((mad ? 'bossQa' : 'bossQ') + (Math.floor(time * (q.st === 'dive' ? 22 : 11)) & 1)); s.sx = 1 + k * 0.08; s.sy = 1 - k * 0.08; s.mesh.visible = true; s.mesh.material = e.flash > 0 && Math.floor(time * 30) % 2 ? G.flashMat : G.atlasMat; s.pos(c0 + e.x + (e.kb || 0) + e.w / 2 - def.cx / 2 + shake, e.y + e.h / 2 - def.cy / 2); s.mesh.rotation.z = q.st === 'dive' ? 0.16 : q.look ? 0.05 * Math.sin(time * 20) : 0; e.kb *= 0.86;
        const on = q.st === 'aim'; q.lane.mesh.visible = on; if (on) { const L0 = e.x + 6; q.lane.sx = L0 / 16; q.lane.sy = 2; q.lane.mid(c0 + L0 / 2, e.y + e.h / 2); q.lane.mesh.material = G.laneMat; G.laneMat.opacity = 0.28 + 0.24 * Math.sin(time * 24); }
        q.bees.forEach((b, i) => { b.x -= b.v / 60; if (b.x < -30) { if (q.st !== 'intro' && i > 4) { b.s.mesh.visible = false; return; } b.x = G.VW + 20 + Math.random() * 60; b.y = 36 + Math.random() * 130; } b.s.set('wasp' + (Math.floor(time * 16 + i) & 1)); b.s.mid(c0 + b.x, b.y + Math.sin(time * 5 + b.p) * 5); });
        q.plates.forEach(c => { c.s.set('comb' + (c.hp > c.max * 0.66 ? 0 : c.hp > c.max * 0.33 ? 1 : 2)); c.s.mid(c0 + c.x, c.y); }); q.glob.forEach(g => { g.s.sc = 1.5; g.s.mid(c0 + g.x + 3, g.y + 4); });
        const w = q.wall || q.wallS, n = w ? 6 : 0; while (q.chev.length < 6) q.chev.push(flat('chev', 14)); q.chev.forEach((c, i) => { c.mesh.visible = i < n; if (i < n) { const x = (G.VW - 90) * (i + 0.5) / 6 - (time * 60) % 20; c.flip = false; c.mid(c0 + x, w.gap); c.sc = 1 + 0.25 * Math.sin(time * 12 - i); } });
      },
      end(e) {
        const q = e.q; q.lane.kill(); [q.plates, q.bees, q.glob].forEach(a => a.forEach(o => o.s.kill())); q.chev.forEach(c => c.kill()); G.env.gust = 0; G.setHive(false); G.setWeather('dusk'); G.L.slowmo = 1.3;
        for (let i = 0; i < 26; i++) { const x = e.x + Math.random() * e.w, y = e.y + Math.random() * e.h, f = G.part(i % 2 ? 'petp' : 'honeyd', x, y, (Math.random() - 0.5) * 220, -60 - Math.random() * 150, 1.8, 140); f.spin = (Math.random() - 0.5) * 9; }
        G.style(200); G.pop('Krone erbeutet!', G.VW / 2, 80, 'myth'); G.gainAcorns(25); if (SND.inten) SND.inten(1);
      }
    };
    G.BOSSM.queen = Q;
    return { stage: function () { G.env.gust = 0; if (SND.inten) SND.inten(1); } };
  });
})();
