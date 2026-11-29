/* ═══════════════════════════════════════════════════════════════
   DECLINE — theories, evidence, and a playable stress test
   The section deliberately separates evidence from interpretation.
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  const THEORIES = [
    {
      id: 'river', icon: '≈', status: 'strong',
      title: { en: 'Rivers changed course', hi: 'नदियों ने रास्ता बदला', hing: 'Rivers ne course badla' },
      summary: {
        en: 'The Ghaggar-Hakra system weakened and many channels shifted or dried. Cities built on a particular distributary lost their water, their fields and their route to the sea.',
        hi: 'घग्गर-हाकरा प्रणाली कमज़ोर पड़ी और कई धाराएँ बदलीं या सूखीं। किसी एक वितरिका पर बसे शहर अपना पानी, खेत और समुद्र तक का रास्ता खो बैठे।',
        hing: 'Ghaggar-Hakra system weak hui aur kai channels shift/dry hue. Ek distributary pe basa city apna paani, fields aur sea route kho baithi.'
      },
      evidence: {
        en: 'Palaeochannel studies show the Ghaggar-Hakra was monsoon-fed and declined after about 2000 BCE. Sites on the better-watered Indus continued longer than those on the eastern plains.',
        hi: 'पुरा-धारा अध्ययन बताते हैं कि घग्गर-हाकरा मानसून से पोषित थी और लगभग 2000 ई.पू. के बाद कमज़ोर पड़ी। बेहतर जल वाली सिंधु पर बसे स्थल पूर्वी मैदानों से अधिक समय तक चले।',
        hing: 'Palaeochannel studies: Ghaggar-Hakra monsoon-fed thi aur ~2000 BCE ke baad weak hui. Better-watered Indus ke sites eastern plains se zyada chaley.'
      }
    },
    {
      id: 'monsoon', icon: '☂', status: 'strong',
      title: { en: 'The monsoon weakened', hi: 'मानसून कमज़ोर हुआ', hing: 'Monsoon weak hua' },
      summary: {
        en: 'A long dry phase around 2200–1900 BCE reduced summer rain. Repeated crop failure would have strained storage, labour and trust in the city’s institutions.',
        hi: 'लगभग 2200–1900 ई.पू. के लंबे सूखे दौर ने गर्मी की बारिश घटाई। बार-बार फ़सल खराब होने से भंडार, श्रम और शहर की संस्थाओं पर भरोसा टूटता।',
        hing: '~2200–1900 BCE ka long dry phase summer rain kam kar gaya. Baar-baar crop failure se storage, labour aur city institutions pe trust toota.'
      },
      evidence: {
        en: 'Lake and cave records from Rajasthan and the Arabian Sea show a widespread arid shift. It did not hit every region equally — which is why some settlements survived and others did not.',
        hi: 'राजस्थान और अरब सागर के झील-गुफा अभिलेख व्यापक शुष्कता दिखाते हैं। यह हर क्षेत्र पर समान नहीं पड़ा — इसीलिए कुछ बस्तियाँ बचीं और कुछ नहीं।',
        hing: 'Rajasthan/Arabian Sea lake-cave records widespread aridity dikhate hain. Har region pe equally nahi pada — isliye kuch settlements bache, kuch nahi.'
      }
    },
    {
      id: 'trade', icon: '⛵', status: 'debated',
      title: { en: 'Trade networks contracted', hi: 'व्यापार जाल सिकुड़ा', hing: 'Trade networks contract hue' },
      summary: {
        en: 'Indus cities depended on long-distance exchange: carnelian, cotton, ivory and timber moved west; lapis and metals moved in. When Mesopotamian demand and Gulf routes changed, port towns lost their reason to grow.',
        hi: 'सिंधु शहर लंबी दूरी के व्यापार पर निर्भर थे: कार्नेलियन, कपास, हाथीदाँत और लकड़ी पश्चिम जाते; लापीस और धातुएँ आतीं। मेसोपोटामिया की माँग और खाड़ी मार्ग बदलने पर बंदरगाह शहरों के बढ़ने का कारण खत्म हुआ।',
        hing: 'Indus cities long-distance exchange pe depend the: carnelian, cotton, ivory, timber west jaate; lapis/metals aate. Mesopotamian demand aur Gulf routes badalne pe port towns ke grow karne ka reason khatam hua.'
      },
      evidence: {
        en: 'Mesopotamian texts mentioning Meluhha become rarer after about 1900 BCE, and Indus-style seals and beads decline in Gulf assemblages. Trade loss alone did not empty cities, but it removed a key support.',
        hi: 'लगभग 1900 ई.पू. के बाद मेलुहा का उल्लेख करने वाले मेसोपोटामियाई पाठ कम हो जाते हैं, और खाड़ी के संग्रहों में सिंधु-शैली मुहरें-मनके घटते हैं। अकेले व्यापार-हानि ने शहर खाली नहीं किए, पर एक बड़ा सहारा हटा दिया।',
        hing: '~1900 BCE ke baad Meluhha mention karne wale Mesopotamian texts kam ho jaate hain, aur Gulf assemblages mein Indus-style seals/beads decline. Sirf trade loss ne cities khaali nahi ki, par ek bada support hata diya.'
      }
    },
    {
      id: 'internal', icon: '▦', status: 'debated',
      title: { en: 'Cities de-urbanised from within', hi: 'शहर भीतर से दे-शहरीकृत हुए', hing: 'Cities andar se de-urbanise hue' },
      summary: {
        en: 'Harappan cities show few signs of centralised kingship, standing armies or monumental royal tombs. Their coordination may have depended on networks of elites and craft communities that could fragment when resources tightened.',
        hi: 'हड़प्पाई शहरों में केंद्रीकृत राजत्व, स्थायी सेना या विशाल राजकीय कब्रों के संकेत कम हैं। उनका समन्वय अभिजात और कारीगर समुदायों के जाल पर टिका हो सकता है, जो संसाधन घटने पर बिखर सकता था।',
        hing: 'Harappan cities mein centralised kingship, standing army ya monumental royal tombs ke signs kam hain. Coordination elite/craft networks pe depend ho sakta tha, jo resources tight hone pe fragment ho sakta tha.'
      },
      evidence: {
        en: 'The shift is visible in architecture and craft: standardised bricks and weights give way to more local styles, while writing and seal use fade. That looks like a gradual loss of shared institutions, not a single sack.',
        hi: 'बदलाव वास्तुकला और कारीगरी में दिखता है: मानक ईंटें और बाट स्थानीय शैलियों को जगह देते हैं, लेखन और मुहरों का उपयोग घटता है। यह साझा संस्थाओं का धीमा क्षय लगता है, एक ही हमला नहीं।',
        hing: 'Change architecture/craft mein dikhta hai: standard bricks/weights local styles ko jagah dete hain, writing aur seal use fade. Yeh shared institutions ka gradual loss lagta hai, single sack nahi.'
      }
    },
    {
      id: 'migration', icon: '⇢', status: 'debated',
      title: { en: 'People moved, and later migrants arrived', hi: 'लोग चले, और बाद में प्रवासी आए', hing: 'Log chale, baad mein migrants aaye' },
      summary: {
        en: 'As cities shrank, populations shifted east and south into villages. Later, Indo-Aryan-speaking pastoralists migrated from the steppe — but this is not the same as an invasion that destroyed the cities.',
        hi: 'शहर सिकुड़ने पर आबादी पूर्व और दक्षिण के गाँवों की ओर खिसकी। बाद में स्टेपी से इंडो-आर्य भाषी चरवाहे आए — पर यह उस आक्रमण के समान नहीं जिसने शहरों को नष्ट किया।',
        hing: 'Cities shrink hone pe population east/south villages ki taraf shift hui. Baad mein steppe se Indo-Aryan speaking pastoralists aaye — par yeh us invasion jaisa nahi jisne cities destroy ki.'
      },
      evidence: {
        en: 'Genetics and linguistics support migration after the urban collapse, not a Bronze Age blitzkrieg. The old “Aryan invasion” model is rejected by most specialists; the evidence points to gradual, complex movement.',
        hi: 'आनुवंशिकी और भाषाविज्ञान शहरी पतन के बाद प्रवास का समर्थन करते हैं, कांस्य युग के तेज़ आक्रमण का नहीं। पुराना “आर्य आक्रमण” मॉडल अधिकांश विशेषज्ञों ने खारिज किया है; प्रमाण धीमे, जटिल आवागमन की ओर इशारा करते हैं।',
        hing: 'Genetics/linguistics urban collapse ke baad migration support karte hain, Bronze Age blitzkrieg nahi. Old “Aryan invasion” model most specialists reject karte hain; evidence gradual, complex movement ka hai.'
      }
    },
    {
      id: 'multi', icon: '✳', status: 'strong',
      title: { en: 'It was cumulative, not a single blow', hi: 'यह संचयी था, एक ही वार नहीं', hing: 'Cumulative tha, single blow nahi' },
      summary: {
        en: 'The strongest explanation is a stack of stresses: weaker monsoons, shifting rivers, failing trade, and institutions that could not coordinate a response. Different cities failed for different combinations.',
        hi: 'सबसे मज़बूत व्याख्या तनावों का ढेर है: कमज़ोर मानसून, बदलती नदियाँ, ढहता व्यापार और ऐसी संस्थाएँ जो प्रतिक्रिया नहीं जुटा सकीं। अलग-अलग शहर अलग संयोजनों से गिरे।',
        hing: 'Strongest explanation stresses ka stack hai: weak monsoons, shifting rivers, failing trade aur institutions jo response coordinate nahi kar paye. Alag cities alag combinations se gire.'
      },
      evidence: {
        en: 'Mohenjo-daro was largely abandoned by about 1700 BCE; Harappa continued in reduced form; Dholavira and Lothal shrank into smaller settlements. The pattern is regional, gradual and uneven — the signature of cumulative stress.',
        hi: 'मोहनजोदड़ो लगभग 1700 ई.पू. तक लगभग छोड़ दिया गया; हड़प्पा छोटे रूप में चलता रहा; धोलावीरा और लोथल छोटी बस्तियों में सिमट गए। पैटर्न क्षेत्रीय, धीमा और असमान है — संचयी तनाव की पहचान।',
        hing: 'Mohenjo-daro ~1700 BCE tak mostly abandoned; Harappa reduced form mein chala; Dholavira/Lothal chhoti settlements mein simat gaye. Pattern regional, gradual aur uneven — cumulative stress ka signature.'
      }
    }
  ];

  const STATS = [
    { id: 'water', icon: '≈', color: '#6ab5b8' },
    { id: 'trade', icon: '⛵', color: '#d8a94a' },
    { id: 'farm', icon: '❦', color: '#8a9a5b' },
    { id: 'gov', icon: '▦', color: '#b5432c' }
  ];
  const SHOCKS = [
    { id: 'drought', icon: '☀', a: 'water', b: 'farm', power: 8,
      name: { en: 'A decade of weak monsoons', hi: 'दस साल कमज़ोर मानसून', hing: '10 saal weak monsoons' },
      line: { en: 'Reservoirs fall. Fields need more water than the channels can carry.', hi: 'जलाशय गिरते हैं। खेतों को नालियों की क्षमता से अधिक पानी चाहिए।', hing: 'Reservoirs girte hain. Fields ko channels se zyada paani chahiye.' } },
    { id: 'river', icon: '≈', a: 'water', b: 'gov', power: 9,
      name: { en: 'The river shifts away', hi: 'नदी दूर मुड़ जाती है', hing: 'River door mud jaati hai' },
      line: { en: 'The wharf silts up. Boats must unload further downstream; the city must organise a new route.', hi: 'घाट गाद से भर जाता है। नावें और नीचे उतरती हैं; शहर को नया मार्ग संभालना है।', hing: 'Wharf silt ho jaata hai. Boats aur neeche unload karti hain; city ko naya route organise karna hai.' } },
    { id: 'trade', icon: '⛵', a: 'trade', b: 'gov', power: 8,
      name: { en: 'Long-distance demand collapses', hi: 'दूर का व्यापार ढहता है', hing: 'Long-distance demand collapse' },
      line: { en: 'Carnelian and cotton orders dry up. Workshops lose their markets and their apprentices.', hi: 'कार्नेलियन और कपास के ऑर्डर सूख जाते हैं। कार्यशालाएँ बाज़ार और शिक्षु खो देती हैं।', hing: 'Carnelian/cotton orders dry up. Workshops markets aur apprentices kho deti hain.' } },
    { id: 'flood', icon: '☂', a: 'farm', b: 'water', power: 10,
      name: { en: 'Unpredictable floods', hi: 'अनिश्चित बाढ़ें', hing: 'Unpredictable floods' },
      line: { en: 'A wet year follows a dry one. Silt covers floors; drains block; stored grain spoils.', hi: 'सूखे साल के बाद गीला साल। गाद फर्श ढक लेती है; नालियाँ बंद; भंडार खराब।', hing: 'Dry year ke baad wet year. Silt floors dhak leti hai; drains block; stored grain kharab.' } }
  ];

  let points = 12, alloc = { water: 0, trade: 0, farm: 0, gov: 0 }, health = 100, running = false, log = [], timers = [];
  let active = false, verdict = '';

  function tr(o) { return IVC.i18n.tr(o); }

  function buildTheories() {
    const wrap = document.getElementById('declineTheories');
    if (!wrap) return;
    wrap.innerHTML = '';
    THEORIES.forEach(t => {
      const card = document.createElement('article');
      card.className = 'theory-card status-' + t.status;
      card.style.setProperty('--i', THEORIES.indexOf(t));
      card.innerHTML = `
        <span class="tc-num">${String(THEORIES.indexOf(t) + 1).padStart(2, '0')}</span>
        <div class="tc-top"><span class="tc-icon">${t.icon}</span><span class="tc-status">${t.status.toUpperCase()}</span></div>
        <h3>${tr(t.title)}</h3>
        <p>${tr(t.summary)}</p>
        <div class="tc-evidence"><div class="tc-ev-in"><b>Evidence</b><p>${tr(t.evidence)}</p></div></div>
        <div class="tc-actions"><button class="tc-toggle">Read the evidence</button><button class="tc-sim">▶ Show in the valley</button></div>`;
      card.querySelector('.tc-sim').onclick = () => {
        const map = { river: [0.95, 0.08, 0.95], monsoon: [0.08, 0.7, 0.95], trade: [0.95, 0.95, 0.06], internal: [0.6, 0.6, 0.5], migration: [0.5, 0.45, 0.45], multi: [0.22, 0.2, 0.18] };
        if (IVC.Valley) { IVC.Valley.preset(map[t.id] || [0.5, 0.5, 0.5]); const v = document.getElementById('valley'); if (v) v.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      };
      card.querySelector('.tc-toggle').onclick = () => {
        card.classList.toggle('open');
        card.querySelector('.tc-toggle').textContent = card.classList.contains('open') ? 'Hide evidence' : 'Read the evidence';
        IVC.Audio.play('tap');
      };
      wrap.appendChild(card);
    });
    const cards = Array.from(wrap.querySelectorAll('.theory-card'));
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
      cards.forEach(c => io.observe(c));
    } else cards.forEach(c => c.classList.add('in'));
  }

  function statValue(id) { return alloc[id] || 0; }

  function renderSim() {
    const pointsEl = document.getElementById('dsimPoints');
    if (pointsEl) pointsEl.textContent = points;
    const bars = document.getElementById('dsimBars');
    if (bars && !bars.dataset.ready) {
      bars.dataset.ready = '1';
      bars.innerHTML = `
        <div class="dsim-health">
          <div class="dh-label"><span>City health</span><b id="dhVal">100%</b></div>
          <div class="dh-track"><i id="dhFill"></i><u></u><u></u><u></u></div>
        </div>` + STATS.map(s => `
        <div class="dsim-stat" style="--sc:${s.color}">
          <div class="ds-label"><span>${s.icon} ${IVC.i18n.t('decline_' + s.id)}</span><b data-sv="${s.id}">0</b></div>
          <div class="ds-track"><i data-sf="${s.id}"></i></div>
        </div>`).join('');
    }
    if (bars) {
      const hv = Math.max(0, Math.round(health));
      const fill = document.getElementById('dhFill'), val = document.getElementById('dhVal');
      if (fill) { fill.style.width = hv + '%'; fill.style.background = health > 55 ? '#8a9a5b' : health > 25 ? '#d8a94a' : '#b5432c'; }
      if (val) val.textContent = hv + '%';
      STATS.forEach(s => {
        const f = bars.querySelector('[data-sf="' + s.id + '"]'), v = bars.querySelector('[data-sv="' + s.id + '"]');
        if (f) f.style.width = (statValue(s.id) / 6 * 100) + '%';
        if (v) v.textContent = statValue(s.id);
      });
    }
    const controls = document.getElementById('dsimControls');
    if (controls) {
      controls.innerHTML = STATS.map(s => `
        <div class="ds-ctrl" style="--sc:${s.color}">
          <button data-act="minus" data-id="${s.id}" aria-label="Less ${s.id}">−</button>
          <span>${s.icon} ${IVC.i18n.t('decline_' + s.id)}</span>
          <b>${statValue(s.id)}</b>
          <button data-act="plus" data-id="${s.id}" aria-label="More ${s.id}">+</button>
        </div>`).join('');
      controls.querySelectorAll('button').forEach(b => {
        b.onclick = () => adjust(b.dataset.id, b.dataset.act === 'plus' ? 1 : -1);
      });
    }
    const startBtn = document.getElementById('dsimStart');
    if (startBtn) startBtn.disabled = running || points > 0;
    const logEl = document.getElementById('dsimLog');
    let vEl = document.getElementById('dsimVerdict');
    if (!vEl && logEl) { vEl = document.createElement('div'); vEl.id = 'dsimVerdict'; logEl.parentNode.insertBefore(vEl, logEl); }
    if (vEl) { vEl.className = 'dsim-verdict' + (verdict ? ' show ' + (verdict === 'ENDURES' ? 'good' : 'bad') : ''); vEl.innerHTML = verdict ? '<span>THE CITY</span><b>' + verdict + '</b><i>' + Math.max(0, Math.round(health)) + '% health</i>' : ''; }
    if (logEl) {
      logEl.innerHTML = log.map(l => `<p class="log-${l.kind}"><span>${l.icon}</span>${tr(l.text)}</p>`).join('');
    }
  }

  function adjust(id, d) {
    if (running) return;
    if (d > 0 && points <= 0) return;
    if (d > 0 && statValue(id) >= 6) return;
    if (d < 0 && statValue(id) <= 0) return;
    alloc[id] = statValue(id) + d;
    points -= d;
    IVC.Audio.play('tap');
    renderSim();
  }

  function reset() {
    timers.forEach(t => clearTimeout(t));
    timers = [];
    points = 12; alloc = { water: 0, trade: 0, farm: 0, gov: 0 }; health = 100; running = false; log = []; verdict = '';
    renderSim();
    IVC.Audio.play('page');
  }

  function resolve(shock) {
    const def = statValue(shock.a) + statValue(shock.b);
    const damage = Math.max(0, shock.power - def) * 4;
    health = Math.max(0, health - damage);
    const simEl = document.getElementById('declineSim');
    if (simEl && damage > 0) { simEl.classList.remove('hit'); void simEl.offsetWidth; simEl.classList.add(damage > 8 ? 'hit-hard' : 'hit'); setTimeout(() => simEl.classList.remove('hit', 'hit-hard'), 700); }
    const kind = damage === 0 ? 'good' : damage <= 8 ? 'ok' : 'bad';
    log.push({
      icon: shock.icon, kind,
      text: {
        en: shock.name.en + ' — defence ' + def + ', damage ' + damage + '.',
        hi: shock.name.hi + ' — रक्षा ' + def + ', नुकसान ' + damage + '।',
        hing: shock.name.hing + ' — defence ' + def + ', damage ' + damage + '.'
      }
    });
    IVC.Audio.play(damage === 0 ? 'chime' : damage <= 8 ? 'tap' : 'error');
    renderSim();
  }

  function run() {
    if (running || points > 0) return;
    running = true;
    verdict = '';
    log = [];
    health = 100;
    renderSim();
    SHOCKS.forEach((s, i) => {
      timers.push(setTimeout(() => {
        if (!active) return;
        log.push({ icon: s.icon, kind: 'info', text: s.line });
        renderSim();
        timers.push(setTimeout(() => {
          if (!active) return;
          resolve(s);
          if (i === SHOCKS.length - 1) {
            running = false;
            const survived = health > 35;
            log.push({
              icon: survived ? '✳' : '◇', kind: survived ? 'good' : 'bad',
              text: survived ? { en: 'The city bends but survives. Its institutions adapt.', hi: 'शहर झुकता है, पर बच जाता है। उसकी संस्थाएँ ढल जाती हैं।', hing: 'City bends, par survive karti hai. Institutions adapt.' }
                : { en: 'The city empties. Its people move, not vanish.', hi: 'शहर खाली हो जाता है। लोग जाते हैं, मिटते नहीं।', hing: 'City khaali. Log jaate hain, mitte nahi.' }
            });
            verdict = survived ? 'ENDURES' : 'EMPTIES';
            renderSim();
            IVC.Audio.play(survived ? 'success' : 'unlock');
          }
        }, 950));
      }, 700 + i * 1750));
    });
  }

  function start() {
    active = true;
    buildTheories();
    renderSim();
    if (IVC.Valley) IVC.Valley.start();
  }
  function stop() {
    active = false;
    if (IVC.Valley) IVC.Valley.stop();
    timers.forEach(t => clearTimeout(t));
    timers = [];
  }
  function refresh() {
    if (!active) return;
    const bb = document.getElementById('dsimBars'); if (bb) delete bb.dataset.ready;
    if (IVC.Valley) IVC.Valley.refresh();
    buildTheories();
    renderSim();
  }
  function init() {
    const s = document.getElementById('dsimStart');
    const r = document.getElementById('dsimReset');
    if (s) s.onclick = run;
    if (r) r.onclick = reset;
    buildTheories();
    renderSim();
  }

  IVC.Decline = { THEORIES, init, start, stop, refresh, reset };
})(window.IVC);
