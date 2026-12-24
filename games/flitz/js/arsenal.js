// WildNutz – the main weapon: 20 newer guns, and the conversions that rebuild whichever gun was chosen before the flight.
// The gun itself never changes in the air. Every conversion (POWERUPS cat 'm') changes its shots visibly: colour, number, path, effect.
// Damage is budgeted: extras (twins, fan, rain ...) share a fixed percentage of the volley's damage, so many small shots are not stronger.
(function () {
  'use strict';
  (window.FLITZ_MODS || (window.FLITZ_MODS = [])).push(G => {
    const Z = G.Z, shot = G.shot, part = G.part, clamp = G.clamp, GY = G.GROUND_Y, SND = G.SND, lv = G.lv, TAU = Math.PI * 2, K = G.SHOTK, HIT = G.HITK, R = G.SKROT;
    const quiet = (n, t) => { if (G.L.snd <= 0) { SND.sfx(n); G.L.snd = t || 0.06; } };
    const rows = [[0], [-4, 4], [-6, 0, 6]], ang = (f, a, v, o) => shot(Object.assign({ f: f, vx: Math.cos(a) * v, vy: Math.sin(a) * v }, o));
    function nearest(x, y, bossToo) { let b = null, bd = 1e9; for (const e of G.L.enemies) { if (e.gone || e.x > G.VW || e.hid || !bossToo && e.type === 'boss') continue; const d = Math.hypot(e.x + e.w / 2 - x, (e.y + e.h / 2 - y) * 1.3); if (d < bd) { bd = d; b = e; } } return b; }
    function steer(n, e, sp, k) { const tx = e.x + e.w / 2 - n.x - n.w / 2, ty = e.y + e.h / 2 - n.y - n.h / 2, l = Math.hypot(tx, ty) || 1; n.vx += (tx / l * sp - n.vx) * k; n.vy += (ty / l * sp - n.vy) * k; }
    function area(x, y, r, dmg, src, not) { for (const e of G.L.enemies.slice()) if (!e.gone && e !== not && e.x < G.VW && Math.hypot(clamp(x, e.x, e.x + e.w) - x, clamp(y, e.y, e.y + e.h) - y) < r) G.hitEnemy(e, dmg, src, true); }

    // ---------------------------------------------------------------- the 20 newer guns: (x, y, wl 1..3, gp = row gap factor) -> seconds to the next volley
    Object.assign(G.GUNS, {
      pea(x, y, wl, gp) { const p = G.P; p.heat = Math.min(1, (p.heat || 0) + 0.03); rows[wl - 1].forEach((o, i) => shot({ f: 'peab', x: x, y: y + o * gp + (G.rand() - 0.5) * 3, w: 6, h: 6, vx: 290, vy: (G.rand() - 0.5) * 22, dmg: 0.62 })); return 0.15 - 0.062 * p.heat; },
      rubber(x, y, wl) { (wl === 1 ? [-0.5, 0.35] : wl === 2 ? [-0.6, 0, 0.6] : [-0.75, -0.3, 0.3, 0.75]).forEach(a => { const n = ang('rubb', a, 235, { x: x, y: y - 2, w: 9, h: 9, dmg: 1.35, kind: 'rub', life: 3.4 }); if (n) { n.left = 3; } }); return 0.44; },
      dart(x, y, wl, gp) { (wl < 3 ? [0] : [-6 * gp, 6 * gp]).forEach(o => { for (let i = 0; i < (wl === 1 ? 3 : 4); i++) shot({ f: 'dartb', x: x - i * 15, y: y + 1 + o, w: 13, h: 4, vx: 400, dmg: 0.85 }); }); return wl === 1 ? 0.42 : 0.38; },
      snowb(x, y, wl, gp) { rows[wl - 1].forEach(o => { const n = shot({ f: 'snowbl', x: x, y: y - 2 + o * 1.6 * gp, w: 9, h: 9, vx: 190, vy: o * 3, dmg: 1.5, kind: 'snow', ice: true }); if (n) { n.d0 = n.dmg; n.wa = n.w; } }); return 0.4; },
      cards(x, y, wl) { const c = wl === 1 ? [-1, 1] : wl === 2 ? [-1, 1, 0] : [-1, 1, -0.5, 0.5]; c.forEach((s, i) => shot({ f: 'cardb' + i % 2, x: x, y: y - 3, w: 8, h: 10, vx: 235, dmg: 1.35, kind: 'card', pierce: true, ph: s, by: y - 3 })); return 0.5; },
      fishb(x, y, wl) { const c = 3 + wl; for (let i = 0; i < c; i++) shot({ f: 'fishs', x: x - (i % 3) * 11, y: y + (i - (c - 1) / 2) * 7, w: 10, h: 6, vx: 225 + i % 2 * 14, dmg: 0.82 + 0.12 * wl, kind: 'fish', ph: i * 0.7 }); return 0.5; },
      needle(x, y, wl, gp) { const p = G.P; p.nd = ((p.nd | 0) + 1) % 4; const o = [-4, 3, -1, 5][p.nd]; (wl === 1 ? [0] : wl === 2 ? [-5, 5] : [-9, 0, 9]).forEach(q => shot({ f: 'needb', x: x, y: y + 1 + o + q * gp, w: 12, h: 3, vx: 390, dmg: 0.62 })); return 0.115; },
      marble(x, y, wl, gp) { rows[wl - 1].forEach(o => shot({ f: 'marb', x: x, y: y - 1 + o * 1.5 * gp, w: 9, h: 9, vx: 240, dmg: 1.75, kind: 'mar' })); shot({ f: 'marb', x: x - 4, y: y + 4, w: 9, h: 9, vx: 150, vy: 60, dmg: 1.1 + 0.6 * wl, kind: 'roll', pierce: true, life: 4 }); return 0.46; },
      cork(x, y, wl) { (wl === 1 ? [-0.1, 0.1] : wl === 2 ? [-0.2, 0, 0.2] : [-0.21, -0.07, 0.07, 0.21]).forEach(a => ang('corkb', a, 330, { x: x, y: y - 1, w: 10, h: 7, dmg: 2, kind: "cork" })); return 0.5; },
      leafst(x, y, wl) { const c = 2 + wl; for (let i = 0; i < c; i++) shot({ f: 'leafb', x: x, y: y - 2, w: 10, h: 8, vx: 165, dmg: 0.95, kind: 'leaf', ph: i * TAU / c, by: y - 2, pierce: true, sweep: true }); return 0.46; },
      note(x, y, wl, gp) { const p = G.P; p.beat = ((p.beat | 0) + 1) % 4; if (!p.beat) { const c = 3 + wl; for (let i = 0; i < c; i++) ang('noteb', (i - (c - 1) / 2) * 0.24, 230, { x: x, y: y - 4, w: 9, h: 11, dmg: 1.4, kind: 'note', ph: i }); quiet('combo', 0.1); } else rows[wl - 1].forEach((o, i) => shot({ f: 'noteb', x: x, y: y - 4 + o * 1.5 * gp, w: 9, h: 11, vx: 230, dmg: 1.05, kind: 'note', ph: i })); return 0.27; },
      firefly(x, y, wl) { const c = [2, 4, 6][wl - 1]; for (let i = 0; i < c; i++) ang('fflyb', (i - (c - 1) / 2) * 0.7, 130, { x: x - 2, y: y, w: 8, h: 8, dmg: 1.2, kind: 'ffly', ph: i * 1.7, life: 3.6 }); return 0.5; },
      drill(x, y, wl, gp) { rows[wl - 1].forEach(o => shot({ f: 'drillb0', x: x, y: y - 2 + o * 2.2 * gp, w: 14, h: 9, vx: 190, dmg: 0.62 + (wl < 2 ? 0.12 : 0), kind: 'drill', pierce: true, rehit: 0.13 })); return 0.62; },
      gear(x, y, wl) { (wl < 3 ? [0, Math.PI] : [0, TAU / 3, TAU / 3 * 2]).forEach(a => shot({ f: 'gearb', x: x, y: y - 4, w: 12, h: 12, vx: 150, dmg: wl === 1 ? 1.1 : 1.5, kind: 'gear', ph: a, by: y - 4, pierce: true, rehit: 0.3 })); return 0.62; },
      paint(x, y, wl, gp) { rows[wl - 1].forEach(o => { const n = shot({ f: 'paintb', x: x, y: y - 2 + o * 2 * gp, w: 9, h: 8, vx: 215, vy: o * 6, dmg: 1.45, kind: 'paint', life: 1.35 }); }); return 0.44; },
      spiky(x, y, wl, gp) { rows[wl - 1].forEach(o => shot({ f: 'spikyb', x: x, y: y - 3 + o * 1.8 * gp, w: 11, h: 11, vx: 240, vy: o * 4, dmg: 2.6, kind: 'spiky' })); return 0.54; },
      dandel(x, y, wl) { const c = [4, 6, 9][wl - 1]; for (let i = 0; i < c; i++) shot({ f: 'dandb', x: x, y: y - 3, w: 8, h: 9, vx: 60 + i % 3 * 22, vy: (i - (c - 1) / 2) * 17, dmg: 1.1, kind: 'dand', ph: i }); return 0.56; },
      pinwheel(x, y, wl) { if (G.L.nuts.filter(n => n.kind === 'pin' && n.t < 1.5).length >= (wl > 2 ? 2 : 1)) return 0.15; const n = shot({ f: 'pinw', x: x, y: y - 6, w: 16, h: 16, vx: 240, dmg: 0.9 + 0.25 * wl, kind: 'pin', pierce: true, rehit: 0.3, life: 3 }); if (n) { n.arms = 2 + wl; n.fx = 0.1; } return 0.55; },
      comet(x, y, wl) { const n = shot({ f: 'cometb', x: x - 4, y: y - 5, w: 18, h: 14, vx: 175, dmg: 4.6 + 1.5 * wl, kind: 'comet' }); if (n) n.aoe = 30 + 5 * wl; if (wl > 1) [-0.22, 0.22].slice(0, wl).forEach(a => ang('emberb', a, 230, { x: x, y: y, w: 9, h: 8, dmg: 1.5 })); G.feel(0.08, 0); return 1.05; },
      bell(x, y, wl) { const n = shot({ f: 'bellring', x: G.pcx() - 6, y: G.pcy() - 6, w: 12, h: 12, dmg: 2 + 0.9 * wl, kind: 'bell', pierce: true, sweep: true, life: 0.55 + 0.05 * wl }); if (n) n.free = true; (wl < 3 ? [0] : [-0.09, 0.09]).forEach(a => ang('noteb', a, 260, { x: x, y: y - 4, w: 9, h: 11, dmg: 1.8 + 0.9 * wl, kind: 'note', ph: 0 })); quiet('combo', 0.12); return 0.62; }
    });

    // ---------------------------------------------------------------- flight paths
    const move = (n, dt) => { n.x += n.vx * dt; n.y += n.vy * dt; };
    Object.assign(K, {
      rub(n, dt) { move(n, dt); const t = G.topY() - 6; if (n.y < t && n.vy < 0) { n.vy = -n.vy; n.left--; } else if (n.y + n.h > GY && n.vy > 0) { n.vy = -n.vy; n.left--; } else if (n.x + n.w > G.VW && n.vx > 0) { n.vx = -n.vx; n.left--; } if (n.left < 0) n.gone = true; },
      snow(n, dt) { move(n, dt); const g = 1 + Math.min(1.5, n.t * 1.7), c = n.y + n.h / 2; n.w = n.h = n.wa * g; n.y = c - n.h / 2; n.spr.sc = g; n.dmg = n.d0 * (0.8 + 0.7 * (g - 1)); },
      card(n, dt) { n.x += n.vx * dt; n.y = n.by + n.ph * Math.sin(n.t * 4.2) * 34 * Z; },
      fish(n, dt) { move(n, dt); n.y += Math.cos(n.t * 9 + n.ph) * 46 * Z * dt; },
      mar(n, dt) { move(n, dt); },
      roll(n, dt) { if (!n.ground) { n.vy += 460 * Z * dt; move(n, dt); if (n.y + n.h > GY) { n.y = GY - n.h; if (n.vy > 120 * Z) { n.vy *= -0.4; } else { n.ground = true; n.vy = 0; } n.vx = 215 * Z; } } else n.x += n.vx * dt; },
      cork(n, dt) { move(n, dt); },
      leaf(n, dt) { n.x += n.vx * dt; n.y = n.by + Math.sin(n.t * 7 + n.ph) * Math.min(44, 8 + n.t * 46) * Z; },
      note(n, dt) { move(n, dt); n.y += Math.cos(n.t * 11 + n.ph) * 26 * Z * dt; },
      ffly(n, dt) { if (n.t > 0.4) { const e = nearest(n.x, n.y, true); if (e) steer(n, e, 235 * Z, Math.min(1, dt * 5)); else n.vx += (180 * Z - n.vx) * dt * 2; } move(n, dt); n.x += Math.sin(n.t * 13 + n.ph) * 24 * dt; n.y += Math.cos(n.t * 10 + n.ph) * 34 * dt; },
      drill(n, dt) { n.touch = (n.touch || 0) - dt; n.x += n.vx * (n.touch > 0 ? 0.24 : 1) * dt; n.y += n.vy * dt; if (n.spr.frame) n.spr.set(n.spr.frame.replace(/drillb\d/, 'drillb' + Math.floor(n.t * 16) % 2)); },
      gear(n, dt) { n.x += n.vx * dt; n.cx0 = (n.cx0 || n.x) + n.vx * dt; n.x = n.cx0 + Math.cos(n.t * 8 + n.ph) * 13; n.y = n.by + Math.sin(n.t * 8 + n.ph) * 20; },
      paint(n, dt) { move(n, dt); if (n.t > n.life - 0.02) { splat(n); n.gone = true; } },
      blob(n, dt) { n.x -= 12 * dt; n.spr.sc = (n.t < 0.12 ? n.t / 0.12 : n.t > n.life - 0.3 ? Math.max(0.1, (n.life - n.t) / 0.3) : 1) * n.sz; },
      spiky(n, dt) { if (!n.on) return move(n, dt); const e = n.on; n.fuse -= dt; if (!e.gone) { n.x = e.x + n.dx; n.y = e.y + n.dy; } n.spr.sc = 1 + 0.25 * Math.abs(Math.sin(n.fuse * 22)); if (n.fuse <= 0) { n.gone = true; const x = n.x + n.w / 2, y = n.y + n.h / 2; G.boomFx(x, y, 1.2); quiet('stomp'); area(x, y, 24, n.dmg, n, e); if (!e.gone) { G.modHit(n, e); G.hitEnemy(e, n.dmg, n, true); } } },
      dand(n, dt) { if (n.t < 0.55) { n.vx *= 1 - dt * 1.2; n.y += Math.sin(n.t * 6 + n.ph) * 12 * dt; } else { n.vx += 620 * Z * dt; n.vy *= 1 - dt * 3; if (n.vx > 380 * Z) n.vx = 380 * Z; } move(n, dt); },
      pin(n, dt) {
        const b = G.L.boss, stop = b && !b.gone ? Math.min(b.x - 4, G.VW * 0.75) : G.VW * 0.55; if (n.x > stop) n.vx *= 1 - Math.min(1, dt * 12); move(n, dt); n.fx -= dt;
        if (n.fx <= 0) { n.fx = 0.2; for (let i = 0; i < n.arms; i++) { const a = n.t * 3.1 + i * TAU / n.arms, s = shot({ f: 'seed', x: n.x + 6, y: n.y + 6, w: 6, h: 5, vx: Math.cos(a) * 230, vy: Math.sin(a) * 230, life: 0.8, minor: true, dmg: 1 }); if (s) { s.dmg = n.dmg * 0.42; G.dress(s); } } }
      },
      comet(n, dt) { n.vx += 130 * dt; move(n, dt); if (Math.random() < dt * 40 && !G.low()) { const q = part('tr_fire', n.x - 2, n.y + Math.random() * n.h - 3, -40, 0, 0.4, 0); q.shrink = 1.3; } },
      bell(n, dt) { const r = (12 + n.t / n.life * (88 + 8 * G.P.wl)); n.x = G.pcx() - r; n.y = G.pcy() - r; n.w = n.h = r * 2; n.spr.sc = r / 29; },
      bee(n, dt) { const e = nearest(n.x, n.y, true); if (e) steer(n, e, 250 * Z, Math.min(1, dt * 6)); else { n.vx += (G.pcx() + 40 - n.x) * dt * 3; n.vy += (G.pcy() - n.y) * dt * 3; } move(n, dt); n.y += Math.sin(n.t * 9 + n.ph) * 30 * dt; n.spr.set('beep' + Math.floor(n.t * 18) % 2); n.spr.flip = n.vx < 0; },
      spin(n, dt) { if (n.t < n.hold) { const a = n.ph + n.t * 6.4, r = Math.min(27, 8 + n.t * 90); n.x = G.pcx() + Math.cos(a) * r - n.w / 2; n.y = G.pcy() + Math.sin(a) * r * 0.86 - n.h / 2; } else { if (!n.free1) { n.free1 = true; n.vx = 310 * Z; const e = nearest(n.x, n.y, true); if (e) steer(n, e, 310 * Z, 0.8); } move(n, dt); } }
    });
    Object.assign(R, { rub: 9, snow: 6, mar: 8, roll: 14, leaf: 7, gear: 10, pin: 13, spiky: 7, card: 5, spin: 9 });
    function splat(n) { const s = shot({ f: 'blobp', x: n.x - 4, y: n.y - 4, w: 20, h: 18, kind: 'blob', pierce: true, rehit: 0.3, life: 1.7, minor: true }); if (!s) return; s.dmg = n.dmg * 0.34; s.sz = 1; G.dress(s); part('puff', n.x, n.y, 0, 0, 0.2); }

    // what a shot does when it touches an enemy. true: the shot survives this touch (the enemy is still hurt)
    Object.assign(HIT, {
      rub(n, e) { n.hits = n.hits || []; n.left--; n.vx = -n.vx * 0.9; n.vy += (n.y + n.h / 2 < e.y + e.h / 2 ? -70 : 70) * Z; n.keep = n.left >= 0; },
      cork(n, e) { if (e.type !== 'boss') { e.x += (e.elite ? 3 : 14); e.kb = 6; } },
      drill(n) { n.touch = 0.16; if (Math.random() < 0.5) part('spark', n.x + n.w - 3, n.y, -60, -40, 0.2, 200); },
      paint(n) { splat(n); },
      spiky(n, e) { n.on = e; n.dx = n.x - e.x; n.dy = n.y - e.y; n.fuse = 0.5; return 'stick'; }
    });

    // ---------------------------------------------------------------- conversions
    // three-colour palettes [dark, middle, light]: shots are recoloured by brightness, so they stay crisp pixel art
    const PAL = { mzwil: ['#7a4a10', '#ffb52e', '#fff4c0'], mfan: ['#1c6a3a', '#5fd86a', '#eaffd8'], msnake: ['#0e5a66', '#2fc8c0', '#d8fff4'], mspin: ['#3c2480', '#9a70f0', '#efe4ff'], mseek: ['#4a6a10', '#b4e03a', '#faffd8'], mfire: ['#8a2408', '#ff8a2a', '#fff0a0'], mice: ['#1c5a9a', '#74d4ff', '#ffffff'], mbolt: ['#5a4a10', '#ffe83c', '#ffffff'],
      mboom: ['#4a1a1a', '#e8552c', '#ffe0b0'], msplit: ['#2a3a8a', '#6a94ff', '#e8eeff'], mback: ['#5a3a1c', '#d8a060', '#fff4e0'], mgrow: ['#2e5a1c', '#8ec84a', '#f4ffdc'], mrain: ['#1c4a6a', '#4aa0d8', '#e4f6ff'], mcharge: ['#6a3c00', '#ffd000', '#ffffff'] };
    const DYE = {}, col = h => new G.THREE.Color(h);
    Object.keys(PAL).forEach(k => {
      const m = G.atlasMat.clone(), u = PAL[k].map(col); m.keepMap = true;
      m.onBeforeCompile = s => { s.uniforms.dA = { value: u[0] }; s.uniforms.dB = { value: u[1] }; s.uniforms.dC = { value: u[2] }; s.fragmentShader = 'uniform vec3 dA; uniform vec3 dB; uniform vec3 dC;\n' + s.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n float dl = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)); diffuseColor.rgb = dl < 0.52 ? mix(dA, dB, dl / 0.52) : mix(dB, dC, (dl - 0.52) / 0.48);'); };
      DYE[k] = m;
    });
    const SOLO = { yoyo: 5, vortex: 5, pin: 7, bell: 1.4, blob: 1, spin: 1 }, BENT = { yoyo: 1, vortex: 1, pin: 1, bell: 1, blob: 1, spin: 1, boom: 1, ffly: 1, pfly: 1, roll: 1, melon: 1, cherry: 1, horn: 1, gear: 1, card: 1, leaf: 1, wave: 1, spiky: 0 };
    const SHAPED = { yoyo: 1, vortex: 1, pin: 1, bell: 1, blob: 1, drill: 1, gear: 1, horn: 1, flame: 1, conf: 1, comet: 1, melon: 1, boom: 1, pfly: 1, cherry: 1 };
    const mods = () => G.P.mods || [];
    // gives one shot the look and the abilities of all conversions
    G.dress = n => {
      const M = mods(); if (!M.length || !n) return n;
      n.md = true; const k = M[Math.max(0, M.length - 1 - (G.P.dyeN = ((G.P.dyeN | 0) + 1) % Math.min(2, M.length)))]; const tier = /_(\d+)$/.exec(n.spr.frame), own = /^nut_/.test(n.spr.frame);
      if (tier && !SHAPED[n.kind] && (own || (G.P.formN = (G.P.formN | 0) + 1) % 2)) { n.spr.set('f_' + k + '_' + tier[1]); n.form = k; }      // the shot takes the shape of the conversion ...
      else n.spr.mesh.material = DYE[k];                                                                                                 // ... or keeps its own shape in a new colour
      n.tr = lv('mfire') ? 4 : lv('mice') ? 2 : lv('mbolt') ? 1 : n.tr; if (lv('mice')) n.ice = true;
      if (!SOLO[n.kind]) { n.sn = lv('msnake'); if (n.sn) n.dmg *= 1 + 0.2 * n.sn; n.gw = lv('mgrow'); if (n.gw) { n.gk = 1; n.gd = n.dmg; } }
      if (!BENT[n.kind]) { n.sk = lv('mseek'); n.bk = lv('mback'); n.rot = true; if (n.sk && G.L.syn.tornado) { n.pl++; n.hits = n.hits || []; n.sweep = true; } }
      return n;
    };
    // after every volley: v = its shots. Extra shots share a budget of the volley's damage
    G.remodel = (v, x, y, cd, main) => {
      const p = G.P; if (!mods().length) return; v.forEach(G.dress); if (!main) return;
      let S = 0; for (const n of v) S += n.dmg * (SOLO[n.kind] || (n.rehit ? 2.4 : 1)); if (p.weapon === 'beam') S = (0.45 + 0.25 * Math.min(3, p.wl)) * p.dmgMul * (1 + 0.25 * lv('power')) * (p.wl > 3 ? 1 + 0.3 * (p.wl - 3) : 1);
      p.mAcc = (p.mAcc || 0) + cd; p.mS = (p.mS || 0) + S; if (v.length) p.mV = v[Math.floor(v.length / 2)].o;
      if (p.mAcc < 0.15 || !p.mS) return; S = p.mS; p.mS = 0; const at = p.mAcc; p.mAcc = 0;
      const rep0 = p.weapon === 'beam' ? { f: 'laser', w: 14, h: 3, vx: 420, pierce: true } : p.mV && !BENT[p.mV.kind || ''] ? p.mV : { f: { yoyo: 'yoyo', gear: 'gearb', leafst: 'leafb', cards: 'cardb0', firefly: 'fflyb', pfly: 'pflyb', wave: 'wave', boom: 'boomr', bell: 'noteb', pinwheel: 'seed', melon: 'seed', horn: 'noteb' }[p.weapon] || 'nut', w: 8, h: 8, vx: 270 }, sp = Math.max(200, Math.hypot(rep0.vx || 0, rep0.vy || 0));
      const born = (o, dmg) => { const n = shot(Object.assign({}, rep0, { ph: 0, by: 0 }, o)); if (n) { n.dmg = dmg; if (n.d0) n.d0 = dmg; if (n.kind === 'snow') { n.d0 = dmg; n.wa = n.w; } if (n.kind === 'rub') n.left = 3; if (n.kind === 'comet') n.aoe = 26; G.dress(n); } return n; };
      const tw = lv('mzwil'); if (tw) for (let i = 1; i <= tw; i++) { const s = i % 2 ? 1 : -1, d = 9 + 5 * Math.floor(i / 2) + G.tier() * 0.8; born({ x: x - 6, y: y + s * d, vx: sp, vy: 0 }, 0.3 * S); }
      const fa = lv('mfan'); if (fa) for (let i = 1; i <= fa; i++) [-1, 1].forEach(s => { const a = s * (0.2 + 0.2 * (i - 1)) ; born({ x: x - 3, y: y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp }, 0.19 * S); });
      const bank = (id, k, gap) => { const l = lv(id); if (!l) return 0; const b = p.bank || (p.bank = {}), q = b[id] || (b[id] = { s: 0, t: 0 }); q.s += S * k * l; q.t += at; if (q.t < gap) return 0; const r = q.s; q.s = q.t = 0; return r; };
      let b = bank('mrain', 0.3, 0.6); if (b) { const c = lv('mrain') + 1, foe = nearest(p.x + 90, p.y, true); for (let i = 0; i < c; i++) { const ex = foe ? foe.x + foe.w / 2 + (i - (c - 1) / 2) * 16 - 4 : p.x + 60 + Math.random() * (G.VW - p.x - 80); const n = born({ x: ex - 12, y: -12 - i * 9, vx: 24, vy: 300 }, b / c); if (n) n.bk = 0; } }
      b = bank('mcharge', 0.32, 1.8); if (b) { const n = born({ pts: 9, x: x - 2, y: y - 6, vx: sp * 0.86, vy: 0, w: (rep0.w || 6) * 1.7, h: (rep0.h || 6) * 1.9, pierce: true }, b * 0.8); if (n) { n.spr.sc = 1.35; n.sn = 0; n.gw = 0; } G.feel(0.12, 0); p.pop = Math.max(p.pop, 0.1); }
      b = bank('mspin', 0.32, 1.5); if (b) { const c = 2 + lv('mspin'); for (let i = 0; i < c; i++) { const n = born({ kind: 'spin', x: x, y: y, ph: i * TAU / c, pierce: true, rehit: 0.3, sweep: true, vx: 0, vy: 0, life: 4 }, b / c * (G.L.syn.buzz ? 1.7 : 0.85)); if (n) n.hold = 1.5; } }
    };
    // per step, after the shot has moved
    G.modFly = (n, dt) => {
      if (n.sn) { const w = 15, A = (7 + 5 * n.sn) * Z, d = Math.sin(n.t * w) - Math.sin((n.t - dt) * w); n.y += d * A; }
      if (n.sk && n.t > 0.12 && !n.on) { const e = nearest(n.x, n.y, true); if (e && (e.x + e.w > n.x - 10 || n.vx < 0)) steer(n, e, Math.max(170 * Z, Math.hypot(n.vx, n.vy)), Math.min(1, dt * (2.2 + 1.6 * n.sk))); }
      if (n.gw) { const g = Math.min(1 + 0.55 * n.gw, 1 + n.t * (0.9 + 0.5 * n.gw)), r = g / n.gk, cx = n.x + n.w / 2, cy = n.y + n.h / 2; n.gk = g; n.w *= r; n.h *= r; n.x = cx - n.w / 2; n.y = cy - n.h / 2; n.dmg *= 1 + (r - 1) * 0.7; n.spr.sc *= r; }
      if (n.bk > 0 && n.vx > 0 && n.x + n.w > G.VW - 4 && !n.on) { n.bk--; n.vx = -n.vx; n.dmg *= 1.15; if (n.hits) n.hits.length = 0; const e = nearest(n.x, n.y, true); if (e) n.vy += clamp(e.y + e.h / 2 - n.y, -60, 60) * 1.4; }
    };
    // on touch: burn, freeze, sparks, bangs, splinters. Limited per enemy so fast guns do not flood the screen
    G.modHit = (n, e) => {
      const L = G.L, f = lv('mfire'), b = lv('mbolt'), k = lv('mboom'), s = lv('msplit'), p = G.P, q = n.minor2 ? 0.5 : 1;
      if (f) { e.burn = Math.max(e.burn || 0, 1.8); e.bd = Math.max(e.bd || 0, n.dmg * (0.3 + 0.2 * f)); }
      if (lv('mice')) e.slowT = Math.max(e.slowT, 1 + 0.6 * lv('mice'));
      if (L.syn.poison && lv('mback')) { e.burn = Math.max(e.burn || 0, 1.6); e.bd = Math.max(e.bd || 0, n.dmg * 0.6); }
      e.mdT = e.mdT || {}; const ok = (id, gap) => { if (L.time - (e.mdT[id] === undefined ? -9 : e.mdT[id]) < gap) { e.mdT[id + 's'] = (e.mdT[id + 's'] || 0) + n.dmg; return 0; } e.mdT[id] = L.time; const r = n.dmg + (e.mdT[id + 's'] || 0); e.mdT[id + 's'] = 0; return r; };
      let d;
      if (b && (d = ok('b', 0.14))) G.chain(e, b, d * 0.55 * q, n);
      if (k && (d = ok('k', 0.16))) { const x = clamp(n.x + n.w / 2, e.x, e.x + e.w), y = clamp(n.y + n.h / 2, e.y, e.y + e.h), r = 17 + 5 * k + (L.syn.boomnut ? 10 : 0); G.boomFx(x, y, r / 24); quiet('stomp', 0.09); area(x, y, r, d * (0.22 + 0.1 * k), n, e); G.hitEnemy(e, d * (0.08 + 0.09 * k), n); }
      if (s && n.kind !== 'chip' && L.nuts.length < 90 && (d = ok('s', 0.12))) { const c = s + 1 + (L.syn.prism ? 2 : 0), a0 = Math.atan2(n.vy, n.vx || 1); for (let i = 0; i < c; i++) { const a = a0 + (i - (c - 1) / 2) * 0.6 + (n.pierce ? 0 : 0.0), m = shot({ f: 'seed', x: clamp(n.x + n.w / 2, e.x, e.x + e.w) - 3, y: n.y + n.h / 2 - 2, w: 6, h: 5, vx: Math.cos(a) * 250, vy: Math.sin(a) * 250, life: 0.45, minor: true, kind: 'chip', dmg: 1 }); if (m) { m.dmg = d * (0.4 + 0.14 * s) / c * 1.6; m.hits = [e]; m.pl = 1; m.spr.mesh.material = DYE.msplit; } } }
    };
    K.chip = move;
    // "Feuer-Zwillings-Nuss-Schuss": the two newest conversions name the gun
    G.gunName = () => mods().slice(-2).reverse().map(id => G.PU[id].pre + '-').join('') + G.PU[G.P.weapon].name;
    G.dyeOf = () => mods().slice(-2);

    // ---------------------------------------------------------------- newer talents and bonuses
    let kite = null, sun = null;
    G.USE = {
      wup() { const p = G.P; if (p.wl >= 5) { G.gainAcorns(5); return ' (max) +' + 5 * G.L.aval + ' Eicheln'; } p.wl++; G.burst('tr_star', G.pcx() + 10, G.pcy(), 8, 90, 0.5); return ' – Stufe ' + p.wl; },
      bees() { for (let i = 0; i < 10; i++) { const a = i / 10 * TAU, n = shot({ f: 'beep0', x: G.pcx(), y: G.pcy(), w: 9, h: 8, vx: Math.cos(a) * 130, vy: Math.sin(a) * 130, kind: 'bee', ph: i, life: 6, pierce: true, rehit: 0.45, minor: true, raw: true }); if (n) { n.dmg = 2.2 * G.P.dmgMul * G.hpScale(); n.bp = 0.28; } } SND.sfx('swarm'); },
      sunray() { G.L.sun = 0.001; SND.sfx('sk_magic'); },
      mirror() { G.P.tMir = 10; }
    };
    return {
      stage() { if (!DYE.warm) { DYE.warm = true; G.warm(DYE.mfire); } kite = null; sun = null; G.L.sun = 0; },
      hurt() { if (G.P) G.P.heat = 0; },
      upd(dt) {
        const L = G.L, p = G.P; if (!p || p.dead) return;
        if (p.tMir > 0) { p.tMir -= dt; const B = L.shots; for (let i = B.length - 1; i >= 0; i--) { const s = B[i]; if (Math.hypot(s.x + s.w / 2 - G.pcx(), s.y + s.h / 2 - G.pcy()) < 27) { const n = shot({ x: s.x, y: s.y, vx: -s.vx / Z + 90, vy: -s.vy / Z, w: 7, h: 7, minor: true, f: 'star', dmg: 2 }); if (n) n.dmg = 2 * p.dmgMul * G.hpScale(); part('spark', s.x - 3, s.y - 3, 0, 0, 0.2, 0); s.spr.kill(); B[i] = B[B.length - 1]; B.pop(); } } if (Math.random() < dt * 9) part('tr_star', G.pcx() + Math.cos(G.clock * 6) * 22 - 3, G.pcy() + Math.sin(G.clock * 6) * 18 - 3, 0, 0, 0.35, 0); }
        if (lv('kite')) {                                   // the kite trails behind and darts at the closest bullet
          const k = kite || (kite = { x: p.x - 30, y: p.y - 20, t: 1, go: 0, spr: G.Spr.get('kitep0', 30) }); k.t -= dt; k.go -= dt;
          if (k.t <= 0 && L.shots.length) { let b = null, bd = 74; for (const s of L.shots) { const d = Math.hypot(s.x - G.pcx(), s.y - G.pcy()); if (d < bd) { bd = d; b = s; } } if (b) { k.tg = b; k.go = 0.5; k.t = 3.4 - 0.9 * lv('kite'); } }
          let tx = p.x - 30, ty = p.y - 18; if (k.go > 0 && k.tg && L.shots.indexOf(k.tg) >= 0) { tx = k.tg.x - 6; ty = k.tg.y - 8; if (Math.hypot(tx - k.x, ty - k.y) < 9) { G.eatShots(q => Math.hypot(q.x - k.x - 6, q.y - k.y - 8) < 20); G.gainAcorns(1); k.go = 0; SND.sfx('graze'); } }
          const m = Math.min(1, dt * (k.go > 0 ? 16 : 5)); k.x += (tx - k.x) * m; k.y += (ty - k.y) * m;
        }
        if (L.sun > 0) {                                    // a broad beam of light sweeps once from left to right
          L.sun += dt; const x = -50 + L.sun / 1.7 * (G.VW + 110); L.sunX = x; G.eatShots(q => Math.abs(q.x - x) < 30);
          for (const e of L.enemies.slice()) if (!e.gone && e.x < x + 26 && e.x + e.w > x - 26 && (e.sunT === undefined || L.time - e.sunT > 0.25)) { e.sunT = L.time; G.hitEnemy(e, e.type === 'boss' ? e.max * 0.022 : 7 * p.dmgMul * G.hpScale(), null); }
          if (L.sun > 1.75) L.sun = 0;
        }
      },
      draw(dt, time, c0) {
        const L = G.L, p = G.P; if (!p) return;
        if (kite) { const on = !p.dead && lv('kite') > 0; kite.spr.mesh.visible = on; if (on) { kite.spr.set(kite.go > 0 ? 'kitep1' : 'kitep0'); kite.spr.mid(c0 + kite.x + 6, kite.y + 8 + Math.sin(time * 4) * 2); kite.spr.mesh.rotation.z = Math.sin(time * 3) * 0.2 + 0.2; } }
        if (L.sun > 0 && !sun) sun = G.Spr.get('sunbeam', 34); if (sun) { sun.mesh.visible = L.sun > 0; if (L.sun > 0) { sun.sx = 1.7; sun.sy = G.VH / 32; sun.mid(c0 + L.sunX, G.VH / 2); } }
      }
    };
  });
})();
