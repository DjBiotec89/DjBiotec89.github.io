// WildNutz – tiny WebAudio chiptune synth. No samples, no network: oscillators + one shared noise buffer.
// window.SND = { init, sfx(name, arg), music(name|null), setMuted, isMuted, pause,
//                setVolume(kind, v), current(), list }   (last three are additions, see bottom)
// Signal path:  voices -> sfxBus / (songBus -> musicBus) -> compressor (limiter) -> master (mute) -> destination
(function () {
  let ac = null, master = null, comp = null, sfxBus = null, musicBus = null, songBus = null, noiseBuf = null;
  let muted = false, musicMuted = false, timer = null, song = null, songName = null, wanted = null, step = 0, nextT = 0;
  let ends = [];                      // stop times of live sfx voices (for the voice cap)
  const last = {};                    // sfx name -> last play time (rate limiting)
  const vol = { master: 0.4, sfx: 1, music: 0.34 };
  try { muted = localStorage.getItem('flitz_mute') === '1'; musicMuted = localStorage.getItem('flitz_music_mute') === '1'; } catch (e) {}

  function init() {
    if (ac) { try { if (ac.state === 'suspended') ac.resume(); } catch (e) {} return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      ac = new AC();
      master = ac.createGain(); master.gain.value = muted ? 0 : vol.master; master.connect(ac.destination);
      let bus = master;
      if (ac.createDynamicsCompressor) {
        comp = ac.createDynamicsCompressor();
        comp.threshold.value = -16; comp.knee.value = 12; comp.ratio.value = 8;
        comp.attack.value = 0.003; comp.release.value = 0.16;
        comp.connect(master); bus = comp;
      }
      sfxBus = ac.createGain(); sfxBus.gain.value = vol.sfx; sfxBus.connect(bus);
      musicBus = ac.createGain(); musicBus.gain.value = musicMuted ? 0 : vol.music; musicBus.connect(bus);
      // one second of white noise, shared by every noise voice
      const n = Math.floor(ac.sampleRate) || 44100;
      noiseBuf = ac.createBuffer(1, n, ac.sampleRate || 44100);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    } catch (e) { ac = null; master = comp = sfxBus = musicBus = noiseBuf = null; return; }
    if (wanted) music(wanted);
  }

  // ---------- voices ----------
  function free(src, nodes) { src.onended = function () { try { for (let i = 0; i < nodes.length; i++) nodes[i].disconnect(); } catch (e) {} }; }

  // pitched voice. `sus` = level (0..1 of vol) held until the release; omitted -> plain exponential pluck
  function osc(f0, f1, dur, type, v, t, dest, sus) {
    const o = ac.createOscillator(), g = ac.createGain();
    o.type = type || 'square';
    o.frequency.setValueAtTime(f0, t);
    if (f1 && f1 !== f0) o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + 0.004);
    if (sus) { g.gain.exponentialRampToValueAtTime(Math.max(0.001, v * sus), t + dur * 0.75); g.gain.linearRampToValueAtTime(0, t + dur); }
    else g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(dest);
    o.start(t); o.stop(t + dur + 0.02);
    free(o, [o, g]);
  }
  // filtered noise burst; ft = filter type, c0 -> c1 cutoff sweep
  function nz(dur, v, t, dest, ft, c0, c1) {
    const s = ac.createBufferSource(), g = ac.createGain();
    s.buffer = noiseBuf; s.loop = true;
    g.gain.setValueAtTime(v, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    const nodes = [s, g];
    if (ft && ac.createBiquadFilter) {
      const f = ac.createBiquadFilter();
      f.type = ft; f.frequency.setValueAtTime(c0, t);
      if (c1 && c1 !== c0) f.frequency.exponentialRampToValueAtTime(c1, t + dur);
      s.connect(f); f.connect(g); nodes.push(f);
    } else s.connect(g);
    g.connect(dest);
    s.start(t, Math.random() * 0.9); s.stop(t + dur + 0.02);
    free(s, nodes);
  }
  // sfx shorthands: d = delay in seconds from now
  let vr = 1;                         // small random detune per sound, so repeats never sound identical
  function T(f0, f1, dur, type, v, d) { f0 *= vr; f1 *= vr; const t = ac.currentTime + (d || 0); osc(f0, f1, dur, type, v, t, sfxBus); ends.push(t + dur); }
  function Z(dur, v, d, ft, c0, c1) { const t = ac.currentTime + (d || 0); nz(dur, v, t, sfxBus, ft, c0, c1); ends.push(t + dur); }
  function H(f0, f1, dur, type, v, d, sus) { const t = ac.currentTime + (d || 0); osc(f0, f1, dur, type, v, t, sfxBus, sus || 0.8); ends.push(t + dur); }   // sustained
  function seq(notes, gap, dur, type, v, d) { for (let i = 0; i < notes.length; i++) T(notes[i], notes[i], dur, type, v, (d || 0) + i * gap); }
  function boom(d, size) {            // one explosion puff, size 0..1
    Z(0.16 + size * 0.3, 0.16 + size * 0.2, d, 'lowpass', 1800 + size * 2400, 160);
    T(170 + size * 60, 40, 0.16 + size * 0.3, 'triangle', 0.26 + size * 0.2, d);
  }

  // ---------- sound effects ----------
  const SFX = {
    jump() { T(300, 620, 0.13, 'square', 0.11); },
    land() { Z(0.05, 0.09, 0, 'lowpass', 900); },
    acorn(n) { const f = 880 * Math.pow(1.06, Math.min(n > 0 ? n : 0, 8)); T(f, f, 0.05, 'square', 0.09); T(f * 1.5, f * 1.5, 0.09, 'square', 0.09, 0.05); },
    gold() { seq([784, 988, 1175, 1568], 0.07, 0.12, 'square', 0.11); T(3136, 3136, 0.25, 'triangle', 0.06, 0.21); },
    heart() { seq([523, 784, 1047], 0.09, 0.15, 'triangle', 0.24); },
    stomp() { T(230, 45, 0.18, 'triangle', 0.38); Z(0.15, 0.22, 0, 'lowpass', 2600, 250); T(900, 220, 0.045, 'square', 0.06); },
    hurt() { T(420, 70, 0.3, 'sawtooth', 0.2); T(150, 55, 0.26, 'square', 0.13); Z(0.12, 0.2, 0, 'bandpass', 1400, 500); },
    die() {
      seq([392, 330, 262, 196], 0.12, 0.15, 'square', 0.14);
      T(196, 40, 0.5, 'sawtooth', 0.16, 0.48); Z(0.5, 0.26, 0.48, 'lowpass', 2200, 120); T(120, 30, 0.5, 'sine', 0.4, 0.48);
    },
    throw() { T(760, 420, 0.08, 'square', 0.07); },
    hit() { Z(0.035, 0.065, 0, 'bandpass', 2500, 1100); T(280, 120, 0.062, 'triangle', 0.13); },
    spring() { T(180, 900, 0.22, 'square', 0.12); },
    cp() { seq([523, 659, 784], 0.08, 0.12, 'square', 0.12); },
    win() {
      seq([523, 659, 784, 1047, 784, 1047, 1319], 0.11, 0.16, 'square', 0.12);
      seq([262, 330, 392, 523, 392, 523, 659], 0.11, 0.16, 'triangle', 0.16);
      T(1568, 1568, 0.5, 'square', 0.11, 0.77); T(784, 784, 0.5, 'triangle', 0.16, 0.77);
    },
    ui() { T(660, 880, 0.06, 'square', 0.08); },

    shoot() { T(760, 430, 0.038, 'triangle', 0.027); },
    laser() { T(1800, 300, 0.16, 'sawtooth', 0.06); T(1200, 200, 0.16, 'square', 0.035); },
    zap() { seq([1400, 700, 1700, 500, 1100], 0.022, 0.025, 'square', 0.07); Z(0.1, 0.08, 0, 'highpass', 5000); },
    freeze() { seq([2093, 1760, 1568, 1319, 1047], 0.05, 0.11, 'triangle', 0.12); Z(0.3, 0.07, 0, 'highpass', 6500); },
    crit() { T(1568, 2349, 0.07, 'square', 0.09); Z(0.05, 0.12, 0, 'highpass', 4000); T(190, 70, 0.11, 'triangle', 0.26); },
    xp(n) { const f = 1320 * Math.pow(1.04, Math.min(n > 0 ? n : 0, 10)); T(f, f * 1.25, 0.035, 'triangle', 0.05); },
    levelup() {
      seq([523, 659, 784, 1047, 1319], 0.06, 0.1, 'square', 0.11);
      seq([1047, 1319, 1568, 2093, 2637], 0.06, 0.1, 'triangle', 0.08);
      T(1568, 1568, 0.4, 'square', 0.11, 0.3); T(784, 784, 0.4, 'triangle', 0.16, 0.3);
    },
    card() { T(700, 1050, 0.06, 'square', 0.08); T(1400, 1400, 0.12, 'triangle', 0.09, 0.05); },
    buy() { Z(0.03, 0.1, 0, 'highpass', 5000); T(1319, 1319, 0.06, 'square', 0.09, 0.03); T(1976, 1976, 0.22, 'square', 0.09, 0.09); T(2637, 2637, 0.26, 'triangle', 0.06, 0.09); },
    deny() { T(196, 185, 0.09, 'square', 0.1); T(147, 139, 0.15, 'square', 0.1, 0.11); },
    fail() {
      seq([659, 622, 587, 494], 0.17, 0.2, 'square', 0.1);
      seq([330, 311, 294, 247], 0.17, 0.2, 'triangle', 0.16);
      T(392, 330, 0.5, 'triangle', 0.2, 0.7); T(196, 165, 0.5, 'triangle', 0.18, 0.7);
    },
    warn() { T(440, 660, 0.09, 'triangle', 0.22); T(720, 940, 0.1, 'triangle', 0.23, 0.13); T(240, 240, 0.14, 'square', 0.045, 0.13); },
    bossdie() {
      [0, 0.17, 0.33, 0.5, 0.68, 0.84].forEach(function (d, i) { boom(d, 0.25 + (i % 3) * 0.12); T(700 - i * 70, 180, 0.08, 'square', 0.06, d); });
      Z(1.0, 0.36, 1.0, 'lowpass', 3600, 90); T(170, 26, 1.0, 'sine', 0.5, 1.0); T(85, 30, 0.8, 'triangle', 0.3, 1.0); Z(0.06, 0.25, 1.0, 'highpass', 3000);
      seq([523, 784, 1047, 1568], 0.08, 0.2, 'triangle', 0.12, 1.25);
    },
    bomb() { Z(0.05, 0.28, 0, 'highpass', 3000); T(150, 24, 0.7, 'sine', 0.55); T(75, 30, 0.5, 'triangle', 0.3); Z(0.65, 0.36, 0, 'lowpass', 4200, 110); },
    powerup() { T(440, 880, 0.08, 'square', 0.1); seq([659, 880, 1319], 0.06, 0.1, 'square', 0.1, 0.07); T(1319, 1319, 0.2, 'triangle', 0.12, 0.19); },
    shield() { T(1200, 300, 0.2, 'sine', 0.22); Z(0.13, 0.13, 0, 'bandpass', 2600, 900); T(300, 600, 0.08, 'triangle', 0.12, 0.05); },
    unlock() {
      const m = [523, 523, 523, 698, 880, 784, 880, 1047], d = [0, 0.1, 0.2, 0.3, 0.52, 0.66, 0.8, 0.94];
      for (let i = 0; i < m.length; i++) {
        const len = i === m.length - 1 ? 0.6 : 0.13;
        T(m[i], m[i], len, 'square', 0.11, d[i]); T(m[i] * 0.794, m[i] * 0.794, len, 'square', 0.06, d[i]); T(m[i] / 2, m[i] / 2, len, 'triangle', 0.16, d[i]);
      }
      Z(0.3, 0.06, 0.94, 'highpass', 7000);
    },

    // plane signature skills (SPEC addendum 1)
    skill0() {                        // Nuss-Sturm: rattling barrage start
      T(160, 520, 0.12, 'square', 0.1);
      for (let i = 0; i < 8; i++) { T(330 + i * 45, 200 + i * 30, 0.035, 'square', 0.09, 0.1 + i * 0.045); if (i % 2 === 0) Z(0.03, 0.14, 0.1 + i * 0.045, 'bandpass', 1800); }
      T(140, 50, 0.3, 'triangle', 0.32, 0.46); Z(0.25, 0.18, 0.46, 'lowpass', 2400, 300);
    },
    skill1() {                        // Blubber-Schild: watery bubble swell
      H(170, 620, 0.6, 'sine', 0.3, 0, 0.9); Z(0.6, 0.12, 0, 'lowpass', 300, 2600);
      [0.08, 0.2, 0.31, 0.41, 0.5].forEach(function (d, i) { T(320 + i * 110, 640 + i * 220, 0.06, 'sine', 0.14, d); });
      T(880, 1320, 0.3, 'triangle', 0.14, 0.58);
    },
    skill1end() {                     // bubble burst
      T(900, 180, 0.13, 'sine', 0.3); Z(0.09, 0.2, 0, 'highpass', 2500); Z(0.2, 0.12, 0.02, 'lowpass', 1800, 300);
      seq([1568, 1319, 1047, 784], 0.045, 0.07, 'sine', 0.12, 0.05);
    },
    skill2() {                        // Klee-Dash: whoosh up and back
      Z(0.3, 0.26, 0, 'bandpass', 400, 5200); T(260, 1500, 0.28, 'sine', 0.16); T(520, 2400, 0.2, 'triangle', 0.07, 0.04);
      Z(0.34, 0.22, 0.36, 'bandpass', 5200, 400); T(1500, 240, 0.32, 'sine', 0.16, 0.36); T(1047, 1568, 0.12, 'triangle', 0.1, 0.68);
    },
    skill3() {                        // Sternschnuppen: sparkly descending chimes
      seq([3136, 2637, 2349, 2093, 1760, 1568, 1319, 1047], 0.07, 0.24, 'triangle', 0.12);
      seq([1568, 1319, 1175, 1047], 0.14, 0.2, 'sine', 0.1, 0.035);
      Z(0.7, 0.05, 0, 'highpass', 7500);
    },
    skill4() {                        // Regenbogen-Kanone: charge, then ~2.6 s bright beam
      T(180, 1600, 0.4, 'sawtooth', 0.08); Z(0.4, 0.1, 0, 'highpass', 1500, 8000); T(90, 360, 0.4, 'triangle', 0.2);
      Z(0.08, 0.26, 0.4, 'highpass', 2500); T(200, 40, 0.5, 'sine', 0.4, 0.4);
      H(262, 262, 2.6, 'triangle', 0.2, 0.4); H(523, 523, 2.6, 'sawtooth', 0.045, 0.4); H(786, 786, 2.6, 'square', 0.03, 0.4);
      Z(2.6, 0.07, 0.4, 'bandpass', 2500, 6000);
      seq([1047, 1319, 1568, 2093, 1568, 2093, 2637], 0.36, 0.3, 'triangle', 0.08, 0.5);
      T(1047, 262, 0.28, 'triangle', 0.12, 3.0);
    },
    // shared sounds of the 20 newer skills
    sk_wind() { Z(1.1, 0.24, 0, 'bandpass', 300, 2600); Z(0.9, 0.16, 0.9, 'bandpass', 2600, 400); T(200, 620, 0.9, 'sine', 0.14); T(620, 220, 0.8, 'sine', 0.12, 0.9); },
    sk_boom() { T(90, 420, 0.22, 'sawtooth', 0.1); boom(0.24, 0.9); boom(0.5, 0.5); T(1200, 200, 0.4, 'triangle', 0.1, 0.24); },
    sk_zap() { T(200, 1800, 0.24, 'sawtooth', 0.08); [0.24, 0.42, 0.6].forEach(d => { T(1800, 140, 0.16, 'square', 0.09, d); Z(0.14, 0.18, d, 'highpass', 2400); T(120, 50, 0.2, 'triangle', 0.26, d); }); },
    sk_magic() { seq([523, 659, 831, 1047, 1319, 1661, 2093], 0.06, 0.2, 'triangle', 0.13); seq([1047, 1319, 1661], 0.12, 0.3, 'sine', 0.12, 0.42); Z(0.6, 0.05, 0.1, 'highpass', 7000); },
    sk_engine() { for (let i = 0; i < 9; i++) { T(110 + i * 12, 70, 0.07, 'square', 0.1, i * 0.075); Z(0.05, 0.12, i * 0.075, 'lowpass', 900); } T(180, 700, 0.6, 'sawtooth', 0.09, 0.5); T(1319, 1319, 0.3, 'triangle', 0.1, 0.7); },
    sk_water() { Z(1.4, 0.28, 0, 'lowpass', 300, 2400); [0.1, 0.25, 0.4, 0.55, 0.7].forEach((d, i) => T(260 + i * 80, 560 + i * 150, 0.09, 'sine', 0.15, d)); T(90, 60, 0.9, 'sine', 0.25); },
    skillready() { T(1319, 1319, 0.08, 'square', 0.09); T(1976, 1976, 0.28, 'triangle', 0.14, 0.07); T(2637, 2637, 0.3, 'triangle', 0.07, 0.14); },
    combo(n) {                        // n = tier 1..3
      const k = n >= 3 ? 3 : n >= 2 ? 2 : 1, f = 784 * Math.pow(1.2599, k - 1), m = [1, 1.26, 1.498, 2, 2.52].slice(0, k + 2);
      for (let i = 0; i < m.length; i++) { T(f * m[i], f * m[i], 0.09, 'square', 0.1, i * 0.05); if (k > 1) T(f * m[i] * 2, f * m[i] * 2, 0.09, 'triangle', 0.07, i * 0.05); }
      if (k === 3) { Z(0.2, 0.06, 0.2, 'highpass', 7000); T(f * 4, f * 4, 0.35, 'triangle', 0.1, 0.25); }
    },
    // ---- flying, garden and boss (2026-12-23)
    roll() { Z(0.34, 0.16, 0, 'bandpass', 700, 3200); T(420, 900, 0.16, 'sine', 0.1); T(900, 420, 0.18, 'sine', 0.08, 0.16); },
    dash() { Z(0.26, 0.24, 0, 'bandpass', 2600, 500); T(300, 1100, 0.14, 'triangle', 0.14); },
    dive() { T(1200, 240, 0.42, 'sawtooth', 0.07); Z(0.42, 0.14, 0, 'bandpass', 3000, 600); },
    swoop() { Z(0.4, 0.16, 0, 'bandpass', 500, 2400); T(300, 760, 0.3, 'sine', 0.12); },
    perfect() { seq([1047, 1568, 2093, 3136], 0.045, 0.16, 'triangle', 0.16); Z(0.3, 0.05, 0.05, 'highpass', 6000); },
    graze() { T(1760, 2200, 0.04, 'triangle', 0.06); },
    bounce() { T(180, 620, 0.16, 'sine', 0.26); T(360, 1240, 0.12, 'triangle', 0.1, 0.03); },
    splash() { Z(0.3, 0.2, 0, 'bandpass', 1400, 500); T(700, 300, 0.12, 'sine', 0.1); T(500, 900, 0.1, 'sine', 0.08, 0.1); },
    spray() { Z(0.09, 0.05, 0, 'highpass', 4200); },
    pop() { T(500, 1400, 0.06, 'sine', 0.2); Z(0.04, 0.1, 0, 'highpass', 3000); },
    puff() { Z(0.22, 0.12, 0, 'bandpass', 900, 2600); T(660, 990, 0.12, 'triangle', 0.08, 0.04); },
    web() { T(320, 190, 0.16, 'triangle', 0.14); Z(0.1, 0.06, 0, 'bandpass', 900); },
    glob() { T(240, 90, 0.18, 'sine', 0.22); Z(0.1, 0.06, 0.02, 'lowpass', 700); },
    snap() { Z(0.06, 0.24, 0, 'highpass', 1800); T(260, 120, 0.07, 'square', 0.1); Z(0.12, 0.08, 0.05, 'bandpass', 2400, 900); },
    wax() { T(520, 380, 0.05, 'square', 0.06); },
    waxbreak() { Z(0.2, 0.2, 0, 'bandpass', 1800, 700); seq([660, 520, 400], 0.05, 0.09, 'square', 0.08); },
    thunder() { Z(0.9, 0.4, 0, 'lowpass', 2200, 90); T(90, 36, 0.7, 'sawtooth', 0.16); },
    swarm() { for (let i = 0; i < 5; i++) H(150 + i * 13, 190 + i * 9, 0.8, 'sawtooth', 0.025, i * 0.1); },
    roar() { H(170, 90, 0.6, 'sawtooth', 0.14); H(256, 134, 0.6, 'square', 0.07); Z(0.5, 0.14, 0, 'bandpass', 700, 300); },
    synergy() { seq([523, 659, 784, 1047, 1319, 1568], 0.06, 0.2, 'triangle', 0.16); seq([262, 330, 392, 523], 0.09, 0.2, 'square', 0.06); Z(0.5, 0.05, 0.2, 'highpass', 6500); },
    lady() { seq([784, 988, 1175, 1568, 1175, 1568], 0.08, 0.14, 'square', 0.09); T(2093, 2093, 0.4, 'triangle', 0.14, 0.5); },
    repair() { seq([440, 554, 659], 0.06, 0.1, 'triangle', 0.14); Z(0.12, 0.08, 0, 'bandpass', 3600, 2000); },
    mission() {
      seq([659, 784, 1047, 784, 1047, 1319], 0.075, 0.11, 'square', 0.1); seq([330, 392, 523, 392, 523, 659], 0.075, 0.11, 'triangle', 0.15);
      T(1568, 1568, 0.4, 'square', 0.1, 0.45); T(1976, 1976, 0.4, 'triangle', 0.08, 0.45); T(784, 784, 0.4, 'triangle', 0.15, 0.45);
    },
    reward(n) { const f = 1568 * Math.pow(1.03, (n > 0 ? Math.floor(n) : 0) % 8); T(f, f * 1.12, 0.03, 'square', 0.05); }
  };
  // minimum seconds between two plays of the same sfx (default 0.03)
  const RATE = { shoot: 0.1, xp: 0.06, hit: 0.05, stomp: 0.06, acorn: 0.04, throw: 0.07, laser: 0.12, zap: 0.1, crit: 0.08, freeze: 0.25,
    warn: 0.3, hurt: 0.12, bomb: 0.25, powerup: 0.08, shield: 0.1, land: 0.06, ui: 0.04, deny: 0.15, skill0: 0.5, skill1: 0.5, skill1end: 0.3, skill2: 0.5, skill3: 0.5, skill4: 1.5, sk_wind: 1, sk_boom: 0.8, sk_zap: 0.8, sk_magic: 0.8, sk_engine: 0.8, sk_water: 1, skillready: 0.5, combo: 0.15, mission: 0.5, reward: 0.05,
    roll: 0.2, dash: 0.2, dive: 0.3, perfect: 0.3, graze: 0.08, spray: 0.1, web: 0.3, glob: 0.12, wax: 0.06, swarm: 1, roar: 0.6, synergy: 0.5, repair: 0.4,
    bossdie: 1, die: 0.5, fail: 1, win: 1, unlock: 1, levelup: 0.3 };
  const PRIO = { hurt: 1, die: 1, bossdie: 1, bomb: 1, levelup: 1, win: 1, fail: 1, unlock: 1, warn: 1, ui: 1, card: 1, buy: 1, deny: 1,
    skill0: 1, skill1: 1, skill1end: 1, skill2: 1, skill3: 1, skill4: 1, sk_wind: 1, sk_boom: 1, sk_zap: 1, sk_magic: 1, sk_engine: 1, sk_water: 1, skillready: 1, combo: 1, mission: 1, perfect: 1, roar: 1, synergy: 1, lady: 1, thunder: 1 };
  const MAX_SFX_VOICES = 20, HARD_SFX_VOICES = 36;   // normal sfx / priority sfx are dropped above these
  function sfx(name, arg) {
    if (!ac || muted || typeof name !== 'string' || !Object.prototype.hasOwnProperty.call(SFX, name)) return;
    try {
      const now = ac.currentTime, gap = RATE[name] || 0.03;
      if (last[name] !== undefined && now >= last[name] && now - last[name] < gap) return;
      if (ends.length) ends = ends.filter(function (e) { return e > now; });
      if (ends.length >= (PRIO[name] ? HARD_SFX_VOICES : MAX_SFX_VOICES)) return;
      last[name] = now;
      vr = PRIO[name] ? 1 : 0.965 + Math.random() * 0.07; SFX[name](arg);
    } catch (e) {}
  }

  // ---------- music ----------
  const NOTE = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function semi(s) { let v = NOTE[s[0]]; if (s[1] === '#') v++; else if (s[1] === 'b') v--; return v; }
  function hz(s) {                    // 'F#5' -> Hz
    const i = (s[1] === '#' || s[1] === 'b') ? 2 : 1;
    return 261.6256 * Math.pow(2, (semi(s) + (parseInt(s.slice(i), 10) - 4) * 12) / 12);
  }
  const TONES = { '': [0, 4, 7, 12, 16, 19], m: [0, 3, 7, 12, 15, 19], dim: [0, 3, 6, 12, 15, 18] };
  // Each section is 64 sixteenth-steps (4 bars).
  //  lead: 4 bars; a bar with 8 tokens is eighths, with 16 tokens sixteenths. '.' holds the previous note, '-' is a rest.
  //  ch:   chords, evenly spread over the section (4 = one per bar, 8 = two per bar). 'Am', 'F', 'Bdim'.
  //  arp:  16 chars per bar, digit = chord tone (0 root, 1 third, 2 fifth, 3 octave, 4, 5), '-' rest.
  //  bass: 16 chars per bar, r root, f fifth, o octave, '.' hold, '-' rest.
  //  drum: 16 chars per bar, k kick, s snare, h hat, K kick+hat, S snare+hat, '-' rest. `fill` replaces the last bar.
  const D_DRIVE = 'K-h-S-h-K-K-S-h-', D_FILL = 'K-h-S-h-K-ssSsss';
  const SONGS = {
    menu: {
      bpm: 112, form: 'AABA', lw: 'triangle', lv: 0.2, aw: 'square', av: 0.028, echo: 1,
      arp: '0-2-1-2-0-2-1-2-', bass: 'r.....f.r...f...', drum: 'k---h---s---h-h-', fill: 'k---h---s---s-ss',
      A: { ch: 'C Am F G', lead: ['E5 . G5 . C6 . G5 E5', 'A5 . E5 . C5 . E5 .', 'F5 . A5 . C6 . A5 F5', 'G5 . B5 D6 B5 . G5 -'] },
      B: { ch: 'F G C G', lead: ['A5 . C6 . A5 F5 A5 .', 'B5 . D6 . B5 G5 B5 .', 'C6 . G5 E5 G5 . C6 .', 'D6 . B5 . G5 A5 B5 -'] }
    },
    garden: {
      bpm: 156, form: 'AABA', lw: 'square', lv: 0.075, aw: 'square', av: 0.03,
      arp: '0123210301232103', bass: 'r-o-r-o-r-o-r-of', drum: D_DRIVE, fill: D_FILL,
      A: { ch: 'C G Am F', lead: ['C5 E5 G5 E5 C6 . G5 E5', 'D5 G5 B5 G5 D6 . B5 G5', 'C5 E5 A5 E5 C6 . A5 E5', 'F5 A5 C6 A5 G5 . - G5'] },
      B: { ch: 'F C G G', arp: '0-2-3-2-0-2-3-2-', lead: ['A5 . F5 A5 C6 . A5 .', 'G5 . E5 G5 C6 . G5 .', 'B5 D6 B5 G5 A5 B5 D6 .', 'D6 . B5 . G5 A5 B5 D6'] }
    },
    kitchen: {
      bpm: 150, form: 'AABA', lw: 'square', lv: 0.075, aw: 'triangle', av: 0.1,
      arp: '--12--12--12--12', bass: 'r---f---r---f-r-', drum: 'K-h-S-hhK-h-S-h-', fill: 'K-h-S-hhK-s-S-ss',
      A: { ch: 'F Dm Bb C', lead: ['F5 - A5 - C6 A5 F5 -', 'D5 - F5 - A5 F5 D5 -', 'Bb5 - D6 - F6 D6 Bb5 .', 'C6 Bb5 G5 E5 G5 . C6 -'] },
      B: { ch: 'Bb F Gm C', bass: 'r-o-r-o-r-o-r-of', lead: ['D6 . Bb5 . F5 G5 Bb5 .', 'C6 . A5 . F5 G5 A5 .', 'Bb5 A5 G5 . D5 G5 Bb5 .', 'C6 . E6 . D6 C6 Bb5 G5'] }
    },
    toys: {
      bpm: 160, form: 'AABA', lw: 'triangle', lv: 0.2, aw: 'square', av: 0.026, echo: 1,
      arp: '0213021302130213', bass: 'r-r-o-r-r-r-o-f-', drum: D_DRIVE, fill: D_FILL,
      A: { ch: 'D A Bm G', lead: ['D6 F#6 A6 F#6 D6 . A5 .', 'C#6 E6 A6 E6 C#6 . A5 .', 'B5 D6 F#6 D6 B5 . F#5 .', 'G5 B5 D6 G6 F#6 E6 D6 .'] },
      B: { ch: 'G D Em A', lead: ['B5 . D6 . G6 . D6 B5', 'A5 . D6 . F#6 . D6 A5', 'G5 B5 E6 . G6 E6 B5 .', 'A5 C#6 E6 A6 . E6 C#6 -'] }
    },
    cellar: {
      bpm: 144, form: 'AABA', lw: 'square', lv: 0.07, aw: 'triangle', av: 0.09,
      arp: '0-3-2-3-0-3-2-3-', bass: 'r--r--r-r--r-of-', drum: 'K--hS--kK-hkS-h-', fill: 'K--hS--kK-sSs-SS',
      A: { ch: 'Am F Dm E', lead: ['A4 . C5 E5 A5 . E5 C5', 'A4 . C5 F5 A5 . F5 C5', 'D5 . F5 A5 D6 . A5 F5', 'E5 G#5 B5 . E6 D6 B5 G#5'] },
      B: { ch: 'F G Am E', arp: '0123012301230123', lead: ['C6 . A5 . F5 . A5 C6', 'D6 . B5 . G5 . B5 D6', 'E6 . C6 A5 E5 A5 C6 E6', 'E6 . D6 . B5 G#5 E5 -'] }
    },
    roofs: {
      bpm: 168, form: 'AABA', lw: 'square', lv: 0.08, aw: 'square', av: 0.03,
      arp: '0123432101234321', bass: 'r-o-r-o-r-o-r-of', drum: 'K-h-S-hKK-K-S-hh', fill: 'K-h-S-hKsSssSSSS',
      A: { ch: 'G D Em C', lead: ['G5 . . D5 G5 B5 D6 .', 'F#6 . . D6 A5 D6 F#6 .', 'G6 . . E6 B5 E6 G6 .', 'E6 . D6 C6 D6 . B5 .'] },
      B: { ch: 'C D Bm D', lead: ['C6 E6 G6 . E6 . C6 .', 'D6 F#6 A6 . F#6 . D6 .', 'B5 D6 F#6 . D6 . B5 .', 'A5 . D6 . F#6 A6 . -'] }
    },
    forest: {                         // music box in the mist, D minor
      bpm: 134, form: 'AABA', lw: 'triangle', lv: 0.2, aw: 'square', av: 0.024, echo: 1,
      arp: '0-2-3-2-1-2-3-2-', bass: 'r...f...o...f.r.', drum: 'K--hS-h-K-khS--h', fill: 'K--hS-h-K-sSs-SS',
      A: { ch: 'Dm C Bb A', lead: ['D5 . F5 A5 D6 . A5 F5', 'C5 . E5 G5 C6 . G5 E5', 'Bb4 . D5 F5 Bb5 . F5 D5', 'A4 . C#5 E5 A5 G5 E5 C#5'] },
      B: { ch: 'F C Gm A', lead: ['A5 . C6 . F6 . C6 A5', 'G5 . C6 . E6 . C6 G5', 'Bb5 . D6 . G6 F6 D6 Bb5', 'A5 . C#6 . E6 . C#6 -'] }
    },
    pond: {                           // lazy summer afternoon, B flat
      bpm: 128, form: 'AABA', lw: 'triangle', lv: 0.2, aw: 'triangle', av: 0.07, echo: 1,
      arp: '0--1--2--3--2-1-', bass: 'r--r--f-r--r--f-', drum: 'K--hS--hK-h-S--h', fill: 'K--hS--hK-s-S-ss',
      A: { ch: 'Bb Gm Eb F', lead: ['F5 . D5 F5 Bb5 . . F5', 'G5 . D5 G5 Bb5 . A5 G5', 'G5 . Eb5 G5 C6 . Bb5 .', 'A5 . F5 A5 C6 . . -'] },
      B: { ch: 'Eb Bb Cm F', lead: ['Bb5 . G5 . Eb6 . D6 Bb5', 'D6 . Bb5 . F5 . Bb5 .', 'C6 . Eb6 D6 C6 . G5 .', 'A5 . C6 . F6 . Eb6 C6'] }
    },
    snow: {                           // sleigh ride with bells, D major
      bpm: 158, form: 'AABA', lw: 'triangle', lv: 0.19, aw: 'square', av: 0.028, echo: 1,
      arp: '3-5-3-5-3-5-3-5-', bass: 'r-f-r-f-r-f-r-of', drum: 'KhhhShhhKhhhShhh', fill: 'KhhhShhhKhshShss',
      A: { ch: 'D Bm G A', lead: ['F#5 A5 D6 . A5 . F#5 A5', 'F#5 B5 D6 . B5 . F#5 .', 'G5 B5 D6 . B5 D6 G6 .', 'E6 . C#6 A5 E6 . C#6 .'] },
      B: { ch: 'G A F#m Bm', lead: ['B5 . D6 . G6 . F#6 D6', 'C#6 . E6 . A6 . G6 E6', 'F#6 . C#6 A5 C#6 . F#6 .', 'D6 . B5 . F#5 B5 D6 -'] }
    },
    storm: {                          // riding the thunder, C minor
      bpm: 170, form: 'AABA', lw: 'square', lv: 0.072, aw: 'square', av: 0.028,
      arp: '0123210401232104', bass: 'r-r-o-r-r-r-o-rf', drum: 'K-hhS-hkK-KhS-hh', fill: 'K-hhS-hkKsSsSSSS',
      A: { ch: 'Cm Ab Bb G', lead: ['C5 . G5 C6 Eb6 . D6 C6', 'C6 . Ab5 C6 Eb6 . C6 .', 'D6 . Bb5 D6 F6 . Eb6 D6', 'B5 . D6 G6 F6 D6 B5 .'] },
      B: { ch: 'Ab Bb Cm Eb', lead: ['Eb6 . . C6 Ab5 C6 Eb6 .', 'F6 . . D6 Bb5 D6 F6 .', 'G6 . Eb6 . C6 Eb6 G6 .', 'Bb6 . G6 Eb6 G6 . Eb6 -'] }
    },
    paper: {                          // hopping paper folk, E flat
      bpm: 162, form: 'AABA', lw: 'square', lv: 0.07, aw: 'triangle', av: 0.09, echo: 1,
      arp: '0-2-3-2-1-2-3-2-', bass: 'r-r-f-r-o-r-f-r-', drum: 'K-h-S-h-K-hkS-h-', fill: 'K-h-S-hsK-s-SsSs',
      A: { ch: 'Eb Cm Ab Bb', lead: ['G5 - Bb5 - Eb6 - Bb5 G5', 'G5 - C6 - Eb6 D6 C6 -', 'Ab5 - C6 - Eb6 C6 Ab5 C6', 'Bb5 D6 F6 . D6 . Bb5 -'] },
      B: { ch: 'Ab Bb Gm Cm', lead: ['C6 . Eb6 . Ab6 . Eb6 C6', 'D6 . F6 . Bb6 . F6 D6', 'Bb5 D6 G6 . D6 . Bb5 D6', 'C6 . Eb6 G6 Eb6 C6 G5 -'] }
    },
    farm: {                           // barn dance, G major
      bpm: 148, form: 'AABA', lw: 'square', lv: 0.068, aw: 'triangle', av: 0.085,
      arp: '--2-3---2-3-2-3-', bass: 'r---f---r---f-of', drum: 'K-h-S-h-K-hhS-h-', fill: 'K-h-S-hsK-s-SsSs',
      A: { ch: 'G C G D', lead: ['D5 G5 B5 G5 D6 B5 G5 B5', 'E5 G5 C6 G5 E6 C6 G5 C6', 'D6 B5 G5 B5 D6 . G5 A5', 'F#5 A5 D6 A5 F#6 . D6 -'] },
      B: { ch: 'C G Am D', lead: ['E6 . C6 E6 G6 . E6 C6', 'D6 . B5 D6 G6 . D6 B5', 'C6 E6 A6 . E6 C6 A5 .', 'D6 F#6 A6 . F#6 . D6 -'] }
    },
    suburb: {                         // sunny street on a bicycle, A major
      bpm: 152, form: 'AABA', lw: 'triangle', lv: 0.2, aw: 'square', av: 0.026, echo: 1,
      arp: '0-23-1-20-23-1-2', bass: 'r-rf-r-or-rf-rof', drum: 'K-hhS-hK-KhhS-hh', fill: 'K-hhS-hKs-SsSsSS',
      A: { ch: 'A F#m D E', lead: ['C#6 . A5 . E6 . C#6 A5', 'C#6 . A5 F#5 A5 . C#6 .', 'D6 . F#6 . D6 A5 . D6', 'B5 . E6 . G#5 . B5 -'] },
      B: { ch: 'D A Bm E', lead: ['F#6 . D6 A5 D6 . F#6 .', 'E6 . C#6 A5 C#6 . E6 .', 'D6 . F#6 . B6 . F#6 D6', 'E6 G#6 B6 . G#6 . E6 -'] }
    },
    boss2: {                          // night hunters: owl, eagle, whale. A minor, dark and wide
      bpm: 172, form: 'AABA', lw: 'sawtooth', lv: 0.056, aw: 'square', av: 0.03, echo: 1,
      arp: '0-030-030-030-03', bass: 'r-rrr-rro-orf-fr', drum: 'K-hkS-hhKkhkS-hh', fill: 'K-hkS-hhKsSsSSSS',
      A: { ch: 'Am F G E', lead: ['A5 . E5 A5 C6 . B5 A5', 'A5 . F5 A5 C6 . D6 C6', 'B5 . G5 B5 D6 . C6 B5', 'G#5 B5 E6 . D6 B5 G#5 E5'] },
      B: { ch: 'Dm Am F E', arp: '0123432101234321', lead: ['F6 . D6 . A5 . D6 F6', 'E6 . C6 . A5 . C6 E6', 'F6 . C6 A5 C6 F6 A6 .', 'G#6 . E6 . B5 E6 G#6 -'] }
    },
    boss3: {                          // the last page: Origami-Drache. F minor, fast
      bpm: 190, form: 'AABA', lw: 'sawtooth', lv: 0.058, aw: 'square', av: 0.03, echo: 1,
      arp: '0132013201320132', bass: 'rrorrrorrrorfrof', drum: 'KhKhShKkKhKhShKh', fill: 'KhKhSsKhSsSsSSSS',
      A: { ch: 'Fm Db Eb C', lead: ['F5 - F5 Ab5 - C6 F6 - Eb6 - C6 - Ab5 - C6 -', 'F5 - F5 Ab5 - Db6 F6 - Eb6 - Db6 - Ab5 - Db6 -', 'G5 - G5 Bb5 - Eb6 G6 - F6 - Eb6 - Bb5 - Eb6 -', 'E5 - G5 C6 - E6 G6 - F6 E6 C6 - G5 - E5 -'] },
      B: { ch: 'Bbm Fm Db C', arp: '0123012301230123', lead: ['F6 . Db6 . Bb5 Db6 F6 .', 'Ab6 . F6 . C6 F6 Ab6 .', 'F6 . Db6 Ab5 Db6 . F6 Ab6', 'G6 . E6 . C6 E6 G6 -'] }
    },
    queen: {                          // Brummkönigin: a buzzing royal waltz-march in G minor
      bpm: 176, form: 'AABA', lw: 'sawtooth', lv: 0.055, aw: 'square', av: 0.028, echo: 1,
      arp: '0102010201020102', bass: 'r-rrf-r-r-rro-f-', drum: 'K-hhS-hKK-hhS-hh', fill: 'K-hhS-hKSsSsSSSS',
      A: { ch: 'Gm Eb F D', lead: ['G5 - Bb5 G5 D6 . Bb5 G5', 'G5 - Bb5 G5 Eb6 . Bb5 G5', 'A5 - C6 A5 F6 . C6 A5', 'F#5 A5 D6 F#6 . D6 A5 F#5'] },
      B: { ch: 'Cm Gm Eb D', arp: '0123012301230123', lead: ['Eb6 . D6 C6 G5 . C6 Eb6', 'D6 . Bb5 G5 D5 . G5 Bb5', 'G6 . Eb6 Bb5 G5 Bb5 Eb6 G6', 'F#6 . D6 . A5 F#5 D5 -'] }
    },
    boss: {
      bpm: 184, form: 'AABA', lw: 'sawtooth', lv: 0.06, aw: 'square', av: 0.03,
      arp: '0303030303030303', bass: 'rrorrrorrrorrrof', drum: 'KhKhShKhKhKhShKh', fill: 'KhKhShKhSsSsSSSS',
      A: { ch: 'Em C D B', lead: ['E5 - E5 G5 - E5 B5 - E5 G5 - E5 B5 A5 G5 F#5', 'C5 - C5 E5 - C5 G5 - C5 E5 - C5 G5 F#5 E5 D5',
        'D5 - D5 F#5 - D5 A5 - D5 F#5 - D5 A5 G5 F#5 E5', 'B4 - B4 D#5 - B4 F#5 - B5 A5 F#5 D#5 B4 D#5 F#5 B5'] },
      B: { ch: 'Em C Am B', arp: '0123012301230123', lead: ['E6 . B5 . G5 . B5 E6', 'E6 . C6 . G5 . C6 E6', 'A5 C6 E6 C6 A5 C6 E6 A6',
        'B5 - B5 - D#6 - D#6 - F#6 - F#6 - B6 A6 F#6 D#6'] }
    }
  };
  function compileSection(sec, S) {
    const lead = [], arp = [], bass = [], drum = [];
    for (let b = 0; b < 4; b++) {
      const toks = sec.lead[b].split(' '), w = 16 / toks.length;
      let cur = null;
      for (let j = 0; j < toks.length; j++) {
        const k = toks[j];
        if (k === '.') { if (cur) cur[1] += w; }
        else if (k === '-') cur = null;
        else { cur = [hz(k), w]; lead[b * 16 + Math.round(j * w)] = cur; }
      }
    }
    const ch = sec.ch.split(' '), span = 64 / ch.length;
    const ap = sec.arp || S.arp, bp = sec.bass || S.bass, dp = sec.drum || S.drum, fl = sec.fill || S.fill || dp;
    let bcur = null;
    for (let i = 0; i < 64; i++) {
      const c = ch[Math.floor(i / span)], m = /^([A-G][#b]?)(m|dim)?$/.exec(c);
      const root = semi(m[1]), tones = TONES[m[2] || ''];
      const a = ap[i % ap.length];
      if (a >= '0' && a <= '5') arp[i] = 261.6256 * Math.pow(2, (root + tones[+a]) / 12);
      const bb = bp[i % bp.length], bf = 65.4064 * Math.pow(2, (root < 4 ? root + 12 : root) / 12);
      if (bb === '.') { if (bcur) bcur[1]++; }
      else if (bb === 'r' || bb === 'f' || bb === 'o') { bcur = [bf * (bb === 'f' ? 1.4983 : bb === 'o' ? 2 : 1), 1]; bass[i] = bcur; }
      else bcur = null;
      drum[i] = (i >= 48 ? fl : dp)[i % 16];
    }
    return { lead: lead, arp: arp, bass: bass, drum: drum };
  }
  function compile(S) {
    const secs = {};
    return { bpm: S.bpm, S: S, form: S.form.split('').map(function (k) { return secs[k] || (secs[k] = compileSection(S[k], S)); }) };
  }
  function kick(t, d) { osc(150, 45, 0.11, 'sine', 0.5, t, d); }
  function snare(t, d) { nz(0.09, 0.2, t, d, 'highpass', 1600); osc(220, 140, 0.05, 'triangle', 0.14, t, d); }
  function hat(t, d) { nz(0.03, 0.07, t, d, 'highpass', 7000); }
  // intensity: below 0.6 the drums thin out (calm flying), above 1.1 extra hats (last phase of a boss)
  let inten = 1; function setInten(v) { inten = v; }
  // ambience: one filtered noise loop per kind, faded instead of restarted
  const AMB = {}; function amb(kind, v) {
    if (!ac || !sfxBus) return; try {
      let a = AMB[kind]; if (!a) { if (v <= 0.01) return; const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); s.buffer = noiseBuf; s.loop = true; f.type = kind === 'rain' ? 'highpass' : 'bandpass'; f.frequency.value = kind === 'rain' ? 3800 : 520; g.gain.value = 0; s.connect(f); f.connect(g); g.connect(sfxBus); s.start(); a = AMB[kind] = { g: g, f: f }; }
      const t = ac.currentTime; a.g.gain.setTargetAtTime((kind === 'rain' ? 0.05 : 0.045) * v, t, 0.25); if (kind === 'wind') a.f.frequency.setTargetAtTime(380 + 700 * v, t, 0.2);
    } catch (e) {}
  }
  function tick() {
    if (!ac || !song) return;
    try {
      const sd = 15 / song.bpm, S = song.S, now = ac.currentTime;   // sd = one sixteenth
      if (nextT < now - 0.05) nextT = now + 0.03;                  // woke up after a stall: skip, never burst
      while (nextT < now + 0.12) {
        if (!muted && !musicMuted) {
          const sec = song.form[Math.floor(step / 64) % song.form.length], i = step % 64, d = songBus, t = nextT;
          const l = sec.lead[i], a = sec.arp[i], b = sec.bass[i], k = sec.drum[i];
          if (l) {
            osc(l[0], 0, sd * l[1] * 0.92, S.lw, S.lv, t, d, 0.45);
            if (S.echo) osc(l[0], 0, sd * 1.6, S.lw, S.lv * 0.3, t + sd * 3, d);
          }
          if (a && (inten >= 0.6 || i % 2 === 0)) osc(a, 0, sd * 0.85, S.aw, S.av, t, d);
          if (b) osc(b[0], 0, sd * b[1] * 0.95, 'triangle', 0.26, t, d, 0.6);
          if (k === 'k' || k === 'K') kick(t, d);
          if ((k === 's' || k === 'S') && (inten >= 0.6 || i % 8 === 4)) snare(t, d);
          if ((k === 'h' || k === 'K' || k === 'S') && inten >= 0.6) hat(t, d);
          if (inten > 1.1 && i % 4 === 2) hat(t, d);
        }
        step++; nextT += sd;
      }
    } catch (e) {}
  }
  function music(name) {
    if (timer) { clearInterval(timer); timer = null; }
    song = null; songName = null;
    wanted = (typeof name === 'string' && Object.prototype.hasOwnProperty.call(SONGS, name)) ? name : null;
    if (!ac) return;
    try {
      if (songBus) {                  // fade and drop the old song's bus so no scheduled note can hang over
        const old = songBus, t = ac.currentTime; songBus = null;
        old.gain.setValueAtTime(1, t); old.gain.linearRampToValueAtTime(0, t + 0.03);
        setTimeout(function () { try { old.disconnect(); } catch (e) {} }, 250);
      }
      if (!wanted) return;
      songBus = ac.createGain(); songBus.gain.value = 1; songBus.connect(musicBus);
      song = compile(SONGS[wanted]); songName = wanted;
      step = 0; nextT = ac.currentTime + 0.08;
      timer = setInterval(tick, 25);
    } catch (e) { song = null; songName = null; }
  }
  function setMuted(m) {
    muted = !!m;
    try { localStorage.setItem('flitz_mute', muted ? '1' : '0'); } catch (e) {}
    if (master) rampGain(master, muted ? 0 : vol.master);
  }
  function rampGain(node, value) {
    const t = ac.currentTime;
    if (typeof node.gain.setTargetAtTime === 'function' && typeof node.gain.cancelScheduledValues === 'function') {
      node.gain.cancelScheduledValues(t);
      node.gain.setTargetAtTime(value, t, 0.012);
    } else node.gain.value = value;
  }
  function setMusicMuted(m) {
    musicMuted = !!m;
    try { localStorage.setItem('flitz_music_mute', musicMuted ? '1' : '0'); } catch (e) {}
    if (musicBus) rampGain(musicBus, musicMuted ? 0 : vol.music);
  }
  function pause(p) { if (ac) { try { if (p) ac.suspend(); else ac.resume(); } catch (e) {} } }
  // setVolume('sfx'|'music'|'master', 0..1) – 1 = default mix level of that bus
  const BASE = { master: 0.4, sfx: 1, music: 0.34 };
  function setVolume(kind, v) {
    if (!Object.prototype.hasOwnProperty.call(BASE, kind)) return;
    v = +v; if (!(v >= 0)) v = 0; if (v > 1) v = 1;
    vol[kind] = BASE[kind] * v;
    if (kind === 'master') { if (master && !muted) master.gain.value = vol.master; }
    else if (kind === 'sfx') { if (sfxBus) sfxBus.gain.value = vol.sfx; }
    else if (musicBus) musicBus.gain.value = musicMuted ? 0 : vol.music;
  }

  window.SND = {
    init: init, sfx: sfx, music: music, setMuted: setMuted, isMuted: function () { return muted; }, pause: pause,
    setVolume: setVolume, inten: setInten, amb: amb, setMusicMuted, isMusicMuted: () => musicMuted, current: function () { return songName; },
    list: { sfx: Object.keys(SFX), music: Object.keys(SONGS) }
  };
})();
