/* ═══════════════════════════════════════════════════════════════
   SEAL STAMPS — click on empty page space and you press an Indus seal
   into the clay. The impression fades; each new motif joins your
   seal cabinet (shown in the Codex).
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  const KINDS = [
    { id: 'unicorn', name: 'Unicorn' }, { id: 'bull', name: 'Zebu bull' }, { id: 'elephant', name: 'Elephant' },
    { id: 'tiger', name: 'Tiger' }, { id: 'rhino', name: 'Rhinoceros' }, { id: 'pashupati', name: 'Seated figure' },
    { id: 'fish', name: 'Fish' }, { id: 'script', name: 'Script sign' }
  ];
  const KEY = 'ivc.stamps.v1';
  const cache = {};
  let live = [], lastAt = 0, hinted = false;

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } }
  function save(o) { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }

  // turn the stone seal art into a clay impression: dark motif and rim become ink, the stone becomes transparent
  function impression(kind, size, tint) {
    const key = kind + ':' + size + ':' + tint;
    if (cache[key]) return cache[key];
    const src = IVC.PX.seal(kind, 96);
    const c = document.createElement('canvas'); c.width = c.height = size;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.imageSmoothingEnabled = false;
    g.drawImage(src, 0, 0, size, size);
    const id = g.getImageData(0, 0, size, size), d = id.data;
    let sum = 0, n = 0;
    for (let i = 0; i < d.length; i += 4) { if (d[i + 3] > 40) { sum += d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; n++; } }
    const avg = n ? sum / n : 128, rgb = tint === 'night' ? [240, 201, 106] : [122, 58, 34];
    for (let i = 0; i < d.length; i += 4) {
      const lum = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
      const ink = d[i + 3] > 40 && lum < avg * 0.8;
      d[i] = rgb[0]; d[i + 1] = rgb[1]; d[i + 2] = rgb[2];
      d[i + 3] = ink ? 215 : 0;
    }
    g.putImageData(id, 0, 0);
    // the square clay edge
    g.strokeStyle = 'rgba(' + rgb.join(',') + ',.85)'; g.lineWidth = 3; g.strokeRect(2, 2, size - 4, size - 4);
    g.strokeStyle = 'rgba(' + rgb.join(',') + ',.35)'; g.lineWidth = 1.2; g.strokeRect(7, 7, size - 14, size - 14);
    cache[key] = c;
    return c;
  }

  function pick() {
    const have = load();
    const fresh = KINDS.filter(k => !have[k.id]);
    const pool = fresh.length && Math.random() < 0.7 ? fresh : KINDS;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function stampAt(pageX, pageY) {
    if (!IVC.PX || !IVC.PX.seal) return;
    const S = IVC.Settings;
    const fixed = S.get('stampMotif');
    const k = (fixed && fixed !== 'random' && KINDS.find(q => q.id === fixed)) || pick(), night = document.documentElement.dataset.theme === 'night';
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const base = { small: 52, medium: 78, large: 110 }[S.get('stampSize')] || 78;
    const size = coarse ? Math.round(base * 0.82) : base;
    const life = Number(S.get('stampLife'));
    const src = impression(k.id, size, night ? 'night' : 'day');
    const el = document.createElement('div');
    el.className = 'seal-stamp' + (night ? ' night' : '');
    const cvs = document.createElement('canvas'); cvs.width = cvs.height = size; cvs.getContext('2d').drawImage(src, 0, 0);
    el.appendChild(cvs);
    const rot = (Math.random() - 0.5) * 22;
    el.style.cssText = 'left:' + Math.round(pageX - size / 2) + 'px;top:' + Math.round(pageY - size / 2) + 'px;width:' + size + 'px;height:' + size + 'px;--rot:' + rot.toFixed(1) + 'deg';
    document.body.appendChild(el);
    live.push(el);
    while (live.length > 14) { const o = live.shift(); if (o.parentNode) o.parentNode.removeChild(o); }
    if (life > 0) {                                  // 0 = the impression stays until you leave the page
      setTimeout(() => el.classList.add('fade'), life * 1000);
      setTimeout(() => { if (el.parentNode) el.parentNode.removeChild(el); live = live.filter(x => x !== el); }, life * 1000 + 3400);
    }
    if (IVC.Audio && S.get('stampSound')) IVC.Audio.play('stamp');

    const have = load(), first = !have[k.id];
    have[k.id] = (have[k.id] || 0) + 1; save(have);
    if (first) {
      const got = KINDS.filter(q => have[q.id]).length;
      if (IVC.UI && IVC.UI.toast) IVC.UI.toast('New seal pressed: ' + k.name + ' (' + got + '/' + KINDS.length + ')', 'egg');
      if (got === KINDS.length && IVC.UI && IVC.UI.toast) setTimeout(() => IVC.UI.toast('Seal cabinet complete — every motif pressed!', 'egg'), 1400);
      if (IVC.UI && IVC.UI.refreshCodex) IVC.UI.refreshCodex();
    }
  }

  function skip(el) {
    return !el || !el.closest || el.closest('a,button,input,select,textarea,label,canvas,.modal,.music-panel,.time-panel,.info-panel,.pup-house,.toast,.hud-btn,summary,[role=button]');
  }

  function init() {
    document.addEventListener('click', e => {
      if (!IVC.Settings || !IVC.Settings.get('sealStamps')) return;
      if (document.body.classList.contains('in-city') || document.body.classList.contains('in-game')) return;
      if (skip(e.target)) return;
      if (window.getSelection && String(window.getSelection())) return;
      const now = performance.now();
      if (now - lastAt < 140) return;
      lastAt = now;
      stampAt(e.pageX, e.pageY);
    });
    // a one-time nudge, a little while after arrival
    setTimeout(() => {
      if (hinted || !IVC.Settings || !IVC.Settings.get('sealStamps')) return;
      hinted = true;
      try { if (localStorage.getItem('ivc.stamps.hint')) return; localStorage.setItem('ivc.stamps.hint', '1'); } catch (e) {}
      if (IVC.UI && IVC.UI.toast) IVC.UI.toast('Tip: click any empty space on a page to press an Indus seal into the clay', 'score');
    }, 14000);
  }

  // the Codex shelf of motifs
  function renderCabinet(host) {
    if (!host) return;
    const have = load();
    const got = KINDS.filter(k => have[k.id]).length;
    host.innerHTML = '<div class="sc-head"><b>Seal cabinet</b><span>' + got + ' / ' + KINDS.length + ' pressed</span></div><div class="sc-row"></div>';
    const row = host.querySelector('.sc-row');
    KINDS.forEach(k => {
      const cell = document.createElement('div');
      cell.className = 'sc-cell' + (have[k.id] ? ' got' : '');
      cell.title = have[k.id] ? k.name + ' · pressed ' + have[k.id] + '×' : 'Not yet pressed';
      if (have[k.id]) {
        const night = document.documentElement.dataset.theme === 'night';
        const c = document.createElement('canvas'); c.width = c.height = 56;
        c.getContext('2d').drawImage(impression(k.id, 56, night ? 'night' : 'day'), 0, 0);
        cell.appendChild(c);
        cell.insertAdjacentHTML('beforeend', '<span>' + k.name + '</span>');
      } else cell.innerHTML = '<i>?</i><span>sealed</span>';
      row.appendChild(cell);
    });
  }

  IVC.Stamp = { init, renderCabinet, KINDS, stampAt };
})(window.IVC);
