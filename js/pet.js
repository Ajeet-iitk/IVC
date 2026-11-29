/* ═══════════════════════════════════════════════════════════════
   PET — a pixel companion that follows the cursor everywhere
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  let cv = null, g = null, raf = null, active = false;
  let W = 0, H = 0;
  let last = 0, t = 0;
  let initialized = false;

  const pet = {
    x: 0, y: 0, vx: 0, vy: 0,
    tx: 0, ty: 0,
    dir: 'right', moving: false, idle: 0,
    phase: 0, blink: 0, nextBlink: 3,
    hop: 0, say: 0, sayText: '', pounce: 0,
    ready: false, kind: 'dog'
  };
  let pointer = { x: 0, y: 0, seen: false };
  let dust = [], hearts = [], gems = [];
  let gaitAmp = 2;
  let lastFar = false, sparks = [], streak = 0, lastFetch = 0, resting = false, nextPant = 4, nextWhine = 9;
  let task = null, stick = null, carrying = false, pressTimer = null, pressPos = null, hinted = false;

  const GEMS = [
    { n: 'carnelian bead', c: '#d9602f', w: 30 },
    { n: 'lapis lazuli from Afghanistan', c: '#2f55c9', w: 22 },
    { n: 'banded agate', c: '#c9a0e0', w: 20 },
    { n: 'gold pin', c: '#f0c96a', w: 16 },
    { n: 'steatite seal with a unicorn', c: '#e8dcc0', w: 8 }
  ];
  function gemStore() { try { return JSON.parse(localStorage.getItem('ivc.pet.gems') || '[]'); } catch (e) { return []; } }
  function gemSave(a) { try { localStorage.setItem('ivc.pet.gems', JSON.stringify(a)); } catch (e) {} }
  function say(txt, t) { pet.say = t || 1.4; pet.sayText = txt; }
  function toast(msg) { if (IVC.UI && IVC.UI.toast) IVC.UI.toast(msg, 'score'); }
  function play(n) { if (IVC.Audio) IVC.Audio.play(n); }
  function ignoreTarget(el) { return !el || !el.closest || el.closest('button,a,input,select,textarea,label,#gameCanvas,#worldCanvas,.modal'); }

  function throwStick(x, y, far) {
    if (!enabled() || task || document.body.classList.contains('in-city')) return;
    if (far) {
      // launch it as far across the screen as it will go, in the direction of the cursor
      let dx = x - pet.x, dy = y - pet.y, len = Math.hypot(dx, dy);
      if (len < 30) { const a = Math.random() * Math.PI * 2; dx = Math.cos(a); dy = Math.sin(a) * 0.6; len = Math.hypot(dx, dy); }
      dx /= len; dy /= len;
      let m = 1e9;
      const pad = 36;
      if (dx > 0) m = Math.min(m, (W - pad - pet.x) / dx); else if (dx < 0) m = Math.min(m, (pad - pet.x) / dx);
      if (dy > 0) m = Math.min(m, (H - pad - pet.y) / dy); else if (dy < 0) m = Math.min(m, (pad + 40 - pet.y) / dy);
      m = Math.max(120, m * (0.88 + Math.random() * 0.12));
      x = pet.x + dx * m; y = pet.y + dy * m;
    }
    stick = { far: !!far, dur: far ? 1.25 : 0.8, arc: far ? 190 : 90, fx: pet.x, fy: pet.y - 20, tx: x, ty: y, t: 0, x: pet.x, y: pet.y - 20, rot: 0, landed: false };
    task = { type: 'fetch', stage: 'fly', age: 0, far: !!far };
    say(far ? 'Whoa, far!' : 'Stick?!', 0.9); play(far ? 'happy' : 'yip');
  }
  function startDig(x, y) {
    if (!enabled() || task || document.body.classList.contains('in-city')) return;
    task = { type: 'dig', stage: 'go', x: x, y: y, age: 0, dug: 0 };
    say('Digging!', 1);
  }
  function taskTarget() {
    if (task.type === 'fetch') {
      if (task.stage === 'return') return { x: pointer.x || pet.tx, y: (pointer.y || pet.ty) + 20 };
      return { x: stick.tx, y: stick.ty };
    }
    return { x: task.x, y: task.y };
  }
  function awardGem(x, y) {
    const have = gemStore();
    const tot = GEMS.reduce((a, q) => a + q.w, 0);
    let r = Math.random() * tot, gem = GEMS[0];
    for (const q of GEMS) { r -= q.w; if (r <= 0) { gem = q; break; } }
    const first = have.indexOf(gem.n) < 0;
    if (first) { have.push(gem.n); gemSave(have); }
    gems.push({ x: x, y: y - 6, vy: -26, a: 1, c: gem.c, t: 0 });
    play('coin'); say('Found one!', 1.6);
    for (let i = 0; i < 4; i++) hearts.push({ x: pet.x + (Math.random() - 0.5) * 20, y: pet.y - 30, a: 1, vy: -18, vx: (Math.random() - 0.5) * 14 });
    toast('Your pup found a ' + gem.n + (first ? ' · new!' : '') + ' (' + have.length + '/' + GEMS.length + ')');
    if (first && have.length === GEMS.length) setTimeout(() => toast('Whole Harappan treasure set found — best excavation dog in the Indus valley!'), 1400);
  }
  function finishDig() {
    const roll = Math.random();
    if (roll < 0.45) {
      awardGem(task.x, task.y);
    } else if (roll < 0.6) {
      say('Just a shard', 1.4); toast('Only a pottery shard — keep digging');
    } else {
      say('Nothing…', 1.2);
    }
    task = null;
  }

  function hintOnce() {
    if (hinted || !enabled()) return;
    hinted = true;
    try { if (localStorage.getItem('ivc.pet.hint')) return; localStorage.setItem('ivc.pet.hint', '1'); } catch (e) {}
    setTimeout(() => toast('Tip: double-click to throw a stick (F), Shift+double-click or T to throw it far · press and hold to make your pup dig for treasure (G)'), 5000);
  }

  const COL = {
    dog: { body: '#c98a52', light: '#e3b27b', dark: '#9a6335', belly: '#efd3a8', nose: '#2a1a10', collar: '#b5432c' },
    smilodon: { body: '#d8a24a', light: '#efc273', dark: '#a86a2a', belly: '#f2ddb0', nose: '#3a2416', collar: '#1d6d68' },
    cat: { body: '#8f8472', light: '#b3a894', dark: '#655c4e', belly: '#e6dcc6', nose: '#2a1a10', collar: '#8a3b5a' }
  };

  function px(x, y, w, h, c) { g.fillStyle = c; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }

  function makeCanvas() {
    if (cv) return;
    cv = document.createElement('canvas');
    cv.id = 'petCanvas';
    cv.setAttribute('aria-hidden', 'true');
    document.body.appendChild(cv);
    g = cv.getContext('2d');
    g.imageSmoothingEnabled = false;
    size();
    window.addEventListener('resize', size);
  }

  function size() {
    if (!cv) return;
    W = Math.max(320, window.innerWidth);
    H = Math.max(240, window.innerHeight);
    cv.width = W; cv.height = H;
    cv.style.width = W + 'px';
    cv.style.height = H + 'px';
    if (!pet.ready) {
      pet.x = W * 0.62; pet.y = H * 0.76;
      pet.tx = pet.x; pet.ty = pet.y;
      pet.ready = true;
    }
  }

  function kind() {
    const k = IVC.Settings.get('companionKind');
    return k === 'smilodon' || k === 'cat' ? k : 'dog';
  }

  function enabled() {
    return !!IVC.Settings.get('companion');
  }

  function speech(k) {
    if (k === 'smilodon') return 'Mrrow!';
    if (k === 'cat') return 'Meow.';
    return 'Woof!';
  }

  function onMove(e) {
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.seen = true;
    pet.idle = 0;
    if (pressPos && Math.hypot(e.clientX - pressPos.x, e.clientY - pressPos.y) > 12) { clearTimeout(pressTimer); pressPos = null; }
    if (e.pointerType === 'touch') {
      // keep the pet above the finger so it never covers the tap target
      pet.tx = e.clientX;
      pet.ty = e.clientY - 34;
    } else {
      pet.tx = e.clientX;
      pet.ty = e.clientY + 22;
    }
  }

  function onDown(e) {
    if (!enabled()) return;
    onMove(e);
    clearTimeout(pressTimer);
    if (!ignoreTarget(e.target) && !task) {
      pressPos = { x: e.clientX, y: e.clientY };
      pressTimer = setTimeout(() => { if (pressPos) { startDig(pressPos.x, pressPos.y); pressPos = null; } }, 650);
    }
    pet.hop = 1;
    pet.say = 1.1;
    pet.sayText = speech(kind());
    if (IVC.Audio) IVC.Audio.play(kind() === 'dog' ? 'bark' : kind() === 'cat' ? 'purr' : 'roar');
    for (let i = 0; i < 4; i++) {
      hearts.push({ x: pet.x + (Math.random() - 0.5) * 26, y: pet.y - 34, a: 1, vy: -16 - Math.random() * 10, vx: (Math.random() - 0.5) * 12 });
    }
  }

  function tick(dt) {
    if (!enabled()) return;
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const scale = coarse ? 1.75 : 2.2;
    let targetX = pet.tx, targetY = pet.ty;
    const sprint = !!(task && task.type === 'fetch' && (task.stage === 'run' || task.stage === 'return'));
    if (task) { const o = taskTarget(); targetX = o.x; targetY = o.y; }
    else {
      // sit while you are close; get up and follow once you walk away
      const d0 = Math.hypot(targetX - pet.x, targetY - pet.y), sp0 = Math.hypot(pet.vx, pet.vy);
      if (resting && d0 > 95) { resting = false; say(kind() === 'dog' ? 'Wait for me!' : '', 1); play('yip'); }
      else if (!resting && d0 < 40 && sp0 < 40) resting = true;
      if (resting) { targetX = pet.x; targetY = pet.y; }
    }
    const dx = targetX - pet.x, dy = targetY - pet.y;
    const dist = Math.hypot(dx, dy);

    if (dist > 900) {
      pet.x = targetX - 40; pet.y = targetY;
      pet.vx = 0; pet.vy = 0;
    }

    // ── natural chase: walk → trot → run, with reaction time, momentum and a soft arrival ──
    const k0 = scale / 2.2;
    if (!pet.chasing && dist > (task ? 18 : 44)) { pet.chasing = true; pet.react = sprint ? 0.03 : 0.16 + Math.random() * 0.1; }
    if (pet.chasing && dist < 14) pet.chasing = false;
    pet.react = Math.max(0, (pet.react || 0) - dt);
    const gait = sprint ? 880 : dist > 380 ? 620 : dist > 160 ? 360 : 170;      // walk / trot / run
    let want = (pet.chasing && !pet.react) ? Math.min(gait * k0, Math.max(0, dist - 12) * 3.6) : 0;
    const ux = dist > 0.001 ? dx / dist : 0, uy = dist > 0.001 ? dy / dist : 0;
    const dvx = ux * want - pet.vx, dvy = uy * want - pet.vy;
    const dvl = Math.hypot(dvx, dvy);
    const curSp = Math.hypot(pet.vx, pet.vy);
    // paws grip better when slowing than when starting
    const accel = (want > curSp ? (sprint ? 2600 : 760) : 1500) * k0;
    const stepv = Math.min(dvl, accel * dt);
    if (dvl > 0.0001) { pet.vx += dvx / dvl * stepv; pet.vy += dvy / dvl * stepv; }
    pet.x += pet.vx * dt;
    pet.y += pet.vy * dt;

    const speed = Math.hypot(pet.vx, pet.vy);
    pet.speed = speed;
    pet.moving = speed > 14;
    // turn around only after a committed change of heading, then swing the sprite round
    const wantDir = pet.vx < -22 ? 'left' : pet.vx > 22 ? 'right' : pet.dir;
    if (wantDir !== pet.dir) { pet.turnT = (pet.turnT || 0) + dt; if (pet.turnT > 0.07) { pet.dir = wantDir; pet.turnT = 0; } }
    else pet.turnT = 0;
    pet.face = (pet.face === undefined ? 1 : pet.face);
    pet.face += ((pet.dir === 'left' ? -1 : 1) - pet.face) * Math.min(1, dt * 15);
    if (pet.moving) {
      // stride is locked to distance travelled, so feet never skate
      pet.phase += Math.min(15, speed * dt / (6.5 * scale) * 1.0) ;
      pet.idle = 0;
      if (Math.random() < dt * (3 + speed / 70)) {
        dust.push({ x: pet.x - (pet.dir === 'right' ? 10 : -10) * scale * 0.6, y: pet.y - 1, a: 0.4 + Math.min(0.3, speed / 1500), vx: (Math.random() - 0.5) * 8 - pet.vx * 0.05, vy: -6 - Math.random() * 6, r: 1 + Math.random() * 2 });
      }
    } else {
      pet.idle += dt;
      pet.phase += dt * 1.5;
    }

    if (task) {
      task.age += dt;
      if (task.age > (task.far ? 24 : 14)) { task = null; stick = null; carrying = false; }
    }
    if (task && task.type === 'fetch') {
      if (task.stage === 'fly') {
        stick.t = Math.min(1, stick.t + dt / stick.dur);
        stick.x = stick.fx + (stick.tx - stick.fx) * stick.t;
        stick.y = stick.fy + (stick.ty - stick.fy) * stick.t - Math.sin(stick.t * Math.PI) * stick.arc;
        stick.rot += dt * 14;
        if (stick.t >= 1) { stick.landed = true; stick.lt = 0; task.stage = 'run'; play('tap'); }
      } else if (task.stage === 'run') {
        stick.lt = (stick.lt || 0) + dt;
        if (dist < 22) { task.stage = 'return'; carrying = true; stick = null; say('Got it!', 1); play('yap'); }
      } else if (task.stage === 'return') {
        if (dist < 46) {
          lastFar = !!task.far; carrying = false; task = null; pet.hop = 1;
          const now = performance.now();
          streak = (now - lastFetch < 25000) ? streak + 1 : 1;
          lastFetch = now;
          let total = 0;
          try { total = (+localStorage.getItem('ivc.pet.fetches') || 0) + 1; localStorage.setItem('ivc.pet.fetches', String(total)); } catch (e) {}
          const lines = ['Good boy!', 'Again!', 'Zoomies!', 'So fast!', 'More?!'];
          if (task === null && lastFar) { streak += 1; toast('Long-range fetch! +1 streak'); }
          say(streak > 1 ? 'x' + streak + ' ' + lines[streak % lines.length] : 'Good boy!', 1.6);
          play(streak >= 3 ? 'happy' : 'yap');
          if (streak === 3) toast('Fetch streak x3 — he is on fire!');
          if (streak === 5) toast('Fetch champion · 5 in a row!');
          if (streak > 0 && streak % 5 === 0) {
            // every fifth catch the pup drops a gem he found on the way
            setTimeout(() => awardGem(pet.x, pet.y - 10), 500);
          } else if (total && total % 10 === 0) toast(total + ' sticks fetched in total');
          pet.pounce = 1;
          for (let i = 0; i < 6; i++) hearts.push({ x: pet.x + (Math.random() - 0.5) * 26, y: pet.y - 34, a: 1, vy: -16 - Math.random() * 10, vx: (Math.random() - 0.5) * 14 });
        }
      }
    } else if (task && task.type === 'dig') {
      if (task.stage === 'go' && dist < 16) { task.stage = 'dig'; task.dug = 0; }
      if (task.stage === 'dig') {
        task.dug += dt;
        pet.moving = false; pet.vx *= 0.5; pet.vy *= 0.5;
        pet.phase += dt * 14;
        if (Math.random() < dt * 24) {
          dust.push({ x: pet.x + (pet.dir === 'right' ? 12 : -12) + (Math.random() - 0.5) * 6, y: pet.y - 2, a: 0.9, vx: (pet.dir === 'right' ? -1 : 1) * (20 + Math.random() * 40), vy: -40 - Math.random() * 40, r: 1 + Math.random() * 2 });
        }
        if (Math.random() < dt * 5) play(Math.random() < 0.35 ? 'sniff' : 'dig');
        if (task && task.dug > 1.8) finishDig();
      }
    }
    if (!task && resting && pet.idle > 1) {
      nextPant -= dt; nextWhine -= dt;
      if (nextPant <= 0) { nextPant = 3.5 + Math.random() * 4; play('pant'); }
      if (nextWhine <= 0) { nextWhine = 10 + Math.random() * 10; play('whine'); say('*whine*', 1.2); }
    }
    if (sparks.length || (stick && !stick.landed)) {
      if (stick && !stick.landed && Math.random() < dt * 60) sparks.push({ x: stick.x, y: stick.y, a: 0.9, vx: (Math.random() - 0.5) * 30, vy: (Math.random() - 0.2) * 24 });
      sparks.forEach(q => { q.x += q.vx * dt; q.y += q.vy * dt; q.a -= dt * 2.4; });
      sparks = sparks.filter(q => q.a > 0);
    }
    gems.forEach(q => { q.t += dt; q.y += q.vy * dt; q.vy *= Math.exp(-2 * dt); q.a -= dt * 0.4; });
    gems = gems.filter(q => q.a > 0);

    pet.idle = Math.max(0, pet.idle);
    pet.hop = Math.max(0, pet.hop - dt * 3.4);
    pet.say = Math.max(0, pet.say - dt);
    pet.pounce = Math.max(0, pet.pounce - dt * 2.6);

    pet.nextBlink -= dt;
    if (pet.nextBlink <= 0) { pet.blink = 0.16; pet.nextBlink = 2.4 + Math.random() * 4.2; }
    pet.blink = Math.max(0, pet.blink - dt);

    // occasional idle chatter
    if (!pet.moving && pet.say <= 0 && Math.random() < dt * 0.06) {
      pet.say = 1.2; pet.sayText = speech(kind());
    }

    // particles
    dust.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 18 * dt; p.a -= dt * 1.5; });
    dust = dust.filter(p => p.a > 0);
    hearts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.a -= dt * 0.9; });
    hearts = hearts.filter(p => p.a > 0);

    // sit offset while idle
    pet.sit = pet.idle > 0.8 ? Math.min(1, (pet.idle - 0.8) * 3) : 0;
  }

  function tailWag(speed) {
    return Math.sin(t * (speed ? 12 : 4.5)) * (speed ? 3.2 : 3) + (speed ? Math.min(3, (pet.speed || 0) / 260) : 0);
  }

  function drawShadow(x, y, w) {
    g.globalAlpha = 0.18;
    g.fillStyle = '#0a0604';
    g.beginPath(); g.ellipse(x, y + 2, w, 3.5, 0, 0, Math.PI * 2); g.fill();
    g.globalAlpha = 1;
  }

  function drawDog(c, moving, sit, wag) {
    // tail
    g.strokeStyle = c.dark; g.lineWidth = 2.2; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-8, -9 + sit * 2); g.quadraticCurveTo(-14, -13 + wag, -12 - wag * 0.4, -17 + wag * 0.5); g.stroke();
    // body
    px(-8, -10 + sit * 2, 15, 7, c.body);
    px(-8, -10 + sit * 2, 15, 2, c.light);
    px(-6, -5 + sit * 2, 11, 2, c.belly);
    // legs
    if (moving) {
      const a = Math.sin(pet.phase * 1.7) * gaitAmp;
      px(-7, -3, 2, 3 + a, c.dark);
      px(-3, -3, 2, 3 - a, c.dark);
      px(3, -3, 2, 3 - a, c.dark);
      px(6, -3, 2, 3 + a, c.dark);
    } else if (sit) {
      px(-7, -3, 3, 3, c.dark); px(4, -3, 3, 3, c.dark);
    } else {
      px(-7, -3, 2, 3, c.dark); px(-3, -3, 2, 3, c.dark);
      px(3, -3, 2, 3, c.dark); px(6, -3, 2, 3, c.dark);
    }
    // head
    px(4, -16 + sit, 9, 8, c.body);
    px(4, -16 + sit, 9, 2, c.light);
    // floppy ears
    px(3, -16 + sit, 3, 6, c.dark);
    px(10, -15 + sit, 2, 5, c.dark);
    // muzzle + nose
    px(10, -10 + sit, 4, 3, c.belly);
    px(13, -10 + sit, 1.5, 1.5, c.nose);
    // eye
    if (pet.blink <= 0) px(9, -14 + sit, 1.6, 1.6, c.nose);
    else px(9, -13 + sit, 1.6, 0.8, c.nose);
    // collar with a carnelian bead
    px(5, -8 + sit, 8, 1.4, c.collar);
    px(8, -7 + sit, 1.6, 1.6, '#f0c96a');
    // tongue while running
    if ((moving && Math.sin(pet.phase * 2) > 0.2) || (sit > 0.6 && Math.sin(t * 9) > 0)) px(12, -7 + sit, 2, 2, '#d96a5a');
  }

  function drawSmilodon(c, moving, sit, wag) {
    // short tail
    g.strokeStyle = c.dark; g.lineWidth = 2.4; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-9, -9 + sit * 2); g.quadraticCurveTo(-14, -11 + wag * 0.4, -13, -15); g.stroke();
    // body
    px(-9, -11 + sit * 2, 17, 8, c.body);
    px(-9, -11 + sit * 2, 17, 2, c.light);
    px(-7, -5 + sit * 2, 13, 2, c.belly);
    // faint stripes
    px(-5, -10 + sit * 2, 1.4, 6, c.dark); px(0, -10 + sit * 2, 1.4, 6, c.dark); px(5, -10 + sit * 2, 1.4, 6, c.dark);
    // legs
    if (moving) {
      const a = Math.sin(pet.phase * 1.7) * gaitAmp;
      px(-8, -3, 3, 3 + a, c.dark); px(-3, -3, 3, 3 - a, c.dark);
      px(4, -3, 3, 3 - a, c.dark); px(7, -3, 3, 3 + a, c.dark);
    } else {
      px(-8, -3, 3, 3, c.dark); px(-3, -3, 3, 3, c.dark);
      px(4, -3, 3, 3, c.dark); px(7, -3, 3, 3, c.dark);
    }
    // head
    px(5, -18 + sit, 10, 9, c.body);
    px(5, -18 + sit, 10, 2, c.light);
    // round ears
    px(4, -19 + sit, 3, 3, c.dark); px(13, -19 + sit, 3, 3, c.dark);
    // muzzle
    px(11, -11 + sit, 5, 3, c.belly);
    px(15, -11 + sit, 1.6, 1.6, c.nose);
    // little sabers
    px(12, -9 + sit, 1.4, 4, '#f6f0dc');
    px(14.4, -9 + sit, 1.4, 3.4, '#f6f0dc');
    // eye
    if (pet.blink <= 0) px(10, -16 + sit, 1.7, 1.7, c.nose);
    else px(10, -15 + sit, 1.7, 0.8, c.nose);
    // collar
    px(6, -9 + sit, 9, 1.4, c.collar);
    px(9.5, -8 + sit, 1.7, 1.7, '#f0c96a');
  }

  function drawCat(c, moving, sit, wag) {
    g.strokeStyle = c.dark; g.lineWidth = 2; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-7, -8 + sit); g.quadraticCurveTo(-14, -10 + wag, -12, -16); g.stroke();
    px(-7, -9 + sit * 2, 13, 6, c.body);
    px(-7, -9 + sit * 2, 13, 2, c.light);
    px(-5, -5 + sit * 2, 9, 2, c.belly);
    if (moving) {
      const a = Math.sin(pet.phase * 1.7) * gaitAmp * 0.9;
      px(-6, -3, 2, 3 + a, c.dark); px(-2, -3, 2, 3 - a, c.dark);
      px(3, -3, 2, 3 - a, c.dark); px(6, -3, 2, 3 + a, c.dark);
    } else {
      px(-6, -3, 2, 3, c.dark); px(-2, -3, 2, 3, c.dark);
      px(3, -3, 2, 3, c.dark); px(6, -3, 2, 3, c.dark);
    }
    px(4, -15 + sit, 8, 8, c.body);
    // pointy ears
    px(4, -17 + sit, 2.5, 3, c.dark); px(10, -17 + sit, 2.5, 3, c.dark);
    px(11, -10 + sit, 3, 2.5, c.belly);
    px(13, -10 + sit, 1.2, 1.2, c.nose);
    if (pet.blink <= 0) px(8.5, -13 + sit, 1.5, 1.5, c.nose);
    else px(8.5, -12 + sit, 1.5, 0.7, c.nose);
    px(5, -8 + sit, 7, 1.2, c.collar);
    px(8, -7 + sit, 1.4, 1.4, '#f0c96a');
  }

  function drawSpeech(x, y, text) {
    if (!text) return;
    g.save();
    g.font = '600 10px "Courier New", monospace';
    const w = Math.ceil(g.measureText(text).width) + 12;
    const bx = Math.round(x - w / 2), by = Math.round(y - 22);
    g.globalAlpha = Math.min(1, pet.say * 2);
    g.fillStyle = 'rgba(255,250,240,.96)';
    g.fillRect(bx, by, w, 15);
    g.beginPath(); g.moveTo(x - 3, by + 15); g.lineTo(x + 3, by + 15); g.lineTo(x, by + 20); g.fill();
    g.fillStyle = '#2b1b12';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    g.fillText(text, x, by + 8);
    g.restore();
  }

  function paint() {
    if (!g) return;
    g.clearRect(0, 0, W, H);
    if (!enabled() || !pet.ready) return;

    const k = kind();
    const c = COL[k];
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const s = coarse ? 1.75 : 2.2;
    const night = document.documentElement.dataset.theme === 'night';
    const hop = Math.sin(pet.hop * Math.PI) * 12;
    const sit = pet.sit || 0;
    const moving = pet.moving;
    const wag = tailWag(moving);

    g.save();
    const spd = pet.speed || 0;
    gaitAmp = 1.4 + Math.min(2.6, spd / 260);
    // bounce on every footfall (bigger when running), gentle breathing when still, lean into the run
    const bob = moving ? Math.abs(Math.sin(pet.phase * 1.7)) * (0.7 + Math.min(1.8, spd / 380)) * s * 0.55 : Math.sin(t * 2.1) * 0.35;
    g.translate(pet.x, pet.y - hop - bob);

    if (night) {
      const glow = g.createRadialGradient(0, -12, 4, 0, -12, 46);
      glow.addColorStop(0, 'rgba(240,201,106,.20)');
      glow.addColorStop(1, 'rgba(240,201,106,0)');
      g.fillStyle = glow;
      g.beginPath(); g.arc(0, -12, 46, 0, Math.PI * 2); g.fill();
    }

    drawShadow(0, 0, 13 * s * 0.5);
    g.scale((pet.face === undefined ? 1 : pet.face) * s, s);
    if (moving) g.rotate(Math.min(0.16, spd / 5200) + Math.sin(pet.phase * 1.7) * 0.025);
    if (sit > 0.05 && !moving) { g.translate(-6, -4); g.rotate(-0.42 * sit); g.translate(6, 4); }
    if (k === 'smilodon') drawSmilodon(c, moving, sit, wag);
    else if (k === 'cat') drawCat(c, moving, sit, wag);
    else drawDog(c, moving, sit, wag);

    if (carrying) {
      g.save(); g.rotate(-0.12);
      px(9, -9.5, 11, 1.6, '#8a5a2b'); px(9, -9.5, 11, 0.6, '#b07a3f'); px(17, -11, 1.2, 2, '#8a5a2b');
      g.restore();
    }
    // collar bead glints at night
    if (night) {
      g.globalAlpha = 0.7 + Math.sin(t * 4) * 0.25;
      g.fillStyle = '#ffe9a8';
      g.fillRect(8.2, -7.4 + sit, 1.2, 1.2);
      g.globalAlpha = 1;
    }
    g.restore();

    // flying / resting stick
    if (stick) {
      const bounce = stick.landed ? Math.abs(Math.sin((stick.lt || 0) * 9)) * 14 * Math.exp(-(stick.lt || 0) * 3.2) : 0;
      if (stick.landed) { g.globalAlpha = 0.2; g.fillStyle = '#0a0604'; g.fillRect(stick.x - 8, stick.y + 3, 16, 2); g.globalAlpha = 1; }
      g.save(); g.translate(stick.x, stick.y - bounce); g.rotate(stick.landed ? 0.5 : stick.rot);
      g.fillStyle = '#8a5a2b'; g.fillRect(-9, -1.5, 18, 3);
      g.fillStyle = '#b07a3f'; g.fillRect(-9, -1.5, 18, 1);
      g.fillStyle = '#8a5a2b'; g.fillRect(2, -5, 2, 4);
      g.restore();
    }
    sparks.forEach(q => { g.globalAlpha = Math.max(0, q.a); g.fillStyle = '#f0c96a'; g.fillRect(q.x, q.y, 2, 2); });
    g.globalAlpha = 1;
    // freshly dug treasure
    gems.forEach(q => {
      g.globalAlpha = Math.max(0, Math.min(1, q.a * 1.5));
      g.fillStyle = q.c; g.beginPath();
      g.moveTo(q.x, q.y - 8); g.lineTo(q.x + 6, q.y); g.lineTo(q.x, q.y + 8); g.lineTo(q.x - 6, q.y); g.fill();
      g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(q.x - 1, q.y - 5, 2, 4);
      const tw = 2 + Math.sin(q.t * 16) * 2; g.fillStyle = '#fff'; g.fillRect(q.x + 8, q.y - 8, tw, tw);
    });
    g.globalAlpha = 1;
    // dust
    dust.forEach(p => {
      g.globalAlpha = Math.max(0, p.a);
      g.fillStyle = '#d8c3a0';
      g.beginPath(); g.arc(p.x, p.y, p.r, 0, Math.PI * 2); g.fill();
    });
    g.globalAlpha = 1;

    // hearts
    hearts.forEach(p => {
      g.globalAlpha = Math.max(0, p.a);
      g.fillStyle = '#e06a5a';
      const x = p.x, y = p.y;
      g.fillRect(x - 3, y - 2, 2, 2); g.fillRect(x + 1, y - 2, 2, 2);
      g.fillRect(x - 4, y, 8, 2); g.fillRect(x - 3, y + 2, 6, 2); g.fillRect(x - 1, y + 4, 2, 2);
    });
    g.globalAlpha = 1;

    drawSpeech(pet.x, pet.y - 26 - hop, pet.sayText);
  }

  function loop(now) {
    if (!active) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now; t += dt;
    tick(dt);
    paint();
    raf = requestAnimationFrame(loop);
  }

  function refresh() {
    makeCanvas();
    if (!enabled()) {
      if (g) g.clearRect(0, 0, W, H);
      if (cv) cv.style.display = 'none';
      return;
    }
    if (cv) cv.style.display = 'block';
    if (!active) {
      active = true;
      last = performance.now();
      raf = requestAnimationFrame(loop);
    }
  }

  function init() {
    if (initialized) { refresh(); return; }
    initialized = true;
    makeCanvas();
    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    const cancelPress = () => { clearTimeout(pressTimer); pressPos = null; };
    document.addEventListener('pointerup', cancelPress, { passive: true });
    document.addEventListener('pointercancel', cancelPress, { passive: true });
    document.addEventListener('dblclick', e => { if (!ignoreTarget(e.target)) throwStick(e.clientX, e.clientY, e.shiftKey); });
    document.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const el = document.activeElement;
      if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return;
      if (!pointer.seen) return;
      const k = e.key.toLowerCase();
      if (k === 't') throwStick(pointer.x, pointer.y, true);
      else if (k === 'f' && e.shiftKey) throwStick(pointer.x, pointer.y, true);
      else if (k === 'f') throwStick(Math.min(W - 20, Math.max(20, pointer.x + 150 * (Math.random() < 0.5 ? -1 : 1))), Math.max(40, pointer.y - 60 + Math.random() * 120));
      else if (k === 'g') startDig(pointer.x, pointer.y + 14);
    });
    // touch devices get a button for the long throw
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
      const b = document.createElement('button');
      b.id = 'petFarBtn'; b.type = 'button'; b.setAttribute('aria-label', 'Throw the stick far away');
      b.textContent = '🦴';
      b.addEventListener('click', () => throwStick(pointer.seen ? pointer.x : W / 2, pointer.seen ? pointer.y : H / 2, true));
      document.body.appendChild(b);
    }
    hintOnce();
    document.addEventListener('touchstart', e => { if (e.touches[0]) onMove({ clientX: e.touches[0].clientX, clientY: e.touches[0].clientY, pointerType: 'touch' }); }, { passive: true });
    if (IVC.Settings && IVC.Settings.onChange) IVC.Settings.onChange(() => refresh());
    refresh();
  }

  IVC.Pet = { init, refresh, get element() { return cv; } };
})(window.IVC);
