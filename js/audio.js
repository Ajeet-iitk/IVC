/* ═══════════════════════════════════════════════════════════════
   Procedural audio — tanpura, flute, tabla, water. Zero assets.
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  let ctx = null, master, musicBus, sfxBus, drone = null, noiseBuf = null;
  let timer = null, nextTime = 0, step = 0, started = false;
  let track = 0;
  let lastStep = 0;

  const TRACKS = [
    { name: 'Indus Dawn', root: 146.83, scale: [0, 2, 3, 5, 7, 9, 10], tempo: 0.62, flute: 0.55, drone: 0.055, wave: 0 },
    { name: 'Citadel Nights', root: 130.81, scale: [0, 1, 4, 5, 7, 8, 11], tempo: 0.92, flute: 0.32, drone: 0.065, wave: 0 },
    { name: 'Lothal Tide', root: 164.81, scale: [0, 1, 3, 5, 7, 8, 10], tempo: 0.5, flute: 0.42, drone: 0.045, wave: 0.05 }
  ];

  function now() { return ctx ? ctx.currentTime : 0; }

  function init() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.knee.value = 22; comp.ratio.value = 3;
    comp.attack.value = 0.01; comp.release.value = 0.3;
    master.connect(comp).connect(ctx.destination);

    musicBus = ctx.createGain(); musicBus.gain.value = 0;
    sfxBus = ctx.createGain(); sfxBus.gain.value = 0;
    musicBus.connect(master); sfxBus.connect(master);

    // noise buffer
    const len = ctx.sampleRate * 2;
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

    return ctx;
  }

  function sync() {
    if (!ctx || !IVC.Settings) return;
    const s = IVC.Settings.all();
    const t = ctx.currentTime;
    musicBus.gain.cancelScheduledValues(t);
    sfxBus.gain.cancelScheduledValues(t);
    musicBus.gain.setTargetAtTime(s.music ? s.musicVol * 0.34 : 0, t, 0.25);
    sfxBus.gain.setTargetAtTime(s.sfx ? s.sfxVol * 0.5 : 0, t, 0.05);
    if (s.track !== track) { track = s.track; rebuildDrone(); }
    if (s.music && !started) startMusic();
    if (!s.music) stopMusic();
  }

  function startMusic() {
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    started = true;
    rebuildDrone();
    if (!timer) {
      nextTime = ctx.currentTime + 0.15;
      timer = setInterval(schedule, 220);
      schedule();
    }
  }
  function stopMusic() {
    started = false;
    if (timer) { clearInterval(timer); timer = null; }
    if (drone) {
      try { drone.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.3); } catch (e) {}
      const d = drone; drone = null;
      setTimeout(() => { try { d.stop(); } catch (e) {} }, 900);
    }
  }

  function rebuildDrone() {
    if (!ctx || !started) return;
    if (drone) {
      try { drone.gain.gain.setTargetAtTime(0, ctx.currentTime, 0.2); } catch (e) {}
      const old = drone; setTimeout(() => { try { old.stop(); } catch (e) {} }, 700);
    }
    const cfg = TRACKS[track] || TRACKS[0];
    const t = ctx.currentTime;
    const g = ctx.createGain(); g.gain.value = 0;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 520; lp.Q.value = 0.6;
    const oscs = [];
    [1, 1.5, 2].forEach((mult, i) => {
      const o = ctx.createOscillator();
      o.type = i === 2 ? 'triangle' : 'sawtooth';
      o.frequency.value = cfg.root * mult * (i === 1 ? 0.998 : 1);
      const og = ctx.createGain();
      og.gain.value = i === 0 ? 0.5 : (i === 1 ? 0.22 : 0.12);
      o.connect(og).connect(lp);
      o.start();
      oscs.push(o);
    });
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.09;
    const lg = ctx.createGain(); lg.gain.value = 90;
    lfo.connect(lg).connect(lp.frequency); lfo.start();
    lp.connect(g).connect(musicBus);
    g.gain.setTargetAtTime(cfg.drone, t, 1.2);
    drone = { gain: g, stop: () => { oscs.forEach(o => o.stop()); lfo.stop(); }, lp };
  }

  function schedule() {
    if (!ctx || !started) return;
    const cfg = TRACKS[track] || TRACKS[0];
    while (nextTime < ctx.currentTime + 1.0) {
      const beat = cfg.tempo * (0.5 + Math.random() * 0.7);
      const s = step++;
      // plucked melody
      if (Math.random() < 0.72) {
        const deg = cfg.scale[Math.floor(Math.random() * cfg.scale.length)];
        const oct = Math.random() < 0.28 ? 2 : 1;
        pluck(cfg.root * oct * Math.pow(2, deg / 12), nextTime + Math.random() * 0.06, 0.09 + Math.random() * 0.05);
      }
      // flute phrase
      if (Math.random() < 0.20) {
        const deg = cfg.scale[Math.floor(Math.random() * cfg.scale.length)];
        flute(cfg.root * 2 * Math.pow(2, deg / 12), nextTime + 0.08, 1.1 + Math.random());
      }
      // soft frame drum
      if (s % 2 === 0 && Math.random() < 0.55) drum(nextTime + 0.02);
      // wave wash
      if (cfg.wave && Math.random() < 0.3) wash(nextTime, cfg.wave);
      nextTime += beat;
    }
  }

  function pluck(freq, t, vol) {
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = freq;
    const o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = freq * 2.01;
    const g = ctx.createGain(); g.gain.value = 0;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1800;
    o.connect(g); o2.connect(g); g.connect(lp).connect(musicBus);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
    o.start(t); o2.start(t); o.stop(t + 1.2); o2.stop(t + 1.2);
  }

  function flute(freq, t, dur) {
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = freq;
    const g = ctx.createGain(); g.gain.value = 0;
    const lfo = ctx.createOscillator(); lfo.frequency.value = 4.8;
    const lg = ctx.createGain(); lg.gain.value = 2.4;
    lfo.connect(lg).connect(o.frequency);
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2400;
    o.connect(g).connect(lp).connect(musicBus);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.075, t + 0.16);
    g.gain.setValueAtTime(0.075, t + dur * 0.65);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.start(t); lfo.start(t); o.stop(t + dur + 0.05); lfo.stop(t + dur + 0.05);
  }

  function drum(t) {
    const o = ctx.createOscillator(); o.type = 'sine';
    o.frequency.setValueAtTime(110, t);
    o.frequency.exponentialRampToValueAtTime(52, t + 0.18);
    const g = ctx.createGain(); g.gain.value = 0;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.16, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.28);
    o.connect(g).connect(musicBus); o.start(t); o.stop(t + 0.3);
    // slap
    const n = ctx.createBufferSource(); n.buffer = noiseBuf;
    const ng = ctx.createGain(); const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 1900; bp.Q.value = 0.8;
    ng.gain.setValueAtTime(0.05, t); ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
    n.connect(bp).connect(ng).connect(musicBus); n.start(t); n.stop(t + 0.09);
  }

  function wash(t, vol) {
    const n = ctx.createBufferSource(); n.buffer = noiseBuf; n.loop = true;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700;
    const g = ctx.createGain(); g.gain.value = 0;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.7);
    g.gain.linearRampToValueAtTime(0, t + 2.4);
    n.connect(lp).connect(g).connect(musicBus);
    n.start(t); n.stop(t + 2.5);
  }

  // ── SFX ────────────────────────────────────────────────
  function blip(freq, dur, type, vol, slide) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = type || 'square';
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, slide), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol || 0.18, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(sfxBus); o.start(t); o.stop(t + dur + 0.02);
  }
  function noiseHit(dur, freq, q, vol) {
    if (!ctx) return;
    const t = ctx.currentTime;
    const n = ctx.createBufferSource(); n.buffer = noiseBuf;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol || 0.2, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.connect(f).connect(g).connect(sfxBus); n.start(t); n.stop(t + dur + 0.02);
  }
  function bell(freq, dur, vol) {
    if (!ctx) return;
    const t = ctx.currentTime;
    [1, 2.02, 3.01].forEach((m, i) => {
      const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = freq * m;
      const g = ctx.createGain(); g.gain.value = 0;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime((vol || 0.16) / (i + 1.4), t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur * (1 - i * 0.18));
      o.connect(g).connect(sfxBus); o.start(t); o.stop(t + dur);
    });
  }

  const SFX = {
    click: () => blip(760, 0.05, 'square', 0.10, 520),
    tap: () => blip(520, 0.045, 'square', 0.07, 420),
    step: () => { const t = performance.now(); if (t - lastStep < 130) return; lastStep = t; noiseHit(0.05, 900 + Math.random() * 500, 1.4, 0.035); },
    water: () => noiseHit(0.42, 1200, 0.7, 0.12),
    seal: () => bell(660, 0.9, 0.14),
    chime: () => { bell(784, 1.1, 0.12); setTimeout(() => bell(1046, 1.3, 0.10), 130); },
    success: () => { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => bell(f, 0.7, 0.10), i * 110)); },
    error: () => blip(190, 0.18, 'sawtooth', 0.12, 120),
    coin: () => { blip(1200, 0.06, 'square', 0.08, 1500); setTimeout(() => blip(1600, 0.08, 'square', 0.06, 1200), 55); },
    splash: () => { noiseHit(0.5, 900, 0.5, 0.16); blip(300, 0.2, 'sine', 0.06, 140); },
    dig: () => { noiseHit(0.12, 600, 1.8, 0.10); blip(140, 0.09, 'triangle', 0.05, 90); },
    bark: () => { blip(330, 0.07, 'sawtooth', 0.10, 220); setTimeout(() => blip(260, 0.08, 'sawtooth', 0.09, 170), 90); },
    purr: () => { blip(150, 0.24, 'triangle', 0.06, 120); setTimeout(() => blip(140, 0.22, 'triangle', 0.05, 110), 120); },
    roar: () => { blip(120, 0.28, 'sawtooth', 0.09, 70); noiseHit(0.22, 420, 0.8, 0.05); },
    brush: () => noiseHit(0.16, 3200, 1.2, 0.05),
    sieve: () => { noiseHit(0.1, 1800, 1.4, 0.06); setTimeout(() => noiseHit(0.1, 2100, 1.4, 0.05), 90); },
    ping: () => bell(1200, 0.5, 0.07),
    yip: () => { blip(620, 0.06, 'square', 0.07, 900); setTimeout(() => blip(780, 0.07, 'square', 0.06, 1000), 70); },
    yap: () => { blip(380, 0.07, 'sawtooth', 0.09, 300); setTimeout(() => blip(420, 0.08, 'sawtooth', 0.08, 320), 110); },
    happy: () => { [0, 100, 200].forEach((d, i) => setTimeout(() => blip(480 + i * 90, 0.07, 'square', 0.07, 640 + i * 90), d)); },
    pant: () => { noiseHit(0.09, 2600, 1.2, 0.04); setTimeout(() => noiseHit(0.09, 2400, 1.2, 0.035), 200); setTimeout(() => noiseHit(0.09, 2600, 1.2, 0.03), 400); },
    whine: () => { blip(700, 0.35, 'sine', 0.06, 420); setTimeout(() => blip(560, 0.3, 'sine', 0.05, 340), 260); },
    sniff: () => { noiseHit(0.1, 3000, 1.5, 0.05); setTimeout(() => noiseHit(0.08, 3400, 1.5, 0.04), 130); },
    jcb: () => { noiseHit(0.5, 260, 0.9, 0.12); blip(70, 0.4, 'sawtooth', 0.05, 52); },
    camera: () => { noiseHit(0.05, 4000, 1.5, 0.08); blip(1500, 0.04, 'square', 0.05, 900); },
    unlock: () => { bell(880, 1.2, 0.12); setTimeout(() => bell(1320, 1.4, 0.1), 180); },
    page: () => noiseHit(0.18, 2400, 0.6, 0.05)
  };

  function play(name) {
    if (!ctx) return;
    if (!IVC.Settings || !IVC.Settings.get('sfx')) return;
    const fn = SFX[name]; if (fn) { try { fn(); } catch (e) {} }
  }

  function unlock() {
    init();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    sync();
  }

  document.addEventListener('visibilitychange', () => {
    if (!ctx) return;
    if (document.hidden) { try { ctx.suspend(); } catch (e) {} }
    else { try { ctx.resume(); } catch (e) {} }
  });

  IVC.Audio = {
    init, unlock, sync, play,
    TRACKS,
    setTrack(i) {
      track = i;
      if (IVC.Settings) IVC.Settings.set('track', i);
      rebuildDrone();
    },
    get trackName() { return (TRACKS[track] || TRACKS[0]).name; },
    get ready() { return !!ctx; }
  };
})(window.IVC);
