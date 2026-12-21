// FLITZ – Kleiner Held, grosse Welt. Cute side-scrolling shoot'em up rendered with Three.js (orthographic, low-res pixel buffer).
(function () {
  'use strict';
  const T = 16, VH = 240, S = 2;
  // The view was zoomed out from 176 to 240 units (sprites keep 2 px per unit, so they look ~74% as big on screen).
  // Z = how much larger the view is than the original 176-unit one: speeds scale with it so pacing stays the same in screen terms.
  const Z = VH / 176;
  const A = window.ART, C = window.CONTENT, RAW_SND = window.SND || {};
  const $ = id => document.getElementById(id);
  // audio wrapper: a missing or unknown sound must never break the game
  const SND = {};
  ['init', 'sfx', 'music', 'pause', 'setMuted'].forEach(k => { SND[k] = function (a, b) { try { if (RAW_SND[k]) return RAW_SND[k](a, b); } catch (e) {} }; });
  SND.isMuted = () => { try { return !!RAW_SND.isMuted(); } catch (e) { return false; } };

  // ---------------------------------------------------------------- save (flitz_save3) + events
  const SAVE_KEY = 'flitz_save3';
  function freshSave() { return { v: 3, acorns: 0, upgrades: {}, pilots: [true, false, false, false, false], pilot: 0, plane: 0, stages: {}, fx: true, stats: { kills: 0, runs: 0, deaths: 0 }, missions: {}, tail: { s: -1, n: 0 } }; }
  const save = freshSave();           // never reassigned: window.FLITZ.save stays the same object
  // Takes any parsed value and copies only well-formed data into the live save (junk, strings, NaN, wrong types are repaired).
  function adopt(s) {
    if (!s || typeof s !== 'object' || Array.isArray(s) || s.v !== 3) return false;
    const f = freshSave(), obj = o => (o && typeof o === 'object' && !Array.isArray(o) ? o : {});
    const int = (v, lo, hi) => { v = Math.floor(+v); return v >= lo ? Math.min(hi, v) : lo; };      // NaN -> lo
    Object.keys(save).forEach(k => { delete save[k]; });
    Object.assign(save, f);
    save.acorns = int(s.acorns, 0, 9999999);
    const U = obj(s.upgrades); C.UPGRADES.forEach(u => { const l = int(U[u.id], 0, u.max); if (l > 0) save.upgrades[u.id] = l; });
    if (Array.isArray(s.pilots)) for (let i = 1; i < 5; i++) save.pilots[i] = s.pilots[i] === true;
    const G = obj(s.stages);
    for (let i = 0; i < C.STAGES.length; i++) { const r = G[i]; if (r && typeof r === 'object' && r.done) save.stages[i] = { done: true, stars: int(r.stars, 0, 3), best: int(r.best, 0, 5999) }; }
    const M = obj(s.missions); C.MISSIONS.forEach(m => { if (M[m.id]) save.missions[m.id] = true; });
    const T = obj(s.stats); for (const k in T) if (/^[a-zA-Z_]\w{0,23}$/.test(k) && Object.prototype.hasOwnProperty.call(T, k)) save.stats[k] = int(T[k], 0, 1e9);
    save.fx = s.fx !== false;
    const W = obj(s.tail); save.tail = { s: int(W.s, -1, C.STAGES.length - 1), n: int(W.n, 0, 99) };
    save.pilot = int(s.pilot, 0, 4); if (!save.pilots[save.pilot]) save.pilot = 0;
    save.plane = int(s.plane, 0, 4); if (!planeOpen(save.plane)) save.plane = 0;
    return true;
  }
  try { adopt(JSON.parse(localStorage.getItem(SAVE_KEY) || 'null')); } catch (e) {}
  const listeners = {};
  function on(evt, fn) { (listeners[evt] || (listeners[evt] = [])).push(fn); return function () { const a = listeners[evt], i = a.indexOf(fn); if (i >= 0) a.splice(i, 1); }; }
  function emit(evt, data) { (listeners[evt] || []).slice().forEach(fn => { try { fn(data); } catch (e) { console.error(e); } }); }
  function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {} emit('save', save); }

  // ---------------------------------------------------------------- renderer
  const canvas = $('game');
  const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: false, alpha: false });
  renderer.setPixelRatio(1);
  const scene = new THREE.Scene();
  let VW = 320;
  const cam = new THREE.OrthographicCamera(0, VW, 0, -VH, -10, 10);
  cam.position.z = 5;
  const view = { x: 0, y: 0 };

  function tex(cv, repeat) {
    const t = new THREE.CanvasTexture(cv);
    t.magFilter = t.minFilter = THREE.NearestFilter; t.generateMipmaps = false;
    if (repeat) t.wrapS = THREE.RepeatWrapping;
    return t;
  }
  function mat(t) { return new THREE.MeshBasicMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide }); }
  const atlasMat = mat(tex(A.canvas));
  const AW = A.canvas.width, AH = A.canvas.height;
  const unit = new THREE.PlaneGeometry(1, 1);

  // background: sky + two parallax layers, rebuilt per theme
  const skyCv = document.createElement('canvas');
  const sky = new THREE.Mesh(unit, mat(tex(skyCv))); sky.renderOrder = 0; scene.add(sky);
  const farCv = document.createElement('canvas'); farCv.width = 512; farCv.height = 512;
  const nearCv = document.createElement('canvas'); nearCv.width = 512; nearCv.height = 512;
  const far = new THREE.Mesh(unit, mat(tex(farCv, true))); far.renderOrder = 1; scene.add(far);
  const near = new THREE.Mesh(unit, mat(tex(nearCv, true))); near.renderOrder = 2; scene.add(near);
  const world = new THREE.Group(); scene.add(world);

  // sprites are pooled: kill() parks the mesh, Spr.get() reuses it (no geometry churn for bullets and particles)
  class Spr {
    constructor(frame, order) {
      this.geo = new THREE.PlaneGeometry(1, 1);
      this.mesh = new THREE.Mesh(this.geo, atlasMat);
      this.frame = null; this.w = 1; this.h = 1;
      this.reset(frame, order);
    }
    reset(frame, order) {
      this.mesh.renderOrder = order || 20; this.mesh.visible = true; this.mesh.rotation.z = 0;
      this.flip = false; this.flipY = false; this.sc = 1; this.sx = 1; this.sy = 1; this.dead = false;
      this.set(frame); world.add(this.mesh); return this;
    }
    set(name) {
      if (name === this.frame) return;
      let f = A.frames[name]; if (!f) { if (!Spr.missing[name]) { Spr.missing[name] = 1; console.warn('missing sprite frame: ' + name); } name = 'nut'; f = A.frames.nut; if (this.frame === name) return; }
      this.frame = name; this.w = f.w; this.h = f.h;
      const u0 = f.x / AW, u1 = (f.x + f.w) / AW, v0 = 1 - f.y / AH, v1 = 1 - (f.y + f.h) / AH;
      const uv = this.geo.attributes.uv;
      uv.setXY(0, u0, v0); uv.setXY(1, u1, v0); uv.setXY(2, u0, v1); uv.setXY(3, u1, v1);
      uv.needsUpdate = true;
    }
    // top-left placement in game units (sc scales around the top-left, sx/sy squash around the centre)
    pos(x, y) {
      const w0 = this.w / S * this.sc, h0 = this.h / S * this.sc, w = w0 * this.sx, h = h0 * this.sy;
      this.mesh.scale.set(this.flip ? -w : w, this.flipY ? -h : h, 1);
      this.mesh.position.set(Math.round(x * S) / S + w0 / 2, -(Math.round(y * S) / S + h0 / 2), 0);
    }
    // centre placement: puts the middle of the frame on (cx, cy) – used to centre art on a hit box
    mid(cx, cy) { this.pos(cx - this.w / S * this.sc / 2, cy - this.h / S * this.sc / 2); }
    kill() { if (this.dead) return; this.dead = true; world.remove(this.mesh); if (Spr.pool.length < 400) Spr.pool.push(this); else this.geo.dispose(); }
    static get(frame, order) { const s = Spr.pool.pop(); return s ? s.reset(frame, order) : new Spr(frame, order); }
  }
  Spr.pool = [];
  Spr.missing = {};
  // ---------------------------------------------------------------- themes (small hero, big world)
  // Game logic runs in 16-unit tiles; everything is drawn at S = 2 px per unit (32 px tiles, 64 px sprites).
  function rng(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const THEMES = {
    kitchen: {
      deco: 'kitchen', style: 'panel', platStyle: 'ruler', sky: [[0, '#f6ecd2'], [1, '#f6ecd2']],
      dirt: '#f3ead6', dirtD: '#d6c9ac', dirtL: '#fffaf0', deep: '#e6dcc4', deepD: '#cabd9f',
      top: '#c98a4e', topL: '#eeb878', topD: '#9c6232', line: '#4a2618',
      plat: '#ffd65a', platL: '#fff0a0', platD: '#b8862a', spike: '#f6f6fb', spikeD: '#a9aabf'
    },
    cellar: {
      deco: 'cellar', style: 'brick', platStyle: 'pipe', sky: [[0, '#191624'], [1, '#191624']],
      dirt: '#746e86', dirtD: '#5f5972', dirtL: '#8a849c', deep: '#4d4860', deepD: '#423d53', mortar: '#2e2a3c', brickHi: '#a29cb4',
      top: '#a8a2b8', topL: '#d3cee0', topD: '#787288', line: '#1c1730',
      plat: '#c8793f', platL: '#f2b070', platD: '#8a4d28', spike: '#e2eefa', spikeD: '#8ea2c0'
    },
    garden: {
      deco: 'garden', style: 'soil', platStyle: 'plank', sky: [[0, '#4fb2f2'], [0.55, '#9fdcf6'], [1, '#e6f8d4']],
      dirt: '#a8713e', dirtD: '#8a5a30', dirtL: '#c48c54', deep: '#7c4f2a', deepD: '#6a4222',
      top: '#62c84c', topL: '#a4ee74', topD: '#3f9a3a', line: '#4a2618',
      plat: '#a8713c', platL: '#d09a58', platD: '#74492a', spike: '#f6f6fb', spikeD: '#a9aabf'
    },
    toys: {
      deco: 'toys', style: 'wood', platStyle: 'plank', sky: [[0, '#d6e8fc'], [1, '#d6e8fc']],
      dirt: '#f0d4a0', dirtD: '#d2b074', dirtL: '#fbe8c4', deep: '#e0c08a', deepD: '#c4a26a',
      top: '#f490aa', topL: '#ffc0d0', topD: '#cc6482', line: '#4a2618',
      plat: '#a8713c', platL: '#d09a58', platD: '#74492a', spike: '#f6f6fb', spikeD: '#a9aabf'
    },
    roofs: {
      deco: 'roofs', style: 'brick', platStyle: 'plank', sky: [[0, '#3a2a6e'], [0.36, '#9a4686'], [0.68, '#f58a5c'], [1, '#ffd98a']],
      dirt: '#b85a42', dirtD: '#9c4836', dirtL: '#d27458', deep: '#86402f', deepD: '#733528', mortar: '#52261c', brickHi: '#e69478',
      top: '#e57a40', topL: '#ffb06a', topD: '#b4522a', line: '#33161e',
      plat: '#9a6a44', platL: '#c99864', platD: '#66422a', spike: '#f6ece6', spikeD: '#b8a29c'
    }
  };
  const B = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const Q = (g, c, x, y, w, h) => B(g, c, x * 2, y * 2, w * 2, h * 2);
  function disc(g, cx, cy, rad) { for (let y = -rad; y <= rad; y++) { const w = Math.floor(Math.sqrt(rad * rad - y * y)); g.fillRect(cx - w, cy + y, w * 2, 1); } }
  const Buf = A.Buf;
  function paste(g, buf, x, y) { const c = document.createElement('canvas'); c.width = buf.w; c.height = buf.h; buf.draw(c.getContext('2d'), 0, 0); g.drawImage(c, Math.round(x), Math.round(y)); }

  function paintSky(th) {
    skyCv.width = VW * S; skyCv.height = VH * S;
    const g = skyCv.getContext('2d'), W = VW * S, H = VH * S, bands = 30;
    const tmp = document.createElement('canvas'); tmp.width = 1; tmp.height = 64;
    const tg = tmp.getContext('2d'), gr = tg.createLinearGradient(0, 0, 0, 64);
    th.sky.forEach(s => gr.addColorStop(s[0], s[1])); tg.fillStyle = gr; tg.fillRect(0, 0, 1, 64);
    for (let i = 0; i < bands; i++) {
      const d = tg.getImageData(0, Math.floor((i + 0.5) / bands * 64), 1, 1).data;
      g.fillStyle = 'rgb(' + d[0] + ',' + d[1] + ',' + d[2] + ')';
      g.fillRect(0, Math.floor(i * H / bands), W, Math.ceil(H / bands) + 1);
    }
    if (th.deco === 'garden') {
      const r = rng(5), sx = W - 130;
      g.fillStyle = 'rgba(255,250,210,0.5)'; disc(g, sx, 84 * Z, 44); g.fillStyle = '#fff6b8'; disc(g, sx, 84 * Z, 32); g.fillStyle = '#fffce6'; disc(g, sx - 4, 84 * Z - 4, 22);
      for (let i = 0; i < 6; i++) {
        const x = Math.floor(r() * W), y = Math.floor((44 + r() * 110) * Z), w = 50 + Math.floor(r() * 50);
        g.fillStyle = '#ffffff'; g.fillRect(x, y, w, 12); disc(g, x, y + 6, 6); disc(g, x + w, y + 6, 6); disc(g, x + w * 0.3, y - 2, 11); disc(g, x + w * 0.62, y - 5, 13);
        g.fillStyle = '#dff0fb'; g.fillRect(x, y + 10, w, 2);
      }
    }
    if (th.deco === 'roofs') {
      const r = rng(7), sx = Math.floor(W * 0.68);
      g.fillStyle = '#ffe3a0'; disc(g, sx, 224 * Z, 56); g.fillStyle = '#fff0b8'; disc(g, sx, 224 * Z, 48); g.fillStyle = '#fffbe0'; disc(g, sx, 224 * Z, 38);
      for (let i = 0; i < 7; i++) {
        const x = Math.floor(r() * W), y = Math.floor((40 + r() * 150) * Z), w = 60 + Math.floor(r() * 70);
        g.fillStyle = 'rgba(255,196,170,0.6)'; g.fillRect(x, y, w, 6); disc(g, x, y + 3, 3); disc(g, x + w, y + 3, 3); g.fillRect(x + 14, y - 5, w - 34, 5);
        g.fillStyle = 'rgba(255,230,200,0.6)'; g.fillRect(x + 6, y, w - 20, 2);
      }
      for (let i = 0; i < 26; i++) { const x = Math.floor(r() * W), y = Math.floor(r() * 90 * Z); g.fillStyle = '#fff'; g.fillRect(x, y, 2, 2); if (i % 5 === 0) { g.fillRect(x - 2, y, 6, 2); g.fillRect(x, y - 2, 2, 6); } }
    }
    sky.material.map.needsUpdate = true;
  }

  // soft background prop helpers (self-coloured outline keeps them behind the action)
  function jar(w, h, glass, fill, lid, label) {
    const b = new Buf(w + 4, h + 12);
    b.rect(2, 12, w, h - 2, glass); b.ell(2 + w / 2, 14, w / 2, 5, glass); b.ell(2 + w / 2, h + 6, w / 2, 5, glass);
    b.rect(4, 22, w - 4, h - 16, fill, [glass]); b.ell(2 + w / 2, h + 5, w / 2 - 2, 4, fill, [glass]);
    b.rect(5, 16, 3, h - 10, '#ffffff', [glass, fill]);
    if (label) { b.rect(2 + w / 2 - 10, 30, 20, 16, '#fff8e6'); b.ell(2 + w / 2 - 3, 37, 3.4, 3.4, label); b.ell(2 + w / 2 + 3, 37, 3.4, 3.4, label); b.poly([[2 + w / 2 - 6.5, 38], [2 + w / 2 + 6.5, 38], [2 + w / 2, 45]], label); }
    b.rect(0, 2, w + 4, 10, lid); b.rect(0, 2, w + 4, 3, '#ffffff', [lid]);
    return b;
  }
  function crop2(b, keep) { for (let y = 0; y < b.h; y++) for (let x = 0; x < b.w; x++) if (!keep(x, y)) b.d[y * b.w + x] = 0; }
  function paintLayers(th) {
    const f = farCv.getContext('2d'), n = nearCv.getContext('2d');
    f.clearRect(0, 0, 512, 512); n.clearRect(0, 0, 512, 512);
    if (th.deco === 'garden') {
      // ---- far: hills, picket fence, giant sunflowers; near: huge grass, tulips, a toadstool
      const hill = (col, base, a, ph) => { f.fillStyle = col; for (let x = 0; x < 512; x++) { const y = Math.round(base + a * Math.sin(x / 512 * Math.PI * 2 + ph) + a * 0.4 * Math.sin(x / 512 * Math.PI * 6 + ph * 2)); f.fillRect(x, y, 1, 512 - y); } };
      hill('#c6ecc0', 300, 24, 0.5); hill('#a6e09c', 352, 18, 2.4);
      [[80, 236], [300, 208], [444, 252]].forEach((q, k) => {
        const b = new Buf(130, 300), cx = 65, cy = 60;
        b.cap(cx, cy, cx + (k - 1) * 4, 300, 4, 5, '#5aa84e'); b.rim('#5aa84e', 1, 0, '#4a9040', 2);
        b.ell(cx - 24, 150, 20, 9, '#6dbb5a', null, 0.5); b.ell(cx + 26, 190, 22, 10, '#6dbb5a', null, -0.5); b.ell(cx - 22, 146, 12, 3, '#8fd47a', ['#6dbb5a'], 0.5); b.ell(cx + 24, 186, 13, 3, '#8fd47a', ['#6dbb5a'], -0.5);
        for (let i = 0; i < 16; i++) { const a = i / 16 * Math.PI * 2; b.ell(cx + Math.cos(a) * 36, cy + Math.sin(a) * 36, 15, 8, i % 2 ? '#f6c63c' : '#ffd95a', null, a); }
        b.ell(cx, cy, 26, 26, '#8a5a32'); b.ell(cx - 4, cy - 4, 18, 18, '#a8743f', ['#8a5a32']); for (let i = 0; i < 20; i++) { const a = i * 2.4, r = 4 + i * 1.05; b.rect(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 2, 2, '#6b411f'); }
        b.outline('#c08a2a'); paste(f, b, q[0] - 65, q[1] - 60);
      });
      for (let i = 0; i < 22; i++) { const x = i * 24 - 4; B(f, '#fbf8ee', x, 396, 15, 116); B(f, '#fbf8ee', x + 2, 390, 11, 6); B(f, '#fbf8ee', x + 5, 385, 5, 5); B(f, '#ffffff', x + 1, 396, 3, 116); B(f, '#ddd6c2', x + 13, 396, 2, 116); }
      B(f, '#efe9d8', 0, 414, 512, 10); B(f, '#ffffff', 0, 414, 512, 2); B(f, '#d2cbb6', 0, 424, 512, 2); B(f, '#efe9d8', 0, 466, 512, 10); B(f, '#ffffff', 0, 466, 512, 2); B(f, '#d2cbb6', 0, 476, 512, 2);
      B(f, 'rgba(206,238,250,0.55)', 0, 0, 512, 512);
      const r = rng(77), gb = new Buf(512, 200);
      for (let i = 0; i < 46; i++) { const x = Math.floor(r() * 512), h = 50 + Math.floor(r() * 110), lean = (r() - 0.5) * 34; gb.cap(x, 200, x + lean, 200 - h, 6, 1, r() < 0.5 ? '#46a257' : '#5cba68'); }
      gb.rim('#46a257', 1, 0, '#35803f', 1); gb.rim('#5cba68', -1, 0, '#7ed488', 1); paste(n, gb, 0, 312);
      [[60, '#f2617c', '#ffa0b6'], [236, '#f8c840', '#ffe98c'], [392, '#f2617c', '#ffa0b6'], [322, '#b78cf2', '#dcc4ff']].forEach(q => {
        const t = new Buf(60, 150); t.cap(30, 46, 30, 150, 3, 3.5, '#46a257'); t.ell(16, 104, 14, 6, '#5cba68', null, 0.9); t.ell(44, 118, 14, 6, '#5cba68', null, -0.9);
        t.ell(30, 34, 17, 20, q[1]); t.poly([[13, 30], [13, 6], [22, 20], [30, 4], [38, 20], [47, 6], [47, 30]], q[1]);
        t.ell(22, 32, 5, 12, q[2], [q[1]]); t.outline('#2f7a3c'); paste(n, t, q[0] - 30, 362);
      });
      const ts = new Buf(120, 110); ts.cap(60, 60, 60, 110, 13, 15, '#fbf2dc'); ts.rim('#fbf2dc', 1, 0, '#e2d2b0', 5);
      ts.ell(60, 52, 56, 44, '#e8524a'); crop2(ts, (x, y) => y < 64 || (x > 44 && x < 76)); ts.rim('#e8524a', 0, 1, '#b83a38', 4);
      [[34, 30, 9], [66, 20, 7], [88, 38, 8], [52, 46, 5], [20, 50, 5], [100, 54, 4]].forEach(d => ts.ell(d[0], d[1], d[2], d[2] * 0.8, '#ffffff', ['#e8524a']));
      ts.outline('#8a2c2c'); paste(n, ts, 96, 402);
    } else if (th.deco === 'toys') {
      // ---- far: nursery wallpaper, shelf with toys; near: block towers, crayons, a ball
      B(f, '#d6e8fc', 0, 0, 512, 512);
      for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
        const x = i * 64 + (j % 2) * 32, y = j * 64 + 20;
        if ((i + j) % 3) { const st = new Buf(18, 18); st.poly([[9, 0], [11.5, 6.5], [18, 9], [11.5, 11.5], [9, 18], [6.5, 11.5], [0, 9], [6.5, 6.5]], '#f0f6ff'); paste(f, st, x, y); }
        else { f.fillStyle = '#eaf3fe'; disc(f, x + 6, y + 10, 6); disc(f, x + 14, y + 6, 8); disc(f, x + 24, y + 10, 6); f.fillRect(x + 4, y + 10, 22, 6); }
      }
      B(f, '#f8f1e2', 0, 468, 512, 44); B(f, '#ffffff', 0, 468, 512, 4); B(f, '#ddd3be', 0, 476, 512, 2);
      B(f, '#e6c898', 24, 336, 464, 12); B(f, '#f6dfb8', 24, 336, 464, 3); B(f, '#c4a474', 24, 348, 464, 4); B(f, '#c4a474', 60, 352, 8, 16); B(f, '#c4a474', 440, 352, 8, 16);
      const blk = (g, x, y, s, c, cl, cd, ch) => { const b = new Buf(s + 2, s + 2); b.rect(1, 1, s, s, c); b.rect(1, 1, s, 5, cl); b.rect(1, 1, 5, s, cl); b.rect(s - 4, 6, 5, s - 5, cd); b.rect(6, s - 4, s - 5, 5, cd);
        const m = s / 2 + 1; if (ch === 0) { b.poly([[m, 12], [m + 12, s - 10], [m - 12, s - 10]], '#ffffff'); } else if (ch === 1) { b.ell(m, m, 11, 11, '#ffffff'); b.ell(m, m, 5, 5, c); } else if (ch === 2) { b.rect(m - 10, m - 10, 20, 20, '#ffffff'); b.rect(m - 4, m - 4, 8, 8, c); } else { b.poly([[m, 10], [m + 4, m - 3], [m + 13, m - 3], [m + 6, m + 4], [m + 9, s - 9], [m, m + 9], [m - 9, s - 9], [m - 6, m + 4], [m - 13, m - 3], [m - 4, m - 3]], '#ffffff'); }
        b.outline(cd); paste(g, b, x, y); };
      blk(f, 50, 282, 52, '#f6a6b0', '#fdd0d6', '#d67e8c', 0); blk(f, 110, 282, 52, '#a8d2f4', '#d2e8fb', '#7aaad6', 1); blk(f, 80, 228, 52, '#f8de8c', '#fdefc0', '#d6b65c', 3);
      const td = new Buf(110, 130), TB = '#d6aa78', TD = '#b88a58', TL = '#eccfa8';
      td.ell(30, 20, 13, 13, TB); td.ell(80, 20, 13, 13, TB); td.ell(30, 20, 7, 7, TL, [TB]); td.ell(80, 20, 7, 7, TL, [TB]);
      td.ell(14, 86, 12, 16, TB, null, 0.4); td.ell(96, 86, 12, 16, TB, null, -0.4); td.ell(34, 118, 16, 11, TB); td.ell(76, 118, 16, 11, TB);
      td.ell(55, 92, 34, 32, TB); td.ell(55, 96, 20, 20, TL, [TB]); td.ell(55, 42, 32, 28, TB); td.rim(TB, 1, 1, TD, 3, [TL]);
      td.ell(55, 50, 14, 10, TL, [TB, TD]); td.ell(43, 38, 3, 4, '#3a2a30'); td.ell(67, 38, 3, 4, '#3a2a30'); td.ell(55, 46, 4, 3, '#3a2a30'); td.cap(55, 49, 55, 53, 0.8, 0.8, '#3a2a30'); td.cap(50, 55, 60, 55, 0.8, 0.8, '#3a2a30');
      td.ell(36, 48, 4, 2.6, '#f79aa6', [TB]); td.ell(74, 48, 4, 2.6, '#f79aa6', [TB]); td.poly([[42, 66], [55, 72], [42, 78]], '#ee6a78'); td.poly([[68, 66], [55, 72], [68, 78]], '#ee6a78'); td.ell(55, 72, 4, 4, '#d84a5c');
      td.outline(TD); paste(f, td, 220, 208);
      const bl = new Buf(84, 84); bl.ell(42, 42, 40, 40, '#f6898c'); for (let y = 0; y < 84; y++) for (let x = 0; x < 84; x++) { const v = bl.d[y * 84 + x]; if (v && ((x + y * 0.5) % 28) < 9) bl.d[y * 84 + x] = 0; }
      const bw = new Buf(84, 84); bw.ell(42, 42, 40, 40, '#ffffff'); bw.blit(bl); bw.rim('#f6898c', 1, 1, '#d66a70', 5, ['#ffffff']); bw.rim('#ffffff', 1, 1, '#dfe5f2', 5, ['#f6898c', '#d66a70']); bw.ell(28, 26, 8, 5, '#ffffff', null, -0.6); bw.outline('#c0606a'); paste(f, bw, 372, 252);
      B(f, 'rgba(214,232,252,0.45)', 0, 0, 512, 512);
      blk(n, 16, 448, 62, '#f29ca6', '#fbc8ce', '#cc7480', 1); blk(n, 82, 448, 62, '#f6d880', '#fceab8', '#cfae54', 0); blk(n, 48, 384, 62, '#9ccaf0', '#cbe4fa', '#6ea0cc', 3);
      blk(n, 250, 448, 62, '#a8dca0', '#d0f0ca', '#78b470', 2); blk(n, 262, 384, 62, '#c8a8ec', '#e4d0f8', '#9a7ac4', 0);
      [[366, '#f0707a', '#c84a58', '#ffa4aa'], [396, '#70b0f0', '#4a84c8', '#a8d0fa'], [426, '#78c870', '#4e9a48', '#aee4a8']].forEach((q, k) => {
        const c = new Buf(26, 170); c.rect(1, 34, 24, 135, q[1]); c.rect(1, 34, 5, 135, q[3]); c.rect(19, 34, 6, 135, q[2]); c.poly([[1, 34], [25, 34], [17, 12], [9, 12]], '#f6e8cc'); c.poly([[9, 12], [17, 12], [13, 1]], q[1]); c.rect(1, 92, 24, 34, '#fbf6ea'); c.rect(1, 96, 24, 2, q[1]); c.rect(1, 120, 24, 2, q[1]);
        c.outline(q[2]); paste(n, c, q[0], 342 + k * 12);
      });
      const b2 = new Buf(110, 110); b2.ell(55, 55, 52, 52, '#f8c860'); b2.rim('#f8c860', 1, 1, '#d6a03c', 7); b2.ell(36, 34, 16, 10, '#fde6a8', ['#f8c860'], -0.6); b2.poly([[55, 30], [61, 48], [80, 50], [66, 62], [70, 80], [55, 70], [40, 80], [44, 62], [30, 50], [49, 48]], '#ffffff', ['#f8c860', '#d6a03c']); b2.outline('#b8842c'); paste(n, b2, 440, 418);
    } else if (th.deco === 'kitchen') {
      // ---- far: tiled wall, window with curtains, utensil rail, shelf with jars
      B(f, '#f6ecd2', 0, 0, 512, 512);
      for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
        const x = i * 64, y = j * 64;
        B(f, '#fdf7e6', x + 2, y + 2, 60, 2); B(f, '#fdf7e6', x + 2, y + 2, 2, 60); B(f, '#ecdfbd', x + 2, y + 60, 60, 2); B(f, '#ecdfbd', x + 60, y + 2, 2, 60);
        if ((i * 3 + j * 5) % 7 === 0) { f.fillStyle = '#f6cdb6'; disc(f, x + 32, y + 22, 7); disc(f, x + 32, y + 42, 7); disc(f, x + 22, y + 32, 7); disc(f, x + 42, y + 32, 7); f.fillStyle = '#f5b96a'; disc(f, x + 32, y + 32, 6); f.fillStyle = '#fbd592'; disc(f, x + 30, y + 30, 2); }
        else if ((i + j * 3) % 5 === 0) { f.fillStyle = '#ecdfbd'; disc(f, x + 32, y + 32, 3); }
      }
      for (let i = 0; i < 8; i++) { B(f, '#e3d4ad', i * 64, 0, 2, 512); B(f, '#e3d4ad', 0, i * 64, 512, 2); }
      B(f, '#dccda6', 36, 162, 216, 200); B(f, '#fffaf0', 40, 166, 208, 192);
      B(f, '#9fd8f4', 52, 178, 184, 168); B(f, '#b9e4f8', 52, 178, 184, 96); B(f, '#d6f1fc', 52, 178, 184, 44);
      f.save(); f.beginPath(); f.rect(52, 178, 184, 168); f.clip();
      f.fillStyle = '#fff6b0'; disc(f, 196, 214, 16); f.fillStyle = '#fffbe0'; disc(f, 196, 214, 11);
      f.fillStyle = '#ffffff'; disc(f, 86, 226, 10); disc(f, 100, 220, 13); disc(f, 116, 227, 9); B(f, '#ffffff', 80, 226, 44, 10); disc(f, 160, 252, 8); disc(f, 172, 248, 10); B(f, '#ffffff', 154, 252, 28, 8);
      f.fillStyle = '#9ad68f'; disc(f, 90, 372, 70); f.fillStyle = '#7fc67f'; disc(f, 200, 380, 70); f.fillStyle = '#6bb86f'; disc(f, 140, 396, 62);
      f.fillStyle = '#5aa862'; disc(f, 120, 322, 9); B(f, '#8a6a4a', 118, 330, 4, 12); f.fillStyle = '#5aa862'; disc(f, 214, 310, 11); B(f, '#8a6a4a', 212, 320, 4, 14);
      f.restore();
      B(f, '#fffaf0', 140, 178, 8, 168); B(f, '#fffaf0', 52, 256, 184, 8); B(f, '#e6dcc0', 148, 178, 2, 168); B(f, '#e6dcc0', 52, 264, 184, 2);
      for (let i = 0; i < 26; i++) for (let j = 0; j < 4; j++) { const sc = j === 3 ? ((i % 4 === 0 || i % 4 === 3) ? 0 : 1) : 1; if (sc) B(f, (i + j) % 2 ? '#ee7068' : '#fff3ee', 40 + i * 8, 166 + j * 8, 8, 8); }
      B(f, '#f1e5c6', 28, 358, 232, 12); B(f, '#fffaf0', 28, 358, 232, 3); B(f, '#cfbf98', 28, 370, 232, 4);
      const pot = new Buf(56, 70); pot.ell(28, 20, 14, 12, '#6dbb6a'); pot.ell(15, 28, 9, 8, '#5aa862'); pot.ell(41, 27, 10, 9, '#5aa862'); pot.ell(26, 14, 5, 4, '#8fd58a', ['#6dbb6a']);
      pot.ell(36, 12, 5, 5, '#ff9fb0'); pot.ell(36, 12, 2, 2, '#ffe07a'); pot.ell(18, 18, 4, 4, '#ffd0d8'); pot.ell(18, 18, 1.5, 1.5, '#ffe07a');
      pot.poly([[12, 38], [44, 38], [40, 68], [16, 68]], '#e08a64'); pot.rect(10, 36, 36, 7, '#ee9c76'); pot.rect(16, 46, 4, 20, '#f2b090', ['#e08a64']); pot.outline('#b0674a'); paste(f, pot, 176, 290);
      // rail + hanging utensils
      B(f, '#c9b78c', 276, 196, 224, 6); B(f, '#e2d4ae', 276, 196, 224, 2); B(f, '#a8956a', 276, 202, 224, 2); f.fillStyle = '#a8956a'; disc(f, 280, 199, 6); disc(f, 496, 199, 6);
      const ut = new Buf(230, 130), U = '#dccfa8', UD = '#b9a97e';
      ut.cap(30, 6, 30, 78, 3, 3, U); ut.ell(30, 96, 17, 17, U); ut.ell(30, 94, 11, 11, '#efe5c6', [U]); ut.ell(30, 6, 4, 4, UD);
      ut.cap(92, 6, 92, 56, 4, 4, '#e59a7a'); ut.ell(92, 82, 15, 26, U); ut.ell(92, 82, 9, 20, '#f6ecd2', [U]); ut.cap(92, 58, 92, 106, 1.2, 1.2, U); ut.ell(92, 6, 4, 4, UD);
      ut.cap(150, 6, 150, 70, 3, 3, U); ut.rect(138, 70, 24, 36, U); ut.rect(143, 76, 3, 24, '#f6ecd2'); ut.rect(149, 76, 3, 24, '#f6ecd2'); ut.rect(155, 76, 3, 24, '#f6ecd2'); ut.ell(150, 6, 4, 4, UD);
      ut.ell(200, 60, 20, 26, '#f08a84'); ut.ell(184, 70, 8, 12, '#f08a84'); ut.rect(182, 82, 36, 12, '#fff3ee'); ut.cap(200, 6, 200, 36, 1.5, 1.5, UD);
      ut.ell(196, 56, 4, 4, '#fff3ee', ['#f08a84']); ut.ell(204, 56, 4, 4, '#fff3ee', ['#f08a84']); ut.poly([[192, 58], [208, 58], [200, 68]], '#fff3ee', ['#f08a84']);
      ut.outline(UD); paste(f, ut, 276, 198);
      B(f, '#dcbf90', 264, 432, 248, 12); B(f, '#efd6ac', 264, 432, 248, 3); B(f, '#b89868', 264, 444, 248, 4);
      paste(f, jar(58, 72, '#eef4ee', '#f0a878', '#e0766a', '#e0766a'), 284, 348); paste(f, jar(46, 56, '#eef4ee', '#c4d68e', '#86a8d8', null), 364, 364); paste(f, jar(64, 80, '#eef4ee', '#f6d98a', '#e0766a', '#f0a04a'), 430, 340);
      B(f, 'rgba(246,236,210,0.5)', 0, 0, 512, 512);
      // ---- near: giant things at the back of the counter
      const bt = new Buf(70, 200), GR = '#8ccaa6', GRD = '#6aa888';
      bt.cap(35, 78, 35, 190, 30, 30, GR); bt.cap(35, 18, 35, 70, 11, 12, GR); bt.rect(22, 8, 26, 14, '#e2a868'); bt.rect(22, 8, 26, 4, '#f2c690');
      bt.rim(GR, 1, 0, GRD, 5); bt.cap(18, 80, 18, 176, 3, 3, '#c6ecd4', [GR]); bt.rect(8, 104, 54, 52, '#fff8e6'); bt.ell(35, 128, 12, 8, '#8ccaa6', ['#fff8e6'], -0.5); bt.rect(16, 146, 38, 3, '#e2d6b6');
      bt.outline(GRD); paste(n, bt, 18, 314);
      const mg = new Buf(140, 130), MG = '#f6a8a8', MGD = '#d98484';
      mg.ell(104, 70, 26, 30, MG); mg.ell(104, 70, 15, 19, null); for (let i = 0; i < mg.d.length; i++) { const x = i % 140, y = (i / 140) | 0, dx = (x + 0.5 - 104) / 15, dy = (y + 0.5 - 70) / 19; if (dx * dx + dy * dy <= 1) mg.d[i] = 0; }
      mg.rect(8, 28, 92, 96, MG); mg.ell(54, 28, 46, 8, '#ffd0d0'); mg.ell(54, 28, 40, 5, '#8a5a48'); mg.ell(54, 122, 46, 6, MG); mg.rim(MG, 1, 0, MGD, 6);
      mg.ell(44, 72, 9, 9, '#fff3f0', [MG]); mg.ell(60, 72, 9, 9, '#fff3f0', [MG]); mg.poly([[36, 76], [68, 76], [52, 96]], '#fff3f0', [MG]); mg.rect(14, 40, 4, 70, '#ffd0d0', [MG]);
      mg.ell(40, 12, 4, 6, '#ffffff', null, 0.5); mg.ell(58, 6, 4, 6, '#ffffff', null, -0.5); mg.ell(74, 14, 3, 5, '#ffffff', null, 0.4);
      mg.outline(MGD); paste(n, mg, 124, 384);
      const pl = new Buf(140, 60); for (let i = 0; i < 5; i++) { pl.ell(70, 50 - i * 10, 66, 7, i % 2 ? '#dfe4f2' : '#f6f8fd'); pl.ell(70, 48 - i * 10, 60, 4, '#ffffff', ['#f6f8fd', '#dfe4f2']); } pl.ell(70, 8, 40, 3, '#cfe0f6', ['#ffffff']); pl.outline('#b4bcd4'); paste(n, pl, 276, 454);
      const tp = new Buf(150, 130), TB = '#a4bdea', TD = '#7f9bd0';
      tp.cap(112, 74, 140, 50, 8, 5, TB); tp.ell(20, 76, 18, 24, TB); for (let i = 0; i < tp.d.length; i++) { const x = i % 150, y = (i / 150) | 0, dx = (x + 0.5 - 20) / 10, dy = (y + 0.5 - 76) / 15; if (dx * dx + dy * dy <= 1) tp.d[i] = 0; }
      tp.ell(72, 80, 48, 44, TB); tp.rect(30, 110, 84, 16, TB); tp.rim(TB, 1, 1, TD, 5); tp.ell(72, 38, 30, 7, '#c4d6f6'); tp.ell(72, 28, 7, 7, '#f6a8a8');
      for (let i = 0; i < 7; i++) tp.ell(44 + (i * 23) % 58, 60 + (i * 17) % 46, 5, 5, '#ffffff', [TB]); tp.ell(50, 56, 8, 14, '#c4d6f6', [TB], 0.5);
      tp.outline(TD); paste(n, tp, 372, 384);
    } else if (th.deco === 'cellar') {
      B(f, '#1f1b2b', 0, 0, 512, 512);
      for (let j = 0; j < 8; j++) for (let i = -1; i < 4; i++) {
        const x = (i * 64 + (j % 2) * 32) * 2, y = j * 64;
        B(f, (i + j) % 3 === 0 ? '#262135' : '#231e31', x + 2, y + 2, 126, 62); B(f, '#2d273d', x + 2, y + 2, 126, 2); B(f, '#2d273d', x + 2, y + 2, 2, 60); B(f, '#1a1626', x + 4, y + 60, 124, 2); B(f, '#151120', x, y, 2, 64);
        if ((i * 7 + j * 3) % 5 === 0) { B(f, '#1a1626', x + 40, y + 20, 14, 2); B(f, '#1a1626', x + 52, y + 22, 2, 10); }
      }
      for (let j = 0; j < 8; j++) B(f, '#151120', 0, j * 64, 512, 2);
      f.fillStyle = 'rgba(140,170,230,0.06)'; for (let i = 0; i < 200; i++) f.fillRect(80 - i * 0.25, 250 + i, 96 + i * 0.9, 1);
      B(f, '#100c18', 70, 182, 116, 76); B(f, '#5c76ac', 78, 190, 100, 60); B(f, '#7f98cc', 78, 190, 100, 26); B(f, '#a9bde2', 78, 190, 100, 8);
      f.fillStyle = '#fbf7dc'; disc(f, 148, 212, 11); f.fillStyle = '#5c76ac'; disc(f, 153, 208, 9); f.fillStyle = '#ffffff'; f.fillRect(96, 202, 2, 2); f.fillRect(116, 196, 2, 2); f.fillRect(104, 226, 2, 2);
      for (let i = 0; i < 5; i++) { B(f, '#100c18', 92 + i * 19, 190, 5, 60); B(f, '#2a2438', 92 + i * 19, 190, 1, 60); }
      B(f, '#3a3350', 0, 154, 512, 16); B(f, '#514970', 0, 156, 512, 4); B(f, '#6a618c', 0, 157, 512, 1); B(f, '#28223a', 0, 167, 512, 3);
      for (let i = 0; i < 4; i++) { B(f, '#2c2644', i * 128 + 40, 150, 12, 24); B(f, '#514970', i * 128 + 42, 152, 2, 20); B(f, '#1c1730', i * 128 + 50, 150, 2, 24); }
      B(f, '#3a3350', 356, 170, 16, 342); B(f, '#514970', 358, 170, 4, 342); B(f, '#28223a', 369, 170, 3, 342);
      const vv = new Buf(44, 44); vv.ell(22, 22, 19, 19, '#a04444'); for (let i = 0; i < vv.d.length; i++) { const x = i % 44, y = (i / 44) | 0, dx = x + 0.5 - 22, dy = y + 0.5 - 22; if (dx * dx + dy * dy <= 13 * 13) vv.d[i] = 0; }
      vv.cap(4, 22, 40, 22, 2, 2, '#a04444'); vv.cap(22, 4, 22, 40, 2, 2, '#a04444'); vv.ell(22, 22, 5, 5, '#c85c5c'); vv.rim('#a04444', 0, -1, '#c85c5c', 1); vv.outline('#5c2630'); paste(f, vv, 342, 280);
      // near: preserve shelf, barrel, light bulb
      B(n, '#2c2436', 16, 240, 10, 272); B(n, '#2c2436', 232, 240, 10, 272); B(n, '#3a2d40', 8, 336, 244, 10); B(n, '#4a3a50', 8, 336, 244, 2); B(n, '#3a2d40', 8, 444, 244, 10); B(n, '#4a3a50', 8, 444, 244, 2); B(n, '#221a2a', 8, 346, 244, 3); B(n, '#221a2a', 8, 454, 244, 3);
      const cj = (x, y, w, h, c, lid) => { const j = jar(w, h, '#3d4a52', c, lid, null); j.outline('#1c1730'); paste(n, j, x, y); };
      cj(30, 264, 46, 62, '#5d8562', '#a39a66'); cj(92, 280, 38, 46, '#925a4c', '#a39a66'); cj(150, 256, 56, 70, '#84783f', '#8a7ea0');
      cj(34, 386, 54, 48, '#925a4c', '#8a7ea0'); cj(108, 370, 42, 64, '#5d8562', '#a39a66'); cj(168, 392, 50, 42, '#6a6a94', '#a39a66');
      const br = new Buf(140, 150), BW = '#5a4030', BD = '#3e2c24';
      br.ell(70, 16, 56, 10, BW); br.ell(70, 136, 56, 10, BW); br.rect(14, 16, 112, 120, BW); br.ell(70, 76, 66, 60, BW, null); for (let y = 0; y < 150; y++) for (let x = 0; x < 140; x++) if (y < 8 || y > 144) br.d[y * 140 + x] = 0;
      for (let i = 0; i < 7; i++) br.cap(20 + i * 17, 12, 20 + i * 17 + (i - 3) * 1.5, 140, 0.8, 0.8, BD, [BW]);
      br.rim(BW, 1, 0, BD, 8); br.rect(0, 34, 140, 9, '#2a2434', [BW, BD]); br.rect(0, 108, 140, 9, '#2a2434', [BW, BD]); br.rect(0, 34, 140, 2, '#4a425c', ['#2a2434']); br.rect(0, 108, 140, 2, '#4a425c', ['#2a2434']);
      br.ell(70, 16, 50, 7, '#6e5240', [BW]); br.outline('#1c1730'); paste(n, br, 290, 364);
      B(n, '#2c2436', 469, 100, 2, 150); B(n, '#443a54', 462, 244, 16, 12); B(n, '#5a4e6c', 462, 244, 16, 3);
      n.fillStyle = 'rgba(255,226,150,0.07)'; disc(n, 470, 272, 60); n.fillStyle = 'rgba(255,226,150,0.09)'; disc(n, 470, 272, 42); n.fillStyle = 'rgba(255,226,150,0.14)'; disc(n, 470, 272, 26);
      n.fillStyle = '#ffe9a8'; disc(n, 470, 270, 13); n.fillStyle = '#fff6cf'; disc(n, 468, 268, 8); n.fillStyle = '#ffffff'; disc(n, 466, 265, 3);
    } else {
      const r = rng(41);
      for (let i = 0; i < 11; i++) {
        const x = (i * 24 - 4) * 2, h = (60 + Math.floor(r() * 70)) * 2, w = (20 + Math.floor(r() * 10)) * 2;
        B(f, '#93498a', x, 512 - h, w, h); B(f, '#a85a98', x, 512 - h, 3, h); B(f, '#a85a98', x, 512 - h, w, 3);
        for (let k = 0; k < 12; k++) if (r() < 0.5) { const wx = x + 8 + Math.floor(r() * ((w - 20) / 8)) * 8, wy = 512 - h + 12 + Math.floor(r() * ((h - 30) / 10)) * 10; B(f, '#ffd486', wx, wy, 4, 6); B(f, '#fff0c0', wx, wy, 4, 2); }
        if (i % 3 === 0) { B(f, '#93498a', x + 12, 512 - h - 24, 3, 24); B(f, '#ffb0a0', x + 12, 512 - h - 26, 3, 3); }
      }
      for (let i = 0; i < 9; i++) {
        const x = (i * 30 - 6) * 2, h = (36 + Math.floor(r() * 46)) * 2, w = (26 + Math.floor(r() * 8)) * 2;
        B(f, '#6f3779', x, 512 - h, w, h); B(f, '#84478c', x, 512 - h, w, 4); B(f, '#84478c', x, 512 - h, 3, h);
        for (let k = 0; k < 10; k++) if (r() < 0.55) { const wx = x + 8 + Math.floor(r() * ((w - 20) / 8)) * 8, wy = 512 - h + 14 + Math.floor(r() * ((h - 30) / 12)) * 12; B(f, '#ffdf96', wx, wy, 5, 7); B(f, '#fff4cc', wx, wy, 5, 2); B(f, '#6f3779', wx + 2, wy, 1, 7); }
        if (i % 2) for (let k = 0; k < 16; k++) B(f, '#6f3779', x + k, 512 - h - 16 + k, Math.max(0, w - k * 2), 1);
      }
      const c1 = '#48296a', c2 = '#3b2058', c3 = '#5e3a80';
      for (let k = 0; k < 80; k++) B(n, c1, k, 432 + k, Math.max(0, 200 - k * 2), 1);
      for (let k = 0; k < 88; k++) B(n, c1, 100 - k, 424 + k, k * 2, 1);
      for (let k = 0; k < 88; k += 8) B(n, c3, 100 - k, 424 + k, k * 2, 2);
      Q(n, c2, 22, 168, 20, 60); Q(n, c3, 22, 168, 3, 60); Q(n, c2, 19, 162, 26, 7); B(n, c3, 38, 324, 52, 3); Q(n, c2, 24, 154, 5, 8); Q(n, c2, 35, 156, 5, 6);
      for (let j = 0; j < 7; j++) for (let i = 0; i < 3; i++) B(n, c1, 46 + i * 13 + (j % 2) * 6, 344 + j * 14, 9, 2);
      n.fillStyle = 'rgba(230,220,240,0.35)'; disc(n, 58, 296, 7); disc(n, 66, 282, 9); disc(n, 80, 266, 11);
      Q(n, c1, 110, 224, 146, 32); B(n, c3, 220, 448, 292, 3); for (let i = 0; i < 12; i++) B(n, c2, 226 + i * 24, 456, 16, 3);
      Q(n, c2, 126, 150, 2, 74); Q(n, c2, 114, 158, 26, 2); Q(n, c2, 118, 168, 18, 2); Q(n, c2, 122, 178, 10, 2);
      const wt = new Buf(104, 110); wt.poly([[12, 30], [52, 6], [92, 30]], c2); wt.rect(12, 30, 80, 56, c2); wt.rect(12, 30, 10, 56, c3); wt.rect(8, 26, 88, 8, c2); wt.rect(8, 58, 88, 4, c1); wt.rect(16, 86, 6, 24, c2); wt.rect(82, 86, 6, 24, c2); wt.cap(19, 108, 85, 90, 1.5, 1.5, c2); wt.cap(19, 90, 85, 108, 1.5, 1.5, c2);
      paste(n, wt, 348, 338);
      Q(n, c2, 236, 190, 14, 34); Q(n, c2, 233, 186, 20, 5);
      B(n, c2, 84, 352, 172, 2); B(n, c2, 256, 352, 110, 2);
      const sh = (x, c, cl) => { B(n, c, x, 354, 26, 30); B(n, c, x - 8, 354, 8, 14); B(n, c, x + 26, 354, 8, 14); B(n, cl, x, 354, 26, 4); B(n, '#e9d9f2', x + 4, 350, 3, 8); B(n, '#e9d9f2', x + 19, 350, 3, 8); };
      sh(110, '#c07898', '#d894b0'); B(n, '#e8b066', 160, 354, 22, 34); B(n, '#f6c888', 160, 354, 22, 4); B(n, '#e9d9f2', 164, 350, 3, 8); B(n, '#e9d9f2', 176, 350, 3, 8);
      sh(204, '#8f96cc', '#a8aede'); B(n, '#d4bce0', 282, 354, 16, 26); B(n, '#d4bce0', 306, 354, 16, 26); B(n, '#e9d9f2', 288, 350, 3, 8); B(n, '#e9d9f2', 312, 350, 3, 8);
    }
    near.material.opacity = th.deco === 'kitchen' ? 0.55 : th.deco === 'toys' ? 0.6 : th.deco === 'garden' ? 0.62 : 1;
    far.material.map.needsUpdate = true; near.material.map.needsUpdate = true;
  }

  // ---------------------------------------------------------------- tile painting (32 px tiles)
  function hash2(a, b) { let h = (a * 374761393 + b * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
  const DECOR = {};
  function buildDecor(th) {
    if (DECOR[th.deco]) return DECOR[th.deco];
    const out = [], O = '#4a2618', mk = fn => { const b = new Buf(32, 32); fn(b); const c = document.createElement('canvas'); c.width = 32; c.height = 32; b.draw(c.getContext('2d'), 0, 0); out.push(c); };
    if (th.deco === 'garden') {
      mk(b => { [[6, -3], [11, 1], [16, -2], [21, 2], [26, -1]].forEach(q => b.cap(q[0], 31, q[0] + q[1], 18 + Math.abs(q[1]) * 2, 2, 0.6, '#62c84c')); b.rim('#62c84c', 1, 0, '#3f9a3a', 1); b.outline(O); });
      mk(b => { b.cap(16, 31, 16, 16, 1, 1, '#3f9a3a'); b.ell(10, 25, 5, 2.4, '#62c84c', null, 0.5); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; b.ell(16 + Math.cos(a) * 6, 13 + Math.sin(a) * 6, 4, 2.4, '#ffffff', null, a); } b.ell(16, 13, 3.4, 3.4, '#ffd24a'); b.outline(O); });
      mk(b => { b.cap(16, 31, 16, 14, 1, 1, '#3f9a3a'); b.ell(22, 24, 5, 2.4, '#62c84c', null, -0.5); b.ell(16, 12, 6, 7, '#ff8fb0'); b.poly([[10, 12], [10, 4], [14, 9], [16, 3], [18, 9], [22, 4], [22, 12]], '#ff8fb0'); b.ell(13, 12, 2, 4, '#ffc4d6', ['#ff8fb0']); b.outline(O); });
      mk(b => { b.cap(12, 31, 12, 22, 3, 3.4, '#fbf2dc'); b.ell(12, 20, 10, 8, '#e8524a'); for (let y = 23; y < 32; y++) for (let x = 0; x < 32; x++) if (x < 9 || x > 15) b.d[y * 32 + x] = 0; b.ell(8, 17, 2.4, 2, '#ffffff'); b.ell(15, 15, 2, 1.6, '#ffffff'); b.rim('#e8524a', 0, 1, '#b83a38', 1); b.ell(25, 29, 4, 2.6, '#a9a6ba'); b.outline(O); });
      mk(b => { [[10, 22], [16, 26], [22, 22], [16, 18]].forEach(q => b.ell(q[0], q[1], 4.6, 4.2, '#62c84c')); b.cap(16, 22, 16, 31, 0.8, 0.8, '#3f9a3a'); b.rim('#62c84c', 0, 1, '#3f9a3a', 1); b.outline(O); });
    } else if (th.deco === 'toys') {
      mk(b => { const c = ['#f0707a', '#70b0f0', '#78c870'][0]; b.ell(16, 24, 7.5, 7.5, c); b.rim(c, 1, 1, '#c84a58', 2); b.ell(13, 21, 2.4, 1.6, '#ffffff', null, -0.6); b.outline(O); });
      mk(b => { b.ell(16, 24, 7.5, 7.5, '#70b0f0'); b.rim('#70b0f0', 1, 1, '#4a84c8', 2); b.ell(13, 21, 2.4, 1.6, '#ffffff', null, -0.6); b.ell(26, 28, 3.6, 3.6, '#f8c860'); b.outline(O); });
      mk(b => { b.rect(6, 12, 20, 20, '#f8de8c'); b.rect(6, 12, 20, 3, '#fdefc0'); b.rect(6, 12, 3, 20, '#fdefc0'); b.rect(23, 15, 3, 17, '#d6b65c'); b.ell(16, 22, 5, 5, '#ffffff'); b.ell(16, 22, 2, 2, '#f8de8c'); b.outline(O); });
      mk(b => { b.cap(5, 28, 22, 28, 3.4, 3.4, '#78c870'); b.rect(5, 25, 17, 2, '#aee4a8', ['#78c870']); b.poly([[22, 24], [29, 28], [22, 32]], '#f6e8cc'); b.rect(27, 27, 2, 2, '#78c870'); b.rect(9, 25, 5, 7, '#fbf6ea', ['#78c870', '#aee4a8']); b.outline(O); });
      mk(b => { b.poly([[16, 12], [18.5, 19], [26, 19.5], [20, 24], [22, 31], [16, 27], [10, 31], [12, 24], [6, 19.5], [13.5, 19]], '#ffd54a'); b.rim('#ffd54a', 0, 1, '#dc9b1c', 1); b.outline(O); });
    } else if (th.deco === 'kitchen') {
      mk(b => { b.poly([[7, 18], [16, 14], [25, 18], [25, 28], [16, 31], [7, 28]], '#ffffff'); b.poly([[16, 22], [25, 18], [25, 28], [16, 31]], '#dfe5f2'); b.poly([[7, 18], [16, 14], [25, 18], [16, 22]], '#f6f8fd'); b.rect(10, 22, 1, 1, '#dfe5f2'); b.rect(13, 26, 1, 1, '#dfe5f2'); b.rect(19, 18, 1, 1, '#ffffff'); b.outline(O); });           // sugar cube
      mk(b => { b.ell(12, 25, 6, 6, '#7ccb54'); b.rim('#7ccb54', -1, 1, '#58a53e', 2); b.ell(14, 22, 2, 1.4, '#c4f09a', ['#7ccb54']); b.ell(23, 27, 4, 4, '#7ccb54'); b.rim('#7ccb54', -1, 1, '#58a53e', 1); b.rect(24, 25, 1, 1, '#c4f09a'); b.outline(O); }); // peas
      mk(b => { b.poly([[5, 30], [27, 30], [27, 16], [9, 22]], '#ffd24a'); b.poly([[5, 30], [9, 22], [27, 16], [27, 19], [9, 25]], '#fff0a0'); b.ell(16, 27, 2.4, 2, '#e3a116', ['#ffd24a']); b.ell(22, 23, 1.8, 1.6, '#e3a116', ['#ffd24a']); b.ell(11, 28, 1.2, 1, '#e3a116', ['#ffd24a']); b.outline(O); }); // cheese
      mk(b => { b.cap(13, 22, 17, 10, 0.8, 0.8, '#5a8a3a'); b.cap(22, 23, 17, 10, 0.8, 0.8, '#5a8a3a'); b.ell(19, 9, 4, 2, '#7cc24e', null, -0.5); b.ell(11, 25, 5, 5, '#e5423c'); b.ell(23, 26, 5, 5, '#e5423c'); b.rim('#e5423c', -1, 1, '#b32b30', 1); b.rect(9, 22, 2, 1, '#ffb0a4'); b.rect(21, 23, 2, 1, '#ffb0a4'); b.outline(O); }); // cherries
      mk(b => { b.ell(15, 25, 10, 5.5, '#e6b470'); b.rim('#e6b470', 0, 1, '#c48a48', 2); b.ell(11, 23, 1.5, 1.2, '#6b411f'); b.ell(17, 26, 1.5, 1.2, '#6b411f'); b.ell(19, 22, 1.3, 1, '#6b411f'); b.ell(27, 29, 1.6, 1.2, '#e6b470'); b.ell(3, 30, 1.2, 1, '#e6b470'); b.outline(O); }); // cookie
    } else if (th.deco === 'cellar') {
      mk(b => { b.rect(14, 12, 5, 19, '#a9a6ba'); b.rect(14, 12, 2, 19, '#d6d3e2'); for (let i = 0; i < 5; i++) b.rect(14, 15 + i * 4, 5, 1, '#6f6b84'); b.ell(16.5, 10, 8, 3.4, '#a9a6ba'); b.ell(15, 9, 4, 1.2, '#d6d3e2', ['#a9a6ba']); b.rect(12, 10, 9, 1, '#6f6b84'); b.outline('#1c1730'); });   // screw
      mk(b => { b.poly([[8, 24], [12, 18], [22, 18], [26, 24], [22, 30], [12, 30]], '#b4b0c6'); b.poly([[8, 24], [12, 18], [22, 18], [26, 24]], '#d6d3e2'); b.ell(17, 24, 4, 3.4, '#2e2a3c'); b.rim('#b4b0c6', 0, 1, '#7c7892', 1); b.outline('#1c1730'); });                                  // hex nut
      mk(b => { b.ell(15, 26, 7, 4.6, '#e8b84a'); b.ell(15, 25, 7, 4.2, '#ffd86a'); b.ell(15, 25, 4.4, 2.4, '#e8b84a', ['#ffd86a']); b.rect(11, 23, 3, 1, '#fff3b0'); b.outline('#1c1730'); });                                                                                              // coin
      mk(b => { b.ell(10, 27, 2.4, 4, '#f3ecd6'); b.ell(10, 21, 6, 4, '#58e0c4'); b.rect(4, 21, 12, 2, '#58e0c4'); b.ell(8, 20, 1.4, 1, '#d6fff4'); b.ell(22, 28, 1.8, 3, '#f3ecd6'); b.ell(22, 24, 4, 2.8, '#b488f4'); b.rect(18, 24, 8, 1, '#b488f4'); b.rect(21, 23, 1, 1, '#ead8ff'); b.outline('#1c1730'); }); // glow mushrooms
    } else {
      mk(b => { b.ell(9, 28, 6, 3.6, '#5c9c46'); b.ell(20, 29, 8, 3, '#5c9c46'); b.ell(8, 27, 3, 1.6, '#86c85e', ['#5c9c46']); b.ell(21, 28, 4, 1.4, '#86c85e', ['#5c9c46']); b.outline('#33161e'); });                                             // moss
      mk(b => { b.poly([[9, 20], [23, 20], [21, 31], [11, 31]], '#d9764a'); b.rect(7, 18, 18, 4, '#ee9068'); b.cap(16, 18, 16, 9, 0.8, 0.8, '#4f9a3a'); b.ell(12, 13, 3.4, 1.8, '#6dbb5a', null, 0.6); b.ell(16, 6, 4.4, 4.4, '#ffd24a'); b.ell(16, 6, 1.8, 1.8, '#e5863c'); b.outline('#33161e'); }); // flower pot
      mk(b => { b.cap(16, 31, 16, 8, 0.8, 0.8, '#33161e'); b.rect(9, 10, 15, 1, '#33161e'); b.rect(11, 15, 11, 1, '#33161e'); b.rect(13, 20, 7, 1, '#33161e'); b.rect(9, 8, 1, 3, '#33161e'); b.rect(23, 8, 1, 3, '#33161e'); });                 // antenna
      mk(b => { b.ell(15, 28, 9, 2.6, '#fbf6f0', null, -0.15); b.cap(6, 30, 25, 25, 0.5, 0.5, '#d6cdc6'); b.rect(10, 27, 2, 1, '#d6cdc6'); b.rect(16, 26, 2, 1, '#d6cdc6'); b.outline('#33161e'); });                                             // feather
    }
    return (DECOR[th.deco] = out);
  }
  function paintTiles(L) {
    const th = L.th, CH = 32, n = Math.ceil(L.w / CH), grid = L.grid, TP = T * S, dec = buildDecor(th);
    const at = (x, y) => {
      if (x < 0 || x >= L.w) return '#';
      if (y < 0) return grid[0][x] === '#' ? '#' : '.';
      if (y >= L.h) return grid[L.h - 1][x] === '#' ? '#' : '.';
      return grid[y][x];
    };
    for (let c = 0; c < n; c++) {
      const cv = document.createElement('canvas'); cv.width = CH * TP; cv.height = L.h * TP;
      const g = cv.getContext('2d');
      for (let y = 0; y < L.h; y++) for (let x = c * CH; x < Math.min(L.w, (c + 1) * CH); x++) {
        const ch = grid[y][x], px = (x - c * CH) * TP, py = y * TP, r = rng(x * 7919 + y * 104729 + 13);
        if (ch === '#') {
          const up = at(x, y - 1) === '#', dn = at(x, y + 1) === '#', lf = at(x - 1, y) === '#', rt = at(x + 1, y) === '#';
          const deep = up && at(x, y - 2) === '#';
          if (th.style === 'soil') {
            B(g, deep ? th.deep : th.dirt, px, py, TP, TP);
            for (let i = 0; i < 7; i++) { const sx = px + Math.floor(r() * 28), sy = py + Math.floor(r() * 28), w = 2 + Math.floor(r() * 4); B(g, deep ? th.deepD : (r() < 0.5 ? th.dirtD : th.dirtL), sx, sy, w, 2); B(g, deep ? th.deepD : th.dirtD, sx + 1, sy + 2, Math.max(1, w - 2), 1); }
            if (r() < 0.35) { const sx = px + 5 + Math.floor(r() * 18), sy = py + 14 + Math.floor(r() * 10); B(g, deep ? '#8a7a70' : '#b8aaa0', sx, sy, 6, 4); B(g, deep ? '#9c8c82' : '#d6cac0', sx, sy, 5, 1); B(g, deep ? '#6e6058' : '#94867c', sx + 1, sy + 4, 5, 1); }
            if (up && !deep) for (let i = 0; i < 32; i += 4) B(g, th.deep, px + i, py + 26 + Math.floor(r() * 5), 4, 6);
          } else if (th.style === 'wood') {
            B(g, deep ? th.deep : th.dirt, px, py, TP, TP);
            for (let k = 0; k < 2; k++) { const yy = py + k * 16; B(g, deep ? th.deepD : th.dirtD, px, yy + 15, 32, 1); B(g, deep ? th.deep : th.dirtL, px, yy, 32, 1); for (let i = 0; i < 2; i++) B(g, deep ? th.deepD : th.dirtD, px + Math.floor(r() * 18), yy + 4 + i * 5, 8 + Math.floor(r() * 8), 1); if ((x + y * 2 + k) % 3 === 0) { B(g, deep ? th.deepD : th.dirtD, px + 16 - k * 8, yy, 1, 15); B(g, '#b8946a', px + 13 - k * 8, yy + 3, 2, 2); B(g, '#b8946a', px + 18 - k * 8, yy + 3, 2, 2); } }
          } else if (th.style === 'brick') {
            B(g, th.mortar, px, py, TP, TP);
            for (let k = 0; k < 4; k++) {
              const row = y * 4 + k, off = (row % 2) * 8;
              for (let bx = -16; bx < 32; bx += 16) {
                const gx = x * 32 + bx + off, bid = Math.floor(gx / 16), v = hash2(bid, row);
                const x0 = Math.max(px, px + bx + off), x1 = Math.min(px + 32, px + bx + off + 15);
                if (x1 <= x0) continue;
                const col = deep ? (v < 0.5 ? th.deep : th.deepD) : (v < 0.22 ? th.dirtL : v < 0.62 ? th.dirt : th.dirtD);
                B(g, col, x0, py + k * 8, x1 - x0, 7);
                if (!deep) { B(g, v < 0.22 ? th.brickHi : th.dirtL, x0, py + k * 8, x1 - x0, 1); B(g, th.dirtD, x0, py + k * 8 + 6, x1 - x0, 1); if (v > 0.8) B(g, th.dirtD, x0 + 3, py + k * 8 + 3, 3, 1); }
                else B(g, th.deepD, x0, py + k * 8 + 6, x1 - x0, 1);
              }
            }
          } else {
            const sd = deep ? th.deepD : th.dirtD, sl = deep ? th.deep : th.dirtL, dx = x % 2, d3 = y % 3;
            B(g, deep ? th.deep : th.dirt, px, py, TP, TP);
            if (dx === 0) { B(g, sd, px, py, 1, 32); B(g, sl, px + 1, py, 1, 32); } else B(g, sd, px + 31, py, 1, 32);
            if (d3 === 2) B(g, sd, px, py + 30, 32, 2);
            if (d3 === 0) B(g, sl, px, py, 32, 1);
            const ix0 = dx === 0 ? px + 6 : px, ix1 = dx === 0 ? px + 32 : px + 26, iy0 = d3 === 0 ? py + 6 : py, iy1 = d3 === 2 ? py + 24 : py + 32;
            if (d3 === 0) { B(g, sd, ix0, py + 6, ix1 - ix0, 1); B(g, sl, ix0, py + 7, ix1 - ix0, 1); }
            if (d3 === 2) { B(g, sl, ix0, py + 23, ix1 - ix0, 1); B(g, sd, ix0, py + 24, ix1 - ix0, 1); }
            if (dx === 0) { B(g, sd, px + 6, iy0, 1, iy1 - iy0); B(g, sl, px + 7, iy0 + (d3 === 0 ? 1 : 0), 1, iy1 - iy0 - 1); } else { B(g, sl, px + 24, iy0 + (d3 === 0 ? 1 : 0), 1, iy1 - iy0 - 1); B(g, sd, px + 25, iy0, 1, iy1 - iy0 + (d3 === 2 ? 1 : 0)); }
            if (d3 === 1 && dx === 1 && !deep) { g.fillStyle = '#b88a36'; disc(g, px + 16, py + 17, 4); g.fillStyle = '#f2c85a'; disc(g, px + 16, py + 16, 4); g.fillStyle = '#fff0b0'; g.fillRect(px + 14, py + 13, 2, 2); }
          }
          if (!up) {
            B(g, th.top, px, py, TP, 11); B(g, th.topL, px, py + 1, TP, 3); B(g, th.topD, px, py + 9, TP, 2); B(g, th.line, px, py + 11, TP, 1); g.fillStyle = 'rgba(0,0,0,0.13)'; g.fillRect(px, py + 12, TP, 3);
            if (th.deco === 'garden') {
              for (let i = 0; i < 32; i += 3) { const hgt = 2 + Math.floor(r() * 4); B(g, r() < 0.5 ? th.top : th.topL, px + i, py - hgt, 2, hgt); B(g, th.line, px + i, py - hgt - 1, 2, 1); }
              for (let i = 0; i < 32; i += 4) B(g, th.top, px + i, py + 11, 2 + Math.floor(r() * 2), 1 + Math.floor(r() * 3));
              for (let i = 0; i < 4; i++) B(g, th.topD, px + Math.floor(r() * 30), py + 5 + Math.floor(r() * 4), 1, 2);
            } else if (th.deco === 'toys') {
              for (let i = 0; i < 32; i += 6) { B(g, '#ffffff', px + i + 1, py + 4, 3, 1); B(g, th.topD, px + i + 1, py + 7, 3, 1); }
            } else if (th.deco === 'roofs') {
              for (let i = 0; i < 32; i += 8) { B(g, th.topD, px + i, py + 4, 1, 7); B(g, th.topL, px + i + 1, py + 4, 2, 2); B(g, th.line, px + i, py + 10, 1, 2); B(g, th.topD, px + i + 1, py + 10, 1, 1); B(g, th.topD, px + i + 7, py + 10, 1, 1); }
            } else if (th.deco === 'kitchen') {
              for (let i = 0; i < 3; i++) B(g, th.topD, px + Math.floor(r() * 20), py + 5 + i * 1.6, 6 + Math.floor(r() * 8), 1);
              B(g, '#fff6dc', px + Math.floor(r() * 24), py + 2, 5, 1);
            } else {
              B(g, th.topD, px + (x % 2 ? 0 : 31), py + 1, 1, 10); if (r() < 0.5) { const cx = px + 4 + Math.floor(r() * 22); B(g, th.topD, cx, py + 4, 4, 1); B(g, th.topD, cx + 3, py + 5, 1, 3); }
              if (r() < 0.3) { const mx = px + Math.floor(r() * 22); B(g, '#5c9c66', mx, py + 1, 8, 2); B(g, '#86c88a', mx + 1, py + 1, 4, 1); }
            }
            B(g, th.line, px, py, TP, 1);
          }
          g.fillStyle = th.line;
          if (!lf) g.fillRect(px, py, 1, TP);
          if (!rt) g.fillRect(px + 31, py, 1, TP);
          if (!dn) g.fillRect(px, py + 31, TP, 1);
        } else if (ch === '=') {
          const lf = at(x - 1, y) === '=', rt = at(x + 1, y) === '=';
          B(g, th.line, px, py, TP, 13); B(g, th.plat, px, py + 1, TP, 11); B(g, th.platL, px, py + 1, TP, 3); B(g, th.platD, px, py + 10, TP, 2);
          if (th.platStyle === 'ruler') { for (let i = 0; i < 32; i += 4) { const big = (x * 32 + i) % 16 === 0; B(g, th.platD, px + i + 1, py + (big ? 5 : 8), 1, big ? 7 : 4); } B(g, '#fffbe0', px + 4, py + 2, 10, 1); }
          else if (th.platStyle === 'pipe') { B(g, th.platL, px, py + 2, TP, 2); B(g, '#ffe0b0', px, py + 3, TP, 1); B(g, th.platD, px, py + 8, TP, 4); if (x % 2 === 0) { B(g, th.line, px + 10, py - 1, 12, 15); B(g, th.platD, px + 11, py, 10, 13); B(g, th.plat, px + 11, py + 1, 10, 4); B(g, th.platL, px + 13, py + 2, 2, 2); B(g, th.platL, px + 18, py + 2, 2, 2); } }
          else { B(g, th.platD, px + 3 + Math.floor(r() * 14), py + 6, 9, 1); B(g, th.platD, px + Math.floor(r() * 20), py + 8, 6, 1); B(g, th.line, px + 31, py + 1, 1, 11); B(g, '#e9d9c2', px + 3, py + 3, 2, 2); B(g, '#e9d9c2', px + 26, py + 3, 2, 2); }
          g.fillStyle = th.line;
          if (!lf) { g.fillRect(px, py, 1, 13); g.clearRect(px, py, 1, 1); g.clearRect(px, py + 12, 1, 1); }
          if (!rt) { g.fillRect(px + 31, py, 1, 13); g.clearRect(px + 31, py, 1, 1); g.clearRect(px + 31, py + 12, 1, 1); }
        } else if (ch === '^') {
          for (let i = 0; i < 4; i++) {
            const xc = px + i * 8 + 4;
            for (let j = 0; j < 18; j++) {
              const hw = Math.min(3, Math.floor(j * 0.2)), yy = py + 14 + j;
              B(g, th.line, xc - hw - 1, yy, hw * 2 + 2, 1); B(g, th.spike, xc - hw, yy, hw * 2, 1); if (hw > 0) B(g, th.spikeD, xc, yy, hw, 1);
              if (hw === 0) B(g, th.line, xc - 1, yy, 2, 1);
            }
            B(g, '#ffffff', xc - 1, py + 18, 1, 4);
          }
          B(g, th.line, px, py + 31, TP, 1);
        } else if (ch === '.' && y + 1 < L.h && grid[y + 1][x] === '#' && !L.busy[y * L.w + x]) {
          if (r() < 0.42) g.drawImage(dec[Math.floor(r() * dec.length)], px, py);
        }
      }
      const m = new THREE.Mesh(unit, mat(tex(cv)));
      m.scale.set(cv.width / S, cv.height / S, 1); m.position.set(c * CH * T + cv.width / S / 2, -cv.height / S / 2, 0); m.renderOrder = 10;
      world.add(m); L.chunks.push(m);
    }
  }

  // ---------------------------------------------------------------- runtime basics
  let L = null, P = null, state = 'menu';
  const inp = { left: false, right: false, up: false, down: false };
  const STG = C.STAGES, EN = C.ENEMIES, PU = C.POWERUPS, BOSS = C.BOSSES;
  const SCROLL = 62 * Z, GROUND_Y = VH - 32, METER_NEED = 46, BOSS_TIRE = 45;
  // maps a y position of the original layout (flying band 24..144) to the zoomed-out band (24..GROUND_Y)
  const KB = (GROUND_Y - 24) / 120, YM = y => Math.round(24 + (y - 24) * KB);
  const FLIP = { wasp: 1, turret: 1, hogc: 1 };          // old sprites that face right natively
  let rand = Math.random;                                  // tests may swap in a seeded generator
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const hit = (a, b) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  // player shot vs enemy: the overlap test is widened by Z (shot + enemy box, around their centres; enemy boxes sit well inside the art).
  // In the zoomed-out view everything is smaller on screen; this keeps aiming exactly as forgiving as before, while dodging uses the real boxes.
  const HG = (Z - 1) / 2;
  const hitE = (a, e) => Math.abs(a.x + a.w / 2 - e.x - e.w / 2) < (a.w + e.w) / 2 * Z && Math.abs(a.y + a.h / 2 - e.y - e.h / 2) < (a.h + e.h) / 2 * Z;
  const up = id => save.upgrades[id] | 0;
  const upg = id => C.UPG[id].lv[clamp(up(id), 0, C.UPG[id].max)];   // cumulative numbers of a workshop upgrade (data in js/content.js)
  const lv = id => P.pw[id] | 0;
  const pcx = () => P.x + P.w / 2, pcy = () => P.y + P.h / 2;
  const topY = () => L.def.ceil ? 28 : 24;
  const hasFrame = n => !!A.frames[n];
  const fxLow = () => save.fx === false;

  // enemy HP scale right now: every stage starts soft (the build resets) and ramps up - slowly at first - to its full toughness at the end of the waves
  function hpScale() { const d = L.def; return d.hp0 + (d.hp1 - d.hp0) * Math.pow(Math.min(1, L.ft / d.len), 1.7); }

  function totalStars() { let n = 0; for (const k in save.stages) if (save.stages[k]) n += save.stages[k].stars | 0; return n; }
  function clears() { let n = 0; for (const k in save.stages) if (save.stages[k] && save.stages[k].done) n++; return n; }
  function stageOpen(i) { return i === 0 || (i > 0 && i < STG.length && !!(save.stages[i - 1] && save.stages[i - 1].done)); }
  // "Rückenwind": after 2 / 4 / 6 crashes in a row on the same stage the next attempt starts with +1 / +2 / +3 hearts - no stage is ever a wall
  function tailWind(i) { return save.tail && save.tail.s === i ? Math.min(3, Math.floor(save.tail.n / 2)) : 0; }
  function planeOpen(k) { return !!C.PLANES[k] && totalStars() >= C.PLANES[k].stars; }

  function clearWorld() {
    for (let i = world.children.length - 1; i >= 0; i--) {
      const m = world.children[i]; world.remove(m);
      if (m.geometry !== unit) m.geometry.dispose();
      if (m.material !== atlasMat) { m.material.map.dispose(); m.material.dispose(); }
    }
    Spr.pool.forEach(s => s.geo.dispose()); Spr.pool.length = 0;
  }

  // ---------------------------------------------------------------- particles + game feel
  function part(frame, x, y, vx, vy, life, grav) {
    if (L.parts.length >= 110) { const o = L.parts.shift(); o.spr.kill(); }
    const q = { x: x, y: y, vx: vx, vy: vy, life: life, max: life, g: grav || 0, fr: null, shrink: 0, spin: 0, spr: Spr.get(frame, 40) };
    L.parts.push(q); return q;
  }
  function burst(frame, x, y, n, sp, life, grav) {
    if (fxLow()) n = Math.ceil(n / 2);
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = sp * (0.4 + Math.random() * 0.6); part(frame, x, y, Math.cos(a) * s, Math.sin(a) * s - sp * 0.3, life * (0.6 + Math.random() * 0.4), grav); }
  }
  const BOOM = ['boom0', 'boom1', 'boom2', 'boom3'];
  function boomFx(x, y, sc, delay) { const q = part('boom0', x - 10 * sc, y - 10 * sc, 0, 0, 0.34 + (delay || 0), 0); q.max = 0.34; q.fr = BOOM; q.spr.sc = sc; q.spr.mesh.visible = !delay; return q; }
  // stretched, rotated streak between two points (lightning chain)
  function zapFx(x1, y1, x2, y2) {
    const len = Math.hypot(x2 - x1, y2 - y1) || 1, q = part('zap', 0, 0, 0, 0, 0.11, 0);
    q.spr.sx = len / (q.spr.w / S); q.spr.mid((x1 + x2) / 2, (y1 + y2) / 2); q.x = (x1 + x2) / 2 - q.spr.w / S / 2; q.y = (y1 + y2) / 2 - q.spr.h / S / 2;
    q.spr.mesh.rotation.z = -Math.atan2(y2 - y1, x2 - x1);
  }
  // game feel: trauma-based shake, hit-stop and a short flash (small / medium / large); toned down when save.fx === false
  function flashFx(cls) { if (fxLow()) return; const fl = $('flash'); fl.classList.remove('go', 'quick'); void fl.offsetWidth; fl.classList.add(cls); }
  function feel(trauma, stop, flash) {
    const k = fxLow() ? 0.25 : 1;
    L.trauma = Math.min(1, L.trauma + trauma * k); if (stop && k === 1) L.stop = Math.max(L.stop, stop);
    if (flash) flashFx('quick');
  }
  // squash & stretch: start at (1.3, 0.7), settle back with an overshoot within 0.18 s
  function popOf(o, dt, amt) {
    if (!(o.pop > 0)) { o.spr.sx = o.spr.sy = 1; return; }
    o.pop -= dt; const x = 1 - Math.max(0, o.pop) / 0.18, e = 1 + 2.70158 * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2), a = amt || 0.3;
    o.spr.sx = 1 + a * (1 - e); o.spr.sy = 1 - a * (1 - e);
  }

  // ---------------------------------------------------------------- stage scripts (deterministic, seeded)
  const ELITES = [['hogc', 'dandy'], ['snail', 'hogc'], ['ufo', 'hogc'], ['bat', 'frog'], ['armor', 'storm']];
  // first weapon capsule of each stage: dependable forward weapons only (short-range ones like the confetti cannon are a trap as a forced first pick)
  const FIRST_CAP = ['spread', 'double', 'wave', 'laser',   'ice', 'wave', 'double', 'spread',   'lightning', 'bubble', 'laser', 'ice',   'cherry', 'beam', 'spread', 'double',   'star', 'saw', 'beam', 'ice'];
  function buildWaves(si) {
    const st = STG[si], wd = st.world, k = st.idx, r = rng(4242 + si * 131), w = [], D = si / 19;
    const add = (t, type, y, o) => { const q = o || {}; q.t = t; q.type = type; q.y = y; w.push(q); };
    // M(): anchor heights of the original 176-unit layout mapped into the taller band; offsets inside a formation stay in units (sprite scale)
    const M = YM;
    const top = M(st.ceil ? 38 : 32), bot = M(122), ry = () => top + Math.floor(r() * (bot - top)), pick = a => a[Math.floor(r() * a.length)];
    let I = 0;                                            // intensity 0..1.2, rises inside a stage and across the game
    const n = (a, b) => Math.round(a + (b - a) * Math.min(1, I));
    const acorns = (t, y, c) => { for (let i = 0; i < c; i++) add(t + i * 0.2, 'acorn', y - Math.round(Math.sin(i / (c - 1) * Math.PI) * 14)); };
    // reusable formation templates; each returns its nominal duration in seconds
    const SEG = {
      wasps(t) { const c = n(3, 6), yo = pick([48, 60, 98, 110]), y = M(yo); for (let i = 0; i < c; i++) add(t + i * 0.42, 'wasp', y); if (I > 0.35) for (let i = 0; i < n(2, 5); i++) add(t + 0.25 + i * 0.42, 'wasp', M(158 - yo)); return 3; },
      vee(t) { const cy = M(58 + Math.floor(r() * 40)); [[0, 0], [0.3, -13], [0.3, 13], [0.6, -26], [0.6, 26]].forEach(o => add(t + o[0], 'wasp', cy + o[1])); if (I > 0.6) add(t + 1, 'hogc', cy - 9); return 3; },
      planes(t) { const c = n(3, 8); for (let i = 0; i < c; i++) add(t + i * 0.34, 'pplane', ry()); return 2.6; },
      turrets(t) { const c = n(1, 3); for (let i = 0; i < c; i++) add(t + i * 1.1, 'turret', 0); for (let i = 0; i < n(2, 4); i++) add(t + 0.6 + i * 0.5, 'wasp', M(46 + i * 14)); return 3.4; },
      hog(t) { add(t, 'hogc', M(44 + Math.floor(r() * 56))); if (I > 0.55) add(t + 0.9, 'hogc', M(40 + Math.floor(r() * 66))); for (let i = 0; i < n(0, 4); i++) add(t + 1.4 + i * 0.35, 'pplane', ry()); return 3.8; },
      spiders(t) { for (let i = 0; i < n(2, 4); i++) add(t + i * 0.8, 'spider', 0); for (let i = 0; i < n(1, 4); i++) add(t + 0.4 + i * 0.45, 'pplane', ry()); return 3.4; },
      moth(t) { const yo = 52 + Math.floor(r() * 50), y = M(yo), c = n(5, 9); for (let i = 0; i < c; i++) add(t + i * 0.2, 'moth', y, { ph: i * 0.4 }); if (I > 0.5) for (let i = 0; i < 5; i++) add(t + 1.2 + i * 0.2, 'moth', M(154 - yo), { ph: i * 0.4 }); return 2.8; },
      dandy(t) { const c = n(2, 5); for (let i = 0; i < c; i++) add(t + i * 0.7, 'dandy', top + 6 + ((i * 37 + Math.floor(r() * 20)) % (bot - top - 16))); for (let i = 0; i < n(1, 4); i++) add(t + 0.5 + i * 0.4, 'wasp', ry()); return 3.6; },
      mosq(t) { const cy = ry(), c = n(5, 8); for (let i = 0; i < c; i++) add(t + i * 0.12, 'mosq', clamp(cy + Math.floor((r() - 0.5) * 44), top, bot)); if (I > 0.7) for (let i = 0; i < 5; i++) add(t + 1.5 + i * 0.12, 'mosq', ry()); return 3.2; },
      snail(t) { for (let i = 0; i < n(1, 2); i++) add(t + i * 1.6, 'snail', 0); for (let i = 0; i < n(2, 5); i++) add(t + 0.5 + i * 0.4, 'pplane', ry()); return 4; },
      ufo(t) { for (let i = 0; i < n(1, 3); i++) add(t + i * 0.9, 'ufo', top + 8 + ((i * 41 + Math.floor(r() * 30)) % (bot - top - 20))); for (let i = 0; i < n(0, 4); i++) add(t + 1.6 + i * 0.3, 'moth', M(60) + i * 6, { ph: i * 0.4 }); return 4.4; },
      firework(t) { const c = n(2, 6), y0 = Math.floor(r() * 5); for (let i = 0; i < c; i++) add(t + i * 0.42, 'firework', top + 4 + Math.round(((y0 + i * 2) % 5) * 19 * KB)); return 3; },
      bat(t) { for (let i = 0; i < n(2, 4); i++) add(t + i * 0.6, 'bat', 0, { ph: i * 0.9 + r() }); return 3.6; },
      frog(t) { for (let i = 0; i < n(2, 4); i++) add(t + i * 0.8, 'frog', 0); for (let i = 0; i < n(1, 3); i++) add(t + 0.6 + i * 0.4, 'wasp', ry()); return 3.6; },
      storm(t) { for (let i = 0; i < n(1, 2); i++) add(t + i * 1.5, 'storm', top + 2 + i * 12); for (let i = 0; i < n(3, 6); i++) add(t + 0.8 + i * 0.2, 'moth', M(96), { ph: i * 0.4 }); return 4.6; },
      armor(t) { for (let i = 0; i < n(1, 3); i++) add(t + i * 1.2, 'armor', top + 10 + ((i * 43 + Math.floor(r() * 30)) % (bot - top - 26))); for (let i = 0; i < n(2, 5); i++) add(t + 1 + i * 0.14, 'mosq', ry()); return 4.6; }
    };
    const pool = ['wasps', 'vee', 'planes'];
    if (si >= 1) pool.push('turrets'); if (si >= 2) pool.push('hog'); if (si >= 3) pool.push('spiders'); if (st.ceil) pool.push('spiders');
    for (let v = 0; v <= wd; v++) {
      const it = C.WORLDS[v].intro;
      pool.push(it[0]); if (v < wd || k >= 1) pool.push(it[1]);
      if (v === wd) { pool.push(it[0]); if (k >= 1) pool.push(it[1], it[1]); }       // the world's own newcomers show up most
    }
    // capsule sequence for the carrier balloons: first a weapon, then a seeded weighted mix
    const dropIds = Object.keys(PU).filter(id => PU[id].drop > 0), drops = [FIRST_CAP[si]];
    for (let i = 0; i < 12; i++) { let tot = 0; dropIds.forEach(id => { tot += PU[id].drop * (PU[id].cat === 'i' ? 2 : 1); }); let x = r() * tot, got = dropIds[0]; for (const id of dropIds) { x -= PU[id].drop * (PU[id].cat === 'i' ? 2 : 1); if (x <= 0) { got = id; break; } } if (drops.indexOf(got) < 0) drops.push(got); }
    let t = 2, gi = 0, ci = 0, nextCar = 6, heart = 0, last = '';
    if (si === 0) {                                        // 1-1: the first 15 seconds are a gentle warm-up
      acorns(2, M(84), 6); [0, 0.7, 1.4].forEach(o => add(4.6 + o, 'wasp', M(62)));
      add(7.6, 'balloon', M(74), { drop: drops[ci++] }); acorns(8.8, M(100), 5);
      [0, 0.7, 1.4].forEach(o => add(10.6 + o, 'wasp', M(104))); for (let i = 0; i < 4; i++) add(13.2 + i * 0.25, 'moth', M(70), { ph: i * 0.4 });
      t = 15.5; nextCar = 23;
      if (!(save.stages[0] && save.stages[0].done)) {      // first flights: a short tutorial in toasts
        const touch = (window.matchMedia && matchMedia('(hover: none)').matches) || navigator.maxTouchPoints > 0;
        add(2.6, 'tip', 0, { text: touch ? 'Finger ziehen: fliegen' : 'Pfeiltasten oder WASD: fliegen' });
        add(5.8, 'tip', 0, { text: 'Flitz schiesst von selbst!' });
        add(9, 'tip', 0, { text: 'Schnapp dir die Kapsel vom Ballon!' });
        add(12.6, 'tip', 0, { text: touch ? 'Knopf unten rechts: Spezial!' : 'X oder Leertaste: Spezial!' });
        add(17, 'tip', 0, { text: 'Sammle Eicheln für die Werkstatt!' });
      }
    }
    const goldAt = [0.2, 0.5, 0.78].map(f => f * st.len);
    while (t < st.len) {
      const prog = t / st.len; I = clamp(st.dens * (0.5 + 0.5 * Math.min(1, prog * 3.3)) + prog * 0.3, 0, 1.2);      // every stage opens at half intensity: time to get the build going
      let s; do { s = pick(pool); } while (s === last); last = s;
      const dur = SEG[s](t);
      if (gi < 3 && t >= goldAt[gi]) add(t + 1, 'hogc', M(46 + Math.floor(r() * 54)), { drop: 'gold', gi: gi++ });
      if (t >= nextCar) { add(t + 0.6, 'balloon', M(44 + Math.floor(r() * 56)), { drop: drops[ci++ % drops.length] }); acorns(t + 1.6, M(60 + Math.floor(r() * 50)), 5); nextCar = t + 8.5; }
      if (!heart && prog > 0.5) { if (wd === 0) add(t + 1.5, 'heart', ry()); heart = 1; }      // a mid-stage heart only in world 1; later the one before the finale must do
      if (I > 0.45 && r() < I - 0.25) { const ft = pick(['pplane', 'pplane', 'moth', 'wasp']); for (let i = 0; i < n(2, 4); i++) add(t + dur * 0.5 + i * 0.3, ft, ry(), { ph: i * 0.4 }); }
      t += dur * (1.04 - 0.45 * Math.min(1.15, I));
    }
    while (gi < 3) add(t - 2 + gi, 'hogc', M(50 + gi * 20), { drop: 'gold', gi: gi++ });
    if (st.boss) { add(t + 0.5, 'heart', M(80)); add(t + 3, 'boss', M(76)); }
    else {                                                 // elite rush finale
      const el = ELITES[wd], small = ['wasp', 'pplane', 'moth'].concat(wd >= 1 ? ['mosq'] : []);
      add(t + 0.4, 'msg', 0, { text: 'Elite-Ansturm!' }); add(t + 0.5, 'heart', M(80));
      add(t + 1.6, el[0], M(60), { elite: true }); if (k >= 1) add(t + 5, el[1], M(96), { elite: true }); if (k >= 2) add(t + 8, el[0], M(80), { elite: true });
      for (let q = 1; q < 11; q += 1.25 - 0.4 * D) { const ft = pick(small), y = ry(); for (let i = 0; i < 3 + Math.round(D * 3); i++) add(t + q + i * 0.22, ft, ft === 'pplane' ? ry() : y, { ph: i * 0.4 }); }
      acorns(t + 6, M(80), 6);
      add(t + 12.5, 'end', 0);
    }
    return w.sort((a, b) => a.t - b.t);
  }

  // ---------------------------------------------------------------- stage + player setup
  function loadStage(i) {
    clearWorld();
    const def = STG[i], th = THEMES[def.theme];
    const waves = buildWaves(i);
    const finale = waves.find(w => w.type === 'msg' || w.type === 'boss');
    L = { i: i, def: def, th: th, w: 32, h: VH / T, grid: [], busy: {}, chunks: [], items: [], enemies: [], nuts: [], shots: [], parts: [], clouds: [], haz: [],
      acorns: 0, gold: [false, false, false], time: 0, deaths: 0, kills: 0, combo: 0, comboT: 0, maxCombo: 0, scroll: 0, ft: 0, wi: 0, waves: waves, boss: null, endT: 0, final: 0,
      flightGoal: finale ? finale.t : def.len, flightLabel: '',
      slow: 0, x2: 0, freeze: 0, fury: 0, rush: 0, trauma: 0, stop: 0, exh: 0, snd: 0,
      xp: 0, lvl: 1, need: 10 * (1 + 0.02 * i), pending: 0, picks: [], offer: null, rerolls: upg('luck').reroll, revives: upg('revive').revives, repairs: upg('hull').repair,
      skill: null, st: {}, hitBy: {}, banked: false, hudD: true, D: i / 19, aval: 1 };
    for (let y = 0; y < L.h; y++) L.grid.push(new Array(32).fill(y >= GROUND_Y / T || (def.ceil && y === 0) ? '#' : '.'));
    paintTiles(L);
    for (let k = 0; k < 2; k++) { const c2 = new THREE.Mesh(unit, L.chunks[0].material); c2.scale.copy(L.chunks[0].scale); c2.renderOrder = 10; world.add(c2); L.chunks.push(c2); }      // 3 copies of the 512-unit strip: the view can be up to 600 units wide
    paintSky(th); paintLayers(th);
    if (!def.ceil) for (let k = 0; k < 4; k++) L.clouds.push({ x: k * 160 + Math.random() * 50, y: 22 + Math.random() * 70 * KB, v: (14 + Math.random() * 22) * Z, spr: Spr.get(k % 2 ? 'cloud' : 'cloud2', 9) });
    makePlayer();
    view.x = 0; view.y = 0; $('boss').classList.remove('on');
  }
  function makePlayer() {
    const pk = planeOpen(save.plane) ? save.plane : 0, pi = save.pilots[save.pilot] ? save.pilot : 0, pl = C.PLANES[pk].init, pp = C.PILOTS[pi].perk;
    const bm = upg('bombs');
    const wind = tailWind(L.i), maxhp = 3 + (pl.hp || 0) + (pp.hp || 0) + upg('hull').hp + wind;
    const cap = 1 + bm.cap + (pp.charge || 0) + (pl.charge || 0);
    P = { x: 40 * Z, y: YM(78), w: pp.small ? 10 : 14, h: pp.small ? 5 : 7, hp: maxhp, maxhp: maxhp, inv: 1.5, dead: 0, cool: 0.5, mcool: 0, dcool: 0, pop: 0, tilt: 0, ly: YM(78),
      hist: new Float32Array(128), hi: 0, weapon: pl.weapon || 'nut', wl: pl.wl || 1, pw: {}, shield: !!(pl.shield || pp.shield),
      charges: Math.min(cap, 1 + (pp.charge || 0) + (pl.charge || 0)), cap: cap, meter: 0, meterNeed: METER_NEED * (1 + 0.04 * L.i) / (1 + bm.charge),
      tInv: 0, tMini: 0, tWing: 0, tClone: 0, orbA: 0, pk: pk, pi: pi, small: !!pp.small,
      dmgMul: 1 + upg('power').dmg, rateMul: (1 - (pp.rate || 0)) / (1 + upg('rate').rate), spd: 1 + (pp.speed || 0), xpMul: 1 + upg('xp').xp + (pp.xp || 0),
      critBase: pp.crit || 0, magBase: 20 * (1 + upg('magnet').mag), invBonus: upg('revive').inv, dropLuck: upg('luck').drop,
      vampK: 0, shT: 0, auraT: 0, beamT: 0, hitless: true, wind: wind };
    ['rate', 'turbo', 'opt', 'magnet'].forEach(k => { if (pl[k]) P.pw[k] = pl[k]; });
    if (pp.opt) P.pw.opt = (P.pw.opt || 0) + pp.opt;
    P.fr = hasFrame('pl_' + pk + '_' + pi + '_0') ? 'pl_' + pk + '_' + pi + '_' : 'plane' + pk + '_';
    P.frn = [P.fr + '0', P.fr + '1'];                    // cached frame names (no string building per frame)
    if (hasFrame(P.fr + 'pose1_0') && hasFrame(P.fr + 'pose2_0')) {
      P.frn.push(P.fr + 'pose1_0', P.fr + 'pose1_1', P.fr + 'pose2_0', P.fr + 'pose2_1');
    }
    P.spr = Spr.get(P.fr + '0', 30); P.bub = Spr.get('bubble', 31);
    P.buds = [0, 1, 2, 3, 4].map(() => Spr.get('buddy0', 29)); P.orbs = [0, 1, 2, 3].map(() => Spr.get('nut', 31));
    P.drone = Spr.get('drone0', 29); P.ghost = Spr.get('ghostplane', 28); P.aura = Spr.get('aura', 27);
    P.beams = [0, 1].map(() => ({ b: Spr.get('beam', 31), h: Spr.get('beamhead', 32), len: 0, y: 0, x: 0 }));
    P.fxA = Spr.get('fx_megabeam', 33); P.fxB = Spr.get('fx_megahead', 34);
    [P.bub, P.drone, P.ghost, P.aura, P.fxA, P.fxB].concat(P.buds, P.orbs, P.beams.map(q => q.b), P.beams.map(q => q.h)).forEach(s => { s.mesh.visible = false; });
  }

  // ---------------------------------------------------------------- items, XP, combo, skill meter
  const ITEM_DIM = { acorn: [10, 12], gold: [12, 13], heart: [7, 7], xp: [7, 7] };
  function flyItem(type, x, y, o) {
    const cap = !ITEM_DIM[type], d = cap ? [13, 13] : ITEM_DIM[type];
    const it = { type: type, gi: 0, x: x, y: y, w: d[0], h: d[1], vx: -SCROLL, vy: 0, ph: x, pop: cap || type === 'gold' ? 0.18 : 0, home: false, age: 0, v: 1, spr: Spr.get(cap ? 'cap_' + type : type, type === 'xp' ? 17 : 18) };
    if (o) Object.assign(it, o);
    if (it.home && it.spr.frame !== 'xp') it.spr.sc = 0.8;
    L.items.push(it); return it;
  }
  function gainAcorns(n) { const v = n * L.aval * (L.x2 > 0 ? 2 : 1); L.acorns += v; L.hudD = true; }
  // small auto-collected acorns that pop out of enemies
  function dropAcorns(x, y, n) {
    for (let i = 0; i < n; i++) {
      if (L.items.length > 80) { gainAcorns(1); continue; }
      flyItem('acorn', x - 5 + (Math.random() - 0.5) * 10, y - 6, { home: true, vx: (40 + Math.random() * 90) * Z, vy: (-60 + (Math.random() - 0.5) * 120) * Z });
    }
  }
  function dropXp(x, y, v) { if (L.items.length > 80) return addXp(v); flyItem('xp', x - 3, y - 3, { home: true, v: v, vx: (30 + Math.random() * 60) * Z, vy: (Math.random() - 0.5) * 120 * Z }); }
  function needFor(l) { return (10 + (l - 1) * 8) * (1 + 0.02 * L.i); }
  function addXp(v) {
    L.xp += v * P.xpMul * (1 + (lv('xpup')) * 0.2) * (1 + Math.min(50, L.combo) * 0.004);
    while (L.xp >= L.need) { L.xp -= L.need; L.lvl++; L.need = needFor(L.lvl); L.pending++; }
    L.hudD = true;
  }
  function addMeter(v) {
    if (P.charges >= P.cap) return;
    P.meter += v;
    if (P.meter >= P.meterNeed) { P.meter = P.charges + 1 >= P.cap ? 0 : P.meter - P.meterNeed; P.charges++; SND.sfx('skillready'); toast(C.PLANES[P.pk].skill.name + ' bereit!', 1.3); $('bb').classList.add('rdy'); }
    L.hudD = true;
  }
  function stat(k, n) { L.st[k] = (L.st[k] || 0) + (n === undefined ? 1 : n); }
  function comboUp() {
    L.combo++; L.comboT = 2.5; if (L.combo > L.maxCombo) L.maxCombo = L.combo; L.hudD = true;
    if (L.combo === 10 || L.combo === 25 || L.combo === 50 || (L.combo > 50 && L.combo % 50 === 0)) {
      const bonus = L.combo === 10 ? 3 : L.combo === 25 ? 8 : 15;
      toast('Kombo x' + L.combo + '!  +' + bonus * L.aval + ' Eicheln', 1.4); dropAcorns(pcx() + 30 * Z, pcy(), Math.min(bonus, 10)); if (bonus > 10) gainAcorns(bonus - 10);
      feel(0.25, 0, true); SND.sfx('combo', L.combo === 10 ? 1 : L.combo === 25 ? 2 : 3); const c = $('combo'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    }
  }

  // ---------------------------------------------------------------- enemies: spawn
  function spawnFly(w) {
    const X = VW + 16, d = L.i, type = w.type;
    if (type === 'acorn' || type === 'heart') return flyItem(type, X, w.y);
    if (type === 'msg') { toast(w.text, 2.2); SND.sfx('warn'); feel(0.3, 0, true); return; }
    if (type === 'tip') { toast(w.text, 2.8); return; }
    if (type === 'end') { L.final = 0.001; return; }
    if (type === 'boss') return spawnBoss(L.def.boss || w.kind || 'queen', w.y);
    const def = EN[type]; if (!def) return null;
    const sc = w.elite ? 1.35 : 1, hpm = hpScale() * (w.elite ? 5 : 1);
    const e = { type: type, def: def, x: X, y: w.y || 0, by: w.y || 0, w: def.w * sc, h: def.h * sc, sc: sc, hp: def.hp * hpm, max: def.hp * hpm, xp: def.xp * (w.elite ? 5 : 1), sp: def.speed * L.def.spdMul * Z,
      t: rand() * 3, ph: w.ph || 0, drop: w.drop, gi: w.gi, elite: !!w.elite, flash: 0, life: 0, pop: 0, kb: 0, orb: 0, slowT: 0, shoot: 1e9, st: 0, vx: 0, vy: 0, open: false, gone: false, air: false,
      spr: Spr.get(def.f + (def.frames === 1 ? '' : '0'), 20), spr2: null };
    e.spr.sc = sc; e.spr.flip = !!FLIP[type];
    const fm = L.def.fireMul * (w.elite ? 0.7 : 1);
    if (type === 'wasp') { if (rand() < L.def.sting) e.shoot = 0.7 + rand() * 1.2; }
    else if (type === 'pplane') e.vy = clamp((P.y - w.y) * 0.4, -28 * Z, 28 * Z);
    else if (type === 'turret') { e.y = GROUND_Y - e.h; e.shoot = (0.8 + rand()) * fm; }
    else if (type === 'spider') { e.y = 30; e.spr2 = Spr.get('thread', 9); if (d >= 8) e.shoot = (1.2 + rand()) * fm; }
    else if (type === 'hogc') e.shoot = 1.2 * fm;
    else if (type === 'mosq') { e.vx = -e.sp; e.vy = 0; }
    else if (type === 'snail') { e.y = e.gy = groundY(e); e.shoot = (1 + rand() * 0.8) * fm; }
    else if (type === 'frog') { e.y = e.gy = groundY(e); e.shoot = 0.5 + rand() * 0.6; }
    else if (type === 'ufo') { e.tx = VW - 50 * Z - rand() * Math.min(90 * Z, VW * 0.25); e.shoot = 0.5; }
    else if (type === 'firework') { e.x = VW + 40; e.st = 0; e.shoot = 0.9; e.spr2 = Spr.get('warn', 36); e.spr.mesh.visible = false; SND.sfx('warn'); }
    else if (type === 'bat') { e.x = VW * (0.72 + rand() * 0.25); e.y = -16; e.shoot = (1.4 + rand()) * fm; }
    else if (type === 'storm') { e.y = e.by = clamp(w.y || YM(34), topY() + 2, YM(60)); e.shoot = 1.8 * fm; e.spr2 = Spr.get('warn', 36); e.spr2.mesh.visible = false; }
    else if (type === 'armor') e.shoot = (1.4 + rand()) * fm;
    e.fm = fm;
    L.enemies.push(e); return e;
  }
  function spawnBoss(kind, y) {
    const b = BOSS[kind], hp = b.hp * (L.def.bhp || 1);
    L.boss = { type: 'boss', kind: kind, def: b, x: VW + 46, y: y || YM(76), w: b.w, h: b.h, sc: 1, hp: hp, max: hp, xp: b.xp, t: 0, shoot: 2.2, summon: 5, flash: 0, life: 0, ph: 0, pop: 0, kb: 0, orb: 0, slowT: 0, elite: false, gone: false, spr: Spr.get(b.f + '0', 21), spr2: null };
    L.enemies.push(L.boss); toast('Achtung: ' + b.name + '!', 2.8); $('boss').classList.add('on'); SND.sfx('warn'); SND.music('boss'); feel(0.4, 0, true); return L.boss;
  }
  // ground enemies: put the feet (def.foot, px inside the frame) on the ground line
  function groundY(e) { const d = e.def; return d.foot !== undefined ? GROUND_Y - (d.foot - d.cy) / S * e.sc - e.h / 2 : GROUND_Y - e.h; }
  function killSpr(o) { if (o.spr) { o.spr.kill(); o.spr = null; } if (o.spr2) { o.spr2.kill(); o.spr2 = null; } }

  // ---------------------------------------------------------------- enemies: damage + death
  function flyKill(e, src) {
    if (e.gone) return; e.gone = true;
    const cx = e.x + e.w / 2, cy = e.y + e.h / 2, boss = e.type === 'boss', small = !!(e.def && e.def.small);
    boomFx(cx, cy, boss ? 2.4 : e.elite ? 1.9 : small ? 1 : 1.3); burst('spark', cx - 3, cy - 3, small ? 3 : 5, 70, 0.4);
    if (L.snd <= 0) { SND.sfx(e.elite ? 'bossdie' : 'stomp'); L.snd = 0.05; }
    if (e.type === 'balloon') part('beetle0', e.x - 8, e.y + 4, -20, -70, 1.4, 500);
    if (e.type === 'hogc' || e.type === 'turret') part('hog0', e.x - 8, e.y - 14, -20, -80, 1.4, 500);
    if (e.elite) { feel(0.7, 0.1, true); for (let k = 0; k < 4; k++) boomFx(cx - 14 + Math.random() * 28, cy - 10 + Math.random() * 20, 1 + Math.random() * 0.6, k * 0.09); }
    else if (small) feel(0.1, 0); else if (!boss) feel(0.32, 0.04);
    L.kills++; stat('kills'); stat('k_' + e.type); if (e.elite) stat('elites'); comboUp();
    dropXp(cx, cy, e.xp); addMeter(e.xp * (e.elite ? 0.6 : 1) * (boss ? 0.3 : 1));
    // acorn drops: generous, boosted by combo, luck, gold rush and the shooting-star skill
    const luck = Math.min(50, L.combo) * 0.004 + P.dropLuck + (lv('luck') >= 2 ? 0.1 : 0);
    let ac = boss ? 15 + 5 * L.def.world : e.elite ? 5 : Math.random() < (small ? 0.12 : e.xp >= 4 ? 0.85 : 0.45) + luck ? 1 : 0;
    if (L.rush > 0) ac++; if (src && src.kind === 'sstar') ac += 2;
    if (ac) dropAcorns(cx, cy, ac);
    if (lv('vamp') && ++P.vampK >= [30, 22, 15][lv('vamp') - 1] && P.hp < P.maxhp) { P.vampK = 0; P.hp++; SND.sfx('heart'); burst('spark', pcx(), pcy(), 6, 60, 0.4); L.hudD = true; }
    if (e.type === 'dandy' && !L.noPollen) { const n = e.elite ? 10 : 6, sp = 58 * L.def.bul; for (let k = 0; k < n; k++) { const a = k / n * 6.283 + 0.4; eshot('pollen', cx, cy, Math.cos(a) * sp, Math.sin(a) * sp); } }
    if (e.drop === 'gold') { if (!L.gold[e.gi]) flyItem('gold', cx - 6, cy - 6, { gi: e.gi }); }
    else if (e.drop) flyItem(e.drop, cx - 6, cy - 6);
    killSpr(e);
    if (boss) {
      L.boss = null; L.endT = 2.6; $('boss').classList.remove('on'); stat('bosses'); SND.sfx('bossdie');
      for (let k = 0; k < 7; k++) { boomFx(cx - 24 + Math.random() * 48, cy - 16 + Math.random() * 32, 1 + Math.random(), k * 0.12); burst('spark', cx - 16 + Math.random() * 32, cy - 10 + Math.random() * 20, 6, 110, 0.9); }
      feel(0.9, 0.14, true); L.noPollen = true;
      for (let i = 0; i < L.enemies.length; i++) flyKill(L.enemies[i]);
      L.noPollen = false; clearShots();
    }
  }
  // dmg: raw damage; src: the shot that caused it (optional); crit: allow lucky hits
  function hitEnemy(e, dmg, src, crit) {
    if (e.gone) return;
    if (crit) { const c = P.critBase + lv('crit') * 0.1; if (c > 0 && rand() < c) { dmg *= 3; const q = part('critfx', e.x + e.w / 2 - 5, e.y - 6, 0, -30, 0.35, 0); q.shrink = 1; if (L.snd <= 0) { SND.sfx('crit'); L.snd = 0.05; } feel(0.08, 0); } }
    if (e.type === 'boss' && e.life > BOSS_TIRE) dmg *= 1 + (e.life - BOSS_TIRE) * 0.05;      // a tired boss takes more and more damage: no endless fights
    e.hp -= dmg; e.flash = 0.09; if (!(e.pop > 0.06)) e.pop = 0.18; e.kb = e.type === 'boss' ? 1.5 : 3;
    if (e.hp <= 0) flyKill(e, src);
  }
  function clearShots() { for (const s of L.shots) { part('puff', s.x, s.y, 0, -10, 0.25); s.spr.kill(); } L.shots.length = 0; }
  function blast(dmg) {
    clearShots(); L.noPollen = true;
    for (let i = 0; i < L.enemies.length; i++) { const e = L.enemies[i]; if (e.x < VW + 4) hitEnemy(e, dmg * P.dmgMul * hpScale()); }
    L.noPollen = false; flashFx('go'); SND.sfx('bomb'); feel(0.8, 0.1);
    for (let k = 0; k < 10; k++) burst('spark', 20 + Math.random() * (VW - 40), YM(30 + Math.random() * 100), 3, 90, 0.6);
  }
  function flyHurt(src) {
    const p = P;
    if (p.inv > 0 || p.tInv > 0 || p.dead || L.endT > 0 || (L.skill && (L.skill.id === 'sk_dash' || L.skill.id === 'sk_bubble'))) return;
    stat('hits'); L.hitBy[src || '?'] = (L.hitBy[src || '?'] || 0) + 1;      // what hurt the player (balancing / tests only)
    if (p.shield) { p.shield = false; p.shT = lv('reshield') >= 2 ? 13 : 20; p.inv = 1.2 + p.invBonus; burst('puff', pcx(), p.y, 8, 90, 0.4); SND.sfx('shield'); feel(0.2, 0.03); return; }
    p.hp--; p.hitless = false; p.inv = 1.6 + p.invBonus; burst('shard', pcx(), pcy(), 6, 80, 0.4, 300); boomFx(pcx(), pcy(), 1); feel(0.55, 0.09, true); p.pop = 0.18; L.combo = 0; L.hudD = true;
    if (p.hp <= 1 && L.repairs > 0) { L.repairs--; p.hp++; toast('Notreparatur!', 1.6); SND.sfx('heart'); burst('spark', pcx(), pcy(), 8, 70, 0.5); }
    if (p.hp <= 0) {
      if (L.revives > 0) { L.revives--; p.hp = Math.min(p.maxhp, upg('revive').hearts); p.inv = 3 + p.invBonus; blast(6); toast('Schutzengel!', 1.8); SND.sfx('heart'); }
      else { p.dead = 1.3; p.vy = -70 * Z; L.deaths++; SND.sfx('die'); if (L.skill) endSkill(); }
    } else SND.sfx('hurt');
  }

  // ---------------------------------------------------------------- power-ups (50)
  function pickup(id) {
    const p = P, d = PU[id]; if (!d || !p) return false;
    let note = '';
    if (d.cat === 'w') { if (p.weapon === id || p.weapon !== 'nut' || p.wl > 1) p.wl = Math.min(d.max, p.wl + 1); p.weapon = id; note = ' – Stufe ' + p.wl; }
    else if (d.cat === 'p') {
      if (id === 'shield') { if (p.shield) gainAcorns(5); p.shield = true; p.pw.shield = 1; }
      else if (lv(id) >= d.max) { gainAcorns(5); note = ' (max) +' + 5 * L.aval + ' Eicheln'; }
      else { p.pw[id] = lv(id) + 1; if (d.max > 1) note = ' – Stufe ' + p.pw[id]; if (id === 'reshield') p.shield = true; if (id === 'luck' && p.pw.luck === 2) L.rerolls++; }
    }
    else if (id === 'bomb') { if (p.charges < p.cap) { p.charges++; if (p.charges >= p.cap) p.meter = 0; $('bb').classList.add('rdy'); } else { gainAcorns(5); note = ' (voll) +' + 5 * L.aval + ' Eicheln'; } }
    else if (id === 'maxhp') { if (p.maxhp < 9) p.maxhp++; p.hp = Math.min(p.maxhp, p.hp + 1); }
    else if (id === 'heart') p.hp = Math.min(p.maxhp, p.hp + 1);
    else if (id === 'picnic') { p.hp = Math.min(p.maxhp, p.hp + 3); burst('spark', pcx(), pcy(), 12, 80, 0.6); SND.sfx('heart'); }
    else if (id === 'inv') p.tInv = 7;
    else if (id === 'slow') L.slow = 6;
    else if (id === 'zap') { blast(5); SND.sfx('zap'); }
    else if (id === 'rain') { for (let k = 0; k < 12; k++) flyItem('acorn', VW * 0.45 + Math.random() * VW * 0.5, YM(30 + Math.random() * 95)); }
    else if (id === 'x2') L.x2 = 12;
    else if (id === 'mini') p.tMini = 12;
    else if (id === 'wing') p.tWing = 12;
    else if (id === 'freeze') { L.freeze = 4; SND.sfx('freeze'); flashFx('quick'); }
    else if (id === 'fury') L.fury = 8;
    else if (id === 'clone') p.tClone = 10;
    else if (id === 'goldrush') L.rush = 10;
    p.pop = 0.18; feel(0.15, 0);
    toast(d.name + note, 1.7); SND.sfx('powerup'); L.hudD = true;
    return true;
  }

  // ---------------------------------------------------------------- player weapons
  // o.vx / o.vy are original-scale speeds (176-unit view); they are scaled by Z here
  function shot(o) {
    if (L.nuts.length >= (o.minor ? 105 : 150)) return null;      // helper shots (friends, drone, rear gun) give way first
    const p = P, big = lv('big'), bs = 1 + 0.3 * big, w = (o.w || 6) * bs, h = (o.h || 6) * bs;
    const n = { x: o.x, y: o.y - (h - (o.h || 6)) / 2, w: w, h: h, vx: (o.vx || 0) * Z, vy: (o.vy || 0) * Z, dmg: (o.dmg || 1), t: 0, kind: o.kind || '', pierce: !!o.pierce, pl: 0, bn: 0, hits: null, rehit: (o.rehit || 0) / Z, rt: 0,
      life: o.life || 0, ph: o.ph || 0, by: o.by || 0, back: false, gone: false, sweep: !!o.sweep, ice: !!o.ice, raw: !!o.raw, bp: o.bp || 0, spr: Spr.get(o.f || 'nut', 32) };
    if (!n.raw) {
      n.dmg *= p.dmgMul * (1 + 0.25 * lv('power')) * (1 + 0.15 * big) * (p.wl > 3 ? 1 + 0.3 * (p.wl - 3) : 1);
      n.pl = lv('pierce'); if (n.kind === '' || n.kind === 'ice' || n.kind === 'zap') n.bn = lv('ricochet');
    }
    n.spr.sc = (o.sc || 1) * bs; if (n.pierce || n.pl > 0) n.hits = [];
    L.nuts.push(n); return n;
  }
  const PAT3 = [[0], [-4, 4], [-6, 0, 6]];
  // returns the weapon's base cooldown; main = false: helper shot (glow-worm, wing friends)
  function fireFrom(x, y, main) {
    const p = P, wl = Math.min(3, p.wl), k = wl - 1;
    if (!main) { shot({ x: x, y: y, vx: 265, minor: true }); return 0; }
    switch (p.weapon) {
      case 'spread': (wl === 1 ? [-0.22, 0, 0.22] : wl === 2 ? [-0.4, -0.2, 0, 0.2, 0.4] : [-0.6, -0.4, -0.2, 0, 0.2, 0.4, 0.6]).forEach(a => shot({ x: x, y: y, vx: Math.cos(a) * 260, vy: Math.sin(a) * 260 })); return 0.3;
      case 'laser': (wl === 1 ? [0] : wl === 2 ? [-4, 4] : [-7, 0, 7]).forEach(o => shot({ f: 'laser', x: x, y: y + 1 + o, w: 14, h: 3, vx: 420, pierce: true })); return 0.26;
      case 'wave': (wl === 1 ? [0] : wl === 2 ? [0, Math.PI] : [0, Math.PI, -1]).forEach(ph => shot({ f: 'wave', x: x, y: y - 1, w: 8, h: 8, vx: 205, dmg: 2, kind: ph === -1 ? 'heavy' : 'wave', ph: ph, by: y - 1 })); return 0.34;
      case 'boom': (wl === 1 ? [0] : wl === 2 ? [-0.3, 0.3] : [-0.45, 0, 0.45]).forEach(a => shot({ f: 'boomr', x: x, y: y - 1, w: 8, h: 7, vx: Math.cos(a) * 260, vy: Math.sin(a) * 260, kind: 'boom', pierce: true, dmg: 1.2 })); return 0.5;
      case 'fire': for (let q = 0; q < wl; q++) { const a = (rand() - 0.5) * 0.5; shot({ f: 'flame', x: x - 2, y: y, w: 7, h: 6, vx: Math.cos(a) * 200, vy: Math.sin(a) * 200, kind: 'flame', life: 0.46, pierce: true }); } return 0.085;
      case 'double': shot({ x: x, y: y, vx: 275 }); shot({ x: x - 8, y: y - 4, vx: 195, vy: -195 }); if (wl > 1) shot({ x: x - 8, y: y + 4, vx: 195, vy: 195 }); if (wl > 2) { shot({ x: x, y: y - 5, vx: 275 }); shot({ x: x, y: y + 5, vx: 275 }); } return 0.2;
      case 'bubble': (wl === 1 ? [0] : wl === 2 ? [-9, 9] : [-14, 0, 14]).forEach(o => shot({ f: 'bub', x: x, y: y - 2 + o, w: 10, h: 10, vx: 130, dmg: 3, kind: 'heavy' })); return 0.42;
      case 'star': { const n = wl === 1 ? 3 : wl === 2 ? 5 : 8; for (let q = 0; q < n; q++) { const a = n === 8 ? q * Math.PI / 4 : (q - (n - 1) / 2) * (n === 3 ? 1.2 : 0.7); shot({ f: 'star', x: x - 6, y: y - 2, w: 9, h: 9, vx: Math.cos(a) * 220, vy: Math.sin(a) * 220, dmg: 1.5 }); } if (wl > 2) shot({ f: 'star', x: x - 2, y: y - 2, w: 9, h: 9, vx: 250, dmg: 1.5 }); return 0.3; }
      case 'cherry': shot({ x: x, y: y - 3, vx: 275 }); shot({ x: x, y: y + 3, vx: 275 }); for (let q = 0; q < wl; q++) shot({ f: 'cherryb', x: x - 6, y: y - 2, w: 7, h: 7, vx: 120 + q * 60, vy: -100, kind: 'cherry', dmg: 3 }); return 0.36;
      case 'ice': PAT3[k].forEach(o => shot({ f: 'icicle', x: x, y: y + 1 + o, w: 12, h: 4, vx: 300, kind: 'ice', ice: true, dmg: 1.1 })); return 0.24;
      case 'lightning': shot({ f: 'zap', x: x, y: y + 1, w: 14, h: 4, vx: 430, kind: 'zap', dmg: 1.6 * (1 + 0.6 * k) }); if (L.snd <= 0) { SND.sfx('zap'); L.snd = 0.12; } return 0.32;
      case 'saw': PAT3[k].forEach(o => shot({ f: 'sawb', x: x - 2, y: y - 4 + o * 2.4, w: 13, h: 13, vx: 95, kind: 'saw', pierce: true, rehit: 0.24, dmg: 1.3 })); return 0.72;
      case 'shotgun': { const n = 5 + wl * 2; for (let q = 0; q < n; q++) { const a = (rand() - 0.5) * 0.95, s = 260 + rand() * 90; shot({ f: 'confetti' + (q % 4), x: x - 2, y: y + 1, w: 5, h: 5, vx: Math.cos(a) * s, vy: Math.sin(a) * s, kind: 'conf', life: 0.4 + rand() * 0.08, dmg: 1.15 }); } return 0.44; }
      case 'beam': return 0.1;                             // handled as a continuous beam in updBeam()
      default: PAT3[k].forEach(o => shot({ x: x, y: y + o, vx: 275 })); return 0.2;
    }
  }
  function buddyPos(k, out) {
    const p = P, n = lv('opt');
    if (k < n) { const i = (p.hi - (k + 1) * 14 * 2) & 127; out.x = p.hist[i]; out.y = p.hist[i + 1]; if (!out.x && !out.y) { out.x = p.x - 12 * (k + 1); out.y = p.y; } }
    else { out.x = p.x - 4; out.y = p.y + (k - n ? 22 : -22); }
    return out;
  }
  const BP = { x: 0, y: 0 };
  function cloneY() { return topY() + (GROUND_Y - 11) - P.y; }
  // continuous rainbow beam: one per emitter (plane and, while active, its mirror clone)
  function updBeam(dt) {
    const p = P, on = p.weapon === 'beam' && !p.dead && L.endT <= 0, wl = Math.min(3, p.wl), hh = 2 + wl, pl = lv('pierce');
    p.beamT -= dt; const tick = on && p.beamT <= 0; if (tick) p.beamT = 0.1 * p.rateMul * (L.fury > 0 ? 0.5 : 1) * (1 - 0.13 * lv('rate'));
    for (let b = 0; b < 2; b++) {
      const bm = p.beams[b]; bm.len = 0;
      if (!on || (b === 1 && !(p.tClone > 0))) continue;
      const x0 = p.x + p.w + 3, cy = (b ? cloneY() : p.y) + p.h / 2 - 0.5; let end = VW + 8, left = pl;
      // find where the beam stops: the (pierce+1)-th enemy it touches
      const E = L.enemies; let stops = [];
      for (let i = 0; i < E.length; i++) { const e = E[i]; if (!e.gone && e.x + e.w > x0 && e.x < VW && e.y - e.h * HG < cy + hh && e.y + e.h * (1 + HG) > cy - hh) stops.push(e); }
      if (stops.length > left + 1) { stops.sort((a, c) => a.x - c.x); end = stops[left].x + 4; stops.length = left + 1; }
      if (tick) {
        const dmg = (0.45 + 0.25 * wl) * p.dmgMul * (1 + 0.25 * lv('power')) * (p.wl > 3 ? 1 + 0.3 * (p.wl - 3) : 1);
        for (const e of stops) hitEnemy(e, e.type === 'armor' && !e.open && !pl ? dmg * 0.3 : dmg, null, true);
      }
      bm.len = Math.max(4, end - x0); bm.x = x0; bm.y = cy; bm.hh = hh;
    }
  }
  function chain(e0, n, dmg, src) {
    let cur = e0, cnt = Math.min(5, n);
    const done = [e0];
    while (cnt-- > 0) {
      let best = null, bd = 70 * Z;
      for (const e of L.enemies) { if (e.gone || done.indexOf(e) >= 0 || e.x > VW) continue; const d = Math.hypot(e.x + e.w / 2 - cur.x - cur.w / 2, e.y + e.h / 2 - cur.y - cur.h / 2); if (d < bd) { bd = d; best = e; } }
      if (!best) break;
      zapFx(cur.x + cur.w / 2, cur.y + cur.h / 2, best.x + best.w / 2, best.y + best.h / 2); done.push(best); dmg *= 0.85; hitEnemy(best, dmg, src, true); cur = best;
    }
  }

  // ---------------------------------------------------------------- signature skills (one per plane)
  // Tuning per skill. Plain keys: damage against normal enemies in "stage HP" units (x P.dmgMul x hpScale(), the current enemy HP scale).
  // b-keys: damage against a boss in % of its max HP per hit - bosses have fixed HP, so a skill is worth the same in every world
  // (a fully landed skill takes roughly 15-18% off a boss).
  const SK = {
    sk_storm: { nut: 9, bNut: 1.1 },
    sk_bubble: { touch: 8, bTouch: 0.9, shot: 7, bShot: 0.5, burst: 14, bBurst: 1.5 },
    sk_dash: { ram: 40, bRam: 5.5, leaf: 5, bLeaf: 0.45 },
    sk_stars: { star: 7, bStar: 0.36 },
    sk_rainbow: { tick: 4.5, bTick: 0.45 }
  };
  function useSkill() {
    if (!P || P.dead || state !== 'play' || L.endT > 0) return false;
    if (L.skill || P.charges <= 0) { SND.sfx('deny'); return false; }
    const sk = C.PLANES[P.pk].skill;
    P.charges--; L.skill = { id: sk.id, k: SK[sk.id], t: 0, dur: sk.dur, wind: 0.24, tick: 0, tick2: 0, n: 0, m: 0, sx: P.x, sy: P.y, ph: 0, dist: 0, tgt: null, dmg: P.dmgMul * hpScale() };
    if (sk.id === 'sk_dash') { let best = null; for (const e of L.enemies) if (!e.gone && e.x < VW && e.x > P.x && (!best || e.hp > best.hp)) best = e; L.skill.tgt = best; }   // the dash leans toward the toughest enemy
    P.pop = 0.18; feel(0.35, 0.07, true); SND.sfx(sk.sound); toast(sk.name + '!', 1.2); stat('skills'); $('bb').classList.toggle('rdy', P.charges > 0); L.hudD = true;
    burst('spark', pcx(), pcy(), 10, 120, 0.5);
    return true;
  }
  function endSkill() {
    const s = L.skill; if (!s) return; L.skill = null;
    P.fxA.mesh.visible = P.fxB.mesh.visible = false; P.spr.flip = false;
    if (s.id === 'sk_bubble' && !P.dead) {
      for (let k = 0; k < 16; k++) { const a = k / 16 * 6.283; shot({ f: 'bub', x: pcx() - 5, y: pcy() - 5, w: 10, h: 10, vx: Math.cos(a) * 210, vy: Math.sin(a) * 210, dmg: s.k.burst * s.dmg, bp: s.k.bBurst, pierce: true, raw: true, kind: 'heavy', sweep: true }); }
      boomFx(pcx(), pcy(), 2.6); burst('puff', pcx(), pcy(), 14, 140, 0.5); feel(0.6, 0.06, true); SND.sfx('skill1end'); P.inv = Math.max(P.inv, 1.1);     // time to back off after ramming something
    }
    if (s.id === 'sk_dash') { P.x = clamp(s.sx, 4, VW - 34); P.inv = Math.max(P.inv, 0.9); }
    if (s.id === 'sk_rainbow' || s.id === 'sk_storm' || s.id === 'sk_stars') { P.inv = Math.max(P.inv, 0.5); burst('spark', pcx() + 10, pcy(), 8, 90, 0.5); }
  }
  function skHit(e, dmg, bp) { hitEnemy(e, e.type === 'boss' ? e.max * bp / 100 : dmg); }
  function eatShots(test) { const B = L.shots; let j = 0; for (let i = 0; i < B.length; i++) { const s = B[i]; if (test(s)) { part('puff', s.x - 3, s.y - 3, 0, -12, 0.22); s.spr.kill(); } else B[j++] = s; } B.length = j; }
  function clover(x, y, vx, vy, s, life) { shot({ f: 'fx_clover', x: x, y: y, w: 10, h: 10, vx: vx, vy: vy, dmg: s.k.leaf * s.dmg, bp: s.k.bLeaf, pierce: true, raw: true, kind: 'clover', rehit: 0.3, life: life, sweep: true }); }
  function updSkill(dt) {
    const s = L.skill, p = P, E = L.enemies, K = s.k; s.t += dt;
    const act = s.t - s.wind;                              // < 0: wind-up (anticipation)
    if (s.id === 'sk_storm') {
      if (act >= 0) {
        s.tick -= dt; s.tick2 -= dt;
        if (s.tick <= 0) { s.tick = 0.065; const a = Math.sin(s.n++ * 0.9) * 0.8; shot({ f: 'fx_bignut', x: pcx() + 8, y: pcy() - 6, w: 12, h: 12, vx: Math.cos(a) * 300, vy: Math.sin(a) * 300, dmg: K.nut * s.dmg, bp: K.bNut, pierce: true, raw: true, kind: 'bignut', sweep: true }); if (s.n % 3 === 0 && L.snd <= 0) { SND.sfx('shoot'); L.snd = 0.08; } }
        if (s.tick2 <= 0) { s.tick2 = 0.1; const bo = L.boss && s.m++ % 2 === 0 ? L.boss : null;       // against a boss every second rain nut is dropped right on it
          shot({ f: 'fx_bignut', x: bo ? bo.x + bo.w / 2 - 6 + (bo.y + bo.h / 2 + 14) / 290 * 40 + (Math.random() - 0.5) * 16 : VW * (0.2 + Math.random() * 0.8), y: -14, w: 12, h: 12, vx: -40, vy: 290, dmg: K.nut * s.dmg, bp: K.bNut, pierce: true, raw: true, kind: 'bignut', sweep: true }); }
        L.trauma = Math.max(L.trauma, fxLow() ? 0.08 : 0.25);
      }
    } else if (s.id === 'sk_bubble') {
      const k = clamp(s.t / s.wind, 0, 1), rx = 38 * Z * k, ryy = 30 * Z * k, cx = pcx(), cy = pcy();      // screen-sized skill FX scale with the view
      eatShots(q => { const dx = (q.x + q.w / 2 - cx) / (rx + 4), dy = (q.y + q.h / 2 - cy) / (ryy + 4); return dx * dx + dy * dy < 1; });
      s.tick -= dt;
      if (s.tick <= 0) { s.tick = 0.25; for (let i = 0; i < E.length; i++) { const e = E[i]; if (e.gone) continue; const dx = (clamp(cx, e.x, e.x + e.w) - cx) / rx, dy = (clamp(cy, e.y, e.y + e.h) - cy) / ryy; if (dx * dx + dy * dy < 1) skHit(e, K.touch * s.dmg, K.bTouch); } }
      s.tick2 -= dt; if (act >= 0 && s.tick2 <= 0) { s.tick2 = 0.4; shot({ f: 'bub', x: cx + rx - 6, y: cy - 5, w: 10, h: 10, vx: 190, dmg: K.shot * s.dmg, bp: K.bShot, pierce: true, raw: true, kind: 'heavy', sweep: true }); }
      s.rx = rx; s.ry = ryy;
    } else if (s.id === 'sk_dash') {
      if (act >= 0) {
        const far = VW - 40, v = 760 * Z * dt, ox = p.x, t = s.tgt;
        if (s.ph === 0 && t && !t.gone) { const d = t.y + t.h / 2 - pcy(); p.y = clamp(p.y + clamp(d, -230 * Z * dt, 230 * Z * dt), topY(), GROUND_Y - 11); }
        if (s.ph === 0) { p.x += v; if (p.x >= far) { p.x = far; s.ph = 1; feel(0.3, 0.03); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 + 0.39; clover(p.x + 4, pcy() - 5, Math.cos(a) * 70, Math.sin(a) * 70, s, 1.6); } } }
        else { p.x -= v; if (p.x <= s.sx) { p.x = s.sx; return endSkill(); } }
        s.dist += Math.abs(p.x - ox);
        // the clover trail fans out upward and downward, so the dash clears far more than the plane's own row
        while (s.dist > 13 * Z) { s.dist -= 13 * Z; const up2 = (s.n++ % 2 ? 1 : -1) * (14 + Math.random() * 46); clover(p.x + (s.ph ? 14 : -8), pcy() - 5 + up2 * 0.2 * Z, -62 * 0.35, up2, s, 1.8); part('spark', p.x, pcy() + (Math.random() - 0.5) * 12, -30, (Math.random() - 0.5) * 40, 0.4, 0); }
        const box = { x: p.x - 8, y: p.y - 20 * Z, w: p.w + 22, h: p.h + 40 * Z };
        for (let i = 0; i < E.length; i++) { const e = E[i]; if (!e.gone && !(e.orb > 0) && hit(box, e)) { e.orb = 0.25 / Z; skHit(e, K.ram * s.dmg, K.bRam); } }
        eatShots(q => hit(box, q));
      }
    } else if (s.id === 'sk_stars') {
      if (act >= 0) {
        s.tick -= dt;
        if (s.tick <= 0) {
          s.tick = 0.05; let sx = 30 + Math.random() * (VW + 60);
          // most stars are aimed (with lead) at an enemy; against a boss two out of three go for the boss
          const boss = L.boss, aim = boss ? s.n % 3 !== 0 : s.n % 2 === 1, q = aim ? (boss || (E.length ? E[Math.floor(Math.random() * E.length)] : null)) : null;
          if (q && !q.gone && q.x < VW) { const tf = (q.y + q.h / 2 + (q.vyy || 0) * 0.35 + 14) / (245 * Z), lead = q.type === 'boss' || q.type === 'hogc' || q.type === 'ufo' ? 0 : (q.def.ground || q.type === 'spider' ? SCROLL : q.sp || 0) * tf; sx = q.x + q.w / 2 - 6 - lead + tf * 250 * Z; }
          shot({ f: 'fx_shootstar', x: sx, y: -14, w: 13, h: 13, vx: -250, vy: 245, dmg: K.star * s.dmg, bp: K.bStar, pierce: true, raw: true, kind: 'sstar', sweep: true });
          if (s.n++ % 4 === 0 && L.snd <= 0) { SND.sfx('xp'); L.snd = 0.1; }
        }
      }
    } else if (s.id === 'sk_rainbow') {
      const k = clamp(s.t / s.wind, 0, 1), hh = 18 * Z * k, x0 = p.x + p.w + 2, cy = pcy();
      s.hh = hh; s.x0 = x0;
      if (act >= 0) {
        s.tick -= dt;
        if (s.tick <= 0) { s.tick = 0.08; for (let i = 0; i < E.length; i++) { const e = E[i]; if (!e.gone && e.x + e.w > x0 && e.x < VW + 4 && e.y < cy + hh && e.y + e.h > cy - hh) skHit(e, K.tick * s.dmg, K.bTick); } }
        eatShots(q => q.x > x0 - 4 && q.y + q.h > cy - hh && q.y < cy + hh);
        L.trauma = Math.max(L.trauma, fxLow() ? 0.1 : 0.45);
        if (Math.random() < dt * 30) part('spark', x0 + Math.random() * (VW - x0), cy + (Math.random() - 0.5) * hh * 2, -60, (Math.random() - 0.5) * 60, 0.35, 0);
      }
    }
    if (L.skill === s && s.t >= s.wind + s.dur) endSkill();
  }

  // ---------------------------------------------------------------- enemy bullets + hazards
  const ESHOT = { spike: [5, 3], ball: [6, 6], egg: [7, 8], ering: [6, 6], pollen: [4, 4], slime: [6, 6] };
  function eshot(f, x, y, vx, vy, g) { if (L.shots.length >= 130) return; const d = ESHOT[f]; L.shots.push({ x: x - d[0] / 2, y: y - d[1] / 2, w: d[0], h: d[1], vx: vx * Z, vy: vy * Z, g: (g || 0) * Z, spr: Spr.get(f, 22) }); }      // vx, vy, g: original-scale numbers
  function aimAt(x, y, sp, out) { const dx = pcx() - x, dy = pcy() - y, l = Math.hypot(dx, dy) || 1; out[0] = dx / l * sp; out[1] = dy / l * sp; return out; }
  const AV = [0, 0];
  function fan(f, x, y, sp, n, spread) { aimAt(x, y, sp, AV); const ax = AV[0], ay = AV[1]; for (let i = 0; i < n; i++) { const o = n === 1 ? 0 : (i / (n - 1) - 0.5) * spread, c = Math.cos(o), s = Math.sin(o); eshot(f, x, y, ax * c - ay * s, ax * s + ay * c); } }
  function ring(f, x, y, sp, n, off) { for (let i = 0; i < n; i++) { const a = i / n * 6.283 + (off || 0); eshot(f, x, y, Math.cos(a) * sp, Math.sin(a) * sp); } }

  // ---------------------------------------------------------------- enemies: behaviour
  function updBoss(e, dt) {
    const rage = e.hp < e.max / 2, k = e.kind, bot = GROUND_Y - e.h - 6, bs = L.def.bul + 0.12, y0 = e.y, bf = L.def.bfire || 1;
    if (e.x > VW - 64) e.x -= 40 * Z * dt;
    e.shoot -= dt; e.summon -= dt;
    const ready = e.x < VW - 40, mx = e.x - 2, my = e.y + e.h / 2;
    if (k === 'crow') { e.y = clamp(YM(74) + Math.sin(e.t * (rage ? 1.6 : 1.1)) * 46 * KB, YM(26), bot); e.x += Math.sin(e.t * 0.7) * 22 * Z * dt; }
    else if (k === 'spider') e.y = clamp(YM(64) + Math.sin(e.t * (rage ? 1.4 : 1)) * 44 * KB, YM(28), bot);
    else e.y = clamp(YM(72) + Math.sin(e.t * (rage ? 1.8 : 1.2)) * 46 * KB, YM(26), bot);
    if (dt > 0) e.vyy = (e.y - y0) / dt;                   // vertical speed, used to lead aimed skill shots
    if (e.shoot <= 0 && ready) {
      e.ph++;
      if (k === 'queen') { (rage ? [-56, -28, 0, 28, 56] : [-40, 0, 40]).forEach(vy => eshot('spike', mx, my, -112 * bs, vy)); if (rage && e.ph % 3 === 0) ring('pollen', mx + 10, my, 60, 8, e.ph); e.shoot = (rage ? 0.8 : 1.3) * bf; }
      else if (k === 'beetle') { fan('ball', mx, my, 108 * bs, rage ? 5 : 3, rage ? 0.9 : 0.5); if (e.ph % 3 === 0) for (let i = 0; i < 3; i++) eshot('slime', mx, my, -50 - i * 45, -150, 300); e.shoot = (rage ? 0.8 : 1.25) * bf; }
      else if (k === 'robot') { if (e.ph % 3 === 2) ring('ering', mx, my, 72 * bs, rage ? 14 : 10, e.ph); else { const gap = YM(38 + Math.floor(rand() * 4) * 24); for (let y = 30; y < GROUND_Y - 8; y += 13) if (Math.abs(y - gap) > 18) eshot('ball', mx, y, -76 * bs, 0); } e.shoot = (rage ? 1.4 : 2.0) * bf; }
      else if (k === 'spider') { fan('ball', mx, my, 104 * bs, e.ph % 2 ? 3 : 1, 1); if (rage && e.ph % 4 === 0) ring('ering', mx, my, 64 * bs, 10, 0.3); e.shoot = (rage ? 0.65 : 1.0) * bf; }
      else { if (e.ph % 3 === 0) for (let i = 0; i < (rage ? 5 : 3); i++) eshot('egg', mx + 10, my, -50 - i * 40, -130, 270); else if (e.ph % 3 === 1) [-0.5, -0.25, 0, 0.25, 0.5].forEach(o => eshot('spike', mx, my, -120 * bs * Math.cos(o), 120 * bs * Math.sin(o))); else fan('ering', mx, my, 96 * bs, rage ? 5 : 3, 0.7); e.shoot = (rage ? 0.7 : 1.1) * bf; }
      SND.sfx('throw');
    }
    if (e.summon <= 0 && ready && L.enemies.length < 14) {
      e.summon = (rage ? 4.5 : 7) * Math.max(0.8, bf);
      if (k === 'queen') { for (let i = 0; i < 4; i++) spawnFly({ type: i % 2 ? 'wasp' : 'moth', y: YM(40 + i * 24), ph: i }); }
      else if (k === 'beetle') { for (let i = 0; i < 5; i++) spawnFly({ type: 'mosq', y: YM(40 + i * 18) }); }
      else if (k === 'robot') { spawnFly({ type: 'firework', y: YM(40 + rand() * 30) }); spawnFly({ type: 'firework', y: YM(96 + rand() * 24) }); if (rage) spawnFly({ type: 'ufo', y: YM(50) }); }
      else if (k === 'spider') { spawnFly({ type: 'spider' }).x = 60 + rand() * (VW - 160); spawnFly({ type: 'bat', ph: rand() * 3 }); }
      else { spawnFly({ type: 'storm', y: YM(34) }); for (let i = 0; i < 3; i++) spawnFly({ type: 'pplane', y: YM(40 + i * 36) }); }
    }
    if (!e.tired && e.life > BOSS_TIRE) { e.tired = true; const nm = e.def.name; toast(nm.charAt(0).toUpperCase() + nm.slice(1) + ' wird müde!', 2); SND.sfx('powerup'); }
    $('bossbar').style.width = Math.max(0, e.hp / e.max * 100) + '%';
  }
  function leave(e) { e.gone = true; killSpr(e); }
  function updEnemy(e, dt, edt0) {
    const p = P, type = e.type, edt = e.slowT > 0 ? edt0 * 0.5 : edt0, bs = L.def.bul, d = L.i;
    e.t += edt; e.flash -= dt; e.life += edt; e.orb -= dt; e.slowT -= dt;
    const cx = e.x + e.w / 2, cy = e.y + e.h / 2;
    if (type === 'boss') updBoss(e, edt);
    else if (type === 'wasp') { e.x -= e.sp * edt; e.y = e.by + Math.sin(e.t * 3) * 14; e.shoot -= edt; if (e.shoot <= 0 && e.x < VW - 20 && e.x > p.x + 40) { e.shoot = 1e9; fan('spike', e.x, cy, 100 * bs, 1, 0); } }
    else if (type === 'pplane') { e.x -= e.sp * edt; e.y += e.vy * edt; }
    else if (type === 'balloon') { e.x -= e.sp * edt; e.y = e.by + Math.sin(e.t * 1.5) * 6; }
    else if (type === 'turret') { e.x -= SCROLL * edt; e.shoot -= edt; if (e.shoot <= 0 && e.x < VW - 10 && e.x > 30) { e.shoot = 2.1 * e.fm; aimAt(cx, e.y, 104 * bs, AV); const n = d >= 16 ? 4 : d >= 12 ? 3 : d >= 6 ? 2 : 1; for (let i = 0; i < n; i++) eshot('spike', cx, e.y, AV[0] * (1 - i * 0.14), Math.min(AV[1], -24) * (1 + i * 0.12)); } }
    else if (type === 'spider') { e.x -= SCROLL * edt; e.y = 24 + (0.5 - 0.5 * Math.cos(e.t * 1.7)) * 78 * KB; e.shoot -= edt; if (e.shoot <= 0 && e.x < VW - 10 && e.x > 30) { e.shoot = 2.6 * e.fm; fan('ball', cx, cy, 84 * bs, d >= 12 ? 3 : 1, 0.5); } }
    else if (type === 'hogc') {
      if (e.life < 8) { if (e.x > VW - 60 * Z) e.x -= e.sp * edt; } else e.x -= e.sp * 1.1 * edt;
      e.y = e.by + Math.sin(e.t * 1.2) * 10; e.shoot -= edt;
      if (e.shoot <= 0 && e.x < VW - 20) { e.shoot = 1.8 * e.fm; const n = e.elite ? 5 : d >= 16 ? 4 : d >= 8 ? 3 : d >= 3 ? 2 : 1, vy0 = clamp((pcy() - cy) * 0.6 / Z, -50, 50); for (let i = 0; i < n; i++) eshot('spike', e.x - 2, cy, -112 * bs, vy0 + (i - (n - 1) / 2) * 30); if (e.elite && e.st++ % 3 === 2) ring('ering', cx, cy, 62 * bs, 10, e.t); }
    }
    else if (type === 'moth') { e.x -= e.sp * edt; const q = (e.t * 1.3 + e.ph) % 2; e.y = clamp(e.by + (q < 1 ? q * 2 - 1 : 3 - q * 2) * 22, topY() + 2, GROUND_Y - 14); }
    else if (type === 'mosq') {
      if (e.life < 7) { aimAt(cx, cy, e.sp, AV); const k = Math.min(1, edt * 1.6); e.vx += (AV[0] - e.vx) * k; e.vy += (AV[1] - e.vy) * k; } else { e.vx += (-e.sp * 1.6 - e.vx) * Math.min(1, edt * 2); }
      e.x += e.vx * edt; e.y += e.vy * edt + Math.sin(e.t * 9 + e.ph) * 14 * edt;
    }
    else if (type === 'snail') {
      e.x -= (SCROLL + e.sp) * edt; e.shoot -= edt;
      if (e.shoot <= 0 && e.x < VW - 12 && e.x > 40) {
        e.shoot = 2.3 * e.fm; e.pop = 0.18; const g = 300, vy = -150, dy = (pcy() - e.y) / Z,      // solved in original-scale numbers, eshot() scales
        disc = vy * vy + 2 * g * dy, tt = disc > 0 ? (-vy + Math.sqrt(disc)) / g : -vy / g;
        const vx = clamp((pcx() - cx) / Z / Math.max(0.3, tt), -170, 40), n = e.elite ? 3 : d >= 10 ? 2 : 1; for (let i = 0; i < n; i++) eshot('slime', cx - 2, e.y, vx - i * 32, vy - i * 14, g);
      }
    }
    else if (type === 'frog') {
      if (!e.air) { e.x -= SCROLL * edt; e.shoot -= edt; if (e.shoot <= 0 && e.x < VW - 6) { const g = 420 * Z, hgt = Math.max(24 * Z, e.gy - pcy() + 6); e.vy = -Math.sqrt(2 * g * hgt); e.vx = -(SCROLL + 46 * Z) * L.def.spdMul; e.air = true; } }
      else { e.vy += 420 * Z * edt; e.x += e.vx * edt; e.y += e.vy * edt; if (e.y >= e.gy) { e.y = e.gy; e.air = false; e.shoot = (0.7 + rand() * 0.5) * e.fm; e.pop = 0.18; if (e.elite) ring('pollen', cx, cy, 60, 8, 0.2); } }
    }
    else if (type === 'ufo') {
      e.y = e.by + Math.sin(e.t * 2) * 4;
      if (e.st === 0) { e.x -= e.sp * edt; if (e.x <= e.tx) e.st = 1; }
      else if (e.st === 1) { e.shoot -= edt; if (e.shoot <= 0) { ring('ering', cx, cy + 2, 68 * bs, d >= 12 ? 12 : 8, e.ph); e.pop = 0.18; e.ph += 0.39; e.n = (e.n || 0) + 1; if (e.n >= (e.elite ? 4 : d >= 16 ? 3 : d >= 9 ? 2 : 1)) { e.st = 2; e.shoot = 0.9; } else e.shoot = 0.7 * e.fm + 0.3; } }
      else { e.shoot -= edt; if (e.shoot <= 0) { e.x -= e.sp * 1.3 * edt; e.by -= 16 * Z * edt; } }
    }
    else if (type === 'firework') {
      if (e.st === 0) { e.shoot -= edt; if (e.shoot <= 0) { e.st = 1; e.x = VW + 6; e.spr.mesh.visible = true; if (e.spr2) { e.spr2.kill(); e.spr2 = null; } if (L.snd <= 0) { SND.sfx('laser'); L.snd = 0.08; } } }
      else { e.x -= e.sp * edt; if (Math.random() < edt * 40) part('spark', e.x + e.w, cy - 2 + (Math.random() - 0.5) * 4, 40, (Math.random() - 0.5) * 30, 0.3, 0); }
    }
    else if (type === 'dandy') { e.x -= e.sp * edt; e.y = e.by + Math.sin(e.t * 1.3) * 8; }
    else if (type === 'bat') {
      e.x -= e.sp * edt; e.y = topY() + 2 + Math.abs(Math.sin(e.life * 1.6 + 0.2 + e.ph)) * 84 * KB * Math.min(1, e.life * 1.5) - (1 - Math.min(1, e.life * 1.5)) * 30;
      e.shoot -= edt; if (e.shoot <= 0 && e.x < VW - 10 && e.x > p.x + 20) { e.shoot = 2.1 * e.fm; fan('ering', cx, cy, 86 * bs, e.elite ? 5 : d >= 16 ? 5 : d >= 12 ? 3 : 1, e.elite || d >= 16 ? 1 : 0.5); }
    }
    else if (type === 'storm') {
      if (e.st === 0) {
        if (e.life > 11) e.x -= 90 * Z * edt; else if (e.x > VW - 40) e.x -= e.sp * 1.5 * edt; else e.x += clamp(pcx() - cx, -1, 1) * e.sp * edt;
        e.y = e.by + Math.sin(e.t * 1.4) * 3; e.shoot -= edt;
        if (e.shoot <= 0 && e.x < VW - 30 && e.life <= 11) { e.st = 1; e.shoot = 0.75; e.pop = 0.18; if (L.snd <= 0) { SND.sfx('warn'); L.snd = 0.1; } }
      } else {
        e.shoot -= edt;
        if (e.shoot <= 0) {
          e.st = 0; e.shoot = (e.elite ? 1.5 : 2.6) * e.fm;
          const cols = e.elite ? [-22, 0, 22] : [0];
          for (const o of cols) L.haz.push({ x: cx - 4 + o, y: e.y + e.h - 2, w: 8, h: GROUND_Y - e.y - e.h + 2, life: 0.32, spr: Spr.get('bolt', 35) });
          SND.sfx('zap'); feel(0.3, 0.02, true);
        }
      }
    }
    else if (type === 'armor') {
      e.x -= e.sp * edt; e.y = e.by + Math.sin(e.t * 1.1) * 6; e.shoot -= edt;
      if (!e.open && e.shoot <= 0 && e.x < VW - 16) { e.open = true; e.st = 0; e.shoot = 0.95; e.pop = 0.18; }
      else if (e.open) { if (!e.st && e.shoot < 0.6) { e.st = 1; fan('ball', e.x, cy, 100 * bs, e.elite || d >= 18 ? 5 : 3, e.elite || d >= 18 ? 1.1 : 0.6); } if (e.shoot <= 0) { e.open = false; e.shoot = (e.elite ? 1.3 : 2.2) * e.fm; } }
    }
    if ((e.x < -50 || e.y < -70 || (e.x > VW + 80 && e.life > 2)) && type !== 'boss') return leave(e);
    if (!p.dead && e.x < VW && hit(p, e)) {
      if (L.skill && L.skill.id === 'sk_dash') return;
      const small = e.def.small && !e.elite;
      if (p.tInv > 0 && type !== 'boss') return flyKill(e);
      if (lv('thorns') && type !== 'boss') { if (small) return flyKill(e); if (!(e.orb > 0)) { e.orb = 0.4; hitEnemy(e, 5 * lv('thorns') * p.dmgMul * hpScale()); } }
      flyHurt(type); if (small && !e.gone) flyKill(e);
    }
  }

  // ---------------------------------------------------------------- main update
  function updFly(dt) {
    const p = P, frozen = L.freeze > 0, edt = frozen ? 0 : L.slow > 0 ? dt * 0.4 : dt, top = topY(), E = L.enemies;
    L.scroll += SCROLL * dt; L.ft += dt; L.slow -= dt; L.x2 -= dt; L.freeze -= dt; L.fury -= dt; L.rush -= dt; L.snd -= dt;
    while (L.wi < L.waves.length && L.waves[L.wi].t <= L.ft) spawnFly(L.waves[L.wi++]);
    if (L.comboT > 0) { L.comboT -= dt; if (L.comboT <= 0) { L.combo = 0; L.hudD = true; } }
    // ---- player
    if (p.dead) {
      p.dead -= dt; p.vy += 320 * Z * dt; p.y += p.vy * dt; p.x -= 24 * Z * dt;
      if (p.dead <= 0) { p.dead = 0.0001; return fail(); }
    } else {
      const dashing = L.skill && L.skill.id === 'sk_dash';
      const dx = (inp.right ? 1 : 0) - (inp.left ? 1 : 0), dy = (inp.down ? 1 : 0) - (inp.up ? 1 : 0), sp = (125 + lv('turbo') * 22) * p.spd * Z;
      const mini = p.tMini > 0, bw = p.small ? 10 : 14, bh = p.small ? 5 : 7; p.w = mini ? bw * 0.66 : bw; p.h = mini ? bh * 0.66 : bh;
      if (!dashing) p.x = clamp(p.x + dx * sp * dt, 4, VW - 34); p.y = clamp(p.y + dy * sp * 0.95 * dt, top, GROUND_Y - 11);
      p.inv -= dt; p.cool -= dt; p.mcool -= dt; p.dcool -= dt; p.tInv -= dt; p.tMini -= dt; p.tWing -= dt; p.tClone -= dt;
      p.hi = (p.hi + 2) & 127; p.hist[p.hi] = p.x - 2; p.hist[p.hi + 1] = p.y + 1;
      if (dt > 0) p.tilt += (clamp((p.y - p.ly) / dt / (120 * Z), -1, 1) - p.tilt) * Math.min(1, dt * 10); p.ly = p.y;
      L.exh -= dt; if (L.exh <= 0) { L.exh = fxLow() ? 0.12 : 0.06; const q = part('puff', p.x - 14, pcy() - 3 + Math.random() * 3, -50 - Math.random() * 30, (Math.random() - 0.5) * 16, 0.4, 0); q.shrink = 0.8; q.spr.sc = 0.8; q.spr.mesh.renderOrder = 28; }
      if (!p.shield && lv('reshield')) { p.shT -= dt; if (p.shT <= 0) { p.shield = true; SND.sfx('shield'); burst('spark', pcx(), pcy(), 6, 60, 0.4); } }
      const firing = L.endT <= 0 && !dashing, rm = p.rateMul * (1 - 0.13 * lv('rate')) * (L.fury > 0 ? 0.5 : 1) * (p.wl > 3 ? Math.pow(0.94, p.wl - 3) : 1);
      if (p.cool <= 0 && firing) {
        const mx = p.x + p.w + 4, my = pcy() - 2.5;
        p.cool = fireFrom(mx, my, true) * rm;
        if (lv('rear')) { shot({ x: p.x - 10, y: my, vx: -240, minor: true }); if (lv('rear') > 1) { shot({ x: p.x - 8, y: my - 3, vx: -200, vy: -90, minor: true }); shot({ x: p.x - 8, y: my + 3, vx: -200, vy: 90, minor: true }); } }
        if (p.tClone > 0 && p.weapon !== 'beam') fireFrom(mx, cloneY() + p.h / 2 - 2.5, true);
        const nb = lv('opt') + (p.tWing > 0 ? 2 : 0);
        for (let k = 0; k < nb; k++) { buddyPos(k, BP); fireFrom(BP.x + 10, BP.y, false); }
        if (p.weapon !== 'fire' && p.weapon !== 'beam' && L.snd <= 0) { SND.sfx('shoot'); L.snd = 0.09; }
      }
      const mis = lv('mis');
      if (mis > 0 && p.mcool <= 0 && firing) { p.mcool = [0.95, 0.6, 0.42][mis - 1] * p.rateMul; shot({ f: 'rocket', x: p.x + 4, y: p.y + 7, w: 9, h: 6, vx: 120, vy: 70, kind: 'homing', dmg: 2 }); if (mis > 1) shot({ f: 'rocket', x: p.x + 4, y: p.y - 6, w: 9, h: 6, vx: 120, vy: -70, kind: 'homing', dmg: 2 }); }
      const dr = lv('drone');
      if (dr > 0 && p.dcool <= 0 && firing) { p.dcool = dr > 1 ? 0.5 : 0.85; const qx = p.x - 12, qy = p.y - 15; shot({ x: qx, y: qy, vy: -240, dmg: 1.5, minor: true }); shot({ x: qx, y: qy + 4, vy: 240, dmg: 1.5, minor: true }); shot({ x: qx - 4, y: qy + 2, vx: -240, dmg: 1.5, minor: true }); if (dr > 1) { shot({ x: qx, y: qy, vx: 170, vy: -170, dmg: 1.5, minor: true }); shot({ x: qx, y: qy + 4, vx: 170, vy: 170, dmg: 1.5, minor: true }); } }
      const orb = lv('orbit');
      if (orb) {
        p.orbA += dt * 5.2; const n = orb + 1, od = 2 * p.dmgMul * (1 + 0.25 * lv('power'));
        for (let k = 0; k < n; k++) {
          const a = p.orbA + k * 6.283 / n, ox = pcx() + Math.cos(a) * 22 - 4, oy = pcy() + Math.sin(a) * 17 - 4;
          for (let i = 0; i < E.length; i++) { const e = E[i]; if (!e.gone && !(e.orb > 0) && e.x < ox + 8 && e.x + e.w > ox && e.y < oy + 8 && e.y + e.h > oy) { e.orb = 0.28 / Z; hitEnemy(e, od, null, true); } }
          const B = L.shots; for (let i = B.length - 1; i >= 0; i--) { const s = B[i]; if (s.x < ox + 8 && s.x + s.w > ox && s.y < oy + 8 && s.y + s.h > oy) { s.spr.kill(); B[i] = B[B.length - 1]; B.pop(); } }
        }
      }
      const au = lv('aura');
      if (au) { p.auraT -= dt; if (p.auraT <= 0) { p.auraT = 0.35; const rad = 18 + au * 6, ad = (0.6 + 0.4 * au) * p.dmgMul * (1 + 0.25 * lv('power')); for (let i = 0; i < E.length; i++) { const e = E[i]; if (e.gone) continue; const ddx = clamp(pcx(), e.x, e.x + e.w) - pcx(), ddy = clamp(pcy(), e.y, e.y + e.h) - pcy(); if (ddx * ddx + ddy * ddy < rad * rad) hitEnemy(e, ad); } } }
      updBeam(dt);
      if (L.skill) updSkill(dt);
    }
    // ---- player shots
    const N = L.nuts; let nj = 0;
    for (let i = 0; i < N.length; i++) {
      const n = N[i]; n.t += dt;
      if (n.kind === 'wave') { n.x += n.vx * dt; n.y = n.by + Math.sin(n.t * 11 + n.ph) * 16 * Z; }
      else if (n.kind === 'homing') {
        let best = null, bd = 1e9; for (let q = 0; q < E.length; q++) { const e = E[q]; if (e.gone || e.x > VW) continue; const d2 = Math.abs(e.x - n.x) + Math.abs(e.y - n.y); if (d2 < bd) { bd = d2; best = e; } }
        if (best) { const tx = best.x + best.w / 2 - n.x, ty = best.y + best.h / 2 - n.y, l = Math.hypot(tx, ty) || 1; n.vx += (tx / l * 240 * Z - n.vx) * Math.min(1, dt * 5); n.vy += (ty / l * 240 * Z - n.vy) * Math.min(1, dt * 5); } else { n.vx += (240 * Z - n.vx) * dt * 3; n.vy *= 1 - dt * 3; }
        n.x += n.vx * dt; n.y += n.vy * dt;
      } else if (n.kind === 'boom') {
        if (n.t > 0.7) { if (!n.back) { n.back = true; n.hits.length = 0; } const tx = pcx() - n.x, ty = pcy() - n.y, l = Math.hypot(tx, ty) || 1; n.vx = tx / l * 310 * Z; n.vy = ty / l * 310 * Z; if (l < 12) n.gone = true; }
        n.x += n.vx * dt; n.y += n.vy * dt;
      } else { if (n.kind === 'cherry') n.vy += 420 * Z * dt; n.x += n.vx * dt; n.y += n.vy * dt; }
      if (n.rehit) { n.rt -= dt; if (n.rt <= 0) { n.rt = n.rehit; n.hits.length = 0; } }
      if (n.bn > 0) {
        if (n.x + n.w > VW && n.vx > 0) { n.vx = -n.vx; n.bn--; if (!n.vy) n.vy = (rand() - 0.5) * 120 * Z; }
        else if (n.y < top - 4 && n.vy < 0) { n.vy = -n.vy; n.bn--; } else if (n.y + n.h > GROUND_Y && n.vy > 0) { n.vy = -n.vy; n.bn--; }
      }
      let gone = n.gone || n.x > VW + (n.kind === 'sstar' ? 200 : 12) || n.x < -18 || n.y < -30 || n.y > VH + 8 || (n.life && n.t > n.life) || n.t > 5;
      const boom = n.kind === 'cherry' && n.y + n.h > GROUND_Y;
      if (!gone) for (let q = 0; q < E.length; q++) {
        const e = E[q]; if (e.gone || e.x > VW - 2 || !hitE(n, e)) continue;
        const piercing = n.pierce || n.pl > 0;
        if (n.hits && n.hits.indexOf(e) >= 0) continue;
        if (e.type === 'armor' && !e.open && !piercing && n.vx > 0 && n.x + n.w / 2 < e.x + e.w * 0.6 && n.kind !== 'cherry') {      // frontal shield
          gone = true; part('spark', n.x + 2, n.y, -40, -30, 0.2, 200); if (L.snd <= 0) { SND.sfx('deny'); L.snd = 0.1; } e.kb = 1; break;
        }
        if (n.kind === 'cherry') { gone = true; break; }
        if (n.ice) e.slowT = 2.2;
        if (n.kind === 'zap') chain(e, Math.min(3, P.wl) + 1, n.dmg, n);
        if (n.pierce) { n.hits.push(e); hitEnemy(e, n.bp && e.type === 'boss' ? e.max * n.bp / 100 : n.dmg, n, !n.raw); continue; }
        if (L.snd <= 0) { SND.sfx('hit'); L.snd = 0.04; }
        hitEnemy(e, n.dmg, n, !n.raw);
        if (n.pl > 0) { n.pl--; n.hits.push(e); continue; }
        gone = true; part('shard', n.x + 3, n.y + 2, 30, -30, 0.25, 200); break;
      }
      if (n.kind === 'cherry' && (gone || boom) && n.x < VW + 6) {
        gone = true; burst('puff', n.x, n.y, 6, 80, 0.4); boomFx(n.x + 3, n.y + 3, 1.2); if (L.snd <= 0) { SND.sfx('stomp'); L.snd = 0.06; }
        for (let q = 0; q < E.length; q++) { const e = E[q]; if (!e.gone && Math.hypot(e.x + e.w / 2 - n.x, e.y + e.h / 2 - n.y) < 28 * Z + e.w / 2) hitEnemy(e, n.dmg, n, true); }
      }
      if (n.sweep && !gone) { const B = L.shots; for (let q = B.length - 1; q >= 0; q--) { const s = B[q]; if (s.x < n.x + n.w + 2 && s.x + s.w > n.x - 2 && s.y < n.y + n.h + 2 && s.y + s.h > n.y - 2) { part('puff', s.x - 3, s.y - 3, 0, -12, 0.2); s.spr.kill(); B[q] = B[B.length - 1]; B.pop(); } } }
      if (gone) n.spr.kill(); else N[nj++] = n;
    }
    N.length = nj;
    // ---- enemies
    let ej = 0;
    for (let i = 0; i < E.length; i++) { const e = E[i]; if (!e.gone) updEnemy(e, dt, edt); if (!e.gone) E[ej++] = e; }
    E.length = ej;
    // ---- enemy bullets (frozen bullets shatter harmlessly when touched)
    const B = L.shots; let bj = 0;
    for (let i = 0; i < B.length; i++) {
      const s = B[i]; s.vy += s.g * edt; s.x += s.vx * edt; s.y += s.vy * edt;
      let gone = s.x < -10 || s.y < -30 || s.y > GROUND_Y + 2 || s.x > VW + 30;
      if (!gone && !p.dead && hit(p, s)) { gone = true; if (frozen) part('puff', s.x - 3, s.y - 3, 0, -12, 0.22); else flyHurt(s.spr.frame); }
      if (B.length === 0) { bj = 0; break; }             // a revive blast cleared every bullet mid-loop
      if (gone) s.spr.kill(); else B[bj++] = s;
    }
    B.length = bj;
    const H = L.haz; for (let i = H.length - 1; i >= 0; i--) { const h = H[i]; h.life -= dt; if (!p.dead && h.life > 0.06 && hit(p, h)) flyHurt('bolt'); if (h.life <= 0) { h.spr.kill(); H.splice(i, 1); } }
    // ---- items
    const mag = (p.magBase + (lv('magnet') ? 34 + 22 * lv('magnet') : 0)) * Z, grab = { x: p.x - 5 * Z, y: p.y - 7 * Z, w: p.w + 10 * Z, h: p.h + 14 * Z }, IT = L.items; let ij = 0;      // pick-up reach keeps its on-screen size
    for (let i = 0; i < IT.length; i++) {
      const it = IT[i]; it.age += dt; let gone = false;
      if (it.home) {
        it.vx *= 1 - Math.min(1, dt * 4); it.vy *= 1 - Math.min(1, dt * 4); it.x += (it.vx - SCROLL * 0.3) * dt; it.y += it.vy * dt;
        if (it.age > 0.3 && !p.dead) { const tx = pcx() - it.x - it.w / 2, ty = pcy() - it.y - it.h / 2, l = Math.hypot(tx, ty) || 1, v = Math.min(420, 90 + it.age * 320) * Z; it.x += tx / l * v * dt; it.y += ty / l * v * dt; }
      } else {
        it.x += it.vx * dt;
        if (!p.dead) { const tx = pcx() - it.x - it.w / 2, ty = pcy() - it.y - it.h / 2, l = Math.hypot(tx, ty); if (l < mag && l > 1) { it.x += tx / l * 190 * Z * dt; it.y += ty / l * 190 * Z * dt; } }
        if (it.y > GROUND_Y - it.h - 2) it.y = GROUND_Y - it.h - 2;
      }
      if (it.x < -16 || it.age > 14) gone = true;
      else if (!p.dead && hit(grab, it)) {
        gone = true;
        if (it.type === 'acorn') { gainAcorns(1); if (L.snd <= 0) { SND.sfx('acorn', Math.min(8, L.combo >> 2)); L.snd = 0.04; } part('spark', it.x + 3, it.y + 3, 0, -30, 0.25, 0); }
        else if (it.type === 'xp') { addXp(it.v); if (L.snd <= 0) { SND.sfx('xp'); L.snd = 0.05; } }
        else if (it.type === 'gold') { L.gold[it.gi] = true; SND.sfx('gold'); burst('spark', it.x + 4, it.y + 4, 10, 80, 0.6); feel(0.2, 0.03, true); L.hudD = true; }
        else if (it.type === 'heart') { if (p.hp >= p.maxhp) gone = false; else { p.hp++; SND.sfx('heart'); burst('spark', it.x + 2, it.y + 2, 5, 50, 0.4); L.hudD = true; } }
        else { burst('spark', it.x + 4, it.y + 4, 8, 70, 0.5); pickup(it.type); }
      }
      if (gone) it.spr.kill(); else IT[ij++] = it;
    }
    IT.length = ij;
    for (const c of L.clouds) { c.x -= c.v * dt; if (c.x < -50) { c.x = VW + 10 + Math.random() * 40; c.y = 26 + Math.random() * 80 * KB; } }
    if (L.final > 0 && L.endT <= 0 && !p.dead) { L.final += dt; if (E.length === 0 || L.final > 14) { L.endT = 2; for (let i = 0; i < E.length; i++) leave(E[i]); clearShots(); SND.sfx('unlock'); } }
    if (L.endT > 0) { L.endT -= dt; p.inv = 1; if (L.endT <= 0) finish(); }
  }

  // ---------------------------------------------------------------- sprite sync
  const BUDDY_FR = ['buddy0', 'buddy1'], DRONE_FR = ['drone0', 'drone1'];
  const frn = def => def.frn || (def.frn = [def.f + '0', def.f + '1']);
  function syncFly(dt, time) {
    const p = P, c0 = Math.round(L.scroll * S) / S, off = c0 % 512, mini = p.tMini > 0, sc = mini ? 0.66 : 1, cx = pcx(), cy = pcy(), alive = !p.dead;
    for (let k = 0; k < 3; k++) L.chunks[k].position.set(c0 - off + 256 + k * 512, -VH / 2, 0);
    const prop = Math.floor(time * 22) % 2;
    const beat = time % 2.1;
    const pose = p.frn.length > 2 && !fxLow() ? (L.skill ? 2 : beat > 1.48 && beat < 1.63 ? 1 : 0) : 0;
    p.spr.set(p.frn[pose * 2 + prop]); p.spr.sc = sc;
    const blink = (p.inv > 0 && Math.floor(p.inv * 16) % 2 === 0) || (p.tInv > 0 && Math.floor(time * 20) % 3 === 0);
    p.spr.mesh.visible = !alive || !!L.skill ? true : !(blink && state === 'play' && L.endT <= 0);
    popOf(p, dt, 0.25);
    p.spr.mid(c0 + cx + sc, cy - 6 * sc);                 // the plane body sits 6 units below the frame centre
    p.spr.mesh.rotation.z = !alive ? -0.5 : -p.tilt * 0.16;
    p.bub.mesh.visible = p.shield && alive; if (p.shield) p.bub.mid(c0 + cx, cy - 1);
    const nb = !alive ? 0 : lv('opt') + (p.tWing > 0 ? 2 : 0);
    for (let k = 0; k < 5; k++) { const b = p.buds[k]; b.mesh.visible = k < nb; if (k < nb) { buddyPos(k, BP); b.set(BUDDY_FR[Math.floor(time * 16 + k) % 2]); b.pos(c0 + BP.x - 2, BP.y - 3 + Math.sin(time * 5 + k) * 1.5); } }
    const no = alive ? (lv('orbit') ? lv('orbit') + 1 : 0) : 0;
    for (let k = 0; k < 4; k++) { const o = p.orbs[k]; o.mesh.visible = k < no; if (k < no) { const a = p.orbA + k * 6.283 / no; o.sc = 1.3; o.mid(c0 + cx + Math.cos(a) * 22, cy + Math.sin(a) * 17); } }
    p.drone.mesh.visible = alive && lv('drone') > 0; if (p.drone.mesh.visible) { p.drone.set(DRONE_FR[Math.floor(time * 12) % 2]); p.drone.mid(c0 + p.x - 10, p.y - 12 + Math.sin(time * 4) * 2); }
    p.ghost.mesh.visible = alive && p.tClone > 0 && !(p.tClone < 1.5 && Math.floor(time * 12) % 2); if (p.ghost.mesh.visible) { p.ghost.sc = sc; p.ghost.mid(c0 + cx + sc, cloneY() + p.h / 2 - 6 * sc); }
    p.aura.mesh.visible = alive && lv('aura') > 0; if (p.aura.mesh.visible) { const rad = 18 + lv('aura') * 6; p.aura.sc = rad / 21 * (1 + Math.sin(time * 8) * 0.04); p.aura.mid(c0 + cx, cy); p.aura.mesh.rotation.z = time * 1.5; }
    for (let b = 0; b < 2; b++) { const bm = p.beams[b], on = alive && bm.len > 0; bm.b.mesh.visible = bm.h.mesh.visible = on; if (on) { const fw = bm.b.w / S, fh = bm.b.h / S; bm.b.sx = bm.len / fw; bm.b.sy = (bm.hh * 2 + Math.sin(time * 40) * 1) / fh; bm.b.mid(c0 + bm.x + bm.len / 2, bm.y); bm.h.mid(c0 + bm.x + bm.len, bm.y); bm.h.mesh.rotation.z = time * 9; } }
    // signature skill visuals
    const sk = L.skill; p.fxA.mesh.visible = p.fxB.mesh.visible = false;
    if (sk && alive) {
      if (sk.id === 'sk_bubble') { p.fxA.set('fx_bigbubble'); p.fxA.mesh.visible = !(sk.t > sk.wind + sk.dur - 0.8 && Math.floor(time * 14) % 2); p.fxA.sc = Math.max(0.05, (sk.rx || 1) * 2 / (p.fxA.w / S)) * (1 + Math.sin(time * 7) * 0.03); p.fxA.sx = 1; p.fxA.sy = (sk.ry || 1) * 2 / (p.fxA.h / S * p.fxA.sc); p.fxA.mid(c0 + cx, cy); p.fxA.mesh.rotation.z = 0; }
      else if (sk.id === 'sk_dash' && sk.t > sk.wind) { p.fxA.set('fx_dash'); p.fxA.mesh.visible = true; p.fxA.sc = 1; p.fxA.sx = 1; p.fxA.sy = 1; p.fxA.flip = sk.ph === 1; p.fxA.mid(c0 + cx + (sk.ph ? 30 : -30), cy); p.spr.flip = sk.ph === 1; p.fxA.mesh.rotation.z = 0; }
      else if (sk.id === 'sk_rainbow') { p.fxA.set('fx_megabeam'); p.fxB.set('fx_megahead'); p.fxA.mesh.visible = p.fxB.mesh.visible = true; p.fxA.flip = false; const len = VW + 10 - sk.x0, fw = p.fxA.w / S, fh = p.fxA.h / S, hh = Math.max(1, sk.hh) * (1 + Math.sin(time * 50) * 0.06); p.fxA.sc = 1; p.fxA.sx = len / fw; p.fxA.sy = hh * 2.3 / fh; p.fxA.mid(c0 + sk.x0 + len / 2, cy); p.fxA.mesh.rotation.z = 0; p.fxB.sc = hh * 2.6 / (p.fxB.h / S); p.fxB.mid(c0 + sk.x0 + 4, cy); }
    }
    const E = L.enemies, froz = L.freeze > 0;
    for (let i = 0; i < E.length; i++) {
      const e = E[i]; if (e.gone || !e.spr) continue;
      const type = e.type, def = e.def, s = e.spr;
      popOf(e, dt, type === 'boss' ? 0.06 : 0.3); e.kb *= Math.pow(0.0005, dt); const ex = e.x + e.kb, ecx = ex + e.w / 2, ecy = e.y + e.h / 2;
      if (type === 'boss') { s.set(frn(def)[Math.floor(time * 9) % 2]); s.pos(c0 + ex + e.w / 2 - def.cx / 2, e.y + e.h / 2 - def.cy / 2); s.mesh.visible = !(e.flash > 0 && Math.floor(time * 40) % 2 === 0); continue; }
      let fr = 0;
      if (type === 'turret') fr = e.shoot < 0.3 ? 1 : 0; else if (type === 'frog') fr = e.air ? 1 : 0; else if (type === 'armor') fr = e.open ? 1 : 0;
      else if (type === 'storm') fr = e.st === 1 ? 1 : Math.floor(e.t * 3) % 2; else if (type === 'snail') fr = e.shoot < 0.3 ? 1 : Math.floor(e.t * 2) % 2;
      else fr = froz ? 0 : Math.floor(e.t * (type === 'wasp' || type === 'moth' || type === 'mosq' ? 14 : type === 'bat' ? 8 : 4)) % 2;
      if (def.frames !== 1) s.set(frn(def)[fr]);
      if (def.ox !== undefined) s.pos(c0 + ex + def.ox * e.sc, e.y + def.oy * e.sc);
      else if (def.cx !== undefined) s.pos(c0 + ecx - def.cx / S * e.sc, ecy - (fr && def.cy1 !== undefined ? def.cy1 : def.cy) / S * e.sc);   // body centre on the hit box centre
      else s.mid(c0 + ecx, ecy);
      if (type === 'firework') { s.mesh.visible = e.st === 1; if (e.spr2) { e.spr2.sc = fxLow() ? 1.4 : 1.2 + 0.55 * (1 - clamp(e.shoot / 0.9, 0, 1)); e.spr2.mid(c0 + VW - 15, ecy); e.spr2.mesh.visible = true; } }
      else s.mesh.visible = !(e.flash > 0 && Math.floor(time * 40) % 2 === 0);
      if (type === 'spider' && e.spr2) { const t0 = L.def.ceil ? T : 0, len = Math.max(1, e.y + 1 - t0); e.spr2.sy = len / (e.spr2.h / S); e.spr2.mid(c0 + ex + 6, t0 + len / 2); }      // the thread always reaches up to the ceiling / top edge
      if (type === 'storm' && e.spr2) { e.spr2.mesh.visible = e.st === 1; e.spr2.sc = e.elite ? 2.6 : 1.3; e.spr2.mid(c0 + ecx, GROUND_Y - (e.elite ? 14 : 10)); }      // elite: three bolts, so a much bigger warning
      if (e.slowT > 0 || froz) s.mesh.rotation.z = Math.sin(time * 30 + i) * 0.04; else if (s.mesh.rotation.z) s.mesh.rotation.z = 0;
    }
    for (const n of L.nuts) {
      n.spr.mid(c0 + n.x + n.w / 2, n.y + n.h / 2);
      const k = n.kind;
      if (k === 'boom' || k === 'saw' || k === 'bignut' || k === 'clover') n.spr.mesh.rotation.z = -n.t * (k === 'clover' ? 5 : 18);
      else if (k === 'sstar') n.spr.mesh.rotation.z = -Math.atan2(n.vy, n.vx);
      else if (k === 'conf') n.spr.mesh.rotation.z = n.t * 20 + n.x;
      else if (k === 'zap' || k === 'ice') { if (n.vy || n.vx < 0) n.spr.mesh.rotation.z = -Math.atan2(n.vy, n.vx); }
    }
    for (const s of L.shots) s.spr.mid(c0 + s.x + s.w / 2, s.y + s.h / 2);
    for (const h of L.haz) { h.spr.sx = 1 + Math.sin(time * 60) * 0.25; h.spr.sy = h.h / (h.spr.h / S); h.spr.flip = Math.floor(time * 30) % 2 === 0; h.spr.mid(c0 + h.x + h.w / 2, h.y + h.h / 2); }
    for (const it of L.items) { const cap = !ITEM_DIM[it.type], q = cap ? 1 + Math.sin(time * 6 + it.ph) * 0.08 : it.home && it.type === 'acorn' ? 0.8 : 1; it.spr.sc = q; popOf(it, dt, 0.35); it.spr.mid(c0 + it.x + it.w / 2, it.y + it.h / 2 + (it.home ? 0 : Math.sin(time * 3.2 + it.ph) * 1.6)); }
    for (const c of L.clouds) c.spr.pos(c0 + c.x, c.y);
    const Q = L.parts; let qj = 0;
    for (let i = 0; i < Q.length; i++) {
      const q = Q[i]; q.life -= dt;
      if (q.life <= 0) { q.spr.kill(); continue; }
      if (q.fr) { const k = 1 - q.life / q.max; q.spr.mesh.visible = k >= 0; if (k >= 0) q.spr.set(q.fr[Math.min(q.fr.length - 1, Math.floor(k * q.fr.length))]); }
      if (q.shrink) q.spr.sc = q.shrink * q.life / q.max + 0.15;
      q.vy += q.g * dt; q.x += q.vx * dt; q.y += q.vy * dt; q.spr.pos(c0 + q.x, q.y); Q[qj++] = q;
    }
    Q.length = qj;
  }

  function updCamera(dt) {
    view.x = L.scroll; view.y = 0;
    const cx = Math.round(view.x * S) / S;
    let shx = 0, shy = 0; if (L.trauma > 0) { const k = L.trauma * L.trauma, nt = clock * 30; shx = Math.round(6 * k * Math.sin(nt * 1.7) * S) / S; shy = Math.round(4 * k * Math.sin(nt * 2.3 + 1.3) * S) / S; L.trauma = Math.max(0, L.trauma - 1.2 * dt); }
    cam.position.x = cx + shx; cam.position.y = shy;
    sky.position.set(cx + VW / 2, -(VH / 2), 0);
    const lay = (m, fx) => {
      m.scale.set(VW, 256, 1);
      m.material.map.repeat.x = VW / 256; m.material.map.offset.x = (cx * fx % 256) / 256;
      m.position.set(cx + VW / 2, -(VH - 128), 0);
    };
    lay(far, 0.12); lay(near, 0.34);
  }

  // ---------------------------------------------------------------- HUD
  const ICONC = {};
  function icon(name) { return ICONC[name] || (ICONC[name] = A.icon(hasFrame(name) ? name : 'nut', 1)); }
  let hudKey = '';
  function hud() {
    if (!L || !P) return; L.hudD = false;
    const p = P, key = p.hp + '/' + p.maxhp + '|' + L.gold.join() + '|' + p.weapon + p.wl + '|' + p.charges + '/' + p.cap;
    if (key !== hudKey) {
      hudKey = key; let h = '';
      if (p.maxhp <= 6) for (let i = 0; i < p.maxhp; i++) h += '<img src="' + icon(i < p.hp ? 'heart' : 'heart_e') + '" alt="">';
      else h = '<img src="' + icon('heart') + '" alt=""><b>' + p.hp + '/' + p.maxhp + '</b>';
      $('hearts').innerHTML = h;
      let g = ''; for (let i = 0; i < 3; i++) g += '<img src="' + icon(L.gold[i] ? 'gold' : 'gold_e') + '" alt="">';
      $('golds').innerHTML = g;
      $('wpn').innerHTML = '<img src="' + icon('cap_' + p.weapon) + '" alt=""><b>' + p.wl + '</b>';
      const sk = C.PLANES[p.pk].skill;
      $('acornIcon').src = icon('acorn'); $('skIcon').src = icon(sk.icon); $('skN').textContent = p.charges + '/' + p.cap; $('bbIcon').src = icon(sk.icon);
      $('skill').classList.toggle('rdy', p.charges > 0); $('bb').classList.toggle('rdy', p.charges > 0);
    }
    $('acorns').textContent = L.acorns;
    $('xpfill').style.width = Math.min(100, L.xp / L.need * 100) + '%'; $('xplvl').textContent = 'Lv ' + L.lvl;
    $('skfill').style.width = (p.charges >= p.cap ? 100 : Math.min(100, p.meter / p.meterNeed * 100)) + '%';
    const c = $('combo'); c.textContent = 'x' + L.combo; c.classList.toggle('on', L.combo >= 3); c.classList.toggle('hot', L.combo >= 25);
  }
  let toastT = 0;
  function toast(text, dur) { const t = $('toast'); t.textContent = text; t.classList.add('on'); toastT = dur || 2; }
  const flightProgress = $('flightProgress'), flightStatus = $('flightStatus');
  function flightReadout(won) {
    const pct = Math.min(100, Math.floor(L.ft / L.flightGoal * 100));
    if (won || L.endT > 0) return { progress: 100, phase: 'finish' };
    if (L.boss && !L.boss.gone) return { progress: pct, phase: 'boss' };
    return { progress: pct, phase: pct === 100 ? 'finale' : 'route' };
  }
  function drawFlightProgress() {
    if (!flightProgress || !flightStatus || !L || state === 'menu') return;
    const { progress, phase } = flightReadout(state === 'done');
    const label = phase === 'finish' ? 'Ziellinie' : phase === 'boss' ? 'Bosskampf'
      : phase === 'finale' ? 'Finale' : 'Strecke · ' + progress + ' %';
    if (label === L.flightLabel) return;
    L.flightLabel = label;
    flightProgress.value = progress;
    flightStatus.textContent = label;
  }
  const SCREENS = ['title', 'pause', 'lvlup', 'done', 'fail'];
  function show(id) {
    if (id !== null) resetInput();
    SCREENS.forEach(k => $(k).classList.toggle('on', k === id));
    $('hud').classList.toggle('on', id !== 'title'); $('touch').classList.toggle('on', id === null);
    document.body.classList.toggle('playing', id === null);
  }

  // ---------------------------------------------------------------- level-up cards
  function cardWeight(id) {
    const d = PU[id], p = P, w = d.weight; if (!w) return 0;
    if (d.cat === 'w') { if (id === p.weapon) return p.wl >= d.max ? 0 : 26; return p.wl >= d.max ? 0.5 : 1.2; }
    if (d.cat === 'p') { if (id === 'shield') return p.shield ? 0 : w; if (lv(id) >= d.max) return 0; return lv(id) > 0 ? w * 1.4 : w; }
    if (id === 'bomb') return p.charges >= p.cap ? 0 : w;
    if (id === 'maxhp') return p.maxhp >= 9 ? 0 : w;
    if (id === 'picnic') return p.hp <= p.maxhp - 2 ? w * (p.hp <= 1 ? 2 : 1) : 0;
    return w;
  }
  function drawCards() {
    const n = 3 + (lv('luck') > 0 ? 1 : 0), ids = [], ws = [], out = [];
    for (const id in PU) { const w = cardWeight(id); if (w > 0) { ids.push(id); ws.push(w); } }
    // In the first lesson always offer the simple choice alongside new discoveries.
    if (L.i === 0 && L.picks.length === 0 && !save.stages[0]?.done) {
      const k = ids.indexOf(P.weapon);
      if (k >= 0) { out.push(ids.splice(k, 1)[0]); ws.splice(k, 1); }
    }
    let otherW = false;
    while (out.length < n && ids.length) {
      let tot = 0; for (let i = 0; i < ws.length; i++) tot += ws[i];
      let x = rand() * tot, k = 0; for (; k < ws.length - 1; k++) { x -= ws[k]; if (x <= 0) break; }
      const id = ids[k]; ids.splice(k, 1); ws.splice(k, 1);
      if (PU[id].cat === 'w' && id !== P.weapon) { if (otherW) continue; otherW = true; }
      out.push(id);
    }
    if (!out.length) out.push('rain');
    return out;
  }
  function cardLevel(id) {
    const d = PU[id], p = P;
    if (d.cat === 'w') { const nl = (p.weapon === id || p.weapon !== 'nut' || p.wl > 1) ? Math.min(d.max, p.wl + 1) : p.wl; return id === p.weapon ? 'Stufe ' + p.wl + ' → ' + nl : 'Waffenwechsel · Stufe ' + nl; }
    if (d.cat === 'p') return d.max <= 1 ? 'Neu' : lv(id) ? 'Stufe ' + lv(id) + ' → ' + (lv(id) + 1) : 'Neu · Stufe 1';
    return 'Sofort';
  }
  const CATNAME = { w: 'Waffe', p: 'Talent', i: 'Bonus' };
  function renderCards() {
    const box = $('pcards'); box.innerHTML = '';
    $('lvTitle').textContent = 'Stufe ' + (L.lvl - L.pending + 1) + ' erreicht!';
    L.offer.forEach((id, k) => {
      const d = PU[id], b = document.createElement('button');
      b.className = 'pcard c' + d.cat; b.type = 'button';
      b.innerHTML = '<img src="' + icon('cap_' + id) + '" alt=""><span class="pt"><b>' + d.name + '</b><span class="ds">' + d.desc + '</span><i>' + CATNAME[d.cat] + ' · ' + cardLevel(id) + '</i></span><kbd>' + (k + 1) + '</kbd>';
      b.addEventListener('click', () => choose(k));
      box.appendChild(b);
    });
    const rb = $('btnReroll'); rb.textContent = 'Neu mischen (' + L.rerolls + ')'; rb.disabled = L.rerolls <= 0; rb.style.display = L.rerolls > 0 || up('luck') > 0 ? '' : 'none';
  }
  function openCards() {
    if (state !== 'play') return;
    state = 'cards';
    L.offer = drawCards(); renderCards(); show('lvlup'); SND.sfx('levelup'); flashFx('quick'); P.pop = 0.18; hud();
  }
  function choose(k) {
    if (state !== 'cards' || !L.offer || !L.offer[k]) return false;
    const id = L.offer[k]; L.picks.push(id); stat('cards'); L.pending = Math.max(0, L.pending - 1); SND.sfx('card');
    pickup(id);
    if (L.pending > 0) { L.offer = drawCards(); renderCards(); }
    else { L.offer = null; state = 'play'; show(null); P.inv = Math.max(P.inv, 0.7); burst('spark', pcx(), pcy(), 10, 110, 0.5); last = 0; }
    hud(); return true;
  }
  function reroll() { if (state !== 'cards' || L.rerolls <= 0) { SND.sfx('deny'); return false; } L.rerolls--; SND.sfx('ui'); L.offer = drawCards(); renderCards(); return true; }

  // ---------------------------------------------------------------- meta: missions, shop, unlock progress
  function missionValue(m) { return m.stat === 'stars' ? totalStars() : m.stat === 'clears' ? clears() : (save.stats[m.stat] || 0); }
  function missions() { return C.MISSIONS.map(m => { const v = missionValue(m); return { id: m.id, name: m.name, desc: m.desc, goal: m.goal, reward: m.reward, value: Math.min(v, m.goal), done: v >= m.goal, claimed: !!save.missions[m.id] }; }); }
  function claim(id) {
    const m = C.MISSIONS.find(q => q.id === id);
    if (!m || save.missions[id] || missionValue(m) < m.goal) { SND.sfx('deny'); return false; }
    save.missions[id] = true; save.acorns += m.reward; SND.sfx('mission'); persist(); return true;
  }
  function buy(kind, id) {
    if (kind === 'upgrade') {
      const u = C.UPGRADES.find(q => q.id === id), l = u ? up(id) : 0;
      if (!u || l >= u.max || save.acorns < u.cost[l]) { SND.sfx('deny'); return false; }
      save.acorns -= u.cost[l]; save.upgrades[id] = l + 1; SND.sfx('buy'); persist(); return true;
    }
    if (kind === 'pilot') {
      const pl = C.PILOTS[id];
      if (!pl || save.pilots[id] || save.acorns < pl.cost) { SND.sfx('deny'); return false; }
      save.acorns -= pl.cost; save.pilots[id] = true; SND.sfx('unlock'); persist(); return true;
    }
    return false;
  }
  function select(kind, idx) {
    idx = idx | 0;
    if (kind === 'pilot') { if (!save.pilots[idx]) { SND.sfx('deny'); return false; } save.pilot = idx; }
    else if (kind === 'plane') { if (!planeOpen(idx)) { SND.sfx('deny'); return false; } save.plane = idx; }
    else return false;
    SND.sfx('ui'); persist(); if (state === 'menu') menuScene(); return true;
  }
  // what the player is working toward: the cheapest thing still to buy, the next pilot and the next plane
  function nextGoals() {
    let best = null;
    C.UPGRADES.forEach(u => { const l = up(u.id); if (l < u.max && (!best || u.cost[l] < best.cost)) best = { kind: 'upgrade', id: u.id, name: u.name + ' Stufe ' + (l + 1), cost: u.cost[l] }; });
    C.PILOTS.forEach(pl => { if (!save.pilots[pl.id] && (!best || pl.cost < best.cost)) best = { kind: 'pilot', id: pl.id, name: 'Pilot ' + pl.name, cost: pl.cost }; });
    if (best) { best.have = save.acorns; best.missing = Math.max(0, best.cost - save.acorns); }
    let pilot = null; C.PILOTS.forEach(pl => { if (!pilot && !save.pilots[pl.id]) pilot = { id: pl.id, name: pl.name, cost: pl.cost, have: save.acorns, missing: Math.max(0, pl.cost - save.acorns) }; });
    let plane = null; const ts = totalStars(); C.PLANES.forEach(pl => { if (!plane && ts < pl.stars) plane = { id: pl.id, name: pl.name, stars: pl.stars, have: ts, missing: pl.stars - ts }; });
    return { buy: best, pilot: pilot, plane: plane };
  }

  // ---------------------------------------------------------------- stage flow
  // mode: 'win' | 'fail' | 'quit'. Banks acorns, merges stats, records stars, reports rewards and unlocks.
  function endStage(mode) {
    if (!L || L.banked || state === 'menu') return null; L.banked = true;
    const win = mode === 'win', def = L.def, prev = save.stages[L.i], stars = L.gold.filter(Boolean).length, first = win && !(prev && prev.done);
    const rewards = [{ id: 'collected', label: 'Gesammelt', acorns: L.acorns }];
    if (win) {
      rewards.push({ id: 'clear', label: 'Stufe geschafft', acorns: def.reward });
      if (first) rewards.push({ id: 'first', label: def.boss ? 'Endgegner zum ersten Mal besiegt' : 'Zum ersten Mal geschafft', acorns: def.first });
      if (stars === 3 && !(prev && prev.stars === 3)) rewards.push({ id: 'star3', label: 'Alle 3 Goldeicheln', acorns: def.star3 });
      if (P.hitless) rewards.push({ id: 'nohit', label: 'Ohne Kratzer', acorns: 25 });
    } else if (mode === 'fail') {
      // consolation for the distance flown: a failed attempt must still move the player toward the next upgrade
      const far = Math.min(1, L.ft / (def.len + 12));
      rewards.push({ id: 'far', label: 'Flugstrecke ' + Math.round(far * 100) + '%', acorns: Math.round(def.fail * far) });
    }
    let total = 0; rewards.forEach(r => { total += r.acorns; });
    const doneBefore = {}, planesBefore = C.PLANES.map(pl => planeOpen(pl.id));
    C.MISSIONS.forEach(m => { doneBefore[m.id] = missionValue(m) >= m.goal; });
    save.acorns += total;
    const st = save.stats; for (const k in L.st) st[k] = (st[k] || 0) + L.st[k];
    st.acornsTotal = (st.acornsTotal || 0) + total; st.maxCombo = Math.max(st.maxCombo || 0, L.maxCombo); st.maxLevel = Math.max(st.maxLevel || 0, L.lvl);
    if (mode === 'fail') { st.deaths = (st.deaths || 0) + 1; save.tail = { s: L.i, n: (save.tail && save.tail.s === L.i ? save.tail.n : 0) + 1 }; }
    if (win && save.tail && save.tail.s === L.i) save.tail = { s: -1, n: 0 };
    if (win && P.hitless) { st.noHit = (st.noHit || 0) + 1; if (def.boss) st.noHitBoss = (st.noHitBoss || 0) + 1; }
    if (win) save.stages[L.i] = { done: true, stars: Math.max(stars, prev ? prev.stars | 0 : 0), best: prev && prev.best ? Math.min(prev.best, Math.round(L.time)) : Math.round(L.time) };
    const newUnlocks = [];
    if (first && L.i + 1 < STG.length) newUnlocks.push({ kind: 'stage', id: L.i + 1, name: STG[L.i + 1].code + ' ' + STG[L.i + 1].name });
    if (first && def.boss && L.i + 1 < STG.length) newUnlocks.push({ kind: 'world', id: def.world + 1, name: C.WORLDS[def.world + 1].name });
    C.PLANES.forEach(pl => { if (!planesBefore[pl.id] && planeOpen(pl.id)) newUnlocks.push({ kind: 'plane', id: pl.id, name: pl.name }); });
    const newMissions = C.MISSIONS.filter(m => !doneBefore[m.id] && !save.missions[m.id] && missionValue(m) >= m.goal).map(m => ({ id: m.id, name: m.name, reward: m.reward }));
    persist();
    const flight = flightReadout(win);
    const res = { stage: L.i, win: win, quit: mode === 'quit', acorns: total, stars: stars, bestStars: save.stages[L.i] ? save.stages[L.i].stars : 0, gold: L.gold.slice(), time: Math.round(L.time), kills: L.kills, newUnlocks: newUnlocks,
      rewards: rewards, missions: newMissions, next: nextGoals(), level: L.lvl, maxCombo: L.maxCombo, cards: L.picks.slice(), firstClear: first, hitless: win && P.hitless, balance: save.acorns, hasNext: win && L.i + 1 < STG.length, wind: win ? 0 : tailWind(L.i),
      progress: flight.progress, phase: flight.phase, skillUses: L.st.skills || 0, hits: L.st.hits || 0 };
    L.result = res; emit('stageEnd', res); return res;
  }
  function finish() {
    if (state !== 'play') return;
    if (L.skill) endSkill();
    state = 'done'; SND.music(null); SND.sfx('win');
    const res = endStage('win');      // js/meta.js fills the result panel on the stageEnd event
    if (res.missions.length) SND.sfx('mission');
    burst('spark', pcx(), pcy(), 16, 110, 0.9);
    show('done'); hud();
  }
  function fail() {
    if (state !== 'play') return;
    state = 'fail'; SND.music(null); SND.sfx('fail'); feel(0.6, 0, true);
    endStage('fail');                 // js/meta.js fills the fail panel on the stageEnd event
    show('fail'); hud();
  }
  function setPause(p) {
    if (p && state === 'play') { state = 'pause'; show('pause'); SND.pause(true); emit('pause', buildInfo()); }
    else if (!p && state === 'pause') { state = 'play'; show(null); SND.pause(false); last = 0; }
  }
  // current in-run build for the pause panel (rendered by js/meta.js)
  function buildInfo() {
    if (!L || !P) return null;
    const items = []; for (const id in P.pw) if (P.pw[id]) items.push({ id: id, lvl: P.pw[id] });
    return { stage: L.i, level: L.lvl, weapon: { id: P.weapon, lvl: P.wl }, items: items, plane: P.pk, pilot: P.pi, charges: P.charges, cap: P.cap, hp: P.hp, maxhp: P.maxhp, shield: !!P.shield, acorns: L.acorns, kills: L.kills, time: Math.round(L.time) };
  }
  function startStage(i, force) {
    i = typeof i === 'string' && i !== '' ? +i : i; if (!Number.isInteger(i) || !STG[i] || (!force && !stageOpen(i))) { SND.sfx('deny'); return false; }
    if (state === 'play' || state === 'pause' || state === 'cards') endStage('quit');
    SND.init(); SND.pause(false);
    resetInput(); loadStage(i); state = 'play'; hudKey = ''; show(null); drawFlightProgress();
    save.stats.runs = (save.stats.runs || 0) + 1;
    $('lvlname').textContent = L.def.code + ' ' + L.def.name;
    toast(L.def.code + ' – ' + L.def.name + (P.wind ? '  ·  Rückenwind: +' + P.wind + (P.wind === 1 ? ' Herz' : ' Herzen') : ''), P.wind ? 3 : 2.4);
    SND.music(L.def.theme); last = 0; hud();
    return true;
  }
  function menuScene() { loadStage(Math.floor(highestOpen() / 4) * 4); P.inv = 0; }
  function toMenu() {
    if (state === 'play' || state === 'pause' || state === 'cards') endStage('quit');
    state = 'menu'; SND.pause(false); SND.music('menu'); menuScene(); buildMenu(); show('title'); emit('menu', { save: save });
  }

  // ---------------------------------------------------------------- menu: the hub UI lives in js/meta.js and redraws on this event
  function buildMenu() { emit('refresh', save); }

  // ---------------------------------------------------------------- input
  const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down' };
  const downKeys = new Set();
  const SKILL_KEYS = { KeyX: 1, Space: 1, KeyK: 1, KeyJ: 1, KeyB: 1 };
  function highestOpen() { let i = 0; while (i + 1 < STG.length && stageOpen(i + 1)) i++; return i; }
  addEventListener('keydown', e => {
    const k = KEYS[e.code];
    if (state === 'play' && (k || SKILL_KEYS[e.code])) e.preventDefault();
    if (e.repeat) return;
    if (k && state === 'play') { downKeys.add(e.code); inp[k] = true; }
    if (state === 'cards') { const d = e.code.indexOf('Digit') === 0 ? +e.code.slice(5) : e.code.indexOf('Numpad') === 0 ? +e.code.slice(6) : 0; if (d >= 1 && d <= 4) choose(d - 1); else if (e.code === 'KeyR') reroll(); return; }
    if (e.code === 'Escape' || e.code === 'KeyP') { if (state === 'play') setPause(true); else if (state === 'pause') setPause(false); return; }
    if (e.code === 'Enter') { if (e.target && e.target.closest && e.target.closest('button')) return;   // a focused button handles Enter itself
      if (state === 'menu') startStage(highestOpen()); else if (state === 'done' && L.result && L.result.hasNext) startStage(L.i + 1); else if (state === 'fail') startStage(L.i, true); else if (state === 'pause') setPause(false); return; }
    if (SKILL_KEYS[e.code] && state === 'play') { SND.init(); useSkill(); }
  });
  addEventListener('keyup', e => {
    const k = KEYS[e.code]; if (!k) return;
    downKeys.delete(e.code);
    inp[k] = [...downKeys].some(code => KEYS[code] === k);
  });
  addEventListener('blur', () => { resetInput(); if (state === 'play') setPause(true); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { resetInput(); if (state === 'play') setPause(true); } });
  const bb = $('bb');
  bb.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); bb.classList.add('dn'); SND.init(); if (state === 'play') useSkill(); });
  bb.addEventListener('click', e => { if (e.detail === 0 && state === 'play') { SND.init(); useSkill(); } });
  const bbUp = () => bb.classList.remove('dn'); bb.addEventListener('pointerup', bbUp); bb.addEventListener('pointercancel', bbUp); bb.addEventListener('pointerleave', bbUp);
  document.addEventListener('touchstart', e => { if (state === 'play' && e.target.closest && !e.target.closest('button')) e.preventDefault(); }, { passive: false });
  // drag anywhere to move the plane (relative, so the finger never hides it)
  let dragId = null, dragX = 0, dragY = 0;
  const app = $('app');
  function dropDrag() {
    const id = dragId; dragId = null;
    if (id !== null && app.hasPointerCapture?.(id)) app.releasePointerCapture(id);
  }
  function resetInput() {
    downKeys.clear(); inp.left = inp.right = inp.up = inp.down = false;
    dropDrag(); bbUp();
  }
  app.addEventListener('pointerdown', e => {
    if (state !== 'play' || P.dead || dragId !== null || e.button !== 0 || (e.target.closest && e.target.closest('button,.tb'))) return;
    dragId = e.pointerId; dragX = e.clientX; dragY = e.clientY;
    try { app.setPointerCapture(e.pointerId); } catch (_) {}    // window release handlers also cover synthetic and uncaptured pointers
    SND.init();
  });
  app.addEventListener('pointermove', e => {
    if (e.pointerId !== dragId || state !== 'play' || P.dead) return;
    const k = VW / ($('stage').clientWidth || VW) * 1.15 * (1 + lv('turbo') * 0.1) * P.spd;
    if (!(L.skill && L.skill.id === 'sk_dash')) P.x = clamp(P.x + (e.clientX - dragX) * k, 4, VW - 34);
    P.y = clamp(P.y + (e.clientY - dragY) * k, topY(), GROUND_Y - 11);
    dragX = e.clientX; dragY = e.clientY;
  });
  const dragEnd = e => { if (e.pointerId === dragId) dropDrag(); };
  addEventListener('pointerup', dragEnd); addEventListener('pointercancel', dragEnd);
  app.addEventListener('lostpointercapture', e => { if (e.target === app) dragEnd(e); });
  document.addEventListener('contextmenu', e => e.preventDefault());

  const click = (id, fn) => $(id).addEventListener('click', fn);
  click('btnPlay', () => { SND.init(); SND.sfx('ui'); startStage(highestOpen()); });
  click('btnPause', () => setPause(true));
  click('btnResume', () => setPause(false));
  click('btnRestart', () => startStage(L.i, true));
  click('btnMenu', toMenu); click('btnMenu2', toMenu); click('btnMenu3', toMenu);
  click('btnShop', toMenu);         // js/meta.js then opens the workshop tab
  click('btnAgain', () => startStage(L.i, true)); click('btnRetry', () => startStage(L.i, true));
  click('btnNext', () => startStage(L.i + 1));
  click('btnReroll', reroll);
  function fxLabel() { const t = fxLow() ? 'Effekte: sanft' : 'Effekte: voll'; $('btnFx').textContent = t; $('btnFx2').textContent = t; }
  function toggleFx() { save.fx = fxLow(); persist(); fxLabel(); SND.sfx('ui'); }
  click('btnFx', toggleFx); click('btnFx2', toggleFx);
  function muteLabel() { const t = SND.isMuted() ? 'Ton: aus' : 'Ton: an'; $('btnMute').textContent = t; $('btnMute2').textContent = t; }
  function toggleMute() { SND.init(); SND.setMuted(!SND.isMuted()); muteLabel(); if (state === 'menu') SND.music('menu'); }
  click('btnMute', toggleMute); click('btnMute2', toggleMute);
  click('btnFull', () => { try { const el = document.documentElement; if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(() => {}); } catch (e) {} });

  // ---------------------------------------------------------------- loop
  function resize() {
    const st = $('stage'), w = st.clientWidth || 320, h = st.clientHeight || VH;
    const nw = Math.max(Math.round(240 * Z), Math.min(Math.round(440 * Z), Math.round(VH * w / h)));      // aspect 1.36 .. 2.5
    if (nw !== VW || !resize.done) {
      VW = nw; resize.done = true;
      renderer.setSize(VW * S, VH * S, false); cam.right = VW; cam.updateProjectionMatrix();
      sky.scale.set(VW, VH, 1);
      if (L) paintSky(L.th);
    }
  }
  addEventListener('resize', resize);

  let last = 0, clock = 0;
  function frame(now) {
    requestAnimationFrame(frame);
    let dt = last ? (now - last) / 1000 : 1 / 60; last = now;
    if (dt > 0.05) dt = 0.05;
    if (!(dt > 0)) return;                               // two frames with the same timestamp (or a clock going backwards): skip
    if (!window.__flitz.manual) step(dt);
  }
  function step(dt) {
    if (!(dt >= 0)) return;
    clock += dt;
    if (state === 'play') {
      if (L.stop > 0) { L.stop -= dt; dt *= 0.05; }      // hit-stop: real-time timer, slowed simulation
      L.time += dt;
      const n = Math.max(1, Math.ceil(dt / (1 / 100)));
      for (let i = 0; i < n && state === 'play'; i++) updFly(dt / n);
      if (state === 'play' && L.pending > 0 && !P.dead && L.endT <= 0) openCards();
    } else if (state === 'menu') { L.scroll += 26 * Z * dt; P.y = YM(78) + Math.sin(clock * 1.6) * 8 * Z; P.ly = P.y; }
    if (toastT > 0) { toastT -= dt; if (toastT <= 0) $('toast').classList.remove('on'); }
    if (state !== 'pause' && state !== 'cards') { syncFly(dt, clock); updCamera(dt); }
    if (L.hudD && state !== 'menu') hud();
    drawFlightProgress();
    if (!window.__flitz.norender) renderer.render(scene, cam);
  }

  function hasStoredSave() { try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; } }
  function boot(data) {
    if (data && data.save) { if (adopt(data.save)) persist(); }
    if (!hasStoredSave() && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) save.fx = false;
    resize(); menuScene(); buildMenu(); muteLabel(); fxLabel(); show('title');
    // the menu tune can only start after the first user gesture (browser audio policy)
    const kick = () => { removeEventListener('pointerdown', kick); if (state === 'menu') { SND.init(); SND.music('menu'); } }; addEventListener('pointerdown', kick);
    requestAnimationFrame(frame); emit('menu', { save: save });
  }

  // ---------------------------------------------------------------- public API (used by the Meta/UI layer)
  window.FLITZ = { save: save, persist: persist, CONTENT: C, totalStars: totalStars, stageOpen: stageOpen, planeOpen: planeOpen, startStage: i => startStage(i), toMenu: toMenu,
    buy: buy, select: select, claim: claim, missions: missions, next: nextGoals, on: on, icon: icon, state: () => state, result: () => (L && L.result) || null, retry: () => startStage(L.i, true),
    useSkill: useSkill, pause: setPause, refresh: buildMenu, build: buildInfo };

  // test hook (used by the automated checks; harmless in play)
  window.__flitz = { manual: false, norender: false, step: step, state: () => state, P: () => P, L: () => L, inp: inp, view: view, save: save,
    start: i => startStage(i, true), menu: toMenu, pickup: pickup, skill: useSkill, bomb: useSkill, cards: () => (L.offer || []).slice(), choose: choose, reroll: reroll,
    spawn: (type, y, o) => spawnFly(Object.assign({ type: type, y: y }, o || {})), spawnBoss: spawnBoss, xp: addXp, charge: n => { P.charges = Math.min(P.cap, P.charges + (n || 1)); hudKey = ''; L.hudD = true; },
    setSave: o => { adopt(Object.assign(freshSave(), o || {})); persist(); if (state === 'menu') { menuScene(); buildMenu(); } return save; },
    seed: n => { rand = n === undefined || n === null ? Math.random : rng(n); }, vw: () => VW, geo: () => ({ z: Z, top: topY(), bot: GROUND_Y - 11, ground: GROUND_Y, scroll: SCROLL, vh: VH, ym: YM }), missing: () => Object.keys(Spr.missing), finish: finish, fail: fail, sprites: () => world.children.length };

  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => ({ save: save }));
  if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data || {});
})();
