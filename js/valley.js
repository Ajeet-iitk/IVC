/* ═══════════════════════════════════════════════════════════════
   THE LIVING VALLEY — an interactive diorama of urban decline.
   Three dials (monsoon, river, trade) drive a city's vitality with
   inertia. Drag the river away, tap the clouds, scrub 2600→1300 BCE,
   or replay the real timeline. Nothing here is a single "cause".
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  const W = 960, H = 400, HORIZON = 250, RIVER_X = 720;
  const DIALS = [
    { id: 'monsoon', ico: '☂', name: { en: 'Monsoon', hi: 'मानसून', hing: 'Monsoon' }, col: '#6ab5b8' },
    { id: 'river', ico: '≈', name: { en: 'River flow', hi: 'नदी', hing: 'River' }, col: '#3f8f9c' },
    { id: 'trade', ico: '⛵', name: { en: 'Sea trade', hi: 'व्यापार', hing: 'Trade' }, col: '#d8a94a' }
  ];
  const EVENTS = [
    { y: 2600, t: 'Mature Harappan phase: rains reliable, rivers full, ships leaving for Meluhha.' },
    { y: 2200, t: 'A long dry phase begins. Summer rain weakens across Rajasthan and the Arabian Sea.' },
    { y: 2000, t: 'The Ghaggar-Hakra fades. Cities on that channel lose water, fields and routes.' },
    { y: 1900, t: 'Meluhha drops out of Mesopotamian texts; Indus beads thin out in the Gulf.' },
    { y: 1700, t: 'Mohenjo-daro is largely abandoned. People move east and south into villages.' },
    { y: 1300, t: 'Late Harappan villages spread across the Ganga plains. The cities are memory.' }
  ];
  const PRESETS = [
    { id: 'healthy', label: 'Healthy valley', v: [1, 1, 1] },
    { id: 'river', label: 'Only the river fails', v: [0.95, 0.08, 0.95] },
    { id: 'monsoon', label: 'Only the monsoon fails', v: [0.08, 0.7, 0.95] },
    { id: 'trade', label: 'Only trade fails', v: [0.95, 0.95, 0.06] },
    { id: 'all', label: 'All stresses together', v: [0.22, 0.2, 0.18] }
  ];
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function hexRgb(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  function mix(a, b, t) { const A = hexRgb(a), B = hexRgb(b); return 'rgb(' + Math.round(lerp(A[0], B[0], t)) + ',' + Math.round(lerp(A[1], B[1], t)) + ',' + Math.round(lerp(A[2], B[2], t)) + ')'; }
  function tr(o) { return IVC.i18n ? IVC.i18n.tr(o) : o.en; }

  // the evidence-based curves used by "Replay history"
  function history(year) {
    const k = (a, b) => clamp((a - year) / (a - b), 0, 1);       // 0 before a, 1 after b
    return [1 - 0.68 * k(2300, 1900), 1 - 0.74 * k(2150, 1800), 1 - 0.8 * k(1950, 1700)];
  }

  let cv = null, g = null, raf = null, running = false, last = 0, tAnim = 0;
  const S = { year: 2600, dial: [1, 1, 1], auto: false, vit: 1, pop: 40000, rain: 0, replay: false };
  let buildings = [], people = [], ships = [], clouds = [], dragging = false, lastNote = -1, insightT = 0;
  let els = {};

  function seed() {
    let r = 17; const rnd = () => { r = (r * 16807) % 2147483647; return r / 2147483647; };
    buildings = [];
    let x = 70;
    while (x < 600) {
      const w = 26 + rnd() * 26;
      buildings.push({ x, w, h0: 28 + rnd() * 56, th: 0.12 + rnd() * 0.6, tone: rnd(), win: Math.floor(rnd() * 3) });
      x += w + 6 + rnd() * 8;
    }
    // the granary and the bath stand a little taller and last a little longer
    buildings[3].h0 = 92; buildings[3].th = 0.1; buildings[7].w = 60; buildings[7].th = 0.08;
    people = [];
    for (let i = 0; i < 26; i++) people.push({ x: 90 + Math.random() * 480, dx: (Math.random() < 0.5 ? -1 : 1) * (6 + Math.random() * 8), leaving: false, off: Math.random() * 6, y: 258 + Math.random() * 14 });
    ships = [];
    for (let i = 0; i < 5; i++) ships.push({ p: i / 5, sp: 14 + i * 3, y: 340 + (i % 2) * 14 });
    clouds = [];
    for (let i = 0; i < 7; i++) clouds.push({ x: Math.random() * W, y: 40 + Math.random() * 90, s: 0.8 + Math.random() * 0.9, sp: 5 + Math.random() * 7 });
  }

  function vitalityOf(d) { return 0.38 * d[0] + 0.34 * d[1] + 0.28 * d[2]; }

  /* ───── interaction ───── */
  function setDial(i, v, manual) {
    S.dial[i] = clamp(v, 0, 1);
    if (manual) { S.auto = false; S.replay = false; syncPlay(); }
    syncDials();
  }
  function setYear(y) { S.year = clamp(y, 1300, 2600); if (els.range) els.range.value = 2600 - S.year; }
  function preset(vals) {
    S.auto = false; S.replay = false; syncPlay();
    S.dial = vals.slice(); syncDials(); S.insightDirty = true;
    IVC.Audio && IVC.Audio.play('tap');
  }
  function syncPlay() { if (els.play) els.play.textContent = S.replay ? '❚❚ Pause' : '▶ Replay history'; }
  function syncDials() {
    DIALS.forEach((d, i) => {
      const inp = els['dial_' + d.id], out = els['val_' + d.id];
      if (inp && document.activeElement !== inp) inp.value = Math.round(S.dial[i] * 100);
      if (out) out.textContent = Math.round(S.dial[i] * 100) + '%';
    });
    S.insightDirty = true;
  }

  function pointerPos(e) {
    const r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * W, y: (e.clientY - r.top) / r.height * H };
  }
  function onDown(e) {
    const p = pointerPos(e);
    if (p.y > 305) { dragging = true; cv.setPointerCapture && cv.setPointerCapture(e.pointerId); setDial(1, 1 - clamp(p.x, 0, RIVER_X) / RIVER_X, true); }
    else if (p.y < 190) { S.rain = 3.2; IVC.Audio && IVC.Audio.play('water'); }
  }
  function onMove(e) {
    if (!dragging) return;
    const p = pointerPos(e);
    setDial(1, 1 - clamp(p.x, 0, RIVER_X) / RIVER_X, true);
  }
  function onUp() { dragging = false; }

  /* ───── simulation ───── */
  function update(dt) {
    tAnim += dt;
    if (S.replay) {
      setYear(S.year - dt * 52);
      if (S.year <= 1300) { S.replay = false; syncPlay(); }
    }
    if (S.replay || S.auto) {
      const h = history(S.year);
      S.dial = h; syncDials();
    }
    const target = vitalityOf(S.dial);
    S.vit += (target - S.vit) * Math.min(1, dt * 0.55);        // cities have inertia
    S.pop = 40000 * clamp((S.vit - 0.1) / 0.9, 0, 1);
    S.rain = Math.max(0, S.rain - dt);

    clouds.forEach(c => { c.x += c.sp * dt * (0.6 + S.dial[0]); if (c.x > W + 120) c.x = -140; });
    // people: leave when the city fails, return when it recovers
    const inCity = people.filter(p => !p.leaving).length;
    const wantIn = Math.round(26 * clamp((S.vit - 0.12) / 0.8, 0, 1));
    if (inCity > wantIn && Math.random() < dt * 2.2) { const c = people.filter(p => !p.leaving); if (c.length) c[Math.floor(Math.random() * c.length)].leaving = true; }
    if (inCity < wantIn && Math.random() < dt * 1.2) {
      const back = people.find(p => p.gone);
      if (back) { back.gone = false; back.leaving = false; back.x = W + 10; back.returning = true; }
    }
    people.forEach(p => {
      if (p.gone) return;
      if (p.leaving) { p.x += 26 * dt; if (p.x > W + 20) p.gone = true; }
      else if (p.returning) { p.x -= 26 * dt; if (p.x < 560) p.returning = false; }
      else { p.x += p.dx * dt; if (p.x < 80 || p.x > 580) p.dx *= -1; }
    });
    ships.forEach(s => { s.p = (s.p + dt * s.sp / 700) % 1; });
    if (S.insightDirty) { insightT += dt; if (insightT > 0.25) { S.insightDirty = false; insightT = 0; writeInsight(); } }
    updateHud();
  }

  function status() {
    const v = S.vit;
    return v > 0.8 ? ['Thriving', '#8a9a5b'] : v > 0.55 ? ['Strained', '#d8a94a'] : v > 0.28 ? ['Failing', '#d9803a'] : v > 0.14 ? ['Emptying', '#b5432c'] : ['Abandoned', '#8a6a5a'];
  }
  function updateHud() {
    if (els.year) els.year.textContent = Math.round(S.year);
    if (els.pop) els.pop.textContent = Math.round(S.pop / 100) * 100 > 0 ? (Math.round(S.pop / 100) * 100).toLocaleString('en-IN') : '≈ 0';
    const st = status();
    if (els.status) { els.status.textContent = st[0]; els.status.style.setProperty('--sc', st[1]); }
    if (els.bar) { els.bar.style.width = Math.round(S.vit * 100) + '%'; els.bar.style.background = st[1]; }
    // timeline note: the latest event the year has passed
    let idx = 0; EVENTS.forEach((e, i) => { if (S.year <= e.y) idx = i; });
    if (idx !== lastNote && els.note) { lastNote = idx; els.note.textContent = EVENTS[idx].y + ' BCE · ' + EVENTS[idx].t; }
  }
  function writeInsight() {
    if (!els.insight) return;
    const low = DIALS.filter((d, i) => S.dial[i] < 0.45).map(d => tr(d.name).toLowerCase());
    const v = vitalityOf(S.dial);
    let msg;
    if (v < 0.2) msg = 'The city empties. People did not vanish — they moved into villages to the east and south, and writing, seals and standard weights faded from use.';
    else if (low.length >= 2) msg = 'Stacked stresses: ' + low.join(' + ') + '. Each one alone was survivable; together they outran what the city’s institutions could absorb. This is the pattern archaeologists actually see.';
    else if (low.length === 1) msg = 'Only the ' + low[0] + ' has failed. The city strains but adapts — storage, new routes and craft change. Single shocks rarely emptied a Bronze Age city.';
    else msg = 'With rain, river and trade intact the city holds. Try dragging the river away from the mounds, or switch to “All stresses together”.';
    els.insight.textContent = msg;
  }

  /* ───── drawing ───── */
  function draw() {
    const night = document.documentElement.dataset.theme === 'night';
    const m = S.dial[0], r = S.dial[1], tdl = S.dial[2], v = S.vit;
    const dry = 1 - m;
    // sky
    const sky = g.createLinearGradient(0, 0, 0, HORIZON);
    if (night) { sky.addColorStop(0, mix('#0a1226', '#1d1830', dry)); sky.addColorStop(1, mix('#1b2c4a', '#4a2f3a', dry)); }
    else { sky.addColorStop(0, mix('#6fb0c6', '#d8a35f', dry)); sky.addColorStop(1, mix('#d9ead8', '#f2c486', dry)); }
    g.fillStyle = sky; g.fillRect(0, 0, W, HORIZON + 2);
    if (night) { g.fillStyle = 'rgba(255,255,255,.7)'; for (let i = 0; i < 40; i++) g.fillRect((i * 97) % W, (i * 53) % 150, 1.4, 1.4); }
    // sun
    const sx = 800, sy = 96 + dry * 24, sr = 24 + dry * 14;
    const glow = g.createRadialGradient(sx, sy, 4, sx, sy, sr * 3.2);
    glow.addColorStop(0, night ? 'rgba(235,235,210,.5)' : mix('#fff4c0', '#ff9a45', dry).replace('rgb', 'rgba').replace(')', ',.65)'));
    glow.addColorStop(1, 'rgba(255,200,120,0)');
    g.fillStyle = glow; g.fillRect(sx - sr * 3.4, sy - sr * 3.4, sr * 6.8, sr * 6.8);
    g.fillStyle = night ? '#e9e5cf' : mix('#fff0b8', '#e8742a', dry);
    g.beginPath(); g.arc(sx, sy, sr, 0, 7); g.fill();
    // distant hills and creeping dunes
    g.fillStyle = night ? '#1b2238' : mix('#a9b99a', '#c7965a', dry);
    g.beginPath(); g.moveTo(0, HORIZON);
    for (let x = 0; x <= W; x += 20) g.lineTo(x, HORIZON - 14 - Math.sin(x * 0.011) * 10 - Math.sin(x * 0.027 + 1) * 5 - dry * (10 + Math.sin(x * 0.02) * 8));
    g.lineTo(W, HORIZON); g.fill();
    // clouds: more and darker with monsoon
    const nc = Math.round(1 + m * 6);
    for (let i = 0; i < nc; i++) {
      const c = clouds[i];
      g.fillStyle = night ? 'rgba(80,95,130,' + (0.25 + m * 0.35) + ')' : 'rgba(' + Math.round(250 - m * 70) + ',' + Math.round(248 - m * 66) + ',' + Math.round(244 - m * 50) + ',' + (0.55 + m * 0.35) + ')';
      for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(c.x + k * 22 * c.s, c.y + (k % 2) * 6, 30 * c.s, 14 * c.s, 0, 0, 7); g.fill(); }
    }
    // rain
    if ((m > 0.72 || S.rain > 0) && true) {
      const amt = S.rain > 0 ? 1 : (m - 0.72) / 0.28;
      g.strokeStyle = 'rgba(190,225,240,' + (0.35 * amt) + ')'; g.lineWidth = 1;
      g.beginPath();
      for (let i = 0; i < 90 * amt + 20; i++) { const x = (i * 71 + tAnim * 140) % W, y = (i * 37 + tAnim * 460) % (HORIZON + 60); g.moveTo(x, y); g.lineTo(x - 3, y + 11); }
      g.stroke();
    }

    // ground
    const ground = g.createLinearGradient(0, HORIZON, 0, H);
    ground.addColorStop(0, mix(night ? '#3b3a2a' : '#8d9a55', night ? '#4a3a2a' : '#c79a5e', dry));
    ground.addColorStop(1, mix(night ? '#2a2a20' : '#6f7c42', night ? '#3a2d22' : '#a97a46', dry));
    g.fillStyle = ground; g.fillRect(0, HORIZON, W, H - HORIZON);
    // fields (right of the mound) wither with rain and water
    const crop = Math.min(m, 0.4 + r * 0.6);
    for (let i = 0; i < 9; i++) {
      const fx = 610 + i * 40;
      g.fillStyle = mix(night ? '#2a3a22' : '#7fa045', night ? '#4a3a24' : '#b69552', 1 - crop);
      g.fillRect(fx, HORIZON + 6, 32, 54);
      g.fillStyle = 'rgba(0,0,0,.12)';
      for (let k = 0; k < 4; k++) g.fillRect(fx + 3, HORIZON + 12 + k * 12, 26, 2);
    }

    // the mound and the city
    g.fillStyle = night ? '#3a2a22' : '#b5835a';
    g.beginPath(); g.ellipse(330, HORIZON + 8, 300, 22, 0, Math.PI, 0); g.lineTo(630, HORIZON + 30); g.lineTo(30, HORIZON + 30); g.fill();
    buildings.forEach(b => {
      const c = clamp((b.th - v) / 0.12, 0, 1);                     // 0 = standing, 1 = ruin
      const h = b.h0 * (1 - 0.72 * c);
      const bx = b.x, by = HORIZON + 4;
      g.fillStyle = mix(night ? '#6b3826' : '#b5623f', night ? '#4a3a30' : '#a07a58', c);
      g.fillRect(bx, by - h, b.w, h);
      g.fillStyle = 'rgba(255,220,170,' + (night ? 0.1 : 0.2) + ')'; g.fillRect(bx, by - h, b.w, 3);
      g.fillStyle = 'rgba(30,12,4,.25)'; g.fillRect(bx + b.w - 4, by - h, 4, h);
      // brick courses
      g.fillStyle = 'rgba(30,12,4,.16)';
      for (let yy = by - h + 8; yy < by; yy += 8) g.fillRect(bx, yy, b.w, 1);
      if (c > 0) {                                                  // broken wall tops and rubble
        g.fillStyle = night ? '#2a1a14' : '#c79a5e';
        for (let k = 0; k < 4; k++) g.fillRect(bx + k * (b.w / 4), by - h - 3 + (k % 2) * 4, b.w / 4, 4);
        g.fillStyle = 'rgba(80,50,30,.6)';
        for (let k = 0; k < 5; k++) g.fillRect(bx - 4 + k * (b.w / 4), by - 3, 6, 3);
      } else {
        g.fillStyle = night || v < 0.4 ? 'rgba(255,200,100,.9)' : 'rgba(30,12,4,.5)';
        g.fillRect(bx + b.w * 0.3, by - h * 0.55, 5, 7);
        if (b.w > 40) g.fillRect(bx + b.w * 0.65, by - h * 0.55, 5, 7);
        if (v > 0.5 && b.win === 1) {                                 // kiln smoke
          for (let k = 0; k < 3; k++) { const ph = (tAnim * 0.3 + k / 3) % 1; g.fillStyle = 'rgba(220,210,190,' + (0.3 * (1 - ph)) + ')'; g.beginPath(); g.arc(bx + b.w * 0.5 + Math.sin(ph * 5) * 4, by - h - ph * 34, 3 + ph * 5, 0, 7); g.fill(); }
        }
      }
    });
    // people
    people.forEach(p => {
      if (p.gone) return;
      const step = Math.sin(tAnim * 8 + p.off) * 1;
      g.fillStyle = p.leaving || p.returning ? '#d9c48f' : '#3c5a7a';
      g.fillRect(p.x, p.y - 8 + step, 3, 6);
      g.fillStyle = '#6b3d24'; g.fillRect(p.x, p.y - 11 + step, 3, 3);
      if (p.leaving) { g.fillStyle = '#8a5a2b'; g.fillRect(p.x - 3, p.y - 8, 3, 4); }
    });

    // river: its edge can be dragged away from the city
    const dryX = (1 - r) * RIVER_X;
    g.fillStyle = mix(night ? '#4a3a2a' : '#b89460', night ? '#3a2d22' : '#9a7a4c', 0.4);
    g.fillRect(0, 318, dryX, H - 318);
    g.strokeStyle = 'rgba(40,22,10,.35)'; g.lineWidth = 1; g.beginPath();
    for (let x = 0; x < dryX; x += 26) { g.moveTo(x, 326 + (x % 52) * 0.3); g.lineTo(x + 14, 348); g.lineTo(x + 6, 372); g.moveTo(x + 14, 348); g.lineTo(x + 30, 356); }
    g.stroke();
    if (dryX < W) {
      const rv = g.createLinearGradient(0, 318, 0, H);
      rv.addColorStop(0, night ? '#1d4a5c' : '#4a9aa4'); rv.addColorStop(1, night ? '#12303c' : '#2f7580');
      g.fillStyle = rv;
      g.beginPath(); g.moveTo(dryX, H); g.lineTo(dryX, 322);
      for (let x = dryX; x <= W; x += 16) g.lineTo(x, 318 + Math.sin(x * 0.03 + tAnim * 1.2) * 3);
      g.lineTo(W, H); g.fill();
      g.strokeStyle = 'rgba(225,245,242,.3)'; g.lineWidth = 1.5; g.beginPath();
      for (let i = 0; i < 14; i++) { const x = dryX + ((i * 83 + tAnim * 24) % Math.max(40, W - dryX)); g.moveTo(x, 336 + (i % 4) * 11); g.lineTo(x + 16, 336 + (i % 4) * 11); }
      g.stroke();
    }
    // the draggable edge
    g.strokeStyle = 'rgba(240,201,106,' + (0.5 + Math.sin(tAnim * 4) * 0.2) + ')'; g.lineWidth = 2; g.setLineDash([5, 4]);
    g.beginPath(); g.moveTo(dryX, 308); g.lineTo(dryX, H); g.stroke(); g.setLineDash([]);
    g.fillStyle = '#f0c96a'; g.fillRect(dryX - 7, 354, 14, 22); g.fillStyle = '#3a2410'; g.fillRect(dryX - 3, 359, 2, 12); g.fillRect(dryX + 1, 359, 2, 12);

    // ships: only where there is water, and only as many as trade can keep busy
    const nShips = Math.round(tdl * 5), room = W - dryX - 40;
    for (let i = 0; i < nShips && room > 90; i++) {
      const s = ships[i], x = dryX + 20 + s.p * room, y = s.y + 8;
      g.fillStyle = '#6d4a28'; g.beginPath(); g.moveTo(x - 17, y - 8); g.lineTo(x + 17, y - 8); g.lineTo(x + 11, y); g.lineTo(x - 11, y); g.fill();
      g.fillStyle = '#e6d6b8'; g.beginPath(); g.moveTo(x, y - 30); g.lineTo(x + 14, y - 10); g.lineTo(x, y - 10); g.fill();
      g.fillStyle = '#5a3a1c'; g.fillRect(x - 1, y - 32, 2, 24);
    }
    // dust haze when it is dry
    if (dry > 0.4) { g.fillStyle = 'rgba(214,160,92,' + (dry - 0.4) * 0.35 + ')'; g.fillRect(0, 0, W, H); }
    // evening vignette
    const vg = g.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, W * 0.7);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(20,8,2,.3)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);
  }

  function loop(now) {
    if (!running) return;
    raf = requestAnimationFrame(loop);
    if (document.hidden || !visible) return;
    const dt = Math.min(0.06, (now - last) / 1000 || 0.016);
    if (now - last < 30) return;                               // ~30 fps is plenty for a diorama
    last = now;
    update(dt);
    draw();
  }
  let visible = true;

  function build() {
    const host = document.getElementById('valleyDials');
    if (!host || host.dataset.ready) return;
    host.dataset.ready = '1';
    host.innerHTML = DIALS.map(d => `
      <label class="vdial" style="--dc:${d.col}">
        <span class="vd-top"><span class="vd-ico">${d.ico}</span><span class="vd-name" data-dial-name="${d.id}">${tr(d.name)}</span><b id="valleyVal_${d.id}">100%</b></span>
        <input type="range" min="0" max="100" value="100" id="valleyDial_${d.id}" aria-label="${d.name.en}" />
      </label>`).join('');
    const pre = document.getElementById('valleyPresets');
    pre.innerHTML = PRESETS.map(p => `<button type="button" class="vchip" data-p="${p.id}">${p.label}</button>`).join('');
    pre.querySelectorAll('.vchip').forEach(b => b.onclick = () => preset(PRESETS.find(p => p.id === b.dataset.p).v));
    // timeline ticks
    const ticks = document.getElementById('valleyTicks');
    ticks.innerHTML = EVENTS.map(e => `<button type="button" class="vtick" style="left:${(2600 - e.y) / 1300 * 100}%" data-y="${e.y}" aria-label="${e.y} BCE"><i></i><span>${e.y}</span></button>`).join('');
    ticks.querySelectorAll('.vtick').forEach(b => b.onclick = () => { S.replay = false; S.auto = true; syncPlay(); setYear(+b.dataset.y); IVC.Audio && IVC.Audio.play('page'); });
  }

  function init() {
    cv = document.getElementById('valleyCanvas');
    if (!cv || cv.dataset.ready) return;
    cv.dataset.ready = '1';
    g = cv.getContext('2d');
    build();
    els = {
      year: document.getElementById('valleyYear'), pop: document.getElementById('valleyPop'), status: document.getElementById('valleyStatus'),
      bar: document.getElementById('valleyBar'), note: document.getElementById('valleyNote'), insight: document.getElementById('valleyInsight'),
      range: document.getElementById('valleyYearRange'), play: document.getElementById('valleyPlay')
    };
    DIALS.forEach((d, i) => {
      els['dial_' + d.id] = document.getElementById('valleyDial_' + d.id);
      els['val_' + d.id] = document.getElementById('valleyVal_' + d.id);
      els['dial_' + d.id].oninput = e => setDial(i, e.target.value / 100, true);
    });
    els.range.oninput = e => { S.replay = false; S.auto = true; syncPlay(); setYear(2600 - +e.target.value); };
    els.play.onclick = () => {
      if (S.year <= 1300.5) setYear(2600);
      S.replay = !S.replay; S.auto = S.replay; syncPlay();
      IVC.Audio && IVC.Audio.play('page');
    };
    cv.addEventListener('pointerdown', onDown);
    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerup', onUp);
    cv.addEventListener('pointercancel', onUp);
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(cv);
    seed();
    S.insightDirty = true; syncDials(); syncPlay();
  }

  function start() {
    init();
    if (!cv) return;
    running = true; last = performance.now();
    if (!raf) raf = requestAnimationFrame(loop);
    update(0.016); draw();
  }
  function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = null; }
  function refresh() { if (!cv) return; DIALS.forEach(d => { const el = document.querySelector('[data-dial-name="' + d.id + '"]'); if (el) el.textContent = tr(d.name); }); }

  IVC.Valley = { init, start, stop, refresh, preset };
})(window.IVC);
