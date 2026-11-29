/* ═══════════════════════════════════════════════════════════════
   MUSEUM — a navigable, labelled pixel gallery
   Every object is drawn procedurally; every label is sourced.
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  const PX = IVC.PX;
  const OBJECTS = [
    {
      id: 'dancing-girl', art: 'dancing-girl', cat: 'sculpture',
      name: { en: 'Dancing Girl', hi: 'नृत्य करती लड़की', hing: 'Dancing Girl' },
      material: { en: 'Bronze · lost-wax cast', hi: 'कांस्य · लॉस्ट-वैक्स ढलाई', hing: 'Bronze · lost-wax cast' },
      period: { en: 'c. 2500 BCE', hi: 'लगभग 2500 ई.पू.', hing: 'c. 2500 BCE' },
      found: { en: 'Mohenjo-daro, Sindh', hi: 'मोहनजोदड़ो, सिंध', hing: 'Mohenjo-daro, Sindh' },
      d: {
        en: 'A 10.5 cm bronze of a young woman standing with one hand on her hip and the other arm covered in bangles. She was cast by the lost-wax method, which means the original wax model was destroyed in the process. “Dancing Girl” is a modern nickname, not an ancient title.',
        hi: '10.5 सेमी की कांस्य मूर्ति — युवती एक हाथ कमर पर, दूसरी बाँह पर चूड़ियाँ। यह लॉस्ट-वैक्स विधि से ढली, यानी मूल मोम-मॉडल प्रक्रिया में नष्ट हो गया। “नृत्य करती लड़की” आधुनिक उपनाम है, प्राचीन शीर्षक नहीं।',
        hing: '10.5 cm bronze — young woman, ek haath hip pe, dusri arm pe bangles. Lost-wax method se cast, matlab original wax model process mein destroy. “Dancing Girl” modern nickname hai, ancient title nahi.'
      },
      why: { en: 'It shows that Harappan artists worked confidently in metal, not only in clay and stone.', hi: 'यह दिखाता है कि हड़प्पाई कलाकार धातु में भी आत्मविश्वास से काम करते थे, केवल मिट्टी-पत्थर में नहीं।', hing: 'Yeh dikhata hai ki Harappan artists metal mein bhi confident the, sirf clay/stone nahi.' }
    },
    {
      id: 'priest-king', art: 'priest-king', cat: 'sculpture',
      name: { en: '“Priest-King”', hi: '“पुजारी-राजा”', hing: '“Priest-King”' },
      material: { en: 'Steatite · carved', hi: 'स्टीटाइट · तराशा', hing: 'Steatite · carved' },
      period: { en: 'c. 2000–1900 BCE', hi: 'लगभग 2000–1900 ई.पू.', hing: 'c. 2000–1900 BCE' },
      found: { en: 'Mohenjo-daro, Sindh', hi: 'मोहनजोदड़ो, सिंध', hing: 'Mohenjo-daro, Sindh' },
      d: {
        en: 'A 17.5 cm steatite bust with a fillet around the head, a trefoil-patterned shawl and half-closed eyes. The “priest-king” label was invented by excavators; nothing proves he was either a priest or a king. He may have been an elite official, or simply an ancestor image.',
        hi: '17.5 सेमी स्टीटाइट अर्ध-प्रतिमा, सिर पर फीता, तीन-पत्ती वाला शॉल और अधखुली आँखें। “पुजारी-राजा” नाम उत्खननकर्ताओं ने दिया; कोई प्रमाण नहीं कि वह पुजारी या राजा था। वह अभिजात अधिकारी या पूर्वज-प्रतिमा हो सकता है।',
        hing: '17.5 cm steatite bust, head pe fillet, trefoil shawl aur half-closed eyes. “Priest-king” label excavators ne banaya; proof nahi ki priest ya king tha. Elite official ya ancestor image ho sakta hai.'
      },
      why: { en: 'It is the most famous face of the Indus world — and a warning about labels.', hi: 'यह सिंधु दुनिया का सबसे प्रसिद्ध चेहरा है — और लेबल के बारे में चेतावनी भी।', hing: 'Yeh Indus world ka most famous face — aur labels ke baare mein warning bhi.' }
    },
    {
      id: 'pashupati', art: 'pashupati', cat: 'seals',
      name: { en: 'Pashupati Seal', hi: 'पशुपति मुहर', hing: 'Pashupati Seal' },
      material: { en: 'Steatite · carved seal', hi: 'स्टीटाइट · तराशी मुहर', hing: 'Steatite · carved seal' },
      period: { en: 'c. 2500–2400 BCE', hi: 'लगभग 2500–2400 ई.पू.', hing: 'c. 2500–2400 BCE' },
      found: { en: 'Mohenjo-daro, Sindh', hi: 'मोहनजोदड़ो, सिंध', hing: 'Mohenjo-daro, Sindh' },
      d: {
        en: 'A seated figure with a horned headdress, surrounded by an elephant, tiger, rhinoceros and buffalo, with two deer below. John Marshall called it “Pashupati”, lord of animals, and many readers see an early Shiva. That identification is an interpretation, not a deciphered fact.',
        hi: 'सींगदार मुकुट वाला बैठा आकृति, चारों ओर हाथी, बाघ, गैंडा और भैंसा, नीचे दो हिरण। जॉन मार्शल ने इसे “पशुपति” कहा, पशुओं का स्वामी, और कई इसे शिव का पूर्वरूप मानते हैं। यह व्याख्या है, पढ़ा हुआ तथ्य नहीं।',
        hing: 'Seated figure with horned headdress, around mein elephant, tiger, rhino aur buffalo, neeche 2 deer. Marshall ne “Pashupati” kaha, animals ka lord, aur kai Shiva ka early form maante hain. Yeh interpretation hai, deciphered fact nahi.'
      },
      why: { en: 'It is the most cited — and most over-read — image in Indus religion.', hi: 'यह सिंधु धर्म की सबसे उद्धृत — और सबसे अधिक अर्थ थोपी गई — छवि है।', hing: 'Yeh Indus religion ki most cited — aur most over-read — image hai.' }
    },
    {
      id: 'unicorn', art: 'unicorn-seal', cat: 'seals',
      name: { en: 'Unicorn Seal', hi: 'एक-सींग मुहर', hing: 'Unicorn Seal' },
      material: { en: 'Steatite · carved seal', hi: 'स्टीटाइट · तराशी मुहर', hing: 'Steatite · carved seal' },
      period: { en: 'c. 2600–1900 BCE', hi: 'लगभग 2600–1900 ई.पू.', hing: 'c. 2600–1900 BCE' },
      found: { en: 'Harappa and Mohenjo-daro', hi: 'हड़प्पा और मोहनजोदड़ो', hing: 'Harappa + Mohenjo-daro' },
      d: {
        en: 'A one-horned bovid in strict profile, usually with a manger or standard in front. It appears on roughly 60–65% of Indus seals. The “horn” may be a stylised second horn hidden by the profile, not a mythical unicorn.',
        hi: 'सख्त पार्श्व-दृश्य में एक-सींग वाला पशु, अक्सर सामने नाँद या मानक के साथ। यह लगभग 60–65% सिंधु मुहरों पर मिलता है। “सींग” पार्श्व-दृश्य में छिपा दूसरा सींग हो सकता है, पौराणिक यूनिकॉर्न नहीं।',
        hing: 'Strict profile mein one-horned bovid, aksar saamne manger/standard. ~60–65% Indus seals pe milta hai. “Horn” profile mein chhupa dusra horn ho sakta hai, mythical unicorn nahi.'
      },
      why: { en: 'The commonest image on Indus seals is an animal nobody has securely identified.', hi: 'सिंधु मुहरों की सबसे आम छवि वह पशु है जिसे कोई निश्चित रूप से नहीं पहचानता।', hing: 'Indus seals ki commonest image woh animal hai jise koi securely identify nahi karta.' }
    },
    {
      id: 'bull-seal', art: 'bull-seal', cat: 'seals',
      name: { en: 'Bull Seal', hi: 'साँढ़ मुहर', hing: 'Bull Seal' },
      material: { en: 'Steatite · carved seal', hi: 'स्टीटाइट · तराशी मुहर', hing: 'Steatite · carved seal' },
      period: { en: 'c. 2600–1900 BCE', hi: 'लगभग 2600–1900 ई.पू.', hing: 'c. 2600–1900 BCE' },
      found: { en: 'Mohenjo-daro, Sindh', hi: 'मोहनजोदड़ो, सिंध', hing: 'Mohenjo-daro, Sindh' },
      d: {
        en: 'A humped bull with a heavy dewlap and a short row of signs above. Seals were pressed into clay tags and packages; the animal and signs together may have identified a merchant, a family or an office. The script remains undeciphered.',
        hi: 'भारी गलकंबल वाला कूबड़दार साँढ़, ऊपर चिह्नों की छोटी पंक्ति। मुहरें मिट्टी की टैग और पैकेट पर दबाई जाती थीं; पशु और चिह्न मिलकर व्यापारी, परिवार या पद की पहचान हो सकते थे। लिपि अभी अपठित है।',
        hing: 'Humped bull with heavy dewlap, upar short row of signs. Seals clay tags/packages pe press hote the; animal + signs milkar merchant/family/office identify kar sakte the. Script abhi undeciphered.'
      },
      why: { en: 'Trade needed trust, and seals were the Bronze Age signature.', hi: 'व्यापार को भरोसा चाहिए था, और मुहरें कांस्य युग के हस्ताक्षर थीं।', hing: 'Trade ko trust chahiye tha, aur seals Bronze Age ke signature the.' }
    },
    {
      id: 'torso', art: 'torso', cat: 'sculpture',
      name: { en: 'Red Sandstone Torso', hi: 'लाल बलुआ पत्थर का धड़', hing: 'Red Sandstone Torso' },
      material: { en: 'Red sandstone · carved', hi: 'लाल बलुआ पत्थर · तराशा', hing: 'Red sandstone · carved' },
      period: { en: 'Date disputed', hi: 'तिथि विवादित', hing: 'Date disputed' },
      found: { en: 'Harappa, Punjab', hi: 'हड़प्पा, पंजाब', hing: 'Harappa, Punjab' },
      d: {
        en: 'A small torso with a carefully modelled back, shoulders and navel, but no head or arms. Madho Sarup Vats argued for a Harappan date; John Marshall placed it in the Gupta period, more than two thousand years later. The dispute is still not fully settled.',
        hi: 'छोटा धड़, पीठ, कंधे और नाभि सावधानी से गढ़े, पर सिर और हाथ नहीं। माधो सरूप वत्स ने हड़प्पा काल कहा; जॉन मार्शल ने गुप्त काल — दो हज़ार साल बाद। विवाद पूरी तरह हल नहीं हुआ।',
        hing: 'Chhota torso, back/shoulders/navel nicely modelled, par head/arms nahi. Vats ne Harappan date kaha; Marshall ne Gupta period — 2000+ years later. Dispute fully settled nahi.'
      },
      why: { en: 'It shows how one object can carry two very different histories.', hi: 'यह दिखाता है कि एक वस्तु दो बहुत अलग इतिहास कैसे ढो सकती है।', hing: 'Yeh dikhata hai ki ek object do very different histories carry kar sakta hai.' }
    },
    {
      id: 'beads', art: 'beads', cat: 'ornament',
      name: { en: 'Carnelian Beads', hi: 'कार्नेलियन मनके', hing: 'Carnelian Beads' },
      material: { en: 'Carnelian · heated, drilled, polished', hi: 'कार्नेलियन · तपाए, छिद्रित, पॉलिश', hing: 'Carnelian · heated, drilled, polished' },
      period: { en: 'c. 2600–1900 BCE', hi: 'लगभग 2600–1900 ई.पू.', hing: 'c. 2600–1900 BCE' },
      found: { en: 'Lothal and Chanhudaro', hi: 'लोथल और चन्हूदड़ो', hing: 'Lothal + Chanhudaro' },
      d: {
        en: 'Long carnelian beads were a Harappan speciality. The stone was heated to deepen its red, chipped to shape, drilled from both ends with stone bits, and polished with emery. Broken beads and drill bits at workshops preserve the whole sequence.',
        hi: 'लंबे कार्नेलियन मनके हड़प्पाई खासियत थे। पत्थर को गर्म करके लाल रंग गहराया जाता, तराशा जाता, दोनों ओर से पत्थर की नोक से छिद्रित और एमरी से पॉलिश किया जाता। टूटे मनके और ड्रिल बिट्स पूरी प्रक्रिया सुरक्षित रखते हैं।',
        hing: 'Long carnelian beads Harappan speciality. Stone heat karke red deep, chip, both ends se stone bits drill, emery polish. Broken beads + drill bits se poori process preserved.'
      },
      why: { en: 'A single bead could travel from Gujarat to Mesopotamia.', hi: 'एक मनका गुजरात से मेसोपोटामिया तक जा सकता था।', hing: 'Ek bead Gujarat se Mesopotamia tak ja sakta tha.' }
    },
    {
      id: 'weights', art: 'weights', cat: 'trade',
      name: { en: 'Standard Weights', hi: 'मानक बाट', hing: 'Standard Weights' },
      material: { en: 'Chert · ground and polished', hi: 'चर्ट · घिसा और पॉलिश', hing: 'Chert · ground + polished' },
      period: { en: 'c. 2600–1900 BCE', hi: 'लगभग 2600–1900 ई.पू.', hing: 'c. 2600–1900 BCE' },
      found: { en: 'Harappa, Mohenjo-daro and Lothal', hi: 'हड़प्पा, मोहनजोदड़ो और लोथल', hing: 'Harappa, Mohenjo-daro + Lothal' },
      d: {
        en: 'Indus weights follow a binary series: 1, 2, 4, 8, 16, 32, 64, with a base unit of about 13.6 g. The same system appears from Gujarat to Afghanistan, which is how a trader could trust a stranger a thousand kilometres away.',
        hi: 'सिंधु बाट द्विआधारी श्रेणी में हैं: 1, 2, 4, 8, 16, 32, 64, आधार इकाई लगभग 13.6 ग्राम। यही प्रणाली गुजरात से अफ़ग़ानिस्तान तक मिलती है, इसी से व्यापारी हज़ार किलोमीटर दूर के अजनबी पर भरोसा कर सकता था।',
        hing: 'Indus weights binary series: 1,2,4,8,16,32,64, base ~13.6 g. Same system Gujarat se Afghanistan tak, isi se trader 1000 km door ke stranger pe trust kar sakta tha.'
      },
      why: { en: 'A shared weight is a shared market.', hi: 'साझा बाट यानी साझा बाज़ार।', hing: 'Shared weight = shared market.' }
    },
    {
      id: 'dice', art: 'dice', cat: 'daily',
      name: { en: 'Cubical Dice', hi: 'घनाकार पासे', hing: 'Cubical Dice' },
      material: { en: 'Terracotta / faience', hi: 'टेराकोटा / फ़ाइंस', hing: 'Terracotta / faience' },
      period: { en: 'c. 2600–1900 BCE', hi: 'लगभग 2600–1900 ई.पू.', hing: 'c. 2600–1900 BCE' },
      found: { en: 'Harappa and Mohenjo-daro', hi: 'हड़प्पा और मोहनजोदड़ो', hing: 'Harappa + Mohenjo-daro' },
      d: {
        en: 'Harappan dice are cubic, with opposite faces adding to seven — the same arrangement used in modern dice. Board games and gambling were part of ordinary life long before printed boards, and game boards scratched into terracotta survive too.',
        hi: 'हड़प्पाई पासे घनाकार हैं, विपरीत फलकों का योग सात — आधुनिक पासों जैसा। बोर्ड गेम और जुआ छपे बोर्ड से बहुत पहले रोज़मर्रा का हिस्सा थे, और टेराकोटा पर खींचे खेल-पट्ट भी मिलते हैं।',
        hing: 'Harappan dice cubic, opposite faces sum 7 — modern dice jaisa. Board games/gambling printed boards se bahut pehle daily life ka part the, aur terracotta pe scratched game boards bhi milte hain.'
      },
      why: { en: 'The Indus world played games with the same maths we do.', hi: 'सिंधु दुनिया वही गणित वाले खेल खेलती थी जो हम खेलते हैं।', hing: 'Indus world wahi maths wale games khelti thi jo hum khelte hain.' }
    },
    {
      id: 'gulf-seal', art: 'script-seal', cat: 'trade',
      name: { en: 'Persian Gulf Seal', hi: 'फ़ारस की खाड़ी की मुहर', hing: 'Persian Gulf Seal' },
      material: { en: 'Steatite / chlorite · button seal', hi: 'स्टीटाइट / क्लोराइट · बटन मुहर', hing: 'Steatite / chlorite · button seal' },
      period: { en: 'c. 2200–1900 BCE', hi: 'लगभग 2200–1900 ई.पू.', hing: 'c. 2200–1900 BCE' },
      found: { en: 'Lothal, Gujarat', hi: 'लोथल, गुजरात', hing: 'Lothal, Gujarat' },
      d: {
        en: 'A circular button seal of a type made around the Persian Gulf, found at Lothal. It is one of the clearest small objects linking an Indian port to Gulf traders — not proof of direct Mesopotamian rule, but evidence of a shared maritime world.',
        hi: 'फ़ारस की खाड़ी में बनने वाले प्रकार की गोल बटन मुहर, लोथल में मिली। यह भारतीय बंदरगाह को खाड़ी के व्यापारियों से जोड़ने वाली सबसे स्पष्ट छोटी वस्तुओं में है — सीधे मेसोपोटामिया के शासन का प्रमाण नहीं, पर साझा समुद्री दुनिया का।',
        hing: 'Persian Gulf type circular button seal, Lothal mein mili. Indian port ko Gulf traders se jodne wali clearest chhoti cheez — direct Mesopotamian rule ka proof nahi, par shared maritime world ka evidence.'
      },
      why: { en: 'A port is a door, and this seal is a key left in it.', hi: 'बंदरगाह एक दरवाज़ा है, और यह मुहर उसमें छूटी चाबी है।', hing: 'Port ek door hai, aur yeh seal usme chhooti key hai.' }
    },
    {
      id: 'signboard', art: 'signboard', cat: 'writing',
      name: { en: 'Dholavira Signboard', hi: 'धोलावीरा साइनबोर्ड', hing: 'Dholavira Signboard' },
      material: { en: 'Gypsum inlay on wood', hi: 'लकड़ी पर जिप्सम जड़ाई', hing: 'Gypsum inlay on wood' },
      period: { en: 'c. 2500–2000 BCE', hi: 'लगभग 2500–2000 ई.पू.', hing: 'c. 2500–2000 BCE' },
      found: { en: 'North gate, Dholavira', hi: 'उत्तरी द्वार, धोलावीरा', hing: 'North gate, Dholavira' },
      d: {
        en: 'Ten large Indus signs in gypsum, set on a board about three metres long and displayed over a gateway. It is the longest known Indus inscription. We can see the signs clearly; we still cannot read the sentence.',
        hi: 'जिप्सम में दस बड़े सिंधु चिह्न, लगभग तीन मीटर लंबे फलक पर, द्वार के ऊपर लगे। यह सबसे लंबा ज्ञात सिंधु अभिलेख है। चिह्न साफ़ दिखते हैं; वाक्य अब भी पढ़ नहीं सकते।',
        hing: 'Gypsum mein 10 bade Indus signs, ~3 m board pe, gateway ke upar. Longest known Indus inscription. Signs clearly dikhte hain; sentence abhi padh nahi sakte.'
      },
      why: { en: 'Writing was public, monumental and — for us — silent.', hi: 'लेखन सार्वजनिक, स्मारकीय और — हमारे लिए — मौन था।', hing: 'Writing public, monumental aur — humare liye — silent tha.' }
    },
    {
      id: 'boat', art: 'boat', cat: 'trade',
      name: { en: 'Terracotta Boat Model', hi: 'टेराकोटा नाव मॉडल', hing: 'Terracotta Boat Model' },
      material: { en: 'Terracotta · hand-modelled', hi: 'टेराकोटा · हाथ से गढ़ा', hing: 'Terracotta · hand-modelled' },
      period: { en: 'c. 2400–1900 BCE', hi: 'लगभग 2400–1900 ई.पू.', hing: 'c. 2400–1900 BCE' },
      found: { en: 'Lothal, Gujarat', hi: 'लोथल, गुजरात', hing: 'Lothal, Gujarat' },
      d: {
        en: 'A flat-bottomed boat with a mast and steering oar, of a type found as terracotta models near Lothal’s basin. These are practical craft for creeks and river mouths, not the great sea-going ships of later Indian Ocean trade.',
        hi: 'सपाट तल, मस्तूल और पतवार-डंडा वाली नाव, लोथल के हौज़ के पास टेराकोटा मॉडल के रूप में मिली। ये खाड़ियों और नदी-मुखों की व्यावहारिक नावें हैं, बाद के हिंद महासागर व्यापार के बड़े जहाज़ नहीं।',
        hing: 'Flat-bottomed boat, mast + steering oar, Lothal basin ke paas terracotta models mein mili. Creeks/river mouths ke practical craft, later Indian Ocean ke bade ships nahi.'
      },
      why: { en: 'Before the ship, someone had to imagine the river as a road.', hi: 'जहाज़ से पहले किसी ने नदी को सड़क की तरह सोचा होगा।', hing: 'Ship se pehle kisi ne river ko road jaisa imagine kiya hoga.' }
    },
    {
      id: 'faience', art: 'faience', cat: 'ornament',
      name: { en: 'Faience Ornament', hi: 'फ़ाइंस आभूषण', hing: 'Faience Ornament' },
      material: { en: 'Glazed quartz paste', hi: 'चमकीला क्वार्ट्ज़ पेस्ट', hing: 'Glazed quartz paste' },
      period: { en: 'c. 2600–1900 BCE', hi: 'लगभग 2600–1900 ई.पू.', hing: 'c. 2600–1900 BCE' },
      found: { en: 'Harappa, Punjab', hi: 'हड़प्पा, पंजाब', hing: 'Harappa, Punjab' },
      d: {
        en: 'Faience is an artificial material: ground quartz shaped and fired with a glaze, producing blue-green beads and bangles. It was made, not quarried, and Harappan workshops were producing it by about 2600 BCE.',
        hi: 'फ़ाइंस कृत्रिम सामग्री है: पिसा क्वार्ट्ज़, आकार देकर चमक के साथ पकाया, जिससे नीले-हरे मनके और चूड़ियाँ बनीं। यह बनाई जाती थी, खनन से नहीं आती थी, और हड़प्पाई कार्यशालाएँ लगभग 2600 ई.पू. से इसे बना रही थीं।',
        hing: 'Faience artificial material: ground quartz, shape karke glaze ke saath fired, blue-green beads/bangles. Banaya jaata tha, quarry nahi, aur Harappan workshops ~2600 BCE se bana rahe the.'
      },
      why: { en: 'The Bronze Age already had synthetic materials.', hi: 'कांस्य युग में पहले से कृत्रिम सामग्री थी।', hing: 'Bronze Age mein already synthetic materials the.' }
    },
    {
      id: 'mirror', art: 'mirror', cat: 'daily',
      name: { en: 'Copper Mirror', hi: 'ताँबे का दर्पण', hing: 'Copper Mirror' },
      material: { en: 'Copper · hammered and polished', hi: 'ताँबा · पीटा और पॉलिश', hing: 'Copper · hammered + polished' },
      period: { en: 'c. 2600–1900 BCE', hi: 'लगभग 2600–1900 ई.पू.', hing: 'c. 2600–1900 BCE' },
      found: { en: 'Rakhigarhi, Haryana', hi: 'राखीगढ़ी, हरियाणा', hing: 'Rakhigarhi, Haryana' },
      d: {
        en: 'A small copper mirror, the kind placed in some Harappan graves and used in daily life. Copper was worked locally and also imported; a mirror this size needed repeated polishing to stay useful.',
        hi: 'छोटा ताँबे का दर्पण, जैसा कुछ हड़प्पाई कब्रों में रखा जाता और रोज़मर्रा में काम आता था। ताँबा स्थानीय रूप से भी बनता और आयात भी होता; इतने छोटे दर्पण को उपयोगी रखने के लिए बार-बार पॉलिश चाहिए थी।',
        hing: 'Chhota copper mirror, kuch Harappan graves mein rakha jaata aur daily use. Copper locally worked + imported; itne chhote mirror ko useful rakhne ke liye baar-baar polish chahiye thi.'
      },
      why: { en: 'Not every grave good was jewellery; some were tools of the self.', hi: 'हर कब्र-वस्तु गहना नहीं थी; कुछ स्वयं के औज़ार थे।', hing: 'Har grave good jewellery nahi thi; kuch self ke tools the.' }
    },
    {
      id: 'bangle', art: 'bangle', cat: 'ornament',
      name: { en: 'Shell Bangle', hi: 'शंख की चूड़ी', hing: 'Shell Bangle' },
      material: { en: 'Shell · cut and polished', hi: 'शंख · काटा और पॉलिश', hing: 'Shell · cut + polished' },
      period: { en: 'c. 2600–1900 BCE', hi: 'लगभग 2600–1900 ई.पू.', hing: 'c. 2600–1900 BCE' },
      found: { en: 'Harappa and Lothal', hi: 'हड़प्पा और लोथल', hing: 'Harappa + Lothal' },
      d: {
        en: 'Bangles cut from shell were everyday ornaments across the Indus world. Their manufacture left rings of waste shell in workshops, a small signature that helps archaeologists identify craft areas even when the finished objects are gone.',
        hi: 'शंख से काटी चूड़ियाँ सिंधु दुनिया में रोज़मर्रा के गहने थीं। इनके निर्माण से कार्यशालाओं में शंख के छल्ले-अपशिष्ट बचते थे, जो पुरातत्वविदों को तैयार वस्तुओं के बिना भी कारीगरी क्षेत्र पहचानने में मदद करते हैं।',
        hing: 'Shell se cut bangles Indus world mein everyday ornaments. Manufacturing se workshops mein shell waste rings bachte the, jo archaeologists ko finished objects ke bina bhi craft areas identify karne mein help karte hain.'
      },
      why: { en: 'Ordinary objects are often the best evidence of ordinary lives.', hi: 'साधारण वस्तुएँ अक्सर साधारण जीवन का सबसे अच्छा प्रमाण हैं।', hing: 'Ordinary objects often ordinary lives ka best evidence hote hain.' }
    },
    {
      id: 'pot', art: 'pot', cat: 'daily',
      name: { en: 'Painted Jar', hi: 'चित्रित मटका', hing: 'Painted Jar' },
      material: { en: 'Terracotta · black-on-red', hi: 'टेराकोटा · लाल पर काला', hing: 'Terracotta · black-on-red' },
      period: { en: 'c. 2600–1900 BCE', hi: 'लगभग 2600–1900 ई.पू.', hing: 'c. 2600–1900 BCE' },
      found: { en: 'Rakhigarhi, Haryana', hi: 'राखीगढ़ी, हरियाणा', hing: 'Rakhigarhi, Haryana' },
      d: {
        en: 'A black-on-red painted jar of a common Harappan shape, used for grain, water or oil. Pottery styles change over time and are one of the main tools archaeologists use to date layers at a site.',
        hi: 'लाल सतह पर काले चित्रों वाला मटका, सामान्य हड़प्पाई आकार, अनाज, पानी या तेल के लिए। मिट्टी के बर्तनों की शैली समय के साथ बदलती है और स्थल की परतों की तिथि तय करने का मुख्य साधन है।',
        hing: 'Black-on-red painted jar, common Harappan shape, grain/water/oil ke liye. Pottery styles time ke saath badalti hain aur site ki layers date karne ka main tool hain.'
      },
      why: { en: 'A pot is a clock: its style dates the floor it sat on.', hi: 'मटका एक घड़ी है: उसकी शैली उस फर्श की तिथि बताती है जिस पर वह रखा था।', hing: 'Pot ek clock hai: uska style us floor ki date batata hai jispe woh rakha tha.' }
    }
  ];

  const CATS = [
    { id: 'all', en: 'All objects', hi: 'सभी वस्तुएँ', hing: 'All objects' },
    { id: 'sculpture', en: 'Sculpture', hi: 'मूर्तिकला', hing: 'Sculpture' },
    { id: 'seals', en: 'Seals', hi: 'मुहरें', hing: 'Seals' },
    { id: 'ornament', en: 'Ornament', hi: 'आभूषण', hing: 'Ornament' },
    { id: 'daily', en: 'Daily life', hi: 'रोज़मर्रा', hing: 'Daily life' },
    { id: 'trade', en: 'Trade', hi: 'व्यापार', hing: 'Trade' },
    { id: 'writing', en: 'Writing', hi: 'लेखन', hing: 'Writing' }
  ];

  let active = false, raf = null, last = 0, tourT = 0, tourOn = false;
  let filter = 'all', index = 0, list = OBJECTS.slice();
  const artCache = {};

  function art(key, size) {
    const k = key + ':' + size;
    if (!artCache[k]) artCache[k] = PX.artefact(key, size);
    return artCache[k];
  }

  function buildFilters() {
    const wrap = document.getElementById('museumFilters');
    if (!wrap) return;
    wrap.innerHTML = '';
    CATS.forEach(c => {
      const b = document.createElement('button');
      b.className = 'chip' + (c.id === filter ? ' active' : '');
      b.textContent = IVC.i18n.tr(c);
      b.onclick = () => {
        filter = c.id;
        applyFilter();
        IVC.Audio.play('tap');
      };
      wrap.appendChild(b);
    });
  }

  function applyFilter() {
    list = filter === 'all' ? OBJECTS.slice() : OBJECTS.filter(o => o.cat === filter);
    if (!list.length) list = OBJECTS.slice();
    index = 0;
    buildFilters();
    buildStrip();
    renderLabel();
    updateCount();
    tourT = 0;
  }

  function updateCount() {
    const el = document.getElementById('museumCount');
    if (el) el.innerHTML = `<b>${list.length}</b> ${IVC.i18n.t('museum_count')}`;
  }

  function buildStrip() {
    const wrap = document.getElementById('museumStrip');
    if (!wrap) return;
    wrap.innerHTML = '';
    list.forEach((o, i) => {
      const b = document.createElement('button');
      b.className = 'm-thumb' + (i === index ? ' active' : '');
      b.setAttribute('aria-label', IVC.i18n.tr(o.name));
      const cv = document.createElement('canvas');
      cv.width = 64; cv.height = 64;
      const g = cv.getContext('2d');
      g.imageSmoothingEnabled = false;
      g.drawImage(art(o.art, 64), 0, 0);
      b.appendChild(cv);
      const s = document.createElement('span');
      s.textContent = IVC.i18n.tr(o.name);
      b.appendChild(s);
      b.onclick = () => select(i);
      wrap.appendChild(b);
    });
  }

  function renderLabel() {
    const el = document.getElementById('museumLabel');
    const o = list[index];
    if (!el || !o) return;
    el.innerHTML = `
      <div class="ml-cat">${IVC.i18n.tr(CATS.find(c => c.id === o.cat) || CATS[0])}</div>
      <h2>${IVC.i18n.tr(o.name)}</h2>
      <div class="ml-meta">
        <div><span>${IVC.i18n.t('museum_material')}</span><b>${IVC.i18n.tr(o.material)}</b></div>
        <div><span>${IVC.i18n.t('museum_period')}</span><b>${IVC.i18n.tr(o.period)}</b></div>
        <div><span>${IVC.i18n.t('museum_found')}</span><b>${IVC.i18n.tr(o.found)}</b></div>
      </div>
      <p class="ml-desc">${IVC.i18n.tr(o.d)}</p>
      <div class="ml-why"><span>${IVC.i18n.t('museum_note')}</span><p>${IVC.i18n.tr(o.why)}</p></div>
      <div class="ml-nav">
        <button id="mlPrev">← ${IVC.i18n.t('museum_prev')}</button>
        <span>${index + 1} / ${list.length}</span>
        <button id="mlNext">${IVC.i18n.t('museum_next')} →</button>
      </div>`;
    const p = el.querySelector('#mlPrev'), n = el.querySelector('#mlNext');
    if (p) p.onclick = () => step(-1);
    if (n) n.onclick = () => step(1);
  }

  function select(i) {
    if (!list.length) return;
    index = (i + list.length) % list.length;
    tourT = 0;
    document.querySelectorAll('#museumStrip .m-thumb').forEach((b, k) => b.classList.toggle('active', k === index));
    renderLabel();
    IVC.Audio.play('tap');
  }
  function step(d) { select(index + d); }

  function paint() {
    const cv = document.getElementById('museumCanvas');
    if (!cv) return;
    const g = cv.getContext('2d');
    const W = cv.width, H = cv.height;
    const night = document.documentElement.dataset.theme === 'night';
    const o = list[index];
    if (!o) return;

    // hall
    const bg = g.createLinearGradient(0, 0, 0, H);
    if (night) { bg.addColorStop(0, '#070b14'); bg.addColorStop(0.6, '#0d1524'); bg.addColorStop(1, '#131b2a'); }
    else { bg.addColorStop(0, '#0c1320'); bg.addColorStop(0.6, '#142033'); bg.addColorStop(1, '#1b2940'); }
    g.fillStyle = bg; g.fillRect(0, 0, W, H);

    // perspective floor
    g.strokeStyle = 'rgba(143,208,205,.16)'; g.lineWidth = 1;
    const hz = H * 0.62;
    for (let i = -8; i <= 8; i++) {
      g.beginPath(); g.moveTo(W / 2 + i * 34, hz); g.lineTo(W / 2 + i * 120, H); g.stroke();
    }
    for (let i = 0; i < 7; i++) {
      const y = hz + Math.pow(i / 7, 1.7) * (H - hz);
      g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke();
    }
    // ceiling beams
    g.strokeStyle = 'rgba(143,208,205,.12)';
    for (let i = 0; i < 5; i++) {
      g.beginPath(); g.moveTo(60 + i * 210, 0); g.lineTo(200 + i * 150, hz); g.stroke();
    }

    // side pedestals
    if (W >= 700) [W * 0.2, W * 0.8].forEach((x, k) => {
      const j = (index + (k ? 1 : list.length - 1)) % list.length;
      const prev = list[j];
      if (!prev || j === index) return;
      g.globalAlpha = 0.34;
      g.drawImage(art(prev.art, 96), x - 48, hz - 70, 96, 96);
      g.globalAlpha = 1;
      g.fillStyle = 'rgba(143,208,205,.25)';
      g.fillRect(x - 58, hz + 30, 116, 2);
      g.fillStyle = 'rgba(201,182,142,.7)'; g.font = '11px "Courier New", monospace'; g.textAlign = 'center';
      g.fillText(IVC.i18n.tr(prev.name), x, hz + 50);
      g.textAlign = 'start';
    });

    // central holographic rings
    const cx = W / 2, cy = hz - 92;
    g.save();
    g.strokeStyle = 'rgba(143,208,205,.28)'; g.lineWidth = 1.5;
    for (let r = 0; r < 3; r++) {
      g.beginPath();
      g.ellipse(cx, cy + 74, 150 + r * 26, 22 + r * 6, 0, 0, Math.PI * 2);
      g.stroke();
    }
    const glow = g.createRadialGradient(cx, cy, 20, cx, cy, 190);
    glow.addColorStop(0, 'rgba(143,208,205,.20)');
    glow.addColorStop(1, 'rgba(143,208,205,0)');
    g.fillStyle = glow; g.fillRect(cx - 200, cy - 200, 400, 400);
    g.restore();

    // artefact
    const bob = Math.sin(performance.now() / 900) * 3;
    const img = art(o.art, 288);
    g.imageSmoothingEnabled = false;
    g.drawImage(img, cx - 144, cy - 120 + bob, 288, 288);

    // label plaque
    g.fillStyle = 'rgba(8,13,22,.78)';
    g.fillRect(cx - 210, H - 78, 420, 52);
    g.strokeStyle = 'rgba(240,201,106,.45)'; g.lineWidth = 1; g.strokeRect(cx - 210.5, H - 78.5, 421, 53);
    g.fillStyle = '#f2e4c6'; g.font = '700 18px "Outfit", system-ui, sans-serif'; g.textAlign = 'center';
    g.fillText(IVC.i18n.tr(o.name), cx, H - 54);
    g.fillStyle = '#8fa3b8'; g.font = '11px "Courier New", monospace';
    g.fillText(IVC.i18n.tr(o.material) + ' · ' + IVC.i18n.tr(o.period), cx, H - 34);
    g.textAlign = 'start';

    // hall index
    g.fillStyle = 'rgba(143,208,205,.8)'; g.font = '11px "Courier New", monospace';
    g.fillText('GALLERY 01 · ' + String(index + 1).padStart(2, '0') + ' / ' + String(list.length).padStart(2, '0'), 28, 34);
    g.fillStyle = 'rgba(201,182,142,.6)';
    g.fillText('INDUS REBORN · VIRTUAL MUSEUM', W - 28 - g.measureText('INDUS REBORN · VIRTUAL MUSEUM').width, 34);
  }

  function loop(now) {
    if (!active) return;
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    if (tourOn) {
      tourT += dt;
      if (tourT > 5) { tourT = 0; select(index + 1); }
    }
    paint();
    raf = requestAnimationFrame(loop);
  }

  function start() {
    active = true;
    buildFilters();
    buildStrip();
    renderLabel();
    updateCount();
    last = performance.now();
    if (!raf) raf = requestAnimationFrame(loop);
  }

  function stop() {
    active = false;
    tourOn = false;
    if (raf) cancelAnimationFrame(raf);
    raf = null;
    const b = document.getElementById('museumTour');
    if (b) b.textContent = IVC.i18n.t('museum_tour');
  }

  function refresh() {
    if (!active) return;
    buildFilters();
    buildStrip();
    renderLabel();
    updateCount();
  }

  function init() {
    const cv0 = document.getElementById('museumCanvas');
    if (cv0 && window.innerWidth <= 640) cv0.width = 520;
    window.addEventListener('resize', () => {
      const cv = document.getElementById('museumCanvas');
      if (!cv) return;
      const want = window.innerWidth <= 640 ? 520 : 960;
      if (cv.width !== want) cv.width = want;
    });
    const prev = document.getElementById('museumPrev');
    const next = document.getElementById('museumNext');
    const tour = document.getElementById('museumTour');
    if (prev) prev.onclick = () => step(-1);
    if (next) next.onclick = () => step(1);
    if (tour) tour.onclick = () => {
      tourOn = !tourOn;
      tourT = 0;
      tour.textContent = tourOn ? IVC.i18n.t('museum_stop') : IVC.i18n.t('museum_tour');
      IVC.Audio.play('tap');
    };
    const cv = document.getElementById('museumCanvas');
    if (cv) cv.addEventListener('pointerdown', e => {
      const r = cv.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width;
      if (x < 0.3) step(-1); else if (x > 0.7) step(1);
    });
    window.addEventListener('keydown', e => {
      if (!active) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    });
    buildFilters();
    buildStrip();
    renderLabel();
    updateCount();
  }

  IVC.Museum = { OBJECTS, init, start, stop, refresh, select };
})(window.IVC);
