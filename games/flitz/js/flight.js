// WildNutz – flight feel: evade (barrel roll / dash), perfect dodge, swoop, low flying, faces and tail of the pilot, visible damage,
// wing trails, speed lines, take-off and victory loop. One button for all evading: what happens depends on how you fly.
(function () {
  'use strict';
  const MODS = window.FLITZ_MODS || (window.FLITZ_MODS = []);
  const TUNE = {                                          // all numbers in one place
    cd: 1.9, roll: { dur: 0.46, hop: 74 }, dash: { dur: 0.27, sp: 330 },
    perfect: 0.3, perfectMeter: 5, perfectSlow: 0.4,      // a hit within the first 0.3 s of an evade is a perfect dodge
    swoop: { build: 1.2, min: 0.85, dur: 0.6, r: 38 }, low: 26, unhurt: 20
  };
  MODS.push(function (G) {
    const THREE = G.THREE, Z = G.Z, clamp = G.clamp, GY = G.GROUND_Y; let evAge = 9, gotP = false, swCd = 0, lowT = 0, calmT = 0, dl0 = -1, wake = 0, ring = null, sndT = 0, calm = 1;
    // two thin wing trails, one draw call
    const TN = 12, tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(TN * 4 * 3), 3)); const tm = new THREE.LineSegments(tg, new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.5, depthTest: false, depthWrite: false })); tm.renderOrder = 27; tm.frustumCulled = false; tm.visible = false; G.scene.add(tm);
    // speed lines
    const SN = 9, sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SN * 2 * 3), 3)); const sm = new THREE.LineSegments(sg, new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, depthTest: false, depthWrite: false })); sm.renderOrder = 13; sm.frustumCulled = false; G.scene.add(sm); const sl = []; for (let i = 0; i < SN; i++) sl.push({ x: Math.random() * 600, y: 20 + Math.random() * 180, l: 20 + Math.random() * 30, v: 0.8 + Math.random() * 0.5 }); let slA = 0;
    const face = (f, t, pr) => { const p = G.P; if (p.faceT > 0 && (p.fpr || 0) > (pr || 0)) return; p.face = f; p.faceT = t; p.fpr = pr || 0; };

    return {
      stage: function () { evAge = 9; gotP = false; swCd = 0; lowT = 0; dl0 = -1; ring = null; tm.visible = false; G.P.intro = G.state === 'menu' ? 0 : 1.1; },
      evade: function () {
        const p = G.P; if (p.dead || G.L.endT > 0) return; if (p.evCd > 0 || (G.L.skill && (G.L.skill.hold || G.L.skill.id === 'sk_dash'))) { G.SND.sfx('deny'); return; }
        const fast = G.inp.right || p.vx > 75; p.ev = fast ? 'dash' : 'roll'; const q = TUNE[p.ev]; p.evT = p.evD = q.dur; p.evCd = (TUNE.cd - 0.15 * G.lv('turbo')) * (p.evK || 1); evAge = 0; gotP = false; p.evDir = p.vy2 < -25 || G.inp.up ? -1 : p.vy2 > 25 || G.inp.down ? 1 : 0;
        if (fast) { p.pushX = Math.max(p.pushX, TUNE.dash.sp * Z); for (let i = 0; i < 2; i++) { const g = G.part('gustl', p.x - 34 - i * 12, p.y - 6 + i * 6, -60, 0, 0.24, 0); g.spr.mesh.renderOrder = 28; } G.SND.sfx('dash'); }
        else { p.pushY += p.evDir * TUNE.roll.hop * Z * 1.4; G.SND.sfx('roll'); if (ring) ring.forEach(s => s.kill()); ring = [G.Spr.get('roll0', 29), G.Spr.get('roll1', 32)]; }
        G.stat('evades'); face(5, q.dur + 0.1, 2); p.pop = 0.18;
      },
      // a bullet or enemy that would have hit during an evade
      dodged: function () {
        const p = G.P, L = G.L; if (gotP || evAge > TUNE.perfect) return; gotP = true; L.slowmo = Math.max(L.slowmo, TUNE.perfectSlow); G.addMeter(TUNE.perfectMeter); G.comboUp(3); G.style(60, 'Perfekt!', 'perf'); p.evCd *= 0.45; p.inv = Math.max(p.inv, 0.35);
        G.SND.sfx('perfect'); G.stat('perfect'); G.flashFx('quick'); for (let i = 0; i < 3; i++) { const q = G.part('ring' + i, G.pcx() - 18, G.pcy() - 18, 0, 0, 0.16 + i * 0.09, 0); q.max = 0.16 + i * 0.09; } G.burst('tr_star', G.pcx(), G.pcy(), 8, 120, 0.5); face(7, 0.8, 3);
      },
      graze: function (s) { G.style(8); G.addMeter(0.35); G.stat('graze'); G.part('tr_star', (s.x + G.pcx()) / 2, s.y, 0, -12, 0.25, 0).shrink = 1; G.SND.sfx('graze'); },
      hurt: function () { face(3, 0.75, 4); for (let i = 0; i < 6; i++) G.part('scrap', G.pcx() - 3, G.pcy() - 3, -40 + Math.random() * 70, -60 + Math.random() * 70, 0.7, 200).spin = 8 * (Math.random() - 0.5); calmT = 0; },
      kill: function (e) { const L = G.L; L.multi = L.multiT > 0 ? L.multi + 1 : 1; L.multiT = 0.3; L.score += 10 * L.mult; if (L.multi === 3) G.style(30, 'Dreifach!'); else if (L.multi === 6) G.style(80, 'Feuerwerk!', 'big'); if (e.elite) G.style(60); },
      fly: function (dt, dx, dy) {
        const p = G.P, L = G.L; p.evCd -= dt; evAge += dt; swCd -= dt; p.sticky -= dt; p.wetT -= dt; p.swT -= dt; p.faceT -= dt; L.multiT -= dt;
        if (dt > 0) { const k = Math.min(1, dt * 14); p.vx += ((p.x - p.lx) / dt - p.vx) * k; p.vy2 += (p.tilt * 120 * Z - p.vy2) * k; } p.lx = p.x;
        const want = p.sticky > 0 ? 0.45 : p.wetT > 0 ? 0.72 : 1; p.slowK += (want - p.slowK) * Math.min(1, dt * 8);
        if (p.evT > 0) {
          p.evT -= dt; const k = 1 - p.evT / p.evD; p.roll = p.ev === 'roll' ? k * 6.283 : 0;
          if (p.ev === 'dash') { for (const e of L.enemies.slice()) if (!e.gone && e.type !== 'boss' && !(e.orb > 0) && e.x < p.x + p.w + 14 && e.x + e.w > p.x - 4 && e.y < p.y + p.h + 8 && e.y + e.h > p.y - 8) { e.orb = 0.3; G.hitEnemy(e, 5 * p.dmgMul * G.hpScale()); G.feel(0.12, 0.02); } if (Math.random() < dt * 60) { const g = G.part('ghostplane', p.x - 18, p.y - 14, -40, 0, 0.16, 0); g.spr.mesh.renderOrder = 28; } }
          if (p.evT <= 0) { p.roll = 0; p.inv = Math.max(p.inv, 0.08); }
        } else p.roll = 0;
        // swoop: falling builds momentum, pulling up releases it as a gust that sweeps bullets away
        const v = p.vy2 / Z; if (v > 45) p.mom = Math.min(1, p.mom + dt * TUNE.swoop.build * Math.min(1.4, v / 80)); else p.mom = Math.max(0, p.mom - dt * 1.3);
        if (p.mom > TUNE.swoop.min && v < -30 && swCd <= 0) { p.mom = 0; swCd = 4; p.swT = TUNE.swoop.dur; const r = TUNE.swoop.r * Z; G.eatShots(q => Math.hypot(q.x - G.pcx() - 10, q.y - G.pcy()) < r); G.addMeter(1); G.style(20, 'Aufschwung!'); G.SND.sfx('swoop'); const g = G.part('ring2', G.pcx() - 18, G.pcy() - 18, 0, 0, 0.26, 0); g.max = 0.26; G.stat('swoops'); }
        // low flying brushes the grass
        if (p.y + p.h > GY - TUNE.low) { lowT += dt; wake -= dt; if (wake <= 0) { wake = 0.05; G.part(L.th.deco === 'garden' ? 'pxg' : 'px', p.x + Math.random() * 14, GY - 1, -60 - Math.random() * 40, -40 - Math.random() * 40, 0.35, 220); } if (lowT > 1.1) { lowT = 0; G.style(12, 'Tiefflug!'); G.stat('low'); } } else lowT = 0;
        L.noHurt += dt; if (L.noHurt > TUNE.unhurt) { L.noHurt = 0; if (L.L20 = (L.L20 || 0) + 1) G.style(50, 'Unantastbar!'); }
        if (p.dl >= 3 && Math.random() < dt * 9) { const q = G.part('smoke', p.x - 6, p.y - 4, -50, -22, 0.55, 0); q.shrink = 0.9; }
      },
      draw: function (dt, time, c0) {
        const p = G.P, L = G.L, play = G.state === 'play'; if (!p) return;
        // damage picture follows the hearts
        const hr = p.hp / p.maxhp, d = p.dead ? 3 : hr >= 0.99 ? 0 : hr > 0.6 ? 1 : hr > 0.34 ? 2 : 3; if (d !== p.dl) { if (dl0 >= 0 && d < p.dl && play) { G.burst('bonus', G.pcx(), G.pcy(), 5, 60, 0.6); G.SND.sfx('repair'); p.pop = 0.18; face(7, 0.7, 2); } p.dl = d; dl0 = d; } else dl0 = d;
        // take-off, victory loop
        p.ox = p.oy = p.rot = 0;
        if (p.intro > 0 && play) { p.intro -= dt; const k = 1 - Math.max(0, p.intro) / 1.1, e = 1 - Math.pow(1 - k, 3); p.ox = -(1 - e) * (p.x + 60); p.oy = (1 - e) * 46 * Math.cos(k * 3); p.rot = (1 - e) * 0.5; }
        if (L.endT > 0 && !p.dead) { const T = 2, k = clamp(1 - L.endT / T, 0, 1); p.face = 7; p.faceT = 0.2; if (k < 0.62) { const a = k / 0.62 * 6.283; p.ox = Math.sin(a) * 30; p.oy = -(1 - Math.cos(a)) * 27; p.rot = a; } else { const q = (k - 0.62) / 0.38; p.ox = q * q * (G.VW + 80); p.oy = -q * 20; p.rot = 0.12; } if (Math.random() < dt * 40) G.part('tr_star', G.pcx() + p.ox, G.pcy() + p.oy, -20, 10, 0.5, 0); }
        // face: what is happening right now?
        if (!p.dead && play) {
          if (!(p.faceT > 0)) {
            p.fpr = 0; let f = 0, near = false; for (let i = 0; i < L.shots.length; i++) { const s = L.shots[i]; if (Math.abs(s.x - p.x - 14) < 34 && Math.abs(s.y - G.pcy()) < 18) { near = true; break; } }
            if (L.glee > 0) { f = 7; L.glee -= dt; } else if (L.surprise > 0) { f = 4; L.surprise -= dt; } else if (near) f = 4; else if (L.skill || p.mom > 0.6 || p.swT > 0) f = 5; else if (p.hp <= 1 && p.maxhp > 1) f = 6; else if (p.vx > 60) f = 8; else if (time % 2.7 > 2.56) f = 1; else if (p.vy2 < -40) f = 9; else if (time % 7 > 6.2) f = 2; else f = Math.sin(time * 2.2) > 0.72 ? 9 : 0; p.face = f;
          }
        } else p.face = p.dead ? 3 : p.faceT > 0 ? p.face : time % 2.7 > 2.56 ? 1 : Math.sin(time * 2) > 0.7 ? 9 : 0;
        // barrel roll rings
        if (ring) { const on = p.evT > 0 && p.ev === 'roll'; if (!on) { ring.forEach(s => s.kill()); ring = null; } else { const k = 1 - p.evT / p.evD; ring.forEach((s, i) => { s.sc = 0.7 + 0.5 * Math.sin(k * 3.14); s.sy = 0.5 + 0.7 * Math.abs(Math.cos(k * 6.3 + i)); s.mid(c0 + G.pcx(), G.pcy() - 3); }); } }
        // trails
        const sp = Math.min(1, (Math.abs(p.vy2) / Z + Math.max(0, p.vx) / Z) / 110 + (p.swT > 0 ? 0.6 : 0) + (p.evT > 0 ? 0.8 : 0) + p.mom * 0.5); tm.visible = play && !p.dead && sp > 0.25 && !G.low();
        if (tm.visible) { tm.material.opacity = sp * 0.55; const a = tg.attributes.position; for (let k = 0; k < TN; k++) for (let w = 0; w < 2; w++) { const h = i => { const j = (p.hi - i * 4) & 127; return [p.hist[j] || p.x, p.hist[j + 1] || p.y]; }, A = h(k), B = h(k + 1), oy = w ? 6 : -1, j = (k * 2 + w) * 2; a.setXYZ(j, c0 + A[0] + 2 - k * 5, -A[1] - oy, 0); a.setXYZ(j + 1, c0 + B[0] + 2 - (k + 1) * 5, -B[1] - oy, 0); } a.needsUpdate = true; }
        const fastA = p.evT > 0 || p.swT > 0 || (L.skill && L.skill.id === 'sk_dash') || L.endT > 0 && L.endT < 0.8 ? 0.55 : p.vx > 90 ? 0.22 : 0; slA += (fastA - slA) * Math.min(1, dt * 9); sm.visible = slA > 0.03 && !G.low(); if (sm.visible) { sm.material.opacity = slA; const a = sg.attributes.position; sl.forEach((q, i) => { q.x -= 620 * q.v * dt; if (q.x < -60) { q.x = G.VW + 30; q.y = 16 + Math.random() * 186; } a.setXYZ(i * 2, c0 + q.x, -Math.round(q.y) - 0.5, 0); a.setXYZ(i * 2 + 1, c0 + q.x + q.l, -Math.round(q.y) - 0.5, 0); }); a.needsUpdate = true; }
        // wind in the ears, rain, and music that thins out while the sky is calm
        if (play && (sndT -= dt) <= 0) { sndT = 0.2; G.SND.amb('wind', p.dead ? 0 : 0.25 + sp * 0.75); G.SND.amb('rain', G.env.wet); if (!L.boss) { calm += ((L.enemies.length >= 3 || L.shots.length > 2 ? 1 : 0.4) - calm) * 0.12; G.SND.inten(calm); } }
      },
      info: () => ({ evAge: evAge, gotP: gotP })
    };
  });
})();
