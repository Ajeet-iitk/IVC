/* ═══════════════════════════════════════════════════════════════
   Settings + persistent progress
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  const KEY = 'ivc.settings.v1';
  const PKEY = 'ivc.progress.v1';

  const DEFAULTS = {
    lang: 'en',
    theme: 'auto',
    pixelScale: 1,
    crt: false,
    grain: true,
    timeOfDay: 7.5,
    timeSpeed: 1,
    labels: true,
    minimap: true,
    hints: true,
    music: true,
    musicVol: 0.45,
    track: 0,
    puppyVoice: true,
    puppyVol: 0.8,
    puppySound: 'whimper',
    gameDifficulty: 1,
    gameAutoPause: true,
    gameIntro: true,
    musicTempo: 1,
    musicReverb: 0.35,
    shuffle: false,
    autoMood: false,
    sfx: true,
    sfxVol: 0.65,
    reduceMotion: false,
    fastTravel: true,
    syncUI: false,
    cameraView: 'tilt',
    sealStamps: false,
    stampSize: 'medium',
    stampLife: 4,
    stampSound: true,
    stampMotif: 'random',
    companion: true,
    companionKind: 'dog'
  };

  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (!raw) return { ...DEFAULTS };
      return { ...DEFAULTS, ...JSON.parse(raw) };
    } catch (e) { return { ...DEFAULTS }; }
  }
  let state = load();
  const subs = new Set();
  let themeTimer = null;

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function resolveTheme() {
    if (state.theme === 'day') return 'day';
    if (state.theme === 'night') return 'night';
    const h = new Date().getHours();
    return (h >= 6 && h < 18) ? 'day' : 'night';
  }

  function applyTheme(animate) {
    const next = resolveTheme();
    const root = document.documentElement;
    if (root.dataset.theme === next) return;
    if (animate) {
      root.classList.add('theming');
      clearTimeout(themeTimer);
      themeTimer = setTimeout(() => root.classList.remove('theming'), 1200);
    }
    root.dataset.theme = next;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'night' ? '#0b111d' : '#f4e7cc');
  }

  function apply() {
    applyTheme(true);
    const body = document.body;
    if (!body) return;
    body.classList.toggle('crt', !!state.crt);
    body.classList.toggle('no-grain', !state.grain);
    body.classList.toggle('reduce-motion', !!state.reduceMotion);
    body.classList.toggle('muted', !state.music && !state.sfx);
    body.classList.toggle('fast-travel', !!state.fastTravel);
    body.dataset.pixel = state.pixelScale;
    document.querySelectorAll('.lang-seg .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === state.lang));
    IVC.i18n.setLang(state.lang);
    if (IVC.Audio) IVC.Audio.sync();
    subs.forEach(fn => { try { fn(state); } catch (e) {} });
  }

  function set(key, val, opts) {
    state[key] = val;
    save();
    apply();
    return state[key];
  }

  function get(key) { return state[key]; }

  // ── progress ─────────────────────────────────────────────
  function loadProgress() {
    try {
      const raw = localStorage.getItem(PKEY);
      const base = { eggs: [], artefacts: [], visited: [], quests: {}, best: {}, unlocked: [] };
      if (!raw) return base;
      return { ...base, ...JSON.parse(raw) };
    } catch (e) { return { eggs: [], artefacts: [], visited: [], quests: {}, best: {}, unlocked: [] }; }
  }
  let progress = loadProgress();
  const psubs = new Set();
  function saveProgress() {
    try { localStorage.setItem(PKEY, JSON.stringify(progress)); } catch (e) {}
    psubs.forEach(fn => { try { fn(progress); } catch (e) {} });
  }
  const Progress = {
    get() { return progress; },
    hasEgg(id) { return progress.eggs.includes(id); },
    hasArtefact(id) { return progress.artefacts.includes(id); },
    addEgg(id) {
      if (progress.eggs.includes(id)) return false;
      progress.eggs.push(id); saveProgress(); return true;
    },
    addArtefact(id) {
      if (progress.artefacts.includes(id)) return false;
      progress.artefacts.push(id); saveProgress(); return true;
    },
    visit(city) {
      if (progress.visited.includes(city)) return false;
      progress.visited.push(city); saveProgress(); return true;
    },
    quest(city, id) {
      const q = progress.quests[city] || (progress.quests[city] = []);
      if (q.includes(id)) return false;
      q.push(id); saveProgress(); return true;
    },
    questDone(city, id) { return (progress.quests[city] || []).includes(id); },
    isUnlocked(id) { return !id || (progress.unlocked || []).includes(id); },
    unlockCity(id) {
      progress.unlocked = progress.unlocked || [];
      if (progress.unlocked.includes(id)) return false;
      progress.unlocked.push(id); saveProgress(); return true;
    },
    best(game) { return progress.best[game] || null; },
    setBest(game, score) {
      const cur = progress.best[game];
      let better = false;
      if (!cur) better = true;
      else if (score.lowerIsBetter) better = score.value < cur.value;
      else better = score.value > cur.value;
      if (better) { progress.best[game] = score; saveProgress(); }
      return better;
    },
    reset() {
      progress = { eggs: [], artefacts: [], visited: [], quests: {}, best: {}, unlocked: [] };
      saveProgress();
    },
    onChange(fn) { psubs.add(fn); return () => psubs.delete(fn); }
  };

  // re-evaluate auto theme every minute
  setInterval(() => { if (state.theme === 'auto') applyTheme(true); }, 60000);

  IVC.Settings = {
    DEFAULTS,
    all: () => state,
    get: (k) => (k === undefined ? state : state[k]),
    set,
    apply,
    applyTheme,
    resolveTheme,
    onChange(fn) { subs.add(fn); return () => subs.delete(fn); }
  };
  IVC.Progress = Progress;
})(window.IVC);
