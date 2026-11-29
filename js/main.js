/* ═══════════════════════════════════════════════════════════════
   MAIN — router, boot, cross-module wiring
   ═══════════════════════════════════════════════════════════════ */
(function (IVC) {
  const SCREENS = {
    home: 'screen-home', cities: 'screen-cities', map: 'screen-map',
    city: 'screen-city', games: 'screen-games', codex: 'screen-codex', settings: 'screen-settings',
    museum: 'screen-museum', decline: 'screen-decline'
  };
  let route = 'home';

  function showScreen(name) {
    Object.keys(SCREENS).forEach(k => {
      const el = document.getElementById(SCREENS[k]);
      if (!el) return;
      if (k === name) el.removeAttribute('hidden');
      else el.setAttribute('hidden', '');
    });
  }

  function parse() {
    const h = (location.hash || '#/home').replace(/^#\/?/, '');
    const parts = h.split('/').filter(Boolean);
    if (!parts.length) return { name: 'home' };
    if (parts[0] === 'city' && parts[1]) return { name: 'city', id: parts[1] };
    if (SCREENS[parts[0]]) return { name: parts[0] };
    return { name: 'home' };
  }

  let returnCity = null, lastCityId = null;

  function go() {
    const r = parse();
    const prev = route;
    route = r.name;

    if (prev === 'city' && r.name !== 'city') IVC.World.exit();
    if (prev === 'map' && r.name !== 'map') IVC.Map.stop();
    if (prev === 'games' && r.name !== 'games' && IVC.Games.active) IVC.Games.close();
    if (prev === 'museum' && r.name !== 'museum' && IVC.Museum) IVC.Museum.stop();
    if (prev === 'decline' && r.name !== 'decline' && IVC.Decline) IVC.Decline.stop();

    // remember where a visit to settings / codex / etc. started, so there is a way back
    if (r.name === 'city') { returnCity = null; lastCityId = r.id; }
    else if (prev === 'city' && lastCityId) returnCity = lastCityId;
    else if (r.name === 'home' || r.name === 'cities') returnCity = null;

    showScreen(r.name);
    document.querySelectorAll('.back-row').forEach(n => n.remove());
    if (returnCity && r.name !== 'city' && IVC.CITIES[returnCity]) {
      const head = document.querySelector('#screen-' + r.name + ' .page-head');
      if (head) {
        const row = document.createElement('div');
        row.className = 'back-row';
        row.innerHTML = '<a class="back-link back-city" href="#/city/' + returnCity + '">← Back to ' + IVC.CITIES[returnCity].name + '</a>' +
          '<a class="back-link" href="#/cities">← All cities</a>';
        head.insertBefore(row, head.firstChild);
      }
    }
    document.body.classList.toggle('in-city', r.name === 'city');
    document.body.classList.toggle('in-game', r.name === 'games' && !!IVC.Games.active);
    IVC.UI.setActive(r.name);

    if (r.name === 'city') {
      const city = IVC.CITIES[r.id];
      if (!city) { location.hash = '#/cities'; return; }
      requestAnimationFrame(() => {
        IVC.World.enter(r.id);
        IVC.World.updateQuest();
      });
    } else if (r.name === 'map') {
      IVC.Map.start();
    } else if (r.name === 'games') {
      IVC.Games.renderList();
    } else if (r.name === 'codex') {
      IVC.UI.renderCodex();
    } else if (r.name === 'museum') {
      IVC.Museum.start();
    } else if (r.name === 'decline') {
      IVC.Decline.start();
    } else if (r.name === 'settings') {
      IVC.UI.buildSettings();
      IVC.UI.syncSettings();
    } else if (r.name === 'cities') {
      IVC.Home.buildCities && IVC.Home.buildCities();
    }

    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
    applyLiveSettings();
  }

  function applyLiveSettings() {
    const mini = document.getElementById('minimapWrap');
    if (mini) mini.hidden = !IVC.Settings.get('minimap');
    const navLinks = document.getElementById('navLinks');
    if (navLinks) navLinks.classList.remove('open');
    const navToggle = document.getElementById('navToggle');
    if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
  }

  function boot() {
    // language + settings first (theme class, body flags)
    IVC.i18n.setLang(IVC.Settings.get('lang'));
    IVC.Settings.apply();
    if (window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window) {
      document.body.classList.add('has-touch');
    }

    IVC.Home.init();
    IVC.UI.setupChrome();
    IVC.World.setup();
    IVC.Games.setup();
    if (IVC.Pet) IVC.Pet.init();
    if (IVC.Stamp) IVC.Stamp.init();
    if (IVC.Torches) IVC.Torches.init();
    if (IVC.Museum) IVC.Museum.init();
    if (IVC.Decline) IVC.Decline.init();

    // rebuild generated copy when language changes
    IVC.i18n.onChange(() => {
      if (IVC.CITIES) {
        IVC.Home.init();
        IVC.UI.renderCodex();
        if (route === 'settings') { IVC.UI.buildSettings(); IVC.UI.syncSettings(); }
        if (route === 'city') IVC.World.updateQuest();
        if (route === 'map') { IVC.Map.reselect(); IVC.Map.refresh(); }
        if (route === 'museum' && IVC.Museum) IVC.Museum.refresh();
        if (route === 'decline' && IVC.Decline) IVC.Decline.refresh();
      }
    });

    IVC.Settings.onChange(s => {
      if (IVC.World.city) {
        IVC.World.resize();
        IVC.World.updateHUD();
      }
      const mini = document.getElementById('minimapWrap');
      if (mini) mini.hidden = !s.minimap;
    });

    // theme changes (auto timer or button) redraw thumbnails
    const mo = new MutationObserver(() => {
      if (IVC.Home) IVC.Home.onTheme();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    window.addEventListener('hashchange', go);
    if (!location.hash) location.hash = '#/home';
    go();

    // resize
    let rt = null;
    window.addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        if (route === 'map') { IVC.Map.resize(); IVC.Map.draw(); }
      }, 120);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window.IVC);
