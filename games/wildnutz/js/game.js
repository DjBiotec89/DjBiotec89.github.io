// WildNutz – Kleiner Held, grosse Welt. Cute side-scrolling shoot'em up rendered with Three.js (orthographic, low-res pixel buffer).
(function () {
  'use strict';
  const T = 16, VH = 240, S = 1;                          // 16 px tiles, one screen pixel per unit, 240 px high base canvas
  const DP = 2;                                            // design px per unit in the sprite data (def.cx / cy / foot)
  // The view was zoomed out from 176 to 240 units (sprites keep their size in units).
  // Z = how much larger the view is than the original 176-unit one: speeds scale with it so pacing stays the same in screen terms.
  const Z = VH / 176;
  const A = window.ART, C = window.CONTENT, RAW_SND = window.SND || {};
  const $ = id => document.getElementById(id);
  // audio wrapper: a missing or unknown sound must never break the game
  const SND = {};
  ['init', 'sfx', 'music', 'pause', 'setMuted', 'amb', 'inten'].forEach(k => { SND[k] = function (a, b) { try { if (RAW_SND[k]) return RAW_SND[k](a, b); } catch (e) {} }; });
  SND.isMuted = () => { try { return !!RAW_SND.isMuted(); } catch (e) { return false; } };

  // ---------------------------------------------------------------- save (flitz_save3) + events
  const SAVE_KEY = 'flitz_save3';
  // settings (accessibility and comfort); every value is checked against this table when a save is loaded
  const SETDEF = { mus: 80, sfx: 90, shake: true, calm: false, lowpart: false, noflash: false, cb: false, dmg: false, q: 0, sens: 100, left: false, bsize: 100, bup: 0 };
  function freshSave() { return { v: 3, acorns: 0, upgrades: {}, pilots: C.PILOTS.map((q, i) => !i), pilot: 0, plane: 0, weapon: '', hats: [0], hat: 0, paints: [0], paint: {}, stages: {}, fx: true, stats: { kills: 0, runs: 0, deaths: 0 }, missions: {}, tail: { s: -1, n: 0 }, set: Object.assign({}, SETDEF), lady: [], syn: {}, trophy: {}, endless: { legs: 0, score: 0, dist: 0 } }; }
  const save = freshSave();           // never reassigned: window.FLITZ.save stays the same object
  // outfits: bought, or free as a trophy once their boss is beaten
  function wearOpen(kind, id) { const q = (kind === 'hat' ? C.HATS : C.PAINTS).find(h => h.id === id); return !!q && (!id || save[kind + 's'].indexOf(id) >= 0 || !!(q.boss && save.trophy[q.boss])); }
  // Takes any parsed value and copies only well-formed data into the live save (junk, strings, NaN, wrong types are repaired).
  function adopt(s) {
    if (!s || typeof s !== 'object' || Array.isArray(s) || s.v !== 3) return false;
    const f = freshSave(), obj = o => (o && typeof o === 'object' && !Array.isArray(o) ? o : {});
    const int = (v, lo, hi) => { v = Math.floor(+v); return v >= lo ? Math.min(hi, v) : lo; };      // NaN -> lo
    Object.keys(save).forEach(k => { delete save[k]; });
    Object.assign(save, f);
    save.acorns = int(s.acorns, 0, 9999999);
    const U = obj(s.upgrades); C.UPGRADES.forEach(u => { const l = int(U[u.id], 0, u.max); if (l > 0) save.upgrades[u.id] = l; });
    if (Array.isArray(s.pilots)) for (let i = 1; i < C.PILOTS.length; i++) save.pilots[i] = s.pilots[i] === true;
    const G = obj(s.stages);
    for (let i = 0; i < C.STAGES.length; i++) { const r = G[i]; if (r && typeof r === 'object' && r.done) save.stages[i] = { done: true, stars: int(r.stars, 0, 3), best: int(r.best, 0, 5999), score: int(r.score, 0, 9999999) }; }
    const M = obj(s.missions); C.MISSIONS.forEach(m => { if (M[m.id]) save.missions[m.id] = true; });
    const T = obj(s.stats); for (const k in T) if (/^[a-zA-Z_]\w{0,23}$/.test(k) && Object.prototype.hasOwnProperty.call(T, k)) save.stats[k] = int(T[k], 0, 1e9);
    save.fx = s.fx !== false;
    const W = obj(s.tail); save.tail = { s: int(W.s, -1, C.STAGES.length - 1), n: int(W.n, 0, 99) };
    const O = obj(s.set); for (const k in SETDEF) { const d = SETDEF[k]; if (typeof d === 'boolean') save.set[k] = O[k] === undefined ? d : O[k] === true; else { const v = +O[k]; save.set[k] = v >= 0 && v <= 200 ? v : d; } }
    if (Array.isArray(s.lady)) save.lady = s.lady.filter((v, i, a) => Number.isInteger(v) && v >= 0 && v < C.STAGES.length && a.indexOf(v) === i);
    const Y = obj(s.syn); (C.SYNERGIES || []).forEach(q => { if (Y[q.id]) save.syn[q.id] = true; }); const Tr = obj(s.trophy); for (const k in C.BOSSES) if (Tr[k]) save.trophy[k] = int(Tr[k], 1, 9999);
    save.pilot = int(s.pilot, 0, C.PILOTS.length - 1); if (!save.pilots[save.pilot]) save.pilot = 0;
    [['hats', C.HATS], ['paints', C.PAINTS]].forEach(q => { save[q[0]] = [0]; if (Array.isArray(s[q[0]])) s[q[0]].forEach(v => { if (q[1].some(h => h.id === v) && save[q[0]].indexOf(v) < 0) save[q[0]].push(v); }); });
    if (wearOpen('hat', s.hat)) save.hat = s.hat; const Pa = obj(s.paint); C.PLANES.forEach(pl => { const v = Pa[pl.id]; if (v && wearOpen('paint', v)) save.paint[pl.id] = v; });
    save.plane = int(s.plane, 0, C.PLANES.length - 1); if (!planeOpen(save.plane)) save.plane = 0;
    const En = obj(s.endless); save.endless = { legs: int(En.legs, 0, 99999), score: int(En.score, 0, 99999999), dist: int(En.dist, 0, 9999999) };
    if (typeof s.weapon === 'string' && gunOpen(s.weapon)) save.weapon = s.weapon;      // '' = the plane's own weapon
    return true;
  }
  // A new RESET date starts everybody once with an empty save. The old one stays in the browser and can be fetched back in the settings.
  const RESET = '2026-12-24', BACKUP = SAVE_KEY + '_alt', RMARK = 'flitz_reset', clearsOf = s => { try { return Object.keys(s.stages || {}).filter(k => s.stages[k] && s.stages[k].done).length; } catch (e) { return 0; } };
  function readStore(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function backUp() { try { const cur = readStore(SAVE_KEY), old = readStore(BACKUP); if (cur && (clearsOf(cur) || cur.acorns) && !(old && clearsOf(old) > clearsOf(cur))) localStorage.setItem(BACKUP, JSON.stringify(cur)); } catch (e) {} }      // never replaces a richer backup by a poorer one
  try { if (localStorage.getItem(RMARK) !== RESET) { backUp(); localStorage.removeItem(SAVE_KEY); localStorage.setItem(RMARK, RESET); } } catch (e) {}
  try { adopt(readStore(SAVE_KEY)); } catch (e) { console.error(e); }
  const listeners = {};
  function on(evt, fn) { (listeners[evt] || (listeners[evt] = [])).push(fn); return function () { const a = listeners[evt], i = a.indexOf(fn); if (i >= 0) a.splice(i, 1); }; }
  function emit(evt, data) { (listeners[evt] || []).slice().forEach(fn => { try { fn(data); } catch (e) { console.error(e); } }); }
  function hasBackup() { const b = readStore(BACKUP); return !!b && clearsOf(b) > 0; }
  function resetSave() { backUp(); const set = Object.assign({}, save.set); adopt(Object.assign(freshSave(), { set: set })); persist(); toMenu(); return true; }
  function restoreSave() { const b = readStore(BACKUP); if (!b) return false; adopt(b); persist(); toMenu(); return true; }
  function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {} emit('save', save); }

  // ---------------------------------------------------------------- renderer
  const canvas = $('game');
  const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: false, alpha: false });
  renderer.setPixelRatio(1);
  // Output. The picture is drawn in game pixels. If one game pixel is a whole number of screen pixels, the browser enlarges it hard (pixelated).
  // If not (most phones while flying), it is enlarged in whole steps on the graphics card and the browser shrinks that softly: every pixel equally wide, no shimmer.
  const out = { n: 1, rt: null, sc: null, cam: null, key: '' };
  function present(bw, bh, cw, ch) {                     // buffer in game pixels, canvas size on the page in CSS pixels
    const dpr = Math.min(4, window.devicePixelRatio || 1), d = ch * dpr / bh, whole = Math.abs(d - Math.round(d)) < 0.02 && Math.abs(cw * dpr / bw - Math.round(d)) < 0.05; let n = 1;
    if (!whole && !autoLow) { n = Math.max(1, Math.ceil(d - 0.02)); while (n > 1 && (bw * n * bh * n > 6.2e6 || bw * n > 4096)) n--; }
    const key = [bw, bh, n].join(); canvas.style.width = cw + 'px'; canvas.style.height = ch + 'px'; canvas.style.imageRendering = n > 1 ? 'auto' : '';
    if (key === out.key) return; out.key = key; out.n = n; renderer.setSize(bw * n, bh * n, false);
    if (out.rt) { out.rt.dispose(); out.rt = null; }
    if (n > 1) {
      out.rt = new THREE.WebGLRenderTarget(bw, bh, { minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, stencilBuffer: false }); out.rt.texture.generateMipmaps = false;
      if (!out.sc) { out.sc = new THREE.Scene(); out.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); out.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.MeshBasicMaterial({ depthTest: false, depthWrite: false })); out.sc.add(out.quad); }
      out.quad.material.map = out.rt.texture; out.quad.material.needsUpdate = true;
    }
  }
  function draw() { if (out.rt) { renderer.setRenderTarget(out.rt); renderer.render(scene, cam); renderer.setRenderTarget(null); renderer.render(out.sc, out.cam); } else renderer.render(scene, cam); }
  const scene = new THREE.Scene();
  let VW = 320;
  const TV = { k: 3, w: 160, h: 130, oy: 90, fx: 0.7, fy: 0.5, t: 0, trick: 0, kind: false, puff: 0 };      // title view: zoom, visible part of the field, where the plane hovers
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
  // white silhouettes of the whole atlas: hit enemies flash white instead of blinking out
  const flashCv = document.createElement('canvas'); flashCv.width = A.canvas.width; flashCv.height = A.canvas.height;
  function paintFlash() { const g = flashCv.getContext('2d'); g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, flashCv.width, flashCv.height); g.drawImage(A.canvas, 0, 0); g.globalCompositeOperation = 'source-in'; g.fillStyle = '#fffaf0'; g.fillRect(0, 0, flashCv.width, flashCv.height); }
  paintFlash(); const flashMat = mat(tex(flashCv));
  const laneMat = atlasMat.clone(); laneMat.opacity = 0.5;
  const AW = A.canvas.width, AH = A.canvas.height;
  const unit = new THREE.PlaneGeometry(1, 1);

  // background: sky + two parallax layers, rebuilt per theme
  const skyCv = document.createElement('canvas');
  const sky = new THREE.Mesh(unit, mat(tex(skyCv))); sky.renderOrder = 0; scene.add(sky);
// parallax strips [mesh, speed]: far, mid, near behind the action (render order 1..3), front fringe over the ground strip
  const LAYERS = [[0.1, 1], [0.24, 2], [0.45, 3], [1.35, 40]].map(q => { const c = document.createElement('canvas'); c.width = SCENE.W; c.height = SCENE.H; const m = new THREE.Mesh(unit, mat(tex(c, true))); m.renderOrder = q[1]; scene.add(m); return { m: m, c: c, f: q[0] }; });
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
      this.mesh.renderOrder = order || 20; this.mesh.visible = true; this.mesh.rotation.z = 0; this.mesh.material = atlasMat;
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
  // Game logic runs in 16-unit tiles; everything is drawn at 1 px per unit (sprites 16-64 px).
  function rng(seed) { let a = seed >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  const THEMES = {}; Object.keys(window.LANDS).forEach(k => { THEMES[k] = { deco: k }; });      // the lands live in js/world.js and js/lands.js

  let skyKey = '';
  function paintSky(th) {
    const w = Math.ceil(VW), h = VH, key = th.deco + w; if (key === skyKey) return; skyKey = key;
    if (window.LANDS[th.deco]) return; skyCv.width = w; skyCv.height = h; skyCv.getContext('2d').drawImage(SCENE.sky(th.deco, w, h), 0, 0); sky.material.map.needsUpdate = true;
  }
  let layKey = '';
  function paintLayers(th) {
    if (layKey === th.deco || window.LANDS[th.deco]) return; layKey = th.deco;
    SCENE.layers(th.deco).forEach((c, i) => { const l = LAYERS[i], g = l.c.getContext('2d'); g.clearRect(0, 0, l.c.width, l.c.height); g.drawImage(c, 0, 0); l.m.material.map.needsUpdate = true; });
  }

  function hideOld(v) { LAYERS.forEach((l, i) => { l.m.visible = !v; }); sky.visible = !v; }

  // ---------------------------------------------------------------- ground strip (256 px painted, 512 px mesh, repeated by loadStage)
  function paintGround(L) {
    const own = window.LANDS[L.th.deco], one = own && own.ground ? own.ground(VH, GROUND_Y, !!L.def.ceil).canvas() : SCENE.ground(L.th.deco, VH, GROUND_Y, !!L.def.ceil), cv = document.createElement('canvas'); cv.width = 512; cv.height = one.height;
    cv.getContext('2d').drawImage(one, 0, 0); cv.getContext('2d').drawImage(one, 256, 0); const m = new THREE.Mesh(unit, mat(tex(cv)));
    m.scale.set(cv.width / S, cv.height / S, 1); m.renderOrder = 10; world.add(m); L.chunks.push(m);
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
  let autoLow = false;                                      // adaptive quality: switched on when the frame rate stays low
  const fxLow = () => save.fx === false || save.set.calm || autoLow;

  // enemy HP scale right now: every stage starts soft (the build resets) and ramps up - slowly at first - to its full toughness at the end of the waves
  function hpScale() { const d = L.def; return d.hp0 + (d.hp1 - d.hp0) * Math.pow(Math.min(1, L.ft / d.len), 1.7); }

  function totalStars() { let n = 0; for (const k in save.stages) if (save.stages[k]) n += save.stages[k].stars | 0; return n; }
  function clears() { let n = 0; for (const k in save.stages) if (save.stages[k] && save.stages[k].done) n++; return n; }
  function stageOpen(i) { return i === 0 || (i > 0 && i < STG.length && !!(save.stages[i - 1] && save.stages[i - 1].done)); }
  // "Rückenwind": after 2 / 4 / 6 crashes in a row on the same stage the next attempt starts with +1 / +2 / +3 hearts - no stage is ever a wall
  function tailWind(i) { return save.tail && save.tail.s === i ? Math.min(3, Math.floor(save.tail.n / 2)) : 0; }
  function planeOpen(k) { return !!C.PLANES[k] && totalStars() >= C.PLANES[k].stars; }

  // power-ups and main weapons open up stage by stage (C.OPENAT); a plane always brings its own weapon
  function pickOpen(id) { const k = C.OPENAT[id]; return k < 0 || !!(save.stages[k] && save.stages[k].done); }
  function planeGun(k) { return C.PLANES[k].init.weapon || 'nut'; }
  function gunOpen(id) { const q = C.POWERUPS[id]; return !!q && q.cat === 'w' && (pickOpen(id) || planeGun(save.plane) === id); }

  function clearWorld() {
    for (let i = world.children.length - 1; i >= 0; i--) {
      const m = world.children[i]; world.remove(m);
      if (m.geometry !== unit) m.geometry.dispose();
      if (m.material !== atlasMat && m.material !== flashMat && m.material !== laneMat && !m.material.keepMap) { m.material.map.dispose(); m.material.dispose(); }
    }
    Spr.pool.forEach(s => s.geo.dispose()); Spr.pool.length = 0;
  }

  // ---------------------------------------------------------------- particles + game feel
  function part(frame, x, y, vx, vy, life, grav) {
    if (L.parts.length >= (save.set.lowpart || autoLow ? 60 : 130)) { const o = L.parts.shift(); o.spr.kill(); }
    const q = { x: x, y: y, vx: vx, vy: vy, life: life, max: life, g: grav || 0, fr: null, shrink: 0, spin: 0, spr: Spr.get(frame, 40) };
    L.parts.push(q); return q;
  }
  function burst(frame, x, y, n, sp, life, grav) {
    if (fxLow() || save.set.lowpart) n = Math.ceil(n / 2);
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
  function flashFx(cls) { if (fxLow() || save.set.noflash) return; const fl = $('flash'); fl.classList.remove('go', 'quick'); void fl.offsetWidth; fl.classList.add(cls); }
  function feel(trauma, stop, flash) {
    const k = fxLow() ? 0.25 : 1;
    if (save.set.shake) L.trauma = Math.min(1, L.trauma + trauma * k); if (stop && k === 1) L.stop = Math.max(L.stop, stop);
    if (flash) flashFx('quick');
  }
  // squash & stretch: start at (1.3, 0.7), settle back with an overshoot within 0.18 s
  function popOf(o, dt, amt) {
    if (!(o.pop > 0)) { o.spr.sx = o.spr.sy = 1; return; }
    o.pop -= dt; const x = 1 - Math.max(0, o.pop) / 0.18, e = 1 + 2.70158 * Math.pow(x - 1, 3) + 1.70158 * Math.pow(x - 1, 2), a = amt || 0.3;
    o.spr.sx = 1 + a * (1 - e); o.spr.sy = 1 - a * (1 - e);
  }

  // ---------------------------------------------------------------- modules
  // Everything new lives in modules (world.js, flight.js, objects.js, bosses.js): window.FLITZ_MODS holds factories that get the
  // engine facade G and return hooks: stage(L) upd(dt) fly(dt,dx,dy) draw(dt,time,c0) kill(e,src) hurt(src) dodged(src) graze(shot) over(win)
  const MODS = [], run = (h, a, b, c) => { for (let i = 0; i < MODS.length; i++) if (MODS[i][h]) MODS[i][h](a, b, c); };
  const G = { env: { wx: 0, wy: 0, wet: 0, gust: 0 }, windAt: () => 0, GUNS: {}, HITK: {} };
  function initMods() {
    Object.assign(G, { warm: m => { const q = new THREE.Mesh(unit, m); scene.add(q); renderer.compile(scene, cam); scene.remove(q); }, THREE: THREE, scene: scene, world: world, unit: unit, mat: mat, tex: tex, A: A, C: C, Spr: Spr, SND: SND, VH: VH, Z: Z, S: S, GROUND_Y: GROUND_Y, SCROLL: SCROLL, YM: YM, KB: KB, inp: inp, clamp: clamp, hit: hit, rng: rng, atlasMat: atlasMat, flashMat: flashMat, laneMat: laneMat, BOSSM: BOSSM, PU: PU, EN: EN,
      part: part, burst: burst, boomFx: boomFx, feel: feel, flashFx: flashFx, toast: toast, pop: pop, style: style, comboUp: comboUp, shot: shot, eshot: eshot, aimAt: aimAt, fan: fan, ring: ring, hitEnemy: hitEnemy, flyKill: flyKill, flyHurt: flyHurt, flyItem: flyItem, anyDrop: anyDrop, dropAcorns: dropAcorns, gainAcorns: gainAcorns, dropXp: dropXp, addXp: addXp, addMeter: addMeter, stat: stat, spawnFly: spawnFly, clearShots: clearShots, eatShots: eatShots, chain: chain, SHOTK: SHOTK, SKROT: SKROT, hpScale: hpScale, topY: topY, lv: lv, pcx: pcx, pcy: pcy, low: fxLow, hideOld: hideOld, emit: emit, save: save, persist: persist, icon: icon, tier: () => shotTier({}), rand: () => rand(),
      lightning: x => L.haz.push({ x: x - 5, y: 0, w: 10, h: GROUND_Y, life: 0.32, wait: 0.95, spr: Spr.get('bolt', 35), warn: Spr.get('warn', 36) }) });
    Object.defineProperties(G, { L: { get: () => L }, P: { get: () => P }, VW: { get: () => VW }, state: { get: () => state }, clock: { get: () => clock }, set: { get: () => save.set } });
    (window.FLITZ_MODS || []).forEach(f => MODS.push(f(G)));
  }

  // ---------------------------------------------------------------- stage scripts (deterministic, seeded)
  const ELITES = [['hogc', 'guard'], ['snail', 'hogc'], ['ufo', 'hogc'], ['bat', 'frog'], ['armor', 'storm'], ['wisp', 'owlet'], ['fish', 'dfly'], ['snowm', 'pengu'], ['sheep', 'spark'], ['fstar', 'crane'], ['pigl', 'hen'], ['parc', 'mower']];
  // the first capsule of a stage shows what the stage before has just unlocked
  function firstCap(si) { for (let i = si - 1; i >= 0; i--) { const l = (C.UNLOCKS[i] || []).filter(id => PU[id].cat !== 'w' && PU[id].drop > 0); if (l.length) return l[0]; } return 'wup'; }
  const NATIVE = { fish: 1, pengu: 1, snowm: 1, mower: 1 };           // never leave their own world: no fish without water, no snowman without snow
  function buildWaves(si, leg) {                           // leg: definition of an endless leg (legDef), undefined in the normal stages
    const st = leg || STG[si], wd = st.world, k = st.idx, r = rng(leg ? leg.seed : 4242 + si * 131), w = [], D = Math.min(1, si / 19);
    const add = (t, type, y, o) => { const q = o || {}; q.t = t; q.type = type; q.y = y; w.push(q); };
    // M(): anchor heights of the original 176-unit layout mapped into the taller band; offsets inside a formation stay in units (sprite scale)
    const M = YM;
    const top = M(st.ceil ? 38 : 32), bot = M(122), ry = () => top + Math.floor(r() * (bot - top)), pick = a => a[Math.floor(r() * a.length)];
    let I = 0;                                            // intensity 0..1.2, rises inside a stage and across the game
    const n = (a, b) => Math.max(Math.min(a, 1), Math.round((a + (b - a) * Math.min(1, I)) * 0.72));      // formations are small on purpose: few enemies, each one counts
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
    if (window.FOESEG) Object.assign(SEG, window.FOESEG({ add: add, n: n, M: M, top: top, bot: bot, ry: ry, I: () => I }));
    if (wd === 0 || leg) {                                 // the bee people of the garden: guards with wax shields, dive-bombing hornets
      SEG.guards = t => { const c = n(1, 3), y = 44 + Math.floor(r() * 30); for (let i = 0; i < c; i++) add(t + i * 0.8, 'guard', M(y + i * 26)); for (let i = 0; i < n(2, 4); i++) add(t + 0.9 + i * 0.4, 'wasp', M(y + 10)); return 4; };
      SEG.hornets = t => { for (let i = 0; i < n(1, 3); i++) add(t + i * 1.2, 'hornet', ry()); for (let i = 0; i < n(1, 4); i++) add(t + 1.4 + i * 0.35, 'moth', M(70), { ph: i * 0.4 }); return 4; };
    }
    let pool = ['wasps', 'vee', 'planes']; if (wd === 0 && k >= 1) pool.push('guards'); if (wd === 0 && k >= 2) pool.push('hornets', 'hornets');
    if (si >= 1) pool.push('turrets'); if (si >= 2) pool.push('hog'); if (si >= 3) pool.push('spiders'); if (st.ceil) pool.push('spiders');
    for (let v = 0; v <= wd; v++) {
      const it = C.WORLDS[v].intro; if (wd >= 5 && v < wd && (v + si) % 3) continue;      // later worlds only borrow a few old friends, a different set in every stage
      if (v < wd && wd >= 5) { it.forEach(t => { if (!NATIVE[t]) pool.push(t); }); continue; }
      pool.push(it[0]); if (v < wd || k >= 1) pool.push(it[1]);
      if (wd >= 5 && v === wd) pool.push(it[0], it[1], it[0], it[1]);
      if (v === wd) { pool.push(it[0]); if (k >= 1) pool.push(it[1], it[1]); }       // the world's own newcomers show up most
    }
    if (leg) {                                             // endless: the world's own two, five travellers, four old friends from anywhere - a new mix every time
      const some = (l, c) => { l = l.slice(); const o = []; while (o.length < c && l.length) o.push(l.splice(Math.floor(r() * l.length), 1)[0]); return o; }, old = []; C.WORLDS.forEach((W, v) => { if (v !== wd) W.intro.forEach(q => { if (!NATIVE[q]) old.push(q); }); });
      pool = C.WORLDS[wd].intro.concat(some(window.TRAVELLERS, 5), some(old.concat('turrets', 'hog', 'spiders', 'guards', 'hornets'), 4), some(['wasps', 'vee', 'planes'], 1));
    }
    const guests = leg || si < 8 ? [] : [[0.4, window.TRAVELLERS[(si * 7 + 2) % 30]], [0.72, si >= 20 ? window.TRAVELLERS[(si * 11 + 9) % 30] : null]].filter(q => q[1]);      // normal stages from world 3 on: one or two groups of travellers
    // capsule sequence for the carrier balloons: first the newest find, then a seeded weighted mix
    const dropIds = Object.keys(PU).filter(id => PU[id].drop > 0 && pickOpen(id)), drops = [firstCap(si)];
    for (let i = 0; i < 12; i++) { let tot = 0; dropIds.forEach(id => { tot += PU[id].drop * (PU[id].cat === 'i' ? 2 : 1); }); let x = r() * tot, got = dropIds[0]; for (const id of dropIds) { x -= PU[id].drop * (PU[id].cat === 'i' ? 2 : 1); if (x <= 0) { got = id; break; } } if (drops.indexOf(got) < 0) drops.push(got); }
    let t = 2, gi = 0, ci = 0, nextCar = 6, heart = 0, last = '';
    if (leg) gi = 3;
    if (si === 0 && !leg) {                                // 1-1: the first 15 seconds are a gentle warm-up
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
        add(16, 'tip', 0, { text: touch ? 'Kleiner Knopf oder zweiter Finger: Ausweichen!' : 'Shift oder C: Ausweichen!' });
        add(44, 'tip', 0, { text: 'Weich im letzten Moment aus: Perfekt!' });
      }
    }
    const goldAt = [0.2, 0.5, 0.78].map(f => f * st.len);
    while (t < st.len) {
      const prog = t / st.len; I = clamp(st.dens * (0.5 + 0.5 * Math.min(1, prog * 3.3)) + prog * 0.3, 0, 1.2);      // every stage opens at half intensity: time to get the build going
      let s; do { s = pick(pool); } while (s === last); if (guests.length && prog >= guests[0][0]) s = guests.shift()[1]; last = s;
      const dur = SEG[s](t);
      if (gi < 3 && t >= goldAt[gi]) add(t + 1, 'hogc', M(46 + Math.floor(r() * 54)), { drop: 'gold', gi: gi++ });
      if (t >= nextCar) { add(t + 0.6, 'balloon', M(44 + Math.floor(r() * 56)), { drop: drops[ci++ % drops.length] }); acorns(t + 1.6, M(60 + Math.floor(r() * 50)), 5); nextCar = t + 8.5; }
      if (!heart && prog > 0.5) { if (wd === 0) add(t + 1.5, 'heart', ry()); heart = 1; }      // a mid-stage heart only in world 1; later the one before the finale must do
      if (I > 0.6 && r() < (I - 0.45) * 0.6) { const ft = pick(['pplane', 'pplane', 'moth', 'wasp']); for (let i = 0; i < n(2, 4); i++) add(t + dur * 0.5 + i * 0.3, ft, ry(), { ph: i * 0.4 }); }
      t += dur * (1.22 - 0.34 * Math.min(1.15, I));
    }
    add(st.len * (0.3 + 0.4 * rng(77 + si)()), 'gbug', M(60));      // once per stage: a golden beetle that runs away
    while (gi < 3) add(t - 2 + gi, 'hogc', M(50 + gi * 20), { drop: 'gold', gi: gi++ });
    if (leg && leg.n % 3 === 1) { const el = ELITES[Math.floor(r() * 12)].filter(q => !NATIVE[q])[0]; if (el) add(t - 3, el, M(70), { elite: true }); }
    if (st.boss) { add(t + 0.5, 'heart', M(80)); add(t + 3, 'boss', M(76)); }
    else {                                                 // elite rush finale
      const el = ELITES[wd], small = ['wasp', 'pplane', 'moth'].concat(wd >= 1 ? ['mosq'] : []);
      add(t + 0.4, 'msg', 0, { text: 'Elite-Ansturm!' }); add(t + 0.5, 'heart', M(80));
      add(t + 1.6, el[0], M(60), { elite: true }); if (k >= 1) add(t + 5, el[1], M(96), { elite: true }); if (k >= 2) add(t + 8, el[0], M(80), { elite: true });
      for (let q = 1; q < 11; q += 1.9 - 0.4 * D) { const ft = pick(small), y = ry(); for (let i = 0; i < 2 + Math.round(D * 2); i++) add(t + q + i * 0.22, ft, ft === 'pplane' ? ry() : y, { ph: i * 0.4 }); }
      acorns(t + 6, M(80), 6);
      add(t + 12.5, 'end', 0);
    }
    return w.sort((a, b) => a.t - b.t);
  }

  // ---------------------------------------------------------------- stage + player setup
  // One leg of the endless flight: worlds in order, weather and enemies drawn anew, a boss at the end. Everything gets stronger from leg to leg.
  const ENDL = { hp: 55, hpk: 1.45, bhp: 520, bhk: 900, len: 44 };
  function legDef(run) {
    const n = run.n, wd = n % 12, loop = Math.floor(n / 12), r = rng(run.seed + n * 977), idx = Math.floor(r() * 3), i = wd * 4 + idx, q = STG[Math.min(47, 10 + n * 3)], late = m => Math.pow(1.1, Math.max(0, m - 9)), H = m => ENDL.hp * Math.pow(m + 1, ENDL.hpk) * late(m), W = C.WORLDS[wd];
    return Object.assign({}, q, { id: i, world: wd, idx: idx, code: 'Etappe ' + (n + 1), name: W.name, theme: STG[i].theme, ceil: STG[i].ceil, boss: W.boss, len: ENDL.len, hp0: n ? H(n - 1) * 0.8 : 1, hp1: H(n), bhp: (ENDL.bhp + ENDL.bhk * n) * late(n) / BOSS[W.boss].hp,
      dens: Math.min(1.15, 0.6 + n * 0.05), fireMul: q.fireMul * Math.max(0.7, 1 - n * 0.015), bul: Math.min(2.3, q.bul + Math.max(0, n - 7) * 0.03), capE: Math.min(9, 7 + Math.floor(n / 6)), seed: run.seed + n * 131, n: n });
  }
  function loadStage(i, trip) {
    clearWorld();
    const leg = trip ? legDef(trip) : null; if (leg) i = leg.id; const def = leg || STG[i], th = THEMES[def.theme];
    const waves = buildWaves(i, leg);
    const finale = waves.find(w => w.type === 'msg' || w.type === 'boss');
    L = { run: trip || null, i: i, def: def, th: th, w: 32, h: VH / T, grid: [], busy: {}, chunks: [], items: [], enemies: [], nuts: [], shots: [], parts: [], clouds: [], haz: [],
      acorns: 0, gold: [false, false, false], time: 0, deaths: 0, kills: 0, combo: 0, comboT: 0, maxCombo: 0, scroll: 0, ft: 0, wi: 0, waves: waves, boss: null, endT: 0, final: 0,
      flightGoal: finale ? finale.t : def.len, flightLabel: '',
      slow: 0, x2: 0, freeze: 0, fury: 0, rush: 0, trauma: 0, stop: 0, dropCd: 3, shad: [], exh: 0, snd: 0,
      xp: 0, lvl: 1, need: 10 * (1 + 0.02 * i), pending: 0, picks: [], offer: null, rerolls: upg('luck').reroll, revives: upg('revive').revives, repairs: upg('hull').repair,
      skill: null, st: {}, hitBy: {}, banked: false, hudD: true, D: Math.min(1, i / 19), aval: 1 };
    for (let y = 0; y < L.h; y++) L.grid.push(new Array(32).fill(y >= GROUND_Y / T || (def.ceil && y === 0) ? '#' : '.'));
    paintGround(L);
    for (let k = 0; k < 2; k++) { const c2 = new THREE.Mesh(unit, L.chunks[0].material); c2.scale.copy(L.chunks[0].scale); c2.renderOrder = 10; world.add(c2); L.chunks.push(c2); }      // 3 copies of the 512-unit strip: the view can be up to 600 units wide
    paintSky(th); paintLayers(th);
    if (!window.LANDS[def.theme]) for (let k = 0; k < 4; k++) L.clouds.push({ x: k * 160 + Math.random() * 50, y: 22 + Math.random() * 70 * KB, v: (14 + Math.random() * 22) * Z, spr: Spr.get(def.theme === 'roofs' ? (k % 2 ? 'cloudr' : 'cloudr2') : k % 2 ? 'cloud' : 'cloud2', 9) });
    makePlayer(); L.score = 0; L.mult = 1; L.style = {}; L.slowmo = 0; L.obj = []; L.noHurt = 0; L.multi = 0; L.multiT = 0; L.syn = {};
    run('stage', L);
    view.x = 0; view.y = 0; $('boss').classList.remove('on');
  }
  function makePlayer() {
    const pk = planeOpen(save.plane) ? save.plane : 0, pi = save.pilots[save.pilot] ? save.pilot : 0, pl = C.PLANES[pk].init, pp = C.PILOTS[pi].perk;
    const bm = upg('bombs');
    const wind = L.run ? 0 : tailWind(L.i), maxhp = Math.max(2, 3 + (pl.hp || 0) + (pp.hp || 0) + upg('hull').hp + wind), tiny = !!(pp.small || pl.tiny), fly = C.PLANES[pk].fly || {};
    if (A.usePlane(pk, pi, save.hat, save.paint[pk])) { atlasMat.map.needsUpdate = true; paintFlash(); flashMat.map.needsUpdate = true; renderer.initTexture(atlasMat.map); renderer.initTexture(flashMat.map); }      // upload now, not at the first hit in the middle of the flight
    const cap = 1 + bm.cap + (pp.charge || 0) + (pl.charge || 0);
    P = { x: 40 * Z, y: YM(78), w: tiny ? 10 : 14, h: tiny ? 5 : 7, fly: fly, mvx: 0, mvy: 0, hp: maxhp, maxhp: maxhp, inv: 1.5, dead: 0, cool: 0.5, mcool: 0, dcool: 0, pop: 0, tilt: 0, ly: YM(78),
      hist: new Float32Array(128), hi: 0, weapon: gunOpen(save.weapon) ? save.weapon : planeGun(pk), wl: 1, pw: {}, mods: [], tMir: 0, shield: !!(pl.shield || pp.shield),
      charges: Math.min(cap, 1 + (pp.charge || 0) + (pl.charge || 0)), cap: cap, meter: 0, meterNeed: METER_NEED * (1 + 0.04 * L.i) / (1 + bm.charge + (pp.meter || 0)),
      tInv: 0, tMini: 0, tWing: 0, tClone: 0, orbA: 0, pk: pk, pi: pi, small: tiny,
      dmgMul: 1 + upg('power').dmg + (pp.dmg || 0), rateMul: (1 - (pp.rate || 0)) / (1 + upg('rate').rate), spd: 1 + (pp.speed || 0) + (fly.sp || 0), xpMul: 1 + upg('xp').xp + (pp.xp || 0),
      critBase: pp.crit || 0, magBase: 20 * (1 + upg('magnet').mag), invBonus: upg('revive').inv, dropLuck: upg('luck').drop + (pp.loot || 0), calm: 1 - (pp.calm || 0), evK: 1 - (pp.evade || 0),
      vampK: 0, umT: 1, umO: false, trT: 0, clT: 1, jackN: 0, pigN: 0, muz: 0, tBig: 0, shT: 0, auraT: 0, beamT: 0, hitless: true, wind: wind };
    if (pl.wl && P.weapon === planeGun(pk)) P.wl = pl.wl;      // some planes start with a stronger version of their own weapon
    Object.keys(pl).forEach(k => { if (k !== 'shield' && PU[k] && PU[k].cat === 'p') P.pw[k] = pl[k]; });      // talents a plane starts with
    if (pp.opt) P.pw.opt = (P.pw.opt || 0) + pp.opt; if (pp.kit) Object.keys(pp.kit).forEach(k => { P.pw[k] = Math.min(PU[k].max, (P.pw[k] || 0) + pp.kit[k]); });
    P.fr = 'pl_' + pk + '_' + pi + '_';
    P.dl = 0; P.face = 0; P.faceT = 0; P.evT = 0; P.evD = 0; P.evCd = 0; P.ev = ''; P.pushX = 0; P.pushY = 0; P.slowK = 1; P.vx = 0; P.vy2 = 0; P.lx = P.x; P.mom = 0; P.swT = 0; P.ox = 0; P.oy = 0; P.rot = 0; P.roll = 0; P.intro = 0; P.sticky = 0; P.wetT = 0;
    P.frs = [0, 1, 2, 3].map(d => { const a = []; for (let e = 0; e < A.poses; e++) for (let r = 0; r < 2; r++) a.push(P.fr + (d ? 'd' + d + '_' : '') + (e ? 'pose' + e + '_' : '') + r); return a; });      // [damage][face * 2 + frame]
    P.frn = [P.fr + '0', P.fr + '1'];                    // cached frame names (no string building per frame)
    P.spr = Spr.get(P.fr + '0', 30); P.bub = Spr.get('bubble', 31);
    P.buds = [0, 1, 2, 3, 4].map(() => Spr.get('buddy0', 29)); P.orbs = [0, 1, 2, 3].map(() => Spr.get('nut', 31));
    P.drone = Spr.get('drone0', 29); P.ghost = Spr.get('ghostplane', 28); P.umb = Spr.get('umbrella', 31); P.pet = Spr.get('petcloud', 29); P.mz = Spr.get('muzzle', 32); P.aura = Spr.get('aura', 27);
    P.beams = [0, 1].map(() => ({ b: Spr.get('beam', 31), h: Spr.get('beamhead', 32), len: 0, y: 0, x: 0 }));
    P.fxA = Spr.get('fx_megabeam', 33); P.fxB = Spr.get('fx_megahead', 34);
    [P.bub, P.umb, P.pet, P.mz, P.drone, P.ghost, P.aura, P.fxA, P.fxB].concat(P.buds, P.orbs, P.beams.map(q => q.b), P.beams.map(q => q.h)).forEach(s => { s.mesh.visible = false; });
  }

  // ---------------------------------------------------------------- items, XP, combo, skill meter
  const ITEM_DIM = { acorn: [11, 13], gold: [14, 16], heart: [14, 13], xp: [9, 11], honey: [16, 17], bag: [17, 17], clover: [15, 17], cookie: [16, 16] };
  const GOODIE = { honey: 'Honig: Spezial lädt auf!', bag: 'Eichelsack!', clover: 'Kleeblatt: +1 Neumischen!', cookie: 'Riesenkeks: viel Erfahrung!' };      // snacks that enemies drop
  const HALO = { w: 'halo_w', m: 'halo_m', p: 'halo_p', i: 'halo_i' };
  function flyItem(type, x, y, o) {
    const cap = !ITEM_DIM[type], d = cap ? [18, 18] : ITEM_DIM[type], shiny = cap || type === 'gold' || type === 'heart' || !!GOODIE[type], xv = o && o.v || 1;
    const it = { type: type, gi: 0, x: x, y: y, w: d[0], h: d[1], vx: shiny ? -SCROLL * 0.62 : -SCROLL, vy: 0, ph: x, pop: 0.18, home: false, age: 0, v: 1, cap: cap, spr: Spr.get(cap ? 'pk_' + type : type === 'xp' ? (xv >= 12 ? 'it_xp3' : xv >= 3 ? 'it_xp2' : 'it_xp1') : 'it_' + type, 29),
      hal: shiny ? Spr.get(cap ? HALO[PU[type].cat] : type === 'heart' ? 'halo_h' : 'halo_i', 28) : null };
    if (o) Object.assign(it, o);
    L.items.push(it); return it;
  }
  function gainAcorns(n) { const v = n * L.aval * (L.x2 > 0 ? 2 : 1); L.acorns += v; L.hudD = true;
    if (P && lv('piggy') && !P.dead && state === 'play' && (P.pigN += v) >= (24 - 4 * lv('piggy')) * (L.syn.magnetar ? 0.5 : 1)) { P.pigN = 0; for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283; shot({ f: 'star', x: pcx() - 5, y: pcy() - 5, w: 9, h: 9, vx: Math.cos(a) * 220, vy: Math.sin(a) * 220, dmg: 2 + lv('piggy'), kind: 'gold', minor: true, pierce: true }); } burst('tr_star', pcx(), pcy(), 6, 90, 0.4); SND.sfx('gold'); }
  }
  // small auto-collected acorns that pop out of enemies
  function dropAcorns(x, y, n) {
    for (let i = 0; i < n; i++) {
      if (L.items.length > 80) { gainAcorns(1); continue; }
      flyItem('acorn', x - 5 + (Math.random() - 0.5) * 10, y - 6, { home: true, vx: (30 + Math.random() * 70) * Z, vy: (-95 - Math.random() * 60) * Z });
    }
  }
  function dropXp(x, y, v) { if (L.items.length > 80) return addXp(v); flyItem('xp', x - 3, y - 3, { home: true, v: v, vx: (20 + Math.random() * 50) * Z, vy: (-80 - Math.random() * 50) * Z }); }
  function needFor(l) { return (10 + (l - 1) * 8) * (1 + 0.02 * L.i); }
  function addXp(v) {
    L.xp += v * P.xpMul * (1 + (lv('xpup')) * 0.2) * (1 + Math.min(50, L.combo) * 0.004);
    while (L.xp >= L.need) { L.xp -= L.need; L.lvl++; L.need = needFor(L.lvl); L.pending++; }
    L.hudD = true;
  }
  function addMeter(v) {
    if (P.charges >= P.cap) return;
    P.meter += v * (1 + 0.2 * lv('akku'));
    if (P.meter >= P.meterNeed) { P.meter = P.charges + 1 >= P.cap ? 0 : P.meter - P.meterNeed; P.charges++; SND.sfx('skillready'); $('bb').classList.add('rdy'); $('bb').classList.remove('ping'); void $('bb').offsetWidth; $('bb').classList.add('ping'); }
    L.hudD = true;
  }
  function stat(k, n) { L.st[k] = (L.st[k] || 0) + (n === undefined ? 1 : n); }
  // combo steps: from this many hits on the score counts x1, x2, x3, x5, x10 (acorn bonuses stay small, so the balance holds)
  const CSTEP = [[0, 1, ''], [10, 2, 'Nett!'], [25, 3, 'Super!'], [50, 5, 'Spitze!'], [100, 10, 'Nusssturm!']];
  function comboUp(n) {
    const c0 = L.combo; L.combo += n || 1; L.comboT = 2.5; if (L.combo > L.maxCombo) L.maxCombo = L.combo; L.hudD = true; let st = CSTEP[0], up1 = null;
    for (const q of CSTEP) if (L.combo >= q[0]) { st = q; if (c0 < q[0]) up1 = q; } L.mult = st[1];
    if (up1 || (L.combo > 100 && Math.floor(L.combo / 50) > Math.floor(c0 / 50))) {
      const bonus = L.combo < 25 ? 3 : L.combo < 50 ? 8 : 15, lvl = L.combo < 25 ? 1 : L.combo < 50 ? 2 : 3;
      pop(up1 ? up1[2] : 'Kombo ' + L.combo + '!', VW / 2, 74, 'big'); dropAcorns(pcx() + 30 * Z, pcy(), Math.min(bonus, 10)); if (bonus > 10) gainAcorns(bonus - 10);
      feel(0.25, 0, true); SND.sfx('combo', lvl); const c = $('combo'); c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump');
    }
  }
  // style points for good flying: v x combo step. The text pops up next to the plane
  function style(v, text, cls) { L.score += Math.round(v * L.mult); L.style[text || '-'] = (L.style[text || '-'] || 0) + 1; if (text) pop(text, pcx() + 12, pcy() - 20, cls || ''); L.hudD = true; }
  // Short pop-up words above the canvas; six elements are reused. Words never lie on top of each other: a new word moves one line up
  // (or down at the top edge); if there is no free line it takes the place of the word it would cover. At most four at a time.
  const POPS = [], POPF = { big: 16, boss: 20, gun: 13, perf: 13, myth: 15 }, POPT = { boss: 1.8, gun: 1.5, myth: 1.6 };
  function pop(text, x, y, cls) {
    const box = $('pops'); if (!box) return; if (!POPS.length) for (let i = 0; i < 6; i++) { const e = document.createElement('span'); box.appendChild(e); POPS.push({ e: e, until: 0, x: 0, y: 0, w: 0, h: 0 }); }
    cls = cls || ''; const kind = cls.indexOf('boss') >= 0 ? 'boss' : cls.split(' ')[0], f = POPF[kind] || 10, W = box.clientWidth || 600, H = box.clientHeight || 300, now = clock;
    const w = (kind === 'gun' ? 86 : Math.min(86, text.length * f / W * 100)) + 1.5, h = f * (kind === 'gun' && text.length * f > W * 0.86 ? 2.9 : 1.55) / H * 100, px = clamp(x / VW * 100, 17, 83); let py = clamp(y / VH * 100, 14, 84), slot = null;
    const live = POPS.filter(q => q.until > now), hitAt = Y => live.find(q => Math.abs(q.x - px) < (q.w + w) / 2 && Math.abs(q.y - Y) < (q.h + h) / 2);
    for (let n = 0, dir = -1; n < 5; n++) { const q = hitAt(py); if (!q) break; const to = q.y + dir * ((q.h + h) / 2 + 0.6); if (to < 13 || to > 86) { if (dir < 0 && n < 3) { dir = 1; continue; } slot = q; py = q.y; break; } py = to; if (n === 4) { const z = hitAt(py); if (z) { slot = z; py = z.y; } } }
    if (!slot) { slot = POPS.find(q => q.until <= now); if (!slot || live.length >= 4) slot = live.reduce((a, b) => a.until < b.until ? a : b, live[0]) || POPS[0]; }
    const e = slot.e; slot.until = now + (POPT[kind] || 0.85) * (save.set.calm ? 0.7 : 1) * 0.92; slot.x = px; slot.y = py; slot.w = w; slot.h = h;
    e.className = ''; e.textContent = text; e.style.left = px + '%'; e.style.top = py + '%'; void e.offsetWidth; e.className = 'on ' + cls;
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
    else if (type === 'hornet') { e.st = 0; e.tx = VW - (44 + rand() * 50) * Z; e.shoot = 0.7 + rand() * 0.8; e.spr2 = Spr.get('lane', 15); e.spr2.mesh.visible = false; }
    else if (type === 'guard') { e.guard = 7 * hpScale(); e.shoot = (1.6 + rand()) * fm; e.tx = VW - (30 + rand() * 40) * Z; }
    else if (type === 'gbug') { e.vx = -e.sp; }
    e.fm = fm; const fo = G.FOES && G.FOES[type]; if (fo && fo.init) fo.init(e, w);
    L.enemies.push(e); return e;
  }
  // Keeps the screen readable: when enough enemies are in view, the next ordinary one stays away. Its experience goes into a pot
  // that the following kills pay out, so the build grows as fast as before.
  const SHOOTER = { turret: 1, spider: 1, hogc: 1, snail: 1, bat: 1, ufo: 1, guard: 1, storm: 1, armor: 1, hornet: 1, frog: 1, wisp: 1, owlet: 1, dfly: 1, fish: 1, snowm: 1, spark: 1, crane: 1, fstar: 1, hen: 1, pigl: 1, parc: 1, mower: 1, bookw: 1, clock: 1, kettle: 1, crab: 1, puffer: 1, squid: 1, mole: 1, cactus: 1, drumr: 1, broomc: 1, lantr: 1, jackb: 1, rival: 1 };
  function feed(w) {
    const d = EN[w.type]; if (d && !w.drop && !w.elite && w.type !== 'gbug') { let all = 0, sh = 0; for (const e of L.enemies) if (!e.gone) { all++; if (SHOOTER[e.type]) sh++; } if (all >= L.def.capE || (SHOOTER[w.type] && sh >= Math.ceil(L.def.capE * 0.45))) { L.bank = (L.bank || 0) + d.xp; return null; } }
    return spawnFly(w);
  }
  function spawnBoss(kind, y) {
    const b = BOSS[kind], hp = b.hp * (L.def.bhp || 1);
    L.boss = { type: 'boss', kind: kind, def: b, x: VW + 46, y: y || YM(76), w: b.w, h: b.h, sc: 1, hp: hp, max: hp, xp: b.xp, t: 0, shoot: 2.2, summon: 5, flash: 0, life: 0, ph: 0, pop: 0, kb: 0, orb: 0, slowT: 0, elite: false, gone: false, spr: Spr.get(b.f + '0', 21), spr2: null };
    L.enemies.push(L.boss); $('bossname').textContent = b.name.replace(/^d(ie|er) /, ''); $('boss').classList.add('on'); SND.sfx('warn'); feel(0.4, 0, true); L.surprise = 1.4;
    BOSSM[kind].start(L.boss);
    return L.boss;
  }
  // ground enemies: put the feet (def.foot, px inside the frame) on the ground line
  function groundY(e) { const d = e.def; return d.foot !== undefined ? GROUND_Y - (d.foot - d.cy) / DP * e.sc - e.h / 2 : GROUND_Y - e.h; }
  function killSpr(o) { if (o.spr) { o.spr.kill(); o.spr = null; } if (o.spr2) { o.spr2.kill(); o.spr2 = null; } if (o.sb) { o.sb.kill(); o.sb = null; } }

  // ---------------------------------------------------------------- enemies: damage + death
  function flyKill(e, src) {
    if (e.gone) return; e.gone = true;
    const cx = e.x + e.w / 2, cy = e.y + e.h / 2, boss = e.type === 'boss', small = !!(e.def && e.def.small);
    boomFx(cx, cy, boss ? 2.4 : e.elite ? 1.9 : small ? 1 : 1.3); burst('spark', cx - 3, cy - 3, small ? 3 : 5, 70, 0.4);
    if (L.snd <= 0) { SND.sfx(e.elite ? 'bossdie' : 'stomp'); L.snd = 0.05; }
    if (e.type === 'balloon') part('beetle0', e.x - 8, e.y + 4, -20, -70, 1.4, 500);
    if (e.elite) { feel(0.7, 0.1, true); for (let k = 0; k < 4; k++) boomFx(cx - 14 + Math.random() * 28, cy - 10 + Math.random() * 20, 1 + Math.random() * 0.6, k * 0.09); }
    else if (small) feel(0.1, 0); else if (!boss) feel(0.32, 0.04);
    if (!boss && e.spr) { const q = part(e.spr.frame, e.spr.mesh.position.x - L.scroll - e.spr.w * e.sc / 2, -e.spr.mesh.position.y - e.spr.h * e.sc / 2, 46 + Math.random() * 40, -70 - Math.random() * 40, small ? 0.3 : 0.42, 420); q.shrink = 0.9; q.spin = -(5 + Math.random() * 7); q.spr.sc = e.sc; q.spr.flip = e.spr.flip; q.spr.mesh.renderOrder = 19; }      // knocked out: tumbles away
    if (boss) { L.slowmo = 1.1; save.trophy[e.kind] = (save.trophy[e.kind] || 0) + 1; }
    run('kill', e, src); if (G.FOES && G.FOES[e.type] && G.FOES[e.type].die) G.FOES[e.type].die(e);
    L.kills++; stat('kills'); stat('k_' + e.type); if (e.elite) stat('elites'); comboUp();
    const pot = Math.min(L.bank || 0, 1 + e.xp); L.bank = (L.bank || 0) - pot; dropXp(cx, cy, e.xp * (boss ? 1 : 2) + pot); addMeter((boss ? 1 : 1.6) * e.xp * (e.elite ? 0.6 : 1) * (boss ? 0.3 : 1));
    // acorn drops: generous, boosted by combo, luck, gold rush and the shooting-star skill
    const luck = Math.min(50, L.combo) * 0.004 + P.dropLuck + (lv('luck') >= 2 ? 0.1 : 0);
    if (e.type === 'gbug') { flyItem('bag', cx - 8, cy - 8, { vy: -90 * Z }); dropAcorns(cx, cy, 6); style(40, 'Goldkäfer!'); stat('gbugs'); SND.sfx('gold'); }
    let ac = boss ? 15 + 5 * L.def.world : e.elite ? 5 : Math.random() < (small ? 0.55 : 1) + luck ? (e.xp >= 4 ? 2 : 1) : 0;
    if (L.rush > 0) ac++; if (src && src.kind === 'sstar') ac += 2;
    if (ac) dropAcorns(cx, cy, ac);
    if (lv('vamp') && ++P.vampK >= [30, 22, 15][lv('vamp') - 1] && P.hp < P.maxhp) { P.vampK = 0; P.hp++; SND.sfx('heart'); burst('spark', pcx(), pcy(), 6, 60, 0.4); L.hudD = true; }
    if (e.type === 'dandy' && !L.noPollen) { const n = e.elite ? 8 : 5, sp = 54 * L.def.bul; for (let k = 0; k < n; k++) { const a = k / n * 6.283 + 0.4; eshot('pollen', cx, cy, Math.cos(a) * sp, Math.sin(a) * sp); } }
    if (!boss && !e.drop && cx < VW) {
      if (e.elite) flyItem(anyDrop(), cx - 9, cy - 9, { vy: -90 * Z });
      else if (L.dropCd <= 0) {
        const q = rand(), lk = 1 + (lv('luck') ? 0.3 : 0);
        if (!small && q < 0.05 * lk) { L.dropCd = 6; flyItem(anyDrop(), cx - 9, cy - 9, { vy: -90 * Z }); }
        else if (q < (small ? 0.035 : 0.15) * lk) { L.dropCd = 2.5; flyItem(['honey', 'bag', 'bag', 'clover', 'cookie', 'cookie'][Math.floor(rand() * 6)], cx - 8, cy - 8, { vy: -90 * Z }); }
      }
    }
    if (lv('popcorn') && !(src && src.pop)) for (let k = 0, n = 2 + lv('popcorn') * 2; k < n; k++) { const a = k / n * 6.283 + rand(); const q = shot({ f: 'popc', x: cx - 3, y: cy - 3, w: 7, h: 7, vx: Math.cos(a) * 170, vy: Math.sin(a) * 170, dmg: 1.2, life: 0.55, minor: true, kind: 'pop' }); if (q) q.pop = true; }
    if (e.drop === 'gold') { if (!L.gold[e.gi]) flyItem('gold', cx - 6, cy - 6, { gi: e.gi }); }
    else if (e.drop) flyItem(e.drop, cx - 6, cy - 6);
    killSpr(e);
    if (boss) {
      if (BOSSM[e.kind] && BOSSM[e.kind].end) BOSSM[e.kind].end(e);
      L.boss = null; L.endT = 2.6; $('boss').classList.remove('on'); stat('bosses'); SND.sfx('bossdie');
      for (let k = 0; k < 7; k++) { boomFx(cx - 24 + Math.random() * 48, cy - 16 + Math.random() * 32, 1 + Math.random(), k * 0.12); burst('spark', cx - 16 + Math.random() * 32, cy - 10 + Math.random() * 20, 6, 110, 0.9); }
      feel(0.9, 0.14, true); L.noPollen = true;
      for (let i = 0; i < L.enemies.length; i++) flyKill(L.enemies[i]);
      L.noPollen = false; clearShots();
    }
  }
  function anyDrop() { const ids = Object.keys(PU).filter(id => PU[id].drop > 0 && pickOpen(id)); let t = 0; ids.forEach(id => { t += PU[id].drop; }); let x = rand() * t; for (const id of ids) { x -= PU[id].drop; if (x <= 0) return id; } return 'rain'; }
  // dmg: raw damage; src: the shot that caused it (optional); crit: allow lucky hits
  function hitEnemy(e, dmg, src, crit) {
    if (e.gone) return;
    if (crit) { const c = P.critBase + lv('crit') * 0.1; if (c > 0 && rand() < c) { dmg *= 3; if (L.syn.crystal && e.slowT > 0) for (let k = 0; k < 3; k++) { const a = rand() * 6.283; shot({ f: 'icicle', x: e.x + e.w / 2 - 6, y: e.y + e.h / 2, w: 12, h: 4, vx: Math.cos(a) * 260, vy: Math.sin(a) * 260, dmg: 1, life: 0.4, minor: true, kind: 'ice', raw: false }); } const q = part('critfx', e.x + e.w / 2 - 5, e.y - 6, 0, -30, 0.35, 0); q.shrink = 1; if (L.snd <= 0) { SND.sfx('crit'); L.snd = 0.05; } feel(0.08, 0); } }
    if (!e.seen1) { e.seen1 = true; if (lv('eagle')) { dmg *= 1 + 1.5 * lv('eagle'); part('critfx', e.x + e.w / 2 - 5, e.y - 6, 0, -30, 0.35, 0).shrink = 1; } }
    if (e.type === 'boss' && e.life > BOSS_TIRE) dmg *= 1 + (e.life - BOSS_TIRE) * 0.05;      // a tired boss takes more and more damage: no endless fights
    if (e.lock > 0) { e.flash = 0.04; return; }           // a boss between two phases cannot be hurt
    if (e.floor && e.hp - dmg < e.floor) dmg = Math.max(0, e.hp - e.floor);
    e.hp -= dmg; e.flash = 0.09; if (save.set.dmg && dmg >= 0.5) dmgText(e, dmg); if (!(e.pop > 0.06)) e.pop = 0.18; e.kb = e.type === 'boss' ? 1.5 : 3;
    if (e.hp <= 0) flyKill(e, src);
  }
  // optional damage numbers
  function dmgText(e, d) { if (L.parts.length > 100 || e.dt0 > 0) return; e.dt0 = 0.09; const t = String(Math.max(1, Math.round(d))); for (let i = 0; i < t.length && i < 4; i++) part('dg' + t[i], e.x + e.w / 2 - t.length * 2 + i * 4, e.y - 5, 0, -34, 0.5, 40); }
  function clearShots() { for (const s of L.shots) { part('puff', s.x, s.y, 0, -10, 0.25); s.spr.kill(); } L.shots.length = 0; }
  function blast(dmg) {
    clearShots(); L.noPollen = true;
    for (let i = 0; i < L.enemies.length; i++) { const e = L.enemies[i]; if (e.x < VW + 4) hitEnemy(e, dmg * P.dmgMul * hpScale()); }
    L.noPollen = false; flashFx('go'); SND.sfx('bomb'); feel(0.8, 0.1);
    for (let k = 0; k < 10; k++) burst('spark', 20 + Math.random() * (VW - 40), YM(30 + Math.random() * 100), 3, 90, 0.6);
  }
  function flyHurt(src) {
    const p = P;
    if (p.inv > 0 || p.tInv > 0 || p.tBig > 0 || p.dead || L.endT > 0 || (L.skill && (L.skill.id === 'sk_dash' || L.skill.id === 'sk_bubble' || L.skill.inv))) return;
    if (p.evT > 0) { run('dodged', src); return; }
    stat('hits'); L.noHurt = 0; L.hitBy[src || '?'] = (L.hitBy[src || '?'] || 0) + 1;      // what hurt the player (balancing / tests only)
    if (p.shield) { p.shield = false; p.shT = (lv('reshield') >= 2 ? 13 : 20) * (L.syn.fortress ? 0.55 : 1); p.inv = 1.2 + p.invBonus; burst('puff', pcx(), p.y, 8, 90, 0.4); SND.sfx('shield'); feel(0.2, 0.03); return; }
    p.hp = Math.max(0, p.hp - 1 - (L.run ? Math.floor(L.run.n / 12) : 0)); p.hitless = false;      // endless flight: every round around the world hits one heart harder
    p.inv = 1.6 + p.invBonus; burst('shard', pcx(), pcy(), 6, 80, 0.4, 300); boomFx(pcx(), pcy(), 1); feel(0.55, 0.09, true); p.pop = 0.18; L.combo = 0; L.hudD = true;
    if (p.hp <= 1 && L.repairs > 0) { L.repairs--; p.hp++; toast('Notreparatur!', 1.6); SND.sfx('heart'); burst('spark', pcx(), pcy(), 8, 70, 0.5); }
    if (p.hp <= 0) {
      if (L.revives > 0) { L.revives--; p.hp = Math.min(p.maxhp, upg('revive').hearts); p.inv = 3 + p.invBonus; blast(6); toast('Schutzengel!', 1.8); SND.sfx('heart'); }
      else { p.dead = 1.3; p.vy = -70 * Z; L.deaths++; SND.sfx('die'); if (L.skill) endSkill(); }
    } else SND.sfx('hurt');
    run('hurt', src);
  }

  // ---------------------------------------------------------------- power-ups (64)
  function pickup(id) {
    const p = P, d = PU[id]; if (!d || !p) return false;
    let note = '';
    if (d.cat === 'w') { p.weapon = id; note = ''; }           // never happens in a flight: only for tests
    else if (d.cat === 'm') {                                // conversion: the same main weapon in a new shape
      if (lv(id) >= d.max) { gainAcorns(5); note = ' (max) +' + 5 * L.aval + ' Eicheln'; }
      else { p.pw[id] = lv(id) + 1; p.mods = p.mods.filter(q => q !== id).concat(id); note = lv(id) > 1 ? ' – Stufe ' + lv(id) : ''; pop(G.gunName() + '!', VW / 2, 62, 'gun'); burst('tr_star', pcx() + 12, pcy(), 14, 140, 0.6); boomFx(pcx() + 14, pcy(), 0.8); p.cool = Math.max(p.cool, 0.25); }
    }
    else if (G.USE[id]) note = G.USE[id]() || '';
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
    else if (id === 'mini') { p.tMini = 12; p.tBig = 0; }
    else if (id === 'wing') p.tWing = 12;
    else if (id === 'freeze') { L.freeze = 4; SND.sfx('freeze'); flashFx('quick'); }
    else if (id === 'fury') L.fury = 8;
    else if (id === 'clone') p.tClone = 10;
    else if (id === 'goldrush') L.rush = 10;
    else if (id === 'giant') { p.tBig = 8; p.tMini = 0; feel(0.4, 0.05, true); }
    else if (id === 'wand') { const n = L.shots.length; for (const s of L.shots) { if (L.items.length < 70) flyItem('acorn', s.x - 3, s.y - 4, { home: true, vx: 20, vy: -70 * Z }); part('tr_star', s.x, s.y, 0, -20, 0.4, 0); s.spr.kill(); } L.shots.length = 0; if (n < 5) dropAcorns(pcx() + 30, pcy(), 6); flashFx('quick'); }
    else if (id === 'party') for (let k = 0; k < 3; k++) spawnFly({ type: 'balloon', y: YM(46 + k * 32), drop: anyDrop() });
    else if (id === 'chest') { const got = []; for (let k = 0; k < 2; k++) { const c = Object.keys(PU).filter(q => PU[q].cat === 'p' && q !== 'shield' && lv(q) < PU[q].max && pickOpen(q)), q = c[Math.floor(rand() * c.length)]; if (q) { p.pw[q] = lv(q) + 1; got.push(PU[q].name); } } note = ': ' + (got.join(' + ') || 'Eicheln'); if (!got.length) gainAcorns(20); burst('spark', pcx(), pcy(), 14, 110, 0.7); }
    p.pop = 0.18; feel(0.15, 0); if (d.r >= 3 || d.cat === 'i' || d.cat === 'm') L.glee = 0.9; checkSyn();
    toast(d.name + note, 1.4); SND.sfx('powerup'); L.hudD = true;
    return true;
  }

  // ---------------------------------------------------------------- synergies: two power-ups that become more together (data: C.SYNERGIES)
  const has = (ids, extra) => ids.split('|').some(id => id === extra || P.weapon === id || lv(id) > 0);      // 'a|b': either one will do
  function checkSyn() {
    for (const q of C.SYNERGIES) {
      const on = has(q.need[0]) && has(q.need[1]); if (on && !L.syn[q.id]) { pop(q.name + '!', VW / 2, 92, 'myth'); toast('Synergie: ' + q.name, 2.4); SND.sfx('synergy'); burst('tr_star', pcx(), pcy(), 14, 130, 0.7); if (!save.syn[q.id]) { save.syn[q.id] = true; stat('syn'); } }
      L.syn[q.id] = on;
    }
  }
  const synOf = id => C.SYNERGIES.find(q => !L.syn[q.id] && q.need.some(l => l.split('|').indexOf(id) >= 0) && has(q.need[0], id) && has(q.need[1], id));

  // ---------------------------------------------------------------- player weapons
  // Every weapon level, "Mehr Wumms" and "Riesen-Schüsse" makes the shots visibly bigger: ten native sizes per shot, the strong ones glow.
  const TIERED = {}; A.shots.forEach(k => { TIERED[k] = 1; });
  function shotTier(o) { const pts = (o.pts !== undefined ? o.pts : P.wl - 1) + lv('power') + 2 * lv('big'); return clamp(1 + (o.minor ? Math.floor(pts / 2) : pts) + (o.jack ? 5 : 0), 1, 10); }
  // o.vx / o.vy are original-scale speeds (176-unit view); they are scaled by Z here
  function shot(o) {
    if (L.nuts.length >= (o.minor ? 105 : 150)) return null;      // helper shots (friends, drone, rear gun) give way first
    const p = P, big = lv('big'), f = o.f || 'nut', tiered = TIERED[f] && !o.raw, tr = tiered ? shotTier(o) : 1, bs = tiered ? 1 + 0.07 * (tr - 1) + 0.12 * big : 1 + 0.3 * big, w = (o.w || 6) * bs, h = (o.h || 6) * bs;
    const n = { x: o.x, y: o.y - (h - (o.h || 6)) / 2, w: w, h: h, vx: (o.vx || 0) * Z, vy: (o.vy || 0) * Z, dmg: (o.dmg || 1), t: 0, kind: o.kind || '', pierce: !!o.pierce, pl: 0, bn: 0, hits: null, rehit: (o.rehit || 0) / Z, rt: 0,
      o: o, minor: !!o.minor, life: o.life || 0, ph: o.ph || 0, by: o.by || 0, rot: f === 'nut', back: false, gone: false, sweep: !!o.sweep, ice: !!o.ice, raw: !!o.raw, bp: o.bp || 0, spr: Spr.get(tiered ? f + '_' + tr : f, 25), line: null, tr: 0, trt: 0, pop: false, split: 0 };
    if (!n.raw) {
      n.dmg *= p.dmgMul * (1 + 0.25 * lv('power')) * (1 + 0.15 * big) * (p.wl > 3 ? 1 + 0.3 * (p.wl - 3) : 1);
      n.pl = lv('pierce'); if (n.kind === '' || n.kind === 'ice' || n.kind === 'zap') n.bn = lv('ricochet');
    }
    n.spr.sc = (o.sc || 1) * (tiered ? 1 : bs); if (!n.raw && !o.minor) n.tr = lv('crit') ? 1 : lv('pierce') ? 2 : lv('ricochet') ? 3 : lv('power') > 1 ? 4 : 0; if (n.pierce || n.pl > 0) n.hits = [];
    if (VOLLEY && !o.minor && !o.raw) VOLLEY.push(n);
    L.nuts.push(n); return n;
  }
  let VOLLEY = null;                                       // shots of the volley being fired right now, for the conversions
  function volley(x, y, own) { const v = VOLLEY = [], cd = fireFrom(x, y, true); VOLLEY = null; G.remodel(v, x, y, cd, own); return cd; }
  const PAT3 = [[0], [-4, 4], [-6, 0, 6]], wlv = () => Math.min(3, P.wl);
  // returns the weapon's base cooldown; main = false: helper shot (glow-worm, wing friends)
  function fireFrom(x, y, main) {
    const p = P, wl = Math.min(3, p.wl), k = wl - 1, gp = 1 + 0.12 * (shotTier({}) - 1);      // rows spread out as the shots grow
    if (!main) { shot({ x: x, y: y, vx: 265, minor: true }); return 0; }
    if (G.GUNS[p.weapon]) return G.GUNS[p.weapon](x, y, wl, gp);      // js/arsenal.js
    switch (p.weapon) {
      case 'spread': (wl === 1 ? [-0.16, 0, 0.16] : wl === 2 ? [-0.28, -0.14, 0, 0.14, 0.28] : [-0.42, -0.28, -0.14, 0, 0.14, 0.28, 0.42]).forEach(a => shot({ x: x, y: y, vx: Math.cos(a) * 260, vy: Math.sin(a) * 260 })); return 0.3;
      case 'laser': if (L.syn.prism) [-0.32, 0.32].forEach(a => shot({ f: 'laser', x: x, y: y + 1, w: 14, h: 3, vx: Math.cos(a) * 420, vy: Math.sin(a) * 420, pierce: true, dmg: 0.7 })); (wl === 1 ? [0] : wl === 2 ? [-4, 4] : [-7, 0, 7]).forEach(o => shot({ f: 'laser', x: x, y: y + 1 + o * gp, w: 14, h: 3, vx: 420, pierce: true })); return 0.26;
      case 'wave': (wl === 1 ? [0] : wl === 2 ? [0, Math.PI] : [0, Math.PI, -1]).forEach(ph => shot({ f: 'wave', x: x, y: y - 1, w: 8, h: 8, vx: 205, dmg: 2, kind: ph === -1 ? 'heavy' : 'wave', ph: ph, by: y - 1 })); return 0.34;
      case 'boom': (wl === 1 ? [0] : wl === 2 ? [-0.3, 0.3] : [-0.45, 0, 0.45]).forEach(a => shot({ f: 'boomr', x: x, y: y - 1, w: 8, h: 7, vx: Math.cos(a) * 260, vy: Math.sin(a) * 260, kind: 'boom', pierce: true, dmg: 1.6, rehit: L.syn.poison ? 0.22 : 0 })); return 0.5;
      case 'fire': for (let q = 0; q < wl; q++) { const a = (rand() - 0.5) * 0.5; shot({ f: 'flame', x: x - 2, y: y, w: 7, h: 6, vx: Math.cos(a) * 200, vy: Math.sin(a) * 200, kind: 'flame', life: 0.46, pierce: true }); } return 0.085;
      case 'double': shot({ x: x, y: y, vx: 275 }); shot({ x: x - 8, y: y - 4, vx: 195, vy: -195 }); if (wl > 1) shot({ x: x - 8, y: y + 4, vx: 195, vy: 195 }); if (wl > 2) { shot({ x: x, y: y - 5 * gp, vx: 275 }); shot({ x: x, y: y + 5 * gp, vx: 275 }); } return 0.2;
      case 'bubble': (wl === 1 ? [0] : wl === 2 ? [-9, 9] : [-14, 0, 14]).forEach(o => shot({ f: 'bub', x: x, y: y - 2 + o * gp, w: 10, h: 10, vx: 130, dmg: 3, kind: 'heavy' })); return 0.42;
      case 'star': { const n = wl === 1 ? 3 : wl === 2 ? 5 : 8; for (let q = 0; q < n; q++) { const a = n === 8 ? q * Math.PI / 4 : (q - (n - 1) / 2) * (n === 3 ? 1.2 : 0.7); shot({ f: 'star', x: x - 6, y: y - 2, w: 9, h: 9, vx: Math.cos(a) * 220, vy: Math.sin(a) * 220, dmg: 1.5 }); } if (wl > 2) shot({ f: 'star', x: x - 2, y: y - 2, w: 9, h: 9, vx: 250, dmg: 1.5 }); return 0.3; }
      case 'cherry': shot({ x: x, y: y - 3, vx: 275, dmg: 0.8 + 0.4 * wl }); shot({ x: x, y: y + 3, vx: 275, dmg: 0.8 + 0.4 * wl }); for (let q = 0; q < wl; q++) shot({ f: 'cherryb', x: x - 6, y: y - 2, w: 7, h: 7, vx: 120 + q * 60, vy: -100, kind: 'cherry', dmg: 3 }); return 0.36;
      case 'ice': PAT3[k].forEach(o => shot({ f: 'icicle', x: x, y: y + 1 + o * gp, w: 12, h: 4, vx: 300, kind: 'ice', ice: true, dmg: 1.1 })); return 0.24;
      case 'lightning': shot({ f: 'zap', x: x, y: y + 1, w: 14, h: 4, vx: 430, kind: 'zap', dmg: 1.6 * (1 + 0.6 * k) }); if (L.snd <= 0) { SND.sfx('zap'); L.snd = 0.12; } return 0.32;
      case 'saw': PAT3[k].forEach(o => shot({ f: 'sawb', x: x - 2, y: y - 4 + o * 2.4 * gp, w: 13, h: 13, vx: 95, kind: 'saw', pierce: true, rehit: 0.24, dmg: 1.3 })); return 0.72;
      case 'shotgun': { const n = 5 + wl * 2; for (let q = 0; q < n; q++) { const a = (rand() - 0.5) * 0.95, s = 260 + rand() * 90; shot({ f: 'confetti' + (q % 4), x: x - 2, y: y + 1, w: 5, h: 5, vx: Math.cos(a) * s, vy: Math.sin(a) * s, kind: 'conf', life: 0.4 + rand() * 0.08, dmg: 1.15 }); } return 0.44; }
      case 'yoyo': { const own = Math.abs(y - pcy() + 2.5) < 1 ? 0 : 1; if (L.nuts.some(n => n.kind === 'yoyo' && n.own === own)) return 0.12; (wl === 1 ? [0] : wl === 2 ? [-15, 15] : [-26, 0, 26]).forEach(o => { const n = shot({ f: 'yoyo', x: x, y: y - 4, w: 13, h: 13, kind: 'yoyo', pierce: true, rehit: 0.19, dmg: 1.1, ph: o }); if (n) { n.own = own; n.line = Spr.get('string', 24); } }); return 0.3; }
      case 'vortex': (wl < 3 ? [0] : [-20, 20]).forEach(o => shot({ f: 'vortex', x: x, y: y - 6 + o, w: 16, h: 16, vx: 72, kind: 'vortex', pierce: true, rehit: 0.2, dmg: 0.9 + 0.35 * k, life: L.boss ? 2.8 : 1.7, back: false })); return 1.25;
      case 'melon': (wl === 1 ? [0] : wl === 2 ? [-45, 45] : [-70, 0, 70]).forEach(o => { const n = shot({ f: 'melon', x: x, y: y - 4, w: 13, h: 12, vx: 175, vy: o, kind: 'melon', dmg: 3.2, life: L.boss ? 1.4 : 0.75 }); if (n) n.split = 5 + wl; }); return 0.72;
      case 'horn': shot({ f: 'horn', x: x - 2, y: y - 8, w: 9, h: 22, vx: 210, kind: 'horn', pierce: true, dmg: 1.7 + 0.8 * k, life: L.boss ? 1.7 : 0.62, sweep: true }); return 0.5;
      case 'honey': (wl === 1 ? [0] : wl === 2 ? [-28, 28] : [-34, 0, 34]).forEach(o => shot({ f: 'honeyb', x: x, y: y - 2, w: 10, h: 9, vx: 205, vy: o, kind: 'honey', dmg: 2.4 })); return 0.36;
      case 'pfly': (wl === 1 ? [-60, 60] : wl === 2 ? [-90, 0, 90] : [-120, -45, 45, 120]).forEach(o => { const n = shot({ f: 'pflyb', x: x, y: y - 2, w: 11, h: 7, vx: 210, vy: o, kind: 'pfly', dmg: 1.25, sweep: !!L.syn.tornado }); if (n && L.syn.tornado) n.pl++, n.hits = n.hits || []; }); return 0.42;
      case 'ember': PAT3[k].forEach(o => shot({ f: 'emberb', x: x, y: y - 1 + o * 1.5 * gp, w: 11, h: 9, vx: 235, kind: 'ember', dmg: 1.3 })); return 0.4;
      case 'beam': return 0.1;                             // handled as a continuous beam in updBeam()
      default: PAT3[k].forEach(o => { const n = shot({ x: x, y: y + o * gp, vx: 275 }); if (n && L.syn.boomnut) { n.aoe = 20; } }); return 0.2;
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
  const BHIT = { x: 0, y: 0, w: 4, h: 4, vx: 1, vy: 0, dmg: 0, kind: 'beam', pierce: true };      // stand-in shot: lets conversions work on beam hits
  // continuous rainbow beam: one per emitter (plane and, while active, its mirror clone)
  function updBeam(dt) {
    const p = P, on = p.weapon === 'beam' && !p.dead && L.endT <= 0, wl = Math.min(3, p.wl), hh = Math.min(12, 2 + p.wl + (lv('power') + 2 * lv('big')) * 0.7), pl = lv('pierce');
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
        for (const e of stops) { if (p.mods.length) { BHIT.dmg = dmg; BHIT.x = e.x - 2; BHIT.y = cy - 2; G.modHit(BHIT, e); } hitEnemy(e, e.type === 'armor' && !e.open && !pl ? dmg * 0.3 : dmg, null, true); }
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
    sk_rainbow: { tick: 4.5, bTick: 0.45 },
    // d / b: damage per hit (normal / boss %), further keys belong to the skill
    sk_tornado: { d: 8, b: 2.3 }, sk_sonic: { d: 14, b: 3.2 }, sk_thermal: { d: 9, b: 0.55 }, sk_tractor: { d: 6, b: 0.52 }, sk_bombs: { d: 13, b: 0.55 },
    sk_balloons: { d: 11, b: 0.34 }, sk_bigrocket: { d: 45, b: 16 }, sk_squad: { d: 6, b: 0.28 }, sk_tide: { d: 11, b: 2.2 }, sk_flock: { d: 9, b: 0.5 },
    sk_thunder: { d: 14, b: 0.65 }, sk_emp: { d: 14, b: 5 }, sk_ghost: { d: 26, b: 0.55 }, sk_slash: { d: 18, b: 1.25 }, sk_genie: { d: 20, b: 1.35 },
    sk_pumpkin: { d: 13, b: 0.62 }, sk_ghosttrain: { d: 16, b: 0.9 }, sk_torpedo: { d: 16, b: 0.9 }, sk_foam: { d: 5, b: 0.3 }, sk_dragonfire: { d: 7, b: 0.175 }
  };
  // ---- the 20 newer skills. start(s) once, upd(s, dt, act) every step (act < 0 = wind-up), draw(s, c0, time), end(s).
  // Most of them only launch special shots (raw = not changed by upgrades); SHOTK holds the flight paths of those shots.
  const rnd = (a, b) => a + Math.random() * (b - a);
  function sks(s, f, x, y, w, h, vx, vy, o) { const n = shot(Object.assign({ f: f, x: x, y: y, w: w, h: h, vx: vx, vy: vy, dmg: s.k.d * s.dmg, bp: s.k.b, pierce: true, raw: true, sweep: true }, o || {})); if (n) { n.free = !!(o && o.free); n.aoe = o && o.aoe || 0; n.grow = o && o.grow || 0; n.v0 = n.vx; n.y0 = n.y; } return n; }
  function every(s, key, dt, gap) { s[key] = (s[key] || 0) - dt; if (s[key] > 0) return false; s[key] = gap; return true; }
  function foes() { return L.enemies.filter(e => !e.gone && e.x < VW - 6 && e.x + e.w > 0); }
  function anyFoe(bossFirst) { if (bossFirst && L.boss && !L.boss.gone) return L.boss; const f = foes(); return f.length ? f[Math.floor(Math.random() * f.length)] : null; }
  function area(x, y, r, dmg, bp) { for (const e of L.enemies.slice()) if (!e.gone && e.x < VW + 4 && Math.hypot(clamp(x, e.x, e.x + e.w) - x, clamp(y, e.y, e.y + e.h) - y) < r) skHit(e, dmg, bp); eatShots(q => Math.hypot(q.x - x, q.y - y) < r); }
  function thud(g) { if (L.snd <= 0) { SND.sfx('stomp'); L.snd = g || 0.08; } }
  function skSpr(s, key, frame, order) { if (!s.sp) s.sp = {}; return s.sp[key] || (s.sp[key] = Spr.get(frame, order)); }
  const SHOTK = {
    honey(n, dt) { n.vy += 60 * Z * dt; n.x += n.vx * dt; n.y += n.vy * dt; if (n.y + n.h > GROUND_Y) n.gone = true; },
    pfly(n, dt) {                                          // little paper planes: glide out, then look for a target
      if (n.t > 0.22) { let best = null, bd = 1e9; for (const e of L.enemies) { if (e.gone || e.x > VW || e.x + e.w < n.x - 20) continue; const d = Math.hypot(e.x - n.x, (e.y - n.y) * 1.4); if (d < bd) { bd = d; best = e; } } const sp = (L.syn.tornado ? 330 : 255) * Z; if (best) { const tx = best.x + best.w / 2 - n.x - n.w / 2, ty = best.y + best.h / 2 - n.y - n.h / 2, l = Math.hypot(tx, ty) || 1, k = Math.min(1, dt * 7); n.vx += (tx / l * sp - n.vx) * k; n.vy += (ty / l * sp - n.vy) * k; } else { n.vx += (sp - n.vx) * dt * 3; n.vy *= 1 - dt * 3; } }
      n.x += n.vx * dt; n.y += n.vy * dt;
    },
    tornado(n, dt) { n.x += n.vx * dt; n.y = n.y0 + Math.sin(n.t * 2.6 + n.ph) * 18; const cx = n.x + n.w / 2, cy = n.y + n.h / 2; for (const e of L.enemies) { if (e.gone || e.type === 'boss' || e.def.ground || e.elite) continue; const dx = cx - e.x - e.w / 2, dy = cy - e.y - e.h / 2, l = Math.hypot(dx, dy); if (l < 95 && l > 5) { e.x += dx / l * 90 * dt; e.y += dy / l * 90 * dt; if (e.by !== undefined) e.by += dy / l * 90 * dt; } } n.spr.set('fx_tornado' + (Math.floor(n.t * 12) % 2)); },
    gust(n, dt) { n.x += n.vx * dt + Math.sin(n.t * 7 + n.ph) * 30 * dt; n.y += n.vy * dt; for (const e of L.enemies) if (!e.gone && e.type !== 'boss' && !e.def.ground && hit(n, e)) { e.y = Math.max(topY(), e.y - 150 * dt); if (e.by !== undefined) e.by = Math.max(topY(), e.by - 150 * dt); } },
    fall(n, dt) { n.vy += 330 * dt; n.x += n.vx * dt; n.y += n.vy * dt; if (n.y + n.h > GROUND_Y) n.gone = true; },
    rise(n, dt) { n.y += n.vy * dt; n.x += (n.vx + Math.sin(n.t * 3 + n.ph) * 26) * dt; const b = L.boss; if (b && !b.gone) n.x += clamp(b.x + b.w / 2 - n.x, -70, 70) * dt; },
    seek(n, dt) { if (!n.tg || n.tg.gone) n.tg = anyFoe(false); if (n.t > 0.35 && n.tg) { const dx = n.tg.x + n.tg.w / 2 - n.x - n.w / 2, dy = n.tg.y + n.tg.h / 2 - n.y - n.h / 2, l = Math.hypot(dx, dy) || 1, k = Math.min(1, dt * 7); n.vx += (dx / l * 380 - n.vx) * k; n.vy += (dy / l * 380 - n.vy) * k; } n.x += n.vx * dt; n.y += n.vy * dt; },
    hop(n, dt) { n.vy += 520 * dt; n.x += n.vx * dt; n.y += n.vy * dt; if (n.y + n.h > GROUND_Y) { n.y = GROUND_Y - n.h; n.vy = -Math.abs(n.vy) * 0.6 - 150; thud(0.12); part('puff', n.x + n.w / 2 - 4, GROUND_Y - 6, -30, -10, 0.3, 0); } if (n.x + n.w > VW && n.vx > 0 || n.x < 0 && n.vx < 0) n.vx = -n.vx; },
    torp(n, dt) { n.vx += 420 * dt; n.x += n.vx * dt; n.y = n.y0 + Math.sin(n.t * 7 + n.ph) * 12 + n.vy * n.t; if (Math.random() < dt * 22) part('bubp', n.x - 4, n.y + 2, -20, -20, 0.4, 0); },
    foam(n, dt) { n.vx *= 1 - dt * 1.4; n.vy *= 1 - dt * 1.4; n.x += (n.vx - 8) * dt; n.y += (n.vy + Math.sin(n.t * 2 + n.ph) * 8) * dt; },
    flame(n, dt) { n.x += n.vx * dt; n.y += n.vy * dt; n.spr.set('fx_fire' + (n.t < 0.16 ? 0 : n.t < 0.42 ? 1 : 2)); }
  };
  const SKX = {
    sk_tornado: { upd(s, dt, act) { if (act >= 0 && s.n < 2 && every(s, 'a', dt, 0.7)) { sks(s, 'fx_tornado0', pcx() + 6, YM(s.n ? 40 : 96) - 33, 34, 66, 78, 0, { kind: 'tornado', rehit: 0.3, life: 5, free: true, ph: s.n * 2, sc: 1.25 }); s.n++; } if (every(s, 'b', dt, 0.05)) part('dust', rnd(0, VW), rnd(30, GROUND_Y), 160, -20, 0.4, 0); } },
    sk_sonic: { upd(s, dt, act) { if (act >= 0 && s.n < 5 && every(s, 'a', dt, 0.2)) { sks(s, 'fx_sonic', pcx(), pcy() - 32, 14, 64, 330, 0, { kind: 'sonic', free: true, life: 2.4, grow: 1.6 }); s.n++; feel(0.35, 0.02); thud(); } } },
    sk_thermal: { upd(s, dt, act) { if (act < 0) return; if (every(s, 'a', dt, 0.07)) { const e = s.n++ % 2 ? anyFoe(true) : null; sks(s, 'fx_gust' + (s.n % 2), (e ? e.x + e.w / 2 : rnd(30, VW)) - 11, GROUND_Y - 4, 22, 22, 0, -210, { kind: 'gust', life: 2, ph: rnd(0, 6) }); } if (every(s, 'b', dt, 0.09)) { const q = part('fx_feather', rnd(0, VW), GROUND_Y, rnd(-20, 20), -190, 1, 0); q.spin = rnd(-5, 5); } } },
    sk_tractor: {
      upd(s, dt, act) {
        if (s.mx === undefined) { s.mx = VW * 0.45; s.my = -34; } s.my += ((s.t > s.wind + s.dur - 0.4 ? -50 : 30) - s.my) * Math.min(1, dt * 6);
        const t = L.boss && !L.boss.gone ? L.boss : foes().sort((a, b) => Math.abs(a.x - s.mx) - Math.abs(b.x - s.mx))[0], tx = t ? t.x + t.w / 2 : VW * 0.6 + Math.sin(s.t * 2) * 90; s.mx += clamp(tx - s.mx, -260 * dt, 260 * dt); s.on = act > 0.1 && s.t < s.wind + s.dur - 0.4;
        if (!s.on) return; const tick = every(s, 'a', dt, 0.12);
        for (const e of L.enemies.slice()) { if (e.gone || Math.abs(e.x + e.w / 2 - s.mx) > 30 + e.w / 2 || e.x > VW) continue; if (e.type !== 'boss' && !e.def.ground) { e.y -= 60 * dt; if (e.by !== undefined) e.by -= 60 * dt; } if (tick) { skHit(e, s.k.d * s.dmg, s.k.b); if (e.gone && L.items.length < 60) flyItem('acorn', e.x, e.y, { home: true, vx: 20, vy: -60 }); } }
        eatShots(q => Math.abs(q.x - s.mx) < 32 && q.y > 30); if (tick) part('tr_star', s.mx + rnd(-24, 24), rnd(60, GROUND_Y), 0, -130, 0.5, 0);
      },
      draw(s, c0, time) { const m = skSpr(s, 'm', 'fx_mother', 36), r = skSpr(s, 'r', 'fx_ray', 23); m.mid(c0 + s.mx, s.my + Math.sin(time * 5) * 2); m.sc = 1; r.mesh.visible = !!s.on; r.sy = (GROUND_Y - s.my - 8) / 128 * 1; r.sx = 1.25 + Math.sin(time * 30) * 0.05; r.mid(c0 + s.mx, (s.my + 12 + GROUND_Y) / 2); }
    },
    sk_bombs: { upd(s, dt, act) { if (act >= 0 && every(s, 'a', dt, 0.085)) { const b = L.boss, u = (s.n * 0.093) % 1, x = b && s.n % 2 ? b.x + rnd(0, b.w) - 6 : 40 + u * (VW - 50); s.n++; sks(s, 'fx_bomb', x, -14, 13, 17, 0, 90, { kind: 'fall', pierce: false, aoe: 34, life: 4 }); } } },
    sk_balloons: { upd(s, dt, act) { if (act >= 0 && every(s, 'a', dt, 0.07)) { s.n++; const e = s.n % 2 ? anyFoe(true) : null; sks(s, 'fx_ball' + s.n % 3, (e ? e.x : rnd(40, VW)) - 8 + rnd(-14, 14), GROUND_Y - 6, 15, 18, 0, -rnd(105, 170), { kind: 'rise', pierce: false, aoe: 24, life: 2.6, ph: rnd(0, 6) }); } } },
    sk_bigrocket: {
      start(s) { s.inv = true; }, upd(s, dt, act) {
        if (act < 0) { s.rx = pcx() - 10; s.ry = pcy(); return; } const t = L.boss && !L.boss.gone ? L.boss : foes().sort((a, b) => b.hp - a.hp)[0], tx = t ? t.x + t.w / 2 : VW * 0.7, ty = t ? t.y + t.h / 2 : YM(80);
        s.v = Math.min(520, (s.v || 40) + 520 * dt); const dx = tx - s.rx, dy = ty - s.ry, l = Math.hypot(dx, dy) || 1; if (s.bang) return; s.rx += dx / l * s.v * dt; s.ry += dy / l * s.v * dt; s.ra = -Math.atan2(dy, dx);
        if (every(s, 'a', dt, 0.03)) { part('fx_fire0', s.rx - 38, s.ry - 10, -120, rnd(-20, 20), 0.3, 0).shrink = 0.8; part('puff', s.rx - 42, s.ry - 6, -60, rnd(-30, 30), 0.5, 0); }
        if (l < 16 || act > 1.7) { s.bang = true; for (let k = 0; k < 15; k++) { const a = k * 2.4, r = 12 + k * 9; boomFx(s.rx + Math.cos(a) * r, s.ry + Math.sin(a) * r, 2.2, k * 0.03); } burst('tr_fire', s.rx, s.ry, 18, 220, 0.8); area(s.rx, s.ry, 175, s.k.d * s.dmg, s.k.b); feel(1, 0.16, true); SND.sfx('bomb'); s.t = Math.max(s.t, s.wind + s.dur - 0.4); }
      }, draw(s, c0) { const r = skSpr(s, 'r', 'fx_bigrocket', 33); r.mesh.visible = !s.bang; r.sc = 1.25; r.mid(c0 + (s.rx || 0), s.ry || 0); r.mesh.rotation.z = s.ra || 0; }
    },
    sk_squad: {
      upd(s, dt, act) { s.w = s.w || [0, 1, 2, 3].map(() => ({ x: -40, y: 80 })); s.w.forEach((w, i) => { const t = s.t - i * 0.16, a = t * 3.4 + i * 1.571, inn = Math.min(1, Math.max(0, t) * 1.6), out = s.t > s.wind + s.dur - 0.5 ? (s.t - s.wind - s.dur + 0.5) * 900 : 0; w.x = -40 + (VW * 0.34 + 46 + Math.cos(a) * 62) * inn + out; w.y = YM(84) + Math.sin(a) * 66; w.r = Math.sin(a) * 0.25; if (act >= 0 && !out && every(s, 'c' + i, dt, 0.13)) { const e = anyFoe(true), dx = e ? e.x + e.w / 2 - w.x : 1, dy = e ? e.y + e.h / 2 - w.y : 0, l = Math.hypot(dx, dy) || 1; sks(s, 'nut_5', w.x + 12, w.y - 4, 10, 10, dx / l * 270, dy / l * 270, { kind: 'bignut', pierce: false, life: 3 }); if (L.snd <= 0) { SND.sfx('shoot'); L.snd = 0.08; } } if (every(s, 'p' + i, dt, 0.06)) part('puff', w.x - 16, w.y, -50, 0, 0.4, 0); }); },
      draw(s, c0, time) { (s.w || []).forEach((w, i) => { const q = skSpr(s, 'w' + i, 'fx_wing0', 31); q.set('fx_wing' + Math.floor(time * 20 + i) % 2); q.sc = 1; q.mid(c0 + w.x, w.y); q.mesh.rotation.z = w.r; }); }
    },
    sk_tide: { upd(s, dt, act) { if (act >= 0 && s.n < 3 && every(s, 'a', dt, 0.6)) { const k = s.n === 1 ? 1.9 : 1.5, h = 80 * k; sks(s, 'fx_tide0', -64 * k, GROUND_Y + 16 - h, 50 * k, h - 10, 215, 0, { kind: 'tide', rehit: 0.35, free: true, life: 4, sc: k }); s.n++; } if (act >= 0) { L.trauma = Math.max(L.trauma, fxLow() ? 0.05 : 0.25); if (every(s, 'b', dt, 0.04)) for (const n of L.nuts) if (n.kind === 'tide') part('bubp', n.x + n.w, n.y + rnd(0, 40), rnd(20, 90), -90, 0.6, 260); } } },
    sk_flock: { upd(s, dt, act) { if (act >= 0 && every(s, 'a', dt, 0.055)) { const a = s.n++ * 0.7; sks(s, 'fx_pap', pcx(), pcy() - 5, 13, 9, Math.cos(a) * 200, Math.sin(a) * 200, { kind: 'seek', pierce: false, life: 3 }); } } },
    sk_thunder: { upd(s, dt, act) { if (act < 0 || !every(s, 'a', dt, 0.15)) return; const e = anyFoe(true), x = e ? e.x + e.w / 2 : rnd(40, VW); for (let k = 0; k < 2; k++) { const X = k ? rnd(40, VW) : x, q = part('fx_bolt' + (s.n++ % 2), X - 12, 0, 0, 0, 0.17, 0); q.spr.sy = GROUND_Y / 120; q.y = GROUND_Y / 2 - 60; burst('tr_star', X, GROUND_Y - 6, 3, 90, 0.35); for (const o of L.enemies.slice()) if (!o.gone && o.x < X + 15 && o.x + o.w > X - 15 && o.x < VW) skHit(o, s.k.d * s.dmg, s.k.b); eatShots(b => Math.abs(b.x - X) < 18); } if (L.snd <= 0) { SND.sfx('zap'); L.snd = 0.1; } feel(0.16, 0); if (s.n % 6 === 0) flashFx('quick'); } },
    sk_emp: {
      upd(s, dt, act) { if (act >= 0 && s.n < 3 && every(s, 'a', dt, 0.45)) { s.n++; (s.rg = s.rg || []).push({ r: 10, x: pcx(), y: pcy(), h: [] }); feel(0.3, 0.03, true); if (L.snd <= 0) SND.sfx('shield'); L.freeze = Math.max(L.freeze, 2.6); }
        (s.rg || []).forEach(g => { g.r += 620 * dt; for (const e of L.enemies.slice()) if (!e.gone && e.x < VW + 4 && g.h.indexOf(e) < 0 && Math.hypot(e.x + e.w / 2 - g.x, e.y + e.h / 2 - g.y) < g.r) { g.h.push(e); skHit(e, s.k.d * s.dmg, s.k.b); part('tr_ice', e.x + e.w / 2, e.y, 0, -30, 0.4, 0); } eatShots(q => Math.hypot(q.x - g.x, q.y - g.y) < g.r); }); },
      draw(s, c0) { (s.rg || []).forEach((g, i) => { for (let k = 0; k < 40; k++) { const q = skSpr(s, i + '/' + k, 'fx_empd', 33), a = k / 40 * 6.283 + g.r * 0.004; q.mesh.visible = g.r < VW; q.mid(c0 + g.x + Math.cos(a) * g.r, g.y + Math.sin(a) * g.r); q.mesh.rotation.z = -a; } }); }
    },
    sk_ghost: {
      start(s) { s.inv = true; s.mk = []; }, upd(s, dt, act) { if (act >= 0 && every(s, 'a', dt, 0.11)) { const e = L.boss && !L.boss.gone && s.n++ % 3 ? L.boss : foes().filter(e => !s.mk.some(m => m.e === e && e.type !== 'boss'))[0]; if (e && s.mk.length < 26) { s.mk.push({ e: e, dx: e.type === 'boss' ? rnd(-0.4, 0.4) * e.w : 0, dy: e.type === 'boss' ? rnd(-0.4, 0.4) * e.h : 0 }); if (L.snd <= 0) { SND.sfx('card'); L.snd = 0.1; } } } if (every(s, 'b', dt, 0.05)) part('tr_star', pcx() - 14, pcy() + rnd(-8, 8), -60, 0, 0.4, 0); },
      draw(s, c0, time) { P.spr.mesh.visible = Math.floor(time * 24) % 3 === 0; P.ghost.mesh.visible = !P.spr.mesh.visible; P.ghost.sc = P.spr.sc; P.ghost.mid(c0 + pcx() + 1, pcy() - 6); s.mk.forEach((m, i) => { const q = skSpr(s, 'm' + i, 'fx_mark', 36); q.mesh.visible = !m.e.gone; q.sc = 1 + Math.sin(time * 12 + i) * 0.12; q.mid(c0 + m.e.x + m.e.w / 2 + m.dx, m.e.y + m.e.h / 2 + m.dy); q.mesh.rotation.z = time * 2; }); },
      end(s) { s.mk.forEach((m, i) => { if (m.e.gone) return; boomFx(m.e.x + m.e.w / 2 + m.dx, m.e.y + m.e.h / 2 + m.dy, 1.5, i * 0.02); skHit(m.e, s.k.d * s.dmg, s.k.b); }); feel(0.7, 0.1, true); SND.sfx('bomb'); }
    },
    sk_slash: {
      start(s) { s.inv = true; s.hold = true; }, upd(s, dt, act) { if (act < 0 || !every(s, 'a', dt, 0.15)) return; const e = L.boss && !L.boss.gone && s.n % 4 ? L.boss : anyFoe(false); s.n++; burst('tr_leaf', pcx(), pcy(), 4, 60, 0.3); if (!e) return; const ex = e.x + e.w / 2, ey = e.y + e.h / 2; P.x = clamp(ex - 30 - rnd(0, 14), 4, VW - 34); P.y = clamp(ey + rnd(-14, 14), topY(), GROUND_Y - 11); P.ly = P.y; const q = part('fx_slash', ex - 28, ey - 10, 0, 0, 0.2, 0); q.spr.sc = 1.5; q.x = ex - 42; q.y = ey - 15; q.spr.mesh.rotation.z = rnd(-0.9, 0.9); area(ex, ey, 34, s.k.d * s.dmg, s.k.b); if (L.snd <= 0) { SND.sfx('crit'); L.snd = 0.1; } feel(0.12, 0.012); },
      end(s) { P.x = clamp(s.sx, 4, VW - 34); P.y = clamp(s.sy, topY(), GROUND_Y - 11); P.ly = P.y; }
    },
    sk_genie: {
      upd(s, dt, act) { s.gx = -50 + Math.min(1, s.t * 3) * 92 - Math.max(0, s.t - s.wind - s.dur + 0.4) * 300; if (act >= 0.1 && s.t < s.wind + s.dur - 0.3 && every(s, 'a', dt, 0.25)) { const e = anyFoe(true), y = e ? e.y + e.h / 2 : pcy(); s.py = 0.2; s.n++; sks(s, 'fx_fist', s.gx + 10, clamp(y, 34, GROUND_Y - 20) - 17, 62, 34, 430, 0, { kind: 'fist', free: true, life: 2, sc: 1.6 }); thud(); feel(0.16, 0); } s.py = (s.py || 0) - dt; },
      draw(s, c0, time) { const g = skSpr(s, 'g', 'fx_genie', 27); g.sc = 1.5; g.mid(c0 + s.gx + (s.py > 0 ? 10 : 0), YM(80) + Math.sin(time * 4) * 5); }
    },
    sk_pumpkin: { upd(s, dt, act) { if (act >= 0 && s.n < 16 && every(s, 'a', dt, 0.16)) { s.n++; sks(s, 'fx_pumpkin', pcx() + 6, pcy() - 14, 24, 22, rnd(90, 300), -rnd(60, 260), { kind: 'hop', rehit: 0.4, life: 3.6, free: true }); burst('tr_fire', pcx() + 14, pcy(), 3, 70, 0.3); } } },
    sk_ghosttrain: { upd(s, dt, act) { if (act < 0) return; const lane = (y, dir) => { for (let k = 0; k < 6; k++) { const n = sks(s, 'fx_train' + (k ? 1 : 0), dir > 0 ? -90 - k * 78 : VW + 26 + k * 78, y - 24, 74, 48, 390 * dir / Z, 0, { kind: 'train', rehit: 0.3, free: true, life: 3.4, sc: 1.25 }); if (n && dir < 0) n.spr.flip = true; } feel(0.4, 0.03); }; if (s.n === 0) { s.n = 1; lane(L.boss ? L.boss.y + L.boss.h / 2 : pcy(), 1); } if (s.n === 1 && act > 1.5) { s.n = 2; const e = anyFoe(true); lane(clamp(e ? e.y + e.h / 2 : pcy() + 50, 50, GROUND_Y - 30), -1); SND.sfx('sk_engine'); } L.trauma = Math.max(L.trauma, fxLow() ? 0.05 : 0.22); } },
    sk_torpedo: { upd(s, dt, act) { if (act >= 0 && every(s, 'a', dt, 0.2)) { s.n++; [-1, 1].forEach(q => { const e = anyFoe(true), dy = e ? clamp((e.y + e.h / 2 - pcy()) / 0.8, -110, 110) : q * 30; sks(s, 'fx_torpedo', pcx() + 4, pcy() + q * 9 - 5, 24, 11, 60, dy, { kind: 'torp', pierce: false, aoe: 32, life: 3, ph: q * 1.5 }); }); thud(); } } },
    sk_foam: { upd(s, dt, act) { if (act >= 0 && s.t < s.dur && every(s, 'a', dt, 0.075)) { s.n++; const e = s.n % 2 ? anyFoe(true) : null, a = rnd(-0.75, 0.75), tx = e ? e.x + e.w / 2 - pcx() : 0, ty = e ? e.y - pcy() : 0, v = e ? 1.45 : 0; sks(s, 'fx_foam' + s.n % 2, pcx() + 6, pcy() - 13, 26, 24, e ? tx * v / Z : Math.cos(a) * rnd(180, 460), e ? ty * v / Z : Math.sin(a) * 300, { kind: 'foam', rehit: 0.4, life: 2.6, ice: true, ph: rnd(0, 6) }); } } },
    sk_dragonfire: { upd(s, dt, act) { if (act < 0) return; if (every(s, 'a', dt, 0.032)) { s.n++; const b = L.boss, base = b && !b.gone ? Math.atan2(b.y + b.h / 2 - pcy(), b.x - pcx()) : 0, a = base + Math.sin(s.t * 3.6) * (b ? 0.28 : 0.62) + rnd(-0.06, 0.06); sks(s, 'fx_fire0', pcx() + 14, pcy() - 10, 20, 18, Math.cos(a) * 370, Math.sin(a) * 370, { kind: 'flame', life: 1.3, grow: 1.7 }); } L.trauma = Math.max(L.trauma, fxLow() ? 0.08 : 0.3); if (every(s, 'b', dt, 0.12)) { part('tr_fire', rnd(0, VW), -4, -40, 130, 1.1, 0); thud(0.14); } } }
  };
  const SKROT = { bignut: 18, hop: 7, flame: 6, gust: 8 };
  function useSkill() {
    if (!P || P.dead || state !== 'play' || L.endT > 0) return false;
    if (L.skill || P.charges <= 0) { SND.sfx('deny'); return false; }
    const sk = C.PLANES[P.pk].skill;
    P.charges--; L.skill = { id: sk.id, k: SK[sk.id], t: 0, dur: sk.dur, wind: 0.24, tick: 0, tick2: 0, n: 0, m: 0, sx: P.x, sy: P.y, ph: 0, dist: 0, tgt: null, dmg: P.dmgMul * hpScale() };
    if (SKX[sk.id] && SKX[sk.id].start) SKX[sk.id].start(L.skill);
    if (sk.id === 'sk_dash') { let best = null; for (const e of L.enemies) if (!e.gone && e.x < VW && e.x > P.x && (!best || e.hp > best.hp)) best = e; L.skill.tgt = best; }   // the dash leans toward the toughest enemy
    P.pop = 0.18; feel(0.35, 0.07, true); SND.sfx(sk.sound); pop(sk.name + '!', pcx() + 40, pcy() - 26, 'big'); stat('skills'); $('bb').classList.toggle('rdy', P.charges > 0); L.hudD = true;
    burst('spark', pcx(), pcy(), 10, 120, 0.5);
    return true;
  }
  function endSkill() {
    const s = L.skill; if (!s) return; L.skill = null;
    if (s.sp) for (const k in s.sp) s.sp[k].kill();
    if (SKX[s.id]) { if (SKX[s.id].end && !P.dead) SKX[s.id].end(s); P.inv = Math.max(P.inv, 0.6); burst('spark', pcx() + 10, pcy(), 8, 90, 0.5); }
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
    if (SKX[s.id]) SKX[s.id].upd(s, dt, act);
    else if (s.id === 'sk_storm') {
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
  const ESHOT = { spike: [7, 5], ball: [8, 8], egg: [9, 9], ering: [8, 8], pollen: [6, 6], slime: [8, 8] };      // hit boxes stay clearly smaller than the pictures
  function eshot(f, x, y, vx, vy, g) { if (L.shots.length >= L.def.capS * (L.boss ? 2.5 : 1)) return; const d = ESHOT[f]; if (save.set.cb) f = 'cb_' + f; L.shots.push({ x: x - d[0] / 2, y: y - d[1] / 2, w: d[0], h: d[1], vx: vx * Z * 0.92 * P.calm, vy: vy * Z * 0.92 * P.calm, g: (g || 0) * Z, spr: Spr.get(f, 34) }); }      // vx, vy, g: original-scale numbers
  function aimAt(x, y, sp, out) { const dx = pcx() - x, dy = pcy() - y, l = Math.hypot(dx, dy) || 1; out[0] = dx / l * sp; out[1] = dy / l * sp; return out; }
  const AV = [0, 0];
  function fan(f, x, y, sp, n, spread) { aimAt(x, y, sp, AV); const ax = AV[0], ay = AV[1]; for (let i = 0; i < n; i++) { const o = n === 1 ? 0 : (i / (n - 1) - 0.5) * spread, c = Math.cos(o), s = Math.sin(o); eshot(f, x, y, ax * c - ay * s, ax * s + ay * c); } }
  function ring(f, x, y, sp, n, off) { for (let i = 0; i < n; i++) { const a = i / n * 6.283 + (off || 0); eshot(f, x, y, Math.cos(a) * sp, Math.sin(a) * sp); } }

  // ---------------------------------------------------------------- enemies: behaviour
  const BOSSM = {};                                          // boss modules (js/bosses.js): kind -> { start, upd, draw, end }
  function updBoss(e, dt) {
    BOSSM[e.kind].upd(e, dt); $('bossbar').style.width = Math.max(0, e.hp / e.max * 100) + '%';
  }
  const TELE = { wasp: 1, turret: 1, spider: 1, hogc: 1, snail: 1, bat: 1, ufo: 1, guard: 1 };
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
    else if (type === 'hornet') {                          // dive bomber: takes aim (lane + trembling), then shoots across the screen
      e.shoot -= edt;
      if (e.st === 0) { if (e.x > e.tx) e.x -= e.sp * 1.6 * edt; e.y += clamp(pcy() - cy, -1, 1) * 52 * Z * edt; if (e.shoot <= 0 && e.x <= e.tx + 4) { e.st = 1; e.shoot = 0.75; e.pop = 0.18; if (L.snd <= 0) { SND.sfx('warn'); L.snd = 0.1; } } }
      else if (e.st === 1) { if (e.shoot <= 0) { e.st = 2; SND.sfx('dive'); } }
      else e.x -= 400 * Z * edt;
    }
    else if (type === 'guard') {
      if (e.life > 12) e.x -= e.sp * 1.4 * edt; else if (e.x > e.tx) e.x -= e.sp * edt; e.y += clamp(pcy() - cy, -1, 1) * 24 * Z * edt; e.shoot -= edt;
      if (e.shoot <= 0 && e.x < VW - 12) { e.shoot = 2.6 * e.fm + 0.6; fan('spike', e.x, cy, 98 * bs, e.elite ? 3 : 1, 0.5); }
    }
    else if (G.FOES && G.FOES[type]) G.FOES[type].upd(e, edt);
    else if (type === 'gbug') {                            // golden beetle: runs away as soon as it is hit or gets bored
      if (e.hp < e.max || e.life > 5) { e.st = 1; } e.vx += ((e.st ? 120 : e.x > VW * 0.55 ? -e.sp : 10) * (e.st ? Z : 1) - e.vx) * Math.min(1, edt * (e.st ? 1.1 : 3)); e.x += e.vx * edt; e.by += e.st ? -14 * edt : 0; e.y = clamp(e.by + Math.sin(e.t * 2.6) * 20, topY(), GROUND_Y - 24); if (Math.random() < edt * 14) part('tr_star', e.x + 10, cy, 10, 10, 0.4, 0);
      if (e.st && e.x > VW + 24) return leave(e);
    }
    if (e.burn > 0) { e.burn -= edt; e.bt = (e.bt || 0) - edt; if (e.bt <= 0) { e.bt = 0.25; part(Math.random() < 0.5 ? 'burn0' : 'burn1', e.x + Math.random() * e.w - 4, e.y - 4, -10, -30, 0.35, 0); hitEnemy(e, (e.type === 'boss' ? 0.5 : 1) * e.bd * 0.25); if (e.gone) return; } }
    if (e.hon > 0) { e.hon -= edt; if (Math.random() < edt * 6) part('honeyd', e.x + Math.random() * e.w - 3, e.y + e.h, 0, 20, 0.4, 160); }
    if (e.dt0 > 0) e.dt0 -= dt;
    if (e.shoot < 0.28 && e.shoot > 0 && !e.tel && e.x < VW - 8 && TELE[type]) { e.tel = true; e.pop = 0.18; const q = part('muzzle', e.x - 9, cy - 8, 0, 0, 0.22, 0); q.shrink = 0.9; } else if (e.shoot > 0.4) e.tel = false;      // every shot is announced by a flash at the muzzle
    if ((e.x < -50 || e.y < -70 || (e.x > VW + 80 && e.life > 2)) && type !== 'boss') return leave(e);
    if (!p.dead && e.x < VW && !e.hid && hit(p, e)) {
      if (L.skill && L.skill.id === 'sk_dash') return;
      const small = e.def.small && !e.elite;
      if ((p.tInv > 0 || p.tBig > 0) && type !== 'boss') return flyKill(e);
      if (p.tBig > 0) { if (!(e.orb > 0)) { e.orb = 0.4; hitEnemy(e, 9 * p.dmgMul); feel(0.15, 0); } return; }
      if (lv('thorns') && type !== 'boss') { if (small) return flyKill(e); if (!(e.orb > 0)) { e.orb = 0.4; hitEnemy(e, 5 * lv('thorns') * p.dmgMul * hpScale()); } }
      flyHurt(type); if (small && !e.gone) flyKill(e);
    }
  }

  // ---------------------------------------------------------------- main update
  function updFly(dt) {
    const time0 = L.time;
    const p = P, frozen = L.freeze > 0, edt = frozen ? 0 : L.slow > 0 ? dt * 0.4 : dt, top = topY(), E = L.enemies;
    L.scroll += SCROLL * dt; L.ft += dt; L.slow -= dt; L.x2 -= dt; L.freeze -= dt; L.fury -= dt; L.rush -= dt; L.snd -= dt; L.dropCd -= dt;
    while (L.wi < L.waves.length && L.waves[L.wi].t <= L.ft) feed(L.waves[L.wi++]);
    if (L.comboT > 0) { L.comboT -= dt; if (L.comboT <= 0) { L.combo = 0; L.hudD = true; } }
    // ---- player
    if (p.dead) {
      p.dead -= dt; p.vy += 320 * Z * dt; p.y += p.vy * dt; p.x -= 24 * Z * dt;
      if (p.dead <= 0) { p.dead = 0.0001; return fail(); }
    } else {
      const dashing = L.skill && L.skill.id === 'sk_dash';
      const dx = (inp.right ? 1 : 0) - (inp.left ? 1 : 0), dy = (inp.down ? 1 : 0) - (inp.up ? 1 : 0), sp = (125 + lv('turbo') * 22) * p.spd * Z;
      const mini = p.tMini > 0, bw = p.small ? 10 : 14, bh = p.small ? 5 : 7; p.tBig -= dt; const gk = mini ? 0.66 : p.tBig > 0 ? 2 : 1; p.w = bw * gk; p.h = bh * gk;
      // momentum: quick but soft start and stop; gliders drift. Wind, bounces and sticky things add to it (see flight.js / objects.js)
      const glide = Math.min(1, dt * (p.fly.drift ? 5 : 17)); p.mvx += (dx - p.mvx) * glide; p.mvy += (dy - p.mvy) * glide;
      const env = G.env, sl = p.slowK * (p.swT > 0 ? 1.35 : 1); let px = p.mvx * sp * sl + env.wx + p.pushX, py = p.mvy * sp * 0.95 * sl + env.wy + p.pushY; if (L.skill && L.skill.inv || p.evT > 0) { px -= env.wx; py -= env.wy; }
      if (!dashing) p.x = clamp(p.x + px * dt, 4, VW - 34); p.y = clamp(p.y + py * dt, top, GROUND_Y - 11);
      p.pushX *= Math.pow(0.02, dt); p.pushY *= Math.pow(0.02, dt); run('fly', dt, dx, dy);
      p.inv -= dt; p.cool -= dt; p.mcool -= dt; p.dcool -= dt; p.tInv -= dt; p.tMini -= dt; p.tWing -= dt; p.tClone -= dt;
      p.hi = (p.hi + 2) & 127; p.hist[p.hi] = p.x - 2; p.hist[p.hi + 1] = p.y + 1;
      if (dt > 0) p.tilt += (clamp((p.y - p.ly) / dt / (120 * Z), -1, 1) - p.tilt) * Math.min(1, dt * 10); p.ly = p.y;
      L.exh -= dt; const exf = p.fly.ex === undefined ? 'puff' : p.fly.ex; if (L.exh <= 0 && exf) { L.exh = fxLow() ? 0.12 : exf === 'puff' ? 0.06 : 0.09; const q = part(exf, p.x - 14, pcy() - 3 + Math.random() * 3, -50 - Math.random() * 30, (Math.random() - 0.5) * 16, 0.4, 0); q.shrink = 0.8; q.spr.sc = 0.8; q.spr.mesh.renderOrder = 28; }
      if (!p.shield && lv('reshield')) { p.shT -= dt; if (p.shT <= 0) { p.shield = true; SND.sfx('shield'); burst('spark', pcx(), pcy(), 6, 60, 0.4); } }
      const firing = L.endT <= 0 && !dashing, rm = p.rateMul * (1 - 0.13 * lv('rate')) * (L.fury > 0 ? 0.5 : 1) * (p.wl > 3 ? Math.pow(0.94, p.wl - 3) : 1);
      if (p.cool <= 0 && firing) {
        const mx = p.x + p.w + 4, my = pcy() - 2.5;
        p.cool = volley(mx, my, true) * rm;
        p.muz = 0.05;
        if (lv('jackpot') && ++p.jackN >= 12 - 2 * lv('jackpot')) { p.jackN = 0; shot({ jack: true, x: mx, y: my - 4, w: 13, h: 13, vx: 300, dmg: 5 + 2 * lv('jackpot'), pierce: true, kind: 'jack' }); feel(0.06, 0); }
        if (lv('rear')) { shot({ x: p.x - 10, y: my, vx: -240, minor: true }); if (lv('rear') > 1) { shot({ x: p.x - 8, y: my - 3, vx: -200, vy: -90, minor: true }); shot({ x: p.x - 8, y: my + 3, vx: -200, vy: 90, minor: true }); } }
        if (p.tClone > 0 && p.weapon !== 'beam') volley(mx, cloneY() + p.h / 2 - 2.5, false);
        const nb = lv('opt') + (p.tWing > 0 ? 2 : 0);
        for (let k = 0; k < nb; k++) { buddyPos(k, BP); fireFrom(BP.x + 10, BP.y, false); }
        if (p.weapon !== 'fire' && p.weapon !== 'beam' && L.snd <= 0) { SND.sfx('shoot'); L.snd = 0.09; }
      }
      const mis = lv('mis');
      if (mis > 0 && p.mcool <= 0 && firing) { p.mcool = [0.95, 0.6, 0.42][mis - 1] * p.rateMul; shot({ f: 'rocket', pts: mis - 1, x: p.x + 4, y: p.y + 7, w: 9, h: 6, vx: 120, vy: 70, kind: 'homing', dmg: 2 }); if (mis > 1) shot({ f: 'rocket', pts: mis - 1, x: p.x + 4, y: p.y - 6, w: 9, h: 6, vx: 120, vy: -70, kind: 'homing', dmg: 2 }); }
      const dr = lv('drone');
      if (dr > 0 && p.dcool <= 0 && firing) { p.dcool = dr > 1 ? 0.5 : 0.85; const qx = p.x - 12, qy = p.y - 15; shot({ x: qx, y: qy, vy: -240, dmg: 1.5, minor: true }); shot({ x: qx, y: qy + 4, vy: 240, dmg: 1.5, minor: true }); shot({ x: qx - 4, y: qy + 2, vx: -240, dmg: 1.5, minor: true }); if (dr > 1) { shot({ x: qx, y: qy, vx: 170, vy: -170, dmg: 1.5, minor: true }); shot({ x: qx, y: qy + 4, vx: 170, vy: 170, dmg: 1.5, minor: true }); } }
      const orb = lv('orbit');
      if (orb) {
        p.orbA += dt * 5.2; const n = orb + 1, od = (L.syn.buzz ? 4 : 2) * p.dmgMul * (1 + 0.25 * lv('power'));
        for (let k = 0; k < n; k++) {
          const a = p.orbA + k * 6.283 / n, ox = pcx() + Math.cos(a) * 22 - 4, oy = pcy() + Math.sin(a) * 17 - 4;
          for (let i = 0; i < E.length; i++) { const e = E[i]; if (!e.gone && !(e.orb > 0) && e.x < ox + 8 && e.x + e.w > ox && e.y < oy + 8 && e.y + e.h > oy) { e.orb = 0.28 / Z; hitEnemy(e, od, null, true); } }
          const B = L.shots; for (let i = B.length - 1; i >= 0; i--) { const s = B[i]; if (s.x < ox + 8 && s.x + s.w > ox && s.y < oy + 8 && s.y + s.h > oy) { s.spr.kill(); B[i] = B[B.length - 1]; B.pop(); } }
        }
      }
      const au = lv('aura');
      if (au) { p.auraT -= dt; if (p.auraT <= 0) { p.auraT = 0.35; const rad = 18 + au * 6, ad = (0.6 + 0.4 * au) * p.dmgMul * (1 + 0.25 * lv('power')); for (let i = 0; i < E.length; i++) { const e = E[i]; if (e.gone) continue; const ddx = clamp(pcx(), e.x, e.x + e.w) - pcx(), ddy = clamp(pcy(), e.y, e.y + e.h) - pcy(); if (ddx * ddx + ddy * ddy < rad * rad) hitEnemy(e, ad); } } }
      // umbrella: opens in front for a while and throws bullets back
      const um = lv('umbrella');
      if (um) {
        p.umT -= dt; if (p.umT <= -(1.6 + um * 0.7)) { p.umT = 6.5 - um; } else if (p.umT <= 0 && !p.umO) { p.umO = true; SND.sfx('shield'); } if (p.umT > 0) p.umO = false;
        if (p.umO) { const ux = p.x + p.w + 11, B = L.shots; for (let i = B.length - 1; i >= 0; i--) { const s = B[i]; if (s.vx < 40 && s.x < ux + 16 && s.x + s.w > ux && s.y < pcy() + 19 && s.y + s.h > pcy() - 19) { shot({ x: ux + 12, y: s.y, vx: 260, vy: (s.y + s.h / 2 - pcy()) * 4, dmg: 1.5 + um, minor: true }); part('spark', s.x - 3, s.y - 3, 0, -20, 0.2, 0); s.spr.kill(); B[i] = B[B.length - 1]; B.pop(); } } }
      }
      const tl = lv('trail');
      if (tl && firing) { p.trT -= dt; if (p.trT <= 0) { p.trT = 0.11; shot({ f: 'flame', pts: tl - 1, x: p.x - 16, y: pcy() - 3 + (Math.random() - 0.5) * 4, w: 9, h: 8, vx: -46, kind: 'trail', pierce: true, rehit: 0.3, dmg: 0.5 + 0.35 * tl, life: 0.6 + 0.25 * tl, minor: true }); } }
      const cd = lv('cloud');
      if (cd && firing) { p.clT -= dt; if (p.clT <= 0) { const qx = p.x + 6, qy = p.y - 24; let best = null, bd = (95 + 15 * cd) * Z; for (const e of E) { if (e.gone || e.x > VW - 4) continue; const d = Math.hypot(e.x + e.w / 2 - qx, e.y + e.h / 2 - qy); if (d < bd) { bd = d; best = e; } } if (best) { p.clT = [1.3, 0.95, 0.65][cd - 1] * (L.syn.storm ? 0.6 : 1); zapFx(qx, qy + 6, best.x + best.w / 2, best.y + best.h / 2); part('tr_star', best.x + best.w / 2 - 2, best.y + best.h / 2 - 2, 0, 0, 0.2, 0); if (L.snd <= 0) { SND.sfx('zap'); L.snd = 0.1; } hitEnemy(best, (2.4 + cd) * p.dmgMul * (1 + 0.25 * lv('power')), null, true); } } }
      updBeam(dt);
      if (L.skill) updSkill(dt);
    }
    // ---- player shots
    const HITK = G.HITK;
    const N = L.nuts, N0 = N.length; let nj = 0;
    for (let i = 0; i < N0; i++) {
      const n = N[i]; n.t += dt;
      if (n.trt > 0) n.trt -= dt;
      if (n.kind === 'yoyo') {                              // out in 0.25 s, spin on the spot, back on the string
        const bo = L.boss && !L.boss.gone ? L.boss.x + L.boss.w * 0.4 - pcx() : 0, R = clamp(bo, (92 + 10 * p.wl) * Z, 340 * Z),  t = n.t, d = t < 0.25 ? 1 - Math.pow(1 - t / 0.25, 2) : t < 0.8 ? 1 : 1 - (t - 0.8) / 0.25;
        n.x = pcx() + 8 + R * Math.max(0, d) - n.w / 2; const ty = (n.own ? cloneY() + p.h / 2 : pcy()) + n.ph * Math.min(1, d * 1.4) - n.h / 2; n.y += (ty - n.y) * Math.min(1, dt * 14); if (t > 1.05 || p.dead) n.gone = true;
      }
      else if (n.kind === 'vortex') {
        n.x += n.vx * dt * (L.boss ? 2.2 : n.t < 0.5 ? 1 : 0.45); const vx = n.x + n.w / 2, vy = n.y + n.h / 2, R = (44 + 5 * p.wl) * Z;
        for (let q = 0; q < E.length; q++) { const e = E[q]; if (e.gone || e.type === 'boss' || e.def.ground || e.elite) continue; const ex = vx - e.x - e.w / 2, ey = vy - e.y - e.h / 2, l = Math.hypot(ex, ey) || 1; if (l < R && l > 3) { const v = (e.def.small ? 95 : 45) * Z * dt; e.x += ex / l * v; e.y += ey / l * v; if (e.by !== undefined) e.by += ey / l * v; } }
        const BS = L.shots; for (let q = BS.length - 1; q >= 0; q--) { const b = BS[q], ex = vx - b.x - b.w / 2, ey = vy - b.y - b.h / 2, l = Math.hypot(ex, ey) || 1; if (l > R) continue; if (l < 9) { b.spr.kill(); BS[q] = BS[BS.length - 1]; BS.pop(); continue; } b.x += ex / l * 90 * Z * dt; b.y += ey / l * 90 * Z * dt; }
        if (n.t >= n.life && !n.gone) { n.gone = true; boomFx(vx, vy, 1.6); feel(0.12, 0); for (let q = 0; q < E.length; q++) { const e = E[q]; if (!e.gone && Math.hypot(e.x + e.w / 2 - vx, e.y + e.h / 2 - vy) < R * 0.7 + e.w / 2) hitEnemy(e, n.dmg * 4, n, true); } }
      }
      else if (n.kind === 'horn') { const g = 1 + Math.min(0.8, n.t) * 2.4, h0 = n.h0 || (n.h0 = n.h, n.w0 = n.w, n.h), cy = n.y + n.h / 2; n.h = h0 * g; n.y = cy - n.h / 2; n.x += n.vx * dt; }
      else if (SHOTK[n.kind]) SHOTK[n.kind](n, dt);
      else if (n.kind === 'wave') { n.x += n.vx * dt; n.y = n.by + Math.sin(n.t * 11 + n.ph) * 16 * Z; }
      else if (n.kind === 'homing') {
        let best = null, bd = 1e9; for (let q = 0; q < E.length; q++) { const e = E[q]; if (e.gone || e.x > VW) continue; const d2 = Math.abs(e.x - n.x) + Math.abs(e.y - n.y); if (d2 < bd) { bd = d2; best = e; } }
        if (best) { const tx = best.x + best.w / 2 - n.x, ty = best.y + best.h / 2 - n.y, l = Math.hypot(tx, ty) || 1; n.vx += (tx / l * 240 * Z - n.vx) * Math.min(1, dt * 5); n.vy += (ty / l * 240 * Z - n.vy) * Math.min(1, dt * 5); } else { n.vx += (240 * Z - n.vx) * dt * 3; n.vy *= 1 - dt * 3; }
        n.x += n.vx * dt; n.y += n.vy * dt;
      } else if (n.kind === 'boom') {
        if (n.t > 0.7) { if (!n.back) { n.back = true; n.hits.length = 0; } const tx = pcx() - n.x, ty = pcy() - n.y, l = Math.hypot(tx, ty) || 1; n.vx = tx / l * 310 * Z; n.vy = ty / l * 310 * Z; if (l < 12) n.gone = true; }
        n.x += n.vx * dt; n.y += n.vy * dt;
      } else { if (n.kind === 'cherry') n.vy += 420 * Z * dt; n.x += n.vx * dt; n.y += n.vy * dt; }
      if (n.md) G.modFly(n, dt);
      if (n.grow) { const g = 1 + n.t * n.grow, cx = n.x + n.w / 2, cy = n.y + n.h / 2; n.w0 = n.w0 || n.w; n.h0 = n.h0 || n.h; n.w = n.w0 * g; n.h = n.h0 * g; n.x = cx - n.w / 2; n.y = cy - n.h / 2; n.spr.sc = g; }
      if (n.rehit) { n.rt -= dt; if (n.rt <= 0) { n.rt = n.rehit; n.hits.length = 0; } }
      if (n.bn > 0) {
        if (n.x + n.w > VW && n.vx > 0) { n.vx = -n.vx; n.bn--; if (!n.vy) n.vy = (rand() - 0.5) * 120 * Z; }
        else if (n.y < top - 4 && n.vy < 0) { n.vy = -n.vy; n.bn--; } else if (n.y + n.h > GROUND_Y && n.vy > 0) { n.vy = -n.vy; n.bn--; }
      }
      let gone = n.free ? n.gone || n.t > n.life || n.x > VW + 700 || n.x < -700 : n.gone || n.x > VW + (n.kind === 'sstar' ? 200 : 12) || n.x < -18 || n.y < -30 || n.y > VH + 8 || (n.life && n.t > n.life) || n.t > 5;
      const boom = n.kind === 'cherry' && n.y + n.h > GROUND_Y;
      if (!gone) for (let q = 0; q < E.length; q++) {
        const e = E[q]; if (e.gone || n.on || e.x > VW - 2 || !hitE(n, e)) continue;
        const piercing = n.pierce || n.pl > 0;
        if (n.hits && n.hits.indexOf(e) >= 0) continue;
        if (e.type === 'armor' && !e.open && !piercing && n.vx > 0 && n.x + n.w / 2 < e.x + e.w * 0.6 && n.kind !== 'cherry') {      // frontal shield
          gone = true; part('spark', n.x + 2, n.y, -40, -30, 0.2, 200); if (L.snd <= 0) { SND.sfx('deny'); L.snd = 0.1; } e.kb = 1; break;
        }
        if (n.kind === 'cherry') { gone = true; break; }
        if (n.ice) e.slowT = 2.2; if (n.kind === 'horn' && e.type !== 'boss') { e.x += e.elite ? 2 : 9; }
        if (n.kind === 'zap') chain(e, Math.min(3, P.wl) + 1 + (L.syn.storm ? 2 : 0), n.dmg, n);
        if (n.kind === 'honey') { e.slowT = 3; e.hon = 3; part('glop', n.x, n.y + 4, -20, 20, 0.4, 100); if (L.syn.burnhoney) { e.burn = 2.5; e.bd = n.dmg * 0.9; } }
        if (n.kind === 'ember') { e.burn = 2.6; e.bd = Math.max(e.bd || 0, n.dmg * (0.75 + 0.2 * wlv())); } if (n.kind === 'boom' && L.syn.poison) { e.burn = 1.6; e.bd = Math.max(e.bd || 0, n.dmg * 0.8); }
        if (e.guard > 0 && !n.pierce && !n.raw && n.vx > 0 && n.x + n.w / 2 < e.x + e.w * 0.6 && n.kind !== 'cherry') { e.guard -= n.dmg; e.pop = 0.12; gone = n.kind !== 'yoyo'; part('waxp', n.x + 2, n.y, -40, -30, 0.25, 200); if (L.snd <= 0) { SND.sfx('wax'); L.snd = 0.07; } if (e.guard <= 0) { burst('waxp', e.x, e.y + e.h / 2, 7, 110, 0.6, 260); SND.sfx('waxbreak'); feel(0.15, 0.03); } break; }
        const hk = HITK[n.kind] && HITK[n.kind](n, e); if (hk === 'stick') break; if (n.md) G.modHit(n, e); if (e.gone) { if (n.pierce) continue; gone = true; break; }
        if (n.pierce) { n.hits.push(e); hitEnemy(e, n.bp && e.type === 'boss' ? e.max * n.bp / 100 : n.dmg, n, !n.raw); continue; }
        if (L.snd <= 0) { SND.sfx('hit'); L.snd = 0.04; }
        hitEnemy(e, n.bp && e.type === 'boss' ? e.max * n.bp / 100 : n.dmg, n, !n.raw);
        if (n.keep) { n.keep = false; n.hits.length = 0; n.hits.push(e); break; }
        if (n.pl > 0) { n.pl--; n.hits.push(e); continue; }
        gone = true; part('shard', n.x + 3, n.y + 2, 30, -30, 0.25, 200); break;
      }
      if (n.kind === 'cherry' && (gone || boom) && n.x < VW + 6) {
        gone = true; burst('puff', n.x, n.y, 6, 80, 0.4); boomFx(n.x + 3, n.y + 3, 1.2); if (L.snd <= 0) { SND.sfx('stomp'); L.snd = 0.06; }
        for (let q = 0; q < E.length; q++) { const e = E[q]; if (!e.gone && Math.hypot(e.x + e.w / 2 - n.x, e.y + e.h / 2 - n.y) < 28 * Z + e.w / 2) hitEnemy(e, n.dmg, n, true); }
      }
      if (n.aoe && gone && n.x < VW + 6 && n.y > -8) { const ax = n.x + n.w / 2, ay = n.y + n.h / 2; boomFx(ax, ay, n.aoe / 20); thud(0.07); for (let q = 0; q < E.length; q++) { const e = E[q]; if (!e.gone && Math.hypot(clamp(ax, e.x, e.x + e.w) - ax, clamp(ay, e.y, e.y + e.h) - ay) < n.aoe) { if (e.type === 'boss') { if (!(n.t > 98)) { n.t = 99; skHit(e, n.dmg, n.bp * 0.5); } } else hitEnemy(e, n.dmg * 0.6); } } }
      if (n.kind === 'melon' && gone && n.x < VW + 6) {
        const mx = n.x + n.w / 2, my = n.y + n.h / 2; boomFx(mx, my, 1); burst('tr_leaf', mx, my, 5, 70, 0.35); if (L.snd <= 0) { SND.sfx('stomp'); L.snd = 0.06; }
        for (let q = 0; q < n.split; q++) { const a = q / n.split * 6.283 + n.t; shot({ f: 'seed', x: mx - 3, y: my - 2, w: 6, h: 5, vx: Math.cos(a) * 230, vy: Math.sin(a) * 230, dmg: 1.1, life: 0.5, kind: 'seed' }); }
      }
      if (n.sweep && !gone) { const B = L.shots; for (let q = B.length - 1; q >= 0; q--) { const s = B[q]; if (s.x < n.x + n.w + 2 && s.x + s.w > n.x - 2 && s.y < n.y + n.h + 2 && s.y + s.h > n.y - 2) { part('puff', s.x - 3, s.y - 3, 0, -12, 0.2); s.spr.kill(); B[q] = B[B.length - 1]; B.pop(); } } }
      if (gone) { n.spr.kill(); if (n.line) n.line.kill(); } else N[nj++] = n;
    }
    for (let i = N0; i < N.length; i++) N[nj++] = N[i];     // shots born during the pass (seeds, popcorn)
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
      if (!gone && !s.gz && !p.dead && s.x < p.x + p.w + 9 && s.x + s.w > p.x - 9 && s.y < p.y + p.h + 9 && s.y + s.h > p.y - 9) { s.gz = true; s.gt = 0.12; }
      if (s.gt > 0) { s.gt -= dt; if (s.gt <= 0 && !p.dead) run('graze', s); }
      if (!gone && !p.dead && hit(p, s)) { gone = true; if (frozen) part('puff', s.x - 3, s.y - 3, 0, -12, 0.22); else flyHurt(s.spr.frame.replace('cb_', '')); }
      if (B.length === 0) { bj = 0; break; }             // a revive blast cleared every bullet mid-loop
      if (gone) s.spr.kill(); else B[bj++] = s;
    }
    B.length = bj;
    const H = L.haz; for (let i = H.length - 1; i >= 0; i--) { const h = H[i]; if (h.wait > 0) { h.wait -= dt; h.spr.mesh.visible = false; h.warn.mid(L.scroll + h.x + h.w / 2, GROUND_Y - 12); h.warn.sc = 1.4 + Math.sin(clock * 20) * 0.2; if (h.wait <= 0) { h.warn.kill(); h.spr.mesh.visible = true; SND.sfx('thunder'); feel(0.35, 0.02); run('bolt'); } continue; } h.life -= dt; if (!p.dead && h.life > 0.06 && hit(p, h)) flyHurt('bolt'); if (h.life <= 0) { h.spr.kill(); H.splice(i, 1); } }
    run('upd', dt);
    // ---- items
    const mag = (p.magBase + (lv('magnet') ? 34 + 22 * lv('magnet') : 0)) * Z, grab = { x: p.x - 5 * Z, y: p.y - 7 * Z, w: p.w + 10 * Z, h: p.h + 14 * Z }, IT = L.items; let ij = 0;      // pick-up reach keeps its on-screen size
    for (let i = 0; i < IT.length; i++) {
      const it = IT[i]; it.age += dt; let gone = false;
      if (it.home) {
        // pop up in a little arc, bounce once, then fly to the plane - long enough to be seen
        if (it.age < 0.62 || p.dead) { it.vy += 420 * Z * dt; it.vx *= 1 - Math.min(1, dt * 2); it.x += (it.vx - SCROLL * 0.25) * dt; it.y += it.vy * dt; if (it.y > GROUND_Y - it.h) { it.y = GROUND_Y - it.h; it.vy *= -0.5; } it.x = Math.min(it.x, VW - it.w - 2); }
        else { const tx = pcx() - it.x - it.w / 2, ty = pcy() - it.y - it.h / 2, l = Math.hypot(tx, ty) || 1, v = Math.min(460, 60 + (it.age - 0.62) * 620) * Z; it.x += tx / l * v * dt; it.y += ty / l * v * dt; }
      } else {
        it.x += it.vx * dt; if (it.vy) { it.vy += 260 * Z * dt; it.y += it.vy * dt; if (it.vy > 40 * Z) it.vy = 0; if (it.y < 26) it.y = 26; }
        if (!p.dead) { const tx = pcx() - it.x - it.w / 2, ty = pcy() - it.y - it.h / 2, l = Math.hypot(tx, ty); if (l < mag && l > 1) { it.x += tx / l * 190 * Z * dt; it.y += ty / l * 190 * Z * dt; } }
        if (it.y > GROUND_Y - it.h - 2) it.y = GROUND_Y - it.h - 2;
      }
      if (it.x < -16 || it.age > 14) gone = true;
      else if (!p.dead && hit(grab, it)) {
        gone = true;
        if (it.type === 'acorn') { gainAcorns(1); if (L.snd <= 0) { L.ach = time0 - (L.acT || -9) < 0.9 ? Math.min(12, (L.ach || 0) + 1) : 0; L.acT = time0; SND.sfx('acorn', L.ach); if (L.ach === 10) style(15, 'Sammelkette!'); L.snd = 0.04; } part('spark', it.x + 3, it.y + 3, 0, -30, 0.25, 0); }
        else if (it.type === 'xp') { addXp(it.v); if (L.snd <= 0) { SND.sfx('xp'); L.snd = 0.05; } }
        else if (it.type === 'gold') { L.gold[it.gi] = true; SND.sfx('gold'); burst('spark', it.x + 4, it.y + 4, 10, 80, 0.6); feel(0.2, 0.03, true); L.hudD = true; }
        else if (it.type === 'heart') { if (p.hp >= p.maxhp) gone = false; else { p.hp++; SND.sfx('heart'); burst('spark', it.x + 2, it.y + 2, 5, 50, 0.4); L.hudD = true; } }
        else if (GOODIE[it.type]) {
          burst('spark', it.x + 6, it.y + 6, 8, 80, 0.5); SND.sfx('powerup'); toast(GOODIE[it.type], 1.3); p.pop = 0.18; stat('goodies');
          if (it.type === 'honey') addMeter(p.meterNeed * 0.34); else if (it.type === 'bag') gainAcorns(8); else if (it.type === 'clover') L.rerolls++; else addXp(8 + L.lvl * 3);
        }
        else { burst('spark', it.x + 6, it.y + 6, 12, 90, 0.5); pickup(it.type); }
      }
      if (gone) { it.spr.kill(); if (it.hal) it.hal.kill(); } else IT[ij++] = it;
    }
    IT.length = ij;
    for (const c of L.clouds) { c.x -= c.v * dt; if (c.x < -50) { c.x = VW + 10 + Math.random() * 40; c.y = 26 + Math.random() * 80 * KB; } }
    if (L.final > 0 && L.endT <= 0 && !p.dead) { L.final += dt; if (E.length === 0 || L.final > 14) { L.endT = 2; for (let i = 0; i < E.length; i++) leave(E[i]); clearShots(); SND.sfx('unlock'); } }
    if (L.endT > 0) { L.endT -= dt; p.inv = 1; if (L.endT <= 0) finish(); }
  }

  // ---------------------------------------------------------------- sprite sync
  const TRAILS = [null, 'tr_star', 'tr_ice', 'tr_leaf', 'tr_fire'];
  const BUDDY_FR = ['buddy0', 'buddy1'], DRONE_FR = ['drone0', 'drone1'];
  const frn = def => def.frn || (def.frn = [def.f + '0', def.f + '1']);
  function syncFly(dt, time) {
    const p = P, c0 = Math.round(L.scroll * S) / S, off = c0 % 512, mini = p.tMini > 0, sc = mini ? 0.66 : p.tBig > 0 ? (p.tBig < 1.2 && Math.floor(time * 10) % 2 ? 1.5 : 2) : 1, cx = pcx(), cy = pcy(), alive = !p.dead;
    for (let k = 0; k < 3; k++) L.chunks[k].position.set(c0 - off + 256 + k * 512, -VH / 2, 0);
    const prop = Math.floor(time * 22) % 2;
    p.spr.set(p.frs[p.dl][(p.face || 0) * 2 + prop]); p.spr.sc = sc;
    const blink = (p.inv > 0 && Math.floor(p.inv * 16) % 2 === 0) || (p.tInv > 0 && Math.floor(time * 20) % 3 === 0);
    p.spr.mesh.visible = !alive || !!L.skill ? true : !(blink && state === 'play' && L.endT <= 0);
    popOf(p, dt, 0.25);
    const rc = Math.cos(p.roll); p.spr.flipY = rc < 0; p.spr.sy *= Math.max(0.16, Math.abs(rc));
    p.spr.mid(c0 + cx + sc + p.ox, cy - 6 * sc * (rc < 0 ? -1 : 1) + p.oy + (alive ? Math.sin(time * 3.4) * (p.fly.bob === undefined ? 0.8 : p.fly.bob || 0.8) : 0));                 // the plane body sits 6 units below the frame centre
    p.spr.mesh.rotation.z = !alive ? -0.5 : p.rot - p.tilt * 0.16 * (p.fly.tilt === undefined ? 1 : p.fly.tilt);
    p.bub.mesh.visible = p.shield && alive; if (p.shield) p.bub.mid(c0 + cx, cy - 1);
    const nb = !alive ? 0 : lv('opt') + (p.tWing > 0 ? 2 : 0);
    for (let k = 0; k < 5; k++) { const b = p.buds[k]; b.mesh.visible = k < nb; if (k < nb) { buddyPos(k, BP); b.set(BUDDY_FR[Math.floor(time * 16 + k) % 2]); b.pos(c0 + BP.x - 2, BP.y - 3 + Math.sin(time * 5 + k) * 1.5); } }
    const no = alive ? (lv('orbit') ? lv('orbit') + 1 : 0) : 0;
    for (let k = 0; k < 4; k++) { const o = p.orbs[k]; o.mesh.visible = k < no; if (k < no) { const a = p.orbA + k * 6.283 / no; o.set('nut_' + clamp(1 + no + lv('power') + 2 * lv('big'), 1, 10)); o.sc = 1; o.mid(c0 + cx + Math.cos(a) * 22, cy + Math.sin(a) * 17); } }
    p.muz -= dt; p.mz.mesh.visible = alive && p.muz > 0 && p.weapon !== 'beam' && p.weapon !== 'fire'; if (p.mz.mesh.visible) { p.mz.sc = (0.7 + 0.09 * shotTier({})) * (p.tBig > 0 ? 1.6 : 1); p.mz.mid(c0 + p.x + p.w + 7, cy); p.mz.mesh.rotation.z = Math.floor(time * 30) * 0.8; }
    p.umb.mesh.visible = alive && p.umO && lv('umbrella') > 0 && !(p.umT < -(1.1 + lv('umbrella') * 0.7) && Math.floor(time * 14) % 2); if (p.umb.mesh.visible) p.umb.mid(c0 + p.x + p.w + 21, cy);
    p.pet.mesh.visible = alive && lv('cloud') > 0; if (p.pet.mesh.visible) p.pet.mid(c0 + p.x + 6 + Math.sin(time * 1.7) * 3, p.y - 26 + Math.sin(time * 3) * 2);
    p.drone.mesh.visible = alive && lv('drone') > 0; if (p.drone.mesh.visible) { p.drone.set(DRONE_FR[Math.floor(time * 12) % 2]); p.drone.mid(c0 + p.x - 10, p.y - 12 + Math.sin(time * 4) * 2); }
    p.ghost.mesh.visible = alive && p.tClone > 0 && !(p.tClone < 1.5 && Math.floor(time * 12) % 2); if (p.ghost.mesh.visible) { p.ghost.sc = sc; p.ghost.mid(c0 + cx + sc, cloneY() + p.h / 2 - 6 * sc); }
    p.aura.mesh.visible = alive && lv('aura') > 0; if (p.aura.mesh.visible) { const rad = 18 + lv('aura') * 6; p.aura.sc = rad / 21 * (1 + Math.sin(time * 8) * 0.04); p.aura.mid(c0 + cx, cy); p.aura.mesh.rotation.z = time * 1.5; }
    for (let b = 0; b < 2; b++) { const bm = p.beams[b], on = alive && bm.len > 0; bm.b.mesh.visible = bm.h.mesh.visible = on; if (on) { const fw = bm.b.w / S, fh = bm.b.h / S; bm.b.sx = bm.len / fw; bm.b.sy = (bm.hh * 2 + Math.sin(time * 40) * 1) / fh; bm.b.mid(c0 + bm.x + bm.len / 2, bm.y); bm.h.mid(c0 + bm.x + bm.len, bm.y); bm.h.sc = bm.hh / 4 + 0.4; bm.h.mesh.rotation.z = time * 9; } }
    // signature skill visuals
    const sk = L.skill; p.fxA.mesh.visible = p.fxB.mesh.visible = false;
    if (sk && alive && SKX[sk.id] && SKX[sk.id].draw) SKX[sk.id].draw(sk, c0, time);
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
      if (type === 'boss' && BOSSM[e.kind]) { BOSSM[e.kind].draw(e, c0, time, dt); continue; }
      if (type === 'boss') { s.set(frn(def)[Math.floor(time * 9) % 2]); s.pos(c0 + ex + e.w / 2 - def.cx / 2, e.y + e.h / 2 - def.cy / 2); s.mesh.visible = true; s.mesh.material = e.flash > 0 ? flashMat : atlasMat; continue; }
      let fr = 0;
      const FO = G.FOES && G.FOES[type]; if (FO) fr = FO.fr && !froz ? FO.fr(e, time) : 0;
      else if (type === 'turret') fr = e.shoot < 0.3 ? 1 : 0; else if (type === 'frog') fr = e.air ? 1 : 0; else if (type === 'armor') fr = e.open ? 1 : 0;
      else if (type === 'storm') fr = e.st === 1 ? 1 : Math.floor(e.t * 3) % 2; else if (type === 'snail') fr = e.shoot < 0.3 ? 1 : Math.floor(e.t * 2) % 2;
      else fr = froz ? 0 : Math.floor(e.t * (type === 'wasp' || type === 'moth' || type === 'mosq' ? 14 : type === 'bat' ? 8 : 4)) % 2;
      if (typeof fr === 'string') { s.set(fr); fr = 0; } else if (def.frames !== 1) s.set(frn(def)[fr]);
      if (def.ox !== undefined) s.pos(c0 + ex + def.ox * e.sc, e.y + def.oy * e.sc);
      else if (def.cx !== undefined) s.pos(c0 + ecx - def.cx / DP * e.sc, ecy - (fr && def.cy1 !== undefined ? def.cy1 : def.cy) / DP * e.sc);   // body centre on the hit box centre
      else s.mid(c0 + ecx, ecy);
      if (type === 'firework') { s.mesh.visible = e.st === 1; if (e.spr2) { e.spr2.sc = fxLow() ? 1.4 : 1.2 + 0.55 * (1 - clamp(e.shoot / 0.9, 0, 1)); e.spr2.mid(c0 + VW - 15, ecy); e.spr2.mesh.visible = true; } }
      else s.mesh.visible = true; s.mesh.material = e.flash > 0 ? flashMat : atlasMat;
      if (type === 'hornet' && e.spr2) { const on = e.st === 1; e.spr2.mesh.visible = on; if (on) { s.mesh.position.x += Math.round(Math.sin(time * 60)) ; const len = ex + 4, k = Math.min(1, (0.75 - e.shoot) * 5); e.spr2.sx = len / 16; e.spr2.sy = 0.85 * k; e.spr2.mid(c0 + len / 2, ecy); e.spr2.mesh.material = laneMat; laneMat.opacity = 0.3 + 0.25 * Math.sin(time * 26); } }
      if (type === 'spider' && e.spr2) { const t0 = L.def.ceil ? T : 0, len = Math.max(1, e.y + 1 - t0); e.spr2.sy = len / (e.spr2.h / S); e.spr2.mid(c0 + ex + 6, t0 + len / 2); }      // the thread always reaches up to the ceiling / top edge
      if (type === 'storm' && e.spr2) { e.spr2.mesh.visible = e.st === 1; e.spr2.sc = e.elite ? 2.6 : 1.3; e.spr2.mid(c0 + ecx, GROUND_Y - (e.elite ? 14 : 10)); }      // elite: three bolts, so a much bigger warning
      if (e.slowT > 0 || froz) s.mesh.rotation.z = Math.sin(time * 30 + i) * 0.04; else if (s.mesh.rotation.z) s.mesh.rotation.z = 0;
      if (FO && FO.draw) FO.draw(e, c0, time);
    }
    for (const n of L.nuts) {
      n.spr.mid(c0 + n.x + n.w / 2, n.y + n.h / 2);
      const k = n.kind;
      if (SKROT[k] && k !== 'bignut') n.spr.mesh.rotation.z = -n.t * SKROT[k];
      if (n.form === 'mspin' || n.form === 'mback') n.spr.mesh.rotation.z = -n.t * 15; else if (n.rot && !SKROT[k] || k === 'fish' || k === 'rain') n.spr.mesh.rotation.z = -Math.atan2(n.vy, n.vx);
      if (k === 'seek' || k === 'pfly' || k === 'honey') n.spr.mesh.rotation.z = -Math.atan2(n.vy, n.vx);
      if (k === 'tide') n.spr.set('fx_tide' + Math.floor(n.t * 7) % 2);
      if (k === 'horn') { n.spr.sy = n.h / (n.h0 || n.h); n.spr.sx = 1 + Math.min(0.8, n.t) * 0.6; n.spr.mid(c0 + n.x + n.w / 2, n.y + n.h / 2); }
      if (n.line) { const x1 = c0 + cx + 12, y1 = n.own ? cloneY() + p.h / 2 : cy, x2 = c0 + n.x + n.w / 2, y2 = n.y + n.h / 2, l = Math.hypot(x2 - x1, y2 - y1) || 1; n.line.sx = l / n.line.w; n.line.sy = 1 / n.line.h; n.line.mid((x1 + x2) / 2, (y1 + y2) / 2); n.line.mesh.rotation.z = -Math.atan2(y2 - y1, x2 - x1); }
      if (n.tr && n.trt <= 0 && !fxLow() && L.parts.length < 60) { n.trt = 0.09 + Math.random() * 0.05; const q = part(TRAILS[n.tr], n.x + n.w * 0.2 - 2, n.y + n.h / 2 - 3 + (Math.random() - 0.5) * n.h * 0.6, n.vx * 0.12, 0, 0.26, 0); q.shrink = 1; q.spr.mesh.renderOrder = 24; }
      if (k === 'boom' || k === 'saw' || k === 'yoyo' || k === 'vortex' || k === 'melon' || k === 'pop' || k === 'jack' || k === 'bignut' || k === 'clover') n.spr.mesh.rotation.z = -n.t * (k === 'clover' ? 5 : 18);
      else if (k === 'sstar') n.spr.mesh.rotation.z = -Math.atan2(n.vy, n.vx);
      else if (k === 'conf') n.spr.mesh.rotation.z = n.t * 20 + n.x;
      else if (k === 'zap' || k === 'ice') { if (n.vy || n.vx < 0) n.spr.mesh.rotation.z = -Math.atan2(n.vy, n.vx); }
    }
    // soft blob shadows on the ground: they show height and give the scene depth
    let sh = 0; const shadow = (x, y, w) => { const o = L.shad[sh] || (L.shad[sh] = Spr.get('shadow', 11)), k = clamp(1 - (GROUND_Y - y) / 260, 0.3, 1); sh++; o.mesh.visible = true; o.sx = w / o.w * k; o.sy = 1; o.mid(c0 + x, GROUND_Y + 5); };
    if (alive) shadow(cx + p.ox, cy, 44 * sc); for (let i = 0; i < E.length && sh < 14; i++) { const e = E[i]; if (!e.gone && e.x < VW + 20 && (e.type === 'boss' || !e.def.small)) shadow(e.x + e.w / 2, e.y + e.h, e.w * 1.5); }
    for (let i = sh; i < L.shad.length; i++) L.shad[i].mesh.visible = false;
    for (const s of L.shots) s.spr.mid(c0 + s.x + s.w / 2, s.y + s.h / 2);
    for (const h of L.haz) { h.spr.sx = 1 + Math.sin(time * 60) * 0.25; h.spr.sy = h.h / (h.spr.h / S); h.spr.flip = Math.floor(time * 30) % 2 === 0; h.spr.mid(c0 + h.x + h.w / 2, h.y + h.h / 2); }
    for (const it of L.items) {
      const ix = c0 + it.x + it.w / 2, iy = it.y + it.h / 2 + (it.home ? 0 : Math.sin(time * 3.2 + it.ph) * 2);
      popOf(it, dt, 0.35); it.spr.mid(ix, iy);
      it.spr.mesh.material = !it.home && (time * 1.1 + it.ph * 0.13) % 1.3 < 0.07 && it.hal ? flashMat : atlasMat;      // a quick glint now and then
      if (it.hal) { it.hal.mesh.rotation.z = time * 1.4; it.hal.sc = 0.9 + Math.sin(time * 5 + it.ph) * 0.1; it.hal.mid(ix, iy); if (!fxLow() && Math.random() < dt * 5) { const q = part('tr_star', it.x + Math.random() * it.w, it.y + Math.random() * it.h, -20, -24, 0.4, 0); q.shrink = 1; } }
    }
    for (const c of L.clouds) c.spr.pos(c0 + c.x, c.y); run('draw', dt, time, c0);
    const Q = L.parts; let qj = 0;
    for (let i = 0; i < Q.length; i++) {
      const q = Q[i]; q.life -= dt;
      if (q.life <= 0) { q.spr.kill(); continue; }
      if (q.fr) { const k = 1 - q.life / q.max; q.spr.mesh.visible = k >= 0; if (k >= 0) q.spr.set(q.fr[Math.min(q.fr.length - 1, Math.floor(k * q.fr.length))]); }
      if (q.spin) q.spr.mesh.rotation.z += q.spin * dt;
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
const sw = SCENE.W / S, sh = SCENE.H / S;
    for (const l of LAYERS) { const o = Math.round(cx * l.f * S) / S; l.m.scale.set(VW, sh, 1); l.m.material.map.repeat.x = VW / sw; l.m.material.map.offset.x = (o % sw) / sw; l.m.position.set(cx + VW / 2, -(VH - sh / 2), 0); }
  }

  // ---------------------------------------------------------------- HUD
  const ICONC = {};
  function icon(name) { const pm = /^pl_(\d+)_\d+_[^@]*$/.exec(name); if (pm) name += '@' + save.hat + '.' + (save.paint[pm[1]] || 0); return ICONC[name] || (ICONC[name] = A.icon(hasFrame(name.replace(/#$/, '')) || /^pl_/.test(name) ? name : 'nut', 1)); }
  let hudKey = '', liveT = 0, passKey = '', buffKey = '';
  function hud() {
    if (!L || !P) return; L.hudD = false;
    const p = P, key = p.hp + '/' + p.maxhp + '|' + L.gold.join() + '|' + p.weapon + p.wl + '|' + p.charges + '/' + p.cap;
    if (key !== hudKey) {
      hudKey = key; let h = '';
      if (p.maxhp <= 7) for (let i = 0; i < p.maxhp; i++) h += '<img class="' + (i < p.hp ? (p.hp <= 1 ? 'low' : '') : 'off') + '" style="animation-delay:' + (i * 0.12).toFixed(2) + 's" src="' + icon(i < p.hp ? 'heart' : 'heart_e') + '" alt="">';
      else h = '<img src="' + icon('heart') + '" alt=""><b>' + p.hp + '/' + p.maxhp + '</b>';
      $('hearts').innerHTML = h; $('hearts').setAttribute('aria-label', p.hp + ' von ' + p.maxhp + ' Herzen');
      let g = ''; const len = L.flightGoal || L.def.len; [0.2, 0.5, 0.78].forEach((f, i) => { g += '<img class="' + (L.gold[i] ? 'got' : '') + '" style="left:' + Math.min(96, (f * L.def.len + 1.8) / len * 100).toFixed(1) + '%" src="' + icon(L.gold[i] ? 'gold' : 'gold_e') + '" alt="">'; });
      $('golds').innerHTML = L.run ? '' : g; let pips = ''; for (let i = 0; i < 5; i++) pips += '<i class="' + (i < p.wl ? 'on' : '') + '"></i>';
      $('wpn').innerHTML = '<img src="' + icon('cap_' + p.weapon) + '" alt="' + PU[p.weapon].name + '"><span class="pips">' + pips + '</span>';
      const sk = C.PLANES[p.pk].skill; $('acornIcon').src = icon('acorn'); $('bbIcon').src = icon(sk.icon); $('bb').classList.toggle('rdy', p.charges > 0);
      let ch = ''; for (let i = 0; i < p.cap; i++) ch += '<i class="' + (i < p.charges ? 'on' : '') + '"></i>'; $('bbCh').innerHTML = ch;
      $('trkPlane').src = icon('pl_' + p.pk + '_' + p.pi + '_0'); $('trkEnd').src = icon(L.def.boss ? 'skull' : 'star1');
    }
    if ($('acorns').textContent !== String(L.acorns)) { $('acorns').textContent = L.acorns; const c = $('acorns').parentNode; c.classList.remove('hop'); void c.offsetWidth; c.classList.add('hop'); }
    $('xpfill').style.width = Math.min(100, L.xp / L.need * 100) + '%'; $('xplvl').textContent = L.lvl;
    const c = $('combo'); c.innerHTML = '<b>x' + L.mult + '</b><span>' + L.combo + '</span>'; c.classList.toggle('on', L.combo >= 3); c.classList.toggle('hot', L.combo >= 25);
    let pk = ''; for (const id in p.pw) if (p.pw[id]) pk += id + p.pw[id]; if (pk !== passKey) { passKey = pk; const ids = Object.keys(p.pw).filter(id => p.pw[id]).slice(-6); $('passives').innerHTML = ids.map(id => '<img src="' + icon('cap_' + id) + '" alt="' + PU[id].name + '">').join(''); }
  }
  // things that move all the time: position on the route, running bonuses, cooldown rings (ten times a second)
  function hudLive(dt) {
    liveT -= dt; if (liveT > 0) return; liveT = 0.1; const p = P;
    const fr = flightReadout(state === 'done'); $('trkFill').style.width = $('trkPlane').style.left = fr.progress + '%'; const lab = fr.phase === 'boss' ? 'Bosskampf' : 'Strecke ' + fr.progress + ' Prozent'; if (lab !== L.flightLabel) { L.flightLabel = lab; $('track').setAttribute('aria-label', lab); $('track').classList.toggle('boss', fr.phase === 'boss'); }
    $('bb').style.setProperty('--k', (p.charges >= p.cap ? 1 : Math.min(1, p.meter / p.meterNeed)).toFixed(2)); $('eb').style.setProperty('--k', (1 - Math.max(0, p.evCd) / 1.9).toFixed(2)); $('eb').classList.toggle('rdy', p.evCd <= 0);
    if (L.comboT > 0) $('combo').style.setProperty('--k', (L.comboT / 2.5).toFixed(2));
    const B = [['inv', p.tInv, 7], ['slow', L.slow, 6], ['x2', L.x2, 12], ['mini', p.tMini, 12], ['wing', p.tWing, 12], ['freeze', L.freeze, 4], ['fury', L.fury, 8], ['clone', p.tClone, 10], ['goldrush', L.rush, 10], ['giant', p.tBig, 8], ['mirror', p.tMir, 10]].filter(q => q[1] > 0), k = B.map(q => q[0]).join() + (p.shield ? '+' : '');
    if (k !== buffKey) { buffKey = k; $('buffs').innerHTML = (p.shield ? '<span class="bf" style="--k:1"><img src="' + icon('cap_shield') + '" alt="Schutzblase"></span>' : '') + B.map(q => '<span class="bf" data-b="' + q[0] + '"><img src="' + icon('cap_' + q[0]) + '" alt="' + PU[q[0]].name + '"></span>').join(''); }
    if (B.length) B.forEach(q => { const e = $('buffs').querySelector('[data-b=' + q[0] + ']'); if (e) e.style.setProperty('--k', (q[1] / q[2]).toFixed(2)); });
  }
  let toastT = 0;
  function toast(text, dur) { const t = $('toast'); if (t.textContent !== text || toastT <= 0) { t.classList.remove('on'); void t.offsetWidth; } t.textContent = text; t.classList.add('on'); toastT = Math.min(dur || 1.6, 2.6); }
  function flightReadout(won) {
    const pct = Math.min(100, Math.floor(L.ft / L.flightGoal * 100));
    if (won || L.endT > 0) return { progress: 100, phase: 'finish' };
    if (L.boss && !L.boss.gone) return { progress: pct, phase: 'boss' };
    return { progress: pct, phase: pct === 100 ? 'finale' : 'route' };
  }
  // settings -> sound, buttons, body classes
  function applySet() {
    const q = save.set, r = document.documentElement.style; try { if (RAW_SND.setVolume) { RAW_SND.setVolume('music', q.mus / 100); RAW_SND.setVolume('sfx', q.sfx / 100); } } catch (e) {}
    r.setProperty('--bs', q.bsize / 100); r.setProperty('--bup', q.bup + 'px'); document.body.classList.toggle('lefty', q.left); document.body.classList.toggle('calm', fxLow()); autoLow = q.q === 2;
  }
  const SCREENS = ['title', 'pause', 'lvlup', 'done', 'fail'];
  function show(id) {
    if (id !== null) resetInput();
    SCREENS.forEach(k => $(k).classList.toggle('on', k === id));
    $('hud').classList.toggle('on', id !== 'title'); $('touch').classList.toggle('on', id === null);
    document.body.classList.toggle('playing', id === null);
  }

  // ---------------------------------------------------------------- level-up cards
  const RAR = C.RARITY;
  function cardWeight(id) {
    const d = PU[id], p = P, w = d.weight * RAR[d.r].k * (lv('luck') && d.r >= 2 ? 1.25 : 1) * (synOf(id) ? 1.5 : 1); if (!w) return 0;
    if (d.cat === 'w' || !pickOpen(id)) return 0;            // the main weapon is chosen before the flight
    if (id === 'wup') return p.wl >= 5 ? 0 : 26;
    if (d.cat === 'm') return lv(id) >= d.max ? 0 : lv(id) > 0 ? w * 1.3 : w;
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
      const k = ids.indexOf('wup');
      if (k >= 0) { out.push(ids.splice(k, 1)[0]); ws.splice(k, 1); }
    }
    // one card is always about the main weapon: a conversion or its next level
    const forGun = ids.filter(id => PU[id].cat === 'm' || id === 'wup'); if (!out.length && forGun.length) { let tot = 0; forGun.forEach(id => { tot += ws[ids.indexOf(id)]; }); let x = rand() * tot, got = forGun[0]; for (const id of forGun) { x -= ws[ids.indexOf(id)]; if (x <= 0) { got = id; break; } } const k = ids.indexOf(got); out.push(got); ids.splice(k, 1); ws.splice(k, 1); }
    while (out.length < n && ids.length) {
      let tot = 0; for (let i = 0; i < ws.length; i++) tot += ws[i];
      let x = rand() * tot, k = 0; for (; k < ws.length - 1; k++) { x -= ws[k]; if (x <= 0) break; }
      const id = ids[k]; ids.splice(k, 1); ws.splice(k, 1);
      out.push(id);
    }
    if (!out.length) out.push('rain');
    L.dbl = {}; out.forEach(id => { if (PU[id].cat === 'p' && lv(id) + 2 <= PU[id].max && rand() < 0.07 + 0.05 * lv('luck')) L.dbl[id] = true; });      // lucky card: two levels at once
    return out;
  }
  function cardLevel(id) {
    const ARW = '<img class="ar" src="' + icon('ic_arrow') + '" alt=" auf ">';
    const d = PU[id], p = P;
    if (id === 'wup') return 'Stufe ' + p.wl + ARW + (p.wl + 1);
    if (d.cat === 'm') return lv(id) ? 'Stufe ' + lv(id) + ARW + (lv(id) + 1) : 'verwandelt deine Waffe';
    if (d.cat === 'p') return d.max <= 1 ? 'Neu' : L.dbl && L.dbl[id] ? 'Glückskarte: +2 Stufen' : lv(id) ? 'Stufe ' + lv(id) + ARW + (lv(id) + 1) : 'Neu · Stufe 1';
    return 'Sofort';
  }
  const CATNAME = { w: 'Waffe', m: 'Umbau', p: 'Talent', i: 'Bonus' };
  // level of a card as dots: owned, the ones this card adds (they blink), still open. Where dots say nothing, a short word
  function cardFoot(id) {
    const d = PU[id], cur = id === 'wup' ? P.wl : lv(id), max = id === 'wup' ? 5 : d.max || 1, add = L.dbl && L.dbl[id] ? 2 : 1;
    if (id !== 'wup' && d.cat === 'i') return '<em>Sofort</em>';
    if (id !== 'wup' && d.cat === 'm' && !cur) return '<em>verwandelt deine Waffe</em>';
    if (max < 2 || max > 8) return '<em>' + cardLevel(id) + '</em>';
    let h = '<span class="pips" role="img" aria-label="Stufe ' + cur + ' von ' + max + ', danach ' + Math.min(max, cur + add) + '">'; for (let i = 0; i < max; i++) h += '<s class="' + (i < cur ? 'f' : i < cur + add ? 'n' : '') + '"></s>'; return h + '</span>' + (add > 1 ? '<em>Glückskarte</em>' : '');
  }
  function renderCards() {
    const box = $('pcards'); box.innerHTML = '';
    $('lvTitle').textContent = 'Stufe ' + (L.lvl - L.pending + 1) + ' erreicht!';
    L.offer.forEach((id, k) => {
      const d = PU[id], b = document.createElement('button');
      const sy = synOf(id), rr = sy ? 5 : L.dbl[id] ? Math.max(3, d.r) : d.r; b.className = 'pcard c' + d.cat + ' r' + rr; b.type = 'button';
      b.innerHTML = '<span class="pcI"><img src="' + icon('cap_' + (id === 'wup' ? P.weapon : id)) + '" alt=""></span><span class="pt"><b>' + (id === 'wup' ? PU[P.weapon].name + ' verbessern' : d.name) + '</b><span class="ds">' + (sy ? '«' + sy.name + '»: ' + sy.desc : d.desc) + '</span></span><span class="pcF"><span class="pcR"><u>' + RAR[rr].name + '</u><i>' + CATNAME[id === 'wup' ? 'w' : d.cat] + '</i></span>' + cardFoot(id) + '</span><kbd>' + (k + 1) + '</kbd>';
      b.addEventListener('click', () => choose(k));
      box.appendChild(b);
    });
    const rb = $('btnReroll'); rb.textContent = 'Neu mischen (' + L.rerolls + ')'; rb.disabled = L.rerolls <= 0; rb.style.display = L.rerolls > 0 || up('luck') > 0 ? '' : 'none';
  }
  G.drawTest = l => { L.offer = l; renderCards(); };      // tests only: show chosen cards
  function openCards() {
    if (state !== 'play') return;
    state = 'cards';
    L.offer = drawCards(); renderCards(); show('lvlup'); SND.sfx('levelup'); flashFx('quick'); P.pop = 0.18; hud();
  }
  function choose(k) {
    if (state !== 'cards' || !L.offer || !L.offer[k]) return false;
    const id = L.offer[k]; L.picks.push(id); stat('cards'); L.pending = Math.max(0, L.pending - 1); SND.sfx('card');
    if (L.dbl && L.dbl[id]) P.pw[id] = lv(id) + 1; pickup(id);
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
    if (kind === 'hat' || kind === 'paint') {
      const q = (kind === 'hat' ? C.HATS : C.PAINTS).find(h => h.id === id); if (!q || q.boss || wearOpen(kind, id) || save.acorns < q.cost) { SND.sfx('deny'); return false; }
      save.acorns -= q.cost; save[kind + 's'].push(id); SND.sfx('unlock'); persist(); return true;
    }
    return false;
  }
  function gun() { return gunOpen(save.weapon) ? save.weapon : planeGun(save.plane); }
  function select(kind, idx) {
    if (kind === 'weapon') { if (typeof idx !== 'string' || !gunOpen(idx)) { SND.sfx('deny'); return false; } save.weapon = idx; SND.sfx('ui'); persist(); if (state === 'menu') menuScene(); return true; }
    idx = idx | 0;
    if (kind === 'pilot') { if (!save.pilots[idx]) { SND.sfx('deny'); return false; } save.pilot = idx; }
    else if (kind === 'plane') { if (!planeOpen(idx)) { SND.sfx('deny'); return false; } save.plane = idx; const own = C.PLANES[idx].init.weapon; if (own) save.weapon = own; else if (!gunOpen(save.weapon)) save.weapon = 'nut'; }      // a plane brings its own weapon along; it can be changed afterwards
    else if (kind === 'hat') { if (!wearOpen('hat', idx)) { SND.sfx('deny'); return false; } save.hat = idx; }
    else if (kind === 'paint') { if (!wearOpen('paint', idx)) { SND.sfx('deny'); return false; } if (idx) save.paint[save.plane] = idx; else delete save.paint[save.plane]; }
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
    let plane = null; const ts = totalStars(); C.PLANES.slice().sort((a, b) => a.stars - b.stars).forEach(pl => { if (!plane && ts < pl.stars) plane = { id: pl.id, name: pl.name, stars: pl.stars, have: ts, missing: pl.stars - ts }; });
    return { buy: best, pilot: pilot, plane: plane };
  }

  // ---------------------------------------------------------------- stage flow
  // rating S / A / B / C from style, hits taken and golden acorns
  function rankOf(score, hits, stars) { const v = Math.min(4, score / 450) + stars - hits * 0.6 + (hits ? 0 : 1); return v >= 6 ? 'S' : v >= 4 ? 'A' : v >= 2 ? 'B' : 'C'; }
  // mode: 'win' | 'fail' | 'quit'. Banks acorns, merges stats, records stars, reports rewards and unlocks.
  // the endless flight: legs, metres and points of the whole run
  function endRun(mode) {
    const run = L.run, e = save.endless, dist = run.dist + Math.round(L.ft * 12), rewards = [{ id: 'collected', label: 'Gesammelt', acorns: L.acorns }], old = { legs: e.legs, dist: e.dist, score: e.score };
    if (run.n) rewards.push({ id: 'legs', label: run.n + (run.n === 1 ? ' Etappe' : ' Etappen') + ' geschafft', acorns: run.n * 60 });
    let total = 0; rewards.forEach(r => { total += r.acorns; }); const doneBefore = {}; C.MISSIONS.forEach(m => { doneBefore[m.id] = missionValue(m) >= m.goal; });
    save.acorns += total; const st = save.stats; for (const k in L.st) st[k] = (st[k] || 0) + L.st[k];
    st.acornsTotal = (st.acornsTotal || 0) + total; st.maxCombo = Math.max(st.maxCombo || 0, L.maxCombo); st.maxLevel = Math.max(st.maxLevel || 0, L.lvl); st.legs = Math.max(st.legs || 0, run.n); if (mode === 'fail') st.deaths = (st.deaths || 0) + 1;
    e.legs = Math.max(e.legs, run.n); e.dist = Math.max(e.dist, dist); e.score = Math.max(e.score, L.score);
    const newMissions = C.MISSIONS.filter(m => !doneBefore[m.id] && !save.missions[m.id] && missionValue(m) >= m.goal).map(m => ({ id: m.id, name: m.name, reward: m.reward })); persist();
    const res = { run: { legs: run.n, dist: dist, best: old, record: dist > old.dist && old.dist > 0 }, stage: L.i, win: false, quit: mode === 'quit', acorns: total, stars: 0, bestStars: 0, gold: [], time: Math.round(L.time), kills: L.kills, newUnlocks: [], rewards: rewards, missions: newMissions, next: nextGoals(), level: L.lvl, maxCombo: L.maxCombo, score: L.score, record: L.score > old.score && old.score > 0, rank: '', cards: L.picks.slice(), hitless: false, balance: save.acorns, hasNext: false, wind: 0, phase: 'run', skillUses: L.st.skills || 0, hits: L.st.hits || 0 };
    L.result = res; emit('stageEnd', res); return res;
  }
  function endlessOpen() { return !!(save.stages[STG.length - 1] && save.stages[STG.length - 1].done); }
  function startEndless(force) {
    if (!force && !endlessOpen()) { SND.sfx('deny'); return false; }
    if (state === 'play' || state === 'pause' || state === 'cards') endStage('quit');
    SND.init(); SND.pause(false); const fromMenu = state === 'menu'; if (fromMenu) { state = 'load'; resize(); } resetInput(); loadStage(0, { n: 0, dist: 0, seed: Math.floor(rand() * 1e6) }); state = 'play'; hudKey = ''; show(null); passKey = buffKey = '-'; liveT = 0; save.stats.runs = (save.stats.runs || 0) + 1;
    $('toast').classList.remove('on'); if (fromMenu) swish(); else $('curtain').className = ''; nameCard(); SND.music(L.def.theme); last = 0; hud(); return true;
  }
  // next leg: behind a curtain of clouds the world is exchanged, plane and build stay exactly as they are
  const KEEP_P = ['hp', 'maxhp', 'weapon', 'wl', 'pw', 'mods', 'shield', 'charges', 'cap', 'meter', 'x', 'y', 'tInv', 'tMini', 'tWing', 'tClone', 'tBig', 'tMir', 'jackN', 'pigN', 'vampK', 'heat', 'hitless', 'bank'];
  const KEEP_L = ['acorns', 'time', 'deaths', 'kills', 'combo', 'comboT', 'maxCombo', 'xp', 'lvl', 'need', 'pending', 'picks', 'rerolls', 'revives', 'repairs', 'st', 'hitBy', 'score', 'mult', 'style', 'syn', 'x2', 'fury', 'rush', 'slow'];
  function nextLeg() {
    const p0 = P, l0 = L, run = L.run; run.n++; run.dist += Math.round(L.ft * 12); run.hop = 0; if (L.skill) endSkill();
    loadStage(0, run); KEEP_P.forEach(k => { if (p0[k] !== undefined) P[k] = p0[k]; }); KEEP_L.forEach(k => { if (l0[k] !== undefined) L[k] = l0[k]; });
    if (run.n < 9 || run.n % 2) P.hp = Math.min(P.maxhp, P.hp + 1); P.inv = 2.2; P.charges = Math.min(P.cap, P.charges + 1); P.ly = P.y; for (let k = 0; k < 128; k += 2) { P.hist[k] = P.x - 12; P.hist[k + 1] = P.y; }
    hudKey = ''; passKey = buffKey = '-'; L.hudD = true; nameCard(); SND.music(L.def.theme); $('curtain').className = 'out'; last = 0; hud();
  }
  function nameCard() {
    const ln = $('lvlname'), run = L.run; ln.innerHTML = (run ? '<small>Endlos-Flug · ' + L.def.code + '</small>' + L.def.name + (run.n >= 12 ? '<small>Runde ' + (Math.floor(run.n / 12) + 1) + ': Treffer kosten ' + (Math.floor(run.n / 12) + 1) + ' Herzen</small>' : '') : '<small>Welt ' + (L.def.world + 1) + ' · ' + C.WORLDS[L.def.world].name + '</small>' + L.def.code + ' ' + L.def.name) + (P.wind ? '<small>Rückenwind: +' + P.wind + (P.wind === 1 ? ' Herz' : ' Herzen') + '</small>' : ''); ln.classList.remove('go'); void ln.offsetWidth; ln.classList.add('go');      // only shown at the start
  }
  function again() { return L.run ? startEndless(true) : startStage(L.i, true); }
  function endStage(mode) {
    if (!L || L.banked || state === 'menu') return null; L.banked = true; if (L.run) return endRun(mode);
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
    if (win) { const bon = Math.min(20 + 4 * def.world, Math.round(L.score / 60)); if (bon > 0) rewards.push({ id: 'style', label: 'Stil: ' + L.score + ' Punkte', acorns: bon }); }
    const record = win && L.score > (prev ? prev.score | 0 : 0);
    let total = 0; rewards.forEach(r => { total += r.acorns; });
    const doneBefore = {}, planesBefore = C.PLANES.map(pl => planeOpen(pl.id));
    C.MISSIONS.forEach(m => { doneBefore[m.id] = missionValue(m) >= m.goal; });
    save.acorns += total;
    const st = save.stats; for (const k in L.st) st[k] = (st[k] || 0) + L.st[k];
    st.acornsTotal = (st.acornsTotal || 0) + total; st.maxCombo = Math.max(st.maxCombo || 0, L.maxCombo); st.maxLevel = Math.max(st.maxLevel || 0, L.lvl);
    if (mode === 'fail') { st.deaths = (st.deaths || 0) + 1; save.tail = { s: L.i, n: (save.tail && save.tail.s === L.i ? save.tail.n : 0) + 1 }; }
    if (win && save.tail && save.tail.s === L.i) save.tail = { s: -1, n: 0 };
    if (win && P.hitless) { st.noHit = (st.noHit || 0) + 1; if (def.boss) st.noHitBoss = (st.noHitBoss || 0) + 1; }
    if (win) save.stages[L.i] = { done: true, stars: Math.max(stars, prev ? prev.stars | 0 : 0), best: prev && prev.best ? Math.min(prev.best, Math.round(L.time)) : Math.round(L.time), score: Math.max(prev ? prev.score | 0 : 0, L.score) };
    const newUnlocks = [];
    if (first && L.i + 1 < STG.length) newUnlocks.push({ kind: 'stage', id: L.i + 1, name: STG[L.i + 1].code + ' ' + STG[L.i + 1].name });
    if (first && L.i === STG.length - 1) newUnlocks.push({ kind: 'endless', id: 0, name: 'Endlos-Flug' });
    if (first && def.boss && L.i + 1 < STG.length) newUnlocks.push({ kind: 'world', id: def.world + 1, name: C.WORLDS[def.world + 1].name });
    if (first) (C.UNLOCKS[L.i] || []).slice().sort((a, b) => (PU[b].cat === 'w') - (PU[a].cat === 'w')).forEach(id => newUnlocks.push({ kind: PU[id].cat === 'w' ? 'gun' : 'power', id: id, name: PU[id].name }));
    if (win && def.boss && save.trophy[def.boss] === 1) [['hat', C.HATS], ['paint', C.PAINTS]].forEach(w => w[1].forEach(q => { if (q.boss === def.boss) newUnlocks.push({ kind: w[0], id: q.id, name: q.name }); }));      // trophies for the wardrobe
    C.PLANES.forEach(pl => { if (!planesBefore[pl.id] && planeOpen(pl.id)) newUnlocks.push({ kind: 'plane', id: pl.id, name: pl.name }); });
    const newMissions = C.MISSIONS.filter(m => !doneBefore[m.id] && !save.missions[m.id] && missionValue(m) >= m.goal).map(m => ({ id: m.id, name: m.name, reward: m.reward }));
    persist();
    const flight = flightReadout(win);
    const res = { stage: L.i, win: win, quit: mode === 'quit', acorns: total, stars: stars, bestStars: save.stages[L.i] ? save.stages[L.i].stars : 0, gold: L.gold.slice(), time: Math.round(L.time), kills: L.kills, newUnlocks: newUnlocks,
      rewards: rewards, missions: newMissions, next: nextGoals(), level: L.lvl, maxCombo: L.maxCombo, score: L.score, record: record, rank: rankOf(L.score, L.hits0 = L.st.hits | 0, stars), cards: L.picks.slice(), firstClear: first, hitless: win && P.hitless, balance: save.acorns, hasNext: win && L.i + 1 < STG.length, wind: win ? 0 : tailWind(L.i),
      progress: flight.progress, phase: flight.phase, skillUses: L.st.skills || 0, hits: L.st.hits || 0 };
    L.result = res; emit('stageEnd', res); return res;
  }
  function finish() {
    if (state !== 'play') return; if (L.run) { L.run.hop = 0.45; $('curtain').className = 'in'; SND.sfx('win'); return; } SND.amb('wind', 0); SND.amb('rain', 0);
    if (L.skill) endSkill();
    state = 'done'; SND.music(null); SND.sfx('win');
    const res = endStage('win');      // js/meta.js fills the result panel on the stageEnd event
    if (res.missions.length) SND.sfx('mission');
    burst('spark', pcx(), pcy(), 16, 110, 0.9);
    show('done'); hud();
  }
  function fail() {
    if (state !== 'play') return; SND.amb('wind', 0); SND.amb('rain', 0);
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
    return { stage: L.i, run: L.run ? { n: L.run.n, name: L.def.name } : null, level: L.lvl, weapon: { id: P.weapon, lvl: P.wl, name: G.gunName() }, items: items, plane: P.pk, pilot: P.pi, charges: P.charges, cap: P.cap, hp: P.hp, maxhp: P.maxhp, shield: !!P.shield, acorns: L.acorns, kills: L.kills, time: Math.round(L.time) };
  }
  function startStage(i, force) {
    i = typeof i === 'string' && i !== '' ? +i : i; if (!Number.isInteger(i) || !STG[i] || (!force && !stageOpen(i))) { SND.sfx('deny'); return false; }
    if (state === 'play' || state === 'pause' || state === 'cards') endStage('quit');
    SND.init(); SND.pause(false);
    const fromMenu = state === 'menu'; if (fromMenu) { state = 'load'; resize(); } resetInput(); loadStage(i); state = 'play'; if (fromMenu) swish(); hudKey = ''; show(null); passKey = buffKey = '-'; liveT = 0;
    save.stats.runs = (save.stats.runs || 0) + 1;
    nameCard();
$('toast').classList.remove('on');
    SND.music(L.def.theme); last = 0; hud();
    return true;
  }
  function menuScene() { loadStage(Math.floor(highestOpen() / 4) * 4); P.inv = 0; P.x = TV.w * TV.fx - P.w / 2; P.y = TV.oy + TV.h * TV.fy; }
  function swish() { const c = $('curtain'); c.className = 'cover'; void c.offsetWidth; c.className = 'out'; SND.sfx('swoop'); }      // clouds sweep over the picture when a flight starts from the menu
  let menuT = 0;                                            // the second tap of a double tap on "Menü" must not hit the start button below it
  function toMenu() {
    menuT = Date.now(); $('curtain').className = '';
    if (state === 'play' || state === 'pause' || state === 'cards') endStage('quit');
    state = 'menu'; resize(); SND.amb('wind', 0); SND.amb('rain', 0); SND.inten(1); SND.pause(false); SND.music('menu'); menuScene(); buildMenu(); show('title'); emit('menu', { save: save });
  }

  // ---------------------------------------------------------------- menu: the hub UI lives in js/meta.js and redraws on this event
  function buildMenu() { emit('refresh', save); }

  // ---------------------------------------------------------------- input
  const KEYS = { ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down' };
  const downKeys = new Set();
  const SKILL_KEYS = { KeyX: 1, Space: 1, KeyK: 1, KeyJ: 1, KeyB: 1 };
  const EVADE_KEYS = { ShiftLeft: 1, ShiftRight: 1, KeyC: 1, KeyL: 1 };
  function evade() { if (state === 'play') run('evade'); }
  function highestOpen() { let i = 0; while (i + 1 < STG.length && stageOpen(i + 1)) i++; return i; }
  addEventListener('keydown', e => {
    const k = KEYS[e.code];
    if (state === 'play' && (k || SKILL_KEYS[e.code])) e.preventDefault();
    if (e.repeat) return;
    if (k && state === 'play') { downKeys.add(e.code); inp[k] = true; }
    if (state === 'cards') { const d = e.code.indexOf('Digit') === 0 ? +e.code.slice(5) : e.code.indexOf('Numpad') === 0 ? +e.code.slice(6) : 0; if (d >= 1 && d <= 4) choose(d - 1); else if (e.code === 'KeyR') reroll(); return; }
    if (e.code === 'Escape' || e.code === 'KeyP') { if (state === 'play') setPause(true); else if (state === 'pause') setPause(false); return; }
    if (e.code === 'Enter') { if (e.target && e.target.closest && e.target.closest('button')) return;   // a focused button handles Enter itself
      if (state === 'menu') startStage(highestOpen()); else if (state === 'done' && L.result && L.result.hasNext) startStage(L.i + 1); else if (state === 'fail') again(); else if (state === 'pause') setPause(false); return; }
    if (SKILL_KEYS[e.code] && state === 'play') { SND.init(); useSkill(); }
    if (EVADE_KEYS[e.code] && state === 'play') { SND.init(); e.preventDefault(); evade(); }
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
  const eb = $('eb'); eb.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); eb.classList.add('dn'); SND.init(); evade(); }); ['pointerup', 'pointercancel', 'pointerleave'].forEach(k => eb.addEventListener(k, () => eb.classList.remove('dn'))); eb.addEventListener('click', e => { if (e.detail === 0) evade(); });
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
    if (state === 'play' && dragId !== null && e.pointerType === 'touch' && e.pointerId !== dragId && !(e.target.closest && e.target.closest('button,.tb'))) { evade(); return; }      // second finger: evade
    if (state !== 'play' || P.dead || dragId !== null || e.button !== 0 || (e.target.closest && e.target.closest('button,.tb'))) return;
    dragId = e.pointerId; dragX = e.clientX; dragY = e.clientY;
    if (e.pointerType === 'mouse') try { app.setPointerCapture(e.pointerId); } catch (_) {}    // window release handlers also cover synthetic and uncaptured pointers
    SND.init();
  });
  app.addEventListener('pointermove', e => {
    if (e.pointerId !== dragId || state !== 'play' || P.dead) return;
    const k = VW / ($('stage').clientWidth || VW) * 1.15 * (1 + lv('turbo') * 0.1) * P.spd * save.set.sens / 100;
    if (L.skill && L.skill.hold) { dragX = e.clientX; dragY = e.clientY; return; }
    if (!(L.skill && L.skill.id === 'sk_dash')) P.x = clamp(P.x + (e.clientX - dragX) * k * P.slowK, 4, VW - 34);
    P.y = clamp(P.y + (e.clientY - dragY) * k * P.slowK, topY(), GROUND_Y - 11);
    dragX = e.clientX; dragY = e.clientY;
  });
  const dragEnd = e => { if (e.pointerId === dragId) dropDrag(); };
  addEventListener('pointerup', dragEnd); addEventListener('pointercancel', dragEnd);
  app.addEventListener('lostpointercapture', e => { if (e.target === app) dragEnd(e); });
  document.addEventListener('contextmenu', e => e.preventDefault());

  const click = (id, fn) => $(id).addEventListener('click', fn);
  click('btnPlay', () => { if (Date.now() - menuT < 450) return; SND.init(); SND.sfx('ui'); startStage(highestOpen()); });
  click('btnPause', () => setPause(true));
  click('btnResume', () => setPause(false));
  click('btnRestart', again);
  click('btnMenu', toMenu); click('btnMenu2', toMenu); click('btnMenu3', toMenu);
  click('btnShop', toMenu);         // js/meta.js then opens the workshop tab
  click('btnAgain', () => again()); click('btnRetry', again);
  click('btnNext', () => startStage(L.i + 1));
  click('btnReroll', reroll);
  function fxLabel() { const t = save.fx === false ? 'Effekte: sanft' : 'Effekte: voll'; $('btnFx').textContent = t; $('btnFx2').textContent = t; }
  function toggleFx() { save.fx = save.fx === false; persist(); applySet(); fxLabel(); SND.sfx('ui'); }
  click('btnFx', toggleFx); click('btnFx2', toggleFx);
  function muteLabel() { const t = SND.isMuted() ? 'Ton: aus' : 'Ton: an'; $('btnMute').textContent = t; $('btnMute2').textContent = t; }
  function toggleMute() { SND.init(); SND.setMuted(!SND.isMuted()); muteLabel(); if (state === 'menu') SND.music('menu'); }
  click('btnMute', toggleMute); click('btnMute2', toggleMute);
  // Full screen. iPhones cannot do it from a page: there the button explains the way over the home screen (and is hidden once started from there)
  const fullEl = document.documentElement, fullReq = fullEl.requestFullscreen || fullEl.webkitRequestFullscreen, standalone = navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  if (standalone && !fullReq) $('btnFull').hidden = true;
  if (location.hash === '#vollbild' && !standalone) addEventListener('flitz:ready', () => setTimeout(fullTip, 900));
  click('btnFull', () => {
    try { if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else if (fullReq) { const r = fullReq.call(fullEl); if (r && r.catch) r.catch(() => {}); } else fullTip(); } catch (e) { fullTip(); }
  });
  function fullTip() {
    if (window.self !== window.top) { const w = window.open(location.href.split('#')[0] + '#vollbild', '_blank'); if (w) return; }      // inside the arcade page: the home screen needs the game in its own tab, the hint waits there
    let t = $('fullTip'); if (!t) { t = document.createElement('p'); t.id = 'fullTip'; t.setAttribute('role', 'status'); t.textContent = 'Auf dem iPhone geht Vollbild so: auf «Teilen» tippen, dann «Zum Home-Bildschirm». Von dort startet WildNutz ohne Leisten.'; $('title').appendChild(t); t.addEventListener('click', () => t.classList.remove('on')); }
    t.classList.add('on'); clearTimeout(fullTip.t); fullTip.t = setTimeout(() => t.classList.remove('on'), 9000);
  }

  // ---------------------------------------------------------------- loop
  function resize() {
    document.body.classList.toggle('titleview', state === 'menu'); const st = $('stage'), w = st.clientWidth || 320, h = st.clientHeight || VH; fitKey = sizeKey();
    if (state === 'menu') {                                // title: a close-up of the world in whole pixel steps, the camera shows only a part of the field
      const k = Math.max(2, Math.round(h / (w < h * 1.15 ? 152 : 128))), tw = Math.ceil(w / k), th = Math.min(VH, Math.ceil(h / k)), v = clamp(Math.max(tw, Math.round(VH * w / h)), Math.round(240 * Z), 640);
      TV.k = k; TV.w = tw; TV.h = th; TV.oy = Math.max(0, GROUND_Y + 17 - th); VW = v; resize.done = false; present(tw, th, tw * k, th * k);
      cam.left = 0; cam.right = tw; cam.top = -TV.oy; cam.bottom = -(TV.oy + th); cam.updateProjectionMatrix(); sky.scale.set(VW, VH, 1); if (L) paintSky(L.th); return;
    }
    const nw = Math.max(Math.round(240 * Z), Math.min(Math.round(440 * Z), Math.round(VH * w / h)));      // aspect 1.36 .. 2.5
    present(nw, VH, w, h);
    if (nw !== VW || !resize.done) {
      VW = nw; resize.done = true;
      cam.left = 0; cam.right = VW; cam.top = 0; cam.bottom = -VH; cam.updateProjectionMatrix();
      sky.scale.set(VW, VH, 1);
      if (L) paintSky(L.th);
    }
  }
  addEventListener('resize', resize);
  // Phones often report the turn before the page has its new size (or not at all in full screen): watch the size of the stage itself
  let fitKey = '', fitTick = 0; function sizeKey() { const st = $('stage'); return st.clientWidth + 'x' + st.clientHeight + '@' + (window.devicePixelRatio || 1); }
  function watchSize() { if (sizeKey() !== fitKey) dispatchEvent(new Event('resize')); }
  if (window.ResizeObserver) new ResizeObserver(watchSize).observe($('stage'));
  addEventListener('orientationchange', () => { [60, 250, 600].forEach(t => setTimeout(watchSize, t)); }); if (window.visualViewport) visualViewport.addEventListener('resize', watchSize);

  // ---------------------------------------------------------------- the plane on the title screen
  function titleFly(dt) {
    const p = P, v = TV; v.t += dt; const e = clamp((v.t - 0.15) / 1.5, 0, 1), q = 1 - Math.pow(1 - e, 3), tx = v.w * v.fx - p.w / 2, ty = v.oy + v.h * v.fy, x0 = p.x, y0 = p.y;
    p.x = -70 + (tx + 70) * q; p.y = ty + Math.sin(clock * 1.7) * 4 + Math.sin(clock * 0.63) * 3; p.ox = p.oy = 0; p.rot = 0; p.roll = 0; p.inv = 0; if (p.faceT > 0) p.faceT -= dt;
    if (e < 1 && e > 0.32) { const a = (e - 0.32) / 0.68 * 6.283; p.ox = Math.sin(a) * 20; p.oy = (Math.cos(a) - 1) * 17; p.rot = a; }      // comes in with a looping
    if (v.trick > 0) { v.trick -= dt; const k = 1 - v.trick / 0.7; if (v.kind) { const a = k * 6.283; p.ox = Math.sin(a) * 24; p.oy = (Math.cos(a) - 1) * 18; p.rot = a; } else p.roll = k * 12.566; if (Math.random() < dt * 40) part('tr_star', pcx() - 8, pcy() + (Math.random() - 0.5) * 14, -60, 0, 0.5, 0).shrink = 1.2; }
    p.tilt = Math.cos(clock * 1.7) * -0.35; p.ly = p.y; v.puff -= dt; if (v.puff <= 0 && v.t > 0.2 && p.fly.ex !== '') { v.puff = 0.1; const s = part(p.fly.ex || 'puff', p.x + p.ox - 16, pcy() + p.oy - 3 + Math.random() * 3, -46, (Math.random() - 0.5) * 12, 0.6, 0); s.shrink = 1; s.spr.mesh.renderOrder = 28; }
    void x0; void y0;
  }
  function titleTrick() { if (state !== 'menu' || TV.trick > 0 || TV.t < 1.7) return; TV.trick = 0.7; TV.kind = !TV.kind; P.face = 7; P.faceT = 1.3; SND.init(); SND.sfx('roll'); burst('tr_star', pcx(), pcy(), 8, 90, 0.6); }

  let last = 0, clock = 0; const titleEl = $('title');
  function frame(now) {
    requestAnimationFrame(frame);
    let dt = last ? (now - last) / 1000 : 1 / 60; last = now;
    if (dt > 0.05) dt = 0.05;
    if (!(dt > 0)) return;                               // two frames with the same timestamp (or a clock going backwards): skip
    if ((++fitTick & 31) === 0) watchSize();
    if (window.__flitz.manual) { if (!window.__flitz.norender) draw(); return; }
    pad(); quality(dt); step(dt);
  }
  // adaptive quality: three slow seconds in a row switch the extras off (setting: automatic / high / low)
  let ema = 1 / 60, slowT = 0;
  function quality(dt) { const was = autoLow; qualityNow(dt); if (was !== autoLow) { resize.done = false; resize(); } }      // low quality also drops the enlarged output
  function qualityNow(dt) { const q = save.set.q; if (q) { autoLow = q === 2; return; } if (state !== 'play') return; ema += (dt - ema) * 0.05; slowT = ema > 1 / 44 ? slowT + dt : Math.max(0, slowT - dt); if (slowT > 3) autoLow = true; }
  // game pad: stick / cross to fly, A special, B or X evade, Start pause
  const padOn = {}; function pad() {
    const gs = navigator.getGamepads ? navigator.getGamepads() : [], g = gs && [...gs].find(Boolean); if (!g) return; const ax = g.axes || [], bt = i => !!(g.buttons[i] && g.buttons[i].pressed);
    if (state === 'play') [['left', ax[0] < -0.35 || bt(14)], ['right', ax[0] > 0.35 || bt(15)], ['up', ax[1] < -0.35 || bt(12)], ['down', ax[1] > 0.35 || bt(13)]].forEach(q => { if (q[1]) { inp[q[0]] = true; padOn[q[0]] = true; } else if (padOn[q[0]]) { inp[q[0]] = false; padOn[q[0]] = false; } });
    const edge = (k, on, fn) => { if (on && !padOn[k]) fn(); padOn[k] = on; }; edge('a', bt(0), () => { if (state === 'play') useSkill(); else if (state === 'cards') choose(0); }); edge('b', bt(1) || bt(2), () => { if (state === 'cards') choose(1); else evade(); }); edge('y', bt(3), () => { if (state === 'cards') choose(2); }); edge('s', bt(9), () => setPause(state === 'play'));
  }
  function step(dt) {
    if (!(dt >= 0)) return;
    clock += dt;
    if (state === 'play' && L.run && L.run.hop > 0) { L.run.hop -= dt; P.inv = 1; if (L.run.hop <= 0) nextLeg(); }
    if (state === 'play') {
      if (L.stop > 0) { L.stop -= dt; dt *= 0.05; }      // hit-stop: real-time timer, slowed simulation
      if (L.slowmo > 0) { L.slowmo -= dt; dt *= 0.34; }
      L.time += dt;
      const n = Math.max(1, Math.ceil(dt / (1 / 100)));
      for (let i = 0; i < n && state === 'play'; i++) updFly(dt / n);
      if (state === 'play' && L.pending > 0 && !P.dead && L.endT <= 0) openCards();
    } else if (state === 'menu') { L.scroll += 34 * dt; titleFly(dt); }
    if (toastT > 0) { toastT -= dt; if (toastT <= 0) $('toast').classList.remove('on'); }
    const covered = state === 'menu' && titleEl.classList.contains('room');      // a painted room lies over the picture: nothing to draw
    if (state !== 'pause' && state !== 'cards' && !covered) { syncFly(dt, clock); updCamera(dt); }
    if (state !== 'menu') { if (L.hudD) hud(); hudLive(dt); }
    if (!window.__flitz.norender && !covered) draw();
  }

  function hasStoredSave() { try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; } }
  function boot(data) {
    if (data && data.save) { if (adopt(data.save)) persist(); }
    if (!hasStoredSave() && window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) save.fx = false;
    initMods(); applySet(); resize(); menuScene(); buildMenu(); muteLabel(); fxLabel(); show('title');
    // the menu tune can only start after the first user gesture (browser audio policy)
    const kick = () => { removeEventListener('pointerdown', kick); if (state === 'menu') { SND.init(); SND.music('menu'); } }; addEventListener('pointerdown', kick);
    requestAnimationFrame(frame); emit('menu', { save: save });
  }

  // ---------------------------------------------------------------- public API (used by the Meta/UI layer)
  window.FLITZ = { save: save, persist: persist, CONTENT: C, totalStars: totalStars, stageOpen: stageOpen, planeOpen: planeOpen, wearOpen: wearOpen, gunOpen: gunOpen, pickOpen: pickOpen, gun: gun, titleTrick: titleTrick, titleAt: (x, y) => { TV.fx = x; TV.fy = y; }, resize: () => { resize.done = false; resize(); }, resetSave: resetSave, restoreSave: restoreSave, hasBackup: hasBackup, startStage: i => startStage(i), toMenu: toMenu,
    buy: buy, select: select, claim: claim, missions: missions, next: nextGoals, on: on, icon: icon, state: () => state, result: () => (L && L.result) || null, retry: again, startEndless: () => startEndless(), endlessOpen: endlessOpen,
    useSkill: useSkill, evade: evade, applySet: applySet, pause: setPause, refresh: buildMenu, build: buildInfo };

  // test hook (used by the automated checks; harmless in play)
  window.__flitz = { manual: false, norender: false, step: step, pop: pop, state: () => state, P: () => P, L: () => L, inp: inp, view: view, save: save,
    start: i => startStage(i, true), endless: () => startEndless(true), ENDL: ENDL, nextLeg: nextLeg, menu: toMenu, pickup: pickup, skill: useSkill, evade: evade, G: G, renderer: renderer, mods: MODS, setPlaneHp: n => { P.hp = n; }, bomb: useSkill, cards: () => (L.offer || []).slice(), choose: choose, reroll: reroll,
    spawn: (type, y, o) => spawnFly(Object.assign({ type: type, y: y }, o || {})), spawnBoss: spawnBoss, xp: addXp, charge: n => { P.charges = Math.min(P.cap, P.charges + (n || 1)); hudKey = ''; L.hudD = true; },
    setSave: o => { adopt(Object.assign(freshSave(), o || {})); persist(); if (state === 'menu') { menuScene(); buildMenu(); } return save; },
    seed: n => { rand = n === undefined || n === null ? Math.random : rng(n); }, vw: () => VW, geo: () => ({ z: Z, top: topY(), bot: GROUND_Y - 11, ground: GROUND_Y, scroll: SCROLL, vh: VH, ym: YM }), missing: () => Object.keys(Spr.missing), finish: finish, fail: fail, sprites: () => world.children.length };

  const hot = window.claude && window.claude.hot;
  if (hot && hot.snapshot) hot.snapshot(() => ({ save: save }));
  if (hot && hot.ready) hot.ready(boot); else boot(hot && hot.data || {});
})();
