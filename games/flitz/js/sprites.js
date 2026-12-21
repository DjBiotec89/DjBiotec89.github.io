// FLITZ – pixel art drawn in code (64x64 sprites). A tiny shape rasteriser builds every frame
// from ellipses, capsules and polygons, adds edge shading and a dark outline, then packs an atlas.
(function () {
  const ids = {}, cols = [null];
  function id(c) { if (c == null) return 0; let v = ids[c]; if (!v) { v = cols.length; ids[c] = v; cols.push(c); } return v; }
  function mk(m) { if (m == null) return null; if (m === '*') return '*'; return (Array.isArray(m) ? m : [m]).map(id); }

  class Buf {
    constructor(w, h) { this.w = w; this.h = h; this.d = new Uint16Array(w * h); }
    put(x, y, c, m) {
      if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
      const i = y * this.w + x, cur = this.d[i];
      if (m) { if (m === '*') { if (!cur) return; } else if (m.indexOf(cur) < 0) return; }
      this.d[i] = c;
    }
    get(x, y) { return (x < 0 || y < 0 || x >= this.w || y >= this.h) ? 0 : this.d[y * this.w + x]; }
    rect(x, y, w, h, col, mask) { const c = id(col), m = mk(mask); x = Math.round(x); y = Math.round(y); for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) this.put(xx, yy, c, m); return this; }
    ell(cx, cy, rx, ry, col, mask, rot) {
      const c = id(col), m = mk(mask), cs = Math.cos(rot || 0), sn = Math.sin(rot || 0), R = Math.max(rx, ry) + 1;
      for (let y = Math.floor(cy - R); y <= Math.ceil(cy + R); y++) for (let x = Math.floor(cx - R); x <= Math.ceil(cx + R); x++) {
        const dx = x + 0.5 - cx, dy = y + 0.5 - cy, u = dx * cs + dy * sn, v = -dx * sn + dy * cs;
        if (u * u / (rx * rx) + v * v / (ry * ry) <= 1) this.put(x, y, c, m);
      }
      return this;
    }
    cap(x0, y0, x1, y1, r0, r1, col, mask) {      // tapered capsule
      const c = id(col), m = mk(mask), R = Math.max(r0, r1) + 1, dx = x1 - x0, dy = y1 - y0, len = dx * dx + dy * dy || 1;
      for (let y = Math.floor(Math.min(y0, y1) - R); y <= Math.ceil(Math.max(y0, y1) + R); y++) for (let x = Math.floor(Math.min(x0, x1) - R); x <= Math.ceil(Math.max(x0, x1) + R); x++) {
        const px = x + 0.5 - x0, py = y + 0.5 - y0; let t = (px * dx + py * dy) / len; t = t < 0 ? 0 : t > 1 ? 1 : t;
        const ex = px - dx * t, ey = py - dy * t, r = r0 + (r1 - r0) * t;
        if (ex * ex + ey * ey <= r * r) this.put(x, y, c, m);
      }
      return this;
    }
    poly(pts, col, mask) {
      const c = id(col), m = mk(mask); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      pts.forEach(p => { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
      for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) {
        const px = x + 0.5, py = y + 0.5; let ins = false;
        for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const a = pts[i], b = pts[j]; if ((a[1] > py) !== (b[1] > py) && px < (b[0] - a[0]) * (py - a[1]) / (b[1] - a[1]) + a[0]) ins = !ins; }
        if (ins) this.put(x, y, c, m);
      }
      return this;
    }
    // recolour pixels of `target` that sit within n px of the shape edge in direction (dx,dy)
    rim(target, dx, dy, col, n, inside) {
      const t = mk(target), c = id(col), ins = t.concat(mk(inside) || []).concat([c]), hits = [];
      for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) {
        if (t.indexOf(this.d[y * this.w + x]) < 0) continue;
        for (let k = 1; k <= (n || 1); k++) if (ins.indexOf(this.get(x + dx * k, y + dy * k)) < 0) { hits.push(y * this.w + x); break; }
      }
      hits.forEach(i => { this.d[i] = c; });
      return this;
    }
    outline(col) {
      const c = id(col), o = new Uint16Array(this.d);
      for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (!this.d[y * this.w + x] && (this.get(x - 1, y) || this.get(x + 1, y) || this.get(x, y - 1) || this.get(x, y + 1))) o[y * this.w + x] = c;
      this.d = o; return this;
    }
    blit(src, dx, dy) { for (let y = 0; y < src.h; y++) for (let x = 0; x < src.w; x++) { const v = src.d[y * src.w + x]; if (v) this.put(x + (dx || 0), y + (dy || 0), v); } return this; }
    draw(ctx, ox, oy) {
      const im = ctx.createImageData(this.w, this.h);
      for (let i = 0; i < this.d.length; i++) { const v = this.d[i]; if (!v) continue; const s = cols[v]; im.data[i * 4] = parseInt(s.substr(1, 2), 16); im.data[i * 4 + 1] = parseInt(s.substr(3, 2), 16); im.data[i * 4 + 2] = parseInt(s.substr(5, 2), 16); im.data[i * 4 + 3] = 255; }
      ctx.putImageData(im, ox, oy);
    }
  }
  const B = (w, h) => new Buf(w || 64, h || 64);

  // ---------- palette ----------
  const O = '#4a2618', FUR = '#e07c30', FURD = '#b9571f', FURL = '#f8a455', CRM = '#ffeccb', CRMD = '#f3cd98', PNK = '#f79aa6',
    RED = '#e5423c', REDD = '#b32b30', REDL = '#ff7a66', EYE = '#2b1a20', WHT = '#ffffff', BAG = '#94602f', BAGD = '#6e4321', BAGL = '#b98146',
    GLD = '#ffd54a', GLDD = '#dc9b1c', GLDL = '#fff3a6', NOSE = '#5c2a22';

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
    const f = B(), w = B(), amber='#ffca56', low='#bd6b43', pale='#fff0a4', soft='#5e4554', frost='#e3fbef', ice='#8bbac6', edge='#3d354a';
    if (wing) {
      w.ell(25,28,12,5.2,frost,null,.24); w.ell(34,28,11,4.4,frost,null,-.34);
      w.cap(19,27,25,29,.55,.55,ice,[frost]); w.cap(34,28,41,24,.55,.55,ice,[frost]);
    } else {
      w.ell(23,23,5.8,10.5,frost,null,-.55); w.ell(35,21,5.8,10.5,frost,null,.35);
      w.cap(20,17,24,26,.55,.55,ice,[frost]); w.cap(37,15,35,24,.55,.55,ice,[frost]);
    }
    w.rim(frost,0,1,ice,1); w.outline('#576985'); f.blit(w);
    const s = B(); s.poly([[12,38],[20,34],[20,44]],soft);
    s.ell(30,39,13.2,10.4,amber); s.rim(amber,0,1,low,3); s.rim(amber,0,-1,pale,2,[low]);
    s.poly([[20,28],[25,28],[28,50],[24,50]],soft,[amber,low,pale]);
    s.poly([[28,28],[33,28],[35,49],[31,49]],soft,[amber,low,pale]);
    s.ell(39,39,8.2,9.2,amber); s.rim(amber,0,1,low,2,[soft,pale]); s.ell(37,32,4,1.2,pale,[amber]);
    s.cap(37,31,36,25,1,1,soft); s.cap(43,31,47,24,1,1,soft);
    s.ell(36,24.5,1.8,1.7,pale); s.ell(47,24,1.9,1.7,pale);
    s.ell(38.5,39,2.2,3.3,EYE); s.rect(38,37,1,1,WHT); s.ell(44,39,1.4,2.6,EYE);
    s.ell(36,44,2,1.15,'#f0a174',[amber]); s.rect(42,44,2,1,soft,[amber,low]);
    s.cap(25,47,24,51,1,1,soft); s.cap(34,47,35,52,1,1,soft);
    s.outline(edge); f.blit(s); return f;
  }

  // ---------- items ----------
  function acorn(gold) {
    const f = B(32, 32), n = gold ? GLD : FUR, nd = gold ? GLDD : FURD, nl = gold ? GLDL : FURL, c = gold ? '#f0b02c' : '#8f5c30', cd = gold ? '#c98416' : '#6b411f', cl = gold ? '#ffe07a' : '#b07c48';
    f.ell(16, 20, 8, 8.5, n); f.poly([[11, 25], [21, 25], [16, 30]], n); f.rim(n, -1, 1, nd, 2); f.ell(19, 18, 2, 4, nl, [n], 0.3); f.rect(20, 14, 1, 2, gold ? WHT : nl, [n, nl]);
    f.ell(16, 11.5, 10.5, 6, c); f.rect(5, 12, 22, 3, c); f.rim(c, 0, 1, cd, 1); for (let y = 0; y < 3; y++) for (let x = 0; x < 6; x++) f.rect(8 + x * 3 + (y % 2), 8 + y * 2, 1, 1, cd, [c]); f.ell(13, 8, 3.5, 1, cl, [c]);
    f.cap(16, 6, 17.5, 2.5, 1.3, 1, cd);
    f.outline(O); return f;
  }
  function goldGhost() { const f = acorn(true), g = B(32, 32), q = id('#2e2540'), o = id(O); for (let i = 0; i < f.d.length; i++) g.d[i] = f.d[i] ? (f.d[i] === o ? o : q) : 0; return g; }
  function heart(empty) {
    const f = B(26, 24), c = empty ? '#3a2e4a' : RED, d = empty ? '#2e2440' : REDD;
    f.ell(8, 8, 6, 6, c); f.ell(17, 8, 6, 6, c); f.poly([[2.5, 10], [22.5, 10], [12.5, 21]], c); f.rim(c, 0, 1, d, 2); f.rim(c, 1, 0, d, 1);
    if (!empty) { f.ell(6.5, 6, 2.2, 1.6, '#ffb0a4', [c], -0.6); f.rect(9, 9, 1, 1, '#ffb0a4', [c]); }
    f.outline(O); return f;
  }
  function nut() { const f = B(14, 14); f.ell(7, 7, 4.6, 5, FUR); f.rim(FUR, -1, 1, FURD, 1); f.rect(8, 4, 1, 2, FURL, [FUR]); f.ell(7, 3.4, 4.6, 2, '#8f5c30', [FUR, FURD, FURL]); f.outline(O); return f; }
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
  function ring(b, cx, cy, rx, ry, t, col) { const c = id(col); for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) { const dx = (x + 0.5 - cx), dy = (y + 0.5 - cy), o = dx * dx / (rx * rx) + dy * dy / (ry * ry), i = dx * dx / ((rx - t) * (rx - t)) + dy * dy / ((ry - t) * (ry - t)); if (o <= 1 && i > 1) b.d[y * b.w + x] = c; } return b; }
  function starPts(cx, cy, R1, R2, n, rot) { const p = []; for (let i = 0; i < n * 2; i++) { const a = (rot || -Math.PI / 2) + i * Math.PI / n, r = i % 2 ? R2 : R1; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } return p; }
  const MET = '#b9b6ca', METD = '#84809a', METL = '#ecebf5';

  const PLANECOL = [['#df5548', '#ff9a6e', '#87354a', '#fff0c8', '#deb17e'], ['#468fca', '#8bdaee', '#284f82', '#c5f3ee', '#75b2d3'], ['#62ae62', '#b5dc75', '#365d54', '#fff0b0', '#d1a35e'], ['#e7a43f', '#ffe389', '#a95c41', '#fff4cc', '#e3ac67'], ['#8963d1', '#c9a7ff', '#4c407f', '#9dece5', '#569fbd']];
  // A common pivot keeps the original sight line/hitboxes; geometry and trim identify each airframe.
  const FRAMES = [
    { tail: [[4,27],[15,22],[23,26],[30,44],[8,49]], body: [[10,44],[26,40],[34,38],[67,37],[79,44],[79,56],[72,61],[29,62],[14,56]], wing: [[34,50],[66,50],[57,59],[47,64],[27,63],[23,58]], nose: 11, mark: 'acorn' },
    { tail: [[5,32],[14,27],[22,30],[28,43],[8,48]], body: [[9,45],[25,40],[32,37],[67,37],[81,43],[84,49],[79,59],[67,64],[30,63],[15,58]], wing: [[31,51],[69,53],[68,59],[56,65],[31,65],[24,61]], nose: 13, mark: 'shield' },
    { tail: [[5,33],[9,22],[16,25],[29,45],[11,49]], body: [[8,45],[25,42],[37,39],[68,38],[78,43],[81,49],[74,56],[56,59],[30,59],[15,54]], wing: [[41,47],[66,51],[61,57],[39,65],[18,64],[31,57]], nose: 8, mark: 'leaf' },
    { tail: [[5,35],[9,26],[18,27],[31,44],[10,48]], body: [[9,45],[30,41],[42,38],[67,38],[79,42],[83,47],[79,54],[70,57],[32,58],[15,54]], wing: [[44,47],[70,48],[60,55],[24,64],[17,60],[20,56]], nose: 8, mark: 'bolt' },
    { tail: [[4,34],[10,21],[20,25],[28,44],[8,48]], body: [[7,46],[23,42],[35,38],[66,36],[78,41],[86,47],[81,56],[70,61],[31,61],[15,57]], wing: [[38,47],[71,49],[64,60],[53,65],[20,65],[26,57]], nose: 10, mark: 'star' }
  ];
  const INK = '#291d32', STEEL = '#a9bfd0', STEELD = '#536780', STEELL = '#ebf6ed', GLASS = '#9cdee1', GLASSD = '#426c88';
  function airMark(b, k, x, y, light, dark) {
    if (k === 'acorn') {
      b.ell(x, y + 1, 3, 3.2, light); b.ell(x, y - 1.6, 4, 1.6, dark);
      b.rect(x - 3, y - 2, 6, 1, light); b.rect(x, y - 4, 1, 1, light);
    } else if (k === 'shield') {
      b.poly([[x,y-4],[x+4,y-3],[x+4,y+1],[x,y+5],[x-4,y+1],[x-4,y-3]],light);
      b.rect(x - 1, y - 2, 2, 5, dark); b.rect(x - 2, y, 4, 1, dark);
    } else if (k === 'leaf') {
      b.ell(x,y,5,2.4,light,null,-0.58); b.cap(x-4,y+3,x+4,y-3,.5,.5,dark);
    } else if (k === 'bolt') {
      b.poly([[x-1,y-5],[x+3,y-5],[x+1,y-1],[x+5,y-1],[x-2,y+5],[x,y+1],[x-4,y+1]],light);
    } else b.poly(starPts(x, y, 5, 2, 4), light);
  }
  function plane(c, prop, pilot, model, pose = 0) {
    const f = B(96, 72), C = c[0], CL = c[1], CD = c[2], W = c[3], WD = c[4], d = FRAMES[model];
    const t = B(96, 72);
    t.poly(d.tail, C); t.rim(C, 0, -1, CL, 2); t.rim(C, 1, 1, CD, 2, [CL]);
    t.poly([[5,31],[13,31],[22,47],[7,49]], CD, [C,CL]); t.cap(9,32,20,32,1,1,W,[C,CL,CD]);
    t.poly([[3,42],[20,40],[27,45],[13,49],[3,48]], CD); t.cap(6,43,19,42,.7,.7,CL,[CD]);
    t.outline(INK); f.blit(t);
    const gear = B(96,72);
    if (model === 1) {
      gear.cap(28,53,38,63,2,2,STEELD); gear.cap(62,54,58,62,2,2,STEELD);
      gear.cap(27,65,58,65,3.8,4.1,CD); gear.cap(27,64,57,64,1.8,1.8,CL);
      gear.rect(27,66,29,1,W,[CD]);
    } else if (model === 4) {
      gear.poly([[26,55],[52,55],[61,62],[51,66],[24,65],[19,61]],CD);
      gear.cap(23,62,46,63,1.6,1.6,W); gear.rect(28,65,18,1,WD,[CD]);
    } else {
      gear.cap(42,55,38,63,1.8,1.8,STEELD); gear.ell(37,65.8,5.2,4.8,INK);
      gear.ell(37,65.4,3.6,3.3,STEELD); gear.ell(36.5,65,1.5,1.5,STEELL);
    }
    gear.outline(INK); f.blit(gear);
    const lip = B(96,72); lip.cap(32,39,64,38,4,3,INK);
    lip.cap(34,37,62,37,1.5,1.5,WD); f.blit(lip);
    if (!pilot) f.blit(crewTail(0, false));
    const flightCrew = window.CREW_ART;
    f.blit(flightCrew?.cockpitBuf ? flightCrew.cockpitBuf(pilot || 0, pose, Buf) : pilotHead(pilot || 0, prop ? 0 : 1), 6, 0);
    const glass = B(96,72);
    glass.poly(model === 4 ? [[62,27],[72,33],[75,40],[57,40]] : [[62,26],[68,29],[73,40],[57,40]], GLASSD);
    glass.poly([[62,29],[66,30],[70,38],[59,38]], GLASS);
    glass.cap(64,31,62,36,.8,.8,STEELL,[GLASS]); glass.outline(INK); f.blit(glass);
    const b = B(96,72); b.poly(d.body,C);
    b.rim(C,0,1,CD,5); b.rim(C,0,-1,CL,2,[CD]); b.rim(C,-1,1,CD,1,[CL]);
    b.cap(17,48,76,46,1.7,1.7,W,[C,CL,CD]); b.cap(18,50,75,48,.75,.75,WD,[C,CL,CD,W]);
    b.ell(34,46,7,7,CD,[C,CL,CD,W,WD]); b.ell(34,45,6.6,6.3,INK,[C,CL,CD,W,WD]); b.ell(34,45,5.7,5.1,CD,[INK]);
    airMark(b,d.mark,34,45,W,CL);
    b.rect(55,42,3,2,STEELL,[C,CL]); b.rect(60,42,2,2,WD,[C,CL]);
    b.rect(64,54,3,1,WD,[C,CD]); b.rect(69,54,2,1,WD,[C,CD]);
    b.outline(INK); f.blit(b);
    const wing = B(96,72); wing.poly(d.wing, W); wing.rim(W,0,1,WD,3); wing.rim(W,0,-1,STEELL,1,[WD]);
    const stripe = model === 0 ? [[40,48],[47,48],[44,65],[37,65]] : model === 1 ? [[34,50],[39,50],[38,67],[32,67]] : [[41,49],[46,49],[32,66],[25,66]];
    wing.poly(stripe,C,[W,WD,STEELL]); wing.poly(stripe,CL,[C]);
    wing.cap(44,56,56,55,.65,.65,WD,[W,STEELL]);
    if (model === 4) wing.cap(48,62,57,59,1,1,STEELL,[W,WD]);
    if (model === 2 || model === 3) wing.ell(28,60,1.4,1.4,CD,[W,WD]);
    wing.outline(INK); f.blit(wing);
    const nose = B(96,72);
    nose.ell(76,49,6.8,d.nose,STEELD); nose.ell(75,48,5.4,d.nose - 1,STEEL);
    nose.rim(STEEL,0,1,STEELD,3); nose.ell(74,44,2,3.4,STEELL,[STEEL]);
    nose.rect(77,44,2,2,STEELD,[STEEL]); nose.rect(77,51,2,2,STEELD,[STEEL]);
    nose.outline(INK); f.blit(nose);
    const p = B(96,72);
    if (prop) {
      p.poly([[85,48],[83,35],[84,27],[88,27],[89,34],[89,48]], '#af704f');
      p.poly([[87,50],[92,61],[92,68],[88,70],[86,64],[85,50]], '#af704f');
      p.rect(85,27,3,4, W, ['#af704f']); p.rect(89,65,3,4,W,['#af704f']);
      p.cap(85,33,86,46,.6,.6,'#eab681',['#af704f']); p.cap(88,53,91,64,.6,.6,'#6e4350',['#af704f']);
      p.outline(INK);
    } else {
      p.cap(87,28,89,41,1.2,1.2,STEEL); p.cap(88,56,90,68,1.2,1.2,STEEL);
      p.cap(85,35,85,46,.7,.7,STEELL); p.cap(91,51,91,61,.7,.7,STEELL);
    }
    f.blit(p);
    const hub = B(96,72); hub.ell(86.5,49,4.9,4.3,C); hub.ell(86.7,48,3.6,2.4,CL,[C]);
    hub.rect(87,47,2,1,STEELL,[CL]); hub.outline(INK); f.blit(hub);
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
  // ---- Boss cast: draw into the original hit-box-aligned 128x112 frames.
  // Each pair has the same central mass; wings, limbs and costume move around it.
  function bossQueen(fr) {
    const f = B(128, 112), w = B(128, 112), O = '#47303a', amber = '#f1ad43', gold = '#ffd17b', honey = '#bb6633', plum = '#713d67', cream = '#fff0bf';
    // Petal-like wings on distinct up/down strokes, with amber veins.
    const wings = fr
      ? [[[74,48],[68,15],[86,7],[99,16],[93,38]], [[91,51],[103,17],[117,15],[124,24],[115,44]]]
      : [[[77,46],[79,25],[100,21],[112,33],[98,47]], [[92,49],[108,33],[121,37],[123,49],[111,56]]];
    wings.forEach((wing,i) => { const tip=wing[2], tint=i?'#cbf0df':'#f3fff0'; w.poly(wing,tint); w.cap(wing[0][0]+2,wing[0][1]-2,tip[0]-2,tip[1]+3,1.2,.75,'#84c4b2',[tint]); w.ell(tip[0]+3,tip[1]+5,3,1.3,'#ffffff',[tint],.3); });
    w.outline('#527c70'); f.blit(w);
    const b=B(128,112);
    b.poly([[63,63],[82,38],[104,40],[118,51],[125,72],[109,91],[80,94],[62,83]],plum);
    b.poly([[70,55],[88,42],[106,47],[118,62],[109,78],[87,84],[72,74]],'#b76078'); 
    b.poly([[82,48],[94,45],[105,51],[103,66],[92,72],[81,64]],amber);
    b.ell(91,54,7,3,gold,[amber],-.4);
    b.poly([[101,76],[112,66],[121,71],[113,82],[104,87]],'#e69383');
    b.cap(70,85,fr?62:66,fr?100:96,3,2,honey); b.cap(91,87,fr?91:96,fr?97:101,3,2,honey);
    b.ell(66,75,20,19,honey); b.ell(61,71,16,14,amber); b.ell(57,66,7,3,gold,null,-.4);
    b.poly([[75,75],[82,80],[75,86],[69,81]],cream);
    b.outline(O); f.blit(b);
    const h=B(128,112), y=fr?1:0;
    h.cap(31,47+y,17,28-y,2,2,plum); h.ell(16,26-y,4,4,plum); h.cap(48,42+y,52,21+y,2,1.8,plum); h.ell(52,19+y,3.5,3.5,plum);
    h.ell(39,65+y,25,24,amber); h.rim(amber,0,1,honey,4);
    h.ell(32,71+y,18,13,gold,[amber,honey]); h.ell(19,73+y,5,3,'#ef9979'); 
    h.poly([[20,46+y],[21,35+y],[29,41+y],[35,29+y],[42,39+y],[50,32+y],[50,45+y]],cream);
    h.ell(33,41+y,4,4,'#e68877'); h.rect(30,39+y,3,2,'#ffcdab');
    h.ell(30,62+y,8,10,'#fff7df'); h.ell(27,63+y,4.7,6.8,O); h.rect(25,58+y,2,3,'#ffffff');
    h.ell(48,62+y,7,9,'#fff7df'); h.ell(45,63+y,4,5.7,O); h.rect(43,59+y,2,2,'#ffffff');
    h.cap(23,53+y,37,55+y,1.7,1.7,plum); h.cap(44,55+y,53,51+y,1.5,1.5,plum);
    if(fr){h.ell(36,77+y,7,4,O); h.ell(35,79+y,3.5,1.7,'#ea8b85',[O]);}else{h.cap(31,74,42,77,1.4,1.2,O); h.rect(33,75,5,2,cream,[O]);}
    h.outline(O); f.blit(h); return f;
  }

  function bossBeetle(fr) {
    const f=B(128,112), l=B(128,112), O='#26363c', jade='#45877d', dark='#305754', pale='#8ac3a3', copper='#cf8955', light='#ffd397', steel='#cedecc';
    // A flying pan-backed beetle with oven mitts and whisk feelers.
    l.ell(87,fr?34:44,25,fr?16:6,'#bdeddd',null,-.23);
    l.ell(105,fr?31:47,16,fr?9:5,'#ecffe6',null,.1);
    l.cap(89,42,fr?103:119,fr?27:44,1.2,.7,'#73aca4');
    l.cap(67,84,59,fr?100:94,3.4,2.3,dark); l.cap(96,85,102,fr?95:103,3.4,2.3,dark);
    l.outline(O); f.blit(l);
    const shell=B(128,112);
    shell.cap(104,53,121,45,6.3,4.1,dark); shell.cap(107,51,122,43,1.4,1.4,pale);
    shell.ell(81,68,38,29,dark); shell.ell(79,65,34,24,jade); shell.ell(79,64,28,19,'#6dab8c');
    shell.ell(77,63,24,16,'#a7c09a'); shell.ell(76,64,21,14,'#668879');
    shell.cap(61,59,84,54,1.1,1.1,'#a7c09a'); shell.cap(64,70,88,65,1.1,1.1,'#a7c09a');
    shell.ell(88,60,8,5,copper,null,.3); shell.ell(88,59,5,2,light,[copper],.3);
    shell.ell(98,74,4,3,steel,null,-.4); shell.ell(94,80,2,2,steel);
    shell.outline(O); f.blit(shell);
    const h=B(128,112), y=fr?2:0;
    h.cap(23,58,10,34-y,2,1.5,dark); h.ell(10,30-y,5,9,steel,null,-.48); h.cap(8,24-y,10,36-y,.8,.8,dark);
    h.cap(31,51,29,34+y,1.7,1.5,dark); h.ell(29,30+y,3.3,4,steel);
    h.ell(34,69+y,20,20,jade); h.rim(jade,0,1,dark,4);
    h.ell(31,51+y,19,10,'#fff0d0'); h.ell(23,41+y,9,8,'#fff0d0'); h.ell(34,37+y,10,10,'#fff0d0'); h.ell(45,42+y,8,7,'#fff0d0');
    h.cap(19,53+y,45,50+y,1.8,1.8,'#bdbd98');
    h.ell(24,64+y,7,9,'#fff4d2'); h.ell(21,64+y,4,6,O); h.rect(19,60+y,2,2,'#ffffff');
    h.ell(40,63+y,6,8,'#fff4d2'); h.ell(38,63+y,3.3,5.3,O);
    h.cap(18,56+y,29,58+y,1.5,1.6,dark);
    h.ell(24,77+y,7,4,O); h.rect(20,75+y,7,2,'#ffe0a6',[O]);
    const my=fr?79:91;
    h.cap(51,77,40,my,4,4,dark); h.ell(36,my,8,6,copper,null,-.4); h.ell(32,my-3,4,4,light); h.cap(37,my-4,41,my+2,1,1,light);
    h.outline(O); f.blit(h); return f;
  }

  function bossRobot(fr) {
    const f=B(128,112), O='#302e50', shell='#60798c', teal='#63b9aa', deep='#3c6872', mint='#a6e9c2', brass='#d69b52', gold='#ffe29b', scarlet='#d57264';
    // Wind-up music-box wrestler: turning key, sprung limbs, flickering enamel face.
    const k=B(128,112);
    k.cap(94,59,110,54,4,2.7,brass);
    ring(k,113,50,fr?9:5,8,2.5,gold); ring(k,116,61,fr?5:8,6,2.1,brass);
    k.outline(O); f.blit(k);
    const l=B(128,112);
    [[51,fr?97:90,fr?47:42],[82,fr?89:98,fr?90:86]].forEach(([x,y,end],i)=>{
      for(let t=0;t<5;t++){let a=t/4; l.cap(x-5+a*5,81+t*3,end+6-a*4,81+t*3,1.1,1.1,i?shell:deep);}
      l.cap(x,y,end,y+4,5,5,scarlet); l.cap(x-3,y-1,end+3,y+2,1.4,1.4,gold);
    });
    const ay=fr?49:67;
    l.cap(49,64,30,ay,6,5,brass); l.ell(29,ay,7,7,deep);
    l.cap(31,ay,fr?17:22,ay+3,4.4,4,scarlet); l.ell(fr?15:20,ay+3,7,6,scarlet);
    l.ell(fr?13:17,ay+1,4,2,gold);
    l.outline(O); f.blit(l);
    const b=B(128,112);
    b.poly([[45,54],[87,51],[101,60],[96,84],[82,92],[49,89],[39,81]],deep);
    b.poly([[48,52],[84,51],[91,57],[88,80],[80,84],[46,81],[40,71],[41,59]],teal);
    b.poly([[50,58],[78,57],[84,62],[81,75],[50,74],[46,68]],O);
    b.poly([[50,59],[76,58],[80,62],[78,71],[51,70],[49,67]],deep);
    for(let i=0;i<5;i++){const h=fr?[5,3,6,2,4][i]:[2,5,3,5,2][i]; b.rect(53+i*5,68-h,2,h,i%2?gold:mint);}
    b.ell(48,77,2,1.7,gold); b.ell(83,78,2,1.7,gold); b.ell(91,62,2,2,brass);
    b.outline(O); f.blit(b);
    const h=B(128,112), y=fr?-1:1;
    h.cap(69,20+y,fr?76:67,8+y,2.2,1.5,brass); h.ell(fr?76:67,7+y,4,4,scarlet);
    h.poly([[49,22+y],[72,17+y],[88,25+y],[91,38+y],[83,53+y],[55,54+y],[44,44+y],[42,33+y]],brass);
    h.poly([[48,23+y],[68,20+y],[83,24+y],[84,36+y],[76,48+y],[51,48+y],[44,39+y],[44,31+y]],gold);
    h.poly([[48,30+y],[71,28+y],[79,33+y],[77,42+y],[51,44+y],[47,40+y]],O);
    h.cap(53,35+y,58,37+y,2.3,2.3,mint); h.cap(67,36+y,73,32+y,2.1,1.8,mint);
    h.rect(52,33+y,2,2,'#ffffff'); h.rect(72,31+y,2,2,'#ffffff');
    if(fr){h.ell(58,48+y,4,2.5,O); h.rect(56,46+y,3,1,'#fff3db',[O]);}else{h.cap(54,46+y,64,48+y,1.2,1.2,O);}
    h.ell(87,34+y,6,7,shell); h.ell(87,32+y,3,3,teal);
    h.outline(O); f.blit(h); return f;
  }

  function bossSpider(fr) {
    const f=B(128,112), l=B(128,112), O='#261e3a', ink='#453655', plum='#805476', lilac='#b186aa', ice='#b4e2dc', cream='#ffedc5', thread='#e5cdad';
    // Cellar sewing-spool spider: eight rocking legs and a mended bobbin shell.
    const d=fr?1:-1;
    l.cap(68,3,69,33,1,1,ice);
    const knees=[[23,26,8,39],[17,43,5,63],[19,71,5,88],[33,86,24,104],[100,25,119,38],[110,44,122,62],[106,71,123,88],[95,87,107,105]];
    knees.forEach(([x,y,fx,fy],i)=>{
      const sign=i%2?d:-d, yy=y+sign*5, end=fy+sign*3;
      l.cap(i<4?53:77,57,x,yy,5.3,4,ink);l.cap(x,yy,fx,end,4,2.8,ink);
      l.cap(x,yy-1,fx+1,end-1,1.6,1.1,lilac,[ink]); l.ell(x,yy,3.2,3.5,plum);
      l.cap(fx,end-2,fx+(i<4?4:-4),end-1,2,1.6,thread);
    });
    l.outline(O); f.blit(l);
    const b=B(128,112);
    b.ell(72,57,31,31,ink); b.ell(71,54,27,26,plum); b.ell(73,51,20,23,'#935a68');
    b.poly([[65,30],[83,34],[93,51],[85,72],[66,79],[56,62],[59,42]],'#ad777b');
    for(let i=0;i<6;i++){ const x=61+i*5, y=38+i*6; b.cap(x,y,x+4,y+4,1.25,1.25,thread,['#ad777b']); }
    b.cap(68,40,84,64,1.2,1.2,'#6b4458',['#ad777b']);
    b.ell(88,49,4,4,'#e3c99b'); b.ell(87,48,1.4,1.4,O); b.ell(89,51,1.4,1.4,O);
    b.ell(52,65,23,21,plum); b.rim(plum,0,1,ink,3,['#935a68','#ad777b']);
    b.ell(42,62,8,9,cream); b.ell(39,62,4,6.2,O); b.rect(37,58,2,2,'#ffffff');
    b.ell(61,63,7,8,cream); b.ell(58,63,3.8,5.6,O); b.rect(57,59,2,2,'#ffffff');
    b.ell(48,50,3.5,3.7,ice); b.ell(58,51,2.8,3.2,ice); b.rect(46,49,2,2,O); b.rect(57,50,2,2,O);
    b.ell(36,69,4.8,2.5,'#eab0a8'); b.ell(65,70,4,2,'#eab0a8');
    if(fr){b.ell(49,76,8,5.4,O); b.poly([[44,74],[48,74],[46,79]],cream); b.poly([[51,74],[56,74],[54,79]],cream);}
    else{b.cap(43,76,56,75,1.5,1.5,O); b.rect(47,76,3,2,ice,[O]);}
    b.outline(O); f.blit(b);return f;
  }

  function bossCrow(fr) {
    const f=B(128,112), back=B(128,112), O='#272c4b', darkest='#33395a', navy='#465978', sky='#728aa4', butter='#ffd985', gold='#d39959', scarf='#cd7459', sun='#ffac76';
    // Rooftop aviator: dark feather silhouette, brass goggles, and a flying red scarf.
    const yy=fr?1:-1;
    back.poly([[93,58],[116,42+yy*4],[124,47+yy*3],[114,59],[126,60],[121,67],[107,73],[118,79],[117,84],[99,80]],darkest);
    back.cap(98,67,120,48+yy*3,1,1,navy);
    back.cap(59,85,55,fr?95:102,3,2,gold); back.cap(82,85,82,fr?102:96,3,2,gold);
    back.cap(50,fr?94:102,60,fr?96:102,2,1.6,butter); back.cap(77,fr?102:96,88,fr?103:97,2,1.6,butter);
    back.outline(O); f.blit(back);
    const b=B(128,112); b.ell(73,65,34,27,navy); b.rim(navy,0,1,darkest,4);
    b.ell(62,72,17,12,sky,[navy,darkest]); b.cap(57,72,66,70,1,1,'#a4b7b9',[sky]); b.cap(58,77,66,75,1,1,'#a4b7b9',[sky]);
    const wing=fr ? [[59,57],[74,34],[95,17],[98,25],[109,22],[112,28],[106,47],[91,64],[76,75]]
                  : [[58,59],[84,57],[103,68],[114,79],[108,81],[113,89],[105,91],[89,84],[78,78]];
    b.poly(wing,navy); b.poly(fr?[[69,56],[93,30],[105,30],[91,52],[78,64]]:[[66,64],[83,62],[105,76],[101,81],[79,72]],sky);
    b.cap(75,65,fr?96:100,fr?43:77,1.4,1.2,darkest,[navy,sky]);
    b.cap(78,68,fr?96:92,fr?50:79,1.1,1.1,darkest,[navy,sky]);
    // Scarf stays low contrast against pink projectiles.
    b.cap(43,61,74,62,5,4.2,scarf); b.cap(47,59,65,60,1.4,1.4,sun);
    b.poly([[61,62],[77,61],[94,fr?47:69],[103,fr?46:72],[99,fr?52:80],[89,fr?56:78],[68,69]],scarf);
    b.cap(65,65,91,fr?51:73,1.2,1.2,sun,[scarf]);
    b.outline(O); f.blit(b);
    const h=B(128,112), y=fr?1:0;
    h.poly([[24,31+y],[25,19+y],[33,27+y],[40,15+y],[44,24+y],[55,20+y],[52,34+y]],navy);
    h.ell(37,47+y,23,21,navy); h.rim(navy,0,1,darkest,3);
    h.poly([[9,50+y],[28,45+y],[28,57+y],[18,59+y],[6,56+y]],gold);
    h.poly([[9,50+y],[27,46+y],[23,52+y],[12,54+y]],butter);
    h.cap(10,55+y,25,54+y,1.1,1,O);
    h.cap(22,37+y,53,33+y,2.7,2.3,darkest);
    h.ell(31,41+y,11,9,gold,null,-.12); h.ell(30,41+y,8,6.7,O); h.ell(29,40+y,6,4.6,'#83bebf'); h.ell(27,42+y,2.8,3.5,O);
    h.rect(26,38+y,3,2,'#e8ffe9'); h.ell(49,37+y,7,6,gold); h.ell(48,37+y,4,3.6,'#83bebf');
    h.rect(35,50+y,4,2,'#a9b7b6'); h.ell(39,56+y,4,2.5,sun); 
    h.outline(O); f.blit(h); return f;
  }
  // Distinct world marks carry through both animation poses without changing collision geometry.
  function queenRoyal(fr) {
    const f = bossQueen(fr), cape = B(128,112), a = fr ? 3 : 0;
    cape.poly([[43,65],[53,61],[88,73+a],[111,81+a],[105,88+a],[91,94+a],[62,87],[43,82]], '#9f4e68');
    cape.poly([[44,68],[53,63],[85,75+a],[103,85+a],[94,88+a],[63,83]], '#e28b88');
    cape.cap(52,68,94,86+a,1.2,1.2,GLDL,['#e28b88','#9f4e68']);
    cape.cap(61,86,91,92+a,.8,.8,'#f5bc6b',['#e28b88','#9f4e68']);
    cape.ell(52,71,4.1,4.1,GLD); cape.ell(51,70,1.9,1.9,GLDL,[GLD]);
    cape.outline(INK); f.blit(cape);
    const jewels = B(128,112);
    [[29,35],[39,32],[46,36]].forEach(([x,y],i) => {
      jewels.poly([[x,y-3],[x+2,y],[x,y+3],[x-2,y]], i===1 ? '#a5efda' : GLDL);
      jewels.rect(x,y-1,1,1,STEELL);
    });
    f.blit(jewels); return f;
  }
  function beetleChef(fr) {
    const f = bossBeetle(fr), cap = B(128,112), rim = '#5a526e', milk = '#fff1d0', s = '#d2aeb1', hl = '#fffbec';
    // Padded toque and striped band read as a kitchen rival at normal game scale.
    cap.ell(29,34,10,10,milk); cap.ell(40,24,13,12,milk); cap.ell(52,31,11,10,milk);
    cap.poly([[23,34],[60,32],[54,47],[28,47]],milk); cap.rim(milk,0,1,s,3); cap.rim(milk,0,-1,hl,2,[s]);
    cap.poly([[26,40],[55,39],[53,45],[29,46]],'#bb585d',[milk,s,hl]);
    for (let x=30;x<=51;x+=5) cap.cap(x,39,x+2,45,1,1,'#fda983',['#bb585d']);
    cap.outline(rim); f.blit(cap);
    const shell = B(128,112);
    shell.poly([[60,49],[81,44],[98,53],[100,68],[86,78],[67,73],[56,62]], '#534164');
    shell.poly([[61,51],[81,47],[95,55],[95,67],[86,74],[69,71],[59,62]], '#d591aa');
    shell.poly([[63,53],[79,50],[93,57],[92,62],[68,62]], '#f4b7b4',['#d591aa']);
    shell.ell(77,63,6.4,4.7,'#fff0cc'); shell.ell(78,62,3.1,2.9,'#f5bc6b',['#fff0cc']);
    shell.rect(73,62,2,1,STEELL,['#fff0cc']); shell.rect(81,65,5,1,'#a45479',['#d591aa']);
    shell.outline(INK); f.blit(shell); return f;
  }
  function toasterBoss(fr) {
    const f = bossRobot(fr), b = B(128,112), edge='#35354d', c='#e78c58', c2='#ba6257', light='#ffcca0', cream='#fff0d2', chrome='#adcbcd';
    b.poly([[38,53],[43,49],[91,49],[99,53],[99,93],[94,97],[41,97],[37,92]],c);
    b.rim(c,0,1,c2,4); b.rim(c,1,0,c2,4); b.rim(c,0,-1,light,2,[c2]);
    b.rect(44,56,47,26,edge); b.rect(46,58,43,22,'#62617d'); b.rect(48,60,39,18,fr ? '#fba56b' : '#a46368');
    b.poly([[51,75],[51,67],[55,63],[63,63],[67,68],[67,75]],cream);
    b.poly([[67,75],[67,67],[71,63],[79,63],[83,67],[83,75]],cream);
    b.rect(54,72,10,2,'#edb177'); b.rect(70,72,10,2,'#edb177');
    b.ell(54,89,4,4,edge); b.ell(54,88.5,2.8,2.5,chrome); b.rect(53,87,1,2,STEELL,[chrome]);
    b.ell(76,89,3.4,3.4,edge); b.ell(76,88.5,2.3,2.3,fr ? GLD : GLDD);
    b.rect(84,87,6,2,cream); b.rect(84,91,6,1,c2);
    b.outline(edge); f.blit(b);
    const vents = B(128,112);
    for (let i=0;i<4;i++) { vents.rect(42+i*11,17,5,2,edge); vents.rect(42+i*11,19,5,1,chrome); }
    f.blit(vents); return f;
  }
  function silkBoss(fr) {
    const f = bossSpider(fr), b = B(128,112), violet='#a18ac4', shadow='#564777', pearl='#eae7f1';
    b.poly([[43,29],[57,18],[73,18],[88,29],[77,39],[62,37],[49,38]],shadow);
    b.cap(44,29,57,20,1,1,violet,[shadow]); b.cap(57,20,74,20,1,1,violet,[shadow]);
    b.cap(74,20,87,29,1,1,violet,[shadow]); b.poly([[57,24],[65,19],[73,24],[68,34],[60,35]],'#60adae');
    b.poly([[58,24],[65,21],[70,24],[65,27]],'#a9f1d2');
    b.rect(61,24,2,2,STEELL); b.outline(INK); f.blit(b);
    const l = B(128,112), y = fr ? 1 : 0;
    [[12,66-y],[24,80+y],[39,89],[116,66+y],[104,80-y],[89,89]].forEach(([x,y]) => {
      l.ell(x,y,2.4,2.4,shadow); l.rect(x-1,y-1,2,1,pearl,[shadow]);
    });
    f.blit(l); return f;
  }
  function duskCrow(fr) {
    const f = bossCrow(fr), b = B(128,112);
    b.poly([[24,24],[28,16],[39,11],[50,12],[58,19],[59,25],[65,27],[59,31],[29,29],[19,28]],'#33445f');
    b.poly([[28,19],[39,13],[50,14],[54,20],[30,23]],'#526e8c');
    b.poly([[24,24],[58,22],[61,26],[31,28],[20,27]],'#dab67a');
    b.ell(41,21,4,3.1,'#ffe5a0'); b.poly(starPts(41,21,3,1.15,4),'#8c5f67');
    b.outline(INK); f.blit(b);
    const s = B(128,112), d = fr ? -5 : 5;
    s.poly([[32,58],[46,58],[59,55],[67,59],[62,63],[75,65+d],[61,73+d],[50,68],[37,69]],'#aa5f6b');
    s.cap(36,61,59,58,1.2,1.2,'#f2a48c',['#aa5f6b']); s.ell(55,63,4.5,3.2,'#7f4c64');
    s.outline(INK); f.blit(s); return f;
  }
  // ---- shots, helper, effects
  function mkShots(add) {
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
  const CAT = { w: ['#ea5a4e', '#ff9484', '#b03a36'], p: ['#3f8fe0', '#8cc2f8', '#2b63a8'], i: ['#f2b12c', '#ffdc80', '#b87d14'] };
  const ICONS = {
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
  function capsule(k) { return badge(CAT[ICONS[k][0]], ICONS[k][1]); }

  // =====================================================================================
  // premium expansion: pilots, 10 new enemies, extra shots/effects, 20 new capsules, UI icons
  // =====================================================================================
  const TEAL = '#4fc8c0', TEALD = '#2e9490', TEALL = '#a6f0e6', BLU = '#3f86e8', BLUD = '#2a5aa8', ORG = '#ff9a3c';
  const EP = '#ff4f8a', EPD = '#c42a64', EPO = '#5a1030';          // enemy bullet family
  // cute eye looking left: dark ellipse + highlights
  function eyeL(b, x, y, rx, ry, m) { b.ell(x, y, rx, ry, EYE, m); b.rect(Math.floor(x - rx * 0.5), Math.floor(y - ry * 0.6), rx >= 2.5 ? 2 : 1, rx >= 2.5 ? 2 : 1, WHT, [EYE]); if (rx >= 2.5) b.rect(Math.round(x + rx * 0.1), Math.round(y + ry * 0.35), 1, 1, WHT, [EYE]); }

  // FLITZ crew: shared warm outlines and expressive faces; design landmarks stay
  // legible in both the 64px hangar sprite and the open 96px aircraft cockpit.
  const CREW = [
    ['#c96936','#8a4030','#f6a65b','#ffe4aa','#dfa268','#de3040','#941f37','#ff7560'],
    ['#9097ac','#555976','#c7c7d3','#fff2ce','#dcbd9c','#439990','#22645f','#8bd2b7'],
    ['#96603e','#593628','#d4a272','#ffdfac','#c18861','#4382ad','#275178','#85c9de'],
    ['#e8ad45','#b76e3b','#ffee91','#fff2c3','#e6bf74','#a65e9f','#753f75','#ee9fd0'],
    ['#e2b98a','#ab714d','#f7dcb0','#fff1cc','#dfb583','#547cad','#374d79','#96c5ef']
  ];
  const CREW_INK='#442535', CREW_EYE='#2e1c2a', CREW_PINK='#ef8c87';
  function crewFace(k) {
    const f=B(), [c,d,l,m,md]=CREW[k];
    // Ears and tufts are drawn before the cheek mass, never over the eyes.
    if(k===0){
      f.poly([[29,17],[28,9],[30,3],[36,4],[42,12],[42,19]],c);
      f.poly([[46,15],[47,7],[52,2],[56,3],[58,7],[56,17]],c);
      f.ell(34,10.5,2.6,4.3,CREW_PINK,[c],-.32); f.ell(52.6,8.6,2.4,4.2,CREW_PINK,[c],.25);
      f.rect(30,6,1,4,l,[c]); f.rect(55,5,1,3,l,[c]);
    } else if(k===1){
      f.ell(31,10,9,9,c); f.ell(53,8,8,7.5,c);
      f.ell(31.6,10,6,6,CREW_PINK,[c]); f.ell(53.5,8.6,4.9,5,CREW_PINK,[c]);
      f.ell(30,7.6,2.6,2.5,'#ffc4a4',[CREW_PINK]); f.rect(52,5,3,2,'#ffc4a4',[CREW_PINK]);
    } else if(k===2){
      f.ell(31,11,6.8,6.5,c); f.ell(53,9,6.5,6.4,c);
      f.ell(31,11,4,3.6,md,[c]); f.ell(53,9.3,3.3,3.3,md,[c]);
    } else if(k===3){
      f.poly([[34,14],[35,6],[40,8],[42,2],[46,7],[50,5],[53,15]],c);
      f.cap(42,5,45,9,.7,.7,l,[c]);
    } else {
      f.poly([[26,18],[27,3],[30,2],[42,13],[43,17]],c);
      f.poly([[45,14],[54,1],[57,2],[60,16]],'#bd7d57');
      f.poly([[29,13],[29,6],[36,12]],CREW_PINK,[c]);
      f.poly([[51,10],[55,5],[56,12]],CREW_PINK,['#bd7d57']);
    }
    f.ell(43,22.8,15.7,12.4,c); f.ell(34,26,7.8,7.3,c);
    f.rim(c,1,1,d,2,[CREW_PINK,md]); f.ell(41,16.5,10,2.8,l,[c]);
    if(k===0 || k===3) f.poly([[34,13],[39,10],[41,12],[45,10],[47,14]],c);
    if(k===4){ f.ell(51,15,8,6,'#bd7d57',[c,l]); f.ell(31,22,5.5,5.5,'#bd7d57',[c,l]); f.rect(40,13,2,4,d,[c,l]); f.rect(45,13,2,3,d,[c,l]); }
    if(k===2){ f.ell(35,18,4.6,1.8,l,[c]); f.ell(52,16.5,3,1.7,l,[c]); }
    f.ell(41,23.3,5.5,6.9,m,[c,d,l,'#bd7d57']); f.ell(51.2,22.5,4.7,6.5,m,[c,d,l,'#bd7d57']);
    f.ell(37.8,29.7,9,6.6,m); f.ell(51.8,28.7,8.2,6.7,m);
    f.rim(m,0,1,md,2,[c,d,l]); f.ell(35.2,28.2,4,2,l,[m]);
    f.ell(41.1,23,3.6,5.4,CREW_EYE); f.ell(51.3,22.4,3,4.7,CREW_EYE);
    f.ell(40.8,25.2,2.9,1.6,k===1?'#66749a':'#7b493d',[CREW_EYE]);
    f.ell(51.3,24.2,2.3,1.5,k===1?'#66749a':'#7b493d',[CREW_EYE]);
    f.rect(39,19,2,3,WHT,[CREW_EYE]); f.rect(41,25,1,1,'#ffd996');
    f.rect(50,19,2,2,WHT,[CREW_EYE]); f.rect(52,24,1,1,'#ffd996');
    f.cap(37,16,40.5,15,.55,.65,d); f.cap(49,15,52,14.5,.55,.6,d);
    f.ell(36.5,29,2.8,1.55,CREW_PINK,[m,md,l]);
    if(k===3){
      f.poly([[50,26],[55,24],[62,28],[56,32],[49,31]],'#db823b');
      f.poly([[51,26],[55,24],[61,28],[52,28]],'#ffd074');
      f.cap(51,29,59,28,.6,.6,CREW_INK);
    } else {
      f.ell(56.3,26.4,k===2?3.1:2.6,1.8,k===1?'#a45668':CREW_INK);
      f.rect(55,25,2,1,'#ba7b65');
      f.poly([[45,28.7],[49,29.9],[53,29.7],[55,28.3],[54.2,32.8],[51,34.4],[47,33.6]],CREW_EYE);
      f.rect(48,29,4,2,'#fff9dc',[CREW_EYE]); f.rect(51,31,1,1,'#fff9dc',[CREW_EYE]);
      f.ell(50,33,2.3,.8,'#df7971',[CREW_EYE]);
    }
    if(k===1||k===4){ f.cap(56,30,62,29,.55,.55,d); f.cap(56,31.5,62,33,.55,.55,d); f.rect(35,31,1,1,d,[m,md]); }
    f.outline(CREW_INK); return f;
  }
  function crewScarf(k,fl,portraitMode) {
    const f=B(), [,,,,,sc,sd,sl]=CREW[k], y=portraitMode?1:0;
    f.poly([[32,32+y],[47,33+y],[55,32+y],[53,39+y],[45,44+y],[38,39+y],[31,38+y]],sc);
    f.cap(33,36+y,24,32+y-fl*2,2.25,1.4,sc); f.cap(34,37+y,23,40+y+fl,2,1.2,sd);
    f.ell(32,37+y,3.6,3.4,sc); f.rim(sc,0,1,sd,2); f.rim(sc,0,-1,sl,1,[sd]); f.rect(40,37+y,9,1,sl,[sc]); f.rect(44,40+y,2,1,sl,[sc]);
    f.outline(CREW_INK); return f;
  }
  function pilotHead(k,fl) {
    const f=B(); f.blit(crewScarf(k,fl||0,false)); f.blit(crewFace(k)); return f;
  }
  function crewTail(k, full) {
    const f=B();
    if(k===0){
      const c='#b95e35',d='#80422f',l='#ea944e',tip='#f3b663';
      if(full){
        f.cap(28,53,15,46,6,8.6,c); f.cap(15,46,12,31,8.6,9.9,c); f.cap(12,31,17,18,9.9,10.9,c);
        f.cap(17,18,23,16,10.9,10,c); f.cap(23,16,29,22,10,7,c); f.cap(29,22,26,28,7,4.6,c);
        f.rim(c,-1,1,d,3); f.cap(16,18,21,15,4.6,5.1,l,[c]); f.cap(21,15,28,21,5.1,4,l,[c]);
        f.ell(25,24,3.2,5,tip,[c,l],-.25); f.cap(14,23,11,32,1.5,2.2,l,[c]);
        f.cap(9,39,16,45,2,2.3,d,[c]); f.cap(20,47,24,49,.8,1.2,l,[c]); f.rect(16,11,5,1,tip,[c,l]);
      } else {
        f.cap(31,40,24,34,4.9,6.4,c); f.cap(24,34,24,26,6.4,6.2,c); f.cap(24,26,29,23,6.2,5.2,c);
        f.cap(29,23,31,27,5.2,3.2,c); f.rim(c,-1,1,d,2); f.ell(28,24.3,4.2,3.2,l,[c]); f.ell(31,26,2.3,2.7,tip,[c,l]);
      }
    } else if(k===1) {
      f.cap(32,51,19,57,1.7,1.5,'#b87885');f.cap(19,57,9,54,1.5,1.4,'#b87885');f.cap(9,54,7,47,1.4,1.2,'#e2a2a0'); f.cap(7,47,12,45,1.2,1,'#e2a2a0');
    } else if(k===3) {
      f.poly([[31,48],[16,46],[12,36],[20,38],[20,32],[29,38],[34,45]],'#cb8c4a'); f.poly([[29,44],[19,43],[16,38],[23,40],[22,36],[28,39]],'#ffe188');
    } else if(k===4) {
      f.cap(31,51,16,49,4,4.4,'#bf8a60'); f.cap(16,49,10,40,4.4,4.2,'#bf8a60'); f.cap(10,40,13,34,4.2,3.6,'#ebb984'); f.rect(9,39,5,2,'#9a6251',['#bf8a60','#ebb984']);
    }
    f.outline(CREW_INK); return f;
  }
  function portrait(k) {
    const f=B(), [c,d,l,m,md]=CREW[k], body=B(), paws=B(), gear=B();
    f.blit(crewTail(k,true));
    body.ell(38,48,13.8,12.3,c); body.ell(31,53,9,6,c); body.rim(c,0,1,d,2); body.rim(c,-1,0,d,2);
    body.ell(43,48,8,9.5,m,[c,d]); body.rim(m,0,1,md,2,[c,d]); body.ell(36,42,5,2,l,[c]); body.outline(CREW_INK); f.blit(body);
    const brown = k===0?'#884631':d, light=k===0?'#c17a50':c;
    paws.ell(33,56,6.1,5.3,brown); paws.ell(46,56,6.2,5.1,brown);
    paws.ell(35,56,3.9,2.3,light,[brown]); paws.ell(48,55.7,3.9,2.3,light,[brown]);
    paws.rect(34,58,1,2,CREW_INK,[brown,light]); paws.rect(37,57,1,2,CREW_INK,[brown,light]);
    paws.rect(47,58,1,2,CREW_INK,[brown,light]); paws.rect(50,57,1,2,CREW_INK,[brown,light]);
    paws.outline(CREW_INK); f.blit(paws);
    if(k===0 || k===1 || k===2){
      const g=k===0?'#815039':k===1?'#854e57':'#586677', g2=k===0?'#ba7750':k===1?'#c98582':'#8eacaf';
      gear.cap(48,37,31,51,1.7,1.5,g);
      gear.poly([[24,48],[34,47],[38,51],[36,58],[26,59],[23,54]],g); gear.poly([[24,49],[35,48],[37,52],[25,54]],g2);
      gear.rect(29,51,4,3,'#e7ab65'); gear.rect(30,52,2,1,g); gear.rect(26,56,6,1,g2,[g]); gear.outline(CREW_INK); f.blit(gear);
    } else if(k===3) {
      gear.ell(27,49,4.4,5.1,'#d3845c'); gear.ell(27,47,3,2,'#f5d693'); gear.outline(CREW_INK); f.blit(gear);
    } else {
      gear.cap(34,44,48,47,1,1,'#64567b'); gear.ell(43,50,3.2,3.5,'#d79655'); gear.ell(43,49,1.1,1.2,'#ffe3a3'); gear.outline(CREW_INK); f.blit(gear);
    }
    const arm=B(); arm.cap(46,42,50,48,2.9,3.4,c); arm.ell(51,50,4.1,3.4,brown); arm.ell(52,49,2.9,1.7,light,[brown]); arm.outline(CREW_INK); f.blit(arm);
    f.blit(crewScarf(k,0,true),-4,2); f.blit(crewFace(k),-4,2); return f;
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
  function dandy(fr) {  // 52x52: airy seed parachutes, not a solid flower head
    const f = B(52,52), silk = '#faf5e4', shade = '#adbacf', rim = '#645d80';
    const stem = B(52,52);
    stem.cap(26,29,24+(fr ? 2 : 0),42,2,1.4,FG);
    stem.cap(24+(fr ? 2 : 0),42,28-(fr ? 2 : 0),50,1.4,.9,FGD);
    stem.poly([[25,40],[33,36],[36,36],[32,42],[26,44]],FG);
    stem.cap(27,42,33,38,.55,.55,'#b4dd7c',[FG]); stem.outline(O); f.blit(stem);
    const crown = B(52,52);
    for (let i=0;i<13;i++) {
      const a = -.1+(i+(fr ? .32 : 0))*Math.PI*2/13, x=26+Math.cos(a)*17.5, y=23+Math.sin(a)*16.8;
      const ax = -Math.sin(a), ay=Math.cos(a);
      crown.cap(26,23,x,y,.5,.6,shade);
      crown.cap(x-ax*3.2,y-ay*3.2,x+ax*3.2,y+ay*3.2,.65,.65,silk);
      crown.rect(x+Math.cos(a)*1.8,y+Math.sin(a)*1.8,1,1,WHT);
    }
    crown.outline(rim); f.blit(crown);
    const b = B(52,52);
    b.ell(26,24,10.5,9.8,'#d7b77d'); b.rim('#d7b77d',0,1,'#9a755d',2);
    b.ell(26,23.5,8.2,7.5,'#ffedba',['#d7b77d']);
    eyeL(b,21.5,23.5,2.1,3); eyeL(b,28.5,23.5,2.6,3.6);
    b.ell(31.5,28.2,1.8,1,PNK,['#ffedba','#d7b77d']); b.rect(23,29,3,1,NOSE);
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
  function mkExtra(add) {
    let f = B(16, 16); ring(f, 8, 8, 7, 7, 3.6, EP); ring(f, 8, 8, 5.8, 5.8, 1.3, WHT); f.rim(EP, 1, 1, EPD, 1, [WHT]); f.outline(EPO); add('ering', f);
    f = B(10, 10); f.ell(5, 5, 3.7, 3.7, EP); f.ell(4.5, 4.5, 1.7, 1.7, WHT, [EP]); f.outline(EPO); add('pollen', f);
    f = B(16, 16); f.ell(8, 9.5, 6, 5, EP); f.poly([[4.5, 7], [8, 1], [11.5, 7]], EP); f.rim(EP, 1, 1, EPD, 2); f.ell(7, 9, 2.6, 2.6, WHT, [EP]); f.rect(7, 4, 1, 2, WHT, [EP]); f.outline(EPO); add('slime', f);
    f = B(16, 48); f.poly([[9, 1], [3, 14], [8, 14], [2, 29], [7, 29], [4, 47], [14, 24], [9, 24], [14, 10], [9, 10], [13, 1]], EP);
    f.poly([[10, 3], [6, 12.5], [10, 12.5], [5, 27.5], [9.5, 27.5], [7, 40], [11, 25.5], [7, 25.5], [11.5, 11.5], [8, 11.5], [11.5, 3]], WHT, [EP]); f.outline(EPO); add('bolt', f);
    f = B(20, 20); f.poly([[10, 1], [19, 18], [1, 18]], RED); f.poly([[10, 5], [15.8, 16], [4.2, 16]], GLD); f.rect(9, 8, 2, 5, EYE); f.rect(9, 14, 2, 2, EYE); f.outline(O); add('warn', f);
    f = B(14, 14); f.poly([[7, 1], [12.5, 6], [7, 13], [1.5, 6]], '#4fd66a'); f.poly([[7, 1], [7, 6], [1.5, 6]], '#b6ffb0'); f.poly([[7, 6], [12.5, 6], [7, 13]], '#2e9c4c'); f.rect(5, 4, 1, 1, WHT); f.outline('#1c5a30'); add('xp', f);
    f = B(24, 10); f.poly([[1, 1.5], [23, 5], [1, 8.5]], '#9fe4ff'); f.poly([[1, 1.5], [18, 4.5], [1, 4.5]], '#e6faff'); f.rect(3, 3, 8, 1, WHT); f.outline('#2f78b4'); add('icicle', f);
    f = B(32, 10); f.poly([[0, 4], [6, 1.5], [12, 5], [19, 1.5], [25, 5], [32, 2.5], [32, 6], [25, 8.5], [19, 5], [12, 8.5], [6, 5], [0, 7.5]], '#ffe14a');
    for (let x = 0; x < 32; x++) { let a = -1, n2 = 0; for (let y = 0; y < 10; y++) if (f.d[y * 32 + x]) { if (a < 0) a = y; n2++; } if (n2 > 2) f.rect(x, a + 1, 1, n2 - 2, WHT); }
    f.outline('#c98a14'); add('zap', f);
    f = B(28, 28); f.poly(starPts(14, 14, 13, 9, 10, 0.2), MET); f.ell(14, 14, 9.5, 9.5, MET); f.rim(MET, 0, 1, METD, 2); f.rim(MET, 0, -1, METL, 1, [METD]); ring(f, 14, 14, 6.5, 6.5, 1, METD); f.ell(14, 14, 3, 3, '#4a4458'); f.rect(13, 13, 1, 1, METL); f.cap(8, 9, 11, 7, 0.6, 0.6, WHT, [MET, METL]); f.outline(O); add('sawb', f);
    [['#ffd54a', '#b87d14'], ['#5fd8ff', '#1f6f9c'], ['#7be06a', '#2e8038'], [ORG, '#b0501c']].forEach((q, i) => {
      const c = B(8, 8); if (i === 0) c.rect(2, 2, 4, 4, q[0]); else if (i === 1) c.poly([[4, 1], [7, 4], [4, 7], [1, 4]], q[0]); else if (i === 2) c.cap(2, 5.5, 6, 2.5, 1.3, 1.3, q[0]); else c.poly([[1.5, 6.5], [4, 1.5], [6.5, 6.5]], q[0]);
      c.rect(3, 3, 1, 1, WHT, [q[0]]); c.outline(q[1]); add('confetti' + i, c); });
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
    const src = plane(PLANECOL[1], true, 0, 1), g = B(96, 72), oi = id(INK);
    for (let i = 0; i < src.d.length; i++) { const v = src.d[i]; if (!v) continue; const s = cols[v], lum = (parseInt(s.substr(1, 2), 16) * 0.3 + parseInt(s.substr(3, 2), 16) * 0.59 + parseInt(s.substr(5, 2), 16) * 0.11) / 255; g.d[i] = id(v === oi || lum < 0.3 ? '#7fb0e8' : lum > 0.8 ? '#f4fbff' : lum > 0.55 ? '#d6ecff' : '#b4d6fa'); }
    add('ghostplane', g);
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
    f = B(64, 80); f.poly(starPts(32, 40, 39, 24, 10, 0.3), '#ffe14a'); f.ell(34, 40, 26, 33, '#ffe14a'); f.rect(34, 8, 30, 64, '#ffe14a');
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
    clone: ['i', b => {
      const draw = (x,y,c,d) => { b.poly([[x,y],[x+5,y],[x+8,y+3],[x+15,y+3],[x+18,y+6],[x+14,y+8],[x+4,y+8],[x+1,y+5]],c); b.poly([[x+7,y+2],[x+12,y+2],[x+10,y+6],[x+6,y+6]],d); b.rect(x+16,y+2,1,8,c); };
      draw(3,6,'#a3dce5','#537ca4'); draw(9,16,WHT,'#eebf72');
      b.rect(4,18,3,1,'#a3dce5'); b.rect(3,21,5,1,'#a3dce5');
    }],
    picnic: ['i', (b, c) => { ring(b, 15, 14, 8.5, 9, 2, WHT); crop(b, (x, y) => y < 14); b.poly([[4, 14], [26, 14], [23.5, 26], [6.5, 26]], WHT); b.rect(5, 13, 20, 3, '#ff8a76'); [9, 13, 17, 21].forEach(x => b.rect(x, 13, 2, 3, WHT)); b.rect(7, 20, 16, 1, c[2]); [10, 15, 20].forEach(x => b.rect(x, 17, 1, 8, c[2])); }],
    goldrush: ['i', (b, c) => { [22, 17, 12].forEach(y => { b.ell(13, y + 2, 9, 3.4, '#fff0bc'); b.ell(13, y, 9, 3.4, WHT); b.ell(13, y, 5, 1.4, c[1], [WHT]); }); spk(b, 24, 7, 4.6, WHT); }]
  });
  function badge(c, draw) {
    const f = B(30, 30), g = B(30, 30);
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
    b => { ring(b,15,15,11.2,11.2,1.9,'#8be8f0'); ring(b,15,15,9.8,9.8,.9,WHT); b.ell(10,10,2.4,1.3,WHT,null,-.7);
      b.poly([[15,8],[21,10],[20,17],[15,22],[10,17],[9,10]],'#fff1ba'); b.poly([[15,11],[18,12],[18,16],[15,19],[12,16],[12,12]],'#4388ac');
      b.rect(24,6,2,2,WHT); b.rect(4,22,2,2,'#a9efdc'); },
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

  // Keep species palettes distinct but give the opposing cast the same warm contour
  // and cream-lit faces as the new crew. This wrapper is never used on projectiles.
  function foeStyle(f) {
    const oldBrown=id(O), oldInk=id(INK), oldEye=id(EYE), oldWhite=id(WHT);
    const eyeCream=id('#fff2d4');
    for (let i=0; i<f.d.length; i++) {
      const px=f.d[i];
      if (px===oldBrown || px===oldInk) f.d[i]=id(CREW_INK);
      else if (px===oldEye) f.d[i]=id(CREW_EYE);
      else if (px===oldWhite) f.d[i]=eyeCream;
    }
    return f;
  }

  // ---------- atlas ----------
  const canvas = document.createElement('canvas'); canvas.width = 2048; canvas.height = window.CREW_ART?.cockpitBuf ? 2048 : 1024;
  const ctx = canvas.getContext('2d'), frames = {};
  let cx = 1, cy = 1, rowH = 0;
  function add(name, buf) {
    if (frames[name]) { console.error('ART: duplicate frame name ' + name); throw new Error('ART: duplicate frame ' + name); }
    if (cx + buf.w + 1 > canvas.width) { cx = 1; cy += rowH + 1; rowH = 0; }
    if (buf.w + 2 > canvas.width || cy + buf.h + 1 > canvas.height) { console.error('ART: atlas overflow, frame "' + name + '" (' + buf.w + 'x' + buf.h + ') does not fit into ' + canvas.width + 'x' + canvas.height); throw new Error('ART: atlas overflow at ' + name); }
    frames[name] = { x: cx, y: cy, w: buf.w, h: buf.h }; buf.draw(ctx, cx, cy);
    cx += buf.w + 1; rowH = Math.max(rowH, buf.h);
  }
  // planes: pl_<plane>_<pilot>_<prop>; plane<k>_<prop> stays as an alias of pilot 0
  PLANECOL.forEach((pc, k) => { for (let pi = 0; pi < 5; pi++) for (let pr = 0; pr < 2; pr++) { add('pl_' + k + '_' + pi + '_' + pr, plane(pc, !pr, pi, k)); if (!pi) frames['plane' + k + '_' + pr] = frames['pl_' + k + '_0_' + pr]; } });
  [['bossQ', queenRoyal], ['bossB', beetleChef], ['bossR', toasterBoss], ['bossS', silkBoss], ['bossC', duskCrow]].forEach(q => { add(q[0] + '0', foeStyle(q[1](0))); add(q[0] + '1', foeStyle(q[1](1))); });
  add('wasp0', foeStyle(bee(0))); add('wasp1', foeStyle(bee(1)));
  for (let i = 0; i < 2; i++) add('hog' + i, foeStyle(hog(i * Math.PI)));
  add('beetle0', foeStyle(beetle(0)));
  add('hogc0', foeStyle(hogCloud(0))); add('hogc1', foeStyle(hogCloud(Math.PI)));
  add('carrier0', foeStyle(carrier(0))); add('carrier1', foeStyle(carrier(1)));
  add('pplane', foeStyle(paperPlane())); add('spider0', foeStyle(spiderSmall(0))); add('spider1', foeStyle(spiderSmall(1)));
  add('cloud', cloudBuf(96, 40, 0)); add('cloud2', cloudBuf(64, 30, 2));
  add('acorn', acorn(false)); add('gold', acorn(true)); add('gold_e', goldGhost());
  add('heart', heart(false)); add('heart_e', heart(true)); add('nut', nut());
  mkShots(add);
  Object.keys(ICONS).forEach(k => add('cap_' + k, capsule(k)));
  Object.keys(UICONS).forEach(k => add('ic_' + k, badge(UPC, UICONS[k])));
  SKILLS.forEach((d, k) => add('skill' + k, badge([PLANECOL[k][0], PLANECOL[k][1], PLANECOL[k][2]], d)));
  add('lock', lockIcon()); add('star1', starIcon(true)); add('star0', starIcon(false));
  for (let k = 0; k < 5; k++) add('pilot' + k, portrait(k));
  [['moth', moth], ['mosq', mosq], ['snail', snail], ['frog', frog], ['ufo', ufo], ['firework', firework], ['dandy', dandy], ['bat', bat], ['storm', storm], ['armor', armor]].forEach(q => { add(q[0] + '0', foeStyle(q[1](0))); add(q[0] + '1', foeStyle(q[1](1))); });
  mkExtra(add);
  const dust = B(10, 10); dust.ell(5, 5, 4, 4, '#fff6e4'); dust.ell(6, 6, 2, 2, '#ead9bc', ['#fff6e4']); add('dust', dust);
  const spark = B(11, 11); spark.poly([[5.5, 0], [7, 4], [11, 5.5], [7, 7], [5.5, 11], [4, 7], [0, 5.5], [4, 4]], GLD); spark.ell(5.5, 5.5, 2, 2, WHT, [GLD]); add('spark', spark);
  const puff = B(14, 14); puff.ell(7, 7, 6, 6, WHT); puff.ell(8.5, 8.5, 3, 3, '#d6e6f6', [WHT]); add('puff', puff);
  const shard = B(6, 6); shard.rect(0, 0, 6, 6, FUR); shard.rect(0, 0, 4, 3, FURL); shard.rect(3, 4, 3, 2, FURD); add('shard', shard);

  // Additional cockpit poses share the production atlas with the propeller frames.
  if (window.CREW_ART?.cockpitBuf) PLANECOL.forEach((pc, k) => {
    for (let pi = 0; pi < 5; pi++) for (let pose = 1; pose <= 2; pose++) for (let pr = 0; pr < 2; pr++) {
      add('pl_' + k + '_' + pi + '_pose' + pose + '_' + pr, plane(pc, !pr, pi, k, pose));
    }
  });

  function icon(name, scale) {
    const f = frames[name], c = document.createElement('canvas');
    c.width = f.w * scale; c.height = f.h * scale;
    const g = c.getContext('2d'); g.imageSmoothingEnabled = false;
    g.drawImage(canvas, f.x, f.y, f.w, f.h, 0, 0, c.width, c.height);
    return c.toDataURL();
  }
  window.ART = { canvas: canvas, frames: frames, icon: icon, Buf: Buf };
})();
