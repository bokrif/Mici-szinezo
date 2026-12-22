/* Mici Színező – halk zenedoboz-zene rajzolás közben.
 * A hangokat a böngésző Web Audio API-ja állítja elő, nincs letöltött hangfájl,
 * így offline is szól. A dallamok: egy saját szerzemény és két közkincs dal.
 */
(function () {
  'use strict';

  const PREF_KEY = 'mici-zene';
  const MASTER_VOLUME = 0.16;

  // ------------------------------------------------------------------ dallamok
  // Egy hang: [hangnév vagy null (szünet), hossz egységben]. A "bars" az ütemenkénti kísérő akkord.
  const CHORDS = {
    C: ['C3', 'E4', 'G4'], F: ['F3', 'A4', 'C5'], G: ['G3', 'B4', 'D5'], Am: ['A2', 'C5', 'E4'],
  };

  const TRACKS = [
    {
      name: 'Zenedoboz',           // saját, egyszerű bölcsődal-dallam (3/4)
      unit: 60 / 96,               // egy egység = negyed, 96 bpm
      bar: 3,
      notes: [
        ['E5', 2], ['G5', 1], ['C6', 2], ['B5', 1], ['A5', 2], ['G5', 1], ['E5', 3],
        ['F5', 2], ['A5', 1], ['G5', 2], ['E5', 1], ['D5', 2], ['E5', 1], ['C5', 3],
        ['E5', 1], ['G5', 1], ['C6', 1], ['B5', 1], ['A5', 1], ['G5', 1], ['A5', 2], ['F5', 1], ['G5', 3],
        ['E5', 1], ['F5', 1], ['G5', 1], ['A5', 1], ['G5', 1], ['E5', 1], ['D5', 2], ['G5', 1], ['C5', 3],
      ],
      bars: ['C', 'C', 'F', 'C', 'F', 'C', 'G', 'C', 'C', 'G', 'F', 'C', 'C', 'Am', 'G', 'C'],
    },
    {
      name: 'Csendes éj',          // Franz Xaver Gruber, 1818 – közkincs (6/8)
      unit: 60 / 150,              // egy egység = nyolcad
      bar: 6,
      notes: [
        ['G5', 1.5], ['A5', 0.5], ['G5', 1], ['E5', 3], ['G5', 1.5], ['A5', 0.5], ['G5', 1], ['E5', 3],
        ['D6', 2], ['D6', 1], ['B5', 3], ['C6', 2], ['C6', 1], ['G5', 3],
        ['A5', 2], ['A5', 1], ['C6', 1.5], ['B5', 0.5], ['A5', 1], ['G5', 1.5], ['A5', 0.5], ['G5', 1], ['E5', 3],
        ['A5', 2], ['A5', 1], ['C6', 1.5], ['B5', 0.5], ['A5', 1], ['G5', 1.5], ['A5', 0.5], ['G5', 1], ['E5', 3],
        ['D6', 2], ['D6', 1], ['F6', 1.5], ['D6', 0.5], ['B5', 1], ['C6', 3], ['E6', 3],
        ['C6', 1.5], ['G5', 0.5], ['E5', 1], ['G5', 1.5], ['F5', 0.5], ['D5', 1], ['C5', 6],
      ],
      bars: ['C', 'C', 'G', 'C', 'F', 'C', 'F', 'C', 'G', 'C', 'G', 'C'],
    },
    {
      name: 'Csengő',              // James Lord Pierpont, 1857 – közkincs (4/4)
      unit: 60 / 132,
      bar: 4,
      notes: [
        ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['E5', 1], ['E5', 2],
        ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
        ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
        ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
        ['E5', 1], ['E5', 1], ['E5', 2], ['E5', 1], ['E5', 1], ['E5', 2],
        ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
        ['F5', 1], ['F5', 1], ['F5', 1], ['F5', 1], ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
        ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4],
      ],
      bars: ['C', 'C', 'C', 'C', 'F', 'C', 'G', 'G', 'C', 'C', 'C', 'C', 'F', 'C', 'G', 'C'],
    },
  ];

  const SEMI = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function freq(name) {
    const m = /^([A-G])(#?)(\d)$/.exec(name);
    const midi = 12 * (+m[3] + 1) + SEMI[m[1]] + (m[2] ? 1 : 0);
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  // ------------------------------------------------------------------ hangszer
  let ctx = null, master = null, bus = null;

  function setupAudio() {
    if (ctx) return true;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    // iPad: a „lejátszás” hangkategória miatt akkor is szól, ha a némítás be van kapcsolva
    // (a zenét az appon belüli gombbal lehet kikapcsolni).
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    // lágy visszhang: késleltetés visszacsatolással, tompított magasokkal
    bus = ctx.createGain();
    const dry = ctx.createGain(); dry.gain.value = 1;
    const delay = ctx.createDelay(1); delay.delayTime.value = 0.27;
    const fb = ctx.createGain(); fb.gain.value = 0.32;
    const tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 2200;
    const wet = ctx.createGain(); wet.gain.value = 0.3;
    bus.connect(dry); dry.connect(master);
    bus.connect(delay); delay.connect(tone); tone.connect(fb); fb.connect(delay);
    tone.connect(wet); wet.connect(master);
    return true;
  }

  // Zenedoboz-hang: gyors megütés, hosszú lecsengés, pár felhang.
  function chime(f, t, vol, length) {
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + length);
    g.connect(bus);
    [[1, 1], [2, 0.28], [3.01, 0.08], [5.4, 0.03]].forEach(([mul, amp]) => {
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.value = f * mul;
      const og = ctx.createGain();
      og.gain.value = amp;
      o.connect(og); og.connect(g);
      o.start(t); o.stop(t + length + 0.05);
    });
  }

  // ------------------------------------------------------------------ ütemező
  let playing = false, timer = null;
  let trackIdx = 0, noteIdx = 0, nextTime = 0, barPos = 0, barIdx = 0;

  function startTrack(at) {
    noteIdx = 0; barPos = 0; barIdx = 0; nextTime = at;
  }

  function scheduleChord(track, t) {
    const ch = CHORDS[track.bars[barIdx % track.bars.length]];
    if (!ch) return;
    const beat = track.unit * (track.bar === 6 ? 3 : 1);
    chime(freq(ch[0]), t, 0.16, 2.2);
    const beats = track.bar === 6 ? 2 : track.bar;
    for (let b = 1; b < beats; b++) {
      chime(freq(ch[1]), t + b * beat, 0.05, 1.2);
      chime(freq(ch[2]), t + b * beat, 0.05, 1.2);
    }
  }

  function tick() {
    if (!playing || !ctx) return;
    const horizon = ctx.currentTime + 0.35;
    while (nextTime < horizon) {
      const track = TRACKS[trackIdx];
      if (noteIdx >= track.notes.length) {         // dal vége: rövid szünet, jöhet a következő
        trackIdx = (trackIdx + 1) % TRACKS.length;
        startTrack(nextTime + 2.4);
        continue;
      }
      if (barPos === 0) scheduleChord(track, nextTime);
      const [name, len] = track.notes[noteIdx++];
      const dur = len * track.unit;
      if (name) chime(freq(name), nextTime, 0.3, Math.max(1.1, dur * 2.2));
      nextTime += dur;
      barPos += len;
      while (barPos >= track.bar - 1e-6) { barPos -= track.bar; barIdx++; }
    }
  }

  // Régebbi iPadeken a hang csak akkor „nyílik ki”, ha érintés közben azonnal megszólal
  // valami: ezért egy néma, egyetlen mintás hangot játszunk le.
  let unlocked = false;
  function unlockIOS() {
    if (unlocked || !ctx) return;
    try {
      const src = ctx.createBufferSource();
      src.buffer = ctx.createBuffer(1, 1, 22050);
      src.connect(ctx.destination);
      src.start(0);
      if (ctx.state === 'running') unlocked = true;
    } catch (e) {}
  }

  function play() {
    if (!setupAudio()) return;
    if (ctx.state !== 'running') ctx.resume().catch(() => {});
    unlockIOS();
    if (playing) return;
    playing = true;
    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
    master.gain.linearRampToValueAtTime(MASTER_VOLUME, ctx.currentTime + 1.2);
    startTrack(ctx.currentTime + 0.15);
    timer = setInterval(tick, 60);
    tick();
  }

  function stop() {
    if (!playing) return;
    playing = false;
    clearInterval(timer); timer = null;
    if (ctx) {
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.setValueAtTime(master.gain.value, t);
      master.gain.linearRampToValueAtTime(0, t + 0.4);
    }
  }

  // ------------------------------------------------------------------ gomb és beállítás
  function readPref() {
    try { const v = localStorage.getItem(PREF_KEY); return v === null ? true : v === '1'; } catch (e) { return true; }
  }
  function writePref(on) {
    try { localStorage.setItem(PREF_KEY, on ? '1' : '0'); } catch (e) {}
  }

  let wanted = readPref();

  const ICON_ON = `<svg viewBox="0 0 48 48"><path d="M18 34 L18 10 L40 6 L40 30" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><ellipse cx="13" cy="35" rx="6.5" ry="5" fill="currentColor"/><ellipse cx="35" cy="31" rx="6.5" ry="5" fill="currentColor"/><path d="M18 17 L40 13" stroke="currentColor" stroke-width="4"/></svg>`;
  const ICON_OFF = ICON_ON.replace('</svg>', `<path d="M6 6 L42 42" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/></svg>`);

  function syncButtons() {
    document.querySelectorAll('.btn-music').forEach((b) => {
      b.innerHTML = wanted ? ICON_ON : ICON_OFF;
      b.setAttribute('aria-pressed', wanted ? 'true' : 'false');
      b.setAttribute('aria-label', wanted ? 'Zene kikapcsolása' : 'Zene bekapcsolása');
      b.classList.toggle('on', wanted);
    });
  }

  function toggle() {
    wanted = !wanted;
    writePref(wanted);
    syncButtons();
    if (wanted) play(); else stop();
  }

  function init() {
    syncButtons();
    document.querySelectorAll('.btn-music').forEach((b) => b.addEventListener('click', (e) => { e.stopPropagation(); toggle(); }));
    // A böngészők csak érintés után engednek hangot. Az iPad Safari a koppintás elejét
    // (pointerdown/touchstart) nem fogadja el, csak a végét, ezért arra is figyelünk.
    // A figyelés megmarad: ha az iPad közben elnémította a hangot (pl. másik app, hívás),
    // a következő koppintás újraindítja.
    const kick = (e) => {
      if (!wanted) return;
      if (e.target && e.target.closest && e.target.closest('.btn-music')) return;
      if (!playing) play();
      else if (ctx && ctx.state !== 'running') ctx.resume().catch(() => {});
      unlockIOS();
    };
    ['pointerdown', 'pointerup', 'touchend', 'click', 'keydown'].forEach((ev) =>
      document.addEventListener(ev, kick, { capture: true, passive: true }));
    document.addEventListener('visibilitychange', () => {
      if (!ctx) return;
      if (document.hidden) ctx.suspend().catch(() => {});
      else if (playing) ctx.resume().catch(() => {});
    });
  }

  window.MiciMusic = { play, stop, toggle, get playing() { return playing; } };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
