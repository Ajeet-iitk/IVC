/* ═══════════════════════════════════════════════════════════════
   CITY DATA — Harappa
   Coordinates and dimensions follow published excavation plans;
   the street grid and daily life are interpretive.
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  IVC.CITIES = IVC.CITIES || {};
  IVC.CITY_ORDER = IVC.CITY_ORDER || [];

  IVC.CITIES.harappa = {
    id: 'harappa',
    name: 'Harappa',
    dev: 'हड़प्पा',
    tagline: { en: 'The type site. The city that named a civilisation.', hi: 'प्रतिनिधि स्थल। जिसने सभ्यता को नाम दिया।', hing: 'Type site. Jisne civilisation ko naam diya.' },
    coords: '30.629°N · 72.864°E',
    region: { en: 'Sahiwal district, Punjab, Pakistan', hi: 'साहीवाल ज़िला, पंजाब, पाकिस्तान', hing: 'Sahiwal, Punjab, Pakistan' },
    period: { en: 'c. 3300–1300 BCE', hi: 'लगभग 3300–1300 ई.पू.', hing: 'c. 3300–1300 BCE' },
    discovered: { en: 'Reported 1826 · excavated from 1921', hi: '1826 में सूचित · 1921 से उत्खनन', hing: '1826 report · 1921 se excavation' },
    unesco: false,
    palette: 'punjab',
    size: { w: 136, h: 98 },
    spawn: { x: 91, y: 44 },
    citadel: { x: 14, y: 14, w: 40, h: 34, label: { en: 'Citadel — Mound AB', hi: 'गढ़ी — टीला AB', hing: 'Citadel — Mound AB' } },
    town: { x: 58, y: 12, w: 68, h: 78 },
    river: { side: 'north', from: 0, to: 8, ghat: { x: 40, y: 8, w: 22, h: 3 } },
    streetsX: [
      { x: 62, w: 3, main: true }, { x: 76, w: 2 }, { x: 90, w: 3, main: true },
      { x: 104, w: 2 }, { x: 118, w: 3, main: true }
    ],
    streetsY: [
      { y: 16, h: 2 }, { y: 30, h: 3, main: true }, { y: 46, h: 2 },
      { y: 60, h: 3, main: true }, { y: 74, h: 2 }
    ],
    areas: [
      { x: 14, y: 14, w: 40, h: 34, kind: 'citadel' },
      { x: 14, y: 50, w: 14, h: 10, kind: 'workmen' },
      { x: 22, y: 64, w: 16, h: 12, kind: 'cemetery' },
      { x: 58, y: 12, w: 68, h: 78, kind: 'town' }
    ],
    monuments: [
      {
        id: 'granary', type: 'granary', x: 22, y: 20, w: 14, h: 9,
        name: { en: 'Great Granary', hi: 'महान अन्नागार', hing: 'Great Granary' },
        meta: { en: 'Citadel · 12 chambers in two rows', hi: 'गढ़ी · दो पंक्तियों में 12 कक्ष', hing: 'Citadel · 12 chambers, 2 rows' },
        body: {
          en: 'Two rows of six brick platforms, each roughly 15 × 6 m, with narrow air ducts between them. John Marshall identified the building as a granary in 1926 because it resembled storerooms he knew from Crete. No grain survived, so the function is still debated — but the name stuck.',
          hi: 'ईंटों के छह-छह मंचों की दो पंक्तियाँ, हर एक लगभग 15 × 6 मीटर, बीच में हवा की पतली नालियाँ। जॉन मार्शल ने 1926 में इसे अन्नागार कहा क्योंकि यह क्रेते के भंडारों जैसा लगा। अनाज नहीं मिला, इसलिए कार्य पर बहस है — पर नाम रह गया।',
          hing: 'Do rows mein chhe-chhe brick platforms, har ek ~15 × 6 m, beech mein air ducts. John Marshall ne 1926 mein isse granary bola kyunki Crete ke storerooms jaisa laga. Grain nahi mila, isliye function debated hai — par naam chal gaya.'
        },
        source: 'Marshall 1931 · Kenoyer 1998',
        quest: true
      },
      {
        id: 'great-hall', type: 'hall', x: 38, y: 20, w: 8, h: 7,
        name: { en: 'Great Hall', hi: 'महान सभागार', hing: 'Great Hall' },
        meta: { en: 'Citadel · pillared hall beside the granary', hi: 'गढ़ी · अन्नागार के पास स्तंभित सभागार', hing: 'Citadel · granary ke paas pillared hall' },
        body: {
          en: 'A large hall with rows of brick piers, immediately beside the granary. Its exact use is unknown: assembly, storage, or a covered communal work space are all plausible. The pairing of a hall and a granary suggests a public or administrative complex.',
          hi: 'अन्नागार के ठीक पास ईंट के खंभों की पंक्तियों वाला बड़ा हॉल। इसका उपयोग अज्ञात है: सभा, भंडार या ढका हुआ सामूहिक कार्यस्थल — सब संभव। हॉल और अन्नागार का साथ सार्वजनिक या प्रशासनिक परिसर का संकेत देता है।',
          hing: 'Granary ke bilkul paas brick piers wala bada hall. Use unknown — assembly, storage ya covered work space. Hall + granary ka pair public/admin complex lagta hai.'
        },
        source: 'Vats 1940 · Kenoyer 1998'
      },
      {
        id: 'platforms', type: 'platform', x: 24, y: 34, w: 7, h: 7,
        name: { en: 'Circular Working Platforms', hi: 'गोल कार्य-मंच', hing: 'Circular Working Platforms' },
        meta: { en: 'Citadel · brick threshing floors', hi: 'गढ़ी · ईंट के खलिहान', hing: 'Citadel · brick threshing floors' },
        body: {
          en: 'Circular brick platforms with a socket at the centre, probably used for husking grain or working dough. Their worn surfaces and position beside the granary point to food processing on a civic scale.',
          hi: 'बीच में गड्ढे वाले गोल ईंट मंच, संभवतः अनाज कूटने या आटा गूंधने के लिए। घिसी सतहें और अन्नागार के पास स्थिति सार्वजनिक स्तर पर खाद्य प्रसंस्करण का संकेत देती हैं।',
          hing: 'Centre socket wale circular brick platforms — grain husking ya dough ke liye. Worn surface aur granary ke paas location = civic-scale food processing.'
        },
        source: 'Vats 1940'
      },
      {
        id: 'citadel-well', type: 'well', x: 38, y: 32, w: 2, h: 2,
        name: { en: 'Citadel Well', hi: 'गढ़ी का कुआँ', hing: 'Citadel Well' },
        meta: { en: 'Citadel · circular brick shaft', hi: 'गढ़ी · गोल ईंटों की परत', hing: 'Citadel · circular brick shaft' },
        body: {
          en: 'Harappan wells were lined with wedge-shaped bricks that held back the soil without mortar. Rope grooves worn into the rim show decades of use, and linings were raised as street levels climbed.',
          hi: 'हड़प्पा के कुएँ बिना गारे के कीलक आकार की ईंटों से बने थे जो मिट्टी रोकती थीं। किनारे पर रस्सी के घिसे निशान दशकों का उपयोग दिखाते हैं, और सड़क ऊँची होने पर परतें बढ़ाई जाती थीं।',
          hing: 'Harappan wells wedge-shaped bricks se lined the, bina mortar. Rim pe rope grooves = decades of use; street level badhne pe lining bhi badhai jaati thi.'
        },
        source: 'Jansen 1989'
      },
      {
        id: 'workmen', type: 'workmen', x: 14, y: 52, w: 14, h: 7,
        name: { en: "Workmen's Quarters", hi: 'श्रमिक आवास', hing: "Workmen's Quarters" },
        meta: { en: 'South of citadel · two-room units', hi: 'गढ़ी के दक्षिण · दो कमरों के मकान', hing: 'Citadel ke south · 2-room units' },
        body: {
          en: 'Rows of small two-room dwellings outside the citadel, often interpreted as housing for labourers or attached craft workers. Even these modest units used the standard 1:2:4 brick, showing how deeply the module permeated Harappan building.',
          hi: 'गढ़ी के बाहर छोटे दो-कमरों के मकानों की पंक्तियाँ, जिन्हें श्रमिकों या कारीगरों का आवास माना जाता है। इन साधारण इकाइयों में भी मानक 1:2:4 ईंट है, जो दिखाता है कि यह माप कितना व्यापक था।',
          hing: 'Citadel ke bahar chhote 2-room houses, labourers/craft workers ke liye. In mein bhi standard 1:2:4 brick — module kitna deep tha, dikhata hai.'
        },
        source: 'Kenoyer & Meadow 2000'
      },
      {
        id: 'cemetery', type: 'cemetery', x: 22, y: 64, w: 16, h: 12, walkable: true,
        name: { en: 'Cemetery R-37', hi: 'कब्रिस्तान R-37', hing: 'Cemetery R-37' },
        meta: { en: 'South-west · about 50 burials', hi: 'दक्षिण-पश्चिम · लगभग 50 कब्रें', hing: 'South-west · ~50 burials' },
        body: {
          en: 'A Harappan cemetery excavated between 1937 and 1941. The dead were laid out with pots, ornaments and occasionally a copper mirror. Compared with Egypt or Mesopotamia, the grave goods are strikingly modest — a pattern repeated across Indus cemeteries.',
          hi: '1937 से 1941 के बीच उत्खनित हड़प्पा कब्रिस्तान। मृतकों के साथ बर्तन, आभूषण और कभी-कभी ताँबे का दर्पण रखा जाता था। मिस्र या मेसोपोटामिया की तुलना में कब्र-सामग्री बहुत साधारण है — यही पैटर्न सिंधु के अन्य कब्रिस्तानों में भी है।',
          hing: '1937–41 mein excavated Harappan cemetery. Dead ke saath pots, ornaments, kabhi copper mirror. Egypt/Mesopotamia ke comparison mein grave goods bahut simple — same pattern Indus ke baaki cemeteries mein.'
        },
        source: 'Vats 1940 · Possehl 1991',
        quest: true
      },
      {
        id: 'ghat', type: 'ghat', x: 40, y: 8, w: 22, h: 3, walkable: true,
        name: { en: 'River Ghat', hi: 'नदी घाट', hing: 'River Ghat' },
        meta: { en: 'Ravi · stepped landing', hi: 'रावी · सीढ़ीदार घाट', hing: 'Ravi · stepped landing' },
        body: {
          en: 'A stepped brick landing on the ancient Ravi channel. The river has since shifted about 8 km north, leaving Harappa stranded on the old floodplain. Boats here would have carried grain, timber and craft goods downstream.',
          hi: 'पुरानी रावी धारा पर सीढ़ीदार ईंट घाट। नदी अब लगभग 8 किमी उत्तर खिसक चुकी है, और हड़प्पा पुराने बाढ़-मैदान पर अकेला रह गया है। यहाँ से नावें अनाज, लकड़ी और कारीगरी का सामान ले जाती थीं।',
          hing: 'Purani Ravi channel pe stepped brick ghat. River ab ~8 km north shift ho gayi, Harappa old floodplain pe stranded. Yahan se boats grain, timber aur craft goods le jaati thi.'
        },
        source: 'ASI · Kenoyer 1998'
      }
    ],
    artifacts: [
      {
        id: 'torso', art: 'torso', x: 64, y: 28,
        name: { en: 'Red Sandstone Torso', hi: 'लाल बलुआ पत्थर का धड़', hing: 'Red Sandstone Torso' },
        meta: { en: 'Harappa · about 10 cm · date disputed', hi: 'हड़प्पा · लगभग 10 सेमी · तिथि विवादित', hing: 'Harappa · ~10 cm · date disputed' },
        body: {
          en: 'A small torso with a carefully modelled back, shoulders and navel, but no head or arms. Its date is contested: Madho Sarup Vats argued for a Harappan date, while John Marshall placed it in the Gupta period, more than two thousand years later.',
          hi: 'छोटा धड़, पीठ, कंधे और नाभि सावधानी से गढ़े गए, पर सिर और हाथ नहीं। तिथि विवादित है: माधो सरूप वत्स ने हड़प्पा काल बताया, जॉन मार्शल ने गुप्त काल — दो हज़ार साल बाद।',
          hing: 'Chhota torso, back/shoulders/navel nicely modelled, par head aur arms nahi. Date contested: Vats ne Harappan bola, Marshall ne Gupta period — 2000+ years later.'
        },
        source: 'Vats 1940 · Marshall 1931',
        quest: true
      },
      {
        id: 'dancer', art: 'dancing-girl', x: 91, y: 40,
        name: { en: 'Grey Stone Dancer', hi: 'धूसर पत्थर नर्तक', hing: 'Grey Stone Dancer' },
        meta: { en: 'Harappa · grey stone · fragmentary', hi: 'हड़प्पा · धूसर पत्थर · अधूरी', hing: 'Harappa · grey stone · fragmentary' },
        body: {
          en: 'A fragmentary grey stone figure caught mid-step, one leg advanced and the torso twisted. The head and arms are lost. It is one of the few Harappan sculptures that conveys movement rather than stillness.',
          hi: 'धूसर पत्थर की अधूरी मूर्ति, एक पैर आगे और धड़ मुड़ा हुआ — चलने के बीच की मुद्रा। सिर और हाथ खो गए हैं। यह उन गिनी-चुनी हड़प्पा मूर्तियों में है जो गति दिखाती हैं।',
          hing: 'Grey stone figure mid-step, ek leg aage, torso twisted. Head aur arms lost. Ye un few Harappan sculptures mein hai jo movement dikhati hain.'
        },
        source: 'Vats 1940'
      },
      {
        id: 'unicorn', art: 'unicorn-seal', x: 78, y: 50, egg: true,
        name: { en: 'Unicorn Seal', hi: 'एकशृंग मुहर', hing: 'Unicorn Seal' },
        meta: { en: 'Steatite · about 2.5 cm square', hi: 'स्टीटाइट · लगभग 2.5 सेमी वर्ग', hing: 'Steatite · ~2.5 cm square' },
        body: {
          en: 'The single-horned animal is the most common motif on Indus seals, appearing on roughly 60–65% of them. It is probably a stylised bovid shown in strict profile, with the second horn hidden behind the first — not a mythical unicorn.',
          hi: 'एक सींग वाला पशु सिंधु मुहरों का सबसे आम चित्र है, लगभग 60–65% पर। यह संभवतः कठोर पार्श्व-दृश्य में दिखाया गया शैलीबद्ध बोविड है, दूसरा सींग पहले के पीछे छिपा — कोई पौराणिक यूनिकॉर्न नहीं।',
          hing: 'One-horned animal Indus seals ka most common motif hai, ~60–65% pe. Shayad stylised bovid strict profile mein, dusra horn pehle ke peeche hidden — mythical unicorn nahi.'
        },
        source: 'Kenoyer 1998 · Possehl 2002',
        eggNote: { en: 'The "unicorn" is a profile illusion.', hi: '"यूनिकॉर्न" पार्श्व-दृश्य का भ्रम है।', hing: '"Unicorn" profile illusion hai.' }
      },
      {
        id: 'bull-seal', art: 'bull-seal', x: 105, y: 36,
        name: { en: 'Zebu Bull Seal', hi: 'ज़ेबू सांड मुहर', hing: 'Zebu Bull Seal' },
        meta: { en: 'Steatite · humped cattle', hi: 'स्टीटाइट · कूबड़ वाला पशु', hing: 'Steatite · humped cattle' },
        body: {
          en: 'The humped zebu bull, with its dewlap and curved horns, is another standard seal motif. The animal is the South Asian humped cattle still raised today, and its repeated image links Harappan iconography to the living landscape.',
          hi: 'कूबड़ वाला ज़ेबू सांड, गले की लटकन और मुड़े सींगों के साथ, मुहरों का एक और मानक चित्र है। यह आज भी पाले जाने वाले दक्षिण एशियाई कूबड़ वाले पशु है, और इसका बार-बार चित्रण हड़प्पा प्रतीकों को जीवित परिदृश्य से जोड़ता है।',
          hing: 'Humped zebu bull, dewlap aur curved horns ke saath, standard seal motif. Ye wahi South Asian humped cattle hai jo aaj bhi paalte hain — iconography living landscape se judi hai.'
        },
        source: 'Kenoyer 1998'
      },
      {
        id: 'dice', art: 'dice', x: 119, y: 48,
        name: { en: 'Cubical Dice', hi: 'घनाकार पासे', hing: 'Cubical Dice' },
        meta: { en: 'Terracotta / ivory · opposite faces total seven', hi: 'टेराकोटा / हाथीदाँत · विपरीत फलकों का योग सात', hing: 'Terracotta / ivory · opposite faces = 7' },
        body: {
          en: 'Harappan dice are cubic, with opposite faces adding to seven — the same principle as modern dice. They turn up in ordinary houses as well as larger buildings, suggesting that board games and gambling were part of everyday life.',
          hi: 'हड़प्पा के पासे घनाकार हैं, विपरीत फलकों का योग सात — आधुनिक पासों जैसा सिद्धांत। ये साधारण घरों और बड़ी इमारतों दोनों में मिलते हैं, यानी खेल और जुआ रोज़मर्रा का हिस्सा थे।',
          hing: 'Harappan dice cubic hain, opposite faces ka sum 7 — modern dice jaisa. Ordinary houses aur bade buildings dono mein milte hain, matlab games aur gambling daily life ka part the.'
        },
        source: 'Marshall 1931'
      },
      {
        id: 'weights', art: 'weights', x: 63, y: 64,
        name: { en: 'Chert Weights', hi: 'चर्ट बाट', hing: 'Chert Weights' },
        meta: { en: '1, 2, 4, 8, 16, 32, 64 …', hi: '1, 2, 4, 8, 16, 32, 64 …', hing: '1, 2, 4, 8, 16, 32, 64 …' },
        body: {
          en: 'Indus weights follow a binary series — 1, 2, 4, 8, 16, 32, 64 — before switching to decimal multiples. The base unit is about 13.6 g, and the same system was used from Gujarat to Afghanistan, one of the strongest signs of a shared commercial culture.',
          hi: 'सिंधु बाट द्विआधारी श्रेणी में हैं — 1, 2, 4, 8, 16, 32, 64 — फिर दशमलव गुणक। आधार इकाई लगभग 13.6 ग्राम है, और यही प्रणाली गुजरात से अफ़ग़ानिस्तान तक थी — साझा व्यापारिक संस्कृति का मज़बूत प्रमाण।',
          hing: 'Indus weights binary series follow karte hain — 1,2,4,8,16,32,64 — phir decimal multiples. Base unit ~13.6 g, aur same system Gujarat se Afghanistan tak — shared commercial culture ka strong proof.'
        },
        source: 'Hemmy 1931 · Kenoyer 1998'
      },
      {
        id: 'beads', art: 'beads', x: 92, y: 78,
        name: { en: 'Carnelian Beads', hi: 'कार्नेलियन मनके', hing: 'Carnelian Beads' },
        meta: { en: 'Gujarat carnelian · drilled and polished', hi: 'गुजरात का कार्नेलियन · छिद्रित और पॉलिश', hing: 'Gujarat carnelian · drilled + polished' },
        body: {
          en: 'Long carnelian beads were shaped, drilled with stone bits and polished with emery. They travelled from Gujarat to Mesopotamia, where cuneiform texts mention carnelian arriving from a land called Meluhha — probably the Indus region.',
          hi: 'लंबे कार्नेलियन मनके तराशे, पत्थर की नोक से छिद्रित और एमरी से पॉलिश किए जाते थे। ये गुजरात से मेसोपोटामिया जाते थे, जहाँ कीलाकार लिपि में "मेलुहा" से कार्नेलियन आने का उल्लेख है — संभवतः सिंधु क्षेत्र।',
          hing: 'Long carnelian beads shape, stone bits se drill aur emery se polish hote the. Gujarat se Mesopotamia jaate the, jahan cuneiform texts "Meluhha" se carnelian aane ka mention karte hain — probably Indus region.'
        },
        source: 'Kenoyer 1998 · Possehl 2002'
      },
      {
        id: 'brick', art: 'brick', x: 121, y: 82, egg: true,
        name: { en: 'Standard Brick', hi: 'मानक ईंट', hing: 'Standard Brick' },
        meta: { en: '1 : 2 : 4 · about 7 × 14 × 28 cm', hi: '1 : 2 : 4 · लगभग 7 × 14 × 28 सेमी', hing: '1 : 2 : 4 · ~7 × 14 × 28 cm' },
        body: {
          en: 'Harappan bricks were made in a fixed ratio of thickness : width : length = 1 : 2 : 4. The standard brick is about 7 × 14 × 28 cm, and the same proportions appear across a million square kilometres — from Sindh to Haryana to Gujarat.',
          hi: 'हड़प्पा की ईंटें मोटाई : चौड़ाई : लंबाई = 1 : 2 : 4 के निश्चित अनुपात में बनीं। मानक ईंट लगभग 7 × 14 × 28 सेमी है, और यही अनुपात दस लाख वर्ग किलोमीटर में मिलता है — सिंध से हरियाणा और गुजरात तक।',
          hing: 'Harappan bricks fixed ratio mein — thickness:width:length = 1:2:4. Standard ~7×14×28 cm, aur same proportions 10 lakh sq km mein — Sindh se Haryana/Gujarat tak.'
        },
        source: 'Kenoyer 1998',
        eggNote: { en: 'A single brick module across a million km².', hi: 'दस लाख वर्ग किमी में एक ही ईंट माप।', hing: '10 lakh km² mein ek hi brick module.' }
      },
      {
        id: 'railway', art: 'brick', x: 125, y: 14, egg: true,
        name: { en: 'The Railway Ballast', hi: 'रेलवे की गिट्टी', hing: 'The Railway Ballast' },
        meta: { en: 'North edge · 1850s', hi: 'उत्तरी किनारा · 1850 का दशक', hing: 'North edge · 1850s' },
        body: {
          en: 'In the 1850s engineers used Harappa\'s baked bricks as track ballast for the Lahore–Multan railway. Alexander Cunningham later estimated that the ruins supplied enough brick for about 100 miles of line — one of the greatest archaeological losses in South Asia.',
          hi: '1850 के दशक में इंजीनियरों ने हड़प्पा की पकी ईंटों को लाहौर–मुल्तान रेलवे की गिट्टी बनाया। अलेक्जेंडर कनिंघम ने अनुमान लगाया कि खंडहरों से लगभग 100 मील पटरी की ईंट मिली — दक्षिण एशिया की सबसे बड़ी पुरातात्विक हानियों में एक।',
          hing: '1850s mein engineers ne Harappa ki baked bricks Lahore–Multan railway ke ballast ke liye use ki. Cunningham ne estimate kiya ~100 miles track — South Asia ki biggest archaeological losses mein se ek.'
        },
        source: 'Cunningham 1875 · Wikipedia/ASI',
        eggNote: { en: 'The railway ate the city.', hi: 'रेलवे ने शहर खा लिया।', hing: 'Railway ne city kha li.' }
      },
      {
        id: 'granary-ducts', art: 'granary', x: 26, y: 31, egg: true,
        name: { en: 'Air Ducts of the Granary', hi: 'अन्नागार की हवा-नालियाँ', hing: 'Air Ducts of the Granary' },
        meta: { en: 'Citadel · between the storage bays', hi: 'गढ़ी · भंडार कक्षों के बीच', hing: 'Citadel · storage bays ke beech' },
        body: {
          en: 'Narrow passages run between the twelve platforms, letting air circulate under the wooden floor. Whether the building held grain or something else, the design shows a serious interest in keeping stored goods dry in a monsoon climate.',
          hi: 'बारह मंचों के बीच संकरी नालियाँ हैं जो लकड़ी के फर्श के नीचे हवा चलाती हैं। अन्नागार में अनाज रखा हो या कुछ और, डिज़ाइन मानसूनी जलवायु में भंडार सूखा रखने की गंभीर कोशिश दिखाता है।',
          hing: '12 platforms ke beech narrow passages, wooden floor ke neeche air circulate karte hain. Grain ho ya kuch aur, design monsoon climate mein storage dry rakhne ki serious koshish dikhata hai.'
        },
        source: 'Marshall 1931',
        eggNote: { en: 'Ventilation before refrigeration.', hi: 'फ्रिज से पहले वेंटिलेशन।', hing: 'Fridge se pehle ventilation.' }
      },
      {
        id: 'cemetery-grave', art: 'grave', x: 30, y: 70, egg: true,
        name: { en: 'A Grave at R-37', hi: 'R-37 की एक कब्र', hing: 'R-37 ki ek grave' },
        meta: { en: 'Cemetery · about 50 burials', hi: 'कब्रिस्तान · लगभग 50 कब्रें', hing: 'Cemetery · ~50 burials' },
        body: {
          en: 'The grave goods here are ordinary: a few pots, a shell bangle, perhaps a copper mirror. There are no pyramids, no massed treasure, no royal tombs. Indus cities show hierarchy in planning and craft, but not in death.',
          hi: 'यहाँ कब्र-सामग्री साधारण है: कुछ बर्तन, शंख की चूड़ी, शायद ताँबे का दर्पण। न पिरामिड, न ढेर सारा खज़ाना, न राजकीय कब्रें। सिंधु शहर योजना और कारीगरी में अंतर दिखाते हैं, मृत्यु में नहीं।',
          hing: 'Grave goods simple hain: kuch pots, shell bangle, shayad copper mirror. Na pyramids, na treasure, na royal tombs. Indus cities planning/craft mein hierarchy dikhate hain, death mein nahi.'
        },
        source: 'Vats 1940 · Possehl 1991',
        eggNote: { en: 'No royal tombs — a very Harappan silence.', hi: 'कोई राजकीय कब्र नहीं — बहुत हड़प्पाई खामोशी।', hing: 'No royal tombs — very Harappan silence.' }
      },
      {
        id: 'faience', art: 'faience', x: 112, y: 70, egg: true,
        name: { en: 'Harappan Faience', hi: 'हड़प्पाई फ़ाइंस', hing: 'Harappan Faience' },
        meta: { en: 'Harappa · quartz paste · c. 2600 BCE onward', hi: 'हड़प्पा · क्वार्ट्ज़ पेस्ट · लगभग 2600 ई.पू. से', hing: 'Harappa · quartz paste · c. 2600 BCE+' },
        body: {
          en: 'Faience is a glazed quartz paste, not clay. Harappan craftspeople ground quartz, shaped it, and fired it to produce blue-green beads, bangles and small vessels. It was an artificial material — made, not quarried — and it appears at Harappa before similar industries in many other parts of the ancient world.',
          hi: 'फ़ाइंस चमकीला क्वार्ट्ज़ पेस्ट है, मिट्टी नहीं। हड़प्पाई कारीगर क्वार्ट्ज़ पीसकर, आकार देकर, पकाकर नीले-हरे मनके, चूड़ियाँ और छोटे बर्तन बनाते थे। यह कृत्रिम सामग्री थी — बनाई जाती थी, खनन से नहीं आती थी — और हड़प्पा में यह प्राचीन दुनिया के कई हिस्सों से पहले मिलती है।',
          hing: 'Faience glazed quartz paste hai, clay nahi. Harappan craftspeople quartz grind, shape aur fire karke blue-green beads, bangles aur chhote vessels banate the. Artificial material — banaya jaata tha, quarry nahi — aur Harappa mein ancient world ke kai parts se pehle milta hai.'
        },
        source: 'McCarthy & Vandiver 1990 · Kenoyer 1998',
        eggNote: { en: 'The Bronze Age had synthetic materials too.', hi: 'कांस्य युग में भी कृत्रिम सामग्री थी।', hing: 'Bronze Age mein bhi synthetic materials the.' }
      },
      {
        id: 'granary-debate', art: 'granary', x: 50, y: 22, egg: true,
        name: { en: 'Was It Really a Granary?', hi: 'क्या यह सच में अन्नागार था?', hing: 'Kya yeh really granary tha?' },
        meta: { en: 'Citadel · the name is a hypothesis', hi: 'गढ़ी · नाम एक परिकल्पना है', hing: 'Citadel · naam ek hypothesis hai' },
        body: {
          en: 'No grain was found in the “Great Granary.” John Marshall named it by analogy with storerooms he knew from Crete, and the label hardened into fact. Later scholars have suggested a hall, a warehouse for craft goods, or a public building. The lesson is archaeological: a familiar name can hide an unknown function.',
          hi: '“महान अन्नागार” में अनाज नहीं मिला। जॉन मार्शल ने क्रेते के भंडारों के आधार पर यह नाम दिया, और लेबल तथ्य बन गया। बाद के विद्वानों ने सभागार, कारीगरी के भंडार या सार्वजनिक भवन सुझाया। सबक पुरातात्विक है: जाना-पहचाना नाम अनजाने कार्य को छिपा सकता है।',
          hing: '“Great Granary” mein grain nahi mila. Marshall ne Crete ke storerooms se analogy karke naam diya, aur label fact ban gaya. Later scholars ne hall, craft warehouse ya public building suggest kiya. Lesson archaeological hai: familiar naam unknown function chhupa sakta hai.'
        },
        source: 'Marshall 1931 · Possehl 2002',
        eggNote: { en: 'A label is not an excavation result.', hi: 'लेबल उत्खनन का परिणाम नहीं है।', hing: 'Label excavation result nahi hai.' }
      }
    ],
    npcs: [
      { role: 'potter', x: 64, y: 20, line: { en: 'Wheel-thrown pots, painted while the clay is still damp. Everyone needs a jar.', hi: 'चाक पर बने बर्तन, मिट्टी गीली रहते ही चित्रित। हर किसी को मटका चाहिए।', hing: 'Wheel pe pots, clay damp rehte hi paint. Sabko jar chahiye.' } },
      { role: 'water', x: 78, y: 26, female: true, line: { en: 'The well is three lanes over. The drain takes the dirty water away — that is the deal.', hi: 'कुआँ तीन गलियाँ दूर है। गंदा पानी नाली ले जाती है — यही सौदा है।', hing: 'Well teen lanes door hai. Dirty paani drain le jaata hai — yahi deal hai.' } },
      { role: 'scribe', x: 93, y: 52, line: { en: 'Five signs on this seal. We know the shapes; we no longer know the words.', hi: 'इस मुहर पर पाँच चिह्न। आकार हमें पता हैं; शब्द अब नहीं।', hing: 'Is seal pe 5 signs. Shapes pata hain; words ab nahi.' } },
      { role: 'trader', x: 107, y: 62, line: { en: 'Carnelian from Gujarat, lapis from the north, cotton from here. The river does the rest.', hi: 'गुजरात से कार्नेलियन, उत्तर से लापीस, यहाँ से कपास। बाकी नदी कर देती है।', hing: 'Gujarat se carnelian, north se lapis, yahan se cotton. Baaki river kar deti hai.' } },
      { role: 'farmer', x: 122, y: 72, line: { en: 'Wheat and barley in winter, cotton in summer. The canal does not care about our plans.', hi: 'सर्दी में गेहूँ-जौ, गर्मी में कपास। नहर हमारी योजनाओं की परवाह नहीं करती।', hing: 'Winter mein wheat-barley, summer mein cotton. Canal ko hamare plans ki parwah nahi.' } },
      { role: 'child', x: 65, y: 86, scale: 0.78, line: { en: 'I found a bead in the drain! It is blue. Can I keep it?', hi: 'मुझे नाली में एक मनका मिला! नीला है। रख सकता हूँ?', hing: 'Mujhe drain mein bead mila! Blue hai. Rakh sakta hoon?' } }
    ],
    animals: [
      { kind: 'bull', x: 80, y: 44 }, { kind: 'buffalo', x: 110, y: 22 },
      { kind: 'goat', x: 66, y: 76 }, { kind: 'dog', x: 96, y: 66 },
      { kind: 'peacock', x: 126, y: 88 }, { kind: 'cat', x: 84, y: 88 }
    ],
    quests: ['granary', 'torso', 'cemetery'],
    questTitle: { en: 'Find the granary, the torso and the cemetery', hi: 'अन्नागार, धड़ और कब्रिस्तान खोजें', hing: 'Granary, torso aur cemetery dhoondo' },
    intro: {
      en: 'Harappa gave the whole civilisation its name. Walk the citadel mound with its twelve granary chambers, then cross into the lower town where potters, bead-makers and scribes lived along a grid of brick-paved lanes. The Ravi once ran beside the city; today it is eight kilometres north.',
      hi: 'हड़प्पा ने पूरी सभ्यता को नाम दिया। बारह अन्नागार कक्षों वाली गढ़ी पर चलिए, फिर निचले शहर में जाइए जहाँ कुम्हार, मनका-कारीगर और लेखक ईंट की गलियों के ग्रिड में रहते थे। रावी कभी शहर के पास बहती थी; आज आठ किलोमीटर उत्तर है।',
      hing: 'Harappa ne poori civilisation ko naam diya. 12 granary chambers wali citadel pe chalo, phir lower town mein jao jahan potters, bead-makers aur scribes brick lanes ke grid mein rehte the. Ravi pehle city ke paas bahti thi; aaj 8 km north hai.'
    },
    highlights: [
      { en: '12 granary chambers', hi: '12 अन्नागार कक्ष', hing: '12 granary chambers' },
      { en: 'Cemetery R-37', hi: 'कब्रिस्तान R-37', hing: 'Cemetery R-37' },
      { en: 'Standard 1:2:4 brick', hi: 'मानक 1:2:4 ईंट', hing: 'Standard 1:2:4 brick' }
    ],
    eggs: 7
  };
  IVC.CITY_ORDER.push('harappa');
})(window.IVC);

