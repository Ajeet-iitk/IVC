/* ═══════════════════════════════════════════════════════════════
   CITY DATA — Dholavira
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  IVC.CITIES = IVC.CITIES || {};

  IVC.CITIES.dholavira = {
    id: 'dholavira',
    name: 'Dholavira',
    dev: 'धोलावीरा',
    tagline: { en: 'A stone city that learned to hoard the monsoon.', hi: 'पत्थर का शहर जिसने मानसून सहेजना सीखा।', hing: 'Stone city jisne monsoon ko hoard karna seekha.' },
    coords: '23.889°N · 70.214°E',
    region: { en: 'Khadir Bet, Kutch, Gujarat, India', hi: 'खदीर बेट, कच्छ, गुजरात, भारत', hing: 'Khadir Bet, Kutch, Gujarat' },
    period: { en: 'c. 3500–1450 BCE', hi: 'लगभग 3500–1450 ई.पू.', hing: 'c. 3500–1450 BCE' },
    discovered: { en: 'Discovered 1967–68 · UNESCO 2021', hi: '1967–68 में खोज · यूनेस्को 2021', hing: '1967–68 discovered · UNESCO 2021' },
    unesco: true,
    palette: 'kutch',
    size: { w: 132, h: 104 },
    spawn: { x: 73, y: 40 },
    citadel: { x: 14, y: 50, w: 28, h: 24, label: { en: 'Castle & Bailey', hi: 'किला और बेली', hing: 'Castle & Bailey' } },
    town: { x: 58, y: 30, w: 38, h: 30 },
    river: null,
    channels: [
      { x: 0, y: 0, w: 132, h: 3, name: 'Mansar' },
      { x: 0, y: 101, w: 132, h: 3, name: 'Manhar' }
    ],
    streetsX: [
      { x: 60, w: 2, main: true }, { x: 72, w: 2, main: true },
      { x: 84, w: 2 }, { x: 96, w: 2 }
    ],
    streetsY: [
      { y: 32, h: 2 }, { y: 48, h: 2, main: true }, { y: 62, h: 2 },
      { y: 76, h: 2, main: true }, { y: 90, h: 2 }
    ],
    areas: [
      { x: 14, y: 50, w: 28, h: 24, kind: 'citadel' },
      { x: 42, y: 50, w: 12, h: 24, kind: 'bailey' },
      { x: 14, y: 34, w: 40, h: 14, kind: 'ceremonial' },
      { x: 58, y: 30, w: 38, h: 30, kind: 'middle' },
      { x: 14, y: 78, w: 80, h: 14, kind: 'lower' },
      { x: 100, y: 18, w: 18, h: 52, kind: 'reservoir' },
      { x: 62, y: 14, w: 32, h: 9, kind: 'reservoir' },
      { x: 2, y: 80, w: 10, h: 14, kind: 'cemetery' }
    ],
    ramparts: [
      { x: 14, y: 8, w: 48, h: 1 }, { x: 67, y: 8, w: 53, h: 1 },
      { x: 14, y: 93, w: 36, h: 1 }, { x: 54, y: 93, w: 66, h: 1 },
      { x: 14, y: 9, w: 1, h: 35 }, { x: 14, y: 48, w: 1, h: 45 },
      { x: 120, y: 9, w: 1, h: 31 }, { x: 120, y: 44, w: 1, h: 49 }
    ],
    monuments: [
      {
        id: 'castle', type: 'castle', x: 16, y: 52, w: 12, h: 12,
        name: { en: 'The Castle', hi: 'किला', hing: 'The Castle' },
        meta: { en: 'Citadel · double ramparts', hi: 'गढ़ी · दोहरी प्राचीर', hing: 'Citadel · double ramparts' },
        body: {
          en: 'The most heavily fortified part of Dholavira, with double walls, bastions and controlled gateways. Inside were large halls and a network of storm-water drains — some passages are big enough for a person to walk through. Rainwater from the gates and ramparts was channeled down into stone chambers.',
          hi: 'धोलावीरा का सबसे मज़बूत किला — दोहरी दीवारें, बुर्ज और नियंत्रित द्वार। अंदर बड़े हॉल और तूफानी पानी की नालियाँ थीं — कुछ रास्ते इतने बड़े कि आदमी चल सके। द्वारों और प्राचीरों का बारिशी पानी पत्थर के कक्षों में उतारा जाता था।',
          hing: 'Sabse fortified part — double walls, bastions aur controlled gates. Andar bade halls aur storm-water drains, kuch passages itne bade ki insaan chal sake. Gates/ramparts ka rainwater stone chambers mein channel hota tha.'
        },
        source: 'Bisht 1991–2005 · ASI'
      },
      {
        id: 'bailey', type: 'hall', x: 44, y: 54, w: 8, h: 10,
        name: { en: 'The Bailey', hi: 'बेली', hing: 'The Bailey' },
        meta: { en: 'East of castle · officials\' quarter', hi: 'किले के पूर्व · अधिकारियों का क्षेत्र', hing: 'Castle ke east · officials quarter' },
        body: {
          en: 'A walled annexe beside the castle, often called the bailey, with smaller rooms and its own well. It may have housed officials, attached specialists or a garrison. Its separate gate and thick wall show that access to the castle complex was carefully staged.',
          hi: 'किले के पास दीवारों से घिरा परिशिष्ट, जिसे बेली कहते हैं — छोटे कमरे और अपना कुआँ। यहाँ अधिकारी, कारीगर या सैनिक रह सकते थे। अलग द्वार और मोटी दीवार बताते हैं कि किले तक पहुँच सावधानी से तय थी।',
          hing: 'Castle ke paas walled annexe, bailey — chhote rooms aur apna well. Officials, specialists ya garrison reh sakte the. Alag gate aur thick wall = access carefully staged tha.'
        },
        source: 'Bisht · ASI'
      },
      {
        id: 'ceremonial', type: 'stadium', x: 14, y: 36, w: 40, h: 10, walkable: true,
        name: { en: 'Ceremonial Ground', hi: 'अनुष्ठान मैदान', hing: 'Ceremonial Ground' },
        meta: { en: 'Between citadel and middle town', hi: 'गढ़ी और मध्य नगर के बीच', hing: 'Citadel aur middle town ke beech' },
        body: {
          en: 'A long open ground between the citadel and the middle town, often called the stadium. Its edges are terraced, suggesting that people gathered here to watch something. Whether it was used for assemblies, processions, sport or ritual, the city set aside a large, formal public space.',
          hi: 'गढ़ी और मध्य नगर के बीच लंबा खुला मैदान, जिसे अक्सर स्टेडियम कहा जाता है। किनारों पर सीढ़ीनुमा चबूतरे हैं, यानी लोग यहाँ कुछ देखने इकट्ठा होते थे। सभा, जुलूस, खेल या अनुष्ठान — कुछ भी हो, शहर ने बड़ा औपचारिक सार्वजनिक स्थान छोड़ा।',
          hing: 'Citadel aur middle town ke beech lamba open ground, "stadium". Edges pe terraces, matlab log kuch dekhne aate the. Assembly, procession, sport ya ritual — city ne bada formal public space rakha.'
        },
        source: 'Bisht · ASI'
      },
      {
        id: 'north-gate', type: 'gate', x: 62, y: 8, w: 5, h: 3, walkable: true,
        name: { en: 'North Gate', hi: 'उत्तरी द्वार', hing: 'North Gate' },
        meta: { en: 'City wall · main northern entrance', hi: 'शहर की दीवार · मुख्य उत्तरी प्रवेश', hing: 'City wall · main northern entrance' },
        body: {
          en: 'The northern gateway of the walled city, where the famous signboard was found in a side room. It controlled the approach from the Mansar stream and the northern reservoir. Gateways like this were both practical checkpoints and statements of civic power.',
          hi: 'किलेबंद शहर का उत्तरी द्वार, जहाँ एक किनारे के कमरे में प्रसिद्ध साइनबोर्ड मिला। यह मानसर धारा और उत्तरी जलाशय से आने वाले मार्ग को नियंत्रित करता था। ऐसे द्वार व्यावहारिक चौकियाँ और नागरिक शक्ति के प्रतीक दोनों थे।',
          hing: 'Walled city ka north gate, jahan side room mein famous signboard mila. Mansar stream aur north reservoir se approach control karta tha. Aise gates practical checkpoints aur civic power statement dono the.'
        },
        source: 'Bisht · ASI'
      },
      {
        id: 'reservoir-east', type: 'reservoir', x: 100, y: 22, w: 16, h: 24,
        name: { en: 'Eastern Stepwell', hi: 'पूर्वी सीढ़ी-कुआँ', hing: 'Eastern Stepwell' },
        meta: { en: '73.4 × 29.3 m · 10 m deep', hi: '73.4 × 29.3 मी · 10 मी गहरा', hing: '73.4 × 29.3 m · 10 m deep' },
        body: {
          en: 'A huge rock-cut stepwell excavated in 2014, measuring 73.4 m long, 29.3 m wide and 10 m deep — roughly three times the volume of Mohenjo-daro\'s Great Bath. Dholavira had at least sixteen reservoirs, some cut into living rock, fed by check dams and stone channels.',
          hi: '2014 में उत्खनित विशाल चट्टान-कटा सीढ़ी-कुआँ — 73.4 मी लंबा, 29.3 मी चौड़ा और 10 मी गहरा, लगभग मोहनजोदड़ो के महास्नानागार का तीन गुना। धोलावीरा में कम से कम सोलह जलाशय थे, कुछ जीवित चट्टान में कटे, चेक-डैम और पत्थर की नालियों से भरे जाते।',
          hing: '2014 mein excavated huge rock-cut stepwell — 73.4 m long, 29.3 m wide, 10 m deep, Great Bath se ~3x. Dholavira mein 16+ reservoirs, kuch living rock mein cut, check dams aur stone channels se fed.'
        },
        source: 'ASI 2014 · UNESCO 2021',
        quest: true
      },
      {
        id: 'reservoir-north', type: 'reservoir', x: 62, y: 14, w: 32, h: 9,
        name: { en: 'Northern Reservoir', hi: 'उत्तरी जलाशय', hing: 'Northern Reservoir' },
        meta: { en: 'Stone-lined · fed by the Mansar', hi: 'पत्थर की परत · मानसर से भरा', hing: 'Stone-lined · Mansar se fed' },
        body: {
          en: 'Rainwater and stream water were diverted through stone channels into reservoirs of different sizes. The city sits on a slope that drops about 13 m from north-east to north-west, and the Harappans used that gradient to move water from one tank to the next.',
          hi: 'बारिश और धारा का पानी पत्थर की नालियों से अलग-अलग आकार के जलाशयों में भेजा जाता था। शहर ऐसी ढलान पर है जो उत्तर-पूर्व से उत्तर-पश्चिम तक लगभग 13 मीटर गिरती है, और हड़प्पावासियों ने इसी ढाल से पानी एक टंकी से दूसरी में पहुँचाया।',
          hing: 'Rain aur stream water stone channels se different-size reservoirs mein divert hota tha. City ki slope NE se NW ~13 m drop karti hai, aur Harappans ne isi gradient se paani ek tank se dusre mein bheja.'
        },
        source: 'Bisht · UNESCO 2021'
      },
      {
        id: 'bead-workshop', type: 'workshop', x: 66, y: 44, w: 10, h: 8,
        name: { en: 'Bead Workshops', hi: 'मनका कारशालाएँ', hing: 'Bead Workshops' },
        meta: { en: 'Middle town · 12,000 beads recovered', hi: 'मध्य नगर · 12,000 मनके मिले', hing: 'Middle town · 12,000 beads' },
        body: {
          en: 'The middle town was the craft and market quarter. Excavators recovered about 12,000 stone and metal beads and 1,500–1,600 stone drill bits — the largest such assemblage at any Indus site. Steatite, terracotta, agate and carnelian were worked here, along with lapis lazuli from Afghanistan.',
          hi: 'मध्य नगर कारीगरी और बाज़ार का क्षेत्र था। यहाँ लगभग 12,000 पत्थर व धातु के मनके और 1,500–1,600 पत्थर के ड्रिल बिट मिले — किसी भी सिंधु स्थल से सबसे बड़ा संग्रह। यहाँ स्टीटाइट, टेराकोटा, एगेट, कार्नेलियन और अफ़ग़ानिस्तान की लापीस लाजुली पर काम होता था।',
          hing: 'Middle town craft + market quarter. ~12,000 beads aur 1,500–1,600 stone drill bits mile — kisi bhi Indus site se sabse bada. Steatite, terracotta, agate, carnelian aur Afghanistan ki lapis yahan work hoti thi.'
        },
        source: 'Prabhakar et al. · ASI'
      },
      {
        id: 'cemetery', type: 'cemetery', x: 2, y: 80, w: 10, h: 14, walkable: true,
        name: { en: 'Cemetery & Cenotaphs', hi: 'कब्रिस्तान और स्मारक', hing: 'Cemetery & Cenotaphs' },
        meta: { en: 'West · spoked-wheel memorials', hi: 'पश्चिम · पहिये जैसे स्मारक', hing: 'West · spoked-wheel memorials' },
        body: {
          en: 'Dholavira\'s cemetery contains memorials built in the shape of spoked wheels, most with no human remains at all. One grave did contain a skeleton and a copper mirror. The cenotaphs suggest that remembering the dead mattered even when the body was not present.',
          hi: 'धोलावीरा के कब्रिस्तान में पहिये की तरह बने स्मारक हैं, जिनमें अधिकांश में मानव अवशेष ही नहीं। एक कब्र में कंकाल और ताँबे का दर्पण मिला। स्मारक बताते हैं कि शरीर न होने पर भी स्मरण महत्वपूर्ण था।',
          hing: 'Cemetery mein spoked-wheel memorials, mostly bina human remains. Ek grave mein skeleton aur copper mirror mila. Cenotaphs batate hain body na ho phir bhi yaad rakhna important tha.'
        },
        source: 'Bisht · ASI'
      },
      {
        id: 'checkdam', type: 'checkdam', x: 20, y: 96, w: 30, h: 3, walkable: true,
        name: { en: 'Check Dams', hi: 'चेक-डैम', hing: 'Check Dams' },
        meta: { en: 'Manhar & Mansar streams', hi: 'मानहर और मानसर धाराएँ', hing: 'Manhar & Mansar streams' },
        body: {
          en: 'Heavy stone walls were built across the seasonal streams to slow flash floods and divert water into the city. Some are among the earliest known check dams. In a landscape where years may pass without rain, capturing the monsoon was a matter of survival.',
          hi: 'मौसमी धाराओं पर भारी पत्थर की दीवारें बनाई गईं ताकि अचानक आई बाढ़ धीमी हो और पानी शहर में मुड़े। कुछ सबसे पुराने ज्ञात चेक-डैम हैं। ऐसी भूमि में जहाँ सालों बारिश न हो, मानसून पकड़ना जीवन-मरण का प्रश्न था।',
          hing: 'Seasonal streams pe heavy stone walls, flash floods slow karne aur paani city mein divert karne ke liye. Kuch earliest known check dams. Jahan saalon baarish na ho, monsoon capture karna survival tha.'
        },
        source: 'Bisht · UNESCO 2021'
      }
    ],
    artifacts: [
      {
        id: 'signboard', art: 'signboard', x: 64, y: 14, egg: true,
        name: { en: 'The Dholavira Signboard', hi: 'धोलावीरा साइनबोर्ड', hing: 'The Dholavira Signboard' },
        meta: { en: '10 signs · each ~37 cm high · board ~3 m', hi: '10 चिह्न · हर एक ~37 सेमी · फलक ~3 मी', hing: '10 signs · ~37 cm each · board ~3 m' },
        body: {
          en: 'Ten large Indus signs were set in gypsum on a wooden board about 3 m long, near the north gate. The board fell face-down and the wood rotted, leaving the arrangement of letters intact. It is the longest known Indus inscription, and its public size is a key argument that the script was used for real writing, not just ownership marks.',
          hi: 'उत्तरी द्वार के पास लगभग 3 मीटर लंबे लकड़ी के फलक पर जिप्सम में दस बड़े सिंधु चिह्न जड़े थे। फलक मुँह के बल गिरा और लकड़ी सड़ गई, पर अक्षरों की व्यवस्था बची रही। यह सबसे लंबा ज्ञात सिंधु अभिलेख है, और इसका सार्वजनिक आकार मुख्य तर्क है कि लिपि सचमुच लेखन के लिए थी, केवल स्वामित्व के निशान के लिए नहीं।',
          hing: 'North gate ke paas ~3 m wooden board pe gypsum mein 10 bade Indus signs. Board face-down gira, wood rot ho gayi, par letters ki arrangement bachi. Longest known Indus inscription, aur public size strong argument hai ki script real writing ke liye thi, sirf ownership marks nahi.'
        },
        source: 'Bisht · Possehl 2004',
        eggNote: { en: 'The world\'s earliest known public signboard.', hi: 'दुनिया का सबसे पुराना ज्ञात सार्वजनिक साइनबोर्ड।', hing: 'Duniya ka earliest known public signboard.' }
      },
      {
        id: 'beads', art: 'beads', x: 73, y: 50,
        name: { en: 'Carnelian & Steatite Beads', hi: 'कार्नेलियन और स्टीटाइट मनके', hing: 'Carnelian & Steatite Beads' },
        meta: { en: '12,000 beads · middle town', hi: '12,000 मनके · मध्य नगर', hing: '12,000 beads · middle town' },
        body: {
          en: 'About 12,000 beads were recovered at Dholavira. Steatite was the most common material, followed by terracotta and agate-carnelian, with jasper, lapis lazuli, turquoise, gold, silver, copper and shell also present. Long carnelian beads from Gujarat reached graves at Harappa and markets in Mesopotamia.',
          hi: 'धोलावीरा में लगभग 12,000 मनके मिले। सबसे आम स्टीटाइट, फिर टेराकोटा और एगेट-कार्नेलियन; जैस्पर, लापीस, फ़िरोज़ा, सोना, चाँदी, ताँबा और शंख भी। गुजरात के लंबे कार्नेलियन मनके हड़प्पा की कब्रों और मेसोपोटामिया के बाज़ारों तक पहुँचे।',
          hing: '~12,000 beads mile. Most steatite, phir terracotta aur agate-carnelian; jasper, lapis, turquoise, gold, silver, copper aur shell bhi. Gujarat ke long carnelian beads Harappa graves aur Mesopotamia markets tak pahunche.'
        },
        source: 'Prabhakar et al. · ASI',
        quest: true
      },
      {
        id: 'drills', art: 'drill', x: 80, y: 49, egg: true,
        name: { en: 'Ernestite Drill Bits', hi: 'अर्नेस्टाइट ड्रिल बिट', hing: 'Ernestite Drill Bits' },
        meta: { en: '1,500–1,600 bits · hardest stone drills', hi: '1,500–1,600 बिट · सबसे कठोर पत्थर के ड्रिल', hing: '1,500–1,600 bits · hardest stone drills' },
        body: {
          en: 'Dholavira produced the largest assemblage of bead-drilling tools known from any Indus site: 1,500–1,600 bits, 99% of them ernestite, a stone with a Mohs hardness of 7–8. With these, craftspeople drilled through agate, carnelian, jasper and chalcedony — the precision behind the beads traded across Asia.',
          hi: 'धोलावीरा से किसी भी सिंधु स्थल के सबसे अधिक मनका-ड्रिल औज़ार मिले: 1,500–1,600 बिट, 99% अर्नेस्टाइट, जिसकी कठोरता मोह्स पैमाने पर 7–8 है। इनसे कारीगर एगेट, कार्नेलियन, जैस्पर और चाल्सेडनी में छेद करते थे — एशिया भर में बिकने वाले मनकों के पीछे यही सटीकता थी।',
          hing: 'Dholavira se largest bead-drilling tool assemblage mila: 1,500–1,600 bits, 99% ernestite, Mohs 7–8. Inse agate, carnelian, jasper, chalcedony drill hote the — Asia bhar mein bike beads ke peeche yahi precision thi.'
        },
        source: 'Prabhakar, Bisht et al.',
        eggNote: { en: 'Stone harder than the gems it drilled.', hi: 'जिन रत्नों को छेदा, उनसे कठोर पत्थर।', hing: 'Jin gems ko drill kiya, unse harder stone.' }
      },
      {
        id: 'shell-weights', art: 'weights', x: 86, y: 64,
        name: { en: 'Shell Weights', hi: 'शंख के बाट', hing: 'Shell Weights' },
        meta: { en: 'About 995 weights · 55 materials', hi: 'लगभग 995 बाट · 55 सामग्री', hing: '~995 weights · 55 materials' },
        body: {
          en: 'Around 995 weights were recorded at Dholavira, made from 55 different raw materials. Shell was the most common — 236 specimens — because the city was close to the coast. They follow the standard Indus binary system, with a base unit of about 13.6 g.',
          hi: 'धोलावीरा में लगभग 995 बाट दर्ज हुए, 55 अलग-अलग कच्चे माल से। शंख सबसे आम — 236 नमूने — क्योंकि शहर तट के पास था। ये मानक सिंधु द्विआधारी प्रणाली का पालन करते हैं, आधार इकाई लगभग 13.6 ग्राम।',
          hing: '~995 weights, 55 different materials se. Shell most common — 236 — kyunki city coast ke paas thi. Standard Indus binary system follow karte hain, base ~13.6 g.'
        },
        source: 'ASI · Prabhakar et al.'
      },
      {
        id: 'stepwell', art: 'reservoir', x: 98, y: 40,
        name: { en: 'Stepwell of 2014', hi: '2014 का सीढ़ी-कुआँ', hing: 'Stepwell of 2014' },
        meta: { en: '73.4 × 29.3 × 10 m', hi: '73.4 × 29.3 × 10 मी', hing: '73.4 × 29.3 × 10 m' },
        body: {
          en: 'Excavation in 2014 revealed a rectangular stepwell 73.4 m long, 29.3 m wide and 10 m deep, with steps descending inwards. It is roughly three times the size of the Great Bath at Mohenjo-daro and shows that Dholavira\'s water engineering operated at a monumental scale.',
          hi: '2014 के उत्खनन में 73.4 मी लंबा, 29.3 मी चौड़ा और 10 मी गहरा आयताकार सीढ़ी-कुआँ मिला, अंदर की ओर उतरती सीढ़ियों के साथ। यह मोहनजोदड़ो के महास्नानागार से लगभग तीन गुना है और दिखाता है कि धोलावीरा की जल-अभियांत्रिकी स्मारकीय पैमाने पर थी।',
          hing: '2014 excavation mein 73.4 m long, 29.3 m wide, 10 m deep rectangular stepwell mila, andar jaati steps ke saath. Great Bath se ~3x, aur dikhata hai Dholavira ki water engineering monumental scale pe thi.'
        },
        source: 'ASI 2014 · UNESCO 2021'
      },
      {
        id: 'cenotaph', art: 'grave', x: 7, y: 86, egg: true,
        name: { en: 'Spoked-Wheel Cenotaph', hi: 'पहिये जैसा स्मारक', hing: 'Spoked-Wheel Cenotaph' },
        meta: { en: 'Cemetery · memorial without a body', hi: 'कब्रिस्तान · बिना शरीर का स्मारक', hing: 'Cemetery · memorial without body' },
        body: {
          en: 'Seven hemispherical structures were found at Dholavira, some built as spoked wheels. Most contained pottery, beads, a gold bangle or a copper mirror, but no skeleton. One grave did hold a skeleton. These may be cenotaphs — monuments for people buried or lost elsewhere.',
          hi: 'धोलावीरा में सात अर्धगोलाकार संरचनाएँ मिलीं, कुछ पहिये की तरह। अधिकांश में बर्तन, मनके, सोने की चूड़ी या ताँबे का दर्पण था, पर कंकाल नहीं। एक कब्र में कंकाल मिला। ये स्मारक हो सकते हैं — उन लोगों के लिए जो कहीं और दफ़न या खो गए।',
          hing: 'Saat hemispherical structures, kuch spoked wheel jaise. Mostly pottery, beads, gold bangle ya copper mirror, par skeleton nahi. Ek grave mein skeleton tha. Ye cenotaphs ho sakte hain — un logon ke liye jo kahin aur buried/lost hue.'
        },
        source: 'Bisht · ASI',
        eggNote: { en: 'A memorial can be a home for a name, not a body.', hi: 'स्मारक शरीर नहीं, नाम का घर हो सकता है।', hing: 'Memorial body nahi, naam ka ghar ho sakta hai.' }
      },
      {
        id: 'masonry', art: 'brick', x: 47, y: 68, egg: true,
        name: { en: 'Dressed Stone Masonry', hi: 'तराशा पत्थर चिनाई', hing: 'Dressed Stone Masonry' },
        meta: { en: 'Sandstone & limestone · no burnt brick', hi: 'बलुआ पत्थर और चूना पत्थर · पकी ईंट नहीं', hing: 'Sandstone & limestone · no burnt brick' },
        body: {
          en: 'Unlike Harappa and Mohenjo-daro, Dholavira\'s surviving buildings are of dressed sandstone and limestone, not fired brick. Mud brick and timber were used too, but the city\'s signature material is stone. That is one reason its ruins look so different from the brick mounds of Sindh and Punjab.',
          hi: 'हड़प्पा और मोहनजोदड़ो के विपरीत, धोलावीरा की बची इमारतें तराशे बलुआ पत्थर और चूना पत्थर की हैं, पकी ईंट की नहीं। मिट्टी की ईंट और लकड़ी भी थे, पर शहर की पहचान पत्थर है। इसीलिए इसके खंडहर सिंध और पंजाब के ईंट-टीलों से अलग दिखते हैं।',
          hing: 'Harappa/Mohenjo-daro se unlike, Dholavira ki surviving buildings dressed sandstone aur limestone ki hain, fired brick ki nahi. Mud brick aur timber bhi the, par city ka signature stone hai. Isliye ruins Sindh/Punjab ke brick mounds se different lagte hain.'
        },
        source: 'Bisht · UNESCO 2021',
        eggNote: { en: 'A stone city in a brick civilisation.', hi: 'ईंट की सभ्यता में पत्थर का शहर।', hing: 'Brick civilisation mein stone city.' }
      },
      {
        id: 'sixteen', art: 'reservoir', x: 104, y: 54, egg: true,
        name: { en: 'Sixteen Reservoirs', hi: 'सोलह जलाशय', hing: 'Sixteen Reservoirs' },
        meta: { en: '16+ tanks · 13 m of slope', hi: '16+ टंकियाँ · 13 मी ढाल', hing: '16+ tanks · 13 m slope' },
        body: {
          en: 'Dholavira created sixteen or more reservoirs of varying size, using a 13 m drop across the site to move water from one tank to the next. Some were excavated into living rock. In the Rann of Kutch, where years can pass without rain, this system was the difference between a city and a ruin.',
          hi: 'धोलावीरा ने अलग-अलग आकार के सोलह से अधिक जलाशय बनाए, और स्थल की 13 मीटर ढाल से पानी एक टंकी से दूसरी में भेजा। कुछ जीवित चट्टान में खोदे गए। कच्छ के रण में, जहाँ सालों बारिश नहीं होती, यही तंत्र शहर और खंडहर का फ़र्क था।',
          hing: 'Dholavira ne 16+ reservoirs banaye, site ki 13 m slope use karke paani ek tank se dusre mein bheja. Kuch living rock mein excavated. Rann of Kutch mein jahan saalon rain nahi, yahi system city aur ruin ka difference tha.'
        },
        source: 'Bisht · UNESCO 2021',
        eggNote: { en: 'Water management as urban design.', hi: 'जल प्रबंधन ही शहर-डिज़ाइन था।', hing: 'Water management hi urban design thi.' }
      },
      {
        id: 'discovery', art: 'script-tablet', x: 58, y: 24, egg: true,
        name: { en: 'The Rediscovery', hi: 'पुनर्खोज', hing: 'The Rediscovery' },
        meta: { en: 'Local knowledge · 1967–68 · UNESCO 2021', hi: 'स्थानीय ज्ञान · 1967–68 · यूनेस्को 2021', hing: 'Local knowledge · 1967–68 · UNESCO 2021' },
        body: {
          en: 'A local resident, Shambhudan Gadhvi, brought the mound to official attention in the early 1960s. The site was officially discovered in 1967–68 by J. P. Joshi of the ASI, excavated from 1990 by R. S. Bisht, and inscribed as a UNESCO World Heritage Site in 2021.',
          hi: 'स्थानीय निवासी शंभूदान गढ़वी ने 1960 के दशक की शुरुआत में टीले की ओर सरकारी ध्यान दिलाया। स्थल की आधिकारिक खोज 1967–68 में ASI के जे. पी. जोशी ने की, 1990 से आर. एस. बिष्ट ने उत्खनन किया, और 2021 में इसे यूनेस्को विश्व धरोहर घोषित किया गया।',
          hing: 'Local resident Shambhudan Gadhvi ne 1960s mein mound pe official attention dilaya. 1967–68 mein J.P. Joshi (ASI) ne discover kiya, 1990 se R.S. Bisht ne excavate kiya, aur 2021 mein UNESCO WHS bana.'
        },
        source: 'ASI · UNESCO 2021',
        eggNote: { en: 'A village knew before the textbooks did.', hi: 'किताबों से पहले गाँव जानता था।', hing: 'Textbooks se pehle gaon jaanta tha.' }
      },
      {
        id: 'gold-stud', art: 'bangle', x: 78, y: 58,
        name: { en: 'Gold Ear Stud', hi: 'सोने का कान का टुकड़ा', hing: 'Gold Ear Stud' },
        meta: { en: 'Gold · cemetery find', hi: 'सोना · कब्रिस्तान से', hing: 'Gold · cemetery find' },
        body: {
          en: 'Gold wire, a gold ear stud, gold beads with holes and a gold bangle were found in Dholavira\'s memorial structures. Gold was rare and probably reserved for ornament and ritual; most everyday jewellery was shell, steatite, copper or carnelian.',
          hi: 'धोलावीरा के स्मारक ढाँचों में सोने का तार, कान का टुकड़ा, छिद्रित सोने के मनके और सोने की चूड़ी मिली। सोना दुर्लभ था और संभवतः आभूषण व अनुष्ठान के लिए; रोज़मर्रा के ज़्यादातर गहने शंख, स्टीटाइट, ताँबा या कार्नेलियन के थे।',
          hing: 'Gold wire, ear stud, gold beads aur bangle memorial structures mein mile. Gold rare tha, ornament/ritual ke liye; daily jewellery mostly shell, steatite, copper ya carnelian.'
        },
        source: 'Bisht · ASI'
      },
      {
        id: 'stadium-ritual', art: 'stadium', x: 60, y: 48, egg: true,
        name: { en: 'The “Stadium”', hi: '“स्टेडियम”', hing: 'The “Stadium”' },
        meta: { en: 'Between citadel and lower town · open ground', hi: 'गढ़ी और निचले शहर के बीच · खुला मैदान', hing: 'Citadel/lower town ke beech · open ground' },
        body: {
          en: 'A long open space between the citadel and the lower town is nicknamed the stadium. Nothing suggests sport. It may have been a ceremonial ground, an assembly area, or simply a planned buffer. The name is modern, and the function is still open.',
          hi: 'गढ़ी और निचले शहर के बीच लंबा खुला मैदान “स्टेडियम” कहलाता है। खेल का कोई संकेत नहीं। यह अनुष्ठानिक मैदान, सभा-स्थल या केवल नियोजित खाली पट्टी हो सकता है। नाम आधुनिक है, कार्य अभी खुला है।',
          hing: 'Citadel aur lower town ke beech lamba open space “stadium” kehlata hai. Sport ka koi signal nahi. Ceremonial ground, assembly area ya planned buffer ho sakta hai. Naam modern hai, function open.'
        },
        source: 'Bisht 2015 · UNESCO 2021',
        eggNote: { en: 'A modern nickname, not an ancient fact.', hi: 'आधुनिक उपनाम, प्राचीन तथ्य नहीं।', hing: 'Modern nickname, ancient fact nahi.' }
      },
      {
        id: 'gateway-control', art: 'gate', x: 90, y: 24, egg: true,
        name: { en: 'Gateways With Bastions', hi: 'बुर्जों वाले द्वार', hing: 'Gateways with bastions' },
        meta: { en: 'Middle town · controlled entrances', hi: 'मध्य नगर · नियंत्रित प्रवेश', hing: 'Middle town · controlled entrances' },
        body: {
          en: 'Dholavira’s gateways were flanked by bastions and set into thick stone walls. They controlled movement between the citadel, middle town and lower town — evidence of planning and access management, though not necessarily of a militarised state.',
          hi: 'धोलावीरा के द्वारों के दोनों ओर बुर्ज थे और वे मोटी पत्थर की दीवारों में बने थे। वे गढ़ी, मध्य नगर और निचले नगर के बीच आवागमन नियंत्रित करते थे — नियोजन और पहुँच-प्रबंधन का प्रमाण, ज़रूरी नहीं कि सैन्य राज्य का।',
          hing: 'Dholavira ke gateways ke dono side bastions the, thick stone walls mein set. Citadel, middle town aur lower town ke beech movement control karte the — planning/access management ka evidence, zaroori nahi militarised state.'
        },
        source: 'Bisht 2015 · UNESCO 2021',
        eggNote: { en: 'Planning can look like defence.', hi: 'नियोजन रक्षा जैसा दिख सकता है।', hing: 'Planning defence jaisa lag sakta hai.' }
      },
      {
        id: 'no-river', art: 'reservoir', x: 66, y: 62, egg: true,
        name: { en: 'A City With No River', hi: 'नदी के बिना एक शहर', hing: 'A city with no river' },
        meta: { en: 'Khadir Bet · rainwater, not a river', hi: 'खदीर बेट · बारिश, नदी नहीं', hing: 'Khadir Bet · rainwater, not a river' },
        body: {
          en: 'Dholavira sits on Khadir Bet, an island of rock and scrub in the Rann of Kutch. It had no perennial river. The city lived on rainwater trapped in at least sixteen reservoirs, fed by check dams and channels from the seasonal Manhar and Mansar streams. Water security was the whole plan.',
          hi: 'धोलावीरा कच्छ के रण में खदीर बेट पर है — पत्थर और झाड़ी का द्वीप। यहाँ कोई स्थायी नदी नहीं थी। शहर बारिश के पानी पर जीता था, जो कम से कम सोलह जलाशयों में रुकता, और मौसमी मानहर-मानसर धाराओं के बाँध-नालों से आता। पूरी योजना ही जल-सुरक्षा थी।',
          hing: 'Dholavira Khadir Bet pe hai — Rann of Kutch mein rock aur scrub ka island. Koi perennial river nahi thi. City rainwater pe jeeti thi, jo 16+ reservoirs mein rukta, seasonal Manhar–Mansar streams ke check dams aur channels se aata. Poora plan hi water security tha.'
        },
        source: 'Bisht 2015 · UNESCO 2021',
        eggNote: { en: 'No river, no problem — if you build for the monsoon.', hi: 'नदी नहीं, कोई बात नहीं — बस मानसून के लिए बनाओ।', hing: 'No river, no problem — bas monsoon ke liye build karo.' }
      }
    ],
    npcs: [
      { role: 'water', x: 60, y: 56, female: true, line: { en: 'Every drop from the Mansar is counted. The tank is low, but the city is still here.', hi: 'मानसर की हर बूँद गिनी जाती है। टंकी नीची है, पर शहर अब भी यहाँ है।', hing: 'Mansar ki har boond counted hai. Tank low hai, par city abhi bhi yahan hai.' } },
      { role: 'potter', x: 74, y: 46, line: { en: 'Steatite for seals, carnelian for beads, shell for bangles. Stone for everything else.', hi: 'मुहरों के लिए स्टीटाइट, मनकों के लिए कार्नेलियन, चूड़ियों के लिए शंख। बाकी सब के लिए पत्थर।', hing: 'Seals ke liye steatite, beads ke liye carnelian, bangles ke liye shell. Baaki sab ke liye stone.' } },
      { role: 'scribe', x: 50, y: 70, line: { en: 'Ten signs, each a hand-span high. If this is not writing, it is a very expensive joke.', hi: 'दस चिह्न, हर एक बित्ते भर ऊँचा। अगर यह लेखन नहीं है, तो बहुत महँगा मज़ाक है।', hing: '10 signs, har ek hand-span high. Agar ye writing nahi hai, toh bahut mehnga joke hai.' } },
      { role: 'trader', x: 86, y: 70, line: { en: 'Lapis from the north, shell from the coast, beads from this street. The desert takes its cut.', hi: 'उत्तर से लापीस, तट से शंख, इस गली से मनके। रेगिस्तान अपना हिस्सा लेता है।', hing: 'North se lapis, coast se shell, is street se beads. Desert apna cut leta hai.' } },
      { role: 'guard', x: 64, y: 20, line: { en: 'North gate closes at dusk. The board stays where it fell — we have not learned to read it.', hi: 'उत्तरी द्वार शाम को बंद होता है। फलक वहीं रहता है जहाँ गिरा — हम उसे पढ़ना नहीं सीखे।', hing: 'North gate dusk pe band. Board wahin rehta hai jahan gira — hum padhna nahi seekhe.' } },
      { role: 'child', x: 30, y: 84, scale: 0.78, line: { en: 'The reservoir steps go down and down. I counted forty. Then I got scared.', hi: 'जलाशय की सीढ़ियाँ नीचे और नीचे जाती हैं। मैंने चालीस गिनीं। फिर डर लगा।', hing: 'Reservoir steps neeche aur neeche jaati hain. Maine 40 count ki. Phir dar lag gaya.' } }
    ],
    animals: [
      { kind: 'goat', x: 56, y: 80 }, { kind: 'bull', x: 84, y: 84 },
      { kind: 'peacock', x: 98, y: 74 }, { kind: 'dog', x: 34, y: 44 },
      { kind: 'cat', x: 76, y: 58 }
    ],
    quests: ['signboard', 'reservoir-east', 'beads'],
    questTitle: { en: 'Find the signboard, the stepwell and the bead workshops', hi: 'साइनबोर्ड, सीढ़ी-कुआँ और मनका कारशालाएँ खोजें', hing: 'Signboard, stepwell aur bead workshops dhoondo' },
    intro: {
      en: 'A stone-built city on Khadir Bet island in the Rann of Kutch, planned in three parts: citadel, middle town and lower town. Sixteen or more reservoirs and a ten-sign gateway board make it unlike any other Harappan site. It was inscribed as a UNESCO World Heritage Site in 2021.',
      hi: 'कच्छ के रण में खदीर बेट द्वीप पर पत्थरों से बना शहर — गढ़ी, मध्य नगर और निचला नगर। सोलह से अधिक जलाशय और दस चिह्नों वाला द्वार-फलक इसे अनोखा बनाते हैं। 2021 में इसे यूनेस्को विश्व धरोहर घोषित किया गया।',
      hing: 'Kutch ke Rann mein Khadir Bet island pe stone-built city — citadel, middle town aur lower town. 16+ reservoirs aur 10-sign gateway board isse unique banate hain. 2021 mein UNESCO WHS bana.'
    },
    highlights: [
      { en: '16+ reservoirs', hi: '16+ जलाशय', hing: '16+ reservoirs' },
      { en: '10-sign signboard', hi: '10-चिह्न साइनबोर्ड', hing: '10-sign signboard' },
      { en: 'Stone architecture', hi: 'पत्थर की वास्तुकला', hing: 'Stone architecture' }
    ],
    eggs: 9
  };
  IVC.CITY_ORDER.push('dholavira');
})(window.IVC);

