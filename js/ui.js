/* ═══════════════════════════════════════════════════════════════
   UI — settings, codex, modal, toast, nav state
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  const PX = IVC.PX;

  let toastTimer = null;
  let codexTab = 'eggs';
  let codexCity = 'all';

  function toast(msg, type) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'toast show' + (type ? ' ' + type : '');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.className = 'toast'; }, 2800);
  }

  function modal(title, bodyHtml, eyebrow) {
    const m = document.getElementById('modal');
    if (!m) return;
    const t = document.getElementById('modalTitle');
    const b = document.getElementById('modalBody');
    const e = document.getElementById('modalEyebrow');
    if (t) t.textContent = title;
    if (b) b.innerHTML = bodyHtml;
    if (e) e.textContent = eyebrow || '';
    m.hidden = false;
    IVC.Audio.play('page');
  }
  function closeModal() {
    const m = document.getElementById('modal');
    if (m) m.hidden = true;
  }

  /* ───────────── SETTINGS ───────────── */
  function switchEl(key) {
    const b = document.createElement('button');
    b.className = 'switch' + (IVC.Settings.get(key) ? ' on' : '');
    b.setAttribute('role', 'switch');
    b.setAttribute('aria-checked', IVC.Settings.get(key) ? 'true' : 'false');
    b.onclick = () => {
      const v = !IVC.Settings.get(key);
      IVC.Settings.set(key, v);
      b.classList.toggle('on', v);
      b.setAttribute('aria-checked', v ? 'true' : 'false');
      IVC.Audio.play('tap');
    };
    b.dataset.key = key;
    return b;
  }
  function segEl(key, opts) {
    const wrap = document.createElement('div');
    wrap.className = 'set-seg';
    opts.forEach(o => {
      const b = document.createElement('button');
      b.textContent = o.label;
      if (IVC.Settings.get(key) === o.value) b.classList.add('active');
      b.onclick = () => {
        IVC.Settings.set(key, o.value);
        wrap.querySelectorAll('button').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        IVC.Audio.play('tap');
        if (key === 'theme') setTimeout(() => IVC.Home && IVC.Home.onTheme(), 40);
      };
      wrap.appendChild(b);
    });
    wrap.dataset.key = key;
    return wrap;
  }
  function rangeEl(key, min, max, step, fmt) {
    const wrap = document.createElement('div');
    wrap.className = 'set-control';
    const inp = document.createElement('input');
    inp.type = 'range'; inp.min = min; inp.max = max; inp.step = step;
    inp.value = IVC.Settings.get(key);
    inp.dataset.key = key;
    const val = document.createElement('span');
    val.className = 'range-val';
    val.textContent = fmt ? fmt(inp.value) : inp.value;
    inp.oninput = () => {
      const v = parseFloat(inp.value);
      IVC.Settings.set(key, v);
      val.textContent = fmt ? fmt(v) : v;
      if (key === 'timeOfDay') IVC.World.setHour(v);
    };
    wrap.appendChild(inp); wrap.appendChild(val);
    return wrap;
  }
  function selectEl(key, opts) {
    const s = document.createElement('select');
    s.className = 'set-select';
    s.dataset.key = key;
    opts.forEach(o => {
      const op = document.createElement('option');
      op.value = o.value; op.textContent = o.label;
      if (String(IVC.Settings.get(key)) === String(o.value)) op.selected = true;
      s.appendChild(op);
    });
    s.onchange = () => {
      const raw = s.value;
      const num = parseFloat(raw);
      IVC.Settings.set(key, isNaN(num) ? raw : num);
      IVC.Audio.play('tap');
    };
    return s;
  }

  // a gallery of puppy characters: tap one to adopt it, tap the speaker to hear its voice
  function characterPicker() {
    const row = document.createElement('div');
    row.className = 'set-row set-row-wide';
    const names = { dog: 'Sheru', beagle: 'Moti', husky: 'Barfi', dalmatian: 'Chitti', pug: 'Bholu', pariah: 'Kalu', cat: 'Billo', smilodon: 'Dantu' };
    const blurb = { dog: 'Golden pup', beagle: 'Beagle', husky: 'Husky', dalmatian: 'Dalmatian', pug: 'Pug', pariah: 'Indian pariah', cat: 'Cat', smilodon: 'Sabre-tooth cub' };
    row.innerHTML = '<div class="set-label"><b>Meet the characters</b><span>Tap a character to adopt it. The speaker plays its voice.</span></div><div class="char-grid"></div>';
    const grid = row.querySelector('.char-grid');
    Object.keys(names).forEach(k => {
      const card = document.createElement('div');
      card.className = 'char-card' + (IVC.Settings.get('companionKind') === k ? ' on' : '');
      card.dataset.k = k;
      const cv = document.createElement('canvas'); cv.width = 84; cv.height = 70;
      if (IVC.PetArt) { const g = cv.getContext('2d'); g.imageSmoothingEnabled = false; IVC.PetArt.draw(g, 42, 62, 2.4, k, { face: 1, moving: false, blink: 0, t: 0, sit: 0 }); }
      card.appendChild(cv);
      card.insertAdjacentHTML('beforeend', '<b>' + names[k] + '</b><span>' + blurb[k] + '</span><button type="button" class="char-voice" aria-label="Hear ' + names[k] + '">🔊</button>');
      card.addEventListener('click', e => {
        if (e.target.closest('.char-voice')) return;
        IVC.Settings.set('companionKind', k);
        grid.querySelectorAll('.char-card').forEach(c2 => c2.classList.toggle('on', c2.dataset.k === k));
        const sel = document.querySelector('#settingsList select[data-key="companionKind"]'); if (sel) sel.value = k;
        IVC.Audio.unlock(); IVC.Audio.play(k === 'cat' ? 'purr' : k === 'smilodon' ? 'roar' : 'yap');
      });
      card.querySelector('.char-voice').addEventListener('click', e => {
        e.stopPropagation(); IVC.Audio.unlock();
        const prev = IVC.Settings.get('companionKind');
        IVC.Settings.set('companionKind', k);            // so the voice uses this breed's pitch
        IVC.Audio.play(k === 'cat' ? 'purr' : k === 'smilodon' ? 'roar' : 'bark');
        IVC.Settings.set('companionKind', prev);
      });
      grid.appendChild(card);
    });
    return row;
  }

  function setRow(label, desc, control) {
    const row = document.createElement('div');
    row.className = 'set-row';
    const l = document.createElement('div');
    l.className = 'set-label';
    l.innerHTML = `<b>${label}</b><span>${desc}</span>`;
    const c = document.createElement('div');
    c.className = 'set-control';
    c.appendChild(control);
    row.appendChild(l); row.appendChild(c);
    return row;
  }

  function buildSettings() {
    const wrap = document.getElementById('settingsList');
    if (!wrap) return;
    wrap.innerHTML = '';
    const t = IVC.i18n.t.bind(IVC.i18n);

    function group(key) {
      const g = document.createElement('div');
      g.className = 'set-group';
      g.innerHTML = `<h3>${t(key)}</h3>`;
      wrap.appendChild(g);
      return g;
    }

    /* look */
    const look = group('set_group_look');
    look.appendChild(setRow(t('set_lang'), t('set_lang_d'), segEl('lang', [
      { label: 'E', value: 'en' }, { label: 'हि', value: 'hi' }, { label: 'EH', value: 'hing' }
    ])));
    look.appendChild(setRow(t('set_theme'), t('set_theme_d'), segEl('theme', [
      { label: t('set_theme_auto'), value: 'auto' },
      { label: t('set_theme_day'), value: 'day' },
      { label: t('set_theme_night'), value: 'night' }
    ])));
    look.appendChild(setRow(t('set_pixel'), t('set_pixel_d'), segEl('pixelScale', [
      { label: '1×', value: 1 }, { label: '1.25×', value: 1.25 }, { label: '1.5×', value: 1.5 }
    ])));
    look.appendChild(setRow(t('set_crt'), t('set_crt_d'), switchEl('crt')));
    look.appendChild(setRow(t('set_grain'), t('set_grain_d'), switchEl('grain')));

    /* world */
    const world = group('set_group_world');
    world.appendChild(setRow(t('set_time'), t('set_time_d'), rangeEl('timeOfDay', 0, 24, 0.5, v => {
      const h = Math.floor(v), m = Math.round((v - h) * 60);
      return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
    })));
    world.appendChild(setRow(t('set_speed'), t('set_speed_d'), selectEl('timeSpeed', [
      { label: 'Frozen', value: 0 }, { label: 'Slow', value: 0.5 }, { label: 'Normal', value: 1 },
      { label: 'Fast', value: 3 }, { label: 'Very fast', value: 8 }
    ])));
    world.appendChild(setRow(t('set_labels'), t('set_labels_d'), switchEl('labels')));
    world.appendChild(setRow(t('set_minimap'), t('set_minimap_d'), switchEl('minimap')));
    world.appendChild(setRow(t('set_hints'), t('set_hints_d'), switchEl('hints')));
    world.appendChild(setRow(t('set_speedrun'), t('set_speedrun_d'), switchEl('fastTravel')));
    world.appendChild(setRow(t('set_sync'), t('set_sync_d'), switchEl('syncUI')));
    world.appendChild(setRow(t('set_camera'), t('set_camera_d'), selectEl('cameraView', [
      { label: t('view_tilt'), value: 'tilt' },
      { label: t('view_iso'), value: 'iso' },
      { label: t('view_top'), value: 'top' }
    ])));
    world.appendChild(setRow(t('set_companion'), t('set_companion_d'), switchEl('companion')));
    world.appendChild(setRow(t('set_companion_kind'), t('set_companion_kind_d'), selectEl('companionKind', [
      { label: t('breed_dog'), value: 'dog' },
      { label: t('breed_beagle'), value: 'beagle' },
      { label: t('breed_husky'), value: 'husky' },
      { label: t('breed_dalmatian'), value: 'dalmatian' },
      { label: t('breed_pug'), value: 'pug' },
      { label: t('breed_pariah'), value: 'pariah' },
      { label: t('companion_cat'), value: 'cat' },
      { label: t('companion_smilodon'), value: 'smilodon' }
    ])));
    world.appendChild(characterPicker());
    world.appendChild(setRow('Puppy voice', 'Barks, yips, whimpers and snores from your puppy. Each breed has its own pitch.', switchEl('puppyVoice')));
    world.appendChild(setRow('Puppy volume', '', rangeEl('puppyVol', 0, 1, 0.05, v => Math.round(v * 100) + '%')));
    world.appendChild(setRow('Puppy click sound', 'What you hear when you click the puppy.', selectEl('puppySound', [
      { label: 'Recorded whimper', value: 'whimper' }, { label: 'Happy bark', value: 'bark' }, { label: 'Quick yip', value: 'yip' }, { label: 'Mixed', value: 'mix' }
    ])));

    /* sound */
    const sound = group('set_group_audio');
    sound.appendChild(setRow(t('set_music'), t('set_music_d'), switchEl('music')));
    sound.appendChild(setRow(t('set_music_vol'), '', rangeEl('musicVol', 0, 1, 0.05, v => Math.round(v * 100) + '%')));
    sound.appendChild(setRow(t('set_track'), '', selectEl('track', (IVC.Audio.TRACKS || []).map((tr, i) => ({ label: tr.name, value: i })))));
    sound.appendChild(setRow('Tempo', 'Speed up or slow down the music.', rangeEl('musicTempo', 0.6, 1.6, 0.05, v => '×' + (+v).toFixed(2))));
    sound.appendChild(setRow('Hall reverb', 'How much room the music sits in.', rangeEl('musicReverb', 0, 1, 0.05, v => Math.round(v * 100) + '%')));
    sound.appendChild(setRow('Shuffle', 'Change the track every minute or two.', switchEl('shuffle')));
    sound.appendChild(setRow('Time-aware mood', 'Dawn, market, caravan, night — the music follows the hour (the city clock when you are in a city).', switchEl('autoMood')));
    sound.appendChild(setRow(t('set_sfx'), t('set_sfx_d'), switchEl('sfx')));
    sound.appendChild(setRow(t('set_sfx_vol'), '', rangeEl('sfxVol', 0, 1, 0.05, v => Math.round(v * 100) + '%')));

    /* accessibility */
    const st = group('set_group_stamps');
    st.appendChild(setRow('Seal stamps', 'Click empty page space to press an Indus seal into the clay. Off by default — switch it on to play with it.', switchEl('sealStamps')));
    st.appendChild(setRow('Stamp size', '', selectEl('stampSize', [{ label: 'Small', value: 'small' }, { label: 'Medium', value: 'medium' }, { label: 'Large', value: 'large' }])));
    st.appendChild(setRow('Stamp lifetime', 'How long an impression stays before it fades.', selectEl('stampLife', [
      { label: '2 seconds', value: 2 }, { label: '4 seconds', value: 4 }, { label: '8 seconds', value: 8 }, { label: '20 seconds', value: 20 }, { label: 'Stays until you leave', value: 0 }
    ])));
    st.appendChild(setRow('Stamp motif', 'Random favours seals you have not collected yet.', selectEl('stampMotif', [{ label: 'Random', value: 'random' }].concat((IVC.Stamp ? IVC.Stamp.KINDS : []).map(k => ({ label: k.name, value: k.id }))))));
    st.appendChild(setRow('Stamp sound', 'The soft thud when a seal presses down.', switchEl('stampSound')));
    const stBtn = document.createElement('button'); stBtn.type = 'button'; stBtn.className = 'btn btn-ghost btn-sm'; stBtn.textContent = 'Clear my seal cabinet';
    stBtn.onclick = () => { try { localStorage.removeItem('ivc.stamps.v1'); } catch (e) {} if (IVC.UI && IVC.UI.refreshCodex) IVC.UI.refreshCodex(); toast('Seal cabinet cleared'); };
    st.appendChild(setRow('Seal cabinet', 'Forget every motif you have pressed and start collecting again.', stBtn));

    const gm = group('set_group_games');
    gm.appendChild(setRow('Game difficulty', 'Easy, Normal or Hard — changes board sizes, speed, lives and hints in every game.', selectEl('gameDifficulty', [
      { label: 'Easy · relaxed with hints', value: 0 }, { label: 'Normal', value: 1 }, { label: 'Hard · for archaeologists', value: 2 }
    ])));
    gm.appendChild(setRow('Intro card', 'Show the how-to-play card before each game starts.', switchEl('gameIntro')));
    gm.appendChild(setRow('Auto-pause', 'Pause a running game when you switch tabs or windows.', switchEl('gameAutoPause')));

    const acc = group('set_group_access');
    acc.appendChild(setRow(t('set_motion'), t('set_motion_d'), switchEl('reduceMotion')));

    /* progress */
    const prog = group('set_group_data');
    const p = IVC.Progress.get();
    const allItems = collect();
    const totalEggs = allItems.eggs.length;
    const totalCities = (IVC.CITY_ORDER || []).length;
    const stats = document.createElement('div');
    stats.className = 'set-row';
    stats.innerHTML = `<div class="set-label"><b>${p.eggs.length} / ${totalEggs} ${t('eggs_found')}</b><span>${p.artefacts.length} artefacts recorded · ${p.visited.length} of ${totalCities} cities visited</span></div>`;
    prog.appendChild(stats);
  }

  function syncSettings() {
    document.querySelectorAll('#settingsList [data-key]').forEach(el => {
      const k = el.dataset.key;
      if (el.classList.contains('switch')) {
        const v = !!IVC.Settings.get(k);
        el.classList.toggle('on', v);
        el.setAttribute('aria-checked', v ? 'true' : 'false');
      } else if (el.classList.contains('set-seg')) {
        const v = IVC.Settings.get(k);
        el.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        const idx = { lang: ['en', 'hi', 'hing'], theme: ['auto', 'day', 'night'], pixelScale: [1, 1.25, 1.5], companionKind: ['dog', 'cat', 'smilodon'] }[k];
        if (idx) {
          const i = idx.findIndex(x => String(x) === String(v));
          const btns = el.querySelectorAll('button');
          if (btns[i]) btns[i].classList.add('active');
        }
      } else if (el.tagName === 'INPUT') {
        el.value = IVC.Settings.get(k);
        const val = el.parentElement.querySelector('.range-val');
        if (val) {
          const v = parseFloat(el.value);
          val.textContent = k.includes('Vol') ? Math.round(v * 100) + '%' : (k === 'timeOfDay' ? (() => {
            const h = Math.floor(v), m = Math.round((v - h) * 60);
            return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
          })() : v);
        }
      } else if (el.tagName === 'SELECT') {
        el.value = IVC.Settings.get(k);
      }
    });
  }

  /* ───────────── CODEX ───────────── */
  const ART_FOR = {
    granary: 'granary', bath: 'bath', reservoir: 'reservoir', stadium: 'stadium',
    cemetery: 'grave', drain: 'drain', gate: 'signboard', workshop: 'beads',
    castle: 'brick', hall: 'script-tablet', platform: 'wheel', checkdam: 'drain',
    houses: 'tree', workmen: 'pot', well: 'well'
  };
  function artFor(ref) {
    if (ref.art) return ref.art;
    return ART_FOR[ref.type] || 'script-seal';
  }

  function collect() {
    const eggs = [], arts = [];
    (IVC.CITY_ORDER || []).forEach(id => {
      const c = IVC.CITIES[id];
      if (!c) return;
      (c.artifacts || []).forEach(a => {
        const item = {
          key: c.id + ':' + a.id, name: a.name, meta: a.meta, body: a.body,
          source: a.source, city: c.name, art: a.art || 'script-seal',
          egg: !!a.egg, note: a.eggNote
        };
        if (a.egg) eggs.push(item); else arts.push(item);
      });
      (c.monuments || []).forEach(m => {
        arts.push({
          key: c.id + ':' + m.id, name: m.name, meta: m.meta, body: m.body,
          source: m.source, city: c.name, art: artFor(m), egg: false
        });
      });
    });
    return { eggs, arts };
  }

  function renderCodex() {
    const grid = document.getElementById('codexGrid');
    if (!grid) return;
    const { eggs, arts } = collect();
    const foundEggs = eggs.filter(e => IVC.Progress.hasEgg(e.key)).length;
    const pct = Math.round(foundEggs / eggs.length * 100);
    const ring = document.getElementById('codexRing');
    if (ring) {
      ring.style.background = `conic-gradient(var(--accent) ${pct}%, color-mix(in srgb, var(--ink) 10%, transparent) ${pct}% 100%)`;
      const p = document.getElementById('codexPct');
      if (p) p.textContent = pct + '%';
    }
    const count = document.getElementById('codexCount');
    if (count) count.textContent = foundEggs + ' of ' + eggs.length + ' ' + IVC.i18n.t('eggs_found');

    // milestone seals and a per-city shelf
    let filt = document.getElementById('codexFilters');
    if (!filt) {
      filt = document.createElement('div'); filt.id = 'codexFilters'; filt.className = 'codex-filters';
      filt.innerHTML = '<div class="codex-badges" id="codexBadges"></div><div class="codex-cities" id="codexCities"></div>';
      grid.parentNode.insertBefore(filt, grid);
    }
    const MILES = [[1, 'First sign', '◇'], [8, 'Wanderer', '✦'], [18, 'Surveyor', '▦'], [28, 'Archaeologist', '❖'], [eggs.length, 'Keeper of Meluhha', '✺']];
    document.getElementById('codexBadges').innerHTML = MILES.map(m => `<div class="cx-badge ${foundEggs >= m[0] ? 'got' : ''}" title="${m[1]} · ${m[0]} eggs"><span>${m[2]}</span><b>${m[1]}</b><i>${m[0]}</i></div>`).join('');
    const cityNames = Array.from(new Set(eggs.concat(arts).map(i => i.city)));
    const cw = document.getElementById('codexCities');
    cw.innerHTML = '<button class="chip ' + (codexCity === 'all' ? 'active' : '') + '" data-c="all">All cities</button>' + cityNames.map(n => {
      const e2 = eggs.filter(x => x.city === n), got = e2.filter(x => IVC.Progress.hasEgg(x.key)).length;
      return `<button class="chip ${codexCity === n ? 'active' : ''}" data-c="${n}">${n} <em>${got}/${e2.length}</em></button>`;
    }).join('');
    cw.querySelectorAll('button').forEach(b => b.onclick = () => { codexCity = b.dataset.c; IVC.Audio.play('tap'); renderCodex(); });
    let cab = document.getElementById('codexCabinet');
    if (!cab) { cab = document.createElement('div'); cab.id = 'codexCabinet'; cab.className = 'seal-cabinet'; filt.appendChild(cab); }
    if (IVC.Stamp) IVC.Stamp.renderCabinet(cab);

    let items = [];
    if (codexTab === 'eggs') items = eggs;
    else if (codexTab === 'artefacts') items = arts;
    else items = eggs.concat(arts);
    if (codexCity !== 'all') items = items.filter(i => i.city === codexCity);

    grid.innerHTML = '';
    items.forEach((it, idx) => {
      const found = it.egg ? IVC.Progress.hasEgg(it.key) : IVC.Progress.hasArtefact(it.key);
      const card = document.createElement('article');
      card.className = 'codex-card' + (found ? '' : ' locked') + (it.egg ? ' egg' : '');
      card.style.setProperty('--i', idx % 12);
      const name = found ? IVC.i18n.tr(it.name) : IVC.i18n.t('undiscovered');
      const desc = found ? IVC.i18n.tr(it.meta) : IVC.i18n.t('locked_hint');
      card.innerHTML = `
        <div class="cc-ico">${found ? '' : '?'}</div>
        <div>
          <span class="cc-loc">${it.city.toUpperCase()}${it.egg ? ' · EGG' : ''}</span>
          <h4>${name}</h4>
          <p>${desc}</p>
        </div>
        ${found ? '<span class="cc-check">✦</span>' : ''}`;
      if (found) {
        const ico = card.querySelector('.cc-ico');
        ico.innerHTML = '';
        ico.appendChild(PX.artefact(it.art, 40));
      }
      card.onclick = () => {
        if (!found) { toast(IVC.i18n.t('locked_hint')); IVC.Audio.play('error'); return; }
        modal(IVC.i18n.tr(it.name),
          `<p>${IVC.i18n.tr(it.body)}</p>
           <p style="font-size:.78rem;color:var(--ink-faint)">${IVC.i18n.tr(it.meta)} · ${it.city}</p>
           ${it.note ? `<p style="border-left:3px solid var(--gold);padding-left:10px"><b>${IVC.i18n.tr(it.note)}</b></p>` : ''}
           <p style="font-size:.7rem;color:var(--ink-faint)">${it.source || ''}</p>`,
          it.egg ? 'HIDDEN DETAIL' : 'ARTEFACT');
        IVC.Audio.play('seal');
      };
      grid.appendChild(card);
    });
  }

  /* ───────────── NAV / CHROME ───────────── */
  function setActive(route) {
    const key = route === 'city' ? 'cities' : route;
    document.querySelectorAll('[data-nav]').forEach(a => {
      a.classList.toggle('active', a.dataset.nav === key);
    });
  }

  function showFeatureIndex() {
    const c = IVC.World.city;
    if (!c) { toast('Enter a city first'); return; }
    const tr = IVC.i18n.tr.bind(IVC.i18n);
    const zoneRows = (c.zones || c.areas || []).map(z => {
      const label = z.label ? tr(z.label) : (z.kind || 'Area');
      return `<li><b>${label}</b> <span style="color:var(--ink-faint)">${z.x},${z.y} · ${z.w}×${z.h}</span></li>`;
    }).join('');
    const monRows = (c.monuments || []).map(m =>
      `<li><b>${tr(m.name)}</b> <span style="color:var(--ink-faint)">${m.type} · ${m.x},${m.y}</span></li>`).join('');
    const artRows = (c.artifacts || []).map(a => {
      const found = IVC.Progress.hasEgg(c.id + ':' + a.id) || IVC.Progress.hasArtefact(c.id + ':' + a.id);
      const label = found ? tr(a.name) : (a.egg ? 'Hidden detail' : tr(a.name));
      return `<li><b>${label}</b> <span style="color:var(--ink-faint)">${a.egg ? 'EGG' : 'ARTEFACT'} · ${a.x},${a.y}</span></li>`;
    }).join('');
    modal(c.name + ' · feature index', `
      <p style="margin-bottom:10px">Every labelled feature in ${c.name}. Gold names are monuments; teal names are quarters; ✦ marks a hidden detail.</p>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:14px">
        <div><h4 style="color:#8fd0cd">Quarters</h4><ul class="fi-list">${zoneRows}</ul></div>
        <div><h4 style="color:#f0c96a">Monuments</h4><ul class="fi-list">${monRows}</ul></div>
      </div>
      <h4 style="margin-top:14px;color:#e8b95f">Artefacts and eggs</h4>
      <ul class="fi-list">${artRows}</ul>
      <p style="margin-top:12px;color:var(--ink-faint)">Tip: press <kbd>M</kbd> for the numbered city plan, or <kbd>I</kbd> for this index.</p>`, 'CITY FEATURES');
  }

  function setupChrome() {
    // a bullock cart travels the brick road under the nav as you scroll
    const road = document.querySelector('.nav-road');
    if (road) {
      let tick = false;
      const upd = () => {
        tick = false;
        const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const p = Math.min(1, Math.max(0, window.scrollY / max));
        road.style.setProperty('--p', p.toFixed(4));
        // the navbar tucks away while you read downwards and returns when you scroll back up
        const nav = document.getElementById('topnav'), y = window.scrollY;
        const mp = document.getElementById('musicPanel'), nl = document.getElementById('navLinks');
        const holdOpen = (nl && nl.classList.contains('open')) || (mp && !mp.hidden);
        if (nav) {
          if (y < 90 || y < upd.lastY - 4 || holdOpen) nav.classList.remove('nav-hidden');
          else if (y > upd.lastY + 6) nav.classList.add('nav-hidden');
        }
        upd.lastY = y;
        road.classList.toggle('moving', true);
        clearTimeout(upd.t); upd.t = setTimeout(() => road.classList.remove('moving'), 160);
      };
      upd.lastY = window.scrollY;
      const navEl = document.getElementById('topnav');
      if (navEl) navEl.addEventListener('focusin', () => navEl.classList.remove('nav-hidden'));
      window.addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(upd); } }, { passive: true });
      upd();
    }
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    if (navToggle && navLinks) {
      navToggle.onclick = () => {
        const open = navLinks.classList.toggle('open');
        navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        IVC.Audio.play('tap');
      };
      navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }));
    }

    document.querySelectorAll('.lang-seg .seg-btn').forEach(b => {
      b.onclick = () => {
        IVC.Settings.set('lang', b.dataset.lang);
        IVC.Audio.play('tap');
      };
    });

    const themeBtn = document.getElementById('themeBtn');
    if (themeBtn) themeBtn.onclick = () => {
      const cur = document.documentElement.dataset.theme;
      IVC.Settings.set('theme', cur === 'day' ? 'night' : 'day');
      IVC.Audio.play('tap');
      setTimeout(() => IVC.Home && IVC.Home.onTheme(), 60);
    };

    // ── music player ──
    const mBtn = document.getElementById('musicBtn'), mPanel = document.getElementById('musicPanel');
    if (mBtn && mPanel) {
      const row = (label, key, min, max, step, fmt) => `<label class="mp-slider"><span>${label}<b data-mv="${key}"></b></span><input type="range" data-mk="${key}" min="${min}" max="${max}" step="${step}"></label>`;
      mPanel.innerHTML = `
        <div class="mp-now"><div class="mp-eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
          <div class="mp-title"><b id="mpName">—</b><span id="mpDesc"></span></div>
          <button type="button" class="mp-mute" id="mpMute" aria-label="Sound on or off" title="Sound on / off">🔊</button></div>
        <div class="mp-ctrl">
          <button type="button" id="mpPrev" aria-label="Previous track">⏮</button>
          <button type="button" id="mpPlay" class="big" aria-label="Play or pause">▶</button>
          <button type="button" id="mpNext" aria-label="Next track">⏭</button>
        </div>
        ${row('Volume', 'musicVol', 0, 1, 0.05)}${row('Tempo', 'musicTempo', 0.6, 1.6, 0.05)}${row('Hall reverb', 'musicReverb', 0, 1, 0.05)}
        <div class="mp-toggles">
          <button type="button" class="mp-tog" data-tg="shuffle">⇄ Shuffle</button>
          <button type="button" class="mp-tog" data-tg="autoMood">☀ Time-aware</button>
        </div>
        <div class="mp-list" id="mpList"></div>`;
      const tracks = IVC.Audio.TRACKS;
      const list = mPanel.querySelector('#mpList');
      list.innerHTML = tracks.map((tr, i) => `<button type="button" class="mp-track" data-i="${i}"><i>${String(i + 1).padStart(2, '0')}</i><span><b>${tr.name}</b><em>${tr.desc || ''}</em></span></button>`).join('');
      const fmt = { musicVol: v => Math.round(v * 100) + '%', musicTempo: v => '×' + (+v).toFixed(2), musicReverb: v => Math.round(v * 100) + '%' };
      const paint = () => {
        const S = IVC.Settings.all(), i = Math.max(0, Math.min(tracks.length - 1, S.track | 0));
        mPanel.querySelector('#mpName').textContent = tracks[i].name;
        mPanel.querySelector('#mpDesc').textContent = tracks[i].desc || '';
        const playing = !!S.music;
        mPanel.querySelector('#mpPlay').textContent = playing ? '❚❚' : '▶';
        const soundOn = !!(S.music || S.sfx);
        mPanel.querySelector('#mpMute').textContent = soundOn ? '🔊' : '🔇';
        mPanel.querySelector('#mpMute').classList.toggle('off', !soundOn);
        mBtn.classList.toggle('muted', !soundOn);
        mPanel.classList.toggle('playing', playing);
        mBtn.classList.toggle('playing', playing);
        mPanel.querySelectorAll('[data-mk]').forEach(inp => {
          const k = inp.dataset.mk;
          if (document.activeElement !== inp) inp.value = S[k];
          mPanel.querySelector('[data-mv="' + k + '"]').textContent = fmt[k](S[k]);
        });
        mPanel.querySelectorAll('.mp-tog').forEach(b => b.classList.toggle('on', !!S[b.dataset.tg]));
        list.querySelectorAll('.mp-track').forEach(b => b.classList.toggle('on', +b.dataset.i === i));
      };
      mPanel.querySelectorAll('[data-mk]').forEach(inp => inp.addEventListener('input', () => { IVC.Settings.set(inp.dataset.mk, parseFloat(inp.value)); }));
      mPanel.querySelectorAll('.mp-tog').forEach(b => b.onclick = () => {
        const k = b.dataset.tg; const v = !IVC.Settings.get(k);
        IVC.Settings.set(k, v);
        if (k === 'autoMood' && v) IVC.Settings.set('shuffle', false);
        if (k === 'shuffle' && v) IVC.Settings.set('autoMood', false);
        IVC.Audio.play('tap');
      });
      list.querySelectorAll('.mp-track').forEach(b => b.onclick = () => { IVC.Audio.unlock(); IVC.Settings.set('autoMood', false); IVC.Audio.setTrack(+b.dataset.i); if (!IVC.Settings.get('music')) IVC.Settings.set('music', true); });
      mPanel.querySelector('#mpMute').onclick = () => {
        IVC.Audio.unlock();
        const on = IVC.Settings.get('music') || IVC.Settings.get('sfx');
        IVC.Settings.set('music', !on); IVC.Settings.set('sfx', !on);
        toast(on ? 'Sound off' : 'Sound on');
      };
      mPanel.querySelector('#mpPlay').onclick = () => { IVC.Audio.unlock(); IVC.Settings.set('music', !IVC.Settings.get('music')); };
      mPanel.querySelector('#mpNext').onclick = () => { IVC.Audio.unlock(); IVC.Audio.next(); if (!IVC.Settings.get('music')) IVC.Settings.set('music', true); };
      mPanel.querySelector('#mpPrev').onclick = () => { IVC.Audio.unlock(); IVC.Audio.prev(); if (!IVC.Settings.get('music')) IVC.Settings.set('music', true); };
      mBtn.onclick = () => { mPanel.hidden = !mPanel.hidden; mBtn.setAttribute('aria-expanded', mPanel.hidden ? 'false' : 'true'); if (!mPanel.hidden) paint(); IVC.Audio.play('tap'); };
      document.addEventListener('pointerdown', e => { if (!mPanel.hidden && !mPanel.contains(e.target) && !mBtn.contains(e.target)) { mPanel.hidden = true; mBtn.setAttribute('aria-expanded', 'false'); } });
      IVC.Settings.onChange(paint);
      paint();
    }

    const soundBtn = document.getElementById('soundBtn');
    if (soundBtn) soundBtn.onclick = () => {
      IVC.Audio.unlock();
      const on = IVC.Settings.get('music') || IVC.Settings.get('sfx');
      IVC.Settings.set('music', !on);
      IVC.Settings.set('sfx', !on);
      toast(on ? 'Sound off' : 'Sound on');
    };

    const infoClose = document.getElementById('infoClose');
    if (infoClose) infoClose.onclick = () => { const p = document.getElementById('infoPanel'); if (p) p.hidden = true; IVC.Audio.play('tap'); };
    const infoNext = document.getElementById('infoNext');
    if (infoNext) infoNext.onclick = () => IVC.World.nextQuest();
    const actionBtn = document.getElementById('actionBtn');
    if (actionBtn) actionBtn.onclick = () => {
      const p = document.getElementById('interactPrompt');
      // reuse the world's interaction via synthetic E key
      window.dispatchEvent(new KeyboardEvent('keydown', { key: 'e' }));
    };
    const hudView = document.getElementById('hudViewBtn');
    if (hudView) hudView.onclick = () => IVC.World.cycleView();
    const hudRot = document.getElementById('hudRotBtn');
    if (hudRot) hudRot.onclick = () => IVC.World.rotateView(1);
    const hudMap = document.getElementById('hudMapBtn');
    if (hudMap) hudMap.onclick = () => IVC.World.togglePlan();
    const hudIndex = document.getElementById('hudIndexBtn');
    if (hudIndex) hudIndex.onclick = () => showFeatureIndex();
    const hudCodex = document.getElementById('hudCodexBtn');
    if (hudCodex) hudCodex.onclick = () => { location.hash = '#/codex'; };
    const hudHelp = document.getElementById('hudHelpBtn');
    if (hudHelp) hudHelp.onclick = () => modal('Controls', `
      <p><b>Walk</b> — WASD / arrow keys, or drag the joystick on mobile.</p>
      <p><b>Inspect</b> — stand near a glowing marker and press <kbd>E</kbd>, or tap it.</p>
      <p><b>Camera</b> — <kbd>V</kbd> cycles top-down / tilted 3D / isometric, <kbd>Q</kbd> and <kbd>R</kbd> rotate it.</p>
      <p><b>City plan</b> — <kbd>M</kbd> or the ▦ button. <b>Close</b> — <kbd>Esc</kbd>.</p>
      <p><b>Fast travel</b> — hold <kbd>Shift</kbd> while walking (if enabled in Settings).</p>
      <p>Gold sparkles mark hidden details. They only appear when you are close.</p>`, 'FIELD MANUAL');
    // time-of-day slider with an automatic mode
    const pill = document.getElementById('clockPill'), panel = document.getElementById('timePanel');
    const range = document.getElementById('tpRange'), autoBtn = document.getElementById('tpAuto'), nowBtn = document.getElementById('tpNow');
    let lastSpeed = 1;
    const syncTP = () => {
      const sp = IVC.Settings.get('timeSpeed');
      if (sp > 0) lastSpeed = sp;
      if (autoBtn) { autoBtn.classList.toggle('on', sp > 0); autoBtn.setAttribute('aria-pressed', sp > 0 ? 'true' : 'false'); }
    };
    if (pill && panel) {
      const toggle = () => { panel.hidden = !panel.hidden; if (!panel.hidden) { range.value = IVC.World.hour; syncTP(); } IVC.Audio.play('tap'); };
      pill.addEventListener('click', toggle);
      pill.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
      range.addEventListener('input', () => {
        const v = parseFloat(range.value);
        IVC.Settings.set('timeSpeed', 0);                    // dragging takes manual control
        IVC.World.setHour(v);
        IVC.Settings.set('timeOfDay', v);
        syncTP();
      });
      autoBtn.addEventListener('click', () => {
        IVC.Settings.set('timeSpeed', IVC.Settings.get('timeSpeed') > 0 ? 0 : (lastSpeed || 1));
        syncTP(); IVC.Audio.play('tap');
      });
      nowBtn.addEventListener('click', () => {
        const d = new Date(), h = d.getHours() + d.getMinutes() / 60;
        IVC.World.setHour(h); IVC.Settings.set('timeOfDay', h); range.value = h; IVC.Audio.play('tap');
      });
      IVC.Settings.onChange(syncTP);
      document.addEventListener('pointerdown', e => { if (!panel.hidden && !panel.contains(e.target) && !pill.contains(e.target)) panel.hidden = true; });
    }
    const hudSettings = document.getElementById('hudSettingsBtn');
    if (hudSettings) hudSettings.onclick = () => { location.hash = '#/settings'; };
    const cmpClose = document.getElementById('cmpClose');
    if (cmpClose) cmpClose.onclick = () => { const p = document.getElementById('cityMapPanel'); if (p) p.hidden = true; };

    const modalClose = document.getElementById('modalClose');
    if (modalClose) modalClose.onclick = closeModal;
    const modal = document.getElementById('modal');
    if (modal) modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') { closeModal(); IVC.World.closePanels(); }
    });

    document.querySelectorAll('#codexTabs .chip').forEach(b => {
      b.onclick = () => {
        document.querySelectorAll('#codexTabs .chip').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        codexTab = b.dataset.tab;
        renderCodex();
        IVC.Audio.play('tap');
      };
    });

    const reset = document.getElementById('resetProgress');
    if (reset) reset.onclick = () => {
      if (!confirm(IVC.i18n.t('reset_confirm'))) return;
      IVC.Progress.reset();
      renderCodex();
      buildSettings();
      syncSettings();
      toast('Progress reset');
      IVC.Audio.play('page');
    };

    // first interaction unlocks audio
    const unlock = () => { IVC.Audio.unlock(); window.removeEventListener('pointerdown', unlock); window.removeEventListener('keydown', unlock); };
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
  }

  function refreshCodex() {
    if (!document.getElementById('screen-codex')) return;
    renderCodex();
  }

  IVC.UI = {
    toast, modal, closeModal, setupChrome, buildSettings, syncSettings,
    renderCodex, refreshCodex, setActive, showFeatureIndex
  };
})(window.IVC);
