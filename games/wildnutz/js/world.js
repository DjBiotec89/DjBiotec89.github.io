// WildNutz – living world: seven depth layers, one wind for everything, plants that sway and react, weather, light and small creatures.
// Registers itself as a game module (see FLITZ_MODS in game.js). Outdoor scenes get the full set (garden: painted here from scratch,
// roofs: weather + light on top of the painted strips); rooms get dust motes and light only.
//
//  layer            speed   what
//  1 sky + sun      0.02    colour gradient of the current weather, sun / moon with aura
//  2 mountains      0.05
//  3 clouds         0.10    single clouds, own height, size and speed (plus wind)
//  4 far world      0.20    hills, village, windmills, woods
//  5 near garden    0.45    giant flowers, mushrooms, garden things (single plants, seeded per stage – never a repeating strip)
//  6 play field     1.00
//  7 foreground     1.30    grass, leaves; stays inside the lowest 26 px so it never hides a danger
(function () {
  'use strict';
  const MODS = window.FLITZ_MODS || (window.FLITZ_MODS = []), K = window.SCENE.kit, Pix = K.Pix, B = K.B, hex = K.hex, mix = K.mix, hash = K.hash, TAU = Math.PI * 2;
  const GW = 1024, GH = 256, GG = 224;                    // painted strips: size and ground line (1 px = 1 unit)

  // ================================================================ weather table (extend here)
  // sky: colours top -> horizon. tint: multiply light on the background, gnd: on the ground. sun: [x 0..1, y, colour, aura] (null = hidden)
  // cloud: 0..1 cover, ccol: cloud light. wind: base strength (+ = tail wind to the right). rain / snow / fog: amount 0..1. rays: light beams
  const WEATHER = {
    sun:     { name: 'Sonnenschein',   sky: ['#2f86e4', '#4a9ff0', '#74bdf7', '#a6daf9', '#d3eff6', '#f4f8e2'], tint: '#ffffff', gnd: '#ffffff', sun: [0.7, 46, '#fff6bf', '#ffeb9a'], cloud: 0.55, ccol: '#ffffff', wind: 0.25, rays: 0.5, pollen: 1 },
    dawn:    { name: 'Sonnenaufgang',  sky: ['#6a78d8', '#9a8ee4', '#d79bdc', '#f7b0b8', '#ffcf9c', '#ffeab0'], tint: '#ffe6dc', gnd: '#ffe2d0', sun: [0.62, 104, '#fff3b0', '#ffd08a'], cloud: 0.5, ccol: '#ffd9d6', wind: 0.12, rays: 0.7, pollen: 0.8, fog: 0.25 },
    dusk:    { name: 'Sonnenuntergang', sky: ['#4a4aa8', '#8a55b0', '#cf6a9e', '#f58a78', '#ffb466', '#ffdf90'], tint: '#ffd3b4', gnd: '#f6c0a4', sun: [0.4, 112, '#fff0a8', '#ffb060'], cloud: 0.5, ccol: '#ffc4a8', wind: 0.2, rays: 0.55, pollen: 0.6, flies: 0.4 },
    cloudy:  { name: 'Bewölkung',      sky: ['#6f9cc8', '#86b0d4', '#a1c4de', '#bcd6e6', '#d3e3ea', '#e6ece6'], tint: '#dfe8f0', gnd: '#dbe4ec', sun: null, cloud: 1, ccol: '#e6edf4', wind: 0.55, pollen: 0.6 },
    rain:    { name: 'Leichter Regen', sky: ['#5f86ac', '#7499ba', '#8aacc6', '#a2bfd2', '#b8cfda', '#cbdada'], tint: '#c4d4e6', gnd: '#c0cede', sun: null, cloud: 1, ccol: '#c9d6e4', wind: 0.35, rain: 0.45 },
    storm:   { name: 'Starkregen',     sky: ['#3c5478', '#4c678c', '#5f7c9e', '#7491ae', '#8aa4b8', '#9db2be'], tint: '#9fb4d0', gnd: '#a2b4cc', sun: null, cloud: 1, ccol: '#98aac4', wind: 0.8, rain: 1, fog: 0.2 },
    thunder: { name: 'Gewitter',       sky: ['#2a2f58', '#3a4070', '#4e5486', '#666a98', '#8082a6', '#9a98ae'], tint: '#8c96c0', gnd: '#949ac0', sun: null, cloud: 1, ccol: '#7c86ae', wind: 0.9, rain: 0.9, bolt: 1 },
    fog:     { name: 'Nebel',          sky: ['#9fb8c8', '#b0c6d2', '#c1d4dc', '#d1e0e4', '#dfe9e8', '#e9efe8'], tint: '#e2ecf0', gnd: '#dde6ea', sun: [0.55, 60, '#fffef0', '#f2f4e4'], cloud: 0.3, ccol: '#eef4f6', wind: 0.06, fog: 1 },
    snow:    { name: 'Schnee',         sky: ['#7f9cd0', '#98b2dc', '#b2c8e6', '#cadaee', '#dde8f4', '#ecf2f8'], tint: '#dfe8fc', gnd: '#e4ecff', sun: null, cloud: 0.8, ccol: '#f2f7ff', wind: -0.15, snow: 1 },
    night:   { name: 'Nacht',          sky: ['#0e1440', '#182056', '#24306e', '#344486', '#4a5c9c', '#6474ac'], tint: '#7484c4', gnd: '#7e88c0', sun: [0.72, 40, '#fdfbe6', '#8c9ae0'], moon: true, cloud: 0.35, ccol: '#5c6cae', wind: 0.1, stars: 1, flies: 1 },
    hive:    { name: 'Bienenstock',    sky: ['#4a2410', '#6e3814', '#94501a', '#b86c22', '#d88c30', '#f0b04c'], tint: '#ffd9a0', gnd: '#f2c48a', sun: null, cloud: 0, ccol: '#ffd890', wind: 0, pollen: 0.8 },
    aurora:  { name: 'Polarlicht',     sky: ['#0c1440', '#16245c', '#1f3c78', '#2c5c90', '#4a84a8', '#7cb0c0'], tint: '#8c9cd8', gnd: '#9aa8e0', sun: [0.3, 38, '#fdfbe6', '#8c9ae0'], moon: true, cloud: 0.2, ccol: '#6c84c0', wind: 0.1, stars: 1, snow: 0.25, rays: 1.5, rcol: '#7cf0b8' },
    autumn:  { name: 'Herbstlicht',    sky: ['#5a8cd0', '#84a8dc', '#b0c4dc', '#e0d4c0', '#f8d8a0', '#ffe4a8'], tint: '#ffd890', gnd: '#ffdca0', sun: [0.6, 84, '#fff3c0', '#ffd890'], cloud: 0.5, ccol: '#fff0dc', wind: 0.6, rays: 0.8, pollen: 0.6, leafy: 1 },
    blizzard:{ name: 'Schneesturm',    sky: ['#6a7ca8', '#7e90b8', '#94a4c6', '#aab8d2', '#c0cadc', '#d0d8e4'], tint: '#c4d0ec', gnd: '#ccd6f0', sun: null, cloud: 1, ccol: '#c8d2e8', wind: 0.85, snow: 1.6, fog: 0.5 },
    room:    { name: '',               sky: null, tint: '#ffffff', gnd: '#ffffff', sun: null, cloud: 0, ccol: '#ffffff', wind: 0, dust: 1, rays: 0.35 },
    roomdawn:{ name: 'Morgenlicht',    sky: null, tint: '#ffe8d4', gnd: '#fff0e0', sun: null, cloud: 0, ccol: '#ffffff', wind: 0, dust: 1.2, rays: 1 },
    roomeve: { name: 'Abendlicht',     sky: null, tint: '#ffd2a4', gnd: '#ffdcb8', sun: null, cloud: 0, ccol: '#ffffff', wind: 0, dust: 1, rays: 0.7, rcol: '#ffc070' },
    roomnight:{ name: 'Nachtlicht',    sky: null, tint: '#8f9ade', gnd: '#a4ace4', sun: null, cloud: 0, ccol: '#ffffff', wind: 0, dust: 0.4, flies: 0.5 },
    cave:    { name: '',               sky: null, tint: '#f0f0ff', gnd: '#ffffff', sun: null, cloud: 0, ccol: '#ffffff', wind: 0, dust: 0.5, flies: 0.8, rays: 0.4, rcol: '#9ab8ff' },
    cavefog: { name: 'Kellernebel',    sky: null, tint: '#d4d8f4', gnd: '#e4e6fa', sun: null, cloud: 0, ccol: '#ffffff', wind: 0, dust: 0.4, flies: 1, fog: 0.55 }
  };
  // ================================================================ lands: how each world is put together (garden here, the others in js/lands.js)
  // { sky: live weather sky?, strips: [{ paint() -> Pix or canvas, f: speed, dy }], haze, things(put, tools), near: groups, marks, far: groups, farY(x), hang, fgn, plan: [per stage [[second, weather]..]], leaves, birds, flutter }
  const LANDS = window.LANDS = {};

  // ================================================================ painting: far strips of the garden (native game pixels)
  function ridge(p, cx, top, base, slope, r, ramp, snow) {      // one mountain: lit left face, shaded right face, zigzag ridge and snow line
    let jag = 0; const cs = ramp.map(hex);
    for (let y = Math.round(top); y < base; y++) {
      const d = y - top; if (y % 4 === 0) jag += (r() - 0.5) * 5; const hw = d * slope + 2 + 2.2 * Math.sin(y * 0.55 + cx) + 1.6 * Math.sin(y * 0.23 + cx * 0.3);
      for (let x = Math.round(cx - hw); x <= cx + hw; x++) {
        const lit = x < cx + jag + 2 * Math.sin(y * 0.4), dx = (x - cx) / (hw + 1), e = Math.sin(dx * 9 + y * 0.09 + cx + 1.4 * Math.sin(y * 0.17 + cx)) + 0.7 * Math.sin(dx * 23 - y * 0.21) > 0.75, sn = snow && d < snow + 5 * Math.abs(((x * 0.16 + 100) % 2) - 1) * 1.6 + (lit ? 4 : -2);
        p.set(x, y, sn ? cs[lit ? 5 : 4] : cs[lit ? (e ? 2 : 3) : (e ? 0 : 1)]);
      }
    }
  }
  function land(p, fn, cols, steps) {                     // hill with clean tone steps and a light rim, no dithering
    const cs = cols.map(hex); for (let x = 0; x < p.w; x++) { const t = Math.round(fn(x)); for (let y = Math.max(0, t); y < p.h; y++) { const d = y - t + 1.6 * Math.sin(x * 0.11 + y * 0.3) + 1.2 * Math.sin(x * 0.043); let k = 0; while (k < steps.length && d >= steps[k]) k++; p.set(x, y, cs[Math.min(k, cs.length - 1)]); } }
  }
  const w1 = (b, list) => x => list.reduce((a, q) => a + q[0] * Math.sin(x / GW * TAU * q[1] + q[2]), b);
  function tree(p, x, y, s, ramp, r) { const q = []; for (let i = 0; i < 6; i++) { const a = r() * TAU, d = r() * s * 0.5; q.push([x + Math.cos(a) * d, y - s * 0.9 + Math.sin(a) * d * 0.8, s * (0.45 + r() * 0.2)]); } p.rect(x - 1, y - s * 0.5, 2, s * 0.6, ramp.trunk || '#7a6a78'); p.blobs(q, ramp, { edge: 1.4 }); }
  function fir(p, x, y, h, c) { const cs = c.map(hex); for (let k = 0; k < h; k++) { const w = (k % 5) * 0.55 + k * 0.26; for (let X = -w; X <= w; X++) p.set(Math.round(x + X), Math.round(y - h + k), cs[X < -w * 0.2 ? 1 : 0]); } }

  function mountains() {
    const p = new Pix(GW, GH, true), r = K.rng(23), R1 = ['#8facdc', '#9db9e4', '#aac5ea', '#bcd4f0', '#d9e6f8', '#f6fbff'], R2 = ['#7fa6cc', '#8fb6d6', '#9fc4de', '#b3d3e6', '#d9e6f8', '#f6fbff'];
    [[60, 96, 1.05], [190, 82, 0.9], [330, 104, 1.1], [470, 74, 0.86], [610, 100, 1.05], [760, 86, 0.92], [905, 100, 1.1]].forEach(q => ridge(p, q[0], q[1], 200, q[2], r, R1, 20));
    [[10, 132, 1.5], [130, 124, 1.4], [262, 136, 1.6], [400, 122, 1.4], [540, 134, 1.5], [690, 126, 1.4], [835, 138, 1.6], [960, 128, 1.5]].forEach(q => ridge(p, q[0], q[1], 210, q[2], r, R2, 0));
    land(p, w1(170, [[6, 2, 0.4], [4, 5, 1]]), ['#b4dfd2', '#a2d3c8', '#94c8c0'], [2, 12]);
    for (let i = 0; i < 120; i++) { const x = r() * GW; fir(p, x, w1(170, [[6, 2, 0.4], [4, 5, 1]])(x) + 3 + r() * 5, 8 + r() * 7, ['#7db4b4', '#90c4bc']); }
    return p;
  }
  const HILLA = w1(172, [[11, 2, 1.2], [5, 5, 0.3]]), HILLB = w1(192, [[8, 3, 2.4], [4, 7, 1]]);
  function farHills() {
    const p = new Pix(GW, GH, true), r = K.rng(31), LT = ['#5fa886', '#72ba88', '#8acb8c', '#a8dc98', '#c8ecac']; LT.trunk = '#8a7a7c';
    land(p, HILLA, ['#cdeea0', '#aedd92', '#9ad28c', '#8ac688'], [2, 9, 24]);
    // fields: ploughed stripes, lavender and grain in perspective
    [[120, 60, ['#c9b0e8', '#a98fd6']], [420, 74, ['#f4dd8c', '#e2c270']], [700, 58, ['#a4d67c', '#8cc672']], [900, 60, ['#f4dd8c', '#e2c270']]].forEach(q => { const a = hex(q[2][0]), b = hex(q[2][1]); for (let x = -q[1] / 2; x < q[1] / 2; x++) for (let y = 0; y < 17; y++) { const X = Math.round(q[0] + x), t = HILLA(((X % GW) + GW) % GW) + 5 + y, sl = x / (0.55 + y * 0.05); if (Math.abs(sl) > q[1] * 0.48) continue; p.set(X, Math.round(t), (Math.floor(sl / 4) & 1) ? a : b); } });
    [40, 66, 86, 236, 252, 330, 352, 372, 548, 566, 590, 604, 806, 828, 846, 980].forEach(x => tree(p, x, HILLA(x) + 6 + r() * 6, 8 + r() * 7, LT, r));
    land(p, HILLB, ['#a6e086', '#86cf7e', '#72c07a', '#62b078'], [2, 8, 20]);
    const path = hex('#f2e2b4'), path2 = hex('#dcc48c'); for (let y = 0; y < 40; y++) { const x = 300 + 26 * Math.sin(y * 0.16) - y * 0.8, w = 2 + y * 0.16; for (let X = 0; X < w; X++) { const Y = Math.round(HILLB(300) + 4 + y); p.set(Math.round(x + X), Y, X > w - 1.5 ? path2 : path); } }
    for (let i = 0; i < 260; i++) { const x = r() * GW, y = HILLB(x) + 4 + r() * 30, c = hex(['#ffffff', '#ffe27a', '#ff9cb8', '#c6f09a'][i & 3]); p.set(Math.round(x), Math.round(y), c); }
    return p;
  }
  // soft bank of hedges behind the garden plants
  function hedge() {
    const p = new Pix(GW, GH, true), r = K.rng(47), HG = ['#2f8a72', '#3a9a70', '#4cae6c', '#66c26e', '#8ad67c', '#b4ea90'], s = [];
    for (let i = 0; i < 190; i++) { const x = r() * GW; s.push([x, w1(208, [[7, 3, 0.6], [4, 8, 2]])(x) + r() * 24, 9 + r() * 9]); }
    p.blobs(s.concat(s.map(q => [q[0] + GW, q[1], q[2]])).filter(q => q[0] < GW + 24), HG, { cell: 3, amp: 0.34, edge: 3 }); for (let y = 218; y < GH; y++) for (let x = 0; x < GW; x++) if (!p.a[(y * GW + x) * 4 + 3]) p.set(x, y, hex('#2f8a72'));
    for (let i = 0; i < 80; i++) { const x = Math.round(r() * GW), y = Math.round(205 + r() * 16), c = i % 3 ? ['#ff9ab8', '#d8608c'] : ['#fff2c0', '#f2c45c']; p.set(x, y, hex(c[0])); p.set(x + 1, y, hex(c[0])); p.set(x, y + 1, hex(c[1])); p.set(x + 1, y + 1, hex(c[1])); }
    for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) p.blend(x, y, hex('#cdeee0'), 0.2);
    return p;
  }
  function hiveWall() {                                   // inside of the bee hive: wax cells, honey light
    const p = new Pix(512, GH, true), cs = ['#5a2c10', '#7a3e14', '#9c561a', '#c07624', '#e09a34', '#ffc860'].map(hex), r = K.rng(5);
    for (let y = 0; y < GH; y++) for (let x = 0; x < 512; x++) {
      const q = 32, h = 28, row = Math.floor(y / h), ox = (row & 1) * q / 2, u = ((x + ox) % q) - q / 2, v = (y % h) - h / 2, cx = Math.floor((x + ox) / q) % 16, e = Math.max(Math.abs(u) / 15.4, (Math.abs(u) * 0.5 + Math.abs(v) * 0.92) / 15.2), f = hash(cx + row * 31, row + 7), honey = f > 0.62;
      const depth = Math.min(1, Math.abs(y - 120) / 150); let L = e > 0.96 ? 3.2 : e > 0.84 ? (v < 0 ? 1.4 : 2.7) : honey ? 3.3 + (v > 3 ? 0.9 : 0) - (Math.abs(u + 5) < 2.4 && Math.abs(v + 4) < 4 ? -1.6 : 0) : 0.9 + (v > 4 ? 0.8 : 0); L -= 1.1 - depth * 0.9; p.set(x, y, mix(cs[Math.max(0, Math.min(5, Math.round(L)))], [58, 26, 14], 0.45 - depth * 0.25));
    }
    for (let i = 0; i < 26; i++) { const x = r() * 512, L = 12 + r() * 50, w = 2 + r() * 3; for (let y = 0; y < L; y++) for (let X = -w; X <= w; X++) { const k = y > L - w * 1.6 ? 1.25 : 0.55 + 0.45 * Math.max(0, 1 - y / 14); if (Math.abs(X) <= w * k) p.set(Math.round(x + X), 16 + y, X < -w * 0.2 ? cs[5] : cs[4]); } }
    for (let x = 0; x < 512; x++) { const d = 16 + 5 * Math.sin(x / 512 * TAU * 6) + 3 * Math.sin(x / 512 * TAU * 11); for (let y = 0; y < d; y++) p.set(x, y, cs[y > d - 3 ? 5 : 4]); }
    return p;
  }

  // ================================================================ painting: single plants and garden things (lit Buf, 2 px per unit)
  const ST = '#3f9650', LF = '#4fae52', GO = '#2c6a48';
  function daisy(h, col, eye) { const b = B(56, h), cx = 28, cy = 26; b.cap(cx, cy, cx + 3, h, 2.4, 3.2, ST); b.outline(GO); [[1, h - 34], [-1, h - 20]].forEach(q => { const l = B(56, h); l.ell(cx + q[0] * 11, q[1], 11, 4.4, LF, null, -q[0] * 0.5); l.outline(GO); b.blit(l); }); for (let i = 0; i < 11; i++) { const a = i / 11 * TAU, p = B(56, h); p.ell(cx + Math.cos(a) * 15, cy + Math.sin(a) * 14, 9, 4.2, col, null, a); p.outline('#8a7a9c'); b.blit(p); } const c = B(56, h); c.ell(cx, cy, 8, 7.4, eye || '#ffd23e'); c.outline('#a8641c'); b.blit(c); return b; }
  function poppy(h, col) { const b = B(56, h), cx = 28; b.cap(cx, 26, cx - 3, h, 2, 2.8, ST); b.outline(GO); [[18, 24, 12, 13], [38, 24, 12, 13], [28, 18, 13, 12], [28, 30, 14, 11]].forEach(q => { const p = B(56, h); p.ell(q[0], q[1], q[2], q[3], col); p.outline('#7a1c34'); b.blit(p); }); const c = B(56, h); c.ell(28, 24, 6, 5.4, '#3a2440'); c.ell(28, 23, 2.6, 2.2, '#8fce6a', ['#3a2440']); c.outline('#2a1830'); b.blit(c); return b; }
  function lavender(h) { const b = B(76, h), r = K.rng(h); [[12, 14], [26, 4], [40, 10], [54, 2], [66, 18]].forEach(q => { const s = B(76, h); s.cap(q[0], q[1] + 30, 38 + (q[0] - 38) * 0.4, h, 1.4, 1.8, ST); s.outline(GO); b.blit(s); const f = B(76, h); for (let k = 0; k < 7; k++) { f.ell(q[0] - 3.4 + (k & 1) * 2, q[1] + 6 + k * 5, 4, 3.6, '#8a6ae0'); f.ell(q[0] + 3.4 - (k & 1) * 2, q[1] + 7 + k * 5, 4, 3.6, '#a88cf0'); } f.outline('#4c3490'); b.blit(f); }); return b; }
  function bell(h) { const b = B(70, h); b.cap(16, h, 24, 30, 3, 2.4, ST); b.cap(24, 30, 48, 14, 2.4, 1.6, ST); b.outline(GO); [[30, 32], [44, 26], [57, 26]].forEach((q, i) => { const p = B(70, h); p.ell(q[0], q[1], 7.6, 9, '#5a8ef0'); p.poly([[q[0] - 9, q[1] + 11], [q[0] - 7, q[1]], [q[0] + 7, q[1]], [q[0] + 9, q[1] + 11], [q[0] + 4, q[1] + 7], [q[0], q[1] + 12], [q[0] - 4, q[1] + 7]], '#5a8ef0'); p.outline('#2a4a98'); b.blit(p); }); const l = B(70, h); l.cap(16, h - 4, 40, h - 44, 6, 1.4, LF); l.outline(GO); b.blit(l); return b; }
  function clock(h) { const b = B(76, h), cx = 38, cy = 36; b.cap(cx, cy, cx, h, 2.2, 3, '#7fb06a'); b.outline(GO); const g = B(76, h).flat(); for (let i = 0; i < 46; i++) { const a = i * 2.39996, R = 30 * Math.sqrt((i + 3) / 49), x = cx + Math.cos(a) * R, y = cy + Math.sin(a) * R; g.cap(cx, cy, x, y, 0.5, 0.5, '#dfe9f4'); g.ell(x, y, 3, 3, i % 3 ? '#ffffff' : '#eaf2ff'); } g.outline('#a8bcd8'); b.blit(g); const c = B(76, h); c.ell(cx, cy, 6, 6, '#c9a86a'); c.outline('#8a6a3a'); b.blit(c); return b; }
  function can() { const b = B(120, 92); b.cap(88, 60, 116, 26, 4, 3, '#5aa0c0'); b.outline('#24506c'); const s = B(120, 92); s.ell(114, 24, 6, 10, '#7cc0d8', null, 0.7); s.outline('#24506c'); b.blit(s); K.B; const h = B(120, 92); h.ell(24, 48, 20, 24, '#4a8cb0'); h.ell(24, 48, 13, 17, null); for (let i = 0; i < h.d.length; i++) { const x = i % 120, y = i / 120 | 0; if (((x - 24) / 13) ** 2 + ((y - 48) / 17) ** 2 < 1) h.d[i] = 0; } h.outline('#24506c'); b.blit(h); const m = B(120, 92); m.poly([[32, 30], [86, 30], [92, 91], [26, 91]], '#5fb0d0'); m.rect(28, 78, 62, 4, '#3a80a4', '*'); m.rect(31, 40, 57, 4, '#a4dcec', '*'); m.outline('#24506c'); const t = B(120, 92); t.ell(59, 30, 27, 6, '#3a80a4'); t.outline('#24506c'); b.blit(m); b.blit(t); return b; }
  function gnome() { const w = 72, h = 124, b = B(w, h), O = '#5a2430'; const bd = B(w, h); bd.ell(36, 98, 25, 25, '#3f7ad0'); bd.rect(12, 98, 50, 7, '#6e4321', '*'); bd.rect(32, 97, 9, 9, '#ffd54a', '*'); bd.outline(O); b.blit(bd); [[22, 118], [50, 118]].forEach(q => { const f = B(w, h); f.ell(q[0], q[1], 12, 6, '#6e4321'); f.outline(O); b.blit(f); }); const br = B(w, h); br.ell(36, 72, 20, 14, '#ffd9b8'); br.outline(O); b.blit(br); const bt = B(w, h); bt.poly([[15, 72], [57, 72], [50, 92], [36, 106], [22, 92]], '#ffffff'); bt.ell(26, 80, 11, 8, '#ffffff'); bt.ell(46, 80, 11, 8, '#ffffff'); bt.outline('#8a94b8'); b.blit(bt); const hh = B(w, h); hh.poly([[12, 64], [40, 4], [60, 64]], '#e5423c'); hh.ell(36, 63, 25, 6, '#e5423c'); hh.outline(O); b.blit(hh); b.ell(36, 76, 5, 4.4, '#f79a86'); b.rect(26, 69, 4, 5, '#2b1a20'); b.rect(43, 69, 4, 5, '#2b1a20'); b.rect(26, 69, 2, 2, '#ffffff'); b.rect(43, 69, 2, 2, '#ffffff'); return b; }
  function birdhouse() { const w = 76, h = 190, b = B(w, h), O = '#6a3a34'; b.rect(34, 60, 8, 130, '#a87850'); b.outline(O); const m = B(w, h); m.poly([[14, 38], [38, 14], [62, 38], [62, 78], [14, 78]], '#f2c878'); m.ell(38, 48, 9, 9, '#4a2a30'); m.cap(38, 64, 38, 64, 2.4, 2.4, '#a87850'); m.outline(O); b.blit(m); [[-1], [1]].forEach(q => { const r = B(w, h); r.cap(38, 12, 38 + q[0] * 32, 42, 4, 4, '#e0644c'); r.outline(O); b.blit(r); }); return b; }
  function scarecrow() { const w = 130, h = 196, b = B(w, h), O = '#5a3430'; b.rect(61, 60, 7, 136, '#a87850'); b.rect(10, 74, 110, 6, '#a87850'); b.outline(O); const s = B(w, h); s.poly([[22, 66], [108, 66], [110, 88], [84, 90], [88, 140], [42, 140], [46, 90], [20, 88]], '#4a9aa8'); s.rect(50, 100, 14, 14, '#f2b62c', '*'); s.rect(70, 116, 12, 12, '#e5423c', '*'); s.outline(O); b.blit(s); [[14, 77, -1], [116, 77, 1]].forEach(q => { const g = B(w, h); [-6, -2, 2, 6].forEach(d => g.cap(q[0], q[1], q[0] + q[2] * 11, q[1] + d, 1.4, 1, '#f4d070')); g.outline('#a8741c'); b.blit(g); }); const hd = B(w, h); hd.ell(65, 44, 21, 20, '#f2dcae'); hd.outline(O); b.blit(hd); b.cap(54, 38, 60, 44, 1.2, 1.2, '#2b1a20'); b.cap(60, 38, 54, 44, 1.2, 1.2, '#2b1a20'); b.cap(72, 38, 78, 44, 1.2, 1.2, '#2b1a20'); b.cap(78, 38, 72, 44, 1.2, 1.2, '#2b1a20'); b.cap(55, 54, 66, 58, 0.9, 0.9, '#8a2438'); b.cap(66, 58, 77, 53, 0.9, 0.9, '#8a2438'); const ht = B(w, h); ht.ell(65, 27, 34, 6, '#e2b45c'); ht.poly([[46, 27], [50, 4], [80, 4], [84, 27]], '#e2b45c'); ht.rect(47, 19, 36, 5, '#e5423c', '*'); ht.outline(O); b.blit(ht); return b; }
  function boots() { const b = B(96, 100); [[8, '#f2b62c'], [46, '#ffd23e']].forEach(q => { const p = B(96, 100); p.rect(q[0], 40, 22, 46, q[1]); p.ell(q[0] + 20, 86, 21, 12, q[1]); p.rect(q[0], 44, 22, 4, '#fff3c0', '*'); p.rect(q[0], 93, 41, 5, '#8a5a2c', '*'); p.outline('#8a4a1c'); b.blit(p); }); const f = B(96, 100); [[16, 22, '#ff8aa8'], [56, 14, '#ffffff'], [66, 30, '#b894f4']].forEach(q => { f.cap(q[0], q[1], q[0] + 2, 44, 1.2, 1.4, ST); for (let i = 0; i < 6; i++) f.ell(q[0] + Math.cos(i) * 5.4, q[1] + Math.sin(i) * 5.4, 4.4, 4.4, q[2]); f.ell(q[0], q[1], 3.4, 3.4, '#ffd23e'); }); f.outline(GO); b.blit(f); return b; }
  function fence(n) { const w = n * 30 + 6, b = B(w, 82); b.rect(0, 26, w, 8, '#eadcc0'); b.rect(0, 58, w, 8, '#eadcc0'); b.outline('#8a94ac'); for (let i = 0; i < n; i++) { const p = B(w, 82), x = i * 30 + 6; p.poly([[x, 14], [x + 10, 2], [x + 20, 14], [x + 20, 82], [x, 82]], '#fdf6e4'); p.rect(x + 8, 28, 3, 3, '#b8a890', '*'); p.outline('#8a94ac'); b.blit(p); } return b; }
  function shrub(w, h, seed) { const p = new Pix(w, h, false), r = K.rng(seed), s = K.bush(w / 2, h - 2, w - 34, h - 26, r, 130); p.blobs(s, ['#2a7a5c', '#36905c', '#4cac5c', '#6cc462', '#98dc74', '#c4f094'], { cell: 4, amp: 0.36, edge: 4 }); for (let i = 0; i < w / 9; i++) { const x = 14 + r() * (w - 28), y = 14 + r() * (h - 26); if (p.a[(Math.round(y) * w + Math.round(x)) * 4 + 3]) p.blobs([[x, y, 3.6]], seed & 1 ? ['#c8406c', '#f070a0', '#ffc0d4'] : ['#e8a03c', '#ffd45c', '#fff4c0']); } return p; }
  function farHouse(roof, wall) { const b = B(84, 82), O = '#8a7488'; b.rect(12, 38, 60, 44, wall); b.outline(O); [[20, 48], [50, 48]].forEach(q => { b.rect(q[0], q[1], 13, 12, '#7cb8e0', '*'); b.rect(q[0] + 6, q[1], 1, 12, '#ffffff', '*'); b.rect(q[0], q[1] + 5, 13, 1, '#ffffff', '*'); }); b.rect(36, 62, 12, 20, '#b8704c', '*'); const r = B(84, 82); r.rect(58, 6, 9, 20, '#c98a6a'); r.poly([[4, 42], [24, 12], [60, 12], [80, 42]], roof); r.outline(O); b.blit(r); return b; }
  function chapel() { const b = B(70, 120), O = '#8a7488'; b.rect(22, 56, 44, 64, '#fbf0dc'); b.outline(O); const t = B(70, 120); t.rect(8, 40, 24, 80, '#fff8ea'); t.ell(20, 58, 5, 6, '#7cb8e0', '*'); t.outline(O); b.blit(t); const r = B(70, 120); r.poly([[2, 44], [20, 4], [38, 44]], '#7a8cd0'); r.poly([[32, 60], [42, 42], [62, 42], [69, 60]], '#7a8cd0'); r.outline(O); b.blit(r); b.rect(44, 84, 9, 16, '#7cb8e0', '*'); return b; }
  function mill() { const b = B(64, 120), O = '#8a7080'; b.poly([[18, 44], [46, 44], [56, 120], [8, 120]], '#f6ead2'); b.rect(26, 94, 12, 26, '#b8704c', '*'); b.rect(27, 66, 9, 11, '#7cb8e0', '*'); b.outline(O); const r = B(64, 120); r.poly([[12, 48], [32, 16], [52, 48]], '#d8604c'); r.outline(O); b.blit(r); return b; }
  function blades() { const b = B(104, 104), O = '#8a7080'; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.2, c = Math.cos(a), s = Math.sin(a), q = B(104, 104); q.poly([[52 + c * 10, 52 + s * 10], [52 + c * 48, 52 + s * 48], [52 + c * 48 - s * 13, 52 + s * 48 + c * 13], [52 + c * 14 - s * 11, 52 + s * 14 + c * 11]], '#fff6e4'); for (let k = 1; k < 5; k++) q.cap(52 + c * (10 + k * 8), 52 + s * (10 + k * 8), 52 + c * (10 + k * 8) - s * 12, 52 + s * (10 + k * 8) + c * 12, 0.7, 0.7, '#c9b49a', '*'); q.outline(O); b.blit(q); b.cap(52, 52, 52 + c * 49, 52 + s * 49, 1.8, 1.4, '#a8806a'); } b.ell(52, 52, 5, 5, '#a8806a'); return b; }
  function grassTuft(w, h, n, seed, c) { const p = new Pix(w, h, false), r = K.rng(seed), cs = c.map(q => q.map(hex)); for (let k = 0; k < n; k++) { const x = 6 + r() * (w - 12), L = h * (0.45 + r() * 0.52), l = (r() - 0.5) * 16, q = cs[k % cs.length]; for (let t = 0; t < 1; t += 0.5 / L) { const ww = Math.max(1, Math.round(3.4 * (1 - t))); for (let i = 0; i < ww; i++) p.set(Math.round(x + l * t * t + i), Math.round(h - 1 - L * t), i < ww / 2 ? q[1] : q[0]); } } return p; }
  function fgLeaf(w, h, seed) { const p = new Pix(w, h, false), r = K.rng(seed), A = [hex('#16483e'), hex('#1f5f4a'), hex('#2f7c56')]; for (let k = 0; k < 5; k++) { const x = w / 2 + (k - 2) * w * 0.1, l = (k - 2) * w * 0.17 + (r() - 0.5) * 6, L = h * (0.7 + r() * 0.28); for (let t = 0; t < 1; t += 0.4 / L) { const ww = Math.max(1, w * 0.13 * Math.sin(Math.min(1, t * 1.15 + 0.12) * Math.PI)); for (let i = -ww / 2; i < ww / 2; i++) p.set(Math.round(x + l * t * t + i), Math.round(h - 1 - L * t), Math.abs(i) < 0.6 ? A[2] : i < 0 ? A[1] : A[0]); } } return p; }
  function flutter(fr, c) { const b = B(24, 20), O = c[2]; if (fr) { b.ell(8, 8, 3.4, 6.5, c[0], null, -0.3); b.ell(15, 8, 3, 6, c[1], null, 0.3); } else { b.ell(6.5, 8, 6, 6, c[0]); b.ell(16.5, 8, 5.6, 5.6, c[1]); b.ell(8, 14, 4, 3.4, c[1]); b.ell(15, 14, 3.6, 3, c[0]); } b.outline(O); b.cap(11.5, 5, 11.5, 15, 1, 1, '#3a2440'); return b; }
  function bird(fr) { const b = B(20, 14).flat(); if (fr) { b.cap(2, 9, 9, 7, 1, 1.3, '#4a5a8c'); b.cap(9, 7, 17, 9, 1.3, 1, '#4a5a8c'); } else { b.cap(2, 2, 9, 7, 1, 1.3, '#4a5a8c'); b.cap(9, 7, 17, 2, 1.3, 1, '#4a5a8c'); } return b; }
  function cloudPix(w, h, seed) { const p = new Pix(w, h, false), r = K.rng(seed); const s = K.cumulus(w / 2, h - 6, w - 30, h - 14, r).filter(q => q[0] - q[2] > 0 && q[0] + q[2] < w); p.blobs(s, ['#9db8e8', '#b8d0f4', '#d3e4fb', '#eaf4fe', '#ffffff', '#ffffff'], { glob: 0.45 }); for (let y = h - 5; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4 + 3; p.a[i] = 0; } return p; }

  LANDS.garden = {
    sky: true, lip: 7, haze: '#cdeee6', flutter: 1, birds: 1, leaves: ['leaf', 'leaf', 'leaf2'], fgn: ['fg1', 'fg2', 'fg3', 'fg3'],
    strips: [{ paint: mountains, f: 0.05, dy: 2 }, { paint: farHills, f: 0.2 }, { paint: hedge, f: 0.42 }],
    plan: [[[0, 'dawn'], [22, 'sun']], [[0, 'sun'], [24, 'cloudy'], [36, 'rain'], [56, 'sun']], [[0, 'cloudy'], [24, 'sun'], [50, 'dusk']], [[0, 'sun'], [26, 'dusk']]],
    farY: X => HILLB(X) - 8, far: [['hou1', 'hou2', 'chap', 'hou3'], ['mill'], ['hou2', 'hou1'], ['mill', 'hou3'], ['chap', 'hou1']],
    near: k => { const g = [['sun1', 'gr2', 'dai2'], ['tul1', 'tul2', 'tul1', 'gr1'], ['msh1', 'msh2', 'gr3'], ['dai1', 'dai2', 'dai1', 'gr1', 'dai2'], ['pop1', 'pop2', 'pop1', 'gr2'], ['lav', 'lav', 'gr1', 'lav'], ['sun2', 'sun1', 'gr1'], ['shr1', 'bell', 'gr3'], ['shr3'], ['tul3', 'bell', 'tul3', 'gr2'], ['msh3', 'gr1', 'msh2'], ['clk', 'gr3', 'clk', 'dai2'], ['shr2', 'pop2', 'gr1']]; if (k === 2) for (let i = 0; i < 7; i++) g.push(['clk', 'gr3', 'clk']); if (k === 1) for (let i = 0; i < 4; i++) g.push(['lav', 'sun2', 'gr1', 'lav']); return g; },
    marks: ['can', 'gnome', 'bird', 'scare', 'boots', 'fen5', 'fen3'],
    things: function (put, T) {
      const H = 0.36, s = T.s, fw = T.fw;
      put('sun1', K.sunflower(250, 1, 5), H, fw(1)); put('sun2', K.sunflower(200, 1, -6), H, fw(1.1));
      put('tul1', K.tulip('#e8507c', '#ff8aa8', 138), H, fw(1.2)); put('tul2', K.tulip('#f0a020', '#ffd45c', 112), H, fw(1.1)); put('tul3', K.tulip('#8a5cd8', '#b894f4', 146), H, fw(1.2));
      put('msh1', K.toadstool(120, 104, '#e0463e'), H, { sway: 0.12 }); put('msh2', K.toadstool(74, 66, '#e88a34'), H, { sway: 0.12 }); put('msh3', K.toadstool(92, 82, '#c0509c'), H, { sway: 0.12 });
      put('dai1', daisy(130, '#ffffff'), H, fw(1.3)); put('dai2', daisy(96, '#ffd9ec', '#f2b62c'), H, fw(1.3)); put('pop1', poppy(116, '#f0483c'), H, fw(1.4)); put('pop2', poppy(88, '#ff7a4c'), H, fw(1.4)); put('lav', lavender(108), H, fw(1.2)); put('bell', bell(120), H, fw(1.1)); put('clk', clock(140), H, fw(1.5));
      put('can', can(), H, s); put('gnome', gnome(), H, s); put('bird', birdhouse(), H, s); put('scare', scarecrow(), H, { sway: 0.18 }); put('boots', boots(), H, s); put('fen3', fence(3), H + 0.06, s); put('fen5', fence(5), H + 0.06, s);
      put('shr1', shrub(150, 84, 3), 0.08, { sway: 0.35, react: 1 }); put('shr2', shrub(110, 64, 4), 0.08, { sway: 0.35, react: 1 }); put('shr3', shrub(190, 100, 9), 0.08, { sway: 0.3, react: 1 });
      const GR = [['#2f8a5c', '#54b862'], ['#3a9c58', '#7ed070'], ['#24785c', '#46a868']]; put('gr1', grassTuft(80, 60, 16, 2, GR), 0.05, fw(1.6)); put('gr2', grassTuft(110, 84, 20, 5, GR), 0.05, fw(1.6)); put('gr3', grassTuft(60, 44, 12, 8, GR), 0.05, fw(1.6));
      put('hou1', farHouse('#e0644c', '#fbeed2'), 0.3, s); put('hou2', farHouse('#c07a4c', '#fff6e6'), 0.3, s); put('hou3', farHouse('#7a8cd0', '#fbeed2'), 0.3, s); put('chap', chapel(), 0.3, s); put('mill', mill(), 0.26, { sway: 0, top: 'blad' }); put('blad', blades(), 0.26, s);
      put('fg1', fgLeaf(90, 50, 3), 0, fw(1.5)); put('fg2', fgLeaf(64, 38, 6), 0, fw(1.5)); put('fg3', grassTuft(110, 50, 26, 11, [['#174a3c', '#236650'], ['#1c5a46', '#2f8058']]), 0, fw(1.8));
    }
  };
  window.WORLDKIT = { ridge: ridge, land: land, w1: w1, tree: tree, fir: fir, daisy: daisy, poppy: poppy, bell: bell, clock: clock, shrub: shrub, fence: fence, grassTuft: grassTuft, fgLeaf: fgLeaf, blades: blades, GW: GW, GH: GH, GG: GG };

  // ================================================================ module
  MODS.push(function (G) {
    const THREE = G.THREE, scene = G.scene, VH = G.VH, GY = G.GROUND_Y, clamp = G.clamp;
    const M = { wind: 0, gust: 0 }; G.env = { wx: 0, wy: 0, wet: 0, weather: 'sun' };
    // -------- the wind: one travelling wave for the whole world. x: world position on the layer, returns about -1..1.6
    let T = 0, windNow = 0.2, vy = 0;
    G.windAt = function (x, ph) { return windNow * (0.75 + 0.5 * Math.sin(x * 0.012 - T * 1.7) + 0.28 * Math.sin(x * 0.031 - T * 3.1 + (ph || 0))) + 0.1 * Math.sin(T * 1.9 + (ph || 0) * 5); };

    const grp = new THREE.Group(); scene.add(grp);
    const plain = (color, order, blend) => { const m = new THREE.Mesh(G.unit, new THREE.MeshBasicMaterial({ color: color, transparent: true, depthTest: false, depthWrite: false })); if (blend) m.material.blending = blend; m.renderOrder = order; m.frustumCulled = false; return m; };
    const strip = (order, w) => { const m = new THREE.Mesh(G.unit, null); m.renderOrder = order; m.visible = false; m.frustumCulled = false; grp.add(m); return { m: m, w: w || GW, f: 0 }; };
    // sky: two gradients that fade into each other
    const skies = [0, 1].map(i => { const c = document.createElement('canvas'); c.width = 4; c.height = VH; const m = new THREE.Mesh(G.unit, G.mat(G.tex(c))); m.renderOrder = 0.1 + i * 0.1; m.visible = false; grp.add(m); return { m: m, c: c, k: '' }; });
    function paintSky(s, id) {
      if (s.k === theme + id) return; s.k = theme + id; const w = { sky: land && land.skies && land.skies[id] || WEATHER[id].sky }, g = s.c.getContext('2d'), im = g.createImageData(4, VH), n = w.sky.length - 1, cs = w.sky.map(hex), N = 34;      // 34 clean bands, one soft row pair between them
      for (let y = 0; y < VH; y++) for (let x = 0; x < 4; x++) { const t = Math.min(0.999, y / 206), q = t * N, b = Math.floor(q) + (q % 1 > 0.72 && ((x + y) & 1) ? 1 : 0), p = Math.min(n - 0.001, b / N * n), k = Math.floor(p), c = mix(cs[k], cs[k + 1], p - k), i = (y * 4 + x) * 4; im.data[i] = c[0]; im.data[i + 1] = c[1]; im.data[i + 2] = c[2]; im.data[i + 3] = 255; }
      g.putImageData(im, 0, 0); s.m.material.map.repeat.x = 1; s.m.material.map.needsUpdate = true;
    }
    // sun / moon with aura (stepped rings, no dithering)
    const orb = [0, 1].map(k => { const c = document.createElement('canvas'); c.width = c.height = 160; const g = c.getContext('2d'); if (!k) { [78, 62, 48, 36].forEach((r, i) => { g.globalAlpha = 0.13 + i * 0.05; g.fillStyle = '#fff'; for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(r * r - y * y)); g.fillRect(80 - w, 80 + y, w * 2, 1); } }); } else { const r = 17; g.fillStyle = '#fff'; for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(r * r - y * y)); g.fillRect(80 - w, 80 + y, w * 2, 1); } } const m = new THREE.Mesh(G.unit, G.mat(G.tex(c))); m.scale.set(160, 160, 1); m.renderOrder = 0.4 + k * 0.05; m.visible = false; grp.add(m); return m; });
    const crater = (() => { const c = document.createElement('canvas'); c.width = c.height = 34; const g = c.getContext('2d'); g.fillStyle = '#c9cce8'; [[9, 10, 4], [20, 18, 5], [11, 23, 3], [23, 8, 2]].forEach(q => { for (let y = -q[2]; y <= q[2]; y++) { const w = Math.floor(Math.sqrt(q[2] * q[2] - y * y)); g.fillRect(q[0] - w, q[1] + y, w * 2, 1); } }); const m = new THREE.Mesh(G.unit, G.mat(G.tex(c))); m.scale.set(34, 34, 1); m.renderOrder = 0.5; m.visible = false; grp.add(m); return m; })();
    const rays = [0, 1, 2, 3].map(i => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(12), 3)); g.setIndex([0, 1, 2, 1, 3, 2]); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: '#fff2b8', transparent: true, opacity: 0, depthTest: false, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })); m.renderOrder = 8.2; m.frustumCulled = false; grp.add(m); return m; });
    const ST3 = [strip(1), strip(3), strip(5)], HV = strip(8, 512); HV.f = 0.5;
    const tint = plain('#ffffff', 9, THREE.MultiplyBlending), gtint = plain('#ffffff', 12, THREE.MultiplyBlending); tint.material.premultipliedAlpha = gtint.material.premultipliedAlpha = false; grp.add(tint, gtint);
    const boltFl = plain('#cfd8ff', 9.1, THREE.AdditiveBlending); boltFl.visible = false; grp.add(boltFl);

    // -------- prop atlas: every plant exists once, instances bend in the wind
    let pmat = null, PF = {}, ptex = null;
    const WC = new Map();                                // the two worlds painted last: going back to the world you just left costs nothing
    function atlas(L, hit) {
      if (hit) { PF = hit.PF; if (ptex) ptex.dispose(); ptex = G.tex(hit.cv); pmat.map = ptex; pmat.needsUpdate = true; M.atlas = hit.cv; return hit; }
      const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 1024; const g = cv.getContext('2d'); let x = 1, y = 1, rh = 0; const hz = hex(L.haze || '#cdeee6'); PF = {};
      const put = (n, b, haze, o) => {
        const pix = b instanceof Pix, h = b.half(), c = document.createElement('canvas'); c.width = h.w; c.height = h.h; if (x + h.w + 1 > 1024) { x = 1; y += rh + 1; rh = 0; } if (y + h.h > 1024) console.error('world atlas overflow ' + n);
        if (pix) { if (haze) for (let yy = 0; yy < h.h; yy++) for (let xx = 0; xx < h.w; xx++) h.blend(xx, yy, hz, haze); g.drawImage(h.canvas(), x, y); } else { h.draw(c.getContext('2d'), 0, 0, haze ? hz : null, haze || 0); g.drawImage(c, x, y); }
        PF[n] = Object.assign({ x: x, y: y, w: h.w, h: h.h, sway: 1 }, o || {}); x += h.w + 1; rh = Math.max(rh, h.h); };
      const s = { sway: 0 }; L.things(put, { s: s, fw: k => ({ sway: k, react: 1 }) });
      [['#ff9c3c', '#ffd05c', '#7a3418'], ['#5aa8f0', '#a8d8ff', '#284a80'], ['#ff8ab8', '#ffd0e0', '#80305c'], ['#fff6d8', '#ffffff', '#8a7a9c']].forEach((c, i) => { put('but' + i + '0', flutter(0, c), 0, s); put('but' + i + '1', flutter(1, c), 0, s); });
      put('brd0', bird(0), 0, s); put('brd1', bird(1), 0, s);
      [[190, 74, 4], [140, 58, 9], [250, 92, 14], [96, 42, 21], [170, 64, 33]].forEach((q, i) => put('cl' + i, cloudPix(q[0], q[1], q[2]), 0, s));
      const lf = B(16, 12); lf.ell(8, 6, 6.4, 3.4, '#6cc65a', null, 0.4); lf.cap(3, 4, 13, 8, 0.5, 0.5, '#c4f09a', ['#6cc65a']); lf.outline('#2c6a48'); put('leaf', lf, 0, s); const lf2 = B(16, 12); lf2.ell(8, 6, 6.4, 3.4, '#f2a23c', null, -0.4); lf2.outline('#9a4a1c'); put('leaf2', lf2, 0, s); const pt = B(12, 10); pt.ell(6, 5, 4.6, 3, '#ffb4cc', null, 0.5); pt.outline('#d8709c'); put('petal', pt, 0, s);
      if (ptex) ptex.dispose(); ptex = G.tex(cv); if (pmat) { pmat.map = ptex; pmat.needsUpdate = true; } else pmat = G.mat(ptex); M.atlas = cv; return { cv: cv, PF: PF, strips: [] };
    }
    const pool = [];
    function prop(name, order, own) {
      const f = PF[name]; let p = pool.pop(); if (!p) { const g = new THREE.PlaneGeometry(1, 1, 1, 3); p = { g: g, m: new THREE.Mesh(g, pmat) }; p.m.frustumCulled = false; grp.add(p.m); }
      p.m.material = own || pmat; p.m.visible = true; p.m.renderOrder = order; p.m.rotation.z = 0; p.f = f; p.name = name; const u0 = f.x / 1024, u1 = (f.x + f.w) / 1024, uv = p.g.attributes.uv; for (let r = 0; r < 4; r++) { const v = 1 - (f.y + f.h * r / 3) / 1024; uv.setXY(r * 2, u0, v); uv.setXY(r * 2 + 1, u1, v); } uv.needsUpdate = true; p.b = 9; bend(p, 0); return p;
    }
    function bend(p, b) { b = Math.round(b); if (p.b === b) return; p.b = b; const f = p.f, a = p.g.attributes.position; for (let r = 0; r < 4; r++) { const t = 1 - r / 3, o = b * t * t, y = f.h / 2 - f.h * r / 3; a.setXYZ(r * 2, -f.w / 2 + o, y, 0); a.setXYZ(r * 2 + 1, f.w / 2 + o, y, 0); } a.needsUpdate = true; }
    const place = (p, x, y) => p.m.position.set(Math.round(x) + (p.f.w & 1) / 2, -(Math.round(y) + (p.f.h & 1) / 2), 0);
    function free(p) { p.m.visible = false; pool.push(p); }

    // -------- seeded planting plans: groups with gaps and landmarks, different in every stage
    let lay = [], clouds = [], flock = null, crit = [], leaves = [], land = null, garden = false, live = false, plan = null, cur = 'room', nxt = 'room', fade = 1, hive = 0, hiveOn = false, moods = [], flash = 0, boltT = 0, theme = '';
    function sow(D, seed, idx, len) {
      const r = K.rng(900 + seed * 77), pick = a => a[Math.floor(r() * a.length)], near = [], far = [], fg = [], hang = [], groups = typeof D.near === 'function' ? D.near(idx) : D.near, marks = D.marks || [], dens = D.gap || 1; let x = 20, last = -1, mk = 0;
      while (groups && x < len * 0.45 + 900) {
        if (mk++ % 4 === 2 && marks.length) { const n = marks[(mk >> 2) % marks.length]; near.push([x + PF[n].w / 2, n, 6.2]); x += PF[n].w + 8 + r() * 14; }
        let g; do { g = Math.floor(r() * groups.length); } while (g === last && groups.length > 1); last = g;
        for (const n of groups[g]) { const f = PF[n]; near.push([x + f.w / 2, n, n[0] === 'g' ? 7 : 6 + r() * 0.8]); x += f.w * (f.tight || 0.5 + r() * 0.34); }
        x += (8 + (r() < 0.3 ? 46 : 16) * r()) * dens;
      }
      x = 60; const fm = D.far; let q = seed; while (fm && x < len * 0.2 + 900) { for (const n of fm[q % fm.length]) { far.push([x, n]); x += PF[n].w * 0.86 + r() * 8; } q++; x += (70 + r() * 110) * (D.farGap || 1); }
      x = 0; while (D.fgn && x < len * 1.3 + 900) { fg.push([x, pick(D.fgn)]); x += (46 + r() * 150) * (D.fgGap || 1); }
      x = 70; while (D.hang && x < len * 0.32 + 900) { const n = pick(D.hang); hang.push([x, n]); x += PF[n].w + (60 + r() * 130) * (D.hangGap || 1); }
      const wr = X => ((X % GW) + GW) % GW;
      return [{ f: 0.2, it: far, y: X => D.farY(wr(X)), o: 3.5, far: true }, { f: 0.32, it: hang, o: 5.5, hang: true, y: () => 0 }, { f: 0.45, it: near, y: () => GY + 3 }, { f: 1.3, it: fg, y: () => VH + 2, o: 41 }].map(l => Object.assign(l, { act: [], i0: 0 }));
    }
    function mkClouds(n) { while (clouds.length < n) { const i = clouds.length, r = Math.random; const mm = pmat.clone(); const p = prop('cl' + i % 5, 2 + (i % 5) * 0.05, mm); const deep = r(); clouds.push({ p: p, m: mm, x: r() * (G.VW + 200) - 60, y: 18 + deep * (land && land.cloudY || 96), v: 1.5 + (1 - deep) * 5, f: 0.06 + (1 - deep) * 0.07, k: i / n }); } }

    // -------- weather particles: one mesh each, so rain costs one draw call
    const PTS = 90, pts = (n, size, color, order, add) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3)); const m = new THREE.Points(g, new THREE.PointsMaterial({ color: color, size: size, sizeAttenuation: false, transparent: true, depthTest: false, depthWrite: false })); if (add) m.material.blending = THREE.AdditiveBlending; m.frustumCulled = false; m.renderOrder = order; m.visible = false; grp.add(m); const q = []; for (let i = 0; i < n; i++) q.push({ x: Math.random() * 600, y: Math.random() * 230, v: 0.5 + Math.random(), p: Math.random() * 6.28 }); return { m: m, q: q, n: n }; };
    const dust = pts(46, 1, '#fff8d8', 9.4), snowP = pts(PTS, 2, '#ffffff', 36), flies = pts(16, 2, '#e8ff8a', 9.5, true), starsP = pts(60, 1, '#ffffff', 0.35);
    const RN = 110, rainG = new THREE.BufferGeometry(); rainG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(RN * 6), 3)); const rainM = new THREE.LineSegments(rainG, new THREE.LineBasicMaterial({ color: '#d6ecff', transparent: true, opacity: 0.55, depthTest: false, depthWrite: false })); rainM.frustumCulled = false; rainM.renderOrder = 36; rainM.visible = false; grp.add(rainM); const rq = []; for (let i = 0; i < RN; i++) rq.push({ x: Math.random() * 700, y: Math.random() * 240, v: 0.8 + Math.random() * 0.4 });
    const fogs = [0, 1, 2].map(i => { const c = document.createElement('canvas'); c.width = 256; c.height = 48; const g = c.getContext('2d'); g.fillStyle = '#fff'; for (let x = 0; x < 256; x++) { const h = 14 + 8 * Math.sin(x / 256 * TAU * 2 + i * 2) + 6 * Math.sin(x / 256 * TAU * 5 + i); [1, 0.7, 0.4].forEach(k => { g.globalAlpha = 0.3; g.fillRect(x, 24 - h * k * 0.8, 1, h * k * 1.7); }); } const m = new THREE.Mesh(G.unit, G.mat(G.tex(c, true))); m.renderOrder = [4, 8, 13][i]; m.visible = false; m.frustumCulled = false; grp.add(m); return m; });
    // wind lines
    const WL = 12, wlG = new THREE.BufferGeometry(); wlG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(WL * 6), 3)); const wlM = new THREE.LineSegments(wlG, new THREE.LineBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.5, depthTest: false, depthWrite: false })); wlM.frustumCulled = false; wlM.renderOrder = 13; wlM.visible = false; grp.add(wlM); const wq = []; for (let i = 0; i < WL; i++) wq.push({ x: Math.random() * 600, y: 30 + Math.random() * 170, v: 0.7 + Math.random() * 0.6, l: 14 + Math.random() * 30 });

    const lerpC = (a, b, k, out) => { const c = mix(hex(a), hex(b), k); out.setRGB(c[0] / 255, c[1] / 255, c[2] / 255); };
    const num = (id, k) => WEATHER[id][k] || 0, val = k => num(cur, k) + (num(nxt, k) - num(cur, k)) * fade;
    G.setWeather = function (id, now) { if (!WEATHER[id] || (id === nxt && !now)) return; if (now) { cur = nxt = id; fade = 1; } else { cur = nxt; nxt = id; fade = 0; } G.env.weather = id; if (WEATHER[id].sky) { paintSky(skies[0], cur in WEATHER && WEATHER[cur].sky ? cur : id); paintSky(skies[1], id); } };
    G.weatherName = () => WEATHER[nxt].name; G.WEATHER = WEATHER;
    G.setHive = function (v) { hiveOn = v; if (v && !HV.tex) { HV.tex = G.tex(hiveWall().canvas(), true); HV.m.material = G.mat(HV.tex); const c = document.createElement('canvas'); c.width = 40; c.height = GH; const p = new Pix(40, GH, false), cs = ['#3a1a0e', '#7a3e14', '#c07624', '#ffc860'].map(hex); for (let y = 0; y < GH; y++) { const v = (y % 28) - 14, o = Math.floor(y / 28) & 1 ? 16 : 0, e = 4 + o + Math.max(0, Math.abs(v) - 7) * 1.7; for (let x = Math.round(e); x < 40; x++) p.set(x, y, cs[x < e + 1 ? 0 : x < e + 3 ? 3 : x < e + 6 ? 2 : 1]); } HE = new THREE.Mesh(G.unit, G.mat(G.tex(p.canvas()))); HE.scale.set(40, GH, 1); HE.renderOrder = 8.05; HE.visible = false; grp.add(HE); } };

    let HE = null;                          // HE: comb edge of the hive wall while it rolls in
    return {
      stage: function (L) {
        const D = LANDS[L.def.theme], fresh = theme !== L.def.theme; theme = L.def.theme; land = D;
        lay.forEach(l => { l.act.forEach(a => { free(a.p); if (a.bl) free(a.bl); }); }); lay = []; crit.forEach(c => free(c.p)); crit = []; leaves.forEach(c => free(c.p)); leaves = []; if (flock) { flock.p.forEach(free); flock = null; }
        clouds.forEach(c => { c.p.m.material = pmat; free(c.p); c.m.dispose(); }); clouds = []; hive = 0; hiveOn = false; HV.m.visible = false; if (HE) HE.visible = false; flash = 0; boltFl.visible = false;
        if (fresh) {
          let hit = WC.get(theme); if (hit) WC.delete(theme); hit = atlas(D, hit); WC.set(theme, hit); while (WC.size > 2) WC.delete(WC.keys().next().value);
          ST3.forEach((s, i) => { const d = D.strips[i]; s.on = !!d; if (s.tex) { s.tex.dispose(); s.tex = null; } if (!d) return; let c = hit.strips[i]; if (!c) { c = d.paint(); if (c.canvas) c = c.canvas(); hit.strips[i] = c; } s.w = c.width; s.tex = G.tex(c, true); if (s.m.material) { s.m.material.map = s.tex; s.m.material.needsUpdate = true; } else s.m.material = G.mat(s.tex); s.f = d.f; s.dy = d.dy || 0; });
        }
        const idx = L.i % 4; garden = !!D.sky; live = true; plan = D.plan && D.plan[idx]; moods = plan ? plan.slice() : [];
        lay = sow(D, L.i, idx, (L.def.len + 40) * G.SCROLL); if (D.sky) mkClouds(9);
        ST3.forEach(s => { s.m.visible = s.on; }); skies.forEach(s => { s.m.visible = garden; }); orb.forEach(o => { o.visible = garden; }); crater.visible = false;
        G.hideOld(true); G.setWeather(moods.length ? moods.shift()[1] : garden ? 'sun' : 'room', true); boltT = 4;
        G.env.wx = G.env.wy = G.env.wet = 0;
      },
      // simulation: weather plan and its effect on flying
      upd: function (dt) {
        const L = G.L, P = G.P; while (moods.length && L.ft >= moods[0][0]) { const m = moods.shift()[1]; G.setWeather(m); G.emit('weather', m); }
        const w = val('wind'), rainN = val('rain'); G.env.wx = Math.abs(w) > 0.5 ? (w > 0 ? -1 : 1) * (Math.abs(w) - 0.5) * 22 * (0.6 + 0.4 * Math.sin(T * 0.8)) : 0;      // strong wind blows against the plane
        G.env.wet = rainN; G.env.wy = rainN > 0.3 ? rainN * 5 : 0;
        if (val('bolt') > 0.6 && L.endT <= 0 && !P.dead && !L.boss) { boltT -= dt; if (boltT <= 0) { boltT = 9 + G.rand() * 4; G.lightning(clamp(P.x + 30 + G.rand() * 90, 30, G.VW - 30)); } }
      },
      bolt: function () { flash = 1; },
      // drawing: runs every frame, also behind the menu
      draw: function (dt, time, c0) {
        const VW = G.VW, low = G.low(), scroll = c0, L = G.L; T += dt; windNow += (val('wind') - windNow) * Math.min(1, dt); if (fade < 1) fade = Math.min(1, fade + dt / 5);
        lerpC(WEATHER[cur].tint, WEATHER[nxt].tint, fade, tint.material.color); lerpC(WEATHER[cur].gnd, WEATHER[nxt].gnd, fade, gtint.material.color);
        const mx = c0 + VW / 2, my = -VH / 2, hy = G.P ? clamp((116 - G.P.y) / 92, -1, 1) : 0; vy += (hy - vy) * Math.min(1, dt * 3);      // the layers also shift a little with the height of the plane
        tint.scale.set(VW + 20, VH + 20, 1); tint.position.set(mx, my, 0); { const lp = land && land.lip || 1; gtint.scale.set(VW + 20, VH - GY + 14, 1); gtint.position.set(mx, -(GY - lp + (VH - GY + 14) / 2), 0); }
        tint.visible = gtint.visible = live;
        if (flash > 0) { flash -= dt * 3; boltFl.visible = !G.set.noflash; boltFl.material.opacity = Math.max(0, flash) * 0.5; boltFl.scale.set(VW + 20, VH + 20, 1); boltFl.position.set(mx, my, 0); } else boltFl.visible = false;
        // layer 1
        if (garden) {
          skies.forEach((s, i) => { s.m.scale.set(VW + 20, VH, 1); s.m.position.set(mx, my, 0); s.m.material.opacity = i ? fade : 1; });
          const a = WEATHER[cur].sun, b = WEATHER[nxt].sun, q = !a ? b : !b ? a : fade < 1 ? a.map((v, i) => i < 2 ? v + (b[i] - v) * fade : fade < 0.5 ? v : b[i]) : b, op = (a ? 1 - fade : 0) + (b ? fade : 0);
          orb.forEach((o, i) => { o.visible = !!q && op > 0.02; if (q) { const x = c0 + VW * q[0] - (scroll * 0.02) % 200, y = q[1]; o.position.set(Math.round(x), -Math.round(y), 0); o.material.color.set(q[3 - i]); o.material.opacity = op * (i ? 1 : 0.85 + 0.15 * Math.sin(time * 0.9)); o.scale.setScalar(i ? 160 : 160 * (1 + 0.04 * Math.sin(time * 0.7))); crater.position.set(Math.round(x), -Math.round(y), 0); } });
          crater.visible = !!q && !!WEATHER[nxt].moon && fade > 0.4; crater.material.opacity = fade;
          // layer 3
          const cover = val('cloud'), cc = new THREE.Color(); lerpC(WEATHER[cur].ccol, WEATHER[nxt].ccol, fade, cc);
          clouds.forEach(c => { c.x -= (c.v * (1 + Math.abs(windNow) * 2.2)) * dt; let x = c.x - (scroll * c.f) % (VW + 320); while (x < -160) x += VW + 320; const on = clamp((cover - c.k) * 6, 0, 1); c.m.opacity = on; c.m.color.copy(cc); c.p.m.visible = on > 0.02; place(c.p, c0 + x, c.y + Math.sin(time * 0.3 + c.k * 9) * 1.5); });
        }
        ST3.forEach((s, i) => { if (!s.on) return; const o = Math.round(c0 * s.f); s.m.scale.set(VW, GH, 1); s.m.position.set(mx, -(VH - GH / 2 + s.dy) - Math.round((vy + 1) * (i + 1)), 0); s.tex.repeat.x = VW / s.w; s.tex.offset.x = (o % s.w) / s.w; });
        // layers 4, 5, 7: single plants and things
        const P = G.P, px = P.x + P.w / 2, py = P.y;
        for (const l of lay) {
          const off = c0 * l.f, A = l.act; while (l.i0 < l.it.length && l.it[l.i0][0] - off < VW + 90) { const q = l.it[l.i0++], p = prop(q[1], l.o || q[2]); A.push({ p: p, x: q[0], ph: (q[0] * 0.37) % 6.28, v: 0, a: 0, bl: PF[q[1]].top ? prop(PF[q[1]].top, (l.o || q[2]) + 0.1) : null }); }
          for (let i = A.length - 1; i >= 0; i--) {
            const a = A[i], f = a.p.f, sx = a.x - off; if (sx < -110) { free(a.p); if (a.bl) free(a.bl); A[i] = A[A.length - 1]; A.pop(); continue; }
            if (l.hang) { const w = Math.sin(T * 1.1 + a.ph) * 0.05 + Math.sin(T * 2.3 + a.ph * 2) * 0.02 + clamp(G.windAt(a.x, a.ph) * 0.05, -0.1, 0.1); a.p.m.rotation.z = w; place(a.p, c0 + sx + w * f.h * 0.5, f.h / 2 - 3 + (f.drop || 0)); continue; }
            if (f.air) { place(a.p, c0 + sx, f.air + 26 * Math.sin(a.ph * 3) + Math.sin(T * 0.8 + a.ph) * 3); continue; }
            const y = l.y(a.x) - f.h / 2 + Math.round((vy + 1) * (l.o === 41 ? 2.5 : l.far ? 2 : 3)); place(a.p, c0 + sx, y); if (a.bl) { place(a.bl, c0 + sx, y - f.h / 2 + (f.ty || 19)); a.bl.m.rotation.z = -T * (0.5 + Math.abs(windNow) * 1.7) - a.ph; }
            if (f.steam && !low && L.parts.length < 60 && Math.random() < dt * 2.2 && G.state !== 'menu') { const q = G.part('steam', sx - 3 + (f.sx || 0) + Math.random() * 6, y - f.h / 2 - 4, -26, -13, 1.6, 0); if (q && q.spr) q.spr.mesh.renderOrder = 7.8; }
            if (f.sway) {
              if (f.react && !low && l.f > 0.3) { const dx = sx - px, top = y - f.h / 2; if (Math.abs(dx) < 26 && py > top - 26) a.v += (dx < 0 ? -1 : 1) * 90 * dt * (1 - Math.abs(dx) / 26); }      // the slipstream pushes plants aside
              a.v += (-a.a * 60 - a.v * 5) * dt; a.a += a.v * dt; bend(a.p, (G.windAt(a.x, a.ph) * 7 + clamp(a.a * 9, -9, 9)) * f.sway * f.h / 90);
            }
          }
        }
        // light beams
        const ry = val('rays') * (low ? 0.5 : 1); if (ry > 0.03) { const rc = WEATHER[nxt].rcol || '#fff2b8'; if (rays.c !== rc) { rays.c = rc; rays.forEach(m => m.material.color.set(rc)); } } rays.forEach((m, i) => { m.visible = ry > 0.03; if (!m.visible) return; m.material.opacity = ry * (0.09 + 0.05 * Math.sin(time * 0.5 + i * 1.8)); const x = c0 + VW * (0.2 + i * 0.24) + 14 * Math.sin(time * 0.13 + i * 2), w = 16 + (i % 3) * 12, a = m.geometry.attributes.position; a.setXYZ(0, x, 0, 0); a.setXYZ(1, x + w, 0, 0); a.setXYZ(2, x - 96, -GY, 0); a.setXYZ(3, x - 96 + w * 2.1, -GY, 0); a.needsUpdate = true; });
        // hive: the wax wall rolls in from the right
        hive += ((hiveOn ? 1 : 0) - hive) * Math.min(1, dt * 0.9); if (HV.tex) { const k = 1 - clamp(hive * 1.12, 0, 1); HV.m.visible = hive > 0.02; HV.m.material.opacity = 1; const o = Math.round(c0 * HV.f), wv = Math.round(VW * (1 - k)); if (wv > 0) { HV.m.scale.set(wv, GH, 1); HV.m.position.set(c0 + VW - wv / 2, -(GY - GH / 2 + 24), 0); HV.tex.repeat.x = wv / 512; HV.tex.offset.x = ((o + VW - wv) % 512) / 512; } else HV.m.visible = false; HE.visible = HV.m.visible && wv < VW - 2; HE.position.set(Math.round(c0 + VW - wv) - 16, -(GY - GH / 2 + 24), 0); }
        // creatures
        if (land && !low && hive < 0.1) {
          const calm = val('rain') < 0.2; if (land.flutter && crit.length < 2 && calm && Math.random() < dt * 0.4) { const i = Math.floor(Math.random() * 2), p = prop('but' + i + '0', 7.4); crit.push({ p: p, k: i, x: VW + 20, y: GY - 30 - Math.random() * 90, ph: Math.random() * 6, v: 20 + Math.random() * 18, fr: 0 }); }
          for (let i = crit.length - 1; i >= 0; i--) { const c = crit[i]; c.x -= (c.v + 14) * dt; c.ph += dt * 3; const dx = c.x - px, dy = c.y - py, near = Math.hypot(dx, dy) < 34; if (near) { c.y -= 46 * dt * (dy > 0 ? -1 : 1); c.x += 40 * dt; } const fr = Math.floor(time * 9 + c.k) & 1; if (fr !== c.fr) { c.fr = fr; const m = c.p.m; free(c.p); c.p = prop('but' + c.k + fr, 7.4); } place(c.p, c0 + c.x, c.y + Math.sin(c.ph) * 7 + Math.sin(c.ph * 2.3) * 3); if (c.x < -20 || !calm && c.x < 0) { free(c.p); crit.splice(i, 1); } }
          if (land.birds && !flock && calm && Math.random() < dt * 0.06) { const n = 5 + Math.floor(Math.random() * 4); flock = { x: VW + 30, y: 30 + Math.random() * 46, p: [], n: n, t: 0, fr: -1 }; }
          if (flock) { flock.x -= 24 * dt; flock.t += dt; const fr = Math.floor(flock.t * 5) & 1; if (fr !== flock.fr) { flock.fr = fr; flock.p.forEach(free); flock.p = []; for (let k = 0; k < flock.n; k++) flock.p.push(prop('brd' + ((fr + k) & 1), 2.6)); } flock.p.forEach((p, k) => place(p, c0 + flock.x + Math.ceil(k / 2) * 12, flock.y + (k & 1 ? 1 : -1) * Math.ceil(k / 2) * 6 + Math.sin(flock.t * 2 + k) * 2)); if (flock.x < -80) { flock.p.forEach(free); flock = null; } }
          const want = !land.leaves ? 0 : val('leafy') > 0.5 ? 9 : Math.abs(windNow) > 0.45 ? 4 : 2; if (leaves.length < want && Math.random() < dt * 1.2) leaves.push({ p: prop(land.leaves[Math.floor(Math.random() * land.leaves.length)], Math.random() < 0.3 ? 38 : 7.6), x: Math.random() * VW * 1.2, y: -8, ph: Math.random() * 6 });
          for (let i = leaves.length - 1; i >= 0; i--) { const c = leaves[i]; c.ph += dt * 2.4; c.y += (15 + 9 * Math.sin(c.ph)) * dt; c.x -= (34 + G.windAt(c.x, c.ph) * 70 + 16 * Math.cos(c.ph)) * dt; c.p.m.rotation.z = Math.round(Math.sin(c.ph) * 4) / 4; place(c.p, c0 + c.x, c.y); if (c.y > GY || c.x < -12) { free(c.p); leaves.splice(i, 1); } }
        }
        // motes, fireflies, stars, snow
        const drift = (s, n, fn) => { const a = s.m.geometry.attributes.position; n = Math.round(Math.min(s.n, n)); s.m.visible = n > 0; if (!n) return; s.m.geometry.setDrawRange(0, n); for (let i = 0; i < n; i++) { const q = s.q[i]; fn(q, i); q.x = ((q.x % (VW + 20)) + VW + 20) % (VW + 20); a.setXYZ(i, Math.round(c0 + q.x - 10) + 0.5, -Math.round(q.y) - 0.5, 0); } a.needsUpdate = true; };
        const pk = low || G.set.lowpart ? 0.4 : 1;
        drift(dust, (val('pollen') + val('dust') * 0.7) * 46 * pk, q => { q.p += dt; q.x -= (9 * q.v + G.windAt(q.x, q.p) * 40) * dt; q.y += Math.sin(q.p * 1.3) * 7 * dt - 2 * dt; if (q.y < 0) q.y = GY; });
        drift(snowP, val('snow') * PTS * pk, q => { q.p += dt; q.x -= (40 * q.v + Math.sin(q.p * 2) * 12) * dt; q.y += (26 + 22 * q.v) * dt; if (q.y > GY) q.y = -4; });
        drift(flies, val('flies') * 16 * pk, q => { q.p += dt; q.x += (Math.sin(q.p * 0.9) * 16 - 12) * dt; q.y = clamp(q.y + Math.cos(q.p * 1.2 + q.v) * 12 * dt, 90, GY - 4); }); flies.m.material.opacity = 0.6 + 0.4 * Math.sin(time * 3);
        drift(starsP, garden ? val('stars') * 60 : 0, q => { if (q.y > 130) q.y *= 0.5; }); starsP.m.material.opacity = 0.7 + 0.3 * Math.sin(time * 2);
        const rn = Math.round(val('rain') * RN * (low ? 0.5 : 1)); rainM.visible = rn > 0; if (rn) { rainG.setDrawRange(0, rn * 2); const a = rainG.attributes.position, sl = 0.22 + windNow * 0.4; for (let i = 0; i < rn; i++) { const q = rq[i]; q.y += 430 * q.v * dt; q.x -= 430 * q.v * sl * dt + 40 * dt; if (q.y > GY + 2) { if (i % 4 === 0 && L && G.state !== 'menu') G.part('drop', q.x, GY - 2, 0, -14, 0.12, 0); q.y = -10; q.x = Math.random() * (VW + 140); } a.setXYZ(i * 2, c0 + q.x, -q.y, 0); a.setXYZ(i * 2 + 1, c0 + q.x + 9 * sl, -q.y + 9, 0); } a.needsUpdate = true; rainM.material.opacity = 0.3 + val('rain') * 0.35; }
        const fg = val('fog'); fogs.forEach((m, i) => { m.visible = fg > 0.02; if (!m.visible) return; m.material.opacity = fg * [0.7, 0.5, 0.3][i]; m.scale.set(VW, [70, 60, 40][i], 1); m.position.set(mx, -[150, 178, 206][i], 0); m.material.map.repeat.x = VW / 256; m.material.map.offset.x = ((c0 * [0.12, 0.3, 0.8][i] + time * 6) % 256) / 256; });
        const ws = Math.abs(G.env.wx) > 3 || G.env.gust; wlM.visible = !!ws && !low; if (wlM.visible) { const a = wlG.attributes.position, d = G.env.gust || Math.sign(G.env.wx); for (let i = 0; i < WL; i++) { const q = wq[i]; q.x += d * 330 * q.v * dt; if (q.x < -50) { q.x = VW + 20; q.y = 28 + Math.random() * 172; } else if (q.x > VW + 50) { q.x = -20; q.y = 28 + Math.random() * 172; } const yy = -Math.round(q.y) - 0.5; a.setXYZ(i * 2, c0 + q.x, yy, 0); a.setXYZ(i * 2 + 1, c0 + q.x + q.l, yy, 0); } a.needsUpdate = true; }
      },
      info: () => ({ props: lay.reduce((n, l) => n + l.act.length, 0), crit: crit.length, clouds: clouds.length, weather: nxt, fade: fade, hive: hive, wind: windNow })
    };
  });
})();
