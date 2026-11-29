/* ═══════════════════════════════════════════════════════════════
   SUBCONTINENT SITES — coordinates from published sources
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  const SITES = [
    {
      id: 'harappa', name: 'Harappa', dev: 'हड़प्पा', lat: 30.629, lon: 72.864,
      region: 'Sahiwal, Punjab', country: 'Pakistan', period: 'c. 3300–1300 BCE',
      type: 'city', major: true, city: 'harappa', tags: ['Type site', 'Ravi river', 'Granaries'],
      desc: {
        en: 'The type site of the civilisation, on the old course of the Ravi. Its citadel mound held twelve granary chambers in two rows, circular working platforms and a cemetery of about fifty burials (R-37).',
        hi: 'सभ्यता का प्रतिनिधि स्थल, रावी के पुराने मार्ग पर। इसकी गढ़ी में दो पंक्तियों में बारह अन्नागार, गोल कार्य-मंच और लगभग पचास कब्रों वाला आर-37 कब्रिस्तान था।',
        hing: 'Civilisation ka type site, Ravi ke purane route pe. Citadel pe 12 granary chambers, circular working platforms aur ~50 graves wala Cemetery R-37 tha.'
      }
    },
    {
      id: 'mohenjodaro', name: 'Mohenjo-daro', dev: 'मोहनजोदड़ो', lat: 27.329, lon: 68.139,
      region: 'Larkana, Sindh', country: 'Pakistan', period: 'c. 2500–1700 BCE',
      type: 'city', major: true, city: 'mohenjodaro', tags: ['UNESCO 1980', 'Great Bath', '700+ wells'],
      desc: {
        en: 'The largest excavated Indus city, with a citadel on the west and a gridded lower town to the east. Its Great Bath, covered drains and more than 700 wells are the clearest evidence of Harappan hydraulic engineering.',
        hi: 'सबसे बड़ा उत्खनित सिंधु शहर — पश्चिम में गढ़ी और पूर्व में ग्रिड में बसा निचला शहर। महास्नानागार, ढकी नालियाँ और 700 से अधिक कुएँ हड़प्पा के जल-अभियांत्रिकी के सबसे स्पष्ट प्रमाण हैं।',
        hing: 'Sabse bada excavated Indus city — west mein citadel, east mein grid lower town. Great Bath, covered drains aur 700+ wells Harappan hydraulic engineering ka proof hain.'
      }
    },
    {
      id: 'dholavira', name: 'Dholavira', dev: 'धोलावीरा', lat: 23.8886, lon: 70.2136,
      region: 'Kutch, Gujarat', country: 'India', period: 'c. 3500–1450 BCE',
      type: 'city', major: true, city: 'dholavira', tags: ['UNESCO 2021', '16 reservoirs', 'Stone-built'],
      desc: {
        en: 'A stone-built city on Khadir Bet island in the Rann of Kutch, planned in three parts: citadel, middle town and lower town. Sixteen or more reservoirs and a ten-sign gateway board make it unlike any other Harappan site.',
        hi: 'कच्छ के रण में खadir बेट द्वीप पर पत्थरों से बना शहर — गढ़ी, मध्य नगर और निचला नगर। सोलह से अधिक जलाशय और दस चिह्नों वाला द्वार-फलक इसे अनोखा बनाते हैं।',
        hing: 'Kutch ke Rann mein Khadir Bet island pe stone-built city — citadel, middle town aur lower town. 16+ reservoirs aur 10-sign gateway board isse unique banate hain.'
      }
    },
    {
      id: 'rakhigarhi', name: 'Rakhigarhi', dev: 'राखीगढ़ी', lat: 29.29, lon: 76.11,
      region: 'Hisar, Haryana', country: 'India', period: 'c. 3000–1800 BCE',
      type: 'city', major: true, tags: ['Largest in India', 'DNA study'],
      desc: {
        en: 'The largest known Harappan settlement in India, spread over roughly 350 hectares across several mounds. A 2019 ancient-DNA study of one individual from its cemetery found no Steppe ancestry.',
        hi: 'भारत की सबसे बड़ी ज्ञात हड़प्पा बस्ती, कई टीलों में लगभग 350 हेक्टेयर में फैली। 2019 के प्राचीन डीएनए अध्ययन में यहाँ के एक व्यक्ति में स्टेपी वंश नहीं मिला।',
        hing: 'India ki sabse badi known Harappan settlement, ~350 hectares, kai mounds mein. 2019 DNA study mein ek individual mein Steppe ancestry nahi mili.'
      }
    },
    {
      id: 'ganweriwala', name: 'Ganweriwala', dev: 'गनेरीवाला', lat: 28.6, lon: 71.1,
      region: 'Cholistan, Punjab', country: 'Pakistan', period: 'c. 2600–1900 BCE',
      type: 'city', major: true, tags: ['Unexcavated', 'Cholistan'],
      desc: {
        en: 'One of the five largest Harappan cities, about 315 hectares, sitting on the dry bed of the Hakra in Cholistan. It has never been fully excavated, so most of its plan remains a question mark.',
        hi: 'पाँच सबसे बड़े हड़प्पा शहरों में एक, लगभग 315 हेक्टेयर, चोलिस्तान में हाकरा के सूखे तल पर। इसे पूरी तरह उत्खनित नहीं किया गया, इसलिए इसकी योजना अब भी रहस्य है।',
        hing: 'Top 5 Harappan cities mein se ek, ~315 hectares, Cholistan mein Hakra ke dry bed pe. Poora excavate nahi hua, isliye plan abhi bhi mystery hai.'
      }
    },
    {
      id: 'kalibangan', name: 'Kalibangan', dev: 'कालीबंगन', lat: 29.47, lon: 74.13,
      region: 'Hanumangarh, Rajasthan', country: 'India', period: 'c. 3500–1750 BCE',
      type: 'city', major: true, tags: ['Fire altars', 'Ploughed field'],
      desc: {
        en: 'A twin-mound town on the Ghaggar with a citadel and lower town. Excavators found rows of fire altars and the earliest known ploughed field, with furrows crossing at right angles.',
        hi: 'घग्गर पर दो टीलों वाला नगर — गढ़ी और निचला शहर। यहाँ अग्नि-वेदियों की पंक्तियाँ और अब तक का सबसे पुराना जोता हुआ खेत मिला, जिसकी क्यारियाँ समकोण पर मिलती हैं।',
        hing: 'Ghaggar pe twin-mound town. Yahan fire altars ki rows aur sabse purana ploughed field mila, jisme furrows right angles pe cross karte hain.'
      }
    },
    {
      id: 'lothal', name: 'Lothal', dev: 'लोथल', lat: 22.52, lon: 72.25,
      region: 'Ahmedabad, Gujarat', country: 'India', period: 'c. 2400–1900 BCE',
      type: 'port', major: true, coastal: true, tags: ['Dockyard', 'Bead factory'],
      desc: {
        en: 'A Gulf of Khambhat port with a large basin usually interpreted as a dockyard, linked to the Sabarmati by a channel. Its workshops produced carnelian beads, shell inlay and copper objects for overseas trade.',
        hi: 'खंभात की खाड़ी का बंदरगाह, जिसका बड़ा हौज़ आमतौर पर गोदी माना जाता है और एक नाली से साबरमती से जुड़ता है। यहाँ कार्नेलियन मनके, शंख जड़ाई और ताँबे की वस्तुएँ विदेशी व्यापार के लिए बनती थीं।',
        hing: 'Khambhat port with ek bada basin jo dockyard maana jata hai, Sabarmati se channel se juda. Yahan carnelian beads, shell inlay aur copper items export ke liye bante the.'
      }
    },
    {
      id: 'chanhudaro', name: 'Chanhudaro', dev: 'चन्हूदड़ो', lat: 26.17, lon: 68.32,
      region: 'Sindh', country: 'Pakistan', period: 'c. 2600–1900 BCE',
      type: 'town', tags: ['Bead workshops', 'Craft village'],
      desc: {
        en: 'A small, densely built craft town south of Mohenjo-daro, famous for bead, shell and metal workshops. It had no citadel — just street after street of workshops and houses.',
        hi: 'मोहनजोदड़ो के दक्षिण में छोटा, घना कारीगर नगर — मनके, शंख और धातु की कारशालाओं के लिए प्रसिद्ध। यहाँ गढ़ी नहीं थी, बस गलियों में कारशालाएँ और घर थे।',
        hing: 'Mohenjo-daro ke south mein chhota craft town, beads/shell/metal workshops ke liye famous. Citadel nahi tha — bas workshops aur ghar.'
      }
    },
    {
      id: 'sutkagendor', name: 'Sutkagen Dor', dev: 'सुत्कागेंडोर', lat: 25.51, lon: 62.49,
      region: 'Makran coast, Balochistan', country: 'Pakistan', period: 'c. 2500–1900 BCE',
      type: 'port', coastal: true, tags: ['Westernmost', 'Makran coast'],
      desc: {
        en: 'The westernmost Harappan site, a fortified coastal settlement in Makran near the Iranian border. It likely anchored the sea route toward Mesopotamia.',
        hi: 'सबसे पश्चिमी हड़प्पा स्थल, ईरानी सीमा के पास मकरान तट पर एक किलेबंद बस्ती। संभवतः यह मेसोपोटामिया की समुद्री मार्ग की पहली कड़ी थी।',
        hing: 'Sabse western Harappan site, Iran border ke paas Makran coast pe fortified settlement. Shayad Mesopotamia sea route ka anchor tha.'
      }
    },
    {
      id: 'balakot', name: 'Balakot', dev: 'बालाकोट', lat: 25.4, lon: 66.7,
      region: 'Lasbela, Balochistan', country: 'Pakistan', period: 'c. 3500–1900 BCE',
      type: 'port', coastal: true, tags: ['Shell working', 'Coastal'],
      desc: {
        en: 'A coastal settlement west of Karachi with deep pre-Harappan layers. Shell workshops here turned oyster and conch into bangles and inlay for inland cities.',
        hi: 'कराची के पश्चिम में तटीय बस्ती, गहरी पूर्व-हड़प्पा परतों के साथ। यहाँ शंख कारशालाएँ सीप और शंख से चूड़ियाँ व जड़ाई बनाती थीं।',
        hing: 'Karachi ke west mein coastal settlement, deep pre-Harappan layers ke saath. Yahan shell workshops se bangles aur inlay bante the.'
      }
    },
    {
      id: 'amri', name: 'Amri', dev: 'आमरी', lat: 26.16, lon: 67.9,
      region: 'Sindh', country: 'Pakistan', period: 'c. 3600–1900 BCE',
      type: 'town', tags: ['Pre-Harappan', 'Amri culture'],
      desc: {
        en: 'A key site for the pre-Harappan Amri culture, with mud-brick houses and painted pottery that predate the great cities by centuries.',
        hi: 'पूर्व-हड़प्पा आमरी संस्कृति का प्रमुख स्थल, मिट्टी की ईंटों के घर और चित्रित मिट्टी के बर्तन जो महानगरों से सदियों पुराने हैं।',
        hing: 'Pre-Harappan Amri culture ka key site, mud-brick houses aur painted pottery jo great cities se centuries pehle ki hai.'
      }
    },
    {
      id: 'kotdiji', name: 'Kot Diji', dev: 'कोट दीजी', lat: 27.34, lon: 68.71,
      region: 'Sindh', country: 'Pakistan', period: 'c. 3300–2600 BCE',
      type: 'town', tags: ['Early Harappan', 'Fortified'],
      desc: {
        en: 'An Early Harappan fortified settlement on the Indus, with a stone-and-mud-brick wall and a distinctive painted pottery style named after it.',
        hi: 'सिंधु पर प्रारंभिक हड़प्पा का किलेबंद स्थल, पत्थर और मिट्टी की ईंटों की दीवार और अपने नाम की विशिष्ट चित्रित मिट्टी।',
        hing: 'Early Harappan fortified site, Indus pe. Stone aur mud-brick wall, aur iske naam ki painted pottery style.'
      }
    },
    {
      id: 'mehrgarh', name: 'Mehrgarh', dev: 'मेहरगढ़', lat: 29.38, lon: 67.62,
      region: 'Kachi plain, Balochistan', country: 'Pakistan', period: 'c. 7000–2600 BCE',
      type: 'neolithic', tags: ['First farming', 'Drilled teeth'],
      desc: {
        en: 'A Neolithic settlement on the Kachi plain, among the earliest farming villages in South Asia. Eleven drilled teeth from its burials are the oldest known evidence of dentistry, c. 7000 BCE.',
        hi: 'कच्ची के मैदान में नवपाषाण बस्ती, दक्षिण एशिया के सबसे पुराने कृषि गाँवों में एक। यहाँ की कब्रों से मिले ग्यारह छिद्रित दाँत लगभग 7000 ई.पू. के, दंतचिकित्सा के सबसे पुराने प्रमाण हैं।',
        hing: 'Kachi plain ki Neolithic basti, South Asia ke earliest farming villages mein se ek. Yahan ke 11 drilled teeth ~7000 BCE ke, dentistry ka oldest evidence.'
      }
    },
    {
      id: 'bhirrana', name: 'Bhirrana', dev: 'भिरड़ाना', lat: 29.55, lon: 75.85,
      region: 'Fatehabad, Haryana', country: 'India', period: 'c. 7500?–1800 BCE',
      type: 'town', tags: ['Earliest levels', 'Hakra ware'],
      desc: {
        en: 'A mound in Haryana with Hakra ware levels claimed to begin as early as the eighth millennium BCE — a dating still debated — and a continuous sequence into the mature Harappan.',
        hi: 'हरियाणा का टीला, जिसकी हाकरा संस्कृति की परतें आठवीं सहस्राब्दी ई.पू. तक बताई जाती हैं — तिथि पर विवाद है — और परंपरा परिपक्व हड़प्पा तक चलती है।',
        hing: 'Haryana ka mound, Hakra ware levels 8th millennium BCE tak claim kiye jaate hain — dating debated hai — aur sequence mature Harappan tak chalta hai.'
      }
    },
    {
      id: 'banawali', name: 'Banawali', dev: 'बनावली', lat: 29.6, lon: 75.39,
      region: 'Fatehabad, Haryana', country: 'India', period: 'c. 2600–1900 BCE',
      type: 'town', tags: ['Citadel & lower town'],
      desc: {
        en: 'A walled Harappan town in Haryana with a citadel and lower town, and a street plan that bends around earlier occupation layers rather than following a perfect grid.',
        hi: 'हरियाणा का किलेबंद हड़प्पा नगर — गढ़ी और निचला शहर। इसकी गलियाँ सही ग्रिड के बजाय पुरानी परतों के इर्द-गिर्द मुड़ती हैं।',
        hing: 'Haryana ka walled Harappan town, citadel + lower town. Streets perfect grid nahi, purani layers ke around bend karti hain.'
      }
    },
    {
      id: 'ropar', name: 'Ropar (Rupnagar)', dev: 'रोपड़', lat: 30.97, lon: 76.53,
      region: 'Rupnagar, Punjab', country: 'India', period: 'c. 2600–1800 BCE',
      type: 'town', tags: ['First excavated in India', 'Sutlej'],
      desc: {
        en: 'A Harappan settlement on the Sutlej, and the first Indus site excavated in independent India, in 1953. A dog buried with a human and a copper mirror are among its notable finds.',
        hi: 'सतलुज पर हड़प्पा बस्ती, और स्वतंत्र भारत में 1953 में उत्खनित पहला सिंधु स्थल। मनुष्य के साथ दबाया कुत्ता और ताँबे का दर्पण यहाँ की उल्लेखनीय खोजें हैं।',
        hing: 'Sutlej pe Harappan settlement, aur independent India ka pehla excavated Indus site (1953). Human ke saath buried dog aur copper mirror notable finds hain.'
      }
    },
    {
      id: 'alamgirpur', name: 'Alamgirpur', dev: 'आलमगीरपुर', lat: 28.99, lon: 77.48,
      region: 'Meerut, Uttar Pradesh', country: 'India', period: 'c. 2600–1800 BCE',
      type: 'village', tags: ['Easternmost', 'Ganga-Yamuna doab'],
      desc: {
        en: 'The easternmost Harappan site, a small settlement in the Ganga–Yamuna doab. Its pottery shows the civilisation reaching the edge of the Ganges plain.',
        hi: 'सबसे पूर्वी हड़प्पा स्थल, गंगा–यमुना दोआब में छोटी बस्ती। इसकी मिट्टी दिखाती है कि सभ्यता गंगा के मैदान की सीमा तक पहुँची।',
        hing: 'Sabse eastern Harappan site, Ganga–Yamuna doab mein chhota settlement. Pottery batati hai civilisation Ganges plain ke edge tak pahunchi.'
      }
    },
    {
      id: 'daimabad', name: 'Daimabad', dev: 'दायमाबाद', lat: 19.52, lon: 74.7,
      region: 'Ahmednagar, Maharashtra', country: 'India', period: 'c. 2300–1700 BCE',
      type: 'town', late: true, tags: ['Southernmost', 'Bronze chariot'],
      desc: {
        en: 'The southernmost Harappan-related site, on the Pravara river. Its famous bronze chariot, drawn by oxen with a driver, is one of the most remarkable metal sculptures of the subcontinent.',
        hi: 'सबसे दक्षिणी हड़प्पा-संबंधित स्थल, प्रवरा नदी पर। बैलों द्वारा खींचा गया चालक सहित प्रसिद्ध कांस्य रथ उपमहाद्वीप की अद्भुत धातु मूर्तियों में है।',
        hing: 'Sabse southern Harappan-related site, Pravara river pe. Famous bronze chariot with driver aur oxen — subcontinent ki amazing metal sculpture.'
      }
    },
    {
      id: 'surkotada', name: 'Surkotada', dev: 'सुरकोटदा', lat: 23.6, lon: 70.8,
      region: 'Kutch, Gujarat', country: 'India', period: 'c. 2500–1700 BCE',
      type: 'town', tags: ['Fortified', 'Horse bones'],
      desc: {
        en: 'A small fortified settlement in Kutch. Bones identified as horse here are often cited in the debate over whether the Harappans kept horses; other specialists dispute the identification.',
        hi: 'कच्छ में छोटी किलेबंद बस्ती। यहाँ मिली हड्डियाँ घोड़े की बताई जाती हैं, जो हड़प्पावासियों के घोड़े पालने की बहस में उद्धृत होती हैं; कुछ विशेषज्ञ इसे अस्वीकारते हैं।',
        hing: 'Kutch mein chhota fortified settlement. Yahan ki bones horse ki batayi jaati hain — Harappans ne horse rakhe ya nahi, is debate mein cite hoti hain; kuch experts disagree karte hain.'
      }
    },
    {
      id: 'desalpur', name: 'Desalpur', dev: 'देसलपुर', lat: 23.5, lon: 69.8,
      region: 'Kutch, Gujarat', country: 'India', period: 'c. 2500–1800 BCE',
      type: 'town', tags: ['Fortified', 'Kutch'],
      desc: {
        en: 'A fortified Harappan settlement in eastern Kutch with stone walls and a small citadel, part of the cluster of sites that guarded the Rann.',
        hi: 'पूर्वी कच्छ में पत्थर की दीवारों और छोटी गढ़ी वाली किलेबंद हड़प्पा बस्ती, रण की रखवाली करने वाले स्थलों की श्रृंखला का हिस्सा।',
        hing: 'Eastern Kutch mein stone walls aur chhota citadel wala fortified Harappan settlement, Rann ke guard sites ka part.'
      }
    },
    {
      id: 'kuntasi', name: 'Kuntasi', dev: 'कुंतासी', lat: 22.9, lon: 70.6,
      region: 'Rajkot, Gujarat', country: 'India', period: 'c. 2200–1900 BCE',
      type: 'port', coastal: true, tags: ['Port', 'Workshops'],
      desc: {
        en: 'A small coastal port and workshop site on the Gulf of Kutch, with a warehouse, craft areas and evidence of trade with the Gulf.',
        hi: 'कच्छ की खाड़ी पर छोटा बंदरगाह और कारशाला स्थल — गोदाम, कारीगरी क्षेत्र और खाड़ी से व्यापार के प्रमाण।',
        hing: 'Gulf of Kutch pe chhota port + workshop site — warehouse, craft areas aur Gulf trade ke proofs.'
      }
    },
    {
      id: 'rojdi', name: 'Rojdi', dev: 'रोजड़ी', lat: 22.0, lon: 70.8,
      region: 'Rajkot, Gujarat', country: 'India', period: 'c. 2500–1700 BCE',
      type: 'village', tags: ['Sorath Harappan'],
      desc: {
        en: 'A Sorath Harappan village on the Bhadar river, important for showing how Harappan culture adapted to the drier Saurashtra landscape.',
        hi: 'भादर नदी पर सोरठ हड़प्पा गाँव, जो दिखाता है कि हड़प्पा संस्कृति सूखे सौराष्ट्र में कैसे ढली।',
        hing: 'Bhadar river pe Sorath Harappan village — dikhata hai Harappan culture dry Saurashtra mein kaise adapt hui.'
      }
    },
    {
      id: 'rangpur', name: 'Rangpur', dev: 'रंगपुर', lat: 22.4, lon: 71.9,
      region: 'Ahmedabad, Gujarat', country: 'India', period: 'c. 2500–1600 BCE',
      type: 'village', late: true, tags: ['Rice', 'Late Harappan'],
      desc: {
        en: 'A Gujarat settlement with rice husk and Late Harappan pottery, part of the evidence that rice cultivation spread westward in the late third millennium BCE.',
        hi: 'गुजरात की बस्ती, धान की भूसी और उत्तर हड़प्पा मिट्टी के साथ — प्रमाण कि तीसरी सहस्राब्दी ई.पू. के अंत में धान खेती पश्चिम फैली।',
        hing: 'Gujarat settlement, rice husk aur Late Harappan pottery ke saath — proof ki rice cultivation west ki taraf spread hui.'
      }
    },
    {
      id: 'nageshwar', name: 'Nageshwar', dev: 'नागेश्वर', lat: 22.3, lon: 69.1,
      region: 'Devbhumi Dwarka, Gujarat', country: 'India', period: 'c. 2500–1800 BCE',
      type: 'port', coastal: true, tags: ['Shell industry'],
      desc: {
        en: 'A coastal shell-working site on the Gulf of Kutch, where Turbinella pyrum shells were cut into bangles, ladles and inlay for inland exchange.',
        hi: 'कच्छ की खाड़ी पर शंख-कारीगरी का तटीय स्थल, जहाँ टर्बिनेला शंखों से चूड़ियाँ, करछुल और जड़ाई बनती थी।',
        hing: 'Gulf of Kutch pe shell-working site, jahan Turbinella shells se bangles, ladles aur inlay bante the.'
      }
    },
    {
      id: 'sanauli', name: 'Sanauli', dev: 'सनौली', lat: 29.15, lon: 77.2,
      region: 'Baghpat, Uttar Pradesh', country: 'India', period: 'c. 2000–1800 BCE',
      type: 'cemetery', late: true, tags: ['Chariot burials', 'Late Harappan'],
      desc: {
        en: 'A Late Harappan cemetery in western Uttar Pradesh where excavations since 2018 revealed solid-wheeled carts, copper antenna swords and burials with wooden coffins.',
        hi: 'पश्चिमी उत्तर प्रदेश में उत्तर हड़प्पा कब्रिस्तान, जहाँ 2018 से ठोस पहियों वाले रथ, ताँबे की तलवारें और लकड़ी के ताबूत वाली कब्रें मिलीं।',
        hing: 'Western UP mein Late Harappan cemetery, 2018 se solid-wheel carts, copper antenna swords aur wooden coffin burials mile.'
      }
    },
    {
      id: 'shortugai', name: 'Shortugai', dev: 'शोर्तुगई', lat: 37.3, lon: 69.5,
      region: 'Badakhshan', country: 'Afghanistan', period: 'c. 2500–1900 BCE',
      type: 'outpost', tags: ['Lapis lazuli', 'Northernmost'],
      desc: {
        en: 'A Harappan trading outpost on the Amu Darya in northern Afghanistan, placed to secure the lapis lazuli route from Badakhshan.',
        hi: 'उत्तरी अफ़ग़ानिस्तान में आमू दरिया पर हड़प्पा व्यापारिक चौकी, बदख़्शान से लापीस लाजुली मार्ग सुरक्षित करने के लिए।',
        hing: 'Northern Afghanistan mein Amu Darya pe Harappan trading outpost, Badakhshan se lapis lazuli route secure karne ke liye.'
      }
    },
    {
      id: 'mundigak', name: 'Mundigak', dev: 'मुंडीगाक', lat: 31.6, lon: 65.5,
      region: 'Kandahar', country: 'Afghanistan', period: 'c. 4000–2000 BCE',
      type: 'town', tags: ['Pre-Harappan', 'Afghanistan'],
      desc: {
        en: 'A large pre-Harappan mound in southern Afghanistan with a monumental "palace" and stepped platform, linked to the Helmand cultures of the Bronze Age.',
        hi: 'दक्षिणी अफ़ग़ानिस्तान का बड़ा पूर्व-हड़प्पा टीला, स्मारकीय "महल" और सीढ़ीनुमा मंच के साथ, कांस्य युग की हेलमंद संस्कृतियों से जुड़ा।',
        hing: 'Southern Afghanistan ka bada pre-Harappan mound, monumental "palace" aur stepped platform ke saath.'
      }
    },
    {
      id: 'rehmandheri', name: 'Rehman Dheri', dev: 'रहमान ढेरी', lat: 31.83, lon: 70.65,
      region: 'Dera Ismail Khan, KP', country: 'Pakistan', period: 'c. 3300–2000 BCE',
      type: 'town', tags: ['Early planned town'],
      desc: {
        en: 'An Early Harappan town laid out on a rectangular plan with a massive wall, among the earliest examples of planned urban settlement in the region.',
        hi: 'प्रारंभिक हड़प्पा नगर, आयताकार योजना और विशाल दीवार के साथ — क्षेत्र की सबसे पुरानी नियोजित बस्तियों में एक।',
        hing: 'Early Harappan town, rectangular plan aur massive wall ke saath — region ke earliest planned settlements mein se ek.'
      }
    },
    {
      id: 'pirak', name: 'Pirak', dev: 'पीराक', lat: 27.6, lon: 68.1,
      region: 'Balochistan', country: 'Pakistan', period: 'c. 1800–1200 BCE',
      type: 'village', late: true, tags: ['Horse & camel', 'Post-urban'],
      desc: {
        en: 'A post-urban mound near the Bolan pass where horse and camel bones, rice and a new painted pottery signal life after the great cities declined.',
        hi: 'बोलान दर्रे के पास उत्तर-नगरीय टीला, जहाँ घोड़े और ऊँट की हड्डियाँ, चावल और नई चित्रित मिट्टी महानगरों के पतन के बाद के जीवन का संकेत देती हैं।',
        hing: 'Bolan pass ke paas post-urban mound, jahan horse aur camel bones, rice aur nayi painted pottery milti hai.'
      }
    }
  ];

  const REGIONS = [
    { name: 'Arabian Sea', lat: 16.5, lon: 64.5, size: 14 },
    { name: 'Bay of Bengal', lat: 15.0, lon: 88.0, size: 14 },
    { name: 'INDIAN OCEAN', lat: 8.0, lon: 78.0, size: 11 },
    { name: 'Thar Desert', lat: 27.0, lon: 72.0, size: 9 },
    { name: 'HIMALAYA', lat: 33.2, lon: 77.5, size: 9 },
    { name: 'GANGES PLAIN', lat: 26.5, lon: 81.5, size: 8 },
    { name: 'DECCAN', lat: 18.0, lon: 77.0, size: 9 }
  ];

  IVC.SITES = SITES;
  IVC.REGIONS = REGIONS;
})(window.IVC);
