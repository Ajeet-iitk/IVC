/* ═══════════════════════════════════════════════════════════════
   PIXEL — palette, primitives, seals, artefacts, people, animals
   All art is drawn procedurally. No image assets.
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  const P = {
    earth: '#b98a5e', earth2: '#a97b52', earth3: '#8f6544', earth4: '#7a5335',
    brick: '#b5623f', brick2: '#9a4f33', brick3: '#7d3f29', brick4: '#5f2f1f',
    mud: '#c9a071', mud2: '#b08a5f', mud3: '#98744e',
    street: '#c2a077', street2: '#b08f68', street3: '#9c7c58',
    water: '#3f8f9a', water2: '#2f7580', water3: '#6ab5b8', water4: '#8fd0cd',
    grass: '#8a9a5b', grass2: '#6f7f47', grass3: '#56663a',
    dry: '#c8b077', dry2: '#b39a63',
    stone: '#a9a08a', stone2: '#8c8370', stone3: '#6f6858',
    night: '#0e1626',
    skin: '#8a5a3b', skin2: '#6e452c', skin3: '#a06c48',
    cloth: '#e6d6b8', cloth2: '#c9b48c', indigo: '#3c5a7a', red: '#a8422f',
    gold: '#d8a94a', gold2: '#f0c96a',
    bronze: '#8c6a3a', bronze2: '#b08a52', bronze3: '#6d5029',
    seal: '#8e9a84', seal2: '#6f7a66', seal3: '#59634f',
    bone: '#e8dcc0', black: '#241a12', white: '#f6efdd',
    carnelian: '#b5432c', lapis: '#2e4a8a', shell: '#efe3c8'
  };

  function canvas(w, h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    return c;
  }
  function px(g, x, y, w, h, col) { g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function line(g, x1, y1, x2, y2, col, w) {
    g.strokeStyle = col; g.lineWidth = w || 1; g.lineCap = 'butt';
    g.beginPath(); g.moveTo(Math.round(x1) + .5, Math.round(y1) + .5); g.lineTo(Math.round(x2) + .5, Math.round(y2) + .5); g.stroke();
  }
  function disc(g, x, y, r, col) {
    g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
  }
  function poly(g, pts, col) {
    g.fillStyle = col; g.beginPath();
    pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
    g.closePath(); g.fill();
  }
  function rng(seed) {
    let a = (seed >>> 0) || 1;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    r = Math.max(0, Math.min(255, r + amt)); g = Math.max(0, Math.min(255, g + amt)); b = Math.max(0, Math.min(255, b + amt));
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  }

  /* ───────────── SEALS ───────────── */
  const SEAL_KINDS = ['unicorn', 'bull', 'elephant', 'tiger', 'rhino', 'pashupati', 'fish', 'script'];

  function scriptMarks(g, x, y, w, n, col, r) {
    // abstract Indus-like signs (bars, circles, U, trident)
    let cx = x;
    for (let i = 0; i < n; i++) {
      const k = Math.floor((r ? r() : Math.random()) * 6);
      const h = 5;
      if (k === 0) { px(g, cx, y, 2, h, col); }
      else if (k === 1) { px(g, cx, y, 4, 2, col); px(g, cx, y + 3, 4, 2, col); }
      else if (k === 2) { px(g, cx, y, 2, h, col); px(g, cx + 3, y, 2, h, col); px(g, cx, y + h - 1, 5, 2, col); }
      else if (k === 3) { disc(g, cx + 2, y + 3, 2.4, col); }
      else if (k === 4) { px(g, cx, y, 2, h, col); px(g, cx + 3, y, 2, h, col); px(g, cx + 5, y, 2, h, col); }
      else { px(g, cx, y + 1, 5, 2, col); px(g, cx + 2, y, 2, h, col); }
      cx += 7;
      if (cx > x + w - 5) break;
    }
  }

  function glyph(g, kind, cx, cy, s, col, col2) {
    col = col || P.seal3; col2 = col2 || P.seal3;
    const R = (x, y, w, h) => px(g, cx + x * s, cy + y * s, w * s, h * s, col);
    const L = (x1, y1, x2, y2, w) => line(g, cx + x1 * s, cy + y1 * s, cx + x2 * s, cy + y2 * s, col, (w || 1) * s);
    if (kind === 'unicorn') {
      R(-16, 0, 22, 9); R(6, -8, 5, 9); R(10, -11, 9, 7);
      L(18, -11, 26, -22, 1.4); // horn
      L(2, -1, 4, -7, 1.6); // hump
      R(-14, 9, 3, 9); R(-8, 9, 3, 9); R(2, 9, 3, 9); R(8, 9, 3, 9);
      L(-16, 2, -22, 8, 1.4); // tail
      px(g, cx + 16 * s, cy - 9 * s, 1.4 * s, 1.4 * s, col2);
    } else if (kind === 'bull') {
      R(-15, 0, 24, 10); R(8, -6, 5, 8); R(12, -9, 8, 7);
      L(12, -9, 8, -16, 1.6); L(20, -9, 24, -16, 1.6);
      L(0, -1, 3, -8, 1.8);
      R(-13, 10, 3, 8); R(-7, 10, 3, 8); R(3, 10, 3, 8); R(9, 10, 3, 8);
      L(-15, 2, -21, 9, 1.4);
    } else if (kind === 'elephant') {
      R(-14, -2, 24, 13); R(9, -6, 10, 10); R(16, -2, 4, 4);
      L(20, 2, 22, 12, 2); L(22, 12, 19, 15, 2);
      R(-11, 11, 3, 8); R(-4, 11, 3, 8); R(4, 11, 3, 8); R(10, 11, 3, 8);
      L(9, 4, 5, 15, 1.2);
      px(g, cx + 17 * s, cy - 5 * s, 1.5 * s, 1.5 * s, col2);
    } else if (kind === 'tiger') {
      R(-15, 0, 25, 9); R(9, -5, 8, 7);
      R(-10, 0, 2, 9); R(-4, 0, 2, 9); R(2, 0, 2, 9); R(7, 0, 2, 9);
      L(-15, 1, -22, -5, 1.6); L(-22, -5, -22, 2, 1.6);
      R(-12, 9, 3, 9); R(-6, 9, 3, 9); R(3, 9, 3, 9); R(9, 9, 3, 9);
    } else if (kind === 'rhino') {
      R(-14, 1, 23, 12); R(8, 0, 11, 9);
      poly(g, [[cx + 18 * s, cy - 1 * s], [cx + 24 * s, cy - 10 * s], [cx + 21 * s, cy - 1 * s]], col);
      R(-11, 12, 4, 7); R(-3, 12, 4, 7); R(5, 12, 4, 7); R(11, 12, 4, 7);
    } else if (kind === 'pashupati') {
      disc(g, cx, cy - 8 * s, 3.4 * s, col);
      L(-4, -12, -6, -18, 1.4); L(4, -12, 6, -18, 1.4);
      poly(g, [[cx - 4 * s, cy - 5 * s], [cx + 4 * s, cy - 5 * s], [cx + 8 * s, cy + 5 * s], [cx - 8 * s, cy + 5 * s]], col);
      L(-8, 4, -12, 8, 2); L(8, 4, 12, 8, 2);
      L(-10, 8, 10, 8, 2);
      // tiny animals around
      R(-24, -2, 7, 4); R(-22, 2, 2, 4); R(-18, 2, 2, 4);
      R(17, -4, 7, 4); R(19, 0, 2, 4); R(22, 0, 2, 4);
      R(-6, 12, 6, 3); R(-4, 15, 2, 3);
      L(-25, -2, -28, -7, 1);
    } else if (kind === 'fish') {
      poly(g, [[cx - 14 * s, cy], [cx - 4 * s, cy - 6 * s], [cx + 8 * s, cy - 4 * s], [cx + 10 * s, cy], [cx + 8 * s, cy + 4 * s], [cx - 4 * s, cy + 6 * s]], col);
      poly(g, [[cx + 9 * s, cy], [cx + 17 * s, cy - 6 * s], [cx + 17 * s, cy + 6 * s]], col);
      px(g, cx - 2 * s, cy - 2 * s, 1.6 * s, 1.6 * s, P.seal);
    } else {
      scriptMarks(g, cx - 18 * s, cy - 8 * s, 36 * s, 5, col, null);
    }
  }

  function seal(kind, size) {
    size = size || 96;
    const c = canvas(size, size), g = c.getContext('2d');
    const s = size / 96;
    px(g, 0, 0, size, size, 'rgba(0,0,0,0)');
    // stone slab
    px(g, 3 * s, 3 * s, 90 * s, 90 * s, P.seal2);
    px(g, 3 * s, 3 * s, 90 * s, 3 * s, shade(P.seal2, 18));
    px(g, 3 * s, 90 * s, 90 * s, 3 * s, shade(P.seal2, -22));
    px(g, 7 * s, 7 * s, 82 * s, 82 * s, P.seal);
    // chipped corners
    px(g, 7 * s, 7 * s, 6 * s, 3 * s, P.seal2);
    px(g, 83 * s, 7 * s, 6 * s, 3 * s, P.seal2);
    // border
    g.strokeStyle = P.seal3; g.lineWidth = 1.6 * s;
    g.strokeRect(11 * s, 11 * s, 74 * s, 74 * s);
    // script line
    scriptMarks(g, 15 * s, 15 * s, 66 * s, 6, P.seal3, rng(kind.length * 7 + 3));
    // animal
    glyph(g, kind, 48 * s, 52 * s, s * 1.15, P.seal3, P.seal2);
    // wear
    const r = rng(kind.length * 31 + 9);
    for (let i = 0; i < 22; i++) {
      px(g, (8 + r() * 80) * s, (8 + r() * 80) * s, s, s, r() > .5 ? P.seal2 : shade(P.seal, 8));
    }
    return c;
  }

  /* ───────────── ARTEFACTS ───────────── */
  function plinth(g, w, y) {
    px(g, 14, y, w - 28, 3, 'rgba(0,0,0,.16)');
  }

  const ART = {
    'dancing-girl'(g) {
      // lost-wax bronze, 10.5 cm — arm on hip, bangles
      // legs, slightly apart, feet planted
      poly(g, [[45, 50], [49, 50], [46, 80], [41, 80]], P.bronze);
      poly(g, [[50, 50], [54, 50], [57, 80], [52, 80]], P.bronze);
      px(g, 39, 80, 8, 3, P.bronze3);
      px(g, 52, 80, 8, 3, P.bronze3);
      // hips and torso
      poly(g, [[43, 48], [55, 48], [54, 36], [45, 36]], P.bronze);
      px(g, 46, 37, 8, 11, P.bronze2);
      // left arm hanging, heavy with bangles
      poly(g, [[44, 37], [47, 37], [42, 55], [39, 55]], P.bronze);
      for (let i = 0; i < 5; i++) px(g, 38 + i * 0.4, 43 + i * 2.3, 5, 1, P.bronze3);
      // right arm bent, hand on hip
      poly(g, [[53, 36], [56, 37], [61, 44], [57, 49]], P.bronze);
      for (let i = 0; i < 4; i++) px(g, 56 - i * 0.3, 39 + i * 2.1, 5, 1, P.bronze3);
      // neck and head
      px(g, 48, 31, 4, 5, P.bronze2);
      disc(g, 50, 26, 5, P.bronze);
      px(g, 48, 24, 2, 2, P.bronze3);
      // hair bun, low at the back
      disc(g, 55, 21, 3.2, P.bronze3);
      px(g, 45, 22, 8, 2, P.bronze3);
      // highlight down the front
      px(g, 48, 38, 2, 9, P.bronze3);
      px(g, 47, 51, 5, 2, P.bronze3);
      plinth(g, 96, 84);
    },
    'priest-king'(g) {
      // steatite bust, 17.5 cm
      px(g, 32, 66, 34, 6, P.stone3);
      poly(g, [[28, 66], [34, 48], [62, 48], [68, 66]], P.stone2);
      poly(g, [[34, 48], [40, 42], [56, 42], [62, 48]], P.stone);
      // head
      px(g, 38, 20, 22, 24, P.stone);
      px(g, 36, 18, 26, 5, P.stone2);
      px(g, 35, 16, 28, 4, P.stone3); // fillet
      px(g, 42, 27, 3, 3, P.black); px(g, 53, 27, 3, 3, P.black);
      px(g, 47, 33, 4, 2, P.stone2);
      px(g, 43, 37, 12, 7, P.stone3); // beard
      for (let i = 0; i < 4; i++) px(g, 44 + i * 3, 38, 1, 5, P.stone2);
      // trefoil cloak
      for (let i = 0; i < 3; i++) {
        disc(g, 40 + i * 8, 55, 2, P.stone3);
        disc(g, 38 + i * 8, 61, 1.4, P.stone3);
      }
      px(g, 34, 50, 5, 3, P.stone3);
      plinth(g, 96, 72);
    },
    'torso'(g) {
      // red sandstone male torso (contested dating)
      px(g, 40, 18, 18, 8, P.brick2);
      poly(g, [[36, 26], [62, 26], [58, 52], [40, 52]], P.brick);
      px(g, 45, 30, 3, 10, P.brick2);
      px(g, 51, 30, 3, 10, P.brick2);
      px(g, 47, 44, 4, 3, P.brick2);
      px(g, 38, 27, 4, 14, P.brick2); px(g, 56, 27, 4, 14, P.brick2);
      px(g, 40, 52, 18, 4, P.brick3);
      plinth(g, 96, 60);
    },
    'pashupati'(g) {
      g.drawImage(seal('pashupati', 96), 0, 0);
    },
    'unicorn-seal'(g) { g.drawImage(seal('unicorn', 96), 0, 0); },
    'bull-seal'(g) { g.drawImage(seal('bull', 96), 0, 0); },
    'elephant-seal'(g) { g.drawImage(seal('elephant', 96), 0, 0); },
    'tiger-seal'(g) { g.drawImage(seal('tiger', 96), 0, 0); },
    'rhino-seal'(g) { g.drawImage(seal('rhino', 96), 0, 0); },
    'fish-seal'(g) { g.drawImage(seal('fish', 96), 0, 0); },
    'script-seal'(g) { g.drawImage(seal('script', 96), 0, 0); },
    'dice'(g) {
      px(g, 30, 32, 36, 36, P.bone);
      px(g, 30, 32, 36, 4, P.white);
      px(g, 30, 64, 36, 4, P.stone2);
      px(g, 62, 32, 4, 36, P.stone2);
      const pips = [[38, 40], [58, 40], [48, 50], [38, 60], [58, 60], [58, 50]];
      pips.forEach((p, i) => { if (i < 6) px(g, p[0], p[1], 4, 4, P.black); });
      // second dice
      px(g, 16, 56, 22, 22, P.stone);
      px(g, 22, 62, 3, 3, P.black); px(g, 29, 68, 3, 3, P.black); px(g, 22, 68, 3, 3, P.black);
      plinth(g, 96, 78);
    },
    'weights'(g) {
      [[26, 52, 22], [52, 44, 26], [78, 30, 30]].forEach((w, i) => {
        px(g, w[0], w[1], w[2], w[2], i === 2 ? P.stone2 : P.stone);
        px(g, w[0], w[1], w[2], 3, P.bone);
        px(g, w[0] + 4, w[1] + 8, w[2] - 8, 2, P.stone3);
      });
      px(g, 22, 82, 56, 3, 'rgba(0,0,0,.18)');
    },
    'beads'(g) {
      const cols = [P.carnelian, P.gold, P.lapis, P.carnelian, P.shell];
      for (let i = 0; i < 11; i++) {
        const x = 10 + i * 7, y = 44 + Math.sin(i * .9) * 8;
        disc(g, x, y, 4, cols[i % cols.length]);
        px(g, x - 1, y - 2, 2, 2, 'rgba(255,255,255,.35)');
      }
      line(g, 6, 44, 90, 52, 'rgba(60,40,20,.35)', 1);
    },
    'pot'(g) {
      poly(g, [[36, 26], [60, 26], [58, 32], [66, 50], [62, 68], [50, 74], [38, 68], [34, 50], [42, 32]], P.brick);
      px(g, 34, 24, 28, 4, P.brick3);
      px(g, 42, 40, 14, 2, P.black);
      px(g, 40, 50, 18, 2, P.black);
      // fish motif
      poly(g, [[44, 56], [50, 53], [56, 56], [50, 59]], P.black);
      px(g, 38, 70, 24, 3, 'rgba(0,0,0,.16)');
    },
    'signboard'(g) {
      px(g, 6, 34, 84, 30, '#3a2a1a');
      px(g, 6, 34, 84, 3, '#54402a');
      for (let i = 0; i < 10; i++) {
        const x = 10 + i * 8;
        if (i === 3 || i === 7) { // repeated sign
          px(g, x, 42, 2, 14, P.bone); px(g, x + 3, 42, 2, 14, P.bone); px(g, x, 55, 5, 2, P.bone);
        } else if (i % 3 === 0) {
          px(g, x, 44, 5, 2, P.bone); px(g, x + 1, 46, 3, 10, P.bone);
        } else if (i % 3 === 1) {
          disc(g, x + 2, 49, 2.4, P.bone); px(g, x, 54, 5, 2, P.bone);
        } else {
          px(g, x, 44, 2, 12, P.bone); px(g, x + 4, 44, 2, 12, P.bone); px(g, x, 44, 6, 2, P.bone);
        }
      }
      px(g, 14, 30, 68, 4, '#5b442c');
      plinth(g, 96, 70);
    },
    'paws'(g) {
      px(g, 14, 34, 68, 40, P.brick);
      px(g, 14, 34, 68, 3, P.brick2);
      // dog paw
      [[30, 46], [36, 44], [42, 46], [36, 52]].forEach(p => disc(g, p[0], p[1], 3, P.brick3));
      // cat paw
      [[58, 56], [62, 53], [66, 55], [64, 61], [58, 61]].forEach(p => disc(g, p[0], p[1], 2, P.brick3));
      px(g, 20, 70, 56, 2, P.brick2);
      plinth(g, 96, 76);
    },
    'well'(g) {
      disc(g, 48, 48, 28, P.brick2);
      disc(g, 48, 48, 23, P.brick);
      disc(g, 48, 48, 17, P.water2);
      disc(g, 48, 48, 12, P.water);
      for (let a = 0; a < 12; a++) {
        const x = 48 + Math.cos(a * .52) * 25, y = 48 + Math.sin(a * .52) * 25;
        px(g, x - 2, y - 2, 4, 4, a % 2 ? P.brick3 : P.brick2);
      }
      px(g, 40, 44, 10, 2, P.water4);
      plinth(g, 96, 78);
    },
    'boat'(g) {
      poly(g, [[16, 54], [80, 54], [72, 66], [24, 66]], P.brick2);
      px(g, 18, 52, 60, 3, P.brick3);
      line(g, 48, 52, 48, 20, P.brick3, 2);
      poly(g, [[49, 22], [76, 30], [49, 44]], P.cloth2);
      px(g, 22, 44, 8, 4, P.carnelian);
      px(g, 34, 46, 8, 4, P.bone);
      for (let i = 0; i < 4; i++) line(g, 8 + i * 6, 68, 20 + i * 6, 68, P.water, 1);
      plinth(g, 96, 72);
    },
    'mirror'(g) {
      disc(g, 48, 40, 20, P.bronze3);
      disc(g, 48, 40, 18, P.bronze2);
      disc(g, 48, 40, 15, P.bronze);
      px(g, 40, 32, 8, 3, P.bronze2);
      px(g, 45, 58, 6, 16, P.bronze3);
      plinth(g, 96, 78);
    },
    'bangle'(g) {
      disc(g, 48, 48, 26, P.shell);
      disc(g, 48, 48, 19, 'rgba(0,0,0,0)');
      g.globalCompositeOperation = 'destination-out';
      disc(g, 48, 48, 19, '#000');
      g.globalCompositeOperation = 'source-over';
      disc(g, 48, 48, 26, 'rgba(239,227,200,.0)');
      // redraw ring with shading
      g.strokeStyle = P.shell; g.lineWidth = 8;
      g.beginPath(); g.arc(48, 48, 23, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = '#d8c8a8'; g.lineWidth = 2;
      g.beginPath(); g.arc(48, 48, 27, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = '#fff8e8'; g.lineWidth = 1;
      g.beginPath(); g.arc(48, 44, 22, Math.PI, Math.PI * 2); g.stroke();
    },
    'drill'(g) {
      [[30, 20], [46, 16], [62, 22], [54, 30]].forEach((p, i) => {
        poly(g, [[p[0], p[1]], [p[0] + 4, p[1]], [p[0] + 2, p[1] + 34 + i * 4], [p[0] + 1, p[1] + 34 + i * 4]], P.stone3);
        px(g, p[0], p[1], 4, 3, P.stone);
      });
      px(g, 24, 72, 44, 4, 'rgba(0,0,0,.15)');
    },
    'granary'(g) {
      px(g, 10, 52, 76, 20, P.brick);
      px(g, 10, 52, 76, 3, P.brick2);
      for (let i = 0; i < 6; i++) {
        const x = 14 + i * 12;
        px(g, x, 36, 9, 16, P.brick2);
        disc(g, x + 4.5, 36, 4.5, P.mud);
        px(g, x + 3, 44, 3, 5, P.brick3);
      }
      for (let i = 0; i < 4; i++) px(g, 18 + i * 16, 58, 8, 3, P.brick3);
      plinth(g, 96, 72);
    },
    'bath'(g) {
      px(g, 12, 22, 72, 54, P.brick2);
      px(g, 16, 26, 64, 46, P.brick);
      px(g, 24, 34, 48, 30, P.water2);
      px(g, 28, 38, 40, 22, P.water);
      // steps north & south
      for (let i = 0; i < 4; i++) {
        px(g, 32 + i * 3, 26 + i * 3, 32 - i * 6, 3, P.brick2);
        px(g, 32 + i * 3, 68 - i * 3, 32 - i * 6, 3, P.brick2);
      }
      px(g, 36, 40, 24, 2, P.water4);
      // bitumen edge
      px(g, 20, 30, 56, 2, '#3b3226');
      plinth(g, 96, 80);
    },
    'reservoir'(g) {
      px(g, 8, 20, 80, 58, P.stone2);
      px(g, 12, 24, 72, 50, P.stone);
      px(g, 18, 30, 60, 38, P.water2);
      px(g, 22, 34, 52, 30, P.water);
      for (let i = 0; i < 5; i++) px(g, 18 + i * 6, 30 + i * 4, 60 - i * 12, 3, P.stone2);
      px(g, 30, 42, 30, 2, P.water4);
      plinth(g, 96, 82);
    },
    'stadium'(g) {
      px(g, 6, 36, 84, 26, P.dry2);
      px(g, 6, 36, 84, 3, P.stone2);
      px(g, 6, 60, 84, 3, P.stone2);
      for (let i = 0; i < 8; i++) px(g, 10 + i * 10, 40, 6, 3, P.stone3);
      for (let i = 0; i < 8; i++) px(g, 10 + i * 10, 55, 6, 3, P.stone3);
      px(g, 20, 47, 56, 2, 'rgba(0,0,0,.12)');
    },
    'grave'(g) {
      disc(g, 48, 50, 28, P.dry2);
      disc(g, 48, 50, 23, P.stone);
      for (let a = 0; a < 8; a++) {
        const x = 48 + Math.cos(a * Math.PI / 4) * 18, y = 50 + Math.sin(a * Math.PI / 4) * 18;
        line(g, 48, 50, x, y, P.stone3, 2);
      }
      disc(g, 48, 50, 5, P.stone2);
      plinth(g, 96, 80);
    },
    'brick'(g) {
      px(g, 10, 36, 76, 28, P.brick);
      px(g, 10, 36, 76, 3, P.brick2);
      px(g, 10, 61, 76, 3, P.brick3);
      px(g, 12, 66, 34, 8, P.brick2);
      px(g, 52, 66, 30, 8, P.brick);
      // 1:2:4 marks
      px(g, 20, 44, 10, 2, P.brick3);
      px(g, 36, 44, 20, 2, P.brick3);
      px(g, 20, 50, 10, 2, P.brick3);
      px(g, 36, 50, 10, 2, P.brick3);
      px(g, 20, 55, 10, 2, P.brick3);
      plinth(g, 96, 76);
    },
    'cotton'(g) {
      line(g, 48, 30, 48, 76, P.grass3, 2);
      [[34, 44], [60, 40], [46, 56], [64, 58], [36, 64]].forEach((p, i) => {
        disc(g, p[0], p[1], 7, P.white);
        disc(g, p[0] - 2, p[1] - 2, 4, '#fbf6e9');
        px(g, p[0] - 3, p[1] + 4, 6, 2, P.grass2);
      });
      px(g, 30, 76, 36, 2, 'rgba(0,0,0,.12)');
    },
    'ruler'(g) {
      px(g, 12, 40, 72, 10, P.bone);
      px(g, 12, 40, 72, 2, P.white);
      for (let i = 0; i < 12; i++) {
        const x = 14 + i * 6;
        px(g, x, 42, 1, i % 3 === 0 ? 6 : 3, P.stone3);
      }
      plinth(g, 96, 56);
    },
    'script-tablet'(g) {
      px(g, 18, 16, 60, 64, P.mud);
      px(g, 18, 16, 60, 3, P.mud2);
      px(g, 22, 22, 52, 52, P.mud2);
      const r = rng(42);
      for (let row = 0; row < 3; row++) scriptMarks(g, 26, 28 + row * 15, 44, 6, P.earth4, r);
      plinth(g, 96, 82);
    },
    'wheel'(g) {
      disc(g, 48, 48, 28, P.brick2);
      disc(g, 48, 48, 24, P.brick);
      disc(g, 48, 48, 5, P.brick3);
      for (let a = 0; a < 8; a++) line(g, 48, 48, 48 + Math.cos(a * Math.PI / 4) * 24, 48 + Math.sin(a * Math.PI / 4) * 24, P.brick3, 2);
      g.strokeStyle = P.brick3; g.lineWidth = 3; g.beginPath(); g.arc(48, 48, 27, 0, Math.PI * 2); g.stroke();
    },
    'furnace'(g) {
      poly(g, [[30, 70], [34, 40], [48, 26], [62, 40], [66, 70]], P.mud3);
      poly(g, [[36, 70], [40, 46], [48, 36], [56, 46], [60, 70]], P.earth4);
      poly(g, [[42, 70], [44, 58], [48, 52], [52, 58], [54, 70]], '#c9622f');
      disc(g, 48, 62, 4, '#f2a54a');
      px(g, 24, 72, 48, 4, P.mud2);
    },
    'drain'(g) {
      px(g, 6, 30, 84, 40, P.brick2);
      px(g, 10, 34, 76, 32, P.brick);
      px(g, 14, 40, 68, 20, P.water2);
      px(g, 14, 40, 68, 6, P.water);
      for (let i = 0; i < 7; i++) px(g, 16 + i * 10, 44, 4, 2, P.water4);
      px(g, 6, 30, 84, 3, P.stone2);
      px(g, 34, 26, 28, 6, P.stone2);
      px(g, 40, 20, 16, 6, P.stone);
      plinth(g, 96, 74);
    },
    'tree'(g) {
      px(g, 44, 46, 8, 30, P.earth4);
      disc(g, 48, 38, 22, P.grass3);
      disc(g, 40, 32, 14, P.grass2);
      disc(g, 58, 34, 13, P.grass);
      disc(g, 48, 24, 10, P.grass);
      px(g, 30, 76, 36, 2, 'rgba(0,0,0,.15)');
    },
    'faience'(g) {
      poly(g, [[34, 28], [62, 28], [66, 44], [60, 66], [48, 72], [36, 66], [30, 44]], '#7fb7a8');
      px(g, 30, 44, 36, 3, '#a9d8c9');
      px(g, 36, 36, 8, 3, '#d7f0e6');
      px(g, 52, 52, 6, 3, '#d7f0e6');
      px(g, 40, 62, 16, 2, '#4f8f82');
      px(g, 34, 26, 28, 3, '#5f9f92');
      plinth(g, 96, 80);
    },
    'comb'(g) {
      px(g, 22, 28, 52, 16, P.bone);
      px(g, 22, 28, 52, 3, P.white);
      for (let i = 0; i < 9; i++) px(g, 25 + i * 5, 44, 2, 26, P.bone);
      px(g, 22, 68, 52, 3, P.stone2);
      px(g, 30, 34, 10, 2, P.stone2);
      plinth(g, 96, 78);
    },
    'rice'(g) {
      [[30, 74], [44, 78], [58, 74], [70, 78]].forEach((p, i) => {
        line(g, p[0], p[1], p[0] + 4, 26 + i * 3, P.grass2, 2);
        for (let k = 0; k < 5; k++) {
          disc(g, p[0] + 2 + (k % 2 ? 3 : -2), 32 + i * 3 + k * 7, 2, P.dry);
          px(g, p[0] + 1, 34 + i * 3 + k * 7, 1, 4, P.grass3);
        }
      });
      px(g, 20, 80, 56, 2, 'rgba(0,0,0,.14)');
    },
    'altar'(g) {
      px(g, 28, 48, 40, 24, P.brick2);
      px(g, 32, 44, 32, 6, P.brick);
      px(g, 38, 30, 20, 16, '#2b2118');
      poly(g, [[42, 44], [44, 30], [48, 22], [52, 30], [50, 44]], '#e07a2f');
      poly(g, [[45, 44], [47, 34], [49, 28], [51, 36], [50, 44]], '#f2c14a');
      disc(g, 48, 28, 3, '#fff0b0');
      px(g, 30, 72, 36, 3, P.brick3);
      plinth(g, 96, 80);
    },
    'gameboard'(g) {
      px(g, 18, 24, 60, 52, P.mud2);
      px(g, 18, 24, 60, 3, P.mud);
      for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) {
        px(g, 22 + i * 11, 28 + j * 9, 9, 7, (i + j) % 2 ? P.brick2 : P.mud3);
      }
      disc(g, 26, 68, 3, P.bone);
      disc(g, 68, 30, 3, P.carnelian);
      plinth(g, 96, 82);
    },
    'fishhook'(g) {
      g.strokeStyle = P.bronze2; g.lineWidth = 4; g.lineCap = 'round';
      g.beginPath();
      g.moveTo(52, 22); g.lineTo(52, 54);
      g.arc(42, 54, 10, 0, Math.PI, false);
      g.lineTo(32, 38);
      g.stroke();
      g.strokeStyle = P.bronze; g.lineWidth = 2;
      g.beginPath(); g.moveTo(52, 22); g.lineTo(52, 54); g.arc(42, 54, 10, 0, Math.PI, false); g.stroke();
      disc(g, 52, 20, 3, P.bronze3);
      plinth(g, 96, 78);
    },
    'dock'(g) {
      px(g, 8, 24, 80, 52, P.brick2);
      px(g, 12, 28, 72, 44, P.water2);
      px(g, 16, 32, 64, 36, P.water);
      for (let i = 0; i < 6; i++) px(g, 18, 34 + i * 6, 60, 1, P.water3);
      for (let i = 0; i < 5; i++) px(g, 12 + i * 4, 28 + i * 4, 72 - i * 8, 2, P.brick);
      px(g, 40, 60, 16, 4, P.brick3);
      px(g, 44, 54, 8, 6, P.brick);
      plinth(g, 96, 80);
    },
    'gate'(g) {
      px(g, 18, 22, 60, 52, P.brick2);
      px(g, 24, 28, 48, 40, '#3b3226');
      px(g, 30, 32, 36, 32, P.water2);
      px(g, 30, 32, 36, 4, P.water);
      px(g, 46, 28, 4, 40, P.brick3);
      px(g, 28, 24, 40, 5, P.brick);
      for (let i = 0; i < 4; i++) px(g, 26 + i * 11, 44, 7, 2, P.water3);
      plinth(g, 96, 78);
    },
    'stone-block'(g) {
      px(g, 14, 46, 30, 22, P.stone2);
      px(g, 14, 46, 30, 3, P.stone);
      px(g, 46, 36, 34, 22, P.stone);
      px(g, 46, 36, 34, 3, P.bone);
      px(g, 22, 30, 22, 14, P.stone3);
      px(g, 22, 30, 22, 2, P.stone);
      for (let i = 0; i < 6; i++) px(g, 18 + i * 9, 52, 1, 10, 'rgba(60,50,36,.35)');
      plinth(g, 96, 72);
    },
    'bronze-bull'(g) {
      px(g, 22, 42, 42, 22, P.bronze2);
      px(g, 22, 42, 42, 4, P.gold);
      poly(g, [[30, 42], [38, 28], [46, 42]], P.bronze2);
      px(g, 58, 34, 18, 14, P.bronze2);
      px(g, 66, 46, 10, 4, P.bronze);
      line(g, 60, 34, 54, 24, P.gold, 2); line(g, 72, 34, 78, 24, P.gold, 2);
      px(g, 26, 64, 5, 13, P.bronze3); px(g, 36, 64, 5, 13, P.bronze3);
      px(g, 50, 64, 5, 13, P.bronze3); px(g, 58, 64, 5, 13, P.bronze3);
      disc(g, 70, 40, 2, P.black);
      plinth(g, 96, 80);
    },
    'toy-cart'(g) {
      px(g, 24, 42, 46, 16, P.brick2);
      px(g, 24, 42, 46, 3, P.brick);
      px(g, 30, 36, 34, 8, P.mud3);
      disc(g, 32, 62, 9, P.brick3);
      disc(g, 62, 62, 9, P.brick3);
      disc(g, 32, 62, 3, P.bone);
      disc(g, 62, 62, 3, P.bone);
      px(g, 68, 46, 14, 3, P.brick3);
      px(g, 78, 42, 3, 10, P.brick3);
      plinth(g, 96, 80);
    },
    'necklace'(g) {
      for (let i = 0; i < 15; i++) {
        const a = -Math.PI * 0.15 + (i / 14) * Math.PI * 1.3;
        const x = 48 + Math.cos(a) * 32, y = 26 + Math.sin(a) * 34;
        disc(g, x, y, 3, i % 4 === 0 ? P.gold : (i % 4 === 1 ? P.carnelian : P.lapis));
      }
      disc(g, 48, 66, 5, P.gold);
      plinth(g, 96, 82);
    },
    'ladle'(g) {
      disc(g, 38, 44, 17, P.shell);
      disc(g, 38, 44, 12, '#d8c8a8');
      px(g, 52, 48, 28, 5, P.bone);
      px(g, 78, 44, 6, 13, P.stone2);
      plinth(g, 96, 74);
    },
    'celt'(g) {
      poly(g, [[44, 20], [56, 20], [62, 48], [56, 68], [48, 68], [42, 48]], P.bronze2);
      px(g, 44, 20, 12, 3, P.gold);
      px(g, 46, 30, 8, 2, P.bronze);
      px(g, 46, 56, 8, 2, P.bronze3);
      plinth(g, 96, 80);
    },
    'figurine'(g) {
      // terracotta female figurine, wide hips, pinched face
      disc(g, 48, 24, 8, P.brick);
      px(g, 43, 30, 10, 8, P.brick2);
      poly(g, [[38, 40], [58, 40], [64, 62], [56, 78], [40, 78], [32, 62]], P.brick);
      px(g, 40, 44, 16, 4, P.brick2);
      px(g, 30, 44, 6, 22, P.brick2);
      px(g, 60, 44, 6, 22, P.brick2);
      px(g, 44, 34, 2, 2, P.black); px(g, 51, 34, 2, 2, P.black);
      disc(g, 40, 64, 4, P.carnelian);
      disc(g, 56, 64, 4, P.carnelian);
      px(g, 44, 78, 8, 3, P.brick3);
      plinth(g, 96, 82);
    },
    'bull'(g) { animalArt(g, 'bull'); },
    'buffalo'(g) { animalArt(g, 'buffalo'); },
    'elephant'(g) { animalArt(g, 'elephant'); },
    'peacock'(g) { animalArt(g, 'peacock'); },
    'tiger'(g) { animalArt(g, 'tiger'); },
    'rhino'(g) { animalArt(g, 'rhino'); }
  };

  function animalArt(g, kind) {
    if (kind === 'bull') {
      px(g, 24, 42, 42, 22, P.earth4);
      px(g, 24, 42, 42, 5, shade(P.earth4, 14));
      poly(g, [[32, 42], [40, 28], [48, 42]], P.earth4);
      px(g, 58, 34, 18, 14, P.earth4);
      px(g, 66, 46, 10, 4, P.earth3);
      line(g, 60, 34, 54, 24, P.bone, 3); line(g, 72, 34, 78, 24, P.bone, 3);
      px(g, 28, 64, 6, 14, P.earth4); px(g, 38, 64, 6, 14, P.earth4);
      px(g, 50, 64, 6, 14, P.earth4); px(g, 58, 64, 6, 14, P.earth4);
      line(g, 24, 46, 16, 56, P.earth4, 2);
      disc(g, 70, 40, 2, P.black);
    } else if (kind === 'buffalo') {
      px(g, 18, 44, 48, 24, '#4a3a2c');
      px(g, 18, 44, 48, 4, '#5c4a38');
      px(g, 60, 38, 16, 14, '#4a3a2c');
      px(g, 68, 50, 8, 4, '#3c2e22');
      line(g, 60, 38, 48, 28, P.stone3, 3); line(g, 74, 38, 84, 30, P.stone3, 3);
      px(g, 22, 68, 6, 12, '#3c2e22'); px(g, 34, 68, 6, 12, '#3c2e22');
      px(g, 46, 68, 6, 12, '#3c2e22'); px(g, 56, 68, 6, 12, '#3c2e22');
      disc(g, 72, 42, 2, P.black);
    } else if (kind === 'elephant') {
      px(g, 20, 38, 50, 32, P.stone2);
      px(g, 20, 38, 50, 5, P.stone);
      disc(g, 68, 44, 12, P.stone2);
      px(g, 76, 46, 6, 22, P.stone2);
      px(g, 78, 64, 5, 8, P.stone3);
      px(g, 64, 34, 12, 14, P.stone3);
      line(g, 70, 50, 60, 66, P.bone, 2);
      px(g, 24, 70, 8, 12, P.stone2); px(g, 38, 70, 8, 12, P.stone2);
      px(g, 50, 70, 8, 12, P.stone2); px(g, 58, 70, 8, 12, P.stone2);
      disc(g, 72, 40, 2, P.black);
    } else if (kind === 'tiger') {
      px(g, 18, 46, 52, 18, '#b06a34');
      for (let i = 0; i < 5; i++) px(g, 24 + i * 10, 46, 3, 18, '#3a2416');
      disc(g, 70, 44, 10, '#b06a34');
      px(g, 66, 38, 3, 5, '#b06a34'); px(g, 76, 38, 3, 5, '#b06a34');
      line(g, 18, 48, 8, 36, '#b06a34', 3);
      px(g, 24, 64, 5, 12, '#8f5428'); px(g, 36, 64, 5, 12, '#8f5428');
      px(g, 52, 64, 5, 12, '#8f5428'); px(g, 60, 64, 5, 12, '#8f5428');
      disc(g, 72, 42, 2, P.black);
    } else if (kind === 'rhino') {
      px(g, 18, 42, 50, 30, P.stone3);
      px(g, 18, 42, 50, 5, P.stone2);
      px(g, 58, 38, 20, 18, P.stone3);
      poly(g, [[70, 38], [80, 22], [74, 38]], P.bone);
      px(g, 24, 70, 8, 12, P.stone3); px(g, 36, 70, 8, 12, P.stone3);
      px(g, 48, 70, 8, 12, P.stone3); px(g, 58, 70, 8, 12, P.stone3);
      disc(g, 72, 44, 2, P.black);
    } else if (kind === 'peacock') {
      // tail fan
      for (let a = -2; a <= 2; a++) {
        line(g, 48, 60, 48 + a * 13, 20 + Math.abs(a) * 6, P.grass2, 3);
        disc(g, 48 + a * 13, 20 + Math.abs(a) * 6, 4, P.indigo);
        disc(g, 48 + a * 13, 20 + Math.abs(a) * 6, 2, P.gold);
      }
      px(g, 44, 52, 8, 16, P.indigo);
      disc(g, 48, 48, 6, P.indigo);
      line(g, 48, 52, 48, 66, P.indigo, 2);
      px(g, 44, 68, 2, 6, P.earth3); px(g, 50, 68, 2, 6, P.earth3);
    }
  }

  /* Every artefact is drawn on a 96 grid, then given the same finishing pass:
     a dark outline, lit top-left rim and shaded bottom-right edge, kiln-grain speckle,
     a soft top-to-bottom sheen and a contact shadow — so they read as objects, not flat icons. */
  function finishArt(src, type) {
    const S = src.width;
    // small objects are enlarged (nearest-neighbour, so pixels stay crisp) to fill their frame
    {
      const q = src.getContext('2d').getImageData(0, 0, S, S).data;
      let x0 = S, y0 = S, x1 = -1, y1 = -1;
      for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (q[(y * S + x) * 4 + 3] > 40) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
      const bw = x1 - x0 + 1, bh = y1 - y0 + 1, m = Math.max(bw, bh);
      const f = x1 < 0 ? 1 : m < 44 ? 2 : m < 60 ? 1.5 : 1;
      if (f > 1) {
        const sc = canvas(S, S), c2 = sc.getContext('2d');
        c2.imageSmoothingEnabled = false;
        c2.drawImage(src, x0, y0, bw, bh, Math.round(S / 2 - bw * f / 2), Math.round(S - 13 - bh * f), Math.round(bw * f), Math.round(bh * f));
        src = sc;
      }
    }
    const sctx = src.getContext('2d');
    const id = sctx.getImageData(0, 0, S, S), d = id.data;
    const res = new Uint8ClampedArray(d.length);
    res.set(d);
    const A = (x, y) => (x < 0 || y < 0 || x >= S || y >= S) ? 0 : d[(y * S + x) * 4 + 3];
    let seed = 0;
    for (let i = 0; i < type.length; i++) seed = (seed * 31 + type.charCodeAt(i)) >>> 0;
    const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const i = (y * S + x) * 4, a = d[i + 3];
      if (a > 40) {
        const n = A(x, y - 1) < 40, w = A(x - 1, y) < 40, so = A(x, y + 1) < 40, e = A(x + 1, y) < 40;
        let k = 1, add = 0;
        if (so || e) k = 0.62;                       // shaded edge
        else if (n || w) add = 34;                   // lit rim
        else {
          const r = rnd();                           // grain
          if (r < 0.09) add = 11; else if (r > 0.93) k = 0.9;
        }
        res[i] = Math.min(255, d[i] * k + add); res[i + 1] = Math.min(255, d[i + 1] * k + add); res[i + 2] = Math.min(255, d[i + 2] * k + add);
      } else if (A(x - 1, y) > 40 || A(x + 1, y) > 40 || A(x, y - 1) > 40 || A(x, y + 1) > 40) {
        res[i] = 38; res[i + 1] = 22; res[i + 2] = 14; res[i + 3] = 215;          // outline
      }
    }
    const tmp = canvas(S, S), t = tmp.getContext('2d');
    t.putImageData(new ImageData(res, S, S), 0, 0);
    t.globalCompositeOperation = 'source-atop';
    const gr = t.createLinearGradient(0, 0, 0, S);
    gr.addColorStop(0, 'rgba(255,248,230,.16)'); gr.addColorStop(0.55, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(25,10,4,.22)');
    t.fillStyle = gr; t.fillRect(0, 0, S, S);
    const sh = t.createLinearGradient(0, 0, S, S);
    sh.addColorStop(0.35, 'rgba(255,255,255,0)'); sh.addColorStop(0.5, 'rgba(255,255,255,.12)'); sh.addColorStop(0.65, 'rgba(255,255,255,0)');
    t.fillStyle = sh; t.fillRect(0, 0, S, S);
    const out = canvas(S, S), o = out.getContext('2d');
    o.fillStyle = 'rgba(30,16,8,.30)';
    o.beginPath(); o.ellipse(S / 2, S - 8, S * 0.3, 4.2, 0, 0, Math.PI * 2); o.fill();
    o.fillStyle = 'rgba(30,16,8,.18)';
    o.beginPath(); o.ellipse(S / 2, S - 8, S * 0.38, 5.6, 0, 0, Math.PI * 2); o.fill();
    o.drawImage(tmp, 0, 0);
    return out;
  }

  const artCache = {};
  function artefact(type, size, shared) {
    size = size || 96;
    const key = type + ':' + size;
    if (!artCache[key]) {
      const base = canvas(96, 96), bg = base.getContext('2d', { willReadFrequently: true });
      bg.imageSmoothingEnabled = false;
      (ART[type] || ART['unicorn-seal'])(bg);
      const fin = finishArt(base, type);
      const c = canvas(size, size), g = c.getContext('2d');
      g.imageSmoothingEnabled = size < 96;           // clean downsample, crisp upsample
      g.imageSmoothingQuality = 'high';
      g.drawImage(fin, 0, 0, size, size);
      artCache[key] = c;
    }
    if (shared) return artCache[key];
    const copy = canvas(size, size);
    copy.getContext('2d').drawImage(artCache[key], 0, 0);
    return copy;
  }

  /* ───────────── PEOPLE ───────────── */
  function drawPerson(g, x, y, o) {
    o = o || {};
    const frame = o.frame || 0;
    const dir = o.dir || 'down';
    const skin = o.skin || P.skin;
    const cloth = o.cloth || P.cloth;
    const top = o.top || skin;
    const hair = o.hair || '#2a1b12';
    const turban = o.turban;
    const s = o.scale || 1;
    const bob = (frame === 1 || frame === 3) ? -1 : 0;
    const walk = frame === 1 ? 1 : frame === 3 ? -1 : 0;

    g.save();
    g.translate(Math.round(x), Math.round(y));
    g.scale(s, s);
    // shadow
    px(g, -5, -1, 10, 2, 'rgba(20,10,5,.28)');
    // legs
    if (dir === 'left' || dir === 'right') {
      px(g, -2 + walk, -6, 2, 6, skin);
      px(g, 1 - walk, -6, 2, 6, skin);
      px(g, -3, -6, 5, 2, o.foot || P.earth3);
    } else {
      px(g, -3, -6, 2, 5 + Math.max(0, walk), skin);
      px(g, 1, -6, 2, 5 - Math.min(0, walk), skin);
      px(g, -3, -1, 2, 1, o.foot || P.earth3);
      px(g, 1, -1, 2, 1, o.foot || P.earth3);
    }
    // dhoti / skirt
    if (o.female) {
      poly(g, [[-4, -9 + bob], [4, -9 + bob], [5, -3 + bob], [-5, -3 + bob]], cloth);
      px(g, -5, -4 + bob, 10, 1, shade(cloth, -22));
    } else {
      px(g, -4, -9 + bob, 8, 5, cloth);
      px(g, -4, -5 + bob, 8, 1, shade(cloth, -20));
    }
    // torso
    if (o.bare) {
      px(g, -3, -13 + bob, 6, 5, skin);
    } else {
      px(g, -3, -13 + bob, 6, 5, o.top || cloth);
      if (o.sash) px(g, -3, -10 + bob, 6, 1, o.sash);
    }
    // arms
    const armCol = o.bare ? skin : (o.top || cloth);
    if (dir === 'left') {
      px(g, -5, -12 + bob, 2, 5 - walk, armCol);
    } else if (dir === 'right') {
      px(g, 3, -12 + bob, 2, 5 + walk, armCol);
    } else {
      px(g, -5, -12 + bob, 2, 5 - walk, armCol);
      px(g, 3, -12 + bob, 2, 5 + walk, armCol);
    }
    // neck + head
    px(g, -1, -14 + bob, 2, 2, shade(skin, -12));
    px(g, -3, -18 + bob, 6, 4, skin);
    // face
    if (dir !== 'up') {
      const ex = dir === 'left' ? -2 : dir === 'right' ? 1 : 0;
      px(g, ex - 1, -16 + bob, 1, 1, '#2a1a10');
      if (dir === 'down') px(g, ex + 2, -16 + bob, 1, 1, '#2a1a10');
    }
    // hair / turban
    if (turban) {
      px(g, -4, -20 + bob, 8, 3, turban);
      px(g, -3, -21 + bob, 6, 2, shade(turban, 12));
      px(g, 3, -19 + bob, 2, 2, shade(turban, -14));
    } else if (o.female) {
      px(g, -4, -19 + bob, 8, 4, hair);
      px(g, 3, -15 + bob, 2, 4, hair);
      if (o.scarf) px(g, -4, -15 + bob, 3, 5, o.scarf);
    } else {
      px(g, -3, -19 + bob, 6, 2, hair);
      px(g, -3, -18 + bob, 1, 2, hair);
    }
    // role props
    if (o.role === 'water') {
      px(g, -3, -25 + bob, 6, 5, P.brick2);
      px(g, -2, -26 + bob, 4, 1, P.brick3);
      px(g, -4, -24 + bob, 8, 1, P.brick3);
    } else if (o.role === 'potter') {
      px(g, 3, -9 + bob, 4, 4, P.brick2);
      px(g, 4, -10 + bob, 2, 1, P.brick3);
    } else if (o.role === 'scribe') {
      px(g, 3, -10 + bob, 4, 3, P.bone);
      px(g, 4, -9 + bob, 2, 1, P.earth4);
    } else if (o.role === 'trader') {
      px(g, -6, -13 + bob, 3, 4, P.brick2);
    } else if (o.role === 'guard') {
      px(g, 4, -18 + bob, 1, 14, P.earth3);
      px(g, 4, -20 + bob, 1, 3, P.stone2);
    } else if (o.role === 'farmer') {
      px(g, 4, -10 + bob, 1, 8, P.earth3);
      px(g, 4, -4 + bob, 3, 1, P.stone3);
    } else if (o.role === 'boatman') {
      px(g, 4, -12 + bob, 1, 10, P.earth3);
      px(g, 4, -3 + bob, 4, 1, P.earth3);
    } else if (o.role === 'child') {
      // handled by scale
    }
    // bangles / jewellery
    if (o.jewellery) {
      px(g, -5, -9 + bob, 1, 1, P.gold);
      px(g, 4, -9 + bob, 1, 1, P.gold);
      px(g, -1, -14 + bob, 2, 1, P.gold);
    }
    g.restore();
  }

  /* ───────────── ANIMALS ───────────── */
  function drawAnimal(g, x, y, kind, frame, o) {
    o = o || {};
    const f = frame || 0;
    g.save();
    g.translate(Math.round(x), Math.round(y));
    const s = o.scale || 1;
    g.scale(s, s);
    const step = (f % 2 === 0) ? 0 : 1;
    if (kind === 'bull') {
      px(g, -9, -1, 18, 2, 'rgba(20,10,5,.22)');
      px(g, -8, -12, 14, 8, o.col || '#6f4a2e');
      px(g, -8, -12, 14, 2, o.col2 || '#83593a');
      px(g, -5, -16, 5, 5, o.col || '#6f4a2e'); // hump
      px(g, 4, -15, 6, 6, o.col || '#6f4a2e');
      px(g, 9, -12, 3, 4, o.col2 || '#83593a');
      line(g, 5, -15, 4, -19, P.bone, 1.4); line(g, 9, -15, 11, -19, P.bone, 1.4);
      px(g, -7, -4, 2, 4 - step, '#5d3d26'); px(g, -3, -4, 2, 3 + step, '#5d3d26');
      px(g, 2, -4, 2, 4 - step, '#5d3d26'); px(g, 6, -4, 2, 3 + step, '#5d3d26');
      px(g, -9, -11, 2, 6, '#5d3d26');
      px(g, 10, -14, 1, 1, P.black);
    } else if (kind === 'buffalo') {
      px(g, -10, -1, 20, 2, 'rgba(20,10,5,.22)');
      px(g, -9, -12, 16, 9, '#3c2e22');
      px(g, -9, -12, 16, 2, '#4d3d2d');
      px(g, 5, -16, 6, 7, '#3c2e22');
      line(g, 5, -16, 0, -20, P.stone3, 1.4); line(g, 10, -16, 15, -20, P.stone3, 1.4);
      px(g, -8, -4, 2, 4 - step, '#2c2118'); px(g, -4, -4, 2, 3 + step, '#2c2118');
      px(g, 2, -4, 2, 4 - step, '#2c2118'); px(g, 6, -4, 2, 3 + step, '#2c2118');
      px(g, 10, -14, 1, 1, P.black);
    } else if (kind === 'dog') {
      px(g, -5, 0, 10, 1, 'rgba(20,10,5,.2)');
      px(g, -4, -5, 7, 4, o.col || '#8a6a45');
      px(g, 3, -7, 4, 4, o.col || '#8a6a45');
      px(g, 3, -8, 1, 2, '#6f5436'); px(g, 6, -8, 1, 2, '#6f5436');
      px(g, -4, -1, 1, 2, '#6f5436'); px(g, -1, -1, 1, 2, '#6f5436');
      px(g, 2, -1, 1, 2, '#6f5436');
      px(g, -5, -6, 1, 3, '#6f5436');
      px(g, 6, -6, 1, 1, P.black);
    } else if (kind === 'cat') {
      px(g, -3, 0, 6, 1, 'rgba(20,10,5,.2)');
      px(g, -3, -3, 5, 3, o.col || '#9a7a52');
      px(g, 1, -5, 3, 3, o.col || '#9a7a52');
      px(g, 1, -6, 1, 1, o.col || '#9a7a52'); px(g, 3, -6, 1, 1, o.col || '#9a7a52');
      px(g, -3, -1, 1, 1, '#6f5436'); px(g, 1, -1, 1, 1, '#6f5436');
      px(g, -4, -3, 1, 3, '#6f5436');
      px(g, 3, -4, 1, 1, P.black);
    } else if (kind === 'goat') {
      px(g, -5, 0, 10, 1, 'rgba(20,10,5,.2)');
      px(g, -4, -7, 7, 5, o.col || '#c9b48c');
      px(g, 3, -10, 4, 4, o.col || '#c9b48c');
      line(g, 4, -10, 2, -13, P.stone3, 1); line(g, 6, -10, 8, -13, P.stone3, 1);
      px(g, -4, -2, 1, 2, '#8f7a58'); px(g, -1, -2, 1, 2, '#8f7a58'); px(g, 2, -2, 1, 2, '#8f7a58');
      px(g, 6, -9, 1, 1, P.black);
    } else if (kind === 'peacock') {
      px(g, -4, 0, 8, 1, 'rgba(20,10,5,.2)');
      for (let a = -2; a <= 2; a++) {
        line(g, 0, -3, a * 5, -14 + Math.abs(a) * 2, P.grass2, 1.4);
        px(g, a * 5 - 1, -15 + Math.abs(a) * 2, 2, 2, P.indigo);
      }
      px(g, -2, -8, 4, 6, P.indigo);
      disc(g, 0, -10, 2, P.indigo);
      px(g, 1, -12, 1, 1, P.gold);
    } else if (kind === 'crow') {
      px(g, -2, -2, 4, 2, '#2a2a30');
      px(g, 2, -3, 2, 2, '#2a2a30');
      px(g, 3, -2, 1, 1, '#d8a94a');
    } else if (kind === 'elephant') {
      px(g, -11, 0, 22, 2, 'rgba(20,10,5,.24)');
      px(g, -10, -16, 18, 13, o.col || '#8c8370');
      disc(g, 9, -12, 5, o.col || '#8c8370');
      px(g, 12, -10, 2, 8, o.col || '#8c8370');
      px(g, 12, -3, 2, 2, '#6f6858');
      px(g, -8, -4, 3, 4 - step, '#6f6858'); px(g, -4, -4, 3, 3 + step, '#6f6858');
      px(g, 1, -4, 3, 4 - step, '#6f6858'); px(g, 5, -4, 3, 3 + step, '#6f6858');
      px(g, 9, -16, 2, 2, '#6f6858');
    } else if (kind === 'rhino') {
      px(g, -10, 0, 20, 2, 'rgba(20,10,5,.24)');
      px(g, -9, -12, 16, 10, '#6f6858');
      px(g, 5, -14, 7, 8, '#6f6858');
      poly(g, [[7, -14], [11, -21], [9, -14]], P.bone);
      px(g, -8, -3, 2, 3, '#5b5548'); px(g, -4, -3, 2, 3, '#5b5548');
      px(g, 1, -3, 2, 3, '#5b5548'); px(g, 5, -3, 2, 3, '#5b5548');
    }
    g.restore();
  }

  /* ───────────── PROPS ───────────── */
  function drawPot(g, x, y, size, col) {
    col = col || P.brick2;
    px(g, x - size / 2, y - size, size, size, col);
    px(g, x - size / 2 + 1, y - size, size - 2, 1, shade(col, 18));
    px(g, x - size / 4, y - size - 2, size / 2, 2, shade(col, -18));
  }
  function drawPalm(g, x, y, h, r) {
    px(g, x - 1, y - h, 2, h, P.earth4);
    const top = y - h;
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI + i * (Math.PI / 4);
      line(g, x, top, x + Math.cos(a) * 9, top + Math.sin(a) * 5 - 2, P.grass3, 2);
    }
    px(g, x - 2, top - 1, 4, 2, P.grass2);
  }
  function drawTree(g, x, y, h, col) {
    px(g, x - 1, y - h, 3, h, P.earth4);
    disc(g, x, y - h - 3, h * .45, col || P.grass3);
    disc(g, x - h * .22, y - h, h * .32, col || P.grass2);
    disc(g, x + h * .24, y - h + 1, h * .3, col || P.grass);
  }

  IVC.PX = {
    P, canvas, px, line, disc, poly, rng, shade,
    seal, artefact, drawPerson, drawAnimal, drawPot, drawPalm, drawTree,
    SEAL_KINDS
  };
})(window.IVC);
