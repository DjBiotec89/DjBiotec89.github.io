// WildNutz – the big moment when something new is unlocked: a crate drops in, shakes, bursts open, and the new thing shows what it can do.
// UNLOCK.show([{kind, id}], done). kinds: gun power plane pilot hat paint world endless. Drawn on a small canvas (one drawn pixel = several screen pixels).
(function () {
  'use strict';
  const F = window.FLITZ; if (!F) return; const C = F.CONTENT, S = F.save, A = window.ART, $ = id => document.getElementById(id), PU = C.POWERUPS, TAU = Math.PI * 2;
  const box = $('unl'), cv = $('unlC'), g = cv.getContext('2d'), g0 = g, sfx = (n, a) => { try { window.SND && window.SND.sfx(n, a); } catch (e) {} };
  const low = () => { try { return S.fx === false || matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  let queue = [], cur = null, done = null, t = 0, last = 0, raf = 0, W = 280, H = 130, parts = [], pop = false, thud = 0, img = null, total = 0, plane = null;

  const COL = { gun: ['#5c2018', '#7a2e20', '#ff9a6a'], m: ['#14452f', '#1d5c3f', '#8af2b4'], p: ['#17345e', '#21467c', '#8cc8ff'], i: ['#5a3c10', '#7a5418', '#ffe27a'], plane: ['#164460', '#1f5a7c', '#9fe4ff'], pilot: ['#3a2560', '#4c337c', '#d0b4ff'], wear: ['#2c4a22', '#3c602e', '#d0f49a'], world: ['#1c4a4a', '#28605e', '#a8f4e0'], endless: ['#3a2560', '#523484', '#ffe27a'] };
  const KIND = { gun: 'Neue Hauptwaffe', m: 'Neuer Umbau', p: 'Neues Talent', i: 'Neuer Bonus', plane: 'Neues Flugzeug', pilot: 'Neuer Pilot', hat: 'Neuer Hut', paint: 'Neue Lackierung', world: 'Neue Welt', endless: 'Alles geschafft!' };
  // how a weapon looks in the little demonstration: [shot frame, flight path, pause between two volleys]
  const DEMO = { nut: ['nut', 'row', 0.2], spread: ['nut', 'fan', 0.35], double: ['nut', 'cross', 0.28], laser: ['laser', 'row', 0.26], wave: ['wave', 'wave', 0.34], boom: ['boomr', 'back', 0.6], fire: ['flame', 'flame', 0.05], bubble: ['bub', 'slow', 0.45], star: ['star', 'round', 0.45], cherry: ['cherryb', 'arc', 0.4], ice: ['icicle', 'row', 0.26], lightning: ['zap', 'fast', 0.34], saw: ['sawb', 'slowspin', 0.7], shotgun: ['confetti', 'spray', 0.5], beam: ['laser', 'beam', 0.03], yoyo: ['yoyo', 'yoyo', 1.1], vortex: ['vortex', 'slowspin', 1.2], melon: ['melon', 'burst', 0.9], horn: ['horn', 'grow', 0.6], honey: ['honeyb', 'arc', 0.4], pfly: ['pflyb', 'seek', 0.4], ember: ['emberb', 'row', 0.4],
    pea: ['peab', 'fast', 0.09], rubber: ['rubb', 'bounce', 0.5], dart: ['dartb', 'salvo', 0.55], snowb: ['snowbl', 'grow', 0.5], cards: ['cardb', 'lens', 0.5], fishb: ['fishs', 'swarm', 0.6], needle: ['needb', 'fast', 0.1], marble: ['marb', 'arc', 0.5], cork: ['corkb', 'fast', 0.4], leafst: ['leafb', 'swirl', 0.5], note: ['noteb', 'wave', 0.28], firefly: ['fflyb', 'seek', 0.4], drill: ['drillb0', 'slow', 0.7], gear: ['gearb', 'pair', 0.8], paint: ['paintb', 'blob', 0.5], spiky: ['spikyb', 'burst', 0.7], dandel: ['dandb', 'drift', 0.6], pinwheel: ['pinw', 'mill', 2], comet: ['cometb', 'comet', 1.2], bell: ['bellring', 'ring', 0.8],
    mzwil: ['f_mzwil', 'two', 0.28], mfire: ['f_mfire', 'row', 0.28], mfan: ['f_mfan', 'fan', 0.35], mice: ['f_mice', 'row', 0.28], mseek: ['f_mseek', 'seek', 0.35], msnake: ['f_msnake', 'wave', 0.35], mboom: ['f_mboom', 'burst', 0.5], mback: ['f_mback', 'back', 0.5], mbolt: ['f_mbolt', 'fast', 0.28], mgrow: ['f_mgrow', 'grow', 0.4], msplit: ['f_msplit', 'burst', 0.5], mcharge: ['f_mcharge', 'comet', 1], mrain: ['f_mrain', 'rain', 0.2], mspin: ['f_mspin', 'orbit', 1.4] };

  function frame(n, x, y, s, r, sx, g2) {                          // draws a frame of the sprite atlas centred at x, y
    const f = A.frames[n]; if (!f) return; const g = g2 || g0; g.save(); g.translate(Math.round(x), Math.round(y)); if (r) g.rotate(r); g.scale((s || 1) * (sx === undefined ? 1 : sx), s || 1); g.drawImage(A.canvas, f.x, f.y, f.w, f.h, -Math.floor(f.w / 2), -Math.floor(f.h / 2), f.w, f.h); g.restore();
  }
  const pick = f => A.frames[f + '_3'] ? f + '_3' : A.frames[f + '_1'] ? f + '_1' : f;
  function picture(src, cb) { const i = new Image(); i.onload = () => cb && cb(i); i.src = src; return i; }
  // the wooden crate, drawn once
  const crate = (() => { const c = document.createElement('canvas'); c.width = 48; c.height = 46; const q = c.getContext('2d'), r = (x, y, w, h, k) => { q.fillStyle = k; q.fillRect(x, y, w, h); };
    r(0, 0, 48, 46, '#2c1410'); r(1, 1, 46, 44, '#a8683c'); for (let y = 2; y < 44; y += 9) { r(2, y, 44, 8, y % 2 ? '#c07c46' : '#b4723f'); r(2, y, 44, 1, '#e0a468'); r(2, y + 7, 44, 1, '#7c4424'); }
    r(1, 1, 6, 44, '#d89a58'); r(41, 1, 6, 44, '#c08044'); r(1, 1, 46, 6, '#e4aa66'); r(1, 39, 46, 6, '#9c5c32'); [[3, 3], [43, 3], [3, 42], [43, 42]].forEach(p => { r(p[0], p[1], 2, 2, '#ffe9a0'); r(p[0] + 1, p[1] + 1, 1, 1, '#a87830'); });
    r(20, 1, 8, 44, '#ffce50'); r(20, 1, 2, 44, '#fff0a8'); r(26, 1, 2, 44, '#d8902c'); r(1, 18, 46, 8, '#ffce50'); r(1, 18, 46, 2, '#fff0a8'); r(1, 24, 46, 2, '#d8902c'); return c; })();
  const bow = (() => { const c = document.createElement('canvas'); c.width = 30; c.height = 16; const q = c.getContext('2d'); const e = (x, y, rx, ry, k) => { q.fillStyle = k; for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) if (i * i / (rx * rx) + j * j / (ry * ry) <= 1) q.fillRect(x + i, y + j, 1, 1); }; e(8, 7, 8, 6, '#2c1410'); e(21, 7, 8, 6, '#2c1410'); e(8, 7, 7, 5, '#ffce50'); e(21, 7, 7, 5, '#ffce50'); e(8, 7, 3, 2, '#c87c24'); e(21, 7, 3, 2, '#c87c24'); e(15, 7, 4, 5, '#2c1410'); e(15, 7, 3, 4, '#fff0a8'); return c; })();

  function size() { const w = box.clientWidth || 844, h = box.clientHeight || 390, k = Math.max(2, Math.round(Math.min(h / 128, w / 128))); W = Math.ceil(w / k); H = Math.ceil(h / k); cv.width = W; cv.height = H; g.imageSmoothingEnabled = false; }
  const planeX = () => Math.max(28, W / 2 - 62);
  const midY = () => Math.round(H * (H > W ? 0.3 : 0.31));
  function info(u) {
    const o = { kind: u.kind, id: u.id, label: KIND[u.kind], name: '', desc: '', use: '', col: COL.wear, demo: null };
    if (u.kind === 'gun' || u.kind === 'power') { const p = PU[u.id]; o.cat = u.kind === 'gun' ? 'gun' : p.cat; o.label = KIND[o.cat]; o.name = p.name; o.desc = p.desc; o.col = COL[o.cat]; o.src = F.icon('cap_' + u.id); o.scale = 1; o.demo = DEMO[u.id] || null; if (u.kind === 'gun') o.use = 'Ausrüsten'; }
    else if (u.kind === 'plane') { const p = C.PLANES[u.id]; o.name = p.name; o.desc = p.desc + ' Spezial: ' + p.skill.name + '.'; o.col = COL.plane; o.fly = [u.id, S.pilot]; o.use = 'Einsteigen'; }
    else if (u.kind === 'pilot') { const p = C.PILOTS[u.id]; o.name = p.name; o.desc = p.animal + '. ' + p.desc; o.col = COL.pilot; o.fly = [S.plane, u.id]; }
    else if (u.kind === 'hat' || u.kind === 'paint') { const p = C[u.kind === 'hat' ? 'HATS' : 'PAINTS'].find(q => q.id === u.id); o.name = p.name; o.desc = u.kind === 'hat' ? 'Steht jedem Piloten. Nur fürs Aussehen.' : 'Frische Farbe für dein Flugzeug. Nur fürs Aussehen.'; o.src = F.icon(u.kind === 'hat' ? 'hat' + u.id : 'pl_' + S.plane + '_' + S.pilot + '_0@' + S.hat + '.' + u.id); o.scale = u.kind === 'hat' ? 2 : 1; o.use = 'Anziehen'; }
    else if (u.kind === 'world') { const w = C.WORLDS[u.id], b = C.BOSSES[w.boss]; o.name = w.name; o.desc = w.desc + ' Dort wartet ' + b.name + '.'; o.col = COL.world; o.src = F.icon(b.f + '0'); o.dark = true; o.scale = 0; }
    else { o.name = 'Endlos-Flug'; o.desc = 'Eine Reise durch alle Welten, so weit du kommst. Mit zufälligen Gegnern und einem Boss nach jeder Etappe.'; o.col = COL.endless; o.fly = [S.plane, S.pilot]; }
    return o;
  }
  function next() {
    if (!queue.length) return close(); const u = queue.shift(), firstOne = cur === null; cur = info(u); parts = parts.filter(p => p.keep); pop = false; thud = 0; show.set(u.id); t = low() ? 1.2 : firstOne ? 0 : 0.62; img = null; plane = null;
    if (cur.src) picture(cur.src, i => { img = i; }); if (cur.fly || cur.demo) { const f = cur.fly || [F.planeOpen(S.plane) ? S.plane : 0, S.pilots[S.pilot] ? S.pilot : 0]; plane = [0, 1].map(q => picture(F.icon('pl_' + f[0] + '_' + f[1] + '_pose2_' + q))); }
    box.classList.remove('open'); box.style.setProperty('--uc', cur.col[2]); $('unlK').textContent = cur.label; $('unlN').textContent = cur.name; $('unlD').textContent = cur.desc; $('unlUse').textContent = cur.use; $('unlUse').hidden = !cur.use; $('unlUse').disabled = false; $('unlGo').textContent = queue.length ? 'Weiter' : 'Super!'; $('unlI').textContent = total > 1 ? (total - queue.length) + ' / ' + total : '';
  }
  function burst(n) { const x = W / 2, y = midY(), K = ['#ffd45c', '#8af2b4', '#8cc8ff', '#ff9a5c', '#fff6d0', '#c8a4ff']; for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.6, v = 60 + Math.random() * 130; parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, c: K[i % 6], s: Math.random() < 0.3 ? 3 : 2, l: 1.4 + Math.random() * 1.3, r: Math.random() * 9 }); } }
  function open() { pop = true; t = Math.max(t, 1.12); burst(low() ? 14 : 64); sfx('unlock'); if (!low()) for (let i = 0; i < 4; i++) parts.push({ x: W / 2 + (i % 2 ? 12 : -12), y: midY() + (i > 1 ? 8 : -8), vx: (i % 2 ? 1 : -1) * (50 + i * 14), vy: -70 + i * 22, plank: true, a: i, l: 1.3, r: 0 }); setTimeout(() => { if (cur) { box.classList.add('open'); if ($('unlGo').offsetParent) $('unlGo').focus({ preventScroll: true }); } }, low() ? 0 : 260); }

  // ---------------------------------------------------------------- demonstration: simple flight paths, seen from the side
  // o: { g, x, y, right, bottom, boom(x, y) } - functions, so that hangar and unlock show can share it
  function Demo(o) {
  let shots = [], volley = 0, cool = 0, demo = null;
  function fire() {
    const [f, p] = demo, x = o.x(), y = o.y(), W = o.right() + 26, add = (o) => shots.push(Object.assign({ f: f === 'confetti' ? 'confetti' + volley % 4 + '_3' : f === 'cardb' ? 'cardb' + volley % 2 + '_3' : pick(f), p: p, x: x, y: y, x0: x, y0: y, vx: 150, vy: 0, t: 0, l: 3, r: 0, s: 1, k: volley }, o)); volley++;
    const R = (n, fn) => { for (let i = 0; i < n; i++) fn(i, i - (n - 1) / 2); };
    if (p === 'fan') R(5, (i, c) => add({ vy: c * 24 })); else if (p === 'cross') [0, -80, 80].forEach(v => add({ vy: v, vx: v ? 110 : 150 })); else if (p === 'two') [-6, 6].forEach(o => add({ y: y + o })); else if (p === 'round') R(8, i => add({ vx: Math.cos(i * TAU / 8) * 110, vy: Math.sin(i * TAU / 8) * 110, r: i })); else if (p === 'spray') R(9, () => add({ vx: 120 + Math.random() * 80, vy: (Math.random() - 0.5) * 110, l: 0.6, f: 'confetti' + Math.floor(Math.random() * 4) + '_3' }));
    else if (p === 'flame') add({ vy: (Math.random() - 0.5) * 40, vx: 120, l: 0.6 }); else if (p === 'salvo') R(3, i => add({ x: x - i * 15, vx: 200 })); else if (p === 'lens') [-1, 1].forEach((s, i) => add({ k: s, f: 'cardb' + i + '_3' })); else if (p === 'swarm') R(5, (i, c) => add({ x: x - i % 3 * 9, y0: y + c * 7, k: i })); else if (p === 'swirl') R(3, i => add({ k: i * TAU / 3, vx: 95 })); else if (p === 'pair') R(2, i => add({ k: i * Math.PI, vx: 80 })); else if (p === 'drift') R(5, (i, c) => add({ vx: 34 + i % 3 * 14, vy: c * 14 }));
    else if (p === 'bounce') [-1, 1].forEach(s => add({ vy: s * 110, vx: 100 })); else if (p === 'orbit') R(5, i => add({ k: i * TAU / 5 })); else if (p === 'rain') add({ x: x + 26 + Math.random() * Math.max(30, W - x - 60), y: Math.max(-8, y - 60), vx: 14, vy: 150 }); else if (p === 'seek') R(2, i => add({ vy: i ? 90 : -90, vx: 80 })); else if (p === 'beam') add({ vx: 420, x: x + 4 }); else if (p === 'ring') add({ x: x - 14, vx: 0, l: 0.7 }); else if (p === 'fast') add({ vx: 230, y: y + (f === 'needb' ? [-4, 3, -1, 5][volley % 4] : 0) }); else if (p === 'comet') add({ vx: 120, s: 1.5 }); else add({});
  }
  function fly(s, dt) {
    s.t += dt; const mx = Math.min(o.right() - 14, s.x0 === undefined ? 1e9 : s.x0 + 100);
    switch (s.p) {
      case 'wave': s.x += 120 * dt; s.y = s.y0 + Math.sin(s.t * 8) * 11; break; case 'slow': case 'mill': case 'slowspin': s.x += (s.p === 'mill' ? Math.max(0, 130 - s.t * 200) : 70) * dt; if (s.p !== 'slow') s.r += dt * 11; if (s.p === 'mill') { s.l = Math.min(s.l, 2.4); if ((s.m = (s.m || 0) - dt) < 0) { s.m = 0.16; for (let i = 0; i < 4; i++) { const a = s.t * 3 + i * TAU / 4; shots.push({ f: 'seed_2', p: '', x: s.x, y: s.y, vx: Math.cos(a) * 110, vy: Math.sin(a) * 110, t: 0, l: 0.7, r: 0, s: 1 }); } } } break;
      case 'arc': s.vy += 190 * dt; if (s.t < dt * 1.5) s.vy = -70; s.x += 100 * dt; s.y += s.vy * dt; s.r += dt * 6; break; case 'back': s.vx -= 230 * dt; s.x += s.vx * dt; s.y = s.y0 + Math.sin(s.t * 3) * 7; s.r -= dt * 16; if (s.x < s.x0 - 8 && s.vx < 0) s.l = 0; break;
      case 'grow': s.x += 105 * dt; s.s = 1 + s.t * 1.1; break; case 'yoyo': s.x = s.x0 + 82 * (s.t < 0.3 ? s.t / 0.3 : s.t < 0.7 ? 1 : Math.max(0, 1 - (s.t - 0.7) / 0.3)); s.r -= dt * 20; s.l = 1 - s.t > 0 ? s.l : 0; break;
      case 'seek': case 'burst': case 'blob': if (s.p === 'seek') { s.vx += (150 - s.vx) * dt * 3; s.vy += ((s.y0 - s.y) * 7 - s.vy) * dt * 6; s.r = Math.atan2(s.vy, s.vx); } s.x += s.vx * dt; s.y += s.vy * dt; if (s.p !== 'seek' && s.x > mx) { s.l = 0; if (s.p === 'blob') shots.push({ f: 'blobp', p: 'hold', x: mx, y: s.y, vx: 0, vy: 0, t: 0, l: 0.9, r: 0, s: 1 }); else { for (let i = 0; i < 8; i++) shots.push({ f: 'seed_2', p: '', x: mx, y: s.y, vx: Math.cos(i * TAU / 8) * 100, vy: Math.sin(i * TAU / 8) * 100, t: 0, l: 0.5, r: i * TAU / 8, s: 1 }); o.boom(mx, s.y); } } break;
      case 'lens': s.x += 120 * dt; s.y = s.y0 + s.k * Math.sin(s.t * 4) * 20; break; case 'swarm': s.x += 115 * dt; s.y = s.y0 + Math.sin(s.t * 8 + s.k) * 4; break; case 'swirl': s.x += s.vx * dt; s.y = s.y0 + Math.sin(s.t * 6 + s.k) * Math.min(24, 5 + s.t * 24); s.r += dt * 7; break; case 'pair': s.x0 += s.vx * dt; s.x = s.x0 + Math.cos(s.t * 8 + s.k) * 11; s.y = s.y0 + Math.sin(s.t * 8 + s.k) * 15; s.r += dt * 9; break;
      case 'drift': if (s.t > 0.6) s.vx += 330 * dt; s.x += s.vx * dt; s.y += s.vy * dt * (s.t < 0.6 ? 1 : 0.2); break; case 'bounce': s.x += s.vx * dt; s.y += s.vy * dt; if (Math.abs(s.y - s.y0) > 26 && (s.y - s.y0) * s.vy > 0) s.vy = -s.vy; s.r += dt * 9; break;
      case 'orbit': if (s.t < 0.9) { const a = s.k + s.t * 6; s.x = s.x0 - 14 + Math.cos(a) * 30; s.y = s.y0 + Math.sin(a) * 24; s.r += dt * 9; } else { s.x += 190 * dt; s.r += dt * 9; } break; case 'ring': s.s = 0.25 + s.t * 1.7; break; case 'hold': break;
      default: s.x += s.vx * dt; s.y += s.vy * dt; if (s.p === 'rain' || s.p === 'fan' || s.p === 'cross') s.r = Math.atan2(s.vy, s.vx); if (s.p === 'comet') s.vx += 90 * dt;
    }
    if (o.solid && s.x > o.right() && s.t > 0.05) { o.boom(o.right(), s.y); return false; } return s.t < s.l && s.x < o.right() + 26 && s.x > -26 && s.y < o.bottom();
  }
  const draw = () => shots.forEach(s => { if (s.p === 'yoyo') { o.g.fillStyle = '#fff6e0'; o.g.fillRect(Math.round(o.x()), Math.round(s.y), Math.max(0, s.x - o.x()), 1); } frame(s.f, s.x, s.y, s.p === 'grow' || s.p === 'comet' || s.p === 'ring' ? s.s : 1, s.r, undefined, o.g); });
  return { set(id) { demo = DEMO[id] || null; shots = []; volley = 0; cool = 0; }, has: () => !!demo, step(dt, on) { if (demo && on) { cool -= dt; if (cool <= 0) { cool = demo[2]; fire(); } } shots = shots.filter(s => fly(s, dt)); }, draw: draw };
  }
  function boom(x, y) { for (let i = 0; i < 6; i++) parts.push({ x: x, y: y, vx: (Math.random() - 0.5) * 90, vy: (Math.random() - 0.5) * 90, c: i % 2 ? '#ffe27a' : '#ff9a3c', s: 2, l: 0.35, r: 0 }); }

  const show = Demo({ g: g, x: () => planeX() + 24, y: midY, right: () => W, bottom: () => H + 20, boom: boom });
  // ---------------------------------------------------------------- picture
  function draw(dt) {
    const cx = W / 2, cy = midY(), k = cur.col, now = performance.now() / 1000; g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = k[0]; g.fillRect(0, 0, W, H);
    g.fillStyle = k[1]; const R = W + H, spin = low() ? 0.2 : now * 0.22; for (let i = 0; i < 12; i++) { const a = spin + i * TAU / 12; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R); g.lineTo(cx + Math.cos(a + 0.26) * R, cy + Math.sin(a + 0.26) * R); g.fill(); }
    const glow = pop ? Math.min(1, (t - 1.1) * 3) : Math.max(0, (t - 0.5) * 0.7); g.globalAlpha = 0.16 * glow; g.fillStyle = k[2]; [62, 46, 32].forEach(r => { g.beginPath(); g.arc(cx, cy, r + Math.sin(now * 3) * 2, 0, TAU); g.fill(); }); g.globalAlpha = 1;
    if (!pop) {                                            // crate: falls, lands, shakes harder and harder
      const f = Math.min(1, t / 0.34), sh = t > 0.55 ? Math.sin(t * 46) * (t - 0.5) * 5 * (Math.floor(t * 5.4) % 2 ? 1 : 0.2) : 0, sq = t > 0.34 && t < 0.5 ? 1 - (0.5 - t) * 1.6 : 1, y = cy - (1 - f * f) * (cy + 60); if (f >= 1 && !thud) { thud = 1; sfx('stomp'); for (let i = 0; i < 10; i++) parts.push({ x: cx + (i - 4.5) * 5, y: cy + 23, vx: (i - 4.5) * 12, vy: -12, c: '#fff0d0', s: 2, l: 0.4, r: 0 }); }
      if (t > 0.6 && Math.floor(t * 10) !== Math.floor((t - dt) * 10)) sfx('acorn', Math.floor((t - 0.6) * 10));
      g.save(); g.translate(Math.round(cx + sh), Math.round(y + 23)); g.rotate(sh * 0.02); g.scale(2 - sq, sq); if (t > 0.6) { g.fillStyle = k[2]; g.globalAlpha = Math.min(0.8, (t - 0.6) * 1.6); g.fillRect(-27, -49, 54, 52); g.globalAlpha = 1; } g.drawImage(crate, -24, -46); g.drawImage(bow, -15, -57); g.restore(); if (t >= 1.12) open(); return;
    }
    const e = t - 1.12, up = Math.min(1, e / 0.34), sc = up < 1 ? 1.35 * Math.sin(up * 1.9) : 1; let ix = cx, iy = cy, is = sc, load = 0;
    if (cur.demo && plane) {                               // the new part flies into the plane, then it shows what it can do
      const q = Math.max(0, Math.min(1, (e - 0.95) / 0.5)), pin = 1 - Math.pow(1 - q, 3), px = -50 + (planeX() + 50) * pin, py = cy + Math.sin(now * 3) * 2; load = Math.max(0, Math.min(1, (e - 1.45) / 0.3)); const im = plane[Math.floor(now * 20) % 2];
      show.step(dt, load >= 1); show.draw();
      if (q > 0 && im.complete && im.width) g.drawImage(im, Math.round(px - im.width / 4), Math.round(py - im.height / 4 - 4), Math.round(im.width / 2), Math.round(im.height / 2));
      ix = cx + (planeX() + 6 - cx) * load; iy = cy - Math.sin(load * Math.PI) * 18; is = sc * (1 - load); if (load > 0 && load < 1) parts.push({ x: ix, y: iy, vx: 0, vy: 10, c: k[2], s: 2, l: 0.3, r: 0 }); if (load >= 1 && !cur.in) { cur.in = true; sfx('powerup'); boom(planeX() + 6, cy); }
    } else if (cur.fly && plane) { const im = plane[Math.floor(now * 20) % 2], p = Math.min(1, e / 0.5), s = Math.min(1.25, W > H ? 1 : 1.1); if (im.complete && im.width) { g.save(); g.translate(Math.round(cx), Math.round(cy - 4 + Math.sin(now * 2.6) * 3)); g.rotate((1 - p) * -6.283); g.scale(sc * s, sc * s); g.drawImage(im, -Math.round(im.width / 2), -Math.round(im.height / 2)); g.restore(); } if (Math.random() < dt * 14) parts.push({ x: cx - im.width * 0.4, y: cy, vx: -60, vy: (Math.random() - 0.5) * 10, c: '#ffffff', s: 3, l: 0.6, r: 0 }); }
    if (img && is > 0.02) { const s = is * (cur.scale === 2 ? 2 : cur.scale ? 1.5 : Math.min(1, 62 / img.height)), turn = e < 0.7 ? Math.cos(e / 0.7 * TAU * 1) : 1; g.save(); g.translate(Math.round(ix), Math.round(iy + (load ? 0 : Math.sin(now * 2.6) * 2))); g.scale(s * (Math.abs(turn) < 0.1 ? 0.1 : turn), s); if (cur.dark) { const d = Math.max(0, 1 - Math.max(0, e - 0.7) * 1.4); g.filter = d > 0 ? 'brightness(' + (1 - d).toFixed(2) + ')' : 'none'; } g.drawImage(img, -Math.round(img.width / 2), -Math.round(img.height / 2)); g.restore(); if (!low() && Math.random() < dt * 7 && !load) parts.push({ x: cx + (Math.random() - 0.5) * 70, y: cy + (Math.random() - 0.5) * 50, vx: 0, vy: -8, star: true, l: 0.5, r: 0, c: '#ffffff' }); }
    if (e < 0.16 && !low() && !S.set.noflash) { g.globalAlpha = 1 - e / 0.16; g.fillStyle = '#fff8e6'; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
  }
  function drawParts(dt) {
    parts = parts.filter(p => (p.l -= dt) > 0 && p.y < H + 30); parts.forEach(p => { p.vy += (p.star ? 0 : p.plank ? 220 : 90) * dt; p.vx *= 1 - dt * 0.8; p.x += p.vx * dt; p.y += p.vy * dt; p.r += dt * 7;
      if (p.plank) { g.save(); g.translate(p.x, p.y); g.rotate(p.r * (p.a % 2 ? 1 : -1)); g.drawImage(crate, p.a % 2 ? 24 : 0, p.a > 1 ? 23 : 0, 24, 23, -12, -11, 24, 23); g.restore(); }
      else if (p.star) { const s = p.l > 0.25 ? 2 : 1; g.fillStyle = p.c; g.fillRect(p.x - s, p.y, s * 2 + 1, 1); g.fillRect(p.x, p.y - s, 1, s * 2 + 1); } else { g.fillStyle = p.c; const w = p.s > 2 || Math.sin(p.r) > 0 ? p.s : 1; g.fillRect(Math.round(p.x), Math.round(p.y), w, p.s); } });
  }
  function tick(n) { if (!cur) return; raf = requestAnimationFrame(tick); const dt = Math.min(0.05, last ? (n - last) / 1000 : 0.016); last = n; t += dt; draw(dt); if (cur) drawParts(dt); }

  const api = { off: false, active: () => !!cur, left: () => queue.length,
    show(list, cb) { if (api.off || !list || !list.length) { if (cb) cb(); return false; } queue = list.slice(); total = queue.length; done = cb || null; cur = null; parts = []; last = 0; box.classList.add('on'); size(); try { window.SND && window.SND.init(); } catch (e) {} next(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick); return true; },
    tap() { if (!cur) return; if (!pop) { open(); return; } if (t < 1.5) return; sfx('ui'); next(); }, clear() { queue = []; if (cur) close(); } };
  function close() { cur = null; cancelAnimationFrame(raf); box.classList.remove('on', 'open'); const d = done; done = null; if (d) d(); }
  $('unlUse').addEventListener('click', e => { e.stopPropagation(); if (!cur) return; const ok = F.select({ gun: 'weapon' }[cur.kind] || cur.kind, cur.id); if (ok) { $('unlUse').textContent = 'Ist dran!'; $('unlUse').disabled = true; burst(24); sfx('reward', 3); $('unlGo').focus({ preventScroll: true }); } });
  $('unlGo').addEventListener('click', e => { e.stopPropagation(); api.tap(); }); box.addEventListener('click', () => { if (!pop) api.tap(); });
  addEventListener('keydown', e => { if (!cur) return; if (e.code === 'Enter' || e.code === 'Space' || e.code === 'Escape') { e.preventDefault(); if (e.target === $('unlUse') && e.code !== 'Escape') $('unlUse').click(); else api.tap(); } if (e.code !== 'Tab') e.stopImmediatePropagation(); }, true);
  addEventListener('resize', () => { if (cur) size(); });
  api.Demo = Demo; window.UNLOCK = api;
})();
