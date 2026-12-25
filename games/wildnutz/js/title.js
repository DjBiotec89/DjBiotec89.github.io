// WildNutz – title screen: the hand-made logo (drawn pixel by pixel, letter by letter) and the entrance of the menu.
// The living picture behind it is the real game world, seen close up (see TV and titleFly in game.js).
(function () {
  'use strict';
  const F = window.FLITZ; if (!F) return; const $ = id => document.getElementById(id);
  // ---------------------------------------------------------------- letters: outlines on a grid 52 high, leaning forward; a second outline is a hole
  const L = {
    W: [52, [[[6, 3], [18, 3], [15, 28], [24, 12], [34, 12], [33, 28], [41, 3], [52, 3], [38, 47], [25, 47], [25, 32], [17, 47], [4, 47]]]],
    I: [21, [[[8, 17], [20, 17], [13, 47], [1, 47]]]],
    L: [32, [[[9, 3], [21, 3], [14, 36], [31, 36], [28, 47], [0, 47]]]],
    D: [40, [[[9, 3], [29, 3], [37, 7], [39, 15], [35, 34], [29, 43], [19, 47], [0, 47]], [[18, 13], [26, 13], [28, 17], [25, 32], [21, 37], [13, 37]]]],
    N: [44, [[[9, 3], [20, 3], [27, 25], [32, 3], [43, 3], [34, 47], [23, 47], [16, 25], [11, 47], [0, 47]]]],
    U: [41, [[[8, 3], [20, 3], [14, 32], [15, 36], [21, 36], [24, 32], [30, 3], [41, 3], [34, 36], [29, 44], [21, 47], [9, 47], [2, 43], [1, 36]]]],
    T: [38, [[[4, 3], [38, 3], [35, 15], [25, 15], [18, 47], [6, 47], [13, 15], [1, 15]]]],
    Z: [39, [[[6, 3], [38, 3], [36, 14], [17, 36], [33, 36], [30, 47], [0, 47], [2, 36], [21, 15], [3, 15]]]]
  };
  const inside = (l, x, y) => { let c = false; for (const p of l) for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
  const PAD = 5, DEEP = 6, INK = '#2c1410', GOLD = { f: ['#fffbd8', '#fff0a0', '#ffe066', '#ffcc3c', '#ffb02c', '#ff9424'], s: ['#d8601c', '#b84618', '#8f3214'], e: '#e87a1c', l: '#fffbe0' }, LEAF = { f: ['#f4ffd0', '#d4fa8c', '#a4ec5c', '#74d444', '#4cb83c', '#349c3c'], s: ['#1f7a38', '#186032', '#104828'], e: '#2a8a38', l: '#f0ffd8' };
  function letter(ch, pal) {
    const FACE = pal.f, SIDE = pal.s;
    const [w0, poly] = L[ch], w = w0 + PAD * 2, h = 52 + PAD * 2 + DEEP, m = new Uint8Array(w * h), cv = document.createElement('canvas'), g = cv.getContext('2d'); cv.width = w; cv.height = h;
    const at = (x, y) => x >= 0 && y >= 0 && x < w && y < h ? m[y * w + x] : 0, px = (x, y, c) => { g.fillStyle = c; g.fillRect(x, y, 1, 1); };
    for (let y = 0; y < 52; y++) for (let x = 0; x < w0 + 1; x++) if (inside(poly, x + 0.5, y + 0.5)) m[(y + PAD) * w + x + PAD] = 1;
    for (let d = 1; d <= DEEP; d++) for (let y = h - 1; y > 0; y--) for (let x = 0; x < w; x++) if (!at(x, y) && at(x, y - 1) && at(x, y - 1) === (d === 1 ? 1 : 1 + d)) m[y * w + x] = 2 + d - 0;      // the thick lower side
    // soft light ring, dark outline, side, face
    const near = (x, y, r) => { for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + 1 && at(x + i, y + j)) return true; return false; };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const v = at(x, y); if (!v) { if (near(x, y, 2)) px(x, y, INK); else if (near(x, y, 4)) px(x, y, '#fff6d8'); continue; }
      if (v > 1) { px(x, y, SIDE[Math.min(2, (v - 3) >> 1)]); continue; }
      const t = (y - PAD - 3) / 44 * (FACE.length - 1), k = Math.floor(t), f = t - k, dith = ((x & 1) + (y & 1) * 2) / 4; let c = FACE[Math.min(FACE.length - 1, k + (f > 0.35 + dith * 0.5 ? 1 : 0))];
      if (at(x, y - 1) !== 1 || at(x - 1, y) !== 1) c = '#ffffff'; else if (at(x, y - 2) !== 1 || at(x - 2, y) !== 1) c = pal.l; else if (at(x + 1, y) !== 1 || at(x, y + 1) !== 1) c = pal.e;
      px(x, y, c);
    }
    return cv;
  }
  // small drawings that belong to the logo
  function pic(w, h, fn) { const K = window.ART.kit, b = K.B(w, h); fn(b, K); const cv = document.createElement('canvas'); cv.width = w; cv.height = h; b.draw(cv.getContext('2d'), 0, 0); return cv; }
  const acorn = () => pic(30, 32, b => { b.ell(15, 19, 9, 10, '#e09a44'); b.poly([[10, 27], [20, 27], [15, 31]], '#e09a44'); b.ell(11, 18, 2.4, 5, '#ffd896', '*'); b.ell(15, 11, 12, 6, '#8a4a26'); b.ell(12, 9, 6, 2, '#c47c44', '*'); for (let i = 0; i < 5; i++) b.rect(5 + i * 5, 12 + i % 2, 2, 2, '#5e2e18', '*'); b.cap(16, 6, 19, 2, 1.6, 1.4, '#6a3418'); b.outline(INK); });
  const leaf = () => pic(34, 24, b => { b.poly([[2, 18], [6, 7], [17, 2], [32, 5], [27, 15], [15, 21]], '#6cc84a'); b.poly([[2, 18], [27, 9], [32, 5], [27, 15], [15, 21]], '#3f9a3c', '*'); b.cap(3, 17, 27, 8, 0.9, 0.7, '#d8f8a0', '*'); b.outline('#123a1c'); });
  const tail = () => { const w = 74, h = 80, cv = document.createElement('canvas'), g = cv.getContext('2d'), D = new Float32Array(w * h).fill(9), pts = []; cv.width = w; cv.height = h;      // bushy tail: distance to a curl, ragged edge, three tones of fur
    const way = [[4, 74], [15, 68], [25, 57], [29, 44], [28, 31], [30, 19], [40, 11], [52, 12], [60, 19]], wide = [4, 7, 10.5, 12.5, 13, 12.5, 11, 8.5, 5]; for (let k = 0; k <= 64; k++) { const u = k / 64, n = u * 8, a = Math.min(7, Math.floor(n)), f = n - a, m = f * f * (3 - 2 * f); pts.push([way[a][0] + (way[a + 1][0] - way[a][0]) * f, way[a][1] + (way[a + 1][1] - way[a][1]) * f, wide[a] + (wide[a + 1] - wide[a]) * m, u]); }
    const val = (x, y) => { let b = 9, bu = 0, sd = 0; for (const p of pts) { const dx = x - p[0], dy = y - p[1], a = Math.atan2(dy, dx), r = p[2] + (Math.sin(a * 9 + p[3] * 26) > 0.2 ? 1.6 : 0), d = Math.hypot(dx, dy) / r; if (d < b) { b = d; bu = p[3]; sd = (-dx * 0.75 - dy * 0.65) / p[2]; } } return [b, bu, sd]; };
    const V = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) V.push(val(x, y)); const on = (x, y) => x >= 0 && y >= 0 && x < w && y < h && V[y * w + x][0] < 1; void D;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const q = V[y * w + x]; let c = null; if (q[0] < 1) { const t = q[2] + ((x + y) & 1) * 0.12; c = q[1] > 0.82 ? (t > 0 ? '#fffaf0' : '#f0d8b4') : t > 0.42 ? '#ffc07a' : t > -0.1 ? '#ee8e44' : t > -0.55 ? '#cc6428' : '#a84818'; } else { let n = 0; for (let j = -2; j <= 2; j++) for (let k = -2; k <= 2; k++) if (j * j + k * k < 6 && on(x + k, y + j)) n = 1; if (n) c = INK; } if (c) { g.fillStyle = c; g.fillRect(x, y, 1, 1); } } return cv; };
  // two arrangements: one line (landscape), two lines (portrait). CSS picks --l/--t or --l2/--t2
  function build() {
    const box = $('logoArt'); if (!box) return; const put = (cv, l, t, l2, t2, cls, i, z) => { cv.className = 'lg ' + cls; cv.style.cssText = '--l:' + l + ';--t:' + t + ';--l2:' + l2 + ';--t2:' + t2 + ';--w:' + cv.width + ';--h:' + cv.height + ';--i:' + i + ';z-index:' + (z || 2); box.appendChild(cv); };
    const adv = { W: 46, I: 18, L: 28, D: 38, N: 41, U: 38, T: 35, Z: 36 }; let x = 0, x2 = 0, n = 0; const line = (w, pal, dy, dy2, dx2) => { x2 = dx2; w.split('').forEach(c => { put(letter(c, pal), x, dy, x2, dy2, 'ch', n, 2 + (dy2 > 0 ? 2 : 0)); if (c === 'I') put(acorn(), x + 5, dy - 8, x2 + 5, dy2 - 8, 'ac', 9, 4); if (c === 'W') put(leaf(), x + 2, dy + 38, x2 - 3, dy2 + 36, 'lf', 10, 6); n++; x += adv[c]; x2 += adv[c]; }); };
    line('WILD', LEAF, 0, 0, 0); const w1 = x2; x += 2; line('NUTZ', GOLD, 4, 46, 16); put(tail(), x - 8, -14, x2 - 8, 26, 'tail', 8, 1);
    box.style.setProperty('--W1', x + PAD * 2 + 50); box.style.setProperty('--W2', Math.max(w1, x2) + PAD * 2 + 48); box.style.setProperty('--H1', 70); box.style.setProperty('--H2', 112);
  }
  build();

  // ---------------------------------------------------------------- entrance and placement
  const T = $('title'); let first = true;
  function place() {                                       // the plane hovers in the free part of the picture
    const st = $('stage').getBoundingClientRect(), wide = st.width > st.height * 1.15; if (!st.width) return;
    F.titleAt(wide ? 0.75 : 0.5, wide ? 0.47 : 0.75);
    const h = $('hero'), w = Math.min(st.width * 0.4, 250), hh = w * 0.72; h.style.width = w + 'px'; h.style.height = hh + 'px'; h.style.left = st.width * (wide ? 0.75 : 0.5) - w / 2 + 'px'; h.style.top = st.height * (wide ? 0.47 : 0.75) - hh / 2 + 'px';
  }
  place(); addEventListener('resize', () => setTimeout(place, 30));
  $('hero').addEventListener('click', () => F.titleTrick());
  function enter() { T.classList.remove('enter', 'quick'); void T.offsetWidth; T.classList.add('enter'); if (!first) T.classList.add('quick'); first = false; }
  enter(); F.on('menu', () => { place(); enter(); });
  setInterval(() => { if (document.hidden || F.state() !== 'menu' || !T.classList.contains('ttl')) return; const l = $('logoArt'); l.classList.remove('shine'); void l.offsetWidth; l.classList.add('shine'); if (Math.random() < 0.35) F.titleTrick(true); }, 7000);
})();
