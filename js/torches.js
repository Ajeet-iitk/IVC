/* ═══════════════════════════════════════════════════════════════
   FIRELIGHT — the Indus world had only the sun and fire.
   At night wooden torches stand along the page edges and light it;
   at dawn they gutter out. The day/night switch plays a short
   sunset / sunrise sweep (sun sinks, moon rises, torches ignite one by one).
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  let els = [], veil = null, wash = null, lastTheme = null, timers = [], lastH = 0;
  const SIZES = [0.74, 0.86, 0.68, 0.8, 0.72];

  function torchHTML() {
    return '<span class="t-glow"></span>' +
      '<span class="t-pole"><i class="k k1"></i><i class="k k2"></i><i class="k k3"></i></span>' +
      '<span class="t-head"><i></i><i></i><i></i></span>' +
      '<span class="t-flame"><i class="f f1"></i><i class="f f2"></i><i class="f f3"></i><i class="f f4"></i></span>' +
      '<span class="t-ember e1"></span><span class="t-ember e2"></span><span class="t-ember e3"></span><span class="t-ember e4"></span>' +
      '<span class="t-smoke s1"></span><span class="t-smoke s2"></span>';
  }

  function makeTorch() {
    const el = document.createElement('div');
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = torchHTML();
    document.body.appendChild(el);
    return el;
  }

  // torches are part of the page (they scroll with it), set at different heights down both edges and leaning inwards
  function layout() {
    const h = Math.max(document.documentElement.scrollHeight, window.innerHeight);
    const phone = window.innerWidth < 640, gap = phone ? 640 : 470;
    const n = Math.max(2, Math.min(18, Math.floor((h - 160) / gap)));
    while (els.length < n) { const el = makeTorch(); if (isNight()) { el.classList.add('lit'); } els.push(el); }
    while (els.length > n) { const el = els.pop(); el.remove(); }
    els.forEach((el, i) => {
      const side = i % 2 ? 'r' : 'l', s = SIZES[i % SIZES.length], tilt = 5 + (i * 7) % 5;     // 5–9 degrees
      const base = 170 + i * gap + ((i * 53) % 90);
      el.className = 'torch torch-' + side + (i % 2 === 0 ? ' keep-m' : '') + (el.classList.contains('lit') ? ' lit' : '') + (el.classList.contains('out') ? ' out' : '');
      el.style.cssText = '--y:' + Math.min(base, h - 40) + 'px;--s:' + s + ';--tilt:' + (side === 'l' ? tilt : -tilt) + 'deg;--d:' + (i * 0.37).toFixed(2) + 's';
    });
    lastH = h;
  }

  function build() {
    if (veil) return;
    veil = document.createElement('div'); veil.className = 'fire-veil'; veil.setAttribute('aria-hidden', 'true');
    document.body.appendChild(veil);
    wash = document.createElement('div'); wash.className = 'sky-wash'; wash.setAttribute('aria-hidden', 'true');
    wash.innerHTML = '<i class="sw-sun"></i><i class="sw-moon"></i><i class="sw-stars"></i>';
    document.body.appendChild(wash);
    layout();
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
    window.addEventListener('resize', () => layout());
    window.addEventListener('hashchange', () => setTimeout(layout, 500));
    setInterval(() => { const h = Math.max(document.documentElement.scrollHeight, window.innerHeight); if (Math.abs(h - lastH) > 60) layout(); }, 1500);
  }

  IVC.Torches = { init };
})(window.IVC);
