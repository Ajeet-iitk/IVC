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
    return '<span class="t-soot"></span><span class="t-glow"></span>' +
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

  // torches are part of the page (they scroll with it): down both edges, plus a pair flanking each big frame
  const FRAMES = ['.pixel-frame', '.map-frame', '.game-canvas-wrap', '.museum-stage', '.valley-stage', '.site-footer'];
  let io = null;
  function watch(el) {
    if (!('IntersectionObserver' in window)) return;
    if (!io) io = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('idle', !e.isIntersecting)), { rootMargin: '160px' });
    io.observe(el);
  }
  function layout() {
    const h = Math.max(document.documentElement.scrollHeight, window.innerHeight), w = window.innerWidth;
    const phone = w < 640, gap = phone ? 560 : 420, sy = window.scrollY, sx = window.scrollX;
    const spots = [];
    const n = Math.max(2, Math.min(22, Math.floor((h - 160) / gap)));
    for (let i = 0; i < n; i++) spots.push({ side: i % 2 ? 'r' : 'l', y: Math.min(330 + i * gap + ((i * 53) % 90), h - 40), s: SIZES[i % SIZES.length] * (phone ? 0.66 : 1), tilt: 5 + (i * 7) % 5, keep: true });
    if (!phone) {                                                           // flame pairs beside the frames that need light
      FRAMES.forEach(sel => {
        const f = document.querySelector(sel);
        if (!f || !f.offsetParent) return;
        const r = f.getBoundingClientRect();
        if (r.width < 200 || r.bottom < -4000) return;
        const top = r.top + sy + Math.min(120, r.height * 0.3);
        const rows = r.height > 900 ? 2 : 1;                 // tall blocks get a torch every ~400px
        for (let k = 0; k < rows; k++) {
          const yy = top + 70 + k * Math.max(320, (r.height - 200) / Math.max(1, rows - 1) * (rows > 1 ? 1 : 0));
          if (yy > r.bottom + sy + 20) break;
          if (r.left > 44) spots.push({ side: 'l', x: r.left + sx - 20, y: yy + (k % 2) * 40, s: 0.74 + (k % 3) * 0.04, tilt: 6 + k, keep: false });
          if (w - r.right > 44) spots.push({ side: 'r', x: r.right + sx - 20, y: yy + ((k + 1) % 2) * 40, s: 0.74 + ((k + 1) % 3) * 0.04, tilt: 6 + k, keep: false });
        }
      });
    }
    const cap = Math.min(spots.length, 46);
    while (els.length < cap) { const el = makeTorch(); if (isNight()) el.classList.add('lit'); els.push(el); watch(el); }
    while (els.length > cap) { const el = els.pop(); if (io) io.unobserve(el); el.remove(); }
    els.forEach((el, i) => {
      const c = spots[i], lit = el.classList.contains('lit'), out = el.classList.contains('out'), idle = el.classList.contains('idle');
      el.className = 'torch torch-' + c.side + (c.x !== undefined ? ' torch-a' : '') + (c.keep ? ' keep-m' : '') + (lit ? ' lit' : '') + (out ? ' out' : '') + (idle ? ' idle' : '');
      el.style.cssText = '--y:' + Math.round(c.y) + 'px;--s:' + c.s + ';--tilt:' + (c.side === 'l' ? c.tilt : -c.tilt) + 'deg;--d:' + ((i * 0.37) % 2.5).toFixed(2) + 's' + (c.x !== undefined ? ';left:' + Math.round(c.x) + 'px;right:auto' : '');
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
      if (animate) timers.push(setTimeout(go, 400 + Math.min(i, 16) * 110)); else go();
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
      if (animate) timers.push(setTimeout(go, 200 + Math.min(i, 16) * 90)); else go();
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
    if (night) { ignite(!first && !initial); setSoot(sootLevel() + 0.05); } else snuff(!first && !initial);
    if (!first) sweep(night);
  }

  // an easter egg: the longer you let the torches burn, the blacker the wall above them gets (remembered between visits)
  function sootLevel() { try { return Math.max(0, Math.min(1, parseFloat(localStorage.getItem('ivc.soot')) || 0)); } catch (e) { return 0; } }
  function setSoot(v) {
    v = Math.max(0, Math.min(1, v));
    try { localStorage.setItem('ivc.soot', String(v.toFixed(3))); } catch (e) {}
    document.documentElement.style.setProperty('--soot', (0.32 + 0.68 * v).toFixed(3));
  }
  function init() {
    setSoot(sootLevel());
    setInterval(() => { if (isNight() && !document.hidden) setSoot(sootLevel() + 0.012); }, 20000);
    build();
    apply(true);
    new MutationObserver(() => apply(false)).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    window.addEventListener('resize', () => layout());
    window.addEventListener('hashchange', () => setTimeout(layout, 500));
    setInterval(() => { const h = Math.max(document.documentElement.scrollHeight, window.innerHeight); if (Math.abs(h - lastH) > 60) layout(); }, 1500);
  }

  IVC.Torches = { init };
})(window.IVC);
