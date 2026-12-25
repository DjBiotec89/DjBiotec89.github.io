// WildNutz – hangar and workshop. Two painted rooms on a small canvas each, with real buttons on top.
// Hangar: four sections (plane, pilot, weapon, wardrobe). One tap puts an owned thing on; anything else is shown first, with its price or its condition.
// Workshop: eight parts on the tool wall; the chosen one lies on the bench, where your pilot hammers it into the next material.
(function () {
  'use strict';
  const F = window.FLITZ; if (!F) return; const C = F.CONTENT, S = F.save, PU = C.POWERUPS, A = window.ART, P = window.PARTS, $ = id => document.getElementById(id), TAU = Math.PI * 2;
  const sfx = (n, a) => { try { window.SND && window.SND.sfx(n, a); } catch (e) {} }, sndInit = () => { try { window.SND && window.SND.init(); } catch (e) {} };
  const img = (n, cls) => '<img src="' + F.icon(n) + '" alt=""' + (cls ? ' class="' + cls + '"' : '') + '>', up = id => S.upgrades[id] | 0, pct = (a, b) => Math.max(0, Math.min(100, Math.round(a / Math.max(1, b) * 100))), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const low = () => { try { return S.fx === false || matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };
  const restart = (e, c) => { if (!e) return; e.classList.remove(c); void e.offsetWidth; e.classList.add(c); };
  const pics = {}, pic = src => pics[src] || (pics[src] = (() => { const i = new Image(); i.src = src; return i; })()), ready = i => i && i.complete && i.width;

  // ================================================================ painting
  function Pen(g) {
    const r = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
    const ell = (x, y, a, b, c) => { g.fillStyle = c; for (let j = -Math.floor(b); j <= b; j++) { const w = Math.floor(a * Math.sqrt(Math.max(0, 1 - j * j / (b * b)))); g.fillRect(Math.round(x) - w, Math.round(y) + j, w * 2 + 1, 1); } };
    const dots = (x, y, w, h, c, f) => { g.fillStyle = c; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (((i + j) & 1) && (!f || f(i, j))) g.fillRect(x + i, y + j, 1, 1); };
    return { r: r, ell: ell, dots: dots };
  }
  const hash = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const sheet = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, w); c.height = Math.max(1, h); return c; };
  function boards(q, x, y, w, h, bw, cols) { for (let i = 0; i * bw < w; i++) { const k = hash(i, 7), x0 = x + i * bw, ww = Math.min(bw, x + w - x0); q.r(x0, y, ww, h, cols[k > 0.66 ? 0 : k > 0.33 ? 1 : 2]); q.r(x0, y, 1, h, cols[3]); q.r(x0 + 1, y, 1, h, cols[4]); for (let j = 0; j < h / 9; j++) if (hash(i * 3 + 1, j) > 0.62) q.r(x0 + 3 + hash(i, j) * (bw - 7), y + j * 9 + hash(j, i) * 6, 1, 4 + hash(j, i * 5) * 7, cols[3]); } }

  // the hangar: wooden hall, open gate with the evening sky, tool shelf, banner; fx, fy = where the plane stands
  function paintHangar(W, H, fx, fy, x0) {
    const c = sheet(W, H), g = c.getContext('2d'), q = Pen(g), fl = Math.min(H - 14, Math.round(fy + 25)); boards(q, 0, 0, W, fl, 13, ['#7a4c30', '#734629', '#6a4026', '#4c2a18', '#8c5a3a']);
    const gw = Math.min(118, W * 0.62), gx = Math.round(fx - gw / 2), gy = Math.max(10, Math.round(fy - 52)), gh = fl - gy;      // gate
    q.r(gx - 5, gy - 5, gw + 10, gh + 5, '#3c2012'); q.r(gx - 4, gy - 4, gw + 8, gh + 4, '#a06a40'); q.r(gx - 1, gy - 1, gw + 2, gh + 1, '#3c2012');
    const sky = ['#5a9ce0', '#78b4ec', '#9accf2', '#c0e0f4', '#ffeec8', '#ffdca0']; for (let i = 0; i < gh; i++) { const t = i / gh * 5.2, k = Math.min(5, Math.floor(t)); q.r(gx, gy + i, gw, 1, sky[k]); if (t - k > 0.6) q.dots(gx + (i & 1), gy + i, gw - 1, 1, sky[Math.min(5, k + 1)]); }
    [[0.14, 15, 11], [0.44, 22, 8], [0.8, 18, 12]].forEach((m, i) => { const mx = gx + gw * m[0]; for (let y = 0; y < m[1]; y++) q.r(clamp(mx - y * 1.3, gx, gx + gw), fl - 19 - m[1] + y, Math.min(gx + gw, mx + y * 1.3) - clamp(mx - y * 1.3, gx, gx + gw), 1, i & 1 ? '#a4b8dc' : '#90a6d2'); });
    for (let x = 0; x < gw; x++) { const h = 16 + Math.sin(x * 0.07) * 5 + Math.sin(x * 0.19) * 1.6; q.r(gx + x, fl - h, 1, h, '#78c05a'); q.r(gx + x, fl - h, 1, 2, '#a8dc78'); const h2 = 7 + Math.sin(x * 0.11 + 2) * 2; q.r(gx + x, fl - h2, 1, h2, '#58a04a'); } q.r(gx + gw * 0.3, fl - 5, gw * 0.4, 5, '#c8b48c'); q.r(gx + gw * 0.3, fl - 5, gw * 0.4, 1, '#e8d8b0');
    [gx - 13, gx + gw + 4].forEach(x => { q.r(x, gy - 2, 9, gh + 2, '#4a2a18'); for (let y = gy; y < fl; y += 7) { q.r(x + 1, y, 7, 6, '#b0643c'); q.r(x + 1, y, 7, 1, '#dc9060'); } });
q.r(0, 0, W, 7, '#3c2012'); q.r(0, 1, W, 4, '#8a5632'); q.r(0, 1, W, 1, '#b87c4a'); for (let x = 8; x < W; x += 46) if (x + 7 < gx - 14 || x > gx + gw + 14) { q.r(x, 0, 7, fl, '#3c2012'); q.r(x + 1, 0, 5, fl, '#8a5632'); q.r(x + 1, 0, 1, fl, '#b87c4a'); }
    // left and right: shelf, tools, crates, tyre
    const sx = x0 + 3, room = gx - 14 - x0 > 44; if (room) { q.r(sx, fl - 62, 40, 3, '#3c2012'); q.r(sx, fl - 62, 40, 2, '#c8864c'); [[2, 9, '#e5523c'], [11, 12, '#4a9cd8'], [21, 8, '#ffc83c'], [30, 11, '#5ab85a']].forEach(k => { q.r(sx + k[0], fl - 62 - k[1], 7, k[1], '#2c1410'); q.r(sx + k[0] + 1, fl - 61 - k[1], 5, k[1] - 1, k[2]); q.r(sx + k[0] + 1, fl - 61 - k[1], 1, k[1] - 1, '#fff4d8'); }); [[6, 18], [16, 14], [27, 20]].forEach(k => { q.r(sx + k[0], fl - 52, 2, k[1], '#2c1410'); q.r(sx + k[0] - 2, fl - 52 + k[1] - 4, 6, 5, '#a6b4ca'); q.r(sx + k[0] - 2, fl - 52 + k[1] - 4, 6, 1, '#eef4ff'); }); }
    const crate = (x, y, s) => { q.r(x, y, s, s, '#2c1410'); q.r(x + 1, y + 1, s - 2, s - 2, '#b8743e'); q.r(x + 1, y + 1, s - 2, 2, '#eab478'); q.r(x + 1, y + s - 3, s - 2, 2, '#7c4424'); for (let i = 2; i < s - 2; i++) q.r(x + i, y + i, 2, 1, '#7c4424'); q.r(x + 1, y + 1, 2, s - 2, '#d89458'); q.r(x + s - 3, y + 1, 2, s - 2, '#8c5030'); };
    if (gx - 14 - x0 > 12) crate(x0 + 2, fl - 17, 18); if (room) { crate(x0 + 22, fl - 13, 14); crate(x0 + 8, fl - 30, 14); }
    if (W - gx - gw > 40) { const tx = W - 26; for (let i = 0; i < 3; i++) { q.ell(tx, fl - 5 - i * 8, 13, 4.6, '#201820'); q.ell(tx, fl - 6 - i * 8, 11, 3, '#4a4050'); } }
    // floor and turntable
    q.r(0, fl, W, H - fl, '#8c7c70'); for (let y = 0; y < H - fl; y++) { const k = y / (H - fl); if (k > 0.45) q.dots(y & 1, fl + y, W, 1, '#7c6e63'); } q.r(0, fl, W, 1, '#3c2012'); q.r(0, fl + 1, W, 1, '#b0a090'); for (let i = -8; i < 9; i++) { const x0 = fx + i * 26; for (let y = 2; y < H - fl; y++) q.r(x0 + i * y * 0.55, fl + y, 1, 1, '#6e6056'); } for (let y = fl + 13; y < H; y += 19) q.r(0, y, W, 1, '#6e6056');
    q.ell(fx, fl + 5, 51, 9, '#2c1c18'); q.ell(fx, fl + 3, 50, 8.4, '#c89030'); q.ell(fx, fl + 2, 48, 7.6, '#5c5060'); q.ell(fx, fl + 2, 38, 5.6, '#70647a'); q.ell(fx, fl + 2, 37, 5, '#5c5060'); for (let i = 0; i < 20; i++) { const a = i / 20 * TAU; q.r(fx + Math.cos(a) * 43 - 1, fl + 2 + Math.sin(a) * 6.4, 3, 1, i & 1 ? '#ffd45c' : '#2c1c18'); }
    return c;
  }
  // the workshop: brick wall, peg board, long bench. b = bench rectangle, w = wall rectangle
  function paintShop(W, H, b, w) {
    const c = sheet(W, H), g = c.getContext('2d'), q = Pen(g), top = Math.round(b.y + b.h - 22);
    for (let y = 0; y < H; y += 7) for (let x = -(y / 7 % 2) * 8; x < W; x += 16) { const k = hash(x, y); q.r(x, y, 16, 7, '#4a2c22'); q.r(x, y, 15, 6, k > 0.7 ? '#8c5442' : k > 0.35 ? '#804a3a' : '#764234'); q.r(x, y, 15, 1, '#a06850'); }
    q.r(0, top + 22, W, H, '#5c4438'); for (let y = top + 22; y < H; y += 8) { q.r(0, y, W, 1, '#443028'); for (let x = (y % 16) * 3; x < W; x += 44) q.r(x, y, 1, 8, '#443028'); }
    if (w) { q.r(w.x - 4, w.y - 4, w.w + 8, w.h + 8, '#2c1410'); q.r(w.x - 3, w.y - 3, w.w + 6, w.h + 6, '#8a5632'); q.r(w.x - 3, w.y - 3, w.w + 6, 1, '#c8864c'); q.r(w.x, w.y, w.w, w.h, '#c49a68'); for (let y = 3; y < w.h; y += 6) for (let x = 3; x < w.w; x += 6) q.r(w.x + x, w.y + y, 1, 1, '#8c6440'); }
    // window with evening light above the bench
    const ww = Math.min(40, b.w * 0.36), wx = Math.round(b.x + b.w - ww - 5), wy = b.y + 3, wh = Math.min(30, b.h * 0.42); if (wh > 12) { q.r(wx - 3, wy - 3, ww + 6, wh + 6, '#2c1410'); q.r(wx - 2, wy - 2, ww + 4, wh + 4, '#a86e42'); for (let i = 0; i < wh; i++) q.r(wx, wy + i, ww, 1, ['#6a5ab0', '#a06ab4', '#e08a90', '#ffb878', '#ffdc9c'][Math.min(4, Math.floor(i / wh * 5))]); q.r(wx + ww / 2 - 1, wy, 2, wh, '#a86e42'); q.r(wx, wy + wh / 2 - 1, ww, 2, '#a86e42'); }
    // bench
    q.r(b.x - 3, top - 1, b.w + 6, 9, '#2c1410'); q.r(b.x - 2, top, b.w + 4, 7, '#b8743e'); q.r(b.x - 2, top, b.w + 4, 2, '#eab478'); q.r(b.x - 2, top + 6, b.w + 4, 1, '#7c4424'); q.r(b.x, top + 8, b.w, 14, '#4a2a1a'); [b.x + 2, b.x + b.w - 9].forEach(x => { q.r(x, top + 8, 7, 16, '#2c1410'); q.r(x + 1, top + 8, 5, 15, '#8a5632'); });
    [[0.2, '#a06038'], [0.56, '#98582f']].forEach(k => { const x = b.x + b.w * k[0], v = b.w * 0.26; q.r(x, top + 10, v, 11, '#2c1410'); q.r(x + 1, top + 11, v - 2, 9, k[1]); q.r(x + 1, top + 11, v - 2, 1, '#d89458'); q.r(x + v / 2 - 3, top + 15, 6, 2, '#ffd45c'); });
    q.r(b.x + 4, top - 8, 9, 8, '#2c1410'); q.r(b.x + 5, top - 7, 7, 7, '#e5523c'); q.r(b.x + 5, top - 7, 2, 7, '#ff9a7a'); [6, 8, 10].forEach((x, i) => q.r(b.x + x, top - 13 - i, 1, 6 + i, ['#ffd45c', '#a6b4ca', '#8af26a'][i]));
    c.top = top; return c;
  }

  // walls behind map, missions and collection: wooden planks and one big thing the page content lies on. r = the scrolling field
  function paintWall(W, H, r, kind) {
    const c = sheet(W, H), g = c.getContext('2d'), q = Pen(g); boards(q, 0, 0, W, H, 13, ['#6c4028', '#663a24', '#5e3620', '#42240f', '#7c4e30']);
    q.r(0, 0, W, 6, '#2c160c'); q.r(0, 1, W, 3, '#7a4a2a'); q.r(0, 1, W, 1, '#a8703e'); q.r(0, H - 5, W, 5, '#2c160c'); q.r(0, H - 4, W, 2, '#6a4024');
    const x = r.x - 3, y = Math.max(8, r.y - 2), w = r.w + 6, h = Math.min(H - 4, r.y + r.h + 2) - y; if (w < 20 || h < 20) return c;
    g.globalAlpha = 0.35; q.r(x + 2, y + 3, w, h, '#1c0c04'); g.globalAlpha = 1;
    if (kind === 'map') {                                    // a big sheet of paper: folds, a dotted route, compass rose, small hills and waves
      q.r(x, y, w, h, '#b89a62'); q.r(x + 1, y + 1, w - 2, h - 2, '#ecd9a6'); q.r(x + 2, y + 2, w - 4, h - 4, '#f3e4b8'); [[x, y], [x + w - 2, y], [x, y + h - 2], [x + w - 2, y + h - 2]].forEach(p => q.r(p[0], p[1], 2, 2, '#6c4028'));
      for (let i = 1; i < 3; i++) { const fx = x + Math.round(w * i / 3); q.r(fx, y + 2, 1, h - 4, '#e2cf9c'); q.r(fx + 1, y + 2, 1, h - 4, '#faf0cc'); }
      for (let i = 0; i < 46; i++) { const hx = x + 6 + hash(i, 3) * (w - 14), hy = y + 5 + hash(i, 9) * (h - 12); if (hash(i, 5) < 0.5) { q.r(hx, hy, 3, 1, '#d6c08a'); q.r(hx + 1, hy - 1, 1, 1, '#d6c08a'); } else { q.r(hx, hy, 2, 1, '#c4d2c0'); q.r(hx + 3, hy + 1, 2, 1, '#c4d2c0'); } }
      for (let t = 0; t < 1; t += 0.012) { const px = x + 5 + t * (w - 10), py = y + h * (0.5 + 0.34 * Math.sin(t * 9) * Math.cos(t * 3.1)); if (Math.floor(t / 0.012) % 2 === 0) q.r(px, py, 1, 1, '#c8a468'); }
      const cx = x + w - 13, cy = y + h - 13; if (w > 90 && h > 60) { q.ell(cx, cy, 9, 9, '#d8c08a'); q.ell(cx, cy, 7.4, 7.4, '#f3e4b8'); for (let i = 1; i < 8; i++) { q.r(cx, cy - i, 1, 1, '#c0503c'); q.r(cx, cy + i, 1, 1, '#b89a62'); q.r(cx - i, cy, 1, 1, '#b89a62'); q.r(cx + i, cy, 1, 1, '#b89a62'); } q.r(cx - 1, cy - 4, 3, 2, '#c0503c'); q.r(cx - 1, cy - 1, 3, 3, '#6c4028'); }
    } else if (kind === 'missions') {                        // cork board in a wooden frame
      q.r(x - 3, y - 3, w + 6, h + 6, '#2c160c'); q.r(x - 2, y - 2, w + 4, h + 4, '#b07844'); q.r(x - 2, y - 2, w + 4, 1, '#dca468'); q.r(x - 2, y + h + 1, w + 4, 1, '#7c4c26'); q.r(x, y, w, h, '#8a6238'); q.r(x + 1, y + 1, w - 1, h - 1, '#cfa268');
      for (let yy = 1; yy < h; yy++) for (let xx = 1; xx < w; xx++) { const k = hash(xx + 31, yy + 7); if (k > 0.88) q.r(x + xx, y + yy, 1, 1, '#b88a52'); else if (k < 0.07) q.r(x + xx, y + yy, 1, 1, '#e0b880'); }
      q.r(x + 1, y + 1, w - 1, 1, '#a87c48'); q.r(x + 1, y + 1, 1, h - 1, '#a87c48');
    } else {                                                 // show case lined with green felt
      q.r(x - 3, y - 3, w + 6, h + 6, '#2c160c'); q.r(x - 2, y - 2, w + 4, h + 4, '#a06a3c'); q.r(x - 2, y - 2, w + 4, 1, '#d09a5c'); q.r(x, y, w, h, '#1e3c30'); q.r(x + 1, y + 1, w - 1, h - 1, '#34644e');
      for (let yy = 1; yy < h; yy++) for (let xx = 1 + (yy & 1); xx < w; xx += 2) if (hash(xx, yy + 90) > 0.72) q.r(x + xx, y + yy, 1, 1, '#2c5844'); q.r(x + 1, y + 1, w - 1, 2, '#264c3c'); q.r(x + 1, y + 1, 2, h - 1, '#264c3c');
    }
    return c;
  }

  // ================================================================ canvas helper: whole pixel steps, positions taken from the page
  function Stage(cv, spot, div) {
    const o = { g: cv.getContext('2d'), k: 3, W: 0, H: 0, bg: null, key: '' };
    o.fit = () => { const r = cv.getBoundingClientRect(); if (!r.width || !r.height) return false; const k = Math.max(2, Math.round(Math.min(innerWidth, innerHeight * 1.15) / (div || 130))), W = Math.ceil(r.width / k), H = Math.ceil(r.height / k); if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; o.key = ''; } o.k = k; o.W = W; o.H = H; o.g.imageSmoothingEnabled = false; o.rect = e => { if (!e) return null; const q = e.getBoundingClientRect(); return { x: Math.round((q.left - r.left) / k), y: Math.round((q.top - r.top) / k), w: Math.round(q.width / k), h: Math.round(q.height / k) }; }; o.spot = o.rect(spot()); return true; };
    return o;
  }
  const bits = [];                                          // sparks, dust, stars
  const spark = (n, x, y, v, cols, up2) => { for (let i = 0; i < n; i++) { const a = Math.random() * TAU; bits.push({ x: x, y: y, vx: Math.cos(a) * v * Math.random(), vy: Math.sin(a) * v * Math.random() - (up2 || 0), c: cols[i % cols.length], l: 0.35 + Math.random() * 0.5, g: 160 }); } };
  function drawBits(g, dt) { for (let i = bits.length - 1; i >= 0; i--) { const p = bits[i]; p.l -= dt; if (p.l <= 0) { bits.splice(i, 1); continue; } p.vy += p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; g.fillStyle = p.c; g.fillRect(Math.round(p.x), Math.round(p.y), p.l > 0.25 ? 2 : 1, p.l > 0.25 ? 2 : 1); } }

  // ================================================================ hangar
  const SEC = [['plane', 'Flugzeug', 'ic_tabplane'], ['pilot', 'Pilot', 'ic_tabpilot'], ['gun', 'Waffe', 'ic_tabgun'], ['wear', 'Garderobe', 'ic_tabwear']];
  let sec = 'plane', view = null, seen = null, swap = 0, old = null, hop = 0;
  const curPlane = () => (F.planeOpen(S.plane) ? S.plane | 0 : 0), curPilot = () => (S.pilots[S.pilot] ? S.pilot | 0 : 0);
  const list = s => s === 'plane' ? C.PLANES.slice().sort((a, b) => a.stars - b.stars).map(q => ({ kind: 'plane', id: q.id })) : s === 'pilot' ? C.PILOTS.map(q => ({ kind: 'pilot', id: q.id })) : s === 'gun' ? Object.keys(PU).filter(q => PU[q].cat === 'w').sort((a, b) => C.OPENAT[a] - C.OPENAT[b]).map(q => ({ kind: 'gun', id: q })) : C.HATS.map(q => ({ kind: 'hat', id: q.id })).concat(C.PAINTS.map(q => ({ kind: 'paint', id: q.id })));
  const isOn = v => v.kind === 'plane' ? v.id === curPlane() : v.kind === 'pilot' ? v.id === curPilot() : v.kind === 'gun' ? v.id === F.gun() : v.kind === 'hat' ? v.id === S.hat : v.id === (S.paint[curPlane()] || 0);
  const isOpen = v => v.kind === 'plane' ? F.planeOpen(v.id) : v.kind === 'pilot' ? !!S.pilots[v.id] : v.kind === 'gun' ? F.gunOpen(v.id) : F.wearOpen(v.kind, v.id);
  const cost = v => v.kind === 'pilot' ? C.PILOTS[v.id].cost : v.kind === 'hat' || v.kind === 'paint' ? (C[v.kind === 'hat' ? 'HATS' : 'PAINTS'].find(q => q.id === v.id).boss ? 0 : C[v.kind === 'hat' ? 'HATS' : 'PAINTS'].find(q => q.id === v.id).cost) : 0;
  const same = (a, b) => a && b && a.kind === b.kind && a.id === b.id;
  const look = () => { const k = view && view.kind === 'plane' ? view.id : curPlane(), p = view && view.kind === 'pilot' ? view.id : curPilot(), h = view && view.kind === 'hat' ? view.id : S.hat, c = view && view.kind === 'paint' ? view.id : S.paint[k] || 0; return { k: k, p: p, src: f => F.icon('pl_' + k + '_' + p + '_' + f + '@' + h + '.' + c), key: k + '.' + p + '.' + h + '.' + c, plane: k }; };
  const starsBoss = v => 'Besiege ' + C.BOSSES[v].name.replace(/^der /, 'den ');

  function tile(v) {
    const open = isOpen(v), on = isOn(v); let pic2 = '', cap = '';
    if (v.kind === 'plane') { pic2 = img('pl_' + v.id + '_' + curPilot() + '_0'); cap = C.PLANES[v.id].name; if (!open) cap = C.PLANES[v.id].stars + img('gold'); }
    else if (v.kind === 'pilot') { pic2 = img('pilot' + v.id); cap = open ? C.PILOTS[v.id].name : C.PILOTS[v.id].cost + img('acorn'); }
    else if (v.kind === 'gun') { pic2 = img('cap_' + v.id); cap = open ? PU[v.id].name : 'Stufe ' + C.STAGES[C.OPENAT[v.id]].code; }
    else { const q = C[v.kind === 'hat' ? 'HATS' : 'PAINTS'].find(z => z.id === v.id); pic2 = v.kind === 'hat' ? (v.id ? img('hat' + v.id) : img('pilot' + curPilot())) : '<img src="' + F.icon('pl_' + curPlane() + '_' + curPilot() + '_0@' + S.hat + '.' + v.id) + '" alt="">'; cap = open ? q.name : q.boss ? 'Boss' : q.cost + img('acorn'); }
    return '<button type="button" class="hgT ' + v.kind + (on ? ' on' : '') + (open ? '' : ' shut') + (same(v, view) ? ' view' : '') + '" data-kind="' + v.kind + '" data-k="' + v.id + '" aria-pressed="' + on + '">' + pic2 + '<small' + (cap.length > 12 && cap.length < 30 ? ' class="lng' + (cap.length > 16 ? ' xl' : '') + '"' : '') + '>' + cap + '</small>' + (on ? img('ic_check', 'ok') : open || cost(v) ? '' : img('lock', 'lk')) + '</button>';
  }
  const row = (icon, name, text) => '<div class="hgR">' + img(icon) + '<span><b>' + name + '</b>' + (text ? '<span class="tx">' + text + '</span>' : '') + '</span></div>';
  function foot(v) {
    if (isOpen(v)) return '<span class="hgOn">' + img('ic_check') + ({ plane: 'Startklar', pilot: 'Sitzt am Steuer', gun: 'Montiert' }[v.kind] || 'Angezogen') + '</span>';
    if (v.kind === 'plane') { const ts = F.totalStars(), n = C.PLANES[v.id].stars; return '<span class="hgLock">' + img('lock') + '<span>' + ts + ' von ' + n + ' Goldeicheln<span class="bar g"><i style="width:' + pct(ts, n) + '%"></i></span></span></span>'; }
    if (v.kind === 'gun') return '<span class="hgLock">' + img('lock') + '<span>Schaffe Stufe ' + C.STAGES[C.OPENAT[v.id]].code + '</span></span>';
    const c = cost(v), q = v.kind === 'pilot' ? null : C[v.kind === 'hat' ? 'HATS' : 'PAINTS'].find(z => z.id === v.id); if (q && q.boss) return '<span class="hgLock">' + img('lock') + '<span>' + starsBoss(q.boss) + '</span></span>';
    const can = S.acorns >= c; return '<button type="button" class="btn act' + (can ? ' green' : ' poor') + '">' + (can ? 'Kaufen' : 'Noch ' + (c - S.acorns)) + '<span class="cst">' + c + img('acorn') + '</span></button>';
  }
  function info(v) {
    let h = ''; const bar = n => { let s = ''; for (let i = 0; i < 5; i++) s += '<i class="' + (i < n ? 'f' : '') + '"></i>'; return '<span class="hgB">' + s + '</span>'; };
    if (v.kind === 'plane') {
      const q = C.PLANES[v.id], i = q.init, sp = clamp(Math.round(3 + ((q.fly && q.fly.sp || 0) + (i.turbo || 0) * 0.1) * 8), 1, 5), hearts = 3 + (i.hp || 0), tal = Object.keys(i).filter(z => PU[z] && PU[z].cat === 'p'), short = q.desc.replace(/(Eigene Waffe|Dazu)[^.]*\.\s*/g, '').trim();
      h = '<h3>' + q.name + '</h3>' + (short ? '<p class="tx">' + short + '</p>' : '') + '<div class="hgS"><span aria-label="' + hearts + ' Herzen">' + Array(hearts).fill(img('heart')).join('') + '</span><span aria-label="Tempo ' + sp + ' von 5">' + img('ic_speed') + bar(sp) + '</span>' + (i.charge ? '<span>' + img('ic_charge') + '+' + i.charge + '</span>' : '') + '</div>' +
        row(q.skill.icon, q.skill.name, q.skill.desc) + (i.weapon ? row('cap_' + i.weapon, PU[i.weapon].name, 'Eigene Waffe' + (i.wl > 1 ? ' auf Stufe ' + i.wl : '')) : '') + (tal.length ? '<div class="hgI">' + tal.map(z => '<span>' + img('cap_' + z) + PU[z].name + '</span>').join('') + '</div>' : '');
    } else if (v.kind === 'pilot') { const q = C.PILOTS[v.id]; h = '<h3>' + q.name + '</h3>' + row('pilot' + v.id, q.animal, q.desc); }
    else if (v.kind === 'gun') { const q = PU[v.id], own = C.PLANES[curPlane()].init.weapon === v.id; h = '<h3>' + q.name + '</h3>' + row('cap_' + v.id, 'Hauptwaffe', q.desc) + '<p class="tx">' + (own ? 'Gehört zu deinem Flugzeug. ' : '') + 'Bleibt den ganzen Flug. Umbauten verwandeln sie unterwegs.</p>'; }
    else { const q = C[v.kind === 'hat' ? 'HATS' : 'PAINTS'].find(z => z.id === v.id); h = '<h3>' + q.name + '</h3><p class="tx">' + (v.kind === 'hat' ? 'Steht jedem Piloten.' : 'Nur für dieses Flugzeug: ' + C.PLANES[curPlane()].name + '.') + ' Verändert nur das Aussehen.</p>'; }
    return '<div class="hgX">' + h + '</div><div class="hgF">' + foot(v) + '</div>';
  }
  const start = s => s === 'plane' ? { kind: 'plane', id: curPlane() } : s === 'pilot' ? { kind: 'pilot', id: curPilot() } : s === 'gun' ? { kind: 'gun', id: F.gun() } : { kind: 'hat', id: S.hat };
  function renderHangar(keep) {
    if (!view || !keep && seen !== sec) view = start(sec); seen = sec;
    $('hgTabs').innerHTML = SEC.map(q => { const l = list(q[0]), n = l.filter(isOpen).length; return '<button type="button" class="hgTab' + (q[0] === sec ? ' on' : '') + '" data-sec="' + q[0] + '" role="tab" aria-selected="' + (q[0] === sec) + '">' + img(q[2]) + '<span>' + q[1] + '<small>' + n + '/' + l.length + '</small></span></button>'; }).join('');
    const st = $('hgStrip'), x = st.scrollLeft; st.innerHTML = list(sec).map(tile).join(''); st.scrollLeft = x; $('hgInfo').innerHTML = info(view); demo.set(view.kind === 'gun' ? view.id : ''); kick();
  }
  function center(smooth) { const t = $('hgStrip').querySelector('.view'); if (t) { const s = $('hgStrip'); s.scrollTo({ left: t.offsetLeft - s.clientWidth / 2 + t.offsetWidth / 2, behavior: smooth && !low() ? 'smooth' : 'auto' }); } }
  function choose(v) {
    const before = look(), was = isOn(v); view = v; let ok = true; if (isOpen(v) && !was) { ok = F.select(v.kind === 'gun' ? 'weapon' : v.kind, v.id); } else sfx(isOpen(v) ? 'ui' : 'deny');
    const now = look(); if (now.plane !== before.plane) { old = before.src('0'); swap = low() ? 0 : 1; if (!low()) sfx('swoop'); } else if (now.key !== before.key) { hop = 1; const p = hg.spot; if (p) spark(14, p.x + p.w / 2, p.y + p.h / 2, 90, ['#ffd45c', '#ffffff', '#8af2b4'], 20); }
    renderHangar(true); center(true); restart($('hgInfo'), 'fresh'); return ok;
  }
  function step(d) { const l = list(sec), i = l.findIndex(q => same(q, view)); sndInit(); choose(l[(i + d + l.length) % l.length]); }
  $('hgTabs').addEventListener('click', e => { const b = e.target.closest('.hgTab'); if (!b) return; sndInit(); if (b.dataset.sec !== sec) { const before = look(); sec = b.dataset.sec; view = null; $('hgStrip').scrollLeft = 0; sfx('ui'); renderHangar(); if (look().plane !== before.plane) { old = before.src('0'); swap = low() ? 0 : 1; } center(); } });
  $('hgStrip').addEventListener('click', e => { const b = e.target.closest('.hgT'); if (!b) return; sndInit(); choose({ kind: b.dataset.kind, id: b.dataset.kind === 'gun' ? b.dataset.k : +b.dataset.k }); });
  $('hgPrev').addEventListener('click', () => step(-1)); $('hgNext').addEventListener('click', () => step(1));
  $('hgInfo').addEventListener('click', e => { const b = e.target.closest('.act'); if (!b) return; sndInit(); const v = view; if (!F.buy(v.kind, v.id)) { restart(b, 'shake'); return; } F.select(v.kind, v.id); hop = 1; renderHangar(true); if (window.UNLOCK) window.UNLOCK.show([{ kind: v.kind, id: v.id }]); });
  { let x0 = null; const c = $('hgSpot'); c.addEventListener('pointerdown', e => { x0 = e.clientX; }); c.addEventListener('pointerup', e => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 34) step(d < 0 ? 1 : -1); else { hop = 1; sndInit(); sfx('jump'); } }); }      // swipe to browse, tap: a little hop

  const hg = Stage($('hgC'), () => $('hgSpot')), boomAt = (x, y) => { for (let i = 0; i < 5; i++) bits.push({ x: x, y: y, vx: (Math.random() - 0.7) * 90, vy: (Math.random() - 0.5) * 90, c: i & 1 ? '#ffe27a' : '#ff9a3c', l: 0.3, g: 0 }); };
  const demo = window.UNLOCK.Demo({ g: hg.g, x: () => gunX() + 24, y: () => hg.spot.y + hg.spot.h / 2, right: () => hg.spot.x + hg.spot.w - 9, bottom: () => hg.spot.y + hg.spot.h, solid: true, boom: boomAt }), gunX = () => hg.spot.x + Math.max(26, hg.spot.w * 0.2);
  const shades = {};                                        // a plane that is not yours yet: only its shape
  function shade(i) { if (!ready(i)) return null; if (shades[i.src]) return shades[i.src]; const c = sheet(i.width, i.height), g = c.getContext('2d'); g.drawImage(i, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#2a2448'; g.fillRect(0, 0, i.width, i.height); g.globalCompositeOperation = 'destination-over'; [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(d => { const q = sheet(i.width, i.height), h = q.getContext('2d'); h.drawImage(i, d[0], d[1]); h.globalCompositeOperation = 'source-in'; h.fillStyle = '#8a80c8'; h.fillRect(0, 0, i.width, i.height); g.drawImage(q, 0, 0); }); return shades[i.src] = c; }
  function drawHangar(dt, now) {
    if (!hg.fit() || !hg.spot) return; const g = hg.g, W = hg.W, H = hg.H, s = hg.spot, cx = Math.round(s.x + s.w / 2), cy = Math.round(s.y + s.h / 2), key = [W, H, cx, cy].join(); if (hg.key !== key) { hg.key = key; hg.bg = paintHangar(W, H, cx, cy, hg.rect($('hgStage')).x); } g.drawImage(hg.bg, 0, 0);
    const gw = Math.min(118, W * 0.62), gx = Math.round(cx - gw / 2), gy = Math.max(10, Math.round(cy - 52)), fl = Math.min(H - 14, Math.round(cy + 25)), q = Pen(g);
    g.save(); g.beginPath(); g.rect(gx, gy, gw, fl - gy - 18); g.clip(); [[0, 6, 5], [47, 17, 3.4], [88, 9, 4.4]].forEach((c, i) => { const x = gx + ((c[0] + now * c[2]) % (gw + 40)) - 20; q.ell(x, gy + c[1] + 3, 10, 3.4, '#ffffff'); q.ell(x - 5, gy + c[1] + 1, 5, 4, '#ffffff'); q.ell(x + 4, gy + c[1], 6, 4.4, '#ffffff'); }); g.restore();
    [cx - gw / 2 - 26, cx + gw / 2 + 26].forEach((x, i) => { if (x < s.x - 34 || x < 6 || x > W - 6 || (innerWidth > innerHeight && x < 34)) return; const a = Math.sin(now * 1.2 + i * 2) * 0.09, lx = x + Math.sin(a) * 20; q.r(x, 5, 1, 1, '#2c1410'); for (let y = 0; y < 18; y++) q.r(x + Math.sin(a) * y, 5 + y, 1, 1, '#2c1410'); g.globalAlpha = 0.13; g.fillStyle = '#ffe9a0'; g.beginPath(); g.moveTo(lx - 5, 28); g.lineTo(lx + 6, 28); g.lineTo(lx + 27, fl + 4); g.lineTo(lx - 26, fl + 4); g.fill(); g.globalAlpha = 1; q.ell(lx, 26, 7, 4, '#2c1410'); q.ell(lx, 25, 6, 3, '#e5523c'); q.r(lx - 5, 27, 11, 2, '#fff2b0'); });
    const L = look(), v = view || start(sec), lockd = !isOpen(v) && v.kind === 'plane', spin = Math.floor(now * 22) % 2, idle = Math.sin(now * 2.4) * 1.6; swap = Math.max(0, swap - dt * 1.9); hop = Math.max(0, hop - dt * 2.4); const jump = Math.sin(hop * Math.PI) * 9, blink = now % 4.6 > 4.45 ? 'pose1_' : hop > 0 ? 'pose2_' : '';
    if (v.kind === 'gun') {                                  // test bench: the plane fires at a target
      const tx = s.x + s.w - 8, ty = cy; q.r(tx - 1, ty + 10, 3, fl - ty - 8, '#2c1410'); q.r(tx, ty + 10, 1, fl - ty - 8, '#a8683c'); [[13, '#2c1410'], [12, '#fff6dc'], [9, '#e5523c'], [6, '#fff6dc'], [3, '#e5523c']].forEach(r => q.ell(tx, ty, r[0] * 0.55, r[0], r[1])); demo.step(dt, true); demo.draw(); const i = pic(L.src(blink + spin)); if (ready(i)) g.drawImage(i, Math.round(gunX() - i.width / 4), Math.round(cy - i.height / 4 - 3 + idle), Math.round(i.width / 2), Math.round(i.height / 2)); if (!isOpen(v)) { const l = pic(F.icon('lock')); if (ready(l)) g.drawImage(l, Math.round(gunX() - 8), cy - 34 + Math.round(idle)); }
    } else {
      const put = (i, x, y, r) => { if (!i || !i.width) return; g.save(); g.translate(Math.round(x), Math.round(y)); if (r) g.rotate(r); g.drawImage(i, -Math.round(i.width / 2), -Math.round(i.height / 2)); g.restore(); }, e = 1 - swap, inn = Math.min(1, e * 1.4), k = 1 - Math.pow(1 - inn, 3), base = cy + 3;
      g.globalAlpha = 0.35; q.ell(cx + (1 - k) * -W * 0.7, fl + 3, 32 - jump, 4, '#1c1010'); g.globalAlpha = 1; if (swap > 0 && old) { const o = e * e * W * 0.95; put(pic(old), cx + o, base - e * 12, -e * 0.22); }
      const i = pic(L.src(blink + (lockd ? 0 : spin))), x = cx - (1 - k) * W * 0.75, y = base + idle - jump; put(lockd ? shade(i) : ready(i) ? i : null, x, y, (1 - k) * 0.25); if (swap > 0 && Math.random() < dt * 40) bits.push({ x: x - 30, y: fl, vx: -30, vy: -10, c: '#d8c8b8', l: 0.4, g: 0 });
      if (lockd && swap < 0.2) { const l = pic(F.icon('lock')); if (ready(l)) g.drawImage(l, Math.round(cx - l.width / 2), Math.round(cy - 6 + Math.sin(now * 3) * 1.5)); } else if (!isOpen(v) && v.kind !== 'plane') { if (Math.random() < dt * 6) bits.push({ x: cx + (Math.random() - 0.5) * 80, y: cy + (Math.random() - 0.5) * 50, vx: 0, vy: -12, c: '#fff6c0', l: 0.6, g: 0 }); }
    }
    drawBits(g, dt);
  }

  // ================================================================ workshop
  let part = 'hull', job = null, flash = 0;
  const ws = Stage($('wsC'), () => $('wsSpot'), 180), SHORT = { rate: 'Tempo', bombs: 'Lager', revive: 'Engel' }, U = id => C.UPG[id];
  function renderShop() {
    let lv = 0; C.UPGRADES.forEach(u => { lv += up(u.id); }); $('shopInfo').textContent = lv + '/' + C.UPGRADES.length * 5;
    $('shop').innerHTML = C.UPGRADES.map(u => { const l = up(u.id), max = l >= u.max, can = !max && S.acorns >= u.cost[l]; let d = ''; for (let i = 0; i < u.max; i++) d += '<i class="' + (i < l ? 'f' : '') + '"></i>';
      return '<button type="button" class="wsT' + (u.id === part ? ' on' : '') + (max ? ' max' : can ? ' can' : '') + '" data-id="' + u.id + '" aria-pressed="' + (u.id === part) + '"><img src="' + P.url(u.id, l) + '" alt=""><b>' + (SHORT[u.id] || u.name) + '</b><span class="wsD" aria-label="Stufe ' + l + ' von ' + u.max + '">' + d + '</span><small>' + (max ? img('star1') : u.cost[l] + img('acorn')) + '</small>' + (can ? img('ic_hammer', 'cn') : '') + '</button>'; }).join('');
    const u = U(part), l = up(part), max = l >= u.max, can = !max && S.acorns >= u.cost[l];
    $('wsInfo').innerHTML = '<div class="hgX"><div class="wsH"><h3>' + u.name + '</h3><p class="wsM"><span class="m' + l + '">' + P.mat[l] + '</span>' + (max ? '' : img('ic_arrow') + '<span class="m' + (l + 1) + '">' + P.mat[l + 1] + '</span>') + '</p></div>' + (l ? '<p class="tx wsN">' + img('ic_check') + '<span>' + u.say(l) + '</span></p>' : '<p class="tx">' + u.desc + '</p>') + (max ? '<p class="tx wsG">' + img('star1') + '<span>Besser geht es nicht!</span></p>' : '<p class="tx wsG">' + img('ic_hammer') + '<span>' + u.say(l + 1) + '</span></p>') + '</div>' +
      '<div class="hgF">' + (max ? '<span class="hgOn">' + img('star1') + 'Voll ausgebaut</span>' : '<button type="button" class="btn act' + (can ? ' green' : ' poor') + '">' + (can ? l ? 'Verbessern' : 'Bauen' : 'Noch ' + (u.cost[l] - S.acorns)) + '<span class="cst">' + u.cost[l] + img('acorn') + '</span></button>') + '</div>'; kick();
  }
  $('shop').addEventListener('click', e => { const b = e.target.closest('.wsT'); if (!b) return; sndInit(); if (part !== b.dataset.id) { part = b.dataset.id; job = null; sfx('ui'); renderShop(); restart($('wsInfo'), 'fresh'); flash = 0.4; } });
  $('wsInfo').addEventListener('click', e => { const b = e.target.closest('.act'); if (!b) return; sndInit(); const from = up(part); if (!F.buy('upgrade', part)) { restart(b, 'shake'); return; } job = low() ? null : { id: part, from: from, t: 0, n: 0 }; renderShop(); const t = document.querySelector('#shop .wsT.on'); if (t) { restart(t, 'pop'); const f = t.querySelectorAll('.wsD .f'); if (f.length) f[f.length - 1].classList.add('new'); } });
  function drawShop(dt, now) {
    if (!ws.fit() || !ws.spot) return; const g = ws.g, W = ws.W, H = ws.H, b = ws.spot, w = ws.rect($('shop')), key = [W, H, b.x, b.y, b.w, b.h, w.y, w.h].join(); if (ws.key !== key) { ws.key = key; ws.bg = paintShop(W, H, b, w); } g.drawImage(ws.bg, 0, 0); const top = ws.bg.top, cx = Math.round(b.x + b.w / 2), q = Pen(g);
    // lamp over the bench
    const a = Math.sin(now * 1.1) * 0.05, lx = cx + Math.sin(a) * 30; g.globalAlpha = 0.16; g.fillStyle = '#ffe9a0'; g.beginPath(); g.moveTo(lx - 6, b.y + 8); g.lineTo(lx + 7, b.y + 8); g.lineTo(lx + 44, top + 4); g.lineTo(lx - 43, top + 4); g.fill(); g.globalAlpha = 1; for (let y = w && w.y + w.h < b.y + 10 ? w.y + w.h + 4 : 0; y < b.y + 4; y++) q.r(cx + Math.sin(a) * 30 * y / Math.max(1, b.y + 4), y, 1, 1, '#2c1410'); q.ell(lx, b.y + 6, 9, 4, '#2c1410'); q.ell(lx, b.y + 5, 8, 3, '#3a9a6a'); q.r(lx - 7, b.y + 8, 15, 2, '#fff2b0');
    // your pilot behind the bench
    const pi = pic(F.icon('pilot' + curPilot())); let hit = 0; if (job) { job.t += dt; const n = Math.floor(job.t / 0.27); hit = 1 - (job.t / 0.27) % 1; if (n > job.n && n < 4) { sfx('hit'); sfx('stomp'); spark(14, cx + 4, top - 22, 120, ['#ffe27a', '#ffffff', '#ff9a3c'], 50); } if (n > job.n) job.n = n; if (job.t > 1.12) { job = null; flash = 1; sfx('unlock'); spark(34, cx, top - 24, 150, ['#ffd45c', '#ffffff', '#8af2b4', '#8cc8ff'], 60); } }
    if (ready(pi)) { const px = Math.round(b.x + Math.max(20, b.w * 0.17)), py = top - pi.height + 3 + Math.round(Math.sin(now * 2.2) * 1) - (job ? Math.round(hit * 4) : 0); g.save(); g.beginPath(); g.rect(0, 0, W, top); g.clip(); g.drawImage(pi, px - Math.round(pi.width / 2), py); g.restore(); q.r(px - 9, top - 3, 6, 4, '#2c1410'); q.r(px - 8, top - 2, 4, 3, '#ffd9a0'); }
    const id = part, L = job ? job.from : up(id), im = P.get(id, L), bob = L ? 0 : Math.sin(now * 2) * 1.5, s = 1; flash = Math.max(0, flash - dt * 2.2);
    if (!L) { q.r(cx - 25, top - 50, 50, 50, '#16345e'); q.r(cx - 24, top - 49, 48, 48, '#24508c'); for (let i = 6; i < 48; i += 8) { q.r(cx - 24 + i, top - 49, 1, 48, '#2f62a4'); q.r(cx - 24, top - 49 + i, 48, 1, '#2f62a4'); } q.r(cx - 24, top - 49, 48, 1, '#8cc8ff'); }
    g.save(); g.translate(cx, top); const sq = job ? 1 - hit * 0.06 : 1 + Math.sin(flash * Math.PI) * 0.14; g.scale((2 - sq) * s, sq * s); g.drawImage(im, -24, -48 + Math.round(bob)); g.restore(); if (flash > 0.55) { g.globalAlpha = (flash - 0.55) * 1.8; const m = sheet(48, 48), h = m.getContext('2d'); h.drawImage(im, 0, 0); h.globalCompositeOperation = 'source-in'; h.fillStyle = '#fffbe8'; h.fillRect(0, 0, 48, 48); g.drawImage(m, cx - 24, top - 48); g.globalAlpha = 1; }
    if (L >= 4 && Math.random() < dt * 5) bits.push({ x: cx + (Math.random() - 0.5) * 44, y: top - 6 - Math.random() * 40, vx: 0, vy: -6, c: '#ffffff', l: 0.45, g: 0 });
    const ha = pic(F.icon('ic_hammer')); if (ready(ha)) { g.save(); if (job) { g.translate(cx - 26, top - 12); g.rotate(-1.1 + (1 - hit) * (1 - hit) * 1.9); g.drawImage(ha, -8, -26); } else g.drawImage(ha, Math.round(b.x + b.w * 0.78), top - 26); g.restore(); }
    drawBits(g, dt);
  }

  // ================================================================ loop: only while one of the two rooms is visible
  let raf = 0, last = 0; const tabOn = t => $('scr-' + t).classList.contains('on') && F.state() === 'menu';
  let wallOf = 'map'; const wall = Stage($('wallC'), () => $('scr-' + wallOf));      // one canvas behind the menu, never inside the scrolling field
  function drawWall(t) { wallOf = t; const s = wall; if (!s.fit() || !s.spot) return; const key = [t, s.W, s.H, s.spot.x, s.spot.y, s.spot.w, s.spot.h].join(); if (s.key === key) return; s.key = key; s.g.drawImage(paintWall(s.W, s.H, s.spot, t), 0, 0); }
  function loop(n) { const h = tabOn('hangar'), s = tabOn('shop'), wl = h || s ? '' : ['map', 'missions', 'codex'].find(tabOn); if (wl) { raf = requestAnimationFrame(loop); last = 0; drawWall(wl); return; } if (!h && !s) { raf = 0; last = 0; bits.length = 0; return; } raf = requestAnimationFrame(loop); if (document.hidden) return; const dt = Math.min(0.05, last ? (n - last) / 1000 : 0.016); last = n; if (h) drawHangar(dt, n / 1000); else drawShop(dt, n / 1000); }
  function kick() { if (!raf) raf = requestAnimationFrame(loop); }
  $('hgPrev').innerHTML = img('ic_prev'); $('hgNext').innerHTML = img('ic_next');
  addEventListener('keydown', e => { if (!tabOn('hangar') || window.UNLOCK.active() || $('settings').classList.contains('on')) return; if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') { e.preventDefault(); step(e.code === 'ArrowLeft' ? -1 : 1); } });
  window.HANGAR = { wake: kick, render: () => renderHangar(seen === sec), shop: renderShop, open(s) { sec = s; view = null; }, enter() { view = null; seen = null; setTimeout(() => center(), 0); }, section: () => sec, view: () => view };
})();
