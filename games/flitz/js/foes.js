// WildNutz – enemies of worlds 6 to 12. One entry per type in G.FOES: init(e, w) after spawning, upd(e, dt) every step,
// fr(e, time) picks the frame (0 / 1 or a frame name), draw(e, c0, time) for extras, die(e) when it is beaten; extra sprites e.spr2 and e.sb are freed by the engine.
// window.FOESEG: their formations for the stage scripts (buildWaves in game.js). Rule: every attack is announced, few bullets, all pink.
(function () {
  'use strict';
  const MODS = window.FLITZ_MODS || (window.FLITZ_MODS = []);
  // h: { add, n(a, b), M, top, bot, ry, I() } – same helpers as in buildWaves
  window.FOESEG = h => {
    const { add, n, M, top, bot, ry, I } = h, sp = (i, c) => top + 8 + (i + 0.5) * (bot - top - 20) / c;
    return {
      wisp(t) { const c = n(2, 4); for (let i = 0; i < c; i++) add(t + i * 0.9, 'wisp', sp(i, c), { ph: i * 1.7 }); for (let i = 0; i < n(1, 4); i++) add(t + 0.6 + i * 0.35, 'moth', M(70), { ph: i * 0.4 }); return 4; },
      owlet(t) { const c = n(1, 3); for (let i = 0; i < c; i++) add(t + i * 1.3, 'owlet', M(38 + i * 12)); for (let i = 0; i < n(1, 4); i++) add(t + 0.8 + i * 0.4, 'pplane', ry()); return 4.2; },
      dfly(t) { const c = n(2, 4); for (let i = 0; i < c; i++) add(t + i * 0.7, 'dfly', ry(), { ph: i }); return 3.6; },
      fish(t) { const c = n(2, 5); for (let i = 0; i < c; i++) add(t + i * 0.8, 'fish', 0, { ph: i }); for (let i = 0; i < n(1, 4); i++) add(t + 0.5 + i * 0.4, 'mosq', ry()); return 3.8; },
      pengu(t) { const c = n(2, 4); for (let i = 0; i < c; i++) add(t + i * 0.9, 'pengu', 0); for (let i = 0; i < n(1, 4); i++) add(t + 0.5 + i * 0.4, 'pplane', ry()); return 3.6; },
      snowm(t) { const c = n(1, 3); for (let i = 0; i < c; i++) add(t + i * 1.4, 'snowm', 0); for (let i = 0; i < n(2, 4); i++) add(t + 0.6 + i * 0.4, 'moth', M(60), { ph: i * 0.4 }); return 4; },
      spark(t) { const c = n(1, 3); for (let i = 0; i < c; i++) add(t + i * 1.1, 'spark', ry(), { ph: i }); for (let i = 0; i < n(1, 4); i++) add(t + 0.8 + i * 0.35, 'pplane', ry()); return 4; },
      sheep(t) { const c = n(1, 3); for (let i = 0; i < c; i++) add(t + i * 1.5, 'sheep', sp(i, c)); for (let i = 0; i < n(1, 3); i++) add(t + 1 + i * 0.4, 'wasp', ry()); return 4.4; },
      crane(t) { const c = n(2, 4); for (let i = 0; i < c; i++) add(t + i * 0.8, 'crane', sp((i * 2) % c, c)); return 3.8; },
      fstar(t) { const c = n(1, 3); for (let i = 0; i < c; i++) add(t + i * 1.2, 'fstar', sp(i, c), { ph: i * 0.4 }); for (let i = 0; i < n(1, 4); i++) add(t + 0.7 + i * 0.3, 'pplane', ry()); return 4.2; },
      hen(t) { const c = n(2, 4); for (let i = 0; i < c; i++) add(t + i * 0.9, 'hen', M(34 + (i * 13) % 34), { ph: i * 1.3 }); for (let i = 0; i < n(1, 3); i++) add(t + 0.6 + i * 0.4, 'wasp', ry()); return 4; },
      pigl(t) { const c = n(1, 3); for (let i = 0; i < c; i++) add(t + i * 1.4, 'pigl', sp(i, c), { ph: i }); for (let i = 0; i < n(1, 4); i++) add(t + 0.8 + i * 0.4, 'moth', M(70), { ph: i * 0.4 }); return 4.2; },
      parc(t) { const c = n(1, 3); for (let i = 0; i < c; i++) add(t + i * 1.2, 'parc', M(32 + i * 10), { ph: i }); for (let i = 0; i < n(1, 4); i++) add(t + 0.8 + i * 0.4, 'pplane', ry()); return 4.2; },
      mower(t) { const c = n(1, 3); for (let i = 0; i < c; i++) add(t + i * 1.5, 'mower', 0); for (let i = 0; i < n(1, 4); i++) add(t + 0.5 + i * 0.4, 'mosq', ry()); return 4; }
    };
  };
  MODS.push(function (G) {
    const Z = G.Z, GY = G.GROUND_Y, SC = G.SCROLL, clamp = G.clamp, SND = G.SND, YM = G.YM, rand = G.rand;
    const cy = e => e.y + e.h / 2, cx = e => e.x + e.w / 2, floor = e => { const d = e.def; return GY - (d.foot - d.cy) / 2 * e.sc - e.h / 2; };
    const warn = e => { e.pop = 0.18; if (G.L.snd <= 0) { SND.sfx('warn'); G.L.snd = 0.1; } };
    const mark = (e, c0, on) => { if (!e.spr2) e.spr2 = G.Spr.get('bosswarn', 36); e.spr2.mesh.visible = on && Math.floor(G.clock * 14) % 3 > 0; if (on) e.spr2.mid(c0 + cx(e), Math.max(26, e.y - 10)); };
    G.FOES = {
      wisp: {                                              // floats in slow waves and lets little lights sink
        init(e) { e.shoot = (0.9 + rand()) * e.fm; }, upd(e, dt) {
          const L = G.L, bs = L.def.bul; e.x -= e.sp * dt; e.y = clamp(e.by + Math.sin(e.t * 1.2 + e.ph) * 24, G.topY() + 2, GY - 26); e.shoot -= dt;
          if (e.shoot <= 0 && e.x < G.VW - 12 && e.x > 40) { e.shoot = 2.4 * e.fm + 0.5; e.pop = 0.18; for (let i = 0; i < (e.elite ? 4 : 2); i++) G.eshot('ering', cx(e), cy(e), (-52 - i * 16) * bs, (i & 1 ? 20 : -14) * bs); }
          if (Math.random() < dt * 7) { const q = G.part('tr_ice', cx(e) + 4, cy(e) - 2, 16, -14, 0.5, 0); q.shrink = 1; }
        } },
      owlet: {                                             // waits in the air, trembles, then swoops down in a curve and up again
        init(e) { e.tx = G.VW - (34 + rand() * 44) * Z; e.shoot = 1 + rand() * 0.8; }, upd(e, dt) {
          e.shoot -= dt; if (e.st === 0) { if (e.x > e.tx) e.x -= e.sp * 1.5 * dt; e.y = e.by + Math.sin(e.t * 2.4) * 5; if (e.shoot <= 0 && e.x <= e.tx + 3) { e.st = 1; e.shoot = 0.65; warn(e); } }
          else if (e.st === 1) { if (e.shoot <= 0) { e.st = 2; e.k = 0; e.x0 = e.x; e.ty = clamp(G.pcy() - e.h / 2, YM(64), GY - e.h - 8); SND.sfx('swoop'); } }
          else { e.k += dt / (e.elite ? 1.5 : 1.8); e.x = e.x0 - (e.x0 + 60) * e.k; e.y = e.by + (e.ty - e.by) * Math.sin(Math.min(1, e.k) * Math.PI); if (Math.random() < dt * 10) G.part('feath', cx(e) + 8, cy(e), 20, 20, 0.7, 40); if (e.k >= 1) e.x = -99; }
        }, fr: (e, t) => e.st === 2 ? 1 : Math.floor(t * 7) & 1, draw(e, c0, t) { mark(e, c0, e.st === 1); if (e.st === 1) e.spr.mesh.position.x += Math.round(Math.sin(t * 60)); } },
      dfly: {                                              // three quick dashes with a short stop in between, one shot per stop
        init(e, w) { e.st = 0; e.k = 0; e.tx = G.VW - (24 + rand() * 40) * Z; e.ty = w.y; }, upd(e, dt) {
          const bs = G.L.def.bul; if (e.st === 0) { const dx = e.tx - e.x, dy = e.ty - e.y, d = Math.hypot(dx, dy), v = Math.min(d, e.sp * 2.6 * dt); if (d > 1) { e.x += dx / d * v; e.y += dy / d * v; } else { e.st = 1; e.shoot = 0.75 * e.fm + 0.45; } }
          else { e.y += Math.sin(e.t * 12) * 6 * dt; const s0 = e.shoot; e.shoot -= dt; if (s0 > 0.25 && e.shoot <= 0.25) { e.pop = 0.18; G.fan('spike', e.x, cy(e), 108 * bs, e.elite ? 3 : 1, 0.5); } if (e.shoot <= 0) { e.k++; e.st = 0; e.tx = e.k > 2 ? -60 : clamp(e.x - (50 + rand() * 60) * Z, 40, G.VW - 30); e.ty = clamp(e.k > 2 ? e.y : YM(36 + rand() * 90), G.topY() + 4, GY - 24); } }
        }, fr: (e, t) => Math.floor(t * 22) & 1 },
      fish: {                                              // rings on the water, then a high jump with a spray at the top
        init(e) { e.x = G.VW * (0.5 + rand() * 0.42); e.y = GY + 8; e.shoot = 0.85; e.st = 0; e.spr.mesh.visible = false; }, upd(e, dt) {
          const g = 330 * Z; if (e.st === 0) { e.y = GY + 60; e.x -= SC * 0.4 * dt; e.shoot -= dt; if (Math.random() < dt * 26) G.part('drop', e.x + Math.random() * 18, GY + 1, (Math.random() - 0.5) * 40, -26, 0.35, 120); if (e.shoot <= 0) { const H = clamp(GY - G.pcy() + 16, 50 * Z, 128 * Z); e.st = 1; e.y = GY - 4; e.vy = -Math.sqrt(2 * g * H); e.vx = -(34 + rand() * 40) * Z; SND.sfx('splash'); G.burst('drop', e.x + 9, GY, 9, 90, 0.5, 260); } }
          else { const v0 = e.vy; e.vy += g * dt; e.x += e.vx * dt; e.y += e.vy * dt; if (v0 < 0 && e.vy >= 0) { e.pop = 0.18; const bs = G.L.def.bul; G.fan('spike', e.x, cy(e), 92 * bs, e.elite ? 5 : G.L.i >= 30 ? 3 : 2, 0.6); } if (e.vy > 0 && e.y > GY + 2) { G.burst('drop', e.x + 9, GY, 8, 80, 0.5, 260); e.x = -99; } }
        }, fr: (e, t) => Math.floor(t * 10) & 1, draw(e, c0) { e.spr.mesh.visible = e.st === 1; e.spr.mesh.rotation.z = e.st ? clamp(e.vy / (260 * Z), -1, 1) * 0.9 : 0; } },
      pengu: {                                             // slides over the ice, ducks, then jumps at the plane
        init(e) { e.y = e.gy = floor(e); e.st = 0; e.shoot = 0; }, upd(e, dt) {
          if (e.st === 0) { e.x -= (SC + e.sp) * dt; if (Math.random() < dt * 16) G.part('snowf', e.x + e.w, e.y + e.h, 40, -20 - Math.random() * 20, 0.4, 120); if (!e.done && e.x - G.P.x < 118 * Z && e.x > G.P.x + 30) { e.st = 1; e.shoot = 0.45; e.done = true; warn(e); } }
          else if (e.st === 1) { e.x -= SC * dt; e.shoot -= dt; if (e.shoot <= 0) { const g = 420 * Z, H = clamp(e.gy - G.pcy() + 4, 26 * Z, 120 * Z); e.vy = -Math.sqrt(2 * g * H); e.vx = -(SC + 70 * Z); e.st = 2; e.g2 = g; SND.sfx('jump'); } }
          else { e.vy += e.g2 * dt; e.x += e.vx * dt; e.y += e.vy * dt; if (e.y >= e.gy) { e.y = e.gy; e.st = 0; e.pop = 0.18; G.burst('snowf', cx(e), e.y + e.h, 5, 60, 0.4, 160); if (e.elite) G.ring('ball', cx(e), cy(e), 70, 8, 0.2); } }
        }, fr: (e, t) => e.st === 2 ? 1 : Math.floor(t * 6) & 1, draw(e, c0) { mark(e, c0, e.st === 1); e.spr.mesh.rotation.z = e.st === 2 ? clamp(-e.vy / (300 * Z), -0.6, 0.6) * -1 : 0; } },
      snowm: {                                             // throws snowballs in an arc
        init(e) { e.y = e.gy = floor(e); e.shoot = (0.9 + rand() * 0.8) * e.fm + 0.4; }, upd(e, dt) {
          e.x -= SC * dt; e.shoot -= dt; if (e.shoot <= 0 && e.x < G.VW - 10 && e.x > 40) { e.shoot = 2.2 * e.fm + 0.6; e.pop = 0.18; const g = 300, vy = -165, dy = (G.pcy() - e.y) / Z, D = vy * vy + 2 * g * dy, tt = D > 0 ? (-vy + Math.sqrt(D)) / g : -vy / g, vx = clamp((G.pcx() - cx(e)) / Z / Math.max(0.3, tt), -190, 30), c = e.elite ? 3 : 2; for (let i = 0; i < c; i++) G.eshot('ball', e.x - 2, e.y, vx - i * 34, vy - i * 16, g); SND.sfx('throw'); }
        }, fr: e => e.shoot < 0.45 ? 1 : 0 },
      spark: {                                             // blinks from place to place, a sign shows where it will be next
        init(e, w) { e.st = 0; e.k = 0; e.tx = G.VW - (30 + rand() * 60) * Z; e.ty = w.y; e.x = e.tx; e.y = e.ty; e.shoot = 0.6; e.st = 2; e.hid = true; SND.sfx('warn'); }, upd(e, dt) {
          const bs = G.L.def.bul; e.shoot -= dt;
          if (e.st === 2) { e.y = -60; if (e.shoot <= 0) { e.st = 0; e.hid = false; e.x = e.tx; e.y = e.by = e.ty; e.shoot = 1.15 * e.fm + 0.55; e.pop = 0.18; G.burst('spark', cx(e), cy(e), 6, 70, 0.35); SND.sfx('zap'); } }
          else { e.y = e.by + Math.sin(e.t * 5) * 3; if (e.shoot <= 0.35 && !e.hot) { e.hot = true; e.pop = 0.18; if (e.k & 1) G.ring('ering', cx(e), cy(e), 72 * bs, e.elite ? 10 : 6, e.t); else G.fan('ball', e.x, cy(e), 100 * bs, e.elite ? 5 : 2, 0.4); } if (e.shoot <= 0) { e.hot = false; e.k++; G.burst('spark', cx(e), cy(e), 6, 70, 0.35); if (e.k > 3) { e.x = -99; return; } e.st = 2; e.shoot = 0.6; e.tx = clamp(G.VW * (0.5 + rand() * 0.42), 60, G.VW - 30); e.ty = YM(38 + rand() * 80); } }
        }, fr: (e, t) => Math.floor(t * 12) & 1, draw(e, c0, t) { e.spr.mesh.visible = !e.hid && e.st !== 2; if (!e.spr2) e.spr2 = G.Spr.get('bosswarn', 36); const on = e.st === 2; e.spr2.mesh.visible = on; if (on) { e.spr2.sc = 1 + 0.25 * Math.sin(t * 20); e.spr2.mid(c0 + e.tx + e.w / 2, e.ty + e.h / 2); } } },
      sheep: {                                             // a fat cloud; when it bursts, two lambs hop on
        upd(e, dt) { e.x -= e.sp * dt; e.y = e.by - Math.abs(Math.sin(e.t * 1.9)) * 12; }, fr: (e, t) => Math.floor(t * 4) & 1,
        die(e) { if (e.x < 10 || G.L.boss && G.L.enemies.length > 8) return; for (let i = 0; i < 2; i++) { const l = G.spawnFly({ type: 'lamb', y: e.y + i * 12 - 4, ph: i * 1.4 }); if (l) { l.x = e.x + 6; l.up = i ? 1 : -1; } } SND.sfx('pop'); G.burst('puff', cx(e), cy(e), 6, 60, 0.6); } },
      lamb: { upd(e, dt) { e.x -= e.sp * dt; e.by = clamp(e.by + (e.up || 0) * 22 * dt, G.topY() + 6, GY - 26); e.y = e.by - Math.abs(Math.sin(e.t * 4 + e.ph)) * 14; }, fr: (e, t) => Math.floor(t * 8) & 1 },
      crane: {                                             // glides in, folds into a dart and shoots along a straight line
        init(e) { e.tx = G.VW - (30 + rand() * 50) * Z; e.shoot = 0.6 + rand() * 0.7; }, upd(e, dt) {
          e.shoot -= dt; if (e.st === 0) { if (e.x > e.tx) e.x -= e.sp * 1.4 * dt; e.y = e.by + Math.sin(e.t * 2) * 7; if (e.shoot <= 0 && e.x <= e.tx + 3) { e.st = 1; e.shoot = 0.6; warn(e); } }
          else if (e.st === 1) { const a = Math.atan2(G.pcy() - cy(e), G.pcx() - cx(e)); if (e.shoot > 0.2 || e.a === undefined) e.a = a; if (e.shoot <= 0) { e.st = 2; SND.sfx('dive'); } }
          else { const v = (e.elite ? 330 : 280) * Z; e.x += Math.cos(e.a) * v * dt; e.y += Math.sin(e.a) * v * dt; if (Math.random() < dt * 20) G.part('papr', cx(e) + 6, cy(e), 30, 0, 0.5, 60); if (e.y < -40 || e.y > GY + 6) { if (e.y > GY) G.burst('papr', cx(e), GY - 2, 5, 60, 0.5, 200); e.x = -99; } }
        }, fr: (e, t) => e.st ? 'crane2' : Math.floor(t * 6) & 1, draw(e, c0, t) { mark(e, c0, e.st === 1); e.spr.mesh.rotation.z = e.st ? Math.PI - e.a : 0; if (e.st === 1) e.spr.mesh.position.x += Math.round(Math.sin(t * 60)); } },
      fstar: {                                             // turns and fires a cross, the next one is rotated
        init(e) { e.shoot = 1.1 * e.fm + 0.4; e.k = 0; }, upd(e, dt) {
          const bs = G.L.def.bul; if (e.life < 9 && e.x < G.VW - 60 * Z) e.x -= e.sp * 0.25 * dt; else e.x -= e.sp * dt; e.y = e.by + Math.sin(e.t * 1.3 + e.ph) * 14; e.shoot -= dt; if (e.shoot <= 0 && e.x < G.VW - 14) { e.shoot = 2 * e.fm + 0.7; e.pop = 0.18; G.ring('ering', cx(e), cy(e), 76 * bs, e.elite ? 8 : 4, (e.k++ & 1) * Math.PI / 4 + Math.PI / 4); }
        }, fr: e => e.shoot < 0.4 ? 1 : 0, draw(e, c0, t) { e.spr.mesh.rotation.z = Math.round(e.t * (e.shoot < 0.4 ? 6 : 1.4) * 4) / 4; } },
      hen: {                                               // flutters up and down across the picture and lays eggs on the way
        init(e) { e.shoot = 0.8 + rand() * e.fm; }, upd(e, dt) {
          e.x -= e.sp * dt; e.y = clamp(e.by + Math.sin(e.t * 3 + e.ph) * 13, G.topY() + 2, GY - 30); e.shoot -= dt;
          if (e.shoot <= 0 && e.x < G.VW - 16 && e.x > 30) { e.shoot = 1.9 * e.fm + 0.6; e.pop = 0.18; for (let i = 0; i < (e.elite ? 3 : 1); i++) G.eshot('egg', cx(e), e.y + e.h, -30 - i * 34, -30, 230); G.part('feaw', cx(e), cy(e), 20, -20, 0.8, 50); if (G.L.snd <= 0) { SND.sfx('glob'); G.L.snd = 0.08; } }
        }, fr: (e, t) => Math.floor(t * 9 + e.ph) & 1, die(e) { G.burst('feaw', cx(e), cy(e), 7, 90, 0.9, 60); } },
      pigl: {                                              // a fat pig on tiny wings: breathes in, then snorts and is pushed back
        init(e) { e.shoot = (1 + rand()) * e.fm + 0.5; }, upd(e, dt) {
          const bs = G.L.def.bul; e.x -= (e.shoot < 0.5 ? 4 : e.sp) * dt; e.k = Math.max(0, (e.k || 0) - dt * 120); e.x += e.k * dt; e.y = clamp(e.by + Math.sin(e.t * 1.6 + e.ph) * 16, G.topY() + 2, GY - 26); const s0 = e.shoot; e.shoot -= dt; if (s0 > 0.5 && e.shoot <= 0.5 && e.x < G.VW - 8) warn(e);
          if (e.shoot <= 0 && e.x > 30) { e.shoot = 2.3 * e.fm + 0.9; if (e.x < G.VW - 10) { e.pop = 0.18; e.k = 70; G.fan('ball', e.x, cy(e) + 2, 92 * bs, e.elite ? 5 : 3, 0.7); G.burst('puff', e.x - 2, cy(e), 3, 40, 0.4); SND.sfx('throw'); } }
        }, fr: (e, t) => Math.floor(t * 10) & 1, draw(e) { const k = e.shoot < 0.5 && e.shoot > 0 ? 1 - e.shoot / 0.5 : 0; if (k) { e.spr.sx = e.spr.sy = 1 + k * 0.16; } } },
      parc: {                                              // a delivery drone: hovers above the plane, blinks, lets the parcel fall. Shot down first, the parcel is yours
        init(e) { e.tx = G.VW * (0.5 + rand() * 0.34); e.shoot = 1.3; e.box = true; e.b = null; }, upd(e, dt) {
          if (e.b) { const b = e.b; b.vy += 380 * Z * dt; b.y += b.vy * dt; b.x -= SC * 0.2 * dt; const p = G.P; if (!p.dead && G.hit(p, b)) { G.flyHurt('shot'); b.y = GY; } if (b.y > GY - 12) { G.burst('papr', b.x + 8, GY - 6, 6, 80, 0.6, 200); if (G.L.snd <= 0) { SND.sfx('hit'); G.L.snd = 0.06; } if (e.sb) { e.sb.kill(); e.sb = null; } e.b = null; } }
          e.y = e.by + Math.sin(e.t * 3 + e.ph) * 3; if (e.st === 0) { const d = clamp(e.tx - e.x, -1, 1); e.x += (Math.abs(e.tx - e.x) > 2 ? d * e.sp * 1.5 : 0) * dt; if (Math.abs(e.tx - e.x) < 4) { e.st = 1; e.shoot = 0.7; } }
          else if (e.st === 1) { const d = clamp(G.pcx() + 14 - cx(e), -1, 1); if (e.shoot > 0.35) e.x += d * 60 * Z * dt; e.shoot -= dt; if (e.shoot <= 0) { e.st = 2; e.pop = 0.18; e.box = false; e.b = { x: cx(e) - 8, y: e.y + e.h, w: 16, h: 13, vy: 20 }; SND.sfx('glob'); } }
          else e.x -= e.sp * 1.4 * dt; if (e.x < -30 && e.b) e.x = -29; if (e.x < -60) e.x = -99;
        }, fr: (e, t) => Math.floor(t * 24) & 1, draw(e, c0) { mark(e, c0, e.st === 1); const on = e.box || e.b; if (on && !e.sb) e.sb = G.Spr.get('parcel', 19); if (e.sb) { e.sb.mesh.visible = !!on; if (e.b) e.sb.mid(c0 + e.b.x + 8, e.b.y + 6); else if (e.box) e.sb.mid(c0 + cx(e), e.y + e.h + 9); } },
        die(e) { if (e.box) { G.burst('papr', cx(e), e.y + e.h, 8, 90, 0.7, 160); G.dropAcorns(cx(e), e.y + e.h, 3); if (rand() < 0.18) G.flyItem(['honey', 'bag', 'cookie'][Math.floor(rand() * 3)], cx(e), e.y + e.h, { vy: -30 }); } } },
      mower: {                                             // drives along the ground and throws grass clippings up in a fan
        init(e) { e.y = floor(e); e.shoot = 1 + rand() * e.fm; }, upd(e, dt) {
          const bs = G.L.def.bul; e.x -= (SC + e.sp) * dt; e.shoot -= dt; if (Math.random() < dt * 12) G.part('grass', e.x + e.w, e.y + e.h - 4, 40, -40 - Math.random() * 30, 0.5, 200);
          if (e.shoot <= 0 && e.x < G.VW - 8 && e.x > 24) { e.shoot = 2.1 * e.fm + 0.7; e.pop = 0.18; const c = e.elite ? 5 : 3; for (let i = 0; i < c; i++) { const a = -Math.PI / 2 - 0.75 + i * 1.1 / (c - 1); G.eshot('spike', e.x + 6, e.y - 2, Math.cos(a) * 88 * bs, Math.sin(a) * 88 * bs); } SND.sfx('throw'); }
        }, fr: e => e.shoot < 0.5 ? 1 : 0, draw(e, c0, t) { if (e.shoot < 0.5) e.spr.mesh.position.x += Math.round(Math.sin(t * 60)); } }
    };
    return {};
  });
})();
