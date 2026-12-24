// FLITZ – title screen: the hand-made logo (drawn pixel by pixel, letter by letter) and the entrance of the menu.
// The living picture behind it is the real game world, seen close up (see TV and titleFly in game.js).
(function () {
  'use strict';
  const F = window.FLITZ; if (!F) return; const $ = id => document.getElementById(id);
  // ---------------------------------------------------------------- letters: polygons on a 40 x 52 grid, leaning forward
  const L = {
    F: [38, [[7, 3], [37, 3], [34, 15], [18, 15], [17, 21], [30, 21], [27, 32], [14, 32], [11, 47], [0, 47]]],
    L: [32, [[9, 3], [21, 3], [14, 36], [31, 36], [28, 47], [0, 47]]],
    I: [21, [[8, 17], [20, 17], [13, 47], [1, 47]]],
    T: [38, [[4, 3], [38, 3], [35, 15], [25, 15], [18, 47], [6, 47], [13, 15], [1, 15]]],
    Z: [39, [[6, 3], [38, 3], [36, 14], [17, 36], [33, 36], [30, 47], [0, 47], [2, 36], [21, 15], [3, 15]]]
  };
  const inside = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
  const PAD = 5, DEEP = 6, FACE = ['#fffbd8', '#fff0a0', '#ffe066', '#ffcc3c', '#ffb02c', '#ff9424'], SIDE = ['#d8601c', '#b84618', '#8f3214'], INK = '#2c1410';
  function letter(ch) {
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
      if (at(x, y - 1) !== 1 || at(x - 1, y) !== 1) c = '#ffffff'; else if (at(x, y - 2) !== 1 || at(x - 2, y) !== 1) c = '#fffbe0'; else if (at(x + 1, y) !== 1 || at(x, y + 1) !== 1) c = '#e87a1c';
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
  function build() {
    const box = $('logoArt'); if (!box) return; let x = 0; const put = (cv, l, t, cls, i, z) => { cv.className = 'lg ' + cls; cv.style.cssText = '--l:' + l + ';--t:' + t + ';--w:' + cv.width + ';--h:' + cv.height + ';--i:' + i + ';z-index:' + (z || 2); box.appendChild(cv); };
    put(tail(), 150, -20, 'tail', 5, 1);
    'FLITZ'.split('').forEach((c, i) => { const cv = letter(c); put(cv, x, 0, 'ch', i, 2); if (c === 'I') put(acorn(), x + 5, -8, 'ac', 5, 3); if (c === 'F') put(leaf(), x + 1, 36, 'lf', 6, 3); x += L[c][0] - (c === 'L' ? 3 : c === 'I' ? 1 : 0); });
    box.style.setProperty('--W', x + PAD * 2); box.style.setProperty('--H', 63);
  }
  build();

  // ---------------------------------------------------------------- entrance and placement
  const T = $('title'); let first = true;
  function place() {                                       // the plane hovers in the free part of the picture
    const st = $('stage').getBoundingClientRect(), wide = st.width > st.height * 1.15; if (!st.width) return;
    F.titleAt(wide ? 0.75 : 0.5, wide ? 0.47 : 0.66);
    const h = $('hero'), w = Math.min(st.width * 0.4, 250), hh = w * 0.72; h.style.width = w + 'px'; h.style.height = hh + 'px'; h.style.left = st.width * (wide ? 0.75 : 0.5) - w / 2 + 'px'; h.style.top = st.height * (wide ? 0.47 : 0.66) - hh / 2 + 'px';
  }
  place(); addEventListener('resize', () => setTimeout(place, 30));
  $('hero').addEventListener('click', () => F.titleTrick());
  function enter() { T.classList.remove('enter', 'quick'); void T.offsetWidth; T.classList.add('enter'); if (!first) T.classList.add('quick'); first = false; }
  enter(); F.on('menu', () => { place(); enter(); });
  setInterval(() => { if (document.hidden || F.state() !== 'menu' || !T.classList.contains('ttl')) return; const l = $('logoArt'); l.classList.remove('shine'); void l.offsetWidth; l.classList.add('shine'); if (Math.random() < 0.35) F.titleTrick(true); }, 7000);
})();
