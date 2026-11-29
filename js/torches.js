/* ═══════════════════════════════════════════════════════════════
   FIRELIGHT — the Indus world had only the sun and fire.
   At night wooden torches stand along the page edges and light it;
   at dawn they gutter out. The day/night switch plays a short
   sunset / sunrise sweep (sun sinks, moon rises, torches ignite one by one).
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  // side, height (vh), size, shown on phones?
  const TORCHES = [
    { side: 'l', y: 20, s: 1.0, m: true }, { side: 'l', y: 52, s: 1.25, m: false }, { side: 'l', y: 80, s: 0.9, m: false },
    { side: 'r', y: 14, s: 0.9, m: false }, { side: 'r', y: 46, s: 1.2, m: true }, { side: 'r', y: 78, s: 1.0, m: false }
  ];
  let els = [], veil = null, wash = null, lastTheme = null, timers = [];

  function torchHTML() {
    return '<span class="t-glow"></span>' +
      '<span class="t-pole"><i class="k k1"></i><i class="k k2"></i><i class="k k3"></i></span>' +
      '<span class="t-head"><i></i><i></i><i></i></span>' +
      '<span class="t-flame"><i class="f f1"></i><i class="f f2"></i><i class="f f3"></i><i class="f f4"></i></span>' +
      '<span class="t-ember e1"></span><span class="t-ember e2"></span><span class="t-ember e3"></span><span class="t-ember e4"></span>' +
      '<span class="t-smoke s1"></span><span class="t-smoke s2"></span>';
  }

  function build() {
    if (els.length) return;
    veil = document.createElement('div'); veil.className = 'fire-veil'; veil.setAttribute('aria-hidden', 'true');
    document.body.appendChild(veil);
    wash = document.createElement('div'); wash.className = 'sky-wash'; wash.setAttribute('aria-hidden', 'true');
    wash.innerHTML = '<i class="sw-sun"></i><i class="sw-moon"></i><i class="sw-stars"></i>';
    document.body.appendChild(wash);
    TORCHES.forEach((c, i) => {
      const el = document.createElement('div');
      el.className = 'torch torch-' + c.side + (c.m ? ' keep-m' : '');
      el.setAttribute('aria-hidden', 'true');
      el.style.cssText = '--y:' + c.y + 'vh;--s:' + c.s + ';--d:' + (i * 0.37).toFixed(2) + 's';
      el.innerHTML = torchHTML();
      document.body.appendChild(el);
      els.push(el);
    });
  }

  function isNight() { return document.documentElement.dataset.theme === 'night'; }

  function ignite(animate) {
    timers.forEach(clearTimeout); timers = [];
    els.forEach((el, i) => {
      const go = () => { el.classList.remove('out'); el.classList.add('lit'); if (animate) { el.classList.add('flare'); setTimeout(() => el.classList.remove('flare'), 900); } };
      if (animate) timers.push(setTimeout(go, 500 + i * 230)); else go();
    });
    if (veil) veil.classList.add('on');
  }
  function snuff(animate) {
    timers.forEach(clearTimeout); timers = [];
    els.forEach((el, i) => {
      const go = () => {
        if (!el.classList.contains('lit')) return;
        el.classList.remove('lit');
        if (animate) { el.classList.add('out'); setTimeout(() => el.classList.remove('out'), 3200); }
      };
      if (animate) timers.push(setTimeout(go, 250 + i * 160)); else go();
    });
    if (veil) veil.classList.remove('on');
  }

  function sweep(toNight) {
    if (!wash || document.body.classList.contains('reduce-motion')) return;
    wash.classList.remove('to-night', 'to-day');
    void wash.offsetWidth;
    wash.classList.add(toNight ? 'to-night' : 'to-day');
    clearTimeout(sweep.t); sweep.t = setTimeout(() => wash.classList.remove('to-night', 'to-day'), 2600);
    const btn = document.getElementById('themeBtn');
    if (btn) { btn.classList.remove('flip'); void btn.offsetWidth; btn.classList.add('flip'); }
  }

  function apply(initial) {
    const night = isNight();
    if (lastTheme === night) return;
    const first = lastTheme === null;
    lastTheme = night;
    if (night) ignite(!first && !initial); else snuff(!first && !initial);
    if (!first) sweep(night);
  }

  function init() {
    build();
    apply(true);
    new MutationObserver(() => apply(false)).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  IVC.Torches = { init };
})(window.IVC);
