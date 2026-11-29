/* ═══════════════════════════════════════════════════════════════
   HOME — animated hero, city cards, explore grid, facts
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  const PX = IVC.PX;
  const { P, px, line, disc, poly, canvas, rng, shade } = PX;

  const FACTS = [
    {
      en: 'Harappan bricks were made to a fixed ratio of 1 : 2 : 4 — about 7 × 14 × 28 cm — and the same module appears from Sindh to Haryana to Gujarat.',
      hi: 'हड़प्पा की ईंटें 1 : 2 : 4 के निश्चित अनुपात में बनीं — लगभग 7 × 14 × 28 सेमी — और यही माप सिंध से हरियाणा और गुजरात तक मिलता है।',
      hing: 'Harappan bricks fixed 1:2:4 ratio mein bante the — ~7×14×28 cm — aur same module Sindh se Haryana/Gujarat tak milta hai.'
    },
    {
      en: 'Mohenjo-daro had more than 700 wells — roughly one for every three houses — and drains ran beneath the streets with inspection holes.',
      hi: 'मोहनजोदड़ो में 700 से अधिक कुएँ थे — लगभग हर तीन घरों पर एक — और सड़कों के नीचे निरीक्षण छेद वाली नालियाँ थीं।',
      hing: 'Mohenjo-daro mein 700+ wells the — ~1 per 3 houses — aur streets ke neeche inspection holes wale drains.'
    },
    {
      en: 'The Great Bath at Mohenjo-daro is 12 × 7 m and 2.4 m deep, waterproofed with a layer of bitumen. A well fed it; a drain emptied it.',
      hi: 'मोहनजोदड़ो का महास्नानागार 12 × 7 मी और 2.4 मी गहरा है, डामर की परत से जलरोधक। एक कुआँ इसे भरता और नाली खाली करती थी।',
      hing: 'Great Bath 12×7 m aur 2.4 m deep hai, bitumen se waterproof. Ek well paani deta, drain khaali karta.'
    },
    {
      en: 'Dholavira had at least sixteen reservoirs. Its largest stepwell, excavated in 2014, is 73.4 m long, 29.3 m wide and 10 m deep.',
      hi: 'धोलावीरा में कम से कम सोलह जलाशय थे। 2014 में मिला सबसे बड़ा सीढ़ी-कुआँ 73.4 मी लंबा, 29.3 मी चौड़ा और 10 मी गहरा है।',
      hing: 'Dholavira mein 16+ reservoirs the. 2014 ka largest stepwell 73.4 m long, 29.3 m wide, 10 m deep.'
    },
    {
      en: 'The Dancing Girl is 10.5 cm of lost-wax bronze, right hand on her hip. The “Priest-King” is 17.5 cm of steatite — and neither title is ancient.',
      hi: 'नृत्य करती लड़की लॉस्ट-वैक्स कांस्य की 10.5 सेमी मूर्ति है, दाहिना हाथ कमर पर। “पुजारी-राजा” स्टीटाइट का 17.5 सेमी है — और दोनों नाम प्राचीन नहीं हैं।',
      hing: 'Dancing Girl 10.5 cm lost-wax bronze, hand on hip. “Priest-King” 17.5 cm steatite — aur dono titles ancient nahi hain.'
    },
    {
      en: 'Indus weights follow a binary series: 1, 2, 4, 8, 16, 32, 64, with a base unit of about 13.6 g. The same system was used across a million square kilometres.',
      hi: 'सिंधु बाट द्विआधारी श्रेणी में हैं: 1, 2, 4, 8, 16, 32, 64, आधार इकाई लगभग 13.6 ग्राम। यही प्रणाली दस लाख वर्ग किलोमीटर में थी।',
      hing: 'Indus weights binary series: 1,2,4,8,16,32,64, base ~13.6 g. Same system 10 lakh km² mein.'
    },
    {
      en: 'In the 1850s Harappa’s baked bricks were used as ballast for the Lahore–Multan railway. Cunningham estimated the ruins supplied about 100 miles of track.',
      hi: '1850 के दशक में हड़प्पा की पकी ईंटें लाहौर–मुल्तान रेलवे की गिट्टी बनीं। कनिंघम ने अनुमान लगाया कि खंडहरों से लगभग 100 मील पटरी बनी।',
      hing: '1850s mein Harappa ki baked bricks Lahore–Multan railway ke ballast bani. Cunningham ne ~100 miles track estimate kiya.'
    },
    {
      en: 'The Dholavira signboard held ten large Indus signs in gypsum, on a board about 3 m long. It is the longest known Indus inscription.',
      hi: 'धोलावीरा के साइनबोर्ड पर लगभग 3 मीटर लंबे फलक पर जिप्सम में दस बड़े सिंधु चिह्न थे। यह सबसे लंबा ज्ञात सिंधु अभिलेख है।',
      hing: 'Dholavira signboard pe ~3 m board pe gypsum mein 10 bade Indus signs. Longest known Indus inscription.'
    }
  ];

  const TICKER = [
    '12 granary chambers at Harappa',
    'Great Bath · 12 × 7 m · 2.4 m deep',
    '700+ wells at Mohenjo-daro',
    '16+ reservoirs at Dholavira',
    'Bricks 1 : 2 : 4',
    'Weights 1, 2, 4, 8, 16, 32, 64',
    'Dancing Girl · 10.5 cm bronze',
    'Priest-King · 17.5 cm steatite',
    '10-sign signboard at Dholavira',
    'Cemetery R-37 · ~50 burials',
    'Carnelian beads to Mesopotamia',
    '1,500+ stone drill bits at Dholavira',
    'Lothal dock · about 215 × 35 m',
    'Rakhigarhi · 5% excavated',
    'Indus script still undeciphered'
  ];

  let factIndex = 0, heroRaf = null, heroT = 0, heroLast = 0;

  /* ───────────── HERO SCENE ─────────────
     A layered diorama: sky → far hills → hazy skyline → far bank → river (with perspective,
     reflections and a wake) → sandy bank → framing reeds. Each layer slides at its own speed,
     so the scene has real depth and answers to the pointer. */
  let heroPX = 0, heroTPX = 0;
  const SKYLINE = (function () {
    const r = rng(5), a = [];
    for (let i = 0; i < 15; i++) a.push({ x: 158 + i * 20 + Math.floor(r() * 6), w: 11 + Math.floor(r() * 14), h: 10 + Math.floor(r() * 28), win: r(), kiln: r() < 0.16 });
    return a;
  })();
  const FAR_ROW = (function () {
    const r = rng(9), a = [];
    for (let i = 0; i < 22; i++) a.push({ x: i * 24 - 20 + Math.floor(r() * 8), w: 12 + Math.floor(r() * 12), h: 8 + Math.floor(r() * 16) });
    return a;
  })();

  function swayPalm(g, x, y, h, sway, col, trunk) {
    px(g, x - 1, y - h, 2, h, trunk);
    const top = y - h;
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI + i * (Math.PI / 5);
      line(g, x, top, x + Math.cos(a) * (10 + h * 0.08) + sway * (i < 3 ? -0.6 : 1), top + Math.sin(a) * 5.5 - 2 + Math.abs(sway) * 0.4, col, 2);
    }
    px(g, x - 2, top - 1, 4, 2, col);
  }

  function drawHero() {
    const cv = document.getElementById('homeScene');
    if (!cv) return;
    const g = cv.getContext('2d');
    g.imageSmoothingEnabled = false;
    const W = cv.width, H = cv.height;
    const night = document.documentElement.dataset.theme === 'night';
    const reduce = document.body.classList.contains('reduce-motion');
    const tt = reduce ? 0 : heroT;
    heroPX += (heroTPX - heroPX) * 0.08;
    const par = f => (heroPX + (reduce ? 0 : Math.sin(tt * 0.2) * 0.35)) * f * 14;   // layer shift
    const horizon = 196;
    const C = night ? {
      s0: '#070d1c', s1: '#14223f', s2: '#34334f', haze: '30,32,60', hillF: '#1c2640', hillN: '#232a44', cityF: '#22263e', cityM: '#2a2b42', cityN: '#33354f',
      bank: '#2a2430', bankD: '#201b28', riverT: '#1f4458', riverB: '#0e2434', glint: '240,201,106', sand: '#2c2636', reed: '#0c0f17', win: '#f0c96a'
    } : {
      s0: '#f1c98f', s1: '#f2c48c', s2: '#f8dfb4', haze: '246,214,168', hillF: '#d3a077', hillN: '#c08c62', cityF: '#c9966b', cityM: '#a9784f', cityN: '#9a6a44',
      bank: '#c9a071', bankD: '#b98a5e', riverT: '#5aa8b0', riverB: '#2a6f7c', glint: '255,240,196', sand: '#c9a071', reed: '#3a2a16', win: '#e8b95f'
    };

    /* sky */
    const sky = g.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, C.s0); sky.addColorStop(0.55, C.s1); sky.addColorStop(1, C.s2);
    g.fillStyle = sky; g.fillRect(0, 0, W, H);

    if (night) {
      const r = rng(11);
      for (let i = 0; i < 70; i++) {
        const sx = (r() * W + par(0.05)) % W, sy = r() * horizon * 0.8;
        g.fillStyle = 'rgba(246,239,221,' + (0.25 + Math.abs(Math.sin(tt * 0.8 + i)) * 0.65) + ')';
        g.fillRect(sx, sy, i % 9 === 0 ? 2 : 1.4, i % 9 === 0 ? 2 : 1.4);
      }
    }
    const cx = (night ? 360 : 96) + par(0.1), cy = night ? 62 : 74;
    if (night) {
      disc(g, cx, cy, 17, '#e8e2cc'); disc(g, cx + 7, cy - 4, 15, '#14223f'); disc(g, cx + 1, cy + 8, 2, '#c9c2aa');
      const mg = g.createRadialGradient(cx, cy, 10, cx, cy, 70); mg.addColorStop(0, 'rgba(210,220,245,.22)'); mg.addColorStop(1, 'rgba(210,220,245,0)');
      g.fillStyle = mg; g.fillRect(cx - 80, cy - 80, 160, 160);
    } else {
      // slow god-rays fanning out of the sun
      g.save(); g.translate(cx, cy);
      for (let i = 0; i < 9; i++) {
        const ang = i * 0.7 + tt * 0.04;
        g.rotate(0.7 > 0 ? 0 : 0);
        g.fillStyle = 'rgba(255,236,190,.07)';
        g.beginPath(); g.moveTo(0, 0);
        g.lineTo(Math.cos(ang) * 420, Math.sin(ang) * 420); g.lineTo(Math.cos(ang + 0.16) * 420, Math.sin(ang + 0.16) * 420); g.closePath(); g.fill();
      }
      g.restore();
      const glow = g.createRadialGradient(cx, cy, 8, cx, cy, 64);
      glow.addColorStop(0, 'rgba(255,240,200,.9)'); glow.addColorStop(1, 'rgba(255,240,200,0)');
      g.fillStyle = glow; g.fillRect(cx - 70, cy - 70, 140, 140);
      disc(g, cx, cy, 19, '#f7e6b4'); disc(g, cx - 5, cy - 5, 13, '#fff3cf');
    }

    /* clouds in two depths */
    for (let i = 0; i < 5; i++) {
      const far = i < 2, cw = (far ? 30 : 46) + i * 9;
      const x = ((tt * (far ? 3 : 7 + i) + i * 130) % (W + 140)) - 70 + par(far ? 0.15 : 0.3);
      const y = (far ? 28 : 40) + i * 17;
      const col = night ? 'rgba(120,140,180,' + (far ? 0.1 : 0.18) + ')' : 'rgba(255,246,225,' + (far ? 0.38 : 0.6) + ')';
      px(g, x, y, cw, 5, col); px(g, x + 8, y - 4, cw - 20, 5, col); px(g, x + 18, y - 7, cw - 34, 5, col);
      if (!night) px(g, x + 4, y + 5, cw - 8, 2, 'rgba(214,150,100,.25)');
    }
    if (!night) {
      for (let i = 0; i < 3; i++) {
        const bx = ((tt * 14 + i * 70) % (W + 60)) - 30, by = 52 + i * 12 + Math.sin(tt * 1.6 + i) * 4, fl = Math.sin(tt * 9 + i) * 2;
        g.strokeStyle = 'rgba(70,50,34,.6)'; g.lineWidth = 1.4; g.beginPath(); g.moveTo(bx - 4, by + fl * 0.4); g.lineTo(bx, by - 3 + fl); g.lineTo(bx + 4, by + fl * 0.4); g.stroke();
      }
    }

    /* far hills */
    g.fillStyle = C.hillF;
    g.beginPath(); g.moveTo(-30, horizon);
    for (let x = -30; x <= W + 30; x += 10) g.lineTo(x + par(0.2), horizon - 20 - Math.sin(x * 0.021 + 1) * 11 - Math.sin(x * 0.057) * 5);
    g.lineTo(W + 30, horizon); g.fill();
    // hazy far row of houses
    FAR_ROW.forEach(b => { g.fillStyle = C.cityF; g.fillRect(b.x + par(0.3), horizon - b.h - 4, b.w, b.h + 4); });
    let hz = g.createLinearGradient(0, horizon - 60, 0, horizon);
    hz.addColorStop(0, 'rgba(' + C.haze + ',0)'); hz.addColorStop(1, 'rgba(' + C.haze + ',.5)');
    g.fillStyle = hz; g.fillRect(0, horizon - 60, W, 60);

    /* the city: a stepped citadel mound with a bath, a granary and a tower, plus houses */
    const ox = par(0.45);
    px(g, 24 + ox, horizon - 34, 124, 34, C.cityM);
    px(g, 24 + ox, horizon - 34, 124, 3, night ? '#3a3b58' : '#bf8d60');
    px(g, 38 + ox, horizon - 46, 50, 12, C.cityN);
    px(g, 94 + ox, horizon - 44, 40, 10, C.cityN);
    for (let i = 0; i < 7; i++) px(g, 40 + ox + i * 7, horizon - 50, 4, 4, C.cityN);        // crenellations
    px(g, 102 + ox, horizon - 66, 14, 24, C.cityM); px(g, 100 + ox, horizon - 69, 18, 4, C.cityN);  // watch tower
    px(g, 108 + ox, horizon - 60, 3, 5, night ? '#f0c96a' : '#6b4630');
    px(g, 44 + ox, horizon - 40, 38, 4, night ? '#1d3f52' : '#4a9aa4');                      // the Great Bath
    // sunlit/shaded faces on the mound
    px(g, 24 + ox, horizon - 8, 124, 8, 'rgba(40,18,6,.22)');
    SKYLINE.forEach(b => {
      const bx = b.x + ox;
      px(g, bx, horizon - b.h, b.w, b.h, C.cityN);
      px(g, bx, horizon - b.h, b.w, 2, night ? '#3b3d5a' : '#c79668');
      px(g, bx + b.w - 3, horizon - b.h, 3, b.h, 'rgba(40,18,6,.22)');
      for (let k = 6; k < b.h - 3; k += 7) px(g, bx, horizon - b.h + k, b.w, 1, 'rgba(40,18,6,.14)');
      if (b.win > 0.45 || night) px(g, bx + 3, horizon - b.h + 5, 3, 3, night ? C.win : 'rgba(50,25,10,.45)');
      if (b.kiln) for (let k = 0; k < 3; k++) {            // kiln smoke
        const ph = (tt * 0.25 + k / 3 + b.x * 0.01) % 1;
        g.fillStyle = (night ? 'rgba(160,160,190,' : 'rgba(225,205,180,') + (0.38 * (1 - ph)) + ')';
        g.beginPath(); g.arc(bx + b.w / 2 + Math.sin(ph * 6 + k) * 5, horizon - b.h - 4 - ph * 36, 2.5 + ph * 6, 0, 7); g.fill();
      }
    });
    hz = g.createLinearGradient(0, horizon - 34, 0, horizon);
    hz.addColorStop(0, 'rgba(' + C.haze + ',0)'); hz.addColorStop(1, 'rgba(' + C.haze + ',.28)');
    g.fillStyle = hz; g.fillRect(0, horizon - 34, W, 34);

    /* far bank with palms */
    const bk = par(0.6);
    px(g, 0, horizon, W, 5, night ? '#3a3550' : '#c79a6a');
    px(g, 0, horizon + 4, W, 1, 'rgba(40,18,6,.25)');
    [[300, 26], [318, 30], [430, 34], [462, 24]].forEach((pl, i) => swayPalm(g, pl[0] + bk, horizon + 2, pl[1], Math.sin(tt * 1.5 + i * 1.3) * 1.8, night ? '#1f3326' : '#5f7a3c', night ? '#2a2018' : '#6d4a2a'));

    /* river: perspective — ripples widen and brighten towards the viewer */
    const rg = g.createLinearGradient(0, horizon + 5, 0, H);
    rg.addColorStop(0, C.riverT); rg.addColorStop(1, C.riverB);
    g.fillStyle = rg; g.fillRect(0, horizon + 5, W, H - horizon - 5);
    // reflected skyline, rippled
    SKYLINE.forEach(b => {
      const n = Math.min(5, Math.floor(b.h / 5));
      for (let k = 0; k < n; k++) {
        g.fillStyle = 'rgba(' + (night ? '30,40,70' : '110,70,40') + ',' + (0.30 - k * 0.05) + ')';
        g.fillRect(b.x + ox + Math.sin(tt * 1.6 + k * 1.3 + b.x) * 1.6, horizon + 7 + k * 4, b.w, 2.6);
      }
    });
    // sun / moon column on the water
    for (let i = 0; i < 12; i++) {
      const w = (26 - i * 1.6) * (0.7 + 0.3 * Math.sin(tt * 3 + i * 1.7));
      g.fillStyle = 'rgba(' + C.glint + ',' + (night ? 0.22 : 0.34) * (1 - i / 14) + ')';
      g.fillRect(cx - w / 2 + Math.sin(tt * 1.2 + i) * 2, horizon + 8 + i * 6, w, 2);
    }
    for (let j = 0; j < 15; j++) {
      const y = horizon + 10 + j * 3 + j * j * 0.42;
      const len = 10 + j * 4.2, x = ((j * 83 + tt * (5 + j * 1.3)) % (W + len)) - len;
      g.fillStyle = night ? 'rgba(240,201,106,' + (0.07 + j * 0.006) + ')' : 'rgba(228,250,245,' + (0.16 + j * 0.012) + ')';
      g.fillRect(x, y, len, 1 + j * 0.09);
    }

    /* far sailboat, then the main boat with a wake and a reflection */
    {
      const fx = W - ((tt * 7) % (W + 80)) + 20, fy = horizon + 16;
      px(g, fx - 8, fy, 16, 3, night ? '#4a3220' : '#7a4a2c'); line(g, fx, fy, fx, fy - 11, '#5a3a1c', 1);
      poly(g, [[fx + 1, fy - 10], [fx + 8, fy - 5], [fx + 1, fy - 1]], night ? '#7f7a74' : '#efe1c4');
    }
    const bx = ((tt * 18) % (W + 140)) - 70, bob = Math.sin(tt * 2) * 1.2, by = horizon + 38 + bob;
    g.fillStyle = 'rgba(' + (night ? '14,22,34' : '30,70,80') + ',.35)'; g.fillRect(bx - 22, by + 11, 44, 4);               // reflection
    g.strokeStyle = 'rgba(235,252,248,.4)'; g.lineWidth = 1.2; g.beginPath();                                              // wake
    for (let k = 1; k < 5; k++) { g.moveTo(bx - 22 - k * 8, by + 7 + k * 1.6); g.lineTo(bx - 20, by + 6); }
    g.stroke();
    g.save(); g.translate(bx, by);
    px(g, -22, 0, 44, 7, night ? '#5d3d26' : '#8f5a3c'); px(g, -22, 0, 44, 2, night ? '#7a5335' : '#b0714a'); px(g, -22, 5, 44, 2, 'rgba(30,12,4,.3)');
    px(g, -16, -2, 30, 3, '#c9a071'); line(g, 0, -2, 0, -24, '#6d5029', 2);
    poly(g, [[1, -23], [18, -14 + Math.sin(tt * 2.4) * 0.8], [1, -5]], night ? '#8e816c' : '#e6d6b8');
    poly(g, [[1, -23], [8, -19], [1, -14]], 'rgba(255,255,255,.18)');
    px(g, -14, -4, 5, 3, '#b5432c'); px(g, -6, -4, 5, 3, '#d8a94a');
    g.restore();
    // ripples where a fish rose
    for (let k = 0; k < 2; k++) {
      const ph = (tt * 0.5 + k * 0.5) % 1;
      g.strokeStyle = 'rgba(235,252,248,' + (0.5 * (1 - ph)) + ')'; g.lineWidth = 1;
      g.beginPath(); g.ellipse(310 + par(0.8), horizon + 70, 3 + ph * 16, 1.2 + ph * 5, 0, 0, 7); g.stroke();
    }

    /* the near bank */
    const nb = par(0.9);
    const bg2 = g.createLinearGradient(0, H - 48, 0, H);
    bg2.addColorStop(0, C.sand); bg2.addColorStop(1, C.bankD);
    g.fillStyle = bg2;
    g.beginPath(); g.moveTo(0, H - 34); g.quadraticCurveTo(W * 0.5, H - 52, W, H - 44); g.lineTo(W, H); g.lineTo(0, H); g.closePath(); g.fill();
    g.fillStyle = night ? 'rgba(160,170,200,.18)' : 'rgba(255,240,205,.5)';                  // wet-sand highlight along the water's edge
    g.beginPath(); g.moveTo(0, H - 34); g.quadraticCurveTo(W * 0.5, H - 52, W, H - 44); g.lineTo(W, H - 42); g.quadraticCurveTo(W * 0.5, H - 50, 0, H - 31); g.closePath(); g.fill();
    { const r = rng(21); for (let i = 0; i < 60; i++) { g.fillStyle = r() < 0.5 ? 'rgba(80,50,25,.18)' : 'rgba(255,235,200,.18)'; g.fillRect(r() * W, H - 30 + r() * 30, 2, 1.5); } }
    for (let i = 0; i < 20; i++) {                                                           // grass tufts
      const gx = i * 26 + 10 + nb * 0.4, gy = H - 30 + (i % 4) * 6 - Math.sin(i * 0.9) * 2, sw = Math.sin(tt * 2 + i) * 1.6;
      g.strokeStyle = night ? '#1f2c22' : '#6f8a42'; g.lineWidth = 1.4; g.beginPath();
      g.moveTo(gx, gy); g.lineTo(gx - 3 + sw, gy - 7); g.moveTo(gx, gy); g.lineTo(gx + sw, gy - 9); g.moveTo(gx, gy); g.lineTo(gx + 3 + sw, gy - 6); g.stroke();
    }

    /* people (with cast shadows) */
    const walk = Math.sin(tt * 2.2);
    const shadow = (x, y, w) => { g.fillStyle = 'rgba(40,20,8,.28)'; g.beginPath(); g.ellipse(x + 3, y + 1, w, 3, 0, 0, 7); g.fill(); };
    shadow(150 + walk * 8 + nb, H - 33, 11); shadow(190 + walk * 8 + nb, H - 29, 10); shadow(360 - walk * 5 + nb, H - 39, 11);
    PX.drawPerson(g, 150 + walk * 8 + nb, H - 34, { dir: 'right', frame: Math.floor(tt * 6) % 4, scale: 1.6, cloth: '#c9b48c', top: '#3c5a7a', turban: '#d9c48f' });
    PX.drawPerson(g, 190 + walk * 8 + nb, H - 30, { dir: 'right', frame: Math.floor(tt * 6 + 2) % 4, scale: 1.5, female: true, cloth: '#a8422f', top: '#b4462f', jewellery: true });
    PX.drawPerson(g, 360 - walk * 5 + nb, H - 40, { dir: 'left', frame: Math.floor(tt * 6 + 1) % 4, scale: 1.55, cloth: '#e6d6b8', top: '#1d6d68', role: 'potter' });
    PX.drawPot(g, 388 + nb - walk * 5 + 0, H - 52, 9, '#9a4f33');

    /* framing reeds and palms: nearest layer, moving against the others */
    const fr = par(-0.9);
    swayPalm(g, 30 + fr, H - 28, 54, Math.sin(tt * 1.4) * 2.4, night ? '#16261c' : '#3f5a2a', night ? '#1c150e' : '#5a3a1e');
    swayPalm(g, 452 + fr, H - 24, 46, Math.sin(tt * 1.3 + 2) * 2.4, night ? '#16261c' : '#3f5a2a', night ? '#1c150e' : '#5a3a1e');
    const rr = rng(31);
    for (let i = 0; i < 16; i++) {
      const left = i < 8, bxr = (left ? 4 : W - 6) + (left ? 1 : -1) * rr() * 34 + fr * 1.3, hh = 70 + rr() * 60, sw = Math.sin(tt * 1.6 + i) * (3 + hh * 0.03);
      g.strokeStyle = C.reed; g.lineWidth = 1.8 + (i % 3) * 0.4; g.globalAlpha = 0.9;
      g.beginPath(); g.moveTo(bxr, H + 4); g.quadraticCurveTo(bxr + sw * 0.4, H - hh * 0.5, bxr + sw, H - hh); g.stroke();
      if (i % 3 === 0) { g.fillStyle = night ? '#1a120c' : '#5a3a1e'; g.fillRect(bxr + sw - 1.5, H - hh - 8, 3, 9); }
      g.globalAlpha = 1;
    }

    /* atmosphere: motes, fireflies, lamp, vignette */
    if (!reduce) {
      for (let i = 0; i < 18; i++) {
        const mx = (i * 61 + tt * (4 + i % 5)) % W, my = (i * 37 + Math.sin(tt * 0.6 + i) * 14 + 90) % (H - 40);
        g.fillStyle = night ? 'rgba(240,201,106,' + (0.25 + Math.sin(tt * 2.2 + i) * 0.25) + ')' : 'rgba(255,240,200,' + (0.2 + Math.sin(tt + i) * 0.14) + ')';
        g.fillRect(mx, my, night ? 2 : 1.5, night ? 2 : 1.5);
      }
    }
    if (night) {
      const lg = g.createRadialGradient(240, H - 60, 4, 240, H - 60, 80);
      lg.addColorStop(0, 'rgba(240,201,106,.4)'); lg.addColorStop(1, 'rgba(240,201,106,0)');
      g.fillStyle = lg; g.fillRect(160, H - 140, 160, 150);
      disc(g, 240, H - 66, 3, '#f0c96a');
    } else {
      const lf = g.createRadialGradient(cx, cy, 2, cx, cy, 120);
      lf.addColorStop(0, 'rgba(255,236,190,.16)'); lf.addColorStop(1, 'rgba(255,236,190,0)');
      g.fillStyle = lf; g.fillRect(0, 0, W, horizon);
    }
    const vg = g.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, W * 0.72);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, night ? 'rgba(2,4,12,.5)' : 'rgba(60,28,8,.28)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);
  }

  let heroVisible = true, heroDrawn = 0, heroWired = false;
  function kickHero() {
    if (heroRaf || !heroVisible || document.hidden) return;
    heroLast = performance.now();
    heroRaf = requestAnimationFrame(heroLoop);
  }
  function heroLoop(now) {
    heroRaf = null;
    if (!heroVisible || document.hidden) return;          // nothing runs when the hero is off-screen
    const dt = Math.min(0.05, (now - heroLast) / 1000 || 0.016);
    heroLast = now;
    heroT += dt;
    const reduce = document.body.classList.contains('reduce-motion');
    if (now - heroDrawn >= (reduce ? 160 : 76)) { heroDrawn = now; drawHero(); }   // ~25 fps
    heroRaf = requestAnimationFrame(heroLoop);
  }

  /* ───────────── CITY CARDS ───────────── */
  /* ───────────── ANIMATED CITY THUMBNAILS ───────────── */
  const thumbs = new Set();
  let thumbRaf = null, thumbIO = null, thumbLast = 0;
  const WATER = {
    harappa: g => [0, g - 16, 420, 16], mohenjodaro: g => [54, g - 34, 84, 18],
    lothal: g => [96, g - 22, 112, 22], dholavira: g => [184, g - 20, 80, 18]
  };

  function registerThumb(cv, bg, actors, night, city, groundY) {
    thumbs.forEach(t => { if (t.cv === cv) thumbs.delete(t); });
    const W = cv.width, H = cv.height;
    const t = { cv, bg, actors, night, city, groundY, visible: true, seed: city.id.length * 7 };
    t.clouds = [0, 1, 2].map(i => ({ x: (i * 150 + t.seed * 11) % (W + 80) - 40, y: 18 + i * 26, s: 0.7 + i * 0.25, v: 5 + i * 3 }));
    t.birds = [0, 1].map(i => ({ x: -30 - i * 140, y: 30 + i * 22, v: 24 + i * 6, ph: i * 2 }));
    t.stars = Array.from({ length: 30 }, (_, i) => ({ x: (i * 53 + t.seed * 13) % W, y: (i * 37) % (H * 0.5), ph: i }));
    thumbs.add(t);
    // paint one finished frame straight away so the card is never empty
    paintThumb(t, 0);
    if (!thumbIO && 'IntersectionObserver' in window) {
      thumbIO = new IntersectionObserver(es => es.forEach(e => { thumbs.forEach(t2 => { if (t2.cv === e.target) t2.visible = e.isIntersecting; }); kickThumbs(); }), { rootMargin: '80px' });
    }
    if (thumbIO) thumbIO.observe(cv);
    kickThumbs();
  }

  function kickThumbs() {
    if (!thumbRaf && !document.hidden) thumbRaf = requestAnimationFrame(thumbLoop);
  }
  document.addEventListener('visibilitychange', kickThumbs);

  function thumbLoop(now) {
    thumbRaf = null;
    if (document.hidden) return;
    thumbs.forEach(t => { if (!t.cv.isConnected) thumbs.delete(t); });
    const live = Array.from(thumbs).filter(t => t.visible);
    if (!live.length) return;
    const reduce = document.body.classList.contains('reduce-motion');
    if (!reduce && now - thumbLast >= 85) {             // ~20 fps, visible cards only
      thumbLast = now;
      const sec = now / 1000;
      live.forEach(t => paintThumb(t, sec));
    }
    thumbRaf = requestAnimationFrame(thumbLoop);
  }

  function paintThumb(t, sec) {
    const cv = t.cv, g = cv.getContext('2d'), W = cv.width, H = cv.height, gy = t.groundY;
    g.imageSmoothingEnabled = false;
    g.drawImage(t.bg, 0, 0);
    const { px, line } = PX;
    // sun / moon breathes
    const sx = W - 52, sy = 36, pulse = 0.5 + Math.sin(sec * 1.3) * 0.5;
    const glow = g.createRadialGradient(sx, sy, 6, sx, sy, 46 + pulse * 8);
    glow.addColorStop(0, t.night ? 'rgba(232,226,204,.35)' : 'rgba(255,238,170,.55)');
    glow.addColorStop(1, 'rgba(255,238,170,0)');
    g.fillStyle = glow; g.fillRect(sx - 60, sy - 60, 120, 120);
    if (t.night) {
      t.stars.forEach(s => { g.globalAlpha = 0.25 + Math.max(0, Math.sin(sec * 2 + s.ph * 1.7)) * 0.75; g.fillStyle = '#f6efdd'; g.fillRect(s.x, s.y, 1.6, 1.6); });
      g.globalAlpha = 1;
    } else {
      t.clouds.forEach(c => {
        c.x += 0.05 * c.v; if (c.x > W + 60) c.x = -70;
        g.fillStyle = 'rgba(255,248,235,.55)';
        g.fillRect(c.x, c.y, 36 * c.s, 6 * c.s); g.fillRect(c.x + 8 * c.s, c.y - 5 * c.s, 22 * c.s, 6 * c.s); g.fillRect(c.x + 20 * c.s, c.y + 4 * c.s, 30 * c.s, 5 * c.s);
      });
      // birds crossing the sky
      t.birds.forEach(b => {
        b.x += 0.06 * b.v; if (b.x > W + 30) b.x = -40 - Math.random() * 120;
        const flap = Math.sin(sec * 9 + b.ph) * 3;
        g.strokeStyle = 'rgba(60,34,18,.7)'; g.lineWidth = 1.5; g.beginPath();
        g.moveTo(b.x - 5, b.y + flap); g.lineTo(b.x, b.y + 2); g.lineTo(b.x + 5, b.y + flap); g.stroke();
      });
    }
    // water glints
    const wr = WATER[t.city.id];
    if (wr) {
      const r = wr(gy), w = r[2], h = r[3];
      g.save(); g.beginPath(); g.rect(r[0], r[1], w, h); g.clip();
      g.fillStyle = t.night ? 'rgba(180,220,230,.35)' : 'rgba(235,252,248,.55)';
      for (let i = 0; i < 6; i++) {
        const xx = r[0] + ((i * 41 + sec * 14 * (1 + (i % 3) * 0.4)) % (w + 20)) - 10;
        g.fillRect(xx, r[1] + 3 + (i * 5) % (h - 4), 8 + (i % 3) * 4, 1.5);
      }
      g.restore();
    }
    // palms sway in the breeze
    t.actors.palms.forEach((pl, i) => {
      const sway = Math.sin(sec * 1.6 + i * 1.7) * 2.2;
      px(g, pl.x - 1, pl.y - pl.h, 2, pl.h, PX.P.earth4);
      const top = pl.y - pl.h;
      for (let k = 0; k < 5; k++) {
        const a = -Math.PI + k * (Math.PI / 4);
        line(g, pl.x, top, pl.x + Math.cos(a) * 9 + sway * (k < 2 ? -0.6 : 1), top + Math.sin(a) * 5 - 2 + Math.abs(sway) * 0.4, PX.P.grass3, 2);
      }
      px(g, pl.x - 2, top - 1, 4, 2, PX.P.grass2);
    });
    // townsfolk stroll back and forth
    t.actors.people.forEach((pp, i) => {
      const ph = sec * 0.45 + i + t.seed;
      const x = pp.x + Math.sin(ph) * 34, vx = Math.cos(ph);
      const o = Object.assign({}, pp.o, { dir: vx >= 0 ? 'right' : 'left', frame: Math.floor(sec * 6) % 4 });
      PX.drawPerson(g, x, pp.y + Math.abs(Math.sin(sec * 12)) * -0.6, o);
    });
    // evening / warm dust motes
    g.fillStyle = t.night ? 'rgba(240,201,106,.7)' : 'rgba(255,235,190,.5)';
    for (let i = 0; i < 6; i++) {
      const x = (i * 71 + sec * 8 + t.seed * 9) % W, y = gy - 4 - ((i * 23 + sec * 6) % 70);
      g.globalAlpha = 0.3 + Math.sin(sec * 2 + i) * 0.3; g.fillRect(x, y, 1.6, 1.6);
    }
    g.globalAlpha = 1;
  }

  function cityThumb(cv, city) {
    const W = cv.width, H = cv.height;
    // the still backdrop is painted once offscreen; people, palms, water and sky are animated on top
    const bg = document.createElement('canvas'); bg.width = W; bg.height = H;
    const g = bg.getContext('2d');
    const actors = { people: [], palms: [] };
    const walker = (gg, x, y, o) => actors.people.push({ x, y, o });
    const palm = (gg, x, y, h) => actors.palms.push({ x, y, h });
    g.imageSmoothingEnabled = false;
    const night = document.documentElement.dataset.theme === 'night';
    const sky = g.createLinearGradient(0, 0, 0, H);
    if (night) { sky.addColorStop(0, '#0d1626'); sky.addColorStop(1, '#2a2b42'); }
    else { sky.addColorStop(0, '#f6d9a8'); sky.addColorStop(1, '#e3ab74'); }
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    if (night) {
      const r = rng(city.id.length * 13);
      for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(246,239,221,.6)'; g.fillRect(r() * W, r() * H * .5, 1.5, 1.5); }
      disc(g, W - 50, 34, 12, '#e8e2cc');
    } else {
      disc(g, W - 52, 36, 16, '#f7e6b4');
    }
    const groundY = H - 46;
    g.fillStyle = night ? '#3a3028' : '#b98a5e';
    g.fillRect(0, groundY, W, H - groundY);

    if (city.id === 'harappa') {
      // river band
      g.fillStyle = night ? '#1d3f52' : '#4a9aa4';
      g.fillRect(0, groundY - 16, W, 16);
      for (let i = 0; i < 8; i++) { g.fillStyle = 'rgba(220,245,240,.25)'; g.fillRect(20 + i * 36, groundY - 12 + (i % 3) * 4, 16, 1.5); }
      // granary
      g.fillStyle = night ? '#4a3a2c' : '#b5623f';
      g.fillRect(52, groundY - 58, 108, 26);
      g.fillStyle = night ? '#5c4a38' : '#c97a52';
      for (let i = 0; i < 6; i++) g.fillRect(56 + i * 17, groundY - 70, 13, 14);
      // citadel mound
      g.fillStyle = night ? '#4a3a2c' : '#a97b52';
      g.fillRect(40, groundY - 44, 132, 12);
      // houses
      g.fillStyle = night ? '#3c3228' : '#9a4f33';
      for (let i = 0; i < 5; i++) g.fillRect(190 + i * 22, groundY - 30 - (i % 3) * 8, 16, 30 + (i % 3) * 8);
      palm(g, 30, groundY, 34, 0);
      palm(g, 280, groundY - 4, 28, 0);
      walker(g, 170, groundY + 20, { dir: 'right', frame: 1, scale: 1.5, cloth: '#e6d6b8', top: '#3c5a7a' });
    } else if (city.id === 'mohenjodaro') {
      // great bath
      g.fillStyle = night ? '#4a3a2c' : '#b5623f';
      g.fillRect(44, groundY - 44, 104, 34);
      g.fillStyle = '#3b3226'; g.fillRect(50, groundY - 38, 92, 24);
      g.fillStyle = night ? '#1d3f52' : '#3f8f9a'; g.fillRect(54, groundY - 34, 84, 18);
      g.fillStyle = night ? '#2a5a66' : '#6ab5b8'; g.fillRect(60, groundY - 30, 72, 3);
      // citadel
      g.fillStyle = night ? '#4a3a2c' : '#a97b52';
      g.fillRect(34, groundY - 52, 126, 10);
      // wells
      for (let i = 0; i < 3; i++) {
        disc(g, 176 + i * 34, groundY - 6, 8, night ? '#4a3a2c' : '#9a4f33');
        disc(g, 176 + i * 34, groundY - 6, 5, night ? '#1d3f52' : '#2f7580');
      }
      // houses
      g.fillStyle = night ? '#3c3228' : '#9a4f33';
      for (let i = 0; i < 4; i++) g.fillRect(200 + i * 24, groundY - 26 - (i % 2) * 10, 18, 26 + (i % 2) * 10);
      palm(g, 292, groundY - 2, 30, 0);
      walker(g, 110, groundY + 22, { dir: 'left', frame: 3, scale: 1.55, female: true, cloth: '#a8422f', top: '#b4462f', jewellery: true });
    } else if (city.id === 'lothal') {
      // dock basin and boat
      g.fillStyle = night ? '#1d3f52' : '#2f7580';
      g.fillRect(96, groundY - 30, 118, 34);
      g.fillStyle = night ? '#2a5a66' : '#3f8f9a';
      g.fillRect(102, groundY - 24, 106, 22);
      for (let i = 0; i < 5; i++) { g.fillStyle = night ? '#4a7a86' : '#6ab5b8'; g.fillRect(108, groundY - 20 + i * 4, 94 - i * 6, 1.5); }
      g.fillStyle = night ? '#4a3a2c' : '#b5623f';
      g.fillRect(88, groundY - 36, 16, 40);
      g.fillRect(208, groundY - 36, 16, 40);
      g.fillStyle = night ? '#4a3a2c' : '#a97b52';
      g.fillRect(26, groundY - 50, 54, 12);
      g.fillRect(30, groundY - 38, 46, 38);
      g.fillStyle = night ? '#3c3228' : '#9a4f33';
      for (let i = 0; i < 3; i++) g.fillRect(34 + i * 14, groundY - 30, 10, 12);
      g.fillStyle = night ? '#5d3d26' : '#8f5a3c';
      g.beginPath(); g.moveTo(126, groundY - 10); g.lineTo(178, groundY - 10); g.lineTo(168, groundY - 2); g.lineTo(136, groundY - 2); g.fill();
      g.fillStyle = '#6d5029'; g.fillRect(150, groundY - 34, 2, 24);
      g.fillStyle = '#e6d6b8'; g.beginPath(); g.moveTo(152, groundY - 33); g.lineTo(170, groundY - 22); g.lineTo(152, groundY - 14); g.fill();
      palm(g, 18, groundY, 30, 0);
      walker(g, 198, groundY + 18, { dir: 'left', frame: 1, scale: 1.45, cloth: '#c9b48c', top: '#1d6d68' });
    } else if (city.id === 'rakhigarhi') {
      g.fillStyle = night ? '#4a3a2c' : '#b98a5e';
      g.fillRect(18, groundY - 34, 84, 34);
      g.fillRect(112, groundY - 26, 74, 26);
      g.fillRect(196, groundY - 18, 62, 18);
      g.fillStyle = night ? '#3c3228' : '#9a4f33';
      for (let i = 0; i < 4; i++) g.fillRect(28 + i * 16, groundY - 42, 11, 10);
      for (let i = 0; i < 3; i++) g.fillRect(120 + i * 20, groundY - 34, 12, 10);
      g.fillStyle = night ? '#241a12' : '#7a5335';
      g.fillRect(146, groundY - 6, 44, 10);
      g.fillStyle = night ? '#5c4a38' : '#c9a071';
      for (let i = 0; i < 4; i++) g.fillRect(148, groundY - 4 + i * 2, 40, 1);
      g.fillStyle = '#d8a94a'; g.fillRect(168, groundY - 22, 2, 18);
      g.fillStyle = '#f0c96a'; g.fillRect(162, groundY - 24, 14, 3);
      palm(g, 274, groundY - 2, 26, 0);
      walker(g, 92, groundY + 18, { dir: 'right', frame: 2, scale: 1.45, cloth: '#e6d6b8', top: '#b4462f', role: 'archaeologist' });
    } else {
      // stone walls
      g.fillStyle = night ? '#4d4a42' : '#a9a08a';
      g.fillRect(40, groundY - 58, 116, 12);
      g.fillRect(40, groundY - 46, 12, 46);
      g.fillRect(144, groundY - 46, 12, 46);
      g.fillStyle = night ? '#3d3a34' : '#8c8370';
      for (let i = 0; i < 8; i++) g.fillRect(44 + i * 14, groundY - 66, 8, 8);
      // reservoir
      g.fillStyle = night ? '#1d3f52' : '#2f7580';
      g.fillRect(178, groundY - 26, 92, 30);
      g.fillStyle = night ? '#2a5a66' : '#3f8f9a';
      g.fillRect(184, groundY - 20, 80, 18);
      for (let i = 0; i < 4; i++) { g.fillStyle = night ? '#4d4a42' : '#a9a08a'; g.fillRect(178 + i * 4, groundY - 26 + i * 4, 92 - i * 8, 2); }
      palm(g, 300, groundY - 4, 26, 0);
      walker(g, 120, groundY + 20, { dir: 'right', frame: 2, scale: 1.5, cloth: '#c9b48c', top: '#1d6d68', role: 'water' });
    }
    // foreground shadow
    g.fillStyle = 'rgba(20,12,6,.14)';
    g.fillRect(0, H - 16, W, 16);
    registerThumb(cv, bg, actors, night, city, groundY);
  }

  /* ───────────── BUILD SECTIONS ───────────── */
  function lockedCard(c, wrap) {
    const card = document.createElement('article');
    card.className = 'city-card city-locked';
    card.innerHTML = `
      <div class="city-thumb locked-thumb">
        <canvas width="360" height="225"></canvas>
        <span class="badge">SEALED TRENCH</span>
        <span class="lock-ico">▣</span>
      </div>
      <div class="city-body">
        <h3>${IVC.i18n.t('locked_city_t')} <em>?</em></h3>
        <div class="city-meta">RGR-1 … RGR-7 · GHAGGAR PLAIN</div>
        <p>${IVC.i18n.t('locked_city_d')}</p>
        <a class="city-enter" href="#/games"><span>${IVC.i18n.t('locked_city_cta')}</span><span class="go">→</span></a>
      </div>`;
    const cv = card.querySelector('canvas');
    const g = cv.getContext('2d');
    const W = cv.width, H = cv.height;
    const night = document.documentElement.dataset.theme === 'night';
    g.fillStyle = night ? '#0d1626' : '#d9c39c'; g.fillRect(0, 0, W, H);
    g.fillStyle = night ? '#1b2436' : '#c2a77c';
    for (let i = 0; i < 5; i++) {
      g.beginPath();
      g.ellipse(70 + i * 55, H - 58, 46, 20 + (i % 3) * 6, 0, Math.PI, 0);
      g.fill();
    }
    g.fillStyle = night ? '#0a111d' : '#a98d63';
    g.fillRect(0, H - 44, W, 44);
    g.strokeStyle = 'rgba(240,201,106,.55)'; g.lineWidth = 2; g.setLineDash([6, 5]);
    g.strokeRect(96, 44, W - 192, H - 108);
    g.setLineDash([]);
    g.fillStyle = '#f0c96a'; g.font = 'bold 22px "Courier New", monospace'; g.textAlign = 'center';
    g.fillText('?', W / 2, H / 2 + 8);
    card.querySelector('canvas').addEventListener('click', () => { location.hash = '#/games'; });
    wrap.appendChild(card);
  }

  function buildCityCards() {
    const wrap = document.getElementById('homeCityCards');
    if (!wrap) return;
    wrap.innerHTML = '';
    (IVC.CITY_ORDER || []).forEach(id => {
      const c = IVC.CITIES[id];
      if (!c) return;
      if (c.locked && !IVC.Progress.isUnlocked(c.id)) { lockedCard(c, wrap); return; }
      const card = document.createElement('article');
      card.className = 'city-card';
      card.innerHTML = `
        <div class="city-thumb">
          <canvas width="360" height="225"></canvas>
          <span class="badge">${c.period.en}</span>
          ${c.unesco ? '<span class="whs">UNESCO</span>' : ''}
        </div>
        <div class="city-body">
          <h3>${c.name} <em>${c.dev}</em></h3>
          <div class="city-meta">${c.coords} · ${c.region.en}</div>
          <p>${c.intro.en.split('. ').slice(0, 2).join('. ') + '.'}</p>
          <div class="city-facts">${c.highlights.map(h => `<span>${h.en}</span>`).join('')}</div>
          <a class="city-enter" href="#/city/${c.id}"><span>Enter ${c.name}</span><span class="go">→</span></a>
        </div>`;
      card.querySelector('canvas').addEventListener('click', () => { location.hash = '#/city/' + c.id; });
      wrap.appendChild(card);
      cityThumb(card.querySelector('canvas'), c);
    });
  }

  function buildCitiesPage() {
    const wrap = document.getElementById('citiesGrid');
    if (!wrap) return;
    wrap.innerHTML = '';
    (IVC.CITY_ORDER || []).forEach(id => {
      const c = IVC.CITIES[id];
      if (!c) return;
      if (c.locked && !IVC.Progress.isUnlocked(c.id)) { lockedCard(c, wrap); return; }
      const card = document.createElement('article');
      card.className = 'city-card';
      card.innerHTML = `
        <div class="city-thumb">
          <canvas width="420" height="236"></canvas>
          <span class="badge">${c.period.en}</span>
          ${c.unesco ? '<span class="whs">UNESCO</span>' : ''}
        </div>
        <div class="city-body">
          <h3>${c.name} <em>${c.dev}</em></h3>
          <div class="city-meta">${c.coords} · ${c.discovered.en}</div>
          <p>${c.intro.en}</p>
          <div class="city-facts">${c.highlights.map(h => `<span>${h.en}</span>`).join('')}</div>
          <a class="city-enter" href="#/city/${c.id}"><span>Walk ${c.name}</span><span class="go">→</span></a>
        </div>`;
      card.querySelector('canvas').addEventListener('click', () => { location.hash = '#/city/' + c.id; });
      wrap.appendChild(card);
      cityThumb(card.querySelector('canvas'), c);
    });
  }

  function buildExplore() {
    const wrap = document.getElementById('exploreGrid');
    if (!wrap) return;
    const SVG = {
      city: '<path d="M5 41V21l9-7 9 7v20M24 41V15l9-7 10 7v26M3 41h42"/><path d="M11 29h6v12h-6zM30 25h6v16h-6z"/>',
      map: '<circle cx="24" cy="24" r="16"/><path d="M24 6v5M24 37v5M6 24h5M37 24h5"/><path d="M31 17l-4 10-10 4 4-10z"/>',
      jar: '<path d="M17 7h14M18 7c-1 6-9 9-9 19 0 9 6 15 15 15s15-6 15-15c0-10-8-13-9-19"/><path d="M11 21h26M10 30h28"/>',
      die: '<rect x="8" y="8" width="32" height="32" rx="4"/><circle cx="17" cy="17" r="2.2"/><circle cx="31" cy="17" r="2.2"/><circle cx="24" cy="24" r="2.2"/><circle cx="17" cy="31" r="2.2"/><circle cx="31" cy="31" r="2.2"/>',
      seal: '<rect x="7" y="7" width="34" height="34" rx="3"/><path d="M13 31c2-9 9-11 15-11l4-7 1 7c3 1 5 4 5 9M15 31v6M21 31v6M30 31v6M35 31v6"/><path d="M12 13h8M24 13h4"/>',
      sun: '<circle cx="19" cy="25" r="7"/><path d="M19 11v4M19 35v4M5 25h4M29 25h4M9 15l3 3M29 15l-3 3M9 35l3-3"/><path d="M40 18a9 9 0 11-9 13 7 7 0 009-13z"/>',
      river: '<path d="M4 15c5-5 8 5 14 0s9 5 14 0 8 5 12 0M4 25c5-5 8 5 14 0s9 5 14 0 8 5 12 0M4 35c5-5 8 5 14 0s9 5 14 0 8 5 12 0"/>',
      paw: '<ellipse cx="24" cy="31" rx="9" ry="7"/><circle cx="11" cy="22" r="3.6"/><circle cx="19" cy="14" r="3.6"/><circle cx="29" cy="14" r="3.6"/><circle cx="37" cy="22" r="3.6"/>',
      stamp: '<path d="M18 22v-7a6 6 0 0 1 12 0v7"/><rect x="10" y="22" width="28" height="8" rx="2"/><path d="M13 30v7h22v-7"/><path d="M16 41h16"/>',
      torch: '<path d="M24 5c5 6 8 9 7 14a7 7 0 0 1-14 0c0-3 2-5 4-8 1 2 2 3 3 3 0-3-1-6 0-9z"/><path d="M20 28h8l-1 4h-6zM22 32l-1 12M26 32l1 12"/>',
      phone: '<rect x="13" y="5" width="22" height="38" rx="4"/><path d="M21 9h6"/><circle cx="24" cy="37" r="2"/><path d="M18 18h12M18 24h12M18 30h8"/>',
      flute: '<path d="M7 37L36 8l4 4L11 41z"/><circle cx="17" cy="31" r="1.6"/><circle cx="24" cy="24" r="1.6"/><circle cx="31" cy="17" r="1.6"/>'
    };
    const items = [
      { svg: 'city', ac: '#b5623f', t: 'Walk five cities', d: 'Citadels, granaries, baths and docks rebuilt in 3D. Tilt, rotate or go isometric, and explore at night with a flaming torch in your hand.', tag: '3D · 3 CAMERAS', href: '#/cities' },
      { svg: 'die', ac: '#d8a94a', t: 'Six games', d: 'Seal memory, drain logic, binary weights, a Lothal cargo run, a buried-city dig and Pot Smash. Easy, Normal or Hard, with pause and fullscreen.', tag: '6 GAMES · 3 LEVELS', href: '#/games' },
      { svg: 'map', ac: '#3f8f9c', t: 'The living map', d: 'Twenty-nine sites on a relief map with flowing rivers, trade ships, caravans, monsoon clouds and pennants on the great cities.', tag: 'MAP · 29 SITES', href: '#/map' },
      { svg: 'jar', ac: '#9a4f33', t: 'The museum', d: 'A navigable, labelled gallery of seals, bronzes, beads and the objects that outlived the cities, with a guided tour.', tag: 'GALLERY · 16 OBJECTS', href: '#/museum' },
      { svg: 'seal', ac: '#5f4a8a', t: 'The codex', d: 'Everything you inspect is recorded: artefacts, 35 hidden details, milestone badges and a cabinet of pressed seals.', tag: 'COLLECT · 35 EGGS', href: '#/codex' },
      { svg: 'sun', ac: '#c9843a', t: 'Day, dusk and night', d: 'Slide the sun through a day in any city or let it run itself. Switching plays a sunset or sunrise sweep.', tag: 'TIME SLIDER · AUTO', href: '#/cities' },
      { svg: 'torch', ac: '#d9602f', t: 'Firelight', d: 'No electric light in the Bronze Age: at night wooden torches ignite along the page and throw a flickering glow. By day they are out.', tag: 'NIGHT · TORCHES', href: '#/home' },
      { svg: 'river', ac: '#2f7580', t: 'How cities end', d: 'A living valley: drag the river away, dim the monsoon, cut the trade, and watch a city empty. Then stress-test one yourself.', tag: 'LIVING DIORAMA', href: '#/decline' },
      { svg: 'paw', ac: '#a0522d', t: 'A pup of your own', d: 'Eight characters, each with its own voice. It sits, naps, fetches, digs for gems, and has a house to sleep in.', tag: 'COMPANION · 8 CHOICES', href: '#/settings' },
      { svg: 'flute', ac: '#8a9a5b', t: 'A soundtrack to choose', d: 'The Mohenjo Mohenjo theme plus eight generated tracks. Tempo, reverb, shuffle and a time-aware mood, all in a mini player.', tag: 'MUSIC PLAYER', href: '#/settings' },
      { svg: 'stamp', ac: '#8f4a31', t: 'Seal stamps', d: 'Switch it on and any click presses an Indus seal into the clay. Collect all eight motifs. Off by default.', tag: 'OPT-IN · 8 SEALS', href: '#/settings' },
      { svg: 'phone', ac: '#2f6f6a', t: 'Made for every screen', d: 'Touch joystick, a fetch button, compact cards, reduced-motion support and a design that stays light on phones.', tag: 'MOBILE READY', href: '#/home' }
    ];
    wrap.innerHTML = items.map((it, i) => `
      <a class="ivc-card" href="${it.href}" style="--ac:${it.ac}">
        <span class="ivc-tally" aria-hidden="true">${'<i></i>'.repeat(i % 5 + 1)}</span>
        <span class="ivc-seal" aria-hidden="true"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${SVG[it.svg]}</svg></span>
        <h4>${it.t}</h4>
        <p>${it.d}</p>
        <span class="ivc-tag">${it.tag}</span>
        <span class="ivc-bricks" aria-hidden="true"></span>
      </a>`).join('');
    wrap.querySelectorAll('.ivc-seal svg *').forEach(e => e.setAttribute('pathLength', '1'));
    const cards = Array.from(wrap.querySelectorAll('.ivc-card'));
    cards.forEach((c, i) => { c.style.setProperty('--d', (i % 3) * 90 + 'ms'); c.style.animationDelay = (i * 0.37) + 's'; });
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
      cards.forEach(c => io.observe(c));
    } else cards.forEach(c => c.classList.add('in'));
  }

  function buildTicker() {
    const track = document.getElementById('tickerTrack');
    if (!track) return;
    const one = TICKER.map(t => `<span><i>✦</i>${t}</span>`).join('');
    track.innerHTML = one + one;
  }

  function showFact(i) {
    factIndex = (i + FACTS.length) % FACTS.length;
    const el = document.getElementById('factText');
    if (el) el.textContent = IVC.i18n.tr(FACTS[factIndex]);
  }

  /* ───────────── INIT ───────────── */
  function init() {
    buildCityCards();
    buildCitiesPage();
    buildExplore();
    buildTicker();
    showFact(Math.floor(Math.random() * FACTS.length));
    const btn = document.getElementById('factNext');
    if (btn) btn.onclick = () => { showFact(factIndex + 1); IVC.Audio.play('page'); };
    const y = document.getElementById('year');
    if (y) y.textContent = new Date().getFullYear();

    // live counts
    const totalEggs = (IVC.CITY_ORDER || []).reduce((n, id) => {
      const c = IVC.CITIES[id];
      return n + (c ? (c.artifacts || []).filter(a => a.egg).length : 0);
    }, 0);
    const sc = document.getElementById('statCities');
    if (sc) sc.textContent = (IVC.CITY_ORDER || []).length;
    const ss = document.getElementById('statSites');
    if (ss && IVC.SITES) ss.textContent = IVC.SITES.length;
    const se = document.getElementById('statEggs');
    if (se) se.textContent = totalEggs;
    const sg = document.getElementById('statGames');
    if (sg && IVC.Games && IVC.Games.GAMES) sg.textContent = IVC.Games.GAMES.length;

    if (!heroWired) {
      heroWired = true;
      const scene = document.getElementById('homeScene');
      if (scene && 'IntersectionObserver' in window) {
        new IntersectionObserver(es => { heroVisible = es[0].isIntersecting; if (heroVisible) kickHero(); }).observe(scene);
      }
      document.addEventListener('visibilitychange', kickHero);
      if (scene) {
        scene.addEventListener('pointermove', e => { const r = scene.getBoundingClientRect(); heroTPX = ((e.clientX - r.left) / r.width - 0.5) * 2; }, { passive: true });
        scene.addEventListener('pointerleave', () => { heroTPX = 0; });
      }
    }
    kickHero();
    const cap = document.getElementById('homeCaption');
    if (cap && !cap.dataset.rot) {
      cap.dataset.rot = '1';
      const caps = [
        'Mohenjo-daro · Lower Town', 'Harappa · Citadel Mound', 'Dholavira · Eastern Stepwell',
        'Lothal · The Dock Basin', 'Rakhigarhi · Mound RGR-1'
      ];
      let ci = 0;
      setInterval(() => {
        ci = (ci + 1) % caps.length;
        cap.textContent = caps[ci];
      }, 5200);
    }
  }

  function onTheme() {
    // thumbnails redrawn on theme change
    document.querySelectorAll('.city-thumb canvas').forEach(cv => {
      const id = cv.closest('.city-card').querySelector('h3').textContent.trim().split(' ')[0].toLowerCase();
      const key = id === 'mohenjo-daro' ? 'mohenjodaro' : id;
      if (IVC.CITIES[key]) cityThumb(cv, IVC.CITIES[key]);
    });
  }

  IVC.Home = { init, onTheme, showFact, drawHero };
})(window.IVC);
