/* ═══════════════════════════════════════════════════════════════
   WORLD — procedural tile cities, walking, NPCs, day/night
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  const PX = IVC.PX;
  const { P, px, line, disc, poly, rng, shade, canvas } = PX;
  const TILE = 16;

  const PALETTES = {
    punjab: {
      ground: ['#b98a5e', '#b3845a', '#ad7d54', '#a67850'],
      street: ['#c8a67a', '#bd9a6e', '#b28f64'],
      floor: '#c9a071'
    },
    sindh: {
      ground: ['#c39a6d', '#bb9265', '#b38a5e', '#ab8257'],
      street: ['#cdac7d', '#c2a173', '#b79669'],
      floor: '#cba578'
    },
    kutch: {
      ground: ['#cbb388', '#c3ab80', '#bba277', '#b39a70'],
      street: ['#d0ba92', '#c5ae86', '#b9a27b'],
      floor: '#cdb68e'
    }
  };

  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }

  /* ───────────── BASE MAP ───────────── */
  function buildBase(city) {
    const W = city.size.w, H = city.size.h;
    const c = canvas(W * TILE, H * TILE);
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    const pal = PALETTES[city.palette] || PALETTES.punjab;
    const r = rng(hash(city.id));
    const solid = new Uint8Array(W * H);
    const occ = new Uint8Array(W * H);
    const waterRects = [];
    const smoke = [];
    const boxes = [];

    const at = (x, y) => y * W + x;
    function mark(x, y, w, h, v) {
      for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) {
        if (i >= 0 && j >= 0 && i < W && j < H) solid[at(i, j)] = v;
      }
    }
    function markOcc(x, y, w, h, v) {
      for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) {
        if (i >= 0 && j >= 0 && i < W && j < H) occ[at(i, j)] = v;
      }
    }

    /* ground */
    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const col = pal.ground[Math.floor(r() * pal.ground.length)];
        px(g, x * TILE, y * TILE, TILE, TILE, col);
        if (r() < 0.5) px(g, x * TILE + Math.floor(r() * 14), y * TILE + Math.floor(r() * 14), 2, 2, shade(col, -10));
        if (r() < 0.25) px(g, x * TILE + Math.floor(r() * 12), y * TILE + Math.floor(r() * 12), 1, 1, shade(col, 12));
      }
    }

    /* river / channels */
    function waterRect(x, y, w, h) {
      const X = x * TILE, Y = y * TILE, WW = w * TILE, HH = h * TILE;
      px(g, X, Y, WW, HH, P.water2);
      for (let yy = Y; yy < Y + HH; yy += 6) {
        px(g, X, yy, WW, 3, P.water);
        for (let xx = X + ((yy / 6) % 2 ? 8 : 0); xx < X + WW; xx += 22) {
          px(g, xx, yy + 1, 9, 1, P.water3);
        }
      }
      // banks
      px(g, X, Y, WW, 3, P.earth3);
      px(g, X, Y + HH - 3, WW, 3, P.earth3);
      mark(x, y, w, h, 1);
      waterRects.push({ x: X, y: Y, w: WW, h: HH });
    }
    if (city.river) {
      if (city.river.side === 'north') waterRect(0, 0, W, city.river.to);
      if (city.river.side === 'west') waterRect(0, 0, city.river.to, H);
      if (city.river.side === 'south') waterRect(0, H - city.river.to, W, city.river.to);
    }
    if (city.channels) city.channels.forEach(ch => waterRect(ch.x, ch.y, ch.w, ch.h));

    /* streets */
    const town = city.town;
    (city.streetsX || []).forEach(s => {
      const X = s.x * TILE, Y = town.y * TILE, WW = s.w * TILE, HH = town.h * TILE;
      px(g, X, Y, WW, HH, pal.street[0]);
      px(g, X, Y, 2, HH, pal.street[2]);
      px(g, X + WW - 2, Y, 2, HH, pal.street[1]);
      for (let yy = Y; yy < Y + HH; yy += 8) px(g, X + 3, yy, WW - 6, 1, 'rgba(90,60,36,.14)');
      if (s.main) {
        for (let yy = Y; yy < Y + HH; yy += 14) px(g, X + WW / 2 - 1, yy, 2, 6, 'rgba(120,86,54,.22)');
      }
    });
    (city.streetsY || []).forEach(s => {
      const X = town.x * TILE, Y = s.y * TILE, WW = town.w * TILE, HH = s.h * TILE;
      px(g, X, Y, WW, HH, pal.street[0]);
      px(g, X, Y, WW, 2, pal.street[2]);
      px(g, X, Y + HH - 2, WW, 2, pal.street[1]);
      for (let xx = X; xx < X + WW; xx += 8) px(g, xx, Y + 3, 1, HH - 6, 'rgba(90,60,36,.12)');
    });

    /* citadel mound */
    (city.areas || []).forEach(a => {
      if (a.kind === 'citadel') {
        const X = a.x * TILE, Y = a.y * TILE, WW = a.w * TILE, HH = a.h * TILE;
        px(g, X + 4, Y + 6, WW, HH, 'rgba(40,24,12,.22)');
        px(g, X, Y, WW, HH, P.mud2);
        px(g, X, Y, WW, 3, P.mud);
        px(g, X, Y + HH - 4, WW, 4, P.mud3);
        // retaining wall teeth
        for (let i = 0; i < WW; i += 10) {
          px(g, X + i, Y + HH - 6, 7, 3, P.brick2);
          px(g, X + i, Y + 2, 7, 2, P.brick);
        }
        for (let i = 0; i < HH; i += 10) {
          px(g, X, Y + i, 3, 7, P.brick2);
          px(g, X + WW - 3, Y + i, 3, 7, P.brick2);
        }
        // steps at south edge
        for (let s = 0; s < 3; s++) px(g, X + WW * 0.4, Y + HH - 3 + s * 3, WW * 0.2, 3, s % 2 ? P.brick : P.brick2);
      } else if (a.kind === 'cemetery') {
        const X = a.x * TILE, Y = a.y * TILE, WW = a.w * TILE, HH = a.h * TILE;
        px(g, X, Y, WW, HH, pal.ground[3]);
        for (let i = 0; i < 16; i++) {
          const gx = X + 8 + r() * (WW - 16), gy = Y + 8 + r() * (HH - 16);
          disc(g, gx, gy, 3 + r() * 2, P.dry2);
          disc(g, gx, gy, 2 + r() * 1.5, P.stone2);
        }
      } else if (a.kind === 'ceremonial') {
        const X = a.x * TILE, Y = a.y * TILE, WW = a.w * TILE, HH = a.h * TILE;
        px(g, X, Y, WW, HH, P.dry2);
        for (let i = 0; i < 5; i++) px(g, X + 4, Y + 4 + i * (HH - 8) / 5, WW - 8, 2, 'rgba(120,90,54,.18)');
      }
    });

    /* keep interactive spots clear of houses */
    const spots = [];
    (city.monuments || []).forEach(m => spots.push({ x: m.x, y: m.y, w: m.w || 1, h: m.h || 1 }));
    (city.artifacts || []).forEach(a => spots.push({ x: a.x, y: a.y, w: 1, h: 1 }));
    (city.npcs || []).forEach(n => spots.push({ x: n.x, y: n.y, w: 1, h: 1 }));
    (city.animals || []).forEach(a => spots.push({ x: a.x, y: a.y, w: 1, h: 1 }));
    if (city.spawn) spots.push({ x: city.spawn.x, y: city.spawn.y, w: 1, h: 1 });
    spots.forEach(s => markOcc(s.x - 1, s.y - 1, s.w + 2, s.h + 2, 2));

    /* house blocks */
    function bands(a, b, streets, axis) {
      const cuts = [a, b];
      (streets || []).forEach(s => {
        const p = axis === 'x' ? s.x : s.y;
        const w = axis === 'x' ? s.w : s.h;
        if (p > a && p < b) { cuts.push(p, p + w); }
      });
      cuts.sort((m, n) => m - n);
      const out = [];
      for (let i = 0; i < cuts.length - 1; i += 2) {
        if (cuts[i + 1] - cuts[i] >= 2) out.push([cuts[i], cuts[i + 1]]);
      }
      return out;
    }
    function overlapsOcc(x, y, w, h) {
      for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) {
        if (i >= 0 && j >= 0 && i < W && j < H && occ[at(i, j)]) return true;
      }
      return false;
    }

    function drawHouse(tx, ty, tw, th, small) {
      const X = tx * TILE, Y = ty * TILE, WW = tw * TILE, HH = th * TILE;
      px(g, X + 3, Y + 4, WW, HH, 'rgba(50,30,16,.18)');
      const wall = small ? P.brick3 : P.brick2;
      px(g, X, Y, WW, HH, wall);
      px(g, X, Y, WW, 3, shade(wall, 20));
      px(g, X, Y + HH - 3, WW, 3, shade(wall, -18));
      // interior / roof
      const roof = r() < 0.45;
      if (roof) {
        px(g, X + 3, Y + 3, WW - 6, HH - 6, P.mud2);
        for (let i = 5; i < WW - 5; i += 5) px(g, X + i, Y + 3, 1, HH - 6, 'rgba(90,60,36,.18)');
        px(g, X + 3, Y + 3, WW - 6, 1, P.mud);
        if (r() < 0.5) { px(g, X + WW - 9, Y + 6, 4, 4, P.brick); }
        if (r() < 0.4) { px(g, X + 5, Y + 5, 3, 3, P.earth3); }
      } else {
        px(g, X + 3, Y + 3, WW - 6, HH - 6, P.mud);
        // courtyard + rooms
        px(g, X + 4, Y + 4, 3, HH - 8, P.mud2);
        px(g, X + 4, Y + 4, WW - 8, 3, P.mud2);
        if (WW > 50) px(g, X + WW - 7, Y + 4, 3, HH - 8, P.mud2);
        // pots in courtyard
        if (r() < 0.6) {
          disc(g, X + WW * 0.45, Y + HH * 0.55, 3, P.brick2);
          disc(g, X + WW * 0.45, Y + HH * 0.55 - 1, 2, P.brick);
        }
        // drain line
        px(g, X + 4, Y + HH - 5, WW - 8, 2, P.water2);
      }
      // door on south
      px(g, X + WW / 2 - 4, Y + HH - 3, 8, 3, P.brick4);
      px(g, X + WW / 2 - 3, Y + HH - 2, 6, 2, '#2a1a10');
      // parapet posts
      px(g, X, Y, 3, 3, shade(wall, 24));
      px(g, X + WW - 3, Y, 3, 3, shade(wall, 24));
      boxes.push({ x: X, y: Y, w: WW, h: HH, ht: (small ? 9 : 12) + ((tx * 7 + ty * 13) % 6), col: wall });
      mark(tx, ty, tw, th, 1);
      if (r() < 0.18) smoke.push({ x: X + WW / 2, y: Y + 2, t: r() * 6 });
    }

    if (town) {
      const xs = bands(town.x, town.x + town.w, city.streetsX, 'x');
      const ys = bands(town.y, town.y + town.h, city.streetsY, 'y');
      xs.forEach(xb => ys.forEach(yb => {
        const bw = xb[1] - xb[0], bh = yb[1] - yb[0];
        for (let yy = yb[0] + 1; yy < yb[1] - 2; yy += 5) {
          for (let xx = xb[0] + 1; xx < xb[1] - 2; xx += 6) {
            if (r() < 0.1) continue;
            let hw = 3 + Math.floor(r() * 3);
            let hh = 3 + Math.floor(r() * 2);
            hw = Math.min(hw, xb[1] - 1 - xx);
            hh = Math.min(hh, yb[1] - 1 - yy);
            if (hw < 3 || hh < 3) continue;
            if (overlapsOcc(xx, yy, hw, hh)) continue;
            drawHouse(xx, yy, hw, hh, bw < 10 || bh < 8);
          }
        }
      }));
    }

    /* workmen rows (Harappa) */
    (city.areas || []).forEach(a => {
      if (a.kind === 'workmen') {
        for (let yy = a.y + 1; yy < a.y + a.h - 2; yy += 4) {
          for (let xx = a.x + 1; xx < a.x + a.w - 2; xx += 5) {
            if (overlapsOcc(xx, yy, 4, 3)) continue;
            drawHouse(xx, yy, 4, 3, true);
          }
        }
      }
    });

    /* monuments */
    (city.monuments || []).forEach(m => drawMonument(g, m, r, solid, W, H, waterRects));
    const MON_H = { granary: 22, castle: 22, hall: 18, gate: 24, warehouse: 16, dockgate: 22, acropolis: 12 };
    (city.monuments || []).forEach(m => {
      if (MON_H[m.type]) boxes.push({ x: m.x * TILE, y: m.y * TILE, w: (m.w || 1) * TILE, h: (m.h || 1) * TILE, ht: MON_H[m.type], col: m.type === 'granary' ? P.brick : P.brick2 });
    });

    /* force-clear interactive spots */
    (city.artifacts || []).forEach(a => clearSpot(a.x, a.y));
    (city.npcs || []).forEach(n => clearSpot(n.x, n.y));
    (city.animals || []).forEach(a => clearSpot(a.x, a.y));
    if (city.spawn) clearSpot(city.spawn.x, city.spawn.y, 2);
    {
      const spots = [];
      (city.artifacts || []).concat(city.npcs || [], city.animals || []).forEach(o => spots.push([o.x - 1, o.y - 1, 3, 3]));
      if (city.spawn) spots.push([city.spawn.x - 2, city.spawn.y - 2, 5, 5]);
      for (let i = boxes.length - 1; i >= 0; i--) {
        const b = boxes[i], bx = b.x / TILE, by = b.y / TILE, bw = b.w / TILE, bh = b.h / TILE;
        if (spots.some(q => bx < q[0] + q[2] && bx + bw > q[0] && by < q[1] + q[3] && by + bh > q[1])) boxes.splice(i, 1);
      }
    }

    function clearSpot(tx, ty, rad) {
      rad = rad || 1;
      const X = tx * TILE - TILE * rad, Y = ty * TILE - TILE * rad;
      const WW = TILE * (rad * 2 + 1), HH = TILE * (rad * 2 + 1);
      px(g, X, Y, WW, HH, P.street2);
      px(g, X + 2, Y + 2, WW - 4, HH - 4, P.street);
      for (let i = 0; i < 6; i++) px(g, X + 4 + r() * (WW - 8), Y + 4 + r() * (HH - 8), 3, 2, 'rgba(120,90,54,.2)');
      mark(tx - rad, ty - rad, rad * 2 + 1, rad * 2 + 1, 0);
    }

    return { base: c, solid, W, H, waterRects, smoke, boxes };
  }

  /* ───────────── MONUMENTS ───────────── */
  function drawMonument(g, m, r, solid, W, H, waterRects) {
    const X = m.x * TILE, Y = m.y * TILE;
    const WW = (m.w || 1) * TILE, HH = (m.h || 1) * TILE;
    const mark = (v) => {
      for (let j = m.y; j < m.y + (m.h || 1); j++) for (let i = m.x; i < m.x + (m.w || 1); i++) {
        if (i >= 0 && j >= 0 && i < W && j < H) solid[j * W + i] = v;
      }
    };
    px(g, X + 4, Y + 5, WW, HH, 'rgba(40,24,12,.20)');

    switch (m.type) {
      case 'granary': {
        px(g, X, Y, WW, HH, P.brick2);
        px(g, X, Y, WW, 3, P.brick);
        const cols = 6, rows = 2;
        const cw = (WW - 8) / cols, ch = (HH - 10) / rows;
        for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
          const cx = X + 4 + i * cw, cy = Y + 5 + j * ch;
          px(g, cx + 1, cy + 1, cw - 3, ch - 3, P.mud3);
          px(g, cx + 2, cy + 2, cw - 5, ch - 5, P.mud2);
          px(g, cx + 3, cy + ch - 6, cw - 7, 2, P.gold);
        }
        for (let i = 0; i <= cols; i++) px(g, X + 4 + i * cw - 1, Y + 4, 1, HH - 8, P.brick4);
        mark(1);
        break;
      }
      case 'bath': {
        px(g, X, Y, WW, HH, P.brick2);
        px(g, X, Y, WW, 3, P.brick);
        px(g, X + 4, Y + 4, WW - 8, HH - 8, '#3b3226'); // bitumen
        px(g, X + 6, Y + 6, WW - 12, HH - 12, P.water2);
        px(g, X + 8, Y + 8, WW - 16, HH - 16, P.water);
        // steps north & south
        for (let s = 0; s < 4; s++) {
          px(g, X + 6 + s * 3, Y + 6 + s * 2, WW - 12 - s * 6, 2, P.brick2);
          px(g, X + 6 + s * 3, Y + HH - 8 - s * 2, WW - 12 - s * 6, 2, P.brick2);
        }
        px(g, X + WW * 0.3, Y + HH * 0.45, WW * 0.4, 1, P.water4);
        mark(1);
        break;
      }
      case 'reservoir': {
        px(g, X, Y, WW, HH, P.stone2);
        px(g, X + 3, Y + 3, WW - 6, HH - 6, P.stone);
        px(g, X + 6, Y + 6, WW - 12, HH - 12, P.water2);
        px(g, X + 8, Y + 8, WW - 16, HH - 16, P.water);
        for (let s = 0; s < 5; s++) {
          px(g, X + 6 + s * 3, Y + 6 + s * 3, WW - 12 - s * 6, 2, P.stone2);
        }
        px(g, X + 10, Y + HH - 12, WW - 20, 1, P.water4);
        mark(1);
        waterRects.push({ x: X + 8, y: Y + 8, w: WW - 16, h: HH - 16 });
        break;
      }
      case 'stadium': {
        px(g, X, Y, WW, HH, P.dry2);
        px(g, X, Y, WW, 3, P.stone2);
        px(g, X, Y + HH - 3, WW, 3, P.stone2);
        for (let i = 4; i < WW - 4; i += 12) {
          px(g, X + i, Y + 4, 7, 2, P.stone3);
          px(g, X + i, Y + HH - 6, 7, 2, P.stone3);
        }
        px(g, X + 8, Y + HH / 2 - 1, WW - 16, 2, 'rgba(120,90,54,.22)');
        break;
      }
      case 'castle': {
        px(g, X, Y, WW, HH, P.stone2);
        px(g, X + 4, Y + 4, WW - 8, HH - 8, P.stone);
        px(g, X + 8, Y + 8, WW - 16, HH - 16, P.mud2);
        // crenellations
        for (let i = 0; i < WW; i += 8) { px(g, X + i, Y, 4, 4, P.stone3); px(g, X + i, Y + HH - 4, 4, 4, P.stone3); }
        for (let j = 0; j < HH; j += 8) { px(g, X, Y + j, 4, 4, P.stone3); px(g, X + WW - 4, Y + j, 4, 4, P.stone3); }
        // bastions
        [[0, 0], [WW - 10, 0], [0, HH - 10], [WW - 10, HH - 10]].forEach(b => {
          px(g, X + b[0], Y + b[1], 10, 10, P.stone2);
          px(g, X + b[0] + 2, Y + b[1] + 2, 6, 6, P.stone3);
        });
        mark(1);
        break;
      }
      case 'hall': {
        px(g, X, Y, WW, HH, P.brick2);
        px(g, X + 3, Y + 3, WW - 6, HH - 6, P.mud2);
        for (let i = 6; i < WW - 6; i += 10) {
          for (let j = 6; j < HH - 6; j += 10) {
            px(g, X + i, Y + j, 4, 4, P.brick);
            px(g, X + i, Y + j, 4, 1, shade(P.brick, 18));
          }
        }
        px(g, X + 3, Y + 3, WW - 6, 2, P.brick3);
        mark(1);
        break;
      }
      case 'well': {
        disc(g, X + WW / 2, Y + HH / 2, WW / 2, P.brick2);
        disc(g, X + WW / 2, Y + HH / 2, WW / 2 - 3, P.brick);
        disc(g, X + WW / 2, Y + HH / 2, WW / 2 - 6, P.water2);
        disc(g, X + WW / 2, Y + HH / 2, WW / 2 - 8, P.water);
        // posts
        px(g, X + 2, Y + 1, 2, 5, P.earth3);
        px(g, X + WW - 4, Y + 1, 2, 5, P.earth3);
        px(g, X + 2, Y + 1, WW - 4, 1, P.earth3);
        mark(1);
        break;
      }
      case 'drain': {
        // a paved lane with a covered brick channel down the middle
        px(g, X, Y, WW, HH, P.stone2);
        px(g, X, Y, WW, 2, P.stone3);
        const cy = Y + HH / 2;
        px(g, X + 2, cy - 7, WW - 4, 14, P.brick2);
        px(g, X + 2, cy - 4, WW - 4, 8, P.brick);
        for (let i = 3; i < WW - 8; i += 11) {
          px(g, X + i, cy - 6, 8, 12, P.stone);
          px(g, X + i, cy - 6, 8, 1, P.stone3);
        }
        // inspection holes with a glint of water
        for (let i = 10; i < WW - 10; i += 44) {
          px(g, X + i, cy - 2, 6, 4, P.water2);
          px(g, X + i, cy - 2, 6, 1, P.water);
        }
        break;
      }
      case 'cemetery': {
        px(g, X, Y, WW, HH, 'rgba(0,0,0,0)');
        for (let i = 0; i < 7; i++) {
          const gx = X + 8 + r() * (WW - 16), gy = Y + 8 + r() * (HH - 16);
          disc(g, gx, gy, 5, P.dry2);
          disc(g, gx, gy, 4, P.stone2);
          px(g, gx - 1, gy - 1, 2, 3, P.stone3);
        }
        break;
      }
      case 'gate': {
        px(g, X, Y, WW, HH, P.stone2);
        px(g, X + 3, Y + 3, WW - 6, HH - 6, P.stone);
        px(g, X + WW / 2 - 5, Y + 4, 10, HH - 8, P.mud3);
        px(g, X + WW / 2 - 4, Y + 5, 8, HH - 10, P.mud2);
        mark(1);
        break;
      }
      case 'workshop': {
        px(g, X, Y, WW, HH, P.mud3);
        px(g, X + 3, Y + 3, WW - 6, HH - 6, P.mud2);
        for (let i = 0; i < 5; i++) {
          disc(g, X + 8 + r() * (WW - 16), Y + 8 + r() * (HH - 16), 3, P.brick2);
          disc(g, X + 8 + r() * (WW - 16), Y + 8 + r() * (HH - 16), 2, [P.carnelian, P.shell, P.lapis][i % 3]);
        }
        break;
      }
      case 'checkdam': {
        px(g, X, Y, WW, HH, P.stone2);
        for (let i = 0; i < WW; i += 7) {
          px(g, X + i, Y, 5, HH, i % 14 ? P.stone : P.stone3);
          px(g, X + i, Y, 5, 2, shade(P.stone, 20));
        }
        mark(1);
        break;
      }
      case 'platform': {
        for (let i = 0; i < 3; i++) {
          const cx = X + WW / 2 + (i - 1) * 12, cy = Y + HH / 2 + (i % 2 ? 6 : -4);
          disc(g, cx, cy, 7, P.brick2);
          disc(g, cx, cy, 5, P.brick);
          disc(g, cx, cy, 2, P.brick3);
        }
        break;
      }
      case 'dock': {
        // brick-lined basin
        px(g, X, Y, WW, HH, P.brick2);
        px(g, X + 4, Y + 4, WW - 8, HH - 8, '#2b2118');
        px(g, X + 7, Y + 7, WW - 14, HH - 14, P.water2);
        px(g, X + 9, Y + 9, WW - 18, HH - 18, P.water);
        for (let i = 0; i < 5; i++) {
          px(g, X + 8 + i * 5, Y + 8 + i * 5, WW - 16 - i * 10, 2, P.brick);
          px(g, X + 8 + i * 5, Y + HH - 10 - i * 5, WW - 16 - i * 10, 2, P.brick);
        }
        // wharf on the west
        px(g, X - 6, Y + 10, 10, HH - 20, P.stone2);
        px(g, X - 6, Y + 10, 3, HH - 20, P.stone);
        for (let i = 0; i < 6; i++) px(g, X - 5, Y + 14 + i * 12, 7, 2, P.brick3);
        // sluice at south
        px(g, X + WW / 2 - 7, Y + HH - 6, 14, 6, P.brick4);
        px(g, X + WW / 2 - 4, Y + HH - 4, 8, 4, '#2a1a10');
        mark(1);
        waterRects.push({ x: X + 7, y: Y + 7, w: WW - 14, h: HH - 14 });
        break;
      }
      case 'warehouse': {
        px(g, X, Y, WW, HH, P.mud3);
        px(g, X + 3, Y + 3, WW - 6, HH - 6, P.mud2);
        // 8 x 8 grid of cubical blocks
        const bc = 8;
        const bw = (WW - 10) / bc, bh = (HH - 12) / bc;
        for (let j = 0; j < bc; j++) for (let i = 0; i < bc; i++) {
          px(g, X + 5 + i * bw + 1, Y + 6 + j * bh + 1, bw - 2, bh - 2, (i + j) % 2 ? P.brick2 : P.brick);
          px(g, X + 5 + i * bw + 1, Y + 6 + j * bh + 1, bw - 2, 1, P.brick3);
        }
        // ramp down to dock
        px(g, X + WW - 2, Y + HH / 2 - 4, 8, 8, P.stone2);
        px(g, X + WW + 2, Y + HH / 2 - 2, 6, 4, P.stone);
        mark(1);
        break;
      }
      case 'market': {
        px(g, X, Y, WW, HH, P.dry2);
        for (let i = 0; i < 4; i++) {
          const sx = X + 4 + i * ((WW - 8) / 4);
          px(g, sx, Y + 8, 12, 8, P.cloth2);
          px(g, sx - 2, Y + 7, 16, 2, P.brick3);
          px(g, sx + 2, Y + 16, 8, 3, P.earth3);
          disc(g, sx + 6, Y + 22, 2, P.brick2);
        }
        for (let i = 0; i < 3; i++) px(g, X + 6 + i * 12, Y + HH - 6, 8, 3, P.brick2);
        break;
      }
      case 'altars': {
        for (let i = 0; i < 3; i++) {
          const ax = X + 6 + i * 12, ay = Y + 8 + (i % 2) * 6;
          px(g, ax, ay, 9, 12, P.brick2);
          px(g, ax + 1, ay + 1, 7, 4, '#2b2118');
          const fl = Math.sin(Date.now() / 160 + i) * 1.5;
          px(g, ax + 3, ay - 5 + fl, 3, 7, '#e07a2f');
          px(g, ax + 4, ay - 8 + fl, 1, 5, '#f2c14a');
          px(g, ax, ay + 12, 9, 2, P.brick3);
        }
        break;
      }
      case 'dockgate': {
        px(g, X, Y, WW, HH, P.brick2);
        px(g, X + 2, Y + 1, WW - 4, HH - 2, P.water2);
        px(g, X + 2, Y + 1, WW - 4, 2, P.water);
        px(g, X + WW / 2 - 3, Y, 6, HH, P.brick3);
        px(g, X + WW / 2 - 1, Y + 1, 2, HH - 2, P.brick4);
        px(g, X, Y, 3, HH, P.stone2);
        px(g, X + WW - 3, Y, 3, HH, P.stone2);
        mark(1);
        break;
      }
      case 'channel': {
        px(g, X, Y, WW, HH, P.water2);
        px(g, X, Y, 2, HH, P.earth3);
        px(g, X + WW - 2, Y, 2, HH, P.earth3);
        for (let yy = Y; yy < Y + HH; yy += 6) px(g, X + 1, yy, WW - 2, 1, P.water3);
        mark(1);
        waterRects.push({ x: X, y: Y, w: WW, h: HH });
        break;
      }
      case 'acropolis': {
        px(g, X + 4, Y + 5, WW, HH, 'rgba(40,24,12,.25)');
        px(g, X, Y, WW, HH, P.mud2);
        px(g, X, Y, WW, 3, P.mud);
        px(g, X, Y + HH - 4, WW, 4, P.mud3);
        for (let i = 0; i < WW; i += 12) {
          px(g, X + i, Y + HH - 6, 8, 3, P.brick2);
          px(g, X + i, Y + 2, 8, 2, P.brick);
        }
        // rooms
        for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) {
          const rx = X + 8 + i * 22, ry = Y + 10 + j * 20;
          px(g, rx, ry, 16, 14, P.brick2);
          px(g, rx + 2, ry + 2, 12, 10, P.mud);
          px(g, rx + 2, ry + 2, 12, 1, P.brick);
        }
        // steps
        for (let s = 0; s < 3; s++) px(g, X + WW * .4, Y + HH - 2 + s * 2, WW * .2, 2, s % 2 ? P.brick : P.brick2);
        mark(1);
        break;
      }
      case 'houses':
      case 'workmen': {
        px(g, X, Y, WW, HH, 'rgba(0,0,0,0)');
        break;
      }
      default: {
        px(g, X, Y, WW, HH, P.mud2);
        mark(1);
      }
    }
  }

  /* ───────────── STATE ───────────── */
  const state = {
    active: false, city: null, render: null, player: null, cam: { x: 0, y: 0 },
    zoom: 2, hour: 8, t: 0, entities: [], particles: [], keys: {}, joy: { x: 0, y: 0 },
    current: null, npcSay: null, running: false, last: 0, dpr: 1, waterAnim: 0,
    companion: null, zones: [], petBark: 0,
    view: { th: 0, sy: 0.72, el: 1, rot: 0 }
  };

  /* ───────────── CAMERA VIEWS ───────────── */
  const VIEWS = { top: { th: 0, sy: 1, el: 0 }, tilt: { th: 0, sy: 0.72, el: 1 }, iso: { th: Math.PI / 4, sy: 0.5, el: 1 } };
  const VIEW_ORDER = ['top', 'tilt', 'iso'];
  const VIEW_NAMES = { top: 'Top-down', tilt: 'Tilted 3D', iso: 'Isometric' };
  function viewTarget() {
    const m = VIEWS[IVC.Settings.get('cameraView')] || VIEWS.tilt;
    return { th: m.th + state.view.rot * Math.PI / 2, sy: m.sy, el: m.el };
  }
  function cycleView() {
    const cur = VIEW_ORDER.indexOf(IVC.Settings.get('cameraView'));
    const next = VIEW_ORDER[(cur + 1) % VIEW_ORDER.length];
    IVC.Settings.set('cameraView', next);
    if (IVC.UI && IVC.UI.toast) IVC.UI.toast('Camera · ' + VIEW_NAMES[next] + '  (V to change, Q / R to rotate)', 'score');
    IVC.Audio.play('tap');
  }
  function rotateView(d) { state.view.rot += d; IVC.Audio.play('tap'); }
  function vm() {
    const el = canvasEl(), z = state.zoom, v = state.view, co = Math.cos(v.th), si = Math.sin(v.th), sy = v.sy;
    const a = z * co, b = z * sy * si, c = -z * si, d = z * sy * co;
    return { a, b, c, d, e: el.width / 2 - (a * state.cam.x + c * state.cam.y), f: el.height / 2 - (b * state.cam.x + d * state.cam.y), co, si, sy, z, W: el.width, H: el.height };
  }
  function project(x, y) { const m = vm(); return { x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f }; }
  function unproject(X, Y) {
    const m = vm(), rx = (X - m.W / 2) / m.z, ry = (Y - m.H / 2) / (m.z * m.sy);
    return { x: state.cam.x + m.co * rx + m.si * ry, y: state.cam.y - m.si * rx + m.co * ry };
  }
  const BREED_NAMES = { dog: 'Sheru', beagle: 'Moti', husky: 'Barfi', dalmatian: 'Chitti', pug: 'Bholu', pariah: 'Kalu', cat: 'Billo', smilodon: 'Dantu' };
  function petKind() { const k = IVC.Settings.get('companionKind'); return (IVC.PetArt && IVC.PetArt.COL[k]) ? k : 'dog'; }



  /* ───────────── COMPANION (in-city) ───────────── */
  function makeCompanion(p) {
    return {
      kind: 'companion', id: 'companion', x: p.x + 20, y: p.y + 10, vx: 0, vy: 0, speed: 0,
      face: 1, dir: 'right', phase: 0, blink: 0, nextBlink: 2, hop: 0, lie: 0, sit: 0,
      t: 0, say: 0, sayText: '', resting: false, chasing: false, react: 0,
      act: null, actCool: 4, wander: null, idleT: 0, playerIdle: 0, stuck: 0
    };
  }
  function petSay(c, txt, t) { c.sayText = txt; c.say = t || 1.4; }
  function patCompanion() {
    const c = state.companion; if (!c) return;
    c.hop = 1; c.act = null; c.wander = null;
    const k = petKind();
    petSay(c, k === 'cat' ? 'Purr…' : k === 'smilodon' ? 'Mrrow!' : 'Woof!', 1.4);
    IVC.Audio.play(k === 'cat' ? 'purr' : k === 'smilodon' ? 'roar' : 'whine');   // the recorded whimper
  }
  function startCompanionAct(c) {
    const W_ = [['scratch', 3], ['yawn', 2], ['sniff', 3], ['shake', 2], ['hop', 2], ['look', 3], ['lie', c.playerIdle > 6 && c.idleT > 6 ? 3 : 0], ['bark', 1]];
    const tot = W_.reduce((a, q) => a + q[1], 0);
    let r = Math.random() * tot, type = 'look';
    for (const q of W_) { r -= q[1]; if (r <= 0) { type = q[0]; break; } }
    const dur = { scratch: 1.8, yawn: 1.6, sniff: 2.2, shake: 1, hop: 1.6, look: 1.4, lie: 9 + Math.random() * 8, bark: 0.8 }[type];
    c.act = { type: type, t: 0, dur: dur, nextHop: 0.05 };
    if (type === 'yawn') IVC.Audio.play('whine');
    if (type === 'bark') { petSay(c, petKind() === 'cat' ? 'Meow.' : 'Woof!', 1); IVC.Audio.play(petKind() === 'cat' ? 'purr' : 'yap'); c.hop = 0.8; }
    if (type === 'lie') petSay(c, 'Zzz…', 1.2);
  }
  function updateCompanion(dt, p) {
    const c = state.companion;
    c.t += dt;
    if (c.say > 0) c.say -= dt;
    c.nextBlink -= dt; if (c.nextBlink <= 0) { c.blink = 0.16; c.nextBlink = 2.4 + Math.random() * 4.2; }
    c.blink = Math.max(0, c.blink - dt);
    c.hop = Math.max(0, c.hop - dt * 3.4);
    const dxp = p.x - c.x, dyp = p.y - c.y, dist = Math.hypot(dxp, dyp);
    c.playerIdle = p.moving ? 0 : c.playerIdle + dt;
    if (p.moving) { c.wander = null; if (c.act && c.act.type === 'lie') petSay(c, '*yawn*', 1); }

    // sit when you are close, get up and follow when you walk away
    if (!c.wander) {
      if (c.resting && dist > 56) { c.resting = false; c.act = null; c.hop = 0.7; if (Math.random() < 0.6) IVC.Audio.play('yip'); }
      else if (!c.resting && dist < 30 && c.speed < 12) c.resting = true;
    }
    let tx = p.x, ty = p.y, goal = 24;
    if (c.wander) { tx = c.wander.x; ty = c.wander.y; goal = 5; }
    const d = Math.hypot(tx - c.x, ty - c.y);
    if (!c.chasing && d > goal + 14 && (!c.resting || c.wander)) { c.chasing = true; c.react = 0.12 + Math.random() * 0.1; }
    if (c.chasing && d <= goal) c.chasing = false;
    c.react = Math.max(0, c.react - dt);
    let want = 0;
    if (c.chasing && !c.react && (!c.resting || c.wander)) {
      const gait = c.wander ? 30 : 90;          // one steady pace
      want = Math.min(gait, Math.max(0, d - goal) * 3.2);
    }
    const ux = d > 0.001 ? (tx - c.x) / d : 0, uy = d > 0.001 ? (ty - c.y) / d : 0;
    const dvx = ux * want - c.vx, dvy = uy * want - c.vy, dvl = Math.hypot(dvx, dvy);
    const cur = Math.hypot(c.vx, c.vy);
    const acc = want > cur ? 240 : 480;
    const stp = Math.min(dvl, acc * dt);
    if (dvl > 0.0001) { c.vx += dvx / dvl * stp; c.vy += dvy / dvl * stp; }
    const nx = c.x + c.vx * dt, ny = c.y + c.vy * dt;
    const bx = canWalk(nx, c.y), by = canWalk(c.x, ny);
    if (bx) c.x = nx; else c.vx = 0;
    if (by) c.y = ny; else c.vy = 0;
    c.speed = Math.hypot(c.vx, c.vy);
    if (want > 20 && c.speed < 6) c.stuck += dt; else c.stuck = 0;
    if ((c.stuck > 1.4 && dist > 50) || dist > 260) { c.x = p.x - 6; c.y = p.y + 6; c.vx = c.vy = 0; c.stuck = 0; c.wander = null; }

    // face along the SCREEN direction of travel so it reads correctly from any camera angle
    const sv = Math.cos(state.view.th) * c.vx - Math.sin(state.view.th) * c.vy;
    if (sv < -6) c.dir = 'left'; else if (sv > 6) c.dir = 'right';
    c.face += ((c.dir === 'left' ? -1 : 1) - c.face) * Math.min(1, dt * 15);
    if (c.speed > 8) { c.phase += Math.min(15, c.speed * dt / (6.5 * 0.78 * 1.3)); c.idleT = 0; }
    else { c.idleT += dt; c.phase += dt * 1.5; }
    c.sit = c.resting && c.idleT > 0.8 ? Math.min(1, (c.idleT - 0.8) * 3) : 0;
    c.lie += (((c.act && c.act.type === 'lie') ? 1 : 0) - c.lie) * Math.min(1, dt * 4);

    // idle life
    if (c.wander && Math.hypot(c.wander.x - c.x, c.wander.y - c.y) < 8) { c.wander = null; c.resting = true; c.chasing = false; c.act = { type: 'sniff', t: 0, dur: 2, nextHop: 0 }; }
    if (c.resting && !c.wander) {
      if (c.act) {
        c.act.t += dt;
        if (c.act.type === 'hop' && c.act.t >= c.act.nextHop) { c.hop = 1; c.act.nextHop += 0.5; if (Math.random() < 0.6) IVC.Audio.play('yip'); }
        if (c.act.type === 'look' && !c.act.turned && c.act.t > c.act.dur * 0.5) { c.act.turned = true; c.dir = c.dir === 'left' ? 'right' : 'left'; }
        if (c.act.type === 'sniff' && Math.random() < dt * 3) IVC.Audio.play('sniff');
        if (c.act.t >= c.act.dur) { c.act = null; c.actCool = 2.5 + Math.random() * 4.5; }
      } else {
        c.actCool -= dt;
        if (c.actCool <= 0 && c.idleT > 1.2) startCompanionAct(c);
        else if (c.playerIdle > 5 && c.idleT > 2.5 && Math.random() < dt * 0.1) {
          for (let i = 0; i < 8; i++) {
            const ang = Math.random() * Math.PI * 2, r = 22 + Math.random() * 20;
            const wx = c.x + Math.cos(ang) * r, wy = c.y + Math.sin(ang) * r;
            if (canWalk(wx, wy) && Math.hypot(wx - p.x, wy - p.y) < 50) { c.wander = { x: wx, y: wy }; break; }
          }
        }
        if (c.sit > 0.9 && Math.random() < dt * 0.15) IVC.Audio.play('pant');
      }
    } else if (c.act) c.act = null;
    if (dist < 120 && Math.random() < dt * 0.02 && c.say <= 0 && c.resting) { petSay(c, (BREED_NAMES[petKind()] || 'Sheru') + '!', 2); }
  }

  const canvasEl = () => document.getElementById('worldCanvas');
  const minimapEl = () => document.getElementById('minimap');
  let miniBase = null, miniBaseCity = null;
  let raf = null;

  /* ───────────── INIT CITY ───────────── */
  function enter(cityId) {
    const city = IVC.CITIES[cityId];
    if (!city) return;
    closePanels();
    state.city = city;
    state.render = buildBase(city);
    state.hour = IVC.Settings.get('timeOfDay');
    state.t = 0; state.particles = []; state.current = null; state.npcSay = null;
    state.player = {
      x: city.spawn.x * TILE + TILE / 2,
      y: city.spawn.y * TILE + TILE / 2,
      dir: 'down', frame: 0, moving: false, dist: 0
    };
    state.cam.x = state.player.x; state.cam.y = state.player.y;
    state.view.rot = 0;
    { const tv = viewTarget(); state.view.th = tv.th; state.view.sy = tv.sy; state.view.el = tv.el; }

    state.entities = [];
    (city.monuments || []).forEach(m => {
      state.entities.push({
        kind: 'monument', id: m.id, ref: m,
        x: (m.x + (m.w || 1) / 2) * TILE,
        y: (m.y + (m.h || 1) / 2) * TILE,
        r: Math.max(22, ((m.w || 1) + (m.h || 1)) * 6)
      });
    });
    (city.artifacts || []).forEach(a => {
      state.entities.push({ kind: 'artefact', id: a.id, ref: a, x: a.x * TILE + TILE / 2, y: a.y * TILE + TILE / 2, r: 24 });
    });
    (city.npcs || []).forEach(n => {
      state.entities.push({ kind: 'npc', id: n.role, ref: n, x: n.x * TILE + TILE / 2, y: n.y * TILE + TILE / 2, r: 22, home: { x: n.x, y: n.y }, phase: Math.random() * 6 });
    });
    (city.animals || []).forEach(a => {
      state.entities.push({
        kind: 'animal', ref: a, x: a.x * TILE + TILE / 2, y: a.y * TILE + TILE / 2, r: 16,
        home: { x: a.x, y: a.y }, frame: 0,
        wander: { t: Math.random() * 5, tx: a.x * TILE + TILE / 2, ty: a.y * TILE + TILE / 2 }
      });
    });

    // animate a few NPCs
    state.entities.forEach(e => {
      if (e.kind === 'npc' && Math.random() < 0.5) e.wander = { t: Math.random() * 4, tx: e.x, ty: e.y };
    });

    // zones + animal companion
    state.zones = (city.zones || []).slice();
    if (!state.zones.length) {
      (city.areas || []).forEach(a => {
        const labels = {
          citadel: { en: 'Citadel', hi: 'गढ़ी', hing: 'Citadel' },
          town: { en: 'Lower Town', hi: 'निचला शहर', hing: 'Lower Town' },
          cemetery: { en: 'Cemetery', hi: 'कब्रिस्तान', hing: 'Cemetery' },
          workmen: { en: "Workmen's Quarters", hi: 'श्रमिक आवास', hing: "Workmen's Quarters" },
          ceremonial: { en: 'Ceremonial Ground', hi: 'अनुष्ठान मैदान', hing: 'Ceremonial Ground' }
        };
        if (labels[a.kind]) state.zones.push({ x: a.x, y: a.y, w: a.w, h: a.h, label: labels[a.kind] });
      });
    }
    state.companion = null;
    if (IVC.Settings.get('companion')) state.companion = makeCompanion(state.player);

    state.active = true;
    IVC.Progress.visit(city.id);
    resize();
    buildMini();
    updateHUD();
    updateQuest();
    if (!state.running) { state.running = true; state.last = performance.now(); raf = requestAnimationFrame(loop); }
  }

  function exit() {
    state.active = false;
    state.running = false;
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    if (state.city) IVC.Settings.set('timeOfDay', +state.hour.toFixed(2));
    const prompt = document.getElementById('interactPrompt'); if (prompt) prompt.hidden = true;
    const action = document.getElementById('actionBtn'); if (action) action.hidden = true;
  }

  /* ───────────── SIZING ───────────── */
  function resize() {
    const el = canvasEl();
    if (!el) return;
    const w = el.clientWidth || window.innerWidth;
    const h = el.clientHeight || window.innerHeight;
    el.width = Math.max(320, Math.round(w));
    el.height = Math.max(240, Math.round(h));
    const base = el.width < 700 ? 1.42 : 1.95;
    state.zoom = Math.max(1.35, base * (IVC.Settings.get('pixelScale') || 1));
  }
  window.addEventListener('resize', () => { if (state.active) { resize(); } });

  /* ───────────── MINIMAP ───────────── */
  function buildMini() {
    const el = minimapEl();
    if (!el || !state.render) return;
    const W = el.width, H = el.height;
    const c = canvas(W, H);
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    g.fillStyle = '#1a2233'; g.fillRect(0, 0, W, H);
    const sc = Math.min(W / state.render.W, H / state.render.H);
    const dw = state.render.W * sc, dh = state.render.H * sc;
    g.drawImage(state.render.base, 0, 0, state.render.W * TILE, state.render.H * TILE, (W - dw) / 2, (H - dh) / 2, dw, dh);
    miniBase = c; miniBaseCity = state.city.id;
    miniBase.scale = sc; miniBase.ox = (W - dw) / 2; miniBase.oy = (H - dh) / 2;
  }

  function drawMini() {
    const el = minimapEl();
    if (!el || !miniBase) return;
    const g = el.getContext('2d');
    g.imageSmoothingEnabled = false;
    g.drawImage(miniBase, 0, 0);
    const sc = miniBase.scale, ox = miniBase.ox, oy = miniBase.oy;
    const p = state.player;
    // monuments
    (state.city.monuments || []).forEach(m => {
      g.fillStyle = 'rgba(240,201,106,.85)';
      g.fillRect(ox + (m.x + (m.w || 1) / 2) * TILE * sc - 1, oy + (m.y + (m.h || 1) / 2) * TILE * sc - 1, 2.5, 2.5);
    });
    // player
    g.fillStyle = '#ef6a4b';
    g.beginPath();
    g.arc(ox + p.x * sc, oy + p.y * sc, 3, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 1; g.stroke();
  }

  /* ───────────── INPUT ───────────── */
  function onKey(e, down) {
    if (!state.active) return;
    const k = e.key.toLowerCase();
    state.keys[k] = down;
    if (down && (k === 'e' || k === 'enter')) { e.preventDefault(); interact(); }
    if (down && k === 'v') cycleView();
    if (down && k === 'q') rotateView(-1);
    if (down && k === 'r') rotateView(1);
    if (down && k === 'm') { e.preventDefault(); IVC.World.togglePlan(); }
    if (down && k === 'i') { e.preventDefault(); IVC.UI.showFeatureIndex(); }
    if (down && k === 'escape') { IVC.World.closePanels(); }
  }
  window.addEventListener('keydown', e => {
    if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
    onKey(e, true);
  });
  window.addEventListener('keyup', e => onKey(e, false));

  function setupJoystick() {
    const joy = document.getElementById('joystick');
    const knob = document.getElementById('joyKnob');
    if (!joy || !knob) return;
    let id = null, cx = 0, cy = 0;
    function move(e) {
      const p = e.touches ? e.touches[0] : e;
      let dx = p.clientX - cx, dy = p.clientY - cy;
      const d = Math.hypot(dx, dy) || 1;
      const max = 32;
      if (d > max) { dx = dx / d * max; dy = dy / d * max; }
      knob.style.transform = `translate(${dx}px,${dy}px)`;
      state.joy.x = dx / max; state.joy.y = dy / max;
    }
    function end() {
      id = null; state.joy.x = 0; state.joy.y = 0;
      knob.style.transform = 'translate(0,0)';
    }
    joy.addEventListener('pointerdown', e => {
      const r = joy.getBoundingClientRect();
      cx = r.left + r.width / 2; cy = r.top + r.height / 2;
      id = e.pointerId;
      joy.setPointerCapture(id);
      move(e);
      e.preventDefault();
    });
    joy.addEventListener('pointermove', e => { if (id === e.pointerId) { move(e); e.preventDefault(); } });
    joy.addEventListener('pointerup', e => { if (id === e.pointerId) end(); });
    joy.addEventListener('pointercancel', end);
  }

  function setupCanvasTap() {
    const el = canvasEl();
    if (!el) return;
    let down = null;
    el.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; });
    el.addEventListener('pointerup', e => {
      if (!down) return;
      const dist = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      const dt = performance.now() - down.t;
      down = null;
      if (dist > 14 || dt > 600) return;
      const r = el.getBoundingClientRect();
      const upj = unproject(e.clientX - r.left, e.clientY - r.top);
      const wx = upj.x, wy = upj.y;
      const cp = state.companion;
      if (cp && Math.hypot(cp.x - wx, cp.y - (wy + 6)) < 20) { patCompanion(); return; }
      let best = null, bd = 1e9;
      state.entities.forEach(en => {
        if (en.kind === 'animal') return;
        const d = Math.hypot(en.x - wx, en.y - wy);
        if (d < Math.max(en.r, 26) && d < bd) { bd = d; best = en; }
      });
      if (best) { focusOn(best); openEntity(best); }
    });
  }

  /* ───────────── UPDATE ───────────── */
  function loop(now) {
    if (!state.running) return;
    const dt = Math.min(0.05, (now - state.last) / 1000 || 0.016);
    state.last = now;
    update(dt);
    render();
    raf = requestAnimationFrame(loop);
  }

  function update(dt) {
    state.t += dt;
    state.waterAnim += dt;
    {
      const tv = viewTarget(), vk = Math.min(1, dt * 4.5), v = state.view;
      v.th += (tv.th - v.th) * vk; v.sy += (tv.sy - v.sy) * vk; v.el += (tv.el - v.el) * vk;
    }

    // time of day
    const spd = IVC.Settings.get('timeSpeed');
    if (spd > 0) {
      state.hour = (state.hour + dt * spd * 0.04) % 24;
      updateClock();
    }
    if (IVC.Settings.get('syncUI')) {
      const want = (state.hour >= 6 && state.hour < 18.5) ? 'day' : 'night';
      if (document.documentElement.dataset.theme !== want) {
        document.documentElement.classList.add('theming');
        document.documentElement.dataset.theme = want;
        setTimeout(() => document.documentElement.classList.remove('theming'), 1200);
      }
    }

    const p = state.player;
    if (!p) return;
    let dx = 0, dy = 0;
    const K = state.keys;
    if (K['a'] || K['arrowleft']) dx -= 1;
    if (K['d'] || K['arrowright']) dx += 1;
    if (K['w'] || K['arrowup']) dy -= 1;
    if (K['s'] || K['arrowdown']) dy += 1;
    dx += state.joy.x; dy += state.joy.y;
    const len = Math.hypot(dx, dy);
    if (len > 1) { dx /= len; dy /= len; }
    const moving = len > 0.12;
    const wco = Math.cos(state.view.th), wsi = Math.sin(state.view.th);
    const wdx = dx * wco + dy * wsi, wdy = -dx * wsi + dy * wco;
    const speed = (IVC.Settings.get('fastTravel') && (K['shift'] || K['shiftleft'])) ? 118 : 72;
    if (!canWalk(p.x, p.y)) {                       // somehow inside a solid tile: step out instead of freezing
      const f = nearestFree(p.x, p.y);
      if (f) { p.x = f.x; p.y = f.y; }
    }
    if (moving) {
      const nx = p.x + wdx * speed * dt;
      const ny = p.y + wdy * speed * dt;
      const bx0 = p.x, by0 = p.y;
      if (canWalk(nx, p.y)) p.x = nx;
      if (canWalk(p.x, ny)) p.y = ny;
      if (p.x === bx0 && p.y === by0 && canWalk(nx, ny)) { p.x = nx; p.y = ny; }
      // pinned against a corner? slide along the obstacle along whichever axis is free
      if (p.x === bx0 && p.y === by0) {
        const sl = speed * dt * 0.8;
        const tries = [[sl, 0], [-sl, 0], [0, sl], [0, -sl]];
        tries.sort((a, b) => (b[0] * wdx + b[1] * wdy) - (a[0] * wdx + a[1] * wdy));
        for (const t2 of tries) { if ((t2[0] * wdx + t2[1] * wdy) > -0.01 && canWalk(p.x + t2[0], p.y + t2[1])) { p.x += t2[0]; p.y += t2[1]; break; } }
      }
      if (Math.abs(dx) > Math.abs(dy)) p.dir = dx > 0 ? 'right' : 'left';
      else p.dir = dy > 0 ? 'down' : 'up';
      p.dist += speed * dt;
      p.frame = Math.floor(p.dist / 9) % 4;
      if (Math.random() < dt * 6) IVC.Audio.play('step');
    } else {
      p.frame = 0;
    }
    p.moving = moving;

    // camera follow
    const el = canvasEl();
    const flat = Math.abs(Math.sin(state.view.th)) < 0.03 && Math.cos(state.view.th) > 0.97;
    const halfW = flat ? el.width / (2 * state.zoom) : 0, halfH = flat ? el.height / (2 * state.zoom * state.view.sy) : 0;
    const worldW = state.render.W * TILE, worldH = state.render.H * TILE;
    let tx = p.x, ty = p.y;
    tx = Math.max(halfW, Math.min(worldW - halfW, tx));
    ty = Math.max(halfH, Math.min(worldH - halfH, ty));
    state.cam.x += (tx - state.cam.x) * Math.min(1, dt * 8);
    state.cam.y += (ty - state.cam.y) * Math.min(1, dt * 8);

    // NPC + animal wander
    state.entities.forEach(e => {
      if ((e.kind !== 'npc' && e.kind !== 'animal') || !e.wander) return;
      const w = e.wander;
      w.t -= dt;
      if (w.t <= 0) {
        w.t = 2 + Math.random() * 4;
        const nx = e.home.x + (Math.random() - 0.5) * 2.4;
        const ny = e.home.y + (Math.random() - 0.5) * 2.4;
        if (nx > 1 && ny > 1 && nx < state.render.W - 1 && ny < state.render.H - 1) { w.tx = nx * TILE + TILE / 2; w.ty = ny * TILE + TILE / 2; }
      }
      const ex = w.tx - e.x, ey = w.ty - e.y;
      const d = Math.hypot(ex, ey);
      if (d > 2) {
        const sp = e.kind === 'animal' ? 6 : 10;
        e.x += ex / d * sp * dt;
        e.y += ey / d * sp * dt;
        e.dir = Math.abs(ex) > Math.abs(ey) ? (ex > 0 ? 'right' : 'left') : (ey > 0 ? 'down' : 'up');
        e.frame = Math.floor(state.t * 5) % 4;
      } else e.frame = 0;
    });

    // animal companion: follows, sits, scratches, naps, wanders — like a dog NPC
    const wantPet = !!IVC.Settings.get('companion');
    if (!wantPet && state.companion) state.companion = null;
    if (wantPet && !state.companion) state.companion = makeCompanion(p);
    if (state.companion) updateCompanion(dt, p);

    // proximity prompt
    const near = nearest();
    state.near = near;
    const prompt = document.getElementById('interactPrompt');
    const label = document.getElementById('interactLabel');
    const action = document.getElementById('actionBtn');
    if (near) {
      if (prompt) { prompt.hidden = false; }
      if (label) label.textContent = near.kind === 'npc' ? 'Talk' : 'Inspect';
      if (action) { action.hidden = false; }
    } else {
      if (prompt) prompt.hidden = true;
      if (action) action.hidden = true;
    }

    // npc speech timer
    if (state.npcSay && state.t > state.npcSay.until) state.npcSay = null;

    // smoke
    state.particles.forEach(pt => { pt.y -= dt * 9; pt.a -= dt * 0.5; });
    state.particles = state.particles.filter(pt => pt.a > 0);

    drawMini();
  }

  // nearest walkable point (spiral search); used to free the player if it ever ends up inside something solid
  function nearestFree(x, y, maxR) {
    for (let r = 2; r <= (maxR || 96); r += 3) {
      for (let k = 0; k < 20; k++) {
        const a = k / 20 * Math.PI * 2, px2 = x + Math.cos(a) * r, py2 = y + Math.sin(a) * r;
        if (canWalk(px2, py2)) return { x: px2, y: py2 };
      }
    }
    return null;
  }

  function canWalk(x, y) {
    const W = state.render.W, H = state.render.H;
    const pts = [[x - 3, y - 2], [x + 3, y - 2], [x - 3, y + 1], [x + 3, y + 1]];
    for (const pt of pts) {
      const tx = Math.floor(pt[0] / TILE), ty = Math.floor(pt[1] / TILE);
      if (tx < 0 || ty < 0 || tx >= W || ty >= H) return false;
      if (state.render.solid[ty * W + tx]) return false;
    }
    return true;
  }

  function nearest() {
    let best = null, bd = 1e9;
    state.entities.forEach(e => {
      if (e.kind === 'animal') return;
      const d = Math.hypot(e.x - state.player.x, e.y - state.player.y);
      const rad = e.kind === 'monument' ? Math.min(e.r, 40) : 26;
      if (d < rad && d < bd) { bd = d; best = e; }
    });
    return best;
  }

  function focusOn(e) {
    state.player.x = e.x;
    state.player.y = e.y + 10;
    state.cam.x = e.x; state.cam.y = e.y;
  }

  /* ───────────── RENDER ───────────── */
  function render() {
    const el = canvasEl();
    if (!el || !state.render) return;
    const g = el.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.imageSmoothingEnabled = false;
    const W = el.width, H = el.height, z = state.zoom;
    const m = vm();
    const elv = state.view.el;

    // sky/void behind map edges
    g.fillStyle = state.hour > 6 && state.hour < 18 ? '#b98a5e' : '#0e1626';
    g.fillRect(0, 0, W, H);

    // ground, drawn through the camera matrix
    g.setTransform(m.a, m.b, m.c, m.d, m.e, m.f);
    g.drawImage(state.render.base, 0, 0);
    const cs = [unproject(0, 0), unproject(W, 0), unproject(0, H), unproject(W, H)];
    const minX = Math.min(cs[0].x, cs[1].x, cs[2].x, cs[3].x), maxX = Math.max(cs[0].x, cs[1].x, cs[2].x, cs[3].x);
    const minY = Math.min(cs[0].y, cs[1].y, cs[2].y, cs[3].y), maxY = Math.max(cs[0].y, cs[1].y, cs[2].y, cs[3].y);

    // water shimmer
    const t = state.waterAnim;
    g.globalAlpha = 0.5;
    state.render.waterRects.forEach(wr => {
      if (wr.x > maxX || wr.x + wr.w < minX || wr.y > maxY || wr.y + wr.h < minY) return;
      for (let i = 0; i < 5; i++) {
        const yy = wr.y + ((t * 8 + i * 37) % wr.h);
        const xx = wr.x + ((i * 53 + t * 12) % Math.max(1, wr.w - 30));
        px(g, xx, yy, 12, 1, 'rgba(200,245,240,.55)');
      }
    });
    g.globalAlpha = 1;

    // smoke
    state.render.smoke.forEach((s, i) => {
      const ph = (t * 0.25 + s.t) % 1;
      const x = s.x + Math.sin(ph * 6 + i) * 5;
      const y = s.y - ph * 26;
      g.globalAlpha = (1 - ph) * 0.22;
      disc(g, x, y, 3 + ph * 5, '#e8dcc0');
    });
    g.globalAlpha = 1;

    // cast shadows of the extruded buildings
    const boxes = (state.render.boxes || []).filter(b => b.x < maxX + 40 && b.x + b.w > minX - 40 && b.y < maxY + 40 && b.y + b.h > minY - 40);
    if (elv > 0.02) {
      g.fillStyle = 'rgba(30,16,8,.24)';
      boxes.forEach(b => { const o = b.ht * elv; g.fillRect(b.x + o * 0.55, b.y + o * 0.45, b.w, b.h); });
    }

    // depth-sorted world: buildings and every character together
    const co = m.co, si = m.si, cx = state.cam.x, cy = state.cam.y;
    const key = (x, y) => si * (x - cx) + co * (y - cy);
    const draws = [];
    state.entities.forEach(e => {
      if (e.kind === 'monument') return;
      if (e.x < minX - 70 || e.x > maxX + 70 || e.y < minY - 90 || e.y > maxY + 90) return;
      draws.push({ k: key(e.x, e.y), e });
    });
    draws.push({ k: key(state.player.x, state.player.y), e: { kind: 'player', x: state.player.x, y: state.player.y } });
    if (state.companion) draws.push({ k: key(state.companion.x, state.companion.y), e: state.companion });
    if (elv > 0.02) {
      boxes.forEach(b => {
        const ks = [key(b.x, b.y), key(b.x + b.w, b.y), key(b.x + b.w, b.y + b.h), key(b.x, b.y + b.h)];
        draws.push({ k: Math.max(ks[0], ks[1], ks[2], ks[3]), box: b });
      });
    }
    draws.sort((a, b) => a.k - b.k);

    draws.forEach(d => {
      if (d.box) { drawBox(g, m, d.box, elv); return; }
      const e = d.e;
      const q = project(e.x, e.y);
      g.setTransform(z, 0, 0, z, 0, 0);
      const X = q.x / z, Y = q.y / z;
      if (e.kind === 'companion') {
        const kind = petKind();
        const night = state.hour < 5.8 || state.hour > 18.6;
        IVC.PetArt.draw(g, X, Y, 0.78, kind, {
          face: e.face, moving: e.speed > 8, speed: e.speed * 4, phase: e.phase, blink: e.blink,
          sit: e.sit, lie: e.lie, act: e.act, hop: e.hop, t: state.t, night: night
        });
        if (e.say > 0) {
          g.globalAlpha = Math.min(1, e.say);
          drawBubble(g, X, Y - 24, e.sayText || ((BREED_NAMES[kind] || 'Sheru') + '!'));
          g.globalAlpha = 1;
        }
      } else if (e.kind === 'player') {
        PX.drawPerson(g, X, Y, {
          dir: state.player.dir, frame: state.player.moving ? state.player.frame : 0,
          scale: 1.35, cloth: P.cloth, top: P.indigo, turban: '#d9c48f', jewellery: true
        });
      } else if (e.kind === 'npc') {
        const n = e.ref;
        PX.drawPerson(g, X, Y, {
          dir: e.dir || 'down', frame: e.frame || 0, scale: (n.scale || 1) * 1.3,
          female: n.female, role: n.role, cloth: n.female ? '#c96a4a' : P.cloth,
          top: n.female ? '#b4462f' : P.indigo, turban: n.role === 'trader' ? '#e0c07a' : null,
          jewellery: true, bare: n.role === 'child'
        });
        if (state.npcSay && state.npcSay.npc === e) drawBubble(g, X, Y - 42, IVC.i18n.tr(n.line));
      } else if (e.kind === 'artefact') {
        drawArtefact(g, e, X, Y);
      } else if (e.kind === 'animal') {
        g.globalAlpha = 0.22; g.fillStyle = '#1a0e06';
        g.beginPath(); g.ellipse(X, Y, 9, 3, 0, 0, Math.PI * 2); g.fill();
        g.globalAlpha = 1;
        PX.drawAnimal(g, X, Y, e.ref.kind, e.frame || 0, { scale: 1.35 });
      }
    });

    // lighting: dusk/dawn tint everywhere; at night a dark layer with lantern,
    // torch and kiln light cut out of it, plus drifting fireflies
    const light = lighting(state.hour);
    if (light.a > 0.001) {
      const night = light.a > 0.3;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.fillStyle = light.color;
      g.globalAlpha = night ? light.a * 0.28 : light.a;
      g.fillRect(0, 0, W, H);
      g.globalAlpha = 1;
      if (light.a > 0.22) drawNightLights(g, W, H, 0, 0, z, light);
      if (light.a > 0.25) {
        g.setTransform(z, 0, 0, z, 0, 0);
        g.globalAlpha = (light.a - 0.25) * 1.4;
        (state.city.monuments || []).forEach((mm, i) => {
          if (i % 2) return;
          const qq = project((mm.x + (mm.w || 1) / 2) * TILE, (mm.y + (mm.h || 1) / 2) * TILE);
          px(g, qq.x / z - 2, qq.y / z - 2, 4, 3, '#f0c96a');
        });
        g.globalAlpha = 1;
      }
    }

    g.setTransform(z, 0, 0, z, 0, 0);
    drawLabels(g, 0, 0, W / z, H / z);

    // vignette
    g.setTransform(1, 0, 0, 1, 0, 0);
    const vg = g.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(10,6,2,.34)');
    g.fillStyle = vg;
    g.fillRect(0, 0, W, H);
  }

  // an extruded building: visible walls with brick courses and a door, then the roof lifted off the ground
  function drawBox(g, m, b, elv) {
    const z = m.z, hh = b.ht * elv * z;
    const Pj = (x, y) => ({ x: m.a * x + m.c * y + m.e, y: m.b * x + m.d * y + m.f });
    const pts = [Pj(b.x, b.y), Pj(b.x + b.w, b.y), Pj(b.x + b.w, b.y + b.h), Pj(b.x, b.y + b.h)];
    const normals = [[0, -1], [1, 0], [0, 1], [-1, 0]];
    g.setTransform(1, 0, 0, 1, 0, 0);
    for (let i = 0; i < 4; i++) {
      const nx = normals[i][0], ny = normals[i][1];
      if (m.si * nx + m.co * ny <= 0.02) continue;          // faces away from the camera
      const A = pts[i], B = pts[(i + 1) % 4];
      const side = Math.abs(m.co * nx - m.si * ny);
      g.fillStyle = shade(b.col, Math.round(-6 - side * 22));
      g.beginPath(); g.moveTo(A.x, A.y); g.lineTo(B.x, B.y); g.lineTo(B.x, B.y - hh); g.lineTo(A.x, A.y - hh); g.closePath(); g.fill();
      g.strokeStyle = 'rgba(40,18,8,.22)'; g.lineWidth = 1;
      const n = Math.max(2, Math.round(b.ht * elv / 3.5));
      g.beginPath();
      for (let k = 1; k < n; k++) { const h2 = hh * k / n; g.moveTo(A.x, A.y - h2); g.lineTo(B.x, B.y - h2); }
      g.stroke();
      if (i === 2) {
        const d0 = { x: A.x + (B.x - A.x) * 0.42, y: A.y + (B.y - A.y) * 0.42 }, d1 = { x: A.x + (B.x - A.x) * 0.58, y: A.y + (B.y - A.y) * 0.58 };
        const dh = Math.min(hh * 0.6, 9 * z);
        g.fillStyle = '#2a1a10';
        g.beginPath(); g.moveTo(d0.x, d0.y); g.lineTo(d1.x, d1.y); g.lineTo(d1.x, d1.y - dh); g.lineTo(d0.x, d0.y - dh); g.closePath(); g.fill();
      }
      g.fillStyle = 'rgba(20,10,4,.28)';
      g.beginPath(); g.moveTo(A.x, A.y); g.lineTo(B.x, B.y); g.lineTo(B.x, B.y - 2); g.lineTo(A.x, A.y - 2); g.closePath(); g.fill();
    }
    // roof: the baked top view, lifted
    g.setTransform(m.a, m.b, m.c, m.d, m.e, m.f - hh);
    g.drawImage(state.render.base, b.x, b.y, b.w, b.h, b.x, b.y, b.w, b.h);
    g.strokeStyle = 'rgba(255,226,180,.38)'; g.lineWidth = 1.4 / z;
    g.strokeRect(b.x + 0.5, b.y + 0.5, b.w - 1, b.h - 1);
    g.setTransform(1, 0, 0, 1, 0, 0);
  }

  /* ───────────── NIGHT LIGHTS ───────────── */
  let nightCv = null;
  function drawNightLights(g, W, H, camX, camY, z, light) {
    if (!nightCv) nightCv = document.createElement('canvas');
    if (nightCv.width !== W || nightCv.height !== H) { nightCv.width = W; nightCv.height = H; }
    const n = nightCv.getContext('2d');
    const depth = Math.min(1, (light.a - 0.22) / 0.34);
    const t = state.t;
    n.globalCompositeOperation = 'source-over';
    n.clearRect(0, 0, W, H);
    n.fillStyle = '#060c24';
    n.globalAlpha = 0.62 * depth;
    n.fillRect(0, 0, W, H);
    n.globalAlpha = 1;
    // moonlit blue wash
    n.globalCompositeOperation = 'source-over';
    const sources = [];
    const p = state.player;
    sources.push({ x: p.x, y: p.y - 8, r: 200, warm: 0.9, flick: 0.04 });
    if (state.companion) sources.push({ x: state.companion.x, y: state.companion.y - 6, r: 26, warm: 0.3, flick: 0 });
    (state.city.monuments || []).forEach((m, i) => {
      sources.push({ x: (m.x + (m.w || 1) / 2) * TILE, y: (m.y + (m.h || 1) / 2) * TILE, r: 90 + (m.w || 1) * 6, warm: 1, flick: 0.1, seed: i });
    });
    (state.render.smoke || []).forEach(s => sources.push({ x: s.x, y: s.y + 6, r: 44, warm: 1, flick: 0.14, seed: s.x }));
    n.globalCompositeOperation = 'destination-out';
    sources.forEach(s => {
      const _q = project(s.x, s.y), sx = _q.x, sy = _q.y;
      const r = s.r * z * (1 + Math.sin(t * 9 + (s.seed || 0)) * s.flick);
      if (sx < -r || sy < -r || sx > W + r || sy > H + r) return;
      const gr = n.createRadialGradient(sx, sy, r * 0.05, sx, sy, r);
      gr.addColorStop(0, 'rgba(0,0,0,1)');
      gr.addColorStop(0.45, 'rgba(0,0,0,0.8)');
      gr.addColorStop(0.75, 'rgba(0,0,0,0.3)');
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      n.fillStyle = gr; n.beginPath(); n.arc(sx, sy, r, 0, Math.PI * 2); n.fill();
    });
    g.save();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.drawImage(nightCv, 0, 0);
    // warm additive glow where the light falls
    g.globalCompositeOperation = 'lighter';
    sources.forEach(s => {
      const _q = project(s.x, s.y), sx = _q.x, sy = _q.y;
      const r = s.r * z * 0.8 * (1 + Math.sin(t * 9 + (s.seed || 0)) * s.flick);
      if (sx < -r || sy < -r || sx > W + r || sy > H + r) return;
      const gr = g.createRadialGradient(sx, sy, 0, sx, sy, r);
      gr.addColorStop(0, 'rgba(255,176,84,' + (0.20 * s.warm * depth) + ')');
      gr.addColorStop(1, 'rgba(255,176,84,0)');
      g.fillStyle = gr; g.beginPath(); g.arc(sx, sy, r, 0, Math.PI * 2); g.fill();
    });
    // fireflies
    if (!document.body.classList.contains('reduce-motion')) {
      for (let i = 0; i < 18; i++) {
        const fx = ((i * 137.5 + Math.sin(t * 0.3 + i) * 40 + t * (6 + i % 5)) % (W + 40)) - 20;
        const fy = ((i * 91.3 + Math.cos(t * 0.4 + i * 2) * 30) % H + H) % H;
        const blink = Math.max(0, Math.sin(t * 1.7 + i * 1.9));
        if (blink < 0.05) continue;
        const gr = g.createRadialGradient(fx, fy, 0, fx, fy, 9);
        gr.addColorStop(0, 'rgba(200,255,150,' + (0.85 * blink * depth) + ')');
        gr.addColorStop(1, 'rgba(200,255,150,0)');
        g.fillStyle = gr; g.fillRect(fx - 9, fy - 9, 18, 18);
      }
    }
    // open fires: wooden torches flank every monument, and the player carries one
    g.globalCompositeOperation = 'source-over';
    const flame = (X, Y, sz, seed, stick) => {
      const f1 = 1 + 0.13 * Math.sin(t * 13 + seed) + 0.07 * Math.sin(t * 23 + seed * 2), f2 = 1 + 0.18 * Math.sin(t * 17 + seed * 3);
      if (stick) {
        g.fillStyle = 'rgba(0,0,0,.3)'; g.beginPath(); g.ellipse(X + 2 * sz, Y + 15 * sz, 6 * sz, 2 * sz, 0, 0, 7); g.fill();
        const pg = g.createLinearGradient(X - 2 * sz, 0, X + 2 * sz, 0); pg.addColorStop(0, '#2a150a'); pg.addColorStop(0.5, '#8a5a30'); pg.addColorStop(1, '#3a200e');
        g.fillStyle = pg; g.fillRect(X - 1.8 * sz, Y, 3.6 * sz, 15 * sz);
        g.fillStyle = 'rgba(0,0,0,.35)'; for (let k = 0; k < 4; k++) g.fillRect(X - 1.8 * sz, Y + 3 * sz + k * 3 * sz, 3.6 * sz, 0.8 * sz);
      }
      g.fillStyle = '#24120a'; g.beginPath(); g.ellipse(X, Y - 1 * sz, 3.6 * sz, 4.4 * sz, 0, 0, 7); g.fill();
      g.fillStyle = '#ff9a3a'; g.beginPath(); g.ellipse(X, Y - 4 * sz, 2.4 * sz, 1.2 * sz, 0, 0, 7); g.fill();
      const tear = (w, h, col, dx) => { g.fillStyle = col; g.beginPath(); g.moveTo(X + dx - w, Y - 4 * sz); g.quadraticCurveTo(X + dx - w * 1.1, Y - 4 * sz - h * 0.55, X + dx, Y - 4 * sz - h); g.quadraticCurveTo(X + dx + w * 1.1, Y - 4 * sz - h * 0.55, X + dx + w, Y - 4 * sz); g.closePath(); g.fill(); };
      tear(4.2 * sz, 13 * sz * f1, 'rgba(232,84,26,.95)', Math.sin(t * 9 + seed) * 0.8 * sz);
      tear(3 * sz, 10 * sz * f2, '#ffa530', Math.sin(t * 11 + seed) * 0.5 * sz);
      tear(1.6 * sz, 6.5 * sz * f1, '#ffe58a', 0);
      for (let k = 0; k < 2; k++) {                       // a spark or two
        const ph = (t * 0.9 + k * 0.5 + seed) % 1;
        g.fillStyle = 'rgba(255,190,90,' + (1 - ph) + ')'; g.fillRect(X + Math.sin(ph * 6 + k) * 4 * sz, Y - 8 * sz - ph * 16 * sz, 1.4 * sz, 1.4 * sz);
      }
    };
    (state.city.monuments || []).forEach((m, i) => {
      const mw = (m.w || 1), mh = (m.h || 1);
      [[m.x * TILE - 5, (m.y + mh) * TILE + 2], [(m.x + mw) * TILE + 5, (m.y + mh) * TILE + 2]].forEach((pt, k) => {
        const q = project(pt[0], pt[1]);
        if (q.x < -30 || q.y < -40 || q.x > W + 30 || q.y > H + 60) return;
        flame(q.x, q.y - 16 * z * 0.5, z * 0.62, i * 3 + k, true);
      });
    });
    { // the explorer's own torch: held at the hip and leaning slightly outwards, same wooden pole and layered flame
      const p = state.player, q = project(p.x + (p.dir === 'left' ? -8 : 8), p.y - 6), lean = p.dir === 'left' ? -0.2 : 0.2;
      g.save(); g.translate(q.x, q.y); g.rotate(lean);
      flame(0, -6 * z, z * 0.82, 7, true);
      g.restore();
    }
    g.restore();
  }

  function drawArtefact(g, e, X, Y) {
    const a = e.ref;
    const found = IVC.Progress.hasEgg(state.city.id + ':' + a.id) || IVC.Progress.hasArtefact(state.city.id + ':' + a.id);
    px(g, X - 12, Y - 4, 24, 6, 'rgba(40,24,12,.22)');
    px(g, X - 9, Y - 7, 18, 6, P.stone2);
    px(g, X - 8, Y - 8, 16, 2, P.stone);
    const bob = Math.sin(state.t * 2 + e.x) * 2;
    const art = PX.artefact(a.art, 40, true);
    g.drawImage(art, Math.round(X - 20), Math.round(Y - 46 + bob), 40, 40);
    if (a.egg && !found && IVC.Settings.get('hints')) {
      const d = Math.hypot(e.x - state.player.x, e.y - state.player.y);
      if (d < 90) {
        g.globalAlpha = 0.4 + Math.sin(state.t * 6) * 0.35;
        const spx = X + 14, spy = Y - 40 + Math.sin(state.t * 3) * 3;
        px(g, spx - 1, spy - 4, 2, 9, P.gold2);
        px(g, spx - 4, spy - 1, 9, 2, P.gold2);
        g.globalAlpha = 1;
      }
    }
  }

  function drawLabel(g, x, y, text) {
    g.font = '9px "Courier New", monospace';
    const w = g.measureText(text).width + 8;
    g.fillStyle = 'rgba(18,14,10,.62)';
    g.fillRect(Math.round(x - w / 2), Math.round(y - 8), Math.round(w), 12);
    g.fillStyle = '#f2e4c6';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, Math.round(x), Math.round(y - 2));
    g.textAlign = 'start';
    g.textBaseline = 'alphabetic';
  }

  function tagBox(g, x, y, text, color, alpha, size) {
    size = size || 8;
    g.font = `600 ${size}px "Courier New", monospace`;
    const w = Math.ceil(g.measureText(text).width) + 10;
    const h = size + 7;
    const bx = Math.round(x - w / 2), by = Math.round(y - h);
    g.globalAlpha = alpha;
    g.fillStyle = 'rgba(14,10,7,.78)';
    g.fillRect(bx, by, w, h);
    g.strokeStyle = color;
    g.lineWidth = 0.8;
    g.strokeRect(bx + .5, by + .5, w - 1, h - 1);
    g.fillStyle = color;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText(text, Math.round(x), by + h / 2 + .5);
    g.textAlign = 'start';
    g.textBaseline = 'alphabetic';
    g.globalAlpha = 1;
    return { x: bx, y: by, w, h };
  }

  function drawLabels(g, camX, camY, viewW, viewH) {
    if (!IVC.Settings.get('labels')) return;
    const p = state.player;
    const items = [];
    const zz = state.zoom;
    const inView = (x, y, pad) => { const q = project(x, y); pad = (pad || 80) * zz; return q.x > -pad && q.x < viewW * zz + pad && q.y > -pad && q.y < viewH * zz + pad; };

    // zone labels — broad, teal, always in view
    (state.zones || []).forEach(z => {
      const x = (z.x + z.w / 2) * TILE, y = (z.y + z.h / 2) * TILE;
      if (!inView(x, y, 120)) return;
      const d = Math.hypot(x - p.x, y - p.y);
      items.push({ x, y: y - 6, text: '▸ ' + IVC.i18n.tr(z.label), color: '#8fd0cd', alpha: Math.max(.35, 1 - d / 900), size: 10, zone: true, d });
    });

    // every monument
    (state.city.monuments || []).forEach(m => {
      const x = (m.x + (m.w || 1) / 2) * TILE, y = (m.y + (m.h || 1) / 2) * TILE + ((m.h || 1) * TILE) / 2;
      if (!inView(x, y, 40)) return;
      const d = Math.hypot(x - p.x, y - p.y);
      if (d > 620) return;
      items.push({ x, y: y + 8, text: IVC.i18n.tr(m.name), color: '#f0c96a', alpha: Math.max(.3, 1 - d / 680), size: 9, d });
    });

    // every artefact, with eggs hidden until found
    (state.city.artifacts || []).forEach(a => {
      const x = a.x * TILE + TILE / 2, y = a.y * TILE + TILE / 2 - 22;
      if (!inView(x, y, 30)) return;
      const d = Math.hypot(x - p.x, y - p.y);
      if (d > 460) return;
      const found = IVC.Progress.hasEgg(state.city.id + ':' + a.id) || IVC.Progress.hasArtefact(state.city.id + ':' + a.id);
      const text = a.egg && !found ? '✦ Hidden detail' : IVC.i18n.tr(a.name);
      items.push({ x, y: y - 14, text, color: a.egg ? '#e8b95f' : '#f2e4c6', alpha: Math.max(.28, 1 - d / 500), size: 8, d });
    });

    // nearby people
    (state.city.npcs || []).forEach(n => {
      const x = n.x * TILE + TILE / 2, y = n.y * TILE + TILE / 2 - 24;
      if (!inView(x, y, 30)) return;
      const d = Math.hypot(x - p.x, y - p.y);
      if (d > 120) return;
      items.push({ x, y, text: n.role.charAt(0).toUpperCase() + n.role.slice(1), color: '#c9b68e', alpha: Math.max(.35, 1 - d / 140), size: 8, d });
    });

    // nearest first, then avoid overlaps
    items.forEach(it => { const q = project(it.x, it.y); it.x = q.x / zz; it.y = q.y / zz; });
    // characters are obstacles: a label that would cover one is lifted above its head, or dropped
    const obst = [];
    const addOb = e => { if (!e) return; const q = project(e.x, e.y); obst.push({ x: q.x / zz - 12, y: q.y / zz - 48, w: 24, h: 52 }); };
    addOb(state.player); addOb(state.companion);
    state.entities.forEach(e => { if (e.kind === 'npc' || e.kind === 'animal') addOb(e); });
    items.sort((a, b) => a.d - b.d);
    const boxes = [];
    let count = 0;
    items.forEach(it => {
      if (count > 18) return;
      g.font = `600 ${it.size}px "Courier New", monospace`;
      const w = Math.ceil(g.measureText(it.text).width) + 10;
      const h = it.size + 7;
      let box = { x: it.x - w / 2, y: it.y - h, w, h };
      const hit = b => obst.find(o => !(b.x + b.w < o.x || b.x > o.x + o.w || b.y + b.h < o.y || b.y > o.y + o.h));
      const o1 = hit(box);
      if (o1) { it.y = o1.y - 4; box = { x: it.x - w / 2, y: it.y - h, w, h }; if (hit(box)) return; }
      if (boxes.some(b => !(box.x + box.w < b.x || box.x > b.x + b.w || box.y + box.h < b.y || box.y > b.y + b.h))) return;
      boxes.push(box);
      tagBox(g, it.x, it.y, it.text, it.color, it.alpha, it.size);
      count++;
    });
  }

  function drawBubble(g, x, y, text) {
    g.font = '9px "Courier New", monospace';
    const maxW = 150;
    const words = String(text).split(' ');
    const lines = [];
    let cur = '';
    words.forEach(w => {
      if ((cur + ' ' + w).trim().length > 34) { lines.push(cur.trim()); cur = w; }
      else cur += ' ' + w;
    });
    if (cur.trim()) lines.push(cur.trim());
    const w = Math.min(maxW, Math.max(...lines.map(l => g.measureText(l).width)) + 12);
    const h = lines.length * 12 + 8;
    const bx = x - w / 2, by = y - h;
    g.fillStyle = 'rgba(255,250,240,.95)';
    g.fillRect(Math.round(bx), Math.round(by), Math.round(w), Math.round(h));
    g.fillStyle = 'rgba(255,250,240,.95)';
    g.beginPath(); g.moveTo(x - 4, by + h); g.lineTo(x + 4, by + h); g.lineTo(x, by + h + 6); g.fill();
    g.fillStyle = '#2b1b12';
    g.textAlign = 'center';
    lines.forEach((l, i) => g.fillText(l, Math.round(x), Math.round(by + 12 + i * 12)));
    g.textAlign = 'start';
  }

  function lighting(h) {
    // keyframes: hour -> [color, alpha]
    const K = [
      [0, '#0a1730', 0.56], [4.2, '#0a1730', 0.54],
      [5.6, '#6b4a6b', 0.40], [6.6, '#e8945a', 0.26],
      [8, '#f7d9a0', 0.05], [10, '#ffffff', 0],
      [16, '#ffffff', 0], [17.6, '#e9a25c', 0.20],
      [18.8, '#b45a44', 0.36], [20, '#2b2a52', 0.50],
      [22, '#0a1730', 0.56], [24, '#0a1730', 0.56]
    ];
    let a = K[0], b = K[K.length - 1];
    for (let i = 0; i < K.length - 1; i++) {
      if (h >= K[i][0] && h <= K[i + 1][0]) { a = K[i]; b = K[i + 1]; break; }
    }
    const f = (h - a[0]) / Math.max(0.001, b[0] - a[0]);
    return { color: f < 0.5 ? a[1] : b[1], a: a[2] + (b[2] - a[2]) * f };
  }

  /* ───────────── INTERACTION ───────────── */
  function interact() {
    const near = state.near || nearest();
    if (near) openEntity(near);
  }

  function openEntity(e) {
    state.current = e;
    const city = state.city;
    if (e.kind === 'npc') {
      state.npcSay = { npc: e, until: state.t + 6 };
      IVC.Audio.play('tap');
      return;
    }
    const ref = e.ref;
    const panel = document.getElementById('infoPanel');
    const thumb = document.getElementById('infoThumb');
    const kind = document.getElementById('infoKind');
    const title = document.getElementById('infoTitle');
    const meta = document.getElementById('infoMeta');
    const body = document.getElementById('infoBody');
    const egg = document.getElementById('infoEgg');
    const eggNote = document.getElementById('infoEggNote');
    const source = document.getElementById('infoSource');
    const next = document.getElementById('infoNext');
    if (!panel) return;

    kind.textContent = e.kind === 'monument' ? 'MONUMENT' : (ref.egg ? 'HIDDEN DETAIL' : 'ARTEFACT');
    title.textContent = IVC.i18n.tr(ref.name);
    meta.textContent = IVC.i18n.tr(ref.meta);
    body.textContent = IVC.i18n.tr(ref.body);
    source.textContent = ref.source || '';

    thumb.innerHTML = '<span class="art-rays"></span><span class="art-halo"></span><span class="art-dust"></span><span class="art-dust d2"></span><span class="art-dust d3"></span>';
    const art = PX.artefact(artFor(ref, e.kind), 112);
    art.className = 'art-float';
    thumb.appendChild(art);
    const ped = document.createElement('span'); ped.className = 'art-ped'; thumb.appendChild(ped);
    panel.classList.toggle('is-egg', !!ref.egg);
    panel.classList.remove('pop'); void panel.offsetWidth; panel.classList.add('pop');

    let isNew = false;
    if (ref.egg) {
      isNew = IVC.Progress.addEgg(city.id + ':' + ref.id);
      egg.hidden = false;
      eggNote.textContent = IVC.i18n.tr(ref.eggNote || { en: 'A small detail worth knowing.', hi: 'जानने लायक छोटी बात।', hing: 'Chhoti si detail worth knowing.' });
      IVC.Audio.play('unlock');
      IVC.Progress.quest(city.id, ref.id);
    } else {
      IVC.Progress.addArtefact(city.id + ':' + ref.id);
      egg.hidden = true;
      IVC.Audio.play('seal');
      if (city.quests && city.quests.includes(ref.id)) IVC.Progress.quest(city.id, ref.id);
    }
    if (e.kind === 'monument' && city.quests && city.quests.includes(ref.id)) IVC.Progress.quest(city.id, ref.id);

    const qDone = (city.quests || []).filter(id => IVC.Progress.questDone(city.id, id)).length;
    next.hidden = qDone >= (city.quests || []).length;
    panel.hidden = false;
    updateQuest();
    if (isNew) {
      const totalEggs = (IVC.CITY_ORDER || []).reduce((n, id) => {
        const c = IVC.CITIES[id];
        return n + (c ? (c.artifacts || []).filter(a => a.egg).length : 0);
      }, 0);
      const total = IVC.Progress.get().eggs.length;
      IVC.UI.toast(IVC.i18n.t('egg_unlocked') + ' · ' + total + '/' + totalEggs, 'egg');
      if (total >= totalEggs) setTimeout(() => IVC.UI.modal(IVC.i18n.t('all_eggs'), IVC.i18n.t('all_eggs')), 700);
    }
    IVC.UI.refreshCodex();
  }

  function artFor(ref, kind) {
    if (ref.art) return ref.art;
    const map = {
      granary: 'granary', bath: 'bath', reservoir: 'reservoir', stadium: 'stadium',
      cemetery: 'grave', drain: 'drain', gate: 'signboard', workshop: 'beads',
      castle: 'brick', hall: 'script-tablet', platform: 'wheel', checkdam: 'drain',
      houses: 'tree', workmen: 'pot', well: 'well'
    };
    return map[ref.type] || 'script-seal';
  }

  function nextQuest() {
    const city = state.city;
    const todo = (city.quests || []).filter(id => !IVC.Progress.questDone(city.id, id));
    if (!todo.length) { closePanels(); return; }
    const target = todo[0];
    const e = state.entities.find(x => x.id === target);
    if (e) { focusOn(e); openEntity(e); }
  }

  function closePanels() {
    const p = document.getElementById('infoPanel'); if (p) p.hidden = true;
    const c = document.getElementById('cityMapPanel'); if (c) c.hidden = true;
  }

  function togglePlan() {
    const panel = document.getElementById('cityMapPanel');
    if (!panel) return;
    if (!panel.hidden) { panel.hidden = true; return; }
    const cv = document.getElementById('cityMapCanvas');
    drawPlan(cv);
    panel.hidden = false;
  }

  function drawPlan(cv) {
    if (!cv || !state.render) return;
    const g = cv.getContext('2d');
    g.imageSmoothingEnabled = false;
    const W = cv.width, H = cv.height;
    g.fillStyle = '#0e1626'; g.fillRect(0, 0, W, H);
    const pad = 26;
    const sc = Math.min((W - pad * 2) / (state.render.W * TILE), (H - pad * 2) / (state.render.H * TILE));
    const dw = state.render.W * TILE * sc, dh = state.render.H * TILE * sc;
    const ox = (W - dw) / 2, oy = (H - dh) / 2;
    g.drawImage(state.render.base, 0, 0, state.render.W * TILE, state.render.H * TILE, ox, oy, dw, dh);
    // monument markers (numbered)
    (state.city.monuments || []).forEach((m, i) => {
      const x = ox + (m.x + (m.w || 1) / 2) * TILE * sc;
      const y = oy + (m.y + (m.h || 1) / 2) * TILE * sc;
      g.fillStyle = 'rgba(20,14,8,.75)';
      g.beginPath(); g.arc(x, y, 8, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#f0c96a';
      g.beginPath(); g.arc(x, y, 6.5, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#241708';
      g.font = 'bold 8px "Courier New", monospace';
      g.textAlign = 'center'; g.textBaseline = 'middle';
      g.fillText(String(i + 1), x, y + 0.5);
      g.textAlign = 'start'; g.textBaseline = 'alphabetic';
    });
    // player
    const px2 = ox + state.player.x * sc, py2 = oy + state.player.y * sc;
    g.fillStyle = '#ef6a4b';
    g.beginPath(); g.arc(px2, py2, 4, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#fff'; g.lineWidth = 1.5; g.stroke();
    // title
    g.fillStyle = '#f2e4c6';
    g.font = '10px "Courier New", monospace';
    g.fillText(state.city.name.toUpperCase() + ' · PLAN', 10, 16);
    g.fillStyle = 'rgba(242,228,198,.55)';
    g.font = '8px "Courier New", monospace';
    g.fillText('N ↑ · interpretive reconstruction', 10, H - 8);
    const legend = document.getElementById('cmpLegend');
    if (legend) {
      const mons = (state.city.monuments || []).map((m, i) =>
        `<span class="cmp-mon"><b>${i + 1}</b>${IVC.i18n.tr(m.name)}</span>`).join('');
      legend.innerHTML = mons +
        '<span class="cmp-mon cmp-key"><i style="width:8px;height:8px;border-radius:50%;background:#ef6a4b;display:inline-block"></i>You</span>' +
        '<span class="cmp-mon cmp-key"><i style="width:8px;height:8px;border-radius:50%;background:#3f8f9a;display:inline-block"></i>Water</span>';
    }
  }

  /* ───────────── HUD ───────────── */
  function updateHUD() {
    const c = state.city;
    if (!c) return;
    const n = document.getElementById('hudCityName'); if (n) n.textContent = c.name;
    const m = document.getElementById('hudCityMeta');
    if (m) m.textContent = c.id === 'dholavira' ? 'Citadel · Middle Town · Reservoirs' : 'Citadel · Lower Town';
    updateClock();
  }

  function updateClock() {
    const h = Math.floor(state.hour), mi = Math.floor((state.hour - h) * 60);
    const txt = String(h).padStart(2, '0') + ':' + String(mi).padStart(2, '0');
    const el = document.getElementById('clockText'); if (el) el.textContent = txt;
    const ic = document.getElementById('clockIcon');
    if (ic) ic.textContent = (state.hour >= 6 && state.hour < 18.5) ? '☀' : '☾';
    const tpr = document.getElementById('tpRange');
    if (tpr && document.activeElement !== tpr) tpr.value = state.hour;
    const tpt = document.getElementById('tpTime'); if (tpt) tpt.textContent = txt;
  }

  function updateQuest() {
    const c = state.city; if (!c) return;
    const done = (c.quests || []).filter(id => IVC.Progress.questDone(c.id, id)).length;
    const total = (c.quests || []).length;
    const txt = document.getElementById('questText');
    const cnt = document.getElementById('questCount');
    if (done >= total) {
      if (txt) txt.textContent = IVC.i18n.t('all_found');
    } else {
      if (txt) txt.textContent = IVC.i18n.tr(c.questTitle);
    }
    if (cnt) cnt.textContent = done + '/' + total;
  }

  /* ───────────── PUBLIC ───────────── */
  IVC.World = {
    cycleView, rotateView, enter, exit, resize, togglePlan, closePanels, nextQuest, updateQuest, updateHUD,
    get city() { return state.city; },
    get hour() { return state.hour; },
    setHour(h) { state.hour = h; updateClock(); },
    get player() { return state.player; },
    setup() { setupJoystick(); setupCanvasTap(); }
  };
})(window.IVC);
