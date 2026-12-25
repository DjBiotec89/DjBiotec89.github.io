// WildNutz – all game content as data: worlds, stages, enemies, power-ups, pilots, planes, workshop upgrades.
// Texts are Hochdeutsch with Swiss spelling (ss). Sizes (w/h) are hit boxes in game units (1 unit = 1 screen px; enemy sprites are designed at 2 px per unit and rasterised at half size).
(function () {
  'use strict';
  const WORLDS = [
    { id: 0, name: 'Blumengarten', theme: 'garden', boss: 'queen', ceil: false, intro: ['moth', 'dandy'], desc: 'Sonne, Blüten und brummende Bienen.' },
    { id: 1, name: 'Küchenflug', theme: 'kitchen', boss: 'beetle', ceil: false, intro: ['mosq', 'snail'], desc: 'Zwischen Tassen, Töpfen und Krümeln.' },
    { id: 2, name: 'Spielzimmer', theme: 'toys', boss: 'robot', ceil: false, intro: ['ufo', 'firework'], desc: 'Bauklötze, Raketen und Aufziehfiguren.' },
    { id: 3, name: 'Kellergewölbe', theme: 'cellar', boss: 'spider', ceil: true, intro: ['bat', 'frog'], desc: 'Dunkel, feucht und voller Augen.' },
    { id: 4, name: 'Dächermeer', theme: 'roofs', boss: 'crow', ceil: false, intro: ['storm', 'armor'], desc: 'Hoch über der Stadt im Abendrot.' },
    { id: 5, name: 'Verwunschener Wald', theme: 'forest', boss: 'owl', ceil: false, intro: ['wisp', 'owlet'], desc: 'Irrlichter, alte Bäume und Augen im Dunkeln.' },
    { id: 6, name: 'Gartenteich', theme: 'pond', boss: 'baron', ceil: false, intro: ['dfly', 'fish'], desc: 'Seerosen, Libellen und Fische, die springen.' },
    { id: 7, name: 'Schneegipfel', theme: 'snow', boss: 'eagle', ceil: false, intro: ['pengu', 'snowm'], desc: 'Pinguine, Schneestürme und Polarlicht.' },
    { id: 8, name: 'Gewitterhimmel', theme: 'storm', boss: 'whale', ceil: false, intro: ['spark', 'sheep'], desc: 'Über den Wolken, wo der Donner wohnt.' },
    { id: 9, name: 'Papieruniversum', theme: 'paper', boss: 'dragon', ceil: false, intro: ['crane', 'fstar'], desc: 'Gefaltet, geschnitten und lebendig.' },
    { id: 10, name: 'Bauernhof', theme: 'farm', boss: 'rooster', ceil: false, intro: ['hen', 'pigl'], desc: 'Hühner in der Luft und Schweine mit Flügeln.' },
    { id: 11, name: 'Vorstadt', theme: 'suburb', boss: 'tomcat', ceil: false, intro: ['parc', 'mower'], desc: 'Paketdrohnen, Rasenmäher und ein dicker Kater.' }
  ];
  const STAGE_NAMES = [
    ['Morgentau', 'Bienenwiese', 'Pusteblumenfeld', 'Die Brummkönigin'],
    ['Frühstückstisch', 'Krümelpfad', 'Dampf und Töpfe', 'Der Käferkönig'],
    ['Bauklotzstadt', 'Raketenstart', 'Murmelbahn', 'Der Aufzieh-Roboter'],
    ['Kellertreppe', 'Tropfsteingang', 'Flatterhöhle', 'Die Riesenspinne'],
    ['Schornsteinwald', 'Gewitterfront', 'Abendsturm', 'Die freche Krähe'],
    ['Nebelpfad', 'Irrlichtmoor', 'Goldener Herbst', 'Die Geistereule'],
    ['Seerosenbucht', 'Sommerregen', 'Libellenufer', 'Baron Frosch'],
    ['Tannenhang', 'Polarlicht', 'Schneesturm', 'Der Frostadler'],
    ['Wolkeninseln', 'Blitzpass', 'Sturmschloss', 'Der Donnerwal'],
    ['Papierwald', 'Faltgebirge', 'Bastelstadt', 'Der Origami-Drache'],
    ['Hahnenschrei', 'Weizenmeer', 'Erntezeit', 'Der Riesengockel'],
    ['Gartenzaun', 'Gewitterguss', 'Laternenweg', 'Kater Krümel']
  ];
  // Difficulty tables, one value per stage (1-1 .. 12-4, one line per world block). They are tuned, not derived: test/tune.js searches per stage for the values at
  // which the sloppy "kid" test bot wins about 90% (1-1) down to 35% (late boss stages) of its attempts with the upgrades it can afford
  // at that point; test/economy.js then plays the whole game with real purchases. The irregular steps mirror the stage scripts
  // (which enemies a stage mixes in), boss stages keep their waves light because the boss is the test.
  // Enemy HP scale at the start (HP0) and at the end (HP1) of a stage's waves. The build resets every stage, so every stage starts
  // soft and ramps up; HP0 only follows the workshop upgrades, HP1 is what the in-flight build has to keep up with.
  // (worlds 2-3 lowered after the playfield was zoomed out: the taller band spreads enemies, so straight shots hit less often)
  const HP0 = [1.0, 1.1, 1.15, 1.2,   1.25, 1.3, 1.35, 1.4,   1.45, 1.5, 1.55, 1.6,   1.6, 1.65, 1.7, 1.75,   1.8, 1.85, 1.9, 2.0,
               2.0, 2.05, 2.1, 2.15,   2.15, 2.2, 2.25, 2.3,   2.3, 2.35, 2.4, 2.45,   2.45, 2.5, 2.55, 2.6,   2.6, 2.7, 2.8, 2.9,
               2.8, 2.85, 2.9, 2.95,   2.95, 3.0, 3.05, 3.1];
  const HP1 = [6.5, 13.7, 20.6, 10.3, 29.6, 18.4, 26.8, 14.1, 24.0, 29.1, 31.8, 12.6, 86.6, 70.4, 73.1, 27.1, 73.2, 54.9, 57.0, 63.4,
               64, 66, 68, 50,   72, 75, 78, 58,   80, 84, 88, 64,   88, 92, 96, 70,   95, 100, 106, 74,
               98, 103, 108, 76,   102, 107, 112, 80];
  // (2026-12-22: HP1 raised and FIRE lowered - shots grow with every upgrade now, enemies drop capsules and there are 64 power-ups)
  const DENS = [0.10, 0.44, 0.50, 0.54,   0.44, 0.48, 0.52, 0.56,   0.52, 0.55, 0.59, 0.66,   0.60, 0.63, 0.66, 0.70,   0.78, 0.82, 0.86, 0.90,
               0.78, 0.82, 0.86, 0.80,   0.80, 0.84, 0.88, 0.82,   0.86, 0.90, 0.94, 0.86,   0.92, 0.96, 1.00, 0.92,   0.98, 1.02, 1.06, 0.98,
               0.98, 1.02, 1.06, 0.98,   1.00, 1.04, 1.08, 1.00];
  const FIRE = [0.48, 0.29, 0.28, 0.47,   0.28, 0.39, 0.31, 0.55,   0.3, 0.29, 0.29, 0.52,   0.27, 0.27, 0.27, 0.44,   0.27, 0.27, 0.30, 0.27,
               0.36, 0.34, 0.32, 0.36,   0.34, 0.32, 0.30, 0.34,   0.32, 0.30, 0.28, 0.32,   0.30, 0.28, 0.27, 0.30,   0.28, 0.27, 0.26, 0.28,
               0.28, 0.27, 0.26, 0.28,   0.28, 0.27, 0.26, 0.28];
  const BUL =  [1.10, 1.16, 1.19, 1.15,   1.24, 1.18, 1.22, 1.18,   1.27, 1.31, 1.31, 1.22,   1.35, 1.28, 1.29, 1.25,   1.43, 1.48, 1.43, 1.45,
               1.40, 1.42, 1.44, 1.40,   1.42, 1.44, 1.46, 1.42,   1.46, 1.48, 1.50, 1.46,   1.51, 1.53, 1.55, 1.50,   1.54, 1.57, 1.60, 1.54,
               1.54, 1.57, 1.60, 1.54,   1.56, 1.59, 1.62, 1.56];
  const SPD =  [1.00, 1.01, 1.02, 1.04,   1.05, 1.06, 1.07, 1.08,   1.10, 1.11, 1.12, 1.13,   1.15, 1.16, 1.17, 1.18,   1.21, 1.22, 1.24, 1.25,
               1.22, 1.23, 1.24, 1.24,   1.24, 1.25, 1.26, 1.26,   1.26, 1.27, 1.28, 1.28,   1.28, 1.29, 1.30, 1.30,   1.30, 1.31, 1.32, 1.32,
               1.31, 1.32, 1.33, 1.33,   1.32, 1.33, 1.34, 1.34];
  // Clear view (2026-12-23): never more than CAPE enemies and CAPS enemy bullets on screen (boss fights: bullets x 2.5).
  const CAPE = [5, 6, 6, 7,   6, 7, 7, 8,   7, 7, 8, 8,   7, 8, 8, 8,   8, 8, 9, 9,
               7, 8, 8, 8,   7, 8, 8, 8,   8, 8, 9, 8,   8, 8, 9, 8,   8, 9, 9, 9,
               8, 9, 9, 9,   8, 9, 9, 9];
  const CAPS = [6, 8, 9, 10,   9, 10, 11, 12,   11, 12, 13, 14,   13, 14, 15, 15,   16, 17, 18, 19,
               14, 15, 16, 16,   15, 16, 17, 17,   16, 17, 18, 18,   17, 18, 19, 19,   18, 19, 20, 20,
               18, 19, 20, 20,   18, 19, 20, 20];
  const BHP = WORLDS.map(() => 1), BFIRE = [1.32, 1.45, 1.4, 1.32, 1.15, 1.2, 1.15, 1.1, 1.05, 1, 1, 1];      // per world: boss HP scale, boss reload scale (lower = more bullets)
  const STAGES = [];
  for (let i = 0; i < WORLDS.length * 4; i++) {
    const w = Math.floor(i / 4), k = i % 4, W = WORLDS[w];
    STAGES.push({
      id: i, world: w, idx: k, code: (w + 1) + '-' + (k + 1), name: STAGE_NAMES[w][k], theme: W.theme, ceil: W.ceil,
      boss: k === 3 ? W.boss : null,
      len: k === 3 ? 44 : 62 + k * 3,              // seconds of waves before the elite rush / boss
      // ---- difficulty knobs (tuned with test/economy.js)
      hp0: HP0[i], hp1: HP1[i],                    // enemy HP scale at the start / end of the waves
      spdMul: SPD[i],                              // enemy speed scale
      fireMul: FIRE[i],                            // enemy reload scale (lower = more bullets)
      dens: DENS[i],                               // wave intensity at the stage start (0..1.2; +0.3 by the end of the stage)
      capE: CAPE[i], capS: CAPS[i],                // most enemies / enemy bullets at the same time
      bul: BUL[i],                                 // enemy bullet speed scale
      bhp: BHP[w], bfire: BFIRE[w],                // boss stages: boss HP scale and boss reload scale (lower = more bullets)
      sting: [0.1, 0.4, 0.5, 0.5][i] || +Math.min(0.6, 0.25 + i * 0.02).toFixed(2),   // chance that a bee fires a stinger
      reward: 10 + i * 2,                          // acorns for every clear
      fail: 30 + i * 10,                           // consolation on a crash, scaled by the distance flown
      first: (k === 3 ? 60 : 20) + i * 6,          // first-clear bonus (boss stages pay big)
      star3: 30 + w * 10                           // bonus for collecting all 3 gold acorns the first time
    });
  }

  // Worlds 6-12 meet a fully upgraded plane (9 hearts), so the tables above are raised once more, step by step (test/economy.js, kid bot: ~1.3 tries).
  STAGES.forEach((s, i) => { if (i < 20) return; const k = Math.min(1, (i - 19) / 20); s.hp1 *= 1.3 + k * 0.5; s.fireMul -= 0.04 + k * 0.05; s.bul += 0.08 + k * 0.14; s.spdMul += k * 0.12; s.dens += 0.08; s.capS += 2; s.bfire *= 1 - k * 0.25; });

  // cx/cy: body centre in px inside the sprite frame (cy1: for frame 1), foot: feet y in px (ground enemies)
  // speed: horizontal units per second (ground types ride with the scroll); xp: gems dropped
  const ENEMIES = {
    wasp: { name: 'Biene', hp: 2, xp: 1, speed: 76, w: 12, h: 8, f: 'wasp', ox: -10.5, oy: -15.5, small: true },
    pplane: { name: 'Papierflieger', hp: 1, xp: 1, speed: 165, w: 14, h: 6, f: 'pplane', frames: 1, ox: -5, oy: -4, small: true },
    balloon: { name: 'Ballon-Träger', hp: 5, xp: 2, speed: 38, w: 14, h: 30, f: 'carrier', ox: -5, oy: -6 },
    hogc: { name: 'Wolken-Igel', hp: 11, xp: 4, speed: 58, w: 20, h: 18, f: 'hogc', ox: -12, oy: -8 },
    turret: { name: 'Stachel-Igel', hp: 6, xp: 3, speed: 0, w: 12, h: 9, f: 'hog', ox: -10, oy: -22.5, ground: true },
    spider: { name: 'Spinne', hp: 4, xp: 2, speed: 0, w: 12, h: 8, f: 'spider', ox: -6, oy: -6 },
    moth: { name: 'Motte', hp: 1, xp: 1, speed: 104, w: 12, h: 9, f: 'moth', cx: 20, cy: 24, small: true },
    mosq: { name: 'Mücke', hp: 1, xp: 1, speed: 62, w: 8, h: 7, f: 'mosq', cx: 14, cy: 15, small: true },
    snail: { name: 'Schnecke', hp: 14, xp: 5, speed: 8, w: 20, h: 14, f: 'snail', cx: 34, cy: 28, foot: 46, ground: true },
    frog: { name: 'Frosch', hp: 7, xp: 3, speed: 0, w: 16, h: 14, f: 'frog', cx: 26, cy: 34, cy1: 26, foot: 51, ground: true },
    ufo: { name: 'Spielzeug-UFO', hp: 9, xp: 4, speed: 120, w: 22, h: 12, f: 'ufo', cx: 32, cy: 26 },
    firework: { name: 'Feuerwerksrakete', hp: 3, xp: 2, speed: 340, w: 22, h: 7, f: 'firework', cx: 26, cy: 14, small: true },
    dandy: { name: 'Pusteblume', hp: 4, xp: 2, speed: 34, w: 14, h: 14, f: 'dandy', cx: 26, cy: 24 },
    bat: { name: 'Fledermaus', hp: 5, xp: 3, speed: 72, w: 16, h: 11, f: 'bat', cx: 28, cy: 25 },
    hornet: { name: 'Hornisse', hp: 5, xp: 3, speed: 90, w: 20, h: 11, f: 'hornet', cx: 32, cy: 30 },
    guard: { name: 'Wächterbiene', hp: 7, xp: 4, speed: 52, w: 20, h: 15, f: 'guard', cx: 34, cy: 34 },
    gbug: { name: 'Goldkäfer', hp: 9, xp: 5, speed: 66, w: 18, h: 13, f: 'gbug', cx: 28, cy: 26 },
    storm: { name: 'Gewitterwolke', hp: 10, xp: 5, speed: 40, w: 24, h: 15, f: 'storm', cx: 32, cy: 26 },
    armor: { name: 'Panzerkäfer', hp: 11, xp: 5, speed: 46, w: 22, h: 16, f: 'armor', cx: 36, cy: 28 },
    // worlds 6-10: behaviour in js/foes.js, art in js/art3.js
    wisp: { name: 'Irrlicht', hp: 6, xp: 3, speed: 46, w: 13, h: 14, f: 'wisp', cx: 21, cy: 32 },
    owlet: { name: 'Käuzchen', hp: 6, xp: 4, speed: 84, w: 18, h: 15, f: 'owlet', cx: 27, cy: 27 },
    dfly: { name: 'Libelle', hp: 5, xp: 3, speed: 78, w: 22, h: 9, f: 'dfly', cx: 28, cy: 27 },
    fish: { name: 'Springfisch', hp: 6, xp: 3, speed: 0, w: 20, h: 14, f: 'fish', cx: 26, cy: 23 },
    pengu: { name: 'Rutsch-Pinguin', hp: 7, xp: 3, speed: 72, w: 24, h: 13, f: 'pengu', cx: 28, cy: 24, foot: 39, ground: true },
    snowm: { name: 'Schneemann', hp: 13, xp: 5, speed: 0, w: 16, h: 26, f: 'snowm', cx: 29, cy: 38, foot: 67, ground: true },
    spark: { name: 'Funkenkobold', hp: 8, xp: 4, speed: 0, w: 16, h: 16, f: 'spark', cx: 26, cy: 26 },
    sheep: { name: 'Wolkenschaf', hp: 14, xp: 5, speed: 34, w: 28, h: 19, f: 'sheep', cx: 37, cy: 27 },
    lamb: { name: 'Wolkenlamm', hp: 3, xp: 1, speed: 70, w: 16, h: 11, f: 'lamb', cx: 22, cy: 17, small: true },
    crane: { name: 'Papierkranich', hp: 6, xp: 4, speed: 84, w: 20, h: 11, f: 'crane', cx: 36, cy: 31 },
    fstar: { name: 'Faltstern', hp: 10, xp: 5, speed: 60, w: 17, h: 17, f: 'fstar', cx: 28, cy: 28 },
    hen: { name: 'Flatterhuhn', hp: 7, xp: 4, speed: 62, w: 18, h: 16, f: 'hen', cx: 28, cy: 28 },
    pigl: { name: 'Flugschwein', hp: 14, xp: 5, speed: 44, w: 26, h: 18, f: 'pigl', cx: 32, cy: 30 },
    parc: { name: 'Paketdrohne', hp: 9, xp: 4, speed: 80, w: 24, h: 12, f: 'parc', cx: 34, cy: 18 },
    mower: { name: 'Mäh-Roboter', hp: 13, xp: 5, speed: 30, w: 28, h: 14, f: 'mower', cx: 35, cy: 26, foot: 41, ground: true },
    // the 30 travellers: guests in every world, crowd of the endless flight. Behaviour in js/foes2.js, art in js/art5.js
    mayb: { name: 'Maikäfer', hp: 2, xp: 1, speed: 92, w: 16, h: 11, f: 'mayb', cx: 22, cy: 21, small: true },
    bumb: { name: 'Hummel', hp: 10, xp: 4, speed: 42, w: 24, h: 19, f: 'bumb', cx: 30, cy: 30 },
    flea: { name: 'Hüpffloh', hp: 3, xp: 2, speed: 40, w: 13, h: 12, f: 'flea', cx: 17, cy: 18, foot: 35, ground: true, small: true },
    maple: { name: 'Ahornnase', hp: 1, xp: 1, speed: 34, w: 12, h: 12, f: 'maple', cx: 18, cy: 18, small: true },
    bookw: { name: 'Bücherwurm', hp: 7, xp: 4, speed: 52, w: 26, h: 14, f: 'bookw', cx: 30, cy: 30 },
    clock: { name: 'Weckerl', hp: 11, xp: 5, speed: 70, w: 20, h: 20, f: 'clock', cx: 29, cy: 32 },
    kettle: { name: 'Teekännchen', hp: 12, xp: 5, speed: 46, w: 26, h: 19, f: 'kettle', cx: 36, cy: 32 },
    cupc: { name: 'Fallschirm-Muffin', hp: 6, xp: 3, speed: 40, w: 17, h: 19, f: 'cupc', cx: 28, cy: 56 },
    duck: { name: 'Postente', hp: 6, xp: 3, speed: 88, w: 26, h: 14, f: 'duck', cx: 33, cy: 26 },
    magpie: { name: 'Diebische Elster', hp: 8, xp: 5, speed: 92, w: 24, h: 12, f: 'magpie', cx: 30, cy: 24 },
    crab: { name: 'Krabbe', hp: 9, xp: 4, speed: 0, w: 24, h: 13, f: 'crab', cx: 36, cy: 30, foot: 45, ground: true },
    jelly: { name: 'Schwebequalle', hp: 6, xp: 3, speed: 40, w: 20, h: 17, f: 'jelly', cx: 26, cy: 26 },
    puffer: { name: 'Kugelfisch', hp: 9, xp: 4, speed: 54, w: 20, h: 18, f: 'puffer', cx: 32, cy: 31 },
    squid: { name: 'Tintenfisch', hp: 7, xp: 4, speed: 64, w: 26, h: 12, f: 'squid', cx: 38, cy: 21 },
    mole: { name: 'Maulwurf', hp: 10, xp: 5, speed: 0, w: 18, h: 20, f: 'mole', cx: 32, cy: 32, foot: 58, ground: true },
    ratf: { name: 'Raketenmaus', hp: 10, xp: 6, speed: 60, w: 30, h: 13, f: 'ratf', cx: 36, cy: 30 },
    ghost: { name: 'Bettlaken-Gespenst', hp: 7, xp: 4, speed: 38, w: 17, h: 19, f: 'ghost', cx: 25, cy: 27 },
    pumpk: { name: 'Kürbiskopf', hp: 12, xp: 5, speed: 46, w: 22, h: 17, f: 'pumpk', cx: 30, cy: 32, foot: 49, ground: true },
    cactus: { name: 'Stachel-Kaktus', hp: 9, xp: 4, speed: 0, w: 18, h: 24, f: 'cactus', cx: 28, cy: 34, foot: 62, ground: true },
    magn: { name: 'Magnetling', hp: 12, xp: 6, speed: 60, w: 20, h: 19, f: 'magn', cx: 30, cy: 28 },
    turtl: { name: 'Flugschildkröte', hp: 9, xp: 5, speed: 44, w: 28, h: 16, f: 'turtl', cx: 38, cy: 28 },
    balld: { name: 'Ballonhund', hp: 5, xp: 3, speed: 50, w: 26, h: 16, f: 'balld', cx: 36, cy: 30 },
    catr: { name: 'Raupenkette', hp: 4, xp: 2, speed: 58, w: 13, h: 13, f: 'catr', cx: 18, cy: 20, small: true },
    drumr: { name: 'Trommelhase', hp: 10, xp: 5, speed: 0, w: 16, h: 24, f: 'drumr', cx: 28, cy: 40, foot: 66, ground: true },
    broomc: { name: 'Besenkatze', hp: 9, xp: 5, speed: 66, w: 26, h: 14, f: 'broomc', cx: 36, cy: 26 },
    windb: { name: 'Aufziehvogel', hp: 7, xp: 4, speed: 82, w: 22, h: 15, f: 'windb', cx: 32, cy: 27 },
    lantr: { name: 'Lampion', hp: 8, xp: 4, speed: 0, w: 19, h: 19, f: 'lantr', cx: 25, cy: 28 },
    jackb: { name: 'Schachtelteufel', hp: 11, xp: 5, speed: 0, w: 21, h: 16, f: 'jackb', cx: 30, cy: 67, foot: 83, ground: true },
    skate: { name: 'Rollschnecke', hp: 8, xp: 4, speed: 62, w: 24, h: 17, f: 'skate', cx: 34, cy: 32, foot: 54, ground: true },
    rival: { name: 'Rivale', hp: 16, xp: 8, speed: 74, w: 32, h: 14, f: 'rival', cx: 44, cy: 32 }
  };
  // w/h: hit box; cx/cy: body centre inside the 128x112 px sprite
  const BOSSES = {
    queen: { name: 'die Brummkönigin', f: 'bossQ', w: 44, h: 24, cx: 66, cy: 66, hp: 230, xp: 30 },
    beetle: { name: 'der Käferkönig', f: 'bossB', w: 44, h: 26, cx: 66, cy: 66, hp: 620, xp: 40 },
    robot: { name: 'der Aufzieh-Roboter', f: 'bossR', w: 30, h: 40, cx: 68, cy: 58, hp: 1500, xp: 50 },
    spider: { name: 'die Riesenspinne', f: 'bossS', w: 32, h: 30, cx: 64, cy: 58, hp: 590, xp: 60 },
    crow: { name: 'die freche Krähe', f: 'bossC', w: 46, h: 26, cx: 64, cy: 60, hp: 850, xp: 80 },
    owl: { name: 'die Geistereule', f: 'bossO', w: 38, h: 38, cx: 57, cy: 62, hp: 1250, xp: 80 },
    baron: { name: 'Baron Frosch', f: 'bossF', w: 44, h: 36, cx: 64, cy: 62, hp: 900, xp: 80 },
    eagle: { name: 'der Frostadler', f: 'bossE', w: 44, h: 28, cx: 60, cy: 60, hp: 1000, xp: 80 },
    whale: { name: 'der Donnerwal', f: 'bossW', w: 50, h: 32, cx: 58, cy: 60, hp: 1100, xp: 80 },
    dragon: { name: 'der Origami-Drache', f: 'bossP', w: 44, h: 32, cx: 58, cy: 58, hp: 1200, xp: 90 },
    rooster: { name: 'der Riesengockel', f: 'bossG', w: 42, h: 38, cx: 60, cy: 62, hp: 1350, xp: 90 },
    tomcat: { name: 'Kater Krümel', f: 'bossK', w: 48, h: 38, cx: 62, cy: 60, hp: 1900, xp: 100 }
  };

  // cat: w = main weapon (chosen before the flight), m = conversion of the main weapon, p = passive, i = instant/timed. max: highest level. weight: card draw weight (0 = capsule only).
  // drop: weight for balloon capsules (0 = never dropped).
  const P = (name, desc, cat, max, weight, drop, pre) => ({ name: name, desc: desc, cat: cat, max: max, weight: weight, drop: cat === 'w' ? 0 : drop, pre: pre });
  const POWERUPS = {
    // ---- main weapons: chosen in the hangar before the flight, never swapped in the air (js/arsenal.js has the newer 20)
    nut: P('Nuss-Schuss', 'Schnelle Nüsse geradeaus. Solide und treu.', 'w', 5, 5, 1),
    spread: P('Streuschuss', 'Fächer aus Nüssen deckt den halben Himmel ab.', 'w', 5, 5, 2),
    laser: P('Laser', 'Dünner Strahl, der durch alle Gegner geht.', 'w', 5, 5, 2),
    wave: P('Wellen-Schuss', 'Dicke Kugeln schlängeln sich in Wellen vorwärts.', 'w', 5, 5, 2),
    boom: P('Bumerang', 'Fliegt hinaus, kommt zurück und trifft doppelt.', 'w', 5, 5, 2),
    fire: P('Chili-Flamme', 'Kurze, heisse Flamme mit enormem Schaden.', 'w', 5, 5, 2),
    double: P('Doppel-Schuss', 'Schiesst geradeaus und schräg nach oben und unten.', 'w', 5, 5, 2),
    bubble: P('Seifenblasen', 'Langsame, grosse Blasen mit viel Wumms.', 'w', 5, 5, 2),
    star: P('Sternen-Schuss', 'Sterne sprühen in alle Richtungen.', 'w', 5, 5, 2),
    cherry: P('Kirsch-Bomben', 'Kirschen fallen im Bogen und explodieren.', 'w', 5, 5, 2),
    ice: P('Eiszapfen', 'Eisige Spitzen verlangsamen jeden Getroffenen.', 'w', 5, 5, 2),
    lightning: P('Kettenblitz', 'Der Blitz springt auf Gegner in der Nähe über.', 'w', 5, 5, 2),
    saw: P('Sägeblatt', 'Langsam, gross, sägt sich durch ganze Reihen.', 'w', 5, 5, 2),
    shotgun: P('Konfetti-Kanone', 'Viele Schnipsel auf kurze Distanz. Peng!', 'w', 5, 5, 2),
    beam: P('Regenbogen-Strahl', 'Dauerstrahl, der ununterbrochen Schaden macht.', 'w', 5, 5, 2),
    yoyo: P('Jo-Jo', 'Saust an der Schnur hinaus, bleibt sirrend stehen und kommt zurück.', 'w', 5, 5, 2),
    vortex: P('Strudel', 'Saugt Gegner und Kugeln an und platzt dann.', 'w', 5, 5, 2),
    melon: P('Melonen-Mörser', 'Dicke Melone, die in einen Ring aus Kernen zerplatzt.', 'w', 5, 5, 2),
    horn: P('Posaune', 'Breite Schallwellen stossen Gegner zurück und wischen Kugeln weg.', 'w', 5, 5, 2),
    honey: P('Honig-Kanone', 'Klebrige Tropfen bremsen Gegner stark ab.', 'w', 5, 5, 2),
    pfly: P('Papierflieger-Schwarm', 'Kleine Papierflieger suchen sich selbst ein Ziel.', 'w', 5, 5, 2),
    ember: P('Feuerkastanie', 'Glühende Kastanien setzen Gegner in Brand.', 'w', 5, 5, 2),
    pea: P('Erbsenkanone', 'Rattert immer schneller, solange dich nichts trifft.', 'w', 5, 5, 0),
    rubber: P('Flummis', 'Hüpfen von Boden, Decke und Gegnern zurück.', 'w', 5, 5, 0),
    dart: P('Pfeil-Salve', 'Drei schnelle Pfeile hintereinander.', 'w', 5, 5, 0),
    snowb: P('Schneeball', 'Wird im Flug immer grösser, stärker und kälter.', 'w', 5, 5, 0),
    cards: P('Zauberkarten', 'Fliegen in Bögen auseinander und wieder zusammen.', 'w', 5, 5, 0),
    fishb: P('Fischschwarm', 'Ein Schwarm kleiner Fische schwimmt durch die Luft.', 'w', 5, 5, 0),
    needle: P('Nähnadeln', 'Ganz viele feine Nadeln, dicht an dicht.', 'w', 5, 5, 0),
    marble: P('Murmeln', 'Eine fliegt, eine fällt und rollt über den Boden.', 'w', 5, 5, 0),
    cork: P('Korkenknaller', 'Dicke Korken stossen Gegner kräftig zurück.', 'w', 5, 5, 0),
    leafst: P('Laubwirbel', 'Kreiselnde Blätter fegen feindliche Kugeln weg.', 'w', 5, 5, 0),
    note: P('Notenklang', 'Spielt im Takt: Jeder vierte Schlag ist ein ganzer Akkord.', 'w', 5, 5, 0),
    firefly: P('Glühfunken', 'Kleine Lichter taumeln los und finden ihr Ziel.', 'w', 5, 5, 0),
    drill: P('Bohrer', 'Frisst sich langsam mitten durch dicke Gegner.', 'w', 5, 5, 0),
    gear: P('Zahnrad-Paar', 'Zwei Zahnräder umkreisen sich und sägen alles durch.', 'w', 5, 5, 0),
    paint: P('Farbkleckse', 'Hinterlassen bunte Pfützen in der Luft, die weiter schaden.', 'w', 5, 5, 0),
    spiky: P('Klettkastanie', 'Bleibt am Gegner kleben und platzt dann.', 'w', 5, 5, 0),
    dandel: P('Pusteblume', 'Samen schweben hinaus, dann trägt sie der Wind davon.', 'w', 5, 5, 0),
    pinwheel: P('Windrad', 'Bleibt in der Luft stehen und schiesst rundherum.', 'w', 5, 5, 0),
    comet: P('Komet', 'Ein seltener, riesiger Brocken mit gewaltigem Einschlag.', 'w', 5, 5, 0),
    bell: P('Glocke', 'Ein Klangring um dich herum trifft alles und löscht Kugeln.', 'w', 5, 5, 0),
    // ---- conversions ("Umbauten"): each one changes how the main weapon looks and works. They stack (js/arsenal.js)
    mzwil: P('Zwillings-Umbau', 'Deine Waffe schiesst doppelt nebeneinander.', 'm', 3, 9, 2, 'Zwillings'),
    mfire: P('Feuer-Umbau', 'Deine Schüsse glühen und setzen Gegner in Brand.', 'm', 3, 9, 2, 'Feuer'),
    mfan: P('Fächer-Umbau', 'Deine Waffe schiesst zusätzlich schräg nach oben und unten.', 'm', 3, 9, 2, 'Fächer'),
    mice: P('Frost-Umbau', 'Deine Schüsse werden eisig und bremsen Gegner.', 'm', 2, 9, 2, 'Frost'),
    mseek: P('Spürnasen-Umbau', 'Deine Schüsse biegen von selbst zum nächsten Gegner ab.', 'm', 2, 9, 2, 'Spürnasen'),
    msnake: P('Schlangen-Umbau', 'Deine Schüsse schlängeln sich und treffen härter.', 'm', 2, 9, 2, 'Schlangen'),
    mboom: P('Knall-Umbau', 'Deine Schüsse explodieren beim Treffer.', 'm', 3, 9, 2, 'Knall'),
    mback: P('Rückkehr-Umbau', 'Deine Schüsse kehren am Bildrand um und treffen nochmals.', 'm', 2, 8, 2, 'Rückkehr'),
    mbolt: P('Blitz-Umbau', 'Von jedem Treffer springen Funken auf andere über.', 'm', 3, 9, 2, 'Blitz'),
    mgrow: P('Wachstums-Umbau', 'Deine Schüsse werden im Flug grösser und stärker.', 'm', 2, 8, 2, 'Wachs'),
    msplit: P('Splitter-Umbau', 'Beim Treffer zerspringen deine Schüsse in Splitter.', 'm', 3, 9, 2, 'Splitter'),
    mcharge: P('Lade-Umbau', 'Deine Waffe sammelt Kraft und feuert dann einen Riesenschuss.', 'm', 3, 8, 2, 'Riesen'),
    mrain: P('Regen-Umbau', 'Ein Teil deiner Schüsse fällt von oben auf die Gegner.', 'm', 3, 8, 2, 'Regen'),
    mspin: P('Karussell-Umbau', 'Schüsse kreisen erst schützend um dich, dann sausen sie los.', 'm', 3, 8, 2, 'Karussell'),
    // ---- passives
    mis: P('Eichel-Raketen', 'Zielsuchende Raketen starten von selbst.', 'p', 3, 8, 2),
    opt: P('Glühwürmchen-Freund', 'Ein Freund fliegt hinterher und schiesst mit.', 'p', 3, 8, 2),
    rate: P('Schnellfeuer', 'Alle Waffen feuern 15% schneller.', 'p', 4, 9, 2),
    shield: P('Schutzblase', 'Fängt den nächsten Treffer ab.', 'p', 1, 6, 3),
    magnet: P('Magnet', 'Zieht Eicheln und Kapseln aus der Ferne an.', 'p', 3, 5, 2),
    turbo: P('Turbo', 'Das Flugzeug wird flinker.', 'p', 3, 5, 1),
    rear: P('Rückschuss', 'Feuert zusätzlich nach hinten.', 'p', 2, 5, 1),
    orbit: P('Kreisel-Nüsse', 'Nüsse kreisen ums Flugzeug und zerstören Kugeln.', 'p', 3, 8, 2),
    power: P('Mehr Wumms', 'Jeder Schuss macht 25% mehr Schaden.', 'p', 4, 9, 2),
    big: P('Riesen-Schüsse', 'Grössere Schüsse treffen leichter und härter.', 'p', 2, 6, 1),
    crit: P('Glückstreffer', 'Chance auf dreifachen Schaden.', 'p', 3, 8, 1),
    vamp: P('Naschkatze', 'Nach vielen Abschüssen gibt es ein Herz zurück.', 'p', 3, 6, 1),
    thorns: P('Stachelrumpf', 'Rammen tut Gegnern weh, kleine prallen einfach ab.', 'p', 2, 6, 1),
    drone: P('Wach-Drohne', 'Eine Drohne schiesst nach oben, unten und hinten.', 'p', 2, 7, 1),
    pierce: P('Durchschuss', 'Alle Schüsse durchschlagen einen Gegner mehr.', 'p', 2, 7, 1),
    ricochet: P('Abpraller', 'Schüsse prallen von Boden, Decke und Rand ab.', 'p', 2, 6, 1),
    aura: P('Funkenkreis', 'Ein Funkenring schadet allem, was zu nahe kommt.', 'p', 3, 7, 1),
    xpup: P('Schlaukopf', 'Gegner geben 20% mehr Erfahrung.', 'p', 3, 6, 0),
    luck: P('Glücksklee', 'Eine vierte Karte zur Auswahl und bessere Beute.', 'p', 2, 5, 0),
    reshield: P('Dauer-Schutzblase', 'Die Schutzblase kommt alle 20 Sekunden zurück.', 'p', 2, 5, 0),
    umbrella: P('Regenschirm', 'Klappt immer wieder vorne auf und wirft Kugeln zurück.', 'p', 3, 7, 2),
    trail: P('Kometenschweif', 'Hinter dem Flugzeug brennt eine heisse Spur.', 'p', 3, 7, 1),
    cloud: P('Wölkchen', 'Eine kleine Wolke fliegt mit und schleudert Blitze.', 'p', 3, 8, 2),
    jackpot: P('Riesennuss', 'Jede 10. Salve bringt eine gewaltige Nuss dazu.', 'p', 3, 7, 1),
    popcorn: P('Popcorn', 'Besiegte Gegner platzen und verschiessen Popcorn.', 'p', 3, 8, 2),
    piggy: P('Sparschwein', 'Alle 20 Eicheln explodiert ein Ring aus Goldnüssen.', 'p', 3, 6, 1),
    akku: P('Akku', 'Deine Spezialfähigkeit lädt 20% schneller.', 'p', 3, 6, 1),
    kite: P('Fangdrachen', 'Ein kleiner Drachen schnappt immer wieder Kugeln weg.', 'p', 3, 7, 1),
    eagle: P('Adlerauge', 'Der erste Treffer auf jeden Gegner zählt viel mehr.', 'p', 2, 7, 1),
    // ---- instant / timed
    wup: P('Waffen-Stufe', 'Deine Hauptwaffe wird stärker.', 'i', 1, 26, 5),
    bees: P('Bienen-Post', 'Zehn fleissige Bienen schwärmen für dich aus.', 'i', 1, 0, 3),
    sunray: P('Sonnenstrahl', 'Ein Lichtstrahl fegt einmal über den ganzen Himmel.', 'i', 1, 0, 2),
    mirror: P('Spiegelglanz', '10 Sekunden prallen Kugeln von dir ab und fliegen zurück.', 'i', 1, 0, 3),
    bomb: P('Spezial-Ladung +1', 'Lädt die Spezialfähigkeit deines Flugzeugs sofort auf.', 'i', 1, 4, 3),
    maxhp: P('Extra-Herz', 'Ein zusätzliches Herz, sofort gefüllt.', 'i', 1, 4, 1),
    inv: P('Unverwundbar!', '7 Sekunden lang kann dir nichts etwas anhaben.', 'i', 1, 0, 2),
    slow: P('Zeitlupe', 'Gegner und Kugeln bewegen sich 6 Sekunden träge.', 'i', 1, 0, 2),
    zap: P('Blitzschlag!', 'Ein Blitz trifft alles auf dem Bildschirm.', 'i', 1, 0, 3),
    rain: P('Eichel-Regen', 'Es regnet Eicheln!', 'i', 1, 0, 3),
    x2: P('Doppelte Eicheln', '12 Sekunden zählt jede Eichel doppelt.', 'i', 1, 0, 3),
    mini: P('Mini-Flieger', '12 Sekunden winzig und schwer zu treffen.', 'i', 1, 0, 2),
    wing: P('Flügel-Freunde', 'Zwei Begleiter feuern 12 Sekunden mit.', 'i', 1, 0, 3),
    freeze: P('Eiszeit', 'Gegner und ihre Kugeln erstarren für 4 Sekunden.', 'i', 1, 0, 3),
    fury: P('Raserei', '8 Sekunden doppelte Feuerrate.', 'i', 1, 0, 3),
    clone: P('Doppelgänger', 'Ein Spiegelflugzeug kämpft 10 Sekunden mit.', 'i', 1, 0, 3),
    picnic: P('Picknick', 'Füllt bis zu 3 Herzen auf.', 'i', 1, 3, 1),
    goldrush: P('Goldrausch', '10 Sekunden lässt jeder Abschuss Eicheln fallen.', 'i', 1, 0, 3),
    giant: P('Riesen-Flieger', '8 Sekunden riesengross: ramme alles aus dem Weg!', 'i', 1, 0, 3),
    wand: P('Zauberstab', 'Verwandelt alle Kugeln in Eicheln.', 'i', 1, 0, 3),
    party: P('Ballon-Party', 'Drei Ballons bringen dir drei neue Kapseln.', 'i', 1, 0, 1),
    chest: P('Schatztruhe', 'Zwei zufällige Talente steigen eine Stufe.', 'i', 1, 2, 1),
    heart: P('Herz', 'Füllt ein Herz auf.', 'i', 1, 0, 0)
  };
  // rarity: colour of the card and how often it shows up (k). Step 5 is never rolled: it marks a card that completes a synergy.
  const RARITY = [{ name: 'Gewöhnlich', k: 1.12 }, { name: 'Ungewöhnlich', k: 1.05 }, { name: 'Selten', k: 1 }, { name: 'Episch', k: 0.88 }, { name: 'Legendär', k: 0.72 }, { name: 'Mythisch', k: 1 }];
  const RARE = ['nut double pea dart rubber magnet turbo rear xpup heart bomb rain slow wup mzwil mfire mfan', 'spread wave boom bubble star rate shield thorns trail popcorn piggy zap x2 mini snowb cards fishb cork marble mice mseek msnake bees akku', 'laser fire cherry ice saw shotgun melon honey pfly mis opt orbit big aura drone umbrella maxhp wing freeze fury party needle leafst note firefly drill mboom mback mbolt mirror kite', 'lightning yoyo vortex horn ember power crit vamp cloud pierce ricochet jackpot clone goldrush wand gear paint spiky dandel mgrow msplit mrain eagle sunray', 'beam luck reshield picnic chest inv giant pinwheel comet bell mcharge mspin'];
  RARE.forEach((l, r) => l.split(' ').forEach(id => { POWERUPS[id].r = r; }));
  Object.keys(POWERUPS).forEach(k => { POWERUPS[k].id = k; if (POWERUPS[k].r === undefined) POWERUPS[k].r = 1; });
  // two power-ups that unlock an extra effect together (effects live in js/game.js: L.syn.<id>)
  const SYNERGIES = [
    { id: 'storm', name: 'Gewittersturm', need: ['lightning|mbolt', 'cloud'], desc: 'Blitze springen zwei Gegner weiter, das Wölkchen blitzt schneller.' },
    { id: 'burnhoney', name: 'Brennender Honig', need: ['honey', 'trail|mfire'], desc: 'Klebrige Gegner fangen Feuer.' },
    { id: 'tornado', name: 'Papier-Tornado', need: ['pfly|mseek', 'turbo'], desc: 'Suchende Schüsse durchschlagen Gegner und wischen Kugeln weg.' },
    { id: 'poison', name: 'Giftwirbel', need: ['boom|mback', 'aura'], desc: 'Zurückkehrende Schüsse vergiften.' },
    { id: 'boomnut', name: 'Explosive Eicheln', need: ['nut|mboom', 'popcorn'], desc: 'Jeder Schuss explodiert beim Treffer noch grösser.' },
    { id: 'crystal', name: 'Kristallregen', need: ['ice|mice|snowb', 'crit'], desc: 'Glückstreffer auf gebremste Gegner zersplittern zu Eis.' },
    { id: 'prism', name: 'Prisma', need: ['laser|msplit', 'big'], desc: 'Schüsse teilen sich in noch mehr Strahlen.' },
    { id: 'buzz', name: 'Kreissäge', need: ['saw|gear|mspin', 'orbit'], desc: 'Kreisende Nüsse machen doppelten Schaden.' },
    { id: 'fortress', name: 'Luftschloss', need: ['umbrella', 'reshield'], desc: 'Die Schutzblase kommt fast doppelt so schnell zurück.' },
    { id: 'magnetar', name: 'Goldgrube', need: ['magnet', 'piggy'], desc: 'Das Sparschwein explodiert doppelt so oft.' }
  ];

  // What a cleared stage unlocks: index = stage number, one main weapon and the power-ups that may drop or turn up as cards from then on.
  // START is there from the first flight. A plane's own weapon can always be used in that plane.
  const START = ['nut', 'wup', 'rate', 'power', 'shield', 'magnet', 'turbo', 'opt', 'heart', 'maxhp', 'bomb', 'rain', 'picnic', 'x2'];
  const UNLOCKS = ['double mzwil', 'spread mfire', 'pea slow', 'wave mfan', 'ice rear', 'rubber mice', 'boom mini big', 'dart mis', 'honey mseek', 'snowb wing xpup', 'bubble orbit', 'cards msnake',
    'star zap pierce', 'laser akku', 'cherry mboom', 'fishb crit freeze', 'needle drone', 'lightning mback', 'marble trail party', 'pfly ricochet', 'cork bees', 'melon mbolt', 'leafst vamp fury', 'ember popcorn',
    'saw mgrow', 'note luck goldrush', 'firefly umbrella', 'horn msplit', 'drill cloud wand', 'yoyo thorns', 'gear mirror', 'shotgun mcharge', 'paint aura inv', 'fire jackpot', 'spiky kite', 'vortex mrain',
    'dandel piggy clone', 'pinwheel reshield', 'comet eagle', 'mspin', 'bell chest', 'giant', 'beam sunray'].map(q => q.split(' '));
  const OPENAT = {}; START.forEach(id => { OPENAT[id] = -1; }); UNLOCKS.forEach((l, i) => l.forEach(id => { OPENAT[id] = i; }));
  Object.keys(POWERUPS).forEach(id => { if (OPENAT[id] === undefined) throw new Error('no unlock stage: ' + id); });

  const PILOTS = [
    { id: 0, name: 'Flitz', animal: 'Eichhörnchen', cost: 0, desc: 'Eine Spezial-Ladung mehr im Gepäck.', perk: { charge: 1 } },
    { id: 1, name: 'Mimi', animal: 'Maus', cost: 300, desc: 'Kleinere Trefferfläche und flinker.', perk: { small: true, speed: 0.15 } },
    { id: 2, name: 'Bruno', animal: 'Bär', cost: 600, desc: '2 Herzen mehr, feuert etwas langsamer.', perk: { hp: 2, rate: -0.1 } },
    { id: 3, name: 'Pips', animal: 'Küken', cost: 1000, desc: 'Startet mit Glühwürmchen-Freund, 15% mehr Erfahrung.', perk: { opt: 1, xp: 0.15 } },
    { id: 4, name: 'Kiki', animal: 'Katze', cost: 1500, desc: '15% Glückstreffer, startet mit Schutzblase.', perk: { crit: 0.15, shield: true } },
    { id: 5, name: 'Rudi', animal: 'Fuchs', cost: 1800, desc: '15% mehr Schaden mit allen Waffen.', perk: { dmg: 0.15 } },
    { id: 6, name: 'Hoppel', animal: 'Hase', cost: 2200, desc: 'Kann viel schneller wieder ausweichen und ist flinker.', perk: { evade: 0.4, speed: 0.1 } },
    { id: 7, name: 'Ringo', animal: 'Waschbär', cost: 2600, desc: 'Findet mehr Eicheln und startet mit Magnet.', perk: { loot: 0.25, kit: { magnet: 1 } } },
    { id: 8, name: 'Luna', animal: 'Eule', cost: 3000, desc: 'Sieht alles kommen: Gegnerkugeln fliegen 12% langsamer.', perk: { calm: 0.12 } },
    { id: 9, name: 'Frosti', animal: 'Pinguin', cost: 3500, desc: 'Startet mit Dauer-Schutzblase und Kreisel-Nüssen.', perk: { kit: { reshield: 1, orbit: 1 } } },
    { id: 10, name: 'Bao', animal: 'Panda', cost: 4200, desc: '1 Herz mehr und heilt sich beim Naschen von Gegnern.', perk: { hp: 1, kit: { vamp: 1 } } },
    { id: 11, name: 'Quax', animal: 'Frosch', cost: 5000, desc: 'Spezial lädt 30% schneller, 1 Ladung mehr.', perk: { charge: 1, meter: 0.3 } }
  ];
  // Outfits: only looks, no advantage. cost in acorns, or boss: free as a trophy once that boss is beaten. Art: HATS / PAINTS in js/sprites.js
  const HATS = [
    { id: 0, name: 'Ohne Hut', cost: 0 }, { id: 1, name: 'Partyhut', cost: 100 }, { id: 7, name: 'Blumenkranz', cost: 180 }, { id: 2, name: 'Zipfelmütze', cost: 260 }, { id: 8, name: 'Kochmütze', boss: 'beetle' }, { id: 10, name: 'Propellerhut', boss: 'robot' },
    { id: 11, name: 'Kopfhörer', cost: 420 }, { id: 5, name: 'Kapitän', cost: 600 }, { id: 9, name: 'Piratenhut', boss: 'crow' }, { id: 12, name: 'Pilzhut', cost: 800 }, { id: 6, name: 'Zauberhut', boss: 'owl' }, { id: 3, name: 'Zylinder', boss: 'baron' }, { id: 4, name: 'Königskrone', boss: 'queen' }, { id: 13, name: 'Papierhut', boss: 'dragon' }, { id: 14, name: 'Strohhut', boss: 'rooster' }, { id: 15, name: 'Katzenohren', boss: 'tomcat' }
  ];
  const PAINTS = [
    { id: 0, name: 'Original', cost: 0 }, { id: 1, name: 'Himmelblau', cost: 150 }, { id: 2, name: 'Zuckerwatte', cost: 150 }, { id: 3, name: 'Minze', cost: 150 }, { id: 4, name: 'Sonnengelb', cost: 200 }, { id: 5, name: 'Lavendel', cost: 200 }, { id: 7, name: 'Kirschrot', cost: 200 }, { id: 13, name: 'Waldgrün', cost: 250 },
    { id: 6, name: 'Nachtblau', cost: 350 }, { id: 8, name: 'Schneeweiss', cost: 350 }, { id: 11, name: 'Biene', boss: 'queen' }, { id: 12, name: 'Eiskristall', boss: 'eagle' }, { id: 9, name: 'Goldglanz', boss: 'whale' }, { id: 10, name: 'Regenbogen', cost: 1500 }
  ];
  // Each plane keeps a small passive perk (init) and owns one active signature skill (B button / key X).
  const X = (id, name, stars, desc, init, fly, sk, sn, dur, snd, sd) => ({ id: id, name: name, stars: stars, desc: desc, init: init, fly: fly, skill: { id: 'sk_' + sk, name: sn, icon: 'skill' + id, sound: 'sk_' + snd, dur: dur, desc: sd } });
  const PLANES = [
    { id: 0, name: 'Roter Flitzer', stars: 0, desc: 'Der Allrounder.', init: {},
      skill: { id: 'sk_storm', name: 'Nuss-Sturm', icon: 'skill0', sound: 'skill0', dur: 2.5, desc: 'Ein Fächer aus Riesennüssen und Nussregen von oben fegt Gegner und Kugeln weg.' } },
    { id: 1, name: 'Blaue Hummel', stars: 6, desc: 'Ein Herz mehr und eine Schutzblase.', init: { hp: 1, shield: true },
      skill: { id: 'sk_bubble', name: 'Blubber-Schild', icon: 'skill1', sound: 'skill1', dur: 5, desc: 'Eine Riesenblase schluckt 5 Sekunden lang Kugeln und platzt dann in 16 Blasen.' } },
    { id: 2, name: 'Grüner Hüpfer', stars: 14, desc: 'Startet mit Schnellfeuer und Turbo.', init: { rate: 1, turbo: 1 },
      skill: { id: 'sk_dash', name: 'Klee-Dash', icon: 'skill2', sound: 'skill2', dur: 1.1, desc: 'Unverwundbarer Sprint quer über den Bildschirm und zurück, mit einer Spur aus Kleeblättern.' } },
    { id: 3, name: 'Goldpfeil', stars: 24, desc: 'Startet mit Glühwürmchen und Magnet.', init: { opt: 1, magnet: 1 },
      skill: { id: 'sk_stars', name: 'Sternschnuppen', icon: 'skill3', sound: 'skill3', dur: 4, desc: 'Sternschnuppen regnen 4 Sekunden lang herab. Ihre Opfer lassen Extra-Eicheln fallen.' } },
    { id: 4, name: 'Sternenjäger', stars: 36, desc: 'Eigene Waffe: Laser. Dazu eine Spezial-Ladung mehr.', init: { weapon: 'laser', wl: 2, charge: 1 },
      skill: { id: 'sk_rainbow', name: 'Regenbogen-Kanone', icon: 'skill4', sound: 'skill4', dur: 3, desc: 'Ein riesiger Regenbogenstrahl brennt 3 Sekunden lang quer über den Bildschirm.' } },
    // Planes 5-24 (js/planes.js draws them). init: any talent id or weapon / wl / hp / charge / shield; fly: sp speed, tilt, bob (hover height),
    // drift (keyboard inertia), ex exhaust particle.
    X(5, 'Brummkopter', 2, 'Schwebt ganz ruhig. Eigene Waffe: Streuschuss.', { weapon: 'spread' }, { tilt: 0.3, bob: 1.6, ex: 'puff' }, 'tornado', 'Wirbelsturm', 4.2, 'wind', 'Zwei Tornados ziehen los und reissen alles in ihren Trichter.'),
    X(14, 'Papierflieger', 0, 'Winzig und flink, dafür ein Herz weniger. Eigene Waffe: Bumerang.', { weapon: 'boom', hp: -1, turbo: 1, tiny: true }, { sp: 0.15, tilt: 1.6, ex: '' }, 'flock', 'Papierschwarm', 2.6, 'wind', 'Ein Schwarm aus Papierfliegern sucht sich seine Ziele selbst.'),
    X(7, 'Wolkengleiter', 8, 'Gleitet weich nach. Eigene Waffe: Wellen-Schuss. Dazu mehr Erfahrung.', { weapon: 'wave', xpup: 1 }, { drift: 1, tilt: 1.5, ex: '' }, 'thermal', 'Aufwind', 4, 'wind', 'Warme Luftwirbel steigen auf und schleudern Gegner in die Höhe.'),
    X(10, 'Regenbogenballon', 10, 'Langsam, aber mit zwei Herzen mehr. Eigene Waffe: Sternen-Schuss.', { weapon: 'star', hp: 2 }, { sp: -0.12, tilt: 0.1, bob: 2.4, ex: '' }, 'balloons', 'Ballonparade', 4, 'magic', 'Dutzende Ballons steigen auf und platzen an den Gegnern.'),
    X(12, 'Alter Doppeldecker', 12, 'Eigene Waffe: Doppel-Schuss. Schiesst auch nach hinten.', { weapon: 'double', rear: 1 }, { ex: 'puff' }, 'squad', 'Looping-Staffel', 4.6, 'engine', 'Vier Freunde fliegen Loopings und feuern aus allen Rohren.'),
    X(16, 'Quadro', 16, 'Startet mit Wach-Drohne und Kreisel-Nüssen.', { drone: 1, orbit: 1 }, { tilt: 0.2, bob: 1.2, ex: '' }, 'emp', 'EMP-Puls', 1.6, 'zap', 'Drei Pulswellen löschen Kugeln und legen alle Gegner kurz lahm.'),
    X(22, 'Luft-U-Boot', 18, 'Startet mit Eichel-Raketen Stufe 2.', { mis: 2 }, { sp: -0.06, tilt: 0.6, ex: 'bubp' }, 'torpedo', 'Torpedo-Salve', 2.8, 'water', 'Schlängelnde Torpedos explodieren mit grossem Radius.'),
    X(13, 'Wasserflugzeug', 20, 'Eigene Waffe: Seifenblasen, schon auf Stufe 2.', { weapon: 'bubble', wl: 2 }, { ex: 'bubp' }, 'tide', 'Riesenwelle', 2.8, 'water', 'Eine haushohe Welle rollt durch die ganze Stufe.'),
    X(9, 'Dicker Zeppelin', 22, 'Behäbig, dafür drei Herzen mehr. Eigene Waffe: Kirsch-Bomben.', { weapon: 'cherry', wl: 2, hp: 3 }, { sp: -0.18, tilt: 0.1, bob: 1.6, ex: 'puff' }, 'bombs', 'Bombenteppich', 3.4, 'boom', 'Dicke Bomben regnen Reihe um Reihe über den Bildschirm.'),
    X(15, 'Lenkdrachen', 26, 'Eigene Waffe: Kettenblitz. Dazu ein Wölkchen.', { weapon: 'lightning', cloud: 1 }, { tilt: 1.4, bob: 2, ex: '' }, 'thunder', 'Donnerwetter', 3.6, 'zap', 'Blitz um Blitz schlägt in die Gegner ein.'),
    X(6, 'Düsenjet', 28, 'Der Schnellste. Eigene Waffe: Laser. Dazu Durchschuss.', { weapon: 'laser', pierce: 1 }, { sp: 0.25, tilt: 1.3, ex: 'tr_fire' }, 'sonic', 'Überschallknall', 1.8, 'boom', 'Fünf Schockwellen rasen durch alles hindurch.'),
    X(23, 'Badewanne', 30, 'Eigene Waffe: Seifenblasen. Dazu Regenschirm und Schutzblase.', { umbrella: 1, shield: true, weapon: 'bubble' }, { sp: -0.05, tilt: 0.5, bob: 1.4, ex: 'bubp' }, 'foam', 'Schaumparty', 4.2, 'water', 'Schaumberge füllen die Luft und bremsen alles aus.'),
    X(20, 'Hexenbesen', 32, 'Eigene Waffe: Strudel. Dazu Glücksklee.', { weapon: 'vortex', luck: 1 }, { sp: 0.08, tilt: 1.4, ex: 'tr_star' }, 'pumpkin', 'Kürbiszauber', 4, 'magic', 'Freche Kürbisse hüpfen kreuz und quer durchs Bild.'),
    X(18, 'Libelle', 34, 'Sehr wendig. Startet mit Schnellfeuer und Glückstreffern.', { rate: 1, crit: 1 }, { sp: 0.18, tilt: 0.8, bob: 1, ex: '' }, 'slash', 'Sirr-Klingen', 2.4, 'wind', 'Blitzschnell von Gegner zu Gegner, unverwundbar und mit scharfen Flügeln.'),
    X(19, 'Fliegender Teppich', 38, 'Eigene Waffe: Jo-Jo. Dazu ein Sparschwein.', { weapon: 'yoyo', wl: 2, piggy: 1 }, { tilt: 1, bob: 2, ex: 'tr_star' }, 'genie', 'Flaschengeist', 3.8, 'magic', 'Ein Katzengeist aus der Lampe teilt riesige Pfotenhiebe aus.'),
    X(21, 'Himmelslok', 40, 'Eigene Waffe: Konfetti-Kanone. Dazu ein Stachelrumpf.', { weapon: 'shotgun', thorns: 1, hp: 1 }, { sp: -0.08, tilt: 0.4, ex: 'puff' }, 'ghosttrain', 'Geisterzug', 3.4, 'engine', 'Ein langer Geisterzug donnert zweimal über den Bildschirm.'),
    X(8, 'Fliegende Untertasse', 43, 'Eigene Waffe: Regenbogen-Strahl. Dazu ein Magnet.', { weapon: 'beam', magnet: 1 }, { sp: 0.05, tilt: 0.2, bob: 2, ex: '' }, 'tractor', 'Mutterschiff', 4, 'magic', 'Das Mutterschiff saugt Gegner mit seinem Lichtstrahl auf.'),
    X(11, 'Bastelrakete', 46, 'Eigene Waffe: Chili-Flamme. Dazu ein Kometenschweif.', { weapon: 'fire', trail: 1 }, { sp: 0.15, ex: 'tr_fire' }, 'bigrocket', 'Countdown', 2.2, 'engine', 'Eine Riesenrakete fliegt zum stärksten Gegner und macht einen gewaltigen Knall.'),
    X(17, 'Nachtschatten', 50, 'Eigene Waffe: Laser. Dazu Glückstreffer, Durchschuss und Abpraller.', { weapon: 'laser', crit: 1, pierce: 1, ricochet: 1 }, { sp: 0.12, ex: '' }, 'ghost', 'Schattenflug', 3.4, 'magic', 'Unsichtbar und unverwundbar markierst du Gegner. Am Ende knallt es überall.'),
    X(24, 'Mecha-Drache', 55, 'Die Legende. Eigene Waffe: Chili-Flamme auf Stufe 3. Dazu Popcorn und ein Herz mehr.', { weapon: 'fire', wl: 3, popcorn: 1, hp: 1 }, { sp: 0.1, tilt: 0.8, bob: 1.6, ex: 'tr_fire' }, 'dragonfire', 'Drachenatem', 3.2, 'boom', 'Ein gewaltiger Feuerstrahl schwenkt über den ganzen Himmel.')
  ].sort((a, b) => a.id - b.id);
  // Workshop upgrades. One source of truth for numbers AND texts:
  //   lv[l]  – cumulative effect at level l (0..5); js/game.js reads these numbers (makePlayer / loadStage / flyHurt),
  //   say(l) – what buying level l adds, built from the same numbers; js/meta.js shows it in the Werkstatt.
  const COST = [80, 200, 400, 700, 1100];
  const pc = v => Math.round(v * 100) + '%';
  const U = (id, name, desc, icon, lv, say) => ({ id: id, name: name, desc: desc, icon: icon, max: 5, cost: COST.slice(), lv: lv, say: function (l) { return say(lv[l], lv[l - 1], l); } });
  const lin = (key, step) => [0, 1, 2, 3, 4, 5].map(l => { const o = {}; o[key] = +(step * l).toFixed(2); return o; });
  const UPGRADES = [
    U('hull', 'Rumpf', '+1 Herz auf Stufe 1, 3 und 5. Stufe 2 und 4: Notreparatur.', 'ic_hull',
      [{ hp: 0, repair: 0 }, { hp: 1, repair: 0 }, { hp: 1, repair: 1 }, { hp: 2, repair: 1 }, { hp: 2, repair: 2 }, { hp: 3, repair: 2 }],
      (n, o) => n.hp > o.hp ? '+1 Herz (gesamt +' + n.hp + ')' : 'Notreparatur: ' + n.repair + '-mal pro Flug gibt es beim letzten Herz eines zurück'),
    U('power', 'Wumms', '+8% Schaden pro Stufe.', 'ic_power', lin('dmg', 0.08), n => '+8% Schaden (gesamt +' + pc(n.dmg) + ')'),
    U('rate', 'Schnellfeuer', '+5% Feuerrate pro Stufe.', 'ic_rate', lin('rate', 0.05), n => '+5% Feuerrate (gesamt +' + pc(n.rate) + ')'),
    U('magnet', 'Magnet', 'Grössere Sammelreichweite pro Stufe.', 'ic_magnet', lin('mag', 0.45), n => '+45% Sammelreichweite (gesamt +' + pc(n.mag) + ')'),
    U('bombs', 'Spezial-Lager', '+1 Spezial-Ladung auf Stufe 2 und 4, schnelleres Aufladen auf 1, 3 und 5.', 'ic_bombs',
      [{ cap: 0, charge: 0 }, { cap: 0, charge: 0.15 }, { cap: 1, charge: 0.15 }, { cap: 1, charge: 0.3 }, { cap: 2, charge: 0.3 }, { cap: 2, charge: 0.45 }],
      (n, o) => n.cap > o.cap ? '+1 Spezial-Ladung (gesamt +' + n.cap + ')' : 'Spezial lädt 15% schneller (gesamt +' + pc(n.charge) + ')'),
    U('xp', 'Schlaukopf', '+8% Erfahrung pro Stufe.', 'ic_xp', lin('xp', 0.08), n => '+8% Erfahrung (gesamt +' + pc(n.xp) + ')'),
    U('luck', 'Glück', '+1 Karten-Neumischen auf Stufe 1, 3 und 5, dazwischen mehr Eicheln.', 'ic_luck',
      [{ reroll: 0, drop: 0 }, { reroll: 1, drop: 0 }, { reroll: 1, drop: 0.12 }, { reroll: 2, drop: 0.12 }, { reroll: 2, drop: 0.24 }, { reroll: 3, drop: 0.24 }],
      (n, o) => n.reroll > o.reroll ? '+1 Karten-Neumischen pro Flug (gesamt ' + n.reroll + ')' : 'Kleine Gegner lassen öfter Eicheln fallen (gesamt +' + pc(n.drop) + ' Chance)'),
    U('revive', 'Schutzengel', 'Längerer Schutz nach Treffern. Stufe 3: 1 Wiederbelebung pro Flug, Stufe 5: 2.', 'ic_revive',
      [{ inv: 0, revives: 0, hearts: 0 }, { inv: 0.3, revives: 0, hearts: 0 }, { inv: 0.6, revives: 0, hearts: 0 }, { inv: 0.6, revives: 1, hearts: 2 }, { inv: 0.6, revives: 1, hearts: 3 }, { inv: 0.6, revives: 2, hearts: 3 }],
      (n, o) => n.revives > o.revives ? (n.revives === 1 ? '1 Wiederbelebung pro Flug (mit ' + n.hearts + ' Herzen)' : '2 Wiederbelebungen pro Flug') : n.hearts > o.hearts ? 'Wiederbelebung mit ' + n.hearts + ' Herzen' : '+0,3 s Schutz nach Treffern (gesamt +' + String(n.inv).replace('.', ',') + ' s)')
  ];
  const UPG = {}; UPGRADES.forEach(u => { UPG[u.id] = u; });

  // Missions ("Aufträge"): stat = key in save.stats (or the derived keys stars / clears), goal, acorn reward.
  const M = (id, name, desc, stat, goal, reward) => ({ id: id, name: name, desc: desc, stat: stat, goal: goal, reward: reward });
  const MISSIONS = [
    M('kills1', 'Erste Abschüsse', 'Besiege 50 Gegner.', 'kills', 50, 40),
    M('kills2', 'Schädlingsjäger', 'Besiege 400 Gegner.', 'kills', 400, 120),
    M('kills3', 'Himmelsfeger', 'Besiege 2000 Gegner.', 'kills', 2000, 400),
    M('wasp', 'Bienenschreck', 'Besiege 80 Bienen.', 'k_wasp', 80, 60),
    M('moth', 'Mottenkiste', 'Besiege 120 Motten.', 'k_moth', 120, 80),
    M('snail', 'Schneckentempo', 'Besiege 25 Schnecken.', 'k_snail', 25, 120),
    M('ufo', 'Unbekannte Flugobjekte', 'Besiege 30 Spielzeug-UFOs.', 'k_ufo', 30, 150),
    M('armor', 'Dosenöffner', 'Besiege 25 Panzerkäfer.', 'k_armor', 25, 200),
    M('elite', 'Elitejäger', 'Besiege 15 Elite-Gegner.', 'elites', 15, 150),
    M('clear1', 'Abgehoben', 'Schaffe deine erste Stufe.', 'clears', 1, 50),
    M('clear2', 'Weltenbummler', 'Schaffe 8 verschiedene Stufen.', 'clears', 8, 200),
    M('clear3', 'Kleiner Held', 'Schaffe alle 20 Stufen.', 'clears', 20, 800),
    M('boss1', 'Königinnensturz', 'Besiege deinen ersten Endgegner.', 'bosses', 1, 100),
    M('boss2', 'Endgegner-Schreck', 'Besiege 5 Endgegner.', 'bosses', 5, 400),
    M('stars1', 'Goldsucher', 'Sammle 6 Goldeicheln.', 'stars', 6, 80),
    M('stars2', 'Goldrausch', 'Sammle 24 Goldeicheln.', 'stars', 24, 250),
    M('stars3', 'Schatzmeister', 'Sammle 60 Goldeicheln.', 'stars', 60, 1000),
    M('stars4', 'Goldrausch', 'Sammle 120 Goldeicheln.', 'stars', 120, 2500),
    M('combo1', 'In Fahrt', 'Erreiche eine 30er-Kombo.', 'maxCombo', 30, 50),
    M('combo2', 'Nicht zu stoppen', 'Erreiche eine 120er-Kombo.', 'maxCombo', 120, 200),
    M('nohit', 'Ohne Kratzer', 'Besiege einen Endgegner, ohne im Flug getroffen zu werden.', 'noHitBoss', 1, 250),
    M('cards', 'Kartenhai', 'Wähle 60 Karten.', 'cards', 60, 120),
    M('skill', 'Spezialist', 'Setze 25 Mal deine Spezialfähigkeit ein.', 'skills', 25, 100),
    M('level', 'Überflieger', 'Erreiche Flug-Stufe 12 in einem Flug.', 'maxLevel', 12, 150),
    M('acorns', 'Eichhörnchen-Vorrat', 'Sammle insgesamt 3000 Eicheln.', 'acornsTotal', 3000, 300),
    M('perfect', 'Haarscharf', 'Weiche 25-mal perfekt aus.', 'perfect', 25, 150),
    M('bounce', 'Hüpfpilz', 'Springe 20-mal auf einem Pilz.', 'bounce', 20, 80),
    M('hives', 'Honigdieb', 'Öffne 15 Bienenstöcke.', 'hives', 15, 100),
    M('syn', 'Tüftler', 'Entdecke 4 Synergien.', 'syn', 4, 200),
    M('legs3', 'Fernweh', 'Schaffe 3 Etappen in einem Endlos-Flug.', 'legs', 3, 300),
    M('legs12', 'Einmal um die Welt', 'Schaffe 12 Etappen in einem Endlos-Flug.', 'legs', 12, 1000)
  ];

  window.CONTENT = { START: START, UNLOCKS: UNLOCKS, OPENAT: OPENAT, HATS: HATS, PAINTS: PAINTS, SYNERGIES: SYNERGIES, RARITY: RARITY, WORLDS: WORLDS, STAGES: STAGES, ENEMIES: ENEMIES, BOSSES: BOSSES, POWERUPS: POWERUPS, PILOTS: PILOTS, PLANES: PLANES, UPGRADES: UPGRADES, UPG: UPG, MISSIONS: MISSIONS };
})();
