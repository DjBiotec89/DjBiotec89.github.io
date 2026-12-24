// WildNutz – interactive world: things that react when you fly past, touch or shoot them. None of them costs a heart.
// Component system: a thing is a picture plus a list of components with parameters. Components implement any of
//   init(o,c) upd(o,dt,c) touch(o,dt,c) shot(o,n,c) and share the object o = { x, y, w, h, t, st, hp, s:[sprites] }.
// New things only need an entry in TYPES and a place in PLAN.
(function () {
  'use strict';
  const MODS = window.FLITZ_MODS || (window.FLITZ_MODS = []);
  MODS.push(function (G) {
    const GY = G.GROUND_Y, Z = G.Z, clamp = G.clamp, SND = G.SND; let O = [], plan = [], pi = 0, tip = {};
    const near = (o, m) => { const p = G.P; return p.x < o.x + o.w + m && p.x + p.w > o.x - m && p.y < o.y + o.h + m && p.y + p.h > o.y - m; };
    const spr = (o, name, order) => { const s = G.Spr.get(name, order || 14); o.s.push(s); return s; };
    const teach = (id, text) => { const st = G.save.stats; if (!st['t_' + id]) { st['t_' + id] = 1; G.toast(text, 2.4); } };

    // ================================================================ components
    const COMP = {
      // rising air: lifts the plane, carries sparks
      updraft: { upd(o, dt, c) { if (c.on && !c.on(o)) return; const p = G.P, x0 = o.x + o.w / 2 - c.w / 2, y1 = o.y + (c.y || 20); if (Math.random() < dt * 26) { const q = G.part(Math.random() < 0.3 ? c.fr || 'ob_seed' : 'px', x0 + Math.random() * c.w, y1, -10, -70 - Math.random() * 50, 1.1, 0); q.spr.mesh.renderOrder = 15; } if (!p.dead && p.x + p.w > x0 && p.x < x0 + c.w && p.y < y1) { p.pushY = Math.max(p.pushY - c.f * Z * dt * 7, -c.f * Z); o.up = (o.up || 0) + dt; if (o.up > 0.45 && !o.upS) { o.upS = true; G.style(25, 'Aufwind!'); G.stat('thermal'); } } } },
      // steady wind in a band, dir -1 / 1
      wind: { upd(o, dt, c) { const p = G.P, x0 = c.d < 0 ? o.x - c.w : o.x + o.w, y0 = o.y + (c.y || 0); if (Math.random() < dt * 22) { const q = G.part('px', c.d < 0 ? o.x : o.x + o.w, y0 + Math.random() * c.h, c.d * 190, (Math.random() - 0.5) * 12, c.w / 190, 0); q.spr.mesh.renderOrder = 15; q.spr.sx = 4; } if (!p.dead && p.x + p.w > x0 && p.x < x0 + c.w && p.y + p.h > y0 && p.y < y0 + c.h) { p.pushX = clamp(p.pushX + c.d * c.f * Z * dt * 6, -c.f * Z, c.f * Z); if (!o.ws) { o.ws = 1; SND.sfx('swoop'); } } } },
      bounce: { touch(o, dt, c) { const p = G.P; if (o.cd > 0 || p.y + p.h < o.y + 2) return; o.cd = 0.55; o.sq = 0.3; p.pushY = -c.f * Z; p.y = Math.min(p.y, o.y - p.h + 6); SND.sfx('bounce'); G.style(20, 'Boing!'); G.stat('bounce'); G.dropAcorns(o.x + o.w / 2, o.y, 2); G.burst('pxy', o.x + o.w / 2, o.y, 8, 90, 0.4, 200); teach('msh', 'Pilze sind Trampoline!'); }, upd(o, dt) { o.cd = (o.cd || 0) - dt; o.sq = Math.max(0, (o.sq || 0) - dt); } },
      sticky: { touch(o, dt, c) { const p = G.P; if (p.evT > 0) return; if (!(p.sticky > 0)) { SND.sfx('web'); teach(c.id, c.tip); } p.sticky = c.t || 0.15; o.shake = 0.2; } },
      // water: slows and pushes down for a moment
      wet: { touch(o, dt) { const p = G.P; if (p.wetT > 0.6) return; p.wetT = 1.1; p.pushY += 34; SND.sfx('splash'); G.burst('pxb', G.pcx(), p.y, 7, 70, 0.4, 260); } },
      breakable: { init(o, c) { o.hp = c.hp * G.hpScale(); }, shot(o, n, c) { o.hp -= n.dmg; o.shake = 0.18; if (G.L.snd <= 0) { SND.sfx('hit'); G.L.snd = 0.05; } if (o.hp <= 0 && !o.gone) { o.gone = true; c.drop(o); } return true; } },
      // eats enemy bullets like a roof
      shelter: { upd(o, dt, c) { G.eatShots(s => { if (o.n > 0 && s.x < o.x + o.w && s.x + s.w > o.x && s.y < o.y + o.h && s.y + s.h > o.y) { o.n--; o.shake = 0.15; return true; } return false; }); if (o.n <= 0 && !o.gone) { o.gone = true; G.burst('tr_leaf', o.x + o.w / 2, o.y + o.h / 2, 9, 90, 0.5); } }, init(o, c) { o.n = c.n; } },
      drift: { upd(o, dt, c) { o.x -= c.vx * dt; o.y += (c.vy + (c.wob || 0) * Math.sin(o.t * 2)) * dt; } },
      // releases something when the plane comes close or a shot hits
      trigger: { upd(o, dt, c) { if (!o.st && !G.P.dead && near(o, c.r)) { o.st = 1; c.fn(o); } }, shot(o, n, c) { if (c.shots && !o.st) { o.st = 1; c.fn(o); } return false; } }
    };

    // ================================================================ things
    const TYPES = {
      dandelion: { w: 38, h: 70, pic: 'ob_dand', at: 'g', bend: 1, comps: [['trigger', { r: 24, shots: 1, fn: o => { o.s[0].set('ob_dand0'); SND.sfx('puff'); for (let i = 0; i < 9; i++) { const q = G.part('ob_seed', o.x + 6 + Math.random() * 26, o.y + Math.random() * 28, -30 + Math.random() * 40, -40 - Math.random() * 50, 1.8, -10); q.spr.mesh.renderOrder = 16; } for (let i = 0; i < 4; i++) G.flyItem('acorn', o.x + 14, o.y - 14 - i * 24, {}); teach('dand', 'Pusteblumen geben Aufwind!'); } }], ['updraft', { w: 54, f: 84, y: 34, on: o => o.st === 1 && o.t2 < 6 }]], upd(o, dt) { o.t2 = o.st ? (o.t2 || 0) + dt : 0; } },
      mushroom: { w: 54, h: 42, pic: 'ob_msh0', at: 'g', comps: [['bounce', { f: 215 }]], draw(o, s) { s.set(o.sq > 0 ? 'ob_msh1' : 'ob_msh0'); const k = o.sq > 0 ? Math.sin(o.sq / 0.3 * 6.3) * 0.22 * (o.sq / 0.3) : 0; s.sy = 1 - k; s.sx = 1 + k * 0.7; o.dy = k * 20; } },
      web: { w: 40, h: 44, pic: 'ob_web', at: 'g', comps: [['sticky', { id: 'web', tip: 'Spinnennetze bremsen dich. Schiess sie weg!' }], ['breakable', { hp: 7, drop: o => { G.burst('px', o.x + 20, o.y + 20, 14, 90, 0.5, 120); SND.sfx('pop'); G.dropAcorns(o.x + 20, o.y + 16, 3); G.style(10); } }]] },
      sprinkler: { w: 20, h: 26, pic: 'ob_spr0', at: 'g', comps: [], init(o) { o.w8 = 1.2; o.d = []; }, upd(o, dt) { const p = G.P; o.w8 -= dt; if (o.w8 < -0.9) o.w8 = 1.5; if (o.w8 < 0 && o.d.length < 14 && (o.nx = (o.nx || 0) - dt) <= 0) { o.nx = 0.07; const s = G.Spr.get('ob_wat', 33), a = 0.35 + 0.75 * Math.abs(Math.sin(o.t * 1.7)); o.d.push({ x: o.x + 10, y: o.y + 3, vx: -150 * Math.cos(a), vy: -245 * Math.sin(a) - 40, s: s }); if (G.L.snd <= 0) { SND.sfx('spray'); G.L.snd = 0.12; } }
          for (let i = o.d.length - 1; i >= 0; i--) { const q = o.d[i]; q.vy += 260 * dt; q.x += (q.vx - G.SCROLL * 0.5) * dt; q.y += q.vy * dt; const hitP = !p.dead && p.evT <= 0 && q.x < p.x + p.w && q.x + 5 > p.x && q.y < p.y + p.h && q.y + 5 > p.y; if (hitP) COMP.wet.touch(o); if (hitP || q.y > GY - 3) { G.part('drop', q.x, Math.min(q.y, GY - 2), 0, -20, 0.15, 0); q.s.kill(); o.d.splice(i, 1); } } },
        draw(o, s, c0, time) { s.set(o.w8 < 0.4 ? 'ob_spr' + (Math.floor(time * 10) & 1) : 'ob_spr0'); o.d.forEach(q => q.s.pos(c0 + q.x, q.y)); }, kill(o) { o.d.forEach(q => q.s.kill()); } },
      beehive: { w: 26, h: 34, pic: 'ob_hive0', at: 't', ox: -12, oy: -13, comps: [['breakable', { hp: 9, drop: o => { SND.sfx('waxbreak'); G.burst('waxp', o.x + 13, o.y + 16, 12, 120, 0.7, 260); G.burst('honeyd', o.x + 13, o.y + 20, 8, 80, 0.7, 260); G.flyItem('honey', o.x + 4, o.y + 10, { vy: -60 }); G.dropAcorns(o.x + 12, o.y + 10, 4); G.style(25, 'Honig!'); G.stat('hives'); teach('hive', 'Honig lädt dein Spezial. Aber die Bienen sind sauer!'); for (let i = 0; i < 3; i++) o.bees = 3; } }]], upd(o) { if (o.hp < o.hp0 * 0.6) o.s[0].set('ob_hive1'); }, init(o) { o.hp0 = o.hp; }, gone(o) { if (o.bees) for (let i = 0; i < 3; i++) { const e = G.spawnFly({ type: 'wasp', y: o.y + 14 + i * 16 }); if (e) { e.x = Math.max(o.x, G.VW * 0.6) + 20 + i * 18; e.shoot = 1.2 + i * 0.4; } } } },
      twig: { w: 54, h: 14, pic: 'ob_twig', at: 'fall', ox: -3, oy: -4, comps: [['drift', { vx: 0, vy: 50 }], ['breakable', { hp: 5, drop: o => snap(o) }]], touch(o) { const p = G.P; if (o.gone) return; if (p.evT <= 0) { p.pushX = -150; p.pushY = p.y > o.y ? 60 : -60; G.feel(0.3, 0.04); } o.gone = true; snap(o); }, draw(o, s) { s.mesh.rotation.z = Math.sin(o.t * 1.6) * 0.3; } },
      bubble: { w: 26, h: 26, pic: 'ob_bub', at: 'a', order: 30, ox: -2, oy: -2, comps: [['drift', { vx: -30, vy: -3, wob: 16 }]], init(o) { o.item = G.rand() < 0.6 ? ['honey', 'bag', 'clover', 'cookie'][Math.floor(G.rand() * 4)] : G.anyDrop(); const n = o.item in G.PU ? 'pk_' + o.item : 'it_' + o.item; spr(o, n, 29).sc = 0.86; }, shot(o) { pop(o); return true; }, touch(o) { pop(o); }, draw(o, s, c0, time) { s.sx = 1 + Math.sin(time * 4) * 0.05; s.sy = 1 - Math.sin(time * 4) * 0.05; const q = o.s[1]; q.mid(c0 + o.x + o.w / 2, o.y + o.h / 2 + Math.sin(time * 3)); } },
      leaf: { w: 44, h: 18, pic: 'ob_leaf', at: 'fall', ox: -2, oy: -2, comps: [['drift', { vx: -20, vy: 17, wob: 14 }], ['shelter', { n: 9 }]], draw(o, s) { s.mesh.rotation.z = Math.sin(o.t * 2) * 0.12; } },
      pond: { w: 84, h: 18, pic: 'ob_pond0', at: 'g', order: 13, ox: -2, oy: 0, comps: [], upd(o, dt) { const p = G.P; if (!p.dead && p.x + p.w > o.x && p.x < o.x + o.w && p.y + p.h > o.y - 17) { o.sk = (o.sk || 0) + dt; if (Math.random() < dt * 60) G.part('pxb', p.x + Math.random() * 10, o.y - 1, -50 - Math.random() * 40, -70 - Math.random() * 60, 0.45, 300); if (o.sk > 0.18 && !o.dn) { o.dn = 1; SND.sfx('splash'); G.style(30, 'Wasserski!'); G.addMeter(2); G.stat('ponds'); } } }, draw(o, s, c0, time) { s.set('ob_pond' + (Math.floor(time * 3) & 1)); } },
      flower: { w: 34, h: 48, pic: 'ob_flow', at: 'g', bend: 1, comps: [['trigger', { r: 3, fn: o => { SND.sfx('puff'); G.burst('petp', o.x + 17, o.y + 14, 8, 80, 0.8, 60); G.burst('pxy', o.x + 17, o.y + 14, 14, 70, 0.8, -20); for (let i = 0; i < 3; i++) G.dropXp(o.x + 17, o.y + 10, 2); G.style(12, 'Blütenstaub!'); G.stat('flowers'); teach('flow', 'Fröhliche Blumen schenken Erfahrung!'); } }]], draw(o, s) { if (o.st) s.sy = 1 + Math.sin(o.t * 12) * 0.05; } },
      honey: { w: 34, h: 9, pic: 'ob_honey', at: 'g', comps: [['sticky', { id: 'honey', tip: 'Honig klebt! Flieg etwas höher.', t: 0.4 }]] },
      fan: { w: 30, h: 42, pic: 'ob_fan0', at: 'g', comps: [['wind', { d: -1, w: 130, h: 40, f: 70 }]], draw(o, s, c0, time) { s.set('ob_fan' + Math.floor(time * 16) % 3); } },
      swirl: { w: 34, h: 34, pic: 'ob_swirl0', at: 'a', comps: [], upd(o, dt) { const p = G.P, dx = o.x + 17 - G.pcx(), dy = o.y + 17 - G.pcy(), l = Math.hypot(dx, dy) || 1; if (!p.dead && l < 62) { const k = (1 - l / 62) * 300 * dt * Z; p.pushX += (-dy / l) * k + dx / l * k * 0.4; p.pushY += (dx / l) * k + dy / l * k * 0.4; o.in = (o.in || 0) + dt; if (o.in > 0.8 && !o.dn) { o.dn = 1; G.style(30, 'Karussell!'); G.dropAcorns(o.x + 17, o.y + 17, 3); } } }, draw(o, s, c0, time) { s.set('ob_swirl' + (Math.floor(time * 12) & 1)); s.mesh.rotation.z = -Math.floor(time * 12) * 0.5; } },
      thermal: { w: 30, h: 8, pic: 'smoke', at: 'g', comps: [['updraft', { w: 46, f: 74, y: 0, fr: 'smoke' }]], draw(o, s) { s.mesh.visible = false; } },
      // worlds 6-10
      lily: { w: 58, h: 30, pic: 'ob_lily0', at: 'g', comps: [['bounce', { f: 225 }]], draw(o, s) { s.set(o.sq > 0 ? 'ob_lily1' : 'ob_lily0'); const k = o.sq > 0 ? Math.sin(o.sq / 0.3 * 6.3) * 0.2 * (o.sq / 0.3) : 0; s.sy = 1 - k; s.sx = 1 + k * 0.6; o.dy = k * 14; } },
      cloudb: { w: 50, h: 26, pic: 'ob_clo', at: 'a', comps: [['bounce', { f: 200 }]], draw(o, s) { const k = o.sq > 0 ? Math.sin(o.sq / 0.3 * 6.3) * 0.24 * (o.sq / 0.3) : 0; s.sy = 1 - k; s.sx = 1 + k * 0.7; } },
      fountain: { w: 26, h: 8, pic: 'smoke', at: 'g', comps: [['updraft', { w: 40, f: 88, y: 0, fr: 'drop' }]], upd(o, dt) { if (Math.random() < dt * 34) { const q = G.part('pxb', o.x + 13 + (Math.random() - 0.5) * 8, GY - 2, (Math.random() - 0.5) * 34 - 20, -150 - Math.random() * 90, 0.9, 260); q.spr.mesh.renderOrder = 15; } }, draw(o, s) { s.mesh.visible = false; } },
      icebig: { w: 28, h: 44, pic: 'ob_ice', at: 't', comps: [['breakable', { hp: 8, drop: o => { SND.sfx('waxbreak'); G.burst('snowf', o.x + 14, o.y + 20, 12, 120, 0.7, 260); G.dropAcorns(o.x + 12, o.y + 14, 6); if (G.rand() < 0.35) G.flyItem(['honey', 'bag', 'cookie'][Math.floor(G.rand() * 3)], o.x + 6, o.y + 14, { vy: -40 }); G.style(20, 'Eisbrecher!'); teach('ice', 'Im Eis steckt etwas. Schiess drauf!'); } }]] },
      ring: { w: 18, h: 34, pic: 'ob_ring', at: 'a', order: 13, comps: [], touch(o) { if (o.dn) return; const p = G.P, my = p.y + p.h / 2; if (Math.abs(my - o.y - o.h / 2) > 14) return; o.dn = 1; o.sq = 0.4; G.L.rings = (G.L.rings || 0) + 1; SND.sfx('perfect'); G.style(20, 'Ring ' + G.L.rings + '!'); G.addMeter(3); G.dropAcorns(o.x + 8, o.y + 14, 2 + Math.min(4, G.L.rings)); G.burst('tr_star', o.x + 9, o.y + 17, 9, 110, 0.5); teach('ring', 'Regenbogenringe laden dein Spezial!'); }, draw(o, s, c0, time) { o.sq = Math.max(0, (o.sq || 0) - 0.016); s.sx = 1 + Math.sin(time * 3 + o.ph) * 0.12 + (o.sq || 0); s.sy = 1 + (o.sq || 0); s.mesh.visible = !(o.dn && o.sq <= 0 && Math.floor(time * 12) % 2); } },
      box: { w: 34, h: 32, pic: 'ob_box', at: 'g', comps: [['breakable', { hp: 9, drop: o => { SND.sfx('pop'); G.burst('papr', o.x + 17, o.y + 12, 12, 120, 0.8, 200); G.flyItem(G.rand() < 0.5 ? 'bag' : G.anyDrop(), o.x + 8, o.y, { vy: -70 }); G.style(15, 'Ausgepackt!'); teach('box', 'In Schachteln steckt immer etwas!'); } }]] },
      // worlds 11 and 12
      haybale: { w: 50, h: 36, pic: 'ob_hay0', at: 'g', comps: [['bounce', { f: 215 }]], draw(o, s) { s.set(o.sq > 0 ? 'ob_hay1' : 'ob_hay0'); const k = o.sq > 0 ? Math.sin(o.sq / 0.3 * 6.3) * 0.18 * (o.sq / 0.3) : 0; s.sy = 1 - k; s.sx = 1 + k * 0.6; o.dy = k * 16; } },
      tramp: { w: 58, h: 27, pic: 'ob_tra0', at: 'g', comps: [['bounce', { f: 250 }]], draw(o, s) { s.set(o.sq > 0 ? 'ob_tra1' : 'ob_tra0'); } },
      pumpkin: { w: 38, h: 30, pic: 'ob_pum', at: 'g', comps: [['breakable', { hp: 7, drop: o => { SND.sfx('pop'); G.burst('spark', o.x + 19, o.y + 14, 10, 110, 0.6, 160); G.dropAcorns(o.x + 19, o.y + 6, 5); for (let i = 0; i < 3; i++) G.dropXp(o.x + 19, o.y + 6, 2); G.style(15, 'Kürbis!'); } }]] },
      postbox: { w: 32, h: 48, pic: 'ob_mail', at: 'g', comps: [['breakable', { hp: 8, drop: o => { SND.sfx('pop'); G.burst('papr', o.x + 14, o.y + 14, 14, 140, 0.9, 160); G.flyItem(G.rand() < 0.5 ? 'bag' : G.anyDrop(), o.x + 8, o.y, { vy: -70 }); G.style(15, 'Sie haben Post!'); teach('post', 'Im Briefkasten steckt etwas für dich!'); } }]] },
      lampion: { w: 28, h: 36, pic: 'ob_lamp', at: 't', bend: 1, comps: [['breakable', { hp: 6, drop: o => { SND.sfx('pop'); G.burst('spark', o.x + 14, o.y + 18, 12, 110, 0.6, 60); for (let i = 0; i < 4; i++) G.dropXp(o.x + 14, o.y + 16, 2); G.dropAcorns(o.x + 14, o.y + 14, 3); G.style(15, 'Lampion!'); } }]] },
      ladybug: { w: 16, h: 14, pic: 'lady0', at: 'x', order: 29, comps: [], init(o) { o.old = G.save.lady.indexOf(G.L.i) >= 0; }, touch(o) { if (o.gone) return; o.gone = true; const p = G.P; G.burst('tr_star', o.x + 8, o.y + 7, 14, 120, 0.8); if (!o.old) { G.save.lady.push(G.L.i); G.L.glee = 1.4; G.pop('Glückskäfer ' + G.save.lady.length + '/' + G.C.STAGES.length + '!', o.x + 20, o.y - 10, 'myth'); SND.sfx('lady'); G.gainAcorns(20); } else { G.dropAcorns(o.x, o.y, 5); SND.sfx('gold'); } }, draw(o, s, c0, time) { s.set('lady' + (Math.floor(time * (near(o, 40) ? 14 : 3)) & 1)); } }
    };
    function snap(o) { SND.sfx('snap'); [0, 1].forEach(i => { const q = G.part('ob_twigb', o.x + i * 26, o.y, -40 + i * 60, -50, 0.9, 320); q.spin = i ? 5 : -5; }); G.burst('tr_leaf', o.x + 26, o.y + 6, 8, 90, 0.6, 80); G.dropAcorns(o.x + 26, o.y, 2); }
    function pop(o) { if (o.gone) return; o.gone = true; SND.sfx('pop'); G.burst('bubp', o.x + 13, o.y + 13, 9, 90, 0.4); G.flyItem(o.item, o.x + 4, o.y + 4, { vy: -40 }); G.style(10); }

    // ================================================================ which things live in which world (seeded per stage)
    const PLAN = {
      garden: { all: ['dandelion', 'mushroom', 'flower', 'bubble', 'pond', 'flower', 'mushroom'], 1: ['beehive', 'beehive', 'sprinkler', 'web'], 2: ['dandelion', 'dandelion', 'twig', 'leaf', 'web', 'beehive'], 3: ['beehive', 'twig', 'leaf', 'sprinkler'] },
      kitchen: { all: ['fan', 'honey', 'bubble', 'swirl', 'thermal'] }, toys: { all: ['fan', 'swirl', 'bubble', 'swirl'] }, cellar: { all: ['web', 'mushroom', 'bubble', 'web', 'pond'] }, roofs: { all: ['thermal', 'thermal', 'swirl', 'bubble', 'leaf'] },
      forest: { all: ['lampion', 'mushroom', 'flower', 'bubble', 'web', 'lampion'], 1: ['web', 'swirl'], 2: ['leaf', 'twig', 'leaf'], 3: ['lampion', 'twig'] },
      pond: { all: ['lily', 'fountain', 'bubble', 'lily', 'bubble'], 1: ['fountain', 'leaf'], 2: ['dandelion', 'flower'], 3: ['lily'] },
      snow: { all: ['icebig', 'icebig', 'bubble', 'swirl', 'ring'], 1: ['ring', 'ring'], 2: ['swirl', 'swirl'], 3: ['icebig'] },
      storm: { all: ['ring', 'cloudb', 'swirl', 'ring', 'bubble'], 1: ['cloudb', 'ring'], 2: ['cloudb', 'swirl'], 3: ['ring'] },
      paper: { all: ['box', 'ring', 'fan', 'bubble', 'box'], 1: ['ring', 'swirl'], 2: ['box', 'fan'], 3: ['ring', 'box'] },
      farm: { all: ['haybale', 'pumpkin', 'haybale', 'bubble', 'dandelion'], 1: ['swirl', 'fountain'], 2: ['pumpkin', 'pumpkin', 'leaf'], 3: ['haybale', 'pumpkin'] },
      suburb: { all: ['tramp', 'fountain', 'postbox', 'bubble', 'tramp'], 1: ['fountain', 'swirl'], 2: ['postbox', 'leaf'], 3: ['tramp', 'postbox'] }
    };
    function add(type, x, y) {
      const T = TYPES[type], o = { type: type, T: T, x: x === undefined ? G.VW + 30 : x, y: 0, w: T.w, h: T.h, t: 0, st: 0, s: [], shake: 0, gone: false, ph: Math.random() * 6 };
      o.y = y !== undefined ? y : T.at === 'g' ? GY - T.h + 2 : T.at === 't' ? 26 : T.at === 'fall' ? -10 : 40 + G.rand() * (GY - 90); if (T.at === 'fall' && x === undefined) o.x = G.VW * (0.55 + G.rand() * 0.4);
      spr(o, T.pic, T.order); T.comps.forEach(c => { if (COMP[c[0]].init) COMP[c[0]].init(o, c[1]); }); if (T.init) T.init(o); O.push(o); return o;
    }
    const kill = o => { if (o.T.kill) o.T.kill(o); if (o.gone && o.T.gone) o.T.gone(o); o.s.forEach(s => s.kill()); };
    G.addObj = add;
    return {
      stage: function (L) {
        O = L.obj = []; pi = 0; plan = []; const W = PLAN[L.def.theme] || { all: ['bubble', 'swirl'] }, r = G.rng(5100 + L.i * 91), pool = (W.all || []).concat(W[L.def.idx] || []), end = (L.flightGoal || L.def.len) - 5; let t = L.i === 0 ? 19 : 8, last = '';
        if (L.i === 0) { plan.push([19, 'flower'], [24, 'dandelion'], [31, 'mushroom']); t = 38; }
        while (t < end) { let k; do { k = pool[Math.floor(r() * pool.length)]; } while (k === last && pool.length > 2); last = k; plan.push([t, k]); t += 4.6 + r() * 3.4; }
        plan.push([end * (0.55 + r() * 0.2), 'ladybug', [GY - 24, 27, GY - 60][L.i % 3]]); if (L.def.theme === 'garden' && L.i > 0) plan.push([end * 0.45, 'dandelion']); plan.sort((a, b) => a[0] - b[0]);
      },
      upd: function (dt) {
        const L = G.L, p = G.P; while (pi < plan.length && plan[pi][0] <= L.ft) { const q = plan[pi++]; if (!L.boss) add(q[1], undefined, q[2]); }
        const N = L.nuts;
        for (let i = O.length - 1; i >= 0; i--) {
          const o = O[i], T = o.T; o.t += dt; o.shake -= dt; if (T.at !== 'a') o.x -= G.SCROLL * dt * (T.at === 'fall' ? 0.55 : 1); else o.x -= G.SCROLL * 0.6 * dt;
          const tch = !p.dead && L.endT <= 0 && near(o, 0);
          for (const c of T.comps) { const C = COMP[c[0]]; if (C.upd) C.upd(o, dt, c[1]); if (tch && C.touch) C.touch(o, dt, c[1]); } if (T.upd) T.upd(o, dt); if (tch && T.touch) T.touch(o, dt);
          if (!o.gone && o.x < G.VW - 4 && (T.shot || T.comps.some(c => COMP[c[0]].shot))) for (let k = 0; k < N.length && !o.gone; k++) { const n = N[k]; if (n.gone || n.x > o.x + o.w || n.x + n.w < o.x || n.y > o.y + o.h || n.y + n.h < o.y || (n.ob === o && n.pierce)) continue; let eat = false; for (const c of T.comps) if (COMP[c[0]].shot && COMP[c[0]].shot(o, n, c[1])) eat = true; if (T.shot && T.shot(o, n)) eat = true; if (eat) { n.ob = o; if (!n.pierce && !n.raw) n.gone = true; } }
          if (o.gone || o.x < -110 || o.y > GY + 20) { kill(o); O.splice(i, 1); }
        }
      },
      draw: function (dt, time, c0) {
        for (const o of O) { const s = o.s[0], T = o.T; s.sx = s.sy = 1; o.dy = 0; if (T.draw) T.draw(o, s, c0, time); if (T.bend) s.mesh.rotation.z = -G.windAt(o.x, o.ph) * 0.05 + (o.shake > 0 ? Math.sin(time * 50) * 0.05 : 0); s.mid(c0 + o.x + o.w / 2 + (T.ox ? 0 : 0) + (o.shake > 0 ? Math.sin(time * 70) * 1.4 : 0), T.at === 'g' ? GY + 2 - s.h / 2 + o.dy : T.at === 't' ? s.h / 2 - 2 : o.y + o.h / 2); if (T.at === 't') o.y = 18; }
      },
      list: () => O, types: () => Object.keys(TYPES), add: add
    };
  });
})();
