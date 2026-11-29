/* ═══════════════════════════════════════════════════════════════
   CITY DATA — Mohenjo-daro
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  IVC.CITIES = IVC.CITIES || {};

  IVC.CITIES.mohenjodaro = {
    id: 'mohenjodaro',
    name: 'Mohenjo-daro',
    dev: 'मोहनजोदड़ो',
    tagline: { en: 'The mound of the dead. The city of the living.', hi: 'मुर्दों का टीला। जीवितों का शहर।', hing: 'Mound of the dead. City of the living.' },
    coords: '27.329°N · 68.139°E',
    region: { en: 'Larkana district, Sindh, Pakistan', hi: 'लरकाना ज़िला, सिंध, पाकिस्तान', hing: 'Larkana, Sindh, Pakistan' },
    period: { en: 'c. 2500–1700 BCE', hi: 'लगभग 2500–1700 ई.पू.', hing: 'c. 2500–1700 BCE' },
    discovered: { en: 'Rediscovered 1922 · UNESCO 1980', hi: '1922 में पुनर्खोज · यूनेस्को 1980', hing: '1922 rediscovered · UNESCO 1980' },
    unesco: true,
    palette: 'sindh',
    size: { w: 144, h: 104 },
    spawn: { x: 87, y: 44 },
    citadel: { x: 18, y: 12, w: 42, h: 34, label: { en: 'Citadel — west mound', hi: 'गढ़ी — पश्चिमी टीला', hing: 'Citadel — west mound' } },
    town: { x: 66, y: 10, w: 70, h: 84 },
    river: { side: 'west', from: 0, to: 9, ghat: { x: 9, y: 40, w: 3, h: 18 } },
    streetsX: [
      { x: 70, w: 3, main: true }, { x: 86, w: 2 }, { x: 102, w: 3, main: true },
      { x: 118, w: 2 }, { x: 132, w: 2 }
    ],
    streetsY: [
      { y: 14, h: 2, main: true }, { y: 30, h: 3, main: true }, { y: 46, h: 2 },
      { y: 62, h: 3, main: true }, { y: 78, h: 2 }, { y: 92, h: 2 }
    ],
    areas: [
      { x: 18, y: 12, w: 42, h: 34, kind: 'citadel' },
      { x: 66, y: 10, w: 70, h: 84, kind: 'town' }
    ],
    monuments: [
      {
        id: 'bath', type: 'bath', x: 28, y: 18, w: 13, h: 10,
        name: { en: 'The Great Bath', hi: 'महास्नानागार', hing: 'The Great Bath' },
        meta: { en: 'Citadel · 12 × 7 m · 2.4 m deep', hi: 'गढ़ी · 12 × 7 मी · 2.4 मी गहरा', hing: 'Citadel · 12 × 7 m · 2.4 m deep' },
        body: {
          en: 'A sunken brick tank with steps at the north and south ends, waterproofed with a layer of bitumen. A well beside it supplied water and a drain carried it away. Its function is debated; ritual purification is the most common interpretation, but it may simply have been a public bath.',
          hi: 'उत्तर और दक्षिण में सीढ़ियों वाला धँसा ईंट का हौज़, जिसकी तलहटी डामर (बिटुमेन) से जलरोधक थी। पास का कुआँ पानी देता और नाली उसे बहा देती थी। उद्देश्य पर बहस है; अनुष्ठानिक शुद्धि सबसे आम व्याख्या है, पर यह सार्वजनिक स्नान भी हो सकता है।',
          hing: 'Sunken brick tank, north-south steps, bitumen se waterproof. Paas ka well paani deta, drain le jaata. Function debated — ritual purification common guess, par public bath bhi ho sakta hai.'
        },
        source: 'Marshall 1931 · Jansen 1989',
        quest: true
      },
      {
        id: 'granary', type: 'granary', x: 18, y: 16, w: 9, h: 9,
        name: { en: 'The "Great Granary"', hi: '"महान अन्नागार"', hing: 'The "Great Granary"' },
        meta: { en: 'Citadel · 45.7 × 15.2 m', hi: 'गढ़ी · 45.7 × 15.2 मी', hing: 'Citadel · 45.7 × 15.2 m' },
        body: {
          en: 'A massive brick platform with bays and air ducts, identified by Mortimer Wheeler in 1950 as a granary. Jonathan Mark Kenoyer points out that no grain was found in the surviving deposits, so "Great Hall" may be the safer name. Either way, it is the largest building on the citadel.',
          hi: 'कक्षों और हवा-नालियों वाला विशाल ईंट मंच, जिसे मॉर्टिमर व्हीलर ने 1950 में अन्नागार कहा। जोनाथन मार्क केनॉयर कहते हैं कि बची परतों में अनाज नहीं मिला, इसलिए "महान सभागार" सुरक्षित नाम होगा। फिर भी यह गढ़ी की सबसे बड़ी इमारत है।',
          hing: 'Massive brick platform, bays aur air ducts ke saath, Wheeler ne 1950 mein granary bola. Kenoyer kehte hain grain nahi mila, isliye "Great Hall" safer name hai. Phir bhi citadel ki sabse badi building.'
        },
        source: 'Wheeler 1950 · Kenoyer 1998'
      },
      {
        id: 'college', type: 'hall', x: 46, y: 20, w: 8, h: 8,
        name: { en: 'The "College"', hi: '"कॉलेज"', hing: 'The "College"' },
        meta: { en: 'Citadel · courtyard building', hi: 'गढ़ी · आँगन वाली इमारत', hing: 'Citadel · courtyard building' },
        body: {
          en: 'A large courtyard building with small rooms around it, once called the "College" because it looked like a residence for priests. There is no evidence for that label; it is better understood as an administrative or high-status residential complex.',
          hi: 'छोटे कमरों से घिरा बड़ा आँगन-भवन, जिसे "कॉलेज" कहा गया क्योंकि यह पुरोहितों के निवास जैसा लगा। इस नाम का कोई प्रमाण नहीं; इसे प्रशासनिक या उच्च-दर्जे का आवासीय परिसर मानना बेहतर है।',
          hing: 'Bada courtyard building, chhote rooms ke saath, "College" bola gaya kyunki priests ka residence jaisa laga. Proof nahi hai; admin ya high-status residential complex maanna better hai.'
        },
        source: 'Marshall 1931'
      },
      {
        id: 'pillared', type: 'hall', x: 46, y: 34, w: 9, h: 6,
        name: { en: 'Pillared Hall', hi: 'स्तंभित सभागार', hing: 'Pillared Hall' },
        meta: { en: 'Citadel · rows of brick piers', hi: 'गढ़ी · ईंट के खंभों की पंक्तियाँ', hing: 'Citadel · rows of brick piers' },
        body: {
          en: 'A hall with four rows of brick piers, interpreted as an assembly or audience space. It is one of the few buildings in the city that seems designed to hold a crowd, which makes it important for arguments about public life and administration.',
          hi: 'ईंट के खंभों की चार पंक्तियों वाला हॉल, जिसे सभा या दरबार माना जाता है। यह शहर की उन गिनी-चुनी इमारतों में है जो भीड़ के लिए बनी लगती हैं — इसलिए सार्वजनिक जीवन और प्रशासन की बहस में अहम।',
          hing: 'Chaar rows brick piers wala hall, assembly/audience space maana jata hai. City ki few buildings mein hai jo crowd ke liye designed lagti hai — public life/admin debate mein important.'
        },
        source: 'Marshall 1931'
      },
      {
        id: 'assembly', type: 'hall', x: 30, y: 34, w: 9, h: 6,
        name: { en: 'Assembly Hall', hi: 'सभा भवन', hing: 'Assembly Hall' },
        meta: { en: 'Citadel · open hall', hi: 'गढ़ी · खुला हॉल', hing: 'Citadel · open hall' },
        body: {
          en: 'A second large hall on the citadel, close to the Great Bath. Its plan suggests a covered public space rather than a dwelling. Together with the Pillared Hall, it hints at collective decision-making — though the Indus have left us no written account of it.',
          hi: 'गढ़ी पर दूसरा बड़ा हॉल, महास्नानागार के पास। इसकी योजना आवास से अधिक ढके सार्वजनिक स्थान का संकेत देती है। स्तंभित सभागार के साथ यह सामूहिक निर्णय की ओर इशारा करता है — पर सिंधुवासियों ने इसका लिखित विवरण नहीं छोड़ा।',
          hing: 'Citadel pe dusra bada hall, Great Bath ke paas. Plan covered public space lagta hai, dwelling nahi. Pillared Hall ke saath collective decision-making ka hint — par written account nahi mila.'
        },
        source: 'Marshall 1931'
      },
      {
        id: 'citadel-well', type: 'well', x: 44, y: 30, w: 2, h: 2,
        name: { en: 'Citadel Well', hi: 'गढ़ी का कुआँ', hing: 'Citadel Well' },
        meta: { en: 'Citadel · brick-lined shaft', hi: 'गढ़ी · ईंटों से घिरा कुआँ', hing: 'Citadel · brick-lined shaft' },
        body: {
          en: 'A deep brick-lined well on the citadel. The curved brick lining was designed to resist soil pressure, and the rim was periodically raised as debris raised the street level. Some excavated wells still stand metres above the surrounding ruins.',
          hi: 'गढ़ी पर गहरा ईंटों से घिरा कुआँ। मुड़ी ईंटों की परत मिट्टी का दबाव झेलने के लिए बनी थी, और मलबे से सड़क ऊँची होने पर किनारा बढ़ाया जाता था। कुछ कुएँ खंडहरों से मीटरों ऊपर खड़े मिले।',
          hing: 'Citadel pe deep brick-lined well. Curved lining soil pressure ke liye, aur street level badhne pe rim badhaya jata tha. Kuch wells ruins se metres upar khade mile.'
        },
        source: 'Jansen 1989'
      },
      {
        id: 'bath-well', type: 'well', x: 42, y: 18, w: 2, h: 2,
        name: { en: 'Great Bath Well', hi: 'महास्नानागार का कुआँ', hing: 'Great Bath Well' },
        meta: { en: 'North-east of the tank', hi: 'हौज़ के उत्तर-पूर्व', hing: 'Tank ke north-east' },
        body: {
          en: 'A circular well immediately beside the Great Bath, feeding the tank. Its lining was repaired repeatedly, showing that the bath remained in use for generations. Water was lifted by rope and pot — no pumps, no pipes under pressure.',
          hi: 'महास्नानागार के ठीक पास गोल कुआँ, जो हौज़ को पानी देता था। इसकी परत बार-बार मरम्मत हुई, यानी स्नानागार पीढ़ियों तक चला। पानी रस्सी और घड़े से निकाला जाता था — न पंप, न दबाव वाली पाइप।',
          hing: 'Great Bath ke bilkul paas circular well, tank ko paani deta. Lining baar-baar repaired, matlab bath generations tak chala. Paani rope aur pot se — na pump, na pressure pipes.'
        },
        source: 'Jansen 1989'
      },
      {
        id: 'public-well', type: 'well', x: 87, y: 48, w: 2, h: 2,
        name: { en: 'Public Street Well', hi: 'सड़क का सार्वजनिक कुआँ', hing: 'Public Street Well' },
        meta: { en: 'Lower town · opens onto the main street', hi: 'निचला शहर · मुख्य सड़क पर', hing: 'Lower town · main street pe' },
        body: {
          en: 'One well opened directly onto the main street, making it genuinely public. Most households had their own well or shared one with neighbours — an extraordinary density of water access for a Bronze Age city.',
          hi: 'एक कुआँ सीधे मुख्य सड़क पर खुलता था, इसलिए सचमुच सार्वजनिक। अधिकांश घरों का अपना कुआँ था या पड़ोसियों के साथ साझा। कांस्य युग के शहर के लिए यह पानी तक पहुँच की असाधारण घनत्व है।',
          hing: 'Ek well seedha main street pe khulta tha, isliye public. Most households ka apna well ya shared. Bronze Age city ke liye water access ki extraordinary density.'
        },
        source: 'Jansen 1989 · Wright 2010'
      },
      {
        id: 'drain', type: 'drain', x: 104, y: 64, w: 3, h: 2, walkable: true,
        name: { en: 'Covered Street Drain', hi: 'ढकी सड़क-नाली', hing: 'Covered Street Drain' },
        meta: { en: 'Lower town · brick channel under stone slabs', hi: 'निचला शहर · पत्थर की पटिया के नीचे ईंट नाली', hing: 'Lower town · brick channel under slabs' },
        body: {
          en: 'Waste water ran from bathrooms into covered brick drains under the streets, with inspection holes for cleaning. The gradient was carefully calculated so that water kept moving. It is one of the earliest urban sanitation networks anywhere in the world.',
          hi: 'स्नानघरों का गंदा पानी सड़कों के नीचे ढकी ईंट नालियों में जाता था, सफाई के लिए निरीक्षण छेद के साथ। ढाल इतनी सावधानी से बनी कि पानी बहता रहे। यह दुनिया के सबसे पुराने शहरी स्वच्छता तंत्रों में एक है।',
          hing: 'Bathrooms ka waste paani streets ke neeche covered brick drains mein, cleaning ke liye inspection holes. Gradient carefully calculated. Duniya ke earliest urban sanitation networks mein se ek.'
        },
        source: 'Jansen 1989 · Wright 2010'
      },
      {
        id: 'lower-town', type: 'houses', x: 108, y: 18, w: 10, h: 10, walkable: true,
        name: { en: 'Lower Town', hi: 'निचला शहर', hing: 'Lower Town' },
        meta: { en: 'Grid streets · courtyards · 700+ wells', hi: 'ग्रिड गलियाँ · आँगन · 700+ कुएँ', hing: 'Grid streets · courtyards · 700+ wells' },
        body: {
          en: 'The lower town is laid out on a rough grid of wide north–south streets and narrower lanes. Most houses opened onto side lanes, with an inner courtyard, a bathroom and sometimes a private well. The regularity is striking, but the city grew and rebuilt over centuries.',
          hi: 'निचला शहर चौड़ी उत्तर-दक्षिण सड़कों और पतली गलियों के ग्रिड में बसा है। अधिकांश घर पीछे की गली में खुलते थे, भीतर आँगन, स्नानघर और कभी निजी कुआँ। नियमितता अद्भुत है, पर शहर सदियों में बढ़ा और फिर बना।',
          hing: 'Lower town rough grid mein — wide N-S streets aur narrow lanes. Most ghar side lane pe khulte, andar courtyard, bathroom aur kabhi private well. Regularity amazing hai, par city centuries mein grow/rebuild hui.'
        },
        source: 'Wright 2010'
      }
    ],
    artifacts: [
      {
        id: 'dancing-girl', art: 'dancing-girl', x: 103, y: 42, egg: true,
        name: { en: 'The Dancing Girl', hi: 'नृत्य करती लड़की', hing: 'The Dancing Girl' },
        meta: { en: 'Bronze · 10.5 cm · found 1926', hi: 'कांस्य · 10.5 सेमी · 1926 में मिली', hing: 'Bronze · 10.5 cm · found 1926' },
        body: {
          en: 'A lost-wax bronze of a young woman, right hand on her hip and left arm stacked with bangles. Found in the HR area in 1926, it is now in the National Museum, New Delhi. Mortimer Wheeler called it his favourite statuette; whether she danced, we cannot know.',
          hi: 'लुप्त-मोम (लॉस्ट-वैक्स) विधि से बनी कांस्य युवती, दाहिना हाथ कमर पर और बाएँ हाथ में ढेरों चूड़ियाँ। 1926 में HR क्षेत्र में मिली, अब राष्ट्रीय संग्रहालय, नई दिल्ली में। व्हीलर इसे अपनी पसंदीदा मूर्ति कहते थे; वह नाचती थी या नहीं, हम नहीं जानते।',
          hing: 'Lost-wax bronze of a young woman, right hand hip pe, left arm bangles se full. 1926 mein HR area se mili, ab National Museum Delhi mein. Wheeler ki favourite; dancer thi ya nahi, pata nahi.'
        },
        source: 'Marshall 1931 · National Museum',
        eggNote: { en: 'A 4,000-year-old pose that still reads as attitude.', hi: '4,000 साल पुरानी मुद्रा, आज भी attitude।', hing: '4,000 saal purani pose, aaj bhi attitude.' },
        quest: true
      },
      {
        id: 'priest-king', art: 'priest-king', x: 43, y: 30, egg: true,
        name: { en: 'The "Priest-King"', hi: '"पुजारी-राजा"', hing: 'The "Priest-King"' },
        meta: { en: 'Steatite · 17.5 cm · found 1927', hi: 'स्टीटाइट · 17.5 सेमी · 1927 में मिला', hing: 'Steatite · 17.5 cm · found 1927' },
        body: {
          en: 'A seated man with a fillet around his head, a neat beard and a cloak marked with trefoil patterns. There is no evidence that priests or kings ruled Mohenjo-daro; the nickname is a colonial guess that stuck. The figure is now in the National Museum of Pakistan, Karachi.',
          hi: 'सिर पर पट्टी, साफ दाढ़ी और तिपत्ती (ट्रेफॉइल) चिह्नों वाला बैठा पुरुष। मोहनजोदड़ो पर पुजारियों या राजाओं के शासन का कोई प्रमाण नहीं; यह नाम औपनिवेशिक अनुमान है जो चल पड़ा। मूर्ति अब राष्ट्रीय संग्रहालय, कराची में है।',
          hing: 'Seated man, head pe fillet, beard aur trefoil cloak. Mohenjo-daro pe priests/kings ke rule ka proof nahi; nickname colonial guess hai jo stick ho gaya. Figure ab Karachi museum mein.'
        },
        source: 'Marshall 1931 · National Museum of Pakistan',
        eggNote: { en: 'No throne, no crown — just a nickname.', hi: 'न सिंहासन, न ताज — बस एक नाम।', hing: 'Na throne, na crown — bas nickname.' }
      },
      {
        id: 'pashupati', art: 'pashupati', x: 87, y: 68, egg: true,
        name: { en: 'The Pashupati Seal', hi: 'पशुपति मुहर', hing: 'The Pashupati Seal' },
        meta: { en: 'Steatite · cross-legged figure with animals', hi: 'स्टीटाइट · पशुओं के बीच पालथी मारे आकृति', hing: 'Steatite · cross-legged figure + animals' },
        body: {
          en: 'A seated, cross-legged figure wearing a horned headdress, surrounded by an elephant, tiger, rhinoceros and buffalo. Some scholars see a "proto-Shiva" or Lord of Animals; others see a generic yogi or a buffalo-horned deity. The identification is contested, and the script that might explain it is unread.',
          hi: 'सींग वाला मुकुट पहने पालथी मारे बैठी आकृति, चारों ओर हाथी, बाघ, गैंडा और भैंसा। कुछ विद्वान इसे "आदि-शिव" या पशुपति मानते हैं; कुछ सामान्य योगी या भैंस-सींग वाला देवता। पहचान विवादित है, और जो लिपि बता सकती थी वह अपठित है।',
          hing: 'Cross-legged figure, horned headdress, around mein elephant, tiger, rhino aur buffalo. Kuch "proto-Shiva"/Lord of Animals kehte, kuch generic yogi. Identification contested, aur script abhi unread hai.'
        },
        source: 'Marshall 1931 · Possehl 2002',
        eggNote: { en: 'The most argued-about 3 cm in Indus archaeology.', hi: 'सिंधु पुरातत्व के सबसे विवादित 3 सेमी।', hing: 'Indus archaeology ke sabse debated 3 cm.' },
        quest: true
      },
      {
        id: 'mother-goddess', art: 'figurine', x: 120, y: 75,
        name: { en: 'Mother Goddess Figurine', hi: 'मातृ देवी मूर्ति', hing: 'Mother Goddess Figurine' },
        meta: { en: 'Terracotta · 18.7 cm', hi: 'टेराकोटा · 18.7 सेमी', hing: 'Terracotta · 18.7 cm' },
        body: {
          en: 'A female figurine with elaborate hair, heavy jewellery and emphasised hips. Thousands of similar terracottas were made across the Indus region. They may represent goddesses, ordinary women, or votive offerings brought to a shrine — the evidence does not decide.',
          hi: 'विस्तृत केश, भारी आभूषण और उभरे कूल्हों वाली स्त्री मूर्ति। सिंधु क्षेत्र में ऐसी हज़ारों टेराकोटा बनीं। ये देवियाँ, साधारण स्त्रियाँ या मंदिर में चढ़ावा हो सकती हैं — प्रमाण निर्णय नहीं करते।',
          hing: 'Female figurine, elaborate hair, heavy jewellery, emphasised hips. Indus region mein aise hazaaron terracotta bane. Goddess, ordinary woman ya votive offering — evidence decide nahi karta.'
        },
        source: 'Marshall 1931'
      },
      {
        id: 'buffalo', art: 'buffalo', x: 71, y: 50,
        name: { en: 'Bronze Buffalo', hi: 'कांस्य भैंसा', hing: 'Bronze Buffalo' },
        meta: { en: 'Lost-wax bronze', hi: 'लॉस्ट-वैक्स कांस्य', hing: 'Lost-wax bronze' },
        body: {
          en: 'A small buffalo with a heavy body and curved horns, cast by the lost-wax method. Harappan metalworkers also made copper vessels, mirrors, razors and tools, but animal figurines are among their most recognisable works.',
          hi: 'भारी शरीर और मुड़े सींगों वाला छोटा भैंसा, लॉस्ट-वैक्स विधि से ढाला गया। हड़प्पा के धातुकार ताँबे के बर्तन, दर्पण, उस्तरे और औज़ार भी बनाते थे, पर पशु-मूर्तियाँ उनकी सबसे पहचानी कृतियों में हैं।',
          hing: 'Chhota buffalo, heavy body aur curved horns, lost-wax cast. Harappan metalworkers copper vessels, mirrors, razors aur tools bhi banate the, par animal figurines sabse recognisable hain.'
        },
        source: 'Marshall 1931'
      },
      {
        id: 'dice', art: 'dice', x: 104, y: 84,
        name: { en: 'Cubical Dice', hi: 'घनाकार पासे', hing: 'Cubical Dice' },
        meta: { en: 'Terracotta · opposite faces total seven', hi: 'टेराकोटा · विपरीत फलकों का योग सात', hing: 'Terracotta · opposite faces = 7' },
        body: {
          en: 'Cubic dice with opposite faces adding to seven appear in houses across the city. Board games, counters and dice were part of everyday life — a rare glimpse of leisure in the archaeological record.',
          hi: 'विपरीत फलकों का योग सात वाले घनाकार पासे शहर के घरों में मिलते हैं। बोर्ड खेल, गोटियाँ और पासे रोज़मर्रा के जीवन का हिस्सा थे — पुरातत्व में फुरसत की दुर्लभ झलक।',
          hing: 'Cubic dice, opposite faces sum 7, city ke gharo mein. Board games, counters aur dice daily life ka part — archaeology mein leisure ki rare glimpse.'
        },
        source: 'Marshall 1931'
      },
      {
        id: 'ruler', art: 'ruler', x: 119, y: 50,
        name: { en: 'Ivory Ruler', hi: 'हाथीदाँत का पैमाना', hing: 'Ivory Ruler' },
        meta: { en: 'Graduated in units of about 1.7 mm', hi: 'लगभग 1.7 मिमी की इकाइयों में', hing: 'Units of ~1.7 mm' },
        body: {
          en: 'A fragmentary ivory ruler is divided into units of about 1.7 mm, with decimal subdivisions accurate to 0.13 mm. The base unit, the angula or "finger", also underlies Harappan brick sizes — measurement was standardised across the civilisation.',
          hi: 'हाथीदाँत का अधूरा पैमाना लगभग 1.7 मिमी की इकाइयों में बँटा है, दशमलव उपविभाजन 0.13 मिमी तक सटीक। आधार इकाई "अंगुल" हड़प्पा ईंटों के माप में भी है — पूरी सभ्यता में माप मानक था।',
          hing: 'Ivory ruler ~1.7 mm units mein, decimal subdivisions 0.13 mm accurate. Base "angula" Harappan brick sizes mein bhi — measurement standardised thi.'
        },
        source: 'Mackay 1938 · Whitelaw 2007'
      },
      {
        id: 'paws', art: 'paws', x: 90, y: 32, egg: true,
        name: { en: 'Brick with Paw Prints', hi: 'पंजों के निशान वाली ईंट', hing: 'Brick with Paw Prints' },
        meta: { en: 'Brick · dog and cat · c. 2500 BCE', hi: 'ईंट · कुत्ता और बिल्ली · लगभग 2500 ई.पू.', hing: 'Brick · dog + cat · c. 2500 BCE' },
        body: {
          en: 'A brick from Mohenjo-daro preserves the paw prints of a dog and a cat that walked across it before it dried. It is one of the most human moments in Indus archaeology: a city of 40,000 people, and two animals taking a shortcut.',
          hi: 'मोहनजोदड़ो की एक ईंट पर सूखने से पहले कुत्ते और बिल्ली के पंजों के निशान हैं। यह सिंधु पुरातत्व का सबसे मानवीय क्षण है: 40,000 लोगों का शहर, और दो जानवर शॉर्टकट लेते हुए।',
          hing: 'Mohenjo-daro ki brick pe dog aur cat ke paw prints, dry hone se pehle. Indus archaeology ka most human moment: 40,000 logon ka city, aur do animals shortcut le rahe hain.'
        },
        source: 'Harappa.com · ASI',
        eggNote: { en: 'The oldest known cat video is a brick.', hi: 'सबसे पुराना "कैट वीडियो" एक ईंट है।', hing: 'Sabse purana "cat video" ek brick hai.' }
      },
      {
        id: 'wells', art: 'well', x: 45, y: 33, egg: true,
        name: { en: 'Seven Hundred Wells', hi: 'सात सौ कुएँ', hing: 'Seven Hundred Wells' },
        meta: { en: 'Lower town · one well for every three houses', hi: 'निचला शहर · हर तीन घरों पर एक कुआँ', hing: 'Lower town · 1 well per 3 houses' },
        body: {
          en: 'More than 700 wells have been recorded at Mohenjo-daro — roughly one for every three houses. As street levels rose over centuries, well linings were built higher, leaving some wells standing like towers after excavation.',
          hi: 'मोहनजोदड़ो में 700 से अधिक कुएँ दर्ज हैं — लगभग हर तीन घरों पर एक। सदियों में सड़कें ऊँची होने पर कुओं की परतें बढ़ाई गईं, और उत्खनन के बाद कुछ कुएँ मीनारों की तरह खड़े रह गए।',
          hing: '700+ wells recorded, ~1 per 3 houses. Centuries mein street level badha, well lining badhai gayi, aur excavation ke baad kuch wells towers jaise khade reh gaye.'
        },
        source: 'Jansen 1989',
        eggNote: { en: 'Hydraulic engineering at household scale.', hi: 'घर-घर के स्तर पर जल-अभियांत्रिकी।', hing: 'Household scale pe hydraulic engineering.' }
      },
      {
        id: 'meluhha', art: 'script-seal', x: 71, y: 72, egg: true,
        name: { en: 'The Meluhha Connection', hi: 'मेलुहा का संबंध', hing: 'The Meluhha Connection' },
        meta: { en: 'Trade seal · Mesopotamia', hi: 'व्यापार मुहर · मेसोपोटामिया', hing: 'Trade seal · Mesopotamia' },
        body: {
          en: 'Mesopotamian cuneiform texts mention a land called Meluhha, probably the Indus region, sending carnelian, cotton, ivory and timber. Indus-style seals and beads have been found at Ur and other Mesopotamian sites — the two worlds knew each other by name.',
          hi: 'मेसोपोटामिया की कीलाकार लिपि में "मेलुहा" नाम का देश मिलता है, संभवतः सिंधु क्षेत्र, जो कार्नेलियन, कपास, हाथीदाँत और लकड़ी भेजता था। उर आदि स्थलों पर सिंधु-शैली की मुहरें और मनके मिले हैं — दोनों दुनिया एक-दूसरे को नाम से जानती थीं।',
          hing: 'Mesopotamian cuneiform mein "Meluhha" naam ka desh, probably Indus region, jo carnelian, cotton, ivory aur timber bhejta tha. Ur etc. mein Indus-style seals aur beads mile — dono worlds ek dusre ko naam se jaante the.'
        },
        source: 'Possehl 2002 · Ratnagiri? no — Kenoyer 1998',
        eggNote: { en: 'India was on the Bronze Age trade map.', hi: 'कांस्य युग के व्यापार नक्शे पर भारत था।', hing: 'Bronze Age trade map pe India tha.' }
      },
      {
        id: 'mound-name', art: 'script-tablet', x: 60, y: 48, egg: true,
        name: { en: 'The Lost Name', hi: 'खोया हुआ नाम', hing: 'The Lost Name' },
        meta: { en: 'Sindhi · "mound of the dead"', hi: 'सिंधी · "मुर्दों का टीला"', hing: 'Sindhi · "mound of the dead"' },
        body: {
          en: 'Mohenjo-daro is a modern Sindhi name meaning "mound of the dead". The city\'s original name is unknown. One proposal, based on a seal, is Kukkuṭārma, "city of the cockerel" — a reminder of how much the Indus script still hides.',
          hi: 'मोहनजोदड़ो आधुनिक सिंधी नाम है, अर्थ "मुर्दों का टीला"। शहर का मूल नाम अज्ञात है। एक मुहर के आधार पर प्रस्ताव "कुक्कुटार्म" है, "मुर्गे का शहर" — याद दिलाता है कि सिंधु लिपि अभी कितना छिपाती है।',
          hing: 'Mohenjo-daro modern Sindhi naam hai, matlab "mound of the dead". Original naam unknown. Ek seal ke basis pe proposal "Kukkuṭārma" — "city of the cockerel". Indus script abhi kitna chhupa rahi hai, ye yaad dilata hai.'
        },
        source: 'Mahadevan 2010',
        eggNote: { en: 'Even the city has forgotten its name.', hi: 'शहर अपना नाम भी भूल चुका है।', hing: 'City apna naam bhi bhool gayi.' }
      },
      {
        id: 'bath-bitumen', art: 'bath', x: 36, y: 24, egg: true,
        name: { en: 'The Bath’s Waterproof Skin', hi: 'स्नानागार की जलरोधक परत', hing: 'Bath ki waterproof skin' },
        meta: { en: 'Great Bath · bitumen layer', hi: 'महास्नानागार · डामर की परत', hing: 'Great Bath · bitumen layer' },
        body: {
          en: 'The Great Bath was made watertight with a layer of bitumen beneath its brick floor and walls, then finished with gypsum plaster. Steps at the north and south ends led down into the 2.4 m basin, and a well fed it while a drain emptied it. This is engineering, not magic.',
          hi: 'महास्नानागार की ईंटों के नीचे डामर की परत और ऊपर जिप्सम प्लास्टर था, जिससे यह जलरोधक बना। उत्तर-दक्षिण सिरों की सीढ़ियाँ 2.4 मी गहरे हौज़ में उतरती थीं; एक कुआँ भरता और नाली खाली करती थी। यह अभियांत्रिकी है, जादू नहीं।',
          hing: 'Great Bath ke bricks ke neeche bitumen layer, upar gypsum plaster — watertight. North/south steps 2.4 m basin mein jaate, ek well bharta aur drain khaali karta. Yeh engineering hai, magic nahi.'
        },
        source: 'Marshall 1931 · Jansen 1989',
        eggNote: { en: 'Waterproofing, 4,500 years early.', hi: 'जलरोधन, 4,500 साल पहले।', hing: 'Waterproofing, 4,500 saal pehle.' }
      },
      {
        id: 'no-war', art: 'brick', x: 116, y: 78, egg: true,
        name: { en: 'No Army, No Battlefield', hi: 'न सेना, न युद्धभूमि', hing: 'No army, no battlefield' },
        meta: { en: 'Mohenjo-daro · the “fort” is a flood embankment', hi: 'मोहनजोदड़ो · “किला” बाढ़ का बाँध है', hing: 'Mohenjo-daro · “fort” is a flood embankment' },
        body: {
          en: 'The citadel’s massive walls were once read as fortifications. Most archaeologists now see them as platforms and embankments against Indus floods. No burnt destruction layer, no mass graves of warriors, and no clear weapons assemblage point to a city taken by war. The end was slower and less cinematic.',
          hi: 'गढ़ी की मोटी दीवारों को कभी किलेबंदी माना गया। अब अधिकांश पुरातत्वविद् उन्हें सिंधु की बाढ़ के विरुद्ध मंच और बाँध मानते हैं। न जले विनाश की परत, न योद्धाओं की सामूहिक कब्रें, न स्पष्ट शस्त्र-समूह — यानी शहर युद्ध से नहीं गिरा। अंत धीमा और कम नाटकीय था।',
          hing: 'Citadel ki moti walls ko pehle fortification maana gaya. Ab most archaeologists unhe Indus floods ke against platforms/embankments maante hain. Na burnt destruction layer, na warriors ki mass graves, na clear weapons — matlab city war se nahi giri. End slow aur less cinematic tha.'
        },
        source: 'Possehl 2002 · Kenoyer 1998',
        eggNote: { en: 'The “fort” was probably flood defence.', hi: '“किला” शायद बाढ़-रक्षा था।', hing: '“Fort” shayad flood defence tha.' }
      },
      {
        id: 'flood-rebuild', art: 'brick', x: 90, y: 46, egg: true,
        name: { en: 'Rebuilt, Layer on Layer', hi: 'परत पर परत, फिर से बना', hing: 'Rebuilt, layer on layer' },
        meta: { en: 'Mohenjo-daro · silt layers and raised floors', hi: 'मोहनजोदड़ो · गाद की परतें और उठे फर्श', hing: 'Mohenjo-daro · silt layers + raised floors' },
        body: {
          en: 'The Indus flooded Mohenjo-daro repeatedly. Each time, silt covered the streets, and the next generation raised the floor and rebuilt on top. Popular accounts say “nine cities”; the exact number of major rebuilding phases is debated. What is certain is that the mound is a stack of cities, not one.',
          hi: 'सिंधु ने मोहनजोदड़ो को बार-बार डुबोया। हर बार गाद गलियों को ढक देती थी, और अगली पीढ़ी फर्श उठाकर ऊपर फिर बनाती थी। लोकप्रिय कथाएँ “नौ शहर” कहती हैं; बड़े पुनर्निर्माणों की सही संख्या पर बहस है। निश्चित यह है कि टीला एक नहीं, कई शहरों का ढेर है।',
          hing: 'Indus ne Mohenjo-daro ko baar-baar flood kiya. Har baar silt streets dhak leta, aur next generation floor raise karke upar rebuild karti. Popular accounts “9 cities” kehte hain; exact number of major rebuilds debated hai. Certain yeh hai ki mound ek nahi, kai cities ka stack hai.'
        },
        source: 'Marshall 1931 · Jansen 1989',
        eggNote: { en: 'The city is an archive of its own floods.', hi: 'शहर अपनी ही बाढ़ों का अभिलेख है।', hing: 'City apni hi floods ka archive hai.' }
      }
    ],
    npcs: [
      { role: 'water', x: 72, y: 24, female: true, line: { en: 'The well is deep and the rope is short. Mind your bucket.', hi: 'कुआँ गहरा है और रस्सी छोटी। बाल्टी का ध्यान रखें।', hing: 'Well gehra hai, rope chhoti. Bucket ka dhyan rakho.' } },
      { role: 'potter', x: 88, y: 56, line: { en: 'The drain takes the water. The kiln takes the pots. Both need a good slope.', hi: 'नाली पानी ले जाती है, भट्ठी बर्तन। दोनों को अच्छी ढाल चाहिए।', hing: 'Drain paani le jaata, bhatti pots. Dono ko achhi slope chahiye.' } },
      { role: 'scribe', x: 104, y: 22, line: { en: 'Right to left, five signs, one seal. What it says is someone else\'s problem.', hi: 'दाएँ से बाएँ, पाँच चिह्न, एक मुहर। इसमें क्या लिखा है, वह किसी और की समस्या है।', hing: 'Right to left, 5 signs, 1 seal. Kya likha hai, woh kisi aur ka problem hai.' } },
      { role: 'trader', x: 120, y: 38, line: { en: 'Beads go to Ur. Cotton goes to Dilmun. My knees go nowhere.', hi: 'मनके ऊर जाते हैं। कपास दिलमुन। मेरे घुटने कहीं नहीं जाते।', hing: 'Beads Ur jaate, cotton Dilmun. Mere ghutne kahin nahi jaate.' } },
      { role: 'child', x: 88, y: 80, scale: 0.78, line: { en: 'I can count to 64! The weights go one, two, four, eight…', hi: 'मैं 64 तक गिन सकता हूँ! बाट एक, दो, चार, आठ…', hing: 'Main 64 tak count kar sakta hoon! Weights ek, do, chaar, aath…' } },
      { role: 'boatman', x: 10, y: 46, line: { en: 'The Indus is low this month. The boat still floats. Mostly.', hi: 'इस महीने सिंधु नीची है। नाव फिर भी तैरती है। लगभग।', hing: 'Is mahine Indus low hai. Boat phir bhi float karti hai. Mostly.' } }
    ],
    animals: [
      { kind: 'bull', x: 72, y: 36 }, { kind: 'buffalo', x: 120, y: 60 },
      { kind: 'dog', x: 88, y: 38 }, { kind: 'cat', x: 104, y: 70 },
      { kind: 'peacock', x: 130, y: 90 }, { kind: 'goat', x: 76, y: 88 }
    ],
    quests: ['bath', 'dancing-girl', 'pashupati'],
    questTitle: { en: 'Find the Great Bath, the Dancing Girl and the Pashupati seal', hi: 'महास्नानागार, नृत्य करती लड़की और पशुपति मुहर खोजें', hing: 'Great Bath, Dancing Girl aur Pashupati seal dhoondo' },
    intro: {
      en: 'The largest excavated Indus city, with a citadel on the west and a gridded lower town to the east. Its Great Bath, covered drains and more than 700 wells are the clearest evidence of Harappan hydraulic engineering. The city was abandoned by about 1700 BCE; its real name is lost.',
      hi: 'सबसे बड़ा उत्खनित सिंधु शहर — पश्चिम में गढ़ी और पूर्व में ग्रिड में बसा निचला शहर। महास्नानागार, ढकी नालियाँ और 700 से अधिक कुएँ हड़प्पा की जल-अभियांत्रिकी के स्पष्ट प्रमाण हैं। शहर लगभग 1700 ई.पू. तक छोड़ दिया गया; इसका असली नाम खो गया है।',
      hing: 'Sabse bada excavated Indus city — west mein citadel, east mein grid lower town. Great Bath, covered drains aur 700+ wells Harappan hydraulic engineering ka proof. City ~1700 BCE tak abandon ho gayi; real naam lost hai.'
    },
    highlights: [
      { en: 'Great Bath', hi: 'महास्नानागार', hing: 'Great Bath' },
      { en: '700+ wells', hi: '700+ कुएँ', hing: '700+ wells' },
      { en: 'Dancing Girl', hi: 'नृत्य करती लड़की', hing: 'Dancing Girl' }
    ],
    eggs: 10
  };
  IVC.CITY_ORDER.push('mohenjodaro');
})(window.IVC);

