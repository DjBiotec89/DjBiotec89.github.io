// WildNutz – wood, paper and gold: the frames of the whole interface as small pixel pictures (nine-slice), drawn once at start,
// plus the settings panel. No image files, so the look stays in one place.
(function () {
  'use strict';
  const root = document.documentElement.style;
  const hash = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  // n: size, c: edge size; fn(x, y, d) -> colour or null; d = distance to the edge with clipped corners
  function slice(name, n, fn) { const cv = document.createElement('canvas'); cv.width = cv.height = n; const g = cv.getContext('2d'); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const X = Math.min(x, n - 1 - x), Y = Math.min(y, n - 1 - y); if (X + Y < 3) continue; const d = Math.min(X, Y, X + Y - 3), c = fn(x, y, d, X, Y); if (c) { g.fillStyle = c; g.fillRect(x, y, 1, 1); } } root.setProperty(name, 'url(' + cv.toDataURL() + ')'); }
  const wood = (x, y) => { const v = Math.sin(y * 1.9 + Math.sin(x * 0.35) * 0.8) + hash(x >> 2, y) * 0.7; return v > 1 ? '#96603a' : v > 0 ? '#865230' : v > -0.8 ? '#7a4828' : '#6c3e22'; };
  const nail = (X, Y) => X >= 3 && X <= 4 && Y >= 3 && Y <= 4 ? (X + Y < 8 ? '#ffe9a0' : '#c98f2a') : null;
  slice('--wood', 24, (x, y, d, X, Y) => d < 1 ? '#2a160c' : nail(X, Y) || (d < 2 ? (y < 12 ? '#b9824a' : '#5a3018') : wood(x, y)));
  slice('--gold9', 24, (x, y, d, X, Y) => d < 1 ? '#4a2410' : d < 2 ? (y < 12 ? '#fff3b0' : '#b06a18') : y > 19 ? '#d08a24' : y < 5 ? '#ffe28a' : hash(x >> 2, y) > 0.8 ? '#ffd766' : '#ffcd50');
  slice('--green9', 24, (x, y, d) => d < 1 ? '#173a1c' : d < 2 ? (y < 12 ? '#e2ffc0' : '#3a8a3c') : y > 19 ? '#5cb850' : '#92e070');
  const paper = (x, y) => { const v = hash(x >> 1, y >> 1); return v > 0.97 ? '#efdcb0' : v > 0.9 ? '#f5e4bd' : '#f8e9c6'; };
  slice('--paper', 30, (x, y, d, X, Y) => d < 1 ? '#5a3218' : d < 2 ? '#b9824a' : d < 3 ? '#fffbe8' : paper(x, y));
  slice('--board', 42, (x, y, d, X, Y) => { if (d < 1) return '#1c0e08'; const nl = X >= 5 && X <= 7 && Y >= 5 && Y <= 7 ? (X + Y < 12 ? '#fff3b0' : X + Y < 14 ? '#ffcd50' : '#b06a18') : null; if (nl) return nl; if (d < 2) return y < 21 ? '#c98f56' : '#5a3018'; if (d < 10) return wood(x, y); if (d < 11) return '#2a160c'; if (d < 12) return '#d8a040'; if (d < 13) return '#2a160c'; return hash(x >> 1, y >> 2) > 0.6 ? '#33221a' : '#2e1e17'; });
  { const c = document.createElement('canvas'); c.width = 160; c.height = 60; const g = c.getContext('2d'); for (let y = 0; y < 60; y++) for (let x = 0; x < 160; x++) { const b = Math.floor(y / 20), j = (x + [0, 97, 46][b]) % 160, r = y % 20; g.fillStyle = r === 19 ? '#24120a' : r === 18 ? '#4a2816' : r === 0 ? '#8f5c36' : j === 0 ? '#2e180e' : j === 1 ? '#8a5834' : (j === 5 || j === 156) && (r === 5 || r === 14) ? '#d8a040' : ['#6c3e24', '#744428', '#683a22'][b]; g.fillRect(x, y, 1, 1); if (r > 1 && r < 18 && hash(x >> 4, y * 7 + b) > 0.72) { g.fillStyle = hash(x >> 3, y) > 0.5 ? '#7e4c2c' : '#5e341e'; g.fillRect(x, y, 1, 1); } } root.setProperty('--plank', 'url(' + c.toDataURL() + ')'); }      // dashboard of the title screen
  // cards: paper with a frame in the colour of the rarity; the rarer, the richer the corners
  [['#a89a88', '#cfc4b4'], ['#4fae52', '#a4ea78'], ['#3f86e8', '#8fc4ff'], ['#9463e0', '#d0b4ff'], ['#f0a020', '#ffe88a'], ['#e8408c', '#ffb0d8']].forEach((c, k) => slice('--card' + k, 36, (x, y, d, X, Y) => {
    if (d < 1) return '#3a1c10'; const gem = Math.abs(X - 6) + Math.abs(Y - 6); if (k >= 2 && gem < 4) return gem < 1 ? '#ffffff' : gem < 2 ? c[1] : gem < 3 ? c[0] : '#3a1c10';
    if (d < 5) return k === 5 && ((x + y) >> 2) % 3 === 0 ? '#8a5cf0' : d < 2 ? c[1] : y > 18 && d < 3 ? c[0] : (x + y) % 9 === 0 && k >= 3 ? c[1] : c[0]; if (d < 6) return '#3a1c10'; if (d < 7) return '#fffbe8'; return paper(x, y); }));

  // ================================================================ settings
  const ROWS = [
    ['Ton', [['mus', 'Musik', '', 0, 100, 5], ['sfx', 'Effekte', '', 0, 100, 5]]],
    ['Bild', [['shake', 'Bildwackeln', 'Kleine Stösse bei Treffern'], ['calm', 'Ruhige Bewegung', 'Weniger Bewegung, keine Zeitlupen-Effekte'], ['lowpart', 'Weniger Teilchen', 'Hilft auch älteren Handys'], ['noflash', 'Keine Lichtblitze', ''], ['cb', 'Kugeln mit Kontrastrand', 'Gegnerkugeln bekommen einen weiss-schwarzen Rand'], ['dmg', 'Schadenszahlen', ''], ['q', 'Grafik', '', ['Automatisch', 'Hoch', 'Sparsam']]]],
    ['Steuerung', [['sens', 'Empfindlichkeit beim Ziehen', '', 60, 160, 5], ['left', 'Linkshänder', 'Knöpfe auf die linke Seite'], ['bsize', 'Knopfgrösse', '', 80, 140, 5], ['bup', 'Knöpfe höher setzen', '', 0, 120, 10]]]
  ];
  window.addEventListener('DOMContentLoaded', () => {
    const F = window.FLITZ, $ = id => document.getElementById(id), S = F && F.save; if (!F) return; const body = $('setBody'), box = $('settings'); let back = null;
    function draw() {
      body.innerHTML = ''; ROWS.forEach(g => { const h = document.createElement('p'); h.className = 'setH'; h.textContent = g[0]; body.appendChild(h);
        g[1].forEach(r => { const row = document.createElement('label'); row.className = 'setRow'; const t = document.createElement('span'); t.textContent = r[1]; if (r[2]) { const s = document.createElement('small'); s.textContent = r[2]; t.appendChild(s); } row.appendChild(t); let c; const v = S.set[r[0]];
          if (typeof r[3] === 'number') { c = document.createElement('input'); c.type = 'range'; c.min = r[3]; c.max = r[4]; c.step = r[5]; c.value = v; c.addEventListener('input', () => { S.set[r[0]] = +c.value; F.applySet(); }); c.addEventListener('change', () => F.persist()); }
          else { const opt = r[3] || ['Aus', 'Ein']; c = document.createElement('button'); c.type = 'button'; const lab = () => { const i = +S.set[r[0]]; c.textContent = opt[i]; c.className = 'btn sw' + (i ? '' : ' ghost'); }; lab(); c.addEventListener('click', e => { e.preventDefault(); S.set[r[0]] = r[3] ? (S.set[r[0]] + 1) % opt.length : !S.set[r[0]]; lab(); F.applySet(); F.persist(); }); }
          c.setAttribute('aria-label', r[1]); c.dataset.set = r[0]; row.appendChild(c); body.appendChild(row); }); });
      const p = document.createElement('p'); p.className = 'setH'; p.textContent = 'Steuerung im Flug'; body.appendChild(p); const q = document.createElement('p'); q.className = 'setHelp'; q.textContent = 'Ziehen oder Pfeiltasten: fliegen. Geschossen wird von selbst. Spezial: grosser Knopf oder X. Ausweichen: kleiner Knopf, zweiter Finger, C oder Shift.'; body.appendChild(q);
      if (F.state() !== 'menu') return;                     // starting over is only possible from the menu, and only with a second tap
      const h = document.createElement('p'); h.className = 'setH'; h.textContent = 'Spielstand'; body.appendChild(h);
      const line = (t, small, label, ask, fn) => { const row = document.createElement('div'); row.className = 'setRow'; const s = document.createElement('span'); s.textContent = t; const m = document.createElement('small'); m.textContent = small; s.appendChild(m); const c = document.createElement('button'); c.type = 'button'; c.className = 'btn sw ghost'; c.textContent = label; let sure = 0; c.addEventListener('click', () => { if (!sure) { sure = setTimeout(() => { sure = 0; c.textContent = label; c.classList.add('ghost'); }, 4000); c.textContent = ask; c.classList.remove('ghost'); return; } clearTimeout(sure); close(); fn(); }); row.append(s, c); body.appendChild(row); };
      line('Neu anfangen', 'Wie ein neuer Spieler. Der alte Spielstand wird aufbewahrt.', 'Löschen', 'Wirklich?', () => F.resetSave());
      if (F.hasBackup()) line('Alten Spielstand holen', 'Ersetzt den jetzigen.', 'Holen', 'Wirklich?', () => F.restoreSave());
    }
    const open = e => { back = e && e.currentTarget; draw(); box.classList.add('on'); $('btnSetClose').focus({ preventScroll: true }); }, close = () => { box.classList.remove('on'); if (back) back.focus({ preventScroll: true }); };
    ['btnSet', 'btnSet2'].forEach(i => $(i).addEventListener('click', open)); $('btnSetClose').addEventListener('click', close); addEventListener('keydown', e => { if (e.code === 'Escape' && box.classList.contains('on')) { close(); e.stopImmediatePropagation(); } }, true);
    $('ebIcon').src = F.icon('ic_evade'); $('gearIcon').src = F.icon('ic_gear');
  });
})();
