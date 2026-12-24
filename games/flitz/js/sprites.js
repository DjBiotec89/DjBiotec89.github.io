// WildNutz – pixel art drawn in code (64x64 sprites). A small shape rasteriser builds every frame from
// ellipses, capsules and polygons. Every shape carries a surface normal, so outline() can light the part:
// light from the top left, hue-shifted colour ramps (warm highlights, violet shadows), coloured outlines,
// contact shadows between parts, fur clusters and gloss depending on the material (= base colour).
(function () {
  const ids = {}, cols = [null];
  function id(c) { if (c == null) return 0; let v = ids[c]; if (!v) { v = cols.length; ids[c] = v; cols.push(c); } return v; }
  function mk(m) { if (m == null) return null; if (m === '*') return '*'; return (Array.isArray(m) ? m : [m]).map(id); }

  // ---- colour ramps
  const HEX = {}, hex = s => HEX[s] || (HEX[s] = [parseInt(s.substr(1, 2), 16), parseInt(s.substr(3, 2), 16), parseInt(s.substr(5, 2), 16)]);      // shared arrays: never write to them
  const toHex = c => '#' + c.map(v => ('0' + Math.max(0, Math.min(255, Math.round(v))).toString(16)).slice(-2)).join('');
  const mixC = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const RAMP = {};
  // t: -3 deepest .. 0 base .. 3 specular
  function shade(col, t) {
    if (!t) return hex(col);
    const key = col + t; if (RAMP[key]) return RAMP[key];
    const c = hex(col), lum = (c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11) / 255, sat = Math.max(...c) - Math.min(...c);
    let r;
    if (t > 0) r = mixC(c, c[2] > c[0] + 20 ? [226, 250, 255] : [255, 246, 196], [0, 0.26, 0.52, 0.86][t] * (lum > 0.85 ? 1.3 : 1));
    else {
      const warm = c[0] >= c[2], yel = warm && c[1] > c[0] * 0.68 && sat > 70, green = c[1] > c[0] && c[1] > c[2];
      let dk = sat < 45 ? (lum > 0.8 ? [116, 128, 200] : [44, 34, 92]) : green ? [18, 74, 98] : yel ? [184, 62, 34] : warm ? [104, 14, 62] : [40, 20, 104];
      r = mixC(c, dk, [0, 0.2, 0.4, 0.62][-t] * (lum > 0.85 && sat < 60 ? 0.8 : 1));
    }
    return (RAMP[key] = r);
  }
  // materials: fuzzy (fur clusters), gloss (hard specular), flat (never lit)
  const FUZZY = {}, GLOSS = {}, FLAT = {};
  ['#e07c30', '#ffeccb', '#9a6a4a', '#d99a6c', '#fff1d8', '#d6aa78', '#eccfa8', '#b898e8', '#8058b8'].forEach(c => { FUZZY[c] = 1; });
  ['#b9b6ca', '#e5423c', '#3f86e8', '#55b84e', '#f2b62c', '#9463e0', '#8d6be0', '#ffd54a', '#4fc8c0', '#4a9aa8', '#58c4b0', '#8fa2d6', '#c9d0e6', '#a4bdea', '#f6a8a8', '#8ccaa6', '#4a4458'].forEach(c => { GLOSS[c] = 1; });
  ['#2b1a20', '#5c2a22'].forEach(c => { FLAT[c] = 1; });
  const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

  // per colour number: 1 flat, 2 fuzzy, 4 gloss, 8 eye colour, 16 pure white (looked up millions of times, so no string keys in the loops)
  const MATF = [], matf = v => { const c = cols[v]; return (MATF[v] = (FLAT[c] ? 1 : 0) | (FUZZY[c] ? 2 : 0) | (GLOSS[c] ? 4 : 0) | (c === '#2b1a20' ? 8 : 0) | (c === '#ffffff' ? 16 : 0)); };
  const OUTC = [], SHC = [], T4 = new Int8Array(4), V4 = new Uint16Array(4), W4 = new Float64Array(4);
  const LUM = [], lumOf = v => { if (LUM[v] === undefined) { const c = hex(cols[v]); LUM[v] = (c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11) / 255; } return LUM[v]; };

  let K = 1;                                         // current design scale (shots, drops and capsules are rasterised natively in several sizes)
  class Buf {
    constructor(w, h, k) { this.k = k || 1; w = Math.ceil(w * this.k); h = Math.ceil(h * this.k); this.w = w; this.h = h; const n = w * h, m = new ArrayBuffer(n * 16); this.nx = new Float32Array(m, 0, n); this.ny = new Float32Array(m, n * 4, n); this.z = new Float32Array(m, n * 8, n); this.d = new Uint16Array(m, n * 12, n); this.t = new Int8Array(m, n * 14, n); this.fl = new Uint8Array(m, n * 15, n); this.lit = true; }
    // z > 0: the pixel belongs to a rounded solid with normal nx,ny; z <= 0: decal, keeps the surface below
    put(x, y, c, m, nx, ny, z, fl) {
      if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
      const i = y * this.w + x, cur = this.d[i];
      if (m) { if (m === '*') { if (!cur) return; } else if (m.indexOf(cur) < 0) return; }
      if (z > 0 && !m) { if (cur !== c || !cur || z > this.z[i]) { this.nx[i] = nx; this.ny[i] = ny; this.z[i] = z; } }
      else if (!cur) this.z[i] = -1;
      this.d[i] = c; this.fl[i] = fl ? 1 : 0;
    }
    get(x, y) { return (x < 0 || y < 0 || x >= this.w || y >= this.h) ? 0 : this.d[y * this.w + x]; }
    rect(x, y, w, h, col, mask) { const k = this.k; if (k !== 1) { x *= k; y *= k; w = Math.max(1, Math.round(w * k)); h = Math.max(1, Math.round(h * k)); } const c = id(col), m = mk(mask), fl = w * h <= 9; x = Math.round(x); y = Math.round(y); for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) this.put(xx, yy, c, m, 0, 0, 0, fl); return this; }
    ell(cx, cy, rx, ry, col, mask, rot) {
      const k = this.k; if (k !== 1) { cx *= k; cy *= k; rx *= k; ry *= k; }
      const c = id(col), m = mk(mask), cs = Math.cos(rot || 0), sn = Math.sin(rot || 0), R = Math.max(rx, ry) + 1, q = Math.min(rx, ry), solid = q >= 2.4;
      for (let y = Math.floor(cy - R); y <= Math.ceil(cy + R); y++) for (let x = Math.floor(cx - R); x <= Math.ceil(cx + R); x++) {
        const dx = x + 0.5 - cx, dy = y + 0.5 - cy, u = (dx * cs + dy * sn) / rx, v = (-dx * sn + dy * cs) / ry, e = u * u + v * v;
        if (e <= 1) this.put(x, y, c, m, u * cs - v * sn, u * sn + v * cs, solid ? q * Math.sqrt(1 - e) + 0.01 : 0, q < 1.7);
      }
      return this;
    }
    cap(x0, y0, x1, y1, r0, r1, col, mask) {      // tapered capsule
      const k = this.k; if (k !== 1) { x0 *= k; y0 *= k; x1 *= k; y1 *= k; r0 *= k; r1 *= k; }
      const c = id(col), m = mk(mask), R = Math.max(r0, r1) + 1, dx = x1 - x0, dy = y1 - y0, len = dx * dx + dy * dy || 1, solid = Math.max(r0, r1) >= 1.8;
      for (let y = Math.floor(Math.min(y0, y1) - R); y <= Math.ceil(Math.max(y0, y1) + R); y++) for (let x = Math.floor(Math.min(x0, x1) - R); x <= Math.ceil(Math.max(x0, x1) + R); x++) {
        const px = x + 0.5 - x0, py = y + 0.5 - y0; let t = (px * dx + py * dy) / len; t = t < 0 ? 0 : t > 1 ? 1 : t;
        const ex = px - dx * t, ey = py - dy * t, r = r0 + (r1 - r0) * t, e = (ex * ex + ey * ey) / (r * r);
        if (e <= 1) this.put(x, y, c, m, ex / r, ey / r, solid ? r * Math.sqrt(1 - e) + 0.01 : 0);
      }
      return this;
    }
    poly(pts, col, mask) {
      const k = this.k; if (k !== 1) pts = pts.map(p => [p[0] * k, p[1] * k]);
      const c = id(col), m = mk(mask); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      pts.forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
      const n = pts.length, xs = new Float64Array(n), xa = Math.floor(x0), xb = Math.ceil(x1);
      for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) {      // per row: where the edges cross it, then count crossings to the right of each pixel
        const py = y + 0.5; let cnt = 0;
        for (let i = 0, j = n - 1; i < n; j = i++) { const a = pts[i], b = pts[j]; if ((a[1] > py) !== (b[1] > py)) xs[cnt++] = (b[0] - a[0]) * (py - a[1]) / (b[1] - a[1]) + a[0]; }
        if (!cnt) continue;
        for (let x = xa; x <= xb; x++) { const px = x + 0.5; let ins = false; for (let q = 0; q < cnt; q++) if (px < xs[q]) ins = !ins; if (ins) this.put(x, y, c, m); }
      }
      return this;
    }
    // recolour edge pixels (dx,dy side). Only used for unlit buffers: lit parts get their shading from light().
    rim(target, dx, dy, col, n, inside, force) {
      if (this.lit && !force) return this;
      const t = mk(target), c = id(col), ins = t.concat(mk(inside) || []).concat([c]), hits = [];
      for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
        if (t.indexOf(this.d[y * this.w + x]) < 0) continue;
        for (let k = 1; k <= (n || 1); k++) if (ins.indexOf(this.get(x + dx * k, y + dy * k)) < 0) { hits.push(y * this.w + x); break; }
      }
      hits.forEach(i => { this.d[i] = c; });
      return this;
    }
    flat() { this.lit = false; return this; }
    // light the current part: writes a tone (-3..3) per pixel
    light() {
      if (!this.lit) return this;
      const w = this.w, h = this.h, d = this.d, fl = this.fl, tt = this.t, zz = this.z, NX = this.nx, NY = this.ny;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x, v = d[i]; if (!v) continue;
        let mf = MATF[v]; if (mf === undefined) mf = matf(v);
        if (fl[i] || (mf & 1)) { tt[i] = 0; continue; }
        let nx, ny;
        if (zz[i] > 0) { nx = NX[i]; ny = NY[i]; }
        else {                                    // flat plate: bevel from the distance to the silhouette
          let e1 = 0, e2 = 0, e3 = 0, e4 = 0;
          for (let k = 1; k <= 3; k++) if (x + k >= w || !d[i + k]) { e1 = (4 - k) / 3; break; }
          for (let k = 1; k <= 3; k++) if (x - k < 0 || !d[i - k]) { e2 = (4 - k) / 3; break; }
          for (let k = 1; k <= 3; k++) if (y + k >= h || !d[i + k * w]) { e3 = (4 - k) / 3; break; }
          for (let k = 1; k <= 3; k++) if (y - k < 0 || !d[i - k * w]) { e4 = (4 - k) / 3; break; }
          nx = (e1 - e2) * 0.75; ny = (e3 - e4) * 0.75;
        }
        let l2 = nx * nx + ny * ny; if (l2 > 0.98) { const k = Math.sqrt(0.98 / l2); nx *= k; ny *= k; l2 = 0.98; }
        let L = nx * -0.46 + ny * -0.66 + Math.sqrt(1 - l2) * 0.6;
        if (mf & 2) L += (((x * 5 + y * 3) % 7) - 3) * 0.022 + (((x - y) & 3) === 0 ? 0.05 : 0);
        const gl = mf & 4;
        let t = L > (gl ? 0.965 : 9) ? 3 : L > 0.9 ? 2 : L > 0.72 ? 1 : L > 0.3 ? 0 : L > 0.02 ? -1 : -2;
        if (gl && L < -0.35 && l2 > 0.8) t = -1;   // reflected light along the lower edge
        tt[i] = t;
      }
      return this;
    }
    outline(col) {
      this.light();
      const d = this.d, o = new Uint16Array(d), w = this.w, h = this.h, fixed = !this.lit || col !== '#4a2618'; let fc = 0;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const i = y * w + x; if (d[i]) continue;
        const r = x + 1 < w ? d[i + 1] : 0, dn = y + 1 < h ? d[i + w] : 0, a = r || dn || (x > 0 ? d[i - 1] : 0) || (y > 0 ? d[i - w] : 0); if (!a) continue;
        if (fixed) o[i] = fc || (fc = id(col));
        else {                                    // coloured outline: a deep version of the neighbouring colour, lighter towards the light
          const key = a * 2 + (r || dn ? 1 : 0); let c = OUTC[key]; if (c === undefined) c = OUTC[key] = id(toHex(mixC(shade(cols[a], -3), [52, 20, 34], r || dn ? 0.5 : 0.72))); o[i] = c;
        }
        this.t[i] = 0; this.fl[i] = 1;
      }
      this.d = o; return this;
    }
    // parts laid over others throw a small contact shadow down and to the right
    blit(src, dx, dy, noShadow) {
      dx = dx || 0; dy = dy || 0;
      if (this.lit && src.lit && !noShadow) for (let y = 0; y < src.h; y++) for (let x = 0; x < src.w; x++) {
        if (!src.d[y * src.w + x] || src.get(x + 1, y + 1)) continue;
        for (let k = 1; k <= 2; k++) { const X = x + dx + (k > 1 ? 1 : 0), Y = y + dy + k; if (X < 0 || Y < 0 || X >= this.w || Y >= this.h) continue; if (src.get(X - dx, Y - dy)) continue; const j = Y * this.w + X; if (this.d[j] && !this.fl[j]) { this.t[j] = Math.max(-3, Math.min(this.t[j], 0) - 1); this.fl[j] = 2; } }
      }
      for (let y = 0; y < src.h; y++) for (let x = 0; x < src.w; x++) {
        const i = y * src.w + x, v = src.d[i], X = x + dx, Y = y + dy; if (!v || X < 0 || Y < 0 || X >= this.w || Y >= this.h) continue;
        const j = Y * this.w + X; this.d[j] = v; this.t[j] = src.t[i]; this.fl[j] = src.fl[i] === 1 ? 1 : 0;
      }
      return this;
    }
    // half-size version on the game's pixel grid (1 px = 1 unit, 16 px tiles). No averaging: every new pixel takes one of the
    // four colours below it (majority, eyes and highlights win ties), then the silhouette gets a fresh, closed 1 px outline.
    half() {
      const W = this.w, H = this.h, w = Math.ceil(W / 2), h = Math.ceil(H / 2), o = new Buf(w, h), rim = new Uint8Array(W * H), edge = new Uint16Array(w * h);
      const d = this.d, fl = this.fl, tt = this.t, od = o.d, ot = o.t;
      for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (d[i] && fl[i] === 1 && !tt[i] && (x < 1 || !d[i - 1] || x + 1 >= W || !d[i + 1] || y < 1 || !d[i - W] || y + 1 >= H || !d[i + W]) && lumOf(d[i]) < 0.5) rim[i] = 1; }
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        let fill = 0, rc = 0, best = 0, bw = 0, nv = 0;
        for (let k = 0; k < 4; k++) {
          const X = x * 2 + (k & 1), Y = y * 2 + (k >> 1); if (X >= W || Y >= H) continue; const i = Y * W + X, v = d[i]; if (!v) continue; if (rim[i]) { rc = v; continue; } fill++;
          let mf = MATF[v]; if (mf === undefined) mf = matf(v); const wt = mf & 8 ? 1.6 : (mf & 16) && fl[i] ? 1.7 : lumOf(v) < 0.2 ? 0.7 : 1;
          let q = 0; while (q < nv && V4[q] !== v) q++; if (q === nv) { V4[nv] = v; W4[nv] = 0; nv++; } const sum = (W4[q] += wt); if (sum > bw) { bw = sum; best = v; }
        }
        const j = y * w + x; edge[j] = rc;
        if (fill >= 2 || (fill && !rc)) {
          let tn = 0; for (let k = 0; k < 4; k++) { const X = x * 2 + (k & 1), Y = y * 2 + (k >> 1); if (X < W && Y < H && d[Y * W + X] === best) { const t = tt[Y * W + X]; let q = tn++; while (q > 0 && T4[q - 1] > t) { T4[q] = T4[q - 1]; q--; } T4[q] = t; } }
          od[j] = best; ot[j] = T4[tn >> 1];
        }
      }
      const at = (x, y) => x >= 0 && y >= 0 && x < w && y < h ? edge[y * w + x] : 0, src = o.d.slice(), fillAt = (x, y) => x >= 0 && y >= 0 && x < w && y < h ? src[y * w + x] : 0;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const j = y * w + x; if (src[j]) continue; const nb = fillAt(x + 1, y) || fillAt(x, y + 1) || fillAt(x - 1, y) || fillAt(x, y - 1); if (!nb) continue; const c = edge[j] || at(x + 1, y) || at(x, y + 1) || at(x - 1, y) || at(x, y - 1); if (c) { o.d[j] = c; o.t[j] = 0; } }
      return o;
    }
    // extra 1 px rings of light around the silhouette (drops and strong shots)
    halo(list) {
      let b = this; list.forEach(col => { const o = new Buf(b.w + 2, b.h + 2), c = id(col); for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) { const i = y * b.w + x, j = (y + 1) * o.w + x + 1; o.d[j] = b.d[i]; o.t[j] = b.t[i]; } const src = o.d.slice(), g = (x, y) => x < 0 || y < 0 || x >= o.w || y >= o.h ? 0 : src[y * o.w + x];
        for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) if (!src[y * o.w + x] && (g(x + 1, y) || g(x - 1, y) || g(x, y + 1) || g(x, y - 1))) o.d[y * o.w + x] = c; b = o; });
      return b;
    }
    // haze: [r,g,b] and strength 0..1 pushes a prop into the distance
    draw(ctx, ox, oy, haze, k) {
      const im = ctx.createImageData(this.w, this.h), px = im.data, d = this.d, tt = this.t, fl = this.fl;
      for (let i = 0; i < d.length; i++) {
        const v = d[i]; if (!v) continue; const t = tt[i], key = v * 8 + t + 3, s = SHC[key] || (SHC[key] = shade(cols[v], t)), o = i * 4;
        if (haze) { const q = fl[i] === 1 && !t && lumOf(v) < 0.42 ? k + (1 - k) * 0.42 : k; px[o] = s[0] + (haze[0] - s[0]) * q; px[o + 1] = s[1] + (haze[1] - s[1]) * q; px[o + 2] = s[2] + (haze[2] - s[2]) * q; }
        else { px[o] = s[0]; px[o + 1] = s[1]; px[o + 2] = s[2]; }
        px[o + 3] = 255;
      }
      ctx.putImageData(im, ox, oy);
    }
  }
  const B = (w, h) => new Buf(w || 64, h || 64, K);

  // ---------- palette ----------
  const O = '#4a2618', FUR = '#e07c30', FURD = '#b9571f', FURL = '#f8a455', CRM = '#ffeccb', CRMD = '#f3cd98', PNK = '#f79aa6',
    RED = '#e5423c', REDD = '#b32b30', REDL = '#ff7a66', EYE = '#2b1a20', WHT = '#ffffff', BAG = '#94602f', BAGD = '#6e4321', BAGL = '#b98146',
    GLD = '#ffd54a', GLDD = '#dc9b1c', GLDL = '#fff3a6', NOSE = '#5c2a22';

  // ---------- the hero ----------
  // pose: by body bob, hy head bob, fa/fb foot x offsets, la/lb foot lift, tw tail sway, tl tail lift, arm, eyes, sq tail spread
  function squirrel(p) {
    p = p || {};
    const f = B(), by = p.by || 0, hy = (p.hy || 0) + by, tw = p.tw || 0, tl = p.tl || 0;
    // tail
    const t = B(), sp = p.sq || 0;
    const pts = [[29, 53 + by, 5], [19 - sp, 51 + by - tl * 0.3, 8], [13 - sp + tw * 0.4, 41 - tl * 0.6, 10], [13 + tw * 0.8, 28 - tl, 11], [20 + tw * 1.2, 18 - tl * 1.2, 10], [28 + tw * 1.5, 16 - tl * 1.3, 6.5]];
    for (let i = 0; i < pts.length - 1; i++) t.cap(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], pts[i][2], pts[i + 1][2], FUR);
    t.rim(FUR, -1, 1, FURD, 3);
    for (let i = 1; i < pts.length - 1; i++) t.cap(pts[i][0] + 2, pts[i][1] - 1, pts[i + 1][0] + 2, pts[i + 1][1] - 1, pts[i][2] * 0.42, pts[i + 1][2] * 0.42, FURL, [FUR]);
    t.ell(pts[5][0] + 1, pts[5][1] + 1, 5, 4, CRM, [FUR, FURL]); t.ell(pts[5][0] - 1, pts[5][1] + 2, 2, 1.5, CRMD, [CRM]);
    for (let i = 0; i < 4; i++) { const a = pts[2 + (i % 3)]; t.rect(Math.round(a[0] - a[2] + 1 + i), Math.round(a[1] + i * 2 - 3), 2, 1, FUR, [FURD]); }
    t.outline(O); f.blit(t);
    // back leg
    const lb = B(); lb.ell(35, 55 + by * 0.5, 5.5, 5.5, FURD); lb.ell(35 + (p.fb || 0), 60 - (p.lb || 0), 6, 2.7, FURD); lb.ell(37 + (p.fb || 0), 59.4 - (p.lb || 0), 3, 1.2, FUR, [FURD]); lb.outline(O); f.blit(lb);
    // body + bag
    const b = B(); b.ell(40, 48 + by, 9.5, 10.5, FUR); b.rim(FUR, -1, 0, FURD, 2); b.ell(44, 50 + by, 6.5, 8, CRM, [FUR, FURD]); b.rim(CRM, -1, 1, CRMD, 1, [FUR, FURD]);
    b.cap(30, 46 + by, 47, 39 + by, 1.3, 1.3, BAGD, [FUR, FURD, CRM, CRMD]);
    b.outline(O); f.blit(b);
    const g = B(); g.rect(26, 47 + by, 11, 10, BAG); g.rect(27, 46 + by, 9, 1, BAG); g.rect(27, 57 + by, 9, 1, BAG);
    g.rect(26, 47 + by, 11, 4, BAGD); g.rect(27, 51 + by, 9, 1, BAGL); g.rect(30, 49 + by, 3, 4, GLD); g.rect(31, 50 + by, 1, 2, GLDD); g.rect(27, 47 + by, 8, 1, BAGL);
    g.outline(O); f.blit(g);
    // front leg
    const lf = B(); lf.ell(44, 55.5 + by * 0.5, 5, 5, FUR); lf.ell(45 + (p.fa || 0), 60.3 - (p.la || 0), 6, 2.7, FUR); lf.ell(47 + (p.fa || 0), 59.6 - (p.la || 0), 3, 1.2, FURL, [FUR]); lf.rim(FUR, 0, 1, FURD, 1); lf.outline(O); f.blit(lf);
    // bandana
    const n = B(); n.cap(31, 39 + by, 27.5 - tw * 0.3, 36.5 + by, 1.9, 1.1, RED); n.cap(31, 40 + by, 27 - tw * 0.3, 43 + by, 1.9, 1.1, RED); n.ell(31.5, 39.5 + by, 2.2, 2.2, REDD);
    n.cap(33, 39.5 + by, 49, 39.5 + by, 2, 2, RED); n.poly([[36, 40 + by], [50, 40 + by], [44, 48 + by]], RED);
    n.rim(RED, 0, -1, REDL, 1, [REDD]); n.rim(RED, -1, 1, REDD, 1, [REDL]); n.rect(42, 42 + by, 1, 1, REDL); n.rect(45, 43 + by, 1, 1, REDL); n.rect(43, 45 + by, 1, 1, REDL);
    n.outline(O); f.blit(n);
    // back arm (only visible in some poses)
    // head
    const h = B(), hx = p.hx || 0;
    h.ell(33 + hx, 10 + hy, 4.2, 6.5, FUR, null, -0.32); h.ell(50 + hx, 9 + hy, 4.2, 6.5, FUR, null, 0.28);
    h.ell(33.6 + hx, 11 + hy, 2, 4, PNK, [FUR], -0.32); h.ell(49.6 + hx, 10 + hy, 2, 4, PNK, [FUR], 0.28);
    h.ell(42 + hx, 24 + hy, 14.5, 12.5, FUR); h.ell(29.5 + hx, 29 + hy, 3, 3.2, FUR);
    h.poly([[38 + hx, 12 + hy], [40 + hx, 8 + hy], [42 + hx, 12 + hy], [44 + hx, 9 + hy], [45 + hx, 13 + hy]], FUR);
    h.rim(FUR, -1, 1, FURD, 2, [PNK]); h.ell(40 + hx, 16 + hy, 6, 2.5, FURL, [FUR]);
    h.ell(46 + hx, 31 + hy, 11, 6.5, CRM, [FUR, FURD]); h.ell(52 + hx, 29 + hy, 5.5, 4.2, CRM, [FUR, FURD, FURL]);
    h.ell(41 + hx, 23.5 + hy, 4.6, 5.4, CRM, [FUR, FURL]); h.ell(50.5 + hx, 23.5 + hy, 3.8, 5.2, CRM, [FUR, FURL]);
    h.ell(45.5 + hx, 31 + hy, 2.4, 1.4, PNK, [CRM]);
    const ex = hx, ey = hy;
    if (p.eyes === 'blink') { h.rect(38 + ex, 24 + ey, 6, 1, EYE); h.rect(39 + ex, 25 + ey, 4, 1, EYE); h.rect(48 + ex, 24 + ey, 5, 1, EYE); h.rect(49 + ex, 25 + ey, 3, 1, EYE); }
    else if (p.eyes === 'hurt') { h.cap(38 + ex, 21 + ey, 43 + ex, 24 + ey, 0.8, 0.8, EYE); h.cap(38 + ex, 27 + ey, 43 + ex, 24 + ey, 0.8, 0.8, EYE); h.cap(53 + ex, 21 + ey, 49 + ex, 24 + ey, 0.8, 0.8, EYE); h.cap(53 + ex, 27 + ey, 49 + ex, 24 + ey, 0.8, 0.8, EYE); }
    else if (p.eyes === 'happy') { h.cap(38.5 + ex, 25 + ey, 41 + ex, 22 + ey, 0.9, 0.9, EYE); h.cap(41 + ex, 22 + ey, 43.5 + ex, 25 + ey, 0.9, 0.9, EYE); h.cap(48.5 + ex, 25 + ey, 50.5 + ex, 22 + ey, 0.9, 0.9, EYE); h.cap(50.5 + ex, 22 + ey, 52.5 + ex, 25 + ey, 0.9, 0.9, EYE); }
    else {
      h.ell(41.5 + ex, 24 + ey, 3.1, 4.3, EYE); h.ell(51 + ex, 24 + ey, 2.6, 4.1, EYE);
      h.rect(40 + ex, 21 + ey, 2, 2, WHT); h.rect(42 + ex, 26 + ey, 1, 1, WHT); h.rect(50 + ex, 21 + ey, 2, 2, WHT); h.rect(52 + ex, 26 + ey, 1, 1, WHT);
      h.rect(40 + ex, 27 + ey, 3, 1, '#6b3a34'); h.rect(50 + ex, 27 + ey, 2, 1, '#6b3a34');
    }
    h.ell(55.5 + hx, 27.5 + hy, 1.9, 1.4, NOSE); h.rect(55 + hx, 27 + hy, 1, 1, '#a8645c');
    if (p.eyes === 'hurt') h.ell(52 + hx, 32 + hy, 2, 1.8, NOSE); else { h.rect(52 + hx, 31 + hy, 1, 1, NOSE); h.rect(53 + hx, 32 + hy, 2, 1, NOSE); h.rect(55 + hx, 31 + hy, 1, 1, NOSE); if (p.eyes === 'happy') h.rect(53 + hx, 33 + hy, 2, 1, PNK); }
    h.outline(O); f.blit(h);
    // arm
    const a = B(), ay = by;
    if (p.arm === 'throw') { a.cap(41, 43 + ay, 52, 41 + ay, 2.6, 2.3, FUR); a.ell(53, 41 + ay, 2.5, 2.4, FURL); }
    else if (p.arm === 'up') { a.cap(41, 44 + ay, 49, 37 + ay, 2.6, 2.3, FUR); a.ell(50, 36 + ay, 2.5, 2.4, FURL); }
    else if (p.arm === 'out') { a.cap(41, 43 + ay, 51, 45 + ay, 2.6, 2.3, FUR); a.ell(52, 45.5 + ay, 2.5, 2.4, FURL); }
    else { const s = p.as || 0; a.cap(41, 43 + ay, 44 + s, 50 + ay, 2.6, 2.3, FUR); a.ell(44.5 + s, 51 + ay, 2.4, 2.3, FURL); }
    a.rim(FUR, 0, 1, FURD, 1, [FURL]); a.outline(O); f.blit(a);
    return f;
  }

  // ---------- enemies (64x64 frames, feet on y=62, centred on x=32) ----------
  const VIO = '#8d6be0', VIOD = '#6449b4', VIOL = '#b79cf7', DRK = '#3d2f52';
  function beetle(ph, flat) {
    const f = B();
    if (flat) { f.ell(30, 58, 19, 4, VIO); f.ell(26, 57, 8, 1.2, VIOL, [VIO]); f.rim(VIO, 0, 1, VIOD, 1, [VIOL]); f.ell(49, 58, 6, 3.4, DRK); f.cap(45, 56, 49, 60, 0.7, 0.7, WHT); f.cap(49, 56, 45, 60, 0.7, 0.7, WHT); f.outline(O); return f; }
    const l = B(); for (let i = 0; i < 3; i++) { const o = Math.sin(ph + i * 2.1) * 3; l.cap(20 + i * 10, 55, 19 + i * 10 + o, 61, 1.6, 1.4, DRK); l.ell(19 + i * 10 + o + 1, 61, 2.4, 1.3, DRK); } l.outline(O); f.blit(l);
    const hd = B(); hd.ell(47, 50, 8, 8, DRK); hd.rim(DRK, 0, -1, '#5a4874', 1);
    hd.cap(48, 43, 52, 36, 0.8, 0.8, DRK); hd.ell(52.5, 35.5, 1.8, 1.8, VIOL); hd.cap(52, 44, 57, 39, 0.8, 0.8, DRK); hd.ell(57.5, 38.5, 1.8, 1.8, VIOL);
    hd.ell(50, 49, 3.6, 4.2, WHT); hd.ell(51, 50, 2, 2.6, EYE); hd.rect(50, 48, 1, 1, WHT); hd.ell(47, 54, 2, 1.2, PNK, [DRK]); hd.rect(52, 54, 2, 1, WHT);
    hd.outline(O); f.blit(hd);
    const s = B(); s.ell(29, 49, 18, 14, VIO); s.rect(0, 57, 64, 8, null); for (let y = 57; y < 64; y++) for (let x = 0; x < 64; x++) s.d[y * 64 + x] = 0;
    s.rim(VIO, 0, 1, VIOD, 2); s.rim(VIO, -1, 0, VIOD, 2);
    s.ell(22, 41, 7, 3, VIOL, [VIO], -0.5); s.ell(33, 38, 3, 1.5, VIOL, [VIO]);
    s.ell(20, 50, 3, 3, VIOD, [VIO]); s.ell(30, 46, 3.4, 3.4, VIOD, [VIO]); s.ell(37, 52, 2.6, 2.6, VIOD, [VIO]); s.ell(27, 54, 2, 2, VIOD, [VIO]);
    s.cap(40, 37, 44, 56, 0.6, 0.6, VIOD, [VIO, VIOL]);
    s.outline(O); f.blit(s);
    return f;
  }
  const HG = '#9a6a4a', HGD = '#74492f', HGL = '#c9a07a';
  function hog(ph) {
    const f = B();
    const l = B(); for (let i = 0; i < 3; i++) { const o = Math.sin(ph + i * 2.1) * 2.5; l.ell(18 + i * 11 + o, 60.5, 3.4, 2, CRMD); } l.outline(O); f.blit(l);
    const s = B();
    for (let i = 0; i < 9; i++) { const a = Math.PI * (1.08 + i * 0.105), cx = 28 + Math.cos(a) * 15, cy = 50 + Math.sin(a) * 11, tx = 28 + Math.cos(a) * 25, ty = 50 + Math.sin(a) * 21, px = -Math.sin(a) * 3.4, py = Math.cos(a) * 3.4; s.poly([[cx + px, cy + py], [cx - px, cy - py], [tx, ty]], HG); s.poly([[cx + px * 0.45 + (tx - cx) * 0.55, cy + py * 0.45 + (ty - cy) * 0.55], [cx - px * 0.45 + (tx - cx) * 0.55, cy - py * 0.45 + (ty - cy) * 0.55], [tx, ty]], CRM); }
    s.ell(28, 50, 17, 11, HG); for (let y = 59; y < 64; y++) for (let x = 0; x < 64; x++) s.d[y * 64 + x] = 0;
    s.rim(HG, 0, 1, HGD, 2); for (let i = 0; i < 7; i++) { const x = 15 + (i * 7) % 24, y = 44 + (i * 5) % 11; s.poly([[x, y + 4], [x + 3, y + 4], [x + 1.5, y]], HGD, [HG]); s.rect(x + 1, y, 1, 1, HGL, [HGD, HG]); }
    s.outline(O); f.blit(s);
    const hd = B(); hd.ell(45, 52, 9, 7.5, CRM); hd.ell(53, 54, 4, 3, CRM); hd.rim(CRM, 0, 1, CRMD, 1); hd.ell(39, 45, 2.6, 2.6, HG);
    hd.ell(46, 50, 2, 2.8, EYE); hd.rect(45, 48, 1, 1, WHT); hd.cap(43, 45, 48, 46.5, 0.6, 0.6, EYE); hd.ell(56, 53, 1.8, 1.5, NOSE); hd.ell(43, 55, 2.2, 1.3, PNK, [CRM]); hd.rect(50, 56, 3, 1, NOSE);
    hd.outline(O); f.blit(hd);
    return f;
  }
  const YEL = '#ffd23e', YELD = '#e3a116', YELL = '#fff09a', STR = '#4a3020';
  function bee(wing) {
    const f = B();
    const w = B(); if (wing) { w.ell(26, 27, 9, 4.5, '#e9f6ff', null, 0.25); w.ell(36, 26, 8, 4, '#ffffff', null, -0.2); w.rim('#e9f6ff', 0, 1, '#b9d8f2', 1); }
    else { w.ell(23, 22, 5.5, 10, '#e9f6ff', null, -0.5); w.ell(36, 20, 5, 9.5, '#ffffff', null, 0.35); w.rim('#e9f6ff', -1, 0, '#b9d8f2', 1); w.rim('#ffffff', 1, 0, '#cfe6f8', 1); }
    w.outline('#7a9cc0'); f.blit(w);
    const s = B(); s.poly([[13, 38], [19, 35], [19, 42]], STR); s.ell(31, 39, 14, 11, YEL);
    s.rect(20, 26, 4, 28, STR, [YEL]); s.rect(28, 26, 4, 28, STR, [YEL]); s.rim(YEL, 0, 1, YELD, 2, [STR]); s.ell(34, 32, 6, 2.4, YELL, [YEL]);
    s.cap(38, 29, 41, 22, 0.8, 0.8, STR); s.ell(41.5, 21.5, 1.8, 1.8, STR); s.cap(42, 30, 47, 24, 0.8, 0.8, STR); s.ell(47.5, 23.5, 1.8, 1.8, STR);
    s.ell(39, 38, 3, 4, EYE, [YEL, YELD, YELL]); s.rect(38, 35, 2, 2, WHT, [EYE]); s.ell(43.5, 38, 1.5, 3.4, EYE, [YEL, YELD]); s.ell(37, 44, 2.4, 1.4, PNK, [YEL, YELD]); s.rect(41, 44, 3, 1, STR, [YEL, YELD]);
    s.cap(24, 49, 23, 53, 1, 0.8, STR); s.cap(32, 50, 32, 54, 1, 0.8, STR);
    s.outline(O); f.blit(s);
    return f;
  }

  // ---------- items ----------
  function acorn(gold) {
    const f = B(32, 32), n = gold ? GLD : FUR, nd = gold ? GLDD : FURD, nl = gold ? GLDL : FURL, c = gold ? '#f0b02c' : '#8f5c30', cd = gold ? '#c98416' : '#6b411f', cl = gold ? '#ffe07a' : '#b07c48';
    f.ell(16, 20, 8, 8.5, n); f.poly([[11, 25], [21, 25], [16, 30]], n); f.rim(n, -1, 1, nd, 2); f.ell(19, 18, 2, 4, nl, [n], 0.3); f.rect(20, 14, 1, 2, gold ? WHT : nl, [n, nl]);
    f.ell(16, 11.5, 10.5, 6, c); f.rect(5, 12, 22, 3, c); f.rim(c, 0, 1, cd, 1); for (let y = 0; y < 3; y++) for (let x = 0; x < 6; x++) f.rect(8 + x * 3 + (y % 2), 8 + y * 2, 1, 1, cd, [c]); f.ell(13, 8, 3.5, 1, cl, [c]);
    f.cap(16, 6, 17.5, 2.5, 1.3, 1, cd);
    f.outline(O); return f;
  }
  function goldGhost() { const f = acorn(true), g = B(32, 32).flat(), q = id('#4c4068'), o = id('#8a7aa8'); for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) if (f.get(x, y)) g.d[y * 32 + x] = (f.get(x - 1, y) && f.get(x + 1, y) && f.get(x, y - 1) && f.get(x, y + 1)) ? q : o; return g; }
  function heart(empty) {
    const f = B(26, 24), c = empty ? '#3a2e4a' : RED, d = empty ? '#2e2440' : REDD;
    f.ell(8, 8, 6, 6, c); f.ell(17, 8, 6, 6, c); f.poly([[2.5, 10], [22.5, 10], [12.5, 21]], c); f.rim(c, 0, 1, d, 2); f.rim(c, 1, 0, d, 1);
    if (!empty) { f.ell(6.5, 6, 2.2, 1.6, '#ffb0a4', [c], -0.6); f.rect(9, 9, 1, 1, '#ffb0a4', [c]); }
    f.outline(O); return f;
  }
  function nut() { const f = B(14, 14); f.ell(7, 7, 4.6, 5, FUR); f.rim(FUR, -1, 1, FURD, 1); f.rect(8, 4, 1, 2, FURL, [FUR]); f.ell(7, 3.4, 4.6, 2, '#8f5c30', [FUR, FURD, FURL]); f.outline(O); return f; }
  // the nut as a shot: bright kernel with a dark tip in front and a streak behind, so it can never be taken for an acorn to collect
  function nutShot() { const f = B(26, 14); f.cap(2.5, 7, 10.5, 7, 0.6, 3.3, '#ffd27a'); f.cap(4, 7, 10, 7, 0.4, 1.5, '#fff6d8', ['#ffd27a']); f.ell(13, 7, 4.7, 4.8, '#ffe28a'); f.ell(11.6, 5.2, 2, 1.5, '#ffffff', ['#ffe28a']); f.ell(16.4, 7, 2.2, 4.2, '#b0703a', ['#ffe28a']); f.outline('#d86a14'); return f; }
  function spring(down) {
    const f = B(32, 26), cy = down ? 10 : 0, MT = '#a9a6ba', MD = '#6f6b84';
    const n = down ? 2 : 5;
    for (let i = 0; i < n; i++) { const y = cy + 11 + i * (down ? 3 : 2.6); f.cap(7, y, 25, y + 1.4, 1.1, 1.1, i % 2 ? MD : MT); }
    f.rect(5, 23, 22, 2, MD);
    f.ell(16, cy + 6, 15, 5, RED); f.rect(1, cy + 6, 30, 4, RED); f.rim(RED, 0, 1, REDD, 2); for (let i = 0; i < 8; i++) f.rect(2 + i * 4, cy + 8, 2, 2, REDD, [RED, REDD]); f.ell(12, cy + 3.5, 7, 1.3, REDL, [RED]); f.rect(22, cy + 3, 2, 1, WHT, [RED]);
    f.outline(O); return f;
  }
  function candle(on) {
    const f = B(24, 48);
    f.ell(12, 44, 10, 3, GLD); f.rect(2, 42, 20, 3, GLD); f.rim(GLD, 0, 1, GLDD, 2); f.rect(5, 42, 9, 1, GLDL, [GLD]);
    f.rect(7, 16, 10, 27, WHT); for (let y = 16; y < 43; y++) for (let x = 7; x < 17; x++) if (((x + y) >> 2) % 2) f.put(x, y, id(RED)); f.rect(14, 16, 3, 27, '#d9dceb', [WHT]); f.rect(14, 16, 3, 27, REDD, [RED]); f.rect(8, 16, 1, 27, REDL, [RED]);
    f.ell(12, 16, 5, 1.6, '#f4f4fb'); f.cap(12, 15, 12, 11, 0.8, 0.8, EYE);
    if (on) { f.ell(12, 6.5, 4.4, 6, GLD); f.poly([[9, 4], [12, -1], [15, 4]], GLD); f.ell(12, 8, 2.8, 3.8, GLDL, [GLD]); f.ell(12, 9.5, 1.4, 2, WHT, [GLDL]); f.rim(GLD, 0, -1, '#ff9a3c', 1, [GLDL, WHT]); }
    else { f.rect(12, 7, 1, 2, '#a9a6ba'); f.rect(13, 4, 1, 2, '#a9a6ba'); f.rect(12, 1, 1, 2, '#c9c6d6'); }
    f.outline(O); return f;
  }
  function mousehole() {
    const f = B(64, 80), W = '#f1e6cc', WD = '#d9cba6', WL = '#fffaf0';
    f.rect(1, 1, 62, 78, W); f.rect(1, 1, 62, 5, WL); f.rect(1, 6, 62, 2, WD); f.rect(1, 10, 62, 1, WD); f.rect(1, 72, 62, 7, WD); f.rect(1, 72, 62, 1, WL); f.rect(54, 11, 9, 61, '#e6dabb');
    f.ell(32, 44, 19, 20, O); f.rect(13, 44, 38, 36, O);
    f.ell(32, 45, 16, 17, '#2e2238'); f.rect(16, 45, 32, 35, '#2e2238');
    f.ell(32, 54, 11, 12, '#7a4a28', ['#2e2238']); f.rect(21, 54, 22, 26, '#7a4a28', ['#2e2238']);
    f.ell(32, 60, 8, 9, GLDD, ['#7a4a28']); f.rect(24, 60, 16, 20, GLDD, ['#7a4a28']); f.ell(32, 63, 5.5, 7, GLD, [GLDD]); f.rect(27, 63, 10, 17, GLD, [GLDD]); f.ell(32, 68, 2.6, 5, GLDL, [GLD]); f.rect(30, 68, 5, 12, GLDL, [GLD]);
    f.rect(11, 76, 42, 3, RED); f.rect(11, 76, 42, 1, REDL); for (let i = 0; i < 7; i++) f.rect(13 + i * 6, 77, 3, 2, REDD);
    f.ell(32, 17, 5, 2.6, '#8f5c30'); f.ell(32, 21, 3.6, 4, FUR); f.rect(33, 19, 1, 2, FURL); f.rect(32, 13, 1, 2, '#6b411f');
    f.outline(O); return f;
  }
  function pencil() {
    const f = B(64, 16), Y = '#ffd23e';
    f.rect(1, 2, 9, 12, PNK); f.rect(1, 2, 9, 3, '#ffc2c8'); f.rect(1, 11, 9, 3, '#e07c8c');
    f.rect(10, 2, 6, 12, '#b9b6ca'); f.rect(10, 2, 6, 2, WHT); f.rect(12, 2, 1, 12, '#84809a'); f.rect(15, 2, 1, 12, '#84809a'); f.rect(10, 11, 6, 3, '#84809a');
    f.rect(16, 2, 37, 12, Y); f.rect(16, 2, 37, 3, YELL); f.rect(16, 6, 37, 1, '#f2b82a'); f.rect(16, 10, 37, 4, YELD);
    f.poly([[53, 2], [60, 7], [60, 9], [53, 14]], CRM); f.poly([[53, 9], [60, 8.5], [53, 14]], CRMD); f.poly([[58.5, 6], [63, 8], [58.5, 10]], EYE);
    f.outline(O); return f;
  }

  // =====================================================================================
  // shooter art
  // =====================================================================================
  function crop(b, keep) { for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) if (!keep(x, y)) b.d[y * b.w + x] = 0; return b; }
  function ring(b, cx, cy, rx, ry, t, col) { if (b.k !== 1) { cx *= b.k; cy *= b.k; rx *= b.k; ry *= b.k; t *= b.k; } const c = id(col); for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) { const dx = (x + 0.5 - cx), dy = (y + 0.5 - cy), o = dx * dx / (rx * rx) + dy * dy / (ry * ry), i = dx * dx / ((rx - t) * (rx - t)) + dy * dy / ((ry - t) * (ry - t)); if (o <= 1 && i > 1) b.d[y * b.w + x] = c; } return b; }
  function starPts(cx, cy, R1, R2, n, rot) { const p = []; for (let i = 0; i < n * 2; i++) { const a = (rot || -Math.PI / 2) + i * Math.PI / n, r = i % 2 ? R2 : R1; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return p; }
  const MET = '#b9b6ca', METD = '#84809a', METL = '#ecebf5';

  const PLANECOL = [['#e5423c', '#ff7a66', '#b32b30', '#ffeccb', '#f3cd98'], ['#3f86e8', '#8fc4ff', '#2a5aa8', '#ffeccb', '#f3cd98'], ['#55b84e', '#a4ea78', '#35803a', '#fff3a6', '#e8c860'], ['#f2b62c', '#ffe88a', '#b9801a', '#ffffff', '#dfe5f2'], ['#9463e0', '#c9a8ff', '#5f3ea0', '#ffd54a', '#dc9b1c']];
  // bushy squirrel tail along [x, y, radius] points: lit fur, soft light core, cream tip, tufts on the outer side
  function tail(q, pts) {
    const n = pts.length - 1;
    for (let i = 0; i < n; i++) q.cap(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], pts[i][2], pts[i + 1][2], FUR);
    for (let i = 1; i < n; i++) { const p = pts[i], r = p[2]; [[-1, 0.15], [-0.8, 0.75]].forEach(v => q.poly([[p[0] + v[0] * r * 0.7, p[1] + v[1] * r - 3], [p[0] + v[0] * (r + 3), p[1] + v[1] * r + 2.5], [p[0] + v[0] * r * 0.6, p[1] + v[1] * r + 3]], FUR)); }
    for (let i = 1; i < n - 1; i++) q.cap(pts[i][0] + 1.5, pts[i][1], pts[i + 1][0] + 1.5, pts[i + 1][1], pts[i][2] * 0.34, pts[i + 1][2] * 0.34, FURL, [FUR]);
    const e = pts[n], d = pts[n - 1]; q.cap(e[0], e[1], (e[0] + d[0]) / 2, (e[1] + d[1]) / 2, e[2], (e[2] + d[2]) / 2, CRM, [FUR, FURL]);
  }
  // tail shapes: 0 normal, 5 / 8 streams back in fast flight, 9 swings up, 3 / 4 bristles
  function tailPts(ex, fl) {
    if (ex === 5 || ex === 8) return [[34, 39, 4], [26, 34, 7.2], [19, 27, 8.6], [14, 19, 7.8], [8, 14 + fl, 5.4], [3, 12.5 + fl * 2, 3.4]];
    if (ex === 9) return [[34, 39, 4], [26, 33, 7.5], [23, 21, 9.5], [26, 11, 8.5], [22, 5.6 + fl, 5.8], [15, 4.4 + fl, 3.6]];
    if (ex === 3 || ex === 4) return [[34, 39, 4.6], [25, 33, 8.6], [21, 21, 10.8], [21, 11, 9.6], [15, 6.8 + fl, 6.4], [8, 6 + fl, 4.2]];
    return [[34, 39, 4], [26, 33, 7.5], [22, 22, 9.5], [23, 12, 8.5], [16, 6.5 + fl, 5.6], [9, 8 + fl, 3.6]];
  }
  const HEADS = {}, HULLS = {};                      // the same heads and hulls appear in 150 plane frames: draw them once
  function plane(c, prop, pilot, mood, hat) {
    const f = B(96, 72), C = c[0], CL = c[1], CD = c[2], W = c[3], fl = prop ? 0 : 1;
    if (!pilot) {                                  // Flitz: the bushy tail waves behind the cockpit
const q = B(96, 72); tail(q, tailPts(mood, fl));
      q.outline(O); f.blit(q);
    }
    // far wing and far tailplane
    const fw = B(96, 72); fw.poly([[40, 44], [58, 44], [66, 35], [54, 35]], CD); fw.outline(O); f.blit(fw);
    const hk = (pilot || 0) + '/' + fl + '/' + (mood || 0) + '/' + (hat || 0); f.blit(HEADS[hk] || (HEADS[hk] = headOf(pilot || 0, fl, mood, hat)), 6, 0);
    const bk = C + prop; f.blit(HULLS[bk] || (HULLS[bk] = hull(c, prop)));
    return f;
  }
  // everything in front of the pilot: fin, fuselage, windshield, wheels, wing, engine, propeller
  function hull(c, prop) {
    const f = B(96, 72), C = c[0], CL = c[1], CD = c[2], W = c[3];
    // tail fin with rudder
    const t = B(96, 72); t.cap(12, 27, 17, 42, 6, 8, C); t.poly([[6, 27], [18, 27], [27, 46], [9, 46]], C); t.poly([[5, 28], [9, 27], [11, 46], [7, 46]], CD); t.poly([[9, 30], [19, 30], [20.5, 34], [10, 34]], W, [C]); t.outline(O); f.blit(t);
    // fuselage: slim tail, fat nose
    const b = B(96, 72); b.cap(12, 45, 62, 48, 6, 14.5, C); b.ell(62, 48, 12, 14.5, C);
    b.poly([[8, 47], [74, 51], [74, 55], [8, 49]], W, [C]);
    b.poly([[8, 51], [74, 57], [74, 66], [8, 60]], CD, [C]);
    b.ell(47, 36.5, 15, 3.4, '#4a2a20', [C]); b.ell(47, 37.6, 13, 2, '#2b1a20', ['#4a2a20']);
    [[60, 36, 63, 60], [33, 38, 33, 53]].forEach(q => b.cap(q[0], q[1], q[2], q[3], 0.55, 0.55, CD, [C, W])); for (let i = 0; i < 4; i++) { b.rect(57, 40 + i * 5, 1, 1, CL, [C]); b.rect(30, 41 + i * 4, 1, 1, CL, [C]); }
    b.ell(24, 44.5, 4.6, 4.6, W, [C, W]); b.poly(starPts(24, 44.8, 3.8, 1.6, 5), C, [W]);
    b.outline(O); f.blit(b);
    // little tailplane
    const t2 = B(96, 72); t2.cap(5, 46, 16, 45, 2, 3.2, C); t2.rect(3, 45, 4, 4, W, [C]); t2.outline(O); f.blit(t2);
    // windshield
    const g = B(96, 72); g.poly([[67, 30], [69, 29.5], [75, 37.5], [65, 37.5]], '#a8dcf8'); g.poly([[67.5, 31], [69, 30], [72, 36], [69.5, 36]], WHT, ['#a8dcf8']); g.outline('#4a7cb0'); f.blit(g);
    // landing gear with spats
    const wh = B(96, 72); [[56, 0], [36, 1]].forEach(q => { const x = q[0]; wh.cap(x + 1, 58, x, 63, 1.5, 1.5, METD); wh.ell(x, 66.5, 4.6, 4.4, '#4a4458'); wh.ell(x, 66.5, 1.9, 1.9, MET); wh.ell(x, 63.4, 5.2, 3, q[1] ? C : CD); }); wh.outline(O); f.blit(wh);
    // near wing, seen slightly from above
    const w = B(96, 72); w.poly([[32, 51], [62, 51], [57, 59], [24, 61]], W); w.cap(25, 58.5, 56, 57, 3, 3, W); w.cap(24, 60.5, 56, 59, 1.4, 1.4, CD, [W]); w.poly([[29, 51], [35, 51], [29, 62], [22, 62]], C, [W]); w.poly([[43, 50], [47, 50], [42, 62], [38, 62]], C, [W]); w.outline(O); f.blit(w);
    // cowling: polished ring, dark intake, exhaust pipes
    const n = B(96, 72); n.ell(73, 48.5, 8.5, 13.8, MET); n.cap(68, 37, 69, 60, 2, 2, C, [MET]); n.ell(77.5, 48.5, 4.6, 10.4, '#4a4458', [MET]); for (let i = 0; i < 4; i++) n.rect(70 + (i % 2), 40 + i * 5, 2, 1, METD, [MET]); n.outline(O); f.blit(n);
    const ex = B(96, 72); ex.cap(66, 58.5, 58, 61, 1.8, 1.8, METD); ex.cap(68, 61.5, 61, 64, 1.7, 1.7, METD); ex.outline(O); f.blit(ex);
    const sp = B(96, 72); sp.cap(79, 48.5, 86, 48.5, 5.6, 2.4, C); sp.outline(O); f.blit(sp);
    const p = B(96, 72);
    if (prop) { p.cap(87, 30, 87.5, 46, 2.7, 1.6, '#a86a34'); p.cap(87.5, 51, 87, 67, 1.6, 2.7, '#a86a34'); p.rect(85, 28, 5, 3, GLD, ['#a86a34']); p.rect(85, 66, 5, 3, GLD, ['#a86a34']); p.outline(O); }
    else { p.flat(); p.ell(87.5, 48.5, 4, 21, '#e2f2ff'); p.ell(87, 48.5, 2, 19, WHT, ['#e2f2ff']); p.rect(85, 30, 5, 1, GLD, ['#e2f2ff', WHT]); p.rect(85, 66, 5, 1, GLD, ['#e2f2ff', WHT]); p.outline('#a8cdee'); }
    f.blit(p);
    return f;
  }
  function paperPlane() {
    const f = B(48, 28);
    f.poly([[2, 15], [46, 3], [34, 15]], '#ffffff'); f.poly([[2, 15], [34, 15], [28, 25]], '#cfdff4'); f.poly([[34, 15], [46, 3], [39, 17]], '#e6effa');
    f.cap(4, 15, 33, 15, 0.5, 0.5, '#9ab4d8'); f.rect(20, 9, 1, 1, '#ff7a66'); f.rect(24, 8, 6, 2, '#ff7a66', ['#ffffff']);
    f.outline(O); return f;
  }
  function spiderSmall(ph) {
    const f = B(48, 36), l = B(48, 36), d = ph ? 2 : 0;
    [[-1, 14, 10, 8 + d, 3, 16 + d], [-1, 16, 8, 17 - d, 2, 26 - d], [-1, 20, 10, 26 + d, 6, 33], [1, 34, 38, 8 - d, 45, 16 - d], [1, 32, 40, 17 + d, 46, 26 + d], [1, 28, 38, 26 - d, 42, 33]].forEach(q => { l.cap(24, 20, q[2], q[3], 1.3, 1.1, DRK); l.cap(q[2], q[3], q[4], q[5], 1.1, 0.9, DRK); });
    l.outline(O); f.blit(l);
    const b = B(48, 36); b.ell(24, 20, 11.5, 10.5, VIO); b.rim(VIO, 0, 1, VIOD, 2); b.ell(20, 13, 5, 2, VIOL, [VIO]);
    b.ell(19, 20, 4, 5, WHT); b.ell(29, 20, 4, 5, WHT); b.ell(18, 21, 2.2, 3, EYE); b.ell(28, 21, 2.2, 3, EYE); b.rect(17, 19, 1, 1, WHT); b.rect(27, 19, 1, 1, WHT);
    b.ell(14, 26, 2, 1.2, PNK, [VIO, VIOD]); b.ell(34, 26, 2, 1.2, PNK, [VIO, VIOD]); b.rect(21, 27, 2, 3, WHT); b.rect(25, 27, 2, 3, WHT);
    b.outline(O); f.blit(b); return f;
  }
  function carrier(ph) {
    const f = B(48, 88), s = ph ? 1 : -1;
    const st = B(48, 88); st.cap(24, 42, 24 + s, 62, 0.7, 0.7, '#fff3e0'); st.outline(O); f.blit(st);
    const bl = B(48, 88); bl.ell(24, 22, 17, 20, RED); bl.poly([[20, 41], [28, 41], [24, 46]], REDD); bl.rim(RED, 1, 1, REDD, 4); bl.ell(17, 13, 4.5, 7, REDL, [RED], 0.4); bl.rect(14, 9, 2, 3, WHT, [REDL]); bl.outline(O); f.blit(bl);
    const bt = B(48, 88), x = s;
    bt.cap(18 + x, 66, 23 + x, 60, 1.4, 1.2, DRK); bt.cap(28 + x, 66, 25 + x, 60, 1.4, 1.2, DRK);
    bt.ell(26 + x, 73, 13, 10, VIO); bt.rim(VIO, 0, 1, VIOD, 2); bt.ell(21 + x, 67, 5, 2, VIOL, [VIO]); bt.ell(30 + x, 72, 2.4, 2.4, VIOD, [VIO]); bt.ell(24 + x, 77, 2, 2, VIOD, [VIO]);
    bt.ell(13 + x, 75, 7, 7, DRK); bt.ell(11 + x, 74, 3, 3.6, WHT); bt.ell(10 + x, 75, 1.6, 2.2, EYE); bt.ell(14 + x, 79, 1.6, 1, PNK, [DRK]);
    bt.cap(22 + x, 82, 21 + x, 86, 1.2, 1, DRK); bt.cap(31 + x, 82, 32 + x, 86, 1.2, 1, DRK);
    bt.outline(O); f.blit(bt); return f;
  }
  function cloudBuf(w, h, seed) {
    const f = B(w, h), n = Math.max(3, Math.round(w / 18));
    for (let i = 0; i < n; i++) { const t = i / (n - 1), r = h * (0.26 + 0.2 * Math.sin(t * Math.PI) + ((i * 7 + seed) % 3) * 0.03); f.ell(h * 0.4 + t * (w - h * 0.8), h * 0.62 - r * 0.45, r * 1.25, r, WHT); }
    f.rect(Math.round(h * 0.3), Math.round(h * 0.55), Math.round(w - h * 0.6), Math.round(h * 0.3), WHT); f.ell(h * 0.35, h * 0.7, h * 0.3, h * 0.25, WHT); f.ell(w - h * 0.35, h * 0.7, h * 0.3, h * 0.25, WHT);
    f.rim(WHT, 0, 1, '#d6ebfa', 3); f.outline('#9cc4e8'); return f;
  }
  function hogCloud(ph) {
    const f = B(88, 76); f.blit(hog(ph), 12, -16);
    const c = cloudBuf(84, 30, 1); f.blit(c, 2, 42); return f;
  }
  // ---- bosses (128x112, facing left)
  function bossQueen(fr, mad) {
    const f = B(128, 112), w = B(128, 112);
    if (fr) { w.ell(70, 22, 22, 13, '#eaf6ff', null, -0.3); w.ell(98, 26, 19, 11, '#ffffff', null, 0.2); } else { w.ell(74, 34, 26, 7, '#eaf6ff', null, -0.1); w.ell(100, 36, 21, 6, '#ffffff', null, 0.1); }
    w.rim('#eaf6ff', 0, 1, '#b9d8f2', 2); w.outline('#7a9cc0'); f.blit(w);
    const l = B(128, 112); [[60, 0], [78, 1], [96, 0]].forEach((q, i) => { l.cap(q[0], 88, q[0] - 3 + (fr && i % 2 ? 2 : 0), 100 + q[1], 2, 1.6, STR); }); l.outline(O); f.blit(l);
    const b = B(128, 112); b.poly([[108, 60], [125, 66], [108, 74]], STR); b.ell(76, 66, 36, 26, YEL);
    [58, 78, 98].forEach(x => b.rect(x, 36, 10, 62, STR, [YEL])); b.rim(YEL, 0, 1, YELD, 5, [STR]); b.ell(70, 46, 18, 4, YELL, [YEL]);
    b.outline(O); f.blit(b);
    const h = B(128, 112); h.cap(30, 44, 22, 28, 1.4, 1.4, STR); h.ell(21, 26, 3.4, 3.4, STR); h.cap(42, 42, 44, 26, 1.4, 1.4, STR); h.ell(44, 24, 3.4, 3.4, STR);
    h.ell(34, 64, 23, 23, YEL); h.rim(YEL, 0, 1, YELD, 4); h.ell(30, 48, 10, 3, YELL, [YEL]);
    h.ell(24, 60, 8, 10, WHT); h.ell(21, 62, 4.4, 6.5, EYE); h.rect(19, 58, 2, 2, WHT); h.ell(42, 60, 5, 8, WHT, [YEL, YELD, YELL]); h.ell(40, 62, 2.8, 5, EYE);
    if (mad) { h.cap(10, 45, 32, 56, 2.8, 2.8, STR); h.cap(35, 55, 50, 45, 2.6, 2.6, STR); h.ell(21, 63, 2.4, 3.4, '#ff4040', [EYE]); h.ell(40, 63, 1.6, 2.6, '#ff4040', [EYE]); h.ell(38, 72, 6, 3.4, '#ff8a5c', [YEL, YELD]); } else { h.cap(12, 46, 30, 52, 2.2, 2.2, STR); h.cap(36, 51, 48, 47, 2, 2, STR); }
    h.ell(38, 76, 5, 3, PNK, [YEL, YELD]); h.cap(18, 76, 28, 79, 1.2, 1.2, STR); h.rect(21, 78, 3, 3, WHT);
    h.outline(O); f.blit(h);
    const c = B(128, 112); c.poly([[22, 42], [24, 28], [30, 37], [35, 25], [40, 37], [46, 28], [48, 42]], GLD); c.rim(GLD, 0, 1, GLDD, 2); c.rect(34, 37, 3, 3, RED); c.rect(26, 38, 2, 2, '#7fd6f6'); c.rect(43, 38, 2, 2, '#7fd6f6'); c.rect(25, 32, 1, 3, GLDL, [GLD]); c.outline(O); f.blit(c);
    return f;
  }
  function bossBeetle(fr) {
    const f = B(128, 112), w = B(128, 112);
    if (fr) { w.ell(72, 24, 22, 12, '#eaf6ff', null, -0.3); w.ell(98, 28, 18, 10, '#ffffff', null, 0.2); } else { w.ell(78, 34, 26, 6, '#eaf6ff'); }
    w.rim('#eaf6ff', 0, 1, '#b9d8f2', 2); w.outline('#7a9cc0'); f.blit(w);
    const l = B(128, 112); [56, 76, 96].forEach((x, i) => { const o = fr && i % 2 ? 3 : 0; l.cap(x, 86, x - 4 + o, 100, 2.4, 2, DRK); l.ell(x - 5 + o, 101, 4, 2, DRK); }); l.outline(O); f.blit(l);
    const s = B(128, 112); s.ell(78, 64, 38, 29, VIO); s.rim(VIO, 0, 1, VIOD, 5); s.rim(VIO, 1, 0, VIOD, 3);
    s.ell(64, 44, 14, 5, VIOL, [VIO], -0.4); s.ell(84, 40, 5, 2, VIOL, [VIO]);
    [[62, 62, 6], [84, 56, 7], [98, 72, 5], [74, 78, 4.5], [104, 54, 4]].forEach(q => s.ell(q[0], q[1], q[2], q[2], VIOD, [VIO]));
    s.cap(52, 40, 58, 90, 0.8, 0.8, VIOD, [VIO, VIOL]); s.outline(O); f.blit(s);
    const h = B(128, 112); h.poly([[18, 66], [4, 36], [13, 38], [30, 60]], DRK); h.ell(32, 70, 20, 20, DRK); h.rim(DRK, 0, -1, '#5a4874', 2); h.rect(8, 40, 2, 8, '#5a4874', [DRK]);
    h.ell(24, 66, 8, 10, WHT); h.ell(21, 68, 4.4, 6.5, EYE); h.rect(19, 64, 2, 2, WHT); h.cap(12, 54, 30, 58, 2.2, 2.2, O);
    h.ell(40, 80, 4.5, 2.6, PNK, [DRK]); h.rect(18, 82, 8, 2, WHT); h.rect(20, 84, 2, 2, WHT);
    h.outline(O); f.blit(h);
    const c = B(128, 112); c.poly([[26, 52], [27, 40], [33, 48], [38, 38], [43, 48], [49, 41], [50, 53]], GLD); c.rim(GLD, 0, 1, GLDD, 2); c.rect(37, 47, 3, 3, RED); c.outline(O); f.blit(c);
    return f;
  }
  function bossRobot(fr) {
    const f = B(128, 112), RB = '#8fa2d6', RBD = '#6a7ab0', RBL = '#c4d2f6', RH = '#c9d0e6', RHD = '#9aa2c0';
    const k = B(128, 112); if (fr) ring(k, 112, 70, 9, 9, 3.4, GLD); else ring(k, 112, 70, 4, 9, 2.6, GLD); k.rect(98, 68, 10, 4, GLDD); k.outline(O); f.blit(k);
    const ft = B(128, 112); ft.rect(44, 96, 16, 9, RHD); ft.rect(76, 96, 16, 9, RHD); ft.rect(44, 96, 16, 3, RH); ft.rect(76, 96, 16, 3, RH);
    ft.poly([[47, 105], [57, 105], [52, fr ? 112 : 109]], '#ffd24a'); ft.poly([[79, 105], [89, 105], [84, fr ? 109 : 112]], '#ffd24a'); ft.outline(O); f.blit(ft);
    const a = B(128, 112); a.cap(40, 68, 20, 72, 6.5, 6, RHD); a.rim(RHD, 0, -1, RH, 2); a.ell(15, 72.5, 5, 6.5, '#4a4458'); a.ell(14, 72.5, 2.4, 3.6, fr ? '#ff7a66' : '#b32b30'); a.outline(O); f.blit(a);
    const b = B(128, 112); b.rect(36, 50, 64, 46, RB); b.rect(38, 48, 60, 2, RB); b.rect(38, 96, 60, 2, RB); b.rim(RB, 1, 0, RBD, 6); b.rim(RB, 0, 1, RBD, 4); b.rim(RB, 0, -1, RBL, 2, [RBD]);
    b.rect(48, 58, 34, 22, '#2e2a40'); b.rect(50, 60, 30, 18, '#3d3858'); b.rect(52, 62, 6, 5, fr ? GLD : GLDD); b.rect(61, 62, 6, 5, fr ? '#62d070' : '#3f9a50'); b.rect(70, 62, 6, 5, fr ? '#ff7a66' : RED); b.rect(52, 71, 24, 2, '#7fd6f6'); b.rect(52, 75, 14, 2, '#7fd6f6');
    b.ell(42, 88, 2, 2, RBL); b.ell(92, 88, 2, 2, RBL); b.ell(42, 54, 2, 2, RBL);
    b.outline(O); f.blit(b);
    const h = B(128, 112); h.cap(66, 12, 66, 4, 1.4, 1.4, RHD); h.ell(66, 3.5, 3.6, 3.6, fr ? '#ff7a66' : RED);
    h.rect(40, 14, 54, 34, RH); h.rect(42, 12, 50, 2, RH); h.rect(42, 48, 50, 2, RH); h.rim(RH, 1, 0, RHD, 5); h.rim(RH, 0, 1, RHD, 3); h.rect(42, 14, 46, 2, WHT, [RH]);
    h.rect(36, 26, 5, 10, RHD); h.rect(94, 26, 5, 10, RHD);
    h.rect(46, 24, 15, 12, '#2e2a40'); h.rect(66, 24, 15, 12, '#2e2a40'); h.rect(48, 26, 11, 8, fr ? '#ff8a76' : RED); h.rect(68, 26, 11, 8, fr ? '#ff8a76' : RED); h.rect(49, 27, 3, 3, WHT); h.rect(69, 27, 3, 3, WHT);
    h.cap(44, 19, 60, 23, 1.6, 1.6, O); h.cap(82, 19, 67, 23, 1.6, 1.6, O);
    h.rect(50, 40, 28, 5, '#2e2a40'); for (let i = 0; i < 6; i++) h.rect(52 + i * 4, 41, 3, 3, WHT); h.ell(45, 40, 3, 2, PNK, [RH]); h.ell(84, 40, 3, 2, PNK, [RH, RHD]);
    h.outline(O); f.blit(h);
    return f;
  }
  function bossSpider(fr) {
    const f = B(128, 112), l = B(128, 112), d = fr ? 4 : 0;
    l.cap(64, 0, 64, 30, 0.8, 0.8, '#dfe8f6');
    [[44, 16 + d, 20, 6 + d, 8, 34 + d], [38, 50, 12, 44 - d, 2, 70 - d], [40, 64, 16, 72 + d, 8, 98], [48, 76, 32, 90 - d, 30, 108],
     [84, 16 - d, 108, 6 - d, 120, 34 - d], [90, 50, 116, 44 + d, 126, 70 + d], [88, 64, 112, 72 - d, 120, 98], [80, 76, 96, 90 + d, 98, 108]].forEach(q => { l.cap(64, 56, q[2], q[3], 3, 2.4, DRK); l.cap(q[2], q[3], q[4], q[5], 2.4, 1.6, DRK); });
    l.outline(O); f.blit(l);
    const b = B(128, 112); b.ell(64, 58, 34, 32, VIO); b.rim(VIO, 0, 1, VIOD, 6); b.ell(54, 34, 14, 5, VIOL, [VIO], -0.2);
    [[86, 44, 4], [44, 84, 3.4], [80, 86, 3]].forEach(q => b.ell(q[0], q[1], q[2], q[2], VIOD, [VIO]));
    b.ell(48, 58, 10, 12, WHT); b.ell(78, 58, 10, 12, WHT); b.ell(45, 61, 5.4, 7.5, EYE); b.ell(75, 61, 5.4, 7.5, EYE); b.rect(42, 56, 3, 3, WHT); b.rect(72, 56, 3, 3, WHT);
    b.ell(58, 42, 3, 3, WHT); b.ell(68, 42, 3, 3, WHT); b.rect(57, 42, 2, 2, EYE); b.rect(67, 42, 2, 2, EYE);
    b.cap(36, 42, 54, 48, 2.4, 2.4, O); b.cap(90, 42, 72, 48, 2.4, 2.4, O);
    b.poly([[54, 76], [60, 76], [57, 86]], WHT); b.poly([[66, 76], [72, 76], [69, 86]], WHT); b.cap(52, 75, 74, 75, 1, 1, O);
    b.ell(38, 74, 5, 3, PNK, [VIO, VIOD]); b.ell(88, 74, 5, 3, PNK, [VIO, VIOD]);
    b.outline(O); f.blit(b); return f;
  }
  function bossCrow(fr) {
    const f = B(128, 112), K = '#3d3760', KD = '#2a2444', KL = '#5a5488';
    const t = B(128, 112); [[100, 52, 126, 46], [102, 62, 127, 62], [100, 72, 124, 78]].forEach(q => t.cap(q[0], q[1], q[2], q[3], 6, 3.5, KD)); t.outline(O); f.blit(t);
    const ft = B(128, 112); ft.cap(62, 88, 60, 100, 1.8, 1.8, GLDD); ft.cap(82, 88, 82, 100, 1.8, 1.8, GLDD); ft.cap(54, 102, 66, 102, 2, 2, GLD); ft.cap(76, 102, 88, 102, 2, 2, GLD); ft.outline(O); f.blit(ft);
    const b = B(128, 112); b.ell(76, 64, 36, 27, K); b.rim(K, 0, 1, KD, 6); b.ell(64, 74, 20, 12, KL, [K, KD]); b.ell(70, 42, 16, 4, KL, [K]); b.outline(O); f.blit(b);
    const h = B(128, 112); h.poly([[28, 28], [30, 16], [36, 26], [40, 12], [44, 26], [50, 18], [50, 30]], K);
    h.ell(36, 46, 23, 21, K); h.rim(K, 0, 1, KD, 4); h.ell(30, 32, 10, 3, KL, [K]);
    h.ell(28, 42, 7.5, 9, WHT); h.ell(25, 44, 4, 6, EYE); h.rect(23, 40, 2, 2, WHT); h.cap(16, 30, 34, 36, 2.2, 2.2, O);
    h.ell(44, 56, 4.5, 2.6, PNK, [K, KD]);
    h.outline(O); f.blit(h);
    const bk = B(128, 112); bk.poly([[1, 52], [20, 43], [20, 57]], GLD); bk.poly([[5, 54], [20, 52], [20, 60]], GLDD); bk.rect(8, 49, 6, 1, GLDL, [GLD]); bk.outline(O); f.blit(bk);
    const w = B(128, 112); if (fr) w.ell(82, 40, 27, 15, KL, null, -0.45); else w.ell(84, 72, 27, 14, KL, null, 0.3);
    w.rim(KL, 0, 1, K, 4); for (let i = 0; i < 4; i++) w.cap(70 + i * 9, fr ? 36 - i * 3 : 70 + i * 2, 76 + i * 9, fr ? 46 - i * 3 : 80 + i * 2, 0.7, 0.7, K, [KL]);
    w.outline(O); f.blit(w); return f;
  }
  // ---- shots, helper, effects
  function mkShots(add, only) {
    let f = B(28, 10); f.cap(5, 5, 23, 5, 4, 4, '#3fb8e8'); f.cap(6, 5, 22, 5, 2, 2, '#bff0ff', ['#3fb8e8']); f.cap(8, 5, 20, 5, 0.8, 0.8, WHT, ['#bff0ff']); f.outline('#1f6f9c'); add('laser', f);
    f = B(20, 20); ring(f, 10, 10, 9, 9, 3.4, '#a584f0'); ring(f, 10, 10, 8, 8, 1.4, '#e2d6ff'); f.outline('#5a3ea0'); add('wave', f);
    f = B(24, 16); f.poly([[1, 8], [7, 3], [7, 13]], '#ffd24a'); f.poly([[3, 8], [8, 5], [8, 11]], '#ff7a3c'); f.ell(13, 8, 5.4, 5, FUR); f.poly([[16, 3.5], [23, 8], [16, 12.5]], FUR); f.rim(FUR, 0, 1, FURD, 2); f.ell(9, 8, 2.4, 5, '#8f5c30'); f.rect(13, 5, 3, 1, FURL, [FUR]); f.outline(O); add('rocket', f);
    f = B(18, 16); f.poly([[1, 8], [9, 1], [17, 8], [9, 15]], '#ff7a3c'); f.ell(10, 8, 5.5, 5, '#ffd24a'); f.ell(11, 8, 2.6, 2.4, WHT, ['#ffd24a']); f.outline('#c2441c'); add('flame', f);
    f = B(20, 20); f.cap(4, 4, 15, 10, 3, 2.6, '#e8a864'); f.cap(15, 10, 4, 16, 2.6, 3, '#e8a864'); f.rim('#e8a864', 0, 1, '#b97a3a', 1); f.rect(6, 4, 4, 1, '#ffd9a0', ['#e8a864']); f.outline(O); add('boomr', f);
    f = B(24, 24); ring(f, 12, 12, 11, 11, 2.2, '#bfe8ff'); f.ell(12, 12, 8.8, 8.8, '#e6f6ff'); f.ell(8, 8, 2.6, 1.8, WHT, null, -0.7); f.rect(15, 16, 2, 1, WHT); f.outline('#6aa8d8'); add('bub', f);
    f = B(22, 22); f.poly(starPts(11, 11.5, 10, 4.4, 5), GLD); f.rim(GLD, 0, 1, GLDD, 1); f.poly(starPts(11, 11.5, 4.5, 2, 5), GLDL, [GLD]); f.outline(O); add('star', f);
    f = B(18, 18); f.cap(9, 9, 12, 2, 0.7, 0.7, '#4f9a3a'); f.ell(13, 3, 3, 1.4, '#7cc24e', null, -0.4); f.ell(9, 11, 6, 6, RED); f.rim(RED, -1, 1, REDD, 2); f.rect(6, 8, 2, 2, '#ffb0a4', [RED]); f.outline(O); add('cherryb', f);
    f = B(18, 11); f.poly([[1, 5.5], [11, 1], [17, 5.5], [11, 10]], '#ff4f8a'); f.poly([[2, 5.5], [10, 3.5], [10, 7.5]], WHT); f.poly([[11, 6], [17, 5.5], [11, 10]], '#c42a64'); f.outline('#5a1030'); add('spike', f);
    f = B(16, 16); f.ell(8, 8, 6.6, 6.6, '#ff4f8a'); f.rim('#ff4f8a', 1, 1, '#c42a64', 2); f.ell(8, 8, 3.4, 3.4, WHT, ['#ff4f8a']); f.outline('#5a1030'); add('ball', f);
    f = B(18, 20); f.ell(9, 11, 7, 8, '#fff8ec'); f.ell(9, 7, 5, 5, '#fff8ec'); f.rim('#fff8ec', 1, 1, '#e2d2b8', 3); f.rect(6, 6, 2, 3, WHT); f.ell(11, 13, 1.6, 1.6, '#ff4f8a'); f.ell(6, 14, 1.3, 1.3, '#ff4f8a'); f.ell(10, 6, 1.2, 1.2, '#ff4f8a'); f.outline('#5a1030'); add('egg', f);
    if (only) return;
    for (let k = 0; k < 2; k++) { f = B(30, 20); if (k) { f.ell(12, 5, 6, 3.4, '#eaf6ff', null, -0.3); } else { f.ell(11, 7, 7, 2, '#eaf6ff'); } f.ell(9, 13, 6.5, 5, '#fff3a6'); f.ell(9, 13, 4, 3, '#ffffff', ['#fff3a6']); f.ell(17, 13, 6, 4.6, '#7cc24e'); f.rim('#7cc24e', 0, 1, '#4f9a3a', 1); f.ell(24, 12, 4.4, 4.4, DRK); f.ell(25, 11, 1.8, 2.2, WHT); f.rect(25, 11, 1, 2, EYE); f.outline(O); add('buddy' + k, f); }
    f = B(96, 76); ring(f, 48, 38, 46, 36, 3, '#bfe8ff'); ring(f, 48, 38, 46, 36, 1.2, '#eefaff'); f.cap(18, 20, 30, 11, 1.6, 1.6, WHT); f.ell(14, 27, 2, 2.6, WHT); f.cap(74, 62, 82, 54, 1.2, 1.2, '#e6f6ff'); add('bubble', f);
    f = B(2, 192); f.rect(0, 0, 2, 192, '#e2ecf8'); add('thread', f);
    // explosion frames
    const E = [[6, WHT, '#ffe680'], [11, '#ffe680', '#ffb03c'], [15, '#ffb03c', '#ff7a3c'], [17, '#fff3e0', '#e8dcd0']];
    E.forEach((q, i) => { const e = B(40, 40); if (i < 3) { e.poly(starPts(20, 20, q[0] + 4, q[0] * 0.55, 7, i * 0.5), q[2]); e.ell(20, 20, q[0] * 0.8, q[0] * 0.8, q[1]); if (i > 0) e.ell(20, 20, q[0] * 0.4, q[0] * 0.4, WHT, [q[1]]); if (i === 2) { for (let y = 0; y < 40; y++) for (let x = 0; x < 40; x++) { const d = Math.hypot(x + 0.5 - 20, y + 0.5 - 20); if (d < 7) e.d[y * 40 + x] = 0; } } }
      else { [[10, 12, 5], [28, 10, 4], [8, 28, 4], [30, 28, 5], [20, 6, 3], [20, 34, 3]].forEach(c => e.ell(c[0], c[1], c[2], c[2], q[1])); e.rim(q[1], 0, 1, q[2], 1); }
      add('boom' + i, e); });
  }
  // ---- power-up badges with pictograms (30x30)
  const CAT = { w: ['#ea5a4e', '#ff9484', '#b03a36'], p: ['#3f8fe0', '#8cc2f8', '#2b63a8'], i: ['#f2b12c', '#ffdc80', '#b87d14'], m: ['#3fae7a', '#9cf0c4', '#1f7450'] };
  const ICONS = {
    yoyo: ['w', b => { b.cap(5, 5, 15, 13, 0.8, 0.8, WHT); b.ell(18, 18, 8, 8, '#a0f0dc'); b.poly([[18, 18], [18, 9], [27, 9], [27, 18]], WHT, ['#a0f0dc']); b.poly([[18, 18], [18, 27], [9, 27], [9, 18]], WHT, ['#a0f0dc']); b.ell(18, 18, 2.6, 2.6, '#f07c5c'); }],
    vortex: ['w', b => { for (let q = 0; q < 2; q++) for (let i = 0; i < 20; i++) { const a = q * 3.14 + i * 0.2, r = 10.5 - i * 0.45; b.ell(15 + Math.cos(a) * r, 15 + Math.sin(a) * r, 1.9, 1.9, q ? WHT : '#e0c0ff'); } }],
    melon: ['w', b => { b.ell(15, 9, 11.5, 14, '#8ee070'); b.ell(15, 9, 9.4, 11.6, WHT); b.ell(15, 9, 8, 10, '#ff6a7a'); b.rect(0, 0, 30, 9, null); [[11, 12], [15, 15], [19, 12]].forEach(q => b.rect(q[0], q[1], 1, 2, EYE)); }],
    horn: ['w', b => { b.poly([[4, 13], [12, 12], [19, 6], [19, 24], [12, 18], [4, 17]], '#ffe680'); b.cap(22, 10, 23.5, 15, 1, 1, WHT); b.cap(23.5, 15, 22, 20, 1, 1, WHT); b.cap(25.5, 8, 27, 15, 1, 1, WHT); b.cap(27, 15, 25.5, 22, 1, 1, WHT); }],
    umbrella: ['p', b => { b.ell(15, 15, 11, 10, '#ff8aa8'); b.rect(0, 15, 30, 15, null); b.poly([[12, 5], [18, 5], [20, 15], [10, 15]], WHT, ['#ff8aa8']); b.cap(15, 14, 15, 23, 1, 1, WHT); b.cap(15, 24, 19, 24, 1.1, 1.1, WHT); }],
    trail: ['p', b => { b.poly([[2, 9], [20, 11], [20, 19], [2, 22], [9, 17], [4, 15.5], [9, 14]], '#ff9a3c'); b.poly([[8, 13], [20, 12], [20, 18], [8, 18]], '#ffe680'); b.ell(21, 15, 5, 5, WHT); }],
    cloud: ['p', b => { b.ell(10, 12, 5, 4.6, WHT); b.ell(16, 9.5, 6, 5.4, WHT); b.ell(21, 13, 4.6, 4, WHT); b.poly([[16, 17], [10, 23], [14, 23], [12, 28], [20, 21], [16, 21]], '#ffe14a'); }],
    jackpot: ['p', b => { b.ell(15, 17, 9, 9, '#ffd9a0'); b.ell(15, 9.5, 10.5, 4.5, WHT); b.cap(15, 4, 16, 2.6, 1.2, 1, WHT); b.rect(14, 14, 3, 8, '#e5423c'); b.rect(12, 15, 3, 2, '#e5423c'); }],
    popcorn: ['p', b => { b.poly([[7, 14], [23, 14], [21, 27], [9, 27]], WHT); b.rect(11, 14, 3, 13, '#ff6a66', [WHT]); b.rect(17, 14, 3, 13, '#ff6a66', [WHT]); [[9, 11], [15, 8], [21, 11], [12, 6], [19, 5]].forEach(q => b.ell(q[0], q[1], 3.6, 3.4, '#fff3c0')); }],
    piggy: ['p', b => { b.ell(15, 16, 9, 7.4, '#ffb0c4'); b.ell(24, 16, 2.8, 3.2, '#ff8aa8'); b.poly([[17, 10], [21, 5], [22, 11]], '#ffb0c4'); b.rect(9, 21, 3, 5, '#ffb0c4'); b.rect(18, 21, 3, 5, '#ffb0c4'); b.rect(12, 9, 6, 1, EYE); b.rect(20, 13, 2, 2, EYE); b.ell(15, 5, 3, 3, '#ffe14a'); }],
    giant: ['i', b => { b.cap(7, 17, 21, 17, 5.5, 5, WHT); b.poly([[3, 6], [8, 6], [11, 15], [4, 15]], WHT); b.ell(14, 10, 4.6, 4.6, '#ffb060'); b.rect(26, 9, 2, 16, WHT); b.rect(8, 19, 12, 3, '#ff7a66'); }],
    wand: ['i', b => { b.cap(6, 25, 17, 13, 1.7, 1.7, '#8a5cd8'); b.poly(starPts(20, 10, 8, 3.4, 5), WHT); b.ell(8, 9, 1.6, 1.6, WHT); b.ell(25, 21, 1.6, 1.6, WHT); b.ell(13, 5, 1.2, 1.2, WHT); }],
    party: ['i', b => { [[8, 10, '#ff6a7a'], [22, 10, '#5fb8ff'], [15, 7, WHT]].forEach(q => { b.cap(q[0], q[1] + 5, 15, 25, 0.5, 0.5, WHT); }); [[8, 10, '#ff6a7a'], [22, 10, '#5fb8ff'], [15, 8, WHT]].forEach(q => b.ell(q[0], q[1], 4.6, 5.6, q[2])); b.rect(12, 23, 6, 4, '#8a5a32'); }],
    chest: ['i', b => { b.ell(15, 13, 11, 7, '#b06a34'); b.rect(4, 13, 22, 12, '#8a4f2c'); b.rect(4, 13, 22, 2, WHT); b.rect(13, 11, 4, 7, WHT); b.rect(14, 14, 2, 2, EYE); b.rect(6, 8, 2, 17, WHT); b.rect(22, 8, 2, 17, WHT); }],
    nut: ['w', b => { b.ell(15, 18, 5.5, 6.5, '#ffd9a0'); b.poly([[11, 22], [19, 22], [15, 26]], '#ffd9a0'); b.ell(15, 11.5, 7, 3.4, WHT); b.cap(15, 8, 16, 5, 1, 0.8, WHT); }],
    spread: ['w', b => { [[23, 7], [24, 15], [23, 23]].forEach(q => { b.cap(8, 15, q[0], q[1], 1.3, 1.3, WHT); b.ell(q[0], q[1], 2.4, 2.4, WHT); }); b.ell(8, 15, 2.6, 2.6, '#ffe680'); }],
    laser: ['w', b => { b.cap(6, 15, 24, 15, 3, 3, '#7fe6ff'); b.cap(7, 15, 23, 15, 1.2, 1.2, WHT); }],
    wave: ['w', b => { for (let x = 5; x < 24; x++) b.cap(x, 15 + Math.sin(x * 0.7) * 5, x + 1, 15 + Math.sin((x + 1) * 0.7) * 5, 1.4, 1.4, WHT); }],
    boom: ['w', b => { b.cap(8, 8, 21, 15, 2.6, 2.2, '#ffd9a0'); b.cap(21, 15, 8, 22, 2.2, 2.6, '#ffd9a0'); }],
    fire: ['w', b => { b.poly([[15, 4], [22, 15], [20, 24], [10, 24], [8, 15]], '#ffd24a'); b.ell(15, 19, 5, 5, '#ffd24a'); b.ell(15, 20, 2.6, 3.4, WHT); }],
    double: ['w', b => { b.cap(6, 21, 20, 21, 1.4, 1.4, WHT); b.poly([[19, 17], [25, 21], [19, 25]], WHT); b.cap(6, 19, 17, 8, 1.4, 1.4, WHT); b.poly([[14, 6], [21, 5], [19, 12]], WHT); }],
    bubble: ['w', b => { ring(b, 15, 15, 9, 9, 2, WHT); b.ell(12, 12, 2, 1.4, WHT); }],
    star: ['w', b => { b.poly(starPts(15, 15.5, 10, 4.4, 5), '#ffe680'); b.poly(starPts(15, 15.5, 4.5, 2, 5), WHT); }],
    cherry: ['w', b => { b.cap(11, 18, 17, 7, 0.8, 0.8, '#a4ea78'); b.cap(20, 19, 17, 7, 0.8, 0.8, '#a4ea78'); b.ell(10.5, 20, 4.6, 4.6, WHT); b.ell(20.5, 21, 4.6, 4.6, WHT); b.ell(10.5, 20, 3, 3, '#ffb0c0'); b.ell(20.5, 21, 3, 3, '#ffb0c0'); }],
    mis: ['p', b => { b.cap(9, 21, 18, 12, 3.4, 3, WHT); b.poly([[17, 8], [24, 6], [22, 13]], '#ff7a66'); b.poly([[5, 25], [8, 19], [11, 22]], '#ffd24a'); b.ell(15, 15, 1.6, 1.6, '#3f8fe0'); }],
    opt: ['p', b => { b.ell(12, 12, 5, 3, WHT, null, -0.4); b.ell(11, 18, 5, 4, '#fff3a6'); b.ell(18, 18, 5, 4, '#a4ea78'); b.ell(23, 17, 3, 3, WHT); b.rect(23, 16, 1, 2, EYE); }],
    rate: ['p', b => { [6, 12, 18].forEach(x => { b.cap(x, 9, x + 6, 15, 1.5, 1.5, WHT); b.cap(x + 6, 15, x, 21, 1.5, 1.5, WHT); }); }],
    shield: ['p', b => { b.poly([[15, 5], [24, 8], [23, 18], [15, 25], [7, 18], [6, 8]], WHT); b.poly([[15, 8], [21, 10], [20, 17], [15, 22]], '#8cc2f8'); }],
    magnet: ['p', b => { b.cap(9, 8, 9, 18, 2.8, 2.8, '#ff7a66'); b.cap(21, 8, 21, 18, 2.8, 2.8, '#ff7a66'); b.cap(9, 20, 21, 20, 2.8, 2.8, '#ff7a66'); b.ell(15, 17, 3.2, 3.2, CAT.p[0]); b.rect(12, 5, 6, 13, CAT.p[0]); b.rect(6, 5, 6, 4, WHT); b.rect(18, 5, 6, 4, WHT); }],
    turbo: ['p', b => { b.poly([[11, 11], [17, 11], [17, 6], [26, 15], [17, 24], [17, 19], [11, 19]], WHT); b.rect(4, 11, 4, 2, WHT); b.rect(6, 15, 3, 2, WHT); b.rect(4, 19, 4, 2, WHT); }],
    rear: ['p', b => { b.poly([[20, 11], [13, 11], [13, 6], [4, 15], [13, 24], [13, 19], [20, 19]], WHT); b.ell(24, 15, 2.4, 2.4, '#ffd9a0'); }],
    orbit: ['p', b => { ring(b, 15, 15, 10, 10, 1.6, WHT); b.ell(15, 15, 3.6, 3.6, '#ffd9a0'); b.ell(24, 11, 2.8, 2.8, '#ffd9a0'); b.ell(6, 19, 2.8, 2.8, '#ffd9a0'); }],
    power: ['p', b => { b.poly([[15, 4], [24, 14], [19, 14], [19, 25], [11, 25], [11, 14], [6, 14]], WHT); b.rect(13, 17, 4, 5, '#ffe680'); }],
    big: ['p', b => { b.ell(13, 17, 8, 8, WHT); b.ell(10, 14, 2.4, 1.6, '#8cc2f8'); b.ell(24, 7, 3, 3, WHT); }],
    bomb: ['i', b => { b.ell(14, 18, 8.5, 8.5, '#3a3050'); b.ell(11, 15, 2.6, 1.8, '#8a80a8', null, -0.6); b.rect(15, 8, 5, 3, '#3a3050'); b.cap(19, 9, 23, 5, 1, 1, '#8a5a32'); b.poly(starPts(24, 5, 3.6, 1.4, 4), WHT); }],
    maxhp: ['i', b => { b.ell(10.5, 12, 5.5, 5.5, '#ff6a7a'); b.ell(19.5, 12, 5.5, 5.5, '#ff6a7a'); b.poly([[5.5, 14], [24.5, 14], [15, 25]], '#ff6a7a'); b.rect(14, 10, 3, 9, WHT); b.rect(11, 13, 9, 3, WHT); }],
    inv: ['i', b => { b.poly(starPts(15, 15.5, 11, 5, 5), WHT); b.poly(starPts(15, 15.5, 7, 3.2, 5), '#ff9ad0'); b.poly(starPts(15, 15.5, 3.6, 1.6, 5), '#7fe6ff'); }],
    slow: ['i', b => { b.ell(15, 16, 10, 10, WHT); b.ell(15, 16, 7.6, 7.6, '#e2ecff'); b.cap(15, 16, 15, 10, 1, 1, EYE); b.cap(15, 16, 19, 18, 1, 1, EYE); b.rect(13, 3, 4, 3, WHT); }],
    zap: ['i', b => { b.poly([[18, 3], [8, 17], [14, 17], [11, 27], [22, 12], [16, 12]], WHT); b.poly([[17, 7], [11, 15], [15, 15]], '#fff3a6'); }],
    rain: ['i', b => { [[9, 10], [20, 8], [14, 20], [23, 20]].forEach(q => { b.ell(q[0], q[1] + 2, 3, 3.6, '#ffd9a0'); b.ell(q[0], q[1] - 1, 3.6, 1.8, WHT); }); }],
    x2: ['i', b => { b.cap(5, 12, 11, 21, 1.4, 1.4, WHT); b.cap(11, 12, 5, 21, 1.4, 1.4, WHT); b.cap(15, 11, 18, 9, 1.5, 1.5, WHT); b.cap(18, 9, 22, 11, 1.5, 1.5, WHT); b.cap(22, 11, 15, 21, 1.5, 1.5, WHT); b.cap(15, 21, 24, 21, 1.5, 1.5, WHT); }],
    mini: ['i', b => { b.cap(11, 16, 19, 16, 3, 2.6, WHT); b.poly([[9, 10], [12, 10], [14, 15], [10, 15]], WHT); b.rect(14, 18, 5, 2, '#ffe680'); b.poly([[3, 6], [8, 6], [3, 11]], WHT); b.poly([[27, 6], [22, 6], [27, 11]], WHT); b.poly([[3, 25], [8, 25], [3, 20]], WHT); b.poly([[27, 25], [22, 25], [27, 20]], WHT); }],
    wing: ['i', b => { b.poly([[14, 16], [3, 7], [5, 15], [3, 17], [7, 21], [14, 21]], WHT); b.poly([[16, 16], [27, 7], [25, 15], [27, 17], [23, 21], [16, 21]], WHT); b.cap(8, 13, 12, 17, 0.6, 0.6, '#ffdc80'); b.cap(22, 13, 18, 17, 0.6, 0.6, '#ffdc80'); }]
  };
  function capsule(k) { return badge(CAT[ICONS[k][0]], ICONS[k][1], ICONS[k][0]); }

  // =====================================================================================
  // premium expansion: pilots, 10 new enemies, extra shots/effects, 20 new capsules, UI icons
  // =====================================================================================
  const TEAL = '#4fc8c0', TEALD = '#2e9490', TEALL = '#a6f0e6', BLU = '#3f86e8', BLUD = '#2a5aa8', ORG = '#ff9a3c';
  const EP = '#ff4f8a', EPD = '#c42a64', EPO = '#5a1030';          // enemy bullet family
  // cute eye looking left: dark ellipse + highlights
  function eyeL(b, x, y, rx, ry, m) { b.ell(x, y, rx, ry, EYE, m); b.rect(Math.floor(x - rx * 0.5), Math.floor(y - ry * 0.6), rx >= 2.5 ? 2 : 1, rx >= 2.5 ? 2 : 1, WHT, [EYE]); if (rx >= 2.5) b.rect(Math.round(x + rx * 0.1), Math.round(y + ry * 0.35), 1, 1, WHT, [EYE]); }

  // ---------- pilots (heads live in the squirrel's 64x64 space: head centre 42,24, facing right) ----------
  const PIL = [null,
    { c: '#b9bccd', d: '#8c8fa8', l: '#e1e3ee', m: '#ffffff', md: '#dddbea' },    // Mimi the mouse
    { c: '#b06e40', d: '#84492a', l: '#d39562', m: '#f8dfb2', md: '#e2bf8a' },    // Bruno the bear
    { c: '#ffd84a', d: '#e8a51c', l: '#fff3a8', m: '#fff3a8', md: '#ffd84a' },    // Pips the chick
    { c: '#fff0d2', d: '#e6cba0', l: '#ffffff', m: '#ffffff', md: '#eadbc6' },   // Kiki the cat
    { c: '#f0883a', d: '#c2602a', l: '#ffb870', m: '#fff4e2', md: '#eed4b4' },    // Rudi the fox
    { c: '#e6e0f0', d: '#b8aecc', l: '#ffffff', m: '#ffffff', md: '#dcd4ea' },    // Hoppel the rabbit
    { c: '#98a0b8', d: '#6c7490', l: '#c4cade', m: '#f2f4fa', md: '#ced4e4' },    // Ringo the raccoon
    { c: '#b07c54', d: '#7c5038', l: '#d8a878', m: '#fff0d4', md: '#e4c89c' },    // Luna the owl
    { c: '#40508a', d: '#2a3462', l: '#6c80bc', m: '#fbfcff', md: '#d4dcf0' },    // Frosti the penguin
    { c: '#f8f6fc', d: '#ccc4dc', l: '#ffffff', m: '#ffffff', md: '#e0d8ec' },    // Bao the panda
    { c: '#6cc45c', d: '#40904a', l: '#a8e884', m: '#f2f6c4', md: '#ccd890' }];   // Quax the frog
  const KOR = '#f2a24e', KORD = '#cf7c30';
  function goggles() {
    const g = B(); g.cap(29, 16, 56, 13, 1.3, 1.3, BAGD);
    g.ell(40.5, 13.5, 4.6, 3.8, BAG); g.ell(51, 12.2, 4, 3.5, BAG); g.rim(BAG, 0, 1, BAGD, 1);
    g.ell(40.5, 13.5, 3, 2.3, '#bfe8ff'); g.ell(51, 12.2, 2.5, 2, '#bfe8ff'); g.rect(39, 12, 2, 1, WHT, ['#bfe8ff']); g.rect(50, 11, 2, 1, WHT, ['#bfe8ff']);
    g.outline(O); return g;
  }
  function scarfTails(fl) {
    const n = B(); n.cap(33, 35, 25, 31 - fl * 3, 2, 1.2, RED); n.cap(33, 36, 23, 35 + fl * 2, 2, 1.3, RED); n.ell(33, 35.5, 2.4, 2.4, REDD);
    n.rim(RED, 0, -1, REDL, 1, [REDD]); n.outline(O); return n;
  }
  // closed eyes: ex 1 = blink, ex 2 = happy arcs
  // 3 = hurt (> <), 4 = scared / surprised, 5 = concentrating, 6 = worn out, 7 = thrilled (star eyes)
  function shutEyes(h, y, ex) {
    if (ex > 7) ex = 0; const E2 = [[42.6, 3.6, 1], [52.2, 2.7, 0.85]];
    if (ex === 3) { E2.forEach((q, i) => { const d = i ? -1 : 1, w = q[1] * 0.8; h.cap(q[0] - w * d, y - 3.4, q[0] + w * d, y, 1, 1, EYE); h.cap(q[0] + w * d, y, q[0] - w * d, y + 3.4, 1, 1, EYE); }); h.ell(54, y + 10, 2.8, 2, '#8a2438', '*'); return; }
    if (ex === 4) { E2.forEach(q => { h.ell(q[0], y - 1, q[1] + 1.4, 6.4, WHT); h.ell(q[0] + 0.6, y - 0.6, q[1] * 0.5, 2.6, EYE); h.cap(q[0] - q[1], y - 9.6, q[0] + q[1] * 0.6, y - 10.6, 0.8, 0.8, FURD, '*'); }); h.ell(54, y + 9.6, 2.4, 3, '#8a2438', '*'); return; }
    if (ex === 5) { E2.forEach((q, i) => { h.ell(q[0], y + 0.4, q[1], 3.8, EYE); h.rect(q[0] - 1, y - 2, 2, 2, WHT); h.cap(q[0] - q[1] - 0.6, i ? y - 4 : y - 6, q[0] + q[1], i ? y - 5.6 : y - 3.4, 1.2, 1.2, '#7a3a1c', '*'); }); return; }
    if (ex === 6) { E2.forEach(q => { h.ell(q[0], y + 0.6, q[1], 4, EYE); h.rect(q[0] - q[1] - 1, y - 5, q[1] * 2 + 2, 4, FUR, '*'); h.cap(q[0] - q[1], y - 1, q[0] + q[1], y - 0.4, 0.8, 0.8, '#7a3a1c'); h.rect(q[0], y + 1, 1, 1, WHT); }); h.rect(33, y - 9, 9, 4, '#fff0d8', '*'); h.rect(36, y - 11, 3, 8, '#fff0d8', '*'); h.ell(31, y - 1, 1.6, 2.6, '#8fd6ff', '*'); return; }
    if (ex === 7) { E2.forEach(q => { h.cap(q[0] - q[1], y + 1, q[0], y - 3.4, 1.1, 1.1, EYE); h.cap(q[0], y - 3.4, q[0] + q[1], y + 1, 1.1, 1.1, EYE); }); h.ell(53, y + 9.4, 4.4, 3.6, '#8a2438', '*'); h.ell(53, y + 11, 2.6, 1.4, '#ff7a86', ['#8a2438']); h.rect(51, y + 6, 4, 2, WHT, ['#8a2438']); return; }
    const u = ex === 2 ? -2.6 : 1.6; [[42, 2.6], [53, 1.8]].forEach(q => { h.cap(q[0] - q[1], y, q[0], y + u, 0.9, 0.9, EYE); h.cap(q[0], y + u, q[0] + q[1], y, 0.9, 0.9, EYE); });
  }
  function pilotHead(k, fl, ex) {
    if (!k) {                                      // Flitz: big cream cheeks, open smile, buck tooth
      const f = B(), h = B(); f.blit(scarfTails(fl || 0));
      const n = B(); n.cap(33, 36, 52, 36, 2.6, 2.6, RED); n.outline(O); f.blit(n);
      const er = B(); (ex === 5 || ex === 8 ? [[32, 15, 22.5, 9.5], [48, 12, 43.5, 4.5]] : ex === 6 || ex === 3 ? [[32, 16, 23, 14], [51, 13, 58, 8]] : [[33, 15, 29.5, 6.5], [49.5, 13, 52.5, 5]]).forEach(e => { er.cap(e[0], e[1], e[2], e[3], 5.6, 3.6, FUR); er.cap(e[0], e[1] - 1, e[2] + 0.4, e[3] + 1, 2.8, 1.8, PNK, [FUR]); }); er.outline(O); f.blit(er);
      h.poly([[37, 13], [36, 4.5], [40.5, 8.5], [43.5, 2.5], [45, 8.5], [49, 6.5], [47, 13]], FUR);       // tuft
      h.ell(42.5, 22, 14, 11.5, FUR); h.ell(41, 27.5, 14.5, 8.5, FUR); h.poly([[29, 23], [24, 29], [29, 29], [27.5, 34], [36, 34]], FUR);
      h.ell(42, 30, 10, 5.4, CRM); h.ell(51.5, 28.5, 7.6, 6, CRM);                                        // cheek + snout
      h.ell(42.5, 21.5, 5.4, 6.6, CRM, [FUR]); h.ell(52, 21, 4, 6, CRM, [FUR]);
      if (ex && ex < 8) shutEyes(h, 23, ex); else {
      h.ell(43.2, 21.6, 3.6, 5.2, EYE); h.ell(52.4, 21.1, 2.6, 4.8, EYE);                                 // big shiny eyes
      h.rect(42, 18, 3, 3, WHT); h.rect(41, 23, 1, 2, '#8a5648'); h.rect(44, 24, 2, 1, WHT); h.rect(52, 18, 2, 2, WHT); h.rect(53, 23, 1, 1, WHT); }
      h.cap(39, 14.8, 43, 13.8, 0.7, 0.7, FURD, [FUR]); h.cap(51, 13.4, 53.6, 14, 0.7, 0.7, FURD, [FUR]);
      h.ell(39.5, 29.6, 3, 1.8, PNK, [CRM]); h.ell(58, 25.2, 2.7, 2, NOSE); h.rect(57, 24, 1, 1, '#d09a8c');
      h.ell(52.5, 31.6, 3.4, 2.4, '#8a2438'); h.rect(48, 29, 10, 1, CRM, '*'); h.ell(52, 33, 2, 1, '#ff7a86', ['#8a2438']); h.rect(49, 30, 8, 1, O); h.rect(48, 29, 1, 1, O); h.rect(53, 31, 3, 2, WHT, ['#8a2438']);
      h.outline(O); f.blit(h); f.blit(goggles(), 0, -4); return crop(f, (x, y) => y < 39);
    }
    const q = PIL[k], C = q.c, D = q.d, L = q.l, M = q.m, f = B(), h = B();
    f.blit(scarfTails(fl || 0));
    const n = B(); n.cap(33, 36, 52, 36, 2.6, 2.6, RED); n.rim(RED, 0, -1, REDL, 1); n.outline(O); f.blit(n);
    if (k === 1) {        // mouse: huge round ears
      h.ell(30, 10, 8.5, 8.5, C); h.ell(53, 8.5, 7.5, 7.5, C); h.ell(30.5, 10.5, 5.6, 5.6, PNK, [C]); h.ell(53, 9, 4.8, 4.8, PNK, [C]);
      h.ell(42, 24, 14.5, 12.5, C); h.ell(29.5, 29, 3, 3.2, C); h.rim(C, -1, 1, D, 2, [PNK]); h.ell(40, 17, 6, 2.2, L, [C]);
      h.ell(47, 31, 10.5, 6, M, [C, D]); h.ell(53, 29, 5.5, 4.2, M, [C, D, L]);
    } else if (k === 2) { // bear: small round ears, big snout
      h.ell(31, 11, 6, 6, C); h.ell(52, 9.5, 6, 6, C); h.ell(31.5, 11.5, 3.3, 3.3, M, [C]); h.ell(52, 10, 3.3, 3.3, M, [C]);
      h.ell(42, 24, 15, 13, C); h.rim(C, -1, 1, D, 2, [M]); h.ell(40, 16, 6, 2.2, L, [C]);
      h.ell(41, 23.5, 4.6, 5.4, L, [C]); h.ell(50.5, 23.5, 3.8, 5.2, L, [C]);
      h.ell(51.5, 30, 7.5, 6, M); h.rim(M, 0, 1, q.md, 1, [C, D, L]);
    } else if (k === 3) { // chick: head tuft, no ears
      h.cap(41, 13, 36, 5, 2.2, 1.2, C); h.cap(43, 12, 43, 3, 2.2, 1.2, C); h.cap(45, 13, 50, 6, 2.2, 1.2, C);
      h.ell(42, 24, 14.5, 13, C); h.rim(C, -1, 1, D, 2); h.ell(39, 17, 6, 2.4, L, [C]);
      h.ell(41, 23.5, 4.6, 5.4, L, [C]); h.ell(50.5, 23.5, 3.8, 5.2, L, [C]);
    } else if (k === 5) { // fox: big pointed ears with dark tips, white cheeks
      h.poly([[28, 20], [27, 1], [41, 12]], C); h.poly([[44, 12], [56, 0], [57, 18]], C); h.poly([[27.5, 8], [27, 1], [33, 6]], '#4a2c3a'); h.poly([[51, 5], [56, 0], [56.5, 8]], '#4a2c3a'); h.poly([[31, 15], [30.5, 8], [36, 12]], PNK); h.poly([[50, 11], [54, 6], [54.6, 13]], PNK);
      h.ell(42, 24, 14.5, 12.5, C); h.poly([[28, 24], [23, 31], [30, 31], [29, 35], [38, 35]], C); h.rim(C, -1, 1, D, 2, [PNK]); h.ell(40, 16, 6, 2.2, L, [C]);
      h.ell(39, 31, 9, 5, M, [C, D]); h.ell(52, 29.6, 7.6, 5, M);
    } else if (k === 6) { // rabbit: ears stream back in the wind
      h.cap(35, 14, 21, 4, 4.4, 3.2, C); h.cap(38, 12, 30, 1, 4.4, 3.2, C); h.cap(34, 13, 23, 5.4, 2, 1.4, PNK, [C]); h.cap(37, 11, 31, 3, 2, 1.4, PNK, [C]);
      h.ell(42, 24, 14.5, 12.5, C); h.ell(29.5, 29, 3.4, 3.4, C); h.rim(C, -1, 1, D, 2, [PNK]); h.ell(40, 17, 6, 2.2, L, [C]); h.ell(48, 31, 10, 5.4, M, [C, D]);
    } else if (k === 7) { // raccoon: bandit mask
      h.ell(31, 11, 5.6, 6.4, C); h.ell(52, 9.5, 5.4, 6, C); h.ell(31.5, 11.5, 3, 3.8, '#4a4a64', [C]); h.ell(52, 10, 2.8, 3.4, '#4a4a64', [C]);
      h.ell(42, 24, 14.5, 12.5, C); h.ell(29, 29, 3.4, 3.4, C); h.rim(C, -1, 1, D, 2); h.ell(40, 15.5, 6, 2, L, [C]); h.ell(47, 31, 10.5, 5.4, M, [C, D]); h.ell(53, 29, 5, 4, M, [C, D, L]);
      h.cap(33, 25, 45, 22.5, 6.2, 6, '#4a4a64', [C, D, L]); h.cap(48, 22.5, 55, 23, 5.4, 4.4, '#4a4a64', [C, D, L]); h.cap(35, 16.6, 45, 14.6, 1.6, 1.2, M, '*'); h.ell(42.5, 22.8, 4.8, 6, '#f2f4fa', '*'); h.ell(51.8, 22.6, 3.8, 5.6, '#f2f4fa', '*');
    } else if (k === 8) { // owl: tufts and two big discs
      h.poly([[29, 18], [26, 3], [39, 12]], C); h.poly([[46, 12], [57, 2], [57, 17]], C); h.ell(42, 24, 14.5, 13, C); h.rim(C, -1, 1, D, 2); h.ell(38, 33, 9, 3, L, [C]);
      h.ell(41.5, 23, 8.2, 8.6, M, [C, D, L]); h.ell(52.4, 22.8, 6, 8, M); h.ell(41.5, 23, 6, 6.6, '#ffd868', [M]); h.ell(52.2, 22.8, 4.4, 6.2, '#ffd868', [M]);
    } else if (k === 9) { // penguin: white heart face
      h.ell(42, 23.5, 14.5, 13, C); h.rim(C, -1, 1, D, 2); h.ell(38, 14, 6, 2, L, [C]); h.ell(42, 24.6, 7, 8, M, [C, D, L]); h.ell(51.6, 24, 5.6, 7.6, M, [C, D, L]); h.ell(46, 31, 9.6, 4.4, M, [C, D]);
    } else if (k === 10) { // panda
      const K2 = '#3c3450'; h.ell(30.5, 11, 6.6, 6.6, K2); h.ell(53, 9.5, 6.2, 6.2, K2); h.ell(42, 24, 15, 13, C); h.rim(C, -1, 1, D, 2, [K2]); h.ell(41.8, 23.6, 6, 7, K2, [C, D, L], 0.4); h.ell(52, 23.4, 4.6, 6.4, K2, [C, D, L], -0.3); h.ell(42.5, 22.8, 4.4, 5.6, M, [K2]); h.ell(51.8, 22.6, 3.3, 5.1, M, [K2]);
    } else if (k === 11) { // frog: eyes on top, wide smile
      h.ell(40, 15, 8, 8, C); h.ell(52.4, 14, 6.6, 7.4, C); h.ell(42, 26, 15, 10.5, C); h.rim(C, -1, 1, D, 2); h.ell(46, 32, 11, 4, M, [C, D]); h.ell(33, 21, 4, 1.8, L, [C]); h.ell(41.6, 21, 6, 8, M, [C, D, L]); h.ell(52, 20.6, 4.6, 7.6, M, [C, D, L]);
    } else {              // cat: pointed ears, orange patches
      h.poly([[28, 19], [29, 2], [41, 12]], C); h.poly([[45, 12], [55, 1], [57, 18]], KOR);
      h.poly([[31, 13], [31, 6], [36, 11]], PNK); h.poly([[50, 11], [54, 5], [55, 12]], PNK);
      h.ell(42, 24, 14.5, 12.5, C); h.ell(29.5, 29, 3, 3.2, C);
      h.ell(51, 15, 7, 5.5, KOR, [C]); h.ell(30, 24, 5, 8, KOR, [C]);
      h.rim(C, -1, 1, D, 2, [PNK, KOR]); h.rim(KOR, -1, 1, KORD, 2, [PNK, C, D]);
      h.ell(48, 31, 9, 5, M, [C, D]); h.ell(53, 29.5, 4.5, 3.6, M, [C, D, KOR]);
    }
    // face (same proportions as Flitz)
    if (ex && ex < 8) shutEyes(h, 23.5, ex); else {
    h.ell(42.5, 22.8, 3.6, 5, EYE); h.ell(51.8, 22.6, 2.6, 4.6, EYE);
    h.rect(41, 19, 3, 3, WHT); h.rect(43, 25, 2, 1, WHT); h.rect(40, 24, 1, 2, '#8a5648'); h.rect(51, 19, 2, 2, WHT); h.rect(52, 24, 1, 1, WHT); }
    h.ell(40, 30, 2.8, 1.7, k === 3 ? '#ffa070' : PNK, '*');
    if (k === 1) { h.ell(56.5, 27.5, 1.9, 1.5, '#f0708c'); h.rect(52, 31, 1, 1, NOSE); h.rect(53, 32, 2, 1, NOSE); h.rect(55, 31, 1, 1, NOSE); h.rect(53, 33, 2, 2, WHT); }
    if (k === 2) { h.ell(55, 27, 2.8, 2.1, NOSE); h.rect(54, 26, 1, 1, '#a8645c'); h.rect(54, 30, 1, 2, NOSE); h.rect(51, 32, 3, 1, NOSE); h.rect(55, 32, 2, 1, NOSE); }
    if (k === 4) { h.ell(55.5, 27.5, 1.7, 1.2, '#f0708c'); h.rect(55, 29, 1, 1, NOSE); h.rect(52, 30, 1, 1, NOSE); h.rect(53, 31, 2, 1, NOSE); h.rect(56, 30, 1, 1, NOSE); }
    if (k === 5) { h.ell(58, 26.4, 2.4, 1.9, NOSE); h.rect(57, 25, 1, 1, '#a8645c'); h.rect(54, 30, 1, 1, NOSE); h.rect(51, 31, 3, 1, NOSE); h.rect(55, 31, 2, 1, NOSE); }
    if (k === 6) { h.ell(56, 27.6, 1.8, 1.4, '#f0708c'); h.rect(55, 29, 1, 2, NOSE); h.rect(52, 31, 6, 1, NOSE); h.rect(53, 32, 2, 3, WHT); h.rect(55, 32, 2, 3, WHT); }
    if (k === 7) { h.ell(57, 27.4, 2.2, 1.8, NOSE); h.rect(54, 30, 1, 1, NOSE); h.rect(51, 31, 3, 1, NOSE); h.rect(55, 31, 2, 1, NOSE); }
    if (k === 10) { h.ell(55, 28, 2.4, 1.7, NOSE); h.rect(54, 30, 1, 2, NOSE); h.rect(51, 32, 3, 1, NOSE); h.rect(55, 32, 2, 1, NOSE); }
    if (k === 11) { h.cap(33, 30, 44, 33, 0.8, 0.8, D); h.cap(44, 33, 57, 29.6, 0.8, 0.8, D); h.rect(54, 26, 1, 1, D); h.rect(57, 26, 1, 1, D); }
    h.outline(O);
    if (k === 8 || k === 9) { const bk = B(); bk.poly([[53, 25], [k === 9 ? 63 : 59.5, k === 9 ? 28.6 : 29], [53, 32]], ORG); bk.poly([[53.5, 29.5], [k === 9 ? 63 : 59.5, 29], [53.5, 32]], '#e0701c'); bk.outline(O); h.blit(bk); }
    if (k === 3) { const bk = B(); bk.poly([[53.5, 25.5], [61, 28.5], [53.5, 32]], ORG); bk.poly([[54, 29.5], [61, 28.5], [54, 32]], '#e0701c'); bk.rect(55, 27, 2, 1, '#ffd08a', [ORG]); bk.outline(O); h.blit(bk); }
    if (k === 1 || k === 4 || k === 5 || k === 7) { h.cap(56, 31, 62, 30, 0.5, 0.5, O); h.cap(56, 32.5, 62, 34, 0.5, 0.5, O); }
    f.blit(h); f.blit(goggles(), 0, -3);
    return crop(f, (x, y) => y < 39);
  }
  // hats: painted in head coordinates, the skull reaches up to about y 11 between x 30 and 55
  const HATS = {
    1: b => [[q => { q.poly([[33, 14], [42, 0], [51, 12]], '#ff7ab0'); q.ell(39, 9, 1.4, 1.4, '#ffe27a', '*'); q.ell(44, 6, 1.4, 1.4, '#8ce0ff', '*'); q.ell(45, 11, 1.4, 1.4, '#ffe27a', '*'); }], [q => q.ell(42, 1.6, 2.6, 2.2, '#ffe27a')]],
    2: b => [[q => { q.poly([[31, 14], [36, 3], [47, 1], [55, 12]], '#e5423c'); q.cap(37, 5, 25, 10, 3.6, 2.4, '#e5423c'); }], [q => q.ell(23.5, 12, 3.4, 3.4, '#ffffff')], [q => q.cap(31, 14, 55, 12, 2.8, 2.8, '#ffffff')]],
    3: b => [[q => { q.rect(34, 0, 17, 12, '#443a60'); q.rect(34, 8, 17, 3, '#e5423c', '*'); q.rect(36, 1, 2, 6, '#7a6e9c', '*'); }], [q => q.cap(28, 13, 58, 11, 2, 2, '#443a60')]],
    4: b => [[q => { q.poly([[32, 14], [30, 3], [37, 8], [42, 0], [47, 7], [54, 2], [54, 12]], '#ffd23e'); q.ell(42, 10, 1.8, 1.8, '#e5423c', '*'); q.ell(35.5, 11, 1.3, 1.3, '#5ab8f0', '*'); q.ell(49, 9.6, 1.3, 1.3, '#5ab8f0', '*'); }]],
    5: b => [[q => { q.ell(42, 6, 15, 6, '#fbfcff'); }], [q => { q.cap(31, 12, 54, 10, 3, 3, '#34447c'); q.ell(43, 9.6, 2, 2, '#ffd23e', '*'); }], [q => q.cap(49, 13, 59, 13, 1.8, 1.4, '#2a2c48')]],
    6: b => [[q => { q.poly([[33, 12], [38, 4], [32, 1], [46, 0], [52, 10]], '#7a54cc'); q.ell(42, 7, 1.6, 1.6, '#ffe27a', '*'); q.ell(46, 4, 1, 1, '#ffe27a', '*'); }], [q => { q.cap(27, 14, 59, 11, 2.2, 2.2, '#7a54cc'); q.cap(33, 12, 52, 10.4, 1, 1, '#ffd23e', '*'); }]],
    7: b => [[q => { for (let i = 0; i < 7; i++) q.ell(30.5 + i * 4, 13.6 - Math.sin(i / 6 * 3.14) * 5, 2.8, 2, '#5cb068'); }], [q => { for (let i = 0; i < 6; i++) { const x = 32 + i * 4.2, y = 12.4 - Math.sin((i + 0.4) / 6 * 3.14) * 5.4; q.ell(x, y, 2.6, 2.6, ['#ff8ab4', '#ffffff', '#ffe27a'][i % 3]); q.ell(x, y, 1, 1, '#ff9c3c', '*'); } }]],
    8: b => [[q => { q.ell(35, 6, 6, 5, '#ffffff'); q.ell(43, 4, 7, 4.6, '#ffffff'); q.ell(50, 6, 5.6, 5, '#ffffff'); }], [q => q.cap(33, 12, 53, 10.4, 2.8, 2.8, '#f0f2fa')]],
    9: b => [[q => { q.poly([[25, 14], [30, 4], [42, 0], [54, 2], [60, 12], [42, 11]], '#3a3450'); q.ell(42, 6, 3, 2.6, '#ffffff', '*'); q.rect(40, 8, 4, 2, '#ffffff', '*'); q.rect(40, 5, 2, 2, '#2b1a20', '*'); q.rect(43, 5, 2, 2, '#2b1a20', '*'); q.cap(26, 14, 42, 10.6, 0.9, 0.9, '#ffd23e', '*'); q.cap(42, 10.6, 59, 12, 0.9, 0.9, '#ffd23e', '*'); }]],
    10: b => [[q => { q.ell(42, 12, 12.6, 8, '#e5423c'); q.ell(42, 12, 7, 8, '#ffd23e', '*'); q.ell(42, 12, 2.6, 8, '#3f86e8', '*'); for (let y = 14; y < 26; y++) for (let x = 0; x < 64; x++) q.d[y * 64 + x] = 0; }], [q => { q.cap(33, 2, 51, 2, 1.8, 1.8, '#5cd0b0'); q.rect(41, 2, 2, 4, '#8890b0'); }]],
    11: b => [[q => { for (let a = 0; a < 20; a++) { const t = Math.PI * (1.02 + a / 20 * 0.86), v = t + 0.16; q.cap(42 + Math.cos(t) * 14, 20 + Math.sin(t) * 15, 42 + Math.cos(v) * 14, 20 + Math.sin(v) * 15, 1.6, 1.6, '#5a5478'); } }], [q => { q.ell(29.6, 22, 4, 5.4, '#ff6a9c'); q.ell(29, 22, 2, 3, '#ffc0d8', '*'); }]],
    12: b => [[q => { q.ell(42, 12, 16, 10.6, '#e5423c'); [[35, 8, 2.6], [45, 5, 2.4], [52, 10, 2.2], [29, 12, 1.6]].forEach(d => q.ell(d[0], d[1], d[2], d[2] * 0.8, '#fff6e6', '*')); for (let y = 14; y < 26; y++) for (let x = 0; x < 64; x++) q.d[y * 64 + x] = 0; }], [q => q.cap(29, 14, 56, 13, 1.6, 1.6, '#f8e0c0')]],
    14: b => [[q => { q.ell(42, 12, 18, 3.4, '#f0c458'); q.ell(42, 8, 10, 7, '#f0c458'); q.rect(32, 9, 20, 2, '#e5504c', '*'); q.cap(37, 4, 46, 3, 0.8, 0.8, '#fff0a8', '*'); for (let y = 16; y < 26; y++) for (let x = 0; x < 64; x++) q.d[y * 64 + x] = 0; }]],
    15: b => [[q => { for (let a = 0; a < 20; a++) { const t = Math.PI * (1.08 + a / 20 * 0.84), v = t + 0.16; q.cap(42 + Math.cos(t) * 14, 22 + Math.sin(t) * 13, 42 + Math.cos(v) * 14, 22 + Math.sin(v) * 13, 1.4, 1.4, '#3c3458'); } }], [q => { q.poly([[29, 14], [29, 0], [40, 9]], '#5a5078'); q.poly([[45, 8], [56, 0], [56, 13]], '#5a5078'); q.poly([[31, 11], [31, 4], [36, 9]], '#ff9cb8', '*'); q.poly([[49, 8], [54, 4], [54, 11]], '#ff9cb8', '*'); }]],
    13: b => [[q => { q.flat(); q.poly([[30, 14], [42, 0], [56, 12]], '#ffffff'); q.poly([[42, 0], [56, 12], [43, 13]], '#b8d4f8'); q.poly([[26, 15], [30, 9], [57, 7], [59, 13]], '#e4eefc'); }]]
  };
  const headOf = (k, fl, ex, hat) => { const f = pilotHead(k, fl, ex); if (hat && HATS[hat]) { if (k !== 3) for (let y = 0; y < 11; y++) for (let x = hat === 7 || hat === 11 ? 99 : 34; x < 51; x++) if (f.d[y * 64 + x]) f.d[y * 64 + x] = 0; HATS[hat]().forEach(q => { const b = B(); q[0](b); b.outline(O); f.blit(b); }); } return f; };
  function portrait(k) {
    const f = B();
    if (!k) {
      const q = B(); tail(q, [[22, 62, 6], [12, 54, 8.5], [10, 42, 9], [12, 31, 7.6], [8, 24, 5], [3, 24, 3]]); q.outline(O); f.blit(q);
      const bd = B(); bd.ell(33, 62, 13, 14, FUR); bd.ell(37, 63, 8.5, 12, CRM, [FUR]); bd.cap(22, 62, 42, 50, 1.3, 1.3, BAGD, [FUR, CRM]); bd.outline(O); f.blit(bd);
    }
    const q = PIL[k] || { c: FUR, d: FURD, m: CRM, l: FURL }, bd = B(); if (k) { bd.ell(31, 62, 16, 13, q.c); bd.rim(q.c, -1, 0, q.d, 2); bd.ell(36, 64, 9, 10, k === 3 ? q.l : q.m, [q.c]);
    if (k === 4) bd.ell(20, 58, 5, 7, KOR, [q.c, q.d]);
    bd.outline(O); f.blit(bd); }
    const n = B(); n.cap(21, 47, 16, 43, 2, 1.2, RED); n.cap(21, 48, 15, 52, 2, 1.2, RED); n.ell(21.5, 47.5, 2.4, 2.4, REDD);
    n.cap(24, 47.5, 43, 47.5, 2.6, 2.6, RED); n.poly([[27, 48], [45, 48], [38, 58]], RED);
    n.rim(RED, 0, -1, REDL, 1, [REDD]); n.rim(RED, -1, 1, REDD, 1, [REDL]); n.rect(35, 51, 1, 1, REDL); n.rect(38, 52, 1, 1, REDL); n.rect(36, 54, 1, 1, REDL);
    n.outline(O); f.blit(n);
    const src = pilotHead(k, 0), hi = B();   // head only: drop the cockpit scarf pieces
    for (let y = 0; y < 34; y++) for (let x = 0; x < 64; x++) { const v = src.d[y * 64 + x]; if (v && !(y > 27 && x < 29)) { const j = y * 64 + x; hi.d[j] = v; hi.t[j] = src.t[j]; hi.fl[j] = src.fl[j]; } }
    for (let y = 34; y < 39; y++) for (let x = 29; x < 64; x++) { const v = src.d[y * 64 + x]; if (v && v !== id(RED) && v !== id(REDL) && v !== id(REDD)) { const j = y * 64 + x; hi.d[j] = v; hi.t[j] = src.t[j]; hi.fl[j] = src.fl[j]; } }
    f.blit(hi, -9, 9);
    return f;
  }

  // ---------- 10 new enemies, all facing LEFT ----------
  const MO = '#d99a6c', MOD = '#a8683f', MOL = '#f6cfa2', FUZ = '#fff1d8', FUZD = '#e4c79c';
  function moth(fr) {   // 48x40, body centre 20,24
    const f = B(48, 40), w = B(48, 40);
    if (!fr) { w.ell(31, 12, 13, 9.5, MO, null, -0.45); w.ell(37, 27, 8, 6.5, MO, null, 0.5); }
    else { w.ell(33, 27, 13, 7, MO, null, 0.3); w.ell(30, 33, 9, 4.5, MO, null, 0.15); }
    w.rim(MO, 0, 1, MOD, 2); w.rim(MO, 0, -1, MOL, 1, [MOD]);
    const sx = fr ? 36 : 33, sy = fr ? 27 : 11;
    w.ell(sx, sy, 4.4, 3.8, FUZ, [MO, MOL, MOD]); w.ell(sx, sy, 2.2, 2, '#6b3a34', [FUZ]); w.rect(Math.round(sx - 1), Math.round(sy - 1), 1, 1, WHT);
    w.ell(fr ? 26 : 39, fr ? 24 : 15, 1.5, 1.5, MOD, [MO, MOL]); w.ell(fr ? 42 : 24, fr ? 30 : 8, 1.4, 1.4, MOD, [MO, MOL]);
    w.outline(O); f.blit(w);
    const b = B(48, 40); b.cap(22, 26, 33, 28, 6, 3.5, FUZ); b.rect(26, 20, 2, 12, FUZD, [FUZ]); b.rect(30, 22, 2, 10, FUZD, [FUZ]);
    b.cap(13, 16, 7, 7, 1, 0.8, MOD); b.ell(6.5, 6.5, 2.2, 2.2, MOL); b.cap(18, 15, 17, 5, 1, 0.8, MOD); b.ell(17, 4.5, 2.2, 2.2, MOL);
    b.ell(15, 23, 9.5, 9, FUZ); b.rim(FUZ, 0, 1, FUZD, 2); b.rim(FUZ, 1, 0, FUZD, 1);
    eyeL(b, 9.5, 23, 2.2, 3.5); eyeL(b, 17, 23, 3, 4);
    b.ell(21, 28.5, 2.2, 1.3, PNK, [FUZ, FUZD]); b.rect(11, 28, 1, 1, NOSE); b.rect(12, 29, 2, 1, NOSE); b.rect(14, 28, 1, 1, NOSE);
    b.cap(17, 32, 15, 36, 0.9, 0.7, MOD); b.cap(24, 32, 25, 36, 0.9, 0.7, MOD);
    b.outline(O); f.blit(b); return f;
  }
  const MQ = '#8a98ba', MQD = '#5c6688', MQL = '#bcc8e2';
  function mosq(fr) {   // 32x28, body centre 14,15
    const f = B(32, 28), w = B(32, 28);
    if (!fr) { w.ell(18, 6, 3.6, 6, '#e9f6ff', null, 0.45); w.ell(24, 8, 3.2, 5.4, WHT, null, 0.9); } else { w.ell(22, 10, 7.5, 2.8, '#e9f6ff', null, 0.1); w.ell(23, 13, 6, 2.2, WHT, null, 0.3); }
    w.outline('#7a9cc0'); f.blit(w);
    const l = B(32, 28); l.cap(13, 20, 11, 25, 0.6, 0.6, MQD); l.cap(18, 21, 18, 26, 0.6, 0.6, MQD); l.cap(22, 21, 25, 26, 0.6, 0.6, MQD); l.outline(O); f.blit(l);
    const b = B(32, 28); b.cap(15, 16, 27, 19, 4, 2, MQ); b.rect(19, 12, 2, 10, MQD, [MQ]); b.rect(23, 13, 2, 9, MQD, [MQ]);
    b.cap(6, 18, 2, 22, 1, 0.6, MQD);
    b.ell(11, 14, 6.5, 6.5, MQ); b.rim(MQ, 0, 1, MQD, 1); b.ell(10, 9.5, 3, 1, MQL, [MQ]);
    eyeL(b, 7, 14, 1.7, 2.7); eyeL(b, 12.5, 14, 2.5, 3.3); b.ell(15.5, 18, 1.6, 1, PNK, [MQ, MQD]);
    b.outline(O); f.blit(b); return f;
  }
  const SH = '#58c4b0', SHD = '#35907f', SHL = '#a8f0dc', SB = '#f8e3a2', SBD = '#dcb968';
  function snail(fr) {  // 64x48, crawls on y=47, body centre 34,28
    const f = B(64, 48), s = fr ? 2 : 0, b = B(64, 48);
    b.cap(12 - s, 41.5, 55 + (fr ? 2 : 0), 43, 4.5, 2.5, SB);
    b.cap(14 - s, 40, 12 - s, 28, 5.5, 6, SB);
    b.cap(8 - s, 21, 5 - s - (fr ? 1 : 0), 10, 1.3, 1.1, SB); b.ell(5 - s - (fr ? 1 : 0), 9, 2.4, 2.4, SB);
    b.cap(15 - s, 20, 16 - s + (fr ? 1 : 0), 9, 1.3, 1.1, SB); b.ell(16 - s + (fr ? 1 : 0), 8, 2.4, 2.4, SB);
    b.ell(11.5 - s, 26, 8.5, 8, SB); b.rim(SB, 0, 1, SBD, 2);
    eyeL(b, 6.5 - s, 26, 2, 3.3); eyeL(b, 13 - s, 26, 2.8, 3.8);
    b.ell(17 - s, 31, 2, 1.2, PNK, [SB, SBD]); b.rect(8 - s, 31, 1, 1, NOSE); b.rect(9 - s, 32, 2, 1, NOSE); b.rect(11 - s, 31, 1, 1, NOSE);
    b.outline(O); f.blit(b);
    const sh = B(64, 48), cy = 24 + (fr ? 1 : 0); sh.ell(38, cy, 17.5, 16.5, SH); sh.rim(SH, 0, 1, SHD, 3); sh.rim(SH, 1, 0, SHD, 2);
    sh.ell(31, cy - 10, 7, 2.6, SHL, [SH], -0.5);
    let px = 0, py = 0; for (let i = 0; i <= 44; i++) { const t = i / 44, a = t * Math.PI * 4.3 + 0.5, r = 13.5 * (1 - t * 0.86), x = 38 + Math.cos(a) * r, y = cy + Math.sin(a) * r; if (i) sh.cap(px, py, x, y, 0.9, 0.9, SHD, [SH, SHL]); px = x; py = y; }
    sh.outline(O); f.blit(sh); return f;
  }
  const FG = '#6cc24a', FGD = '#3f9438', FGL = '#b0ee7c', FGB = '#fff3c0';
  function frogFace(b, ex, ey) {   // eye bumps centred at (ex,ey) far and (ex+15,ey-1) near
    b.ell(ex, ey, 4.4, 4.8, WHT, [FG, FGD, FGL]); eyeL(b, ex - 1, ey + 1, 2.4, 3.2);
    b.ell(ex + 15, ey - 1, 5.2, 5.6, WHT, [FG, FGD, FGL]); eyeL(b, ex + 14, ey, 3, 3.8);
  }
  function frog(fr) {   // 56x52, sits on y=51; frame 0 centre 26,34; frame 1 centre 26,26
    const f = B(56, 52);
    if (!fr) {
      const l = B(56, 52); l.ell(39, 41, 10.5, 8, FG); l.cap(30, 48.5, 47, 48.5, 2.3, 2.3, FG); l.rim(FG, 0, 1, FGD, 2); l.ell(36, 36, 5, 2, FGL, [FG], 0.3); l.outline(O); f.blit(l);
      const b = B(56, 52); b.ell(13, 21, 6.5, 6.5, FG); b.ell(28, 20, 7.2, 7.2, FG); b.ell(24, 35, 17, 13.5, FG);
      b.ell(18, 41, 11, 7, FGB, [FG]); b.rim(FG, 0, 1, FGD, 2, [FGB]); b.rim(FG, 1, 0, FGD, 1, [FGB]); b.ell(21, 24.5, 5, 1.6, FGL, [FG]);
      frogFace(b, 13, 21);
      b.cap(8, 32, 14, 35.5, 0.7, 0.7, O); b.cap(14, 35.5, 27, 34, 0.7, 0.7, O); b.ell(32, 32, 3, 1.8, PNK, [FG]);
      b.outline(O); f.blit(b);
      const a = B(56, 52); a.cap(19, 41, 16, 47, 2.8, 2.4, FG); a.ell(13.5, 48.5, 5, 2.2, FG); a.rim(FG, 0, 1, FGD, 1); a.outline(O); f.blit(a);
    } else {
      const l = B(56, 52); l.cap(34, 31, 45, 37, 5, 3.4, FG); l.cap(45, 37, 50, 46, 2.8, 2, FG); l.ell(51, 47.5, 3.6, 2.4, FG);
      l.cap(30, 34, 38, 43, 3.4, 2.4, FGD); l.cap(38, 43, 41, 49, 2.2, 1.8, FGD); l.rim(FG, 0, 1, FGD, 1); l.outline(O); f.blit(l);
      const b = B(56, 52); b.ell(11, 12, 6.5, 6.5, FG); b.ell(26, 10, 7.2, 7.2, FG); b.ell(24, 25, 17, 12, FG, null, 0.42);
      b.ell(20, 31, 10, 6, FGB, [FG], 0.42); b.rim(FG, 0, 1, FGD, 2, [FGB]); b.rim(FG, 1, 0, FGD, 1, [FGB]); b.ell(19, 15.5, 5, 1.6, FGL, [FG]);
      frogFace(b, 11, 12);
      b.ell(14, 26, 3.2, 2.6, '#7a2a30', [FG, FGB]); b.rect(13, 27, 3, 1, PNK, ['#7a2a30']); b.ell(29, 23, 3, 1.8, PNK, [FG]);
      b.outline(O); f.blit(b);
      const a = B(56, 52); a.cap(15, 31, 7, 36, 2.6, 2.2, FG); a.ell(5.5, 37.5, 3.6, 2.4, FG); a.rim(FG, 0, 1, FGD, 1); a.outline(O); f.blit(a);
    }
    return f;
  }
  function ufo(fr) {    // 64x44, body centre 32,24
    const f = B(64, 44);
    const u = B(64, 44); u.ell(32, 36, 11, 5.5, METD); u.ell(32, 38, 6, 2.6, fr ? GLDL : '#7fd6f6', [METD]); u.outline(O); f.blit(u);
    const a = B(64, 44); a.cap(32, 9, 32, 5, 0.8, 0.8, METD); a.ell(32, 4, 2.6, 2.6, fr ? GLD : RED); a.rect(31, 3, 1, 1, WHT); a.outline(O); f.blit(a);
    const d = B(64, 44); d.ell(32, 19, 13.5, 13, '#c6ecff'); crop(d, (x, y) => y < 27);
    d.ell(30, 19, 7.5, 7, VIOL, ['#c6ecff']); d.rim(VIOL, 0, -1, '#d6c4ff', 1, ['#c6ecff']);
    eyeL(d, 26, 17.5, 1.8, 2.8, [VIOL, '#d6c4ff']); eyeL(d, 31.5, 17.5, 2.5, 3.2, [VIOL, '#d6c4ff']); d.ell(35, 21, 1.6, 1, PNK, [VIOL]);
    d.cap(22, 14, 25, 10.5, 0.8, 0.8, WHT, ['#c6ecff']); d.rect(40, 12, 2, 4, '#e8f8ff', ['#c6ecff']);
    d.outline('#5a8ab8'); f.blit(d);
    const s = B(64, 44); s.ell(32, 31, 29.5, 8, TEAL); s.rim(TEAL, 0, 1, TEALD, 3); s.ell(30, 26.5, 20, 2.2, TEALL, [TEAL]);
    for (let i = 0; i < 5; i++) { const x = 8 + i * 12, y = 31 + (i === 2 ? 2 : (i === 1 || i === 3) ? 1.2 : -0.5); s.ell(x, y, 2.6, 2.6, (i + fr) % 2 ? GLD : '#ff7a66'); s.rect(Math.round(x - 1.5), Math.round(y - 1.5), 1, 1, WHT); }
    s.outline(O); f.blit(s); return f;
  }
  function firework(fr) { // 64x28, body centre 26,14, flies left
    const f = B(64, 28);
    const st = B(64, 28); st.cap(40, 15, 60, 17, 0.9, 0.9, '#b98146'); st.outline(O); f.blit(st);
    const fl = B(64, 28), L = fr ? 60 : 55; fl.poly([[42, 8], [L, 14], [42, 20]], ORG); fl.poly([[42, 10.5], [L - 6, 14], [42, 17.5]], GLD); fl.poly([[42, 12.5], [L - 12, 14], [42, 15.5]], WHT);
    fl.outline('#c2441c'); f.blit(fl);
    const sp = B(64, 28); (fr ? [[59, 5, 3.4], [54, 23, 2.6], [61, 21, 2]] : [[56, 4, 2.6], [60, 22, 3.4], [50, 24, 2]]).forEach(q => { sp.poly(starPts(q[0], q[1], q[2], q[2] * 0.4, 4), GLD); sp.rect(Math.round(q[0] - 0.5), Math.round(q[1] - 0.5), 1, 1, WHT); });
    sp.outline('#c2441c'); f.blit(sp);
    const fn = B(64, 28); fn.poly([[36, 7], [47, 1.5], [44, 9]], BLU); fn.poly([[36, 21], [47, 26.5], [44, 19]], BLU); fn.rim(BLU, 0, 1, BLUD, 1); fn.outline(O); f.blit(fn);
    const b = B(64, 28); b.rect(14, 6, 30, 16, WHT); b.rect(32, 6, 3, 16, BLU); b.rect(38, 6, 3, 16, BLU);
    b.rim(WHT, 0, 1, '#d6dcec', 3); b.rim(BLU, 0, 1, BLUD, 3); b.rect(15, 7, 28, 1, WHT);
    eyeL(b, 18.5, 13, 2, 3); eyeL(b, 25, 13, 2.6, 3.4); b.cap(15, 8.5, 20, 10, 0.6, 0.6, EYE); b.cap(29, 8.5, 23, 10, 0.6, 0.6, EYE);
    b.ell(28.5, 18, 1.8, 1.1, PNK, [WHT, '#d6dcec']); b.rect(20, 18, 3, 1, NOSE);
    b.outline(O); f.blit(b);
    const c = B(64, 28); c.poly([[2, 14], [15, 4], [15, 24]], RED); c.rim(RED, 0, 1, REDD, 3); c.rim(RED, 0, -1, REDL, 1, [REDD]); c.rect(13, 5, 2, 18, GLD, [RED, REDD, REDL]); c.outline(O); f.blit(c);
    return f;
  }
  function dandy(fr) {  // 52x52, body centre 26,24
    const f = B(52, 52), W2 = '#f6fafc', WS = '#cddbe6';
    const st = B(52, 52); st.cap(26, 40, 27 + (fr ? -1 : 1), 50, 1.5, 1.2, FG); st.ell(30, 46, 3, 1.4, FG, null, fr ? 0.4 : -0.4); st.rim(FG, 1, 0, FGD, 1); st.outline(O); f.blit(st);
    const b = B(52, 52), n = 14, r0 = fr ? 0.224 : 0;
    b.ell(26, 24, 16.5, 16.5, W2);
    for (let i = 0; i < n; i++) { const a = r0 + i * Math.PI * 2 / n; b.ell(26 + Math.cos(a) * 17.5, 24 + Math.sin(a) * 17.5, 3.6, 3.6, W2); }
    b.rim(W2, 0, 1, WS, 2); b.rim(W2, 1, 0, WS, 1);
    for (let i = 0; i < n; i++) { const a = r0 + i * Math.PI * 2 / n; b.cap(26 + Math.cos(a) * 11, 24 + Math.sin(a) * 11, 26 + Math.cos(a) * 16.5, 24 + Math.sin(a) * 16.5, 0.5, 0.5, WS, [W2]); b.rect(Math.round(26 + Math.cos(a) * 18 - 0.5), Math.round(24 + Math.sin(a) * 18 - 0.5), 1, 1, WHT, [W2, WS]); }
    b.ell(25, 25, 10, 9.5, '#fff6dc'); b.rim('#fff6dc', 0, 1, '#f0dcae', 1, [W2, WS]);
    eyeL(b, 19.5, 24, 2.2, 3.4); eyeL(b, 27, 24, 2.9, 3.9);
    b.ell(31.5, 29.5, 2.2, 1.3, PNK, ['#fff6dc', '#f0dcae']); b.rect(21, 29, 1, 1, NOSE); b.rect(22, 30, 2, 1, NOSE); b.rect(24, 29, 1, 1, NOSE);
    b.outline(O); f.blit(b); return f;
  }
  const BT = '#8058b8', BTD = '#563a86', BTL = '#aa8cdc', BW = '#b898e8', BWD = '#8c6ac6';
  function bat(fr) {    // 60x44, body centre 28,25
    const f = B(60, 44), w = B(60, 44);
    const Lw = fr ? [[21, 24], [3, 28], [5, 36], [9, 32], [12, 40], [15, 34], [19, 39], [22, 30]] : [[21, 23], [6, 3], [2, 14], [7, 14], [5, 23], [11, 21], [12, 29], [19, 27]];
    const Rw = Lw.map(p => [57 - p[0], p[1]]);
    w.poly(Lw, BW); w.poly(Rw, BW); w.rim(BW, 0, 1, BWD, 2);
    [Lw, Rw].forEach(q => { w.cap(q[0][0], q[0][1], q[1][0], q[1][1], 0.7, 0.7, BTD, [BW, BWD]); w.cap(q[0][0], q[0][1], q[3][0], q[3][1], 0.5, 0.5, BWD, [BW]); w.cap(q[0][0], q[0][1], q[5][0], q[5][1], 0.5, 0.5, BWD, [BW]); });
    w.outline(O); f.blit(w);
    const ft = B(60, 44); ft.cap(25, 34, 24, 38, 1, 0.8, BTD); ft.cap(32, 34, 33, 38, 1, 0.8, BTD); ft.outline(O); f.blit(ft);
    const b = B(60, 44); b.poly([[19, 17], [17, 3], [27, 12]], BT); b.poly([[30, 12], [40, 3], [38, 17]], BT);
    b.poly([[20, 13], [19.5, 7], [24, 11.5]], PNK); b.poly([[33, 11.5], [37.5, 7], [37, 13]], PNK);
    b.ell(28.5, 24, 11, 10.5, BT); b.rim(BT, 0, 1, BTD, 2, [PNK]); b.ell(26, 16, 5, 1.6, BTL, [BT]);
    b.ell(27, 30, 6, 4, BTL, [BT, BTD]);
    eyeL(b, 22, 23, 2.4, 3.6); eyeL(b, 30, 23, 3.1, 4.1);
    b.rect(22, 29, 6, 1, EYE); b.rect(22, 30, 2, 3, WHT); b.rect(26, 30, 2, 3, WHT); b.ell(35, 28.5, 2.2, 1.3, PNK, [BT, BTD]);
    b.outline(O); f.blit(b); return f;
  }
  const SC = '#7c8cb2', SCD = '#525f88', SCL = '#aabbdc';
  function storm(fr) {  // 64x52, cloud centre 32,26
    const f = B(64, 52), q = fr ? 1 : 0;
    const bl = B(64, 52);
    if (fr) { bl.poly([[30, 33], [21, 43], [28, 43], [23, 51.5], [38, 40], [31, 40], [36, 33]], GLD); bl.poly([[30, 35], [25, 41.5], [30, 41.5], [28, 46], [33, 41], [29, 41], [33, 35]], GLDL, [GLD]); }
    else { [[20, 43], [33, 46], [45, 42]].forEach(d => { bl.ell(d[0], d[1], 1.8, 2.4, '#7fd6f6'); bl.poly([[d[0] - 1.5, d[1] - 0.5], [d[0], d[1] - 5], [d[0] + 1.5, d[1] - 0.5]], '#7fd6f6'); bl.rect(d[0] - 1, d[1], 1, 1, WHT); }); }
    bl.outline(fr ? '#a06a10' : '#2a6a98'); f.blit(bl);
    const c = B(64, 52); c.ell(17, 25 + q, 13, 11, SC); c.ell(32, 18 + q * 2, 15, 13.5, SC); c.ell(47, 24 + q, 12.5, 10.5, SC); c.rect(10, 24 + q, 45, 10, SC);
    c.ell(18, 34, 10, 5, SC); c.ell(33, 35, 11, 5, SC); c.ell(47, 34, 9, 5, SC);
    c.rim(SC, 0, 1, SCD, 3); c.rim(SC, 0, -1, SCL, 2, [SCD]); c.ell(27, 10 + q * 2, 6, 1.8, WHT, [SCL, SC]);
    c.ell(17, 28, 3.6, 4.2, WHT, [SC, SCD, SCL]); eyeL(c, 16, 29, 2, 2.7); c.ell(31, 28, 4.3, 4.7, WHT, [SC, SCD, SCL]); eyeL(c, 30, 29, 2.5, 3.1);
    c.cap(11, 21.5, 20, 24.5, 1.2, 1.2, EYE); c.cap(38, 21, 27, 24.5, 1.2, 1.2, EYE);
    if (fr) { c.ell(23.5, 36, 2.6, 2.2, EYE); c.rect(22, 37, 3, 1, PNK); } else { c.cap(20, 37, 23.5, 35, 0.7, 0.7, EYE); c.cap(23.5, 35, 27, 37, 0.7, 0.7, EYE); }
    c.ell(38, 34, 2.8, 1.6, PNK, [SC, SCD]);
    if (fr) { [[8, 12], [56, 12], [51, 40]].forEach(s => { c.poly(starPts(s[0], s[1], 3.6, 1.3, 4), GLD); c.rect(s[0] - 1, s[1] - 1, 1, 1, WHT); }); }
    c.outline(O); f.blit(c); return f;
  }
  const AR = '#4a9aa8', ARD = '#2f6e80', ARL = '#92dce2';
  function armor(fr) {  // 64x48, walks on y=47, body centre 36,28
    const f = B(64, 48);
    const l = B(64, 48); [27, 38, 49].forEach((x, i) => { const o = (fr ? 1 : -1) * (i % 2 ? 2 : -2); l.cap(x, 38, x + o, 44.5, 1.8, 1.5, DRK); l.ell(x + o - 1, 45, 2.8, 1.4, DRK); }); l.outline(O); f.blit(l);
    const s = B(64, 48); s.ell(41, 28, 19.5, 16, AR); crop(s, (x, y) => y < 40);
    s.rim(AR, 0, 1, ARD, 2); s.rim(AR, 1, 0, ARD, 2); s.ell(35, 17, 8, 2.6, ARL, [AR], -0.35); s.ell(47, 14.5, 3, 1.2, ARL, [AR]);
    s.cap(43, 12, 43, 39, 0.7, 0.7, ARD, [AR, ARL]); [[34, 26, 3], [50, 24, 3.2], [36, 34, 2.2], [52, 33, 2.4]].forEach(q => s.ell(q[0], q[1], q[2], q[2], ARD, [AR]));
    s.outline(O); f.blit(s);
    const hd = B(64, 48); hd.cap(21, 21, 17, 12, 0.8, 0.8, DRK); hd.ell(16.5, 11.5, 1.9, 1.9, ARL); hd.cap(26, 20, 26, 11, 0.8, 0.8, DRK); hd.ell(26, 10.5, 1.9, 1.9, ARL);
    hd.ell(21, 29, 9.5, 9.5, DRK); hd.rim(DRK, 0, -1, '#5a4874', 1);
    hd.ell(14.5, 28, 2.8, 3.8, WHT); eyeL(hd, 14, 29, 1.6, 2.4); hd.ell(22, 28, 4, 4.6, WHT); eyeL(hd, 21, 29, 2.4, 3);
    hd.ell(26.5, 34, 2, 1.2, PNK, [DRK]);
    if (fr) { hd.ell(15, 35, 2.2, 2, '#1e1626'); hd.rect(14, 34, 1, 1, EP); } else { hd.rect(13, 34, 4, 1, WHT); }
    hd.outline(O); f.blit(hd);
    const sh = B(64, 48);
    if (!fr) { sh.ell(11, 28, 9.5, 17, MET); sh.rim(MET, 1, 0, METD, 2); sh.rim(MET, 0, 1, METD, 2); sh.rim(MET, -1, 0, METL, 1, [METD]); sh.rim(MET, 0, -1, METL, 1, [METD]);
      sh.ell(10.5, 28, 4, 7.5, GLD, [MET]); sh.rim(GLD, 1, 0, GLDD, 1, [MET]); sh.ell(9.5, 25, 1.4, 2.6, GLDL, [GLD]);
      [[11, 14.5], [11, 41.5], [4, 28], [17.5, 28]].forEach(r => sh.rect(r[0], r[1], 2, 2, METD, [MET, METL])); }
    else { sh.ell(21, 8.5, 16, 6.5, MET, null, -0.12); sh.rim(MET, 0, 1, METD, 2); sh.rim(MET, 0, -1, METL, 1, [METD]); sh.ell(20, 8, 7, 2.6, GLD, [MET], -0.12); sh.rim(GLD, 0, 1, GLDD, 1, [MET]);
      sh.rect(7, 9, 2, 2, METD, [MET, METL]); sh.rect(33, 6, 2, 2, METD, [MET, METL]); }
    sh.outline(O); f.blit(sh); return f;
  }

  // ---------- extra shots / effects ----------
  function spk(b, x, y, R, col) { b.poly(starPts(x, y, R, R * 0.38, 4), col || WHT); }
  function gem(b, x, y, c1, c2) { b.poly([[x, y - 9], [x + 7, y - 2], [x, y + 9], [x - 7, y - 2]], c1); b.poly([[x, y - 9], [x, y - 2], [x - 7, y - 2]], c2); }
  function clover(b, x, y, col) { [[-4.6, -4.6], [4.6, -4.6], [-4.6, 4.6], [4.6, 4.6]].forEach(q => b.ell(x + q[0], y + q[1], 3.9, 3.9, col)); b.rect(Math.round(x - 1), Math.round(y - 1), 2, 2, col); b.cap(x + 1, y + 1, x + 7, y + 11, 1.2, 1, col); }
  const RAINBOW = ['#ff6a5a', ORG, '#ffe14a', '#6fe06a', '#4fb8ff', '#9a7cf0'];
  // more weapon shots (each is rasterised in ten sizes, see SHOTS)
  function mkShots2(add) {
    let f;
    f = B(24, 10); f.poly([[1, 1.5], [23, 5], [1, 8.5]], '#9fe4ff'); f.poly([[1, 1.5], [18, 4.5], [1, 4.5]], '#e6faff'); f.rect(3, 3, 8, 1, WHT); f.outline('#2f78b4'); add('icicle', f);
    f = B(32, 10); f.poly([[0, 4], [6, 1.5], [12, 5], [19, 1.5], [25, 5], [32, 2.5], [32, 6], [25, 8.5], [19, 5], [12, 8.5], [6, 5], [0, 7.5]], '#ffe14a');
    f.poly([[1, 4.5], [6, 3], [12, 6.3], [19, 3], [25, 6.3], [31, 4], [31, 5], [25, 7.2], [19, 4], [12, 7.2], [6, 4], [1, 6]], WHT, ['#ffe14a']);
    f.outline('#c98a14'); add('zap', f);
    f = B(28, 28); f.poly(starPts(14, 14, 13, 9, 10, 0.2), MET); f.ell(14, 14, 9.5, 9.5, MET); f.rim(MET, 0, 1, METD, 2); f.rim(MET, 0, -1, METL, 1, [METD]); ring(f, 14, 14, 6.5, 6.5, 1, METD); f.ell(14, 14, 3, 3, '#4a4458'); f.rect(13, 13, 1, 1, METL); f.cap(8, 9, 11, 7, 0.6, 0.6, WHT, [MET, METL]); f.outline(O); add('sawb', f);
    [['#ffd54a', '#b87d14'], ['#5fd8ff', '#1f6f9c'], ['#7be06a', '#2e8038'], [ORG, '#b0501c']].forEach((q, i) => {
      const c = B(8, 8); if (i === 0) c.rect(2, 2, 4, 4, q[0]); else if (i === 1) c.poly([[4, 1], [7, 4], [4, 7], [1, 4]], q[0]); else if (i === 2) c.cap(2, 5.5, 6, 2.5, 1.3, 1.3, q[0]); else c.poly([[1.5, 6.5], [4, 1.5], [6.5, 6.5]], q[0]);
      c.rect(3, 3, 1, 1, WHT, [q[0]]); c.outline(q[1]); add('confetti' + i, c); });
    f = B(26, 26); f.ell(13, 13, 11.5, 11.5, '#38b8a0'); f.poly([[13, 13], [13, 0], [26, 0], [26, 13]], '#ffe9a0', '*'); f.poly([[13, 13], [13, 26], [0, 26], [0, 13]], '#ffe9a0', '*'); f.ell(13, 13, 4, 4, '#f07c5c'); f.outline(O); add('yoyo', f);
    f = B(34, 34).flat(); for (let q = 0; q < 3; q++) for (let i = 0; i < 26; i++) { const a = q * 2.094 + i * 0.13, r = 15.5 - i * 0.52; f.ell(17 + Math.cos(a) * r, 17 + Math.sin(a) * r, 2.7 - i * 0.05, 2.7 - i * 0.05, i < 9 ? '#6a3ec8' : i < 17 ? '#a878f0' : '#f0d8ff'); } f.ell(17, 17, 5, 5, '#24104a'); f.outline('#2c1458'); add('vortex', f);
    f = B(28, 26); f.ell(14, 13, 12, 11, '#3f9e4a'); [5, 10, 15, 20].forEach(x => f.cap(x + 1, 4, x + 2, 22, 1.1, 1.1, '#8ee070', '*')); f.ell(9, 8, 2.5, 1.6, '#e4ffd0', '*'); f.outline('#1c4a34'); add('melon', f);
    f = B(12, 9); f.ell(6, 4.5, 4.6, 3, '#ffd45c'); f.ell(5, 4, 1.6, 1, WHT, '*'); f.outline('#6a4214'); add('seed', f);      // yellow: pink and red belong to the enemies
    f = B(18, 40).flat(); [[0, '#fff6c0'], [5, '#ffd54a'], [10, '#ff9a3c']].forEach((q, k) => { for (let i = -20; i <= 20; i++) { const a = i / 20 * 1.12, R = 26 - k * 3; f.ell(-12 + q[0] * 0.3 + Math.cos(a) * R, 20 + Math.sin(a) * R * 0.82, 1.7, 1.7, q[1]); } }); f.outline('#a8501c'); add('horn', f);
    f = B(18, 18); [[6, 7, 5], [12, 7, 4.6], [9, 12, 5]].forEach((q, i) => f.ell(q[0], q[1], q[2], q[2], i ? '#fff0c8' : '#ffffff')); f.ell(12, 14, 1.8, 1.3, '#e8a850', '*'); f.ell(5, 10, 1.4, 1.2, '#f0c070', '*'); f.outline('#9a6a34'); add('popc', f);
  }
  // things that enemies drop: bold, bright, 14-20 px
  function mkDrops(add) {
    const W1 = ['#fffbe6'], put = (n, k, fn, ring1) => { K = k; const b = fn(); K = 1; add(n, b.half().halo(ring1 || W1)); };
    const gemF = (a, b, c, o) => () => { const f = B(20, 24); f.poly([[10, 1], [18, 8], [10, 23], [2, 8]], a); f.poly([[10, 1], [10, 8], [2, 8]], b); f.poly([[10, 8], [18, 8], [10, 23]], c); f.poly([[6, 8], [10, 8], [10, 18]], b); f.rect(6, 5, 2, 2, WHT); f.flat(); f.outline(o); return f; };
    put('it_xp1', 0.95, gemF('#4fd66a', '#b6ffb0', '#2e9c4c', '#14502a')); put('it_xp2', 1.15, gemF('#4fb0f6', '#c4f0ff', '#2f68d0', '#1c2c6a')); put('it_xp3', 1.4, gemF('#e070f0', '#ffd0ff', '#9a3cc8', '#4a1464'));
    put('it_acorn', 1.05, () => acorn(false)); put('it_gold', 1.25, () => acorn(true), ['#fff3a6', '#ffb03c']); put('it_heart', 1.5, () => heart(false), ['#ffffff', '#ff9ab0']);
    put('it_honey', 1, () => { const f = B(34, 36); f.ell(17, 21, 13, 13, '#f0a030'); f.cap(8, 9, 26, 9, 3.4, 3.4, '#f7d9a0'); f.poly([[6, 11], [28, 11], [26, 18], [23, 16], [20, 23], [16, 16], [12, 20], [8, 15]], '#ffd23e'); f.ell(11, 20, 2, 4, '#fff3c0', '*'); f.outline('#6a3418'); return f; });
    put('it_bag', 1, () => { const f = B(36, 36); f.ell(18, 23, 14, 11.5, '#b98146'); f.poly([[12, 12], [24, 12], [28, 4], [18, 7], [8, 4]], '#b98146'); f.cap(11, 13, 25, 13, 1.8, 1.8, RED); f.poly(starPts(18, 24, 7, 3, 5), GLD); f.outline(O); return f; });
    put('it_clover', 1, () => { const f = B(34, 36); f.cap(18, 18, 24, 33, 1.8, 1.4, '#3f9650'); [[-6, -6], [6, -6], [-6, 6], [6, 6]].forEach(q => f.ell(17 + q[0], 15 + q[1], 6.6, 6.6, '#62c850')); f.ell(17, 15, 3, 3, '#c8f49a'); f.outline('#1c5a34'); return f; });
    put('it_cookie', 1, () => { const f = B(34, 34); f.ell(17, 17, 14, 14, '#d99a54'); [[11, 11], [20, 9], [25, 17], [14, 20], [22, 25], [9, 24]].forEach(q => f.ell(q[0], q[1], 2.5, 2.5, '#5c2a22', '*')); f.ell(29, 6, 6, 6, null); f.outline('#6a3418'); return f; });
    // dithered light wheel that turns behind important drops
    [['w', '#ff9a8a', '#ffe0d0'], ['m', '#7af0b4', '#e0ffee'], ['p', '#8cc8ff', '#e6f6ff'], ['i', '#ffd54a', '#fff6c0'], ['h', '#ff8ab0', '#ffe6f0']].forEach(q => { const f = new Buf(46, 46).flat(), a1 = id(q[1]), a2 = id(q[2]); for (let y = 0; y < 46; y++) for (let x = 0; x < 46; x++) { const dx = x + 0.5 - 23, dy = y + 0.5 - 23, r = Math.hypot(dx, dy), a = (Math.atan2(dy, dx) / 6.2832 * 8 + 8) % 1, beam = Math.abs(a - 0.5) < 0.23; if (r > 22 || r < 7) continue; const v = beam ? 1.15 - r / 24 : 0.42 - r / 34; if ((BAY[(y & 3) * 4 + (x & 3)] + 0.5) / 16 < v) f.d[y * 46 + x] = r < 14 ? a2 : a1; } add('halo_' + q[0], f); });
  }
  const PETS = add => {
    let f = B(52, 40); [[14, 20, 11], [27, 15, 13], [39, 21, 10], [26, 24, 12]].forEach(q => f.ell(q[0], q[1], q[2], q[2] * 0.85, '#7a86c0')); f.outline('#34346a'); f.ell(20, 20, 2.4, 3.4, EYE); f.ell(32, 20, 2.4, 3.4, EYE); f.rect(19, 18, 2, 2, WHT); f.rect(31, 18, 2, 2, WHT); f.cap(24, 25, 28, 25, 0.8, 0.8, EYE); f.ell(14, 25, 2.6, 1.6, PNK, '*'); f.ell(38, 25, 2.6, 1.6, PNK, '*'); f.poly([[26, 30], [20, 37], [25, 36], [23, 40], [31, 33], [27, 34]], '#ffe14a'); add('petcloud', f);
    f = B(34, 72); const u = B(34, 72); for (let i = 0; i < 6; i++) { const a0 = -1.45 + i * 0.483, a1 = a0 + 0.483, P1 = a => [-4 + Math.cos(a) * 32, 36 + Math.sin(a) * 34]; u.poly([[4, 36], P1(a0), P1((a0 + a1) / 2), P1(a1)], i % 2 ? '#fff4e0' : '#ff6a8a'); } u.outline('#6a1c44'); f.cap(1, 36, 14, 36, 1.4, 1.4, '#8a5a34'); f.blit(u); add('umbrella', f);
    f = B(30, 30).flat(); f.poly(starPts(13, 15, 14, 5, 8, 0.2), '#ffb03c'); f.poly(starPts(13, 15, 10, 4.4, 8, 0.5), '#ffe680'); f.ell(13, 15, 4.5, 4.5, WHT); add('muzzle', f);
    f = B(44, 10).flat(); f.ell(22, 5, 20, 4, '#1c1438'); for (let y = 0; y < f.h; y++) for (let x = 0; x < f.w; x++) if (((x >> 1) + (y >> 1)) & 1) f.d[y * f.w + x] = 0; add('shadow', f);
    [['tr_fire', '#ff9a3c', '#ffe680'], ['tr_ice', '#7fe0ff', '#ffffff'], ['tr_star', '#ffe14a', '#ffffff'], ['tr_leaf', '#8ee070', '#e4ffc0']].forEach(q => { f = B(10, 10).flat(); f.poly([[5, 0], [6.6, 3.4], [10, 5], [6.6, 6.6], [5, 10], [3.4, 6.6], [0, 5], [3.4, 3.4]], q[1]); f.rect(4, 4, 2, 2, q[2]); add(q[0], f); });
    f = B(4, 4).flat(); f.rect(0, 0, 4, 4, '#fff6e0'); add('string', f);
    f = B(12, 12); f.ell(6, 6, 5, 5, '#c8f0ff'); f.ell(4.6, 4.6, 1.8, 1.8, WHT, '*'); f.outline('#5aa0d0'); add('bubp', f);
  };
  function mkExtra(add) {
    let f = B(16, 16); ring(f, 8, 8, 7, 7, 3.6, EP); ring(f, 8, 8, 5.8, 5.8, 1.3, WHT); f.rim(EP, 1, 1, EPD, 1, [WHT]); f.outline(EPO); add('ering', f);
    f = B(10, 10); f.ell(5, 5, 3.7, 3.7, EP); f.ell(4.5, 4.5, 1.7, 1.7, WHT, [EP]); f.outline(EPO); add('pollen', f);
    f = B(16, 16); f.ell(8, 9.5, 6, 5, EP); f.poly([[4.5, 7], [8, 1], [11.5, 7]], EP); f.rim(EP, 1, 1, EPD, 2); f.ell(7, 9, 2.6, 2.6, WHT, [EP]); f.rect(7, 4, 1, 2, WHT, [EP]); f.outline(EPO); add('slime', f);
    f = B(16, 48); f.poly([[9, 1], [3, 14], [8, 14], [2, 29], [7, 29], [4, 47], [14, 24], [9, 24], [14, 10], [9, 10], [13, 1]], EP);
    f.poly([[10, 3], [6, 12.5], [10, 12.5], [5, 27.5], [9.5, 27.5], [7, 40], [11, 25.5], [7, 25.5], [11.5, 11.5], [8, 11.5], [11.5, 3]], WHT, [EP]); f.outline(EPO); add('bolt', f);
    f = B(20, 20); f.poly([[10, 1], [19, 18], [1, 18]], RED); f.poly([[10, 5], [15.8, 16], [4.2, 16]], GLD); f.rect(9, 8, 2, 5, EYE); f.rect(9, 14, 2, 2, EYE); f.outline(O); add('warn', f);
    f = B(14, 14); f.poly([[7, 1], [12.5, 6], [7, 13], [1.5, 6]], '#4fd66a'); f.poly([[7, 1], [7, 6], [1.5, 6]], '#b6ffb0'); f.poly([[7, 6], [12.5, 6], [7, 13]], '#2e9c4c'); f.rect(5, 4, 1, 1, WHT); f.outline('#1c5a30'); add('xp', f);
    f = B(32, 12); RAINBOW.forEach((c, i) => f.rect(0, i * 2, 32, 2, c));
    for (let i = 0; i < 4; i++) { f.rect(i * 8 + 2, 5 + (i % 2 ? 1 : -1), 3, 1, WHT); f.rect(i * 8 + 6, i % 2 ? 2 : 9, 1, 1, WHT); } add('beam', f);
    f = B(16, 16); f.poly(starPts(8, 8, 7.5, 3.4, 6), '#ffe14a'); f.ell(8, 8, 4.6, 4.6, WHT); f.rim('#ffe14a', 0, 1, ORG, 1, [WHT]); f.outline('#9a7cf0'); add('beamhead', f);
    for (let k = 0; k < 2; k++) {
      f = B(28, 24); const p = B(28, 24);
      if (k) { p.ell(13, 3.5, 10.5, 1.8, '#eaf6ff'); p.outline('#a8cdee'); } else { p.rect(8, 2, 10, 2, '#7a4a26'); p.rect(8, 2, 10, 1, '#b98146'); p.outline(O); }
      f.blit(p); const s = B(28, 24); s.cap(13, 5, 13, 8, 0.8, 0.8, METD); s.outline(O); f.blit(s);
      const b = B(28, 24); b.rect(21, 16, 5, 3, METD); b.rect(21, 16, 5, 1, METL); b.ell(13, 16, 8.5, 6.5, FUR); b.rim(FUR, 0, 1, FURD, 2);
      b.ell(13, 11, 9.5, 3.6, '#8f5c30'); b.rect(4, 11, 19, 2, '#8f5c30'); b.rim('#8f5c30', 0, 1, '#6b411f', 1); b.ell(10, 9.5, 3, 0.8, '#b07c48', ['#8f5c30']);
      b.ell(17, 16.5, 2.5, 3, EYE, [FUR, FURD]); b.rect(17, 14, 2, 2, WHT, [EYE]); b.ell(12, 19, 1.6, 1, PNK, [FUR, FURD]);
      b.outline(O); f.blit(b); add('drone' + k, f);
    }
    f = B(96, 96);
    for (let y = 0; y < 96; y++) for (let x = 0; x < 96; x++) { const dx = x + 0.5 - 48, dy = y + 0.5 - 48, r = Math.hypot(dx, dy), a = (Math.atan2(dy, dx) + Math.PI) / (Math.PI * 2) * 12, fa = a - Math.floor(a); if (r > 40.5 && r < 43.5 && fa < 0.62) f.d[y * 96 + x] = id(r > 41.4 && r < 42.6 ? WHT : '#ffe680'); }
    for (let i = 0; i < 12; i++) { const a = (i + 0.81) / 12 * Math.PI * 2 - Math.PI, big = i % 3 === 0, x = 48 + Math.cos(a) * 42, y = 48 + Math.sin(a) * 42, R = big ? 5.5 : 3; if (big) f.poly(starPts(x, y, R + 1.5, R * 0.5, 4, Math.PI / 4), '#ffd24a'); f.poly(starPts(x, y, R, R * 0.36, 4), big ? WHT : '#fff3a6'); }
    add('aura', f);
    f = B(20, 20); f.poly(starPts(10, 10, 9.5, 4.2, 8), ORG); f.poly(starPts(10, 10, 7, 3.4, 8), '#ffe14a'); f.ell(10, 10, 3, 3, WHT); f.outline('#b0401c'); add('critfx', f);

    // ---- plane signature skill FX (addendum 1)
    f = B(32, 32); f.ell(16, 20, 9.5, 9.5, FUR); f.poly([[10, 26], [22, 26], [16, 31]], FUR); f.rim(FUR, -1, 1, FURD, 2); f.ell(20, 18, 2.2, 5, FURL, [FUR], 0.3); f.rect(21, 14, 2, 3, WHT, [FUR, FURL]); f.rect(19, 23, 1, 2, WHT, [FUR, FURL]);
    f.ell(16, 10.5, 12.5, 6.5, '#8f5c30'); f.rect(4, 11, 25, 3, '#8f5c30'); f.rim('#8f5c30', 0, 1, '#6b411f', 1); for (let y = 0; y < 3; y++) for (let x = 0; x < 7; x++) f.rect(7 + x * 3 + (y % 2), 7 + y * 2, 1, 1, '#6b411f', ['#8f5c30']); f.ell(12, 6.5, 4.5, 1.1, '#c79258', ['#8f5c30']);
    f.cap(16, 5, 17.5, 1.8, 1.4, 1, '#6b411f'); f.outline(O); add('fx_bignut', f);
    f = B(160, 128); ring(f, 80, 64, 78, 62, 4.5, '#bfe8ff'); ring(f, 80, 64, 78, 62, 1.6, '#f2fbff'); ring(f, 80, 64, 73, 57, 1.4, '#d9ccff'); crop(f, (x, y) => { const v = f.d[y * 160 + x]; return v !== id('#d9ccff') || ((x + y) % 46 < 24); });
    f.cap(28, 34, 50, 17, 2.6, 2.6, WHT); f.cap(22, 46, 24, 42, 2.2, 2.2, WHT); f.ell(60, 13, 3, 2, WHT); f.cap(124, 104, 136, 90, 2, 2, '#e6f6ff'); f.cap(140, 82, 142, 78, 1.6, 1.6, '#e6f6ff');
    spk(f, 132, 26, 6, WHT); spk(f, 30, 100, 4.5, '#f2fbff'); add('fx_bigbubble', f);
    f = B(24, 24); const st2 = B(24, 24); st2.cap(13, 13, 18, 22, 1.3, 1, FGD); st2.outline(O); f.blit(st2);
    const cl = B(24, 24); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(q => { cl.ell(11.5 + q[0] * 4.8, 11 + q[1] * 4.8, 4.2, 4.2, FG); });
    cl.rim(FG, 0, 1, FGD, 1); cl.rim(FG, 1, 0, FGD, 1); [[7, 6], [15, 6], [7, 14], [15, 14]].forEach(q => cl.rect(q[0], q[1], 2, 2, FGL, [FG])); cl.rect(10, 10, 3, 3, FGD);
    cl.outline(O); f.blit(cl); add('fx_clover', f);
    f = B(96, 32); f.poly([[1, 16], [68, 4], [92, 10], [95, 16], [92, 22], [68, 28]], '#7be06a'); f.poly([[14, 16], [70, 8], [90, 12], [93, 16], [90, 20], [70, 24]], '#c8ffb0'); f.poly([[34, 16], [74, 11.5], [90, 14], [92, 16], [90, 18], [74, 20.5]], WHT);
    [[6, 6, 30], [20, 26, 26], [40, 2, 18]].forEach(q => f.cap(q[0], q[1], q[0] + q[2], q[1], 0.8, 0.8, '#c8ffb0')); f.outline('#2e9c4c'); add('fx_dash', f);
    f = B(48, 24); f.poly([[1, 12], [32, 5.5], [32, 18.5]], GLDD); f.poly([[8, 12], [32, 7.5], [32, 16.5]], GLD); f.poly([[18, 12], [32, 9.5], [32, 14.5]], GLDL);
    f.poly(starPts(35, 12, 11, 4.8, 5, 0), GLD); f.rim(GLD, 0, 1, GLDD, 1, [GLDL]); f.poly(starPts(35, 12, 5.5, 2.4, 5, 0), GLDL, [GLD]); f.ell(35, 12, 2, 2, WHT);
    f.outline(O); spk(f, 6, 4, 3, GLDL); spk(f, 14, 20, 2.4, WHT); spk(f, 20, 3, 2, WHT); add('fx_shootstar', f);
    f = B(64, 64); f.rect(0, 0, 64, 2, WHT); f.rect(0, 62, 64, 2, WHT); RAINBOW.forEach((c, i) => f.rect(0, 2 + i * 10, 64, 10, c));
    RAINBOW.forEach((c, i) => { if (i) f.rect(0, 1 + i * 10, 64, 2, '#fffbe0'); });
    f.rect(0, 26, 64, 12, '#fffbd0'); f.rect(0, 28, 64, 8, WHT);
    for (let i = 0; i < 8; i++) { f.rect(i * 8 + 1, 7 + (i % 3) * 3, 5, 1, WHT); f.rect(i * 8 + 4, 50 + (i % 3) * 3, 5, 1, WHT); f.rect((i * 8 + 3) % 64, i % 2 ? 18 : 44, 2, 2, WHT); }
    add('fx_megabeam', f);
    f = B(64, 80).flat(); f.poly(starPts(32, 40, 39, 24, 10, 0.3), '#ffe14a'); f.ell(34, 40, 26, 33, '#ffe14a'); f.rect(34, 8, 30, 64, '#ffe14a');
    f.ell(33, 40, 21, 29, '#fff6b8'); f.rect(34, 13, 30, 54, '#fff6b8', ['#ffe14a']); f.ell(32, 40, 14, 22, WHT); f.rect(34, 20, 30, 40, WHT, ['#fff6b8', '#ffe14a']);
    f.outline('#9a7cf0'); for (let y = 0; y < 80; y++) if (f.d[y * 64 + 62]) f.d[y * 64 + 63] = f.d[y * 64 + 62];
    add('fx_megahead', f);
  }

  // ---------- 20 more capsule pictograms ----------
  Object.assign(ICONS, {
    ice: ['w', b => { b.rect(5, 5, 20, 3, WHT); b.poly([[6, 8], [12, 8], [9, 25]], '#c6f2ff'); b.poly([[12, 8], [18, 8], [15, 19]], '#c6f2ff'); b.poly([[18, 8], [24, 8], [21, 23]], '#c6f2ff'); b.rect(8, 9, 1, 8, WHT); b.rect(20, 9, 1, 7, WHT); }],
    lightning: ['w', b => { b.cap(7, 22, 13, 12, 1.5, 1.5, '#fff3a6'); b.cap(13, 12, 17, 18, 1.5, 1.5, '#fff3a6'); b.cap(17, 18, 23, 8, 1.5, 1.5, '#fff3a6'); b.ell(6.5, 22.5, 3.2, 3.2, WHT); b.ell(23.5, 7.5, 3.2, 3.2, WHT); }],
    saw: ['w', (b, c) => { b.poly(starPts(15, 15, 11.5, 7.5, 8, 0.2), WHT); b.ell(15, 15, 8, 8, WHT); ring(b, 15, 15, 5.5, 5.5, 1, '#ffc8c0'); b.ell(15, 15, 2.4, 2.4, c[2]); }],
    shotgun: ['w', b => { b.poly([[3, 13], [12, 8], [12, 22], [3, 17]], WHT); b.rect(15, 7, 3, 3, '#ffe680'); b.rect(21, 11, 3, 2, '#7fe6ff'); b.rect(16, 14, 2, 2, WHT); b.rect(22, 16, 3, 3, '#ffe680'); b.rect(16, 20, 3, 2, '#7fe6ff'); b.rect(24, 5, 2, 2, WHT); b.rect(22, 23, 2, 2, WHT); }],
    beam: ['w', b => { ring(b, 15, 21, 12, 12, 2.6, WHT); ring(b, 15, 21, 9, 9, 2.6, '#ffe680'); ring(b, 15, 21, 6, 6, 2.6, '#7fe6ff'); crop(b, (x, y) => y < 21); b.ell(5.5, 21.5, 3.6, 2.6, WHT); b.ell(24.5, 21.5, 3.6, 2.6, WHT); }],
    crit: ['p', (b, c) => { b.rect(7, 9, 15, 15, WHT); b.rect(8, 8, 13, 17, WHT); b.rect(6, 10, 17, 13, WHT); [[10, 12], [17, 12], [13.5, 15.5], [10, 19], [17, 19]].forEach(q => b.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, c[2])); spk(b, 24, 6, 4.2, '#ffe680'); }],
    vamp: ['p', b => { b.poly([[10, 15], [3, 9], [3, 21]], WHT); b.poly([[20, 15], [27, 9], [27, 21]], WHT); b.ell(15, 15, 6.5, 6.5, WHT); b.ell(13.4, 13.6, 2, 2, '#ff7a94'); b.ell(16.6, 13.6, 2, 2, '#ff7a94'); b.poly([[11.4, 14.5], [18.6, 14.5], [15, 19]], '#ff7a94'); }],
    thorns: ['p', b => { for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + 0.39, cs = Math.cos(a), sn = Math.sin(a); b.poly([[15 + cs * 5 - sn * 2.6, 15 + sn * 5 + cs * 2.6], [15 + cs * 5 + sn * 2.6, 15 + sn * 5 - cs * 2.6], [15 + cs * 12, 15 + sn * 12]], WHT); } b.ell(15, 15, 6.5, 6.5, WHT); b.ell(15, 15, 3.2, 3.2, '#8cc2f8'); }],
    drone: ['p', (b, c) => { b.cap(6, 6.5, 24, 6.5, 1.3, 1.3, WHT); b.rect(14, 7, 2, 5, WHT); b.rect(8, 12, 14, 11, WHT); b.rect(9, 11, 12, 13, WHT); b.rect(10, 14, 10, 4, c[2]); b.rect(11, 15, 2, 2, '#7fe6ff'); b.rect(17, 15, 2, 2, '#7fe6ff'); b.rect(9, 25, 4, 2, WHT); b.rect(17, 25, 4, 2, WHT); }],
    pierce: ['p', b => { b.rect(9, 5, 3, 20, WHT); b.rect(16, 5, 3, 20, WHT); b.cap(4, 15, 22, 15, 1.5, 1.5, '#ffe680'); b.poly([[20, 9.5], [27, 15], [20, 20.5]], '#ffe680'); }],
    ricochet: ['p', b => { b.rect(4, 23, 22, 3, WHT); b.cap(5, 7, 13, 20, 1.4, 1.4, '#ffe680'); b.cap(13, 20, 21, 10, 1.4, 1.4, '#ffe680'); b.poly([[17, 9], [25, 4], [24, 13.5]], '#ffe680'); }],
    aura: ['p', b => { b.ell(15, 15, 4.5, 4.5, '#ffe680'); b.ell(14, 14, 1.6, 1.6, WHT); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; b.cap(15 + Math.cos(a) * 8, 15 + Math.sin(a) * 8, 15 + Math.cos(a) * 11.5, 15 + Math.sin(a) * 11.5, 1.3, 1, WHT); } }],
    xpup: ['p', b => { gem(b, 12, 16, '#8af29a', WHT); b.rect(21, 4, 3, 9, WHT); b.rect(18, 7, 9, 3, WHT); }],
    luck: ['p', b => { clover(b, 14, 13, '#a8f79c'); b.rect(9, 8, 2, 2, WHT); b.rect(17, 8, 2, 2, WHT); }],
    reshield: ['p', b => { ring(b, 15, 16, 10, 10, 2.4, WHT); crop(b, (x, y) => !(x >= 15 && y < 12)); b.poly([[14, 2], [21, 7.5], [14, 12]], WHT); b.ell(15, 16, 4, 4, '#bfe8ff'); b.rect(13, 14, 2, 1, WHT); }],
    freeze: ['i', b => { for (let i = 0; i < 3; i++) { const a = Math.PI / 2 + i * Math.PI / 3, cs = Math.cos(a), sn = Math.sin(a); b.cap(15 - cs * 11, 15 - sn * 11, 15 + cs * 11, 15 + sn * 11, 1.3, 1.3, WHT); [-1, 1].forEach(s => { const x = 15 + cs * 7 * s, y = 15 + sn * 7 * s; b.cap(x, y, x + (cs * 0.5 - sn * 0.87) * 3.6 * s, y + (sn * 0.5 + cs * 0.87) * 3.6 * s, 0.9, 0.9, WHT); b.cap(x, y, x + (cs * 0.5 + sn * 0.87) * 3.6 * s, y + (sn * 0.5 - cs * 0.87) * 3.6 * s, 0.9, 0.9, WHT); }); } b.ell(15, 15, 2.2, 2.2, '#bff0ff'); }],
    fury: ['i', b => { b.cap(5, 8, 13, 12.5, 1.7, 1.7, WHT); b.cap(25, 8, 17, 12.5, 1.7, 1.7, WHT); b.ell(9.5, 18, 3.6, 4, WHT); b.ell(20.5, 18, 3.6, 4, WHT); b.rect(10, 17, 2, 3, EYE); b.rect(19, 17, 2, 3, EYE); b.cap(12, 25.5, 18, 25.5, 1, 1, WHT); }],
    clone: ['i', b => { b.poly([[4, 4], [21, 10.5], [4, 17], [8, 10.5]], '#fff0bc'); b.poly([[9, 13], [27, 19.5], [9, 26], [13, 19.5]], WHT); }],
    picnic: ['i', (b, c) => { ring(b, 15, 14, 8.5, 9, 2, WHT); crop(b, (x, y) => y < 14); b.poly([[4, 14], [26, 14], [23.5, 26], [6.5, 26]], WHT); b.rect(5, 13, 20, 3, '#ff8a76'); [9, 13, 17, 21].forEach(x => b.rect(x, 13, 2, 3, WHT)); b.rect(7, 20, 16, 1, c[2]); [10, 15, 20].forEach(x => b.rect(x, 17, 1, 8, c[2])); }],
    goldrush: ['i', (b, c) => { [22, 17, 12].forEach(y => { b.ell(13, y + 2, 9, 3.4, '#fff0bc'); b.ell(13, y, 9, 3.4, WHT); b.ell(13, y, 5, 1.4, c[1], [WHT]); }); spk(b, 24, 7, 4.6, WHT); }]
  });
  function badge(c, draw, cat) {
    const f = B(30, 30), g = B(30, 30);
    // weapons: square crate, talents: round bubble, bonuses: burst - the shape alone tells them apart
    if (cat === 'p') { f.ell(15, 15, 14.4, 14.4, c[2]); f.ell(15, 14.2, 13.4, 13.2, c[0]); ring(f, 14.6, 14, 12.4, 12.2, 1.6, c[1]); f.ell(17, 16.5, 11.4, 11, c[0]); draw(g, c); g.outline(c[2]); f.blit(g); f.outline(O); return f; }
    if (cat === 'm') { const h = r => [0, 1, 2, 3, 4, 5].map(i => [15 + Math.cos(i * 1.0472) * r, 15 + Math.sin(i * 1.0472) * r]); f.poly(h(15.4), c[2]); f.poly(h(14), c[1]); f.poly(h(12.2), c[0]); draw(g, c); g.outline(c[2]); f.blit(g); f.outline(O); return f; }      // conversions: hexagon like a nut on a bolt
    if (cat === 'i') { f.poly(starPts(15, 15, 15, 12, 10), c[2]); f.poly(starPts(15, 14.4, 13.8, 11.2, 10), c[1]); f.ell(15.6, 15.4, 11, 10.8, c[0]); draw(g, c); g.outline(c[2]); f.blit(g); f.outline(O); return f; }
    f.rect(3, 1, 24, 28, c[0]); f.rect(1, 3, 28, 24, c[0]); f.rect(2, 2, 26, 26, c[0]);
    f.rect(3, 2, 24, 2, c[1]); f.rect(2, 3, 2, 22, c[1]); f.rect(3, 26, 24, 2, c[2]); f.rect(26, 5, 2, 22, c[2]);
    draw(g, c); g.outline(c[2]); f.blit(g); f.outline(O); return f;
  }
  // permanent workshop upgrades: purple badges
  const UPC = ['#8a5cd8', '#c2a2f8', '#583696'];
  const UICONS = {
    hull: b => { b.ell(10.5, 12, 5.6, 5.6, WHT); b.ell(19.5, 12, 5.6, 5.6, WHT); b.poly([[5.3, 14], [24.7, 14], [15, 25.5]], WHT); b.ell(10.5, 12.5, 3.4, 3.4, '#ff8aa0'); b.ell(19.5, 12.5, 3.4, 3.4, '#ff8aa0'); b.poly([[7.6, 14], [22.4, 14], [15, 22.5]], '#ff8aa0'); b.rect(9, 10, 2, 2, WHT); },
    power: b => { b.poly(starPts(15, 15, 12, 6, 8, 0.2), '#ffe680'); b.poly(starPts(15, 15, 7.5, 3.6, 8, 0.2), WHT); },
    rate: b => { [[8, 9], [12, 15], [8, 21]].forEach(q => { b.cap(q[0], q[1], q[0] + 9, q[1], 2.2, 2.2, WHT); b.poly([[q[0] + 9, q[1] - 2.4], [q[0] + 14, q[1]], [q[0] + 9, q[1] + 2.4]], '#ffe680'); }); b.rect(4, 14, 4, 2, WHT); },
    magnet: (b, c) => { b.cap(9, 8, 9, 18, 2.8, 2.8, '#ff8a76'); b.cap(21, 8, 21, 18, 2.8, 2.8, '#ff8a76'); b.cap(9, 20, 21, 20, 2.8, 2.8, '#ff8a76'); b.ell(15, 17, 3.2, 3.2, c[0]); b.rect(12, 5, 6, 13, c[0]); b.rect(6, 5, 6, 4, WHT); b.rect(18, 5, 6, 4, WHT); },
    bombs: (b, c) => { b.ell(14, 18, 8.5, 8.5, WHT); b.rect(15, 8, 5, 3, WHT); b.ell(11, 15, 2.6, 1.8, c[1], null, -0.6); b.cap(19, 9, 23, 5, 1, 1, '#ffd9a0'); spk(b, 24, 5, 3.8, '#ffe680'); },
    xp: b => { gem(b, 15, 15, '#8af29a', WHT); b.poly([[15, 13], [22, 13], [15, 24]], '#4fd66a'); },
    luck: b => { clover(b, 14, 13, '#a8f79c'); b.rect(9, 8, 2, 2, WHT); b.rect(17, 8, 2, 2, WHT); },
    revive: b => { ring(b, 15, 6, 6, 2.6, 1.3, '#ffe680'); b.poly([[10, 15], [2, 9], [3, 17], [5, 17], [5, 20], [10, 21]], WHT); b.poly([[20, 15], [28, 9], [27, 17], [25, 17], [25, 20], [20, 21]], WHT);
      b.ell(12.4, 15, 3.8, 3.8, '#ff8aa0'); b.ell(17.6, 15, 3.8, 3.8, '#ff8aa0'); b.poly([[8.8, 16.5], [21.2, 16.5], [15, 24.5]], '#ff8aa0'); b.rect(11, 13, 2, 2, WHT); }
  };
  // plane signature skills: badge in the plane's own colour
  const SKILLS = [
    b => { [[9, 9], [20, 12], [12, 21]].forEach(q => { b.ell(q[0], q[1] + 2, 3.6, 4.2, '#ffd9a0'); b.ell(q[0], q[1] - 1.5, 4.4, 2.2, WHT); }); b.rect(22, 20, 4, 2, WHT); b.rect(20, 24, 6, 2, WHT); b.rect(3, 15, 3, 2, WHT); },
    b => { ring(b, 15, 15, 11.5, 11.5, 2.4, WHT); b.ell(10, 10, 2.6, 1.6, WHT, null, -0.7); b.cap(10, 16, 19, 16, 2.6, 2.2, '#ffe680'); b.poly([[9, 11], [12, 11], [14, 15], [10, 15]], '#ffe680'); b.rect(12, 18, 6, 2, WHT); },
    b => { clover(b, 17, 12, '#c8ffb0'); b.rect(2, 9, 6, 2, WHT); b.rect(4, 14, 5, 2, WHT); b.rect(2, 19, 7, 2, WHT); },
    b => { b.poly([[3, 25], [14, 11], [19, 16]], '#fff0bc'); b.poly(starPts(19, 11, 8.5, 3.8, 5), WHT); b.rect(5, 12, 2, 2, WHT); b.rect(10, 24, 2, 2, WHT); },
    b => { b.rect(9, 8, 19, 4, WHT); b.rect(9, 13, 19, 4, '#ffe680'); b.rect(9, 18, 19, 4, '#7fe6ff'); b.poly(starPts(8, 15, 7, 3.2, 6, 0), WHT); }
  ];
  function lockIcon() {
    const f = B(20, 24), s = B(20, 24); ring(s, 10, 8.5, 6.5, 7.5, 2.6, MET); s.rim(MET, 1, 0, METD, 1); s.rect(5, 5, 1, 4, METL, [MET]); s.outline(O); f.blit(s);
    const b = B(20, 24); b.rect(2, 10, 16, 12, GLD); b.rect(3, 22, 14, 1, GLD); b.rim(GLD, 0, 1, GLDD, 2); b.rim(GLD, 1, 0, GLDD, 1); b.rect(3, 11, 13, 1, GLDL);
    b.ell(10, 15, 2.2, 2.2, EYE); b.rect(9, 16, 2, 4, EYE); b.outline(O); f.blit(b); return f;
  }
  function starIcon(on) {
    const f = B(20, 20), c = on ? GLD : '#3a2e4a'; f.poly(starPts(10, 10.6, 9.2, 4.2, 5), c); f.rim(c, 0, 1, on ? GLDD : '#2e2440', 1); f.rim(c, 1, 0, on ? GLDD : '#2e2440', 1);
    if (on) { f.poly(starPts(10, 10.6, 4.2, 2, 5), GLDL, [GLD]); f.rect(8, 5, 1, 2, WHT, [GLD]); }
    f.outline(O); return f;
  }

  // ---------- atlas ----------
  const canvas = document.createElement('canvas'); canvas.width = 1024; canvas.height = 2048;
  const ctx = canvas.getContext('2d'), frames = {};
  function sheet(cv, g, list) {
    let x = 1, y = 1, rowH = 0;
    return function (name, buf) {
      if (list[name]) { console.error('ART: duplicate frame name ' + name); throw new Error('ART: duplicate frame ' + name); }
      if (x + buf.w + 1 > cv.width) { x = 1; y += rowH + 1; rowH = 0; }
      if (buf.w + 2 > cv.width || y + buf.h + 1 > cv.height) { console.error('ART: atlas overflow, frame "' + name + '"'); throw new Error('ART: atlas overflow at ' + name); }
      list[name] = { x: x, y: y, w: buf.w, h: buf.h }; buf.draw(g, x, y); x += buf.w + 1; rowH = Math.max(rowH, buf.h);
    };
  }
  const hiCanvas = document.createElement('canvas'); hiCanvas.width = 1024; hiCanvas.height = 768;
  const hiFrames = {}, addHi = sheet(hiCanvas, hiCanvas.getContext('2d'), hiFrames), addRaw = sheet(canvas, ctx, frames);
  const FINE = /^(cap_|ic_|skill\d|lock|star[01])/;
  function add(name, buf) { if (EBUL[name]) return; if (FINE.test(name)) addHi(name, buf); addRaw(name, buf.half()); }
  // enemy bullets: drawn natively at their own scale (big enough to read on a phone), pale ring outside the dark outline
  const EBUL = { spike: 1.75, ball: 1.65, egg: 1.5, ering: 1.65, pollen: 1.9, slime: 1.65 };
  // shots in ten sizes: <name>_1 .. <name>_10. Strong shots carry rings of light.
  const SHOTS = ['nut', 'laser', 'wave', 'rocket', 'flame', 'boomr', 'bub', 'star', 'cherryb', 'icicle', 'zap', 'sawb', 'confetti0', 'confetti1', 'confetti2', 'confetti3', 'yoyo', 'vortex', 'melon', 'seed', 'horn', 'popc'];
  const TSCALE = [], RINGS = [[], [], ['#fff6d0'], ['#fff6d0'], ['#ffe680'], ['#ffe680'], ['#fff6d0', '#ffb03c'], ['#fff6d0', '#ffb03c'], ['#ffffff', '#8ae8ff'], ['#ffffff', '#8ae8ff', '#5aa0f0']];      // never pink: that colour belongs to enemy bullets
  for (let t = 0; t < 10; t++) {
    TSCALE.push(1.12 + t * 0.15); K = TSCALE[t];
    const put = (name, b) => { if (SHOTS.indexOf(name) >= 0) addRaw(name + '_' + (t + 1), b.half().halo(RINGS[t])); };
    put('nut', nutShot()); mkShots(put, true); mkShots2(put); K = 1;
  }
  // Planes are drawn on demand (25 planes x 5 pilots x 6 poses would not fit): the flown one lives in seven fixed atlas slots.
  // Hulls 0-4 are propeller planes in five colours, the others come from js/planes.js via ART.addHull.
  const SHAPES = PLANECOL.map(c => ({ draw: (pi, pr, ex, hat) => plane(c, !pr, pi, ex, hat) })), PBUF = {};
  // paint jobs: every coloured pixel of the hull moves to the ramp of the scheme, brightness stays; pilot, tail and trim keep theirs
  const PAINTS = { 1: ['#2a5aa8', '#3f86e8', '#8fc4ff', '#d4ecff'], 2: ['#b83c7c', '#f07cac', '#ffb0d0', '#ffe0ec'], 3: ['#1f7a6c', '#3cb89c', '#8ce8c8', '#dcfff0'], 4: ['#b8741c', '#f2b62c', '#ffe07c', '#fff6cc'], 5: ['#5c3ea0', '#9470e0', '#c8acff', '#eee2ff'], 6: ['#1c2450', '#34447c', '#5c74b0', '#a8bce4'], 7: ['#8a1c34', '#d8343c', '#ff7a66', '#ffc4b0'], 8: ['#8a98c0', '#c4d0e8', '#eef4ff', '#ffffff'], 9: ['#8a5410', '#d89a20', '#ffd84a', '#fff8c0'],
    10: 'rainbow', 11: 'bee', 12: ['#2c6ab0', '#5cb4e8', '#a8e8ff', '#f0ffff'], 13: ['#2c4a34', '#5a8a48', '#98c068', '#dce8a8'] };
  const RB = [['#a82c34', '#f0544c', '#ff9c84'], ['#b8601c', '#f8963c', '#ffc880'], ['#b08a1c', '#ffd23e', '#fff0a0'], ['#2c8048', '#58c068', '#a8e8a0'], ['#2a62b0', '#4c9cf0', '#a4d0ff'], ['#5c3ea0', '#9470e0', '#ccb4ff']];
  function repaint(f, sc, keep) {
    const P = PAINTS[sc]; if (!P) return; for (let y = 0; y < f.h; y++) for (let x = 0; x < f.w; x++) {
      const i = y * f.w + x, v = f.d[i]; if (!v || keep.some(b => b.d[i] === v)) continue; const c = hex(cols[v]), sat = Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]), l = lumOf(v); if (sat < 48 || l > 0.9 || cols[v] === O) continue;
      let ramp = P, k = l < 0.34 ? 0 : l < 0.62 ? 1 : l < 0.8 ? 2 : 3; if (P === 'rainbow') { ramp = RB[Math.floor((x + y * 0.4) / 13) % 6]; k = Math.min(2, k); } else if (P === 'bee') { ramp = Math.floor((x - y * 0.3 + 60) / 8) & 1 ? ['#2a2030', '#3c3044', '#5a4c64', '#7a6c84'] : ['#b8741c', '#f2b62c', '#ffe07c', '#fff6cc']; } f.d[i] = id(ramp[k]); }
  }
  function planeBuf(k, pi, ex, pr, hat, paint) {
    hat = hat || 0; paint = paint || 0; const n = [k, pi, ex, pr, hat, paint].join('/'); if (PBUF[n]) return PBUF[n];
    const q = SHAPES[k]; let f;
    const keep = [], hk = pi + '/' + pr + '/' + ex + '/' + hat, kb = (b, x, y) => { const m = B(96, 72); m.blit(b, x, y, true); keep.push(m); };
    if (q.draw) { f = q.draw(pi, pr, ex, hat); if (paint) { if (!pi) { const t = B(96, 72); tail(t, tailPts(ex, pr)); t.outline(O); keep.push(t); } kb(HEADS[hk], 6, 0); } }
    else {
      f = B(96, 72); const d = q.head || [6, 0]; if (q.back) q.back(f, pr);
      if (!pi) { const t = B(96, 72), D = [d[0] - 6 + (q.tail || 0), d[1]]; tail(t, tailPts(ex, pr).map(v => [v[0] + D[0], v[1] + D[1], v[2]])); t.outline(O); f.blit(t); keep.push(t); }
      if (q.back2) q.back2(f, pr);
      f.blit(HEADS[hk] || (HEADS[hk] = headOf(pi, pr, ex, hat)), d[0], d[1]); if (paint) kb(HEADS[hk], d[0], d[1]); q.front(f, pr);
    }
    if (paint) repaint(f, paint, keep);
    return PBUF[n] = f.half();
  }
  // Damage look: creases, sticking plasters, tears and soot on the hull (never on the pilot). lvl 1..3
  const NOTHULL = {}; [FUR, FURD, FURL, CRM, CRMD, PNK, EYE, NOSE, RED, REDD, '#8a2438', '#b9bccd', '#8c8fa8', '#b06e40', '#f8dfb2', '#ffd84a', '#fff0d2', '#f2a24e', '#bfe8ff', BAG, BAGD].concat(...PIL.slice(5).map(q => [q.c, q.d, q.l, q.m])).forEach(c => { NOTHULL[id(c)] = 1; });
  function wear(src, lvl, k) {
    const b = new Buf(src.w, src.h); b.d.set(src.d); b.t.set(src.t); b.fl.set(src.fl); let a = (k * 977 + 13) >>> 0; const r = () => { a = (Math.imul(a, 1103515245) + 12345) >>> 0; return (a >>> 8) / 16777216; };
    const ok = (x, y) => { const v = src.get(x, y); return v && y > 19 && !NOTHULL[v] && lumOf(v) > 0.28; }, spots = []; for (let i = 0; i < 900 && spots.length < 14; i++) { const x = 6 + Math.floor(r() * (src.w - 12)), y = 20 + Math.floor(r() * (src.h - 22)); if (ok(x, y) && ok(x + 2, y) && ok(x, y + 1) && spots.every(q => Math.abs(q[0] - x) + Math.abs(q[1] - y) > 6)) spots.push([x, y]); }
    const set = (x, y, c) => { if (ok(x, y)) { const j = y * b.w + x; b.d[j] = id(c); b.t[j] = 0; b.fl[j] = 1; } }, tone = (x, y, t) => { if (ok(x, y)) { const j = y * b.w + x; if (!b.fl[j]) b.t[j] = t; } };
    const n = [0, 3, 6, 10][lvl]; spots.slice(0, n).forEach((q, i) => {
      const dir = i & 1 ? 1 : -1, L = 3 + (i % 3) + lvl; for (let m = 0; m < L; m++) { tone(q[0] + m, q[1] + Math.round(m * 0.6) * dir, -3); tone(q[0] + m, q[1] + Math.round(m * 0.6) * dir - 1, 2); }      // crease: dark fold with a light edge
      if (lvl >= 2 && i % 3 === 1) { for (let m = -2; m <= 2; m++) { set(q[0] + m, q[1], '#fff0d8'); set(q[0] + m, q[1] + 1, '#e8c8a0'); } set(q[0], q[1] - 1, '#fff0d8'); set(q[0], q[1] + 2, '#e8c8a0'); }      // plaster
      if (lvl >= 3 && i % 3 === 0) { set(q[0], q[1], '#3a2c34'); set(q[0] + 1, q[1], '#3a2c34'); set(q[0], q[1] + 1, '#5a4650'); set(q[0] + 1, q[1] + 1, '#3a2c34'); set(q[0] + 2, q[1], '#5a4650'); }      // hole with soot
    });
    if (lvl >= 2) for (let x = 5, c = 0; x < b.w - 8 && c < lvl; x += 5) for (let y = b.h - 1; y > 24; y--) if (b.get(x, y)) { if (ok(x, y - 1) && ok(x, y - 3)) { b.d[y * b.w + x] = 0; b.d[(y - 1) * b.w + x] = id('#3a2c34'); if (b.get(x + 1, y)) b.d[y * b.w + x + 1] = 0; c++; x += 6; } break; }      // torn edge
    return b;
  }
  // 10 faces x 2 frames x 4 damage levels of the flown plane, plus its ghost
  const POSES = 10, SLOT = {}; for (let i = 0; i <= POSES * 8; i++) { addRaw('slot' + i, new Buf(48, 36)); SLOT[i] = frames['slot' + i]; }
  let flown = '';
  function usePlane(k, pi, hat, paint) {
    const pre = 'pl_' + k + '_' + pi + '_', key = pre + (hat || 0) + '.' + (paint || 0); if (flown === key) return false;
    Object.keys(frames).forEach(n => { if (/^pl_/.test(n)) delete frames[n]; }); flown = key;
    const put = (i, name, b) => { const q = SLOT[i]; ctx.clearRect(q.x, q.y, q.w, q.h); b.draw(ctx, q.x, q.y); frames[name] = q; };
    for (let ex = 0; ex < POSES; ex++) for (let pr = 0; pr < 2; pr++) { const base = planeBuf(k, pi, ex, pr, hat, paint); for (let d = 0; d < 4; d++) put((ex * 2 + pr) * 4 + d, pre + (d ? 'd' + d + '_' : '') + (ex ? 'pose' + ex + '_' : '') + pr, d ? wear(base, d, k) : base); }
    const src = planeBuf(k, pi, 0, 1), g = new Buf(48, 36).flat(); for (let i = 0; i < src.d.length; i++) if (src.d[i]) g.d[i] = id(lumOf(src.d[i]) < 0.3 ? '#7fb0ea' : lumOf(src.d[i]) < 0.6 ? '#b0d6fa' : '#eaf6ff');
    put(POSES * 8, 'ghostplane', g); return true;
  }
  [['bossQ', bossQueen], ['bossB', bossBeetle], ['bossR', bossRobot], ['bossS', bossSpider], ['bossC', bossCrow]].forEach(q => { add(q[0] + '0', q[1](0)); add(q[0] + '1', q[1](1)); });
  add('bossQa0', bossQueen(0, true)); add('bossQa1', bossQueen(1, true));
  add('wasp0', bee(0)); add('wasp1', bee(1));
  for (let i = 0; i < 2; i++) add('hog' + i, hog(i * Math.PI)); add('beetle0', beetle(0));
  add('hogc0', hogCloud(0)); add('hogc1', hogCloud(Math.PI));
  add('carrier0', carrier(0)); add('carrier1', carrier(1));
  add('pplane', paperPlane()); add('spider0', spiderSmall(0)); add('spider1', spiderSmall(1));
  [['cloudr', 96, 40, 0], ['cloudr2', 64, 30, 2]].forEach(q => { const c = cloudBuf(q[1], q[2], q[3]), a = id(WHT), b = id('#ffc9a4'), o = id('#9cc4e8'), n = id('#c06a8c'); for (let i = 0; i < c.d.length; i++) c.d[i] = c.d[i] === a ? b : c.d[i] === o ? n : c.d[i]; add(q[0], c); });
  add('cloud', cloudBuf(96, 40, 0)); add('cloud2', cloudBuf(64, 30, 2));
  add('acorn', acorn(false)); add('gold', acorn(true)); add('gold_e', goldGhost());
  add('heart', heart(false)); add('heart_e', heart(true)); add('nut', nut());
  mkShots(add); mkShots2(add); mkDrops(addRaw); PETS(add);
  Object.keys(ICONS).forEach(k => add('cap_' + k, capsule(k)));
  Object.keys(UICONS).forEach(k => add('ic_' + k, badge(UPC, UICONS[k])));
  SKILLS.forEach((d, k) => add('skill' + k, badge([PLANECOL[k][0], PLANECOL[k][1], PLANECOL[k][2]], d)));
  add('lock', lockIcon()); add('star1', starIcon(true)); add('star0', starIcon(false));
  for (let k = 0; k < PIL.length; k++) add('pilot' + k, portrait(k));
  Object.keys(HATS).forEach(h => { const f = B(48, 40), b = B(); HATS[h]().forEach(q => { const t = B(); q[0](t); t.outline(O); b.blit(t); }); f.blit(b, -18, 6, true); add('hat' + h, f); });
  [['moth', moth], ['mosq', mosq], ['snail', snail], ['frog', frog], ['ufo', ufo], ['firework', firework], ['dandy', dandy], ['bat', bat], ['storm', storm], ['armor', armor]].forEach(q => { add(q[0] + '0', q[1](0)); add(q[0] + '1', q[1](1)); });
  mkExtra(add);
  Object.keys(EBUL).forEach(k => { const put = (n, b) => { if (n === k) addRaw(n, b.half().halo(['#ffe3ee'])); }; K = EBUL[k]; mkShots(put); mkExtra(put); K = 1; });
  K = 1.45; Object.keys(ICONS).forEach(k => { const c = capsule(k); addRaw('pk_' + k, c.half().halo(['#fffbe6'])); }); K = 1;
  const dust = B(10, 10); dust.ell(5, 5, 4, 4, '#fff6e4'); dust.ell(6, 6, 2, 2, '#ead9bc', ['#fff6e4']); add('dust', dust);
  const spark = B(11, 11); spark.poly([[5.5, 0], [7, 4], [11, 5.5], [7, 7], [5.5, 11], [4, 7], [0, 5.5], [4, 4]], GLD); spark.ell(5.5, 5.5, 2, 2, WHT, [GLD]); add('spark', spark);
  const puff = B(14, 14); puff.ell(7, 7, 6, 6, WHT); puff.ell(8.5, 8.5, 3, 3, '#d6e6f6', [WHT]); add('puff', puff);
  const shard = B(6, 6); shard.rect(0, 0, 6, 6, FUR); shard.rect(0, 0, 4, 3, FURL); shard.rect(3, 4, 3, 2, FURD); add('shard', shard);

  // a '#' at the end: the dark shape alone (things not met yet)
  function icon(name, scale) {
    if (name.slice(-1) === '#') { const f = hiFrames[name.slice(0, -1)] || frames[name.slice(0, -1)], c = document.createElement('canvas'), g = c.getContext('2d'); c.width = f.w * scale; c.height = f.h * scale; g.imageSmoothingEnabled = false; g.drawImage(hiFrames[name.slice(0, -1)] ? hiCanvas : canvas, f.x, f.y, f.w, f.h, 0, 0, c.width, c.height); g.globalCompositeOperation = 'source-in'; g.fillStyle = 'rgba(20,10,6,.62)'; g.fillRect(0, 0, c.width, c.height); return c.toDataURL(); }
    const pm = /^pl_(\d+)_(\d+)_(?:pose(\d)_)?(\d)(?:@(\d+)\.(\d+))?$/.exec(name);
    if (pm) { const b = planeBuf(+pm[1], +pm[2], +(pm[3] || 0), +pm[4], +(pm[5] || 0), +(pm[6] || 0)), q = document.createElement('canvas'), o = document.createElement('canvas'); q.width = b.w; q.height = b.h; b.draw(q.getContext('2d'), 0, 0); o.width = b.w * scale; o.height = b.h * scale; const g = o.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(q, 0, 0, o.width, o.height); return o.toDataURL(); }
    const hi = hiFrames[name], f = hi || frames[name], c = document.createElement('canvas');
    c.width = f.w * scale; c.height = f.h * scale;
    const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    g.drawImage(hi ? hiCanvas : canvas, f.x, f.y, f.w, f.h, 0, 0, c.width, c.height);
    return c.toDataURL();
  }
  window.ART = { canvas: canvas, frames: frames, icon: icon, Buf: Buf, shots: SHOTS, tscale: TSCALE, usePlane: usePlane,
    // new power-up: badge in the menu, capsule in the air
    addPower: (name, cat, draw) => { ICONS[name] = [cat, draw]; add('cap_' + name, capsule(name)); K = 1.45; const c = capsule(name); K = 1; addRaw('pk_' + name, c.half().halo(['#fffbe6'])); },
    // new shot: drawn natively in all ten sizes
    addShot: (name, fn) => { SHOTS.push(name); add(name, fn()); for (let t = 0; t < 10; t++) { K = TSCALE[t]; const b = fn(); K = 1; addRaw(name + '_' + (t + 1), b.half().halo(RINGS[t])); } },
    addRaw: (name, b) => addRaw(name, b), poses: POSES,
    // copy of an atlas frame with extra rings around it (high-contrast bullets for colour-blind players)
    ringed: (name, src, cols) => { const f = frames[src], n = cols.length, w = f.w + n * 2, h = f.h + n * 2, im = ctx.getImageData(f.x, f.y, f.w, f.h).data, b = new Buf(w, h).flat(); for (let y = 0; y < f.h; y++) for (let x = 0; x < f.w; x++) { const i = (y * f.w + x) * 4; if (im[i + 3]) b.d[(y + n) * w + x + n] = id(toHex([im[i], im[i + 1], im[i + 2]])); } cols.forEach(c => { const q = b.d.slice(), g = (x, y) => x < 0 || y < 0 || x >= w || y >= h ? 0 : q[y * w + x], v = id(c); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!q[y * w + x] && (g(x + 1, y) || g(x - 1, y) || g(x, y + 1) || g(x, y - 1))) b.d[y * w + x] = v; }); addRaw(name, b); },
    addHull: (k, q) => { SHAPES[k] = q; }, addFx: (name, buf) => add(name, buf), addSkillIcon: (k, c, draw) => add('skill' + k, badge(c, draw)),
    kit: { B: B, YEL: YEL, STR: STR, YELD: YELD, YELL: YELL, bee: bee, eyeL: eyeL, WHT: WHT, EYE: EYE, ring: ring, crop: crop, starPts: starPts, spk: spk, id: id, O: O, BAY: BAY, nut: nut, tail: tail } };
})();
