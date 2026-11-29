/* ═══════════════════════════════════════════════════════════════
   GAMES — Seal Match · Drain Logic · Weight of Trade · Lothal Sail · ASI Dig · Pot Smash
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
  function diffIdx() { const d = Number(IVC.Settings && IVC.Settings.get('gameDifficulty')); return d === 0 || d === 2 ? d : 1; }
  const bkey = id => id + (diffIdx() !== 1 ? ':d' + diffIdx() : '');
  function bestOf(id) { return IVC.Progress.best(bkey(id)); }
  function saveBest(id, value, lower) {
    const better = IVC.Progress.setBest(bkey(id), { value, lowerIsBetter: !!lower });
    if (better) IVC.UI.toast('New best · ' + value, 'score');
    return better;
  }

  /* ═════════════ 1. SEAL MATCH ═════════════ */
  function SealMatch() {
    const D = diffIdx();
    const kinds = ['unicorn', 'bull', 'elephant', 'tiger', 'rhino', 'pashupati', 'fish', 'script'].slice(0, [4, 6, 8][D]);
    let peek = 0;
    const art = {};
    kinds.forEach(k => { art[k] = PX.seal(k, 140); });
    let cards = [], moves = 0, up = [], lock = false, done = false, t = 0;
    function reset() {
      cards = [];
      kinds.forEach(k => { cards.push({ k, s: 'down' }); cards.push({ k, s: 'down' }); });
      for (let i = cards.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [cards[i], cards[j]] = [cards[j], cards[i]]; }
      moves = 0; up = []; lock = false; done = false; t = 0;
      peek = [3.2, 1.5, 0][D];                       // easier boards let you memorise the seals first
      if (peek > 0) { cards.forEach(c => { c.s = 'up'; }); lock = true; }
      IVC.Games.setScore('MOVES 0');
    }
    reset();
    const G = { cols: 4, rows: kinds.length * 2 / 4, cw: 150, ch: [150, 130, 104][D], gap: 14 };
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
      tick(dt) {
        t += dt;
        if (peek > 0) { peek -= dt; if (peek <= 0) { cards.forEach(c => { if (c.s === 'up') c.s = 'down'; }); lock = false; IVC.Audio.play('tap'); } }
      },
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
            const AS = Math.min(108, G.ch - 16);
            g.drawImage(im, p.x + (G.cw - AS) / 2, p.y + (G.ch - AS) / 2 + lift, AS, AS);
          }
        }
        if (peek > 0) text(g, 'MEMORISE THE SEALS · ' + Math.ceil(peek), CW / 2, 24, 15, '#f0c96a', 'center', '800');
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
    const D = diffIdx(), size = [4, 5, 6][D], cell = [92, 78, 66][D], gap = 4;
    const x0 = (CW - (size * cell + (size - 1) * gap)) / 2;
    const y0 = (CH - (size * cell + (size - 1) * gap)) / 2 - 4;
    let grid = [], level = 1, moves = 0, connected = new Set(), solved = false, t = 0, flash = 0;
    let pathCells = [], par = 0, idleT = 0;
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
      pathCells = path.slice(); idleT = 0;
      par = path.reduce((a, q) => a + ((4 - grid[q[1]][q[0]].rot) % 4), 0);
      moves = 0; solved = false; flash = 0;
      compute();
      IVC.Games.setScore('LEVEL ' + level + ' · MOVES ' + moves + ' / PAR ' + par);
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
          moves++; idleT = 0;
          IVC.Audio.play('tap');
          compute();
          IVC.Games.setScore('LEVEL ' + level + ' · MOVES ' + moves + ' / PAR ' + par);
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
      const kk = cell / 78;
      const col = wet ? '#2f7580' : '#8c8370';
      const hi = wet ? '#6ab5b8' : '#a9a08a';
      const half = cell / 2 - 6;
      // base disc
      disc(g, cx, cy, 9 * kk, wet ? '#3f8f9a' : '#6f6858');
      disc(g, cx, cy, 6 * kk, wet ? '#6ab5b8' : '#a9a08a');
      const arms = [];
      if (m & N) arms.push([0, -1]);
      if (m & E) arms.push([1, 0]);
      if (m & S) arms.push([0, 1]);
      if (m & W) arms.push([-1, 0]);
      arms.forEach(a => {
        const ex = cx + a[0] * half, ey = cy + a[1] * half;
        g.strokeStyle = col; g.lineWidth = 16 * kk; g.lineCap = 'butt';
        g.beginPath(); g.moveTo(cx, cy); g.lineTo(ex, ey); g.stroke();
        g.strokeStyle = hi; g.lineWidth = 6 * kk;
        g.beginPath(); g.moveTo(cx, cy); g.lineTo(ex, ey); g.stroke();
      });
    }
    return {
      tick(dt) { t += dt; idleT += dt; if (flash > 0) flash = Math.max(0, flash - dt * 1.6); },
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
        if (D === 0 && idleT > 6 && !solved) {          // easy mode: after a pause, the next wrong pipe glows
          const wrong = c => { const m = c.m, sym = m === (N | S) || m === (E | W); return sym ? c.rot % 2 !== 0 : c.rot !== 0; };
          const hp = pathCells.find(q => wrong(grid[q[1]][q[0]]));
          if (hp) {
            const hx = x0 + hp[0] * (cell + gap), hy = y0 + hp[1] * (cell + gap);
            g.strokeStyle = 'rgba(240,201,106,' + (0.5 + Math.sin(t * 6) * 0.4) + ')'; g.lineWidth = 3;
            rr(g, hx - 2, hy - 2, cell + 4, cell + 4, 9); g.stroke();
            text(g, 'TRY THIS ONE', hx + cell / 2, hy - 6, 9, '#f0c96a', 'center', '700');
          }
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
    let target = 0, picked = [], rounds = 0, totalRounds = [5, 6, 8][diffIdx()], start = 0, running = false, done = false, t = 0, msg = '', msgT = 0;
    const bw = 74, bh = 60, gap = 14;
    const x0 = (CW - (WTS.length * bw + (WTS.length - 1) * gap)) / 2;
    const y0 = 366;
    function newRound() {
      { const lo = [3, 3, 24][diffIdx()], hi = [40, 122, 127][diffIdx()]; target = lo + Math.floor(Math.random() * (hi - lo + 1)); }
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
            if (diffIdx() === 2) { start -= 1500; msg = 'TOO HEAVY · +1.5 s'; }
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
        if (diffIdx() === 0 && s < target) text(g, 'needs ' + (target - s) + ' more', cx + 170, 142, 12, '#8fd0cd', 'center', '600');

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
          text(g, 'ALL ' + totalRounds + ' BALANCED', CW / 2, 340, 22, '#f0c96a', 'center', '800');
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
    const DL = diffIdx(), LV = [4, 3, 2][DL], SP0 = [78, 92, 108][DL], ROCKP = [0.5, 0.66, 0.78][DL], SPMIN = [0.46, 0.34, 0.27][DL], SPG = [1.8, 2.2, 2.8][DL];
    function reset() {
      boat = { x: CW / 2, y: 380, tx: CW / 2, w: 34 };
      rocks = []; cargo = []; t = 0; spawn = 0; speed = SP0; lives = LV; score = 0;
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
      speed = SP0 + score * SPG;
      boat.x += (boat.tx - boat.x) * Math.min(1, dt * 7);
      spawn -= dt;
      if (spawn <= 0) {
        spawn = Math.max(SPMIN, 0.85 - score * 0.012);
        const lane = 78 + Math.random() * (CW - 156);
        if (Math.random() < ROCKP) rocks.push({ x: lane, y: -40, w: 26 + Math.random() * 18, h: 22 + Math.random() * 14, rot: Math.random() * 6 });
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
      { id: 'gpr', ico: '📡', name: 'GPR', key: '5', max: [6, 4, 2][diffIdx()], hint: 'ground radar · reveals the buried plan' },
      { id: 'jcb', ico: '🚜', name: 'JCB', key: '6', max: [4, 3, 2][diffIdx()], hint: '3×3, two layers · shatters finds' }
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
          if (mode === 'smash' || (mode === 'risky' && Math.random() < [0.3, 0.55, 0.75][diffIdx()])) breakFind(cell);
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

  /* ═════════════ 6. POT SMASH — a Harappan potter's breakout ═════════════ */
  function PotSmash() {
    // vessel types after the Harappan ceramic repertoire: storage jars, lidded urns, dish-on-stand, goblets, small pots, painted vases
    const TYPES = {
      J: { name: 'Storage jar', hp: 2, pts: 30, w: 54, h: 46, fact: 'Big ovoid storage jars held grain and water. Many were made on a fast wheel and fired in updraught kilns.' },
      U: { name: 'Lidded urn', hp: 2, pts: 40, w: 52, h: 48, fact: 'Lidded urns with black-on-red painting are a hallmark of Harappan pottery. Some held burials.' },
      D: { name: 'Dish-on-stand', hp: 1, pts: 20, w: 56, h: 46, fact: 'Dish-on-stand vessels are thought to be offering or serving stands. They break very easily.' },
      G: { name: 'Goblet', hp: 1, pts: 10, w: 30, h: 46, fact: 'Tall, pointed-base goblets are found by the thousand at Mohenjo-daro. They may have been disposable cups.' },
      P: { name: 'Small pot', hp: 1, pts: 10, w: 40, h: 36, fact: 'Small round pots held oils, pigments and perfumed pastes. Some stood in house courtyards.' },
      V: { name: 'Painted vase', hp: 2, pts: 40, w: 34, h: 50, fact: 'Tall vases were painted with leaf scales and intersecting circles in black pigment on a red slip.' }
    };
    const LEVELS = [
      ['..V.UU.V..', '.JJPPPPJJ.', 'GDGDGDGDGD', 'PPPPPPPPPP'],
      ['UVUVUVUVUV', '.JJ.PP.JJ.', 'DGDGDGDGDG', '.PPPPPPPP.', '..GG..GG..'],
      ['JUJUJUJUJU', 'VDVDVDVDVD', 'JPJPJPJPJP', 'UGUGUGUGUG', '.DDDDDDDD.']
    ];
    const PU = { wide: { col: '#e0714f', name: 'CARNELIAN · WIDE CART', t: 11 }, axe: { col: '#d8a94a', name: 'COPPER AXE · SMASH THROUGH', t: 7 }, life: { col: '#58c9b5', name: 'SEAL · EXTRA LIFE', t: 0 } };
    const CELLW = 64, CELLH = 56, OX = 40, OY = 64;
    const PD = diffIdx(), LIVES0 = [4, 3, 2][PD], SPD = [0.88, 1, 1.18][PD], PW = [112, 96, 82][PD], DROP = [0.3, 0.2, 0.12][PD];
    let pots = [], ball, paddle, shards = [], dust = [], drops = [], texts = [];
    let level = 0, score = 0, lives = 3, combo = 1, state = 'ready', shake = 0, flashFact = '', factT = 0;
    let wideT = 0, axeT = 0, seen = {}, t = 0, hits = 0, broke = 0;
    let target = 360;

    function build(lv) {
      pots = [];
      LEVELS[lv].forEach((row, r) => {
        for (let c = 0; c < row.length; c++) {
          const k = row[c];
          if (k === '.') continue;
          const ty = TYPES[k];
          pots.push({ k, c, r, x: OX + c * CELLW + CELLW / 2, y: OY + r * CELLH + CELLH / 2, w: ty.w, h: ty.h, hp: ty.hp, max: ty.hp, flash: 0, wob: Math.random() * 6 });
        }
      });
    }
    function resetBall() {
      ball = { x: paddle.x, y: paddle.y - 14, vx: 0, vy: 0, r: 7, trail: [] };
      state = 'ready';
    }
    function reset() {
      level = 0; score = 0; lives = LIVES0; combo = 1; shards = []; dust = []; drops = []; texts = []; seen = {}; wideT = 0; axeT = 0; hits = 0; broke = 0;
      paddle = { x: 360, y: 452, w: PW, h: 12 };
      target = 360;
      build(0); resetBall(); updateScore();
    }
    function updateScore() {
      IVC.Games.setScore('SCORE ' + score + ' · LEVEL ' + (level + 1) + '/' + LEVELS.length + ' · ' + '♥'.repeat(Math.max(0, lives)));
    }
    function speed() { return Math.min(540 * SPD, (330 + level * 40 + hits * 1.2) * SPD); }
    function launch() {
      if (state !== 'ready') return;
      state = 'play';
      const a = -Math.PI / 2 + (Math.random() - 0.5) * 0.5, s = speed();
      ball.vx = Math.cos(a) * s; ball.vy = Math.sin(a) * s;
      IVC.Audio.play('tock');
    }
    function say(txt) { flashFact = txt; factT = 5; }

    function breakPot(p) {
      const ty = TYPES[p.k];
      pots.splice(pots.indexOf(p), 1);
      score += ty.pts * combo; combo = Math.min(8, combo + 1); broke++; shake = Math.max(shake, ty.hp > 1 ? 0.4 : 0.22);
      IVC.Audio.play('shatter');
      const cols = p.k === 'U' || p.k === 'V' ? ['#c0623e', '#9a4a2e', '#2a1810', '#d9805a'] : ['#d9b183', '#c28d62', '#a8714a', '#ecd0a4'];
      for (let i = 0; i < 16; i++) {
        const a = Math.random() * Math.PI * 2, sp = 90 + Math.random() * 220;
        shards.push({ x: p.x + (Math.random() - 0.5) * p.w * 0.7, y: p.y + (Math.random() - 0.5) * p.h * 0.7, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 120, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 14, s: 4 + Math.random() * 7, c: cols[i % cols.length], a: 1 });
      }
      for (let i = 0; i < 8; i++) dust.push({ x: p.x, y: p.y + p.h / 3, vx: (Math.random() - 0.5) * 90, vy: -20 - Math.random() * 50, r: 4 + Math.random() * 7, a: 0.5 });
      texts.push({ x: p.x, y: p.y - 8, s: '+' + ty.pts * (combo - 1 > 0 ? combo - 1 : 1), a: 1 });
      if (!seen[p.k]) { seen[p.k] = 1; say(ty.name.toUpperCase() + ' — ' + ty.fact); }
      if (Math.random() < DROP) {
        const kinds = ['wide', 'wide', 'axe', 'axe', 'life'];
        drops.push({ x: p.x, y: p.y, kind: kinds[Math.floor(Math.random() * kinds.length)], t: 0 });
      }
      updateScore();
    }

    function hitPot(p, axe) {
      p.flash = 1;
      p.hp -= axe ? 3 : 1;
      if (p.hp <= 0) { breakPot(p); return true; }
      IVC.Audio.play('crack'); score += 5; updateScore();
      return false;
    }

    function tickBall(dt) {
      const b = ball;
      b.trail.push({ x: b.x, y: b.y }); if (b.trail.length > 9) b.trail.shift();
      b.x += b.vx * dt; b.y += b.vy * dt;
      if (b.x < b.r) { b.x = b.r; b.vx = Math.abs(b.vx); IVC.Audio.play('tap'); }
      if (b.x > 720 - b.r) { b.x = 720 - b.r; b.vx = -Math.abs(b.vx); IVC.Audio.play('tap'); }
      if (b.y < b.r + 36) { b.y = b.r + 36; b.vy = Math.abs(b.vy); IVC.Audio.play('tap'); }
      // paddle
      const pw = paddle.w / 2;
      if (b.vy > 0 && b.y + b.r >= paddle.y && b.y - b.r <= paddle.y + paddle.h && b.x > paddle.x - pw - 4 && b.x < paddle.x + pw + 4) {
        const off = (b.x - paddle.x) / pw, a = -Math.PI / 2 + off * 1.05, s = speed();
        b.vx = Math.cos(a) * s; b.vy = Math.sin(a) * s; b.y = paddle.y - b.r - 0.5;
        combo = 1; hits++; IVC.Audio.play('tock');
        for (let i = 0; i < 3; i++) dust.push({ x: b.x, y: paddle.y, vx: (Math.random() - 0.5) * 60, vy: -20 - Math.random() * 30, r: 3 + Math.random() * 3, a: 0.4 });
      }
      // pots
      for (const p of pots) {
        const dx = b.x - p.x, dy = b.y - p.y, hw = p.w / 2 + b.r - 2, hh = p.h / 2 + b.r - 2;
        if (Math.abs(dx) < hw && Math.abs(dy) < hh) {
          const axe = axeT > 0;
          const px2 = hw - Math.abs(dx), py2 = hh - Math.abs(dy);
          const broke2 = hitPot(p, axe);
          if (!axe || !broke2) {
            if (px2 < py2) b.vx = (dx > 0 ? 1 : -1) * Math.abs(b.vx); else b.vy = (dy > 0 ? 1 : -1) * Math.abs(b.vy);
          }
          if (!broke2) IVC.Audio.play('clay');
          break;
        }
      }
      if (b.y > 500) {
        lives--; combo = 1; IVC.Audio.play('lose'); shake = 0.5; updateScore();
        if (lives <= 0) { state = 'over'; saveBest('pots', score, false); IVC.Audio.play('error'); }
        else resetBall();
      }
      if (!pots.length) {
        if (level + 1 >= LEVELS.length) { state = 'won'; saveBest('pots', score, false); IVC.Audio.play('success'); IVC.UI.toast('Master Potter · ' + score + ' points', 'score'); }
        else { level++; build(level); resetBall(); drops = []; IVC.Audio.play('success'); say('LEVEL ' + (level + 1) + ' — the kiln is loaded again.'); updateScore(); }
      }
    }

    function tick(dt) {
      t += dt;
      paddle.x += (Math.max(paddle.w / 2, Math.min(720 - paddle.w / 2, target)) - paddle.x) * Math.min(1, dt * 22);
      const wantW = wideT > 0 ? PW * 1.55 : PW;
      paddle.w += (wantW - paddle.w) * Math.min(1, dt * 8);
      if (wideT > 0) wideT -= dt;
      if (axeT > 0) axeT -= dt;
      if (shake > 0) shake = Math.max(0, shake - dt * 2.4);
      if (factT > 0) factT -= dt;
      if (state === 'ready') { ball.x = paddle.x; ball.y = paddle.y - 14; }
      else if (state === 'play') tickBall(dt);
      pots.forEach(p => { if (p.flash > 0) p.flash = Math.max(0, p.flash - dt * 5); });
      shards.forEach(s => { s.x += s.vx * dt; s.y += s.vy * dt; s.vy += 900 * dt; s.rot += s.vr * dt; s.a -= dt * 0.7; });
      shards = shards.filter(s => s.a > 0 && s.y < 520);
      dust.forEach(d => { d.x += d.vx * dt; d.y += d.vy * dt; d.a -= dt * 0.9; d.r += dt * 8; });
      dust = dust.filter(d => d.a > 0);
      texts.forEach(x => { x.y -= 30 * dt; x.a -= dt * 1.1; });
      texts = texts.filter(x => x.a > 0);
      drops.forEach(d => { d.y += 130 * dt; d.t += dt; });
      drops = drops.filter(d => {
        if (d.y > paddle.y - 6 && d.y < paddle.y + 18 && Math.abs(d.x - paddle.x) < paddle.w / 2 + 10) {
          const pu = PU[d.kind];
          if (d.kind === 'wide') wideT = pu.t; else if (d.kind === 'axe') axeT = pu.t; else { lives = Math.min(5, lives + 1); updateScore(); }
          score += 25; say(pu.name); IVC.Audio.play('powerup'); updateScore();
          return false;
        }
        return d.y < 500;
      });
    }

    /* ── drawing the clay ── */
    function body(g, x, y, rx, ry, c1, c2) {
      const gr = g.createLinearGradient(x - rx, 0, x + rx, 0);
      gr.addColorStop(0, c1); gr.addColorStop(0.45, c2); gr.addColorStop(1, c1);
      g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); g.fill();
    }
    function drawPot(g, p) {
      const x = p.x + Math.sin(t * 1.3 + p.wob) * 0.4, y = p.y, k = p.k;
      g.save();
      g.fillStyle = 'rgba(30,14,6,.28)'; g.beginPath(); g.ellipse(x + 2, y + p.h / 2 - 1, p.w * 0.42, 3.4, 0, 0, 7); g.fill();
      const buff = ['#e3bf92', '#c99a6c'], red = ['#c9663f', '#9a4a2e'];
      if (k === 'J') {
        body(g, x, y + 4, 23, 20, buff[0], buff[1]);
        g.fillStyle = buff[1]; g.fillRect(x - 8, y - 20, 16, 8); body(g, x, y - 20, 10, 3.4, '#e8c99c', '#d3a874');
        g.strokeStyle = 'rgba(80,40,16,.25)'; g.lineWidth = 1.2; g.beginPath(); g.ellipse(x, y + 4, 23, 7, 0, 0, Math.PI); g.stroke();
      } else if (k === 'U') {
        body(g, x, y + 5, 22, 18, red[0], red[1]);
        g.fillStyle = '#2a1810'; g.fillRect(x - 21, y - 2, 42, 3); g.fillRect(x - 20, y + 9, 40, 2);
        g.fillStyle = 'rgba(30,14,6,.55)'; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(x + i * 6, y + 3); g.lineTo(x + i * 6 + 3, y + 8); g.lineTo(x + i * 6 - 3, y + 8); g.fill(); }
        g.fillStyle = red[1]; g.beginPath(); g.ellipse(x, y - 11, 15, 8, 0, Math.PI, 0); g.fill(); g.fillStyle = '#e6c39a'; g.fillRect(x - 3, y - 22, 6, 5);
      } else if (k === 'D') {
        body(g, x, y - 14, 26, 6, '#ecd0a4', '#cfa676');
        g.fillStyle = '#d6ad7c'; g.fillRect(x - 3, y - 10, 6, 24);
        body(g, x, y + 17, 12, 4, '#d9b183', '#b58558');
      } else if (k === 'G') {
        g.fillStyle = buff[0]; g.beginPath(); g.moveTo(x - 14, y - 22); g.lineTo(x + 14, y - 22); g.lineTo(x + 7, y + 20); g.lineTo(x - 7, y + 20); g.closePath(); g.fill();
        g.fillStyle = 'rgba(70,35,12,.22)'; g.fillRect(x + 3, y - 20, 8, 40);
        body(g, x, y - 22, 14, 3, '#f0d6aa', '#d6ae80');
      } else if (k === 'P') {
        body(g, x, y + 3, 19, 15, buff[0], buff[1]);
        g.fillStyle = buff[1]; g.fillRect(x - 7, y - 14, 14, 5); body(g, x, y - 14, 8.5, 2.8, '#ecd0a4', '#d3a874');
      } else {
        g.fillStyle = red[0]; g.beginPath(); g.moveTo(x - 7, y - 19); g.quadraticCurveTo(x - 20, y + 2, x - 11, y + 24); g.lineTo(x + 11, y + 24); g.quadraticCurveTo(x + 20, y + 2, x + 7, y - 19); g.closePath(); g.fill();
        g.fillStyle = 'rgba(30,14,6,.5)'; g.fillRect(x - 15, y, 30, 3); g.fillRect(x - 12, y + 12, 24, 2);
        for (let i = -2; i <= 2; i++) { g.beginPath(); g.moveTo(x + i * 5, y + 4); g.lineTo(x + i * 5 + 2.5, y + 9); g.lineTo(x + i * 5 - 2.5, y + 9); g.fill(); }
        g.fillStyle = red[1]; g.beginPath(); g.ellipse(x, y - 21, 8, 4, 0, Math.PI, 0); g.fill(); g.fillRect(x - 1.5, y - 28, 3, 6);
      }
      // outline + cracks when damaged
      if (p.hp < p.max) {
        g.strokeStyle = 'rgba(20,8,2,.8)'; g.lineWidth = 1.6; g.beginPath();
        g.moveTo(x - 4, y - 14); g.lineTo(x + 1, y - 5); g.lineTo(x - 3, y + 2); g.lineTo(x + 3, y + 11); g.moveTo(x + 1, y - 5); g.lineTo(x + 9, y - 2); g.stroke();
      }
      if (p.flash > 0) { g.globalAlpha = p.flash * 0.6; g.fillStyle = '#fff'; g.fillRect(x - p.w / 2, y - p.h / 2, p.w, p.h); g.globalAlpha = 1; }
      g.restore();
    }

    function paint(g) {
      const W = 720, H = 480;
      g.save();
      if (shake > 0) g.translate((Math.random() - 0.5) * shake * 12, (Math.random() - 0.5) * shake * 12);
      // workshop wall: mud-brick courses and shelves
      const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, '#3a2518'); bg.addColorStop(1, '#241509');
      g.fillStyle = bg; g.fillRect(-20, -20, W + 40, H + 40);
      g.fillStyle = 'rgba(255,220,170,.05)';
      for (let r = 0; r < 14; r++) for (let c = 0; c < 9; c++) g.fillRect(c * 84 + (r % 2) * 42, 36 + r * 32, 80, 28);
      g.fillStyle = '#6b4a2c'; for (let r = 0; r < LEVELS[level].length; r++) { g.fillRect(OX - 6, OY + r * CELLH + CELLH - 6, 10 * CELLW + 12, 6); g.fillStyle = 'rgba(0,0,0,.28)'; g.fillRect(OX - 6, OY + r * CELLH + CELLH, 10 * CELLW + 12, 4); g.fillStyle = '#6b4a2c'; }
      // header
      g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, W, 34);
      text(g, 'POT SMASH · ' + (['THE FIRST KILN', 'MARKET DAY', 'THE GREAT FIRING'][level] || ''), 18, 22, 12, '#f0c96a', 'left', '700');
      text(g, 'SCORE ' + score, W - 18, 22, 12, '#f2e4c6', 'right', '700');
      if (combo > 1 && state === 'play') text(g, '×' + combo + ' COMBO', W / 2, 22, 12, '#e0714f', 'center', '800');
      // pots
      pots.forEach(p => drawPot(g, p));
      // falling gifts
      drops.forEach(d => {
        const pu = PU[d.kind];
        g.fillStyle = pu.col; g.beginPath(); g.arc(d.x, d.y, 8 + Math.sin(d.t * 10) * 1, 0, 7); g.fill();
        g.strokeStyle = '#fff6e2'; g.lineWidth = 1.6; g.stroke();
        g.fillStyle = '#fff6e2'; g.font = '700 9px "Courier New", monospace'; g.textAlign = 'center';
        g.fillText(d.kind === 'wide' ? '↔' : d.kind === 'axe' ? '⚒' : '♥', d.x, d.y + 3); g.textAlign = 'start';
      });
      // paddle: a wooden cart with wheels
      const px0 = paddle.x - paddle.w / 2;
      g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(px0 + 3, paddle.y + 14, paddle.w, 4);
      const pg = g.createLinearGradient(0, paddle.y, 0, paddle.y + paddle.h);
      pg.addColorStop(0, wideT > 0 ? '#e0714f' : '#b98558'); pg.addColorStop(1, wideT > 0 ? '#a8432c' : '#7a5232');
      g.fillStyle = pg; rr(g, px0, paddle.y, paddle.w, paddle.h, 4); g.fill();
      g.fillStyle = 'rgba(255,255,255,.2)'; g.fillRect(px0 + 3, paddle.y + 2, paddle.w - 6, 2);
      g.strokeStyle = '#3a2410'; g.lineWidth = 2;
      [px0 + 14, px0 + paddle.w - 14].forEach(wx => { g.beginPath(); g.arc(wx, paddle.y + paddle.h + 3, 6, 0, 7); g.stroke(); g.beginPath(); g.moveTo(wx - 6, paddle.y + paddle.h + 3); g.lineTo(wx + 6, paddle.y + paddle.h + 3); g.stroke(); });
      // ball: a river-stone (a copper axe glows when active)
      if (ball) {
        ball.trail.forEach((q, i) => { g.globalAlpha = i / 18; g.fillStyle = axeT > 0 ? '#f0c96a' : '#d8c8aa'; g.beginPath(); g.arc(q.x, q.y, ball.r * (i / 10), 0, 7); g.fill(); });
        g.globalAlpha = 1;
        const bgd = g.createRadialGradient(ball.x - 2, ball.y - 2, 1, ball.x, ball.y, ball.r + 1);
        bgd.addColorStop(0, axeT > 0 ? '#ffe9a8' : '#efe6d2'); bgd.addColorStop(1, axeT > 0 ? '#d8a94a' : '#8d8470');
        g.fillStyle = bgd; g.beginPath(); g.arc(ball.x, ball.y, ball.r, 0, 7); g.fill();
        g.strokeStyle = 'rgba(20,10,4,.7)'; g.lineWidth = 1.3; g.stroke();
      }
      // shards, dust, floating scores
      shards.forEach(s => { g.save(); g.translate(s.x, s.y); g.rotate(s.rot); g.globalAlpha = Math.max(0, s.a); g.fillStyle = s.c; g.beginPath(); g.moveTo(-s.s, -s.s * 0.5); g.lineTo(s.s, -s.s * 0.2); g.lineTo(s.s * 0.2, s.s * 0.7); g.closePath(); g.fill(); g.strokeStyle = 'rgba(20,8,2,.6)'; g.lineWidth = 1; g.stroke(); g.restore(); });
      g.globalAlpha = 1;
      dust.forEach(d => { g.globalAlpha = Math.max(0, d.a); g.fillStyle = '#c7a780'; g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.fill(); });
      g.globalAlpha = 1;
      texts.forEach(x => { g.globalAlpha = Math.max(0, x.a); text(g, x.s, x.x, x.y, 13, '#f0c96a', 'center', '800'); });
      g.globalAlpha = 1;
      g.restore();
      // footer: power-up timers, fact ticker, hearts
      if (wideT > 0) text(g, 'WIDE CART ' + Math.ceil(wideT) + 's', 18, 468, 10, '#e0714f', 'left', '700');
      if (axeT > 0) text(g, 'COPPER AXE ' + Math.ceil(axeT) + 's', wideT > 0 ? 130 : 18, 468, 10, '#f0c96a', 'left', '700');
      text(g, '♥'.repeat(Math.max(0, lives)), W - 18, 468, 14, '#e0714f', 'right', '700');
      if (factT > 0) {
        const a = Math.min(1, factT);
        g.globalAlpha = a; g.fillStyle = 'rgba(8,4,2,.78)'; g.fillRect(24, 400, W - 48, 34);
        g.font = '600 11px "Outfit", system-ui, sans-serif'; g.fillStyle = '#f2e4c6'; g.textAlign = 'center';
        wrapText(g, flashFact, W / 2, 415, W - 72, 13);
        g.textAlign = 'start'; g.globalAlpha = 1;
      }
      if (state === 'ready') text(g, level === 0 && score === 0 ? 'MOVE THE CART · TAP OR PRESS SPACE TO LAUNCH' : 'TAP TO LAUNCH', W / 2, 380, 12, '#f2e4c6', 'center', '700');
      if (state === 'over' || state === 'won') {
        g.fillStyle = 'rgba(8,4,2,.74)'; g.fillRect(0, 0, W, H);
        text(g, state === 'won' ? 'MASTER POTTER' : 'THE KILN IS COLD', W / 2, 200, 34, state === 'won' ? '#f0c96a' : '#e0714f', 'center', '800');
        text(g, score + ' points · ' + broke + ' vessels broken', W / 2, 240, 14, '#f2e4c6', 'center', '600');
        text(g, 'Tap to play again', W / 2, 282, 12, '#8fa3b8', 'center', '500');
      }
    }
    function wrapText(g, str, x, y, maxW, lh) {
      const words = str.split(' '); let line = '', yy = y - (str.length > 120 ? 6 : 0);
      words.forEach(w => { const test = line + w + ' '; if (g.measureText(test).width > maxW && line) { g.fillText(line.trim(), x, yy); line = w + ' '; yy += lh; } else line = test; });
      g.fillText(line.trim(), x, yy);
    }

    function setTarget(x) { target = x; }
    function tap(x) {
      setTarget(x);
      if (state === 'over' || state === 'won') { reset(); return; }
      launch();
    }
    function key(k) {
      if (k === ' ' || k === 'enter') { if (state === 'over' || state === 'won') reset(); else launch(); }
      if (k === 'arrowleft' || k === 'a') target = Math.max(0, paddle.x - 60);
      if (k === 'arrowright' || k === 'd') target = Math.min(720, paddle.x + 60);
      if (k === 'r') reset();
    }
    reset();
    return { tick, paint, tap: (x, y) => tap(x), move: (x) => setTarget(x), hover: (x) => setTarget(x), key };
  }

  /* ═════════════ LIST + CARDS ═════════════ */
  const GAMES = [
    {
      id: 'seal', title: 'Seal Match', diffNote: ['4 pairs · cards stay face-up for 3 s', '6 pairs · a short 1.5 s peek', '8 pairs on a 4×4 board · no peek'], tag: 'MEMORY · 2 MIN',
      blurb: 'Six seal motifs, twelve cards. The Indus put animals on their seals — match the pairs before the archaeologist does.',
      help: 'Tap two cards. Matching seals stay face-up. Fewest moves wins.',
      fact: 'The one-horned “unicorn” appears on roughly 60–65% of Indus seals. It is probably a stylised bovid seen in strict profile.',
      make: SealMatch
    },
    {
      id: 'drain', title: 'Drain Logic', diffNote: ['4×4 grid · a hint glows after 6 s idle', '5×5 grid', '6×6 grid · tight pipes'], tag: 'PUZZLE · 5×5',
      blurb: 'Rotate stone channels until water runs from the source to the outlet. Mohenjo-daro had covered drains under its streets.',
      help: 'Tap a tile to rotate it 90°. Water fills any channel connected to the source.',
      fact: 'Mohenjo-daro’s drains ran beneath the streets with inspection holes, on gradients calculated to keep water moving.',
      make: DrainLogic
    },
    {
      id: 'weights', title: 'Weight of Trade', diffNote: ['5 rounds · small loads · shows what is missing', '6 rounds', '8 rounds · heavy loads · +1.5 s per overload'], tag: 'NUMBERS · 6 ROUNDS',
      blurb: 'Balance the merchant’s goods using the Indus binary weight series. Six rounds, one stopwatch.',
      help: 'Tap weights to add them. Match the target exactly. Each weight can be used once per round.',
      fact: 'Indus weights follow 1, 2, 4, 8, 16, 32, 64, with a base unit of about 13.6 g — the same from Gujarat to Afghanistan.',
      make: WeightGame
    },
    {
      id: 'lothal', title: 'Lothal Sail', diffNote: ['4 hulls · a calm river', '3 hulls', '2 hulls · a fast current'], tag: 'ARCADE · ENDLESS',
      blurb: 'Take a cargo boat out of Lothal’s dockyard. Dodge rocks, gather carnelian and pots, keep the hull in one piece.',
      help: 'Drag on the canvas or use ← → / A D. Beads are worth 2, pots 1. Three hulls.',
      fact: 'Lothal’s basin is usually read as a dockyard, linked to the Sabarmati by a channel. Its workshops exported carnelian beads to Mesopotamia.',
      make: LothalSail
    },
    {
      id: 'dig', title: 'ASI Excavation', diffNote: ['6 radar · 4 JCB · sturdy finds', '4 radar · 3 JCB', '2 radar · 2 JCB · fragile finds'], tag: 'DIG · 6 TOOLS · 112 SQUARES',
      blurb: 'A whole city lies buried under this mound. Dig it out with shovel, trowel, brush, sieve, ground radar and a JCB — but a careless bucket shatters what the Harappans left behind.',
      help: 'Pick a tool below the trench (keys 1–6) and tap or drag. Shovel: fast 2×2 but may crack finds. Trowel: slow and safe. Brush: record a find once it shows. Sieve: sparkles reveal nearby finds. GPR (4 charges): ghost-plan of buried walls. JCB (3 charges): clears 3×3 instantly and shatters finds. Uncover every structure to unlock Rakhigarhi.',
      fact: 'By 2020 only about five per cent of Rakhigarhi had been excavated. The largest-known Harappan site is also one of the least understood.',
      make: DigSite
    },
    {
      id: 'pots', title: 'Pot Smash', diffNote: ['4 lives · wide cart · slow stone · more gifts', '3 lives', '2 lives · narrow cart · fast stone · few gifts'], tag: 'ARCADE · 3 LEVELS · SFX',
      blurb: 'The potter’s kiln is loaded with Harappan vessels. Bounce a river-stone off your bullock cart and smash storage jars, lidded urns, dish-on-stands and painted vases — then learn what each one was for.',
      help: 'Move the mouse, drag, or use ← → to slide the cart. Tap or press Space to launch the stone. Big jars and urns need two hits (they crack first). Catch falling gifts: carnelian widens the cart, the copper axe smashes straight through, a seal gives a life. Chain hits without touching the cart for a combo.',
      fact: 'Harappan potters used a fast wheel and updraught kilns. Black-on-red painted pottery, dish-on-stands and pointed goblets are among the most characteristic finds at Indus sites.',
      make: PotSmash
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
    } else if (id === 'pots') {
      g.fillStyle = '#2d1c10'; g.fillRect(0, 0, W, H);
      g.fillStyle = 'rgba(255,220,170,.06)'; for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) g.fillRect(c * 70 + (r % 2) * 35, 10 + r * 32, 66, 28);
      const potsDraw = [[48, 'j'], [112, 'g'], [164, 'd'], [226, 'u'], [284, 'p']];
      [70, 126, 182].forEach((yy, row) => {
        g.fillStyle = '#6b4a2c'; g.fillRect(24, yy + 26, W - 48, 5);
        potsDraw.forEach((pd, i) => {
          const x = pd[0] + (row % 2) * 12, k = ['j', 'g', 'd', 'u', 'p'][(i + row) % 5];
          g.fillStyle = k === 'u' ? '#c0623e' : '#d9b183';
          if (k === 'g') { g.beginPath(); g.moveTo(x - 9, yy - 14); g.lineTo(x + 9, yy - 14); g.lineTo(x + 4, yy + 24); g.lineTo(x - 4, yy + 24); g.fill(); }
          else if (k === 'd') { g.beginPath(); g.ellipse(x, yy - 10, 17, 5, 0, 0, 7); g.fill(); g.fillRect(x - 2, yy - 6, 4, 26); }
          else { g.beginPath(); g.ellipse(x, yy + 8, k === 'p' ? 13 : 16, k === 'p' ? 12 : 16, 0, 0, 7); g.fill(); g.fillRect(x - 5, yy - 12, 10, 8); }
        });
      });
      g.fillStyle = '#b98558'; rr(g, 130, 224, 64, 9, 3); g.fill();
      g.fillStyle = '#efe6d2'; g.beginPath(); g.arc(162, 208, 6, 0, 7); g.fill();
      g.fillStyle = '#c9b68e'; for (let i = 0; i < 7; i++) g.fillRect(228 + i * 6, 190 - i * 9, 4, 4);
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
  let paused = false, started = false, startChips = [], tex = null;

  // one shared surface texture: clay grain, a warm vignette and gilded corner brackets
  function texture() {
    if (tex) return tex;
    tex = canvas(CW, CH);
    const g = tex.getContext('2d'), id = g.createImageData(CW, CH), d = id.data;
    let sd = 1234567;
    for (let i = 0; i < d.length; i += 4) {
      sd = (sd * 1664525 + 1013904223) >>> 0;
      const r = sd / 4294967296;
      if (r < 0.28) { const dark = r < 0.14; d[i] = d[i + 1] = d[i + 2] = dark ? 0 : 255; d[i + 3] = dark ? 15 : 10; }
    }
    g.putImageData(id, 0, 0);
    const vg = g.createRadialGradient(CW / 2, CH / 2, CH * 0.42, CW / 2, CH / 2, CW * 0.62);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(8,3,0,.42)');
    g.fillStyle = vg; g.fillRect(0, 0, CW, CH);
    g.strokeStyle = 'rgba(240,201,106,.42)'; g.lineWidth = 2;
    const L = 18;
    [[8, 8, 1, 1], [CW - 8, 8, -1, 1], [8, CH - 8, 1, -1], [CW - 8, CH - 8, -1, -1]].forEach(c => {
      g.beginPath(); g.moveTo(c[0], c[1] + c[3] * L); g.lineTo(c[0], c[1]); g.lineTo(c[0] + c[2] * L, c[1]); g.stroke();
    });
    return tex;
  }

  function wrapLines(g, str, x, y, maxW, lh, maxLines) {
    const words = String(str).split(' '); let line = '', yy = y, n = 0;
    for (let i = 0; i < words.length; i++) {
      const test = line + words[i] + ' ';
      if (g.measureText(test).width > maxW && line) { g.fillText(line.trim(), x, yy); yy += lh; line = words[i] + ' '; if (++n >= maxLines) return; }
      else line = test;
    }
    g.fillText(line.trim(), x, yy);
  }
  const bestText = (id, v) => id === 'weights' ? fmtTime(v) : String(v);

  function drawStart(g, gm) {
    g.fillStyle = 'rgba(8,5,3,.8)'; g.fillRect(0, 0, CW, CH);
    const x = 110, y = 62, w = 500, h = 356;
    g.fillStyle = '#1b120c'; rr(g, x, y, w, h, 14); g.fill();
    g.strokeStyle = 'rgba(240,201,106,.55)'; g.lineWidth = 2; g.stroke();
    g.setLineDash([6, 5]); g.strokeStyle = 'rgba(240,201,106,.22)'; g.lineWidth = 1; rr(g, x + 8, y + 8, w - 16, h - 16, 10); g.stroke(); g.setLineDash([]);
    text(g, gm.tag, CW / 2, y + 38, 11, '#8fd0cd', 'center', '700');
    text(g, gm.title.toUpperCase(), CW / 2, y + 78, 30, '#f2e4c6', 'center', '800');
    g.font = '500 13px "Outfit", system-ui, sans-serif'; g.fillStyle = '#c9b68e'; g.textAlign = 'center';
    wrapLines(g, gm.blurb, CW / 2, y + 108, w - 70, 18, 4);
    g.textAlign = 'start';
    const labels = ['EASY', 'NORMAL', 'HARD'], cw2 = 112, ch2 = 34, gx = 14, x0 = CW / 2 - (3 * cw2 + 2 * gx) / 2, cy = y + 200, cur = diffIdx();
    startChips = [];
    text(g, 'DIFFICULTY', CW / 2, cy - 10, 10, '#8fa3b8', 'center', '700');
    labels.forEach((l, i) => {
      const cx = x0 + i * (cw2 + gx), on = i === cur;
      g.fillStyle = on ? '#c0623e' : 'rgba(255,255,255,.06)'; rr(g, cx, cy, cw2, ch2, 6); g.fill();
      g.strokeStyle = on ? '#f0c96a' : 'rgba(255,255,255,.2)'; g.lineWidth = on ? 2 : 1; g.stroke();
      text(g, l, cx + cw2 / 2, cy + 22, 12, on ? '#fff6e2' : '#c9b68e', 'center', '700');
      startChips.push({ d: i, x: cx, y: cy, w: cw2, h: ch2 });
    });
    if (gm.diffNote) text(g, gm.diffNote[cur], CW / 2, cy + 62, 12, '#8fd0cd', 'center', '600');
    const best = bestOf(gm.id);
    text(g, best ? 'BEST (' + labels[cur] + ')  ' + bestText(gm.id, best.value) : 'NO ' + labels[cur] + ' BEST YET', CW / 2, cy + 92, 12, '#f0c96a', 'center', '700');
    const pulse = 0.65 + Math.sin(performance.now() / 280) * 0.35;
    g.globalAlpha = pulse; text(g, 'TAP OR PRESS SPACE TO START', CW / 2, y + h - 36, 15, '#fff6e2', 'center', '800'); g.globalAlpha = 1;
    text(g, 'P  pause · R  restart', CW / 2, y + h - 16, 10, '#8fa3b8', 'center', '500');
  }
  function drawPaused(g) {
    g.fillStyle = 'rgba(8,5,3,.72)'; g.fillRect(0, 0, CW, CH);
    text(g, 'PAUSED', CW / 2, CH / 2 - 6, 40, '#f0c96a', 'center', '800');
    text(g, 'tap or press P to resume', CW / 2, CH / 2 + 28, 14, '#c9b68e', 'center', '600');
  }

  function syncTools() {
    const bar = document.getElementById('gameTools');
    if (!bar) return;
    bar.querySelectorAll('.gt-diff button').forEach(b => b.classList.toggle('on', +b.dataset.d === diffIdx()));
    const pb = document.getElementById('gtPause');
    if (pb) { pb.textContent = paused ? '▶ Resume' : '❚❚ Pause'; pb.disabled = !started; }
    const sb = document.getElementById('gtSound');
    if (sb) sb.textContent = IVC.Settings.get('sfx') ? '🔊' : '🔇';
  }
  function buildTools() {
    const stage = document.getElementById('gameStage');
    if (!stage) return;
    let bar = document.getElementById('gameTools');
    if (!bar) {
      bar = document.createElement('div'); bar.id = 'gameTools'; bar.className = 'game-tools';
      bar.innerHTML = '<div class="gt-diff" role="group" aria-label="Difficulty"><span>Difficulty</span><button type="button" data-d="0">Easy</button><button type="button" data-d="1">Normal</button><button type="button" data-d="2">Hard</button></div>' +
        '<div class="gt-btns"><button type="button" id="gtPause">❚❚ Pause</button><button type="button" id="gtSound" aria-label="Sound on or off">🔊</button><button type="button" id="gtFull" aria-label="Full screen">⛶</button></div>';
      stage.insertBefore(bar, stage.querySelector('.game-body'));
      bar.querySelectorAll('.gt-diff button').forEach(b => b.onclick = () => { if (+b.dataset.d !== diffIdx()) setDiff(+b.dataset.d); });
      document.getElementById('gtPause').onclick = () => togglePause();
      document.getElementById('gtSound').onclick = () => { IVC.Settings.set('sfx', !IVC.Settings.get('sfx')); syncTools(); };
      document.getElementById('gtFull').onclick = () => {
        const w = document.getElementById('gameCanvasWrap');
        if (document.fullscreenElement) document.exitFullscreen(); else if (w && w.requestFullscreen) w.requestFullscreen();
      };
    }
    syncTools();
  }
  function setDiff(d) { IVC.Settings.set('gameDifficulty', d); if (activeId) open(activeId); }
  function startGame() { if (started) return; started = true; paused = false; IVC.Audio.play('page'); syncTools(); }
  function togglePause() { if (!current || !started) return; paused = !paused; IVC.Audio.play('tap'); syncTools(); }

  function open(id, opts) {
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
    paused = false;
    started = !!((opts && opts.skipStart) || !IVC.Settings.get('gameIntro'));
    buildTools();
    last = performance.now();
    if (!raf) raf = requestAnimationFrame(loop);
    IVC.Audio.play('page');
    if (window.innerWidth < 900 && !(opts && opts.skipStart)) stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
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
    if (started && !paused) current.tick(dt);
    const cv = document.getElementById('gameCanvas');
    if (!cv) return;
    const g = cv.getContext('2d');
    g.imageSmoothingEnabled = false;
    current.paint(g);
    g.drawImage(texture(), 0, 0);
    if (!started) drawStart(g, current.__gm); else if (paused) drawPaused(g);
    raf = requestAnimationFrame(loop);
  }

  function cvPoint(e) {
    const cv = document.getElementById('gameCanvas');
    const r = cv.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * CW, y: (e.clientY - r.top) / r.height * CH };
  }

  function autoPause() {
    if (current && started && !paused && IVC.Settings.get('gameAutoPause')) { paused = true; syncTools(); }
  }

  function setup() {
    const cv = document.getElementById('gameCanvas');
    if (!cv) return;
    cv.addEventListener('pointerdown', e => {
      if (!current) return;
      const p = cvPoint(e);
      IVC.Audio.unlock();
      if (!started) {
        const chip = startChips.find(c => p.x > c.x && p.x < c.x + c.w && p.y > c.y && p.y < c.y + c.h);
        if (chip) { if (chip.d !== diffIdx()) setDiff(chip.d); return; }
        startGame(); return;
      }
      if (paused) { togglePause(); return; }
      if (current.tap) current.tap(p.x, p.y);
    });
    cv.addEventListener('pointermove', e => {
      if (!current || !started || paused) return;
      const p = cvPoint(e);
      if (current.hover) current.hover(p.x, p.y);
      if (current.move && (e.buttons || e.pointerType === 'touch')) current.move(p.x, p.y);
    });
    const release = () => { if (current && current.up) current.up(); };
    cv.addEventListener('pointerup', release);
    cv.addEventListener('pointercancel', release);
    cv.addEventListener('pointerleave', release);
    window.addEventListener('keydown', e => {
      if (!current) return;
      const k = e.key.toLowerCase();
      if (activeId === 'pots' && (e.key === ' ' || e.key.indexOf('Arrow') === 0)) e.preventDefault();
      if (!started) { if (k === ' ' || k === 'enter') { e.preventDefault(); startGame(); } return; }
      if (k === 'p' || k === 'escape') { togglePause(); return; }
      if (paused) { if (k === ' ' || k === 'enter') { e.preventDefault(); togglePause(); } return; }
      if (current.key) current.key(k);
    });
    document.addEventListener('visibilitychange', () => { if (document.hidden) autoPause(); });
    window.addEventListener('blur', autoPause);
    const back = document.getElementById('gameBack');
    if (back) back.onclick = () => close();
    const re = document.getElementById('gameRestart');
    if (re) re.onclick = () => { if (activeId) open(activeId, { skipStart: true }); };
  }

  IVC.Games = {
    GAMES, renderList, open, close, setup, preview, diff: diffIdx,
    setScore(txt) { const el = document.getElementById('gameScore'); if (el) el.textContent = txt; },
    get active() { return activeId; }
  };
})(window.IVC);
