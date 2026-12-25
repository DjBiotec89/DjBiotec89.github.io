// WildNutz – scenery painter: skies, three parallax strips, a front fringe and the ground of the five worlds.
// Everything is painted per pixel from small hand-picked ramps: Bayer-dithered gradients, foliage and clouds
// made of lit sphere clusters, light beams, glows. Props are drawn with the lit Buf toolkit from sprites.js.
// Strips are 1024x512 px, tile horizontally and stand on the bottom edge of the view (ground line = y 448).
(function () {
  'use strict';
  let CAP = null;                                         // see SCENE.parts()
  const Buf = window.ART.Buf, W = 1024, H = 512, GL = 448;
  const hex = s => { if (s.length !== 7) return [parseInt(s.substr(1, 2), 16), parseInt(s.substr(3, 2), 16), parseInt(s.substr(5, 2), 16)]; const n = parseInt(s.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
  const mix = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const BAY = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21];
  const bay = (x, y) => (BAY[(y & 7) * 8 + (x & 7)] + 0.5) / 64;
  function rng(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  function hash(a, b) { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }

  // extra haze on all props of a world, so bright rooms stay behind the action
  const DEPTH = { garden: 0.14, kitchen: 0.2, toys: 0.3, cellar: 0, roofs: 0 }; let EXTRA = 0;

  class Pix {
    constructor(w, h, wrap) { this.w = w; this.h = h; this.wrap = wrap; this.a = new Uint8ClampedArray(w * h * 4); if (CAP && wrap && !CAP.far) CAP.far = this; }
    i(x, y) { if (this.wrap) x = ((x % this.w) + this.w) % this.w; else if (x < 0 || x >= this.w) return -1; return y < 0 || y >= this.h ? -1 : (y * this.w + x) * 4; }
    set(x, y, c) { const w = this.w; if (x < 0 || x >= w) { if (!this.wrap) return; x = ((x % w) + w) % w; } if (y < 0 || y >= this.h) return; const i = (y * w + x) * 4, a = this.a; a[i] = c[0]; a[i + 1] = c[1]; a[i + 2] = c[2]; a[i + 3] = 255; }
    blend(x, y, c, k) { const w = this.w; if (x < 0 || x >= w) { if (!this.wrap) return; x = ((x % w) + w) % w; } if (y < 0 || y >= this.h) return; const i = (y * w + x) * 4, a = this.a; if (!a[i + 3]) return; a[i] += (c[0] - a[i]) * k; a[i + 1] += (c[1] - a[i + 1]) * k; a[i + 2] += (c[2] - a[i + 2]) * k; }
    rect(x, y, w, h, col) { const c = hex(col); x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) this.set(xx, yy, c); }
    disc(cx, cy, r, col) { const c = hex(col); for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(r * r - y * y)); for (let x = -w; x <= w; x++) this.set(Math.round(cx + x), Math.round(cy + y), c); } }
    // vertical dithered gradient; soft: width of the dither zone (0..1)
    grad(x, y, w, h, cols, soft) {
      const cs = cols.map(hex), n = cs.length - 1; soft = soft || 0.95;
      for (let yy = 0; yy < h; yy++) { const p = yy / h * n, k = Math.min(n - 1, Math.floor(p)), f = (p - k - 0.5) / soft + 0.5; for (let xx = 0; xx < w; xx++) this.set(x + xx, y + yy, cs[bay(x + xx, y + yy) < f ? k + 1 : k]); }
    }
    // round light: a few dithered steps towards col
    glow(cx, cy, R, col, k, ry) {
      const c = hex(col), Q = ry || R; for (let y = -Q; y <= Q; y++) for (let x = -R; x <= R; x++) { const d = Math.sqrt(x * x / (R * R) + y * y / (Q * Q)); if (d >= 1) continue; const v = (1 - d) * 5, s = Math.floor(v) + (bay(cx + x, cy + y) < v % 1 ? 1 : 0); if (s) this.blend(Math.round(cx + x), Math.round(cy + y), c, k * s / 5); }
    }
    // slanted light beam
    beam(x0, x1, y0, y1, slant, spread, col, k) {
      const c = hex(col); for (let y = y0; y < y1; y++) { const t = (y - y0) / (y1 - y0), a = x0 + slant * t - spread * t, b = x1 + slant * t + spread * t, f = (1 - t * 0.75) * k; for (let x = Math.round(a); x < b; x++) { const e = Math.min(x - a, b - x); if (e < 6 && bay(x, y) > e / 6) continue; this.blend(x, y, c, Math.round(f * 8 + bay(x, y) - 0.5) / 8); } }
    }
    // cluster of lit spheres (foliage, clouds, stones). s: [x, y, rx, ry]; ramp dark -> light
    blobs(s, ramp, o) {
      o = o || {}; const cs = ramp.map(hex), n = cs.length, cell = o.cell || 0, amp = o.amp || 0, lx = o.lx === undefined ? -0.5 : o.lx, ly = o.ly === undefined ? -0.68 : o.ly, edge = o.edge || 0;
      let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; s.forEach(q => { const ry = q[3] || q[2]; x0 = Math.min(x0, q[0] - q[2]); x1 = Math.max(x1, q[0] + q[2]); y0 = Math.min(y0, q[1] - ry); y1 = Math.max(y1, q[1] + ry); });
      x0 = Math.floor(x0) - 3; x1 = Math.ceil(x1) + 3; y0 = Math.max(0, Math.floor(y0) - 3); y1 = Math.min(this.h, Math.ceil(y1) + 3);
      const w = x1 - x0, h = y1 - y0; if (h <= 0) return; const Z = new Float32Array(w * h).fill(-1), LL = new Float32Array(w * h);
      s.forEach((q, qi) => {
        const rx = q[2], ry = q[3] || rx, zs = Math.min(rx, ry), lift = (q[4] || 0);
        for (let y = Math.max(y0, Math.floor(q[1] - ry - 2)); y < Math.min(y1, q[1] + ry + 2); y++) for (let x = Math.floor(q[0] - rx - 2); x < q[0] + rx + 2; x++) {
          const jit = edge ? (hash(((x + 2048) / 3 | 0) + qi * 7, (y / 3 | 0)) - 0.5) * edge : 0, u = (x + 0.5 - q[0]) / (rx + jit), v = (y + 0.5 - q[1]) / (ry + jit), e = u * u + v * v; if (e > 1) continue;
          const nz = Math.sqrt(1 - e), z = nz * zs + lift + q[1] * 0.12, j = (y - y0) * w + x - x0; if (j < 0 || j >= Z.length || z <= Z[j]) continue; Z[j] = z; const gl = o.glob || 0; LL[j] = (u * lx + v * ly + nz * 0.5) * (1 - gl) + gl * (0.95 - 1.5 * (y - y0) / h + (q[0] - x < 0 ? -0.1 : 0.06));
        }
      });
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const j = y * w + x; if (Z[j] < 0) continue; let L = LL[j]; const X = x + x0, Y = y + y0;
        if (cell) { const row = Math.floor(Y / cell), cx = Math.floor((X + (row & 1) * cell / 2 + 4096) / cell); L += (hash(cx, row) - 0.5) * amp; const fx = (X + (row & 1) * cell / 2 + 4096) % cell, fy = Y % cell; L += (fy < cell / 2 ? 0.07 : -0.09) + (fx < 1 ? -0.08 : 0); }
        const v = (L + 0.55) / 1.5 * n + (o.dither ? (bay(X, Y) - 0.5) * o.dither : 0); this.set(X, Y, cs[v < 0 ? 0 : v >= n ? n - 1 : Math.floor(v)]);
      }
    }
    // land mass under a height function, lighter rim, dithered towards the bottom
    hill(fn, cols, depth) { const cs = cols.map(hex), n = cs.length - 1; for (let x = 0; x < this.w; x++) { const t = Math.round(fn(x)); for (let y = Math.max(0, t); y < this.h; y++) { const p = Math.min(n - 0.001, (y - t) / depth * n), k = Math.floor(p); this.set(x, y, cs[bay(x, y) < p - k ? k + 1 : k]); } } }
    // lit Buf prop, pushed back into the distance with haze
    prop(b, x, y, haze, k) {
      if (CAP && this !== CAP.far) { CAP.list.push(b); return; }      // SCENE.parts(): hand the single things over instead of painting them
      const c = document.createElement('canvas'); c.width = b.w; c.height = b.h; const g = c.getContext('2d'); b.draw(g, 0, 0, haze ? hex(haze) : null, haze ? k + (1 - k) * EXTRA : 0); const d = g.getImageData(0, 0, b.w, b.h).data; x = Math.round(x); y = Math.round(y);
      for (let yy = 0; yy < b.h; yy++) for (let xx = 0; xx < b.w; xx++) { const i = (yy * b.w + xx) * 4; if (d[i + 3]) this.set(x + xx, y + yy, [d[i], d[i + 1], d[i + 2]]); }
    }
    // Half-size version on the game grid. Gradients keep their dithering (the block's colours are picked by a Bayer threshold),
    // everything else takes the block colour closest to the mean - no blending, so edges stay sharp.
    half(soft) {
      const w = this.w >> 1, h = this.h >> 1, o = new Pix(w, h, this.wrap), a = this.a, lum = i => a[i] * 0.3 + a[i + 1] * 0.59 + a[i + 2] * 0.11;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const c = []; for (let k = 0; k < 4; k++) { const i = ((y * 2 + (k >> 1)) * this.w + x * 2 + (k & 1)) * 4; if (a[i + 3]) c.push(i); } if (c.length < 2) continue;
        c.sort((p, q) => lum(p) - lum(q)); let i;
        if (lum(c[c.length - 1]) - lum(c[0]) < (soft || 34)) i = c[Math.floor(bay(x, y) * c.length)];
        else { let m = 0; c.forEach(q => { m += lum(q); }); m /= c.length; i = c.reduce((p, q) => Math.abs(lum(q) - m) < Math.abs(lum(p) - m) ? q : p); }
        o.set(x, y, [a[i], a[i + 1], a[i + 2]]);
      }
      return o;
    }
    // aerial perspective: the whole strip moves towards the haze colour, plus dithered mist rising from the horizon
    air(col, k, y0, y1, mist) {
      const c = hex(col); for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) { let q = k; if (mist && y > y0) { const v = Math.min(1, (y - y0) / (y1 - y0)) * mist * 5; q = Math.min(0.9, k + (Math.floor(v) + (bay(x, y) < v % 1 ? 1 : 0)) / 5); } if (q > 0) this.blend(x, y, c, q); }
      return this;
    }
    canvas() { const c = document.createElement('canvas'); c.width = this.w; c.height = this.h; const g = c.getContext('2d'), im = g.createImageData(this.w, this.h); im.data.set(this.a); g.putImageData(im, 0, 0); return c; }
  }
  const B = (w, h) => new Buf(w, h), TAU = Math.PI * 2;
  const wave = (b, a, k1, p1, a2, k2, p2) => x => b + a * Math.sin(x / W * TAU * k1 + p1) + (a2 || 0) * Math.sin(x / W * TAU * (k2 || 1) + (p2 || 0));
  // a cumulus: flat base, rising towers
  function cumulus(x, y, w, h, r) {
    const s = [], tw = Math.max(2, Math.round(w / 62)); // a few towers, each a pile of big puffs with small ones along the crown
    for (let i = 0; i < tw; i++) { const t = tw > 1 ? i / (tw - 1) : 0.5, env = 0.42 + 0.58 * Math.sin((t * 0.8 + 0.12) * Math.PI), R = Math.min(h * 0.34, w / tw * 0.62) * (0.8 + env * 0.35), top = h * env * (0.8 + r() * 0.2), cx = x + (t - 0.5) * w * 0.72;
      for (let k = R * 0.5; k < top - R * 0.6; k += R * 0.75) s.push([cx + (r() - 0.5) * R * 0.7, y - k, R * (1.12 - 0.3 * k / h), R * (1 - 0.25 * k / h)]);
      for (let k = 0; k < 6; k++) { const a = Math.PI * (1.02 + k / 5 * 0.96), q = R * (0.3 + r() * 0.2); s.push([cx + Math.cos(a) * R * 0.95, y - top + R * 0.95 + Math.sin(a) * R * 0.8, q, q * 0.9]); } }
    for (let i = 0; i <= w / 26; i++) { const q = 9 + r() * 9; s.push([x - w / 2 + i * 26, y - q * 0.5, q * 1.35, q]); }
    return s;
  }
  function cutBelow(p, spheres, ramp, o, base) { const t = new Pix(p.w, p.h, p.wrap); t.blobs(spheres, ramp, o); for (let y = 0; y < base; y++) for (let x = 0; x < p.w; x++) { const i = (y * p.w + x) * 4; if (t.a[i + 3]) p.set(x, y, [t.a[i], t.a[i + 1], t.a[i + 2]]); } }
  function bush(x, y, w, h, r, small) { const s = [], n = Math.round(w * h / (small || 260)); for (let i = 0; i < n; i++) { const t = (r() - 0.5) * 2, q = r(); s.push([x + t * w / 2, y - q * h * Math.sqrt(Math.max(0, 1 - t * t)), Math.min(1, h / 30) * (10 + r() * 9)]); } return s; }

  // ================================================================ props (lit Buf)
  const LEAF = '#4fae52', LEAFL = '#7ccb5c', STEM = '#3f9650';
  function sunflower(h, sc, lean) {
    const w = 124, b = B(w, h), cx = 62, cy = 54;
    b.cap(cx, cy, cx + lean, h, 4, 5.5, STEM); b.outline('#2c6a48');
    const lf = (x, y, d, a) => { const l = B(w, h); l.ell(x, y, 23, 9, LEAF, null, a); l.cap(x - d * 20, y + (a * d > 0 ? -1 : 1) * 8, x + d * 17, y, 0.6, 0.6, '#8ed67a', [LEAF]); l.outline('#2c6a48'); b.blit(l); };
    lf(cx - 24, cy + 78, 1, 0.5); lf(cx + 26, cy + 112, -1, -0.5); if (h > 230) lf(cx - 23, cy + 150, 1, 0.45);
    for (let ring = 0; ring < 2; ring++) for (let i = 0; i < 14; i++) { const a = (i + ring * 0.5) / 14 * TAU, R = ring ? 33 : 38, p = B(w, h); p.ell(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 16, 6.5, ring ? '#ffd23e' : '#f5a92c', null, a); p.cap(cx + Math.cos(a) * 24, cy + Math.sin(a) * 24, cx + Math.cos(a) * 46, cy + Math.sin(a) * 46, 0.6, 0.5, ring ? '#f0a020' : '#d9831e', [ring ? '#ffd23e' : '#f5a92c']); p.outline(ring ? '#c97a1c' : '#a85a1c'); b.blit(p); }
    const c = B(w, h); c.ell(cx, cy, 24, 24, '#8a4f2c'); for (let i = 0; i < 90; i++) { const a = i * 2.39996, R = 2.35 * Math.sqrt(i); c.rect(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 2, 1, i % 3 ? '#5e3220' : '#c98a4a', ['#8a4f2c']); } c.outline('#5a2c1c'); b.blit(c); return b;
  }
  function tulip(col, light, h) {
    const b = B(60, h), l = B(60, h); b.cap(30, 40, 30, h, 2.6, 3.4, STEM); b.outline('#2c6a48');
    [[-1, 0.95], [1, -0.95]].forEach(q => { const f = B(60, h); f.cap(30 + q[0] * 3, h - 4, 30 + q[0] * 17, h - 62 + (q[0] > 0 ? 14 : 0), 6.5, 1.2, LEAF); f.cap(30 + q[0] * 4, h - 8, 30 + q[0] * 15, h - 52 + (q[0] > 0 ? 14 : 0), 0.8, 0.5, '#8ed67a', [LEAF]); f.outline('#2c6a48'); b.blit(f); });
    l.cap(20, 30, 17, 12, 9, 3, col); l.cap(40, 30, 43, 12, 9, 3, col); l.ell(30, 33, 17, 13, col); l.outline('#7a2c50'); b.blit(l);
    const m = B(60, h); m.cap(30, 32, 30, 11, 11.5, 3.4, light); m.cap(30, 36, 30, 18, 0.6, 0.6, col, [light]); m.outline('#7a2c50'); b.blit(m); return b;
  }
  function toadstool(w, h, col) {
    const b = B(w, h), cx = w / 2, st = B(w, h); st.cap(cx, h * 0.45, cx, h, w * 0.12, w * 0.16, '#fbf0d8'); for (let i = 0; i < 5; i++) st.cap(cx - w * 0.08 + i * w * 0.045, h * 0.6, cx - w * 0.1 + i * w * 0.05, h, 0.5, 0.5, '#e4cfa4', ['#fbf0d8']); st.outline('#8a6a5a'); b.blit(st);
    const g = B(w, h); g.ell(cx, h * 0.5, w * 0.4, h * 0.09, '#f3dcb8'); for (let i = -7; i < 8; i++) g.cap(cx + i * w * 0.05, h * 0.42, cx + i * w * 0.055, h * 0.6, 0.5, 0.5, '#cda87c', ['#f3dcb8']); g.outline('#8a6a5a'); b.blit(g);
    const c = B(w, h); c.ell(cx, h * 0.47, w * 0.48, h * 0.44, col); for (let y = Math.round(h * 0.51); y < h; y++) for (let x = 0; x < w; x++) c.d[y * w + x] = 0;
    [[0.28, 0.3, 0.085], [0.52, 0.16, 0.07], [0.72, 0.32, 0.08], [0.46, 0.4, 0.05], [0.13, 0.43, 0.05], [0.88, 0.45, 0.045]].forEach(q => c.ell(w * q[0], h * q[1], w * q[2], w * q[2] * 0.75, '#fff6e6', [col])); c.outline('#6a1c34'); b.blit(c); return b;
  }
  function pot(w, h, col, o) { const b = B(w, h); b.poly([[w * 0.12, 8], [w * 0.88, 8], [w * 0.76, h - 1], [w * 0.24, h - 1]], col); b.outline(o); const r = B(w, h); r.rect(1, 1, w - 2, 9, col); r.outline(o); b.blit(r); return b; }
  function jar(w, h, fill, lid, dot) {
    const b = B(w + 4, h + 14), G = '#cfe6ea'; b.cap(w * 0.28 + 2, 24, w * 0.28 + 2, h, w * 0.28, w * 0.28, G); b.cap(w * 0.72 + 2, 24, w * 0.72 + 2, h, w * 0.28, w * 0.28, G); b.rect(w * 0.28, 14, w * 0.45, h - 2, G);
    for (let y = 30; y < h + 10; y++) for (let x = 0; x < w + 4; x++) if (b.get(x - 2, y) && b.get(x + 2, y) && b.get(x, y + 3)) b.rect(x, y, 1, 1, dot && hash(x >> 2, y >> 2) > 0.6 ? dot : fill, '*');
    b.cap(7, 26, 7, h, 1, 1, '#ffffff', '*'); b.outline('#5a5a78'); const l = B(w + 4, h + 14); l.rect(2, 3, w, 10, lid); l.outline('#5a3a48'); b.blit(l); return b;
  }
  function block(s, c, sym) { const b = B(s, s); b.rect(1, 1, s - 2, s - 2, c); b.outline('#5a3a50'); const f = B(s, s); f.rect(6, 6, s - 12, s - 12, c); f.outline('#ffffff'); for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const v = f.get(x, y); if (v) { b.d[y * s + x] = v; b.t[y * s + x] = 0; } }
    const m = s / 2, W1 = '#fffaf0'; if (sym === 'A') { b.cap(m, 14, m - 10, s - 14, 2.4, 2.4, W1); b.cap(m, 14, m + 10, s - 14, 2.4, 2.4, W1); b.cap(m - 6, m + 5, m + 6, m + 5, 2, 2, W1); } else if (sym === 'B') { b.cap(m - 8, 15, m - 8, s - 15, 2.4, 2.4, W1); b.ell(m, m - 7, 8, 7, W1); b.ell(m + 1, m + 8, 9, 8, W1); b.ell(m, m - 7, 3.6, 2.8, c); b.ell(m + 1, m + 8, 4.4, 3.6, c); } else if (sym === 'O') { b.ell(m, m, 13, 13, W1); b.ell(m, m, 7, 7, c); } else { const p = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, R = i % 2 ? 6.5 : 15; p.push([m + Math.cos(a) * R, m + 1 + Math.sin(a) * R]); } b.poly(p, W1); } return b; }
  function teddy() {
    const w = 120, h = 140, T = '#d6aa78', L = '#eccfa8', O = '#7a4a3a', b = B(w, h);
    const ea = B(w, h); [[30, 22], [88, 22]].forEach(q => { ea.ell(q[0], q[1], 15, 15, T); ea.ell(q[0], q[1] + 1, 8, 8, L, [T]); }); ea.outline(O); b.blit(ea);
    const bd = B(w, h); bd.ell(59, 98, 36, 36, T); bd.ell(59, 104, 22, 24, L, [T]); bd.cap(59, 84, 59, 126, 0.6, 0.6, '#b98a5c', [L]); bd.outline(O); b.blit(bd);
    [[17, 88, 0.4], [102, 88, -0.4]].forEach(q => { const a = B(w, h); a.ell(q[0], q[1], 12, 19, T, null, q[2]); a.outline(O); b.blit(a); });
    [[32, 126], [88, 126]].forEach(q => { const f = B(w, h); f.ell(q[0], q[1], 18, 13, T); f.ell(q[0], q[1], 10, 7.5, L, [T]); f.outline(O); b.blit(f); });
    const hd = B(w, h); hd.ell(59, 46, 36, 31, T); hd.outline(O); b.blit(hd); const mz = B(w, h); mz.ell(59, 56, 16, 12, L); mz.outline('#b98a5c'); b.blit(mz);
    [[44, 42], [74, 42]].forEach(q => { b.ell(q[0], q[1], 4, 5, '#2b1a20'); b.rect(q[0] - 2, q[1] - 3, 2, 2, '#ffffff'); }); b.ell(59, 50, 5, 3.6, '#5c2a22'); b.rect(56, 48, 2, 1, '#c08a7c'); b.cap(59, 54, 59, 58, 0.7, 0.7, '#5c2a22'); b.cap(59, 59, 52, 60, 0.7, 0.7, '#5c2a22'); b.cap(59, 59, 66, 60, 0.7, 0.7, '#5c2a22'); b.ell(36, 54, 5, 3, '#f79aa6', [T]); b.ell(82, 54, 5, 3, '#f79aa6', [T]);
    const bw = B(w, h); bw.poly([[42, 70], [59, 77], [42, 88]], '#e5423c'); bw.poly([[76, 70], [59, 77], [76, 88]], '#e5423c'); bw.ell(59, 78, 5, 5, '#e5423c'); bw.outline('#6a1c34'); b.blit(bw); return b;
  }
  function barrel(w, h) {
    const b = B(w, h), C1 = '#8a5a3a', cx = w / 2; for (let y = 3; y < h - 3; y++) { const t = (y - h / 2) / (h / 2), hw = w * (0.5 - 0.085 * t * t) - 2; for (let x = Math.ceil(cx - hw); x <= cx + hw; x++) { const u = (x + 0.5 - cx) / hw; b.put(x, y, 0, null, 0, 0, 0); b.rect(x, y, 1, 1, C1); const j = y * w + x; b.nx[j] = u * 0.95; b.ny[j] = t * 0.15; b.z[j] = 5; b.fl[j] = 0; } }
    for (let i = 0; i < 7; i++) b.cap(w * (0.14 + i * 0.12), 4, w * (0.14 + i * 0.12), h - 4, 0.6, 0.6, '#5a3424', [C1]); [0.16, 0.42, 0.72].forEach((q, k) => b.rect(0, h * q, w, 7, '#8890b0', '*')); b.outline('#24182c');
    const t = B(w, h); t.ell(cx, 6, w * 0.4, 4.6, '#a87048'); t.outline('#24182c'); b.blit(t); return b;
  }

  // ================================================================ worlds
  const HZ = { garden: '#bfe6f2', kitchen: '#ffe2b4', toys: '#c9d4fa', cellar: '#2a2848', roofs: '#d2688c' };
  const SKY = {
    garden(p, w, h) { p.grad(0, 0, w, h, ['#3c8be0', '#54a6ec', '#79c4f4', '#a6def8', '#d2f1f4', '#f6f6d8', '#fdf0c4']); p.glow(w * 0.24, 84, 170, '#fff6c8', 0.7); p.disc(w * 0.24, 84, 30, '#fff4b0'); p.disc(w * 0.24, 84, 26, '#fffbe0'); const r = rng(3); for (let i = 0; i < 7; i++) { const x = r() * w, y = 60 + r() * 150, L = 40 + r() * 90; p.blobs([[x, y, L, 3], [x + L * 0.4, y - 4, L * 0.6, 2.4], [x - L * 0.3, y + 4, L * 0.5, 2]], ['#c8e6fa', '#e8f6fd', '#ffffff']); } },
    kitchen(p, w, h) { p.grad(0, 0, w, h, ['#f7c98c', '#fbd79e', '#fee6b8', '#fff0cc']); },
    toys(p, w, h) { p.grad(0, 0, w, h, ['#8aa4ee', '#a4bdf6', '#c4d2fb', '#dfe0fd']); },
    cellar(p, w, h) { p.grad(0, 0, w, h, ['#141224', '#1c1a34', '#252344']); },
    roofs(p, w, h) {
      p.grad(0, 0, w, h, ['#2a2260', '#4a2c78', '#7c3a88', '#b84c86', '#ea6a74', '#fb9468', '#ffc070', '#ffe290']); const r = rng(9); for (let i = 0; i < 46; i++) { const x = Math.floor(r() * w), y = Math.floor(r() * 130), c = hex(r() < 0.3 ? '#ffd8f0' : '#ffffff'); p.set(x, y, c); if (i % 6 === 0) { [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(q => p.blend(x + q[0], y + q[1], c, 0.6)); } }
      const sx = w * 0.7, sy = 226; p.glow(sx, sy, 210, '#ffe9a0', 0.55); p.disc(sx, sy, 62, '#ffd878'); p.disc(sx, sy, 56, '#fff0a8'); p.disc(sx - 4, sy - 6, 42, '#fffad8'); for (let k = 0; k < 6; k++) { const y = sy + 8 + k * 9; for (let yy = 0; yy < 1 + k * 0.7; yy++) for (let x = -64; x <= 64; x++) if (x * x + (y + yy - sy) * (y + yy - sy) < 63 * 63) p.set(Math.round(sx + x), y + yy, hex('#fb9468')); }
      for (let i = 0; i < 9; i++) { const x = r() * w, y = 110 + r() * 170, L = 50 + r() * 110; p.blobs([[x, y, L, 4.4], [x + L * 0.35, y - 6, L * 0.55, 3.6], [x - L * 0.4, y + 5, L * 0.5, 2.8]], y < 190 ? ['#7a3a8c', '#b0508e', '#e87a90'] : ['#d85a80', '#f88a78', '#ffd08a'], { ly: 0.68 }); }
    }
  };

  function garden() {
    const r = rng(11), hz = HZ.garden, f = new Pix(W, H, true), m = new Pix(W, H, true), n = new Pix(W, H, true);
    const CL = ['#93b4ea', '#aecbf4', '#cbe0fa', '#e6f2fe', '#ffffff', '#fffdf0'];
    [[120, 372, 250, 118], [470, 360, 200, 82], [780, 376, 300, 140]].forEach(q => cutBelow(f, cumulus(q[0], q[1], q[2], q[3], r), CL, { glob: 0.42 }, 380));
    f.hill(wave(366, 22, 1, 0.4, 9, 3, 1), ['#a9d6e4', '#9ccfd8', '#90c8cc'], 90);
    const TF = ['#6fb0b0', '#7dbfb2', '#8fceb4', '#a6dcb8']; for (let i = 0; i < 40; i++) { const x = i * 26 + r() * 12, y = wave(366, 22, 1, 0.4, 9, 3, 1)(x) + 5; f.blobs([[x, y - 6, 8 + r() * 5, 11 + r() * 6], [x + 7, y - 2, 7, 8]], TF, { cell: 4, amp: 0.3 }); }
    f.hill(wave(398, 13, 2, 2.2, 6, 5, 0), ['#9ad8ac', '#8acfa2', '#7ac498'], 60);
    // the big human house far away
    const ho = B(150, 130); ho.rect(20, 56, 110, 74, '#fbeed2'); ho.outline('#a89a9c'); [[34, 72], [96, 72], [34, 102], [96, 102]].forEach(q => { ho.rect(q[0], q[1], 20, 18, '#8ec4e8'); ho.rect(q[0], q[1], 20, 2, '#ffffff'); ho.rect(q[0] + 9, q[1], 2, 18, '#ffffff'); ho.rect(q[0], q[1] + 8, 20, 2, '#ffffff'); }); ho.rect(66, 98, 18, 32, '#c0704a');
    const rf = B(150, 130); rf.poly([[6, 60], [36, 18], [116, 18], [146, 60]], '#e0644c'); for (let y = 22; y < 60; y += 6) for (let x = 0; x < 150; x += 8) rf.rect(x + (y % 12 ? 4 : 0), y, 5, 1, '#b8463c', ['#e0644c']); rf.rect(102, 4, 14, 24, '#c98a6a'); rf.outline('#8a5a68'); ho.blit(rf); f.prop(ho, 560, 296, hz, 0.4);
    // hedge with roses, fence
    const HG = ['#3c8a78', '#469c78', '#58b07a', '#70c47c', '#92d888', '#b8ea9c']; const hs = []; for (let i = 0; i < 150; i++) { const x = r() * W; hs.push([x, wave(410, 12, 3, 1, 8, 7, 2)(x) + r() * 40, 14 + r() * 12]); } m.blobs(hs.concat(hs.map(q => [q[0] + W, q[1], q[2]])).filter(q => q[0] < W + 30), HG, { cell: 5, amp: 0.42, edge: 5 });
    for (let y = 440; y < H; y++) for (let x = 0; x < W; x++) if (!m.a[(y * W + x) * 4 + 3]) m.set(x, y, hex('#3c8a78'));
    for (let i = 0; i < 46; i++) { const x = r() * W, y = 408 + r() * 34, c = i % 3 ? ['#d8608c', '#f088a8', '#ffb8cc'] : ['#e8b070', '#fcd88c', '#fff2c0']; m.blobs([[x, y, 4.4]], c); m.set(Math.round(x), Math.round(y), hex(c[0])); }
    for (let i = 0; i < 32; i++) { const x = i * 32 + 4, b = B(26, 96); b.poly([[2, 14], [13, 2], [24, 14], [24, 95], [2, 95]], '#fdf6e4'); b.cap(8, 20, 8, 94, 0.5, 0.5, '#e8dcc0', ['#fdf6e4']); b.rect(11, 26, 3, 3, '#b8a890'); b.outline('#8a94ac'); if (i === 0) { const rl = B(W, 12); rl.rect(0, 1, W, 10, '#f3e8d0'); rl.rect(0, 1, W, 1, '#ffffff'); rl.rect(0, 9, W, 2, '#c9bca8'); m.prop(rl, 0, 432, hz, 0.18); } m.prop(b, x, 416, hz, 0.16 + (i % 3) * 0.03); }
    for (let k = 0; k < 90; k++) { const x = r() * W, h = 18 + r() * 40, l = (r() - 0.5) * 22; const c = ['#3f9c60', '#52b264', '#6cc66c'][Math.floor(r() * 3)]; for (let t = 0; t < 1; t += 0.5 / h) { const ww = Math.max(1, Math.round(3.4 * (1 - t))); for (let q = 0; q < ww; q++) m.set(Math.round(x + l * t * t + q), Math.round(GL + 8 - h * t), hex(c)); } }
    // near: giant flowers
    const near = [[sunflower(262, 1, 5), 40, 236, 0.2], [tulip('#e8507c', '#ff8aa8', 138), 196, 330, 0.16], [tulip('#f0a020', '#ffd45c', 112), 246, 356, 0.16], [toadstool(120, 104, '#e0463e'), 330, 364, 0.12], [sunflower(214, 1, -6), 520, 284, 0.24], [tulip('#8a5cd8', '#b894f4', 146), 664, 322, 0.16], [tulip('#e8507c', '#ff9cb4', 116), 712, 352, 0.16], [toadstool(74, 66, '#e88a34'), 446, 398, 0.12], [toadstool(92, 82, '#c0509c'), 880, 384, 0.12], [tulip('#f0a020', '#ffe07a', 126), 830, 342, 0.16]];
    for (let k = 0; k < 80; k++) { const x = r() * W, h = 40 + r() * 84, l = (r() - 0.5) * 46, c = [['#3a9a68', '#5cba6c'], ['#48a860', '#7ed070'], ['#2f8a68', '#4cac70']][k % 3]; for (let t = 0; t < 1; t += 0.4 / h) { const ww = Math.max(1, Math.round(6 * (1 - t))); for (let q = 0; q < ww; q++) n.set(Math.round(x + l * t * t + q), Math.round(GL + 8 - h * t), hex(q < ww / 2 ? c[1] : c[0])); } }
    near.forEach(q => n.prop(q[0], q[1], q[2], hz, q[3] * 0.7)); return [f, m, n];
  }

  function kitchen() {
    const r = rng(21), hz = HZ.kitchen, f = new Pix(W, H, true), m = new Pix(W, H, true), n = new Pix(W, H, true);
    // plaster wall above, glazed tiles below
    f.grad(0, 0, W, 292, ['#f2bd80', '#f9cf94', '#fde0ae', '#ffecc6']); for (let i = 0; i < 260; i++) { const x = r() * W, y = r() * 280; for (let k = 0; k < 3 + r() * 6; k++) f.blend(Math.floor(x + k), Math.floor(y), [255, 246, 214], 0.35); }
    f.rect(0, 286, W, 4, '#fff6dc'); f.rect(0, 290, W, 6, '#e8b07c'); f.rect(0, 296, W, 2, '#b87a5c');
    for (let j = 0; j < 7; j++) for (let i = 0; i < 32; i++) {
      const x = i * 32, y = 298 + j * 32, v = hash(i, j), base = v < 0.18 ? ['#7fb8c8', '#98ccd4', '#b4dfe0'] : v < 0.3 ? ['#e89a78', '#f2b08c', '#fac8a4'] : ['#e6d2b4', '#f0e0c4', '#f9eed8'];
      f.rect(x, y, 32, 32, '#cfae90'); f.grad(x + 1, y + 1, 30, 30, [base[2], base[1], base[1], base[0]], 0.8); f.rect(x + 2, y + 2, 28, 1, '#fffaf0'); f.rect(x + 2, y + 2, 1, 12, '#fffaf0'); for (let k = 0; k < 9; k++) f.set(x + 5 + k, y + 12 - k, [255, 252, 244]);
      if (v > 0.88) { const c = hex('#d87a6c'), l = hex('#f0a890'); [[0, -6], [6, 0], [0, 6], [-6, 0]].forEach(q => { for (let a = -3; a <= 3; a++) for (let b = -3; b <= 3; b++) if (a * a + b * b < 11) f.set(x + 16 + q[0] + a, y + 16 + q[1] + b, a + b < 0 ? l : c); }); f.disc(x + 16, y + 16, 2, '#ffe08a'); }
    }
    // window with morning light
    const win = (X, Y) => {
      f.rect(X - 10, Y - 10, 224, 200, '#c98a60'); f.rect(X - 8, Y - 8, 220, 196, '#fff4dc'); f.rect(X - 8, Y + 184, 220, 4, '#d8b08c'); f.grad(X, Y, 204, 180, ['#58b0ee', '#84cbf5', '#b4e4f8', '#e8f6e4', '#fff2c4']); const q = new Pix(204, 180, false); q.blobs(cumulus(60, 120, 110, 56, r), ['#a4c4f0', '#c8def8', '#e8f3fe', '#ffffff'], { glob: 0.4 }); q.blobs(cumulus(168, 96, 70, 30, r), ['#a4c4f0', '#c8def8', '#e8f3fe', '#ffffff'], { glob: 0.4 });
      q.hill(x => 128 + 9 * Math.sin(x / 34), ['#a4dca0', '#84c890', '#66b084'], 52); q.blobs(bush(40, 150, 60, 40, r).concat(bush(170, 156, 70, 52, r)), ['#3c8a70', '#50a474', '#6cbc78', '#94d484', '#bcea9c'], { cell: 4, amp: 0.4 });
      for (let y = 0; y < 180; y++) for (let x = 0; x < 204; x++) { const i = (y * 204 + x) * 4; if (q.a[i + 3]) f.set(X + x, Y + y, [q.a[i], q.a[i + 1], q.a[i + 2]]); }
      [[98, 0, 8, 180], [0, 86, 204, 8]].forEach(b => { f.rect(X + b[0], Y + b[1], b[2], b[3], '#fff4dc'); f.rect(X + b[0] + (b[2] === 8 ? 6 : 0), Y + b[1] + (b[2] === 8 ? 0 : 6), b[2] === 8 ? 2 : b[2], b[2] === 8 ? b[3] : 2, '#d8b08c'); });
      for (let y = 0; y < 150; y++) for (let s = 0; s < 2; s++) { const w0 = 46 - 22 * Math.sin(Math.min(1, y / 120) * 1.5) + 5 * Math.sin(y / 9) * (y / 150); for (let x = 0; x < w0; x++) { const X1 = s ? X + 212 - x : X - 9 + x, ch = ((x >> 3) + (y >> 3)) & 1, fold = Math.sin(x * 0.42 + y * 0.02), c = ch ? [236, 104, 92] : [255, 244, 230]; f.set(X1, Y - 10 + y, mix(c, fold < -0.35 ? [120, 40, 90] : [255, 246, 214], fold < -0.35 ? 0.26 : fold > 0.6 ? 0.3 : 0)); } }
      f.rect(X - 20, Y - 18, 244, 6, '#b06a44'); f.rect(X - 20, Y - 18, 244, 2, '#e09a68'); f.disc(X - 20, Y - 15, 5, '#c97a4c'); f.disc(X + 224, Y - 15, 5, '#c97a4c'); f.rect(X - 18, Y + 188, 240, 10, '#f3dcb8'); f.rect(X - 18, Y + 188, 240, 2, '#fffaf0'); f.rect(X - 18, Y + 198, 240, 3, '#b87a5c');
    };
    win(70, 96); f.beam(80, 270, 210, 512, 210, 40, '#fff8d8', 0.42);
    // copper pans on a rail
    f.rect(400, 104, 330, 6, '#a8b0c8'); f.rect(400, 104, 330, 2, '#e8ecf8'); f.rect(400, 109, 330, 2, '#6a6a8c');
    [[430, 26], [510, 32], [594, 24], [672, 28]].forEach((q, k) => { const b = B(90, 130); b.cap(45, 6, 45, 60, 3, 3.6, '#8a5a44'); b.ell(45, 6, 5, 5, '#8890b0'); b.outline('#5a3444'); const c = B(90, 130); c.ell(45, 60 + q[1], q[1] + 5, q[1] + 5, k % 2 ? '#8fa2d6' : '#e08a54'); c.ell(45, 60 + q[1], q[1] - 3, q[1] - 3, k % 2 ? '#6a7ab0' : '#c06a40', [k % 2 ? '#8fa2d6' : '#e08a54']); c.ell(36, 50 + q[1], 5, 9, k % 2 ? '#c4d2f6' : '#ffc48c', '*', 0.7); c.outline('#6a3444'); b.blit(c); f.prop(b, q[0] - 25, 106, hz, 0.16); });
    // shelf
    const sh = (x, y, w) => { f.rect(x, y, w, 10, '#c98a5a'); f.rect(x, y, w, 2, '#f2bc84'); f.rect(x, y + 8, w, 3, '#8a5444'); for (let k = 0; k < w - 24; k += 34) f.rect(x + k + 6, y + 4, 16, 1, '#a86c48'); [x + 14, x + w - 24].forEach(X => { for (let k = 0; k < 14; k++) f.rect(X, y + 11 + k, 10 - k * 0.6, 1, k < 2 ? '#8a5444' : '#b0744c'); }); };
    sh(760, 236, 236); [[jar(44, 58, '#e8604c', '#c88a50', '#ff9a7a'), 772, 164], [jar(36, 44, '#8ec45a', '#5a8ad0', '#c4e88a'), 826, 178], [jar(48, 64, '#f2b440', '#d0605c', '#ffe08a'), 872, 158]].forEach(q => f.prop(q[0], q[1], q[2], hz, 0.16)); const pp = B(60, 80); pp.blit(pot(40, 34, '#d8764c', '#7a3444'), 10, 44); f.prop(pp, 930, 156, hz, 0.12); f.blobs(bush(960, 202, 52, 34, r, 120), ['#4a9470', '#62b070', '#84c87a', '#b0e090'], { cell: 4, amp: 0.4 });
    f.glow(180, 190, 200, '#fff6cc', 0.3);
    // mid: counter back row in soft light
    const bot = (c, lb) => { const b = B(56, 170); b.cap(28, 66, 28, 160, 25, 25, c); b.cap(28, 14, 28, 60, 9, 11, c); b.rect(9, 92, 38, 44, '#fff4dc'); b.ell(28, 114, 12, 10, lb, ['#fff4dc']); b.outline('#3c5a6a'); const k = B(56, 170); k.rect(17, 2, 22, 12, '#d0905c'); k.outline('#6a3c44'); b.blit(k); return b; };
    const brd = B(120, 70); brd.ell(60, 44, 54, 28, '#d08a4c'); brd.ell(60, 38, 50, 22, '#e8a860', ['#d08a4c']); [30, 52, 74, 94].forEach(x => brd.cap(x - 6, 20, x + 6, 40, 2.6, 2.2, '#ffdca0', '*')); brd.outline('#7a3c34');
    const pl = B(130, 74); for (let i = 0; i < 6; i++) { const q = B(130, 74); q.ell(65, 64 - i * 9, 60, 7.5, i % 2 ? '#8fb4e0' : '#f6f4fa'); q.outline('#6a6a94'); pl.blit(q); }
    [[bot('#58b89a', '#58b89a'), 30, 300, 0.3], [brd, 118, 398, 0.24], [pl, 270, 392, 0.26], [bot('#e8906c', '#e06050'), 560, 316, 0.3], [jar(62, 92, '#f6e0a8', '#6a9ad0', '#fff6d0'), 628, 352, 0.26], [brd, 800, 402, 0.26]].forEach(q => m.prop(q[0], q[1], q[2], hz, q[3]));
    // near: teapot, mug, fruit
    const tp = B(176, 140), TC = '#6a94e0'; const sp = B(176, 140); sp.cap(120, 92, 160, 50, 11, 6, TC); sp.outline('#34386a'); tp.blit(sp); const hd = B(176, 140); for (let a = 0; a < 26; a++) { const t = Math.PI * (0.55 + a / 25 * 0.95); hd.cap(34 + Math.cos(t) * 26, 84 + Math.sin(t) * 32, 34 + Math.cos(t + 0.12) * 26, 84 + Math.sin(t + 0.12) * 32, 5, 5, TC); } hd.outline('#34386a'); tp.blit(hd);
    const tb = B(176, 140); tb.ell(80, 90, 54, 46, TC); for (let i = 0; i < 9; i++) { const x = 44 + (i * 29) % 78, y = 66 + (i * 23) % 56; [[0, -5], [5, 0], [0, 5], [-5, 0]].forEach(q => tb.ell(x + q[0], y + q[1], 3, 3, '#fff8ee', [TC])); tb.ell(x, y, 2, 2, '#ffd54a', '*'); } tb.outline('#34386a'); tp.blit(tb); const ld = B(176, 140); ld.ell(80, 46, 32, 9, TC); ld.ell(80, 34, 8, 8, '#ff8a8a'); ld.outline('#34386a'); tp.blit(ld);
    const mg = B(130, 110), MC = '#f07c84'; for (let a = 0; a < 22; a++) { const t = -1.4 + a / 21 * 2.8; mg.cap(88 + Math.cos(t) * 22, 60 + Math.sin(t) * 25, 88 + Math.cos(t + 0.14) * 22, 60 + Math.sin(t + 0.14) * 25, 5.4, 5.4, MC); } mg.outline('#6a2444'); const mb = B(130, 110); mb.cap(36, 34, 36, 88, 24, 24, MC); mb.cap(64, 34, 64, 88, 24, 24, MC); mb.rect(36, 12, 28, 98, MC); for (let y = 0; y < 22; y++) for (let x = 0; x < 130; x++) mb.d[y * 130 + x] = 0; mb.ell(40, 62, 9, 9, '#fff4ec', [MC]); mb.ell(56, 62, 9, 9, '#fff4ec', [MC]); mb.poly([[31, 66], [65, 66], [48, 86]], '#fff4ec', [MC]); mb.outline('#6a2444'); mg.blit(mb); const mt = B(130, 110); mt.ell(50, 22, 38, 7, '#ffc4c4'); mt.ell(50, 23, 32, 4.6, '#7a4430'); mt.outline('#6a2444'); mg.blit(mt);
    const fr = B(150, 110); [[46, 36, 22, '#e5423c'], [98, 38, 21, '#f2b62c'], [72, 28, 22, '#8cc850']].forEach(q => { const a = B(150, 110); a.ell(q[0], q[1], q[2], q[2] * 0.95, q[3]); a.cap(q[0], q[1] - q[2] + 3, q[0] + 3, q[1] - q[2] - 5, 1.4, 1.2, '#6a4424'); a.outline('#5a2434'); fr.blit(a); }); const bw = B(150, 110); bw.ell(74, 54, 70, 50, '#f4ecdc'); for (let y = 0; y < 56; y++) for (let x = 0; x < 150; x++) bw.d[y * 150 + x] = 0; bw.rect(0, 64, 150, 6, '#5a8ad0', '*'); bw.rect(0, 73, 150, 2, '#5a8ad0', '*'); bw.outline('#5a5478'); fr.blit(bw);
    [[tp, 150, 324, 0.16], [mg, 400, 346, 0.14], [fr, 700, 346, 0.14], [toadsalt(), 560, 392, 0.14], [toadsalt('#5a5a74'), 598, 392, 0.14], [mg, 900, 346, 0.18]].forEach(q => n.prop(q[0], q[1], q[2], hz, q[3] + 0.16)); return [f, m, n];
  }
  function toadsalt(c) { const b = B(36, 64); b.cap(18, 26, 18, 56, 11, 14, '#eef2fa'); b.outline('#54547a'); const t = B(36, 64); t.cap(18, 14, 18, 20, 11, 12, c || '#e5423c'); t.rect(12, 8, 2, 2, '#2b1a20'); t.rect(18, 6, 2, 2, '#2b1a20'); t.rect(23, 9, 2, 2, '#2b1a20'); t.outline('#54345a'); b.blit(t); return b; }

  function toys() {
    const r = rng(31), hz = HZ.toys, f = new Pix(W, H, true), m = new Pix(W, H, true), n = new Pix(W, H, true);
    f.grad(0, 0, W, 392, ['#7c98ea', '#94aef2', '#aec4f8', '#c8d6fc', '#dcdffd']); for (let x = 0; x < W; x++) if ((x >> 5) & 1) for (let y = 0; y < 392; y++) f.blend(x, y, [255, 255, 255], (x & 31) < 1 || (x & 31) > 30 ? 0.28 : 0.13);
    for (let j = 0; j < 8; j++) for (let i = 0; i < 16; i++) { const x = i * 64 + (j & 1) * 32 + 16, y = j * 48 + 18, k = (i + j * 2) % 4; if (k === 1) f.blobs([[x, y, 7, 4], [x + 7, y - 3, 7, 6], [x + 15, y, 7, 4]], ['#b4c6fa', '#dce6fe', '#f4f8ff']); else if (k === 3) { const c = hex('#ffeeb0'), d = hex('#ffd88a'); for (let a = -6; a <= 6; a++) for (let b = -6; b <= 6; b++) { const q = Math.abs(a) * Math.abs(b), s = Math.abs(a) + Math.abs(b); if (s < 7 && q < 5) f.set(x + a, y + b, a + b > 1 ? d : c); } } }
    // wainscot
    f.rect(0, 388, W, 6, '#fffaf0'); f.rect(0, 394, W, 3, '#c4b4d8'); for (let i = 0; i < 32; i++) { f.grad(i * 32, 397, 32, 115, ['#f6ecf4', '#e8daee', '#d4c4e4']); f.rect(i * 32, 397, 1, 115, '#b8a4d0'); f.rect(i * 32 + 1, 397, 1, 115, '#ffffff'); f.rect(i * 32 + 6, 408, 20, 1, '#c4b4d8'); f.rect(i * 32 + 6, 409, 1, 104, '#c4b4d8'); f.rect(i * 32 + 25, 409, 1, 104, '#ffffff'); }
    // round window with moon
    const X = 520, Y = 170; f.disc(X, Y, 86, '#8a5a78'); f.disc(X, Y, 83, '#fff0dc'); f.disc(X, Y + 2, 78, '#c89a94'); const q = new Pix(156, 156, false); q.grad(0, 0, 156, 156, ['#2c3a8c', '#4654ac', '#7a70c8', '#c08cd0', '#f8b4b4']); q.glow(100, 50, 50, '#fff6c8', 0.6); q.disc(100, 50, 18, '#fff8d0'); q.disc(106, 46, 3, '#f0dca0'); q.disc(94, 56, 4, '#f0dca0'); for (let i = 0; i < 22; i++) q.set(Math.floor(r() * 156), Math.floor(r() * 90), [255, 255, 255]); q.blobs(cumulus(46, 142, 120, 40, r), ['#7a5ab0', '#a078c4', '#d8a0d0', '#ffd0cc'], { glob: 0.4 }); for (let y = 0; y < 156; y++) for (let x = 0; x < 156; x++) if ((x - 78) * (x - 78) + (y - 78) * (y - 78) < 75 * 75) { const i = (y * 156 + x) * 4; f.set(X - 78 + x, Y - 78 + y, [q.a[i], q.a[i + 1], q.a[i + 2]]); } f.rect(X - 3, Y - 77, 7, 154, '#fff0dc'); f.rect(X + 2, Y - 77, 2, 154, '#c89a94'); f.rect(X - 77, Y - 3, 154, 7, '#fff0dc'); f.rect(X - 77, Y + 2, 154, 2, '#c89a94'); f.beam(X - 60, X + 60, Y + 90, 512, -120, 50, '#fff2d8', 0.34);
    // garland of lights
    for (let x = 0; x < W; x++) { const y = Math.round(44 + 26 * Math.abs(Math.sin(x / W * TAU * 2))); f.set(x, y, hex('#5a5a9c')); if (x % 32 === 16) { const c = [['#c83c5c', '#ff7a8a', '#ffd0d0'], ['#c8881c', '#ffc84a', '#fff4c0'], ['#2c8a6c', '#5cd09a', '#d0ffe0'], ['#3c6ad0', '#7ab0ff', '#e0f0ff']][(x >> 5) % 4]; f.glow(x, y + 8, 17, c[1], 0.55); f.blobs([[x, y + 8, 4.6, 6]], c); } }
    // shelves with books and toys
    const shelf = (x, y, w) => { f.rect(x, y, w, 11, '#d89a64'); f.rect(x, y, w, 2, '#ffd29a'); f.rect(x, y + 9, w, 3, '#94586c'); for (let k = 0; k < w - 30; k += 40) f.rect(x + k + 8, y + 5, 18, 1, '#b8784c'); }; shelf(60, 300, 330); shelf(660, 268, 320);
    let bx = 72; const BC = ['#e5423c', '#3f86e8', '#f2b62c', '#55b84e', '#9463e0', '#f07c84', '#4fc8c0']; for (let i = 0; i < 9; i++) { const w = 11 + Math.floor(r() * 9), h = 46 + Math.floor(r() * 24), b = B(w + 2, h + 2); b.rect(1, 1, w, h, BC[i % 7]); b.rect(1, 8, w, 3, '#fff0c4', '*'); b.rect(1, h - 10, w, 2, '#fff0c4', '*'); b.outline('#4a2c54'); f.prop(b, bx, 298 - h, hz, 0.24); bx += w + 1; }
    f.prop(teddy(), 252, 162, hz, 0.22);
    const rk = B(64, 120); [[-1], [1]].forEach(q => { const g = B(64, 120); g.poly([[32 + q[0] * 12, 70], [32 + q[0] * 30, 104], [32 + q[0] * 26, 112], [32 + q[0] * 10, 100]], '#e5423c'); g.outline('#4a2c54'); rk.blit(g); }); const rb = B(64, 120); rb.cap(32, 36, 32, 88, 13, 17, '#f4f2fa'); rb.poly([[20, 36], [44, 36], [32, 4]], '#e5423c'); rb.outline('#4a2c54'); rb.ell(32, 54, 9, 9, '#8890b0'); rb.ell(32, 54, 6, 6, '#7fd0f6'); rb.rect(28, 50, 3, 3, '#ffffff'); rk.blit(rb); f.prop(rk, 690, 160, hz, 0.22);
    [[block(46, '#f29c4c', 'A'), 770, 222], [block(46, '#5cb8e0', 'B'), 818, 222], [block(46, '#e06c94', '*'), 794, 176]].forEach(q => f.prop(q[0], q[1], q[2], hz, 0.22)); const gl = B(80, 100); gl.cap(40, 78, 40, 96, 3, 4, '#c98a4c'); gl.ell(40, 95, 20, 5, '#c98a4c'); gl.outline('#4a2c54'); const ge = B(80, 100); ge.ell(40, 42, 32, 32, '#58a8e8'); [[30, 32, 12, 9, 0.3], [52, 48, 11, 13, 0], [28, 58, 7, 6, 0], [48, 22, 9, 4, 0]].forEach(q => ge.ell(q[0], q[1], q[2], q[3], '#7cc85c', '*', q[4])); ge.outline('#34386a'); gl.blit(ge); f.prop(gl, 890, 172, hz, 0.22);
    // mid: castle of blocks, stacking rings
    [[0, 60, '#f2b440', 'O'], [60, 60, '#e8707c', 'A'], [0, 0, '#6cb4ec', '*'], [170, 60, '#7cc86c', 'B']].forEach(k => m.prop(block(60, k[2], k[3]), 40 + k[0], 330 + k[1], hz, 0.3)); const tri = B(62, 50); tri.poly([[31, 2], [60, 48], [2, 48]], '#a47ce4'); tri.outline('#4a2c54'); m.prop(tri, 100, 342, hz, 0.3);
    const rg = B(110, 130); rg.cap(55, 14, 55, 120, 4, 4, '#e8c08a'); rg.ell(55, 12, 9, 9, '#e5423c'); rg.outline('#4a2c54'); [[48, '#9463e0'], [41, '#3f86e8'], [34, '#55b84e'], [27, '#f2b62c'], [20, '#f29c4c']].forEach((k, i) => { const a = B(110, 130); a.cap(55 - k[0] + 9, 116 - i * 18, 55 + k[0] - 9, 116 - i * 18, 9, 9, k[1]); a.outline('#4a2c54'); rg.blit(a); }); m.prop(rg, 470, 322, hz, 0.28); m.prop(block(60, '#e8707c', '*'), 800, 390, hz, 0.3); m.prop(block(60, '#6cb4ec', 'A'), 862, 390, hz, 0.3); m.prop(block(60, '#f2b440', 'B'), 832, 330, hz, 0.3);
    // near: crayons, train, ball
    [['#e85c6c', 0, 150], ['#4c94e4', 30, 134], ['#5cb85c', 60, 118], ['#f2a83c', 90, 142]].forEach(k => { const b = B(30, 170); b.rect(2, 34, 26, 135, k[0]); b.cap(8, 42, 8, 166, 1.4, 1.4, '#ffffff', [k[0]]); b.poly([[2, 35], [28, 35], [19, 12], [11, 12]], '#fbe4bc'); b.poly([[11, 13], [19, 13], [15, 1]], k[0]); b.rect(2, 90, 26, 34, '#fff6e4', '*'); b.rect(2, 94, 26, 2, k[0], '*'); b.rect(2, 118, 26, 2, k[0], '*'); b.outline('#4a2c54'); n.prop(b, 210 + k[1], 456 - k[2], hz, 0.28); });
    const tr = B(190, 110); const wag = (x, c, t) => { const a = B(190, 110); a.rect(x, 48, 52, 38, c); a.outline('#4a2c54'); a.rect(x + 4, 58, 44, 4, '#fff0c4', '*'); tr.blit(a); }; const lc = B(190, 110); lc.cap(30, 62, 74, 62, 17, 17, '#e5423c'); lc.rect(76, 26, 34, 56, '#3f86e8'); lc.rect(24, 24, 12, 26, '#f2b62c'); lc.outline('#4a2c54'); lc.rect(83, 34, 20, 18, '#ffe9a8'); lc.ell(18, 60, 6, 6, '#ffe9a8'); const rf = B(190, 110); rf.rect(70, 20, 46, 8, '#e5423c'); rf.outline('#4a2c54'); wag(126, '#55b84e'); tr.blit(lc); tr.blit(rf); [32, 58, 92, 138, 166].forEach(x => { const a = B(190, 110); a.ell(x, 92, 13, 13, '#f2b62c'); a.ell(x, 92, 5, 5, '#8a5a34'); a.outline('#4a2c54'); tr.blit(a); }); n.prop(tr, 560, 350, hz, 0.28);
    const bl = B(104, 104); bl.ell(52, 52, 49, 49, '#fff6ea'); for (let y = 0; y < 104; y++) for (let x = 0; x < 104; x++) { const a = Math.atan2(y - 34, x - 34), s = Math.floor((a + Math.PI) / (TAU / 6)) % 3; if (bl.get(x, y) && s < 2) bl.rect(x, y, 1, 1, s ? '#3f86e8' : '#e5423c', '*'); } for (let i = 0; i < bl.fl.length; i++) bl.fl[i] = 0; bl.ell(34, 34, 7, 7, '#f2b62c', '*'); bl.outline('#4a2c54'); n.prop(bl, 860, 356, hz, 0.28); return [f, m, n];
  }

  function cellar() {
    const r = rng(41), f = new Pix(W, H, true), m = new Pix(W, H, true), n = new Pix(W, H, true);
    for (let j = 0; j < 17; j++) { let x = -(j & 1) * 30; const y = j * 31; while (x < W) { const w = Math.min(52 + Math.floor(hash(j, x + 99) * 34), W + 30 - x), v = hash(x + 7, j), k = v < 0.33 ? ['#17162c', '#201f3c', '#2a294c', '#363660'] : v < 0.7 ? ['#17162c', '#1d1c38', '#262546', '#313058'] : ['#17162c', '#222042', '#2e2b52', '#3c3a68']; if (x + w <= W + 30) { for (let yy = 1; yy < 30; yy++) for (let xx = 1; xx < w - 1; xx++) { const cor = (xx < 3 || xx > w - 4) && (yy < 3 || yy > 27); if (cor && bay(xx, yy) > 0.4) continue; let L = 1 + (yy < 3 ? 1.2 : 0) + (xx < 3 ? 0.7 : 0) - (yy > 26 ? 1.1 : 0) - (xx > w - 5 ? 0.8 : 0) + (hash((x + xx) >> 2, (y + yy) >> 1) - 0.5) * 1.5; f.set(x + xx, y + yy, hex(k[Math.max(0, Math.min(3, Math.round(L + 0.3)))])); } } x += w; } } for (let i = 3; i < f.a.length; i += 4) if (!f.a[i]) { f.a[i - 3] = 14; f.a[i - 2] = 12; f.a[i - 1] = 28; f.a[i] = 255; }
    for (let k = 0; k < 9; k++) { const x = r() * W, y = 60 + r() * 360; f.blobs(bush(x, y, 70, 14, r, 26), ['#1c3a44', '#28504c', '#3a6a54', '#5a8c60'], { cell: 3, amp: 0.4 }); }
    // barred window, moon beam
    const X = 150, Y = 104; f.rect(X - 10, Y - 10, 160, 100, '#0e0c1c'); f.rect(X - 10, Y - 10, 160, 4, '#4a4a78'); f.grad(X, Y, 140, 80, ['#27408c', '#3c60b0', '#6a90d4', '#a8c8f0']); f.glow(X + 96, Y + 30, 40, '#f8faff', 0.7); f.disc(X + 96, Y + 30, 14, '#fbfae0'); f.disc(X + 101, Y + 26, 2, '#dcdcc0'); f.disc(X + 92, Y + 34, 3, '#dcdcc0'); [[16, 14], [40, 26], [58, 10], [24, 48]].forEach(q => f.set(X + q[0], Y + q[1], [255, 255, 255])); for (let i = 0; i < 4; i++) { f.rect(X + 22 + i * 30, Y, 7, 80, '#2a2a48'); f.rect(X + 22 + i * 30, Y, 2, 80, '#7a80b0'); } f.rect(X - 14, Y + 82, 168, 9, '#3c3a68'); f.rect(X - 14, Y + 82, 168, 2, '#6a6aa0'); f.beam(X, X + 140, Y + 92, 512, 190, 60, '#8ab4f4', 0.34);
    // copper pipes
    const pipe = (x, y, w, h) => { const v = h > w; const c = ['#6a3428', '#a0583a', '#d08858', '#f8c08c', '#a0583a', '#5a2c30'].map(hex); for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) f.set(x + xx, y + yy, c[Math.floor((v ? xx / w : yy / h) * 6)]); for (let k = 0; k < (v ? h : w); k += 96) { const a = v ? x - 3 : x + k + 20, b = v ? y + k + 20 : y - 3; for (let i = 0; i < (v ? w + 6 : 10); i++) for (let j = 0; j < (v ? 10 : h + 6); j++) f.set(a + i, b + j, c[Math.floor((v ? i / (w + 6) : j / (h + 6)) * 6)]); } }; pipe(0, 62, W, 14); pipe(720, 76, 14, 436); pipe(0, 40, W, 8);
    const vl = B(56, 56); for (let a = 0; a < 40; a++) { const t = a / 40 * TAU; vl.cap(28 + Math.cos(t) * 21, 28 + Math.sin(t) * 21, 28 + Math.cos(t + 0.17) * 21, 28 + Math.sin(t + 0.17) * 21, 4, 4, '#d0423c'); } vl.cap(9, 28, 47, 28, 2.4, 2.4, '#d0423c'); vl.cap(28, 9, 28, 47, 2.4, 2.4, '#d0423c'); vl.ell(28, 28, 6, 6, '#e8a03c'); vl.outline('#2c1024'); f.prop(vl, 699, 220, '#2a2848', 0.18);
    // cobwebs
    const web = (x, y, d) => { const c = [120, 124, 168]; for (let k = 0; k < 5; k++) { const a = k / 4 * Math.PI / 2; for (let t = 0; t < 70; t++) f.blend(Math.round(x + d * Math.cos(a) * t), Math.round(y + Math.sin(a) * t), c, 0.55); } for (let R = 16; R < 70; R += 13) for (let a = 0; a < Math.PI / 2; a += 0.012) { const sag = 1 - 0.12 * Math.abs(Math.sin(a * 4)); f.blend(Math.round(x + d * Math.cos(a) * R * sag), Math.round(y + Math.sin(a) * R * sag), c, 0.5); } }; web(330, 77, 1); web(1000, 77, -1);
    // bulbs
    [[430, 200], [900, 176]].forEach(q => { for (let y = 76; y < q[1] - 12; y++) f.set(q[0], y, hex('#0e0c1c')); f.glow(q[0], q[1], 170, '#f0a04c', 0.34); f.glow(q[0], q[1], 80, '#ffd88a', 0.5); f.rect(q[0] - 5, q[1] - 16, 11, 9, '#6a6a94'); f.rect(q[0] - 5, q[1] - 16, 3, 9, '#a8acd0'); f.blobs([[q[0], q[1], 11, 12]], ['#ffc45c', '#ffe08a', '#fff4c0', '#ffffff']); });
    // mid: shelves of preserves, warm lit
    const hz = '#2a2848'; const shf = (x, w) => { m.rect(x, 290, 9, 222, '#4a3040'); m.rect(x, 290, 2, 222, '#7a5058'); m.rect(x + w - 9, 290, 9, 222, '#3a2438'); [352, 436].forEach(y => { m.rect(x - 4, y, w + 8, 9, '#6a4448'); m.rect(x - 4, y, w + 8, 2, '#a8706a'); m.rect(x - 4, y + 8, w + 8, 3, '#2c1a2c'); }); };
    shf(300, 260); [[40, 52, '#c84c3c', 312, 288], [34, 40, '#e0a03c', 362, 300], [46, 56, '#6aa84c', 404, 284], [36, 44, '#b05ca8', 458, 296], [38, 50, '#e07c3c', 502, 290], [44, 56, '#e0a03c', 316, 368], [36, 46, '#6aa84c', 370, 378], [40, 54, '#c84c3c', 414, 370], [48, 48, '#5c8cc8', 462, 376]].forEach(q => m.prop(jar(q[0], q[1], q[2], '#a88858', '#ffd08a'), q[3], q[4] - 4, hz, 0.38));
    m.glow(430, 330, 150, '#f0a04c', 0.14);
    [[barrel(104, 112), 780, 342, 0.3], [barrel(104, 112), 892, 342, 0.34], [barrel(96, 96), 838, 254, 0.34]].forEach(q => m.prop(q[0], q[1], q[2], hz, q[3]));
    const cr = B(100, 84); cr.rect(2, 2, 96, 80, '#94643c'); for (let i = 0; i < 5; i++) cr.rect(2, 2 + i * 16, 96, 2, '#4a2c2c', '*'); cr.cap(8, 8, 92, 76, 4, 4, '#b07c4c', '*'); cr.rect(2, 2, 9, 80, '#b07c4c', '*'); cr.rect(89, 2, 9, 80, '#b07c4c', '*'); cr.outline('#1c1024'); m.prop(cr, 90, 370, hz, 0.3); m.prop(cr, 194, 376, hz, 0.36);
    // near: glowing mushrooms and candles
    const ms = (x, s, c, l) => { const b = B(s, s); b.cap(s / 2, s * 0.4, s / 2 - 2, s, s * 0.08, s * 0.11, '#cfe0e8'); b.outline('#1c2444'); const k = B(s, s); k.ell(s / 2, s * 0.42, s * 0.42, s * 0.34, c); for (let y = Math.round(s * 0.46); y < s; y++) for (let X = 0; X < s; X++) k.d[y * s + X] = 0; k.ell(s * 0.36, s * 0.26, s * 0.07, s * 0.05, l, '*'); k.ell(s * 0.6, s * 0.2, s * 0.05, s * 0.04, l, '*'); k.ell(s * 0.7, s * 0.36, s * 0.05, s * 0.04, l, '*'); k.outline('#1c2444'); b.blit(k); n.prop(b, x, 456 - s, hz, 0.12); n.glow(x + s / 2, 456 - s * 0.6, Math.round(s * 0.9), c, 0.3); }; [[60, 70, '#3cc8b0', '#d0fff0'], [118, 44, '#3cc8b0', '#d0fff0'], [300, 52, '#9a6ce8', '#ecd8ff'], [520, 80, '#9a6ce8', '#ecd8ff'], [592, 48, '#3cc8b0', '#d0fff0'], [860, 62, '#e0689c', '#ffe0ec'], [918, 40, '#9a6ce8', '#ecd8ff']].forEach(q => ms(q[0], q[1], q[2], q[3]));
    [[700, 58], [724, 40]].forEach(q => { const b = B(22, q[1] + 20); b.rect(4, 20, 14, q[1], '#f4e6c8'); b.cap(5, 22, 5, 34, 2.4, 2, '#f4e6c8'); b.outline('#3c2434'); b.ell(11, 11, 4, 8, '#ffb03c'); b.ell(11, 13, 2.2, 5, '#fff4c0'); n.prop(b, q[0], 456 - q[1] - 20); n.glow(q[0] + 11, 456 - q[1] - 10, 56, '#ffb85c', 0.4); }); return [f, m, n];
  }

  function roofs() {
    const r = rng(51), f = new Pix(W, H, true), m = new Pix(W, H, true), n = new Pix(W, H, true);
    [[200, 376, 330, 84], [700, 376, 420, 104]].forEach(q => cutBelow(f, cumulus(q[0], q[1], q[2], q[3], r), ['#a8487e', '#cc5c80', '#ee7c7c', '#fda47c', '#ffd094', '#fff0b8'], { lx: 0.35, ly: -0.6, glob: 0.4 }, 380));
    const city = (p, y0, amp, cols, win, dens, wmin, wmax, detail) => { let x = 0; while (x < W) { const w = Math.min(W - x, wmin + Math.floor(r() * (wmax - wmin))), top = Math.round(y0 - r() * amp), c = cols.map(hex); for (let y = top; y < H; y++) for (let X = 0; X < w; X++) { const d = Math.min(1.999, (y - top) / (H - top) * 2.2); p.set(x + X, y, X < 2 ? c[3] : X > w - 5 ? c[0] : bay(x + X, y) < d % 1 ? c[Math.max(0, 1 - Math.floor(d))] : c[2 - Math.floor(d) - (d >= 1 ? 0 : 0)]); }
      const t = Math.floor(r() * 5); if (t === 0) for (let k = 0; k < w / 2; k++) { for (let X = k; X < w - k; X++) p.set(x + X, top - Math.round(k * 0.8), c[X - k < 3 ? 3 : X > w * 0.55 ? 0 : 1]); } else if (t === 1) { p.rect(x + w * 0.3, top - 22, 2, 22, cols[1]); p.rect(x + w * 0.3 - 5, top - 17, 12, 1, cols[1]); p.rect(x + w * 0.3 - 3, top - 12, 8, 1, cols[1]); } else if (t === 2) { p.rect(x + w * 0.6, top - 12, 9, 12, cols[1]); p.rect(x + w * 0.6 - 1, top - 14, 11, 3, cols[3]); } p.rect(x, top, w, 2, cols[3]);
      for (let y = top + 9; y < H - 70; y += detail ? 15 : 10) for (let X = 6; X < w - 9; X += detail ? 13 : 8) if (r() < dens) { const l = r() < 0.72; if (detail) { p.rect(x + X, y, 6, 8, l ? win[0] : cols[0]); if (l) { p.rect(x + X, y, 6, 2, win[1]); p.set(x + X + 3, y + 4, hex(win[2])); p.rect(x + X - 1, y + 8, 8, 1, cols[3]); } } else p.rect(x + X, y, 3, 4, l ? win[0] : cols[0]); } x += w; } };
    city(f, 380, 100, ['#8a3a7c', '#a04684', '#b8548a', '#dc7490'], ['#ffc88a', '#fff0b8', '#c86a6a'], 0.42, 26, 58, false); f.glow(520, 400, 300, '#ffb878', 0.26, 120);
    city(m, 410, 92, ['#4c2466', '#5c2c72', '#70387e', '#a44e8c'], ['#ffb85c', '#ffe9a0', '#a04c5c'], 0.5, 52, 104, true);
    // near: roofs with chimneys, water tower, washing line, cat
    const ROOF = ['#38205a', '#4a2a68', '#643674', '#8c4a80', '#c46a84'], gable = (x, w, top) => { const h = GL + 10 - top, cs = ROOF.map(hex); for (let y = 0; y < H - top; y++) { const hw = Math.min(w / 2, y / h * w / 2 + 6); for (let X = -hw; X < hw; X++) { const row = Math.floor(y / 9), cx = (X + (row & 1) * 7 + 700) % 14, cy = y % 9; let k = 2 - (cy > 6 ? 1 : 0) + (cy < 2 ? 1 : 0) - (cx < 1 ? 1 : 0) + (hash(Math.floor((X + (row & 1) * 7 + 700) / 14), row) > 0.7 ? 1 : 0) - (X > hw * 0.4 ? 1 : 0); if (X < -hw + 4 || y < 3) k = 4; n.set(Math.round(x + X), top + y, cs[Math.max(0, Math.min(4, k))]); } } };
    const chim = (x, y, w, h) => { const cs = ['#3a2050', '#56305e', '#74406a', '#a45a74'].map(hex); for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) { const row = yy >> 3, m2 = yy % 8 === 7 || (xx + (row & 1) * 6) % 12 === 0; n.set(x + xx, y + yy, cs[m2 ? 0 : xx < 4 ? 3 : xx > w * 0.65 ? 1 : 2]); } n.rect(x - 4, y - 8, w + 8, 9, '#56305e'); n.rect(x - 4, y - 8, w + 8, 2, '#e08a84'); n.rect(x + w * 0.2, y - 18, w * 0.26, 10, '#8a4858'); n.rect(x + w * 0.58, y - 16, w * 0.26, 8, '#8a4858'); };
    chim(96, 356, 34, 90); chim(612, 366, 30, 80); chim(930, 372, 30, 80); gable(130, 250, 372); gable(640, 230, 386); gable(930, 210, 396);
    const wt = B(110, 150), WC = '#8a5478', O2 = '#2c1848'; [[22, 146, 30, 92], [88, 146, 80, 92], [55, 146, 55, 92]].forEach(q => wt.cap(q[0], q[1], q[2], q[3], 2.4, 2.4, '#5c3468')); wt.cap(24, 136, 82, 104, 1.2, 1.2, '#5c3468'); wt.cap(28, 104, 86, 136, 1.2, 1.2, '#5c3468'); wt.outline(O2); const wb = B(110, 150); wb.cap(38, 46, 38, 84, 18, 18, WC); wb.cap(72, 46, 72, 84, 18, 18, WC); wb.rect(38, 36, 34, 60, WC); for (let y = 0; y < 150; y++) if (y < 38 || y > 94) for (let x = 0; x < 110; x++) wb.d[y * 110 + x] = 0; for (let i = 0; i < 8; i++) wb.cap(24 + i * 9, 38, 24 + i * 9, 94, 0.5, 0.5, '#5c3468', [WC]); wb.rect(18, 50, 74, 3, '#4a2a68', '*'); wb.rect(18, 78, 74, 3, '#4a2a68', '*'); wb.outline(O2); wt.blit(wb); const wr = B(110, 150); wr.poly([[12, 40], [55, 8], [98, 40]], '#b8587c'); wr.outline(O2); wt.blit(wr); n.prop(wt, 380, 310);
    for (let x = 160; x < 400; x++) n.set(x, Math.round(376 + 14 * Math.sin((x - 160) / 240 * Math.PI)), hex('#2c1848')); [['#f0889c', 190, 0], ['#fbd08a', 232, 1], ['#8ab0e8', 272, 0], ['#f4e0f0', 318, 2]].forEach(k => { const b = B(36, 46); if (k[2] === 0) { b.poly([[9, 3], [27, 3], [35, 13], [28, 18], [27, 40], [9, 40], [8, 18], [1, 13]], k[0]); b.rect(9, 28, 18, 3, '#ffffff', '*'); } else if (k[2] === 1) b.rect(3, 3, 30, 36, k[0]); else { b.cap(10, 4, 10, 26, 4, 4, k[0]); b.cap(10, 28, 17, 30, 4.4, 4, k[0]); b.cap(26, 4, 26, 22, 4, 4, k[0]); b.cap(26, 24, 33, 26, 4, 3, k[0]); } b.outline('#4a2458'); n.prop(b, k[1], 374 + 14 * Math.sin((k[1] - 142) / 240 * Math.PI), '#7a3a7c', 0.2); });
    const ct = B(54, 60), K = '#34204e'; ct.cap(14, 52, 6, 40, 3, 2.4, K); ct.cap(6, 40, 9, 24, 2.4, 2, K); ct.ell(26, 42, 13, 16, K); ct.ell(36, 22, 11, 10, K); ct.poly([[27, 16], [28, 4], [35, 13]], K); ct.poly([[37, 13], [45, 4], [46, 17]], K); ct.outline('#e08a84'); ct.rect(33, 20, 3, 3, '#ffe27a'); ct.rect(41, 20, 3, 3, '#ffe27a'); n.prop(ct, 700, 372); return [f, m, n];
  }

  // front fringe: dark, soft shapes racing past over the ground strip
  function front(deco) {
    const r = rng(61), p = new Pix(W, H, true); const leaf = (x, h, l, w, c) => { for (let t = 0; t < 1; t += 0.4 / h) { const ww = Math.max(1, Math.round(w * Math.sin(Math.min(1, 1.15 - t) * Math.PI / 2.3) * (1 - t * t))); for (let q = 0; q < ww; q++) p.set(Math.round(x + l * t * t + q - ww / 2), Math.round(H - h * t), hex(q < ww * 0.35 ? c[1] : c[0])); } };
    if (deco === 'garden') for (let i = 0; i < 9; i++) { const x = i * 114 + r() * 40; for (let k = 0; k < 5; k++) leaf(x + k * 9, 22 + r() * 26, (r() - 0.5) * 50, 9, ['#1f5a4c', '#2f7a58']); }
    if (deco === 'cellar') for (let i = 0; i < 5; i++) p.blobs(bush(i * 205 + r() * 80, 514, 90, 15, r, 40), ['#14263a', '#1d3a48', '#2c5450'], { cell: 4, amp: 0.4 });
    if (deco === 'roofs') for (let i = 0; i < 6; i++) p.blobs(bush(i * 170 + r() * 60, 516, 90, 16, r, 40), ['#2c1848', '#40245a', '#5c3068', '#8c4a74'], { cell: 4, amp: 0.4 });
    return p;
  }

  // ================================================================ ground strip: 512 px wide, tiles; top edge at row `top`
  function ground(deco, h, top, ceil) {
    const w = 512, p = new Pix(w, h, true), r = rng(71);
    if (deco === 'garden') {
      p.grad(0, top + 8, w, h - top - 8, ['#b5723c', '#9c5c34', '#824a30', '#683a30']);
      for (let i = 0; i < 90; i++) { const x = r() * w, y = top + 18 + r() * 44, a = 3 + r() * 5; p.blobs([[x, y, a, 2.4]], r() < 0.5 ? ['#8a5030', '#c08448'] : ['#6e3e2c', '#8a5030']); }
      for (let i = 0; i < 16; i++) { const x = i * 32 + r() * 20, y = top + 26 + r() * 30, a = 4 + r() * 6; p.blobs([[x, y, a, a * 0.7], [x + a * 0.8, y + 2, a * 0.6, a * 0.5]], ['#5c4a5a', '#847080', '#ac9a9c', '#d8c8b8']); }
      for (let x = 0; x < w; x++) { const d = 9 + Math.round(3 * Math.sin(x / w * TAU * 9) + 2.4 * hash(x >> 2, 3)); for (let y = 0; y < d + 4; y++) { const c = y > d ? '#3a2c34' : y > d - 3 ? '#2c7a50' : y > d - 6 ? '#3f9a50' : y > 3 ? '#5cba4c' : '#86d858'; if (y <= d || hash(x, y) > 0.5) p.set(x, top + y, hex(c)); } }
      for (let i = 0; i < 210; i++) { const x = r() * w, l = (r() - 0.5) * 9, hh = 5 + r() * 10, c = [['#2f8a4c', '#4cae4c'], ['#4cae4c', '#86d858'], ['#66c450', '#b4f070']][Math.floor(r() * 3)]; for (let t = 0; t < 1; t += 0.4 / hh) { p.set(Math.round(x + l * t * t), Math.round(top + 5 - hh * t), hex(t > 0.5 ? c[1] : c[0])); if (t < 0.5) p.set(Math.round(x + l * t * t + 1), Math.round(top + 5 - hh * t), hex(c[0])); } }
    } else if (deco === 'kitchen') {
      p.grad(0, top + 14, w, h - top - 14, ['#c8a07c', '#f2dcb8', '#ecd0a8', '#d8b48c']); for (let i = 0; i < 4; i++) { const x = i * 128 + 8, y = top + 22; p.rect(x, y, 112, 60, '#a87c60'); p.rect(x + 1, y + 1, 110, 59, '#f8e6c8'); p.grad(x + 3, y + 3, 106, 57, ['#f0d8b4', '#e6c8a0', '#d8b48c']); p.rect(x + 10, y + 10, 92, 50, '#b88c6c'); p.grad(x + 12, y + 12, 90, 48, ['#e0c098', '#f0d8b4', '#f6e2c2']); p.blobs([[x + 98, y + 30, 5]], ['#9a5c2c', '#d8963c', '#ffd070', '#fff4c0']); }
      // gingham cloth with a scalloped lace edge
      for (let x = 0; x < w; x++) { const sc = Math.abs(((x % 32) - 16) / 16), d = 26 + Math.round(6 * Math.sqrt(1 - sc * sc)); for (let y = 0; y < d; y++) { const a = (x >> 3) & 1, b = (y >> 3) & 1, fold = Math.sin(x / 512 * TAU * 11); let c = a && b ? [216, 62, 66] : a || b ? [240, 134, 126] : [255, 246, 232]; if (y > d - 5) c = [255, 250, 240]; if (y > d - 5 && (x & 3) === 0) c = [226, 200, 200]; c = mix(c, y < 2 ? [255, 255, 240] : fold < -0.5 ? [110, 40, 90] : [255, 240, 200], y < 2 ? 0.6 : fold < -0.5 ? 0.18 : fold > 0.6 ? 0.22 : 0); p.set(x, top + y, c); } p.set(x, top + d, [120, 60, 70]); p.blend(x, top + d + 1, [110, 60, 70], 0.4); p.blend(x, top + d + 2, [110, 60, 70], 0.3); p.set(x, top, [140, 44, 66]); }
    } else if (deco === 'toys') {
      for (let k = 0; k < 6; k++) { const y = top + 18 + k * 14; p.grad(0, y, w, 14, ['#e8b478', '#dca468', '#cc925c']); p.rect(0, y, w, 1, '#fad09a'); p.rect(0, y + 13, w, 1, '#8a5444'); for (let i = 0; i < 4; i++) { const x = Math.floor(hash(k, i) * w); p.rect(x, y, 1, 14, '#8a5444'); p.rect(x + 1, y + 1, 1, 12, '#fad09a'); } for (let i = 0; i < 26; i++) { const x = r() * w, L = 8 + r() * 26; p.rect(x, y + 3 + r() * 8, L, 1, r() < 0.5 ? '#c48a54' : '#f0c088'); } }
      for (let x = 0; x < w; x++) for (let y = 0; y < 22; y++) { const st = (x + (y >> 1)) & 3, row = y & 1; let c = y < 4 || y > 17 ? [232, 90, 130] : [250, 146, 170]; if (y >= 7 && y <= 14) { const u = (x % 32) - 16, v = y - 10.5; if (Math.abs(u) + Math.abs(v) * 1.6 < 8) c = [255, 226, 130]; else if (Math.abs(Math.abs(u) - 13) < 2) c = [124, 200, 230]; } c = mix(c, row ? [130, 30, 90] : [255, 240, 220], st === 0 ? 0.24 : st === 2 ? 0.12 : 0.02); p.set(x, top + y, y === 0 ? [122, 30, 74] : c); } for (let x = 0; x < w; x += 5) for (let y = 0; y < 7; y++) { p.set(x + (y > 3 ? 1 : 0), top + 22 + y, y > 5 ? [220, 190, 180] : [255, 240, 224]); p.set(x + 1 + (y > 3 ? 1 : 0), top + 22 + y, [226, 196, 190]); }
    } else if (deco === 'cellar') {
      const stones = (y0, rows, flip) => { for (let j = 0; j < rows; j++) { let x = (j & 1) * -20, k = 0; while (x < w - 20 + ((j & 1) ? 0 : 20)) { let a = 34 + Math.floor(hash(j + 5, k++) * 26); if (x + a > w - 24) a = w + ((j & 1) ? -20 : 0) - x; const y = y0 + j * 21; for (let yy = 0; yy < 20; yy++) for (let xx = 0; xx < a - 1; xx++) { const cor = Math.min(xx, a - 2 - xx) + Math.min(yy, 19 - yy); if (cor < 3) { p.set(x + xx, y + yy, hex('#14122a')); continue; } let L = 2 + (yy < 3 ? 1.6 : yy < 6 ? 0.6 : 0) - (yy > 15 ? 1.2 : 0) + (xx < 3 ? 0.7 : 0) - (xx > a - 6 ? 1 : 0) + (hash((x + xx + 600) >> 1, (y + yy) >> 1) - 0.5) * 1.3 - (j * 0.35); p.set(x + xx, y + yy, hex(['#2a2848', '#3a3860', '#50507c', '#6c6c98', '#9494b8', '#c4c4dc'][Math.max(0, Math.min(5, Math.round(L)))])); } for (let yy = 0; yy < 21; yy++) p.set(x + a - 1, y + yy, hex('#14122a')); x += a; } p.rect(0, y0 + j * 21 + 20, w, 1, '#14122a'); } };
      stones(top, Math.ceil((h - top) / 21)); for (let i = 0; i < 9; i++) p.blobs(bush(i * 57 + r() * 30, top + 4, 40, 9, r, 12), ['#28504c', '#3a7454', '#5c9c5c', '#90c870'], { cell: 3, amp: 0.4 }); if (ceil) { stones(-10, 2); for (let i = 0; i < 12; i++) { const x = i * 43 + r() * 20, L = 8 + r() * 16; for (let y = 0; y < L; y++) { const hw = Math.max(0.5, 5 * (1 - y / L)); for (let X = -hw; X < hw; X++) p.set(Math.round(x + X), 31 + y, hex(X < -hw * 0.3 ? '#6c6c98' : X < hw * 0.4 ? '#3a3860' : '#2a2848')); } } }
    } else {
      p.rect(0, top, w, h - top, '#5a2438'); const cs = ['#6a2a3c', '#94383c', '#c05040', '#e47850', '#ffb070', '#ffe0a0'].map(hex); for (let j = Math.ceil((h - top) / 13); j >= 0; j--) for (let i = -1; i < 17; i++) { const cx = i * 32 + (j & 1) * 16 + 16, cy = top + 4 + j * 13, v = hash((i + 16 + (i < 0 ? 0 : 0)) % 16, j); for (let y = 0; y < 21; y++) for (let x = -16; x < 16; x++) { const hw = y < 9 ? 16 : 16 * Math.sqrt(Math.max(0, 1 - Math.pow((y - 9) / 12, 2))); if (Math.abs(x + 0.5) > hw) continue; const ed = hw - Math.abs(x + 0.5) < 1.2 || (y > 9 && 16 * Math.sqrt(Math.max(0, 1 - Math.pow((y - 7.6) / 12, 2))) < Math.abs(x + 0.5)); let L = 2.4 - x / 16 * 1.3 + (v - 0.5) * 1.3 - (y < 6 ? 0.9 : 0) - j * 0.16; const Y = cy + y - 6; if (Y >= top) p.set(cx + x, Y, ed ? cs[0] : cs[Math.max(1, Math.min(4, Math.round(L)))]); } }
      for (let x = 0; x < w; x++) { const u = x % 32; for (let y = 0; y < 9; y++) p.set(x, top + y - 2, y === 0 ? [90, 36, 56] : u < 1 ? cs[0] : cs[Math.max(1, Math.min(5, Math.round(4.6 - y * 0.5 - Math.abs(u - 12) * 0.08)))]); p.set(x, top + 7, cs[0]); } for (let i = 0; i < 6; i++) p.blobs(bush(i * 90 + r() * 40, top + 3, 30, 8, r, 12), ['#4a5a3c', '#6c8444', '#a0b050', '#dcd070'], { cell: 3, amp: 0.4 });
    }
    return p;
  }

  const BUILD = { garden: garden, kitchen: kitchen, toys: toys, cellar: cellar, roofs: roofs }, cache = {};
  // [far, mid, near]: how much every strip fades into the air, and how strong the mist at its foot is
  const AIR = { garden: [[0.2, 0.55], [0.12, 0.34], [0, 0]], kitchen: [[0.2, 0], [0.12, 0.2], [0.04, 0]], toys: [[0.24, 0], [0.12, 0.2], [0.04, 0]], cellar: [[0.22, 0.3], [0.1, 0.25], [0, 0]], roofs: [[0.26, 0.5], [0.1, 0.5], [0, 0]] };
  window.SCENE = {
    kit: { Pix: Pix, B: B, hex: hex, mix: mix, bay: bay, rng: rng, hash: hash, wave: wave, cumulus: cumulus, bush: bush, sunflower: sunflower, tulip: tulip, toadstool: toadstool, pot: pot },
    W: W / 2, H: H / 2,                                    // strips on the game grid (1 px = 1 unit)
    sky(deco, w, h) { const p = new Pix(w * 2, h * 2, false); SKY[deco](p, w * 2, h * 2); return p.half(70).canvas(); },
    // [far, mid, near, front] canvases, painted once per world
    layers(deco) {
      EXTRA = DEPTH[deco];
      if (!cache[deco]) cache[deco] = BUILD[deco]().concat([front(deco)]).map((p, i) => { const o = p.half(), a = AIR[deco][i]; return (a ? o.air(HZ[deco], a[0], 150, GL / 2, a[1]) : o).canvas(); });
      return cache[deco];
    },
    // far wall as a strip plus all single things of a painted world as sprites (used by js/lands.js)
    parts(deco) {
      EXTRA = DEPTH[deco]; CAP = { far: null, list: [] }; const l = BUILD[deco](), things = CAP.list; CAP = null;
      return { strips: l.map((p, i) => { const o = p.half(), a = AIR[deco][i]; return (a ? o.air(HZ[deco], a[0], 150, GL / 2, a[1]) : o).canvas(); }), things: things };
    },
    ground(deco, h, top, ceil) { return ground(deco, h * 2, top * 2, ceil).half().canvas(); }
  };
})();
