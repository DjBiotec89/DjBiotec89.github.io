// BOUNCEYARD – Roguelike-Ricochet-Breakout (Prototyp Kapitel 1: Kullerhain)
import { paintField, pulse } from './ambience.js';
import * as THREE from '../vendor/three.module.min.js';
import { LW, LH, renderer, scene, camera, manager, tex, img, canvasTex, Sprite, rect, placeRect, quad, emit, updateParticles, clearParticles, FXQ } from './pixel.js';
import { MARBLES, ENEMIES, POWERUPS, RARITY, EVENTS, BOSS, SYNERGIES, BIOMES, EVENT_LEVELS, PLATFORMS } from './content.js';
const PLAT_BY = Object.fromEntries(PLATFORMS.map((p) => [p.id, p]));
PLATFORMS.forEach((p) => tex(`assets/plat/${p.id}.png`));
import { Audio } from './audio.js';
import { BASE, BASE_BY, fuse, sheetCanvas, drawFrame, stats as gStats, stars, skillText, elementName, ELEMENTS, TRIGGERS, EFFECTS, MUTATIONS, RAR, RAR_KEYS, rarOf } from './genome.js';

const $ = (id) => document.getElementById(id);
const stage = $('stage');
renderer.domElement.className = 'gl';
stage.prepend(renderer.domElement);
const sfx = new Audio();

// ---------------------------------------------------------------- Konstanten
const WALL = 8, TOP = 18, PLAT_Y = 250, DANGER = 210, GRAV = 85, BASE_SPEED = 172;
const COLS = 10, COL_X = (c) => 18 + c * 16, ROW_Y = (r) => 46 + r * 16;
const rnd = (a = 1, b) => (b === undefined ? Math.random() * a : a + Math.random() * (b - a));
const pick = (a) => a[(Math.random() * a.length) | 0];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------------------------------------------------------------- Speicherstand
const SAVE_KEY = 'bounceyard_rogue_v1';
const save = Object.assign({ glanz: 0, unlocked: { nib: true }, best: 0, runs: 0, wins: 0, sel: 'nib', sound: true, inv: null, cores: 0, book: {}, ws: {}, uidN: 1, selU: null, plats: { moos: true }, platSel: 'moos' }, (() => { try { return JSON.parse(localStorage.getItem(SAVE_KEY)) || {}; } catch (e) { return {}; } })());
function addInv(g) { const uid = save.uidN++; save.inv.push({ uid, g }); save.book[g.id] = g; return uid; }
if (save.calm === undefined) save.calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
function applyOptions() {
  stage.classList.toggle('calm', !!save.calm);
  stage.classList.toggle('contrast', !!save.contrast);
}
applyOptions();
const FREE_PLATS = ['moos', 'kissen', 'breit', 'nadel'];
const platLv = (id) => (save.plats[id] === true ? 1 : save.plats[id] || 0);
function platInst(id) {
  const B = PLAT_BY[id] || PLAT_BY.moos, lv = Math.max(1, platLv(B.id)), P = { ...B, lv }, k = lv - 1;
  P.dmg = (B.dmg || 1) * (1 + 0.06 * k); P.w = B.w + k;
  if (B.gun) P.gun = B.gun * (1 - 0.08 * k); if (B.ghost) P.ghost = Math.max(5, B.ghost - 1.5 * k); if (B.heal) P.heal = Math.max(8, B.heal - 2 * k);
  if (B.zap && lv >= 4) P.zap = 2; if (B.mortar && lv >= 5) P.mortar = 1; if (B.drill && lv >= 3) P.drill = 2; if (B.bounceCharge && lv >= 3) P.bounceCharge = B.bounceCharge + 1;
  P.splitMax = 4 + Math.floor(k / 2); return P;
}
function initMeta() {
  for (const id of FREE_PLATS) if (!platLv(id)) save.plats[id] = 1;
  if (!save.inv) { save.inv = []; for (const k of Object.keys(save.unlocked)) if (BASE_BY[k]) addInv(BASE_BY[k]); }
  if (!save.inv.length) { save.unlocked.nib = true; addInv(BASE_BY.nib); }
  if (!save.inv.some((x) => x.uid === save.selU)) save.selU = save.inv[0].uid;
}
const selItem = () => save.inv.find((x) => x.uid === save.selU);
const ws = (k) => save.ws[k] || 0;
const buzz = (p) => { if (save.vib !== false && navigator.vibrate) try { navigator.vibrate(p); } catch (e) {} };
const persist = () => { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch (e) {} };

// ---------------------------------------------------------------- Assets vorladen
const ENEMY_KEYS = Object.keys(ENEMIES);
ENEMY_KEYS.forEach((k) => tex(`assets/enemies/${k}.png`));
tex('assets/misc/e_shot.png'); tex('assets/ui/i_warn.png');
BIOMES.forEach((b) => { tex(`assets/enemies/${b.boss}.png`); tex(`assets/biomes/${b.id}/platform.png`); });
BASE.filter((g) => g.png).forEach((g) => tex(`assets/chars/${g.key}.png`));
['platform', 'coin', 'heart', 'crown', 'alert', 'bumper', 'fx_saw0', 'fx_rocket', 'fx_hole0', 'fx_ember', 'fx_star', 'fx_spike', 'p_seed', 'p_slime', 'p_spark', 'p_rock', 'p_ice', 'p_pellet', 'shard', 'drone', 'shadow'].forEach((k) => tex(`assets/misc/${k}.png`));
const BT = BIOMES.map((b) => ({ g: [0, 1, 2, 3].map((i) => img(`assets/biomes/${b.id}/floor_${i}.png`)), hedge: img(`assets/biomes/${b.id}/wall.png`) }));
let TILE = BT[0];
const MAPI = {}; ['kampf', 'elite', 'schatz', 'laden', 'rast', 'ereignis', 'boss', 'sonder'].forEach((k) => (MAPI[k] = img(`assets/map/${k}.png`)));
const CHARI = {}; BASE.filter((g) => g.png).forEach((g) => (CHARI[g.key] = img(`assets/chars/${g.key}.png`)));
const gTexCache = {};
function gTex(g) { if (g.png) return tex(`assets/chars/${g.key}.png`); if (!gTexCache[g.id]) gTexCache[g.id] = canvasTex(sheetCanvas(g)); return gTexCache[g.id]; }
function gImg(g) { return g.png ? CHARI[g.key] : sheetCanvas(g); }

// Mini-Murmel-Texturen (8×8) zur Laufzeit
function miniTex(col) {
  const c = document.createElement('canvas'); c.width = c.height = 8; const g = c.getContext('2d');
  const rows = ['..kkkk..', '.kccccк.', 'kchcccck', 'kccccddk', 'kccccddk', 'kcccdddk', '.kdddkk.', '..kkkk..'];
  const pal = { k: '#2b1d3a', c: col, h: '#ffffff', d: shade(col, 0.72) };
  rows.forEach((r, y) => [...r].forEach((ch, x) => { const p = pal[ch === 'к' ? 'k' : ch]; if (p) { g.fillStyle = p; g.fillRect(x, y, 1, 1); } }));
  return canvasTex(c);
}
function shade(hex, f) { const n = parseInt(hex.slice(1), 16); const r = ((n >> 16) & 255) * f, gg = ((n >> 8) & 255) * f, b = (n & 255) * f; return `rgb(${r | 0},${gg | 0},${b | 0})`; }
const MINI = {}; const miniFor = (col) => MINI[col] || (MINI[col] = miniTex(col));

// ---------------------------------------------------------------- Hintergrund (Kacheln)
let bgMesh = null;
function drawGrass(g, w, h, seed = 1) {
  let s = seed; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let y = 0; y < h; y += 16) for (let x = 0; x < w; x += 16) {
    const v = r(); g.drawImage(TILE.g[v < 0.7 ? 0 : v < 0.84 ? 1 : v < 0.94 ? 2 : 3], x, y);
  }
}
function drawHedge(g, x, y, w, h) { for (let yy = y; yy < y + h; yy += 8) for (let xx = x; xx < x + w; xx += 8) g.drawImage(TILE.hedge, xx, yy); }
const bgCache = {};
function edgeBg(bi) {
  const st = document.getElementById('stage'); if (!st) return; const r = st.getBoundingClientRect(), u = r.width / LW;
  const b = document.body.style; b.backgroundImage = `url(assets/biomes/${BIOMES[bi].id}/wall.png)`; b.backgroundSize = `${8 * u}px ${8 * u}px`; b.backgroundPosition = `${r.left}px ${r.top}px`; b.backgroundRepeat = 'repeat'; b.imageRendering = 'pixelated';
  edgeBg.bi = bi;
}
addEventListener('resize', () => edgeBg(edgeBg.bi || 0));
function buildBg(bi = 0) {
  edgeBg(bi);
  TILE = BT[bi];
  if (bgCache[bi]) { if (bgMesh) bgMesh.material.map = bgCache[bi]; else bgMesh = quad(bgCache[bi], 0, 0, LW, LH, 0); return; }
  const c = document.createElement('canvas'); c.width = LW; c.height = LH; const g = c.getContext('2d');
  drawGrass(g, LW, LH, 7);
  drawHedge(g, 0, 0, WALL, LH); drawHedge(g, LW - WALL, 0, WALL, LH); drawHedge(g, 0, 0, LW, TOP);
  g.fillStyle = '#2b1d3a'; g.fillRect(WALL, TOP, LW - WALL * 2, 1); g.fillRect(WALL - 1, TOP, 1, LH); g.fillRect(LW - WALL, TOP, 1, LH);
  g.fillStyle = 'rgba(43,29,58,0.35)'; g.fillRect(WALL, TOP + 1, LW - WALL * 2, 2); g.fillRect(WALL, TOP, 2, LH);
  // Steuerzone unter der Plattform
  const zy = PLAT_Y + 16;
  const pad = g.createLinearGradient(0, zy, 0, LH);
  pad.addColorStop(0, 'rgba(44,30,62,0.83)');
  pad.addColorStop(1, 'rgba(24,18,39,0.97)');
  g.fillStyle = pad; g.fillRect(WALL, zy, LW - WALL * 2, LH - zy);
  g.fillStyle = 'rgba(255,252,240,0.35)'; g.fillRect(WALL, zy, LW - WALL * 2, 1);
  g.fillStyle = 'rgba(255,252,240,0.5)';

  bgCache[bi] = canvasTex(c);
  if (bgMesh) bgMesh.material.map = bgCache[bi]; else bgMesh = quad(bgCache[bi], 0, 0, LW, LH, 0);
}

// ---------------------------------------------------------------- Zustand
const G = {
  mode: 'title', auto: false, hitstop: 0, t: 0, shake: 0, hint: '', run: null, room: null,
  ptr: { down: false, x: 90, y: 200, sx: 0, sy: 0, t0: 0, moved: 0, zone: null }, keys: {}, dialog: null,
};
const world = new THREE.Group(); scene.add(world);

// Gefahrenlinie & Zielpunkte
const dangerDots = []; for (let x = WALL + 2; x < LW - WALL; x += 4) dangerDots.push(rect(x, DANGER, 2, 1, '#ff5a6e', 3, 0.35, world));
const inkRect = rect(WALL, TOP, LW - WALL * 2, DANGER - TOP + 6, '#2b1d3a', 26, 0, world);
const aimDots = Array.from({ length: 22 }, () => rect(0, 0, 1, 1, '#fffcf0', 25, 1, world));
const aimOut = aimDots.map(() => rect(0, 0, 1, 1, '#1a1224', 24, 1, world));
const bossBarBg = rect(30, TOP + 4, 120, 4, '#2b1d3a', 40, 1, world), bossBar = rect(31, TOP + 5, 118, 2, '#ff5a6e', 41, 1, world);
bossBarBg.visible = bossBar.visible = false;

// ---------------------------------------------------------------- Run
function lvl(k) { return G.run ? G.run.pu[k] || 0 : 0; }
const FXC = {}; const fx = (k) => (FXC[k] = (FXC[k] || 0) + 1);
const PL = () => (G.run ? G.run.P : PLAT_BY.moos);
function elF(el) { if (!G.run) return 0; const i = G.run.g.els.indexOf(el); return i < 0 ? 0 : [1, 0.7, 0.5][i]; }
const SYN = Object.fromEntries(SYNERGIES.map((x) => [x.id, x]));
function syn(id) { const x = SYN[id]; return lvl(x.a) > 0 && lvl(x.b) > 0; }
function synergiesFor(k) { return SYNERGIES.filter((x) => (x.a === k && lvl(x.b) && !lvl(k)) || (x.b === k && lvl(x.a) && !lvl(k))); }
function newRun(g) {
  const st = gStats(g); const m = { name: g.name, dmg: st.dmg, speed: st.speed, color: g.col, hearts: st.hearts + ws('herz') };
  save.book[g.id] = g;
  const P = platInst(save.platSel || 'moos'); if (P.gold) m.hearts = Math.max(1, m.hearts - 1);
  m.hearts = Math.max(2, m.hearts + DIFF[Math.min(save.diffSel || 0, unlockLv() - 1)].hearts);
  G.run = { diff: Math.min(save.diffSel || 0, unlockLv() - 1), pets: [], g, P, mk: g.key, m, hearts: m.hearts, maxHearts: m.hearts, cores: 0, eggs: 0, rerolls: ws('reroll'), coins: 25 * ws('gold'), pu: {}, order: [], kills: 0, rooms: 0, glanz: 0, map: genMap(), node: null, floor: 0, chapter: 0, vampKills: 0 };
  save.runs++; persist();
  if (ws('start')) { const k = pick(Object.keys(POWERUPS).filter((k) => POWERUPS[k].r === 'common')); applyPU(k); }
  showMap();
}

// ---------------------------------------------------------------- Karte
const MAP_ROWS = 10;
const CH = () => (G.run ? G.run.chapter : 0);
const GL = () => (G.run ? G.run.chapter * MAP_ROWS + G.run.floor : 0);
const BIO = () => BIOMES[CH()];
const MROW_Y = (r) => 262 - r * 23;
function genMap() {
  const rows = [];
  const W = ['kampf', 'kampf', 'kampf', 'elite', 'ereignis', 'sonder', 'schatz', 'laden', 'rast'];
  for (let r = 0; r < MAP_ROWS; r++) {
    let types;
    if (r === MAP_ROWS - 1) types = ['boss'];
    else if (r === MAP_ROWS - 2) types = shuffle(['rast', 'laden']);
    else if (r === 0) types = ['kampf', pick(['kampf', 'ereignis'])];
    else if (r === 4) types = shuffle(['schatz', pick(['sonder', 'laden', 'elite'])]);
    else { const k = r >= 2 && Math.random() < 0.55 ? 3 : 2; types = []; for (let i = 0; i < 60 && types.length < k; i++) { const t = pick(W); if (!types.includes(t)) types.push(t); } if (!types.some((t) => t === 'kampf' || t === 'elite') && r >= 2) types[0] = 'kampf'; }
    if (r === 4 && Math.random() < 0.5) types.push(pick(['kampf', 'ereignis']));
    const SX = types.length === 1 ? [90] : types.length === 2 ? [48, 132] : [30, 90, 150];
    rows.push(types.map((type, i) => ({ r, i, f: types.length === 1 ? 0.5 : i, type, x: SX[i], y: MROW_Y(r), next: [], done: false, ev: type === 'sonder' ? pick(Object.keys(EVENT_LEVELS)) : null })));
  }
  for (let r = 0; r < MAP_ROWS - 1; r++) for (const n of rows[r]) n.next = rows[r + 1];
  return rows;
}
function availNodes() {
  const R = G.run; const row = R.node ? R.node.next : R.map[0];
  if (rel('kompass') && row.length === 2 && row[0].r < MAP_ROWS - 2) {
    const have = row.map((n) => n.type); const t = pick(['kampf', 'elite', 'schatz', 'ereignis', 'laden'].filter((x) => !have.includes(x)));
    const n = { ...row[0], i: 2, type: t, done: false, ev: null }; row.push(n); row.forEach((m, i) => (m.x = [30, 90, 150][i]));
  }
  return row;
}

const mapCv = $('mapCanvas'), mg = mapCv.getContext('2d');
let mapBase = null;
const UI = (n) => img(`assets/ui/${n}.png`);
const DECO = {}; BIOMES.forEach((b) => (DECO[b.id] = [UI(`deco_${b.id}_0`), UI(`deco_${b.id}_1`)]));
const NODE_INFO = {
  kampf: ['Kampf', 'Gegner besiegen – danach 1 von 3 Power-ups.'],
  elite: ['Elite', 'Ein starker Gegner. Seltenes Power-up, Chance auf Fusionskern.'],
  schatz: ['Schatz', 'Ein seltenes Power-up und 20 Münzen.'],
  laden: ['Laden', 'Power-ups und Herzen kaufen.'],
  rast: ['Rastplatz', 'Heilen oder ein Power-up verbessern.'],
  ereignis: ['Ereignis', 'Eine Überraschung wartet.'],
};
function nodeInfo(n) {
  if (n.type === 'sonder') { const e = EVENT_LEVELS[n.ev]; return [e.name, e.text]; }
  if (n.type === 'boss') return [BIO().bossName, 'Der Wächter dieses Bioms. Sieg = nächstes Kapitel.'];
  return NODE_INFO[n.type];
}
function pipe(g, x1, y1, x2, y2, col = '#c9cbd6') {
  const steps = Math.max(1, Math.ceil(Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1))));
  for (const [w, c] of [[5, '#2b1d3a'], [3, col], [1, '#fffcf0']]) {
    g.fillStyle = c;
    for (let i = 0; i <= steps; i++) { const x = Math.round(x1 + (x2 - x1) * i / steps), y = Math.round(y1 + (y2 - y1) * i / steps); g.fillRect(x - (w >> 1) - (c === '#fffcf0' ? 1 : 0), y - (w >> 1), w, w); }
  }
}
// ===== Kugelautomat
const AM = { globe: UI('am_globe'), cap: UI('am_cap'), body: UI('am_body'), tray: UI('am_tray'), crank: [0, 1, 2, 3].map((i) => UI('am_crank' + i)), balls: [0, 1, 2, 3, 4, 5, 6].map((i) => UI('am_ball' + i)), top32: UI('cap_top32'), top44: UI('cap_top44') };
const GLOBE_C = [90, 104];
function pilePositions(n) {
  const out = []; const rows = [[138, [68, 79, 90, 101, 112]], [128, [62, 73, 84, 95, 106, 117]], [118, [68, 79, 90, 101, 112]], [108, [73, 84, 95, 106]]];
  for (const [y, xs] of rows) for (const x of xs) if (out.length < n) out.push([x, y]);
  return out;
}
// ===== Murmelbahn (Seitenansicht)
const MR_SW = [90, 120], MR_ST = 226;
function resample(pts, step = 1) {
  const out = [pts[0]]; let acc = 0;
  for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i]; const d = Math.hypot(bx - ax, by - ay); let t = step - acc; while (t <= d) { out.push([ax + (bx - ax) * t / d, ay + (by - ay) * t / d]); t += step; } acc = (acc + d) % step; }
  out.push(pts[pts.length - 1]); return out;
}
function bez(p0, p1, p2, p3, n = 40) { const o = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; o.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0], u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]); } return o; }
const MR_ENTRY = resample([...bez([-8, 34], [60, 36], [120, 44], [156, 54]), ...bez([156, 54], [172, 60], [168, 74], [140, 78]), ...bez([140, 78], [80, 84], [30, 84], [24, 96]), ...bez([24, 96], [20, 110], [60, 118], MR_SW)]);
function branchPts(sx) { return resample(bez(MR_SW, [MR_SW[0] + (sx - MR_SW[0]) * 0.55, 136], [sx, 168], [sx, MR_ST])); }
function drawPosts(g, pts, every = 34) {
  for (let i = Math.min(10, pts.length - 1); i < pts.length; i += every) { const [x, y] = pts[i]; if (x < 4 || x > 176) continue; const X = Math.round(x) - 1, Y = Math.round(y) + 2;
    g.fillStyle = '#2b1d3a'; g.fillRect(X - 1, Y, 5, 262 - Y); g.fillStyle = '#8a5a3a'; g.fillRect(X, Y, 3, 262 - Y); g.fillStyle = '#b07a4a'; g.fillRect(X, Y, 1, 262 - Y);
    g.fillStyle = '#2b1d3a'; g.fillRect(X - 3, 259, 9, 4); g.fillStyle = '#6b7083'; g.fillRect(X - 2, 260, 7, 2); }
}
function drawRail(g, pts, col = '#c9cbd6', hl = '#fffcf0', dash = 0) {
  g.fillStyle = '#2b1d3a'; for (const [x, y] of pts) g.fillRect(Math.round(x) - 2, Math.round(y) - 2, 5, 5);
  pts.forEach(([x, y], i) => { g.fillStyle = dash && Math.floor(i / 5) % 2 ? shade(col, 0.75) : col; g.fillRect(Math.round(x) - 1, Math.round(y) - 1, 3, 3); });
  g.fillStyle = hl; for (let i = 0; i < pts.length; i += 2) { const [x, y] = pts[i]; g.fillRect(Math.round(x) - 1, Math.round(y) - 1, 1, 1); }
  g.fillStyle = '#6b7083'; for (let i = 3; i < pts.length; i += 7) { const [x, y] = pts[i]; g.fillRect(Math.round(x), Math.round(y) + 2, 1, 2); }
}
// ===== Saga-Karte (scrollbar, alle 6 Biome übereinander)
const SG = { SEC: 470, TOPPAD: 34 };
SG.H = BIOMES.length * SG.SEC + SG.TOPPAD;
const BOSSI = BIOMES.map((b) => img(`assets/enemies/${b.boss}.png`));
const STARI = img('assets/misc/star_on.png');
const NCOL = { kampf: '#e8565f', elite: '#9a76d0', schatz: '#ffcf4a', laden: '#6fd36a', rast: '#ff9a4a', ereignis: '#6fd0f0', sonder: '#ff86c8', boss: '#ffd45c' };
const BIOCOL = ['#6fcf5f', '#4fb4e8', '#c9955f', '#9ad0ff', '#ff86c8', '#c08bff'];
const secBot = (c) => SG.H - c * SG.SEC;
const rowY = (c, r) => secBot(c) - (r < 0 ? 46 : 84 + r * 40);
const hubX = (c, r) => Math.round(90 + Math.sin((c * 11 + r + 1) * 0.8) * 34);
function layoutRow(row, c) {
  const r = row[0].r, cx = hubX(c, r), n = row.length, sp = n === 3 ? 42 : 52;
  let xs = row.map((_, i) => cx + (i - (n - 1) / 2) * sp);
  const lo = Math.min(...xs), hi = Math.max(...xs); if (lo < 22) xs = xs.map((x) => x + 22 - lo); if (hi > 158) xs = xs.map((x) => x - (hi - 158));
  row.forEach((m, i) => { m.mx = Math.round(xs[i]); m.my = rowY(c, r); });
}
const PXC = {};
function pxDisc(r, col, dark, flat) {
  const key = r + col + (dark || '') + (flat ? 'f' : ''); if (PXC[key]) return PXC[key];
  const c = document.createElement('canvas'); c.width = c.height = r * 2 + 3; const g = c.getContext('2d'); const o = r + 1;
  if (!flat) for (let y = -r - 1; y <= r + 1; y++) { const w = Math.floor(Math.sqrt(Math.max(0, (r + 1.2) * (r + 1.2) - y * y))); g.fillStyle = '#2b1d3a'; g.fillRect(o - w, o + y, w * 2 + 1, 1); }
  for (let y = -r; y <= r; y++) { const w = Math.floor(Math.sqrt(Math.max(0, (r + 0.2) * (r + 0.2) - y * y))); g.fillStyle = dark && y > r * 0.35 ? dark : col; g.fillRect(o - w, o + y, w * 2 + 1, 1); }
  if (dark && r > 5) { g.fillStyle = 'rgba(255,252,240,0.75)'; g.fillRect(o - Math.round(r * 0.55), o - Math.round(r * 0.6), 3, 2); g.fillRect(o - Math.round(r * 0.65), o - Math.round(r * 0.35), 1, 2); }
  return (PXC[key] = c);
}
const disc = (g, x, y, r, col, dark) => g.drawImage(pxDisc(r, col, dark), Math.round(x) - r - 1, Math.round(y) - r - 1);
const fdisc = (g, x, y, r, col) => g.drawImage(pxDisc(r, col, null, true), Math.round(x) - r - 1, Math.round(y) - r - 1);
function catmull(P, steps = 14) {
  const out = [];
  for (let i = 0; i < P.length - 1; i++) { const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    for (let k = 0; k < steps; k++) { const t = k / steps, t2 = t * t, t3 = t2 * t; out.push([0.5 * (2 * p1[0] + (-p0[0] + p2[0]) * t + (2 * p0[0] - 5 * p1[0] + 4 * p2[0] - p3[0]) * t2 + (-p0[0] + 3 * p1[0] - 3 * p2[0] + p3[0]) * t3), 0.5 * (2 * p1[1] + (-p0[1] + p2[1]) * t + (2 * p0[1] - 5 * p1[1] + 4 * p2[1] - p3[1]) * t2 + (-p0[1] + 3 * p1[1] - 3 * p2[1] + p3[1]) * t3)]); } }
  out.push(P[P.length - 1]); return out;
}
function road(g, pts, w = 6, col = '#ecd8a8', edge = '#b8925a', dots = true) {
  for (const [x, y] of pts) fdisc(g, x, y, w, '#2b1d3a'); for (const [x, y] of pts) fdisc(g, x, y, w - 1, edge); for (const [x, y] of pts) fdisc(g, x + 0.4, y - 0.6, w - 2, col);
  if (dots) { g.fillStyle = '#fffcf0'; let acc = 0; for (let i = 1; i < pts.length; i++) { acc += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); if (acc > 7) { acc = 0; g.fillRect(Math.round(pts[i][0]) - 1, Math.round(pts[i][1]) - 1, 2, 2); } } }
}
function ribbon(g, cx, cy, text, col) {
  g.font = '8px "Press Start 2P", monospace'; const w = Math.min(160, Math.ceil(g.measureText(text).width) + 14), x = Math.round(cx - w / 2), y = Math.round(cy - 7);
  g.fillStyle = '#2b1d3a'; g.fillRect(x - 9, y + 3, w + 18, 13); g.fillStyle = shade(col, 0.6); g.fillRect(x - 8, y + 4, 8, 11); g.fillRect(x + w, y + 4, 8, 11);
  g.fillStyle = '#2b1d3a'; g.fillRect(x - 9, y + 8, 3, 3); g.fillRect(x + w + 6, y + 8, 3, 3);
  g.fillRect(x - 1, y - 1, w + 2, 16); g.fillStyle = col; g.fillRect(x, y, w, 14); g.fillStyle = shade(col, 1.25); g.fillRect(x, y, w, 2); g.fillStyle = shade(col, 0.75); g.fillRect(x, y + 12, w, 2);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#2b1d3a'; g.fillText(text, cx + 1, cy + 2); g.fillStyle = '#fffcf0'; g.fillText(text, cx, cy + 1);
}
function drawMapBase() {
  const c0 = CH(), H = SG.H, NB = BIOMES.length;
  const cv = document.createElement('canvas'); cv.width = LW; cv.height = H; const g = cv.getContext('2d');
  const prevT = TILE;
  for (let c = 0; c < NB; c++) {
    const top = c === NB - 1 ? 0 : secBot(c) - SG.SEC, hh = secBot(c) - top;
    const sec = document.createElement('canvas'); sec.width = LW; sec.height = hh;
    TILE = BT[c]; drawGrass(sec.getContext('2d'), LW, hh, 77 + c * 13); g.drawImage(sec, 0, top);
    let sd = 991 + c * 37; const rr = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < 18; i++) { const y = top + 26 + rr() * (hh - 60); const r2 = Math.max(-1, Math.min(9, Math.round((secBot(c) - 84 - y) / 40))); const cx = hubX(c, r2); let x = rr() * (LW - 16); if (Math.abs(x + 8 - cx) < 70) x = cx < 90 ? 130 + rr() * 34 : rr() * 34; g.drawImage(DECO[BIOMES[c].id][i % 2], Math.round(x), Math.round(y)); }
    drawHedge(g, 0, secBot(c) - 6, LW, 6);
  }
  TILE = prevT;
  const P = []; for (let c = 0; c < NB; c++) for (let r = -1; r < MAP_ROWS; r++) P.push([hubX(c, r), rowY(c, r)]);
  P.push([hubX(NB - 1, MAP_ROWS - 1), 2]);
  road(g, catmull(P));
  for (let c = c0 + 1; c < NB; c++) { const top = c === NB - 1 ? 0 : secBot(c) - SG.SEC; g.fillStyle = 'rgba(26,18,36,0.45)'; g.fillRect(0, top, LW, secBot(c) - top); }
  for (let c = 0; c < c0; c++) { g.fillStyle = 'rgba(26,18,36,0.2)'; g.fillRect(0, secBot(c) - SG.SEC, LW, SG.SEC); }
  for (let c = 0; c < NB; c++) ribbon(g, 90, secBot(c) - 22, BIOMES[c].name, c > c0 ? '#8a8fa3' : BIOCOL[c]);
  mapBase = cv;
}
function amReset() {
  const R = G.run; R.maps = R.maps || [];
  const c = CH(), av = availNodes(); layoutRow(av, c); for (const row of R.map) layoutRow(row, c);
  const from = R.node ? [R.node.mx, R.node.my] : [hubX(c, -1), rowY(c, -1)];
  G.mr = { ph: 'idle', t: 0, sel: null, cam: clamp(from[1] - 200, 0, SG.H - LH), vel: 0, drag: null, av: from[0], ay: from[1] };
}
function mapNode(g, n, x, y, st, t, c) {
  const big = n.type === 'boss', r = big ? 14 : 10, col = NCOL[n.type] || '#c9cbd6';
  g.fillStyle = 'rgba(26,18,36,0.4)'; g.fillRect(Math.round(x) - r + 2, Math.round(y) + r - 1, r * 2 - 3, 3);
  g.font = '8px "Press Start 2P", monospace'; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (st === 'lock') { disc(g, x, y, r - 2, '#6b7083', '#4a4f63'); if (big) { g.globalAlpha = 0.6; g.drawImage(MAPI.boss, Math.round(x) - 8, Math.round(y) - 8); g.globalAlpha = 1; } else { g.fillStyle = '#2b1d3a'; g.fillText('?', x + 1, y + 2); g.fillStyle = '#c9cbd6'; g.fillText('?', x, y + 1); } return; }
  if (st === 'skip') { disc(g, x, y, r - 4, '#6b7083', '#4a4f63'); g.globalAlpha = 0.4; g.drawImage(MAPI[n.type], Math.round(x) - 8, Math.round(y) - 8); g.globalAlpha = 1; return; }
  const bob = st === 'avail' ? Math.round(Math.sin(t * 5 + x) * 1.4) : 0, Y = y - bob;
  if (st === 'avail' || st === 'sel') { const rr = r + 4 + (st === 'sel' ? 1 : 0); g.fillStyle = st === 'sel' ? '#ffd45c' : '#fffcf0'; for (let a = 0; a < 16; a++) { const an = a / 16 * Math.PI * 2 + t * (st === 'sel' ? 2.5 : 1.2); g.fillRect(Math.round(x + Math.cos(an) * rr), Math.round(Y + Math.sin(an) * rr), 1, 1); } }
  disc(g, x, Y, r, st === 'future' ? shade(col, 0.62) : col, shade(col, st === 'future' ? 0.45 : 0.72));
  g.globalAlpha = st === 'future' ? 0.6 : 1; g.drawImage(MAPI[n.type], Math.round(x) - 8, Math.round(Y) - 9); g.globalAlpha = 1;
  if (st === 'done' && n.stars && STARI.complete) {
    const count = n.stars || 1;
    for (let i = 0; i < count; i++) g.drawImage(STARI, Math.round(x) - count * 3 + 6 * i, Math.round(Y) - r - 5, 6, 6);
  }
  const num = String(c * MAP_ROWS + n.r + 1), tw = num.length * 8 + 3, tx = Math.round(x - tw / 2), ty = Math.round(Y + r);
  g.fillStyle = '#2b1d3a'; g.fillRect(tx - 1, ty - 1, tw + 2, 11); g.fillStyle = st === 'avail' || st === 'sel' ? '#ffd45c' : st === 'future' ? '#8a8fa3' : '#fffcf0'; g.fillRect(tx, ty, tw, 9);
  g.fillStyle = '#2b1d3a'; g.fillText(num, x + 1, ty + 5);
}
function drawMap() {
  if (!mapBase) return;
  const R = G.run, M = G.mr; if (!M) return;
  const t = G.t, dt = Math.min(0.05, t - (M.lt ?? t)); M.lt = t; M.t += dt;
  if (!M.drag) { M.cam += M.vel * dt; M.vel *= Math.pow(0.03, dt); if (Math.abs(M.vel) < 4) M.vel = 0; }
  if (M.ph === 'idle' && M.sel && !M.drag && M.camTarget != null) {
    M.cam += (M.camTarget - M.cam) * Math.min(1, dt * 10);
    if (Math.abs(M.camTarget - M.cam) < 0.5) { M.cam = M.camTarget; M.camTarget = null; }
  }
  if (M.ph === 'hop') { const tgt = M.sel.my - 200; M.cam += (tgt - M.cam) * Math.min(1, dt * 6); }
  M.cam = clamp(M.cam, 0, SG.H - LH); const cam = Math.round(M.cam);
  mg.clearRect(0, 0, LW, LH); mg.drawImage(mapBase, 0, cam, LW, LH, 0, 0, LW, LH);
  mg.save(); mg.translate(0, -cam);
  const c0 = CH(), av = availNodes(); layoutRow(av, c0);
  const vis = (y) => y > cam - 44 && y < cam + LH + 44;
  for (let c = 0; c < BIOMES.length; c++) {
    const map = c < c0 ? R.maps && R.maps[c] : c === c0 ? R.map : null;
    if (!map) {
      if (c <= c0) continue;
      for (let r = 0; r < MAP_ROWS; r++) { const y = rowY(c, r); if (vis(y)) mapNode(mg, { type: r === MAP_ROWS - 1 ? 'boss' : 'kampf', r }, hubX(c, r), y, 'lock', t, c); }
      const by = rowY(c, MAP_ROWS - 1), bi = BOSSI[c]; if (vis(by) && bi.complete) { mg.globalAlpha = 0.3; mg.drawImage(bi, 0, 0, 48, 48, hubX(c, 9) < 90 ? hubX(c, 9) + 20 : hubX(c, 9) - 68, by - 34, 48, 48); mg.globalAlpha = 1; }
      continue;
    }
    for (const row of map) {
      layoutRow(row, c); const y = row[0].my; if (!vis(y)) continue; const hx = hubX(c, row[0].r);
      for (const n of row) if (Math.abs(n.mx - hx) > 2) road(mg, catmull([[hx, y], [(hx + n.mx) / 2, y + 2], [n.mx, y]], 8), 4, '#ecd8a8', '#b8925a', false);
    }
    for (const row of map) {
      const y = row[0].my; if (!vis(y)) continue; const isAv = c === c0 && row === av; const chosen = row.find((n) => n.done);
      if (row[0].type === 'boss') { const bi = BOSSI[c]; if (bi.complete) { const f = Math.floor(t * 2) % 2, bx = row[0].mx < 90 ? row[0].mx + 20 : row[0].mx - 68; mg.globalAlpha = c < c0 ? 0.5 : 1; mg.drawImage(bi, f * 48, 0, 48, 48, bx, y - 34, 48, 48); mg.globalAlpha = 1; } }
      for (const n of row) {
        const past = c < c0 || chosen || (c === c0 && R.node && row[0].r <= R.node.r);
        const st = isAv ? (M.sel === n ? 'sel' : 'avail') : n.done ? 'done' : past ? 'skip' : 'future';
        mapNode(mg, n, n.mx, n.my, st, t, c);
      }
    }
  }
  let ax = M.av, ay = M.ay;
  if (M.ph === 'hop') {
    const k = Math.min(1, M.t / 0.7), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    ax = M.av + (M.sel.mx - M.av) * e; ay = M.ay + (M.sel.my - M.ay) * e - Math.sin(k * Math.PI) * 26;
    if (Math.random() < 0.6) emit(ax, ay - 8 - cam, '#ffd45c', 1, 10);
    if (k >= 1 && !M.done) { M.done = true; sfx.play('pop'); emit(ax, ay - 6 - cam, '#fffcf0', 14, 60); setTimeout(() => G.mode === 'map' && enterNode(M.sel), 200); }
  } else ay -= Math.abs(Math.sin(t * 3.5)) * 3;
  mg.fillStyle = 'rgba(26,18,36,0.45)'; mg.fillRect(Math.round(ax) - 5, Math.round(M.ph === 'hop' ? ay + 10 : M.ay + 2), 10, 2);
  mg.drawImage(gImg(R.g), (Math.floor(t * 6) % 4) * 16, 0, 16, 16, Math.round(ax) - 8, Math.round(ay) - 18, 16, 16);
  mg.restore();
  { const gr = mg.createLinearGradient(0, 0, 0, 50); gr.addColorStop(0, 'rgba(26,18,36,0.85)'); gr.addColorStop(1, 'rgba(26,18,36,0)'); mg.fillStyle = gr; mg.fillRect(0, 0, LW, 50); }
  const sy = av[0].my - cam;
  if (M.ph !== 'hop' && (sy < 30 || sy > LH - 30)) { const up = sy < 30, yy = up ? 44 : LH - 52, b2 = Math.floor(t * 4) % 2 * (up ? -1 : 1); mg.fillStyle = '#2b1d3a'; mg.fillRect(78, yy - 6 + b2, 24, 12); mg.fillStyle = '#ffd45c'; for (let i = 0; i < 5; i++) mg.fillRect(90 - i, yy + (up ? i - 2 : 2 - i) + b2, 1 + 2 * i, 1); }
}
function stationDraw(g, n, x, t, on) {
  const col = { kampf: '#e8565f', elite: '#9a76d0', schatz: '#ffcf4a', laden: '#6fd36a', rast: '#ff9a4a', ereignis: '#6fd0f0', sonder: '#ff86c8', boss: '#ffd45c' }[n.type];
  const big = n.type === 'boss', w = big ? 30 : 24, X = Math.round(x - w / 2), Y = MR_ST;
  // Beine
  g.fillStyle = '#2b1d3a'; g.fillRect(X + 2, Y + 28, 5, 262 - Y - 28); g.fillRect(X + w - 7, Y + 28, 5, 262 - Y - 28);
  g.fillStyle = '#6b7083'; g.fillRect(X + 3, Y + 28, 3, 262 - Y - 28); g.fillRect(X + w - 6, Y + 28, 3, 262 - Y - 28);
  // Trichter
  for (let k = 0; k < 6; k++) { const ww = w + 8 - k; g.fillStyle = '#2b1d3a'; g.fillRect(Math.round(x - ww / 2) - 1, Y + k, ww + 2, 1); g.fillStyle = k === 0 ? '#fffcf0' : col; g.fillRect(Math.round(x - ww / 2), Y + k, ww, 1); }
  g.fillStyle = '#1a1224'; g.fillRect(Math.round(x) - 3, Y + 1, 6, 3);
  // Kasten mit Icon
  const by = Y + 6, bob = on ? Math.round(Math.sin(t * 6)) : 0;
  g.fillStyle = on ? '#ffd45c' : '#2b1d3a'; g.fillRect(X - 1, by, w + 2, 23);
  g.fillStyle = shade(col, 0.55); g.fillRect(X, by + 1, w, 21); g.fillStyle = shade(col, 0.8); g.fillRect(X, by + 1, w, 2);
  g.fillStyle = '#3d2b52'; g.fillRect(Math.round(x) - 9, by + 3, 18, 18);
  g.drawImage(MAPI[n.type], Math.round(x) - 8, by + 4 + bob);
  if (on) { g.fillStyle = Math.floor(t * 8) % 2 ? '#ffd45c' : '#fffcf0'; for (let a = 0; a < 10; a++) { const an = a / 10 * Math.PI * 2 + t; g.fillRect(Math.round(x + Math.cos(an) * (w / 2 + 6)), Math.round(by + 11 + Math.sin(an) * 16), 1, 1); } }
}
function showMap() {
  setMode('map'); drawMapBase(); amReset(); G.mapSel = null; G.mapRoll = null; $('mapInfo').classList.remove('on'); $('mapHint').style.display = 'block'; $('mapHint').textContent = 'Wähle dein nächstes Level!';
  const cur = G.run.node ? G.run.node.r + 1 : 0;
  $('mapTop').textContent = BIO().name;
  $('mapPips').innerHTML = Array.from({ length: MAP_ROWS }, (_, i) => `<i class="${i < cur ? 'on' : i === cur ? 'cur' : ''}"></i>`).join('');
  sfx.playTrack(BIOMES[CH()].id, CH(), false);
  updateHud();
  if (G.auto) setTimeout(() => G.mode === 'map' && enterNode(pick(availNodes())), 30);
}
function selectNode(n) {
  G.mapSel = n; sfx.play('ui');
  const [t, d] = nodeInfo(n);
  const RW = { kampf: ['ui/st_pu', 'misc/coin'], elite: ['ui/st_pu', 'misc/kern', 'misc/glanz'], schatz: ['ui/st_pu', 'misc/coin'], laden: ['misc/coin', 'ui/st_pu', 'misc/heart'], rast: ['misc/heart', 'ui/i_werk'], ereignis: ['ui/st_mut'], sonder: ['ui/st_pu', 'misc/coin'], boss: ['misc/kern', 'ui/st_ei', 'misc/glanz'] }[n.type];
  $('miIcon').src = `assets/map/${n.type}.png`; $('miTitle').textContent = t; $('miText').innerHTML = d + `<div class="rew">${RW.map((r) => `<span><img class="px" src="assets/${r}.png"></span>`).join('')}</div>`;
  if (['kampf', 'elite', 'boss'].includes(n.type)) {
    const best = (save.mastery || {})[CH() + ':' + n.r + ':' + n.type] || 0;
    $('miText').insertAdjacentHTML('beforeend', '<div class="objective">' + IC('star_on') + ' ' + best + '/3 · Sieg · Ohne Schaden · 1× Schwung</div>');
  }
  $('mapHint').style.display = 'none'; $('mapInfo').classList.add('on');
}
function mrGo() { const M = G.mr; if (!M || !M.sel || M.ph === 'hop' || G.dialog) return; M.ph = 'hop'; M.t = 0; M.done = false; M.vel = 0; $('mapInfo').classList.remove('on'); sfx.play('launch'); }
$('miGo').onclick = () => { if (G.mapSel) mrGo(); };
function rollTo(n) { if (G.mapRoll) return; const R = G.run; G.mapRoll = { n, t0: G.t, sy: R.node ? R.node.y + 9 : 286 }; $('mapInfo').classList.remove('on'); sfx.play('launch'); setTimeout(() => { G.mapRoll = null; enterNode(n); }, 520); }
const mapPt = (ev) => { const b = mapCv.getBoundingClientRect(); return [(ev.clientX - b.left) / b.width * LW, (ev.clientY - b.top) / b.height * LH]; };
mapCv.addEventListener('pointerdown', (ev) => {
  if (G.mode !== 'map' || G.dialog) return; sfx.unlock(); const M = G.mr; if (!M || M.drag || M.ph === 'hop') return;
  const [x, y] = mapPt(ev); M.camTarget = null; M.drag = { id: ev.pointerId, x, y, cam: M.cam, ly: y, lt: performance.now(), moved: 0 }; M.vel = 0;
  try { mapCv.setPointerCapture(ev.pointerId); } catch (e) {}
});
mapCv.addEventListener('pointermove', (ev) => {
  const M = G.mr; if (!M || !M.drag || ev.pointerId !== M.drag.id) return; const [, y] = mapPt(ev); const D = M.drag;
  M.cam = D.cam - (y - D.y); D.moved = Math.max(D.moved, Math.abs(y - D.y));
  const now = performance.now(), dtm = Math.max(1, now - D.lt); M.vel = -(y - D.ly) / dtm * 1000 * 0.8; D.ly = y; D.lt = now;
});
const mapUp = (ev) => {
  const M = G.mr; if (!M || !M.drag || ev.pointerId !== M.drag.id) return; const D = M.drag; M.drag = null;
  if (performance.now() - D.lt > 90) M.vel = 0;
  if (D.moved > 5) return; M.vel = 0;
  const [x, y0] = mapPt(ev), y = y0 + M.cam; const av = availNodes();
  const n = av.find((m) => Math.hypot(m.mx - x, m.my - y) < (m.type === 'boss' ? 19 : 15));
  if (!n) return;
  if (M.sel === n && $('mapInfo').classList.contains('on')) return mrGo();
  M.sel = n; selectNode(n);
  // Move the selected row above the information panel without moving it off screen.
  const infoHeight = $('mapInfo').offsetHeight * LH / stage.clientHeight;
  const limit = LH - infoHeight - 48;
  M.camTarget = clamp(n.my - clamp(n.my - M.cam, 60, limit), 0, SG.H - LH);
};
mapCv.addEventListener('pointerup', mapUp); mapCv.addEventListener('pointercancel', ev => {
  if (G.mr && G.mr.drag && G.mr.drag.id === ev.pointerId) { G.mr.drag = null; G.mr.vel = 0; }
});
function enterNode(n) {
  $('mapInfo').classList.remove('on'); G.mapSel = null;
  const R = G.run; R.pending = n; R.floor = n.r; sfx.play('ui');
  if (n.type === 'kampf' || n.type === 'elite' || n.type === 'boss') startRoom(n.type);
  else if (n.type === 'sonder') { const ev = EVENT_LEVELS[n.ev]; openDialog({ head: ev.name, text: `<div class="biome"><img class="px" src="assets/map/sonder.png" style="width:calc(var(--u)*32);height:calc(var(--u)*32)"><div class="small">${ev.text}</div><div class="chips">${ev.time ? chip(UIC('st_tempo'), ev.time + ' Sekunden', '#6fd0f0') : ''}${chip(UIC('st_pu'), 'Besondere Belohnung', '#c08bff')}</div></div>`, buttons: [{ label: 'Los!', fn: () => { closeDialog(); startRoom('sonder', n.ev); } }] }); }
  else if (n.type === 'schatz' && unlockLv() >= 2 && Math.random() < 0.3) { R.coins += 20; petChoice('Ein Begleiter-Ei!', finishNode); }
  else if (n.type === 'schatz' && Math.random() < 0.2) { R.coins += 20; relicChoice('Schatz!', finishNode); }
  else if (n.type === 'schatz') { R.coins += 20; puChoice('Schatz!', 'Wähle ein seltenes Power-up · +20 Münzen', 'rare', finishNode); }
  else if (n.type === 'laden') openShop();
  else if (n.type === 'rast') openRest();
  else if (n.type === 'ereignis') openEvent();
}
function nextChapter() {
  const R = G.run; R.maps = R.maps || []; R.maps[R.chapter] = R.map; R.chapter++; R.map = genMap(); R.node = null; R.floor = 0; R.glanz += 3;
  R.hearts = Math.min(R.maxHearts, R.hearts + 2); buildBg(R.chapter);
  const B = BIO(); sfx.play('win');
  openDialog({ head: `Kapitel ${R.chapter + 1}`, text: `<div class="biome"><div class="bn">${B.name}</div><div class="small">${B.sub}</div><div class="bossview" style="background-image:url(assets/enemies/${B.boss}.png)"></div><div class="small" style="color:#ff5a6e">Boss: ${B.bossName}</div><div class="chips">${chip(MIC('heart'), '+2 Herzen', '#ff5a6e')}${chip(MIC('glanz'), '+3 Glanz', '#ffd45c')}</div></div>`, buttons: [{ label: 'Weiter', fn: () => { closeDialog(); showMap(); } }] });
}
// ===== Relikte
const RELICS = {
  zorn:     { name: 'Zornkrone',      col: '#ff4a3a', text: 'Gegner haben 30 % weniger Leben, schiessen aber 50 % öfter.' },
  sanduhr:  { name: 'Sanduhr',        col: '#bfefff', text: 'Gegnerschüsse 25 % langsamer, deine Murmel 10 % langsamer.' },
  glas:     { name: 'Glasherz',       col: '#ff8fb0', text: '+3 maximale Herzen, aber jeder Treffer kostet 2 Herzen.' },
  gier:     { name: 'Gierauge',       col: '#ffd45c', text: 'Doppelte Münzen, aber im Laden ist alles 30 % teurer.' },
  feder:    { name: 'Leichte Feder',  col: '#fff6d0', text: 'Murmel +20 % Tempo, Plattform 15 % schmaler.' },
  mond:     { name: 'Mondstein',      col: '#c8b8ff', text: 'Dein Schwung verfällt nie.' },
  sonne:    { name: 'Sonnenamulett',  col: '#ff9a3a', text: 'Alle Gegner erscheinen brennend.' },
  klee:     { name: 'Vierklee',       col: '#6fcf5f', text: 'Bei jeder Belohnung eine Power-up-Wahl mehr.' },
  schaedel: { name: 'Totenkopf',      col: '#fffcf0', text: '+50 % Schaden, aber du kannst nicht mehr heilen.' },
  echo:     { name: 'Echoring',       col: '#6fd0f0', text: 'Der Skill deiner Murmel löst doppelt aus.' },
  chaos:    { name: 'Chaoswürfel',    col: '#e84e5a', text: 'Sofort 2 zufällige Power-ups, aber −1 maximales Herz.' },
  schild:   { name: 'Dornenschild',   col: '#7fd6ef', text: 'Der erste Treffer in jedem Raum wird geblockt.' },
  uhrwerk:        { u: 2, name: 'Uhrwerk',        col: '#ffd45c', text: 'Jeder Raum startet mit 3 Schwung, aber Schwung verfällt doppelt so schnell.' },
  kompass:        { u: 2, name: 'Kompass',        col: '#b77845', text: 'Auf der Murmelbahn hast du immer 3 Wege zur Wahl.' },
  vampirzahn:     { u: 2, name: 'Vampirzahn',     col: '#c0304a', text: 'Jeder 15. Abschuss heilt 1 Herz, aber −1 maximales Herz.' },
  blei:           { u: 2, name: 'Bleigewicht',    col: '#6b7083', text: '+1 Schaden, aber die Murmel ist 15 % langsamer.' },
  zauberspiegel:  { u: 2, name: 'Zauberspiegel',  col: '#bfefff', text: 'Die ersten 3 Gegnerschüsse pro Raum prallen von der Plattform zurück.' },
  phoenixfeder:   { u: 3, name: 'Phönixfeder',    col: '#ff7a2a', text: 'Einmal pro Run: Beim Tod mit 3 Herzen wiederbeleben.' },
  machtkrone:     { u: 3, name: 'Machtkrone',     col: '#7a3aa0', text: 'Elites geben 15 Münzen und ein Herz extra, haben aber 50 % mehr Leben.' },
  sturmglas:      { u: 3, name: 'Sturmglas',      col: '#6fd0f0', text: 'Alle 15 s ein Blitzsturm auf 5 Gegner, aber Gegner schiessen 20 % öfter.' },
  seelenkristall: { u: 3, name: 'Seelenkristall', col: '#7ff0ff', text: '+2 Glanz pro Raum, aber eine Power-up-Wahl weniger.' },
  anker:          { u: 3, name: 'Anker',          col: '#a3aabb', text: 'Plattform 25 % breiter, aber 30 % langsamer.' },
};
// ===== Begleiter
const PETS = {
  gluehwurm: { u: 2, name: 'Glühwürmchen', col: '#fff27a', text: 'Schiesst alle 2 s einen Lichtpfeil auf den nächsten Gegner.' },
  kroete:    { u: 2, name: 'Panzerkröte',  col: '#8a6a3a', text: 'Sitzt auf der Plattform und blockt alle 6 s einen Gegnerschuss.' },
  maus:      { u: 2, name: 'Münzmaus',     col: '#c9cbd6', text: '+1 Münze alle 5 s im Kampf und +20 % Münzen.' },
  fee:       { u: 2, name: 'Heilfee',      col: '#ffc4e0', text: 'Heilt alle 40 s ein Herz.' },
  biene:     { u: 2, name: 'Bienchen',     col: '#ffcf4a', text: 'Sticht alle 3 s den Gegner nahe der Murmel: Gift.' },
  drache:    { u: 3, name: 'Mini-Drache',  col: '#e84e5a', text: 'Speit alle 3 s einen Feuerball (2 Schaden + Brand).' },
  eule:      { u: 3, name: 'Weise Eule',   col: '#8a6a4a', text: 'Markiert den stärksten Gegner: +50 % Schaden gegen ihn.' },
  geist:     { u: 3, name: 'Geistchen',    col: '#e8e0ff', text: 'Rettet einmal pro Raum die verlorene Murmel.' },
  robo:      { u: 3, name: 'Robo-Kumpel',  col: '#9aa1b3', text: 'Schiesst alle 1,5 s eine Kugel nach oben.' },
  stern:     { u: 3, name: 'Sternchen',    col: '#ffe48a', text: 'Bei jedem Schwung fliegt es auf einen Gegner (Schaden steigt mit Schwung).' },
};
const pet = (k) => !!(G.run && G.run.pets && G.run.pets.includes(k));
function petCard(k, extra = {}) { const P = PETS[k]; return { ...extra, color: P.col, html: uCard({ icon: `assets/pets/thumb/${k}.png`, color: P.col, title: P.name, tag: 'BEGLEITER', text: P.text, price: extra.price }) }; }
function givePet(k) { const R = G.run; R.pets = R.pets || []; if (R.pets.length >= 2) R.pets.shift(); R.pets.push(k); sfx.play('win'); banner('BEGLEITER: ' + PETS[k].name.toUpperCase(), 1.2); }
function petChoice(head, then) {
  const own = G.run.pets || []; const ks = shuffle(Object.keys(PETS).filter((k) => !own.includes(k) && PETS[k].u <= unlockLv())).slice(0, 2);
  if (!ks.length) return then();
  openDialog({ head, sub: own.length >= 2 ? 'Max. 2 Begleiter – der älteste geht.' : 'Ein Begleiter für den ganzen Run.', cards: ks.map((k) => petCard(k, { fn: () => { givePet(k); closeDialog(); then(); } })), buttons: [{ label: 'Keiner', cls: 'gray', fn: () => { closeDialog(); then(); } }] });
}
function startPets() {
  const Rm = G.room; Rm.pets = (G.run.pets || []).map((k, i) => ({ k, i, t: rnd(0, 1), cd: 1 + i * 0.5, x: 90, y: PLAT_Y - 26, sp: new Sprite(`assets/pets/${k}.png`, 12, 12, 2, { z: 18, parent: world }) }));
}
function updatePets(dt) {
  const Rm = G.room, plat = Rm.plat, b = mainBall(); if (!Rm.pets) return;
  const fight = Rm.state !== 'clear' && Rm.state !== 'dead';
  for (const p of Rm.pets) {
    p.t += dt; p.cd -= dt;
    const tx = p.k === 'kroete' ? plat.x + (p.i ? 8 : -8) : plat.x + (p.i ? 22 : -22) + Math.sin(p.t * 1.7) * 6;
    const ty = p.k === 'kroete' ? PLAT_Y - 8 : PLAT_Y - 30 + Math.sin(p.t * 2.3) * 4;
    p.x += (tx - p.x) * Math.min(1, dt * 5); p.y += (ty - p.y) * Math.min(1, dt * 5);
    p.sp.setFrame(Math.floor(p.t * 6) % 2); p.sp.at(p.x, p.y);
    if (!fight || p.cd > 0) continue;
    const near = nearestEnemy(p.x, p.y);
    const zap = (t, dmg, col) => { for (let i = 0; i < 6; i++) emit(p.x + (t.x - p.x) * i / 6, p.y + (t.y - p.y) * i / 6, col, 1, 6, 1, 0.2, { g: 0 }); hitEnemy(t, null, dmg, 'chain'); };
    if (p.k === 'gluehwurm' && near) { p.cd = 2; zap(near, 1, '#fff27a'); }
    else if (p.k === 'maus') { p.cd = 5; G.run.coins++; emit(p.x, p.y, '#ffd45c', 4, 20); updateHud(); }
    else if (p.k === 'fee') { p.cd = 40; if (G.run.hearts < G.run.maxHearts) { heal(1); emit(p.x, p.y, '#ff8fb0', 10, 30); } }
    else if (p.k === 'biene' && b) { p.cd = 3; const t = nearestEnemy(b.x, b.y); if (t) { t.poison = Math.min(10, (t.poison || 0) + 2); zap(t, 0.5, '#9be070'); } }
    else if (p.k === 'drache' && near) { p.cd = 3; const t = pick(Rm.enemies.filter((e) => !e.dead && !e.ghost)) || near; t.burn = Math.max(t.burn, 3); zap(t, 2, '#ff7a2a'); sfx.play('launch'); }
    else if (p.k === 'robo') { p.cd = 1.5; shoot(p.x, p.y - 6, 'pellet', 0, -180, false, 1); }
    else if (p.k === 'eule') { p.cd = 0.5; Rm.owlT = Rm.enemies.filter((e) => !e.dead && !e.ghost).sort((a, c) => c.hp - a.hp)[0]; if (Rm.owlT) emit(Rm.owlT.x, Rm.owlT.y - 12, '#ffd45c', 1, 4, 1, 0.4, { g: 0 }); }
    else p.cd = 0.5;
  }
}

const DIFF = [
  { name: 'Normal',   hp: 1,    atk: 1,    shot: 1,    boss: 1,   glanz: 1,   hearts: 0 },
  { name: 'Schwer',   hp: 1.35, atk: 1.25, shot: 1.1,  boss: 1.4, glanz: 1.5, hearts: 0 },
  { name: 'Albtraum', hp: 1.8,  atk: 1.5,  shot: 1.2,  boss: 1.9, glanz: 2.2, hearts: -1 },
];
const DF = () => DIFF[(G.run && G.run.diff) || 0];
const unlockLv = () => save.diffMax || 1;
const rel = (k) => !!(G.run && G.run.rel && G.run.rel[k]);
function relCard(k, extra = {}) { const r = RELICS[k]; return { ...extra, color: r.col, html: uCard({ icon: `assets/relics/${k}.png`, color: r.col, title: r.name, tag: 'RELIKT', text: r.text }) }; }
function giveRelic(k) {
  const R = G.run; R.rel = R.rel || {}; R.rel[k] = true;
  if (k === 'glas') { R.maxHearts += 3; R.hearts += 3; }
  if (k === 'vampirzahn') { R.maxHearts = Math.max(1, R.maxHearts - 1); R.hearts = Math.min(R.hearts, R.maxHearts); }
  if (k === 'chaos') { R.maxHearts = Math.max(1, R.maxHearts - 1); R.hearts = Math.min(R.hearts, R.maxHearts); for (const p of rollPU(2, 'common')) applyPU(p); }
  sfx.play('win'); buzz(40); banner('RELIKT: ' + RELICS[k].name.toUpperCase(), 1.2); updateHud();
}
function relicChoice(head, then) {
  const own = G.run.rel || {}; const ks = shuffle(Object.keys(RELICS).filter((k) => !own[k] && (RELICS[k].u || 1) <= unlockLv())).slice(0, 2);
  if (!ks.length) return then();
  openDialog({ head, sub: 'Wähle ein Relikt – es bleibt den ganzen Run.', cards: ks.map((k) => relCard(k, { fn: () => { giveRelic(k); closeDialog(); then(); } })), buttons: [{ label: 'Keines', cls: 'gray', fn: () => { closeDialog(); then(); } }] });
}
function finishNode() {
  const R = G.run; if (R.pending) { R.pending.done = true; R.node = R.pending; } R.pending = null;
  if (R.node && R.node.type === 'boss') return R.chapter >= BIOMES.length - 1 ? victory() : nextChapter();
  showMap();
}

// ---------------------------------------------------------------- Raum
function setMode(m) {
  cancelControl();
  G.mode = m;
  stage.dataset.mode = m;
  $('skillBtn').hidden = true;
  $('combo').hidden = true;
  $('timing').textContent = ''; stage.classList.remove('feedback');
  $('banner').classList.remove('on');
  $('title').classList.toggle('on', m === 'title');
  $('map').classList.toggle('on', m === 'map');
  mapCv.style.display = m === 'map' ? 'block' : 'none';
  $('hud').classList.toggle('on', m === 'play' || m === 'map');
  $('puBar').classList.toggle('on', m === 'play');
  world.visible = m === 'play';
  titleGroup.visible = m === 'title';
  if (m !== 'play') { $('hint').textContent = ''; $('momBar').style.display = 'none'; }
}

function clearRoom() {
  const Rm = G.room; if (!Rm) return;
  for (const e of Rm.enemies) killSprites(e);
  for (const b of Rm.balls) b.sp.remove();
  for (const s of Rm.shots) s.sp.remove();
  for (const c of Rm.coins) c.sp.remove();
  for (const d of Rm.drones) d.sp.remove();
  for (const p of Rm.pets || []) p.sp.remove();
  for (const o of [...Rm.hazards, ...Rm.saws, ...Rm.holes, ...Rm.bumpers]) o.sp.remove();
  if (Rm.beam) world.remove(Rm.beam);
  Rm.plat.sp.remove(); if (Rm.plat.twin) Rm.plat.twin.remove();
  G.slow = G.hitstop = G.shake = 0;
  G.room = null; clearParticles(); for (const n of nums) n.sp.remove(); nums.length = 0;
}
function killSprites(e) { e.sp.remove(); e.warn && e.warn.remove(); e.crown && e.crown.remove(); e.alert && e.alert.remove(); e.hb && (world.remove(e.hb[0]), world.remove(e.hb[1])); e.bubble && e.bubble.remove(); }

function startRoom(type, ev = null) {
  clearRoom(); buildBg(CH());
  const R = G.run, floor = R.floor;
  const P = PL(); const plat = { x: 90, tx: 90, w: Math.round((P.w + lvl('breit') * 8) * (rel('feder') ? 0.85 : 1) * (rel('anker') ? 1.25 : 1)), bw: P.w, stun: 0, slow: 0, sp: new Sprite(`assets/plat/${P.id}.png`, P.w, 12, 3, { z: 16, parent: world }), twin: P.twin ? new Sprite(`assets/plat/${P.id}.png`, P.w, 12, 3, { z: 16, parent: world }) : null, squash: 0, blink: 0, gun: 0, blocks: 0 };
  G.room = { type, floor, enemies: [], balls: [], shots: [], coins: [], drones: [], plat, state: 'aim', t: 0, descendT: 0, combo: 0, hits: 0, kuppel: lvl('kuppel'), invuln: 0, clearT: 0, boss: null, aimA: -Math.PI / 2, aiming: false, march: { x: 0, dir: 1 }, mom: 0, momT: 0, hazards: [], echoes: [], saws: [], holes: [], bumpers: [], laserT: 2, rocketT: 2, stormT: 3, killC: 0, beam: null, waves: type === 'boss' || type === 'sonder' ? 0 : (floor >= 2 ? 1 : 0) + (floor >= 5 ? 1 : 0) + (CH() >= 3 && floor >= 7 ? 1 : 0), waveN: 0, ev, evT: ev ? EVENT_LEVELS[ev].time : 0, ink: 0, wind: 0, skillUses: 0, firstShot: true, enemyCap: 26 };
  const Rm = G.room;
  Object.assign(Rm, { drive: 0, recharge: 0, parries: 0, damage: 0, timingT: 0, comboT: 0, trail: [], pulses: [] });
  if (type === 'boss') spawnBoss();
  else if (type === 'sonder') genEvent(ev);
  else { genEnemies(floor, type === 'elite'); Rm.waveN = Rm.enemies.length; }
  spawnBall(true);
  if (G.run.g.mut === 'zwilling') { const m = spawnBall(false, 90, PLAT_Y - 20, 60, -150); m.life = 40; }
  Rm.wallC = 0; Rm.killS = 0;
  for (let i = 0; i < lvl('drohne'); i++) Rm.drones.push({ a: (i / Math.max(1, lvl('drohne'))) * Math.PI * 2, t: 1 + i * 0.7, sp: new Sprite('assets/misc/drone.png', 8, 8, 1, { z: 17, parent: world }) });
  for (let i = 0; i < lvl('flipper'); i++) Rm.bumpers.push({ x: 40 + rnd(0, 100), y: 125 + i * 30 + rnd(0, 10), r: 7, fl: 0, sp: new Sprite('assets/misc/bumper.png', 16, 16, 1, { z: 7, parent: world }) });
  const nSaw = lvl('saege') ? (syn('riesensaege') ? 2 : 1) : 0;
  for (let i = 0; i < nSaw; i++) Rm.saws.push({ a: i * Math.PI, sp: new Sprite('assets/misc/fx_saw0.png', 10, 10, 1, { z: 19, parent: world }) });
  startPets(); Rm.mirrorN = 0; Rm.bd = 0; Rm.angel = false;
  if (rel('uhrwerk')) Rm.mom = 3;
  if (lvl('gluecksrad')) setTimeout(() => { if (G.room !== Rm) return; const r = Math.random(); if (r < 0.35) { R.coins += 10 * lvl('gluecksrad'); banner('GLÜCKSRAD: +MÜNZEN', 0.8); } else if (r < 0.6) { heal(1); banner('GLÜCKSRAD: +HERZ', 0.8); } else { Rm.mom = Math.max(Rm.mom, 3); banner('GLÜCKSRAD: SCHWUNG', 0.8); } updateHud(); }, 1300);
  if (lvl('vulkan')) setTimeout(() => { if (G.room !== Rm) return; for (const t of shuffle(Rm.enemies.filter((e) => !e.dead && !e.ghost)).slice(0, 3)) { t.burn = 4; for (let i = 0; i < 8; i++) emit(t.x + rnd(-3, 3), t.y - 40 + i * 5, '#ff7a2a', 1, 6, 1, 0.3, { g: 0 }); hitEnemy(t, null, lvl('vulkan'), 'chain'); } sfx.play('boom'); }, 900);
  setMode('play'); updateHud(); buildPuBar();
  banner(type === 'boss' ? BIO().bossName : type === 'sonder' ? EVENT_LEVELS[ev].name.toUpperCase() : type === 'elite' ? 'ELITE!' : `${CH() + 1}-${floor + 1}`, 1.1);
  if (type === 'boss' || type === 'sonder') { sfx.play('roar'); sfx.playTrack(type === 'boss' ? (CH() === BIOMES.length - 1 ? 'boss_finale' : 'boss') : 'event', CH(), true); }
  else sfx.playTrack(BIOMES[CH()].id, CH(), false);
  G.hint = R.rooms === 0 ? 'Zielen und loslassen' : !save.tut ? 'An der Linie tippen' : '';
}

function biomePool(floor) { const c = CH(); return ENEMY_KEYS.filter((k) => (ENEMIES[k].b ?? 0) === c && ENEMIES[k].from <= floor && ENEMIES[k].from < 99 && ENEMIES[k].biome !== -1); }
// Freie Aufstellungen: jede Runde eine andere Form, mit Abstand zwischen den Gegnern
const FORMS = ['streu', 'bogen', 'inseln', 'diagonal', 'raute', 'welle', 'pyramide', 'saeulen', 'zickzack', 'ring', 'flanken', 'reihen', 'trichter', 'kreuz'];
function formPoints(n) {
  const x0 = WALL + 10, x1 = LW - WALL - 10, y0 = TOP + 14, y1 = Math.min(176, y0 + 46 + n * 4.2), cx = 90, cy = (y0 + y1) / 2, H = y1 - y0;
  const form = pick(FORMS), ph = rnd(0, 6), fl = Math.random() < 0.5 ? -1 : 1;
  const isl = [...Array(2 + ((Math.random() * 3) | 0))].map(() => [rnd(x0 + 16, x1 - 16), rnd(y0 + 14, y1 - 14)]);
  const cols = shuffle([30, 52, 74, 96, 118, 140, 156].slice()).slice(0, 3 + ((Math.random() * 2) | 0));
  const ok = (x, y) => {
    switch (form) {
      case 'bogen': { const d = Math.hypot((x - cx) / 1.2, y - (y0 - 30)); return d > 50 && d < 50 + H * 0.75; }
      case 'inseln': return isl.some(([a, b]) => Math.hypot(x - a, y - b) < 26);
      case 'diagonal': return Math.abs((y - y0) - ((fl > 0 ? x - x0 : x1 - x) / (x1 - x0)) * H) < 22;
      case 'raute': { const d = Math.abs(x - cx) / 74 + Math.abs(y - cy) / (H / 2 + 6); return d <= 1 && d > 0.35; }
      case 'welle': return Math.abs(y - (cy + Math.sin(x * 0.055 + ph) * H * 0.32)) < 16 || Math.abs(y - (cy - H * 0.38 + Math.sin(x * 0.055 + ph + 2) * 10)) < 10;
      case 'pyramide': { const t = y0 + Math.abs(x - cx) * 0.75; return y >= t && y <= t + H * 0.6; }
      case 'saeulen': return cols.some((c) => Math.abs(x - c) < 10);
      case 'zickzack': { const per = 46, u = ((x - x0 + ph * 10) % per) / per; const zy = y0 + (u < 0.5 ? u * 2 : 2 - u * 2) * H; return Math.abs(y - zy) < 18; }
      case 'ring': { const d = Math.hypot((x - cx) / 70, (y - cy) / (H / 2 + 4)); return d < 1 && d > 0.5; }
      case 'flanken': return Math.abs(x - cx) > 26;
      case 'reihen': return Math.floor((y - y0) / 20) % 2 === 0 || Math.random() < 0.15;
      case 'trichter': return Math.abs(x - cx) > (y - y0) * 0.6 - 6;
      case 'kreuz': return Math.abs(x - cx) < 14 || Math.abs(y - cy) < 12 || Math.abs(Math.abs(x - cx) - Math.abs(y - cy) * 1.4) < 10;
      default: return true;
    }
  };
  for (const D of [21, 19, 17, 15]) {
    const out = [];
    for (let t = 0; t < 1400 && out.length < n; t++) {
      const x = rnd(x0, x1), y = rnd(y0, y1 + (D < 17 ? 20 : 0));
      if ((D > 15 && !ok(x, y))) continue;
      if (out.every(([a, b]) => Math.hypot(a - x, b - y) >= D)) out.push([Math.round(x), Math.round(y)]);
    }
    if (out.length >= n) return out;
    if (D === 15) { while (out.length < n) out.push([Math.round(rnd(x0, x1)), Math.round(rnd(y0, y1))]); return out; }
  }
}
function genEnemies(floor, elite) {
  const pool = biomePool(floor);
  const basics = pool.filter((k) => ENEMIES[k].cost <= 2 && !ENEMIES[k].core && !ENEMIES[k].coins);
  let budget = 10 + floor * 2.6 + CH() * 3 + (elite ? 3 : 0);
  const list = [];
  while (budget > 0 && list.length < 26) {
    const k = Math.random() < 0.3 && basics.length ? pick(basics) : pick(pool);
    list.push(k); budget -= ENEMIES[k].cost;
  }
  const pts = formPoints(list.length);
  // Schützen eher hinten (oben)
  list.sort((a, b) => (ENEMIES[b].shoot ? 1 : 0) - (ENEMIES[a].shoot ? 1 : 0));
  pts.sort((a, b) => a[1] - b[1]);
  list.forEach((k, i) => addEnemy(k, pts[i][0], pts[i][1]));
  if (elite) {
    const cands = G.room.enemies.filter((e) => !e.def.core && !e.def.coins && !e.def.dive && e.def.cost >= 2);
    const e = cands.length ? pick(cands) : G.room.enemies[0];
    makeElite(e);
  }
}
function spawnWave() {
  const Rm = G.room; Rm.waves--;
  for (const e of Rm.enemies) e.hy += 10;
  const before = Rm.enemies.length;
  const pool = biomePool(Rm.floor);
  let budget = 4 + Rm.floor * 1.2 + CH() * 1.5;
  const cols = shuffle([...Array(COLS).keys()]);
  let i = 0;
  while (budget > 0 && i < 14) {
    const k = pick(pool); budget -= ENEMIES[k].cost;
    const fx2 = rnd(WALL + 10, LW - WALL - 10), fy2 = rnd(TOP + 14, 80); if (Rm.enemies.some((o) => !o.dead && Math.hypot(o.hx - fx2, o.hy - fy2) < 18)) { i++; budget += ENEMIES[k].cost * 0.5; continue; }
    const e = addEnemy(k, fx2, fy2 - 70); e.hx = fx2 - Rm.march.x; e.hy = fy2; i++;
  }
  Rm.waveN = Rm.enemies.length - before + Math.floor(before / 2);
  banner('NEUE WELLE!', 0.9); sfx.play('roar'); G.shake = 0.2;
}
const AFFIX = { schnell: 'Flinker', gepanzert: 'Gepanzerter', heilend: 'Heilender', spaltend: 'Spaltender', wuetend: 'Wütender' };
function makeElite(e) {
  e.elite = true; e.max = e.hp = Math.round((e.hp * 3 + 4) * (rel('machtkrone') ? 1.5 : 1)); e.atkMul = 0.65;
  e.affix = pick(Object.keys(AFFIX)); setTimeout(() => G.room && banner(`${AFFIX[e.affix]} ${e.def.name}`.toUpperCase(), 1), 900);
  if (e.affix === 'schnell') e.atkMul = 0.45; if (e.affix === 'wuetend' && !e.def.shoot) e.def = { ...e.def, shoot: { every: 4, kind: 'seed' } };
  e.crown = new Sprite('assets/misc/crown.png', 9, 7, 1, { z: 9, parent: world });
}

// Varianten: dieselben Monster in anderer Form und mit anderem Verhalten
const VARIANTS = {
  flink:     { tint: '#c8ffe8', f: (e) => { e.spd *= 1.45; e.hp = e.max = Math.max(1, Math.round(e.max * 0.75)); } },
  riese:     { tint: '#ffffff', f: (e) => { e.scale = 1.32; e.r *= 1.3; e.hp = e.max = Math.round(e.max * 1.8) + 1; e.spd *= 0.8; e.xc = 2; } },
  mini:      { tint: '#ffffff', f: (e) => { e.scale = 0.72; e.r *= 0.75; e.hp = e.max = Math.max(1, Math.round(e.max * 0.5)); e.spd *= 1.3; } },
  wuetend:   { tint: '#ffa0a0', f: (e) => { e.atkMul *= 0.7; e.spd *= 1.15; } },
  gepanzert: { tint: '#c9d4ff', f: (e) => { e.vsh = 2; } },
  schemen:   { tint: '#e8dcff', f: (e) => { e.dodge = 0.35; } },
  golden:    { tint: '#ffe48a', f: (e) => { e.hp = e.max = Math.round(e.max * 1.4) + 1; e.xc = 5; } },
};
const VKEYS = ['flink', 'flink', 'riese', 'mini', 'mini', 'wuetend', 'gepanzert', 'schemen', 'golden'];
function applyVariant(e, v) { e.var = v; e.tintC = VARIANTS[v].tint; VARIANTS[v].f(e); }
function addEnemy(k, x, y) {
  const def = ENEMIES[k];
  const e = { k, def, x, y, hx: x, hy: y, by: y, ox: 0, oy: 0, hp: Math.max(1, Math.round((def.hp * (1 + CH() * 0.5) + G.run.floor / 3) * (rel('zorn') ? 0.7 : 1) * DF().hp)), max: 0, r: 7, t: rnd(0, 3), fl: 0, burn: 0, poison: 0, slow: 0, bubble: null, ghost: false, atk: rnd(1.5, 3.5), state: 'idle', atkMul: Math.max(0.6, 1.3 - G.run.floor * 0.025 - CH() * 0.1), hitCd: 0, dead: false, seed: (Math.random() * 6) | 0, awake: !def.mimic, telegraph: 0 };
  if (k === 'moosmumpf') e.r = 8;
  e.max = e.hp; if (rel('sonne')) e.burn = 4;
  e.sp = new Sprite(`assets/enemies/${k}.png`, 16, 16, 4, { z: 8, parent: world });
  e.spd = rnd(0.85, 1.15); e.scale = 1; e.tintC = '#ffffff';
  if (!def.core && !def.coins && G.room && G.room.type !== 'boss' && Math.random() < 0.3 + CH() * 0.04) applyVariant(e, pick(VKEYS));
  G.room.enemies.push(e);
  return e;
}

function spawnBoss() {
  const e = addEnemy('huepfer', 90, 70);
  const B = BIO();
  e.sp.remove(); e.sp = new Sprite(`assets/enemies/${B.boss}.png`, 48, 48, 2, { z: 8, parent: world });
  e.k = B.boss; e.def = { name: B.bossName, hp: B.bossHp }; e.boss = true; e.r = 19; e.max = e.hp = Math.round(B.bossHp * DF().boss); e.atk = 2.5; e.phase = 0; e.move = 0;
  G.room.boss = e;
  const mk = biomePool(0)[0]; addEnemy(mk, 40, 120); addEnemy(mk, 140, 120);
}

function spawnBall(main, x, y, vx = 0, vy = 0) {
  const Rm = G.room, g = G.run.g;
  const b = { main, x: x ?? Rm.plat.x, y: y ?? PLAT_Y - 7, vx, vy, r: main ? 6 + lvl('riese') : 3, caught: main, pierce: 0, ram: 0, charge: 0, boost: 0, life: main ? 0 : 9, t: 0, hitAnim: 0, skillAnim: 0 };
  b.sp = main ? new Sprite(gTex(g), 16, 16, 14, { z: 18, parent: world }) : new Sprite(miniFor(g.col), 8, 8, 1, { z: 18, parent: world });
  if (main) { const big = g.mut === 'riesig' ? 1 : 0; b.r += big; const s = 1 + (lvl('riese') + big) * 0.17; b.sp.sx = b.sp.sy = s; }
  b.baseScale = b.sp.sx; Rm.balls.push(b);
  return b;
}
const mainBall = () => G.room.balls.find((b) => b.main);

// Event-Level
function genEvent(ev) {
  const Rm = G.room, B = BIO(), pool = biomePool(Rm.floor);
  const place = (k, c, r) => addEnemy(k, COL_X(c), ROW_Y(r));
  if (ev === 'muenzregen') { Rm.noAttack = true; for (let r = 0; r < 3; r++) for (let c = 0; c < COLS; c += 1 + (r % 2)) place(pick([B.coin, 'taler']), c, r); }
  if (ev === 'bombenkette') { for (let r = 0; r < 5; r++) for (let c = 0; c < COLS; c++) { const bomb = (r + c) % 3 === 0; const e = place(bomb ? (ENEMIES[B.bomb] ? B.bomb : 'ploepp') : pick(pool.filter((k) => ENEMIES[k].cost <= 2 && !ENEMIES[k].split)), c, r); e.hp = e.max = 1; if (bomb) e.def = { ...e.def, explode: 2 }; else e.def = { ...e.def, explode: 0 }; } Rm.noAttack = true; }
  if (ev === 'ansturm') { genEnemies(Rm.floor, false); Rm.surge = 3; }
  if (ev === 'kernjagd') { const sl = shuffle([...Array(30).keys()]); for (let i = 0; i < 18; i++) { const k = i < 3 ? B.core : pick(pool.filter((k) => !ENEMIES[k].core)); place(k, sl[i] % COLS, Math.floor(sl[i] / COLS)).target = i < 3; } }
}

// ---------------------------------------------------------------- Werte
function speedOf(b) { return (rel('blei') ? 0.85 : 1) * (rel('feder') ? 1.2 : 1) * (rel('sanduhr') ? 0.9 : 1) * (PL().speed || 1) * (G.room ? (1 + Math.min(0.4, G.room.t * 0.005)) * (1 + 0.13 * G.room.mom) : 1) * BASE_SPEED * G.run.m.speed * (1 + 0.12 * lvl('leicht')) * (1 - 0.06 * lvl('schwer')) * (b.boost > 0 ? 1.3 : 1) * (b.main ? 1 : 0.95); }
function baseDmg() { let d = (G.run.m.dmg + (rel('blei') ? 1 : 0) + lvl('goldkugel') + lvl('schwer') + lvl('riese') * 0.5 + lvl('wackelplatte')) * (rel('schaedel') ? 1.5 : 1); if (lvl('glaskanone')) d *= 2; if (G.room) d *= (1 + 0.08 * G.room.mom) * (1 + 0.04 * lvl('blutdurst') * (G.room.bd || 0)) * (1 + 0.05 * lvl('ausdauer') * Math.floor(G.room.t / 10)); d *= PL().dmg || 1; return d; }

// ---------------------------------------------------------------- Schaden
function hitEnemy(e, b, dmg, src = 'ball') {
  if (e.dead) return;
  const Rm = G.room;
  if (!e.awake) { e.awake = true; e.sp.setFrame(1); sfx.play('roar'); banner('Ein Truhenbeisser!', 0.8); }
  if (e.vsh > 0 && src !== 'dot' && !lvl('panzerbrecher')) { e.vsh--; sfx.play('armor'); emit(e.x, e.y, '#c9d4ff', 8, 40); e.fl = 0.4; return; }
  if (e.dodge && src === 'ball' && Math.random() < e.dodge) { emit(e.x, e.y, '#e8dcff', 6, 30); e.x += rnd(-6, 6); return; }
  if (e.bubble && src !== 'dot' && !lvl('panzerbrecher')) { e.bubble.remove(); e.bubble = null; sfx.play('armor'); emit(e.x, e.y, '#7fd6ef', 8, 40); e.fl = 0.6; return; }
  if (e.def.clam && !e.open && src !== 'dot' && !lvl('panzerbrecher')) { sfx.play('armor'); emit(e.x, e.y, '#c08bff', 4, 30); e.fl = 0.3; return; }
  if (e.def.inflate && e.puffT > 0 && src !== 'dot' && !lvl('panzerbrecher')) { sfx.play('armor'); e.fl = 0.3; return; }
  if (e.def.shield === 'bottom' && b && b.vy < 0 && b.y > e.y + 2 && !b.ram) { sfx.play('armor'); emit(e.x, e.y + 6, '#c9cbd6', 5, 30); e.fl = 0.3; return; }
  if (e.def.armor && src !== 'dot') dmg = Math.min(dmg, e.def.armor + (e.elite ? 1 : 0) + (elF('metall') ? 1 : 0));
  if (e.affix === 'gepanzert' && src !== 'dot') dmg = Math.min(dmg, 2);
  let crit = false;
  if (e.slow > 0 && lvl('eispanzer')) dmg *= 1 + 0.3 * lvl('eispanzer');
  if (b && src === 'ball' && lvl('erstschlag') && !b.fh) { b.fh = true; dmg += 2 * lvl('erstschlag'); }
  if (Rm.owlT === e) dmg *= 1.5;
  if (src === 'ball' && lvl('goldkugel') && Math.random() < 0.25) dropCoin(e.x, e.y);
  if ((e.elite || e.boss) && lvl('kopfgeld')) { dmg *= 1 + 0.25 * lvl('kopfgeld'); fx('kopfgeld'); }
  if (src === 'ball' && lvl('raserei')) { dmg *= 1 + Math.min(1, Rm.combo * 0.1); fx('raserei'); }
  if ((src === 'ball' && Math.random() < lvl('krit') * 0.15 + elF('licht') * 0.12) || (src === 'echo' && syn('resonanz'))) { dmg *= 2; crit = true; }
  e.hp -= dmg; e.fl = 1; e.sq = 0.14;
  if (crit) {
    if (lvl('krit')) fx('krit');
    G.hitstop = Math.max(G.hitstop, 0.045);
    pulse(Rm, e.x, e.y, '#ffe174', 18);
  }
  if (b && src === 'ball') {
    const scale = (e.boss ? 1 : 3) / Math.max(1, Math.hypot(b.vx, b.vy));
    e.kickX = b.vx * scale; e.kickY = b.vy * scale;
  }
  if (e.def.inflate) e.puffT = 1.6;
  if (e.def.mirror && src !== 'mirror') for (const o of Rm.enemies) if (o !== e && !o.dead && o.def.mirror) { ring(o.x, o.y, '#c8b8ff'); hitEnemy(o, null, dmg, 'mirror'); }
  if (src !== 'dot' || dmg >= 1) dmgNum(e.x, e.y - 8, dmg, crit);
  if (src !== 'dot') {
    emit(e.x, e.y, crit ? '#ffd45c' : '#fffcf0', crit ? 10 : 5, crit ? 60 : 40);
    sfx.play(crit ? 'perfect' : 'hit', 0.9 + Math.min(Rm.combo, 10) * 0.05);
  }
  if (src === 'ball' && b) {
    if (lvl('feuer')) { e.burn = 3; fx('feuer'); }
    if (b && b.lava > 0) e.burn = Math.max(e.burn, 3);
    if (b && b.rb) { if (b.rb === 'feuer') e.burn = Math.max(e.burn, 3); if (b.rb === 'gift') e.poison = Math.min(10, (e.poison || 0) + 2); if (b.rb === 'eis') e.slow = Math.max(e.slow || 0, 2); if (b.rb === 'blitz' && src === 'ball') chain(e, 1); }
    if (b && src === 'ball' && PL().chainHit) chain(e, 1);
    if (lvl('gift')) { e.poison = Math.min(10, e.poison + lvl('gift')); fx('gift'); }
    if (lvl('frost')) { e.slow = 1.5 + lvl('frost'); fx('frost'); }
    if (lvl('blitz')) { chain(e, lvl('blitz')); fx('blitz'); }
    // Element der Murmel
    if (elF('feuer')) e.burn = Math.max(e.burn, 3 * elF('feuer'));
    if (elF('gift')) e.poison = Math.min(10, e.poison + elF('gift'));
    if (elF('eis')) e.slow = Math.max(e.slow, 1.2 + elF('eis'));
    if (elF('blitz') && Math.random() < elF('blitz')) chain(e, 1);
    if (elF('wasser')) { for (const o of Rm.enemies) if (o !== e && !o.dead && dist(o.x, o.y, e.x, e.y) < 22) hitEnemy(o, null, 0.5 * elF('wasser'), 'chain'); emit(e.x, e.y, '#4fb4e8', 5, 40); }
    Rm.hits++;
    if (lvl('echo') && Rm.hits % 3 === 0 && fx('echo')) Rm.echoes.push({ e, dmg, t: 0.22 });
    if (lvl('splitter') && Rm.hits % (6 - lvl('splitter')) === 0 && Rm.balls.length < 8) {
      const a = Math.atan2(b.vy, b.vx) + rnd(-0.8, 0.8); spawnBall(false, b.x, b.y, Math.cos(a) * 140, Math.sin(a) * 140); fx('splitter');
    }
    if (e.def.spikes) { e.spike = 0.25; }
  }
  if (e.hp <= 0) killEnemy(e, b);
}
function chain(from, n) {
  const Rm = G.room; let cur = from; const done = new Set([from]);
  for (let i = 0; i < n; i++) {
    const t = Rm.enemies.filter((o) => !o.dead && !done.has(o) && !o.ghost && dist(o.x, o.y, cur.x, cur.y) < 56).sort((a, b) => dist(a.x, a.y, cur.x, cur.y) - dist(b.x, b.y, cur.x, cur.y))[0];
    if (!t) break;
    const steps = 6; for (let s = 1; s < steps; s++) emit(cur.x + (t.x - cur.x) * s / steps, cur.y + (t.y - cur.y) * s / steps, '#ffe14d', 1, 6, 1, 0.2, { g: 0 });
    done.add(t); sfx.play('zap'); hitEnemy(t, null, syn('supraleiter') ? 2 : 1, 'chain'); cur = t;
  }
}
function killEnemy(e, b) {
  if (e.dead) return;
  const Rm = G.room, R = G.run; e.dead = true;
  if (e.boss) { G.run.cores++; G.run.eggs++; if (lvl('lebenssaft')) heal(lvl('lebenssaft')); bossDeath(e); return; }
  R.kills++; Rm.combo++; buzz(e.elite ? 30 : 8); if (++Rm.killS % 4 === 0) setTimeout(() => G.room === Rm && autoSkill('abschuss'), 0);
  if (e.elite && Math.random() < 0.3 + 0.15 * ws('kern')) { R.cores++; banner('FUSIONSKERN!', 0.8); sfx.play('pickup'); } G.hitstop = Math.max(G.hitstop, e.elite ? 0.09 : 0.03); G.shake = Math.max(G.shake, e.elite ? 0.25 : 0.06);
  pulse(Rm, e.x, e.y, e.elite ? '#ffd45c' : e.tintC || '#fffcf0', e.elite ? 20 : 11);
  ring(e.x, e.y, '#fffcf0');
  emit(e.x, e.y, '#fffcf0', 10, 60, 2); emit(e.x, e.y, '#ff8fa8', 6, 50, 1);
  sfx.play('pop', 0.9 + Math.min(Rm.combo, 12) * 0.06);
  const n = (e.def.coins || (Math.random() < 0.55 ? 1 : 0)) + (e.elite ? 8 + (rel('machtkrone') ? 15 : 0) : 0) + (e.xc || 0) + lvl('perlen');
  Rm.bd = (Rm.bd || 0) + 1;
  if (e.burn > 0 && lvl('zuender')) boom(e.x, e.y, 14 + 4 * lvl('zuender'), 1 + lvl('zuender'), e);
  if (e.poison > 0 && lvl('giftwolke')) for (const o of Rm.enemies) if (!o.dead && o !== e && dist(o.x, o.y, e.x, e.y) < 28) { o.poison = Math.min(10, (o.poison || 0) + 2 * lvl('giftwolke')); emit(o.x, o.y, '#7ad35a', 4, 20); }
  if (e.elite && lvl('lebenssaft')) heal(lvl('lebenssaft'));
  if (e.elite && rel('machtkrone')) heal(1);
  if (rel('vampirzahn') && R.kills % 15 === 0) heal(1);
  for (let i = 0; i < n; i++) dropCoin(e.x, e.y);
  if ((e.elite && Math.random() < 0.6 + 0.15 * lvl('sammler')) || (e.def.mimic && Math.random() < 0.5) || Math.random() < 0.025 * (1 + lvl('sammler'))) dropHeart(e.x, e.y);
  if (e.def.split) for (let i = 0; i < (e.def.splitN || 2); i++) { const dx = (i - ((e.def.splitN || 2) - 1) / 2) * 8; const m = addEnemy(e.def.split, e.x + dx, e.y); m.hy = e.hy; m.by = e.by; m.hx = clamp(e.hx + dx, 16, 164); }
  if (e.affix === 'spaltend') for (const dx of [-8, 8]) { const m = addEnemy(e.k, e.x + dx, e.y); m.hy = e.hy; m.by = e.by; m.hx = clamp(e.hx + dx, 16, 164); m.hp = m.max = Math.ceil(m.max / 2); }
  if (e.def.balloon) for (let i = 0; i < 8; i++) emit(e.x, e.y, pick(['#ff7182', '#ffd45c', '#6fd0f0', '#8fd16a']), 1, 60, 1, 0.6);
  if (e.def.explode) boom(e.x, e.y, 22, e.def.explode, e);
  if (e.def.core) { banner('KERN ZERBROCHEN!', 0.7); for (const o of Rm.enemies) if (!o.dead && o !== e) hitEnemy(o, null, e.def.core, 'chain'); }
  if (lvl('explosiv')) { boom(e.x, e.y, 16 + lvl('explosiv') * 4, lvl('explosiv'), e); fx('explosiv'); }
  if (syn('giftbrand') && e.burn > 0 && e.poison > 0) { boom(e.x, e.y, 20, 2, e); emit(e.x, e.y, '#7ad35a', 14, 60, 2); }
  if (lvl('midas') && Math.random() < 0.1 * lvl('midas')) { for (let i = 0; i < 6; i++) dropCoin(e.x, e.y); emit(e.x, e.y, '#ffd45c', 16, 70, 2); sfx.play('coin'); fx('midas'); }
  Rm.killC++;
  if (lvl('schwarzloch') && Rm.killC % 12 === 0) spawnHole(e.x, e.y);
  if (lvl('erdbeben') && Rm.killC % (lvl('erdbeben') === 2 ? 7 : 10) === 0) quake();
  if (b && lvl('bohrer')) { b.pierce = Math.max(b.pierce, lvl('bohrer')); fx('bohrer'); }
  if (lvl('vampir')) { R.vampKills++; if (R.vampKills >= 15 / lvl('vampir')) { R.vampKills = 0; heal(1); fx('vampir'); } }
  if (lvl('komboheiler') && Rm.combo === 8) { heal(1); fx('komboheiler'); }
  if (Rm.combo >= 3) comboText(Rm.combo);
  killSprites(e);
}
function ring(x, y, col) { for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; emit(x + Math.cos(a) * 3, y + Math.sin(a) * 3, col, 1, 70, 1, 0.25, { angle: a, spread: 0.1, g: 0, up: 0, drag: 5 }); } }
// Schadenszahlen (Pixel-Ziffern)
const DIG = { '0': ['111', '101', '101', '101', '111'], '1': ['010', '110', '010', '010', '111'], '2': ['111', '001', '111', '100', '111'], '3': ['111', '001', '011', '001', '111'], '4': ['101', '101', '111', '001', '001'], '5': ['111', '100', '111', '001', '111'], '6': ['111', '100', '111', '101', '111'], '7': ['111', '001', '010', '010', '010'], '8': ['111', '101', '111', '101', '111'], '9': ['111', '101', '111', '001', '111'], '!': ['1', '1', '1', '0', '1'] };
const numTexCache = new Map(); const nums = [];
function numTex(txt, col) {
  const key = txt + col; if (numTexCache.has(key)) return numTexCache.get(key);
  const w = txt.length * 4 + 1, c = document.createElement('canvas'); c.width = w; c.height = 7; const g = c.getContext('2d');
  [...txt].forEach((ch, i) => DIG[ch].forEach((row, y) => [...row].forEach((v, x) => { if (v === '1') { g.fillStyle = '#2b1d3a'; g.fillRect(i * 4 + x, y, 3, 3); } })));
  [...txt].forEach((ch, i) => DIG[ch].forEach((row, y) => [...row].forEach((v, x) => { if (v === '1') { g.fillStyle = col; g.fillRect(i * 4 + x + 1, y + 1, 1, 1); } })));
  const t = { tex: canvasTex(c), w }; numTexCache.set(key, t); return t;
}
function dmgNum(x, y, d, crit) {
  if (nums.length > 24) { const o = nums.shift(); o.sp.remove(); }
  const txt = String(Math.max(1, Math.round(d))) + (crit ? '!' : '');
  const t = numTex(txt, crit ? '#ffd45c' : '#fffcf0');
  const sp = new Sprite(t.tex, t.w, 7, 1, { z: 35, parent: world });
  nums.push({ sp, x: x + rnd(-3, 3), y, t: 0 });
}
function updateNums(dt) {
  for (const n of nums) { n.t += dt; n.y -= (n.t < 0.15 ? 60 : 12) * dt; n.sp.opacity = n.t > 0.45 ? 1 - (n.t - 0.45) / 0.2 : 1; n.sp.at(n.x, n.y); }
  for (let i = nums.length - 1; i >= 0; i--) if (nums[i].t > 0.65) { nums[i].sp.remove(); nums.splice(i, 1); }
}
function boom(x, y, r, dmg, src) {
  emit(x, y, '#ffd45c', 14, 70, 2, 0.4); emit(x, y, '#ff7a2a', 10, 50, 2, 0.5); sfx.play('boom'); G.shake = Math.max(G.shake, 0.18);
  for (const o of G.room.enemies) if (!o.dead && o !== src && dist(o.x, o.y, x, y) < r + o.r) { if (syn('napalm')) o.burn = 3; hitEnemy(o, null, dmg, 'chain'); }
  if (lvl('kettenreaktion') && src !== 'kr') { const Rm = G.room; const t = Rm.enemies.find((o) => !o.dead && dist(o.x, o.y, x, y) < r * 2.4 && dist(o.x, o.y, x, y) > r * 0.6); if (t) setTimeout(() => G.room === Rm && boom(t.x, t.y, r * 0.8, dmg * (0.4 + 0.2 * lvl('kettenreaktion')), 'kr'), 220); }
}
function bossDeath(e) {
  buzz([80, 40, 160]);
  const Rm = G.room; killSprites(e); sfx.play('boom'); G.shake = 0.6;
  Rm.finale = { x: e.x, y: e.y, burst: 0, start: Rm.t };
  G.hitstop = Math.max(G.hitstop, 0.09);
  for (const o of Rm.enemies) if (!o.dead) { o.dead = true; killSprites(o); emit(o.x, o.y, '#fffcf0', 8, 50); }
  for (let i = 0; i < 20; i++) dropCoin(e.x + rnd(-10, 10), e.y);
}
function dropCoin(x, y, heart = false) {
  const a = rnd(0, Math.PI * 2), sp = rnd(30, 70);
  const c = { x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 30, heart, t: 0, tx: heart ? 14 : 134, ty: 8, sp: new Sprite(heart ? 'assets/misc/heart.png' : 'assets/misc/coin.png', heart ? 9 : 8, 8, 1, { z: 45, parent: world }) };
  G.room.coins.push(c);
}
const dropHeart = (x, y) => dropCoin(x, y, true);
function heal(n) { if (rel('schaedel')) return; const R = G.run; const h = R.hearts; R.hearts = Math.min(R.maxHearts, R.hearts + n); if (R.hearts > h) { sfx.play('pickup'); G.room && emit(G.room.plat.x, PLAT_Y, '#ff5a6e', 8, 40); } updateHud(); }
function hurt(n = 1, why = '') {
  const Rm = G.room, R = G.run;
  if (Rm.invuln > 0 || Rm.state === 'clear' || Rm.state === 'dead') return;
  if (rel('schild') && !Rm.relBlock) { Rm.relBlock = true; Rm.invuln = 0.8; emit(Rm.plat.x, PLAT_Y - 4, '#7fd6ef', 16, 60, 2); sfx.play('armor'); banner('GEBLOCKT!', 0.5); return; }
  if (rel('glas')) n *= 2;
  if (lvl('schutzengel') && !Rm.angel && R.hearts - n <= 0) { Rm.angel = true; n = R.hearts - 1; banner('SCHUTZENGEL!', 0.9); emit(Rm.plat.x, PLAT_Y - 10, '#ffe48a', 20, 60, 2); }
  if (rel('phoenixfeder') && !R.phx && R.hearts - n <= 0) { R.phx = true; n = 0; R.hearts = 3; banner('PHÖNIX!', 1.2); emit(Rm.plat.x, PLAT_Y - 10, '#ff7a2a', 30, 80, 2); sfx.play('win'); }
  if (lvl('reflex')) Rm.reflexT = 1.5 * lvl('reflex');
  if (lvl('kaktus')) for (let i = 0; i < 6; i++) { const a = -Math.PI / 2 + (i - 2.5) * 0.28; shoot(Rm.plat.x, PLAT_Y - 6, 'pellet', Math.cos(a) * 170, Math.sin(a) * 170, false, 2 * lvl('kaktus')); }
  Rm.damage += n; R.hearts -= n; Rm.invuln = 1.0; buzz([45, 35, 60]); (G.dmgLog = G.dmgLog || {})[why || 'other'] = (G.dmgLog[why || 'other'] || 0) + 1; G.shake = 0.3; sfx.play('lose');
  emit(Rm.plat.x, PLAT_Y, '#ff5a6e', 12, 60, 2);
  updateHud();
  if (R.hearts <= 0) { Rm.state = 'dead'; Rm.deadT = 0.9; }
}

// ---------------------------------------------------------------- Geschosse
function shoot(x, y, kind, vx, vy, enemy = true, dmg = 1, target = null) {
  const img = { seed: 'p_seed', spread: 'p_seed', spike: 'fx_spike', slime: 'p_slime', ice: 'p_ice', rock: 'p_rock', pellet: 'p_pellet', spark: 'p_spark', rocket: 'fx_rocket', star: 'fx_star', thorn: 'p_spark', zap: 'p_spark', ink: 'p_slime', spiral: 'p_pellet', bubble: 'p_ice', shard: 'p_ice' }[kind];
  if (enemy && kind !== 'rock') { const f = (rel('sanduhr') ? 0.6 : 0.8) * DF().shot; vx *= f; vy *= f; }
  const sz = img.startsWith('fx_') ? 7 : 6;
  const red = enemy && kind !== 'rock';
  const s = { x, y, vx, vy, kind, enemy, dmg, target, t: 0, red, sp: red ? new Sprite('assets/misc/e_shot.png', 8, 8, 2, { z: 14, parent: world }) : new Sprite(`assets/misc/${img}.png`, sz, sz, 1, { z: 14, parent: world }) };
  if (!red) { if (kind === 'ink') s.sp.tint('#6a4a9a'); if (kind === 'spiral') s.sp.tint('#ff86c8'); if (kind === 'zap') s.sp.tint('#fff27a'); }
  G.room.shots.push(s); return s;
}
function aimAtPlatform(e, speed, spreadA = 0) {
  const p = G.room.plat; const a = Math.atan2(PLAT_Y - e.y, p.x + rnd(-6, 6) - e.x) + spreadA;
  return [Math.cos(a) * speed, Math.sin(a) * speed];
}
function initPats(e, k) {
  const pool = ['aim', 'lead', 'fan', 'lob', ...(CH() >= 1 ? ['burst', 'wave', 'wall', 'bank'] : []), ...(CH() >= 2 ? ['hold', 'cross'] : []), ...(e.elite ? ['ring', 'burst', 'wall'] : [])];
  e.pats = shuffle(pool.slice()).slice(0, e.elite ? 3 : 2); if (k === 'spread') e.pats[0] = 'fan';
}
function choosePat(e) { if (!e.pats) initPats(e, e.def.shoot && e.def.shoot.kind); return Math.random() < 0.2 ? 'aim' : pick(e.pats); }
function warnFx(e) {
  if (!e.warn) e.warn = new Sprite('assets/ui/i_warn.png', 16, 16, 1, { z: 30, parent: world });
  e.warn.sx = e.warn.sy = 0.5; e.warn.visible = Math.floor(G.t * 8) % 2 === 0; e.warn.at(e.x, e.y - 12);
  const p = G.room.plat, pat = e.nextPat; if (Math.random() > 0.5) return;
  if (pat === 'wall') for (let i = 0; i < 5; i++) emit(clamp(p.x + (i - 2) * 14, WALL + 4, LW - WALL - 4), TOP + 3, '#ff2a3a', 1, 2, 1, 0.12, { g: 0 });
  else if (pat === 'lob') { const a = G.t * 6; emit(p.x + Math.cos(a) * 8, PLAT_Y - 8 + Math.sin(a) * 3, '#ff2a3a', 1, 2, 1, 0.18, { g: 0 }); }
  else if (pat === 'bank' || pat === 'cross') emit(p.x < LW / 2 || pat === 'cross' ? LW - WALL - 3 : WALL + 3, rnd(e.y, PLAT_Y - 40), '#ff2a3a', 1, 2, 1, 0.15, { g: 0 });
  else if (pat === 'ring' || pat === 'hold') emit(e.x + rnd(-9, 9), e.y + rnd(-9, 9), '#ff2a3a', 1, 6, 1, 0.2, { g: 0 });
  else { const k2 = Math.random(); emit(e.x + (p.x - e.x) * k2 * 0.4, e.y + (PLAT_Y - e.y) * k2 * 0.4, '#ff2a3a', 1, 2, 1, 0.12, { g: 0 }); }
}
function shotPattern(e, pat, kind, sp) {
  const Rm = G.room, p = Rm.plat, x0 = e.x, y0 = e.y + 5;
  const aimX = (x, off = 0) => { const a = Math.atan2(PLAT_Y - y0, x + off - x0); return [Math.cos(a) * sp, Math.sin(a) * sp]; };
  const later = (ms, f) => setTimeout(() => { if (G.room === Rm && !e.dead && Rm.state !== 'clear') f(); }, ms);
  if (pat === 'aim') { const [vx, vy] = aimX(p.x, rnd(-10, 10)); shoot(x0, y0, kind, vx, vy); }
  if (pat === 'lead') { const [vx, vy] = aimX(p.tx ?? p.x, (p.tx - p.x) * 0.6 || rnd(-14, 14)); shoot(x0, y0, kind, vx, vy); }
  if (pat === 'fan') { const n = e.elite ? 5 : 3; for (let i = 0; i < n; i++) { const a = Math.atan2(PLAT_Y - y0, p.x - x0) + (i - (n - 1) / 2) * 0.3; shoot(x0, y0, kind, Math.cos(a) * sp * 0.85, Math.sin(a) * sp * 0.85); } }
  if (pat === 'burst') for (let i = 0; i < 3; i++) later(i * 170, () => { const [vx, vy] = aimX(G.room.plat.x, rnd(-4, 4)); shoot(e.x, e.y + 5, kind, vx * 1.05, vy * 1.05); });
  if (pat === 'lob') { const T = rnd(1.5, 1.9), g = 70, tx = p.x + rnd(-6, 6); const s2 = shoot(x0, y0, kind, 0, 0); s2.vx = (tx - x0) / T; s2.vy = (PLAT_Y - y0 - 0.5 * g * T * T) / T; s2.g = g; }
  if (pat === 'wave') { const [vx, vy] = aimX(p.x); const s2 = shoot(x0, y0, kind, vx * 0.8, vy * 0.8); s2.wave = rnd(28, 40); s2.wf = rnd(5, 7); }
  if (pat === 'wall') { const gap = (Math.random() * 4) | 0; for (let i = 0; i < 5; i++) if (i !== gap) { const xx = clamp(p.x + (i - 2) * 14, WALL + 4, LW - WALL - 4); later(i * 60, () => shoot(xx, TOP + 4, kind, 0, sp * 0.75)); } emit(x0, y0, '#fffcf0', 6, 30); }
  if (pat === 'bank') { const side = p.x < LW / 2 ? 1 : -1; const s2 = shoot(x0, y0, kind, side * sp * 0.75, sp * 0.62); s2.bounce = 2; }
  if (pat === 'hold') { const s2 = shoot(x0, y0, kind, rnd(-20, 20), 10); s2.hold = rnd(0.7, 1); s2.hsp = sp * 1.35; }
  if (pat === 'cross') for (const d of [-1, 1]) { const s2 = shoot(x0, y0, kind, d * sp * 0.7, sp * 0.6); s2.bounce = 1; }
  if (pat === 'ring') { const n = 8, o = rnd(0, 1); for (let i = 0; i < n; i++) { const a = o + i / n * Math.PI * 2; shoot(x0, y0, kind, Math.cos(a) * sp * 0.6, Math.abs(Math.sin(a)) * sp * 0.6 + 12); } }
}
function enemyAttack(e) {
  if (G.room.noAttack) return;
  const k = e.def.shoot ? e.def.shoot.kind : null;
  if (e.def.mimic && !e.def.shoot) { const [vx, vy] = aimAtPlatform(e, 75); shoot(e.x, e.y + 4, 'seed', vx, vy); sfx.play('launch'); return; }
  const SPD = { seed: 70, spread: 62, slime: 55, ice: 65, zap: 80, ink: 55, fast: 100 };
  if (SPD[k]) {
    const kind = k === 'fast' ? 'seed' : k, sp = SPD[k] * rnd(0.9, 1.12) * (CH() === 0 ? 0.88 : 1);
    if (!e.pats) initPats(e, k);
    shotPattern(e, e.nextPat || choosePat(e), kind, sp); e.nextPat = null; if (e.warn) e.warn.visible = false;
  }
  if (k === 'spiral') { e.spin = (e.spin || 0) + 0.6; for (let i = 0; i < (e.elite ? 6 : 4); i++) { const a = e.spin + i * Math.PI * 2 / (e.elite ? 6 : 4); if (Math.sin(a) > -0.2) shoot(e.x, e.y, 'spiral', Math.cos(a) * 55, Math.abs(Math.sin(a)) * 55 + 15); } }
  sfx.play('launch', 1.4);
}

// ---------------------------------------------------------------- Update
function update(dt) {
  const Rm = G.room, R = G.run; if (!Rm) return;
  Rm.drive = Math.max(0, Rm.drive - dt);
  if (!Rm.drive) Rm.freeSkill = false;
  Rm.t += dt; Rm.invuln -= dt; Rm.ghostT = (Rm.ghostT || 0) - dt;
  Rm.momT += dt; if (!Rm.drive && !rel('mond') && Rm.momT > 2.4 * (1 + 0.3 * lvl('schwungrad')) && Rm.mom > 0) Rm.mom = Math.max(0, Rm.mom - dt * 0.9 * (rel('uhrwerk') ? 2 : 1));
  const plat = Rm.plat;
  // --- Plattform
  plat.stun -= dt; plat.slow -= dt;
  let moveK = 0;
  if (G.keys.ArrowLeft || G.keys.a) moveK -= 1; if (G.keys.ArrowRight || G.keys.d) moveK += 1;
  const ball = mainBall();
  if (moveK && !(ball && ball.caught && G.keys.aimMode)) plat.tx += moveK * 170 * dt;
  if (G.auto) botControl(dt);
  const half = plat.w / 2;
  plat.tx = clamp(plat.tx, WALL + half, LW - WALL - half);
  if (plat.stun > 0) plat.tx = plat.x;
  const sp = plat.slow > 0 ? 0.45 : 1;
  if (lvl('wackelplatte') || PL().slide) plat.x += (plat.tx - plat.x) * Math.min(1, dt * (PL().slide ? 6 : 10) * sp);
  else { const mx = 1200 * sp * dt * (rel('anker') ? 0.7 : 1); plat.x += clamp(plat.tx - plat.x, -mx, mx); }
  plat.squash -= dt; plat.blink -= dt;
  plat.sp.setFrame(plat.squash > 0 ? 2 : (Rm.t % 3.2 < 0.15 ? 1 : 0)); plat.sp.sx = plat.w / plat.bw;
  const squash = save.calm ? 0 : clamp(plat.squash / 0.12, 0, 1);
  plat.sp.sx *= 1 + squash * 0.055;
  plat.sp.sy = 1 - squash * 0.16;
  plat.sp.tint(plat.stun > 0 ? '#bfefff' : plat.slow > 0 ? '#b6f08a' : '#ffffff');
  plat.sp.opacity = Rm.invuln > 0 && (Rm.t * 12) % 2 < 1 ? 0.5 : 1;
  if (PL().wobble) plat.x += Math.sin(Rm.t * 9) * 0.9;
  plat.sp.at(plat.x, PLAT_Y + 4);
  if (plat.twin) { plat.twin.sx = plat.sp.sx; plat.twin.sy = plat.sp.sy; plat.twin.setFrame(plat.sp.frame); plat.twin.tint(plat.stun > 0 ? '#bfefff' : '#ffffff'); plat.twin.at(LW - plat.x, PLAT_Y + 4); }
  // Plattformkanone
  if (PL().gun && Rm.state !== 'clear') { plat.pg = (plat.pg || 0) - dt; if (plat.pg <= 0) { plat.pg = PL().gun; shoot(plat.x, PLAT_Y - 6, 'pellet', 0, -180, false, 1); } }
  if (lvl('kanone') && Rm.state === 'fly' || lvl('kanone') && Rm.state === 'aim') {
    plat.gun -= dt; if (plat.gun <= 0) { plat.gun = (2.6 - lvl('kanone') * 0.55) / (syn('feuerkraft') ? 2 : 1); fx('kanone'); shoot(plat.x, PLAT_Y - 4, 'pellet', 0, -170, false, 1); sfx.play('ui'); }
  }
  // Drohnen
  for (const d of Rm.drones) {
    d.a += dt * 2; d.t -= dt;
    const dx = plat.x + Math.cos(d.a) * 26, dy = PLAT_Y - 26 + Math.sin(d.a) * 8; d.sp.at(dx, dy);
    if (d.t <= 0) { d.t = syn('feuerkraft') ? 1.1 : 2.2; const tg = nearestEnemy(dx, dy); if (tg) { fx('drohne'); const a = Math.atan2(tg.y - dy, tg.x - dx); shoot(dx, dy, 'pellet', Math.cos(a) * 160, Math.sin(a) * 160, false, 1); } }
  }

  // --- Murmeln
  for (const b of [...Rm.balls]) updateBall(b, dt);

  // --- Gegner
  const slowMul = 1 - 0.1 * lvl('zeitlupe');
  Rm.descendT += dt * slowMul;
  const descEvery = Math.max(6.5, 15 - Rm.floor * 0.9 - CH() * 0.6);
  if (Rm.descendT > descEvery && !Rm.boss && Rm.state !== 'clear') { Rm.descendT = 0; for (const e of Rm.enemies) e.hy += 8; sfx.play('stun'); }
  // Formation marschiert hin und her
  if (!Rm.boss) {
    const live = Rm.enemies.filter((e) => !e.dead && !e.noMarch);
    if (live.length) {
      const minX = Math.min(...live.map((e) => e.hx)), maxX = Math.max(...live.map((e) => e.hx));
      const sp = (4 + Rm.floor * 0.9 + CH() * 1.2) * (1 - 0.1 * lvl('zeitlupe'));
      Rm.march.x += Rm.march.dir * sp * dt;
      if (minX + Rm.march.x < WALL + 9) { Rm.march.x = WALL + 9 - minX; Rm.march.dir = 1; }
      if (maxX + Rm.march.x > LW - WALL - 9) { Rm.march.x = LW - WALL - 9 - maxX; Rm.march.dir = -1; }
    }
    // Neue Welle, wenn nur noch wenige übrig sind
    if (Rm.waves > 0 && Rm.state !== 'clear' && Rm.state !== 'dead' && live.length <= Math.max(1, Math.floor(Rm.waveN * 0.25))) spawnWave();
  }
  let dangerNear = false;
  for (const e of Rm.enemies) {
    if (e.dead) continue;
    updateEnemy(e, dt);
    if (e.y > DANGER - 24) dangerNear = true;
    if (e.y >= DANGER && !e.boss && e.state !== 'dive' && e.state !== 'swoop') {
      e.dead = true; killSprites(e); emit(e.x, e.y, '#ff5a6e', 12, 60, 2); sfx.play('boom'); hurt(1, 'line'); banner('DURCHGEBROCHEN!', 0.6);
    }
  }
  Rm.enemies = Rm.enemies.filter((e) => !e.dead);
  const mb = mainBall(); const coming = mb && !mb.caught && mb.vy > 0 && !mb.parried && mb.y > DANGER - 46 && mb.y < DANGER + parryWin(mb);
  if (!save.tut && !G.auto && !Rm.ev && Rm.state === 'fly') tutTick(mb, Rm, dt);
  Rm.lineFlash = Math.max(0, (Rm.lineFlash || 0) - dt);
  dangerDots.forEach((d, i) => {
    if (Rm.lineFlash > 0) { d.material.color.set('#ffd45c'); d.material.opacity = 1; }
    else if (coming) { d.material.color.set('#fffcf0'); d.material.opacity = Math.abs(mb.y - DANGER) < parryWin(mb) ? 1 : 0.55; }
    else { d.material.color.set('#ff5a6e'); d.material.opacity = dangerNear ? ((Rm.t * 4 + i * 0.2) % 2 < 1 ? 0.9 : 0.3) : 0.25; }
  });

  // --- Geschosse
  const pm = (1 - 0.25 * lvl('zeitlupe')) * (Rm.reflexT > 0 ? 0.4 : 1) * (lvl('zeitriss') && G.run.hearts === 1 ? 0.6 : 1);
  for (const s of Rm.shots) {
    s.t += dt;
    if (s.target && !s.target.dead) { const a = Math.atan2(s.target.y - s.y, s.target.x - s.x), v = 150; s.vx += (Math.cos(a) * v - s.vx) * dt * 6; s.vy += (Math.sin(a) * v - s.vy) * dt * 6; }
    const m = s.enemy ? pm : 1;
    s.x += s.vx * dt * m; s.y += s.vy * dt * m;
    if (s.kind === 'rock') s.vy += 120 * dt;
    if (s.g) s.vy += s.g * dt;
    if (s.wave) s.x += Math.cos(s.t * s.wf) * s.wave * dt;
    if (s.bounce && (s.x < WALL + 3 || s.x > LW - WALL - 3)) { s.vx = -s.vx; s.x = clamp(s.x, WALL + 3, LW - WALL - 3); s.bounce--; emit(s.x, s.y, '#fffcf0', 3, 20); }
    if (s.hold) { if (s.t < s.hold) { s.vx *= 1 - dt * 4; s.vy *= 1 - dt * 4; if (Math.random() < 0.3) emit(s.x, s.y, '#ff5a6e', 1, 10, 1, 0.2, { g: 0 }); } else { const a = Math.atan2(PLAT_Y - s.y, G.room.plat.x - s.x); s.vx = Math.cos(a) * s.hsp; s.vy = Math.sin(a) * s.hsp; s.hold = 0; sfx.play('launch', 1.6); } }
    if (s.kind === 'bubble') s.vx = Math.sin(G.t * 3 + (s.wob || 0)) * 25;
    if (s.pop) { s.pop -= dt; if (Math.random() < 0.3) emit(s.x, s.y, '#ff2a3a', 1, 6, 1, 0.15, { g: 0 }); if (s.pop <= 0) { s.dead = true; emit(s.x, s.y, '#ff86c8', 12, 50); sfx.play('pop'); for (const a of [0.55, 1.2, 1.95, 2.6]) shoot(s.x, s.y, 'seed', Math.cos(a) * 55, Math.sin(a) * 55); continue; } }
    if (s.kind === 'shard' && s.vy < 15 && s.y < 60) s.vy += 40 * dt;
    s.sp.at(s.x, s.y);
    if (s.red) { s.sp.setFrame(Math.floor(s.t * 10) % 2); if (Math.random() < 0.45) emit(s.x, s.y, '#ff2a3a', 1, 6, 1, 0.22, { g: 0 }); }
    if (s.enemy) {
      if (s.y > PLAT_Y - 4 && s.y < PLAT_Y + 6 && (Math.abs(s.x - plat.x) < plat.w / 2 + 2 || (plat.twin && Math.abs(s.x - (LW - plat.x)) < plat.w / 2 + 2))) { s.dead = true; shotHitsPlatform(s); }
      for (const b of Rm.balls) if (!b.caught && dist(b.x, b.y, s.x, s.y) < b.r + 3) { s.dead = true; emit(s.x, s.y, '#fffcf0', 5, 30); sfx.play('wall', 1.5); }
    } else {
      if (s.kind === 'rocket' && Math.random() < 0.6) emit(s.x, s.y + 3, pick(['#ffd45c', '#ff7a2a']), 1, 10, 1, 0.3, { g: 0 });
      if (s.kind === 'star' && Math.random() < 0.5) emit(s.x, s.y, '#fff27a', 1, 6, 1, 0.3, { g: 0 });
      for (const e of Rm.enemies) if (!e.dead && !e.ghost && dist(e.x, e.y, s.x, s.y) < e.r + 3) { s.dead = true; if (s.kind === 'rocket') boom(s.x, s.y, syn('feuerwerk') ? 28 : 15, s.dmg, null); else hitEnemy(e, null, s.dmg, 'shot'); break; }
    }
    if (s.y > PLAT_Y + 30 || s.y < TOP || s.x < WALL - 4 || s.x > LW - WALL + 4) s.dead = true;
  }
  Rm.shots = Rm.shots.filter((s) => (s.dead ? (s.sp.remove(), false) : true));

  updateExtras(dt);
  // --- Münzen
  for (const c of Rm.coins) {
    c.t += dt;
    if (c.t < 0.28) { c.x += c.vx * dt; c.y += c.vy * dt; c.vx *= 1 - dt * 4; c.vy *= 1 - dt * 4; }
    else { const k = Math.min(1, (c.t - 0.28) * 2.6); c.x += (c.tx - c.x) * k * k; c.y += (c.ty - c.y) * k * k; }
    c.sp.at(c.x, c.y);
    if (c.t > 0.3 && dist(c.x, c.y, c.tx, c.ty) < 4) {
      c.dead = true;
      if (c.heart) heal(1); else { R.cf = (R.cf || 0) + (1 + 0.4 * lvl('goldgier')); const cg = Math.floor(R.cf + 1e-6); R.cf -= cg; R.coins += cg * (syn('goldrausch') ? 2 : 1) * (PL().gold ? 2 : 1) * (rel('gier') ? 2 : 1); if (pet('maus') && Math.random() < 0.2) R.coins++; sfx.play('coin'); bumpHud(); }
      updateHud();
    }
  }
  Rm.coins = Rm.coins.filter((c) => (c.dead ? (c.sp.remove(), false) : true));

  // --- Bossleiste
  bossBarBg.visible = bossBar.visible = !!(Rm.boss && !Rm.boss.dead);
  if (Rm.boss) placeRect(bossBar, 31, TOP + 5, 118 * Math.max(0, Rm.boss.hp / Rm.boss.max), 2);

  Rm.ink = Math.max(0, Rm.ink - dt); inkRect.material.opacity = Math.min(0.82, Rm.ink * 0.6);
  // --- Event-Level
  if (Rm.ev && Rm.state !== 'clear' && Rm.state !== 'dead') {
    if (Rm.evT > 0) { Rm.evT -= dt; G.hint = `ZEIT ${Math.ceil(Rm.evT)}`; }
    if (Rm.ev === 'ansturm') { Rm.surge -= dt; if (Rm.surge <= 0 && Rm.enemies.length < 22) { Rm.surge = 4; Rm.waves = 1; spawnWave(); } }
    if (Rm.ev === 'kernjagd' && !Rm.enemies.some((e) => e.target && !e.dead)) { for (const e of Rm.enemies) { e.dead = true; killSprites(e); emit(e.x, e.y, '#ffd45c', 8, 50); } Rm.enemies = []; }
    if (Rm.evT <= 0 && EVENT_LEVELS[Rm.ev].time > 0) {
      if (Rm.ev === 'kernjagd') { hurt(1, 'event'); banner('ZEIT UM!', 0.8); }
      for (const e of Rm.enemies) { e.dead = true; killSprites(e); emit(e.x, e.y, '#fffcf0', 6, 40); } Rm.enemies = []; G.hint = '';
    }
  }
  if (Rm.finale) {
    const f = Rm.finale;
    while (f.burst < 5 && Rm.t - f.start >= f.burst * 0.14) {
      const i = f.burst++, x = f.x + [0, -11, 9, -4, 0][i], y = f.y + [0, 6, -6, -8, 0][i];
      const col = ['#fffcf0', '#ff86c8', '#68e4ff', '#c08bff', '#ffd45c'][i];
      pulse(Rm, x, y, col, i === 4 ? 42 : 21, 0.4);
      emit(x, y, col, i === 4 ? 34 : 12, 90, 2, 0.65);
    }
  }
  // --- Raum geschafft?
  if (Rm.state !== 'clear' && Rm.state !== 'dead' && Rm.enemies.length === 0) {
    Rm.state = 'clear'; Rm.clearT = 0;
    if (!save.calm) G.slow = Rm.boss ? 0.42 : 0.18;
    G.hint = ''; timing('', 0);
    if (['kampf', 'elite', 'boss'].includes(Rm.type)) {
      Rm.stars = 1 + Number(!Rm.damage) + Number(Rm.parries > 0);
      if (R.pending) R.pending.stars = Rm.stars;
      const record = save.mastery || (save.mastery = {});
      const key = CH() + ':' + R.floor + ':' + Rm.type;
      record[key] = Math.max(record[key] || 0, Rm.stars);
      persist();
      G.hint = Rm.stars + '/3 Sterne' + (Rm.damage ? ' · Schaden' : ' · Makellos') + (Rm.parries ? ' · Schwung' : '');
    }
    sfx.play('win'); banner(Rm.type === 'boss' ? 'SIEG!' : 'GESCHAFFT!', 1.2);
    for (const b of Rm.balls) if (!b.main) b.life = 0.01;
  }
  if (Rm.state === 'clear') { Rm.clearT += dt; if (Rm.clearT > 1.5 && Rm.coins.length === 0) return roomDone(); }

  updateControls(Rm, dt);
  if (Rm.state === 'dead') { Rm.deadT -= dt; if (Rm.deadT <= 0) return gameOver(); }
  // Hinweis
  if (Rm.hintUntil && Rm.t >= Rm.hintUntil) {
    if (G.hint === 'Wischen bewegt die Plattform') G.hint = '';
    Rm.hintUntil = 0;
  }
  if ($('hint').textContent !== G.hint) $('hint').textContent = G.hint;
  aimUpdate();
}

function spawnHole(x, y) {
  fx('schwarzloch');
  const big = syn('horizont');
  G.room.holes.push({ x, y, r: big ? 38 : 24, t: 2.6, tick: 0, sp: new Sprite('assets/misc/fx_hole0.png', 14, 14, 1, { z: 7, parent: world }), big });
  sfx.play('roar'); banner('SCHWARZES LOCH!', 0.6);
}
function quake() {
  fx('erdbeben');
  G.shake = 0.45; sfx.play('boom'); banner('ERDBEBEN!', 0.5);
  for (let x = WALL; x < LW - WALL; x += 6) emit(x, PLAT_Y - 4, '#a8743f', 1, 50, 2, 0.5, { angle: -Math.PI / 2, spread: 0.6 });
  for (const o of G.room.enemies) if (!o.dead) { o.sq = 0.14; hitEnemy(o, null, 1, 'chain'); }
}
function strike(e) {
  fx('gewitter');
  for (let y = TOP; y < e.y; y += 4) emit(e.x + Math.sin(y * 0.7) * 3, y, '#ffe14d', 1, 4, 1, 0.18, { g: 0, up: 0 });
  sfx.play('zap'); G.shake = Math.max(G.shake, 0.12); ring(e.x, e.y, '#ffe14d');
  hitEnemy(e, null, 3, 'chain'); if (syn('sturmfront')) chain(e, 2);
}
function updateExtras(dt) {
  const Rm = G.room, plat = Rm.plat, b = mainBall();
  updatePets(dt);
  const fight = Rm.state !== 'clear' && Rm.state !== 'dead';
  Rm.reflexT = (Rm.reflexT || 0) - dt;
  const tick = (key, every) => { Rm[key] = (Rm[key] ?? every) - dt; if (Rm[key] <= 0) { Rm[key] = every; return fight; } return false; };
  const live = () => Rm.enemies.filter((e) => !e.dead && !e.ghost);
  if (lvl('blitzfeld') && tick('bfT', 6)) { const t = live().sort((a, c) => c.hp - a.hp)[0]; if (t) { for (let y = TOP; y < t.y; y += 4) emit(t.x + rnd(-2, 2), y, '#fff27a', 1, 6, 1, 0.25, { g: 0 }); hitEnemy(t, null, 3 * lvl('blitzfeld'), 'chain'); sfx.play('zap'); } }
  if (lvl('meteor') && tick('meT', 10)) for (const t of shuffle(live()).slice(0, 3)) { const tx = t.x, ty = t.y; for (let i = 0; i < 6; i++) setTimeout(() => G.room === Rm && emit(tx - 30 + i * 5, ty - 30 + i * 5, '#ff7a2a', 2, 8, 2, 0.3, { g: 0 }), i * 40); setTimeout(() => G.room === Rm && boom(tx, ty, 14, 5, 'meteor'), 260); }
  if (lvl('phantom') && tick('phT', 8)) { const t = pick(live()); if (t) { const y = t.y; for (let x = WALL; x < LW - WALL; x += 4) emit(x, y, '#d8d0ff', 1, 4, 1, 0.35, { g: 0 }); for (const e of live()) if (Math.abs(e.y - y) < 9) hitEnemy(e, null, 2, 'chain'); sfx.play('zap'); } }
  if (lvl('wirbelsturm') && tick('wsT', 11 - 2 * lvl('wirbelsturm'))) { let n = 0; for (const s of Rm.shots) if (s.enemy && !s.dead) { s.dead = true; n++; emit(s.x, s.y, '#c9e8ff', 3, 30); } if (n) banner('WIRBELSTURM', 0.5); }
  if (rel('sturmglas') && tick('sgT', 15)) for (const t of shuffle(live()).slice(0, 5)) { for (let y = TOP; y < t.y; y += 5) emit(t.x, y, '#fff27a', 1, 5, 1, 0.25, { g: 0 }); hitEnemy(t, null, 2, 'chain'); }
  if (lvl('gravitation') && b && !b.caught) { const r = 10 + 8 * lvl('gravitation'); for (const s of Rm.shots) if (s.enemy && !s.dead && dist(s.x, s.y, b.x, b.y) < r) { s.dead = true; emit(s.x, s.y, '#c08bff', 4, 20); } }
  if (lvl('overdrive') && b && Rm.mom >= 8) b.pierce = Math.max(b.pierce, 2);

  // Glutspur
  if (lvl('glutspur') && b && !b.caught) {
    b.emT = (b.emT || 0) - dt;
    if (b.emT <= 0 && Rm.hazards.length < 40) { b.emT = 0.09; fx('glutspur'); Rm.hazards.push({ x: b.x, y: b.y, t: syn('lavastrom') ? 2 : 1.1, hit: new Set(), sp: new Sprite('assets/misc/fx_ember.png', 4, 4, 1, { z: 6, parent: world }) }); }
  }
  for (const h of Rm.hazards) {
    h.t -= dt; h.sp.at(h.x, h.y); h.sp.opacity = Math.min(1, h.t * 2);
    if (Math.random() < dt * 6) emit(h.x, h.y, '#ff7a2a', 1, 8, 1, 0.3, { g: -40 });
    for (const e of Rm.enemies) if (!e.dead && !h.hit.has(e) && dist(e.x, e.y, h.x, h.y) < e.r + 2) { h.hit.add(e); e.burn = Math.max(e.burn, 1.5); hitEnemy(e, null, 0.5 * lvl('glutspur') * (syn('lavastrom') ? 2 : 1), 'dot'); }
  }
  Rm.hazards = Rm.hazards.filter((h) => (h.t <= 0 ? (h.sp.remove(), false) : true));
  // Sägen
  for (const sw of Rm.saws) {
    sw.a += dt * 7; const cx = b ? b.x : plat.x, cy = b ? b.y : PLAT_Y - 8; const R = (b ? b.r : 6) + 8;
    const x = cx + Math.cos(sw.a) * R, y = cy + Math.sin(sw.a) * R; sw.sp.at(x, y); sw.sp.flip = Math.floor(G.t * 16) % 2 === 0;
    for (const e of Rm.enemies) if (!e.dead && !e.ghost && dist(e.x, e.y, x, y) < e.r + 4 && !(e.sawCd > 0)) { e.sawCd = 0.3; fx('saege'); hitEnemy(e, null, lvl('saege'), 'shot'); emit(x, y, '#c9cbd6', 4, 40); }
  }
  for (const e of Rm.enemies) if (e.sawCd > 0) e.sawCd -= dt;
  // Echo
  for (const ec of Rm.echoes) { ec.t -= dt; if (ec.t <= 0 && !ec.e.dead) { ring(ec.e.x, ec.e.y, '#7fd6ef'); hitEnemy(ec.e, null, ec.dmg, 'echo'); } }
  Rm.echoes = Rm.echoes.filter((ec) => ec.t > 0);
  // Laser
  if (lvl('laser') && Rm.state !== 'clear') {
    Rm.laserT -= dt;
    if (Rm.laserT <= 0) {
      Rm.laserT = (lvl('laser') === 2 ? 3 : 4) / (syn('todesstrahl') ? 2 : 1);
      if (!Rm.beam) Rm.beam = rect(0, 0, 3, 1, '#ff5a6e', 13, 0.9, world);
      Rm.beamT = 0.18; Rm.beamX = plat.x; sfx.play('zap'); fx('laser');
      for (const e of Rm.enemies) if (!e.dead && Math.abs(e.x - plat.x) < e.r + 2) hitEnemy(e, null, 2 * lvl('laser'), 'shot');
    }
  }
  if (Rm.beam) { Rm.beamT -= dt; Rm.beam.visible = Rm.beamT > 0; if (Rm.beamT > 0) { placeRect(Rm.beam, Rm.beamX - 1 - (Rm.beamT > 0.1 ? 1 : 0), TOP, Rm.beamT > 0.1 ? 5 : 3, PLAT_Y - TOP); Rm.beam.material.color.set(Math.floor(G.t * 30) % 2 ? '#ff5a6e' : '#fffcf0'); } }
  // Raketen
  if (lvl('rakete') && Rm.state !== 'clear') { Rm.rocketT -= dt; if (Rm.rocketT <= 0) { Rm.rocketT = 5.5 - lvl('rakete'); const tg = pick(Rm.enemies.filter((e) => !e.dead && !e.ghost)); if (tg) { shoot(plat.x, PLAT_Y - 6, 'rocket', rnd(-40, 40), -110, false, 2, tg); sfx.play('launch'); fx('rakete'); } } }
  // Gewitter
  if (lvl('gewitter') && Rm.state !== 'clear') { Rm.stormT -= dt; if (Rm.stormT <= 0) { Rm.stormT = 7 - lvl('gewitter') * 1.3; const tg = pick(Rm.enemies.filter((e) => !e.dead)); if (tg) strike(tg); } }
  // Schwarze Löcher
  for (const h of Rm.holes) {
    h.t -= dt; h.tick -= dt; h.sp.at(h.x, h.y); const sc = (h.big ? 2.4 : 1.6) * Math.min(1, h.t * 2, (2.6 - h.t) * 4 + 0.2); h.sp.sx = h.sp.sy = sc; h.sp.flip = Math.floor(G.t * 8) % 2 === 0;
    if (Math.random() < dt * 30) { const a = rnd(0, 6.28); emit(h.x + Math.cos(a) * h.r, h.y + Math.sin(a) * h.r, '#9a76d0', 1, 0, 1, 0.3, { g: 0, up: 0 }); }
    for (const e of Rm.enemies) if (!e.dead && !e.boss && dist(e.x, e.y, h.x, h.y) < h.r) { e.hx += Math.sign(h.x - e.x) * 30 * dt; e.hy += Math.sign(h.y - e.y) * 20 * dt; if (h.tick <= 0) hitEnemy(e, null, 1, 'dot'); }
    if (h.tick <= 0) h.tick = 0.4;
  }
  Rm.holes = Rm.holes.filter((h) => (h.t <= 0 ? (h.sp.remove(), false) : true));
  // Bumper
  for (const bp of Rm.bumpers) { bp.fl = Math.max(0, bp.fl - dt * 4); bp.sp.flash = bp.fl * 0.8; bp.sp.flashColor('#ffd45c'); bp.sp.sx = bp.sp.sy = 1 + bp.fl * 0.2; bp.sp.at(bp.x, bp.y); }
}
function updateBall(b, dt) {
  const Rm = G.room, plat = Rm.plat;
  b.t += dt; b.boost -= dt; b.ram -= dt; b.lava = (b.lava || 0) - dt; b.hitAnim -= dt; b.skillAnim -= dt;
  if (b.rb && !b.caught && Math.random() < 0.5) emit(b.x, b.y, { feuer: '#ff7a2a', gift: '#9be070', eis: '#9fe0ff', blitz: '#fff27a' }[b.rb], 1, 6, 1, 0.25, { g: 0 });
  if (!b.main) { b.life -= dt; if (b.life <= 0) { b.dead = true; } }
  if (b.caught) {
    b.x = plat.x + (b.cx || 0); b.y = PLAT_Y - b.r - 1; b.vx = b.vy = 0;
  } else {
    const S = speedOf(b);
    const steps = Math.ceil(S * dt / 3);
    const h = dt / steps;
    for (let i = 0; i < steps && !b.caught && !b.dead; i++) {
      if (!(b.ram > 0)) b.vy += GRAV * h * (PL().lowGrav || 1);
      // Magnet der Plattform
      if (b.main && PL().pull && b.vy > 0 && b.y > 120) b.vx += Math.sign(plat.x - b.x) * 380 * h;
      if (b.main && PL().homing) { const t = nearestEnemy(b.x, b.y); if (t && t.y < b.y) { const a1 = Math.atan2(b.vy, b.vx), a2 = Math.atan2(t.y - b.y, t.x - b.x); let da = a2 - a1; while (da > Math.PI) da -= Math.PI * 2; while (da < -Math.PI) da += Math.PI * 2; const na = a1 + clamp(da, -1.4 * h, 1.4 * h); const v = Math.hypot(b.vx, b.vy); b.vx = Math.cos(na) * v; b.vy = Math.sin(na) * v; } }
      if (b.main && lvl('magnet') && b.vy > 0 && b.y > 150) { b.vx += Math.sign(plat.x - b.x) * 90 * lvl('magnet') * h; FXC.magnet = (FXC.magnet || 0) + h; }
      // Magnetling
      for (const e of Rm.enemies) if (!e.dead && e.def.pull && dist(e.x, e.y, b.x, b.y) < e.def.pull) { const a = Math.atan2(e.y - b.y, e.x - b.x); b.vx += Math.cos(a) * 220 * h; b.vy += Math.sin(a) * 220 * h; }
      const v = Math.hypot(b.vx, b.vy) || 1; b.vx = b.vx / v * S; b.vy = b.vy / v * S;
      if (Math.abs(b.vy) < S * 0.22) { b.vy = Math.sign(b.vy || 1) * S * 0.22; const v2 = Math.hypot(b.vx, b.vy); b.vx = b.vx / v2 * S; b.vy = b.vy / v2 * S; }
      b.x += b.vx * h; b.y += b.vy * h;
      // Wände
      if (b.x < WALL + b.r) { b.x = WALL + b.r; b.vx = Math.abs(b.vx); wallHit(b); }
      if (b.x > LW - WALL - b.r) { b.x = LW - WALL - b.r; b.vx = -Math.abs(b.vx); wallHit(b); }
      if (b.y < TOP + b.r) { b.y = TOP + b.r; b.vy = Math.abs(b.vy); wallHit(b); if (b.ram > 0) b.ram = 0; }
      // Flipper-Bumper
      for (const bp of Rm.bumpers) {
        const d = dist(b.x, b.y, bp.x, bp.y), rr = b.r + bp.r;
        if (d < rr) { const nx = (b.x - bp.x) / (d || 1), ny = (b.y - bp.y) / (d || 1); const vn = b.vx * nx + b.vy * ny; if (vn < 0) { b.vx -= 2 * vn * nx; b.vy -= 2 * vn * ny; } b.x = bp.x + nx * rr; b.y = bp.y + ny * rr; b.boost = 0.6; if (b.main) b.charge = Math.min(4, b.charge + 1); bp.fl = 1; fx('flipper'); sfx.play('bumper'); ring(bp.x, bp.y, '#ffd45c'); }
      }
      // Gegner
      for (const e of Rm.enemies) {
        if (e.dead || e.ghost) continue;
        const d = dist(b.x, b.y, e.x, e.y), rr = b.r + e.r - 1;
        if (d < rr) {
          const nx = (b.x - e.x) / (d || 1), ny = (b.y - e.y) / (d || 1);
          if (e.hitCd <= 0 && b.main && Math.random() < 0.2 * lvl('phase') + 0.15 * elF('schatten')) { b.phaseE = e; emit(b.x, b.y, '#c8b8ff', 6, 30); if (lvl('phase')) fx('phase'); }
          const through = b.ram > 0 || b.pierce > 0 || b.phaseE === e;
          if (e.hitCd <= 0) {
            let dmg = baseDmg() * (b.main && Rm.drive > 0 ? 1.25 : 1) + (b.main ? b.charge : 0) + (b.ram > 0 ? 1 : 0);
            if (!b.main && !syn('schwarm')) dmg = Math.max(1, dmg * 0.5);
            b.charge = 0; e.hitCd = 0.12; b.hitAnim = 0.15;
            const wasPierce = b.pierce > 0 && !(b.ram > 0);
            hitEnemy(e, b, dmg);
            if (e.def.reflect) { b.boost = 0.7; emit(b.x, b.y, '#68cae8', 6, 50); }
            if (wasPierce) b.pierce--;
            if (b.main) { Rm.flightHits = (Rm.flightHits || 0) + 1; }
          }
          if (!through || (e.boss && !(b.ram > 0))) {
            const vn = b.vx * nx + b.vy * ny;
            if (vn < 0) { b.vx -= 2 * vn * nx; b.vy -= 2 * vn * ny; }
            b.x = e.x + nx * rr; b.y = e.y + ny * rr;
          }
        }
      }
      if (b.phaseE && dist(b.x, b.y, b.phaseE.x, b.phaseE.y) > b.r + b.phaseE.r + 2) b.phaseE = null;
      // Plattform
      const onTwin = plat.twin && Math.abs(b.x - (LW - plat.x)) <= plat.w / 2 + b.r * 0.5;
      if (b.vy > 0 && b.y + b.r >= PLAT_Y - 1 && b.y + b.r <= PLAT_Y + 7 && (Math.abs(b.x - plat.x) <= plat.w / 2 + b.r * 0.5 || onTwin)) {
        b.hitX = onTwin ? LW - plat.x : plat.x;
        if (b.main) bounceMain(b, S);
        else { const off = (b.x - plat.x) / (plat.w / 2); const a = -Math.PI / 2 + off * 0.9; b.vx = Math.cos(a) * S; b.vy = Math.sin(a) * S; b.y = PLAT_Y - b.r - 1; sfx.play('wall', 1.3); }
      }
      if (b.y > PLAT_Y + 34) {
        if (b.main) miss(b); else b.dead = true;
      }
    }
  }
  if (b.dead) { b.sp.remove(); Rm.balls.splice(Rm.balls.indexOf(b), 1); return; }
  // Animation
  if (b.main) {
    const fr = b.skillAnim > 0 ? 10 + (Math.floor(b.t * 10) % 4) : b.hitAnim > 0 ? 8 + (Math.floor(b.t * 12) % 2) : b.caught ? Math.floor(b.t * 5) % 4 : 4 + (Math.floor(b.t * 10) % 4);
    b.squash = Math.max(0, (b.squash || 0) - dt);
    const s = save.calm ? 0 : b.squash / 0.12 * 0.21 + Math.max(0, b.hitAnim) * 0.7;
    b.sp.sx = b.baseScale * (1 + s); b.sp.sy = b.baseScale * (1 - s);
    b.sp.setFrame(Rm.drive > 0 ? 10 + (Math.floor(b.t * 10) % 4) : fr); b.sp.flip = b.vx < -1;
    b.sp.at(b.x, b.y - 1);
    if (!b.caught && Math.random() < dt * 60) emit(b.x, b.y, b.ram > 0 ? '#ffd45c' : lvl('feuer') ? '#ff7a2a' : lvl('gift') ? '#7ad35a' : lvl('frost') ? '#bfefff' : '#fffcf0', 1, 4, 1, 0.25, { g: 0, up: 0 });
  } else b.sp.at(b.x, b.y);
}
function wallHit(b) {
  sfx.play('wall');
  emit(b.x, b.y, '#fffcf0', 2, 20, 1, 0.2);
  if (!b.main) return;
  if (++G.room.wallC % 3 === 0) autoSkill('wand');
  if (lvl('nachhall')) { const t = nearestEnemy(b.x, b.y); if (t) { const a = Math.atan2(t.y - b.y, t.x - b.x); shoot(b.x, b.y, 'pellet', Math.cos(a) * 190, Math.sin(a) * 190, false, lvl('nachhall')); } }
  if (lvl('wandknall')) { b.charge = Math.min(3, b.charge + 1); fx('wandknall'); }
  if (lvl('funkenspur')) fx('funkenspur');
  if (lvl('funkenspur')) for (let i = 0; i < (syn('funkenregen') ? 2 : 1); i++) { const tg = nearestEnemy(b.x, b.y); if (tg) { const a = Math.atan2(tg.y - b.y, tg.x - b.x) + i * 0.5; shoot(b.x, b.y, 'spark', Math.cos(a) * 120, Math.sin(a) * 120, false, lvl('funkenspur') + (syn('funkenregen') ? b.charge : 0), tg); } }
  if (lvl('prisma') && Math.random() < 0.2 * lvl('prisma') && G.room.balls.length < 9) { const a = Math.atan2(b.vy, b.vx) + rnd(-0.6, 0.6); spawnBall(false, b.x, b.y, Math.cos(a) * 150, Math.sin(a) * 150); emit(b.x, b.y, pick(['#ff5a6e', '#ffd45c', '#6fd0f0']), 8, 40); fx('prisma'); }
}
function nearestEnemy(x, y) { let best = null, bd = 1e9; for (const e of G.room.enemies) { if (e.dead || e.ghost) continue; const d = dist(x, y, e.x, e.y); if (d < bd) { bd = d; best = e; } } return best; }
function catchBall(b) {
  const Rm = G.room, plat = Rm.plat;
  b.caught = true; b.cx = clamp(b.x - plat.x, -plat.w / 2 + 4, plat.w / 2 - 4); b.vx = b.vy = 0; b.pierce = 0; b.ram = 0;
  Rm.state = Rm.state === 'clear' ? 'clear' : 'aim'; Rm.combo = 0; Rm.skillUses = 0; Rm.flightHits = 0;
  plat.squash = 0.15;
  if (Math.abs(b.cx) < 4) {
    sfx.play('perfect'); emit(b.x, PLAT_Y, '#ffd45c', 8, 40);
    if (lvl('trampolin')) { fx('trampolin'); b.charge += 2 * lvl('trampolin'); banner('PERFEKT +' + 2 * lvl('trampolin'), 0.5); }
  } else sfx.play('catch');
  b.cx = 0;
}
function bounceMain(b, S) {
  const Rm = G.room, plat = Rm.plat, P = PL();
  const off = clamp((b.x - (b.hitX ?? plat.x)) / (plat.w / 2), -1, 1);
  const a = -Math.PI / 2 + off * 1.05 + (P.randAngle ? rnd(-0.55, 0.55) : 0);
  b.vx = Math.cos(a) * S; b.vy = Math.sin(a) * S; b.y = PLAT_Y - b.r - 1;
  b.pierce = 0; b.ram = 0; b.fh = false;
  Rm.combo = 0; Rm.skillUses = 0; Rm.flightHits = 0; b.parried = false;
  plat.squash = 0.12; b.squash = 0.12;
  if (Math.abs(off) < 0.17) pulse(Rm, b.x, PLAT_Y, '#ffe48a', 13, 0.18);
  if (P.catchAll && Rm.state !== 'clear') { b.caught = true; b.cx = clamp(b.x - plat.x, -plat.w / 2 + 3, plat.w / 2 - 3); b.vx = b.vy = 0; Rm.state = 'aim'; sfx.play('catch'); return; }
  if (P.bounceCharge) b.charge = Math.min(6, b.charge + P.bounceCharge);
  if (P.lava) { b.lava = 3; emit(b.x, b.y, '#ff7a2a', 8, 40); }
  if (P.split && Rm.balls.filter((x) => !x.main).length < (P.splitMax || 4)) { const a2 = -Math.PI / 2 + rnd(-0.7, 0.7); spawnBall(false, b.x, b.y - 4, Math.cos(a2) * S, Math.sin(a2) * S); }
  plat.bounces = (plat.bounces || 0) + 1; const nb = plat.bounces;
  if (P.shroom) { b.boost = Math.max(b.boost, 0.7); b.charge = Math.min(6, (b.charge || 0) + 1); emit(b.x, PLAT_Y, '#e8565f', 6, 40); }
  if (P.heal && nb % P.heal === 0) { heal(1); emit(plat.x, PLAT_Y - 4, '#ff8fb0', 12, 40); }
  if (P.frost) { for (const e of Rm.enemies) if (!e.dead && Math.abs(e.x - (b.x + b.vx * ((b.y - e.y) / Math.max(1, -b.vy)))) < 18) { e.slow = Math.max(e.slow || 0, 2.5); emit(e.x, e.y, '#9fe0ff', 4, 20); } }
  if (P.zap && nb % P.zap === 0) { const t = Rm.enemies.filter((e) => !e.dead && !e.ghost).sort((a, c) => dist(a.x, a.y, b.x, b.y) - dist(c.x, c.y, b.x, b.y))[0]; if (t) { for (let i = 0; i < 8; i++) emit(b.x + (t.x - b.x) * i / 8, b.y + (t.y - b.y) * i / 8, '#fff27a', 1, 6, 1, 0.2, { g: 0 }); hitEnemy(t, null, 1, 'chain'); chain(t, 2); } }
  if (P.mortar && nb % P.mortar === 0) { const t = pick(Rm.enemies.filter((e) => !e.dead && !e.ghost)); if (t) { const sx = plat.x, sy = PLAT_Y - 6, tx = t.x, ty = t.y; sfx.play('launch'); for (let i = 1; i <= 6; i++) setTimeout(() => G.room === Rm && emit(sx + (tx - sx) * i / 6, sy + (ty - sy) * i / 6 - Math.sin(i / 6 * Math.PI) * 30, '#ff7a2a', 2, 10, 1, 0.3, { g: 0 }), i * 50); setTimeout(() => G.room === Rm && boom(tx, ty, 18, baseDmg(), 'mortar'), 340); } }
  if (P.drill) b.pierce = Math.max(b.pierce, P.drill);
  if (P.rainbow) { b.rb = pick(['feuer', 'gift', 'eis', 'blitz']); }
  if (P.prism) { for (let i = -1; i <= 1; i++) shoot(b.x + i * 4, PLAT_Y - 6, 'pellet', i * 60, -200, false, 1); emit(b.x, PLAT_Y - 4, '#c08bff', 10, 50); }
  if (P.portal) { ring(b.x, b.y, '#c08bff'); b.x = rnd(24, 156); b.y = TOP + 10; b.vy = Math.abs(b.vy) * 0.8; ring(b.x, b.y, '#c08bff'); sfx.play('zap'); }
  autoSkill('abprall');
  spendDrive(b);
  if (lvl('schrot')) fx('schrot');
  for (let i = 0; i < (lvl('schrot') ? 3 : 0); i++) shoot(plat.x + (i - 1) * 8, PLAT_Y - 4, 'pellet', (i - 1) * 45, -190, false, lvl('schrot'));
  if (Math.abs(off) < (lvl('sternschnuppe') ? 0.25 : 0.17)) {
    sfx.play('perfect'); emit(b.x, PLAT_Y, '#ffd45c', 8, 40);
    if (lvl('sternstaub')) { addMomentum(Rm, lvl('sternstaub')); }
    if (lvl('sternschnuppe')) fx('sternschnuppe');
    if (lvl('sternschnuppe')) { const n = syn('sternhagel') ? 6 : 3; for (let i = 0; i < n; i++) { const tg = pick(Rm.enemies.filter((e) => !e.dead && !e.ghost)); const a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.35; shoot(b.x, b.y - 6, 'star', Math.cos(a) * 140, Math.sin(a) * 140, false, 1 + lvl('sternschnuppe'), tg); } }
    if (lvl('trampolin')) { fx('trampolin'); b.charge += 2 * lvl('trampolin'); banner('PERFEKT +' + 2 * lvl('trampolin'), 0.5); }
  } else { sfx.play('catch'); emit(b.x, PLAT_Y, '#fffcf0', 4, 30); }
}
function miss(b) {
  const Rm = G.room;
  if (pet('geist') && !Rm.petSave) { Rm.petSave = true; b.y = PLAT_Y - 12; b.vy = -Math.abs(b.vy); emit(b.x, PLAT_Y, '#e8e0ff', 16, 60, 2); sfx.play('bumper'); banner('GEISTCHEN!', 0.6); return; }
  if (PL().ghost && !(Rm.ghostT > 0)) { Rm.ghostT = PL().ghost; b.y = PLAT_Y - 12; b.vy = -Math.abs(b.vy); emit(b.x, PLAT_Y, '#d8d0ff', 16, 60, 2); sfx.play('bumper'); banner('GEISTERRETTUNG!', 0.6); return; }
  if (Rm.kuppel > 0) {
    Rm.kuppel--; fx('kuppel'); b.y = PLAT_Y - 10; b.vy = -Math.abs(b.vy); b.vx *= 0.5; emit(b.x, PLAT_Y, '#7fd6ef', 14, 60, 2); sfx.play('bumper'); banner('KUPPEL!', 0.5); return;
  }
  Rm.mom = Rm.drive = Rm.recharge = 0; Rm.freeSkill = false;
  b.parried = false; b.caught = true; b.cx = 0; const wasClear = Rm.state === 'clear'; if (!wasClear && Rm.state !== 'dead') Rm.state = 'aim'; Rm.combo = 0; Rm.skillUses = 0;
  if (!wasClear) hurt(1, 'miss');
}

// --- Gegnerverhalten
function updateEnemy(e, dt) {
  const Rm = G.room, def = e.def, plat = Rm.plat;
  const sm = e.slow > 0 ? 0.45 : 1; const am = sm * (1 / e.atkMul) * (1 - 0.1 * lvl('zeitlupe')) * (rel('zorn') ? 1.5 : 1) * DF().atk * (rel('sturmglas') ? 1.2 : 1);
  e.t += dt * sm; e.fl = Math.max(0, e.fl - dt * 5); e.hitCd -= dt; e.slow -= dt;
  // Status
  if (e.burn > 0) { e.burn -= dt; e.burnT = (e.burnT || 0) + dt; if (e.burnT > 1) { e.burnT = 0; hitEnemy(e, null, 0.5 + 0.5 * lvl('feuer'), 'dot'); emit(e.x, e.y - 4, '#ff7a2a', 3, 20); } }
  if (e.poison > 0) { e.poisT = (e.poisT || 0) + dt; if (e.poisT > 1) { e.poisT = 0; hitEnemy(e, null, e.poison * 0.3, 'dot'); emit(e.x, e.y, '#7ad35a', 2, 15); } }
  if (e.dead) return;
  dt *= (e.spd || 1) * (lvl('zeitriss') && G.run.hearts === 1 ? 0.6 : 1);
  // Bewegung
  e.by += (e.hy - e.by) * Math.min(1, dt * 4);
  if (e.boss) return updateBoss(e, dt);
  if (def.hop) {
    e.hopT = (e.hopT ?? rnd(1, 4)) - dt * sm;
    if (e.hopT <= 0 && !e.hop) { const d = pick([-16, 16]); e.hop = { t: 0, from: e.hx, to: clamp(e.hx + d, 18, 162) }; }
    if (e.hop) { e.hop.t += dt * 2.6; const p = Math.min(1, e.hop.t); e.hx = e.hop.from + (e.hop.to - e.hop.from) * p; e.oy = -Math.sin(p * Math.PI) * 10; if (p >= 1) { e.hop = null; e.oy = 0; e.hopT = rnd(2, 4.5); e.sq = 0.14; emit(e.x, e.y + 7, '#b6e88a', 3, 20); } }
  }
  if (def.move === 'side') e.ox = Math.sin(e.t * 1.6) * 14;
  if (def.move === 'vbob') e.oy = Math.sin(e.t * 1.8) * 9;
  if (def.move === 'orbit') { e.ox = Math.cos(e.t * 2) * 9; e.oy = Math.sin(e.t * 2) * 7; }
  if (def.move === 'figure8') { e.ox = Math.sin(e.t * 1.5) * 14; e.oy = Math.sin(e.t * 3) * 6; }
  if (def.balloon) { e.hy = Math.max(TOP + 16, e.hy - 3 * dt); e.ox = Math.sin(e.t * 1.2) * 10; }
  if (def.clam) { e.ct = (e.ct || 0) + dt; if (e.ct > def.clam) { e.ct = 0; e.open = !e.open; } }
  if (def.inflate && e.puffT > 0) e.puffT -= dt;
  if (def.regen && e.hp < e.max) { e.rt = (e.rt || 0) + dt; if (e.rt > def.regen) { e.rt = 0; e.hp = Math.min(e.max, e.hp + 1); emit(e.x, e.y - 6, '#6fd36a', 3, 20, 1, 0.5, { g: -30 }); } }
  if (e.affix === 'heilend' && e.hp < e.max) { e.rt2 = (e.rt2 || 0) + dt; if (e.rt2 > 2.5) { e.rt2 = 0; e.hp = Math.min(e.max, e.hp + 2); emit(e.x, e.y - 6, '#6fd36a', 4, 20, 1, 0.5, { g: -30 }); } }
  if (def.wind) { const b = mainBall(); if (b && !b.caught && dist(b.x, b.y, e.x, e.y) < def.wind) { b.vx += Math.sign(b.x - e.x || 1) * 260 * dt; if (Math.random() < dt * 20) emit(e.x + rnd(-8, 8), e.y + 6, '#e8fbff', 1, 40, 1, 0.3, { angle: b.x > e.x ? 0 : Math.PI, g: 0 }); } }
  if (def.move === 'wander') { e.ox = Math.sin(e.t * 1.3) * 18; e.oy = Math.sin(e.t * 2.1) * 8; }
  if (def.move === 'flee') { const b = mainBall(); if (b && !b.caught && dist(b.x, b.y, e.x, e.y) < 40) e.ox += Math.sign(e.x - b.x || 1) * 70 * dt; else e.ox *= 1 - dt; e.ox = clamp(e.ox, -22, 22); }
  let tx = e.hx + (e.noMarch ? 0 : Rm.march.x) + e.ox, ty = e.by + e.oy;
  // Spezialfähigkeiten
  e.atk -= dt * am;
  if (def.shoot || (def.mimic && e.awake)) {
    const every = def.shoot ? def.shoot.every : 3.2;
    if (e.atk < 0.6 && !e.telegraph) { e.telegraph = 1; if (def.shoot) e.nextPat = choosePat(e); }
    if (e.telegraph && def.shoot) warnFx(e);
    if (e.atk <= 0) { e.atk = every * rnd(0.85, 1.2); e.telegraph = 0; if (Rm.state !== 'clear') enemyAttack(e); }
  }
  if (def.swoop) {
    if (e.state === 'idle' && e.atk <= 0 && !Rm.noAttack) { e.state = 'swoop'; e.sw = { t: 0, sx: e.x, sy: e.by, tx: plat.x, hit: false }; }
    if (e.state === 'swoop') {
      const s = e.sw; s.t += dt * sm;
      const p = s.t / 2.2; const yy = s.sy + Math.sin(Math.min(1, p) * Math.PI) * (PLAT_Y - 14 - s.sy);
      tx = s.sx + (s.tx - s.sx) * Math.sin(Math.min(1, p) * Math.PI); ty = yy;
      if (!s.hit && ty > PLAT_Y - 16 && Math.abs(tx - plat.x) < plat.w / 2 + 4) { s.hit = true; hurt(1, 'swoop'); plat.stun = 0.4; }
      if (p >= 1) { e.state = 'idle'; e.atk = def.swoop * rnd(0.8, 1.2); e.oy = 0; }
      e.ox = tx - e.hx; e.oy = ty - e.by;
    }
  }
  if (def.dive) {
    if (e.state === 'idle' && e.atk <= 0 && !Rm.noAttack) { e.state = 'warn'; e.wt = 0.8; e.telegraph = 1; sfx.play('stun'); }
    if (e.state === 'warn') { e.wt -= dt; tx += Math.sin(e.t * 40); if (e.wt <= 0) { e.state = 'dive'; e.vy = 30; e.telegraph = 0; } }
    if (e.state === 'dive') {
      e.vy += 160 * dt; e.hy += e.vy * dt; e.by = e.hy; ty = e.by; e.y = ty;
      if (e.y > PLAT_Y - 6) {
        if (Math.abs(e.x - plat.x) < plat.w / 2 + 5) hurt(1, 'dive');
        boomSmall(e); return;
      }
    }
  }
  if (def.heal) { e.ht = (e.ht || def.heal) - dt * am; if (e.ht <= 0) { e.ht = def.heal; for (const o of Rm.enemies) if (!o.dead && o !== e && dist(o.x, o.y, e.x, e.y) < 26 && o.hp < o.max) { o.hp = Math.min(o.max, o.hp + 1); emit(o.x, o.y - 6, '#6fd36a', 4, 20, 1, 0.5, { g: -30 }); } } }
  if (def.spawn) { e.st = (e.st || def.spawn) - dt * am; if (e.st <= 0) { e.st = def.spawn; if (Rm.enemies.length < Rm.enemyCap) { const m = addEnemy(def.spawnKind || 'huepfer', e.x + pick([-12, 12]), e.y + 10); m.hx = clamp(m.x, 18, 162); m.hy = e.hy + 10; emit(e.x, e.y, '#ffe9b0', 6, 30); } } }
  if (def.phase) { e.pt = (e.pt || 0) + dt; if (e.pt > def.phase) { e.pt = 0; e.ghost = !e.ghost; } }
  if (def.teleport) { e.tt = (e.tt || def.teleport) - dt * am; if (e.tt <= 0) { e.tt = def.teleport; emit(e.x, e.y, '#9fe8ff', 8, 40); e.hx = COL_X((Math.random() * COLS) | 0); e.hy = clamp(e.hy + rnd(-15, 15), 34, DANGER - 40); e.by = e.hy; e.ox = 0; tx = e.hx; ty = e.by; } }
  if (def.guard) { e.gt = (e.gt || 1) - dt * am; if (e.gt <= 0) { e.gt = def.guard; for (const o of Rm.enemies) if (!o.dead && o !== e && !o.bubble && dist(o.x, o.y, e.x, e.y) < 28) { o.bubble = new Sprite('assets/misc/shard.png', 6, 6, 1, { z: 9, parent: world }); } } }
  if (e.spike !== undefined && e.spike > 0) { e.spike -= dt; if (e.spike <= 0) { for (const s of [-0.3, 0.3]) { const [vx, vy] = aimAtPlatform(e, 65, s); shoot(e.x, e.y + 5, 'spike', vx, vy); } } }
  e.x = clamp(tx, WALL + 7, LW - WALL - 7); e.y = ty;
  drawEnemy(e, dt);
}
function boomSmall(e) { e.dead = true; killSprites(e); emit(e.x, e.y, '#ff7a2a', 14, 60, 2); sfx.play('boom'); G.shake = 0.2; }
function drawEnemy(e, dt) {
  const bob = (e.def.mimic && !e.awake) || e.def.clam ? 0 : Math.sin(e.t * 4) > 0.6 ? 1 : 0;
  e.sp.setFrame(e.def.mimic ? (e.awake ? 1 : 0) : e.def.clam ? (e.open ? 1 : 0) : e.boss ? Math.floor(e.t * 2.5) % 2 : [0, 1, 0, 2, 0, 3][Math.floor(e.t * 6 + e.seed) % 6]);
  const sq = Math.max(0, e.sq || 0) / 0.14; const pf = e.puffT > 0 ? 1.2 : 1; e.sp.sx = (1 + sq * 0.25) * pf * (e.scale || 1); e.sp.sy = (1 - sq * 0.2) * pf * (e.scale || 1); e.sq = (e.sq || 0) - dt;
  e.sp.flash = e.fl > 0.3 ? 0.85 : 0; e.sp.flashColor('#ffffff');
  if (e.telegraph && Math.floor(G.t * 10) % 2) { e.sp.flash = 0.6; e.sp.flashColor('#ff5a6e'); }
  e.sp.opacity = e.ghost ? 0.35 : e.dodge ? 0.55 + 0.35 * Math.sin(e.t * 5) : 1;
  e.sp.tint(e.slow > 0 ? '#bfe8ff' : e.poison > 0 ? '#d8ffc8' : e.tintC || '#ffffff');
  if (e.vsh > 0 && Math.random() < 0.08) emit(e.x + rnd(-6, 6), e.y + rnd(-6, 6), '#c9d4ff', 1, 6, 1, 0.3, { g: 0 });
  if (e.var === 'golden' && Math.random() < 0.1) emit(e.x + rnd(-6, 6), e.y + rnd(-6, 6), '#ffd45c', 1, 6, 1, 0.3, { g: 0 });
  const kick = save.calm ? 0 : sq * sq;
  e.sp.at(e.x + (e.kickX || 0) * kick, e.y - bob + (e.kickY || 0) * kick);
  if (e.crown) e.crown.at(e.x, e.y - 11 - bob);
  if (e.bubble) { e.bubble.at(e.x + 6, e.y - 6); }
  // Lebensleiste
  if (!e.boss && (e.hp < e.max || e.elite)) {
    if (!e.hb) e.hb = [rect(0, 0, 14, 3, '#2b1d3a', 12, 1, world), rect(0, 0, 12, 1, e.elite ? '#ffd45c' : '#ff5a6e', 13, 1, world)];
    const yy = e.y + 9;
    placeRect(e.hb[0], e.x - 7, yy, 14, 3); placeRect(e.hb[1], e.x - 6, yy + 1, 12 * Math.max(0, e.hp / e.max), 1);
  }
}

function updateBoss(e, dt) {
  const Rm = G.room, plat = Rm.plat;
  const ph2 = e.hp < e.max * 0.5, ph3 = e.hp < e.max * 0.25;
  const spd = (ph2 ? 0.9 : 0.6) * (e.k === 'grosswackler_wumbo' ? 1.3 : 1);
  e.move += dt * spd;
  if (e.k !== 'madam_miesmohn' || !e.tp) { e.x = (e.bx ?? 90) + Math.sin(e.move) * (e.k === 'grosswackler_wumbo' ? 58 : 50); e.y = 72 + Math.sin(e.move * 2.3) * 4; }
  if (e.shellT > 0) { e.shellT -= dt; e.def.clam = true; e.open = false; if (Math.random() < dt * 10) emit(e.x + rnd(-14, 14), e.y + rnd(-14, 14), '#76658f', 1, 20); } else if (e.k === 'herzog_hartschale') { e.def.clam = false; }
  if (e.windT > 0) { e.windT -= dt; const b = mainBall(); if (b && !b.caught) b.vx += e.windDir * 160 * dt; if (Math.random() < dt * 40) emit(e.windDir > 0 ? WALL + 2 : LW - WALL - 2, rnd(TOP, PLAT_Y), '#e8fbff', 1, 120, 1, 0.5, { angle: e.windDir > 0 ? 0 : Math.PI, spread: 0.1, g: 0, up: 0 }); }
  e.atk -= dt * (e.slow > 0 ? 0.5 : 1);
  if (e.atk < 0.7 && !e.telegraph) e.telegraph = 1;
  if (e.atk <= 0 && Rm.state !== 'clear') {
    e.telegraph = 0; e.atk = ph3 ? 2.1 : ph2 ? 2.5 : 3.1;
    const L = (ms, f) => setTimeout(() => { if (G.room === Rm && !e.dead && Rm.state !== 'clear') f(); }, ms);
    // Warnung am Boden: rote Punkte dort, wo gleich etwas einschlägt
    const warn = (x, w, ms) => { for (let t = 0; t < ms; t += 70) L(t, () => { for (let k = -w / 2; k <= w / 2; k += 4) emit(x + k, PLAT_Y - 1, '#ff2a3a', 1, 3, 1, 0.1, { g: 0 }); }); };
    const drop = (x, kind, ms, vy = 95) => { warn(x, 10, ms); L(ms, () => shoot(x, TOP + 4, kind, 0, vy)); };
    const lob = (tx, kind = 'seed', T = 1.6) => { const s2 = shoot(e.x, e.y + 14, kind, 0, 0); const g = 70; s2.vx = (tx - e.x) / T; s2.vy = (PLAT_Y - e.y - 14 - 0.5 * g * T * T) / T; s2.g = g; };
    const aimed = (n, gap, sp, kind = 'seed') => { for (let i = 0; i < n; i++) L(i * gap, () => { const [vx, vy] = aimAtPlatform(e, sp, rnd(-0.05, 0.05)); shoot(e.x, e.y + 14, kind, vx, vy); sfx.play('launch'); }); };
    // Vorhang: eine Reihe von oben mit einer breiten Lücke, die vorher grün markiert wird
    const curtain = (kind, gw = 46, vy = 62) => { const gx = clamp(rnd(30, 150), WALL + gw / 2, LW - WALL - gw / 2); for (let t = 0; t < 700; t += 70) L(t, () => { for (let k = -gw / 2 + 4; k <= gw / 2 - 4; k += 6) emit(gx + k, PLAT_Y - 1, '#8fd16a', 1, 3, 1, 0.1, { g: 0 }); }); L(700, () => { for (let x = WALL + 6; x < LW - WALL; x += 15) if (Math.abs(x - gx) > gw / 2) shoot(x, TOP + 4, kind, 0, vy); sfx.play('launch'); }); };
    const bank = (n, sp = 70, kind = 'seed') => { for (let i = 0; i < n; i++) L(i * 260, () => { const d = i % 2 ? 1 : -1; const s2 = shoot(e.x, e.y + 12, kind, d * sp * 0.8, sp * 0.55); s2.bounce = 2; }); };
    const spinner = (n, arms, sp, kind = 'spiral') => { for (let i = 0; i < n; i++) L(i * 140, () => { for (let a2 = 0; a2 < arms; a2++) { const a = i * 0.38 + a2 * Math.PI * 2 / arms; const vy = Math.sin(a) * sp; if (vy > 8) shoot(e.x, e.y, kind, Math.cos(a) * sp, vy); } }); sfx.play('launch'); };
    const summon = (k, n = 2) => { if (Rm.enemies.length < 10) for (let i = 0; i < n; i++) { const dx = (i - (n - 1) / 2) * 40; const s2 = addEnemy(k, e.x + dx, e.y + 24); s2.hx = clamp(e.x + dx, 18, 162); s2.hy = e.y + 30; } sfx.play('roar'); };
    const A = [];
    switch (e.k) {
      case 'koenig_knoll': // Rübenregen, Samenbögen, Stampfer, Gefolge
        A.push(() => { const n = ph2 ? 5 : 3; const xs = []; for (let i = 0; i < n; i++) xs.push(i === 0 ? plat.x : rnd(24, 156)); xs.forEach((x, i) => drop(x, 'rock', 700 + i * 260)); G.shake = 0.25; sfx.play('boom'); banner('RÜBENREGEN', 0.5); });
        A.push(() => { lob(plat.x + rnd(-6, 6)); L(500, () => lob(clamp(plat.x + pick([-34, 34]), 20, 160))); if (ph2) L(1000, () => lob(plat.x)); });
        A.push(() => { e.bx = rnd(50, 130); G.shake = 0.3; sfx.play('boom'); bank(ph2 ? 3 : 2, 72); });
        A.push(() => summon(ph2 ? pick(['ruebi', 'huepfer', 'knuffel']) : 'huepfer'));
        break;
      case 'baron_blubber': // Blasenteppich, Tintenwelle mit Lücke, Tentakelsalve, Gefolge
        A.push(() => { for (let i = 0; i < (ph2 ? 6 : 4); i++) { const s2 = shoot(rnd(30, 150), e.y + 12, 'bubble', rnd(-12, 12), 24 + rnd(0, 10)); s2.wob = rnd(0, 6); } sfx.play('pop'); });
        A.push(() => { curtain('seed', ph2 ? 42 : 52, 58); banner('WELLE', 0.5); });
        A.push(() => aimed(ph2 ? 3 : 2, 380, 72, 'ink'));
        A.push(() => summon(pick(['schwebsi', 'blubbser', 'quallo'])));
        break;
      case 'herzog_hartschale': // Panzer + Splitterkranz nach unten, Kristallsäulen, Abpraller, Gefolge
        A.push(() => { e.shellT = 2.4; const n = ph2 ? 7 : 5; for (let i = 0; i < n; i++) { const a = Math.PI * (0.15 + 0.7 * i / (n - 1)); shoot(e.x, e.y, 'shard', Math.cos(a) * 52, Math.sin(a) * 52); } sfx.play('armor'); });
        A.push(() => { const k = ph2 ? 4 : 3; const xs = []; for (let i = 0; i < k; i++) xs.push(WALL + 14 + (i + Math.random() * 0.6) * (LW - 2 * WALL - 28) / k); xs.forEach((x, i) => { drop(x, 'shard', 650 + i * 120, 110); L(650 + i * 120 + 160, () => shoot(x, TOP + 4, 'shard', 0, 110)); }); banner('KRISTALLSÄULEN', 0.5); });
        A.push(() => bank(ph2 ? 4 : 2, 78, 'shard'));
        A.push(() => summon(pick(['steinbeisser', 'keksquell', 'knallknolle'])));
        break;
      case 'grosswackler_wumbo': // Sturmböe, Blitzeinschläge, Wolkenbruch, Gefolge
        A.push(() => { e.windT = 2.2; e.windDir = Math.random() < 0.5 ? -1 : 1; banner('STURMBÖE!', 0.6); sfx.play('roar'); });
        A.push(() => { for (let i = 0; i < (ph2 ? 3 : 2); i++) { const x = i === 0 ? plat.x : rnd(20, 160); L(i * 450, () => { warn(x, 14, 650); for (let y = TOP; y < PLAT_Y; y += 6) emit(x + Math.sin(y) * 2, y, '#fff27a', 1, 4, 1, 0.5, { g: 0 }); }); L(i * 450 + 650, () => { for (let y = TOP; y < PLAT_Y; y += 3) emit(x + rnd(-2, 2), y, '#fffcf0', 1, 10, 2, 0.25, { g: 0 }); sfx.play('zap'); G.shake = 0.2; if (Math.abs(Rm.plat.x - x) < Rm.plat.w / 2 + 3) hurt(1, 'blitz'); }); } });
        A.push(() => { for (let i = 0; i < (ph2 ? 10 : 7); i++) L(i * 180, () => { const s2 = shoot(rnd(20, 160), e.y + 8, 'seed', 0, 46); s2.wave = 18; s2.wf = 4; }); });
        A.push(() => summon(pick(['windnase', 'wolkling', 'regentropf'])));
        break;
      case 'madam_miesmohn': // Wirbelsterne, Sprungfeder-Teleport mit Jonglierbällen, Ballonbomben, Gefolge
        A.push(() => spinner(ph2 ? 9 : 6, 2, 52));
        A.push(() => { emit(e.x, e.y, '#ff86c8', 16, 60, 2); e.bx = rnd(50, 130); e.move = 0; L(250, () => { lob(plat.x - 26, 'seed', 1.5); lob(plat.x + 26, 'seed', 1.8); if (ph2) lob(plat.x, 'seed', 2.1); }); });
        A.push(() => { for (let i = 0; i < (ph2 ? 3 : 2); i++) L(i * 300, () => { const s2 = shoot(rnd(40, 140), e.y + 10, 'bubble', 0, 30); s2.wob = rnd(0, 6); s2.pop = 1.1 + Math.random() * 0.4; }); banner('BALLONBOMBEN', 0.5); });
        A.push(() => summon(pick(['clowni', 'popcorn', 'bluetenblob'])));
        break;
      case 'kaiserin_kuller': // Sternenvorhang, Königssalve, Murmelorbit, Spiegelschüsse, Gefolge
        A.push(() => { curtain('shard', ph3 ? 40 : 48, 66); });
        A.push(() => { aimed(3, 220, 76); if (ph2) L(1100, () => aimed(3, 220, 80)); });
        A.push(() => spinner(ph3 ? 10 : 7, 3, 50, 'seed'));
        A.push(() => bank(ph2 ? 4 : 3, 80, 'shard'));
        A.push(() => summon(pick(['kronenwaechter', 'ritterknolle', 'sternling']), ph2 ? 3 : 2));
        break;
    }
    // nie zweimal dasselbe Muster hintereinander
    let m = Math.floor(Math.random() * A.length); if (m === e.lastM) m = (m + 1) % A.length; e.lastM = m; A[m]();
  }
  drawEnemy(e, dt);
  e.sp.flash = e.fl > 0.3 ? 0.7 : e.telegraph && Math.floor(G.t * 10) % 2 ? 0.5 : 0;
  if (e.shellT > 0) e.sp.tint('#b8b0d0');
}
function shotHitsPlatform(s) {
  const Rm = G.room, plat = Rm.plat;
  if (pet('kroete') && !(Rm.kroeteT > Rm.t)) { Rm.kroeteT = Rm.t + 6; sfx.play('armor'); ring(s.x, PLAT_Y - 3, '#8a6a3a'); return; }
  if (rel('zauberspiegel') && Rm.mirrorN < 3) { Rm.mirrorN++; shoot(s.x, PLAT_Y - 6, 'pellet', -s.vx * 0.3, -180, false, 2); ring(s.x, PLAT_Y - 4, '#bfefff'); sfx.play('armor'); return; }
  if (PL().shield) { sfx.play('armor'); ring(s.x, PLAT_Y - 3, '#7fd6ef'); return; }
  if (lvl('dornen') && (lvl('dornen') >= 2 || Math.random() < 0.6)) {
    const tg = nearestEnemy(s.x, PLAT_Y); const r2 = shoot(s.x, PLAT_Y - 6, s.kind === 'ice' || s.kind === 'slime' || s.kind === 'zap' || s.kind === 'ink' || s.kind === 'rock' ? s.kind : 'seed', -s.vx * 0.4, -170, false, 2 * lvl('dornen'), tg);
    r2.sp.tint('#c9ffb0'); ring(s.x, PLAT_Y - 4, '#c9ffb0'); sfx.play('armor'); fx('dornen'); return;
  }
  emit(s.x, PLAT_Y, s.kind === 'slime' ? '#9be070' : s.kind === 'ice' ? '#bfefff' : '#a06a3c', 8, 40);
  if (s.kind === 'slime') { plat.slow = 2.5; sfx.play('stun'); return; }
  if (s.kind === 'ice') { plat.stun = 1.1; sfx.play('stun'); return; }
  if (s.kind === 'zap') { plat.stun = 0.7; sfx.play('zap'); emit(s.x, PLAT_Y, '#fff27a', 10, 50); return; }
  if (s.kind === 'ink') { Rm.ink = 2.6; sfx.play('stun'); return; }
  if (lvl('panzer')) { plat.blocks++; const blk = lvl('panzer') === 1 ? plat.blocks % 2 === 0 : plat.blocks % 3 !== 0; if (blk) { fx('panzer'); sfx.play('armor'); emit(s.x, PLAT_Y, '#c9cbd6', 8, 40); return; } }
  hurt(1, 'shot:' + s.kind);
}

// ---------------------------------------------------------------- Zielen & Skills
function launch(b, a) {
  const Rm = G.room; const S = speedOf(b);
  b.caught = false; b.vx = Math.cos(a) * S; b.vy = Math.sin(a) * S; b.y = PLAT_Y - b.r - 2;
  b.parried = false; Rm.state = 'fly'; Rm.flightHits = 0; Rm.skillUses = 0; G.hint = '';
  spendDrive(b);
  sfx.play('launch'); emit(b.x, b.y + 4, '#fffcf0', 6, 30);
  if (lvl('zwilling') && Rm.balls.length < 8 && fx('zwilling')) spawnBall(false, b.x, b.y, Math.cos(a + 0.25) * S, Math.sin(a + 0.25) * S);
  if (Rm.firstShot) {
    Rm.firstShot = false;
    if (G.run.rooms === 0 && !Rm.ev) {
      G.hint = 'Wischen bewegt die Plattform';
      Rm.hintUntil = Rm.t + 1.75;
    }
  }
}
// Rückruf: Tippen genau dann, wenn die Murmel auf dem Rückweg die gestrichelte Linie kreuzt
function parryWin(b) { return 6 + speedOf(b) * 0.055; }
function tutTick(mb, room, dt) {
  const t = room.tut || (room.tut = { hint: 0 });
  // Signal only the actual scoring window. Slow down the first approaches.
  if (mb && !mb.caught && mb.vy > 0 && !mb.parried) {
    if (Math.abs(mb.y - DANGER) < parryWin(mb) + 8) G.slow = Math.max(G.slow || 0, 0.1);
    if (Math.abs(mb.y - DANGER) <= parryWin(mb)) {
      G.hint = 'JETZT TIPPEN!'; t.hint = 0.12;
    }
  }
  t.hint -= dt;
  if (t.hint <= 0 && G.hint === 'JETZT TIPPEN!') G.hint = '';
  if (!t.shot && room.shots.some(s => s.red)) {
    t.shot = true; G.slow = 0.5; banner('Rot ausweichen!', 1.1);
  }
}
function timing(text, duration = 0.55) {
  $('timing').textContent = text;
  stage.classList.toggle('feedback', !!text);
  G.room.timingT = duration;
}
function startDrive(room) {
  // Existing legendary Overdrive still pierces at x8. MAX adds one free
  // signature skill on the next return, then recharges over three parries.
  room.drive = 4;
  room.freeSkill = true;
  room.recharge = 3;
  banner('OVERDRIVE MAX', 0.8);
}
function spendDrive(b) {
  const room = G.room;
  if (!room.freeSkill || room.drive <= 0 || room.state !== 'fly' || b.caught) return;
  room.freeSkill = false;
  doEffect(b);
}
function addMomentum(room, amount) {
  room.mom = Math.min(12, Math.floor(room.mom) + amount);
  room.momT = 0;
  if (room.mom === 12 && !room.recharge && !room.drive) startDrive(room);
}
function tryParry() {
  const Rm = G.room, b = Rm && mainBall();
  if (!b || Rm.state !== 'fly' || b.caught || b.vy <= 0 || b.parried || Math.abs(b.y - DANGER) > parryWin(b)) return false;
  b.parried = true; b.boost = Math.max(b.boost, 0.4);
  for (let i = 0; i < 2 * lvl('dauerfeuer'); i++) shoot(b.x + (i % 2 ? 4 : -4), b.y - 4, 'pellet', (i % 2 ? 1 : -1) * 30, -190, false, 1);
  if (pet('stern')) { const t = nearestEnemy(b.x, b.y); if (t) { for (let i = 0; i < 6; i++) emit(b.x + (t.x - b.x) * i / 6, b.y + (t.y - b.y) * i / 6, '#ffe48a', 1, 6, 1, 0.2, { g: 0 }); setTimeout(() => G.room && !t.dead && hitEnemy(t, null, 2 + Math.floor((G.room.mom || 0) / 3), 'chain'), 120); } } buzz(12 + Math.min(12, Rm.mom) * 4);
  if (Rm.mom >= 5) G.slow = 0.22 + Math.min(12, Rm.mom) * 0.015;
  Rm.parries++;
  if (!Rm.drive && Rm.recharge) Rm.recharge--;
  addMomentum(Rm, PL().momx2 ? 2 : 1);
  if (!save.tut && !G.auto) {
    save.tut = true;
    if (!Rm.ev) G.hint = '';
    persist();
  }
  G.hitstop = Math.max(G.hitstop, 0.05); G.shake = Math.max(G.shake, 0.05 + 0.02 * Rm.mom);
  sfx.play('perfect', 1 + Rm.mom * 0.06); ring(b.x, b.y, '#ffd45c'); emit(b.x, b.y, '#ffd45c', 10 + Rm.mom * 2, 50 + Rm.mom * 6, 2);
  for (const d of dangerDots) d.material.color.set('#ffd45c');
  Rm.lineFlash = 0.25;
  timing('PERFEKT  x' + Rm.mom);
  return true;
}
function useSkill(tx, ty) {
  const Rm = G.room, b = mainBall(); if (!b || b.caught) return;
  if (Rm.state !== 'fly' || G.dialog || G.paused) return;
  if (G.run.g.trig !== 'tippen') { timing('Skill automatisch'); return; }
  const max = 1 + lvl('akku'); if (Rm.skillUses >= max) { sfx.play('ui'); return; }
  Rm.skillUses++; if (Rm.skillUses === 2) fx('akku'); doEffect(b, tx, ty); if (rel('echo')) setTimeout(() => G.room === Rm && !b.dead && doEffect(b, tx, ty), 180);
}
function autoSkill(trig) { const b = G.room && mainBall(); if (b && !b.caught && G.run.g.trig === trig) { doEffect(b); if (rel('echo')) { const Rm = G.room; setTimeout(() => G.room === Rm && !b.dead && doEffect(b), 180); } } }
function doEffect(b, tx, ty) {
  const Rm = G.room; const g = G.run.g; const S = speedOf(b);
  b.skillAnim = 0.5; sfx.play('skill'); emit(b.x, b.y, ELEMENTS[g.els[0]].color, 12, 60, 2);
  switch (g.eff) {
    case 'schubs': { if (tx === undefined) { const t = nearestEnemy(b.x, b.y); tx = t ? t.x : 90; ty = t ? t.y : 60; } const a = Math.atan2(ty - b.y, tx - b.x); b.vx = Math.cos(a) * S; b.vy = Math.sin(a) * S; b.boost = 0.5; b.charge += 1; break; }
    case 'platsch': for (const d of [-0.6, 0.6]) { const a = Math.atan2(b.vy, b.vx) + d; if (Rm.balls.length < 9) spawnBall(false, b.x, b.y, Math.cos(a) * S, Math.sin(a) * S); } break;
    case 'ramme': b.vx = 0; b.vy = -S; b.ram = 0.9; break;
    case 'feder': b.vy = -Math.abs(b.vy) - 20; b.boost = 1.6; b.charge += 1; break;
    case 'nova': ring(b.x, b.y, ELEMENTS[g.els[0]].color); boom(b.x, b.y, 24, 2 + g.gen * 0.3, null); break;
    case 'strahl': for (let y = b.y; y > TOP; y -= 3) emit(b.x + rnd(-1, 1), y, pick(['#fffcf0', '#ffe48a']), 1, 6, 2, 0.3, { g: 0, up: 0 }); sfx.play('zap');
      for (const e of Rm.enemies) if (!e.dead && e.y < b.y && Math.abs(e.x - b.x) < e.r + 3) hitEnemy(e, null, 2.5 + g.gen * 0.3, 'shot'); break;
    case 'stern': for (let i = 0; i < 3; i++) { const tg = pick(Rm.enemies.filter((e) => !e.dead && !e.ghost)); const a = -Math.PI / 2 + (i - 1) * 0.5; shoot(b.x, b.y, 'star', Math.cos(a) * 140, Math.sin(a) * 140, false, 2, tg); } break;
    case 'kette': { let cur = b; const done = new Set(); for (let i = 0; i < 3; i++) { const t = Rm.enemies.filter((o) => !o.dead && !o.ghost && !done.has(o)).sort((p, q) => dist(p.x, p.y, cur.x, cur.y) - dist(q.x, q.y, cur.x, cur.y))[0]; if (!t) break; for (let s2 = 1; s2 < 6; s2++) emit(cur.x + (t.x - cur.x) * s2 / 6, cur.y + (t.y - cur.y) * s2 / 6, '#ffe14d', 1, 6, 1, 0.2, { g: 0 }); done.add(t); hitEnemy(t, null, 1.5 + g.gen * 0.2, 'chain'); cur = t; } sfx.play('zap'); break; }
  }
}
function aimDir(px, py, b) {
  let a = Math.atan2(py - b.y, px - b.x);
  if (a > 0) a = px < b.x ? -Math.PI + 0.25 : -0.25;
  return clamp(a, -Math.PI + 0.25, -0.25);
}
function aimUpdate() {
  const Rm = G.room; const b = Rm && mainBall();
  const show = Rm && b && b.caught && Rm.state === 'aim' && (Rm.aiming || G.keys.aimMode || G.auto);
  if (!show) { for (const d of aimDots) d.visible = false; for (const d of aimOut) d.visible = false; return; }
  let x = b.x, y = b.y, vx = Math.cos(Rm.aimA), vy = Math.sin(Rm.aimA);
  let i = 0; const step = 5;
  for (let s = 0; s < 140 && i < aimDots.length; s += 1) {
    x += vx; y += vy;
    if (x < WALL + b.r) { x = WALL + b.r; vx = -vx; } if (x > LW - WALL - b.r) { x = LW - WALL - b.r; vx = -vx; }
    if (y < TOP + b.r) break;
    if (s % step === 0 && s > 6) { const o = aimOut[i], d = aimDots[i++]; o.visible = true; placeRect(o, x - 1, y - 1, 4, 4); d.visible = true; placeRect(d, x, y, 2, 2); d.material.opacity = (Math.floor(G.t * 8) + i) % 3 === 0 ? 1 : 0.6; }
    let hitE = false; for (const e of Rm.enemies) if (!e.dead && !e.ghost && dist(x, y, e.x, e.y) < e.r + b.r - 1) { hitE = true; break; }
    if (hitE) break;
  }
  for (; i < aimDots.length; i++) { aimDots[i].visible = false; aimOut[i].visible = false; }
}

// ---------------------------------------------------------------- Eingabe
function toLocal(ev) { const r = renderer.domElement.getBoundingClientRect(); return [(ev.clientX - r.left) / r.width * LW, (ev.clientY - r.top) / r.height * LH]; }
function cancelControl() {
  G.ptr.down = false;
  G.ptr.id = null;
  G.keys = {};
  if (G.room) G.room.aiming = false;
}
function nearLine(b) {
  return b && !b.caught && b.vy > 0 && Math.abs(b.y - DANGER) <= parryWin(b) + 17;
}
function tapAction(b, x, y, guarded = false) {
  if (!b || b.caught || G.room.state !== 'fly') return;
  if (tryParry()) return;
  if (guarded || nearLine(b)) {
    if (!b.parried) timing(b.vy > 0 && b.y < DANGER ? 'Zu früh' : 'Zu spät', 0.35);
    return;
  }
  useSkill(x, y);
}
$('skillBtn').onclick = () => {
  if (G.mode === 'play' && G.room && !G.dialog && !G.paused) { useSkill(); $('skillBtn').blur(); }
};
renderer.domElement.addEventListener('pointerdown', (ev) => {
  sfx.unlock();
  if (G.mode !== 'play' || G.dialog) return;
  const [x, y] = toLocal(ev); const p = G.ptr; const Rm = G.room; const b = Rm && mainBall();
  if (!Rm || G.paused || ev.button > 0) return;
  if (p.down) {
    // A second thumb may parry while the first steers; never steal its drag.
    if (p.zone === 'move' && ev.pointerId !== p.id) tryParry();
    return;
  }
  p.id = ev.pointerId;
  p.guard = nearLine(b);
  p.down = true; p.x = p.sx = x; p.y = p.sy = y; p.t0 = performance.now(); p.moved = 0; p.lastX = x;
  try { renderer.domElement.setPointerCapture(ev.pointerId); } catch (_) {}
  if (b && b.caught && Rm.state === 'aim') {
    p.zone = y > PLAT_Y - 12 ? 'zaim' : 'aim'; Rm.aiming = true;
    if (p.zone === 'aim') Rm.aimA = aimDir(x, y, b); else { p.a0 = Rm.aimA || -Math.PI / 2; }
  } else p.zone = 'move';
});
renderer.domElement.addEventListener('pointermove', (ev) => {
  const p = G.ptr; if (!p.down || ev.pointerId !== p.id || G.mode !== 'play' || G.dialog) return;
  const [x, y] = toLocal(ev); const Rm = G.room; const b = Rm && mainBall();
  p.moved += Math.abs(x - p.x) + Math.abs(y - p.y);
  if (p.zone === 'aim' && b && b.caught) Rm.aimA = aimDir(x, y, b);
  else if (p.zone === 'zaim' && b && b.caught) Rm.aimA = clamp(p.a0 + (x - p.sx) * 0.035, -Math.PI + 0.25, -0.25);
  else if (Rm) Rm.plat.tx += (x - p.lastX) * (PL().fast ? 2.2 : 1.3);
  p.x = x; p.y = y; p.lastX = x;
});
const endPtr = (ev) => {
  const p = G.ptr; if (!p.down || ev.pointerId !== p.id) return; p.down = false; p.id = null;
  if (G.mode !== 'play' || G.dialog || G.paused) return;
  const Rm = G.room; const b = Rm && mainBall();
  if ((p.zone === 'aim' || p.zone === 'zaim') && Rm.aiming && b && b.caught) { Rm.aiming = false; launch(b, Rm.aimA); return; }
  if (Rm) Rm.aiming = false;
  if (performance.now() - p.t0 < 260 && p.moved < 6 && b && !b.caught) { tapAction(b, p.x, p.y, p.guard); }
};
renderer.domElement.addEventListener('pointerup', endPtr);
for (const type of ['pointercancel', 'lostpointercapture']) {
  renderer.domElement.addEventListener(type, ev => {
    if (G.ptr.id === ev.pointerId) cancelControl();
  });
}
addEventListener('blur', cancelControl);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { cancelControl(); if (G.mode === 'play' && !G.dialog && !G.auto) openPause(); }
});
addEventListener('keydown', (ev) => {
  G.keys[ev.key] = true; sfx.unlock();
  if (G.mode !== 'play' || G.dialog) return;
  if ((ev.key === ' ' || ev.key === 'Enter') && ev.target.tagName === 'BUTTON') return;
  const Rm = G.room, b = Rm && mainBall();
  if (ev.key === ' ' || ev.key === 'ArrowUp' || ev.key === 'w') {
    ev.preventDefault();
    if (ev.repeat) return;
    if (b && b.caught && Rm.state === 'aim') { if (!G.keys.aimMode) { G.keys.aimMode = true; Rm.aimA = -Math.PI / 2; } else { G.keys.aimMode = false; launch(b, Rm.aimA); } }
    else tapAction(b);
  }
  if (ev.key === 'e' && !ev.repeat && Rm) useSkill();
  if (ev.key === 'Escape' || ev.key === 'p') openPause();
});
addEventListener('keyup', (ev) => { G.keys[ev.key] = false; });
function keyAim(dt) { const Rm = G.room; if (G.keys.aimMode && Rm) { const k = (G.keys.ArrowRight || G.keys.d ? 1 : 0) - (G.keys.ArrowLeft || G.keys.a ? 1 : 0); Rm.aimA = clamp(Rm.aimA + k * 1.6 * dt, -Math.PI + 0.25, -0.25); } }

// ---------------------------------------------------------------- Autopilot (Tests)
function botControl(dt) {
  const Rm = G.room, b = mainBall(); if (!b) return;
  // Geschossen ausweichen
  let danger = null; for (const s of Rm.shots) if (s.enemy && s.vy > 0 && s.y > 200 && s.kind !== 'rock') { const tt = (PLAT_Y - s.y) / s.vy; const xx = s.x + s.vx * tt; if (Math.abs(xx - Rm.plat.x) < Rm.plat.w / 2 + 4) danger = xx; }
  if (b.caught) {
    Rm.botT = (Rm.botT || 0) + dt;
    if (danger !== null) Rm.plat.tx = danger < 90 ? danger + 40 : danger - 40;
    if (Rm.botT > 0.35 && Rm.state === 'aim') { Rm.botT = 0; const t = pick(Rm.enemies.filter((e) => !e.ghost)) || { x: 90, y: 50 }; Rm.aimA = aimDir(t.x + rnd(-4, 4), t.y, b); launch(b, Rm.aimA); }
    return;
  }
  // Landepunkt und Landezeit schätzen
  let x = b.x, y = b.y, vx = b.vx, vy = b.vy, T = 0; const S = speedOf(b);
  for (let i = 0; i < 600 && !(vy > 0 && y >= PLAT_Y - b.r - 1); i++) { const h = 1 / 120; T += h; vy += GRAV * h; const v = Math.hypot(vx, vy); vx = vx / v * S; vy = vy / v * S; x += vx * h; y += vy * h; if (x < WALL + b.r) { x = WALL + b.r; vx = -vx; } if (x > LW - WALL - b.r) { x = LW - WALL - b.r; vx = -vx; } if (y < TOP + b.r) vy = Math.abs(vy); }
  // Bedrohungen, die vor der Murmel ankommen
  const half = Rm.plat.w / 2 + 5; let threat = null;
  for (const s of Rm.shots) { if (!s.enemy || s.vy <= 0 || s.kind === 'rock' && s.y < 40) continue; const ts = (PLAT_Y - s.y) / Math.max(20, s.vy); if (ts > 1.6) continue; const xs = s.x + s.vx * ts; if (ts < T - 0.15 && Math.abs(xs - Rm.plat.x) < half) threat = xs; }
  for (const e of Rm.enemies) if ((e.state === 'dive' || e.state === 'swoop' || e.state === 'warn') && Math.abs(e.x - Rm.plat.x) < half + 6) threat = e.x;
  if (threat !== null) { const l = threat - half - 4, r = threat + half + 4; Rm.plat.tx = (l > WALL + half && (Math.abs(l - x) < Math.abs(r - x) || r > LW - WALL - half)) ? l : r; }
  else { Rm.botOff = Rm.botOff ?? rnd(-10, 10); if (b.vy < 0) Rm.botOff = rnd(-12, 12); Rm.plat.tx = x + Rm.botOff; }
  if (b.vy > 0 && Math.abs(b.y - DANGER) < 4 && Math.random() < 0.5) tryParry(); else if (Math.random() < dt * 0.5) useSkill();
}

// ---------------------------------------------------------------- Belohnungen & Dialoge
function rollPU(n, min = 'common') {
  const kl = lvl('klee') + ws('glueck');
  const W = { common: 60, rare: 28 + kl * 10, epic: 10 + kl * 6, legendary: 3 + kl * 2, curse: 6 };
  const order = ['common', 'rare', 'epic', 'legendary'];
  const out = [];
  for (let i = 0; i < 40 && out.length < n; i++) {
    let cands = Object.keys(POWERUPS).filter((k) => lvl(k) < POWERUPS[k].max && !out.includes(k) && (POWERUPS[k].u || 1) <= unlockLv());
    if (min !== 'common') cands = cands.filter((k) => POWERUPS[k].r !== 'curse' && order.indexOf(POWERUPS[k].r) >= order.indexOf(min));
    if (!cands.length) break;
    const tot = cands.reduce((s, k) => s + W[POWERUPS[k].r], 0); let r = Math.random() * tot;
    for (const k of cands) { r -= W[POWERUPS[k].r]; if (r <= 0) { out.push(k); break; } }
  }
  return out;
}
// ===== Karten-UI-Bausteine
const UIC = (n) => `<img class="px" src="assets/ui/${n}.png">`;
const MIC = (n) => `<img class="px" src="assets/misc/${n}.png">`;
const chip = (icon, label, col = '#c9cbd6') => `<span class="chip" style="--cc:${col}">${icon}${label}</span>`;
const bdg = (icon, label, gold) => `<span class="bdg${gold ? ' gold' : ''}">${icon}${label}</span>`;
const segBar = (v, max, col, n = 10) => `<span class="bar" style="--bc:${col}">${Array.from({ length: n }, (_, i) => `<i class="${i < Math.round((v / max) * n) ? 'on' : ''}"></i>`).join('')}</span>`;
const lvPips = (L, max, isNew) => `<span class="lvp">${Array.from({ length: max }, (_, i) => `<i class="${i < L ? 'on' : i === L && isNew ? 'new' : ''}"></i>`).join('')}</span>`;
const rarBdg = (g) => { const R = RAR[rarOf(g)]; return `<span class="bdg rb" style="--rc:${R.color}">${R.name.toUpperCase()}</span>`; };
function gPortrait(g, sil = false) { return gCanvas(g, 16, 0, sil).toDataURL(); }
function marbleCard(g, o = {}) {
  const st = gStats(g), ec = ELEMENTS[g.els[0]].color;
  if (o.hidden) return `<div class="mc2" style="--mc:#8b8b9a;--ec:#6a5a80"><div class="mc2-top"><div class="mc2-por"><img src="${gPortrait(g, true)}"></div><div><div class="mc2-name">???</div><div class="badges">${o.hint || ''}</div></div></div>${o.chips ? `<div class="chips">${o.chips}</div>` : ''}</div>`;
  const els = g.els.map((e) => chip(UIC('el_' + e), ELEMENTS[e].name, ELEMENTS[e].color)).join('') + (g.els.length > 1 ? chip(UIC('st_mut'), elementName(g.els), '#ffd45c') : '');
  return `<div class="mc2" style="--mc:${g.col};--ec:${ec}">
    <div class="mc2-top"><div class="mc2-por"><img src="${gPortrait(g)}"></div>
      <div><div class="mc2-name">${g.name}</div><div class="mc2-stars">${starStr(g)}</div>
      <div class="badges">${rarBdg(g)}${g.gen ? bdg(UIC('st_gen'), 'GEN ' + g.gen) : ''}${g.q !== undefined ? bdg(UIC('st_level'), 'WURF ' + g.q + '%') : ''}${g.mut ? bdg(UIC('st_mut'), MUTATIONS[g.mut].name.toUpperCase(), true) : ''}${o.badge || ''}</div></div></div>
    <div class="chips">${els}</div>
    <div class="skillbox"><span class="ib">${UIC('tr_' + g.trig)}</span><span class="arr">›</span><span class="ib">${UIC('ef_' + g.eff)}</span><span class="sk"><b>${EFFECTS[g.eff].name}</b><small>${TRIGGERS[g.trig].text}: ${EFFECTS[g.eff].text}</small></span></div>
    <div class="srows">
      <div class="srow">${MIC('heart')}<span class="lab">Herzen</span><span class="hearts">${MIC('heart').repeat(Math.min(10, st.hearts))}</span></div>
      <div class="srow">${UIC('st_dmg')}<span class="lab">Schaden</span>${segBar(st.dmg, 3, '#ff5a6e')}<span class="val">${st.dmg}</span></div>
      <div class="srow">${UIC('st_tempo')}<span class="lab">Tempo</span>${segBar(st.speed - 0.6, 0.7, '#6fd0f0')}<span class="val">${Math.round(st.speed * 100)}%</span></div>
    </div>${g.mut ? `<div class="chips">${chip(UIC('st_mut'), MUTATIONS[g.mut].text, '#ffd45c')}</div>` : ''}${o.extra || ''}</div>`;
}
function uCard(o) {
  return `<div class="pc2" style="--rc:${o.color}"><div class="pc2-ic"><img class="px" src="${o.icon}"></div><div class="pc2-b"><div class="pc2-t"><span class="pc2-n">${o.title}</span>${o.tag ? `<span class="rtag">${o.tag}</span>` : ''}</div>${o.pips || ''}${o.text ? `<div class="pc2-x">${o.text}</div>` : ''}${o.after || ''}</div>${o.price !== undefined ? `<div class="pc2-p">${o.price}</div>` : ''}</div>`;
}
function tiles(list) { return `<div class="tiles3">${list.map((t) => `<div class="st3${t.wide ? ' wide' : ''}">${t.ic}<b>${t.v}</b><span>${t.l}</span></div>`).join('')}</div>`; }
function puCard(k, extra = {}) {
  const p = POWERUPS[k], L = lvl(k), rr = RARITY[p.r];
  const sy = synergiesFor(k).map((x) => `<span class="syn">${MIC('../icons/' + (x.a === k ? x.b : x.a))}SYNERGIE: ${x.name.toUpperCase()}</span>`).join('');
  const price = extra.price === undefined ? undefined : typeof extra.price === 'number' ? `${extra.price}${MIC('coin')}` : extra.price;
  return { ...extra, color: rr.color, html: uCard({ icon: `assets/icons/${k}.png`, color: rr.color, title: p.name, tag: L ? 'STUFE ' + (L + 1) : rr.name.toUpperCase(), pips: lvPips(L, p.max, true), text: p.text[0], after: sy, price }) };
}
function applyPU(k) {
  const R = G.run; const newSyn = synergiesFor(k); R.pu[k] = (R.pu[k] || 0) + 1;
  if (k !== 'verdoppler' && lvl('verdoppler') && R.pu[k] < POWERUPS[k].max && Math.random() < 0.25) { R.pu[k]++; setTimeout(() => banner('DOPPELT!', 0.8), 400); } if (!R.order.includes(k)) R.order.push(k);
  if (newSyn.length) setTimeout(() => banner('SYNERGIE: ' + newSyn[0].name.toUpperCase(), 1.4), 50);
  if (k === 'herz') { R.maxHearts++; R.hearts = R.maxHearts; }
  if (k === 'glaskanone') { R.maxHearts = Math.max(1, R.maxHearts - 2); R.hearts = Math.min(R.hearts, R.maxHearts); }
  if (k === 'blutpreis') { R.coins += 120; R.maxHearts = Math.max(1, R.maxHearts - 1); R.hearts = Math.min(R.hearts, R.maxHearts); }
  sfx.play('pickup'); updateHud();
}
function puChoice(head, sub, min, then) {
  const ks = rollPU(Math.max(1, 3 + lvl('wuerfel') + (rel('klee') ? 1 : 0) - (rel('seelenkristall') ? 1 : 0)), min);
  if (!ks.length) { R_coins(25); return then(); }
  const btns = [{ label: 'Überspringen (+10)', cls: 'gray', fn: () => { R_coins(10); closeDialog(); then(); } }];
  if (G.run.rerolls > 0) btns.unshift({ label: `Neu würfeln (${G.run.rerolls})`, cls: 'alt', fn: () => { G.run.rerolls--; closeDialog(); puChoice(head, sub, min, then); } });
  openDialog({ head, sub, cards: ks.map((k) => puCard(k, { fn: () => { applyPU(k); closeDialog(); then(); } })), buttons: btns });
}
function R_coins(n) { G.run.coins += n; updateHud(); }

function roomDone() {
  const Rm = G.room, R = G.run; if (Rm.done) return; Rm.done = true; const RmEv = Rm;
  R.rooms++;
  const t = Rm.type;
  if (lvl('lebensfrucht')) { heal(lvl('lebensfrucht')); fx('lebensfrucht'); }
  if (R.g.mut === 'schimmernd') R.glanz++;
  if (RmEv.ev === 'kernjagd') R.cores++;
  if (lvl('hamster')) R.coins += 4 * lvl('hamster');
  if (rel('seelenkristall')) R.glanz += 2;
  if (lvl('zinsen')) { fx('zinsen'); const z = Math.min(30 * lvl('zinsen'), Math.floor(R.coins * 0.1 * lvl('zinsen'))); R.coins += z; }
  clearRoom(); setMode('map'); mapCv.style.display = 'block';
  if (t === 'boss') { R.glanz += 5; return relicChoice('Boss besiegt!', finishNode); }
  if (t === 'elite' && Math.random() < 0.25) { R.glanz += 1; return relicChoice('Elite besiegt!', finishNode); }
  if (t === 'elite') { R.glanz += 1; puChoice('Elite besiegt!', '+1 Glanz · Wähle ein seltenes Power-up', 'rare', finishNode); }
  else if (t === 'sonder') puChoice('Event geschafft!', 'Wähle ein besonderes Power-up', RmEv.ev === 'muenzregen' ? 'common' : RmEv.ev === 'ansturm' ? 'epic' : 'rare', finishNode);
  else puChoice('Raum geschafft!', 'Wähle 1 von 3 Power-ups', 'common', finishNode);
}
const PRICE = { common: 30, rare: 50, epic: 80, legendary: 110, curse: 15 };
const priceAdd = () => G.run.floor * 3 + CH() * 12;
const relPrice = (p) => Math.round(p * (rel('gier') ? 1.3 : 1));
function openShop() {
  const R = G.run; const ks = rollPU(4); const sold = new Set(); let healBought = 0;
  const pk = unlockLv() >= 2 ? pick(Object.keys(PETS).filter((k) => PETS[k].u <= unlockLv() && !(R.pets || []).includes(k))) : null; const PETPR = relPrice(55 + CH() * 10);
  const render = () => openDialog({ head: 'Laden', tiles: [{ ic: MIC('coin'), v: R.coins, l: 'Münzen' }, { ic: MIC('heart'), v: `${R.hearts}/${R.maxHearts}`, l: 'Herzen' }, { ic: UIC('st_pu'), v: R.order.length, l: 'Power-ups' }], cards: [
    ...ks.map((k) => { const pr = relPrice((PRICE[POWERUPS[k].r] + priceAdd()) * (1 - 0.1 * ws('rabatt'))); return puCard(k, { price: sold.has(k) ? 'Verkauft' : pr, dis: sold.has(k) || R.coins < pr, fn: () => { R.coins -= pr; sold.add(k); applyPU(k); render(); } }); }),
    ...(pk ? [petCard(pk, { price: sold.has('pet') ? 'Verkauft' : `${PETPR}${MIC('coin')}`, dis: sold.has('pet') || R.coins < PETPR, fn: () => { R.coins -= PETPR; sold.add('pet'); givePet(pk); render(); } })] : []),
    { html: uCard({ icon: 'assets/misc/heart.png', color: '#ff5a6e', title: 'Herz auffüllen', tag: 'HEILUNG', text: `+1 Herz (${R.hearts}/${R.maxHearts})`, price: `20${MIC('coin')}` }), dis: R.coins < 20 || R.hearts >= R.maxHearts || healBought >= 3, fn: () => { R.coins -= 20; healBought++; heal(1); render(); } },
  ], buttons: [{ label: 'Weiter', fn: () => { closeDialog(); finishNode(); } }] });
  render();
}
function openRest() {
  const R = G.run; const up = R.order.filter((k) => lvl(k) < POWERUPS[k].max && POWERUPS[k].r !== 'curse');
  openDialog({ head: 'Rastplatz', text: `<div class="biome"><img class="px" src="assets/map/rast.png" style="width:calc(var(--u)*32);height:calc(var(--u)*32)"><div class="small">Ein warmes Feuer knistert.</div></div>`, cards: [
    { html: uCard({ icon: 'assets/map/rast.png', color: '#ff9a4a', title: 'Ausruhen', tag: 'HEILUNG', text: `+3 Herzen · jetzt ${R.hearts}/${R.maxHearts}`, after: `<span class="hearts">${MIC('heart').repeat(3)}</span>` }), fn: () => { heal(3); closeDialog(); finishNode(); } },
    { html: uCard({ icon: 'assets/ui/i_werk.png', color: '#ffd45c', title: 'Schmieden', tag: 'VERBESSERN', text: up.length ? 'Ein Power-up um 1 Stufe verbessern.' : 'Du hast nichts zum Verbessern.' }), dis: !up.length, fn: () => {
      openDialog({ head: 'Schmieden', sub: 'Was soll stärker werden?', cards: shuffle(up).slice(0, 3).map((k) => puCard(k, { fn: () => { applyPU(k); closeDialog(); finishNode(); } })), buttons: [] });
    } },
  ], buttons: [] });
}
function openEvent() {
  const R = G.run, ev = pick(EVENTS);
  const done = (msg) => { openDialog({ head: ev.title, text: `<div class="biome"><img class="px" src="assets/map/ereignis.png" style="width:calc(var(--u)*24);height:calc(var(--u)*24)"><div class="u">${msg}</div></div>`, buttons: [{ label: 'Weiter', fn: () => { closeDialog(); finishNode(); } }] }); };
  const act = {
    none: () => done('Du gehst weiter.'),
    hurt_pick: () => { R.hearts = Math.max(1, R.hearts - 1); updateHud(); puChoice('Tausch', 'Der Pilz kichert.', 'rare', finishNode); },
    well: () => { R.coins += 35; if (Math.random() < 0.4) { R.hearts = Math.max(1, R.hearts - 1); done('+35 Münzen … aber etwas hat dich gebissen! (−1 Herz)'); } else done('+35 Münzen!'); updateHud(); },
    wish: () => { if (R.coins >= 10) { R.coins -= 10; heal(1); done('Plätscher. Du fühlst dich besser. (+1 Herz)'); } else done('Du hast keine Münze …'); },
    bag: () => { const r = Math.random(); if (r < 0.5) { R.coins += 40; updateHud(); done('+40 Münzen!'); } else if (r < 0.8) puChoice('Fundstück', 'Im Rucksack liegt etwas Nützliches.', 'common', finishNode); else done('Leer … nur Krümel.'); },
    heal_full: () => { R.hearts = R.maxHearts; updateHud(); sfx.play('pickup'); done('Volle Heilung!'); },
    sacrifice: () => { R.hearts = Math.max(1, R.hearts - 2); updateHud(); puChoice('Opfergabe', 'Der Schrein leuchtet.', 'epic', finishNode); },
  };
  const EVI = { none: 'ui/i_back', hurt_pick: 'icons/herz', well: 'misc/coin', wish: 'misc/heart', bag: 'ui/st_pu', heal_full: 'icons/lebensfrucht', sacrifice: 'icons/blutpreis' };
  openDialog({ head: ev.title, text: `<div class="biome"><img class="px" src="assets/map/ereignis.png" style="width:calc(var(--u)*32);height:calc(var(--u)*32)"><div class="small">${ev.text}</div></div>`, cards: ev.choices.map((c) => ({ html: uCard({ icon: `assets/${EVI[c.act]}.png`, color: '#6fd0f0', title: c.label.split(' (')[0], text: c.label.includes('(') ? c.label.slice(c.label.indexOf('(') + 1, -1) : '' }), fn: () => act[c.act]() })), buttons: [] });
}

function openDialog(o) {
  cancelControl(); G.dialog = o; const el = $('msg');
  $('msgHead').textContent = o.head || ''; $('overlayText').innerHTML = (o.sub ? `<div class="small" style="opacity:.85">${o.sub}</div>` : '') + (o.text || '') + (o.tiles ? tiles(o.tiles) : '');
  $('msgStats').innerHTML = o.stats || '';
  if (o.mount) o.mount($('overlayText'));
  const cards = $('msgCards'); cards.innerHTML = '';
  for (const c of o.cards || []) {
    const d = document.createElement('div'); d.className = 'card' + (c.html ? ' raw' : '') + (c.dis ? ' dis' : ''); d.style.setProperty('--c', c.color || '#c9cbd6');
    if (c.html) d.innerHTML = c.html; else d.innerHTML = `${c.icon ? `<img class="px" src="${c.icon}">` : ''}<div><div class="u t">${c.title}</div>${c.rar ? `<div class="r">${c.rar}</div>` : ''}${c.text ? `<div class="small">${c.text}</div>` : ''}</div>${c.price !== undefined ? `<div class="price small">${typeof c.price === 'number' ? c.price + ' ' + IC('coin') : c.price}</div>` : ''}`;
    d.onclick = () => { if (!c.dis) { sfx.play('ui'); c.fn(); } };
    cards.appendChild(d);
  }
  const row = $('msgRow'); row.innerHTML = '';
  for (const b of o.buttons || []) { const bt = document.createElement('button'); bt.className = 'btn ' + (b.cls || ''); bt.textContent = b.label; if (b.icon) { bt.classList.add('ico'); bt.innerHTML = `<img class="px" src="assets/ui/${b.icon}.png">`; } if (b.glanz) bt.insertAdjacentHTML('beforeend', ' <img class="bi px" src="assets/misc/glanz.png">'); bt.onclick = () => { sfx.play('ui'); b.fn(); }; row.appendChild(bt); }
  el.classList.add('on');
  cards.scrollTop = 0; $('overlayText').scrollTop = 0;
  if (G.auto && !o.noAuto) setTimeout(() => { if (G.dialog !== o) return; const ok = (o.cards || []).filter((c) => !c.dis); if (ok.length && !o.shop) pick(ok).fn(); else if (o.buttons && o.buttons.length) o.buttons[o.buttons.length - 1].fn(); }, 20);
}
function closeDialog() { G.dialog = null; $('msg').classList.remove('on'); }

function openPause() {
  if (G.mode !== 'play' || G.dialog) return;
  cancelControl(); G.paused = true;
  openDialog({ head: 'Pause', noAuto: true, tiles: runTiles(), buttons: [
    { label: '', icon: save.sound ? 'i_sound' : 'i_mute', cls: 'gray', fn: () => { save.sound = !save.sound; persist(); applySound(); closeDialog(); G.paused = false; openPause(); } },
    { label: '', icon: save.vib !== false ? 'i_vib' : 'i_novib', cls: 'gray', fn: () => { save.vib = save.vib === false; persist(); buzz(30); closeDialog(); G.paused = false; openPause(); } },
    { label: 'Aufgeben', cls: 'gray', fn: () => { closeDialog(); G.paused = false; G.run.hearts = 0; gameOver(); } },
    { label: 'Weiter', fn: () => { closeDialog(); G.paused = false; } },
  ] });
}
$('pauseBtn').onclick = () => (G.mode === 'map' ? null : openPause());
function applySound() { sfx.sfxOn = save.sound; sfx.setMusic(save.sound); }
function runTiles(extra = []) {
  const R = G.run; if (!R) return [];
  const sy = SYNERGIES.filter((x) => syn(x.id));
  const t = [
    { ic: `<img class="px" src="${gPortrait(R.g)}">`, v: R.g.name, l: 'Murmel' },
    { ic: UIC('st_level'), v: `${GL() + 1}/60`, l: BIO().name },
    { ic: UIC('st_kill'), v: R.kills, l: 'Besiegt' },
    { ic: UIC('st_pu'), v: Object.values(R.pu).reduce((a, b) => a + b, 0), l: 'Power-ups' },
    { ic: MIC('coin'), v: R.coins, l: 'Münzen' },
    { ic: MIC('heart'), v: `${Math.max(0, R.hearts)}/${R.maxHearts}`, l: 'Herzen' },
    ...((R.pets || []).length ? [{ wide: true, ic: '', v: '', l: `<span class="relrow">${R.pets.map((k) => `<img class="px" src="assets/pets/thumb/${k}.png">`).join('')}</span>Begleiter` }] : []),
    ...(Object.keys(R.rel || {}).length ? [{ wide: true, ic: '', v: '', l: `<span class="relrow">${Object.keys(R.rel).map((k) => `<img class="px" title="${RELICS[k].name}" src="assets/relics/${k}.png">`).join('')}</span>Relikte` }] : []),
    ...extra,
  ];
  if (sy.length) t.push({ wide: true, ic: '', v: '', l: `<span class="chips">${sy.map((x) => chip(MIC('../icons/' + x.a), x.name, '#ffd45c')).join('')}</span>` });
  return t;
}
function runStats() { return ''; }
function rewardTiles(g) { const R = G.run; return [{ ic: MIC('glanz'), v: '+' + g, l: 'Glanz' }, { ic: MIC('kern'), v: '+' + R.cores, l: 'Kerne' }, { ic: UIC('st_ei'), v: R.hatched ? R.hatched.length : 0, l: R.hatched && R.hatched.length ? R.hatched.join(', ') : 'Eier' }]; }
function endRun(win) {
  const R = G.run; if (R.ended) return R.ended; const fl = win ? BIOMES.length * MAP_ROWS : GL();
  const g = Math.round((R.glanz + fl + 2 + (win ? 25 : 0)) * DF().glanz);
  if (win && (R.diff || 0) + 1 >= unlockLv() && unlockLv() < 3) { save.diffMax = (R.diff || 0) + 2; R.unlocked = save.diffMax; }
  save.glanz += g; save.cores += R.cores; save.best = Math.max(save.best, fl); if (win) save.wins++;
  R.hatched = []; for (let i = 0; i < R.eggs; i++) { const m = gachaRoll(1); addInv(m); save.unlocked[m.key] = true; R.hatched.push(m.name); }
  if (R.daily) dailyResult(fl, R.kills, win);
  persist(); R.ended = g; return g;
}
function gameOver() {
  if (!G.run || G.mode === 'over') return;
  clearRoom(); setMode('over'); sfx.stopMusic(); sfx.play('gameover');
  const g = endRun(false);
  openDialog({ head: 'Run vorbei', sub: 'Die Murmel ist erschöpft.', tiles: runTiles(rewardTiles(g)), noAuto: true, buttons: [
    { label: 'Menü', cls: 'gray', fn: () => { closeDialog(); showTitle(); } },
    { label: 'Nochmal', fn: () => { closeDialog(); newRun(G.run.g); } },
  ] });
  G.lastResult = { win: false, floor: GL(), kills: G.run.kills, glanz: g };
}
function victory() {
  setMode('over'); sfx.play('win');
  const g = endRun(true);
  const un = G.run.unlocked; const unT = un ? [{ wide: true, ic: UIC('st_kill'), v: 'NEU: ' + DIFF[un - 1].name.toUpperCase(), l: '+15 Power-ups, 5 Relikte und 5 Begleiter freigeschaltet' }] : [];
  openDialog({ head: 'Alle Biome befreit!', sub: `${DF().name} geschafft!`, tiles: runTiles([...unT, ...rewardTiles(g)]), noAuto: true, buttons: [
    { label: 'Menü', fn: () => { closeDialog(); showTitle(); } },
  ] });
  G.lastResult = { win: true, floor: GL(), kills: G.run.kills, glanz: g };
}

// ---------------------------------------------------------------- HUD
function bumpHud() { const e = $('hCoins'); e.style.color = '#ffd45c'; clearTimeout(e._t); e._t = setTimeout(() => (e.style.color = ''), 120); }
function updateHud() {
  const R = G.run; if (!R) return;
  const h = $('hearts'); let s = '';
  for (let i = 0; i < R.maxHearts; i++) s += `<img class="px${i < R.hearts ? '' : ' empty'}" src="assets/misc/heart.png">`;
  h.innerHTML = s;
  $('hCoins').textContent = R.coins; $('hFloor').textContent = `${R.chapter + 1}-${(R.pending || R.node || { r: 0 }).r + 1}`;
}
function buildPuBar() {
  const R = G.run; const ks = R.order.slice(-16); $('puBar').innerHTML = (R.order.length > 16 ? `<i>+${R.order.length - 16}</i>` : '') + ks.map((k) => `<div><img class="px" src="assets/icons/${k}.png">${R.pu[k] > 1 ? `<b>${R.pu[k]}</b>` : ''}</div>`).join('');
}
let bannerT = 0;
function banner(txt, dur = 1) { const b = $('banner'); b.textContent = txt; b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); bannerT = dur; }
function comboText(n) {
  const el = $('combo');
  G.room.comboT = 1.05;
  el.hidden = false;
  el.style.setProperty('--combo', n >= 8 ? '#ff96cd' : n >= 5 ? '#8cf6ff' : '#ffd45c');
  el.textContent = n + 'x K.O.';
  if (!save.calm && el.animate) el.animate([{ transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 180, easing: 'ease-out' });
}
function updateControls(room, dt) {
  const m = room.mom, bar = $('momBar');
  bar.style.display = m >= 1 ? 'flex' : 'none';
  if (m >= 1) {
    const label = room.drive ? 'MAX ' + Math.ceil(room.drive) + 's' : 'SCHWUNG x' + Math.floor(m);
    const title = bar.querySelector('b'), fill = bar.querySelector('i');
    if (title.textContent !== label) title.textContent = label;
    fill.style.width = (room.drive ? room.drive / 4 : m / 12) * 100 + '%';
    fill.style.background = room.drive ? '#fffcf0' : m >= 10 ? '#e38aff' : m >= 7 ? '#7efbff' : m >= 4 ? '#ff9a4a' : '#ffd45c';
  }
  room.comboT -= dt;
  if (room.comboT <= 0) $('combo').hidden = true;
  room.timingT -= dt;
  if (room.timingT <= 0 && $('timing').textContent) timing('', 0);
  const skill = $('skillBtn');
  skill.hidden = G.run.g.trig !== 'tippen' || room.state !== 'fly';
  if (!skill.hidden) {
    const count = Math.max(0, 1 + lvl('akku') - room.skillUses);
    const txt = 'SKILL ' + count;
    if (skill.textContent !== txt) skill.textContent = txt;
    skill.disabled = !count;
  }
}


// ---------------------------------------------------------------- Titel
const titleGroup = new THREE.Group(); scene.add(titleGroup);
const titleSprites = [];
const demo = { en: [], ball: null, plat: null };
function buildTitle() {
  quad(bgCache[0], 0, 0, LW, LH, 0, titleGroup);
  const ks = ['huepfer', 'knuffel', 'wackler', 'blubbser', 'bluetenblob', 'sternling', 'keksquell', 'propelli', 'geisti', 'zuckerwatte', 'seestern', 'windnase'];
  for (let i = 0; i < 9; i++) { const k = ks[i]; const s = new Sprite(`assets/enemies/${k}.png`, 16, 16, 4, { z: 5, parent: titleGroup }); demo.en.push({ sp: s, k, x: 26 + (i % 5) * 32 + (i >= 5 ? 16 : 0), y: 84 + (i >= 5 ? 18 : 0), alive: true, t: rnd(0, 3), rt: 0 }); }
  demo.plat = new Sprite('assets/biomes/hain/platform.png', 40, 12, 3, { z: 6, parent: titleGroup });
  demo.ball = { x: 90, y: 180, vx: 70, vy: -120, sp: null, key: null };
}
const KAL = ['#ffd45c', '#ff86c8', '#6fd0f0', '#8fd16a', '#c08bff'];
let kalT = 0;
function zoneFx(dt) {
  kalT -= dt; if (kalT > 0) return; const zy = PLAT_Y + 17, p = G.ptr;
  const finger = p.down && p.y > zy - 4;
  kalT = finger ? 0.025 : 0.06;
  const cx = finger ? clamp(p.x, WALL + 6, LW - WALL - 6) : 90, cy = finger ? clamp(p.y, zy + 5, LH - 5) : zy + (LH - zy) / 2;
  const t = G.t;
  if (!finger) return;
  const rings = [[6, 10 + Math.sin(t * 8) * 3, 3.2], [6, 5 + Math.sin(t * 11) * 2, -4.5]];
  rings.forEach(([n, r, sp], ri) => {
    for (let i = 0; i < n; i++) {
      const a = t * sp + i * Math.PI * 2 / n + ri * 0.4;
      const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r * (finger ? 0.8 : 0.5);
      if (y < zy + 1 || y > LH - 1) continue;
      const col = KAL[(i + ri + Math.floor(t * (finger ? 5 : 1.2))) % KAL.length];
      emit(x, y, col, 1, finger ? 26 : 6, ri === 0 && finger ? 2 : 1, finger ? 0.32 : 0.75, { angle: a + (finger ? 0.5 : Math.PI / 2), spread: 0.1, g: 0, up: 0, drag: 3 });
    }
  });
  if (finger) { emit(cx, cy, '#fffcf0', 2, 8, 2, 0.22, { g: 0, up: 0 }); if (Math.abs(p.x - (G.kalLX ?? p.x)) > 1) emit(cx, cy, KAL[Math.floor(t * 8) % KAL.length], 3, 14, 1, 0.4, { g: 0, up: 0 }); G.kalLX = p.x; }
}
function demoTick(dt) {
  const d = demo, b = d.ball; const g = selItem() ? selItem().g : BASE_BY.nib;
  const pid = save.platSel || 'moos'; if (d.pid !== pid) { d.plat.remove(); const P = PLAT_BY[pid]; d.plat = new Sprite(`assets/plat/${pid}.png`, P.w, 12, 3, { z: 6, parent: titleGroup }); d.pid = pid; }
  if (b.key !== g.id) { if (b.sp) b.sp.remove(); b.sp = new Sprite(gTex(g), 16, 16, 14, { z: 7, parent: titleGroup }); b.key = g.id; }
  b.vy += 60 * dt; const v = Math.hypot(b.vx, b.vy); b.vx = b.vx / v * 135; b.vy = b.vy / v * 135;
  b.x += b.vx * dt; b.y += b.vy * dt;
  if (b.x < 14) { b.x = 14; b.vx = Math.abs(b.vx); } if (b.x > 166) { b.x = 166; b.vx = -Math.abs(b.vx); } if (b.y < 70) { b.y = 70; b.vy = Math.abs(b.vy); }
  const py = 196; d.px = (d.px ?? 90) + clamp(b.x - (d.px ?? 90), -120 * dt, 120 * dt);
  if (b.vy > 0 && b.y > py - 7 && b.y < py && Math.abs(b.x - d.px) < 22) { const off = (b.x - d.px) / 20; const a = -Math.PI / 2 + off * 0.9 + rnd(-0.2, 0.2); b.vx = Math.cos(a) * 135; b.vy = Math.sin(a) * 135; d.sq = 0.12; }
  if (b.y > 240) { b.x = d.px; b.y = py - 8; b.vy = -120; }
  for (const e of d.en) {
    e.t += dt;
    if (!e.alive) { e.rt -= dt; if (e.rt <= 0) { e.alive = true; e.sp.visible = true; } continue; }
    if (dist(b.x, b.y, e.x, e.y) < 13) { const nx = (b.x - e.x) / 13, ny = (b.y - e.y) / 13; const vn = b.vx * nx + b.vy * ny; if (vn < 0) { b.vx -= 2 * vn * nx; b.vy -= 2 * vn * ny; } e.alive = false; e.sp.visible = false; e.rt = 3; emit(e.x, e.y, '#fffcf0', 10, 60, 2); emit(e.x, e.y, '#ff8fa8', 6, 40); }
    e.sp.setFrame([0, 1, 0, 2, 0, 3][Math.floor(e.t * 6) % 6]); e.sp.at(e.x + Math.sin(e.t * 1.2) * 4, e.y);
  }
  d.sq = (d.sq || 0) - dt; d.plat.setFrame(d.sq > 0 ? 2 : 0); d.plat.at(d.px, py + 4);
  b.sp.sx = 1.25 + Math.max(0, d.sq) * 1.5;
  b.sp.sy = 1.25 - Math.max(0, d.sq) * 1.5;
  b.sp.setFrame((d.sq > 0 ? 10 : 4) + (Math.floor(G.t * 10) % 4)); b.sp.at(b.x, b.y - 1);
  if (Math.random() < dt * 30) emit(b.x, b.y, '#fffcf0', 1, 4, 1, 0.25, { g: 0, up: 0 });
}
function gCanvas(g, px = 16, frame = 0, silhouette = false) {
  const c = document.createElement('canvas'); c.width = c.height = 16; const x = c.getContext('2d');
  const im = gImg(g); x.drawImage(im, frame * 16, 0, 16, 16, 0, 0, 16, 16);
  if (silhouette) { x.globalCompositeOperation = 'source-in'; x.fillStyle = '#a690c9'; x.fillRect(0, 0, 16, 16); }
  return c;
}
const IC = (n) => `<img class="px ic" src="assets/misc/${n}.png">`;
const starStr = (g) => IC('star_on').repeat(stars(g)) + IC('star_off').repeat(5 - stars(g));
function elHtml(g) { return g.els.map((e) => `<span style="color:${ELEMENTS[e].color}">${ELEMENTS[e].name}</span>`).join(' + ') + (g.els.length > 1 ? ` = <b>${elementName(g.els)}</b>` : ''); }
function gInfoHtml(g) {
  const st = gStats(g);
  return `<div class="u" style="color:${g.col}">${g.name} <span class="small" style="color:#ffd45c">${starStr(g)}</span></div>
  <div class="small">${g.gen ? 'Generation ' + g.gen : 'Grundmurmel'}${g.mut ? ' · <b>' + MUTATIONS[g.mut].name + '</b>' : ''}</div>
  <div class="small">Element: ${elHtml(g)}</div>
  <div class="small">Skill <b>${EFFECTS[g.eff].name}</b>: ${skillText(g)}</div>
  <div class="small" style="opacity:.85">Herzen ${st.hearts} · Schaden ${st.dmg} · Tempo ${Math.round(st.speed * 100)} %</div>` + (g.mut ? `<div class="small" style="opacity:.85">${MUTATIONS[g.mut].text}</div>` : '') + (g.parents ? `<div class="small" style="opacity:.6">aus ${g.parents.join(' + ')}</div>` : '');
}
function showTitle() {
  Math.random = realRandom;
  clearRoom(); G.run = null; setMode('title'); closeDialog(); initMeta(); persist();
  { const dl = unlockLv(), ds = Math.min(save.diffSel || 0, dl - 1), D = DIFF[ds], b = $('bDiff'); b.classList.toggle('on', dl > 1); b.style.setProperty('--dc', ['#8fd16a', '#ff9a3a', '#ff4a7a'][ds]);
    b.innerHTML = `${'<img class="px" src="assets/ui/st_kill.png">'.repeat(ds + 1)}<span>${D.name.toUpperCase()}</span>`; }
  sfx.playTrack('titel', 0, false);
  if (!$('logo').children.length) $('logo').innerHTML = [...'BOUNCEYARD'].map((c, i) => `<img src="assets/ui/logo_${c}.png" style="animation-delay:${i * 0.08}s">`).join('');
  $('bSound').setAttribute('aria-pressed', String(save.sound));
  $('bVib').setAttribute('aria-pressed', String(save.vib !== false));
  $('bBuch').classList.toggle('ready', goals().some(x => x.have >= x.need && !(save.goals || {})[x.id]));
  $('bFusion').classList.toggle('ready', save.cores > 0 && save.inv.length > 1);
  const it = selItem(); const sn = $('selName'); sn.innerHTML = ''; const c = gCanvas(it.g); c.style.cssText = 'width:calc(var(--u)*14);height:calc(var(--u)*14);image-rendering:pixelated'; sn.appendChild(c);
  sn.insertAdjacentHTML('beforeend', `<span style="color:${it.g.col}">${it.g.name}</span><span>${starStr(it.g)}</span><span style="opacity:.6">+</span>${platImg(PLAT_BY[save.platSel] || PLAT_BY.moos, 0.5)}`); sn.onclick = () => openKiste();
  $('tGlanz').textContent = save.glanz; $('tKern').textContent = save.cores;
  $('title').classList.toggle('largeCounts', String(save.glanz).length + String(save.cores).length > 9); $('tBest').innerHTML = BIOMES[0].name + ' <b>' + (save.best ? 'Rekord ' + save.best + '/60' : '1 / 6') + '</b>';
  $('bSound').querySelector('img').src = `assets/ui/i_${save.sound ? 'sound' : 'mute'}.png`;
  $('bVib').querySelector('img').src = `assets/ui/i_${save.vib !== false ? 'vib' : 'novib'}.png`;
}
function grid(list, onPick, selU, offFn) {
  const wrap = document.createElement('div'); wrap.className = 'mgrid';
  list.forEach((x) => {
    const g = x.g || x; const d = document.createElement('div');
    d.className = 'tile' + (x.uid && x.uid === selU ? ' sel' : '') + (offFn && offFn(x) ? ' off' : '');
    if (!x.hidden) d.style.borderColor = RAR[rarOf(g)].color;
    d.appendChild(gCanvas(g, 16, 0, x.hidden));
    d.insertAdjacentHTML('beforeend', `<div class="n">${x.hidden ? '???' : g.name}</div><div class="st">${x.price ? x.price : x.hidden ? '' : starStr(g)}</div>${x.tag ? `<div class="tag">${x.tag}</div>` : ''}`);
    d.onclick = () => { sfx.play('ui'); onPick(x); };
    wrap.appendChild(d);
  });
  return wrap;
}
function openKiste() {
  openDialog({ head: 'Murmelkiste', noAuto: true, mount: (el) => {
    el.insertAdjacentHTML('beforeend', marbleCard(selItem().g, { badge: bdg(UIC('i_kiste'), save.inv.length + ' IN DER KISTE') }));
    el.appendChild(grid(save.inv.slice().sort((a, b) => b.g.gen - a.g.gen || stars(b.g) - stars(a.g)), (x) => { save.selU = x.uid; persist(); openKiste(); }, save.selU));
  }, buttons: [{ label: 'Fertig', fn: () => { closeDialog(); showTitle(); } }] });
}
let shopSel = 0, shopTab = 'm', platSel = 0;
function shopTabs(el) {
  const t = document.createElement('div'); t.className = 'tabs';
  t.innerHTML = `<button class="tab${shopTab === 'm' ? ' on' : ''}">${UIC('i_kiste')}Automat</button><button class="tab${shopTab === 'p' ? ' on' : ''}"><img class="px" src="assets/plat/moos.png" style="width:calc(var(--u)*14);height:calc(var(--u)*4.2);object-fit:cover;object-position:0 0">Plattformen</button>`;
  t.children[0].onclick = () => { shopTab = 'm'; sfx.play('ui'); openMarbleShop(); }; t.children[1].onclick = () => { shopTab = 'p'; sfx.play('ui'); openMarbleShop(); };
  el.appendChild(t);
}
function platImg(P, scale = 1, hid = false) { const i = `<span class="pimg${hid ? ' hid' : ''}" style="width:calc(var(--u)*${P.w * scale});height:calc(var(--u)*${12 * scale});background-image:url(assets/plat/${P.id}.png)"></span>`; return hid ? `<span class="pimgw" style="--qs:${Math.max(5, 7 * scale)}">${i}<b>?</b></span>` : i; }
const lvStars = (lv) => `<span class="lvs">${IC('star_on').repeat(lv)}${IC('star_off').repeat(5 - lv)}</span>`;
function platCard(P, extra = {}) {
  const lv = platLv(P.id), R = RAR[P.rar];
  const I = lv ? platInst(P.id) : P;
  const mods = [I.w !== 32 ? chip(UIC('st_level'), 'Breite ' + I.w, '#c9cbd6') : '', P.speed ? chip(UIC('st_tempo'), 'Tempo ' + Math.round(P.speed * 100) + '%', '#6fd0f0') : '', I.dmg && Math.abs(I.dmg - 1) > 0.01 ? chip(UIC('st_dmg'), 'Schaden ' + Math.round(I.dmg * 100) + '%', I.dmg >= 1 ? '#8fd16a' : '#ff5a6e') : ''].join('');
  if (!lv && !extra.tag) return uCard({ icon: 'assets/ui/i_hilfe.png', color: '#8b8b9a', title: '???', tag: 'IM AUTOMATEN', text: 'Noch nicht entdeckt. Zieh sie im Plattform-Automaten!', after: `<span class="chips"><span class="bdg rb" style="--rc:${R.color}">${R.name.toUpperCase()}</span></span>` });
  return uCard({ icon: `assets/plat/thumb/${P.id}.png`, color: lv ? P.col : '#8b8b9a', title: P.name, tag: extra.tag || (lv ? 'STUFE ' + lv + '/5' : 'IM AUTOMATEN'), text: P.text, after: `<span class="chips"><span class="bdg rb" style="--rc:${R.color}">${R.name.toUpperCase()}</span>${lv ? lvStars(lv) : ''}${mods}</span>` });
}
function openPlatShop() {
  initMeta();
  const P = PLATFORMS[platSel]; const own = platLv(P.id) > 0; const eq = save.platSel === P.id;
  const cnt = PLATFORMS.filter((q) => platLv(q.id)).length;
  openDialog({ head: 'Plattformen', sub: `${cnt}/${PLATFORMS.length} gesammelt`, noAuto: true, mount: (el) => {
    shopTabs(el);
    el.insertAdjacentHTML('beforeend', `<div class="show"><div class="pstage">${platImg(P, 2.4, !own)}</div>${platCard(P)}</div>`);
    const strip = document.createElement('div'); strip.className = 'strip';
    PLATFORMS.forEach((q, i) => { const d = document.createElement('div'); const lv = platLv(q.id); d.className = 'tile' + (i === platSel ? ' sel' : '') + (!lv ? ' off' : ''); d.style.borderColor = RAR[q.rar].color; d.innerHTML = `<div class="ptile">${platImg(q, 0.62, !lv)}</div><div class="n">${lv ? q.name : '???'}</div>` + (!lv ? '' : q.id === save.platSel ? '<span class="eqm"></span>' : ''); d.onclick = () => { platSel = i; sfx.play('ui'); openPlatShop(); }; strip.appendChild(d); });
    el.appendChild(strip); requestAnimationFrame(() => { const t = strip.children[platSel]; if (t) strip.scrollLeft = t.offsetLeft - strip.clientWidth / 2 + t.clientWidth / 2; });
  }, buttons: [
    { label: 'Zurück', cls: 'gray', fn: () => { closeDialog(); showTitle(); } },
    ...(own && !eq ? [{ label: 'Ausrüsten', cls: '', fn: () => { save.platSel = P.id; persist(); sfx.play('pickup'); openPlatShop(); } }] : []),
    { label: 'Automat', fn: () => openGacha('p') },
  ] });
}
// ===== Plattform-Automat
const PG_1 = 15, PG_10 = 135, PPITY = 30;
function platRoll(minIdx = 0) {
  const keys = RAR_KEYS.slice(minIdx); const tot = keys.reduce((a, k) => a + RAR[k].rate, 0);
  let v = Math.random() * tot, rk = keys[0]; for (const k of keys) { v -= RAR[k].rate; if (v <= 0) { rk = k; break; } }
  return pick(PLATFORMS.filter((q) => q.rar === rk));
}
function platPull(n) {
  const cost = n === 10 ? PG_10 : PG_1; if (save.glanz < cost) { sfx.play('ui'); return null; }
  save.glanz -= cost; const out = [];
  for (let i = 0; i < n; i++) { save.ppity = (save.ppity || 0) + 1; let P = save.ppity >= PPITY ? platRoll(2) : platRoll(); if (RAR_KEYS.indexOf(P.rar) >= 2) save.ppity = 0; out.push(P); }
  if (n === 10 && !out.some((P) => RAR_KEYS.indexOf(P.rar) >= 2)) out[9] = platRoll(2);
  const res = out.map((P) => { const lv = platLv(P.id); let r; if (!lv) r = { P, rar: P.rar, tag: 'NEU!' }; else if (lv < 5) r = { P, rar: P.rar, tag: 'STUFE ' + (lv + 1) + '!' }; else { save.glanz += 6; r = { P, rar: P.rar, tag: 'MAX · +6 GLANZ' }; } save.plats[P.id] = Math.min(5, lv + 1); return r; });
  persist(); return res;
}
function platReveal(res) {
  $('msgRow').style.visibility = '';
  const one = res.length === 1, r = res[0];
  openDialog({ head: one ? (r.tag === 'NEU!' ? 'Neue Plattform!' : 'Plattform gezogen') : '10 Plattformen!', noAuto: true, mount: (el) => {
    if (one) { el.insertAdjacentHTML('beforeend', `<div class="reveal" style="--rc:${RAR[r.rar].color}"><div class="show"><div class="pstage">${platImg(r.P, 2.4)}</div>${platCard(r.P, { tag: r.tag })}</div></div>`); return; }
    const w = document.createElement('div'); w.className = 'mgrid'; w.style.gridTemplateColumns = 'repeat(3, 1fr)';
    for (const x of res) { const d = document.createElement('div'); d.className = 'tile'; d.style.borderColor = RAR[x.rar].color; d.innerHTML = `<div class="ptile">${platImg(x.P, 0.62)}</div><div class="n">${x.P.name}</div><div class="n" style="color:${RAR[x.rar].color}">${x.tag}</div>`; d.onclick = () => openDialog({ head: x.P.name, noAuto: true, mount: (e2) => e2.insertAdjacentHTML('beforeend', platCard(x.P)), buttons: [{ label: 'Zurück', fn: () => platReveal(res) }] }); w.appendChild(d); }
    el.appendChild(w);
  }, buttons: [
    { label: 'OK', cls: 'gray', fn: () => { closeDialog(); showTitle(); } },
    ...(one ? [{ label: 'Ausrüsten', cls: 'gray', fn: () => { save.platSel = r.P.id; persist(); closeDialog(); showTitle(); } }] : []),
    { label: 'Nochmal', fn: () => openGacha('p') },
  ] });
}
// ===== Murmelautomat (Gacha)
const GACHA_1 = 12, GACHA_10 = 108;
function rollInst(g) {
  const q = Math.random(); const x = JSON.parse(JSON.stringify(g));
  x.hearts = Math.max(3, g.hearts + (q > 0.85 ? 1 : q < 0.12 ? -1 : 0));
  x.dmg = Math.round(g.dmg * (0.92 + q * 0.16) * 10) / 10; x.speed = Math.round(g.speed * (0.97 + q * 0.06) * 100) / 100; x.q = Math.round(q * 100);
  return x;
}
function gachaRoll(minIdx = 0) {
  const keys = RAR_KEYS.slice(minIdx); const tot = keys.reduce((a, k) => a + RAR[k].rate, 0);
  let v = Math.random() * tot, rk = keys[0]; for (const k of keys) { v -= RAR[k].rate; if (v <= 0) { rk = k; break; } }
  const pool = BASE.filter((g) => g.rar === rk); return rollInst(pick(pool));
}
function gachaPull(n) {
  const cost = n === 10 ? GACHA_10 : GACHA_1; if (save.glanz < cost) { sfx.play('ui'); return null; }
  save.glanz -= cost; const out = [];
  const PITY = 50;
  for (let i = 0; i < n; i++) { save.pity = (save.pity || 0) + 1; let g = save.pity >= PITY ? gachaRoll(3) : gachaRoll(); if (RAR_KEYS.indexOf(g.rar) >= 3) save.pity = 0; out.push(g); }
  if (n === 10 && !out.some((g) => RAR_KEYS.indexOf(g.rar) >= 2)) out[9] = gachaRoll(2);
  for (const g of out) { const isNew = !save.book[g.id]; g._new = isNew; save.unlocked[g.key] = true; g._uid = addInv({ ...g }); }
  persist(); return out;
}
const PIMG = PLATFORMS.map((q) => { const im = new Image(); im.src = `assets/plat/${q.id}.png`; return im; });
function drawGacha(ctx, A, t) {
  const sh = A.ph === 'crank' ? Math.round(Math.sin(t * 60)) : 0;
  ctx.clearRect(0, 0, 140, 200);
  ctx.fillStyle = 'rgba(26,18,36,0.5)'; ctx.beginPath(); ctx.ellipse(62, 196, 54, 4, 0, 0, Math.PI * 2); ctx.fill();
  ctx.drawImage(AM.cap, 28 + sh, 2);
  for (const b of A.balls) { const j = A.ph === 'crank' ? Math.round(Math.random() * 2 - 1) : 0; if (A.pm) { const im = PIMG[b.c % PIMG.length]; if (im.complete) ctx.drawImage(im, 0, 0, im.width / 3, im.height, b.x - 8 + sh + j, b.y - 3 - Math.abs(j), 16, 6); } else ctx.drawImage(AM.balls[b.c], b.x - 6 + sh + j, b.y - 6 - Math.abs(j)); }
  ctx.drawImage(AM.globe, 6 + sh, 18);
  ctx.drawImage(AM.body, 8 + sh, 112);
  const cf = A.ph === 'crank' ? Math.floor(t * 14) % 4 : 0; ctx.drawImage(AM.crank[cf], 106 + sh, 120 + (A.ph === 'idle' && Math.floor(t * 2) % 2 ? -1 : 0));
  if (A.ph === 'out' || A.ph === 'pop') {
    const rk = A.best, col = RAR[rk].color, k = Math.min(1, A.t / 0.5), x = 62, y = 150 + k * 30 - Math.abs(Math.sin(k * Math.PI * 2)) * 8 * (1 - k);
    if (RAR_KEYS.indexOf(rk) >= 2) { ctx.globalAlpha = 0.35 + 0.25 * Math.sin(t * 12); ctx.fillStyle = col; for (let a = 0; a < 10; a++) { const an = a / 10 * Math.PI * 2 + t * 1.5; ctx.save(); ctx.translate(x, y); ctx.rotate(an); ctx.fillRect(0, -1, 40, 2); ctx.restore(); } ctx.globalAlpha = 1; }
    const op = A.ph === 'pop' ? Math.min(1, A.t / 0.3) : 0;
    ctx.drawImage(AM.rcap[rk], x - 16, y);
    ctx.globalAlpha = 1 - op; ctx.drawImage(AM.top32, x - 16 + op * 12, y - 16 - op * 26); ctx.globalAlpha = 1;
  }
}
AM.rcap = {}; RAR_KEYS.forEach((k) => (AM.rcap[k] = UI('cap_r_' + k)));
function openGacha(mode = 'm') {
  initMeta(); const PM = mode === 'p';
  openDialog({ head: PM ? 'Plattform-Automat' : 'Murmelautomat', sub: `${IC('glanz')} ${save.glanz} Glanz`, noAuto: true, mount: (el) => {
    shopTabs(el);
    const rates = document.createElement('div'); rates.className = 'chips'; rates.style.justifyContent = 'center';
    rates.innerHTML = (PM ? `<span class="bdg rb" style="--rc:#b07cff">EPISCH SPÄTESTENS IN ${PPITY - (save.ppity || 0)} ZÜGEN</span>` : `<span class="bdg rb" style="--rc:#ffcf4a">LEGENDÄR SPÄTESTENS IN ${50 - (save.pity || 0)} ZÜGEN</span>`) + RAR_KEYS.map((k) => `<span class="bdg rb" style="--rc:${RAR[k].color}">${RAR[k].name.toUpperCase()} ${RAR[k].rate}%</span>`).join('');
    const cv = document.createElement('canvas'); cv.width = 140; cv.height = 200; cv.className = 'gacha';
    el.appendChild(cv); el.appendChild(rates);
    const ctx = cv.getContext('2d');
    const A = { ph: 'idle', t: 0, pm: PM, balls: (PM ? pilePositions(20).map(([x, y], i) => [x + ((i % 2) * 2 - 1) * 2, y - (i >> 2)]) : pilePositions(20)).map(([x, y]) => ({ x: x - 30, y: y - 32, c: (Math.random() * (PM ? 30 : 7)) | 0 })), best: 'normal' };
    G.gacha = A; let lt = performance.now();
    const loop = (now) => {
      if (!cv.isConnected) { if (G.gacha === A) G.gacha = null; return; }
      const dt = Math.min(0.05, (now - lt) / 1000); lt = now; A.t += dt;
      if (A.ph === 'crank' && A.t > 0.75) { A.ph = 'out'; A.t = 0; sfx.play('launch'); }
      if (A.ph === 'out' && A.t > 0.7) { A.ph = 'pop'; A.t = 0; sfx.play(RAR_KEYS.indexOf(A.best) >= 3 ? 'win' : 'pop'); }
      if (A.ph === 'pop' && A.t > 0.45) { A.ph = 'done'; (PM ? platReveal : gachaReveal)(A.res); return; }
      drawGacha(ctx, A, now / 1000); requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    A.start = (n) => { if (A.ph !== 'idle') return; const res = (PM ? platPull : gachaPull)(n); if (!res) return; A.res = res; A.best = res.reduce((m, g) => (RAR_KEYS.indexOf(g.rar) > RAR_KEYS.indexOf(m) ? g.rar : m), 'normal'); A.ph = 'crank'; A.t = 0; sfx.play('ui'); $('msgRow').style.visibility = 'hidden'; };
    cv.onclick = () => A.start(1);
  }, buttons: [
    { label: 'Zurück', cls: 'gray', fn: () => { closeDialog(); showTitle(); } },
    { label: `1× · ${PM ? PG_1 : GACHA_1}`, glanz: true, cls: save.glanz >= (PM ? PG_1 : GACHA_1) ? '' : 'gray', fn: () => G.gacha && G.gacha.start(1) },
    { label: `10× · ${PM ? PG_10 : GACHA_10}`, glanz: true, cls: save.glanz >= (PM ? PG_10 : GACHA_10) ? '' : 'gray', fn: () => G.gacha && G.gacha.start(10) },
  ] });
}
function gachaReveal(res) {
  $('msgRow').style.visibility = '';
  const one = res.length === 1; const g = res[0];
  const newB = (x) => (x._new ? bdg(UIC('st_mut'), 'NEU!', true) : '');
  openDialog({ head: one ? (g._new ? 'Neue Murmel!' : 'Murmel gezogen') : '10 Murmeln!', noAuto: true, mount: (el) => {
    if (one) { el.insertAdjacentHTML('beforeend', `<div class="reveal" style="--rc:${RAR[g.rar].color}">${marbleCard(g, { badge: newB(g) })}</div>`); return; }
    el.appendChild(grid(res.map((x) => ({ g: x, tag: x._new ? 'NEU' : '' })), (x) => openDialog({ head: x.g.name, noAuto: true, mount: (e2) => e2.insertAdjacentHTML('beforeend', marbleCard(x.g, { badge: newB(x.g) })), buttons: [{ label: 'Zurück', fn: () => gachaReveal(res) }] })));
  }, buttons: [
    { label: 'Fertig', cls: 'gray', fn: () => { closeDialog(); showTitle(); } },
    ...(one ? [{ label: 'Benutzen', cls: 'gray', fn: () => { save.selU = g._uid; persist(); closeDialog(); showTitle(); } }] : []),
    { label: 'Nochmal', fn: openGacha },
  ] });
}
function openMarbleShop() { if (shopTab === 'p') return openPlatShop(); return openGacha(); }
const FZ = { a: null, b: null };
function openFusion() {
  const A = save.inv.find((x) => x.uid === FZ.a), Bm = save.inv.find((x) => x.uid === FZ.b);
  const child = A && Bm ? fuse(A.g, Bm.g) : null; const known = child && save.book[child.id];
  openDialog({ head: 'Fusionslabor', sub: `<span class="chips" style="justify-content:center">${chip(MIC('kern'), save.cores + ' Kerne', '#c08bff')}${chip(UIC('st_kill'), 'Eltern werden verbraucht', '#ff5a6e')}</span>`, noAuto: true, mount: (el) => {
    const f = document.createElement('div'); f.className = 'fuse';
    const slot = (it, key) => { const d = document.createElement('div'); d.className = 'slot'; if (it) { d.appendChild(gCanvas(it.g)); d.insertAdjacentHTML('beforeend', `<div class="small">${it.g.name}</div>`); } else d.innerHTML = '<div class="big">+</div>'; d.onclick = () => pickFor(key); return d; };
    f.appendChild(slot(A, 'a')); f.insertAdjacentHTML('beforeend', '<div class="big">+</div>'); f.appendChild(slot(Bm, 'b')); f.insertAdjacentHTML('beforeend', '<div class="big">=</div>');
    const r = document.createElement('div'); r.className = 'slot'; r.style.borderStyle = 'solid';
    if (child) { r.appendChild(gCanvas(child, 16, 0, !known)); r.insertAdjacentHTML('beforeend', `<div class="small">${known ? child.name : '???'}</div>`); } else r.innerHTML = '<div class="big">?</div>';
    f.appendChild(r); el.appendChild(f);
    if (child) {
      const source = key => [A.g, Bm.g].filter(g => g[key] === child[key]).map(g => g.name).join(' + ') || 'Neu kombiniert';
      const panel = document.createElement('div');
      panel.className = 'inherited';
      for (const [tag, value, from] of [['Auslöser', TRIGGERS[child.trig].name, source('trig')], ['Skill', EFFECTS[child.eff].name, source('eff')]]) {
        const label = document.createElement('b');
        label.textContent = tag + ' · ' + value;
        panel.append(label, document.createElement('br'), document.createTextNode('von ' + from), document.createElement('br'));
      }
      el.appendChild(panel);
    }
    if (child) el.insertAdjacentHTML('beforeend', known ? marbleCard(child) : marbleCard(child, { hidden: true, hint: bdg(UIC('st_gen'), 'GEN ' + child.gen), chips: child.els.map((e) => chip(UIC('el_' + e), ELEMENTS[e].name, ELEMENTS[e].color)).join('') + chip(UIC('st_mut'), elementName(child.els) + '?', '#ffd45c') }));
  }, buttons: [
    { label: 'Zurück', cls: 'gray', fn: () => { closeDialog(); showTitle(); } },
    ...(child ? [{ label: save.cores > 0 ? 'FUSIONIEREN (1 Kern)' : 'Kein Fusionskern', fn: () => doFuse(A, Bm, child) }] : []),
  ] });
}
function pickFor(key) {
  const other = key === 'a' ? FZ.b : FZ.a;
  openDialog({ head: 'Elternteil wählen', noAuto: true, mount: (el) => el.appendChild(grid(save.inv.filter((x) => x.uid !== other), (x) => { FZ[key] = x.uid; openFusion(); }, FZ[key])), buttons: [{ label: 'Zurück', fn: openFusion }] });
}
function doFuse(A, Bm, child) {
  if (save.cores < 1 || A === Bm || !save.inv.includes(A) || !save.inv.includes(Bm)) { sfx.play('ui'); return; }
  const isNew = !save.book[child.id];
  save.cores--; save.inv = save.inv.filter((x) => x.uid !== A.uid && x.uid !== Bm.uid);
  const uid = addInv(child); save.selU = uid; FZ.a = FZ.b = null; persist();
  sfx.play('win'); 
  openDialog({ head: isNew ? 'Neu entdeckt!' : 'Fusion gelungen!', noAuto: true, mount: (el) => {
    const c = gCanvas(child); c.className = 'fusionIn'; c.style.cssText = 'width:calc(var(--u)*56);height:calc(var(--u)*56);image-rendering:pixelated'; el.appendChild(c);
    el.insertAdjacentHTML('beforeend', marbleCard(child, { badge: isNew ? bdg(UIC('st_mut'), 'NEU!', true) : '' }));
  }, buttons: [{ label: 'Super!', fn: () => { closeDialog(); showTitle(); } }] });
}
const WS = {
  herz: { name: 'Zähes Herz', text: '+1 Start-Herz', cost: [15, 30, 50] },
  gold: { name: 'Startkapital', text: '+25 Münzen zu Beginn', cost: [10, 20, 35] },
  reroll: { name: 'Neuwürfeln', text: '+1 Neuwurf der Power-up-Wahl pro Run', cost: [20, 35, 55] },
  rabatt: { name: 'Feilschen', text: '−10 % Ladenpreise', cost: [15, 30, 45] },
  start: { name: 'Startgeschenk', text: 'Zufälliges Power-up beim Start', cost: [40] },
  glueck: { name: 'Glücksstern', text: 'Seltene Power-ups öfter', cost: [30, 60] },
  kern: { name: 'Kernsucher', text: '+15 % Fusionskern-Chance bei Elites', cost: [25, 50] },
};
function openWerkstatt() {
  openDialog({ head: 'Werkstatt', tiles: [{ ic: MIC('glanz'), v: save.glanz, l: 'Glanz' }, { ic: UIC('i_werk'), v: Object.values(save.ws).reduce((a, b) => a + b, 0), l: 'Upgrades' }, { ic: MIC('kern'), v: save.cores, l: 'Kerne' }], noAuto: true, cards: Object.entries(WS).map(([k, w]) => {
    const L = ws(k), max = w.cost.length, c = w.cost[L];
    const col = L >= max ? '#8fd16a' : '#ffd45c';
    return { html: uCard({ icon: 'assets/icons/' + { herz: 'herz', gold: 'goldgier', reroll: 'wuerfel', rabatt: 'zinsen', start: 'klee', glueck: 'sternschnuppe', kern: 'kopfgeld' }[k] + '.png', color: col, title: w.name, tag: L >= max ? 'MAXIMAL' : `STUFE ${L + 1}`, pips: lvPips(L, max, L < max), text: w.text, price: L >= max ? 'MAX' : `${c}${MIC('glanz')}` }), dis: L >= max || save.glanz < c,
      fn: () => { save.glanz -= c; save.ws[k] = L + 1; persist(); sfx.play('pickup'); openWerkstatt(); } };
  }), buttons: [{ label: 'Zurück', fn: () => { closeDialog(); showTitle(); } }] });
}
let buchTab = 'm';
function goals() {
  const known = (f) => BASE.filter(f).filter((g) => save.book[g.id]).length, tot = (f) => BASE.filter(f).length;
  const L = [];
  for (const e of Object.keys(ELEMENTS)) { const f = (g) => g.els.includes(e); L.push({ id: 'el_' + e, icon: `assets/ui/el_${e}.png`, col: ELEMENTS[e].color, title: 'Alle ' + ELEMENTS[e].name + '-Murmeln', have: known(f), need: tot(f), rew: 10 }); }
  RAR_KEYS.forEach((r, i) => { const f = (g) => g.rar === r; L.push({ id: 'rar_' + r, icon: 'assets/ui/i_buch.png', col: RAR[r].color, title: 'Alle ' + RAR[r].name + 'en', have: known(f), need: tot(f), rew: [15, 20, 30, 50, 100][i] }); });
  const fz = Object.values(save.book).filter((g) => g.gen > 0).length;
  for (const [n, rew] of [[5, 15], [15, 30], [40, 60], [100, 120]]) L.push({ id: 'fus_' + n, icon: 'assets/ui/i_fusion.png', col: '#c08bff', title: n + ' Fusionen entdecken', have: Math.min(fz, n), need: n, rew });
  const gen = Math.max(0, ...Object.values(save.book).map((g) => g.gen));
  for (const [n, rew] of [[3, 20], [6, 50]]) L.push({ id: 'gen_' + n, icon: 'assets/ui/st_gen.png', col: '#ffd45c', title: 'Generation ' + n + ' erreichen', have: Math.min(gen, n), need: n, rew });
  return L;
}
function famTree(g, depth = 0) {
  const p = (g.pids || []).map((id) => save.book[id]).filter(Boolean);
  const me = `<div class="ft-n"><img src="${gPortrait(g)}" style="--rc:${RAR[rarOf(g)].color}"><span>${g.name}</span></div>`;
  if (!p.length || depth > 2) return `<div class="ft">${me}</div>`;
  return `<div class="ft">${me}<div class="ft-p">${p.map((x) => famTree(x, depth + 1)).join('')}</div></div>`;
}
function openBuch() {
  save.goals = save.goals || {};
  const all = Object.values(save.book).sort((a, b) => a.gen - b.gen || (a.name < b.name ? -1 : 1));
  const baseKnown = BASE.map((g) => (save.book[g.id] ? g : { ...g, hidden: true }));
  const fused = all.filter((g) => g.gen > 0);
  const G2 = goals(), open = G2.filter((x) => x.have >= x.need && !save.goals[x.id]).length;
  openDialog({ head: 'Sammelbuch', tiles: [{ ic: UIC('i_buch'), v: `${BASE.filter((g) => save.book[g.id]).length}/${BASE.length}`, l: 'Murmeln' }, { ic: UIC('st_gen'), v: fused.length, l: 'Fusionen' }, { ic: UIC('st_level'), v: Math.max(0, ...all.map((g) => g.gen)), l: 'Höchste Gen' }], noAuto: true, mount: (el) => {
    const t = document.createElement('div'); t.className = 'tabs';
    t.innerHTML = `<button class="tab${buchTab === 'm' ? ' on' : ''}">${UIC('i_buch')}Murmeln</button><button class="tab${buchTab === 'z' ? ' on' : ''}">${UIC('st_mut')}Ziele${open ? ` <b class="dot">${open}</b>` : ''}</button>`;
    t.children[0].onclick = () => { buchTab = 'm'; sfx.play('ui'); openBuch(); }; t.children[1].onclick = () => { buchTab = 'z'; sfx.play('ui'); openBuch(); };
    el.appendChild(t);
    if (buchTab === 'm') {
      el.appendChild(grid([...baseKnown.map((g) => (g.hidden ? { g, hidden: true } : g)), ...fused], (x) => { const g = x.g || x; if (x.hidden) return; openDialog({ head: g.name, noAuto: true, mount: (e2) => { e2.insertAdjacentHTML('beforeend', marbleCard(g)); if (g.pids) e2.insertAdjacentHTML('beforeend', `<div class="ftw">${famTree(g)}</div>`); }, buttons: [{ label: 'Zurück', fn: openBuch }] }); }));
    } else {
      const w = document.createElement('div'); w.className = 'goals';
      for (const x of G2) {
        const done = save.goals[x.id], ready = x.have >= x.need && !done;
        const d = document.createElement('div'); d.className = 'goal' + (done ? ' done' : ready ? ' ready' : '');
        d.innerHTML = uCard({ icon: x.icon, color: x.col, title: x.title, tag: done ? 'ERLEDIGT' : `${x.have}/${x.need}`, after: segBar(x.have, x.need, x.col), price: `${x.rew}${MIC('glanz')}` });
        if (ready) d.onclick = () => { save.goals[x.id] = true; save.glanz += x.rew; persist(); sfx.play('win'); buzz(30); openBuch(); };
        w.appendChild(d);
      }
      el.appendChild(w);
    }
  }, buttons: [{ label: 'Zurück', fn: () => { closeDialog(); showTitle(); } }] });
}
// ===== Tageslauf
const todayKey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
function seeded(seed) { let s2 = seed >>> 0 || 1; return () => { s2 ^= s2 << 13; s2 >>>= 0; s2 ^= s2 >> 17; s2 ^= s2 << 5; s2 >>>= 0; return s2 / 4294967296; }; }
function dailySetup() {
  const key = todayKey(); let h = 2166136261; for (const c of key) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } const r = seeded(h);
  const pk = (a) => a[Math.floor(r() * a.length)];
  const g = pk(BASE.filter((x) => x.rar !== 'mythisch')); const P = pk(PLATFORMS);
  const pus = []; const keys = Object.keys(POWERUPS).filter((k) => POWERUPS[k].r !== 'curse'); while (pus.length < 3) { const k = pk(keys); if (!pus.includes(k)) pus.push(k); }
  const relic = pk(Object.keys(RELICS));
  return { key, seed: h, g, P, pus, relic };
}
function openDaily() {
  const D = dailySetup(); save.daily = save.daily || {}; const best = save.daily[D.key];
  const hist = Object.entries(save.daily).sort((a, b) => (a[0] < b[0] ? 1 : -1)).slice(0, 7);
  openDialog({ head: 'Tageslauf', sub: `${D.key} · für alle gleich`, noAuto: true, mount: (el) => {
    el.insertAdjacentHTML('beforeend', marbleCard(D.g, { badge: bdg(UIC('i_daily'), 'HEUTE') }));
    el.insertAdjacentHTML('beforeend', `<div class="dl">${uCard({ icon: `assets/plat/thumb/${D.P.id}.png`, color: D.P.col, title: D.P.name, tag: 'PLATTFORM', text: D.P.text })}${relCard(D.relic).html}<div class="chips" style="justify-content:center">${D.pus.map((k) => `<span class="chip" style="--cc:${RARITY[POWERUPS[k].r].color}"><img class="px" src="assets/icons/${k}.png">${POWERUPS[k].name}</span>`).join('')}</div></div>`);
    el.insertAdjacentHTML('beforeend', tiles([{ ic: UIC('st_level'), v: best ? best.fl + '/60' : '0', l: 'Heute bestes' }, { ic: UIC('st_kill'), v: best ? best.kills : '0', l: 'Besiegt' }, ...hist.filter((x) => x[0] !== D.key).slice(0, 4).map(([k, v]) => ({ ic: UIC('i_daily'), v: v.fl + '/60', l: k.slice(5) }))]));
  }, buttons: [{ label: 'Zurück', cls: 'gray', fn: () => { closeDialog(); showTitle(); } }, { label: best ? 'Nochmal' : 'Starten', fn: () => startDaily(D) }] });
}
let realRandom = Math.random;
function startDaily(D) {
  closeDialog(); const r = seeded(D.seed); Math.random = r;
  const saved = save.platSel; save.platSel = D.P.id; newRun(JSON.parse(JSON.stringify(D.g))); save.platSel = saved;
  const R = G.run; R.daily = D.key; for (const k of D.pus) applyPU(k); giveRelic(D.relic);
}
function dailyResult(fl, kills, win) {
  Math.random = realRandom; save.daily = save.daily || {}; const k = G.run.daily; const o = save.daily[k];
  if (!o || fl > o.fl || (fl === o.fl && kills > o.kills)) save.daily[k] = { fl, kills, win };
}
$('startBtn').onclick = () => { sfx.unlock(); sfx.play('ui'); initMeta(); newRun(selItem().g); };
$('bKiste').onclick = () => { sfx.unlock(); openKiste(); };
$('bLaden').onclick = () => { sfx.unlock(); openMarbleShop(); };
$('bSound').onclick = () => { save.sound = !save.sound; persist(); applySound(); showTitle(); };
$('bDiff').onclick = () => { save.diffSel = ((save.diffSel || 0) + 1) % unlockLv(); persist(); sfx.play('ui'); showTitle(); };
$('bVib').onclick = () => { save.vib = save.vib === false; persist(); buzz(30); showTitle(); };
$('bFusion').onclick = () => { sfx.unlock(); openFusion(); };
$('bWerk').onclick = () => { sfx.unlock(); openWerkstatt(); };
$('bBuch').onclick = () => { sfx.unlock(); openBuch(); };
function openHilfe() {
  const c = (icon, title, text, col = '#6fd0f0') => ({ color: col, html: uCard({ icon, color: col, title, text }), fn: () => {} });
  openDialog({ head: 'So spielst du', noAuto: true, cards: [
    c('assets/ui/tr_tippen.png', 'Zielen & Schiessen', 'Im unteren Feld wischen, um zu zielen. Loslassen schiesst die Murmel.'),
    c('assets/ui/st_tempo.png', 'Plattform', 'Wischen bewegt die Plattform. Die Murmel prallt an ihr ab.', '#8fd16a'),
    c('assets/ui/st_mut.png', 'Schwung', 'Tippe, wenn die zurückkehrende Murmel die gestrichelte Linie kreuzt. Jedes Mal schneller!', '#ffd45c'),
    c('assets/ui/tr_tippen.png', 'Skill', 'Im Flug auf ein Ziel tippen. Nahe der Linie ist Tippen für Schwung reserviert. SKILL oder E zielt automatisch.', '#8fd16a'),
    c('assets/ui/st_mut.png', 'Overdrive MAX', 'Bei x12 für 4 Sekunden +25 % Murmelschaden und ein Gratis-Skill beim nächsten Abprall. Danach dreimal Schwung für eine neue Ladung.', '#ffd45c'),
    c('assets/ui/i_warn.png', 'Gegnerschüsse', 'Rote Kugeln treffen dich. Das Warnzeichen zeigt, wer gleich schiesst.', '#ff2a3a'),
    c('assets/ui/i_relikt.png', 'Power-ups & Relikte', 'Nach Räumen wählst du Power-ups. Bosse geben Relikte mit Vor- und Nachteil.', '#c08bff'),
  ], buttons: [{ label: 'Optionen', fn: openOptions }, { label: 'Tutorial', cls: 'gray', fn: () => { save.tut = false; persist(); closeDialog(); showTitle(); } }, { label: 'Verstanden', fn: () => { closeDialog(); showTitle(); } }] });
}
function openOptions() {
  const toggle = (key, title, text) => ({
    title: title + (save[key] ? ' · AN' : ' · AUS'), text,
    color: save[key] ? '#8fd16a' : '#c9cbd6',
    fn: () => { save[key] = !save[key]; applyOptions(); persist(); openOptions(); },
  });
  openDialog({ head: 'Optionen', noAuto: true, cards: [
    toggle('calm', 'Ruhiges Bild', 'Ohne Kamerawackeln, Leuchtspur und bewegte Dekoration.'),
    toggle('contrast', 'Hoher Kontrast', 'Zusätzliche Markierungen an Gegnerschüssen und stärkere Hinweise.'),
    { title: 'Spielstand exportieren', text: 'Lokale Sammlung, Rekorde und Optionen als JSON sichern. Kein laufender Run.', fn: () => {
      const url = URL.createObjectURL(new Blob([JSON.stringify(save, null, 2)], { type: 'application/json' }));
      const a = document.createElement('a'); a.href = url; a.download = 'bounceyard-' + todayKey() + '.json';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 30000);
    } },
  ], buttons: [{ label: 'Zurück', fn: openHilfe }, { label: 'Fertig', fn: showTitle }] });
}
$('bHilfe').onclick = () => { sfx.unlock(); openHilfe(); };
$('bDaily').onclick = () => { sfx.unlock(); initMeta(); openDaily(); };

// ---------------------------------------------------------------- Loop
let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  G.ft = (G.ft || 0.016) * 0.97 + dt * 0.03;
  FXQ.low = save.calm || renderer.isCanvas2D || G.ft > (FXQ.low ? 0.020 : 0.026);
  step(dt);
  const g = G.run ? G.run.g : (selItem() || { g: BASE_BY.nib }).g;
  paintField(G, demo, CH(), ELEMENTS[g.els[0]].color, save.calm, save.contrast);
  if (G.mode !== 'map' && !G.dialog) renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
function step(dt) {
  G.t += dt;
  if (G.mode === 'play' && !G.dialog && !G.paused && !save.calm && G.ptr.down) zoneFx(dt);
  if (G.mode === 'play' && !G.dialog && !G.paused) { let d2 = dt; if (G.slow > 0) { G.slow -= dt; d2 = dt * 0.4; } if (G.hitstop > 0) G.hitstop -= dt; else { keyAim(d2); update(d2); } updateNums(dt); }
  if (G.mode === 'map' && !G.dialog) drawMap();
  if (G.mode === 'title' && demo.plat && !G.dialog) demoTick(dt);
  updateParticles(dt);
  bannerT -= dt; if (bannerT <= 0) $('banner').classList.remove('on');
  G.shake = Math.max(0, G.shake - dt);
  camera.position.x = !save.calm && G.shake > 0 ? Math.round(realRandom() * 3 - 1.5) : 0; camera.position.y = !save.calm && G.shake > 0 ? Math.round(realRandom() * 3 - 1.5) : 0;
}

let booted = false;
manager.onProgress = (_, done, total) => {
  if (!booted && window.byProgress) window.byProgress(done, total + 1);
};
manager.onLoad = () => { if (booted) return; booted = true; buildBg(); buildTitle(); applySound(); showTitle(); if (window.byProgress) window.byProgress(1, 1); requestAnimationFrame(frame); };

// Test-API
window.__BY = {
  G, save,
  setAuto(v) { G.auto = v; },
  glanz(n) { save.glanz += n; persist(); }, unlock(n) { save.diffMax = n; persist(); showTitle(); }, pet(k) { givePet(k); }, give2(k, n) { applyPU(k); }, setPlat(id) { save.plats[id] = save.plats[id] || 1; save.platSel = id; persist(); }, victory() { victory(); }, coins(n) { for (let i = 0; i < n; i++) dropCoin(90, 120); }, relic(k) { giveRelic(k); }, relicChoice() { relicChoice('Test', () => {}); },
  pat(p, k = 'seed') { const e = G.room.enemies.find((x) => !x.dead); if (e) shotPattern(e, p, k, 70); },
  start(mk = 'nib') { save.unlocked[mk] = true; newRun(BASE_BY[mk]); },
  newRunG(g) { newRun(g); }, platShop: () => { shopTab = 'p'; openMarbleShop(); }, PLAT_BY, FXC, shop: () => openMarbleShop(), title: () => showTitle(), map: () => showMap(), fuse, BASE_BY, kiste: () => openKiste(), fusion: () => openFusion(), werk: () => openWerkstatt(), buch: () => openBuch(), FZ, initMeta,
  sim(sec, dt = 1 / 60) { for (let t = 0; t < sec; t += dt) step(dt); return { mode: G.mode, floor: G.run && G.run.floor, hearts: G.run && G.run.hearts, enemies: G.room && G.room.enemies.length, last: G.lastResult }; },
  give(k, n = 1) { for (let i = 0; i < n; i++) applyPU(k); },
};
Object.assign(window.__BY, { room: (t) => startRoom(t), choice: () => puChoice('Raum geschafft!', 'Wähle 1 von 3 Power-ups', 'common', () => {}), shop: () => { closeDialog(); G.run.coins = 140; openShop(); } });
Object.assign(window.__BY, { chapter: (c) => { G.run.chapter = c; G.run.map = genMap(); buildBg(c); }, room2: (t, ev) => startRoom(t, ev) });
