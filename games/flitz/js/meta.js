// FLITZ – meta layer: hub (start, world map, hangar, workshop, missions, collection), result / fail screens and the pause panel.
// Builds only on the public window.FLITZ API of js/game.js. All texts Hochdeutsch with Swiss spelling.
(function () {
  'use strict';
  const F = window.FLITZ; if (!F) return;
  const C = F.CONTENT, S = F.save;
  const $ = id => document.getElementById(id);
  const sfx = (n, a) => { try { if (window.SND) window.SND.sfx(n, a); } catch (e) {} };
  const sndInit = () => { try { if (window.SND) window.SND.init(); } catch (e) {} };
  const ic = n => F.icon(n);
  const img = (n, cls) => '<img src="' + ic(n) + '" alt=""' + (cls ? ' class="' + cls + '"' : '') + '>';
  const reduced = () => { try { return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; } };
  const lowFx = () => S.fx === false || reduced();
  const up = id => S.upgrades[id] | 0;
  const pct = (a, b) => Math.max(0, Math.min(100, Math.round(a / Math.max(1, b) * 100)));
  const fmtTime = s => { const m = Math.floor(s / 60), r = Math.floor(s % 60); return m + ':' + (r < 10 ? '0' : '') + r; };
  const plural = (n, one, many) => n + ' ' + (n === 1 ? one : many);
  const curPlane = () => (F.planeOpen(S.plane) ? S.plane | 0 : 0);
  const curPilot = () => (S.pilots[S.pilot] ? S.pilot | 0 : 0);
  const planeFrame = (k, p) => 'pl_' + k + '_' + p + '_0';
  function restart(el, cls) { if (!el) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function nextStage() { let i = 0; while (i + 1 < C.STAGES.length && F.stageOpen(i + 1)) i++; return i; }
  function clears() { let n = 0; for (const k in S.stages) if (S.stages[k] && S.stages[k].done) n++; return n; }

  // ---------------------------------------------------------------- numbers that count up
  function countTo(el, from, to, ms, fmt) {
    fmt = fmt || (v => v);
    if (el._ct) clearInterval(el._ct);
    if (lowFx() || from === to || ms <= 0) { el.textContent = fmt(to); return; }
    const t0 = Date.now();
    el._ct = setInterval(() => {
      const k = Math.min(1, (Date.now() - t0) / ms);
      el.textContent = fmt(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))));
      if (k >= 1) { clearInterval(el._ct); el._ct = 0; }
    }, 30);
  }
  let balShown = S.acorns;
  function wallet() {
    $('balIcon').src = ic('acorn'); $('starIcon').src = ic('gold');
    if (balShown !== S.acorns) { countTo($('balN'), balShown, S.acorns, 600); restart($('mAcorns'), 'bump'); balShown = S.acorns; }
    else if (!$('balN')._ct) $('balN').textContent = S.acorns;
    $('starN').textContent = F.totalStars() + '/' + C.STAGES.length * 3;
  }
  // little acorns flying from a button into the wallet
  function flyAcorns(fromEl, n) {
    if (lowFx() || !fromEl || !fromEl.getBoundingClientRect) return;
    const a = fromEl.getBoundingClientRect(), b = $('mAcorns').getBoundingClientRect();
    if (!a.width || !b.width) return;
    n = Math.max(3, Math.min(9, n | 0));
    for (let i = 0; i < n; i++) {
      const e = document.createElement('img'); e.className = 'fly'; e.src = ic('acorn'); e.alt = '';
      const x0 = a.left + a.width / 2 - 11 + (Math.random() - 0.5) * 30, y0 = a.top + a.height / 2 - 11 + (Math.random() - 0.5) * 16, x1 = b.left + 4, y1 = b.top + 2;
      e.style.transform = 'translate(' + x0 + 'px,' + y0 + 'px)';
      document.body.appendChild(e);
      if (!e.animate) { e.remove(); continue; }
      const an = e.animate([{ transform: 'translate(' + x0 + 'px,' + y0 + 'px) scale(1.3)' }, { transform: 'translate(' + ((x0 + x1) / 2) + 'px,' + (Math.min(y0, y1) - 40) + 'px) scale(1.5)', offset: 0.45 }, { transform: 'translate(' + x1 + 'px,' + y1 + 'px) scale(.8)' }],
        { duration: 520 + i * 60, delay: i * 45, easing: 'ease-in', fill: 'both' });
      an.onfinish = an.oncancel = () => e.remove();
      setTimeout(() => { if (e.parentNode) e.remove(); }, 1600);
    }
  }

  // ---------------------------------------------------------------- goals (home + result screens)
  // rows: [{icon, text, have, need, ready, go}]
  function goalData(next) {
    const rows = [], ms = F.missions().filter(m => m.done && !m.claimed);
    if (ms.length) { let sum = 0; ms.forEach(m => { sum += m.reward; }); rows.push({ icon: 'acorn', text: plural(ms.length, 'Auftrag', 'Aufträge') + ' abholbereit: +' + sum + ' Eicheln', ready: true, go: 'missions' }); }
    const b = next.buy;
    if (b) {
      const icn = b.kind === 'pilot' ? 'pilot' + b.id : (C.UPGRADES.find(u => u.id === b.id) || {}).icon || 'acorn';
      if (b.missing <= 0) rows.push({ icon: icn, text: 'Jetzt kaufbar: ' + b.name + ' (' + b.cost + ')', ready: true, go: b.kind === 'pilot' ? 'hangar' : 'shop' });
      else rows.push({ icon: icn, text: 'Noch ' + plural(b.missing, 'Eichel', 'Eicheln') + ' bis ' + b.name, have: b.have, need: b.cost, go: b.kind === 'pilot' ? 'hangar' : 'shop' });
    }
    const p = next.pilot;
    if (p && !(b && b.kind === 'pilot' && b.id === p.id)) {
      if (p.missing <= 0) rows.push({ icon: 'pilot' + p.id, text: 'Pilot ' + p.name + ' wartet im Hangar! (' + p.cost + ')', ready: true, go: 'hangar' });
      else rows.push({ icon: 'pilot' + p.id, text: 'Noch ' + plural(p.missing, 'Eichel', 'Eicheln') + ' bis Pilot ' + p.name, have: p.have, need: p.cost, go: 'hangar' });
    }
    const pl = next.plane;
    if (pl) rows.push({ icon: 'gold', text: 'Noch ' + plural(pl.missing, 'Goldeichel', 'Goldeicheln') + ' bis ' + pl.name, have: pl.have, need: pl.stars, go: 'map', g: true });
    if (!rows.length) rows.push({ icon: 'star1', text: 'Alles freigeschaltet. Du bist ein grosser Held!', ready: true, go: 'map' });
    return rows;
  }
  // gained: acorns earned just now (result screens animate the bar from the old value)
  function goalHtml(rows, gained, cls) {
    return rows.map(r => {
      if (r.ready) return '<button type="button" class="goal rdy ' + (cls || '') + '" data-go="' + r.go + '">' + img(r.icon) + '<span>' + r.text + '</span></button>';
      const w1 = pct(r.have, r.need), w0 = gained && !r.g ? pct(Math.max(0, r.have - gained), r.need) : w1;
      return '<button type="button" class="goal ' + (cls || '') + '" data-go="' + r.go + '">' + img(r.icon) + '<span>' + r.text + '</span><span class="bar' + (r.g ? ' g' : '') + '"><i style="width:' + w0 + '%" data-w="' + w1 + '"></i></span></button>';
    }).join('');
  }

  // ---------------------------------------------------------------- hub navigation
  const TABS = { home: '', map: 'Weltkarte', hangar: 'Hangar', shop: 'Werkstatt', missions: 'Aufträge', codex: 'Sammlung' };
  let tab = 'home', busy = false;
  function go(t, silent) {
    if (!TABS.hasOwnProperty(t)) t = 'home';
    closeSheet(); $('guns').classList.remove('on');
    const changed = t !== tab; tab = t;
    Object.keys(TABS).forEach(k => $('scr-' + k).classList.toggle('on', k === t));
    document.querySelectorAll('#nav .tab').forEach(b => { const on = b.dataset.tab === t || (t === 'codex' && b.dataset.tab === 'home'); b.classList.toggle('on', on); if (on) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
    $('hubTitle').textContent = TABS[t]; $('title').classList.toggle('ttl', t === 'home');
    if (changed) $('scr-' + t).scrollTop = 0;
    if (!silent && changed) sfx('ui');
    render(); if (t === 'map' && changed) { const n = document.querySelector('#stages .node.cur'); if (n) { const c = n.closest('.wc'), sc = $('scr-map'); sc.scrollTop = Math.max(0, c.offsetTop - 60); } }      // ten worlds: jump to the current one
  }
  function badges() {
    const ms = F.missions().filter(m => m.done && !m.claimed).length;
    let shop = 0; C.UPGRADES.forEach(u => { const l = up(u.id); if (l < u.max && S.acorns >= u.cost[l]) shop++; });
    let hang = 0; C.PILOTS.forEach(p => { if (!S.pilots[p.id] && S.acorns >= p.cost) hang++; });
    const set = (t, n) => { const d = document.querySelector('#nav .tab[data-tab="' + t + '"] .dot'); if (!d) return; d.textContent = n > 0 ? (n > 9 ? '9+' : n) : ''; d.classList.toggle('on', n > 0); };
    set('shop', shop); set('hangar', hang); set('missions', ms); set('home', 0); set('map', 0);
    const ti = { home: 'pilot' + curPilot(), map: 'star1', hangar: planeFrame(curPlane(), curPilot()), shop: 'ic_power', missions: 'acorn' };
    document.querySelectorAll('#nav .tab').forEach(b => { const i = b.querySelector('img'), src = ic(ti[b.dataset.tab]); if (i.src !== src) i.src = src; });
  }
  function render() {
    document.body.classList.toggle('lowfx', S.fx === false);
    wallet(); badges();
    if (tab === 'home') renderHome(); else if (tab === 'map') renderMap(); else if (tab === 'hangar') renderHangar();
    else if (tab === 'shop') renderShop(); else if (tab === 'missions') renderMissions(); else if (tab === 'codex') renderCodex();
  }

  // ---------------------------------------------------------------- home
  const crewDisplay = (k, p) => '<span class="crewDisplay"><img class="pl" data-pl="pl_' + k + '_' + p + '_" src="' + ic(planeFrame(k, p)) + '" alt=""></span>';

  // The hero on the start and hangar screens is alive: turning propeller, blinking, a happy face now and then.
  setInterval(() => {
    if (document.hidden || F.state() !== 'menu' || (tab !== 'home' && tab !== 'hangar') || lowFx()) return;
    const t = performance.now(), b = t % 5200, pose = b > 1500 && b < 1640 || b > 3900 && b < 4030 ? 'pose1_' : b > 4030 ? 'pose2_' : '', pr = Math.floor(t / 90) % 2;
    $('scr-' + tab).querySelectorAll('[data-pl]').forEach(el => { const n = el.dataset.pl + pose + pr; if (el.dataset.f !== n) { el.src = ic(n); el.dataset.f = n; } });
  }, 65);
  function renderHome() {
    const k = curPlane(), p = curPilot(), PL = C.PLANES[k], PI = C.PILOTS[p], i = nextStage(), st = C.STAGES[i], all = clears() >= C.STAGES.length;
    const guns = Object.keys(C.POWERUPS).filter(q => C.POWERUPS[q].cat === 'w' && F.gunOpen(q)).length; void PL; void PI;
    $('playTxt').textContent = all ? 'Nochmal fliegen' : clears() || (S.stats.runs | 0) ? 'Weiterfliegen' : 'Losfliegen'; $('playSub').textContent = st.code + ' ' + st.name; $('playIcon').src = ic('pilot' + p);
    $('homeGun').innerHTML = guns > 1 ? gunRow() : ''; $('btnEndless').hidden = !F.endlessOpen(); $('homeRow').hidden = guns < 2 && !F.endlessOpen();
    $('goal').innerHTML = goalHtml(goalData(F.next()).slice(0, 1), 0, '');       // only the nearest goal: the title stays calm
  }

  // ---------------------------------------------------------------- world map
  function starsHtml(n, a, b) { let h = ''; for (let i = 0; i < 3; i++) h += img(i < n ? (a || 'star1') : (b || 'star0')); return h; }
  function renderMap() {
    const cur = nextStage(), curOpen = !(S.stages[cur] && S.stages[cur].done);
    const eo = F.endlessOpen(), er = S.endless; let h = '<div class="card wc endl' + (eo ? '' : ' lock') + '"><button type="button" id="endlGo" class="endb">' + img(eo ? 'fx_tornado0' : 'lock') + '<span><b>Endlos-Flug</b><small>' + (eo ? 'Durch alle Welten, so weit du kommst. Zufällige Gegner, nach jeder Etappe ein Boss.' : 'Schaffe Stufe ' + C.STAGES[C.STAGES.length - 1].code + ', dann geht die Reise ohne Ende los.') + '</small>' + (eo && er.dist ? '<small class="gold">Rekord: ' + er.dist.toLocaleString('de-CH') + ' m · ' + er.legs + (er.legs === 1 ? ' Etappe' : ' Etappen') + '</small>' : '') + '</span></button></div>';
    C.WORLDS.forEach((W, wi) => {
      const open = F.stageOpen(wi * 4), boss = C.BOSSES[W.boss];
      let got = 0; for (let k = 0; k < 4; k++) { const r = S.stages[wi * 4 + k]; if (r) got += r.stars | 0; }
      const prev = wi > 0 ? C.BOSSES[C.WORLDS[wi - 1].boss].name.replace(/^der /, 'den ') : '';
      h += '<div class="card wc ' + W.theme + (open ? '' : ' lock') + '"><div class="wh">' + img(boss.f + '0') + '<span><b>' + (wi + 1) + ' ' + W.name + '</b><small>' + (open ? W.desc : 'Besiege zuerst ' + prev + '.') + '</small>' +
        '<span class="st">' + img('gold') + got + '/12</span></span></div><div class="nodes">';
      for (let k = 0; k < 4; k++) {
        const i = wi * 4 + k, st = C.STAGES[i], o = F.stageOpen(i), rec = S.stages[i], isCur = o && i === cur && curOpen;
        h += '<button type="button" class="node sbtn' + (st.boss ? ' boss' : '') + (o ? '' : ' lock') + (isCur ? ' cur' : '') + '" data-i="' + i + '" aria-label="Stufe ' + st.code + ' ' + st.name + (o ? '' : ' (gesperrt)') + '">' +
          (st.boss ? '<i class="pin">BOSS</i>' : isCur ? '<i class="pin">NEU</i>' : '') + '<b>' + st.code + '</b>' +
          (o ? '<span class="s3">' + starsHtml(rec ? rec.stars | 0 : 0) + '</span><small>' + (rec && rec.best ? fmtTime(rec.best) : '–:––') + '</small>' : img('lock')) + '</button>';
      }
      h += '</div></div>';
    });
    $('stages').innerHTML = h;
    if (fresh >= 0) { const n = document.querySelector('#stages .node[data-i="' + fresh + '"]'); if (n && !lowFx()) { n.classList.add('fresh'); n.insertAdjacentHTML('beforeend', '<span class="fl">' + img('lock') + '</span>'); setTimeout(() => sfx('unlock'), 620); } fresh = -1; }      // the lock springs off the newly opened stage
  }
  // ---------------------------------------------------------------- main weapon: chosen before the flight
  const unlockText = id => { const k = C.OPENAT[id]; return k < 0 ? '' : 'Stufe ' + C.STAGES[k].code + ' schaffen'; };
  function gunRow() { const g = C.POWERUPS[F.gun()]; return '<button type="button" class="gunrow" data-guns="1">' + img('cap_' + g.id) + '<span><small>Deine Waffe</small><b>' + g.name + '</b></span><u>Wechseln</u></button>'; }
  let gunFrom = null;
  function renderGuns() {
    const cur = F.gun(), list = Object.keys(C.POWERUPS).map(k => C.POWERUPS[k]).filter(p => p.cat === 'w').sort((a, b) => C.OPENAT[a.id] - C.OPENAT[b.id]), g = C.POWERUPS[cur];
    $('gunsInfo').textContent = list.filter(q => F.pickOpen(q.id)).length + '/' + list.length;
    $('gunsNow').innerHTML = img('cap_' + cur) + '<span><b>' + g.name + '</b><span class="tx">' + g.desc + '</span></span>';
    $('gunsList').innerHTML = list.map(q => { const o = F.gunOpen(q.id); return '<button type="button" class="card gtile' + (q.id === cur ? ' sel' : '') + (o ? '' : ' shut') + '" data-id="' + q.id + '" aria-pressed="' + (q.id === cur) + '">' + img('cap_' + q.id) + '<b>' + q.name + '</b>' + (o ? (F.pickOpen(q.id) ? '' : '<span class="tx">von deinem Flugzeug</span>') : '<span class="tx">' + img('lock') + unlockText(q.id).replace(' schaffen', '') + '</span>') + '</button>'; }).join('');
  }
  function openGuns(from) { gunFrom = from || null; renderGuns(); $('guns').classList.add('on'); $('gunsList').scrollTop = 0; $('gunsBack').focus({ preventScroll: true }); sfx('ui'); }
  function closeGuns() { if (!$('guns').classList.contains('on')) return; $('guns').classList.remove('on'); const r = document.querySelector('#sheet.on .gunrow'); if (r) r.outerHTML = gunRow(); render(); }
  function gunsClick(e) { const t = e.target.closest('.gtile'); if (!t) return; sndInit(); busy = true; const ok = F.select('weapon', t.dataset.id); busy = false; if (!ok) { restart(t, 'shake'); return; } const y = $('gunsList').scrollTop; renderGuns(); $('gunsList').scrollTop = y; restart($('gunsNow'), 'pop'); }

  let sheetStage = -1, sheetT = 0, sheetInvoker = null;
  function openSheet(i, invoker) {
    const st = C.STAGES[i], rec = S.stages[i], W = C.WORLDS[st.world], stars = rec ? rec.stars | 0 : 0;
    sheetStage = i; sheetT = Date.now(); sheetInvoker = invoker || null;
    $('sheetTitle').textContent = st.code + ' ' + st.name;
    let h = '<span class="tx">' + W.name + (st.boss ? ' · Endgegner-Stufe' : '') + '</span>';
    if (st.boss) h += img(C.BOSSES[st.boss].f + '0', 'bossimg');
    h += '<span class="s3">' + starsHtml(stars, 'gold', 'gold_e') + '</span><div class="kv">';
    h += '<span>Bestzeit</span><b>' + (rec && rec.best ? fmtTime(rec.best) : 'noch keine') + '</b>';
    if (rec && rec.score) h += '<span>Bester Stil</span><b>' + rec.score + ' Punkte</b>';
    h += '<span>Belohnung</span><b>+' + st.reward + ' Eicheln</b>';
    if (!(rec && rec.done)) h += '<span>' + (st.boss ? 'Erster Sieg' : 'Erstes Mal') + '</span><b>+' + st.first + ' Eicheln</b>';
    if (stars < 3) h += '<span>Alle 3 Goldeicheln</span><b>+' + st.star3 + ' Eicheln</b>';
    $('sheetBody').innerHTML = h + '</div>' + gunRow();
    $('sheet').classList.add('on'); $('sheetGo').focus({preventScroll:true}); sfx('ui');
  }
  function openEndless(invoker) {
    const er = S.endless; sheetStage = 'endless'; sheetT = Date.now(); sheetInvoker = invoker || null; $('sheetTitle').textContent = 'Endlos-Flug';
    $('sheetBody').innerHTML = '<span class="tx">Eine Reise durch alle Welten. Dein Flugzeug behält alles, was du unterwegs einsammelst. Nach jeder Etappe wartet ein Boss, danach gibt es ein Herz zurück.</span><div class="kv"><span>Weitester Flug</span><b>' + (er.dist ? er.dist.toLocaleString('de-CH') + ' m' : 'noch keiner') + '</b><span>Meiste Etappen</span><b>' + er.legs + '</b><span>Bester Stil</span><b>' + er.score.toLocaleString('de-CH') + ' Punkte</b></div>' + gunRow();
    $('sheet').classList.add('on'); $('sheetGo').focus({ preventScroll: true }); sfx('ui');
  }
  function closeSheet(restoreFocus = true) {
    sheetStage = -1; $('sheet').classList.remove('on');
    if (restoreFocus && sheetInvoker && sheetInvoker.isConnected) sheetInvoker.focus({preventScroll:true});
    sheetInvoker = null;
  }

  // ---------------------------------------------------------------- hangar
  function renderHangar() {
    const k = curPlane(), p = curPilot(), PL = C.PLANES[k], PI = C.PILOTS[p], ts = F.totalStars();
    $('hprev').innerHTML = '<div class="plate">' + crewDisplay(k, p) + '</div><b class="nm">' + PI.name + ' · ' + PL.name + '</b>' + gunRow() +
      '<span class="tx">' + PI.animal + ': ' + PI.desc + '</span><span class="tx">' + PL.name + ': ' + PL.desc + '</span>' +
      '<span class="skc"><span>' + img(PL.skill.icon) + 'Spezial: ' + PL.skill.name + '</span><span class="tx">' + PL.skill.desc + '</span></span>';
    $('planeInfo').textContent = C.PLANES.filter(q => F.planeOpen(q.id)).length + '/' + C.PLANES.length + ' · ' + ts + ' Goldeicheln';
    $('pilotInfo').textContent = S.pilots.filter(Boolean).length + '/' + C.PILOTS.length;
    $('planes').innerHTML = C.PLANES.slice().sort((a, b) => a.stars - b.stars).map(q => {
      const open = F.planeOpen(q.id), sel = q.id === k;
      return '<div class="card pcd plane' + (sel ? ' sel' : '') + (open ? '' : ' lock') + '" data-k="' + q.id + '">' + '<b>' + q.name + '</b>' + img(planeFrame(q.id, p)) +
        '<div class="inf"><span class="tx">' + q.desc + '</span></div>' +
        '<div class="skl">' + img(q.skill.icon) + '<span class="gold">Spezial: ' + q.skill.name + '</span><span class="tx">' + q.skill.desc + '</span></div>' +
        '<div class="ft">' + (open ? (sel ? '<span class="tag g">Gewählt</span>' : '<button type="button" class="btn ghost act">Wählen</button>')
          : img('lock') + '<span class="gold">' + ts + '/' + q.stars + ' Goldeicheln</span><span class="bar"><i style="width:' + pct(ts, q.stars) + '%"></i></span>') + '</div></div>';
    }).join('');
    $('pilots').innerHTML = C.PILOTS.map(q => {
      const own = !!S.pilots[q.id], sel = q.id === p, can = S.acorns >= q.cost;
      return '<div class="card pcd pilot' + (sel ? ' sel' : '') + '" data-k="' + q.id + '">' + img('pilot' + q.id) +
        '<div class="inf"><b>' + q.name + '</b><span class="gold">' + q.animal + '</span><span class="tx">' + q.desc + '</span></div>' +
        '<div class="ft">' + (own ? (sel ? '<span class="tag g">Gewählt</span>' : '<button type="button" class="btn ghost act">Wählen</button>')
          : (can ? '' : '<span class="tx">Noch ' + (q.cost - S.acorns) + '</span><span class="bar"><i style="width:' + pct(S.acorns, q.cost) + '%"></i></span>') +
            '<button type="button" class="btn act' + (can ? ' green' : ' poor') + '">Kaufen ' + q.cost + img('acorn') + '</button>') + '</div></div>';
    }).join('');
    renderWear();
  }
  // Garderobe: hats for the pilot, paint for the chosen plane. Looks only.
  function renderWear() {
    const k = curPlane(), p = curPilot(), tile = (kind, q, sel) => {
      const open = F.wearOpen(kind, q.id), can = S.acorns >= q.cost, pic = kind === 'hat' ? (q.id ? img('hat' + q.id) : img('pilot' + p)) : '<img src="' + ic('pl_' + k + '_' + p + '_0@' + S.hat + '.' + q.id) + '" alt="">';
      return '<button type="button" class="card wtile ' + kind + (sel ? ' sel' : '') + (open ? '' : ' shut') + '" data-kind="' + kind + '" data-k="' + q.id + '" aria-pressed="' + sel + '">' + pic + '<b>' + q.name + '</b>' +
        (sel ? '<span class="tag g">An</span>' : open ? '<span class="tx">Anziehen</span>' : q.boss ? '<span class="tx">' + img('lock') + 'Besiege ' + C.BOSSES[q.boss].name.replace(/^der /, 'den ') + '</span>' : '<span class="pr' + (can ? ' can' : '') + '">' + q.cost + img('acorn') + '</span>') + '</button>'; };
    const n = C.HATS.concat(C.PAINTS).filter(q => q.id).length, have = C.HATS.filter(q => q.id && F.wearOpen('hat', q.id)).length + C.PAINTS.filter(q => q.id && F.wearOpen('paint', q.id)).length;
    $('wearInfo').textContent = have + '/' + n; $('hats').innerHTML = C.HATS.map(q => tile('hat', q, S.hat === q.id)).join(''); $('paints').innerHTML = C.PAINTS.map(q => tile('paint', q, (S.paint[k] || 0) === q.id)).join('');
  }
  function wearClick(e) {
    const t = e.target.closest('.wtile'); if (!t) return; const kind = t.dataset.kind, k = +t.dataset.k; sndInit(); busy = true; let ok = true, bought = false;
    if (!F.wearOpen(kind, k)) ok = bought = F.buy(kind, k); if (ok) ok = F.select(kind, k); busy = false; if (!ok) { restart(t, 'shake'); return; }
    if (kind === 'paint') sfx('reward', 1); render(); restart($('hprev').querySelector('.pl'), 'pop'); if (bought) restart(document.querySelector('.wtile.' + kind + '[data-k="' + k + '"]'), 'pop'); if (bought && window.UNLOCK) window.UNLOCK.show([{ kind: kind, id: k }]);
  }
  function hangarClick(e) {
    const card = e.target.closest('.pcd'); if (!card) return;
    const k = +card.dataset.k, isPlane = card.classList.contains('plane'); sndInit(); busy = true;
    let ok = false, bought = false;
    if (isPlane) ok = k === curPlane() ? null : F.select('plane', k);
    else if (S.pilots[k]) ok = k === curPilot() ? null : F.select('pilot', k);
    else if (e.target.closest('.act')) { const r = e.target.closest('.act'); ok = F.buy('pilot', k); if (ok) { bought = true; F.select('pilot', k); window.UNLOCK && window.UNLOCK.show([{ kind: 'pilot', id: k }]); } else restart(r, 'shake'); }
    else ok = null;
    busy = false;
    if (ok === false) { restart(card, 'shake'); return; }
    if (ok === null) return;
    render();
    restart($('hprev').querySelector('.pl'), 'pop');
    if (bought) restart(document.querySelector('#pilots .pcd[data-k="' + k + '"]'), 'pop');
  }

  // ---------------------------------------------------------------- workshop
  function renderShop() {
    let lv = 0; C.UPGRADES.forEach(u => { lv += up(u.id); });
    $('shopInfo').textContent = lv + '/' + C.UPGRADES.length * 5 + ' Stufen';
    $('shop').innerHTML = C.UPGRADES.map(u => {
      const l = up(u.id), max = l >= u.max, can = !max && S.acorns >= u.cost[l];
      let pips = ''; for (let i = 0; i < u.max; i++) pips += '<i' + (i < l ? ' class="f"' : '') + '></i>';
      return '<div class="card ucd' + (max ? ' max sel' : '') + '" data-id="' + u.id + '">' + img(u.icon) + '<div class="inf"><b>' + u.name + '</b><div class="pips" aria-label="Stufe ' + l + ' von ' + u.max + '">' + pips + '</div></div>' +
        '<span class="tx">' + u.desc + '</span><span class="nx">' + (max ? 'Voll ausgebaut!' : 'Stufe ' + (l + 1) + ': ' + u.say(l + 1)) + '</span>' +
        (max ? '<span class="tag">Maximal</span>' : '<button type="button" class="btn act' + (can ? ' green' : ' poor') + '">' + (can ? 'Kaufen ' : 'Noch ' + (u.cost[l] - S.acorns) + ' · ') + u.cost[l] + img('acorn') + '</button>') + '</div>';
    }).join('');
  }
  function shopClick(e) {
    const b = e.target.closest('.act'), card = e.target.closest('.ucd'); if (!b || !card) return;
    const id = card.dataset.id; sndInit(); busy = true;
    const ok = F.buy('upgrade', id); busy = false;
    if (!ok) { restart(b, 'shake'); return; }
    render();
    const nc = document.querySelector('#shop .ucd[data-id="' + id + '"]');
    if (nc) { const f = nc.querySelectorAll('.pips i.f'); if (f.length) f[f.length - 1].classList.add('new'); restart(nc.querySelector('img'), 'pop'); }
  }

  // ---------------------------------------------------------------- missions
  function renderMissions() {
    const all = F.missions(), rank = m => (m.claimed ? 2 : m.done ? 0 : 1);
    const list = all.slice().sort((a, b) => (rank(a) - rank(b)) || (b.value / b.goal - a.value / a.goal));
    let open = 0, sum = 0; all.forEach(m => { if (m.done && !m.claimed) { open++; sum += m.reward; } });
    $('missInfo').textContent = all.filter(m => m.claimed).length + '/' + all.length + ' erledigt';
    const ca = $('btnClaimAll'); ca.style.display = open ? '' : 'none'; ca.innerHTML = 'Alle abholen +' + sum + img('acorn');
    $('missions').innerHTML = list.map(m => '<div class="card mcd' + (m.claimed ? ' got' : m.done ? ' done' : '') + '" data-id="' + m.id + '">' +
      '<div class="inf"><b>' + m.name + '</b><span class="tx">' + m.desc + '</span></div><span class="rw">+' + m.reward + img('acorn') + '</span>' +
      '<div class="pr"><span class="bar g"><i style="width:' + pct(m.value, m.goal) + '%"></i></span><span>' + m.value + '/' + m.goal + '</span>' +
      (m.claimed ? '<span class="tag v">Erledigt</span>' : m.done ? '<button type="button" class="btn green act shiny">Abholen</button>' : '') + '</div></div>').join('');
  }
  function missionClick(e) {
    const b = e.target.closest('.act'), card = e.target.closest('.mcd'); if (!b || !card) return;
    sndInit(); busy = true; const m = F.missions().find(q => q.id === card.dataset.id), ok = F.claim(card.dataset.id); busy = false;
    if (!ok) { restart(b, 'shake'); return; }
    flyAcorns(b, 3 + Math.round(m.reward / 60)); render();
  }
  function claimAll() {
    sndInit(); busy = true; let n = 0;
    F.missions().forEach(m => { if (m.done && !m.claimed && F.claim(m.id)) n++; });
    busy = false; if (!n) return;
    flyAcorns($('btnClaimAll'), 9); sfx('reward', 3); render();
  }

  // ---------------------------------------------------------------- collection
  function renderCodex() {
    const T = S.stats, n = v => (v | 0).toLocaleString('de-CH'), box = (id, name, text, on) => '<div class="card' + (on ? '' : ' un') + '">' + img(id) + '<span><b class="nm">' + (on ? name : '???') + '</b><span class="tx">' + text + '</span></span></div>';
    const cats = [['w', 'Hauptwaffen', 'Wähle eine vor dem Flug. Sie bleibt dir bis zum Ende.'], ['m', 'Umbauten', 'Verwandeln deine Hauptwaffe. Alle lassen sich kombinieren.'], ['p', 'Talente', 'Bleiben den ganzen Flug über aktiv.'], ['i', 'Boni', 'Wirken sofort oder für kurze Zeit.']];
    let h = '<h3 class="sec"><span>Rekorde</span></h3><div class="lexi">' + [['nut', 'Abschüsse', n(T.kills)], ['ic_power', 'Beste Kombo', 'x' + n(T.maxCombo)], ['ic_evade', 'Perfekt ausgewichen', n(T.perfect)], ['acorn', 'Eicheln gesammelt', n(T.acornsTotal)], ['star1', 'Flüge', n(T.runs)], ['it_honey', 'Bienenstöcke geöffnet', n(T.hives)]].map(q => box(q[0], q[1], q[2], true)).join('') + '</div>';
    h += '<h3 class="sec"><span>Boss-Trophäen</span></h3><div class="lexi">' + Object.keys(C.BOSSES).map(k => box(C.BOSSES[k].f + '0', C.BOSSES[k].name.replace(/^d(er|ie) /, ''), S.trophy[k] ? S.trophy[k] + '-mal besiegt' : 'Noch nicht besiegt', S.trophy[k])).join('') + '</div>';
    h += '<h3 class="sec"><span>Glückskäfer (' + S.lady.length + '/' + C.STAGES.length + ')</span><small>In jeder Stufe versteckt sich einer.</small></h3><div class="lexi">' + C.STAGES.map((q, i) => box('lady1', q.code + ' ' + q.name, S.lady.indexOf(i) >= 0 ? 'Gefunden' : q.code + ': noch versteckt', S.lady.indexOf(i) >= 0)).filter((q, i) => S.lady.indexOf(i) >= 0 || F.stageOpen(i)).join('') + '</div>';
    h += '<h3 class="sec"><span>Gegner-Lexikon</span></h3><div class="lexi">' + Object.keys(C.ENEMIES).map(k => box(C.ENEMIES[k].f + (C.ENEMIES[k].frames === 1 ? '' : '0'), C.ENEMIES[k].name, T['k_' + k] ? n(T['k_' + k]) + ' besiegt' : 'Noch nie besiegt', T['k_' + k])).join('') + '</div>';
    h += '<h3 class="sec"><span>Synergien (' + Object.keys(S.syn).length + '/' + C.SYNERGIES.length + ')</span><small>Zwei Power-ups, die zusammen mehr können.</small></h3><div class="grid cgrid">' + C.SYNERGIES.map(q => '<div class="card ccd">' + img('cap_' + q.need[0].split('|')[0]) + '<b>' + (S.syn[q.id] ? q.name : '???') + '</b><span class="tx">' + q.need.map(l => l.split('|').map(k => C.POWERUPS[k].name).join(' oder ')).join(' + ') + (S.syn[q.id] ? ': ' + q.desc : '') + '</span></div>').join('') + '</div>';
    cats.forEach(c => {
      const list = Object.keys(C.POWERUPS).map(k => C.POWERUPS[k]).filter(p => p.cat === c[0]);
      h += '<h3 class="sec"><span>' + c[1] + ' (' + list.filter(q => F.pickOpen(q.id)).length + '/' + list.length + ')</span><small>' + c[2] + '</small></h3><div class="grid cgrid">' +
        list.map(p => F.pickOpen(p.id) ? '<div class="card ccd c' + p.cat + '">' + img('cap_' + p.id) + '<b>' + p.name + '</b><span class="tx">' + p.desc + (p.max > 1 ? ' Bis Stufe ' + p.max + '.' : '') + '</span></div>' : '<div class="card ccd shut c' + p.cat + '">' + img('cap_' + p.id) + '<b>???</b><span class="tx">' + unlockText(p.id) + '</span></div>').join('') + '</div>';
    });
    $('codex').innerHTML = h;
  }

  // ---------------------------------------------------------------- result / fail screens
  function crashTip(res) {
    if (res.run) return 'Umbauten passen immer. Im Endlos-Flug zahlen sich Schutzblasen, Naschkatze und Picknick besonders aus.';
    if (res.phase === 'boss') return 'Im Bosskampf: Weiche zuerst aus. Die Spezialfähigkeit hilft, wenn dir Geschosse den Weg abschneiden.';
    if (res.phase === 'finale') return 'Du hast das Finale erreicht. Hebe eine Spezialladung für die letzte Welle auf.';
    if (res.stage === 0 && res.time < 18) return 'Kurze Bewegungen reichen. Flitz schiesst von selbst; du kannst dich aufs Ausweichen konzentrieren.';
    if (res.skillUses === 0) return 'Leuchtet der Spezialknopf? Mit X, Leertaste oder einem Tipp setzt du die Spezialfähigkeit ein.';
    if (res.level < 4) return 'Nimm beim Level-up Umbauten und Waffen-Stufen für deine Hauptwaffe. So bleiben dir mehr Wege zwischen den Gegnern frei.';
    return 'Deine Eicheln bleiben dir. In der Werkstatt verbessern Rumpf und Wumms deinen nächsten Flug.';
  }
  const FAILT = $('failTitle').textContent;
  // new things are revealed after the counting - or right away when a button is pressed earlier, so nobody misses them
  let pending = [], fresh = -1; const ORDER = { gun: 0, power: 1, plane: 2, hat: 3, paint: 4, world: 5, endless: 6 };
  function reveal(then) { const l = pending; pending = []; clearRes(); document.querySelectorAll('#doneBody .rv').forEach(e => { e.classList.add('in'); const n = e.querySelector('b[data-n]'); if (n) { if (n._ct) clearInterval(n._ct); n.textContent = '+' + n.dataset.n; } }); if (window.UNLOCK) window.UNLOCK.show(l, then); else if (then) then(); }
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('#done .pfoot button, #done [data-go]'); if (!b || !pending.length || !window.UNLOCK || window.UNLOCK.off) return; e.stopImmediatePropagation(); e.preventDefault(); reveal(() => b.click()); }, true);
  addEventListener('keydown', e => { if (e.code === 'Enter' && pending.length && F.state() === 'done' && window.UNLOCK && !window.UNLOCK.off) { e.stopImmediatePropagation(); e.preventDefault(); reveal(); } }, true);
  let resTimers = [], resSkip = null;
  function clearRes() { resTimers.forEach(clearTimeout); resTimers = []; resSkip = null; }
  function renderResult(res) {
    clearRes(); pending = res.newUnlocks.filter(u => ORDER[u.kind] !== undefined).sort((a, b) => ORDER[a.kind] - ORDER[b.kind]); const ns = res.newUnlocks.find(u => u.kind === 'stage'); if (ns) fresh = ns.id;
    const win = res.win, st = C.STAGES[res.stage], body = $(win ? 'doneBody' : 'failBody'), next = res.next || F.next();
    if (win) {
      $('doneTitle').textContent = res.stage === C.STAGES.length - 1 ? 'Alle Stufen geschafft!' : st.boss ? 'Endgegner besiegt!' : 'Stufe geschafft!';
      $('btnNext').style.display = res.hasNext ? '' : 'none';
      $('btnMenu2').classList.toggle('ghost', !!res.hasNext);
    }
    const run = res.run; $('failTitle').textContent = run ? 'Reise zu Ende!' : FAILT;
    let h = '<div class="rHead"><span class="tx">' + (run ? 'Endlos-Flug' + (run.record ? ' <span class="tag g">Neuer Rekord!</span>' : '') : st.code + ' ' + st.name) + (win && res.firstClear ? ' <span class="tag">Neu geschafft</span>' : '') + (res.record ? ' <span class="tag g">Rekord: ' + res.score + '</span>' : '') + '</span>';
    if (win) h += '<span class="rank k' + res.rank + '" aria-label="Wertung ' + res.rank + '">' + res.rank + '</span>';
    if (win) h += '<div class="rStars" aria-label="' + res.stars + ' von 3 Goldeicheln">' + [0, 1, 2].map(k => img(res.gold[k] ? 'gold' : 'gold_e', res.gold[k] ? 'rv' : 'e')).join('') + '</div>';
    h += '</div><div class="rCols"><div class="rCol"><ul class="rLines">';
    res.rewards.forEach(r => { h += '<li class="rv"><span>' + r.label + '</span><b data-n="' + r.acorns + '">+' + r.acorns + '</b></li>'; });
    h += '</ul><div class="rTotal rv"><span>' + (win ? 'Beute' : 'Behalten') + '</span><span><b data-n="' + res.acorns + '">+' + res.acorns + '</b>' + img('acorn') + '</span></div>';
    if (run) h += '<div class="rTotal rv"><span>Flugstrecke</span><span><b>' + run.dist.toLocaleString('de-CH') + ' m</b></span></div><div class="rTotal rv"><span>Etappen</span><span><b>' + run.legs + '</b></span></div>';
    h += '<div class="rStats"><span>Zeit <b>' + fmtTime(res.time) + '</b></span><span>Abschüsse <b>' + res.kills + '</b></span><span>Kombo <b>x' + res.maxCombo + '</b></span><span>Flug-Stufe <b>' + res.level + '</b></span></div>';
    h += '</div><div class="rCol">';
    if (!win && Number.isFinite(res.progress)) {
      const p = Math.max(0, Math.min(100, res.progress));
      const label = res.phase === 'boss' ? 'Boss erreicht' : res.phase === 'finale' ? 'Finale erreicht' : res.phase === 'finish' ? 'Ziellinie erreicht' : 'Strecke: ' + p + '%';
      h += '<div class="rRoute"><span>' + label + '</span><span class="bar g"><i style="width:0%" data-w="' + p + '"></i></span></div>';
    }
    res.newUnlocks.forEach(u => {
      const icn = u.kind === 'plane' ? planeFrame(u.id, curPilot()) : u.kind === 'world' ? C.BOSSES[C.WORLDS[u.id].boss].f + '0' : u.kind === 'gun' || u.kind === 'power' ? 'cap_' + u.id : u.kind === 'hat' ? 'hat' + u.id : u.kind === 'paint' ? 'pl_' + curPlane() + '_' + curPilot() + '_0@' + S.hat + '.' + u.id : 'star1';
      h += '<div class="rNew rv" data-s="unlock">' + img(icn) + '<span><span class="tag">Neu</span> ' + (u.kind === 'plane' ? 'Flugzeug ' : u.kind === 'world' ? 'Welt ' : u.kind === 'endless' ? '' : u.kind === 'gun' ? 'Waffe ' : u.kind === 'power' ? (C.POWERUPS[u.id].cat === 'm' ? '' : 'Power-up ') : u.kind === 'hat' ? 'Hut ' : u.kind === 'paint' ? 'Lackierung ' : 'Stufe ') + u.name + '</span>' + (u.kind === 'gun' ? '<button type="button" class="btn ghost eq" data-gun="' + u.id + '">Ausrüsten</button>' : '') + '</div>';
    });
    res.missions.forEach(m => { h += '<button type="button" class="goal rdy rNew m rv" data-go="missions" data-s="mission">' + img('acorn') + '<span><span class="tag g">Auftrag</span> ' + m.name + ': +' + m.reward + ' abholen</span></button>'; });
    h += goalHtml(goalData(next).filter(r => r.go !== 'missions' || !res.missions.length), res.acorns, 'rv');
    if (!win && res.wind) h += '<div class="rNew m rv">' + img('heart') + '<span><span class="tag g">Rückenwind</span> Nächster Versuch: +' + res.wind + (res.wind === 1 ? ' Herz' : ' Herzen') + '</span></div>';
    if (!win) h += '<p class="rTip"><b>Nächster Versuch</b><span>' + crashTip(res) + '</span></p>';
    h += '</div></div>';
    body.innerHTML = h; body.scrollTop = 0;
    // shop buttons: show when something is affordable right now
    const can = !!(next.buy && next.buy.missing <= 0);
    [$('btnShop'), $('btnShop2')].forEach(b => { b.classList.toggle('green', can); b.classList.toggle('ghost', !can); const p = b.querySelector('.pin'); if (p) p.remove(); if (can) b.insertAdjacentHTML('beforeend', '<i class="pin">Kaufbar!</i>'); });

    const bars = () => body.querySelectorAll('.bar i[data-w]').forEach(i => { i.style.width = i.dataset.w + '%'; });
    const els = Array.prototype.slice.call(body.querySelectorAll('.rv'));
    if (lowFx()) { els.forEach(e => e.classList.add('in')); bars(); if (pending.length) at(900, () => { if (F.state() === 'done') reveal(); }); return; }
    let t = win ? 250 : 450, k = 0;
    const at = (ms, fn) => { resTimers.push(setTimeout(fn, ms)); };
    els.forEach(e => {
      const num = e.querySelector('b[data-n]'), star = e.parentNode.classList.contains('rStars'), isNew = e.classList.contains('rNew');
      if (num) num.textContent = '+0';
      const step = star ? 260 : num ? 240 : isNew ? 320 : 140, kk = k++;
      at(t, () => {
        e.classList.add('in');
        if (num) { countTo(num, 0, +num.dataset.n, 220, v => '+' + v); if (+num.dataset.n > 0) sfx('reward', Math.min(4, kk)); }
        else if (star) sfx('reward', 2 + kk);
        else if (isNew && e.dataset.s === 'unlock') sfx('unlock');
        const bi = e.querySelector('.bar i[data-w]'); if (bi) bi.style.width = bi.dataset.w + '%';
      });
      t += step;
    });
    at(t, () => { bars(); resSkip = null; at(550, () => { if (pending.length && F.state() === 'done') reveal(); }); });
    resSkip = () => { clearRes(); els.forEach(e => { e.classList.add('in'); const n = e.querySelector('b[data-n]'); if (n) { if (n._ct) clearInterval(n._ct); n.textContent = '+' + n.dataset.n; } }); bars(); };
  }
  function resClick(e) {
    const q = e.target.closest('[data-gun]'); if (q) { sndInit(); if (F.select('weapon', q.dataset.gun)) { q.textContent = 'Ausgerüstet'; q.disabled = true; } return; }
    const g = e.target.closest('[data-go]');
    if (g) { sndInit(); F.toMenu(); go(g.dataset.go); return; }
    if (resSkip) resSkip();
  }

  // ---------------------------------------------------------------- pause panel
  function renderPause(b) {
    b = b || F.build(); if (!b) return;
    const PL = C.PLANES[b.plane], PI = C.PILOTS[b.pilot], st = C.STAGES[b.stage], PU = C.POWERUPS;
    let h = '<div class="pzTop"><span class="skc">' + img('pilot' + b.pilot) + '<span>' + (b.run ? 'Endlos · Etappe ' + (b.run.n + 1) + ' ' + b.run.name : st.code + ' ' + st.name) + ' · Flug-Stufe ' + b.level + '</span></span>' +
      '<span class="skc">' + img(PL.skill.icon) + '<span class="gold">' + PL.skill.name + ' ' + b.charges + '/' + b.cap + '</span></span></div><div class="grid">';
    h += '<span class="bi w">' + img('cap_' + b.weapon.id) + '<span>' + b.weapon.name + '</span><b>St. ' + b.weapon.lvl + '</b></span>';
    b.items.forEach(it => { if (PU[it.id]) h += '<span class="bi">' + img('cap_' + it.id) + '<span>' + PU[it.id].name + '</span><b>' + (PU[it.id].max > 1 ? 'St. ' + it.lvl : '') + '</b></span>'; });
    if (b.shield && !b.items.some(it => it.id === 'shield')) h += '<span class="bi">' + img('cap_shield') + '<span>Schutzblase</span><b></b></span>';
    $('build').innerHTML = h + '</div>' + (b.items.length ? '' : '<p class="tx" style="margin-top:8px">Noch keine Talente. Sammle Erfahrung für die nächste Karte!</p>');
    void PI;
  }

  // ---------------------------------------------------------------- wiring
  $('nav').addEventListener('click', e => { const b = e.target.closest('.tab'); if (b) { sndInit(); go(b.dataset.tab); } });
  $('goal').addEventListener('click', e => { const g = e.target.closest('[data-go]'); if (g) go(g.dataset.go); });
  $('btnCodex').addEventListener('click', () => go('codex'));
  $('btnCodexBack').addEventListener('click', () => go('home'));
  $('btnEndless').addEventListener('click', e => openEndless(e.currentTarget));
  $('stages').addEventListener('click', e => {
    const eb = e.target.closest('#endlGo'); if (eb) { sndInit(); if (F.endlessOpen()) openEndless(eb); else { sfx('deny'); restart(eb, 'shake'); } return; }
    const n = e.target.closest('.node'); if (!n) return; sndInit();
    const i = +n.dataset.i; if (!F.stageOpen(i)) { sfx('deny'); restart(n, 'shake'); return; }
    openSheet(i, n);
  });
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-guns]'); if (b && F.state() === 'menu') { sndInit(); openGuns(b); } });
  $('gunsList').addEventListener('click', gunsClick); $('gunsBack').addEventListener('click', () => { sfx('ui'); closeGuns(); }); $('guns').addEventListener('click', e => { if (e.target === $('guns')) closeGuns(); });
  addEventListener('keydown', e => { if ($('guns').classList.contains('on') && e.code === 'Escape') { e.stopImmediatePropagation(); e.preventDefault(); closeGuns(); } else if ($('guns').classList.contains('on') && e.code === 'Enter' && !(e.target.closest && e.target.closest('button'))) e.stopImmediatePropagation(); }, true);
  $('sheetBack').addEventListener('click', () => { sfx('ui'); closeSheet(); });
  $('sheet').addEventListener('click', e => { if (e.target === $('sheet') && Date.now() - sheetT > 400) closeSheet(); });   // a double tap on a map node must not close the panel again
  $('sheetGo').addEventListener('click', () => { const i = sheetStage; if (i < 0) return; sndInit(); sfx('ui'); closeSheet(false); if (i === 'endless') F.startEndless(); else F.startStage(i); });
  addEventListener('keydown', e => {
    if (!$('sheet').classList.contains('on') || F.state() !== 'menu') return;
    if (e.code === 'Escape') { e.preventDefault(); closeSheet(); e.stopPropagation(); }
    else if (e.code === 'Tab') {
      const buttons = [$('sheetGo'), $('sheetBack')];
      const i = buttons.indexOf(document.activeElement);
      e.preventDefault(); buttons[(i < 0 ? 0 : 1 - i)].focus({preventScroll:true});
    }
    else if (e.code === 'Enter' || e.code === 'Space') { e.stopImmediatePropagation(); }
  }, true);
  $('planes').addEventListener('click', hangarClick); $('pilots').addEventListener('click', hangarClick); $('hats').addEventListener('click', wearClick); $('paints').addEventListener('click', wearClick);
  $('shop').addEventListener('click', shopClick);
  $('missions').addEventListener('click', missionClick);
  $('btnClaimAll').addEventListener('click', claimAll);
  $('doneBody').addEventListener('click', resClick); $('failBody').addEventListener('click', resClick);
  // game.js already returns to the menu on these buttons (its listeners run first); here we pick the right hub screen
  $('btnShop').addEventListener('click', () => go('shop'));
  $('btnShop2').addEventListener('click', () => { F.toMenu(); go('shop'); });
  $('btnMenu2').addEventListener('click', () => go('map'));
  function musicLabels() {
    if (!window.SND || !window.SND.isMusicMuted) return;
    const on = !window.SND.isMusicMuted();
    ['btnMusic','btnMusic2'].forEach(id => {
      const b = $(id); b.textContent = 'Musik: ' + (on ? 'an' : 'aus');
      b.setAttribute('aria-pressed', String(on));
    });
  }
  ['btnMusic','btnMusic2'].forEach(id => $(id).addEventListener('click', () => {
    if (!window.SND || !window.SND.setMusicMuted) return;
    if (F.state() === 'menu') sndInit();
    window.SND.setMusicMuted(!window.SND.isMusicMuted()); musicLabels(); sfx('ui');
  }));
  musicLabels();
  $('btnFx').addEventListener('click', () => document.body.classList.toggle('lowfx', S.fx === false));
  $('btnFx2').addEventListener('click', () => document.body.classList.toggle('lowfx', S.fx === false));

  F.on('refresh', render);
  F.on('save', () => { document.body.classList.toggle('lowfx', S.fx === false); if (!busy && F.state() === 'menu') render(); });
  F.on('menu', () => { clearRes(); go('home', true); });
  F.on('stageEnd', res => { pending = []; if (res && !res.quit) renderResult(res); else balShown = S.acorns; });
  F.on('pause', renderPause);

  balShown = S.acorns; $('balN').textContent = S.acorns;
  go('home', true);
  window.META = { go: go, tab: () => tab, render: render };
})();
