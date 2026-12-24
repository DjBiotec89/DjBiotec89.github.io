// One reusable pixel layer below all characters. Cosmetic motion never rolls
// gameplay RNG (notably, daily runs replace Math.random with a seeded stream).
import { LW, LH, canvasTex, quad, FXQ } from './pixel.js';

const palettes = [
  ['#2f664d', '#cafa77', '#fff6bd'], ['#12417a', '#70efff', '#e7fdff'],
  ['#492754', '#f99254', '#ffdfa5'], ['#354e80', '#b9edff', '#ffffff'],
  ['#76265e', '#ff92b7', '#ffea97'], ['#38234d', '#b392ff', '#fff7ac'],
];
const layer = document.createElement('canvas');
layer.width = LW; layer.height = LH;
const ctx = layer.getContext('2d');
const texture = canvasTex(layer);
const plane = quad(texture, 0, 0, LW, LH, 2);
const round = Math.round;
const wrap = (x, size) => ((x % size) + size) % size;
function rect(x, y, w, h, color, a) {
  ctx.globalAlpha = a;
  ctx.fillStyle = color;
  ctx.fillRect(round(x), round(y), w, h);
}
function star(x, y, color, a) {
  rect(x - 1, y, 3, 1, color, a); rect(x, y - 1, 1, 3, color, a);
}
function shadow(x, y, r) {
  rect(x - r, y, r * 2, 1, '#231835', 0.24);
  rect(x - r + 2, y + 1, r * 2 - 4, 1, '#231835', 0.14);
}
function atmosphere(bi, t, focus, reduced, drive) {
  const [dark, accent, light] = palettes[bi];
  // Graduated banks at the walls. Two depths of drifting pixel motifs.
  for (let i = 0; i < 4; i++) {
    const a = (4 - i) * 0.045;
    rect(8 + i * 2, 19, 2, 247, dark, a);
    rect(170 - i * 2, 19, 2, 247, dark, a);
    rect(8, 19 + i * 3, 164, 3, dark, a);
  }
  if (reduced) return;
  for (let i = 0; i < (FXQ.low ? 12 : 28); i++) {
    const near = i % 3 === 0, speed = near ? 8 : 3;
    const vertical = bi === 1 || bi === 2 ? -1 : 1;
    const y = 22 + wrap(i * 71 + t * speed * vertical, 237);
    const x = 12 + wrap(i * 59 + Math.sin(i * 11 + t * 0.8) * 6 + focus * (near ? 4 : 1) + (bi === 3 ? t * 16 : 0), 155);
    const a = 0.38 + 0.2 * Math.cos(t * 2 + i);
    if (!near) rect(x, y, 1, 1, light, a);
    else if (bi === 0) {
      rect(x, y, 2, 1, accent, a); rect(x + Math.sign(Math.sin(t + i)), y + 1, 2, 1, dark, a * 0.6);
    } else if (bi === 1) {
      rect(x, y, 2, 1, light, a); rect(x - 1, y + 1, 1, 2, light, a); rect(x, y + 3, 2, 1, accent, a);
    } else if (bi === 2) rect(x, y, 1, 3, accent, a);
    else if (bi === 3) rect(x, y, 5, 1, light, a);
    else if (bi === 4) rect(x, y, 2, 2, i % 2 ? accent : light, a);
    else star(x, y, light, a);
  }
  if (drive) {
    for (let i = 0; i < 16; i++) {
      const y = 22 + wrap(16 * i - t * 65, 235);
      rect(6, y, 2, 8, '#ffd45c', 0.95); rect(172, y, 2, 8, '#ffd45c', 0.95);
    }
  }
}
export function pulse(room, x, y, color, size, duration = 0.24) {
  if (room.pulses.length >= (FXQ.low ? 5 : 12)) room.pulses.shift();
  room.pulses.push({ x, y, color, size, duration, start: room.t });
}
function trail(b, room, color, reduced) {
  const points = room.trail;
  if (b.caught || reduced) { points.length = 0; return; }
  const last = points[points.length - 1];
  if (last && Math.hypot(b.x - last.x, b.y - last.y) > 42) points.length = 0;
  if (!last || last.t !== room.t) points.push({ x: b.x, y: b.y, t: room.t });
  const m = room.mom, maxAge = 0.07 + m * 0.009;
  while (points.length > 24 || points.length && room.t - points[0].t > maxAge) points.shift();
  const hot = room.drive ? '#fff5ac' : m >= 10 ? '#e38aff' : m >= 7 ? '#7efbff' : '#fff9cc';
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b2 = points[i];
    const f = 1 - (room.t - b2.t) / maxAge;
    const n = Math.ceil(Math.hypot(b2.x - a.x, b2.y - a.y) / 2);
    for (let j = 0; j < n; j++) {
      const x = a.x + (b2.x - a.x) * j / n, y = a.y + (b2.y - a.y) * j / n;
      const w = round(f * (room.drive ? 4 : m >= 4 ? 3 : 2));
      rect(x - w, y - w, 2 * w + 1, 2 * w + 1, room.drive ? '#ff882d' : color, f * 0.44);
      if (m >= 1) rect(x, y, 1, 2, hot, f);
      if (m >= 7 && j === 0) rect(x + (i % 2 ? 2 : -2), y, 2, 1, hot, f);
    }
  }
  if (m >= 4) {
    for (let i = 0; i < (room.drive ? 6 : 3); i++) {
      const a = i * 2.4 + room.t * 7;
      star(b.x + Math.cos(a) * (b.r + 3), b.y + Math.sin(a) * (b.r + 3), hot, 0.9);
    }
  }
}
export function paintField(G, demo, biome, color, reduced, contrast) {
  const r = G.room, title = G.mode === 'title';
  plane.visible = title || (G.mode === 'play' && !!r);
  if (!plane.visible || G.paused || G.dialog) return;
  const b = title ? demo.ball : r.balls.find(v => v.main);
  if (!b) return;
  ctx.clearRect(0, 0, LW, LH);
  const t = title ? G.t : r.t;
  atmosphere(biome, t, (b.x - 90) / 90, reduced, !title && r.drive);
  if (title) {
    for (const e of demo.en) if (e.alive) shadow(e.x + Math.sin(e.t * 1.2) * 4, e.y + 8, 6);
    shadow(demo.px, 208, 15);
  } else {
    for (const e of r.enemies) if (!e.dead && !e.ghost) shadow(e.x, e.y + (e.boss ? 22 : 8), e.boss ? 16 : 6);
    shadow(r.plat.x, 262, round(r.plat.w / 2));
    trail(b, r, color, reduced);
    if (contrast) for (const s of r.shots) if (s.enemy) {
      for (const sign of [-1, 1]) rect(s.x + 5 * sign, s.y - 2, 1, 5, '#221333', 1);
      rect(s.x - 2, s.y - 5, 5, 1, '#221333', 1);
      rect(s.x - 2, s.y + 4, 5, 2, '#fffedd', 1);
    }
    for (let j = r.pulses.length - 1; j >= 0; j--) {
      const p = r.pulses[j], k = (t - p.start) / p.duration;
      if (k >= 1) { r.pulses.splice(j, 1); continue; }
      if (reduced) continue;
      const radius = p.size * (1 - (1 - k) ** 3);
      for (let i = 0; i < 16; i++) {
        const a = i * Math.PI / 8;
        rect(p.x + Math.cos(a) * radius, p.y + Math.sin(a) * radius, 2, 2, p.color, 1 - k);
      }
    }
  }
  texture.needsUpdate = true;
}
