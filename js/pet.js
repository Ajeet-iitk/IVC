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
    ready: false, kind: 'dog', lie: 0, cursorIdle: 0
  };
  let pointer = { x: 0, y: 0, seen: false };
  let dust = [], hearts = [], gems = [];
  let gaitAmp = 2;
  let holes = [], soil = [];
  let sleeping = false, houseEl = null, nextSnore = 3;
  let lastSX = 0, lastSY = 0, scrollSlow = 0;
  let act = null, actCool = 4, wander = null;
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

  function startAct(force) {
    const W_ = [['scratch', 3], ['yawn', 2], ['sniff', 3], ['shake', 2], ['hop', 2], ['look', 3], ['lie', pet.cursorIdle > 6 && pet.idle > 6 ? 3 : 0], ['bark', 1], ['dig', pet.cursorIdle > 3.5 ? 6 : 0]];
    let type = force;
    if (!type) {
      const tot = W_.reduce((a, q) => a + q[1], 0);
      let r = Math.random() * tot;
      for (const q of W_) { r -= q[1]; if (r <= 0) { type = q[0]; break; } }
    }
    if (type === 'dig') {                       // bored: trot a few steps away and dig a proper hole
      const side = Math.random() < 0.5 ? -1 : 1;
      const dx = Math.min(W - 40, Math.max(40, pet.x + side * (60 + Math.random() * 50))), dy = Math.min(H - 30, Math.max(60, pet.y + (Math.random() - 0.3) * 22));
      say('Digging!', 1.1);
      startDig(dx, dy);
      return;
    }
    const dur = { scratch: 1.8, yawn: 1.6, sniff: 2.2, shake: 1, hop: 1.6, look: 1.4, lie: 9 + Math.random() * 8, bark: 0.8 }[type] || 1.5;
    act = { type: type, t: 0, dur: dur, nextHop: 0.05 };
    if (type === 'yawn') play('whine');
    if (type === 'shake') { for (let i = 0; i < 6; i++) dust.push({ x: pet.x + (Math.random() - 0.5) * 14, y: pet.y - 12, a: 0.6, vx: (Math.random() - 0.5) * 60, vy: -10 - Math.random() * 14, r: 1 }); }
    if (type === 'bark') { say(speech(kind()), 1); play(isDog(kind()) ? 'yap' : 'purr'); pet.hop = 0.8; }
    if (type === 'lie') say('Zzz…', 1.2);
  }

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
    task = { type: 'fetch', stage: 'fly', age: 0, far: !!far }; act = null; wander = null;
    say(far ? 'Whoa, far!' : 'Stick?!', 0.9); play(far ? 'happy' : 'yip');
  }
  function startDig(x, y) {
    if (!enabled() || task || document.body.classList.contains('in-city')) return;
    task = { type: 'dig', stage: 'go', x: x, y: y, age: 0, dug: 0 }; act = null; wander = null;
    say('Digging!', 1);
  }
  function houseDoor() {
    const r = houseEl ? houseEl.getBoundingClientRect() : null;
    return r ? { x: r.left + r.width * 0.5, y: r.bottom - 6 } : { x: 40, y: H - 30 };
  }
  function taskTarget() {
    if (task.type === 'home') return houseDoor();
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
    if (task && task.hole) { task.hole.done = true; task.hole.t = 0; task.hole.prog = 1; }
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
    const touch = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    setTimeout(() => toast(touch ? 'Tip: tap your pup to hear it · tap 🦴 to throw a stick · press and hold to make it dig' : 'Tip: double-click to throw a stick (F), Shift+double-click or T to throw it far · press and hold to make your pup dig for treasure (G)'), 5000);
  }

  const COL = {
    dog: { body: '#c98a52', light: '#e3b27b', dark: '#9a6335', belly: '#efd3a8', nose: '#2a1a10', collar: '#b5432c', ear: 'floppy' },
    beagle: { body: '#c18a52', light: '#d8a875', dark: '#6a3f22', belly: '#f4ecdc', nose: '#1f140c', collar: '#2f6f6a', ear: 'floppy', saddle: '#4a2f1c', snout: '#f4ecdc' },
    husky: { body: '#8e98a3', light: '#b9c2cb', dark: '#5d6670', belly: '#f1f3f5', nose: '#1d1d22', collar: '#c0392b', ear: 'prick', cap: '#5d6670', snout: '#f1f3f5', eye: '#5ab6e8', curl: true },
    dalmatian: { body: '#f3eee4', light: '#fffaf0', dark: '#cfc7b6', belly: '#ffffff', nose: '#1d1a18', collar: '#c0392b', ear: 'floppy', earc: '#2a2522', spots: '#2a2522' },
    pug: { body: '#d9b98a', light: '#ecd2a8', dark: '#a98a5c', belly: '#efdcb8', nose: '#1f1510', collar: '#8a3b5a', ear: 'fold', earc: '#3a2a20', snout: '#3a2a20', curl: true, short: true },
    pariah: { body: '#c08a58', light: '#dba978', dark: '#7a4f2c', belly: '#ecd0a2', nose: '#2a1a10', collar: '#d99a1e', ear: 'prick', curl: true },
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
    return COL[k] ? k : 'dog';
  }

  function enabled() {
    return !!IVC.Settings.get('companion');
  }

  function isDog(k) { return k !== 'cat' && k !== 'smilodon'; }
  function speech(k) {
    if (k === 'smilodon') return 'Mrrow!';
    if (k === 'cat') return 'Meow.';
    return 'Woof!';
  }

  function onMove(e) {
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.seen = true;
    pet.idle = 0; pet.cursorIdle = 0; wander = null; if (act && act.type === 'lie') { say('*yawn*', 1); } act = null;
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
    // is the pointer on the pup itself? (generous box so small touches still count)
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const sc = coarse ? 1.2 : 1.5, padX = coarse ? 10 : 5;
    const onPup = pet.ready && Math.abs(e.clientX - pet.x) < 14 * sc + padX && e.clientY > pet.y - 24 * sc - padX && e.clientY < pet.y + 8 + padX;
    onMove(e);
    clearTimeout(pressTimer);
    if (onPup) {
      if (IVC.Audio) IVC.Audio.unlock();
      pressPos = null;
      act = null; wander = null; resting = true;
      pet.hop = 1; pet.say = 1.6;
      pet.sayText = isDog(kind()) ? '*whimper*' : speech(kind());
      play(isDog(kind()) ? 'whine' : kind() === 'cat' ? 'purr' : 'roar');      // dogs answer with the recorded whimper
      for (let i = 0; i < 5; i++) {
        hearts.push({ x: pet.x + (Math.random() - 0.5) * 26, y: pet.y - 30, a: 1, vy: -16 - Math.random() * 10, vx: (Math.random() - 0.5) * 12 });
      }
      return;
    }
    if (!ignoreTarget(e.target) && !task) {
      pressPos = { x: e.clientX, y: e.clientY };
      pressTimer = setTimeout(() => { if (pressPos) { startDig(pressPos.x, pressPos.y); pressPos = null; } }, 650);
    }
  }

  function onScroll() {
    const sx = window.scrollX || 0, sy = window.scrollY || 0, dx = sx - lastSX, dy = sy - lastSY;
    lastSX = sx; lastSY = sy;
    if (!enabled() || sleeping || (!dx && !dy) || document.body.classList.contains('in-city')) return;
    const mv = o => { if (o) { if (o.x !== undefined) o.x -= dx; if (o.y !== undefined) o.y -= dy; } };
    mv(pet);
    pet.x = Math.max(-40, Math.min(W + 40, pet.x)); pet.y = Math.max(-60, Math.min(H + 60, pet.y));
    holes.forEach(mv); soil.forEach(mv); gems.forEach(mv); dust.forEach(mv); hearts.forEach(mv); sparks.forEach(mv);
    if (stick) { stick.x -= dx; stick.y -= dy; stick.fx -= dx; stick.fy -= dy; stick.tx -= dx; stick.ty -= dy; }
    if (task && (task.type === 'dig')) { task.x -= dx; task.y -= dy; if (task.hole) { task.hole.x -= dx; task.hole.y -= dy; } }
    if (wander) { wander.x -= dx; wander.y -= dy; }
    scrollSlow = 3.2;                                   // after a scroll he walks, he does not run
  }

  function tick(dt) {
    if (!enabled()) return;
    if (scrollSlow > 0) scrollSlow -= dt;
    if (sleeping) {                                   // curled up inside the house: only the particles keep moving
      nextSnore -= dt;
      if (nextSnore <= 0) { nextSnore = 4 + Math.random() * 3; play('snore'); }
      hearts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.a -= dt * 0.9; });
      hearts = hearts.filter(p => p.a > 0);
      holes.forEach(h => { if (h.done) h.t += dt; });
      holes = holes.filter(h => !h.done || h.t < 9);
      return;
    }
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const scale = coarse ? 1.2 : 1.5;
    let targetX = pet.tx, targetY = pet.ty;
    const sprint = !!(task && task.type === 'fetch' && (task.stage === 'run' || task.stage === 'return'));
    if (task) { const o = taskTarget(); targetX = o.x; targetY = o.y; }
    else if (wander) {
      targetX = wander.x; targetY = wander.y; resting = false;
      if (Math.hypot(wander.x - pet.x, wander.y - pet.y) < 16) { wander = null; resting = true; pet.chasing = false; startAct('sniff'); }
    } else {
      // sit while you are close; get up and follow once you walk away
      const d0 = Math.hypot(targetX - pet.x, targetY - pet.y), sp0 = Math.hypot(pet.vx, pet.vy);
      if (resting && d0 > 95) { resting = false; say(isDog(kind()) ? 'Wait for me!' : '', 1); pet.hop = 0.7; play('yip'); }
      else if (!resting && d0 < 40 && sp0 < 40) resting = true;
      if (resting) { targetX = pet.x; targetY = pet.y; }
    }
    const dx = targetX - pet.x, dy = targetY - pet.y;
    const dist = Math.hypot(dx, dy);

    if (dist > 1800) {
      pet.x = targetX - 40; pet.y = targetY;
      pet.vx = 0; pet.vy = 0;
    }

    // ── natural chase: walk → trot → run, with reaction time, momentum and a soft arrival ──
    const k0 = scale / 2.2;
    if (!pet.chasing && dist > ((task || wander) ? 18 : 44)) { pet.chasing = true; pet.react = sprint ? 0.03 : 0.16 + Math.random() * 0.1; }
    if (pet.chasing && dist < 14) pet.chasing = false;
    pet.react = Math.max(0, (pet.react || 0) - dt);
    // one steady pace, however far away the cursor is (a pup trots; it does not turbo-charge to catch up)
    const gait = (wander && !task) ? 105 : sprint ? 640 : scrollSlow > 0 ? 150 : 380;
    let want = (pet.chasing && !pet.react) ? Math.min(gait * k0, Math.max(0, dist - 12) * 3.6) : 0;
    const ux = dist > 0.001 ? dx / dist : 0, uy = dist > 0.001 ? dy / dist : 0;
    const dvx = ux * want - pet.vx, dvy = uy * want - pet.vy;
    const dvl = Math.hypot(dvx, dvy);
    const curSp = Math.hypot(pet.vx, pet.vy);
    // paws grip better when slowing than when starting
    const accel = (want > curSp ? (sprint ? 1500 : 760) : 1500) * k0;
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
    } else if (task && task.type === 'home') {
      if (dist < 22) {                                // in through the door, and to sleep
        task = null; sleeping = true; nextSnore = 2.5; resting = true; act = null; wander = null;
        if (houseEl) { houseEl.classList.add('occupied'); houseEl.setAttribute('aria-pressed', 'true'); houseEl.title = 'Wake the puppy'; }
        play('purr');
      }
    } else if (task && task.type === 'dig') {
      if (task.stage === 'go' && dist < 16) { task.stage = 'dig'; task.dug = 0; }
      if (task.stage === 'dig') {
        task.dug += dt;
        pet.moving = false; pet.vx *= 0.5; pet.vy *= 0.5;
        pet.phase += dt * 14;
        if (!task.hole) { task.hole = { x: pet.x + (pet.dir === 'right' ? 13 : -13), y: pet.y, prog: 0, done: false, t: 0, side: pet.dir === 'right' ? 1 : -1 }; holes.push(task.hole); }
        task.hole.prog = Math.min(1, task.dug / 1.6);
        const fl = pet.dir === 'right' ? -1 : 1;                 // soil is flung backwards between the hind legs
        if (Math.random() < dt * 46) {
          const cols = ['#5a3c22', '#7a5532', '#9a7348', '#b48a58'];
          soil.push({ x: task.hole.x, y: pet.y - 3, vx: fl * (50 + Math.random() * 90), vy: -110 - Math.random() * 90, s: 2 + Math.random() * 2.4, c: cols[Math.floor(Math.random() * 4)], a: 1 });
        }
        if (Math.random() < dt * 5) play(Math.random() < 0.35 ? 'sniff' : 'dig');
        if (task && task.dug > 1.8) finishDig();
      }
    }
    // ── dog-NPC life: scratch, yawn, sniff, shake, hop, look around, nap, wander ──
    pet.cursorIdle += dt;
    pet.lie += (((act && act.type === 'lie') ? 1 : 0) - pet.lie) * Math.min(1, dt * 4);
    if (!task && resting && !wander) {
      if (act) {
        act.t += dt;
        if (act.type === 'hop' && act.t >= act.nextHop) { pet.hop = 1; act.nextHop += 0.5; if (Math.random() < 0.7) play('yip'); }
        if (act.type === 'look' && !act.turned && act.t > act.dur * 0.5) { act.turned = true; pet.dir = pet.dir === 'left' ? 'right' : 'left'; }
        if (act.type === 'sniff') { pet.x += (pet.dir === 'left' ? -1 : 1) * 9 * dt; if (Math.random() < dt * 3) play('sniff'); }
        if (act.type === 'scratch' && Math.random() < dt * 9) play('tap');
        if (act.t >= act.dur) { act = null; actCool = 2.5 + Math.random() * 4.5; }
      } else {
        actCool -= dt;
        if (actCool <= 0 && pet.idle > 1.2) startAct();
        else if (pet.cursorIdle > 5 && pet.idle > 2.5 && Math.random() < dt * 0.1) {
          // wander a short way off, never far from you
          for (let i = 0; i < 8; i++) {
            const ang = Math.random() * Math.PI * 2, r = 55 + Math.random() * 30;
            const wx = Math.min(W - 24, Math.max(24, pet.x + Math.cos(ang) * r)), wy = Math.min(H - 24, Math.max(40, pet.y + Math.sin(ang) * r * 0.6));
            if (Math.hypot(wx - pet.tx, wy - pet.ty) < 90 && Math.hypot(wx - pet.x, wy - pet.y) > 46) { wander = { x: wx, y: wy }; break; }
          }
        }
      }
    } else if (act && (task || !resting)) act = null;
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
    soil.forEach(q => { q.x += q.vx * dt; q.y += q.vy * dt; q.vy += 520 * dt; q.a -= dt * 0.35; });
    soil = soil.filter(q => q.a > 0 && q.y < H + 20);
    holes.forEach(h => { if (h.done) h.t += dt; });
    holes = holes.filter(h => !h.done || h.t < 9);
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
    const earc = c.earc || c.dark;
    // tail
    g.strokeStyle = c.dark; g.lineWidth = 2.2; g.lineCap = 'round';
    g.beginPath(); g.moveTo(-8, -9 + sit * 2);
    if (c.curl) { g.quadraticCurveTo(-13, -14 + wag * 0.4, -9, -18 + wag * 0.3); g.lineTo(-7.5, -16.5); }
    else g.quadraticCurveTo(-14, -13 + wag, -12 - wag * 0.4, -17 + wag * 0.5);
    g.stroke();
    // body
    px(-8, -10 + sit * 2, 15, 7, c.body);
    px(-8, -10 + sit * 2, 15, 2, c.light);
    px(-6, -5 + sit * 2, 11, 2, c.belly);
    if (c.saddle) px(-6, -10 + sit * 2, 9, 3, c.saddle);
    if (c.spots) {
      [[-6, -9], [-2, -8], [2, -9.5], [5, -7.5], [-4, -6]].forEach(q => px(q[0], q[1] + sit * 2, 1.8, 1.8, c.spots));
    }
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
    if (c.cap) px(4, -16 + sit, 9, 3, c.cap);
    if (c.spots) { px(6, -15 + sit, 1.8, 1.8, c.spots); }
    // ears
    if (c.ear === 'prick') { px(4.5, -19.5 + sit, 2.6, 4, earc); px(10, -19.5 + sit, 2.6, 4, earc); }
    else if (c.ear === 'fold') { px(3.5, -17 + sit, 3, 3, earc); px(11, -17 + sit, 2.4, 3, earc); }
    else { px(3, -16 + sit, 3, 6, earc); px(10, -15 + sit, 2, 5, earc); }
    // muzzle + nose
    if (c.short) { px(10.5, -10.5 + sit, 3, 2.8, c.snout || c.belly); px(12.8, -10.2 + sit, 1.5, 1.5, c.nose); }
    else { px(10, -10 + sit, 4, 3, c.snout || c.belly); px(13, -10 + sit, 1.5, 1.5, c.nose); }
    // eye
    const eye = c.eye || c.nose;
    if (pet.blink <= 0) px(9, -14 + sit, 1.6, 1.6, eye);
    else px(9, -13 + sit, 1.6, 0.8, eye);
    // collar with a carnelian bead
    px(5, -8 + sit, 8, 1.4, c.collar);
    px(8, -7 + sit, 1.6, 1.6, '#f0c96a');
    // tongue while running or panting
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

  /* Shared sprite renderer: also used by the in-city companion (js/world.js). */
  function drawSprite(ctx, x, y, s, k, o) {
    const sg = g, sb = pet.blink, sp = pet.phase, st = t, sa = gaitAmp, ss = pet.speed;
    g = ctx; pet.blink = o.blink || 0; pet.phase = o.phase || 0; t = o.t || 0; pet.speed = o.speed || 0;
    const c = COL[k] || COL.dog;
    const spd = o.speed || 0, moving = !!o.moving;
    gaitAmp = 1.4 + Math.min(2.6, spd / 260);
    const lie = o.lie || 0, sit = (o.sit || 0) * (1 - lie);
    const ac = o.act || null, at = ac ? ac.type : '';
    const hop = Math.sin((o.hop || 0) * Math.PI) * 7 * (s / 1.5);
    const bob = moving ? Math.abs(Math.sin(pet.phase * 1.7)) * (0.7 + Math.min(1.8, spd / 380)) * s * 0.55 : Math.sin(t * 2.1) * 0.35 * (s / 1.5);
    const wag = tailWag(moving);
    g.save();
    g.translate(x, y - hop - bob);
    drawShadow(0, 0, 13 * s * 0.5);
    g.scale((o.face === undefined ? 1 : o.face) * s, s);
    if (moving) g.rotate(Math.min(0.16, spd / 5200) + Math.sin(pet.phase * 1.7) * 0.025);
    if (sit > 0.05 && !moving) { g.translate(-6, -4); g.rotate(-0.42 * sit); g.translate(6, 4); }
    if (lie > 0.02) g.scale(1, 1 - 0.3 * lie);
    if (at === 'sniff') { g.translate(-6, -4); g.rotate(0.3 + Math.sin(t * 14) * 0.04); g.translate(6, 4); }
    if (at === 'shake') g.rotate(Math.sin(t * 46) * 0.17 * (1 - ac.t / ac.dur));
    if (at === 'yawn') { g.translate(-6, -4); g.rotate(-0.12 * Math.sin(Math.min(1, ac.t / 0.4) * Math.PI / 2)); g.translate(6, 4); }
    if (k === 'smilodon') drawSmilodon(c, moving, sit, wag);
    else if (k === 'cat') drawCat(c, moving, sit, wag);
    else drawDog(c, moving, sit, wag);
    if (at === 'yawn' && Math.sin(Math.min(1, ac.t / 0.5) * Math.PI) > 0.3) px(11.5, -8.5 + sit, 3.2, 2.4, '#b8453a');
    if (at === 'scratch') {
      const sw = Math.sin(t * 34);
      px(1.5 + sw * 1.2, -7 + sit * 2, 2, 1.6, c.dark);
      px(-0.5 + sw * 1.2, -5.5 + sit * 2, 2, 1.6, c.dark);
    }
    if (o.night) {
      g.globalAlpha = 0.7 + Math.sin(t * 4) * 0.25; g.fillStyle = '#ffe9a8';
      g.fillRect(8.2, -7.4 + sit, 1.2, 1.2); g.globalAlpha = 1;
    }
    g.restore();
    if (lie > 0.6) {
      g.font = '700 ' + Math.round(5 + s * 3) + 'px "Courier New", monospace';
      g.fillStyle = 'rgba(255,255,255,.85)';
      for (let i = 0; i < 3; i++) {
        const ph = (t * 0.6 + i / 3) % 1;
        g.globalAlpha = (1 - ph) * lie;
        g.fillText('z', x + 8 * s + ph * 8, y - 14 * s - ph * 12);
      }
      g.globalAlpha = 1;
    }
    g = sg; pet.blink = sb; pet.phase = sp; t = st; gaitAmp = sa; pet.speed = ss;
  }

  function paint() {
    if (!g) return;
    g.clearRect(0, 0, W, H);
    if (!enabled() || !pet.ready) return;

    const k = kind();
    const c = COL[k];
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    const s = coarse ? 1.2 : 1.5;
    const night = document.documentElement.dataset.theme === 'night';
    const hop = Math.sin(pet.hop * Math.PI) * 7;
    const lie = pet.lie || 0;
    const digging = !!(task && task.type === 'dig' && task.stage === 'dig');
    const sit = digging ? 0 : (pet.sit || 0) * (1 - lie);
    const at = act ? act.type : '';
    const moving = pet.moving;
    const wag = tailWag(moving);

    // holes and soil mounds sit on the ground, beneath the pup
    holes.forEach(h => {
      const fade = h.done ? Math.max(0, Math.min(1, (9 - h.t) / 2.5)) : 1, pr = h.prog;
      g.globalAlpha = fade;
      const mx = h.x - h.side * (12 + 14 * pr), mr = 5 + 15 * pr;
      g.fillStyle = 'rgba(30,16,8,.30)'; g.beginPath(); g.ellipse(mx + 2, h.y + 3, mr + 3, 4 + pr * 2, 0, 0, 7); g.fill();       // mound shadow
      g.fillStyle = '#5a3c22'; g.beginPath(); g.ellipse(mx, h.y + 1, mr, 3 + 7 * pr, 0, Math.PI, 0); g.fill();                   // heaped soil
      g.fillStyle = '#7a5532'; g.beginPath(); g.ellipse(mx - 1, h.y - 1, mr * 0.72, 2 + 5 * pr, 0, Math.PI, 0); g.fill();
      g.fillStyle = '#a07a4c'; g.beginPath(); g.ellipse(mx - 3, h.y - 2, mr * 0.34, 1 + 2.4 * pr, 0, Math.PI, 0); g.fill();
      for (let k = 0; k < 6; k++) { g.fillStyle = k % 2 ? '#3f2a16' : '#b48a58'; g.fillRect(mx - mr * 0.7 + (k * 7.3) % (mr * 1.4), h.y - 2 - (k * 3) % (6 + 6 * pr), 1.6, 1.6); }
      const hr = 7 + 11 * pr;
      g.fillStyle = '#8a6a42'; g.beginPath(); g.ellipse(h.x, h.y + 1, hr + 3, 3.6 + 3 * pr, 0, 0, 7); g.fill();                  // lip of the hole
      g.fillStyle = '#c4a070'; g.beginPath(); g.ellipse(h.x, h.y, hr + 2, 3 + 2.6 * pr, 0, Math.PI, 0); g.fill();
      g.fillStyle = '#1e1208'; g.beginPath(); g.ellipse(h.x, h.y + 1.4, hr, 2.8 + 2.6 * pr, 0, 0, 7); g.fill();                  // dark pit
      g.fillStyle = '#3a2614'; g.beginPath(); g.ellipse(h.x, h.y + 0.6, hr * 0.7, 1.6 + 1.6 * pr, 0, 0, 7); g.fill();
      g.globalAlpha = 1;
    });
    if (!sleeping) {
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
    if (lie > 0.02) g.scale(1, 1 - 0.3 * lie);
    if (digging) { g.translate(-6, -4); g.rotate(0.34 + Math.sin(t * 30) * 0.05); g.translate(6, 4); }
    if (at === 'sniff') { g.translate(-6, -4); g.rotate(0.3 + Math.sin(t * 14) * 0.04); g.translate(6, 4); }
    if (at === 'shake') g.rotate(Math.sin(t * 46) * 0.17 * (1 - act.t / act.dur));
    if (at === 'yawn') { g.translate(-6, -4); g.rotate(-0.12 * Math.sin(Math.min(1, act.t / 0.4) * Math.PI / 2)); g.translate(6, 4); }
    if (k === 'smilodon') drawSmilodon(c, moving, sit, wag);
    else if (k === 'cat') drawCat(c, moving, sit, wag);
    else drawDog(c, moving, sit, wag);

    if (at === 'yawn' && Math.sin(Math.min(1, act.t / 0.5) * Math.PI) > 0.3) px(11.5, -8.5 + sit, 3.2, 2.4, '#b8453a');
    if (at === 'scratch') {
      const sw = Math.sin(t * 34);
      px(1.5 + sw * 1.2, -7 + sit * 2, 2, 1.6, c.dark);
      px(-0.5 + sw * 1.2, -5.5 + sit * 2, 2, 1.6, c.dark);
      g.save(); g.rotate(sw * 0.06); px(5, -17 + sit, 0, 0, c.dark); g.restore();
    }
    if (digging) {                                   // front paws scrabbling at the ground
      const sw = Math.sin(t * 34);
      px(8.5 + sw * 1.6, -3.4, 2.6, 2.4, c.dark); px(11 - sw * 1.6, -3.4, 2.6, 2.4, c.dark);
    }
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
    }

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
    // flung soil
    soil.forEach(q => { g.globalAlpha = Math.max(0, Math.min(1, q.a * 1.6)); g.fillStyle = q.c; g.fillRect(Math.round(q.x), Math.round(q.y), q.s, q.s); });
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

    if (lie > 0.6) {
      g.font = '700 ' + Math.round(8 + s * 2) + 'px "Courier New", monospace';
      g.fillStyle = 'rgba(255,255,255,.85)';
      for (let i = 0; i < 3; i++) {
        const ph = (t * 0.6 + i / 3) % 1;
        g.globalAlpha = (1 - ph) * lie;
        g.fillText('z', pet.x + 10 * s * 0.6 + ph * 10, pet.y - 14 * s - ph * 16);
      }
      g.globalAlpha = 1;
    }
    drawSpeech(pet.x, pet.y - 20 * s - 6 - hop, pet.sayText);
  }

  function loop(now) {
    if (!active) return;
    if (loop.calm && now - last < 33) { raf = requestAnimationFrame(loop); return; }        // a resting pup only needs ~30 fps
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now; t += dt;
    if (document.hidden) { raf = requestAnimationFrame(loop); return; }
    tick(dt);
    // a resting pup needs far fewer repaints
    const calm = !task && !pet.moving && !holes.length && !soil.length && !dust.length && !hearts.length && !gems.length && !sparks.length && !pet.say && !(act && act.type !== 'lie');
    loop.calm = calm;
    if (!calm || now - (loop.lastPaint || 0) > 120) { loop.lastPaint = now; paint(); }
    raf = requestAnimationFrame(loop);
  }

  function refresh() {
    makeCanvas();
    if (houseEl) houseEl.style.display = enabled() ? '' : 'none';
    if (!enabled() && sleeping) { sleeping = false; if (houseEl) houseEl.classList.remove('occupied'); }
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

  function buildHouse() {
    if (houseEl) return;
    houseEl = document.createElement('button');
    houseEl.id = 'pupHouse'; houseEl.type = 'button'; houseEl.className = 'pup-house';
    houseEl.setAttribute('aria-pressed', 'false'); houseEl.setAttribute('aria-label', 'Puppy house'); houseEl.title = 'Puppy house: send the pup to sleep';
    houseEl.innerHTML = '<svg viewBox="0 0 72 64" shape-rendering="crispEdges" aria-hidden="true">' +
      '<ellipse cx="36" cy="60" rx="30" ry="3.4" fill="rgba(40,20,8,.28)"/>' +
      '<rect x="8" y="28" width="56" height="30" fill="#c9966b"/><rect x="8" y="28" width="56" height="4" fill="#dcae82"/><rect x="8" y="52" width="56" height="6" fill="#a9784f"/>' +
      '<path d="M2 30 36 6 70 30z" fill="#b5623f"/><path d="M2 30 36 6 70 30h-5L36 11 7 30z" fill="#d9805a"/>' +
      '<rect x="14" y="30" width="8" height="2" fill="#8f4a31"/><rect x="50" y="30" width="8" height="2" fill="#8f4a31"/>' +
      '<path d="M26 58V42a10 10 0 0 1 20 0v16z" fill="#2a1810"/>' +
      '<g class="pup-in"><ellipse cx="36" cy="52" rx="8" ry="5.5" fill="#c98a52"/><circle cx="36" cy="48" r="5" fill="#e3b27b"/><path d="M30 44l-2 7 5-2zM42 44l2 7-5-2z" fill="#9a6335"/><path d="M33 48h2.5M37.5 48H40" stroke="#2a1a10" stroke-width="1.2"/><rect x="35" y="50" width="2" height="1.6" fill="#2a1a10"/></g>' +
      '<rect x="31" y="14" width="10" height="7" rx="1" fill="#f2e4c6"/><circle cx="36" cy="17.5" r="2" fill="#b5623f"/>' +
      '<rect x="28" y="30" width="16" height="2" fill="#6d4a28"/>' +
      '</svg><span class="ph-label">PUP HOUSE</span><span class="zz z1">z</span><span class="zz z2">z</span><span class="zz z3">Z</span>';
    document.body.appendChild(houseEl);
    houseEl.addEventListener('click', e => {
      e.stopPropagation();
      if (!enabled()) return;
      if (IVC.Audio) IVC.Audio.unlock();
      if (sleeping) {                                  // wake up: bounce out of the door
        sleeping = false; houseEl.classList.remove('occupied'); houseEl.setAttribute('aria-pressed', 'false'); houseEl.title = 'Puppy house: send the pup to sleep';
        const d = houseDoor(); pet.x = d.x; pet.y = d.y; pet.vx = pet.vy = 0; pet.hop = 1; resting = false; pet.chasing = false;
        say('Woof!', 1.4); play('yap');
        for (let i = 0; i < 5; i++) hearts.push({ x: pet.x + (Math.random() - 0.5) * 22, y: pet.y - 28, a: 1, vy: -18 - Math.random() * 10, vx: (Math.random() - 0.5) * 14 });
      } else if (!task || task.type !== 'home') {      // off to bed
        act = null; wander = null; stick = null; carrying = false; clearTimeout(pressTimer);
        task = { type: 'home', stage: 'go', age: 0 };
        say('Nap time!', 1.2); play('yip');
      }
    });
  }

  function init() {
    if (initialized) { refresh(); return; }
    initialized = true;
    makeCanvas();
    document.addEventListener('pointermove', onMove, { passive: true });
    lastSX = window.scrollX || 0; lastSY = window.scrollY || 0;
    window.addEventListener('scroll', onScroll, { passive: true });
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
    buildHouse();
    hintOnce();
    document.addEventListener('touchstart', e => { if (e.touches[0]) onMove({ clientX: e.touches[0].clientX, clientY: e.touches[0].clientY, pointerType: 'touch' }); }, { passive: true });
    if (IVC.Settings && IVC.Settings.onChange) IVC.Settings.onChange(() => refresh());
    refresh();
  }

  IVC.PetArt = { draw: drawSprite, COL: COL };
  IVC.Pet = { dbg: () => ({ sleeping: sleeping, x: Math.round(pet.x), y: Math.round(pet.y), task: task ? task.type + ':' + task.stage : null, holes: holes.length, soil: soil.length, en: enabled(), act: act ? act.type : null }), init, refresh, get element() { return cv; } };
})(window.IVC);
