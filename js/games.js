/* ═══════════════════════════════════════════════════════════════
   GAMES — Seal Match · Drain Logic · Weight of Trade · Lothal Sail · ASI Dig
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  const PX = IVC.PX;
  const { P, px, line, disc, poly, canvas, rng, shade } = PX;

  const CW = 720, CH = 480;
  let current = null, raf = null, last = 0, activeId = null;

  /* ───────── helpers ───────── */
  function rr(g, x, y, w, h, r) {
    g.beginPath();
    g.moveTo(x + r, y);
    g.arcTo(x + w, y, x + w, y + h, r);
    g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r);
    g.arcTo(x, y, x + w, y, r);
    g.closePath();
  }
  function text(g, str, x, y, size, col, align, weight) {
    g.font = `${weight || ''} ${size}px "Outfit", system-ui, sans-serif`;
    g.fillStyle = col || '#f2e4c6';
    g.textAlign = align || 'left';
    g.fillText(str, x, y);
    g.textAlign = 'start';
  }
  function fmtTime(ms) {
    const s = Math.floor(ms / 1000);
    return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
  }
  function bestOf(id) { return IVC.Progress.best(id); }
  function saveBest(id, value, lower) {
    const better = IVC.Progress.setBest(id, { value, lowerIsBetter: !!lower });
    if (better) IVC.UI.toast('New best · ' + value, 'score');
    return better;
  }

  /* ═════════════ 1. SEAL MATCH ═════════════ */
  function SealMatch() {
    const kinds = ['unicorn', 'bull', 'elephant', 'tiger', 'rhino', 'pashupati'];
    const art = {};
    kinds.forEach(k => { art[k] = PX.seal(k, 140); });
    let cards = [], moves = 0, up = [], lock = false, done = false, t = 0;
    function reset() {
      cards = [];
      kinds.forEach(k => { cards.push({ k, s: 'down' }); cards.push({ k, s: 'down' }); });
      for (let i = cards.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cards[i], cards[j]] = [cards[j], cards[i]]; }
      moves = 0; up = []; lock = false; done = false; t = 0;
      IVC.Games.setScore('MOVES 0');
    }
    reset();
    const G = { cols: 4, rows: 3, cw: 150, ch: 130, gap: 14 };
    G.x0 = (CW - (G.cols * G.cw + (G.cols - 1) * G.gap)) / 2;
    G.y0 = (CH - (G.rows * G.ch + (G.rows - 1) * G.gap)) / 2;
    function cell(i) {
      const c = i % G.cols, r = Math.floor(i / G.cols);
      return { x: G.x0 + c * (G.cw + G.gap), y: G.y0 + r * (G.ch + G.gap) };
    }
    function tap(x, y) {
      if (lock || done) return;
      for (let i = 0; i < cards.length; i++) {
        const p = cell(i);
        if (x > p.x && x < p.x + G.cw && y > p.y && y < p.y + G.ch) {
          if (cards[i].s !== 'down') return;
          cards[i].s = 'up'; up.push(i); IVC.Audio.play('tap');
          if (up.length === 2) {
            moves++;
            IVC.Games.setScore('MOVES ' + moves);
            const a = cards[up[0]], b = cards[up[1]];
            if (a.k === b.k) {
              a.s = b.s = 'matched'; up = [];
              IVC.Audio.play('seal');
              if (cards.every(c => c.s === 'matched')) {
                done = true;
                setTimeout(() => {
                  IVC.Audio.play('success');
                  saveBest('seal', moves, true);
                  IVC.Games.setScore('SOLVED · ' + moves + ' MOVES');
                }, 300);
              }
            } else {
              lock = true;
              setTimeout(() => {
                a.s = b.s = 'down'; up = []; lock = false;
                IVC.Audio.play('error');
              }, 680);
            }
          }
        }
      }
    }
    return {
      tick(dt) { t += dt; },
      paint(g) {
        g.fillStyle = '#101828'; g.fillRect(0, 0, CW, CH);
        for (let i = 0; i < cards.length; i++) {
          const p = cell(i), c = cards[i];
          const lift = c.s === 'up' ? -3 : 0;
          px(g, p.x + 4, p.y + 6, G.cw, G.ch, 'rgba(0,0,0,.35)');
          if (c.s === 'down') {
            g.fillStyle = '#8f5a3c';
            rr(g, p.x, p.y + lift, G.cw, G.ch, 8); g.fill();
            g.strokeStyle = '#5d3722'; g.lineWidth = 3; g.stroke();
            // seal rosette
            g.save();
            g.translate(p.x + G.cw / 2, p.y + G.ch / 2 + lift);
            g.strokeStyle = '#e8cfa2'; g.lineWidth = 2;
            for (let a = 0; a < 8; a++) {
              g.beginPath();
              g.arc(Math.cos(a * Math.PI / 4) * 13, Math.sin(a * Math.PI / 4) * 13, 6, 0, Math.PI * 2);
              g.stroke();
            }
            g.beginPath(); g.arc(0, 0, 6, 0, Math.PI * 2); g.stroke();
            g.restore();
          } else {
            const ok = c.s === 'matched';
            g.fillStyle = ok ? '#2c4a44' : '#e9dcc0';
            rr(g, p.x, p.y + lift, G.cw, G.ch, 8); g.fill();
            g.strokeStyle = ok ? '#58c9b5' : '#a99a7c'; g.lineWidth = 3; g.stroke();
            const im = art[c.k];
            g.drawImage(im, p.x + (G.cw - 108) / 2, p.y + 8 + lift, 108, 108);
          }
        }
        if (done) {
          g.fillStyle = 'rgba(10,16,24,.78)';
          rr(g, 190, 180, 340, 120, 14); g.fill();
          text(g, 'SOLVED', CW / 2, 225, 30, '#f0c96a', 'center', '800');
          text(g, moves + ' moves · ' + IVC.i18n.t('restart'), CW / 2, 260, 14, '#c9b68e', 'center');
        }
      },
      tap
    };
  }

  /* ═════════════ 2. DRAIN LOGIC ═════════════ */
  function DrainLogic() {
    const N = 1, E = 2, S = 4, W = 8;
    const size = 5, cell = 78, gap = 4;
    const x0 = (CW - (size * cell + (size - 1) * gap)) / 2;
    const y0 = (CH - (size * cell + (size - 1) * gap)) / 2 - 4;
    let grid = [], level = 1, moves = 0, connected = new Set(), solved = false, t = 0, flash = 0;
    const DIRS = [
      { bit: N, dx: 0, dy: -1, opp: S }, { bit: E, dx: 1, dy: 0, opp: W },
      { bit: S, dx: 0, dy: 1, opp: N }, { bit: W, dx: -1, dy: 0, opp: E }
    ];
    function rotate(m) { return ((m << 1) | (m >> 3)) & 15; }
    function gen() {
      const path = [[0, 0]];
      let x = 0, y = 0;
      while (x < size - 1 || y < size - 1) {
        if (x === size - 1) y++;
        else if (y === size - 1) x++;
        else if (Math.random() < 0.5) x++; else y++;
        path.push([x, y]);
      }
      grid = [];
      for (let j = 0; j < size; j++) { grid.push([]); for (let i = 0; i < size; i++) grid[j].push({ m: 0, rot: 0, fixed: false }); }
      path.forEach((p, idx) => {
        let m = 0;
        const prev = path[idx - 1], next = path[idx + 1];
        if (prev) {
          if (prev[0] < p[0]) m |= W;
          if (prev[0] > p[0]) m |= E;
          if (prev[1] < p[1]) m |= N;
          if (prev[1] > p[1]) m |= S;
        }
        if (next) {
          if (next[0] < p[0]) m |= W;
          if (next[0] > p[0]) m |= E;
          if (next[1] < p[1]) m |= N;
          if (next[1] > p[1]) m |= S;
        }
        if (idx === 0) m |= N;
        if (idx === path.length - 1) m |= S;
        grid[p[1]][p[0]].m = m;
      });
      const pool = [N | S, E | W, N | E, E | S, S | W, W | N];
      for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
        const c = grid[j][i];
        if (!c.m) c.m = pool[Math.floor(Math.random() * pool.length)];
        c.rot = Math.floor(Math.random() * 4);
        if (i === 0 && j === 0) c.rot = 0; // keep start readable
      }
      moves = 0; solved = false; flash = 0;
      compute();
      IVC.Games.setScore('LEVEL ' + level + ' · MOVES ' + moves);
    }
    function mask(c) { let m = c.m; for (let i = 0; i < c.rot; i++) m = rotate(m); return m; }
    function compute() {
      connected = new Set();
      const q = [[0, 0]];
      connected.add('0,0');
      while (q.length) {
        const [i, j] = q.shift();
        const m = mask(grid[j][i]);
        DIRS.forEach(d => {
          if (!(m & d.bit)) return;
          const ni = i + d.dx, nj = j + d.dy;
          if (ni < 0 || nj < 0 || ni >= size || nj >= size) return;
          const key = ni + ',' + nj;
          if (connected.has(key)) return;
          const nm = mask(grid[nj][ni]);
          if (!(nm & d.opp)) return;
          connected.add(key); q.push([ni, nj]);
        });
      }
      solved = connected.has((size - 1) + ',' + (size - 1));
    }
    gen();
    function tap(x, y) {
      if (solved) return;
      for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
        const cx = x0 + i * (cell + gap), cy = y0 + j * (cell + gap);
        if (x > cx && x < cx + cell && y > cy && y < cy + cell) {
          grid[j][i].rot = (grid[j][i].rot + 1) % 4;
          moves++;
          IVC.Audio.play('tap');
          compute();
          IVC.Games.setScore('LEVEL ' + level + ' · MOVES ' + moves);
          if (solved) {
            flash = 1;
            IVC.Audio.play('water');
            setTimeout(() => IVC.Audio.play('success'), 220);
            setTimeout(() => { level++; gen(); }, 900);
          }
          return;
        }
      }
    }
    function paintPipe(g, cx, cy, m, wet) {
      const col = wet ? '#2f7580' : '#8c8370';
      const hi = wet ? '#6ab5b8' : '#a9a08a';
      const half = cell / 2 - 6;
      // base disc
      disc(g, cx, cy, 9, wet ? '#3f8f9a' : '#6f6858');
      disc(g, cx, cy, 6, wet ? '#6ab5b8' : '#a9a08a');
      const arms = [];
      if (m & N) arms.push([0, -1]);
      if (m & E) arms.push([1, 0]);
      if (m & S) arms.push([0, 1]);
      if (m & W) arms.push([-1, 0]);
      arms.forEach(a => {
        const ex = cx + a[0] * half, ey = cy + a[1] * half;
        g.strokeStyle = col; g.lineWidth = 16; g.lineCap = 'butt';
        g.beginPath(); g.moveTo(cx, cy); g.lineTo(ex, ey); g.stroke();
        g.strokeStyle = hi; g.lineWidth = 6;
        g.beginPath(); g.moveTo(cx, cy); g.lineTo(ex, ey); g.stroke();
      });
    }
    return {
      tick(dt) { t += dt; if (flash > 0) flash = Math.max(0, flash - dt * 1.6); },
      paint(g) {
        g.fillStyle = '#0f1a24'; g.fillRect(0, 0, CW, CH);
        // river source
        const sx = x0 + cell / 2, sy = y0 + cell / 2;
        g.fillStyle = '#1d5f6a';
        g.fillRect(sx - 14, 22, 28, y0 - 22);
        g.fillStyle = '#3f8f9a';
        g.fillRect(sx - 10, 22, 20, y0 - 22);
        // outlet
        const ex = x0 + (size - 1) * (cell + gap) + cell / 2;
        const ey = y0 + (size - 1) * (cell + gap) + cell;
        g.fillStyle = '#1d5f6a';
        g.fillRect(ex - 14, ey, 28, CH - ey - 26);
        g.fillStyle = '#3f8f9a';
        g.fillRect(ex - 10, ey, 20, CH - ey - 26);

        for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
          const cx = x0 + i * (cell + gap), cy = y0 + j * (cell + gap);
          g.fillStyle = '#1b2a34';
          rr(g, cx, cy, cell, cell, 8); g.fill();
          g.strokeStyle = '#263c48'; g.lineWidth = 2; g.stroke();
          const m = mask(grid[j][i]);
          const wet = connected.has(i + ',' + j);
          paintPipe(g, cx + cell / 2, cy + cell / 2, m, wet);
        }
        if (flash > 0) {
          g.fillStyle = `rgba(240,201,106,${flash * 0.35})`;
          g.fillRect(0, 0, CW, CH);
        }
        text(g, 'SOURCE', sx, 15, 10, '#8fd0cd', 'center', '700');
        text(g, 'OUTLET', ex, CH - 8, 10, '#8fd0cd', 'center', '700');
      },
      tap
    };
  }

  /* ═════════════ 3. WEIGHT OF TRADE ═════════════ */
  function WeightGame() {
    const WTS = [1, 2, 4, 8, 16, 32, 64];
    let target = 0, picked = [], rounds = 0, totalRounds = 6, start = 0, running = false, done = false, t = 0, msg = '', msgT = 0;
    const bw = 74, bh = 60, gap = 14;
    const x0 = (CW - (WTS.length * bw + (WTS.length - 1) * gap)) / 2;
    const y0 = 366;
    function newRound() {
      target = 3 + Math.floor(Math.random() * 120);
      picked = []; msg = ''; msgT = 0;
      IVC.Games.setScore('ROUND ' + (rounds + 1) + '/' + totalRounds + (running ? ' · ' + fmtTime(performance.now() - start) : ''));
    }
    newRound();
    function sum() { return picked.reduce((a, i) => a + WTS[i], 0); }
    function tap(x, y) {
      if (done) return;
      if (!running) { running = true; start = performance.now(); }
      for (let i = 0; i < WTS.length; i++) {
        const bx = x0 + i * (bw + gap);
        if (x > bx && x < bx + bw && y > y0 && y < y0 + bh) {
          const k = picked.indexOf(i);
          if (k >= 0) picked.splice(k, 1); else picked.push(i);
          IVC.Audio.play('tap');
          const s = sum();
          if (s === target) {
            rounds++;
            IVC.Audio.play('coin');
            msg = 'BALANCED'; msgT = 1.2;
            if (rounds >= totalRounds) {
              done = true;
              const ms = performance.now() - start;
              saveBest('weights', Math.round(ms), true);
              IVC.Games.setScore('ALL BALANCED · ' + fmtTime(ms));
            } else setTimeout(newRound, 520);
          } else if (s > target) {
            IVC.Audio.play('error');
            msg = 'TOO HEAVY'; msgT = 0.9;
          }
          IVC.Games.setScore('ROUND ' + Math.min(totalRounds, rounds + 1) + '/' + totalRounds + ' · ' + fmtTime(running ? performance.now() - start : 0));
          return;
        }
      }
    }
    return {
      tick(dt) { t += dt; if (msgT > 0) msgT -= dt; },
      paint(g) {
        g.fillStyle = '#101828'; g.fillRect(0, 0, CW, CH);
        // sky
        const grd = g.createLinearGradient(0, 0, 0, CH);
        grd.addColorStop(0, '#182238'); grd.addColorStop(1, '#101828');
        g.fillStyle = grd; g.fillRect(0, 0, CW, CH);

        const s = sum();
        const diff = s - target;
        const tilt = Math.max(-0.16, Math.min(0.16, diff / 70));

        // balance
        const cx = CW / 2, cy = 196;
        g.save();
        g.translate(cx, cy);
        g.rotate(tilt);
        g.fillStyle = '#8c6a3a';
        g.fillRect(-190, -5, 380, 10);
        g.fillStyle = '#b08a52';
        g.fillRect(-190, -5, 380, 4);
        // pans
        [-170, 170].forEach((pxx, i) => {
          g.strokeStyle = '#c9b68e'; g.lineWidth = 2;
          g.beginPath(); g.moveTo(pxx, 0); g.lineTo(pxx - 22, 46); g.moveTo(pxx, 0); g.lineTo(pxx + 22, 46); g.stroke();
          g.fillStyle = i === 0 ? '#b4462f' : '#1d6d68';
          g.beginPath(); g.ellipse(pxx, 48, 30, 8, 0, 0, Math.PI * 2); g.fill();
        });
        // goods stack left
        for (let i = 0; i < Math.min(10, Math.ceil(target / 12)); i++) {
          px(g, -186, 34 - i * 7, 32, 6, i % 2 ? '#c08b2e' : '#a8422f');
        }
        // selected weights right
        picked.forEach((idx, i) => {
          const sz = 8 + Math.log2(WTS[idx] + 1) * 4;
          px(g, 170 - sz / 2, 40 - (i + 1) * 5, sz, 5, '#8c8370');
          px(g, 170 - sz / 2, 40 - (i + 1) * 5, sz, 1, '#c9c0aa');
        });
        g.restore();

        // stand
        g.fillStyle = '#5f4a30';
        g.fillRect(cx - 8, cy, 16, 100);
        g.fillRect(cx - 46, cy + 96, 92, 10);
        g.fillStyle = '#8c6a3a';
        g.beginPath(); g.moveTo(cx - 18, cy + 14); g.lineTo(cx, cy - 2); g.lineTo(cx + 18, cy + 14); g.closePath(); g.fill();

        // target
        text(g, 'MERCHANT GOODS', cx - 170, 92, 12, '#c9b68e', 'center', '600');
        text(g, target + ' mana', cx - 170, 118, 26, '#f0c96a', 'center', '800');
        text(g, 'YOUR WEIGHTS', cx + 170, 92, 12, '#c9b68e', 'center', '600');
        text(g, s + ' mana', cx + 170, 118, 26, s === target ? '#58c9b5' : '#f2e4c6', 'center', '800');

        // weight tiles
        for (let i = 0; i < WTS.length; i++) {
          const bx = x0 + i * (bw + gap);
          const on = picked.indexOf(i) >= 0;
          g.fillStyle = on ? '#2c4a44' : '#1b2a34';
          rr(g, bx, y0, bw, bh, 8); g.fill();
          g.strokeStyle = on ? '#58c9b5' : '#31485a'; g.lineWidth = 2; g.stroke();
          // stone
          const sz = 16 + Math.log2(WTS[i] + 1) * 4;
          px(g, bx + bw / 2 - sz / 2, y0 + 14, sz, sz * 0.7, on ? '#a9a08a' : '#6f6858');
          px(g, bx + bw / 2 - sz / 2, y0 + 14, sz, 2, on ? '#d8d0ba' : '#8c8370');
          text(g, String(WTS[i]), bx + bw / 2, y0 + bh - 8, 13, on ? '#f0c96a' : '#8e816c', 'center', '700');
        }
        text(g, 'Binary series: 1 · 2 · 4 · 8 · 16 · 32 · 64', CW / 2, y0 + bh + 22, 12, '#8e816c', 'center');

        if (msgT > 0) text(g, msg, CW / 2, 300, 18, msg === 'BALANCED' ? '#58c9b5' : '#ef6a4b', 'center', '800');
        if (done) {
          g.fillStyle = 'rgba(10,16,24,.8)';
          rr(g, 180, 300, 360, 90, 14); g.fill();
          text(g, 'ALL SIX BALANCED', CW / 2, 340, 22, '#f0c96a', 'center', '800');
          text(g, fmtTime(performance.now() - start) + ' · tap to restart', CW / 2, 366, 13, '#c9b68e', 'center');
        }
      },
      tap(x, y) {
        if (done) { done = false; rounds = 0; running = false; newRound(); return; }
        tap(x, y);
      }
    };
  }

  /* ═════════════ 4. LOTHAL SAIL ═════════════ */
  function LothalSail() {
    let boat, rocks, cargo, t, spawn, speed, lives, score, over, inv, started, dock;
    function reset() {
      boat = { x: CW / 2, y: 380, tx: CW / 2, w: 34 };
      rocks = []; cargo = []; t = 0; spawn = 0; speed = 92; lives = 3; score = 0;
      over = false; inv = 0; started = false; dock = 0;
      IVC.Games.setScore('CARGO 0');
    }
    reset();
    function tap(x, y) { started = true; boat.tx = Math.max(70, Math.min(CW - 70, x)); }
    function move(x) { if (!over) { started = true; boat.tx = Math.max(70, Math.min(CW - 70, x)); } }
    function tick(dt) {
      t += dt;
      if (over) return;
      if (!started) return;
      if (inv > 0) inv -= dt;
      speed = 92 + score * 2.2;
      boat.x += (boat.tx - boat.x) * Math.min(1, dt * 7);
      spawn -= dt;
      if (spawn <= 0) {
        spawn = Math.max(0.34, 0.85 - score * 0.012);
        const lane = 78 + Math.random() * (CW - 156);
        if (Math.random() < 0.66) rocks.push({ x: lane, y: -40, w: 26 + Math.random() * 18, h: 22 + Math.random() * 14, rot: Math.random() * 6 });
        else cargo.push({ x: lane, y: -40, kind: Math.random() < 0.6 ? 'bead' : 'pot' });
      }
      rocks.forEach(r => r.y += speed * dt);
      cargo.forEach(c => c.y += speed * dt);
      // collisions
      rocks.forEach(r => {
        if (Math.abs(r.x - boat.x) < (r.w + boat.w) / 2 - 8 && Math.abs(r.y - boat.y) < 26 && inv <= 0) {
          lives--; inv = 1.3;
          IVC.Audio.play('splash');
          if (lives <= 0) {
            over = true;
            IVC.Audio.play('error');
            saveBest('lothal', score, false);
            IVC.Games.setScore('CARGO ' + score);
          }
        }
      });
      cargo = cargo.filter(c => {
        if (Math.abs(c.x - boat.x) < 30 && Math.abs(c.y - boat.y) < 28) {
          score += c.kind === 'bead' ? 2 : 1;
          IVC.Audio.play('coin');
          IVC.Games.setScore('CARGO ' + score);
          return false;
        }
        return c.y < CH + 40;
      });
      rocks = rocks.filter(r => r.y < CH + 50);
    }
    function paint(g) {
      // river
      const grd = g.createLinearGradient(0, 0, 0, CH);
      grd.addColorStop(0, '#123642'); grd.addColorStop(1, '#0d2733');
      g.fillStyle = grd; g.fillRect(0, 0, CW, CH);
      // banks
      g.fillStyle = '#3a2a1a';
      g.fillRect(0, 0, 54, CH); g.fillRect(CW - 54, 0, 54, CH);
      g.fillStyle = '#4b3826';
      for (let y = -20; y < CH; y += 34) {
        g.fillRect(8, (y + t * speed) % (CH + 40) - 20, 38, 16);
        g.fillRect(CW - 46, (y + t * speed) % (CH + 40) - 20, 38, 16);
      }
      // water lines
      g.strokeStyle = 'rgba(143,208,205,.16)';
      g.lineWidth = 1;
      for (let i = 0; i < 26; i++) {
        const y = ((i * 41 + t * speed * 0.8) % (CH + 40)) - 20;
        const x = 70 + ((i * 97) % (CW - 180));
        g.beginPath(); g.moveTo(x, y); g.lineTo(x + 22, y); g.stroke();
      }
      // cargo
      cargo.forEach(c => {
        if (c.kind === 'bead') {
          disc(g, c.x, c.y, 9, '#b5432c');
          disc(g, c.x - 2, c.y - 3, 3, '#e07a5f');
        } else {
          px(g, c.x - 9, c.y - 10, 18, 18, '#9a4f33');
          px(g, c.x - 9, c.y - 10, 18, 3, '#b5623f');
          px(g, c.x - 4, c.y - 13, 8, 4, '#7d3f29');
        }
      });
      // rocks
      rocks.forEach(r => {
        g.save(); g.translate(r.x, r.y); g.rotate(r.rot);
        px(g, -r.w / 2, -r.h / 2, r.w, r.h, '#5b5548');
        px(g, -r.w / 2, -r.h / 2, r.w, 4, '#7a7262');
        px(g, -r.w / 2 + 4, r.h / 2 - 6, r.w - 8, 4, '#3f3a30');
        g.restore();
      });
      // boat
      if (inv <= 0 || Math.floor(t * 12) % 2 === 0) {
        g.save(); g.translate(boat.x, boat.y);
        g.fillStyle = 'rgba(0,0,0,.3)';
        g.beginPath(); g.ellipse(0, 12, 30, 7, 0, 0, Math.PI * 2); g.fill();
        // hull
        poly(g, [[-30, -4], [30, -4], [22, 12], [-22, 12]], '#9a4f33');
        px(g, -30, -6, 60, 4, '#b5623f');
        px(g, -22, 8, 44, 3, '#7d3f29');
        // mast + sail
        px(g, -1, -52, 3, 48, '#6d5029');
        poly(g, [[2, -50], [30, -34], [2, -16]], '#e6d6b8');
        poly(g, [[2, -50], [30, -34], [2, -34]], '#c9b48c');
        // cargo on deck
        disc(g, -12, -2, 4, '#b5432c');
        disc(g, -3, -2, 4, '#d8a94a');
        g.restore();
      }
      // HUD
      text(g, 'LIVES', 72, 30, 11, '#8fd0cd', 'left', '700');
      for (let i = 0; i < lives; i++) {
        g.fillStyle = '#ef6a4b';
        g.beginPath(); g.arc(112 + i * 16, 26, 5, 0, Math.PI * 2); g.fill();
      }
      text(g, 'CARGO ' + score, CW - 72, 30, 14, '#f0c96a', 'right', '800');
      if (!started && !over) {
        g.fillStyle = 'rgba(10,16,24,.7)';
        rr(g, 150, 180, 420, 110, 14); g.fill();
        text(g, 'LOTHAL SAIL', CW / 2, 222, 26, '#f0c96a', 'center', '800');
        text(g, 'Drag or use ← → to steer. Collect beads and pots.', CW / 2, 252, 13, '#c9b68e', 'center');
        text(g, 'Tap to launch', CW / 2, 274, 12, '#8fd0cd', 'center', '700');
      }
      if (over) {
        g.fillStyle = 'rgba(10,16,24,.82)';
        rr(g, 180, 180, 360, 120, 14); g.fill();
        text(g, 'THE TIDE TURNS', CW / 2, 222, 24, '#ef6a4b', 'center', '800');
        text(g, 'Cargo delivered: ' + score, CW / 2, 252, 16, '#f2e4c6', 'center');
        text(g, 'Tap to sail again', CW / 2, 278, 12, '#c9b68e', 'center');
      }
    }
    return {
      tick, paint,
      tap(x, y) { if (over) { reset(); return; } tap(x, y); },
      move,
      key(k) {
        if (k === 'arrowleft' || k === 'a') move(boat.tx - 34);
        if (k === 'arrowright' || k === 'd') move(boat.tx + 34);
      }
    };
  }

  /* ═════════════ 5. ASI DIG — THE BURIED CITY ═════════════ */
  function DigSite() {
    const COLS = 14, ROWS = 8, CELL = 48, OX = 24, OY = 62;
    // The hidden plan. Every letter is a structure; '.' is plain ground.
    const PLAN = [
      'CCCCC.HHHH.GGG',
      'CTTTC.HHHH.GGG',
      'CCCCC.HHHH.GGG',
      'RRRRRRRRRRRRRR',
      'DDDDDDDDDDDDDD',
      'KKK.HHHH.PPPP.',
      'KKK.HHHH.PPPP.',
      'WWWWWWWWWWBBBB'
    ];
    const SITES = {
      C: { name: 'Citadel platform', col: '#a8553a' },
      T: { name: 'Great Tank', col: '#3f8f9c' },
      H: { name: 'Courtyard houses', col: '#b9774a' },
      G: { name: 'Granary', col: '#c9a35a' },
      R: { name: 'Main street', col: '#c9b68e' },
      D: { name: 'Covered drain', col: '#7d8791' },
      K: { name: 'Bead workshops', col: '#d9803a' },
      P: { name: 'Market plaza', col: '#b8a070' },
      W: { name: 'City wall', col: '#8a4b34' },
      B: { name: 'Cemetery R-37', col: '#6f6a58' }
    };
    const FINDS = [
      { c: 7, r: 1, art: 'pot', name: 'Painted jar' },
      { c: 1, r: 5, art: 'beads', name: 'Carnelian beads' },
      { c: 12, r: 1, art: 'script-seal', name: 'Steatite seal' },
      { c: 2, r: 6, art: 'celt', name: 'Copper tool' },
      { c: 4, r: 2, art: 'brick', name: 'Standard brick' },
      { c: 8, r: 4, art: 'drain', name: 'Drain cover' },
      { c: 11, r: 7, art: 'grave', name: 'Burial RGR-7' },
      { c: 11, r: 5, art: 'weights', name: 'Standard weight' },
      { c: 5, r: 6, art: 'figurine', name: 'Terracotta figurine' },
      { c: 6, r: 7, art: 'signboard', name: 'Indus signboard' }
    ];
    const TOOLS = [
      { id: 'shovel', ico: '⛏', name: 'Shovel', key: '1', max: Infinity, hint: '2×2 · fast · may crack finds' },
      { id: 'trowel', ico: '🔧', name: 'Trowel', key: '2', max: Infinity, hint: '1 square · safe near finds' },
      { id: 'brush', ico: '🖌', name: 'Brush', key: '3', max: Infinity, hint: 'clean + record an exposed find' },
      { id: 'sieve', ico: '🧺', name: 'Sieve', key: '4', max: Infinity, hint: 'sparkles show finds within 2 squares' },
      { id: 'gpr', ico: '📡', name: 'GPR', key: '5', max: 4, hint: 'ground radar · reveals the buried plan' },
      { id: 'jcb', ico: '🚜', name: 'JCB', key: '6', max: 3, hint: '3×3, two layers · shatters finds' }
    ];
    const ARTS = {};
    FINDS.forEach(f => { ARTS[f.art] = PX.artefact(f.art, 64); });

    let grid = [], found = [], broken = 0, done = false, reveal = 0, t = 0, flash = 0, shake = 0;
    let tool = 'shovel', charges = {}, hover = null, lastKey = '', pulses = [], parts = [], jcbs = [], doneSites = {};
    let start = performance.now(), dock = null;

    function reset() {
      grid = [];
      for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        const k = PLAN[r][c];
        const sid = k === 'H' && r >= 5 ? 'h2' : k; // lower-town houses are their own structure
        grid.push({
          c, r, kind: k, sid, depth: 0, scanned: false, glint: 0,
          find: (f => f ? Object.assign({}, f) : null)(FINDS.find(f => f.c === c && f.r === r)),
          seed: (c * 7 + r * 13) % 5
        });
      }
      found = []; broken = 0; done = false; reveal = 0; flash = 0; shake = 0; pulses = []; parts = []; jcbs = []; doneSites = {};
      charges = {}; TOOLS.forEach(x => { charges[x.id] = x.max; });
      tool = 'shovel';
      start = performance.now();
      updateScore(); refreshDock();
    }

    const siteIds = () => Array.from(new Set(grid.filter(c => c.kind !== '.').map(c => c.sid)));
    const siteName = sid => (sid === 'h2' ? 'Lower-town houses' : SITES[sid].name);
    const at = (c, r) => (c < 0 || r < 0 || c >= COLS || r >= ROWS) ? null : grid[r * COLS + c];
    const revealedPct = () => Math.round(grid.filter(c => c.depth >= 2).length / grid.length * 100);

    function updateScore() {
      IVC.Games.setScore('DUG ' + revealedPct() + '% · SITES ' + Object.keys(doneSites).length + '/' + siteIds().length + ' · FINDS ' + found.length + '/' + FINDS.length);
    }

    /* ── tool dock (DOM) ── */
    function buildDock() {
      const wrap = document.getElementById('gameCanvasWrap');
      if (!wrap) return;
      dock = document.createElement('div');
      dock.className = 'dig-dock';
      dock.setAttribute('role', 'toolbar');
      dock.setAttribute('aria-label', 'ASI excavation tools');
      TOOLS.forEach(x => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'dig-tool'; b.dataset.tool = x.id; b.title = x.name + ' — ' + x.hint + ' (key ' + x.key + ')';
        b.innerHTML = '<span class="dt-ico">' + x.ico + '</span><span class="dt-name">' + x.name + '</span><span class="dt-count"></span>';
        b.addEventListener('click', () => pick(x.id));
        dock.appendChild(b);
      });
      wrap.appendChild(dock);
    }
    function pick(id) {
      if (charges[id] <= 0) { IVC.UI.toast(TOOLS.find(x => x.id === id).name + ' is out of charges', 'score'); return; }
      tool = id; refreshDock(); IVC.Audio.play('tap');
    }
    function refreshDock() {
      if (!dock) return;
      dock.querySelectorAll('.dig-tool').forEach(b => {
        const id = b.dataset.tool, x = TOOLS.find(q => q.id === id);
        b.classList.toggle('active', id === tool);
        b.disabled = charges[id] <= 0;
        b.querySelector('.dt-count').textContent = x.max === Infinity ? '∞' : '×' + charges[id];
      });
    }
    function destroy() { if (dock && dock.parentNode) dock.parentNode.removeChild(dock); dock = null; }

    /* ── digging ── */
    function puff(cell, n, col) {
      const x = OX + cell.c * CELL + CELL / 2, y = OY + cell.r * CELL + CELL / 2;
      for (let i = 0; i < n; i++) parts.push({ x, y, vx: (Math.random() - 0.5) * 120, vy: -40 - Math.random() * 90, a: 1, s: 2 + Math.random() * 3, col: col || '#8a6640' });
    }

    function breakFind(cell) {
      cell.find.broken = true; cell.find.done = true; broken++;
      IVC.Audio.play('error');
      IVC.UI.toast(cell.find.name + ' shattered — dig carefully near finds', 'score');
      puff(cell, 14, '#e8cfa2');
      shake = 0.5;
    }

    // remove up to `layers` layers. mode: 'safe' | 'risky' | 'smash'
    function dig(cell, layers, mode) {
      let changed = false;
      for (let i = 0; i < layers && cell.depth < 2; i++) {
        const f = cell.find;
        if (f && !f.done && cell.depth >= 1) {
          if (mode === 'smash' || (mode === 'risky' && Math.random() < 0.55)) breakFind(cell);
          else { if (!f.seen) { f.seen = true; IVC.Audio.play('ping'); } break; }
        }
        cell.depth++; changed = true;
        if (cell.depth === 1 && f && !f.done) { f.seen = true; IVC.Audio.play('ping'); }
      }
      if (changed) puff(cell, 5);
      return changed;
    }

    function brush(cell) {
      const f = cell.find;
      if (f && !f.done && cell.depth >= 1) {
        f.done = true; f.seen = true; found.push(f); flash = 1;
        IVC.Audio.play('camera');
        IVC.UI.toast(f.name + ' recorded', 'score');
        puff(cell, 8, '#f0c96a');
        return;
      }
      if (cell.depth >= 1) IVC.Audio.play('brush');
    }

    function useTool(cell) {
      if (!cell) return;
      const cx = OX + cell.c * CELL + CELL / 2, cy = OY + cell.r * CELL + CELL / 2;
      if (tool === 'shovel') {
        let any = false;
        [cell, at(cell.c + 1, cell.r), at(cell.c, cell.r + 1), at(cell.c + 1, cell.r + 1)].forEach(c => { if (c && dig(c, 1, 'risky')) any = true; });
        if (any) IVC.Audio.play('dig');
      } else if (tool === 'trowel') {
        if (dig(cell, 1, 'safe')) IVC.Audio.play('dig');
      } else if (tool === 'brush') {
        brush(cell);
      } else if (tool === 'sieve') {
        let n = 0;
        for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) {
          const c = at(cell.c + dx, cell.r + dy);
          if (c && c.find && !c.find.done) { c.glint = 3.5; n++; }
        }
        IVC.Audio.play('sieve');
        pulses.push({ x: cx, y: cy, r: 6, max: CELL * 2.6, col: '240,201,106', a: 0.8 });
        if (!n) IVC.UI.toast('Nothing in the sieve here', 'score');
      } else if (tool === 'gpr') {
        charges.gpr--;
        for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) {
          if (dx * dx + dy * dy > 10) continue;
          const c = at(cell.c + dx, cell.r + dy); if (c) c.scanned = true;
        }
        pulses.push({ x: cx, y: cy, r: 6, max: CELL * 3.4, col: '88,201,181', a: 0.9 });
        pulses.push({ x: cx, y: cy, r: -30, max: CELL * 3.4, col: '88,201,181', a: 0.6 });
        IVC.Audio.play('ping');
        afterCharge();
      } else if (tool === 'jcb') {
        charges.jcb--;
        jcbs.push({ x: cx, y: cy, t: 0 });
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const c = at(cell.c + dx, cell.r + dy); if (c) { dig(c, 2, 'smash'); puff(c, 6); }
        }
        shake = Math.max(shake, 0.7);
        IVC.Audio.play('jcb');
        afterCharge();
      }
      checkSites();
    }

    function afterCharge() {
      if (charges[tool] <= 0) tool = 'shovel';
      refreshDock();
    }

    function checkSites() {
      siteIds().forEach(sid => {
        if (doneSites[sid]) return;
        if (grid.filter(c => c.sid === sid && c.kind !== '.').every(c => c.depth >= 2)) {
          doneSites[sid] = true; flash = 0.6;
          IVC.Audio.play('unlock');
          IVC.UI.toast(siteName(sid) + ' uncovered', 'score');
        }
      });
      updateScore();
      if (!done && Object.keys(doneSites).length === siteIds().length) finish();
    }

    function finish() {
      done = true;
      IVC.Progress.unlockCity('rakhigarhi');
      saveBest('dig', found.length, false);
      IVC.UI.toast('Rakhigarhi unlocked · a new city is on your map', 'score');
      IVC.Audio.play('success');
      if (IVC.Home) IVC.Home.init();
    }

    function cellAt(x, y) { return at(Math.floor((x - OX) / CELL), Math.floor((y - OY) / CELL)); }

    function tap(x, y) {
      if (done) { if (reveal > 0.5) location.hash = '#/city/rakhigarhi'; return; }
      const cell = cellAt(x, y);
      hover = cell;
      lastKey = cell ? cell.c + ',' + cell.r : '';
      useTool(cell);
    }
    function move(x, y) {
      const cell = cellAt(x, y);
      hover = cell;
      if (done || !cell || tool === 'gpr' || tool === 'jcb') return; // single-shot tools do not drag
      const k = cell.c + ',' + cell.r;
      if (k !== lastKey) { lastKey = k; useTool(cell); }
    }
    function hoverMove(x, y) { hover = cellAt(x, y); }
    function up() { lastKey = ''; }

    function key(k) {
      if (k === 'r') { reset(); return; }
      const x = TOOLS.find(q => q.key === k);
      if (x) pick(x.id);
    }

    function tick(dt) {
      t += dt;
      if (flash > 0) flash = Math.max(0, flash - dt * 1.8);
      if (shake > 0) shake = Math.max(0, shake - dt * 2.2);
      if (done) reveal = Math.min(1, reveal + dt * 1.1);
      grid.forEach(c => { if (c.glint > 0) c.glint = Math.max(0, c.glint - dt); });
      pulses.forEach(p => { p.r += dt * 170; p.a -= dt * 0.7; });
      pulses = pulses.filter(p => p.a > 0 && p.r < p.max);
      parts.forEach(p => { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 260 * dt; p.a -= dt * 1.6; });
      parts = parts.filter(p => p.a > 0);
      jcbs.forEach(j => { j.t += dt; });
      jcbs = jcbs.filter(j => j.t < 1.1);
    }

    /* ── floors of the buried city ── */
    function floorTile(g, cell, x, y) {
      const k = cell.kind, s = cell.seed, S = CELL;
      if (k === 'C' || k === 'H' || k === 'W') {
        g.fillStyle = k === 'W' ? '#7b4430' : k === 'C' ? '#9d4f37' : '#a96a44'; g.fillRect(x, y, S, S);
        g.fillStyle = 'rgba(0,0,0,.28)';
        for (let i = 1; i < 4; i++) g.fillRect(x, y + i * 12, S, 1);
        for (let i = 0; i < 4; i++) g.fillRect(x + ((i + s) % 2 ? 12 : 24), y + i * 12, 1, 12);
        g.fillStyle = 'rgba(255,220,170,.10)'; g.fillRect(x, y, S, 2);
      } else if (k === 'T') {
        g.fillStyle = '#2e7c88'; g.fillRect(x, y, S, S);
        g.fillStyle = 'rgba(190,240,240,.28)';
        for (let i = 0; i < 3; i++) g.fillRect(x + 6 + ((i * 17 + Math.floor(t * 14)) % 30), y + 10 + i * 14, 12, 2);
        g.strokeStyle = 'rgba(0,0,0,.25)'; g.strokeRect(x + 2, y + 2, S - 4, S - 4);
      } else if (k === 'G') {
        g.fillStyle = '#b8944f'; g.fillRect(x, y, S, S);
        g.fillStyle = '#8c6d34'; g.fillRect(x + 4, y + 4, S - 8, S - 8);
        g.fillStyle = '#d8b66c'; g.fillRect(x + 4, y + 4, S - 8, 3);
        g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(x + S / 2, y + 4, 1, S - 8); g.fillRect(x + 4, y + S / 2, S - 8, 1);
      } else if (k === 'R') {
        g.fillStyle = '#c4ae86'; g.fillRect(x, y, S, S);
        g.fillStyle = 'rgba(90,64,34,.22)';
        for (let i = 0; i < 6; i++) g.fillRect(x + ((i * 11 + s * 5) % 40), y + ((i * 17 + s * 3) % 42), 5, 3);
      } else if (k === 'D') {
        g.fillStyle = '#6d7680'; g.fillRect(x, y, S, S);
        g.fillStyle = '#2c333b'; g.fillRect(x, y + 17, S, 14);
        g.fillStyle = 'rgba(88,201,181,.32)'; g.fillRect(x, y + 22, S, 4);
        g.fillStyle = '#8a949e'; g.fillRect(x + 20, y + 6, 8, 5);
      } else if (k === 'K') {
        g.fillStyle = '#a2603a'; g.fillRect(x, y, S, S);
        g.fillStyle = '#4a2a1a'; g.beginPath(); g.arc(x + S / 2, y + S / 2, 14, 0, Math.PI * 2); g.fill();
        g.fillStyle = 'rgba(255,150,60,' + (0.55 + Math.sin(t * 5 + s) * 0.2) + ')';
        g.beginPath(); g.arc(x + S / 2, y + S / 2, 8, 0, Math.PI * 2); g.fill();
      } else if (k === 'P') {
        g.fillStyle = '#b79f6e'; g.fillRect(x, y, S, S);
        g.strokeStyle = 'rgba(80,56,28,.30)'; g.strokeRect(x + 6, y + 6, S - 12, S - 12);
        g.fillStyle = 'rgba(80,56,28,.24)'; g.fillRect(x + S / 2 - 3, y + S / 2 - 3, 6, 6);
      } else if (k === 'B') {
        g.fillStyle = '#5d5846'; g.fillRect(x, y, S, S);
        g.fillStyle = '#7a735e'; g.beginPath(); g.ellipse(x + S / 2, y + S / 2 + 4, 16, 9, 0, 0, Math.PI * 2); g.fill();
        g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(x + 12, y + S / 2 + 2, 24, 2);
      } else {
        g.fillStyle = '#8d7550'; g.fillRect(x, y, S, S);
        g.fillStyle = 'rgba(0,0,0,.14)';
        for (let i = 0; i < 4; i++) g.fillRect(x + ((i * 13 + s * 9) % 38), y + ((i * 19 + s * 7) % 40), 4, 3);
      }
    }

    function paint(g) {
      const W = CW, H = CH;
      const bg = g.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#111827'); bg.addColorStop(1, '#0a0f18');
      g.fillStyle = bg; g.fillRect(0, 0, W, H);

      // header
      const sCount = Object.keys(doneSites).length, sTotal = siteIds().length;
      text(g, 'ARCHAEOLOGICAL SURVEY OF INDIA · UNDISCOVERED SITE', 24, 22, 10, '#8fd0cd', 'left', '600');
      text(g, 'RGR-7 · uncover the buried city', 24, 42, 15, '#f2e4c6', 'left', '700');
      text(g, 'SITES ' + sCount + '/' + sTotal, W - 250, 22, 11, '#f0c96a', 'left', '700');
      text(g, 'FINDS ' + found.length + '/' + FINDS.length + (broken ? ' · LOST ' + broken : ''), W - 250, 40, 11, broken ? '#e0714f' : '#c9b68e', 'left', '600');
      text(g, fmtTime(performance.now() - start), W - 24, 22, 11, '#8fa3b8', 'right', '600');
      g.fillStyle = 'rgba(255,255,255,.07)'; rr(g, 24, 49, W - 48, 5, 2.5); g.fill();
      g.fillStyle = '#58c9b5'; rr(g, 24, 49, Math.max(5, (W - 48) * (revealedPct() / 100)), 5, 2.5); g.fill();

      g.save();
      if (shake > 0) g.translate((Math.random() - 0.5) * shake * 10, (Math.random() - 0.5) * shake * 10);

      grid.forEach(cell => {
        const x = OX + cell.c * CELL, y = OY + cell.r * CELL;
        if (cell.depth >= 2) {
          floorTile(g, cell, x, y);
        } else if (cell.depth === 1) {
          g.fillStyle = '#5b4330'; g.fillRect(x, y, CELL, CELL);
          g.fillStyle = '#6e5238';
          for (let i = 0; i < 6; i++) g.fillRect(x + ((i * 9 + cell.seed * 7) % 38) + 2, y + ((i * 13 + cell.seed * 5) % 38) + 2, 7, 5);
          g.fillStyle = 'rgba(0,0,0,.2)'; g.fillRect(x, y + CELL - 4, CELL, 4);
        } else {
          g.fillStyle = '#8a6640'; g.fillRect(x, y, CELL, CELL);
          g.fillStyle = '#a07a4c'; g.fillRect(x + 2, y + 2, CELL - 4, CELL - 6);
          for (let i = 0; i < 4; i++) {
            g.fillStyle = (i + cell.seed) % 2 ? '#7f8a4e' : '#66733e';
            g.fillRect(x + 6 + ((i * 11 + cell.seed * 6) % 30), y + 8 + ((i * 15 + cell.seed * 4) % 28), 7, 2);
          }
        }

        // GPR ghost plan over undug ground
        if (cell.scanned && cell.depth < 2 && cell.kind !== '.') {
          g.globalAlpha = 0.28 + Math.sin(t * 3 + cell.c) * 0.06; g.fillStyle = SITES[cell.kind].col; g.fillRect(x, y, CELL, CELL);
          g.globalAlpha = 0.85; g.strokeStyle = '#58c9b5'; g.lineWidth = 1; g.setLineDash([3, 3]);
          g.strokeRect(x + 3.5, y + 3.5, CELL - 7, CELL - 7); g.setLineDash([]);
          g.globalAlpha = 1;
        }

        const f = cell.find;
        if (f && cell.depth >= 1) {
          if (!f.done) {
            g.globalAlpha = 0.6 + Math.sin(t * 5 + cell.c) * 0.2;
            g.drawImage(ARTS[f.art], x + 8, y + 5, 32, 32); g.globalAlpha = 1;
            g.fillStyle = '#f0c96a'; g.font = '700 8px "Courier New", monospace'; g.textAlign = 'center';
            g.fillText('BRUSH', x + CELL / 2, y + CELL - 5); g.textAlign = 'start';
            g.strokeStyle = 'rgba(240,201,106,.8)'; g.lineWidth = 1.2; g.strokeRect(x + 3, y + 3, CELL - 6, CELL - 6);
          } else if (!f.broken) {
            g.drawImage(ARTS[f.art], x + 8, y + 8, 32, 32);
            g.fillStyle = '#f0c96a'; g.fillRect(x + CELL - 11, y + 3, 8, 8);
            g.fillStyle = '#241708'; g.fillRect(x + CELL - 9, y + 7, 2, 2); g.fillRect(x + CELL - 7, y + 5, 2, 2);
          } else {
            g.fillStyle = 'rgba(232,207,162,.85)';
            for (let i = 0; i < 5; i++) g.fillRect(x + 10 + ((i * 9) % 26), y + 18 + ((i * 7) % 12), 4, 3);
          }
        }
        // sieve glint
        if (cell.glint > 0 && f && !f.done) {
          g.globalAlpha = Math.min(1, cell.glint) * (0.6 + Math.sin(t * 12 + cell.c) * 0.4); g.fillStyle = '#fff3c4';
          const sx = x + CELL / 2, sy = y + CELL / 2;
          g.fillRect(sx - 1, sy - 8, 2, 16); g.fillRect(sx - 8, sy - 1, 16, 2);
          g.globalAlpha = 1;
        }

        g.strokeStyle = 'rgba(0,0,0,.22)'; g.lineWidth = 1; g.strokeRect(x + .5, y + .5, CELL - 1, CELL - 1);
      });

      // labels of completed structures
      Object.keys(doneSites).forEach(sid => {
        const cells = grid.filter(c => c.sid === sid && c.kind !== '.');
        const cx = cells.reduce((a, c) => a + c.c, 0) / cells.length, cy = cells.reduce((a, c) => a + c.r, 0) / cells.length;
        const sx = OX + (cx + 0.5) * CELL, sy = OY + (cy + 0.5) * CELL;
        const label = siteName(sid).toUpperCase();
        g.font = '700 8px "Courier New", monospace';
        const w = g.measureText(label).width + 10;
        g.fillStyle = 'rgba(10,8,6,.74)'; g.fillRect(Math.round(sx - w / 2), Math.round(sy - 8), Math.round(w), 14);
        g.fillStyle = '#f0c96a'; g.textAlign = 'center'; g.fillText(label, sx, sy + 2); g.textAlign = 'start';
      });

      // hover preview
      if (hover && !done) {
        let q = [0, 0, 1, 1];
        if (tool === 'shovel') q = [0, 0, 2, 2];
        if (tool === 'jcb') q = [-1, -1, 3, 3];
        if (tool === 'sieve') q = [-2, -2, 5, 5];
        if (tool === 'gpr') q = [-3, -3, 7, 7];
        g.strokeStyle = tool === 'jcb' ? '#e0714f' : tool === 'gpr' ? '#58c9b5' : '#f0c96a';
        g.lineWidth = 2; g.setLineDash([5, 4]);
        g.strokeRect(OX + (hover.c + q[0]) * CELL + 1, OY + (hover.r + q[1]) * CELL + 1, q[2] * CELL - 2, q[3] * CELL - 2);
        g.setLineDash([]);
      }

      pulses.forEach(p => {
        if (p.r <= 0) return;
        g.strokeStyle = 'rgba(' + p.col + ',' + Math.max(0, p.a) + ')'; g.lineWidth = 2;
        g.beginPath(); g.arc(p.x, p.y, p.r, 0, Math.PI * 2); g.stroke();
      });

      // JCB drives in, swings its bucket, drives out
      jcbs.forEach(j => {
        const k = j.t / 1.1, sx = j.x - 90 + k * 90, sy = j.y - 30;
        g.save(); g.globalAlpha = k > 0.85 ? 1 - (k - 0.85) / 0.15 : 1;
        g.fillStyle = '#f2b81f'; g.fillRect(sx - 20, sy - 16, 34, 16); g.fillRect(sx - 6, sy - 28, 16, 12);
        g.fillStyle = '#9ccfe0'; g.fillRect(sx - 3, sy - 26, 10, 8);
        g.fillStyle = '#222'; g.beginPath(); g.arc(sx - 12, sy + 1, 6, 0, 7); g.arc(sx + 8, sy + 1, 6, 0, 7); g.fill();
        g.strokeStyle = '#f2b81f'; g.lineWidth = 4;
        g.beginPath(); g.moveTo(sx + 12, sy - 14); g.lineTo(sx + 32, sy - 4 + Math.sin(k * 18) * 6); g.stroke();
        g.fillStyle = '#7a5a10'; g.fillRect(sx + 28, sy - 4, 10, 8);
        g.restore();
      });

      parts.forEach(p => { g.globalAlpha = Math.max(0, p.a); g.fillStyle = p.col; g.fillRect(p.x, p.y, p.s, p.s); });
      g.globalAlpha = 1;
      g.restore();

      if (flash > 0) { g.fillStyle = 'rgba(240,201,106,' + flash * 0.14 + ')'; g.fillRect(0, 0, W, H); }

      const tl = TOOLS.find(x => x.id === tool);
      text(g, tl.name.toUpperCase() + ' — ' + tl.hint, 24, H - 12, 10, '#8fa3b8', 'left', '600');
      text(g, found.length ? 'LAST: ' + found[found.length - 1].name : 'NO FINDS YET', W - 24, H - 12, 10, '#c9b68e', 'right', '500');

      if (done) {
        const a = Math.min(1, reveal * 1.4);
        g.fillStyle = 'rgba(7,10,16,' + 0.55 * a + ')'; g.fillRect(0, 0, W, H);
        if (reveal > 0.15) {
          const cx = W / 2;
          g.save(); g.globalAlpha = a;
          g.fillStyle = '#0e1626'; rr(g, cx - 250, 120, 500, 230, 18); g.fill();
          g.strokeStyle = 'rgba(143,208,205,.55)'; g.lineWidth = 1.5; g.stroke();
          text(g, 'NEW SITE RECORDED', cx, 154, 11, '#8fd0cd', 'center', '600');
          text(g, 'RAKHIGARHI', cx, 196, 34, '#f2e4c6', 'center', '800');
          text(g, 'GHAGGAR PLAIN · HARYANA · THE CITY YOU JUST DUG UP', cx, 220, 10, '#c9b68e', 'center', '500');
          text(g, sTotal + ' structures · ' + found.length + '/' + FINDS.length + ' finds recorded' + (broken ? ' · ' + broken + ' lost' : ''), cx, 256, 12, '#e8dcc0', 'center', '600');
          text(g, 'A NEW CITY IS NOW PLAYABLE', cx, 296, 13, '#f0c96a', 'center', '700');
          text(g, 'Tap to walk its streets', cx, 326, 10, '#8fa3b8', 'center', '500');
          g.restore();
        }
      }
    }

    reset();
    buildDock();
    refreshDock();
    return { tick, paint, tap, move, hover: hoverMove, up, key, destroy };
  }

  /* ═════════════ LIST + CARDS ═════════════ */
  const GAMES = [
    {
      id: 'seal', title: 'Seal Match', tag: 'MEMORY · 2 MIN',
      blurb: 'Six seal motifs, twelve cards. The Indus put animals on their seals — match the pairs before the archaeologist does.',
      help: 'Tap two cards. Matching seals stay face-up. Fewest moves wins.',
      fact: 'The one-horned “unicorn” appears on roughly 60–65% of Indus seals. It is probably a stylised bovid seen in strict profile.',
      make: SealMatch
    },
    {
      id: 'drain', title: 'Drain Logic', tag: 'PUZZLE · 5×5',
      blurb: 'Rotate stone channels until water runs from the source to the outlet. Mohenjo-daro had covered drains under its streets.',
      help: 'Tap a tile to rotate it 90°. Water fills any channel connected to the source.',
      fact: 'Mohenjo-daro’s drains ran beneath the streets with inspection holes, on gradients calculated to keep water moving.',
      make: DrainLogic
    },
    {
      id: 'weights', title: 'Weight of Trade', tag: 'NUMBERS · 6 ROUNDS',
      blurb: 'Balance the merchant’s goods using the Indus binary weight series. Six rounds, one stopwatch.',
      help: 'Tap weights to add them. Match the target exactly. Each weight can be used once per round.',
      fact: 'Indus weights follow 1, 2, 4, 8, 16, 32, 64, with a base unit of about 13.6 g — the same from Gujarat to Afghanistan.',
      make: WeightGame
    },
    {
      id: 'lothal', title: 'Lothal Sail', tag: 'ARCADE · ENDLESS',
      blurb: 'Take a cargo boat out of Lothal’s dockyard. Dodge rocks, gather carnelian and pots, keep the hull in one piece.',
      help: 'Drag on the canvas or use ← → / A D. Beads are worth 2, pots 1. Three hulls.',
      fact: 'Lothal’s basin is usually read as a dockyard, linked to the Sabarmati by a channel. Its workshops exported carnelian beads to Mesopotamia.',
      make: LothalSail
    },
    {
      id: 'dig', title: 'ASI Excavation', tag: 'DIG · 6 TOOLS · 112 SQUARES',
      blurb: 'A whole city lies buried under this mound. Dig it out with shovel, trowel, brush, sieve, ground radar and a JCB — but a careless bucket shatters what the Harappans left behind.',
      help: 'Pick a tool below the trench (keys 1–6) and tap or drag. Shovel: fast 2×2 but may crack finds. Trowel: slow and safe. Brush: record a find once it shows. Sieve: sparkles reveal nearby finds. GPR (4 charges): ghost-plan of buried walls. JCB (3 charges): clears 3×3 instantly and shatters finds. Uncover every structure to unlock Rakhigarhi.',
      fact: 'By 2020 only about five per cent of Rakhigarhi had been excavated. The largest-known Harappan site is also one of the least understood.',
      make: DigSite
    }
  ];

  function renderList() {
    const wrap = document.getElementById('gameList');
    if (!wrap) return;
    wrap.innerHTML = '';
    GAMES.forEach(gm => {
      const best = bestOf(gm.id);
      const card = document.createElement('article');
      card.className = 'game-card';
      card.innerHTML = `<canvas width="320" height="200"></canvas>
        <div class="gc-body">
          <b>${gm.title}</b>
          <p>${gm.blurb}</p>
          <span class="gc-tag">${gm.tag}${best ? ' · BEST ' + best.value : ''}</span>
        </div>`;
      card.addEventListener('click', () => open(gm.id));
      wrap.appendChild(card);
      preview(card.querySelector('canvas'), gm.id);
    });
  }

  function preview(cv, id) {
    const g = cv.getContext('2d');
    const W = cv.width, H = cv.height;
    g.fillStyle = '#101828'; g.fillRect(0, 0, W, H);
    if (id === 'seal') {
      for (let i = 0; i < 6; i++) {
        const x = 22 + (i % 3) * 96, y = 30 + Math.floor(i / 3) * 82;
        g.fillStyle = '#8f5a3c';
        rr(g, x, y, 78, 64, 6); g.fill();
        g.strokeStyle = '#5d3722'; g.lineWidth = 2; g.stroke();
        g.strokeStyle = '#e8cfa2'; g.lineWidth = 1.5;
        g.beginPath(); g.arc(x + 39, y + 32, 11, 0, Math.PI * 2); g.stroke();
      }
    } else if (id === 'drain') {
      for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) {
        const x = 42 + i * 62, y = 34 + j * 52;
        g.fillStyle = '#1b2a34';
        rr(g, x, y, 52, 42, 6); g.fill();
        g.strokeStyle = i === 0 && j === 0 ? '#6ab5b8' : '#8c8370';
        g.lineWidth = 6;
        g.beginPath(); g.moveTo(x + 26, y + 4); g.lineTo(x + 26, y + 38); g.stroke();
        g.beginPath(); g.moveTo(x + 4, y + 21); g.lineTo(x + 48, y + 21); g.stroke();
      }
    } else if (id === 'weights') {
      g.fillStyle = '#5f4a30';
      g.fillRect(W / 2 - 4, 62, 8, 90);
      g.save(); g.translate(W / 2, 64); g.rotate(0.06);
      g.fillStyle = '#8c6a3a'; g.fillRect(-100, -4, 200, 8);
      [-88, 88].forEach(x => {
        g.strokeStyle = '#c9b68e'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x - 14, 30); g.moveTo(x, 0); g.lineTo(x + 14, 30); g.stroke();
        g.fillStyle = x < 0 ? '#b4462f' : '#1d6d68';
        g.beginPath(); g.ellipse(x, 32, 18, 5, 0, 0, Math.PI * 2); g.fill();
      });
      g.restore();
      for (let i = 0; i < 5; i++) { g.fillStyle = i % 2 ? '#a9a08a' : '#8c8370'; g.fillRect(30 + i * 52, 172, 38, 14); }
    } else if (id === 'dig') {
      g.fillStyle = '#1a120c'; g.fillRect(0, 0, W, H);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
        const x = 28 + c * 68, y = 44 + r * 54;
        g.fillStyle = '#8a6640'; g.fillRect(x, y, 60, 46);
        g.fillStyle = '#a07a4c'; g.fillRect(x + 3, y + 5, 54, 34);
        g.fillStyle = '#7f8a4e';
        for (let i = 0; i < 3; i++) g.fillRect(x + 8 + i * 16, y + 12 + (i % 2) * 8, 10, 2);
        if ((r + c) % 3 === 0) {
          g.fillStyle = '#4a3524'; g.fillRect(x + 3, y + 22, 54, 18);
          g.fillStyle = '#f0c96a'; g.beginPath(); g.arc(x + 30, y + 31, 5, 0, Math.PI * 2); g.fill();
        }
      }
      g.fillStyle = 'rgba(240,201,106,.75)'; g.font = '10px "Courier New", monospace';
      g.fillText('RGR-7 · TRENCH 1', 28, 30);
    } else {
      const grd = g.createLinearGradient(0, 0, 0, H);
      grd.addColorStop(0, '#123642'); grd.addColorStop(1, '#0d2733');
      g.fillStyle = grd; g.fillRect(0, 0, W, H);
      g.fillStyle = '#3a2a1a'; g.fillRect(0, 0, 26, H); g.fillRect(W - 26, 0, 26, H);
      for (let i = 0; i < 5; i++) { g.strokeStyle = 'rgba(143,208,205,.18)'; g.beginPath(); g.moveTo(40 + i * 55, 30 + i * 32); g.lineTo(70 + i * 55, 30 + i * 32); g.stroke(); }
      g.save(); g.translate(W / 2, 150);
      g.fillStyle = '#9a4f33';
      g.beginPath(); g.moveTo(-34, -4); g.lineTo(34, -4); g.lineTo(24, 12); g.lineTo(-24, 12); g.fill();
      g.fillStyle = '#6d5029'; g.fillRect(-1, -56, 3, 52);
      g.fillStyle = '#e6d6b8'; g.beginPath(); g.moveTo(2, -54); g.lineTo(32, -36); g.lineTo(2, -18); g.fill();
      g.restore();
    }
  }

  /* ═════════════ STAGE ═════════════ */
  function open(id) {
    const gm = GAMES.find(x => x.id === id);
    if (!gm) return;
    activeId = id;
    const stage = document.getElementById('gameStage');
    const list = document.getElementById('gameList');
    if (list) list.hidden = true;
    if (stage) stage.hidden = false;
    document.body.classList.add('in-game');
    const title = document.getElementById('gameTitle');
    if (title) title.textContent = gm.title;
    const blurb = document.getElementById('gameBlurb');
    if (blurb) blurb.textContent = gm.blurb;
    const help = document.getElementById('gameHelp');
    if (help) help.innerHTML = '<b>How to play</b>' + gm.help;
    const fact = document.getElementById('gameFact');
    if (fact) fact.textContent = gm.fact;
    const cv = document.getElementById('gameCanvas');
    cv.width = CW; cv.height = CH;
    IVC.Games.setScore('');
    if (current && current.destroy) current.destroy();
    current = gm.make();
    current.__gm = gm;
    last = performance.now();
    if (!raf) raf = requestAnimationFrame(loop);
    IVC.Audio.play('page');
    if (window.innerWidth < 900) stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function close() {
    activeId = null;
    if (current && current.destroy) current.destroy();
    current = null;
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    const stage = document.getElementById('gameStage');
    const list = document.getElementById('gameList');
    if (stage) stage.hidden = true;
    if (list) list.hidden = false;
    document.body.classList.remove('in-game');
    renderList();
  }

  function loop(now) {
    if (!current) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    current.tick(dt);
    const cv = document.getElementById('gameCanvas');
    if (!cv) return;
    const g = cv.getContext('2d');
    g.imageSmoothingEnabled = false;
    current.paint(g);
    raf = requestAnimationFrame(loop);
  }

  function cvPoint(e) {
    const cv = document.getElementById('gameCanvas');
    const r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * CW, y: (e.clientY - r.top) / r.height * CH };
  }

  function setup() {
    const cv = document.getElementById('gameCanvas');
    if (!cv) return;
    cv.addEventListener('pointerdown', e => {
      if (!current) return;
      const p = cvPoint(e);
      if (current.tap) current.tap(p.x, p.y);
      IVC.Audio.unlock();
    });
    cv.addEventListener('pointermove', e => {
      if (!current) return;
      const p = cvPoint(e);
      if (current.hover) current.hover(p.x, p.y);
      if (current.move && (e.buttons || e.pointerType === 'touch')) current.move(p.x, p.y);
    });
    const release = () => { if (current && current.up) current.up(); };
    cv.addEventListener('pointerup', release);
    cv.addEventListener('pointercancel', release);
    cv.addEventListener('pointerleave', release);
    window.addEventListener('keydown', e => {
      if (!current || !current.key) return;
      current.key(e.key.toLowerCase());
    });
    const back = document.getElementById('gameBack');
    if (back) back.onclick = () => close();
    const re = document.getElementById('gameRestart');
    if (re) re.onclick = () => { if (activeId) open(activeId); };
  }

  IVC.Games = {
    GAMES, renderList, open, close, setup, preview,
    setScore(txt) { const el = document.getElementById('gameScore'); if (el) el.textContent = txt; },
    get active() { return activeId; }
  };
})(window.IVC);
