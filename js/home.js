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

  /* ───────────── HERO SCENE ───────────── */
  function drawHero() {
    const cv = document.getElementById('homeScene');
    if (!cv) return;
    const g = cv.getContext('2d');
    g.imageSmoothingEnabled = false;
    const W = cv.width, H = cv.height;
    const night = document.documentElement.dataset.theme === 'night';
    const t = heroT;
    const reduce = document.body.classList.contains('reduce-motion');
    const tt = reduce ? 0 : t;

    // sky
    const sky = g.createLinearGradient(0, 0, 0, H * 0.68);
    if (night) {
      sky.addColorStop(0, '#0a1122');
      sky.addColorStop(.55, '#182a4a');
      sky.addColorStop(1, '#3a3550');
    } else {
      sky.addColorStop(0, '#f6d9a8');
      sky.addColorStop(.45, '#f2c48c');
      sky.addColorStop(1, '#e8b07a');
    }
    g.fillStyle = sky;
    g.fillRect(0, 0, W, H);

    // stars
    if (night) {
      const r = rng(11);
      for (let i = 0; i < 60; i++) {
        const sx = r() * W, sy = r() * H * 0.55;
        const a = 0.3 + Math.abs(Math.sin(tt * 0.8 + i)) * 0.6;
        g.fillStyle = `rgba(246,239,221,${a})`;
        g.fillRect(sx, sy, 1.5, 1.5);
      }
    }

    // sun / moon
    const cx = night ? 360 : 96, cy = night ? 62 : 74;
    if (night) {
      disc(g, cx, cy, 17, '#e8e2cc');
      disc(g, cx + 7, cy - 4, 15, '#182a4a');
      disc(g, cx + 1, cy + 8, 2, '#c9c2aa');
    } else {
      const glow = g.createRadialGradient(cx, cy, 8, cx, cy, 52);
      glow.addColorStop(0, 'rgba(255,240,200,.85)');
      glow.addColorStop(1, 'rgba(255,240,200,0)');
      g.fillStyle = glow; g.fillRect(cx - 60, cy - 60, 120, 120);
      disc(g, cx, cy, 19, '#f7e6b4');
      disc(g, cx - 5, cy - 5, 13, '#fff3cf');
    }

    // clouds
    for (let i = 0; i < 4; i++) {
      const cw = 40 + i * 12;
      const x = ((tt * (6 + i * 2) + i * 150) % (W + 120)) - 60;
      const y = 34 + i * 26;
      g.fillStyle = night ? 'rgba(120,140,180,.18)' : 'rgba(255,246,225,.55)';
      px(g, x, y, cw, 5, g.fillStyle);
      px(g, x + 8, y - 4, cw - 20, 5, g.fillStyle);
      px(g, x + 18, y - 7, cw - 34, 5, g.fillStyle);
    }

    // birds
    if (!night) {
      for (let i = 0; i < 3; i++) {
        const bx = ((tt * 14 + i * 70) % (W + 60)) - 30;
        const by = 52 + i * 12 + Math.sin(tt * 1.6 + i) * 4;
        g.strokeStyle = 'rgba(70,50,34,.55)'; g.lineWidth = 1.5;
        g.beginPath();
        g.moveTo(bx - 4, by); g.lineTo(bx, by - 3); g.lineTo(bx + 4, by);
        g.stroke();
      }
    }

    // distant city silhouette
    const horizon = 196;
    g.fillStyle = night ? '#2a2b42' : '#a9784f';
    // citadel mound
    px(g, 26, horizon - 34, 120, 34, night ? '#2a2b42' : '#a9784f');
    px(g, 40, horizon - 46, 46, 12, night ? '#33354f' : '#b38154');
    for (let i = 0; i < 7; i++) {
      const bw = 14 + (i % 3) * 6;
      const bh = 12 + (i * 7) % 20;
      px(g, 150 + i * 26, horizon - bh, bw, bh, night ? '#2c2e46' : '#b07d52');
      if (night) px(g, 152 + i * 26, horizon - bh + 5, 3, 3, '#f0c96a');
    }
    for (let i = 0; i < 9; i++) {
      const bw = 10 + (i % 4) * 5;
      const bh = 8 + (i * 11) % 22;
      px(g, 330 + i * 16, horizon - bh, bw, bh, night ? '#282a40' : '#a4734a');
      if (night && i % 3 === 0) px(g, 333 + i * 16, horizon - bh + 4, 3, 3, '#e8b95f');
    }
    // palms
    [[300, horizon], [318, horizon], [430, horizon]].forEach((p, i) => {
      PX.drawPalm(g, p[0], p[1], 26 + i * 4, 0);
    });

    // river
    const riverY = horizon;
    const rg = g.createLinearGradient(0, riverY, 0, H);
    if (night) { rg.addColorStop(0, '#1d3f52'); rg.addColorStop(1, '#122b3c'); }
    else { rg.addColorStop(0, '#4a9aa4'); rg.addColorStop(1, '#2f7580'); }
    g.fillStyle = rg;
    g.fillRect(0, riverY, W, H - riverY);

    // far bank
    px(g, 0, riverY, W, 4, night ? '#3a3550' : '#c79a6a');
    // reflections
    for (let i = 0; i < 26; i++) {
      const y = riverY + 8 + i * 5;
      const x = ((i * 83 + tt * 9) % W);
      g.fillStyle = night ? 'rgba(240,201,106,.12)' : 'rgba(220,245,240,.22)';
      g.fillRect(x, y, 22 + (i % 4) * 8, 1.5);
    }
    // sun reflection
    if (!night) {
      g.fillStyle = 'rgba(255,238,190,.28)';
      for (let i = 0; i < 7; i++) g.fillRect(96 - 14 + (i % 3) * 6, riverY + 10 + i * 7, 22 - i * 2, 2);
    }

    // boat
    const bx = ((tt * 18) % (W + 120)) - 60;
    const by = riverY + 34;
    g.save(); g.translate(bx, by);
    px(g, -22, 0, 44, 7, night ? '#5d3d26' : '#8f5a3c');
    px(g, -22, 0, 44, 2, night ? '#7a5335' : '#b0714a');
    px(g, -16, -2, 30, 3, '#c9a071');
    line(g, 0, -2, 0, -24, '#6d5029', 2);
    poly(g, [[1, -23], [18, -14], [1, -5]], night ? '#8e816c' : '#e6d6b8');
    px(g, -14, -4, 5, 3, '#b5432c');
    px(g, -6, -4, 5, 3, '#d8a94a');
    g.restore();

    // foreground bank
    g.fillStyle = night ? '#241f2c' : '#c9a071';
    g.beginPath();
    g.moveTo(0, H - 34);
    g.lineTo(W, H - 44);
    g.lineTo(W, H);
    g.lineTo(0, H);
    g.closePath(); g.fill();
    g.fillStyle = night ? '#2c2636' : '#b98a5e';
    g.fillRect(0, H - 34, W, 3);

    // foreground people
    const walk = Math.sin(tt * 2.2);
    PX.drawPerson(g, 150 + walk * 8, H - 34, {
      dir: 'right', frame: Math.floor(tt * 6) % 4, scale: 1.6,
      cloth: '#c9b48c', top: '#3c5a7a', turban: '#d9c48f'
    });
    PX.drawPerson(g, 190 + walk * 8, H - 30, {
      dir: 'right', frame: Math.floor(tt * 6 + 2) % 4, scale: 1.5,
      female: true, cloth: '#a8422f', top: '#b4462f', jewellery: true
    });
    PX.drawPerson(g, 360 - walk * 5, H - 40, {
      dir: 'left', frame: Math.floor(tt * 6 + 1) % 4, scale: 1.55,
      cloth: '#e6d6b8', top: '#1d6d68', role: 'potter'
    });
    // pot on head
    PX.drawPot(g, 388, H - 52, 9, '#9a4f33');

    // foreground palm
    PX.drawPalm(g, 30, H - 30, 52, 0);
    PX.drawPalm(g, 448, H - 26, 44, 0);

    // night lamp glow
    if (night) {
      const lg = g.createRadialGradient(240, H - 60, 4, 240, H - 60, 70);
      lg.addColorStop(0, 'rgba(240,201,106,.35)');
      lg.addColorStop(1, 'rgba(240,201,106,0)');
      g.fillStyle = lg; g.fillRect(170, H - 130, 140, 140);
      disc(g, 240, H - 66, 3, '#f0c96a');
    }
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
    if (now - heroDrawn >= (reduce ? 120 : 40)) { heroDrawn = now; drawHero(); }   // ~25 fps
    heroRaf = requestAnimationFrame(heroLoop);
  }

  /* ───────────── CITY CARDS ───────────── */
  function cityThumb(cv, city) {
    const g = cv.getContext('2d');
    const W = cv.width, H = cv.height;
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
      PX.drawPalm(g, 30, groundY, 34, 0);
      PX.drawPalm(g, 280, groundY - 4, 28, 0);
      PX.drawPerson(g, 170, groundY + 20, { dir: 'right', frame: 1, scale: 1.5, cloth: '#e6d6b8', top: '#3c5a7a' });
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
      PX.drawPalm(g, 292, groundY - 2, 30, 0);
      PX.drawPerson(g, 110, groundY + 22, { dir: 'left', frame: 3, scale: 1.55, female: true, cloth: '#a8422f', top: '#b4462f', jewellery: true });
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
      PX.drawPalm(g, 18, groundY, 30, 0);
      PX.drawPerson(g, 198, groundY + 18, { dir: 'left', frame: 1, scale: 1.45, cloth: '#c9b48c', top: '#1d6d68' });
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
      PX.drawPalm(g, 274, groundY - 2, 26, 0);
      PX.drawPerson(g, 92, groundY + 18, { dir: 'right', frame: 2, scale: 1.45, cloth: '#e6d6b8', top: '#b4462f', role: 'archaeologist' });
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
      PX.drawPalm(g, 300, groundY - 4, 26, 0);
      PX.drawPerson(g, 120, groundY + 20, { dir: 'right', frame: 2, scale: 1.5, cloth: '#c9b48c', top: '#1d6d68', role: 'water' });
    }
    // foreground shadow
    g.fillStyle = 'rgba(20,12,6,.14)';
    g.fillRect(0, H - 16, W, 16);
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
      flute: '<path d="M7 37L36 8l4 4L11 41z"/><circle cx="17" cy="31" r="1.6"/><circle cx="24" cy="24" r="1.6"/><circle cx="31" cy="17" r="1.6"/>'
    };
    const items = [
      { svg: 'city', ac: '#b5623f', t: 'Walk five cities', d: 'Citadels, granaries, baths, docks and reservoirs — tile by tile, now in 3D with a camera you can rotate.', tag: 'WASD · 3 CAMERAS', href: '#/cities' },
      { svg: 'map', ac: '#3f8f9c', t: 'The subcontinent', d: 'Twenty-nine sites from Shortugai to Daimabad on a pan-and-zoom map with site files.', tag: 'MAP · 29 SITES', href: '#/map' },
      { svg: 'jar', ac: '#9a4f33', t: 'The museum', d: 'A navigable, labelled gallery of seals, bronzes, beads and the objects that outlived the cities.', tag: 'GALLERY · LABELLED', href: '#/museum' },
      { svg: 'die', ac: '#d8a94a', t: 'Six games', d: 'Seal memory, drain rotation, binary weights, a Lothal cargo run and a buried-city excavation.', tag: 'PLAY · MOBILE READY', href: '#/games' },
      { svg: 'seal', ac: '#5f4a8a', t: 'The codex', d: 'Everything you inspect is recorded — artefacts, monuments and 35 hidden details.', tag: 'COLLECT · 35 EGGS', href: '#/codex' },
      { svg: 'sun', ac: '#c9843a', t: 'Day and night', d: 'A slow sun, warm dusk and lantern-lit nights with fireflies. Freeze or speed it up.', tag: 'TIME · SMOOTH', href: '#/settings' },
      { svg: 'river', ac: '#2f7580', t: 'How cities end', d: 'An interactive valley: drag the river away, dim the monsoon, cut the trade — and watch a city empty.', tag: 'LIVING DIORAMA', href: '#/decline' },
      { svg: 'flute', ac: '#8a9a5b', t: 'Procedural sound', d: 'Tanpura, flute and tabla synthesised live. No audio files, three soundtracks.', tag: 'AUDIO · LIVE', href: '#/settings' }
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
