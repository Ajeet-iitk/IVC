/* ═══════════════════════════════════════════════════════════════
   CITY DATA — Lothal
   The dock town on the Gulf of Khambhat. Dimensions follow the
   published ASI plan; daily life is interpretive.
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  IVC.CITIES = IVC.CITIES || {};
  IVC.CITY_ORDER = IVC.CITY_ORDER || [];

  IVC.CITIES.lothal = {
    id: 'lothal',
    name: 'Lothal',
    dev: 'लोथल',
    tagline: { en: 'The dock at the edge of the sea.', hi: 'समुद्र के किनारे की गोदी।', hing: 'Samundar ke kinare ki dock.' },
    coords: '22.521°N · 72.249°E',
    region: { en: 'Bhal region, Ahmedabad district, Gujarat, India', hi: 'भाल क्षेत्र, अहमदाबाद ज़िला, गुजरात, भारत', hing: 'Bhal, Ahmedabad, Gujarat' },
    period: { en: 'c. 2400–1900 BCE', hi: 'लगभग 2400–1900 ई.पू.', hing: 'c. 2400–1900 BCE' },
    discovered: { en: 'Found 1954 · excavated 1955–1960', hi: '1954 में मिला · 1955–1960 तक उत्खनन', hing: '1954 discovery · 1955–60 excavation' },
    unesco: false,
    palette: 'kutch',
    size: { w: 132, h: 100 },
    spawn: { x: 56, y: 52 },
    citadel: { x: 12, y: 20, w: 24, h: 32, label: { en: 'Acropolis', hi: 'गढ़ी', hing: 'Acropolis' } },
    town: { x: 36, y: 14, w: 58, h: 76 },
    river: null,
    channels: [
      { x: 104, y: 0, w: 8, h: 36 },
      { x: 96, y: 36, w: 24, h: 34 }
    ],
    streetsX: [
      { x: 40, w: 3, main: true }, { x: 54, w: 2 }, { x: 68, w: 3, main: true },
      { x: 82, w: 2 }
    ],
    streetsY: [
      { y: 18, h: 2 }, { y: 34, h: 3, main: true }, { y: 52, h: 2 },
      { y: 68, h: 3, main: true }, { y: 82, h: 2 }
    ],
    areas: [
      { x: 12, y: 20, w: 24, h: 32, kind: 'citadel' },
      { x: 14, y: 66, w: 16, h: 12, kind: 'cemetery' },
      { x: 36, y: 14, w: 58, h: 76, kind: 'town' }
    ],
    zones: [
      { x: 94, y: 32, w: 28, h: 40, label: { en: 'Dockyard', hi: 'गोदी', hing: 'Dockyard' } },
      { x: 12, y: 18, w: 24, h: 34, label: { en: 'Acropolis', hi: 'गढ़ी', hing: 'Acropolis' } },
      { x: 38, y: 14, w: 56, h: 76, label: { en: 'Lower Town', hi: 'निचला शहर', hing: 'Lower Town' } },
      { x: 14, y: 64, w: 16, h: 14, label: { en: 'Cemetery', hi: 'कब्रिस्तान', hing: 'Cemetery' } }
    ],
    monuments: [
      {
        id: 'dock', type: 'dock', x: 96, y: 34, w: 24, h: 36,
        name: { en: 'The Dock Basin', hi: 'गोदी का हौज़', hing: 'The Dock Basin' },
        meta: { en: 'East flank · about 215 × 35 m', hi: 'पूर्वी किनारा · लगभग 215 × 35 मी', hing: 'East flank · ~215 × 35 m' },
        body: {
          en: 'A trapezoidal basin of kiln-fired brick, roughly 215 m long and 35 m wide, with a 7 m inlet in the north and a sluice gate in the south. Marine foraminifera, salt and gypsum crystals show that sea water once filled it. Some archaeologists read it as a dock; others argue it was primarily an irrigation tank. Either way, it is the most famous waterwork at Lothal.',
          hi: 'पकी ईंटों का चतुर्भुज हौज़, लगभग 215 मी लंबा और 35 मी चौड़ा, उत्तर में 7 मी का प्रवेश और दक्षिण में जल-द्वार। समुद्री फोरामिनिफेरा, नमक और जिप्सम के क्रिस्टल बताते हैं कि इसमें समुद्री पानी भरता था। कुछ इसे गोदी मानते हैं, कुछ सिंचाई का हौज़ — दोनों ही स्थिति में यह लोथल की सबसे प्रसिद्ध जल-रचना है।',
          hing: 'Kiln-fired brick ka trapezoidal basin, ~215 m long aur 35 m wide, north mein 7 m inlet aur south mein sluice gate. Marine foraminifera, salt aur gypsum crystals batate hain ki samundar ka paani bharta tha. Kuch isse dock kehte hain, kuch irrigation tank — dono tarah se Lothal ki most famous waterwork.'
        },
        source: 'Rao 1979 · ASI · Gaur & Sundaresh 2004',
        quest: true
      },
      {
        id: 'warehouse', type: 'warehouse', x: 70, y: 42, w: 12, h: 8,
        name: { en: 'The Warehouse', hi: 'भंडारगृह', hing: 'The Warehouse' },
        meta: { en: 'Near the dock · 64 mud-brick blocks', hi: 'गोदी के पास · 64 मिट्टी-ईंट मंच', hing: 'Dock ke paas · 64 mud-brick blocks' },
        body: {
          en: 'A raised storehouse on a 3.5 m mud-brick podium, once carried on sixty-four cubical blocks with narrow vent passages between them. A ramp ran down to the dock so cargo could be moved straight from boat to storeroom. Floods destroyed all but twelve of the blocks.',
          hi: '3.5 मी मिट्टी-ईंट के चबूतरे पर बना ऊँचा भंडार, जो चौंसठ घनाकार खंडों पर टिका था और उनके बीच हवा की पतली नालियाँ थीं। गोदी तक ढलान थी ताकि माल सीधे नाव से भंडार में जाए। बाढ़ ने बारह के अलावा सब खंड तोड़ दिए।',
          hing: '3.5 m mud-brick podium pe raised storehouse, 64 cubical blocks pe, beech mein narrow vent passages. Dock tak ramp tha — cargo direct boat se storeroom. Floods ne 12 ke alawa sab blocks tod diye.'
        },
        source: 'Rao 1979 · ASI',
        quest: true
      },
      {
        id: 'acropolis', type: 'acropolis', x: 14, y: 22, w: 18, h: 24,
        name: { en: 'The Acropolis', hi: 'गढ़ी', hing: 'The Acropolis' },
        meta: { en: 'West mound · paved baths and drains', hi: 'पश्चिमी टीला · पक्के स्नान और नालियाँ', hing: 'West mound · paved baths + drains' },
        body: {
          en: 'The raised acropolis held the town’s ruling households, a paved bathing platform, brick drains and a well. Its high position protected it from the floods that repeatedly covered the lower town, and it overlooked both the warehouse and the dock.',
          hi: 'ऊँची गढ़ी में शासक परिवार, पक्का स्नान-मंच, ईंट की नालियाँ और एक कुआँ था। ऊँचाई इसे उन बाढ़ों से बचाती थी जो निचले शहर को बार-बार डुबोती थीं, और यहाँ से भंडार व गोदी दोनों दिखते थे।',
          hing: 'Raised acropolis mein ruling households, paved bathing platform, brick drains aur ek well. Height floods se bachati thi, aur yahan se warehouse + dock dono dikhte the.'
        },
        source: 'Rao 1979 · Kenoyer 1998'
      },
      {
        id: 'acropolis-well', type: 'well', x: 20, y: 28, w: 2, h: 2,
        name: { en: 'Acropolis Well', hi: 'गढ़ी का कुआँ', hing: 'Acropolis Well' },
        meta: { en: 'Potable water · brick-lined shaft', hi: 'पीने का पानी · ईंट की परत', hing: 'Potable water · brick-lined shaft' },
        body: {
          en: 'One of only two wells known at Lothal. Its position inside the acropolis, beside the baths and the warehouse, suggests that clean water was carefully controlled in the town’s administrative quarter.',
          hi: 'लोथल के केवल दो ज्ञात कुओं में से एक। गढ़ी के भीतर, स्नान और भंडार के पास इसकी स्थिति बताती है कि शहर के प्रशासनिक हिस्से में स्वच्छ पानी पर सख्त नियंत्रण था।',
          hing: 'Lothal ke sirf do known wells mein se ek. Acropolis ke andar, baths aur warehouse ke paas — matlab admin quarter mein clean paani controlled tha.'
        },
        source: 'Rao 1979'
      },
      {
        id: 'bath-platform', type: 'bath', x: 24, y: 36, w: 6, h: 5,
        name: { en: 'Paved Bathing Platform', hi: 'पक्का स्नान-मंच', hing: 'Paved Bathing Platform' },
        meta: { en: 'Acropolis · brick paving and drain', hi: 'गढ़ी · ईंट का फर्श और नाली', hing: 'Acropolis · brick paving + drain' },
        body: {
          en: 'A small brick-paved bathroom with a slope towards a drain, the kind of private water installation found in wealthier Harappan houses. Water was carried from the well; waste ran into the street drain outside.',
          hi: 'नाली की ओर ढलान वाला छोटा पक्का स्नानागार, जैसा संपन्न हड़प्पाई घरों में मिलता है। पानी कुएँ से लाया जाता और गंदा पानी बाहर की सड़क-नाली में जाता।',
          hing: 'Chhota brick-paved bathroom, drain ki taraf slope — wealthy Harappan houses jaisa. Paani well se, waste bahar street drain mein.'
        },
        source: 'Rao 1979'
      },
      {
        id: 'market', type: 'market', x: 56, y: 22, w: 10, h: 6,
        name: { en: 'The Marketplace', hi: 'बाज़ार', hing: 'The Marketplace' },
        meta: { en: 'Main street · shops and workshops', hi: 'मुख्य गली · दुकानें और कार्यशालाएँ', hing: 'Main street · shops + workshops' },
        body: {
          en: 'Lothal’s north–south arterial street was lined with shops and workshops. Copper tools, chert blades, beads, shell inlay and standard weights moved through here — a small port plugged into a network reaching Mesopotamia and the Gulf.',
          hi: 'लोथल की उत्तर–दक्षिण मुख्य गली के दोनों ओर दुकानें और कार्यशालाएँ थीं। यहाँ से ताँबे के औज़ार, चर्ट ब्लेड, मनके, शंख जड़ाई और मानक बाट गुज़रते थे — मेसोपोटामिया और खाड़ी तक फैला छोटा बंदरगाह।',
          hing: 'Lothal ki north–south main street pe shops + workshops. Copper tools, chert blades, beads, shell inlay aur standard weights yahan se jaate the — Mesopotamia/Gulf tak network.'
        },
        source: 'Rao 1979 · Possehl 2002'
      },
      {
        id: 'bead-workshop', type: 'workshop', x: 46, y: 62, w: 8, h: 6,
        name: { en: 'Bead Factory', hi: 'मनका कारखाना', hing: 'Bead Factory' },
        meta: { en: 'Lower town · ten rooms and a courtyard', hi: 'निचला शहर · दस कमरे और आँगन', hing: 'Lower town · 10 rooms + courtyard' },
        body: {
          en: 'A bead-making complex with ten small rooms around a large working courtyard. Carnelian was heated, chipped, drilled with stone bits and polished; the finished beads went to Mesopotamia, where texts call the source Meluhha.',
          hi: 'बड़े कार्य-आँगन के चारों ओर दस छोटे कमरों वाला मनका-निर्माण परिसर। कार्नेलियन को गर्म, तराशा, पत्थर की नोक से छिद्रित और पॉलिश किया जाता था; तैयार मनके मेसोपोटामिया जाते, जहाँ स्रोत को मेलुहा कहा गया।',
          hing: 'Bade courtyard ke around 10 chhote rooms wala bead complex. Carnelian heat, chip, stone bits se drill aur polish hota tha; finished beads Mesopotamia jaate, jahan source ko Meluhha kaha gaya.'
        },
        source: 'Rao 1979 · Kenoyer 1998',
        quest: true
      },
      {
        id: 'fire-altars', type: 'altars', x: 24, y: 52, w: 6, h: 5,
        name: { en: 'Fire Altars', hi: 'अग्नि वेदियाँ', hing: 'Fire Altars' },
        meta: { en: 'Acropolis · small brick shrines', hi: 'गढ़ी · छोटी ईंट वेदियाँ', hing: 'Acropolis · small brick shrines' },
        body: {
          en: 'Small brick altars with ash and charcoal, sometimes interpreted as places of ritual fire. Their meaning is debated: they may be domestic shrines, craft hearths, or something else. They remind us that Lothal’s religion is inferred from spaces, not texts.',
          hi: 'राख और कोयले वाली छोटी ईंट वेदियाँ, जिन्हें कभी-कभी अनुष्ठानिक अग्नि का स्थान माना जाता है। अर्थ पर बहस है: घरेलू देवस्थान, कारीगरी की भट्टी या कुछ और। ये याद दिलाती हैं कि लोथल का धर्म पाठों से नहीं, जगहों से अनुमानित है।',
          hing: 'Ash aur charcoal wali chhoti brick altars, kabhi ritual fire ke liye maani jaati hain. Meaning debated: domestic shrine, craft hearth ya kuch aur. Matlab Lothal ka religion texts se nahi, spaces se inferred hai.'
        },
        source: 'Rao 1979 · Possehl 2002'
      },
      {
        id: 'cemetery', type: 'cemetery', x: 14, y: 66, w: 16, h: 12,
        name: { en: 'Lothal Cemetery', hi: 'लोथल कब्रिस्तान', hing: 'Lothal Cemetery' },
        meta: { en: 'South-west · simple burials', hi: 'दक्षिण-पश्चिम · साधारण दफ़न', hing: 'South-west · simple burials' },
        body: {
          en: 'The cemetery lies away from the living town, with graves containing pots, ornaments and occasional copper objects. As at Harappa, the differences in grave goods are modest — wealth was expressed in life and craft more than in death.',
          hi: 'कब्रिस्तान आबादी से दूर है; कब्रों में बर्तन, आभूषण और कभी-कभी ताँबे की वस्तुएँ मिलीं। हड़प्पा की तरह कब्र-सामग्री में अंतर कम है — संपत्ति जीवन और कारीगरी में दिखती थी, मृत्यु में कम।',
          hing: 'Cemetery living town se door; graves mein pots, ornaments aur kabhi copper objects. Harappa jaisa — grave goods mein difference kam, wealth life/craft mein zyada.'
        },
        source: 'Rao 1979'
      },
      {
        id: 'dock-gate', type: 'dockgate', x: 100, y: 30, w: 12, h: 4,
        name: { en: 'Sluice Gate', hi: 'जल-द्वार', hing: 'Sluice Gate' },
        meta: { en: 'South face · about 1 m square', hi: 'दक्षिणी सतह · लगभग 1 मी वर्ग', hing: 'South face · ~1 m square' },
        body: {
          en: 'A one-metre-square opening in the basin’s south wall, probably closed with a wooden gate. It could be opened at low tide to drain the basin, or used to control the water level while boats were loaded.',
          hi: 'हौज़ की दक्षिणी दीवार में लगभग एक मीटर वर्ग का छेद, संभवतः लकड़ी के द्वार से बंद। भाड़े के समय इसे खोलकर पानी का स्तर नियंत्रित किया जा सकता था।',
          hing: 'Basin ki south wall mein ~1 m square opening, shayad wooden gate se band. Low tide pe khol ke basin drain ya loading ke waqt level control.'
        },
        source: 'Rao 1979 · ASI'
      },
      {
        id: 'inlet', type: 'channel', x: 104, y: 8, w: 4, h: 26,
        name: { en: 'Dock Inlet', hi: 'गोदी प्रवेश', hing: 'Dock Inlet' },
        meta: { en: 'North · 7 m wide channel', hi: 'उत्तर · 7 मी चौड़ी नाली', hing: 'North · 7 m wide channel' },
        body: {
          en: 'A narrow channel connected the basin to the river or creek. Its small width is one reason some researchers doubt that ocean-going ships entered the basin; cargo may have been ferried in smaller craft from vessels moored downstream.',
          hi: 'एक संकरी नाली हौज़ को नदी या खाड़ी से जोड़ती थी। इसकी कम चौड़ाई के कारण कुछ शोधकर्ता संदेह करते हैं कि समुद्री जहाज़ हौज़ में आते थे; संभवतः बड़े जहाज़ नीचे खड़े रहते और माल छोटी नावों से लाया जाता।',
          hing: 'Narrow channel basin ko river/creek se jodta tha. Chhoti width ki wajah se kuch researchers doubt karte hain ki ocean ships basin mein aate the; bade ships neeche moor hote, cargo chhoti boats se aata.'
        },
        source: 'Rao 1979 · Leshnik 1968'
      }
    ],
    artifacts: [
      {
        id: 'gulf-seal', art: 'script-seal', x: 78, y: 44, egg: true,
        name: { en: 'Persian Gulf Seal', hi: 'फ़ारस की खाड़ी की मुहर', hing: 'Persian Gulf Seal' },
        meta: { en: 'Circular button seal · Bahrain type', hi: 'गोल बटन मुहर · बहरीन प्रकार', hing: 'Circular button seal · Bahrain type' },
        body: {
          en: 'A circular button seal of a type made around the Persian Gulf, found at Lothal. It is one of the clearest small objects linking an Indian port to Gulf traders — not proof of direct Mesopotamian rule, but evidence of a shared maritime world.',
          hi: 'फ़ारस की खाड़ी में बनने वाले प्रकार की गोल बटन मुहर, लोथल में मिली। यह भारतीय बंदरगाह को खाड़ी के व्यापारियों से जोड़ने वाली सबसे स्पष्ट छोटी वस्तुओं में है — सीधे मेसोपोटामिया के शासन का प्रमाण नहीं, पर साझा समुद्री दुनिया का।',
          hing: 'Persian Gulf type ki circular button seal, Lothal mein mili. Indian port ko Gulf traders se jodne wali clearest chhoti cheez — direct Mesopotamian rule ka proof nahi, par shared maritime world ka evidence.'
        },
        source: 'Rao 1979 · Possehl 2002',
        eggNote: { en: 'A Gulf seal in an Indian port.', hi: 'भारतीय बंदरगाह में खाड़ी की मुहर।', hing: 'Indian port mein Gulf seal.' }
      },
      {
        id: 'boat-model', art: 'boat', x: 94, y: 72,
        name: { en: 'Terracotta Boat Model', hi: 'टेराकोटा नाव मॉडल', hing: 'Terracotta Boat Model' },
        meta: { en: 'Terracotta · flat-bottomed river craft', hi: 'टेराकोटा · सपाट तल की नदी-नाव', hing: 'Terracotta · flat-bottomed river craft' },
        body: {
          en: 'Several terracotta models of boats were found near the basin. They show flat-bottomed craft with a mast and a steering oar — practical vessels for creeks and river mouths, not the great sea-going ships of later Indian Ocean trade.',
          hi: 'हौज़ के पास मिट्टी की कई नाव-मूर्तियाँ मिलीं। इनमें सपाट तल, मस्तूल और पतवार-डंडा दिखता है — खाड़ियों और नदी-मुखों के लिए व्यावहारिक नावें, बाद के हिंद महासागर व्यापार के बड़े जहाज़ नहीं।',
          hing: 'Basin ke paas kai terracotta boat models mile. Flat bottom, mast aur steering oar — creeks/river mouths ke practical craft, later Indian Ocean ke bade ships nahi.'
        },
        source: 'Rao 1979'
      },
      {
        id: 'rice', art: 'rice', x: 52, y: 72, egg: true,
        name: { en: 'Rice Husks', hi: 'चावल की भूसी', hing: 'Rice Husks' },
        meta: { en: 'Bhal region · early rice cultivation', hi: 'भाल क्षेत्र · प्रारंभिक चावल खेती', hing: 'Bhal region · early rice cultivation' },
        body: {
          en: 'Rice husks and impressions at Lothal are among the earliest evidence for rice in this part of western India. The Bhal’s wet, tidal fields could support it alongside cotton and pulses — a reminder that Harappan farming was not only wheat and barley.',
          hi: 'लोथल में चावल की भूसी और छापें पश्चिमी भारत के इस हिस्से में चावल के शुरुआती प्रमाणों में हैं। भाल के गीले, ज्वारीय खेत कपास और दालों के साथ इसे भी सँभाल सकते थे — यानी हड़प्पाई खेती केवल गेहूँ-जौ नहीं थी।',
          hing: 'Lothal mein rice husks/impressions western India ke earliest rice evidence mein. Bhal ke wet tidal fields cotton/pulses ke saath rice bhi de sakte the — Harappan farming sirf wheat-barley nahi tha.'
        },
        source: 'Rao 1979 · Fuller 2011',
        eggNote: { en: 'Rice, not just wheat and barley.', hi: 'सिर्फ़ गेहूँ-जौ नहीं, चावल भी।', hing: 'Sirf wheat-barley nahi, rice bhi.' }
      },
      {
        id: 'carnelian', art: 'beads', x: 44, y: 60,
        name: { en: 'Carnelian Beads', hi: 'कार्नेलियन मनके', hing: 'Carnelian Beads' },
        meta: { en: 'Gujarat · heated, drilled, polished', hi: 'गुजरात · तपाए, छिद्रित, पॉलिश', hing: 'Gujarat · heated, drilled, polished' },
        body: {
          en: 'Long carnelian beads were a Lothal speciality. The stone was heated to deepen its red colour, chipped to shape, drilled from both ends with stone bits, and polished with emery. Broken beads and drill bits in the workshop show the whole sequence.',
          hi: 'लंबे कार्नेलियन मनके लोथल की खासियत थे। पत्थर को गर्म करके लाल रंग गहराया जाता, तराशा जाता, दोनों ओर से पत्थर की नोक से छिद्रित और एमरी से पॉलिश किया जाता। टूटे मनके और ड्रिल बिट्स पूरी प्रक्रिया दिखाते हैं।',
          hing: 'Long carnelian beads Lothal ki speciality. Stone heat karke red colour deep, chip, dono side se stone bits drill, emery polish. Broken beads + drill bits se poori process dikhti hai.'
        },
        source: 'Kenoyer 1998 · Rao 1979'
      },
      {
        id: 'weight', art: 'weights', x: 68, y: 50,
        name: { en: 'Standard Weight', hi: 'मानक बाट', hing: 'Standard Weight' },
        meta: { en: 'Chert · binary series', hi: 'चर्ट · द्विआधारी श्रेणी', hing: 'Chert · binary series' },
        body: {
          en: 'A chert weight of the standard Indus series, found among the shops. The same binary system — 1, 2, 4, 8, 16, 32, 64 — was used from Gujarat to Afghanistan, which is how a port could trust a trader from a thousand kilometres away.',
          hi: 'दुकानों के बीच मिला मानक सिंधु श्रेणी का चर्ट बाट। वही द्विआधारी प्रणाली — 1, 2, 4, 8, 16, 32, 64 — गुजरात से अफ़ग़ानिस्तान तक थी, इसी से बंदरगाह हज़ार किलोमीटर दूर के व्यापारी पर भरोसा कर सकता था।',
          hing: 'Shops ke beech mila standard Indus series ka chert weight. Wahi binary system — 1,2,4,8,16,32,64 — Gujarat se Afghanistan tak; isi se port 1000 km door ke trader pe trust kar sakta tha.'
        },
        source: 'Hemmy 1931 · Rao 1979'
      },
      {
        id: 'fire-altar', art: 'altar', x: 27, y: 54, egg: true,
        name: { en: 'Altar with Ash', hi: 'राख वाली वेदी', hing: 'Altar with Ash' },
        meta: { en: 'Acropolis · ash and charcoal', hi: 'गढ़ी · राख और कोयला', hing: 'Acropolis · ash + charcoal' },
        body: {
          en: 'A small brick altar containing ash and charcoal. Similar structures at Kalibangan and Lothal are often called fire altars, but without texts we cannot know what was burned or to whom. The interpretation is plausible, not certain.',
          hi: 'राख और कोयले से भरी छोटी ईंट वेदी। कालीबंगा और लोथल की ऐसी रचनाओं को अक्सर अग्नि वेदी कहा जाता है, पर बिना पाठों के हम नहीं जान सकते कि क्या जलाया जाता या किसके लिए। व्याख्या संभावित है, निश्चित नहीं।',
          hing: 'Ash + charcoal wali chhoti brick altar. Kalibangan/Lothal ki aisi structures ko fire altar kaha jata hai, par texts ke bina nahi pata kya burn hota ya kis ke liye. Interpretation plausible, certain nahi.'
        },
        source: 'Rao 1979 · Possehl 2002',
        eggNote: { en: 'A ritual reading, not a certainty.', hi: 'अनुष्ठान की व्याख्या, निश्चितता नहीं।', hing: 'Ritual reading, certainty nahi.' }
      },
      {
        id: 'gameboard', art: 'gameboard', x: 62, y: 66,
        name: { en: 'Game Board', hi: 'खेल पट्ट', hing: 'Game Board' },
        meta: { en: 'Terracotta · grid of squares', hi: 'टेराकोटा · वर्गों का जाल', hing: 'Terracotta · grid of squares' },
        body: {
          en: 'A grid of small squares scratched into terracotta, probably a board game. Harappan dice are cubic with opposite faces adding to seven, so board games and gambling were part of ordinary life long before the printed board.',
          hi: 'टेराकोटा पर खींचा गया छोटे वर्गों का जाल, संभवतः बोर्ड गेम। हड़प्पाई पासे घनाकार हैं और विपरीत फलकों का योग सात — यानी बोर्ड गेम और जुआ छपे बोर्ड से बहुत पहले रोज़मर्रा का हिस्सा थे।',
          hing: 'Terracotta pe scratched squares ka grid, probably board game. Harappan dice cubic, opposite faces = 7 — board games/gambling printed board se bahut pehle daily life ka part the.'
        },
        source: 'Rao 1979'
      },
      {
        id: 'fishhook', art: 'fishhook', x: 88, y: 78,
        name: { en: 'Copper Fish-hook', hi: 'ताँबे का मछली-काँटा', hing: 'Copper Fish-hook' },
        meta: { en: 'Copper · coastal diet', hi: 'ताँबा · तटीय भोजन', hing: 'Copper · coastal diet' },
        body: {
          en: 'A copper fish-hook from a town that lived on a tidal creek. Fish, shellfish and marine turtles supplemented grain and pulses; the Gulf of Khambhat’s fisheries were part of Lothal’s economy as much as its docks.',
          hi: 'ज्वारीय खाड़ी पर बसे शहर से ताँबे का मछली-काँटा। मछली, शंख-सीप और समुद्री कछुए अनाज-दालों के साथ भोजन में थे; खंभात की खाड़ी की मछली पकड़ना लोथल की अर्थव्यवस्था का उतना ही हिस्सा था जितनी गोदी।',
          hing: 'Tidal creek pe base town se copper fish-hook. Fish, shellfish aur sea turtles grain/pulses ke saath; Khambhat fisheries Lothal economy ka utna hi part thi jitni docks.'
        },
        source: 'Rao 1979'
      },
      {
        id: 'dock-controversy', art: 'dock', x: 108, y: 50, egg: true,
        name: { en: 'The “Dock” Debate', hi: '“गोदी” की बहस', hing: 'The “Dock” Debate' },
        meta: { en: 'Interpretation · dock or tank?', hi: 'व्याख्या · गोदी या हौज़?', hing: 'Interpretation · dock or tank?' },
        body: {
          en: 'Not every archaeologist accepts the dockyard label. Leshnik (1968) and Yule (1982) argued that the inlet was too shallow for sea-going ships and that the basin was mainly an irrigation tank. The marine microfossils support sea water; the debate is about how the basin was used, not whether it held water.',
          hi: 'हर पुरातत्वविद् गोदी के नाम को नहीं मानते। लेशनिक (1968) और यूल (1982) ने कहा कि प्रवेश समुद्री जहाज़ों के लिए उथला था और हौज़ मुख्यतः सिंचाई का टैंक था। समुद्री सूक्ष्म-जीवाश्म समुद्री पानी का समर्थन करते हैं; बहस इस पर है कि हौज़ का उपयोग कैसे होता था, पानी था या नहीं, इस पर नहीं।',
          hing: 'Sab archaeologists dockyard label nahi maante. Leshnik (1968) aur Yule (1982) ne kaha inlet sea ships ke liye shallow tha aur basin mainly irrigation tank. Marine microfossils sea water support karte hain; debate use pe hai, paani tha ya nahi pe nahi.'
        },
        source: 'Leshnik 1968 · Yule 1982 · Gaur & Sundaresh 2004',
        eggNote: { en: 'Even famous docks have footnotes.', hi: 'मशहूर गोदी के भी फ़ुटनोट होते हैं।', hing: 'Famous docks ke bhi footnotes hote hain.' }
      },
      {
        id: 'flood-layer', art: 'brick', x: 30, y: 74, egg: true,
        name: { en: 'Flood Silt Layer', hi: 'बाढ़ की गाद परत', hing: 'Flood Silt Layer' },
        meta: { en: 'Stratigraphy · repeated flooding', hi: 'स्तर-विज्ञान · बार-बार बाढ़', hing: 'Stratigraphy · repeated flooding' },
        body: {
          en: 'Layers of silt separate rebuilt floors at Lothal. The town was flooded repeatedly, and each time the inhabitants raised the floor and repaired the drains. The final blow was not one flood but a shift in the river that cut the dock off from the sea.',
          hi: 'लोथल में गाद की परतें फिर से बने फर्शों को अलग करती हैं। शहर बार-बार डूबा, और हर बार लोग फर्श ऊँचा करके नालियाँ ठीक करते रहे। अंतिम चोट एक बाढ़ नहीं, नदी का मुड़ जाना था जिसने गोदी को समुद्र से काट दिया।',
          hing: 'Lothal mein silt layers rebuilt floors ko alag karti hain. Town baar-baar flooded, har baar log floor raise karke drains repair karte rahe. Final blow ek flood nahi, river ka shift tha jo dock ko sea se cut kar gaya.'
        },
        source: 'Rao 1979 · ASI',
        eggNote: { en: 'Resilience, then a river shift.', hi: 'लचीलापन, फिर नदी का मोड़।', hing: 'Resilience, phir river shift.' }
      },
      {
        id: 'tidal-sluice', art: 'gate', x: 100, y: 34, egg: true,
        name: { en: 'Tidal Engineering', hi: 'ज्वारीय अभियांत्रिकी', hing: 'Tidal Engineering' },
        meta: { en: 'Gulf of Khambhat · high tidal range', hi: 'खंभात की खाड़ी · ऊँचा ज्वार', hing: 'Gulf of Khambhat · high tidal range' },
        body: {
          en: 'The Gulf of Khambhat has one of the highest tidal ranges in the world. Lothal’s sluice gate and inlet may have been designed to use the tide to float boats in and out, a clever solution later echoed in historic Gujarat ports.',
          hi: 'खंभात की खाड़ी में दुनिया के सबसे ऊँचे ज्वारों में से एक आता है। लोथल का जल-द्वार और प्रवेश संभवतः ज्वार से नावें अंदर-बाहर करने के लिए बने थे — बाद के गुजराती बंदरगाहों में मिलता ऐसा ही उपाय।',
          hing: 'Gulf of Khambhat mein duniya ke highest tidal ranges mein se ek. Lothal ka sluice gate + inlet shayad tide se boats in/out karne ke liye the — later Gujarati ports mein similar solution.'
        },
        source: 'Rao 1979 · ASI',
        eggNote: { en: 'The tide did the heavy lifting.', hi: 'भारी काम ज्वार ने किया।', hing: 'Heavy lifting tide ne kiya.' }
      },
      {
        id: 'bangle', art: 'bangle', x: 36, y: 28,
        name: { en: 'Shell Bangle', hi: 'शंख की चूड़ी', hing: 'Shell Bangle' },
        meta: { en: 'Shell · everyday ornament', hi: 'शंख · रोज़मर्रा का आभूषण', hing: 'Shell · everyday ornament' },
        body: {
          en: 'Bangles of shell and copper are common at Harappan sites. They were worn by women and sometimes by men, and their manufacture from local shell was another small craft that connected households to wider trade.',
          hi: 'शंख और ताँबे की चूड़ियाँ हड़प्पाई स्थलों पर आम हैं। इन्हें स्त्रियाँ और कभी-कभी पुरुष भी पहनते थे; स्थानीय शंख से इनका निर्माण एक और छोटा कारीगरी-तंत्र था जो घरों को व्यापार से जोड़ता।',
          hing: 'Shell aur copper bangles Harappan sites pe common. Women aur kabhi men bhi pehente the; local shell se manufacturing ek aur small craft tha jo households ko trade se jodta.'
        },
        source: 'Kenoyer 1998'
      }
    ],
    npcs: [
      { role: 'boatman', x: 98, y: 74, line: { en: 'Wait for the tide. The basin is shallow at low water — that is when we load.', hi: 'ज्वार का इंतज़ार करो। भाटे में हौज़ उथला होता है — तभी हम माल चढ़ाते हैं।', hing: 'Tide ka wait karo. Low water mein basin shallow — tabhi load karte hain.' } },
      { role: 'beadmaker', x: 48, y: 64, female: true, line: { en: 'Heat the carnelian slowly. Rush it and the bead splits at the drill hole.', hi: 'कार्नेलियन को धीरे गर्म करो। जल्दबाज़ी में मनका छेद पर फट जाता है।', hing: 'Carnelian ko slowly heat karo. Jaldi mein bead drill hole pe split ho jaata hai.' } },
      { role: 'trader', x: 60, y: 24, line: { en: 'A Gulf seal, a standard weight and a good wind. That is all a port really needs.', hi: 'खाड़ी की मुहर, मानक बाट और अच्छी हवा। बंदरगाह को इससे ज़्यादा कुछ नहीं चाहिए।', hing: 'Gulf seal, standard weight aur good wind. Port ko isse zyada kuch nahi chahiye.' } },
      { role: 'potter', x: 74, y: 60, line: { en: 'Jars for grain, jars for water, jars for the boat. The river takes them all.', hi: 'अनाज के मटके, पानी के मटके, नाव के मटके। नदी सब ले जाती है।', hing: 'Grain ke jars, paani ke jars, boat ke jars. River sab le jaati hai.' } },
      { role: 'water', x: 22, y: 32, female: true, line: { en: 'The acropolis well is clean. The dock water is not for drinking — remember that.', hi: 'गढ़ी का कुआँ साफ़ है। गोदी का पानी पीने का नहीं — याद रखना।', hing: 'Acropolis well clean hai. Dock ka paani drinking ke liye nahi — yaad rakhna.' } },
      { role: 'child', x: 58, y: 86, scale: 0.78, line: { en: 'I saw a boat with a sail! It went out to the big water and came back with a jar.', hi: 'मैंने पाल वाली नाव देखी! वह बड़े पानी तक गई और मटका लेकर लौटी।', hing: 'Maine sail wali boat dekhi! Wo bade paani tak gayi aur jar leke wapas aayi.' } }
    ],
    animals: [
      { kind: 'dog', x: 82, y: 56 }, { kind: 'cat', x: 44, y: 48 },
      { kind: 'bull', x: 72, y: 78 }, { kind: 'goat', x: 32, y: 84 },
      { kind: 'peacock', x: 88, y: 20 }
    ],
    quests: ['dock', 'warehouse', 'bead-workshop'],
    questTitle: { en: 'Find the dock, the warehouse and the bead factory', hi: 'गोदी, भंडार और मनका कारखाना खोजें', hing: 'Dock, warehouse aur bead factory dhoondo' },
    intro: {
      en: 'Lothal is the port at the southern edge of the Indus world: a small acropolis, a lower town of bead-makers and merchants, and a great brick basin that may be the world’s earliest dock. Walk the wharf, climb the acropolis, and watch the tide turn in the Gulf of Khambhat.',
      hi: 'लोथल सिंधु दुनिया के दक्षिणी किनारे का बंदरगाह है: छोटी गढ़ी, मनका-कारीगरों और व्यापारियों का निचला शहर, और ईंटों का विशाल हौज़ जो दुनिया की सबसे पुरानी गोदी हो सकता है। घाट पर चलिए, गढ़ी चढ़िए, और खंभात की खाड़ी का ज्वार देखिए।',
      hing: 'Lothal Indus world ke southern edge ka port: chhoti acropolis, bead-makers/merchants ka lower town, aur brick ka bada basin jo duniya ki earliest dock ho sakta hai. Wharf pe chalo, acropolis chadho, aur Khambhat ka tide dekho.'
    },
    highlights: [
      { en: 'Dock basin · 215 × 35 m', hi: 'गोदी हौज़ · 215 × 35 मी', hing: 'Dock basin · 215 × 35 m' },
      { en: 'Bead factory', hi: 'मनका कारखाना', hing: 'Bead factory' },
      { en: 'Persian Gulf seal', hi: 'फ़ारस की खाड़ी की मुहर', hing: 'Persian Gulf seal' }
    ],
    eggs: 6
  };
  IVC.CITY_ORDER.push('lothal');
})(window.IVC);
