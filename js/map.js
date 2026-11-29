/* ═══════════════════════════════════════════════════════════════
   MAP — the subcontinent, its rivers and 30 Harappan sites
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  const PX = IVC.PX;
  const { P, px, line, disc, poly, canvas, rng, shade } = PX;

  const BOUNDS = { lon0: 58.5, lon1: 93.5, lat0: 38.5, lat1: 5.5 };
  const BASE_W = 1000, BASE_H = 820;

  // simplified coastline / border, lon-lat
  const LAND = [
    [61.6, 25.2], [63.0, 25.3], [64.6, 25.2], [66.2, 25.0], [67.4, 24.4],
    [68.4, 23.7], [69.6, 22.9], [70.8, 21.8], [72.0, 21.2], [72.7, 20.4],
    [73.4, 18.9], [74.2, 17.2], [75.2, 15.6], [76.3, 13.4], [77.4, 11.0],
    [78.2, 9.2], [79.0, 8.2], [79.9, 9.4], [80.2, 11.6], [80.6, 13.6],
    [81.6, 15.8], [82.9, 17.6], [84.4, 19.2], [86.0, 20.6], [87.2, 21.5],
    [88.3, 21.7], [89.2, 22.2], [90.2, 22.6], [90.9, 22.0], [91.4, 22.6],
    [91.6, 23.6], [92.2, 24.6], [92.4, 25.6], [91.6, 26.4], [90.4, 26.9],
    [89.2, 27.2], [88.0, 27.8], [86.6, 28.4], [85.0, 29.0], [83.4, 29.8],
    [81.6, 30.6], [79.8, 31.4], [78.0, 32.6], [76.2, 33.8], [74.6, 34.6],
    [73.2, 35.4], [71.8, 36.4], [70.4, 37.2], [68.8, 37.4], [67.2, 37.0],
    [65.6, 36.4], [64.0, 35.4], [62.8, 34.2], [61.8, 32.4], [61.2, 30.2],
    [61.0, 28.0], [61.3, 26.4], [61.6, 25.2]
  ];

  const RIVERS = [
    { name: 'Indus', pts: [[75.4, 34.6], [74.2, 33.6], [73.0, 32.4], [72.2, 31.0], [71.4, 29.6], [70.4, 28.6], [69.4, 27.4], [68.6, 26.2], [68.2, 25.2], [67.6, 24.4]] },
    { name: 'Ganges', pts: [[78.6, 30.6], [79.8, 28.8], [81.2, 27.2], [82.8, 26.0], [84.6, 25.4], [86.4, 24.8], [88.0, 23.6], [88.8, 22.6]] },
    { name: 'Yamuna', pts: [[77.6, 30.6], [77.8, 28.8], [78.6, 27.2], [80.2, 26.2], [82.0, 25.6]] },
    { name: 'Sutlej', pts: [[76.8, 31.4], [75.6, 31.0], [74.2, 30.4], [72.8, 29.8], [71.4, 29.2]] },
    { name: 'Ravi', pts: [[75.6, 32.4], [74.4, 31.8], [73.2, 31.2], [72.2, 30.6]] },
    { name: 'Narmada', pts: [[81.4, 22.6], [79.6, 22.4], [77.8, 22.2], [76.0, 21.9], [74.2, 21.8], [72.8, 21.7]] },
    { name: 'Godavari', pts: [[74.0, 19.8], [76.0, 19.4], [78.0, 19.0], [79.8, 18.6], [81.6, 17.8]] },
    { name: 'Mahanadi', pts: [[81.6, 20.8], [83.2, 20.6], [84.8, 20.6], [86.2, 20.4]] },
    { name: 'Kabul', pts: [[69.4, 34.6], [70.2, 34.2], [71.0, 33.8], [71.8, 33.2]] }
  ];

  const GHAGGAR = [[77.2, 30.8], [76.2, 30.2], [75.0, 29.9], [73.8, 29.7], [72.6, 29.5], [71.4, 29.2], [70.4, 28.8]];

  // trade: a sea lane out of Lothal towards Meluhha's customers, and overland caravan routes
  const SEA = [[72.25, 22.5], [70.4, 21.7], [67.6, 23.5], [64.6, 24.9], [61.6, 25.4], [58.9, 24.2]];
  const CARAVANS = [
    [[72.86, 30.63], [70.4, 29.0], [68.14, 27.33]],
    [[76.11, 29.28], [74.4, 30.0], [72.86, 30.63]],
    [[68.14, 27.33], [69.3, 25.4], [70.21, 23.89], [72.25, 22.5]]
  ];
  function along(pts, u, W, H) {
    const sp = pts.map(q => toScreen(q[0], q[1], W, H));
    let tot = 0; const seg = [];
    for (let i = 1; i < sp.length; i++) { const l = Math.hypot(sp[i].x - sp[i - 1].x, sp[i].y - sp[i - 1].y); seg.push(l); tot += l; }
    let d = ((u % 1) + 1) % 1 * tot;
    for (let i = 0; i < seg.length; i++) {
      if (d <= seg[i]) { const f = d / (seg[i] || 1); return { x: sp[i].x + (sp[i + 1].x - sp[i].x) * f, y: sp[i].y + (sp[i + 1].y - sp[i].y) * f, a: Math.atan2(sp[i + 1].y - sp[i].y, sp[i + 1].x - sp[i].x) }; }
      d -= seg[i];
    }
    const e = sp[sp.length - 1]; return { x: e.x, y: e.y, a: 0 };
  }
  function cloudAt(i, t, W, H) {
    // monsoon clouds roll in from the Arabian Sea towards the north-east
    const x = ((i * 237 + t * 13) % (W + 420)) - 210;
    const y = H * 0.9 - ((i * 151 + t * 7) % (H * 1.2)) + Math.sin(t * 0.3 + i) * 10;
    return { x: x, y: y, r: 54 + (i % 3) * 18 };
  }

  const state = {
    selected: 'mohenjodaro',
    filter: 'all',
    scale: 1, ox: 0, oy: 0,
    dragging: false, lastX: 0, lastY: 0, moved: 0,
    hover: null, ready: false, t: 0, raf: null, dpr: 1
  };

  function proj(lon, lat, W, H) {
    const x = (lon - BOUNDS.lon0) / (BOUNDS.lon1 - BOUNDS.lon0) * BASE_W;
    const y = (BOUNDS.lat0 - lat) / (BOUNDS.lat0 - BOUNDS.lat1) * BASE_H;
    return { x, y };
  }

  function toScreen(lon, lat, W, H) {
    const p = proj(lon, lat, W, H);
    return {
      x: (p.x - BASE_W / 2) * state.scale + W / 2 + state.ox,
      y: (p.y - BASE_H / 2) * state.scale + H / 2 + state.oy
    };
  }
  function toGeo(sx, sy, W, H) {
    const bx = (sx - W / 2 - state.ox) / state.scale + BASE_W / 2;
    const by = (sy - H / 2 - state.oy) / state.scale + BASE_H / 2;
    return {
      lon: BOUNDS.lon0 + bx / BASE_W * (BOUNDS.lon1 - BOUNDS.lon0),
      lat: BOUNDS.lat0 - by / BASE_H * (BOUNDS.lat0 - BOUNDS.lat1)
    };
  }

  function filtered() {
    return IVC.SITES.filter(s => {
      if (state.filter === 'all') return true;
      if (state.filter === 'major') return !!s.major;
      if (state.filter === 'coastal') return !!s.coastal;
      if (state.filter === 'late') return !!s.late;
      return true;
    });
  }

  /* ───────────── DRAW ───────────── */
  function draw() {
    const el = document.getElementById('mapCanvas');
    if (!el) return;
    const W = el.width, H = el.height;
    const g = el.getContext('2d');
    g.imageSmoothingEnabled = false;
    g.clearRect(0, 0, W, H);

    // ocean
    const og = g.createLinearGradient(0, 0, 0, H);
    og.addColorStop(0, '#204a55');
    og.addColorStop(1, '#173c48');
    g.fillStyle = og;
    g.fillRect(0, 0, W, H);

    const t = state.t;
    // swell drifting across the sea
    g.strokeStyle = 'rgba(190,235,235,.12)'; g.lineWidth = 1.2; g.beginPath();
    for (let j = 0; j < 15; j++) {
      const y = (j + 0.5) * H / 15;
      for (let c = 0; c < 9; c++) {
        const x = ((c * (W / 8) + t * (8 + (j % 4) * 3) + j * 37) % (W + 60)) - 30;
        g.moveTo(x, y); g.quadraticCurveTo(x + 7, y - 4 - Math.sin(t * 1.4 + j + c) * 1.6, x + 14, y); g.quadraticCurveTo(x + 21, y + 4, x + 28, y);
      }
    }
    g.stroke();
    // ocean grid
    g.strokeStyle = 'rgba(160,220,220,.07)';
    g.lineWidth = 1;
    for (let i = 0; i < 40; i++) {
      const p = toScreen(BOUNDS.lon0 + i, BOUNDS.lat0, W, H);
      const q = toScreen(BOUNDS.lon0 + i, BOUNDS.lat1, W, H);
      g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke();
    }
    for (let i = 0; i < 40; i++) {
      const p = toScreen(BOUNDS.lon0, BOUNDS.lat1 + i, W, H);
      const q = toScreen(BOUNDS.lon1, BOUNDS.lat1 + i, W, H);
      g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(q.x, q.y); g.stroke();
    }

    const tracePath = () => {
      g.beginPath();
      LAND.forEach((pt, i) => { const q = toScreen(pt[0], pt[1], W, H); i ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y); });
      g.closePath();
    };
    // shallow continental shelf, then a cast shadow on the sea floor and an extruded land slab
    g.lineJoin = 'round';
    tracePath(); g.strokeStyle = 'rgba(110,200,205,.10)'; g.lineWidth = 34 * state.scale + 10; g.stroke();
    tracePath(); g.strokeStyle = 'rgba(150,225,225,.16)'; g.lineWidth = 15 * state.scale + 6; g.stroke();
    const depth = 8 + 7 * state.scale;
    g.save(); g.translate(depth * 0.9, depth * 1.7 + 4); tracePath(); g.fillStyle = 'rgba(4,18,24,.38)'; g.fill(); g.restore();
    for (let d = depth; d > 0; d -= 2) {
      g.save(); g.translate(0, d); tracePath();
      g.fillStyle = d > depth * 0.55 ? '#4f3520' : d > depth * 0.2 ? '#6b4b2c' : '#8a6a42'; g.fill(); g.restore();
    }

    // land top
    g.save();
    tracePath();
    const lg = g.createLinearGradient(0, 0, 0, H);
    lg.addColorStop(0, '#cdb083');
    lg.addColorStop(.45, '#c2a173');
    lg.addColorStop(1, '#b18f61');
    g.fillStyle = lg;
    g.fill();
    g.strokeStyle = '#5d4026';
    g.lineWidth = 2.5;
    g.stroke();
    g.clip();
    // hill-shading: lit from the north-west
    const hs = g.createLinearGradient(0, 0, W, H);
    hs.addColorStop(0, 'rgba(255,248,225,.20)'); hs.addColorStop(0.5, 'rgba(0,0,0,0)'); hs.addColorStop(1, 'rgba(50,25,8,.20)');
    g.fillStyle = hs; g.fillRect(0, 0, W, H);

    // terrain stipple
    const r = rng(77);
    for (let i = 0; i < 380; i++) {
      const x = r() * W, y = r() * H;
      g.fillStyle = r() < .5 ? 'rgba(120,90,54,.10)' : 'rgba(240,220,180,.10)';
      g.fillRect(x, y, 2, 2);
    }

    // Himalaya: lit and shaded faces, snow caps, long cast shadows
    for (let i = 0; i < 34; i++) {
      const lon = 70 + i * 0.62, lat = 33.4 + Math.sin(i * 0.7) * 0.9;
      const base = toScreen(lon + 0.28, lat, W, H);
      const w = 14 * state.scale + 6, h = (18 + Math.abs(Math.sin(i * 1.3)) * 15) * state.scale + 8;
      g.fillStyle = 'rgba(50,30,12,.22)';
      g.beginPath(); g.moveTo(base.x - w * 0.4, base.y); g.lineTo(base.x + w, base.y); g.lineTo(base.x + w + h * 0.7, base.y + h * 0.28); g.lineTo(base.x + h * 0.4, base.y + 2); g.closePath(); g.fill();
      g.fillStyle = '#d2b98e';
      g.beginPath(); g.moveTo(base.x - w, base.y); g.lineTo(base.x, base.y - h); g.lineTo(base.x + w * 0.1, base.y); g.closePath(); g.fill();
      g.fillStyle = '#8c7048';
      g.beginPath(); g.moveTo(base.x, base.y - h); g.lineTo(base.x + w, base.y); g.lineTo(base.x + w * 0.1, base.y); g.closePath(); g.fill();
      g.fillStyle = 'rgba(252,248,238,.95)';
      g.beginPath(); g.moveTo(base.x, base.y - h); g.lineTo(base.x - w * 0.32, base.y - h * 0.66); g.lineTo(base.x - w * 0.08, base.y - h * 0.72); g.lineTo(base.x + w * 0.12, base.y - h * 0.6); g.lineTo(base.x + w * 0.34, base.y - h * 0.68); g.closePath(); g.fill();
    }

    // Thar desert
    const thar = toScreen(71.6, 27.4, W, H);
    const tr = 70 * state.scale;
    for (let i = 0; i < 220; i++) {
      const a = r() * Math.PI * 2, rad = Math.sqrt(r()) * tr;
      g.fillStyle = 'rgba(224,196,140,.35)';
      g.fillRect(thar.x + Math.cos(a) * rad, thar.y + Math.sin(a) * rad * 0.7, 2, 2);
    }

    // Ghaggar–Hakra palaeochannel: a dying river, its dashes fading in and out
    g.setLineDash([6, 7]); g.lineDashOffset = -t * 5;
    g.strokeStyle = 'rgba(90,140,150,' + (0.42 + Math.sin(t * 0.9) * 0.28) + ')';
    g.lineWidth = 2;
    g.beginPath();
    GHAGGAR.forEach((pt, i) => { const q = toScreen(pt[0], pt[1], W, H); i ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y); });
    g.stroke();
    g.setLineDash([]); g.lineDashOffset = 0;

    // rivers: dark bed, then glints that run downstream
    RIVERS.forEach(rv => {
      g.lineCap = 'round'; g.lineJoin = 'round';
      g.beginPath();
      rv.pts.forEach((pt, i) => { const q = toScreen(pt[0], pt[1], W, H); i ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y); });
      g.strokeStyle = 'rgba(30,90,100,.55)'; g.lineWidth = Math.max(3, 4.4 * state.scale); g.stroke();
      g.strokeStyle = 'rgba(63,143,154,.92)'; g.lineWidth = Math.max(1.6, 2.6 * state.scale); g.stroke();
      g.setLineDash([3, 15]); g.lineDashOffset = -t * 26;
      g.strokeStyle = 'rgba(225,250,250,.85)'; g.lineWidth = Math.max(.9, 1.2 * state.scale); g.stroke();
      g.setLineDash([]); g.lineDashOffset = 0;
    });

    // shadows of the monsoon clouds crossing the land
    for (let i = 0; i < 5; i++) {
      const c = cloudAt(i, t, W, H);
      const sg = g.createRadialGradient(c.x + 40, c.y + 54, 4, c.x + 40, c.y + 54, c.r);
      sg.addColorStop(0, 'rgba(30,18,6,.20)'); sg.addColorStop(1, 'rgba(30,18,6,0)');
      g.fillStyle = sg; g.fillRect(c.x - c.r + 40, c.y - c.r + 54, c.r * 2, c.r * 2);
    }

    g.restore();

    // trade lanes: ships out of Lothal, caravans over land
    g.setLineDash([4, 8]); g.lineDashOffset = -t * 8; g.lineWidth = 1.4;
    g.strokeStyle = 'rgba(246,236,214,.26)';
    [SEA].concat(CARAVANS).forEach(rt => {
      g.beginPath(); rt.forEach((pt, i) => { const q = toScreen(pt[0], pt[1], W, H); i ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y); }); g.stroke();
    });
    g.setLineDash([]); g.lineDashOffset = 0;
    const kS = 0.8 + state.scale * 0.35;
    for (let i = 0; i < 3; i++) {
      const u = (t * 0.018 + i / 3) % 1;
      for (let k = 6; k > 0; k--) { const tp = along(SEA, u - k * 0.006, W, H); g.fillStyle = 'rgba(235,250,250,' + (0.32 - k * 0.045) + ')'; g.beginPath(); g.arc(tp.x, tp.y + 3 * kS, 1.8, 0, 7); g.fill(); }
      const sp = along(SEA, u, W, H), bob = Math.sin(t * 2 + i * 2) * 1.2;
      g.save(); g.translate(sp.x, sp.y + bob);
      g.fillStyle = 'rgba(5,20,25,.35)'; g.beginPath(); g.ellipse(2, 4 * kS, 8 * kS, 2.2 * kS, 0, 0, 7); g.fill();
      g.fillStyle = '#5a3a1c'; g.beginPath(); g.moveTo(-7 * kS, 0); g.lineTo(7 * kS, 0); g.lineTo(4 * kS, 3.5 * kS); g.lineTo(-4 * kS, 3.5 * kS); g.fill();
      g.fillStyle = '#f1e4c6'; g.beginPath(); g.moveTo(0, -11 * kS); g.lineTo(6 * kS, -1 * kS); g.lineTo(0, -1 * kS); g.fill();
      g.fillStyle = '#3a2410'; g.fillRect(-0.6, -12 * kS, 1.2, 12 * kS);
      g.restore();
    }
    CARAVANS.forEach((rt, ri) => {
      for (let i = 0; i < 3; i++) {
        const u = (t * 0.02 + i / 3 + ri * 0.17) % 1, cp = along(rt, u, W, H), hop = Math.abs(Math.sin(t * 7 + i + ri)) * 1.6;
        g.fillStyle = 'rgba(40,24,10,.3)'; g.fillRect(cp.x - 3, cp.y + 2, 7, 2);
        g.fillStyle = '#7a4b2a'; g.fillRect(cp.x - 3, cp.y - 3 - hop, 6, 4);
        g.fillStyle = '#e8d6b0'; g.fillRect(cp.x - 1, cp.y - 6 - hop, 2, 3);
      }
    });

    // Sri Lanka
    const sl = toScreen(80.7, 7.6, W, H);
    g.fillStyle = '#c2a173';
    g.beginPath();
    g.ellipse(sl.x, sl.y, 13 * state.scale, 20 * state.scale, 0.2, 0, Math.PI * 2);
    g.fill();
    g.strokeStyle = '#5d4026'; g.lineWidth = 2; g.stroke();

    // region labels
    g.textAlign = 'center';
    (IVC.REGIONS || []).forEach(rg => {
      const s = toScreen(rg.lon, rg.lat, W, H);
      g.font = `italic ${Math.round(rg.size * state.scale * .8 + 6)}px "Outfit", sans-serif`;
      g.fillStyle = 'rgba(35,25,15,.34)';
      g.fillText(rg.name, s.x, s.y);
    });
    g.textAlign = 'start';

    // sites
    const list = filtered();
    list.forEach(s => {
      const p = toScreen(s.lon, s.lat, W, H);
      if (p.x < -30 || p.x > W + 30 || p.y < -30 || p.y > H + 30) return;
      const isSel = s.id === state.selected;
      const isHov = s.id === state.hover;
      const col = s.major ? '#b4462f' : s.coastal ? '#1d6d68' : s.late ? '#c08b2e' : '#6d5442';
      const rad = s.major ? 6.5 : 4;
      // ripples radiate from the selected site
      if (isSel) {
        for (let k = 0; k < 3; k++) {
          const ph = (t * 0.8 + k / 3) % 1;
          g.strokeStyle = 'rgba(240,201,106,' + (0.85 * (1 - ph)) + ')'; g.lineWidth = 2;
          g.beginPath(); g.arc(p.x, p.y, rad + 3 + ph * 24, 0, Math.PI * 2); g.stroke();
        }
      }
      if (s.major) {                         // warm glow + a fluttering pennant on a pole
        const gl = g.createRadialGradient(p.x, p.y, 2, p.x, p.y, 20 + Math.sin(t * 2 + p.x) * 3);
        gl.addColorStop(0, 'rgba(240,150,80,.40)'); gl.addColorStop(1, 'rgba(240,150,80,0)');
        g.fillStyle = gl; g.fillRect(p.x - 26, p.y - 26, 52, 52);
        g.fillStyle = 'rgba(20,14,8,.3)'; g.beginPath(); g.ellipse(p.x + 5, p.y + 4, 8, 3, 0, 0, 7); g.fill();
        g.fillStyle = '#4a3320'; g.fillRect(p.x - 0.6, p.y - 17, 1.4, 12);
        const fl = Math.sin(t * 6 + p.x * 0.1) * 2;
        g.fillStyle = '#e0714f';
        g.beginPath(); g.moveTo(p.x + 0.8, p.y - 17); g.lineTo(p.x + 9, p.y - 15 + fl * 0.4); g.lineTo(p.x + 6, p.y - 13.5 + fl); g.lineTo(p.x + 9, p.y - 11 + fl * 0.5); g.lineTo(p.x + 0.8, p.y - 11); g.fill();
      }
      g.fillStyle = 'rgba(20,14,8,.35)';
      g.beginPath(); g.arc(p.x + 1, p.y + 1, rad, 0, Math.PI * 2); g.fill();
      g.fillStyle = col;
      g.beginPath(); g.arc(p.x, p.y, rad, 0, Math.PI * 2); g.fill();
      g.strokeStyle = isSel ? '#f0c96a' : 'rgba(255,248,232,.85)';
      g.lineWidth = isSel || isHov ? 2 : 1.2;
      g.stroke();
      if (s.major) {
        g.fillStyle = 'rgba(255,248,232,.9)';
        g.beginPath(); g.arc(p.x, p.y, 1.7, 0, Math.PI * 2); g.fill();
      }
    });

    // labels — selected first, then hover, then majors; skip collisions
    const labels = list
      .filter(s => s.major || s.id === state.hover || s.id === state.selected)
      .map(s => {
        const p = toScreen(s.lon, s.lat, W, H);
        return { s, p, pri: s.id === state.selected ? 0 : s.id === state.hover ? 1 : 2 };
      })
      .filter(o => o.p.x > -40 && o.p.x < W + 40 && o.p.y > -40 && o.p.y < H + 40)
      .sort((a, b) => a.pri - b.pri);
    const placed = [];
    labels.forEach(o => {
      g.font = o.pri === 2 ? 'bold 10px "Outfit", sans-serif' : 'bold 11px "Outfit", sans-serif';
      const tw = g.measureText(o.s.name).width;
      const bx = o.p.x - tw / 2 - 4, by = o.p.y - 24, bw = tw + 8, bh = 14;
      const hit = placed.some(r => !(bx + bw < r.x || bx > r.x + r.w || by + bh < r.y || by > r.y + r.h));
      if (hit) return;
      placed.push({ x: bx, y: by, w: bw, h: bh });
      g.fillStyle = 'rgba(20,14,8,.62)';
      g.fillRect(bx, by, bw, bh);
      g.fillStyle = o.pri === 0 ? '#f0c96a' : '#f6ecd6';
      g.textAlign = 'center';
      g.fillText(o.s.name, o.p.x, o.p.y - 13);
      g.textAlign = 'start';
    });

    // monsoon clouds drifting overhead
    for (let i = 0; i < 5; i++) {
      const c = cloudAt(i, t, W, H);
      for (let k = 0; k < 4; k++) {
        const ox = (k - 1.5) * c.r * 0.42, oy = Math.sin(k * 2 + i) * c.r * 0.12, rr = c.r * (0.5 + (k % 2) * 0.15);
        const cg = g.createRadialGradient(c.x + ox, c.y + oy, 2, c.x + ox, c.y + oy, rr);
        cg.addColorStop(0, 'rgba(255,255,255,.26)'); cg.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = cg; g.fillRect(c.x + ox - rr, c.y + oy - rr, rr * 2, rr * 2);
      }
    }

    // compass
    const cx = W - 46, cy = 52;
    g.fillStyle = 'rgba(20,14,8,.35)';
    g.beginPath(); g.arc(cx, cy, 22, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(246,236,214,.55)'; g.lineWidth = 1; g.stroke();
    g.save(); g.translate(cx, cy); g.rotate(Math.sin(t * 0.9) * 0.14); g.translate(-cx, -cy);
    g.fillStyle = '#f0c96a';
    g.beginPath(); g.moveTo(cx, cy - 15); g.lineTo(cx - 5, cy + 5); g.lineTo(cx, cy + 1); g.lineTo(cx + 5, cy + 5); g.closePath(); g.fill();
    g.restore();
    g.fillStyle = '#f6ecd6';
    g.font = '9px "Courier New", monospace';
    g.textAlign = 'center';
    g.fillText('N', cx, cy - 25);
    g.textAlign = 'start';

    // scale bar
    g.strokeStyle = 'rgba(246,236,214,.7)';
    g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(24, H - 24); g.lineTo(24 + 60 * state.scale, H - 24); g.stroke();
    g.beginPath(); g.moveTo(24, H - 28); g.lineTo(24, H - 20); g.stroke();
    g.beginPath(); g.moveTo(24 + 60 * state.scale, H - 28); g.lineTo(24 + 60 * state.scale, H - 20); g.stroke();
    g.fillStyle = 'rgba(246,236,214,.8)';
    g.font = '9px "Courier New", monospace';
    g.fillText('~600 km', 24, H - 32);
  }

  let lastDraw = 0;
  function loop(now) {
    if (!state.ready) return;
    state.raf = requestAnimationFrame(loop);
    if (document.hidden || now - lastDraw < 52) return;
    lastDraw = now;
    state.t = now / 1000;
    draw();
  }

  /* ───────────── PANEL ───────────── */
  function select(id) {
    const s = IVC.SITES.find(x => x.id === id);
    if (!s) return;
    state.selected = id;
    const name = document.getElementById('mapSiteName');
    const meta = document.getElementById('mapSiteMeta');
    const desc = document.getElementById('mapSiteDesc');
    const tags = document.getElementById('mapSiteTags');
    const visit = document.getElementById('mapVisitBtn');
    if (name) name.textContent = s.name + '  ' + s.dev;
    if (meta) meta.textContent = `${s.region}, ${s.country} · ${s.lat.toFixed(2)}°N ${s.lon.toFixed(2)}°E · ${s.period}`;
    if (desc) desc.textContent = IVC.i18n.tr(s.desc);
    if (tags) tags.innerHTML = (s.tags || []).map(t => `<span>${t}</span>`).join('');
    if (visit) {
      if (s.city && IVC.CITIES[s.city]) {
        visit.hidden = false;
        visit.href = '#/city/' + s.city;
        visit.dataset.city = s.city;
      } else visit.hidden = true;
    }
    IVC.Audio.play('tap');
  }

  /* ───────────── SETUP ───────────── */
  function resize() {
    const el = document.getElementById('mapCanvas');
    if (!el) return;
    const wrap = el.parentElement;
    const w = Math.max(320, wrap.clientWidth);
    const h = Math.round(Math.min(620, Math.max(380, w * 0.78)));
    el.width = w;
    el.height = h;
    el.style.width = '100%';
    el.style.height = h + 'px';
  }

  function setup() {
    const el = document.getElementById('mapCanvas');
    if (!el) return;
    resize();
    state.ready = true;
    resetView();
    draw();
    if (!state.raf) state.raf = requestAnimationFrame(loop);

    el.addEventListener('wheel', e => {
      e.preventDefault();
      const r = el.getBoundingClientRect();
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      const before = toGeo(mx, my, el.width, el.height);
      const ns = Math.max(minScale(), Math.min(4, state.scale * (e.deltaY < 0 ? 1.12 : 0.89)));
      state.scale = ns;
      const after = toGeo(mx, my, el.width, el.height);
      const a = proj(before.lon, before.lat, el.width, el.height);
      const b = proj(after.lon, after.lat, el.width, el.height);
      state.ox += (b.x - a.x) * state.scale * 0.0;
      // recompute offset to keep cursor anchored
      const p = proj(before.lon, before.lat, el.width, el.height);
      state.ox = mx - ((p.x - BASE_W / 2) * state.scale + el.width / 2);
      state.oy = my - ((p.y - BASE_H / 2) * state.scale + el.height / 2);
      clampPan();
      draw();
    }, { passive: false });

    el.addEventListener('pointerdown', e => {
      state.dragging = true; state.moved = 0;
      state.lastX = e.clientX; state.lastY = e.clientY;
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const mx = e.clientX - r.left, my = e.clientY - r.top;
      if (state.dragging) {
        const dx = e.clientX - state.lastX, dy = e.clientY - state.lastY;
        state.moved += Math.abs(dx) + Math.abs(dy);
        state.ox += dx; state.oy += dy;
        state.lastX = e.clientX; state.lastY = e.clientY;
        clampPan();
      } else {
        const geo = toGeo(mx, my, el.width, el.height);
        let best = null, bd = 0.9;
        filtered().forEach(s => {
          const d = Math.hypot(s.lon - geo.lon, (s.lat - geo.lat) * 1.4);
          if (d < bd) { bd = d; best = s.id; }
        });
        if (state.hover !== best) { state.hover = best; el.style.cursor = best ? 'pointer' : 'grab'; }
      }
    });
    el.addEventListener('pointerup', e => {
      state.dragging = false;
      if (state.moved < 8) {
        const r = el.getBoundingClientRect();
        const geo = toGeo(e.clientX - r.left, e.clientY - r.top, el.width, el.height);
        let best = null, bd = 1.0;
        filtered().forEach(s => {
          const d = Math.hypot(s.lon - geo.lon, (s.lat - geo.lat) * 1.4);
          if (d < bd) { bd = d; best = s; }
        });
        if (best) select(best.id);
      }
    });
    el.addEventListener('pointerleave', () => { state.dragging = false; state.hover = null; });

    const zi = document.getElementById('mapZoomIn');
    const zo = document.getElementById('mapZoomOut');
    const zr = document.getElementById('mapReset');
    if (zi) zi.onclick = () => { state.scale = Math.min(4, state.scale * 1.25); clampPan(); draw(); IVC.Audio.play('tap'); };
    if (zo) zo.onclick = () => { state.scale = Math.max(minScale(), state.scale / 1.25); clampPan(); draw(); IVC.Audio.play('tap'); };
    if (zr) zr.onclick = () => { resetView(); draw(); IVC.Audio.play('tap'); };

    document.querySelectorAll('#mapFilters .chip').forEach(b => {
      b.onclick = () => {
        document.querySelectorAll('#mapFilters .chip').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
        state.filter = b.dataset.filter;
        IVC.Audio.play('tap');
        draw();
      };
    });

    const legend = document.getElementById('mapLegend');
    if (legend) {
      legend.innerHTML =
        '<span><i class="legend-dot" style="background:#b4462f;border-color:#b4462f"></i>Major city</span>' +
        '<span><i class="legend-dot" style="background:#1d6d68;border-color:#1d6d68"></i>Port</span>' +
        '<span><i class="legend-dot" style="background:#c08b2e;border-color:#c08b2e"></i>Late Harappan</span>' +
        '<span><i class="legend-dot" style="background:#6d5442;border-color:#6d5442"></i>Town / village</span>';
    }

    select('mohenjodaro');
  }

  function clampPan() {
    const el = document.getElementById('mapCanvas');
    if (!el) return;
    const W = el.width, H = el.height;
    const maxX = Math.max(0, (BASE_W * state.scale - W) / 2) + 120;
    const maxY = Math.max(0, (BASE_H * state.scale - H) / 2) + 120;
    state.ox = Math.max(-maxX, Math.min(maxX, state.ox));
    state.oy = Math.max(-maxY, Math.min(maxY, state.oy));
  }

  function fitScale() {
    const el = document.getElementById('mapCanvas');
    if (!el) return 0.76;
    return Math.min(el.width / BASE_W, el.height / BASE_H);
  }

  function minScale() { return fitScale() * 0.92; }
  function resetView() {
    state.scale = fitScale() * 1.01;
    state.ox = 0; state.oy = 0;
  }

  IVC.Map = {
    setup, resize, select, draw,
    refresh() { draw(); },
    reselect() { select(state.selected); },
    stop() { if (state.raf) cancelAnimationFrame(state.raf); state.raf = null; },
    start() {
      if (!state.setupDone) { state.setupDone = true; setup(); }
      else { resize(); draw(); if (!state.raf) state.raf = requestAnimationFrame(loop); }
    }
  };
})(window.IVC);
