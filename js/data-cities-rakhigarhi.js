/* ═══════════════════════════════════════════════════════════════
   CITY DATA — Rakhigarhi
   The largest-known Harappan site by total spread, and the city
   unlocked by the ASI excavation game. Much of it is unpublished,
   so this layout is explicitly a hypothesis, not a survey.
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  IVC.CITIES = IVC.CITIES || {};
  IVC.CITY_ORDER = IVC.CITY_ORDER || [];

  IVC.CITIES.rakhigarhi = {
    id: 'rakhigarhi',
    name: 'Rakhigarhi',
    dev: 'राखीगढ़ी',
    tagline: { en: 'The largest site — and the least excavated.', hi: 'सबसे बड़ा स्थल — और सबसे कम उत्खनित।', hing: 'Largest site — aur sabse kam excavated.' },
    coords: '29.29°N · 76.11°E',
    region: { en: 'Hisar district (Hansi tehsil), Haryana, India', hi: 'हिसार ज़िला (हांसी तहसील), हरियाणा, भारत', hing: 'Hisar district (Hansi tehsil), Haryana' },
    period: { en: 'c. 4600–1900 BCE', hi: 'लगभग 4600–1900 ई.पू.', hing: 'c. 4600–1900 BCE' },
    discovered: { en: 'Excavated from 1963 · ASI and Deccan College', hi: '1963 से उत्खनन · ASI और डेक्कन कॉलेज', hing: '1963 se excavation · ASI + Deccan College' },
    unesco: false,
    palette: 'haryana',
    size: { w: 134, h: 100 },
    spawn: { x: 66, y: 52 },
    citadel: { x: 12, y: 18, w: 30, h: 34, label: { en: 'Mound RGR-1', hi: 'टीला RGR-1', hing: 'Mound RGR-1' } },
    town: { x: 46, y: 12, w: 66, h: 78 },
    river: null,
    streetsX: [
      { x: 48, w: 3, main: true }, { x: 64, w: 2 }, { x: 78, w: 3, main: true },
      { x: 92, w: 2 }, { x: 104, w: 3, main: true }
    ],
    streetsY: [
      { y: 16, h: 2 }, { y: 32, h: 3, main: true }, { y: 46, h: 2 },
      { y: 60, h: 3, main: true }, { y: 76, h: 2 }
    ],
    areas: [
      { x: 12, y: 18, w: 30, h: 34, kind: 'citadel' },
      { x: 46, y: 12, w: 66, h: 78, kind: 'town' },
      { x: 104, y: 8, w: 18, h: 14, kind: 'cemetery' },
      { x: 14, y: 68, w: 18, h: 10, kind: 'workmen' }
    ],
    zones: [
      { x: 12, y: 18, w: 30, h: 34, label: { en: 'Mound RGR-1 · early mound', hi: 'टीला RGR-1 · प्रारंभिक टीला', hing: 'Mound RGR-1 · early mound' } },
      { x: 46, y: 12, w: 66, h: 78, label: { en: 'Mounds RGR-2 to RGR-5 · lower town', hi: 'टीले RGR-2 से RGR-5 · निचला शहर', hing: 'Mounds RGR-2–5 · lower town' } },
      { x: 104, y: 8, w: 18, h: 14, label: { en: 'Mound RGR-7 · cemetery', hi: 'टीला RGR-7 · कब्रिस्तान', hing: 'Mound RGR-7 · cemetery' } },
      { x: 14, y: 68, w: 18, h: 10, label: { en: 'Mound RGR-6 · Arda', hi: 'टीला RGR-6 · अर्दा', hing: 'Mound RGR-6 · Arda' } }
    ],
    monuments: [
      {
        id: 'rgr1', type: 'acropolis', x: 14, y: 20, w: 24, h: 28,
        name: { en: 'Mound RGR-1', hi: 'टीला RGR-1', hing: 'Mound RGR-1' },
        meta: { en: 'Core mound · early Harappan levels', hi: 'मुख्य टीला · प्रारंभिक हड़प्पाई स्तर', hing: 'Core mound · early Harappan levels' },
        body: {
          en: 'RGR-1 is one of the five closely integrated mounds at the heart of Rakhigarhi. Radiocarbon dates from its early Harappan levels run to about 5,200–4,570 years before present. Mud-brick platforms, lanes and drains show a planned settlement long before the mature Harappan boom.',
          hi: 'RGR-1 राखीगढ़ी के उन पाँच निकट जुड़े टीलों में है जो स्थल के केंद्र में हैं। इसके प्रारंभिक हड़प्पाई स्तरों के रेडियोकार्बन माप लगभग 5,200–4,570 वर्ष पूर्व तक जाते हैं। मिट्टी-ईंट के मंच, गलियाँ और नालियाँ परिपक्व हड़प्पा से बहुत पहले नियोजित बस्ती दिखाती हैं।',
          hing: 'RGR-1 un 5 integrated mounds mein hai jo site ke heart mein hain. Early Harappan levels ke radiocarbon dates ~5,200–4,570 BP tak. Mud-brick platforms, lanes aur drains mature Harappan boom se bahut pehle planned settlement dikhate hain.'
        },
        source: 'Nath 2015 · Shinde et al. 2019',
        quest: true
      },
      {
        id: 'rgr2', type: 'hall', x: 48, y: 18, w: 10, h: 8,
        name: { en: 'Mound RGR-2 Complex', hi: 'टीला RGR-2 परिसर', hing: 'Mound RGR-2 Complex' },
        meta: { en: 'Structural complex · drains and lanes', hi: 'संरचना परिसर · नालियाँ और गलियाँ', hing: 'Structural complex · drains + lanes' },
        body: {
          en: 'RGR-2 has produced both early and mature Harappan dates, roughly 5,200 to 3,900 years before present. Excavations exposed brick structures, lanes and drains. The mound is part of the same urban cluster as RGR-1, not a separate village.',
          hi: 'RGR-2 से प्रारंभिक और परिपक्व हड़प्पा दोनों के माप मिले हैं, लगभग 5,200 से 3,900 वर्ष पूर्व। उत्खनन में ईंट की संरचनाएँ, गलियाँ और नालियाँ मिलीं। यह टीला RGR-1 के साथ उसी शहरी समूह का हिस्सा है, अलग गाँव नहीं।',
          hing: 'RGR-2 se early + mature Harappan dates, ~5,200–3,900 BP. Excavation mein brick structures, lanes aur drains mile. Yeh mound RGR-1 ke saath same urban cluster ka part hai, alag village nahi.'
        },
        source: 'Nath 2015 · ASI'
      },
      {
        id: 'rgr3', type: 'workshop', x: 54, y: 50, w: 10, h: 7,
        name: { en: 'Craft Workshops', hi: 'कारीगरी कार्यशालाएँ', hing: 'Craft Workshops' },
        meta: { en: 'Beads, shell, copper and terracotta', hi: 'मनके, शंख, ताँबा और टेराकोटा', hing: 'Beads, shell, copper + terracotta' },
        body: {
          en: 'Rakhigarhi’s excavations have yielded beads, shell inlay, copper objects, terracotta figurines and standard weights. The site sat on the Ghaggar plain, a corridor between the Haryana uplands and the Indus heartland, so craft production and regional exchange went together.',
          hi: 'राखीगढ़ी के उत्खनन में मनके, शंख जड़ाई, ताँबे की वस्तुएँ, टेराकोटा मूर्तियाँ और मानक बाट मिले। स्थल घग्गर मैदान पर था — हरियाणा के ऊँचे इलाकों और सिंधु केंद्र के बीच का मार्ग — इसलिए कारीगरी और क्षेत्रीय व्यापार साथ चले।',
          hing: 'Rakhigarhi excavation mein beads, shell inlay, copper objects, terracotta figurines aur standard weights mile. Site Ghaggar plain pe tha — Haryana uplands aur Indus heartland ke beech corridor — isliye craft + regional exchange saath chale.'
        },
        source: 'Shinde et al. 2019 · ASI',
        quest: true
      },
      {
        id: 'drain', type: 'drain', x: 42, y: 40, w: 16, h: 3,
        name: { en: 'Covered Street Drain', hi: 'ढकी सड़क-नाली', hing: 'Covered Street Drain' },
        meta: { en: 'Lower town · brick channels', hi: 'निचला शहर · ईंट की नालियाँ', hing: 'Lower town · brick channels' },
        body: {
          en: 'Brick drains with removable covers run beneath the lanes, the same civic technology seen at Mohenjo-daro and Harappa. At Rakhigarhi much of the street plan is still underground, known from small trenches rather than a full exposure.',
          hi: 'गलियों के नीचे हटाए जा सकने वाले ढक्कनों वाली ईंट नालियाँ हैं — वही नागरिक तकनीक जो मोहनजोदड़ो और हड़प्पा में मिलती है। राखीगढ़ी में सड़क-योजना का बड़ा हिस्सा अभी ज़मीन के नीचे है, पूरी खुदाई के बजाय छोटी खाइयों से जाना गया है।',
          hing: 'Lanes ke neeche removable covers wali brick drains — wahi civic tech jo Mohenjo-daro/Harappa mein. Rakhigarhi mein street plan ka bada hissa abhi underground, full exposure ke bajaye small trenches se known.'
        },
        source: 'ASI · Shinde et al. 2019'
      },
      {
        id: 'well', type: 'well', x: 70, y: 34, w: 2, h: 2,
        name: { en: 'Brick-lined Well', hi: 'ईंट से बना कुआँ', hing: 'Brick-lined Well' },
        meta: { en: 'Lower town · wedge-shaped bricks', hi: 'निचला शहर · कीलक आकार की ईंटें', hing: 'Lower town · wedge-shaped bricks' },
        body: {
          en: 'A circular well lined with wedge-shaped bricks, built without mortar. Wells like this made dense urban living possible: clean water within a few lanes, and a reliable source through the dry months before the monsoon.',
          hi: 'कीलक आकार की ईंटों से बना गोल कुआँ, बिना गारे के। ऐसे कुएँ घनी शहरी ज़िंदगी को संभव बनाते थे: कुछ गलियों के भीतर साफ़ पानी, और मानसून से पहले सूखे महीनों में भरोसेमंद स्रोत।',
          hing: 'Wedge-shaped bricks se bana circular well, bina mortar. Aise wells dense urban life possible banate the: kuch lanes mein clean paani, aur monsoon se pehle dry months mein reliable source.'
        },
        source: 'ASI · Kenoyer 1998'
      },
      {
        id: 'rgr7', type: 'cemetery', x: 106, y: 10, w: 14, h: 10,
        name: { en: 'Mound RGR-7 Cemetery', hi: 'टीला RGR-7 कब्रिस्तान', hing: 'Mound RGR-7 Cemetery' },
        meta: { en: 'Mature Harappan · about 4,600 years old', hi: 'परिपक्व हड़प्पा · लगभग 4,600 वर्ष पुराना', hing: 'Mature Harappan · ~4,600 years old' },
        body: {
          en: 'RGR-7 is a mature Harappan burial ground. One skeleton from here produced the first published ancient genome from an Indus city individual (2019). The woman’s DNA showed no steppe pastoralist ancestry — one genome from one site, not a verdict on a whole civilisation.',
          hi: 'RGR-7 परिपक्व हड़प्पा का कब्रिस्तान है। यहाँ के एक कंकाल से सिंधु शहर के व्यक्ति का पहला प्रकाशित प्राचीन जीनोम (2019) मिला। उस स्त्री के DNA में स्टेपी चरवाहों का वंश नहीं दिखा — एक स्थल का एक जीनोम, पूरी सभ्यता का फ़ैसला नहीं।',
          hing: 'RGR-7 mature Harappan burial ground. Yahan ke ek skeleton se Indus city individual ka first published ancient genome (2019). Us woman ke DNA mein steppe pastoralist ancestry nahi mila — ek site ka ek genome, poori civilisation ka verdict nahi.'
        },
        source: 'Shinde et al. 2019 · Cell',
        quest: true
      },
      {
        id: 'rgr6', type: 'platform', x: 14, y: 68, w: 18, h: 9,
        name: { en: 'Mound RGR-6 · Arda', hi: 'टीला RGR-6 · अर्दा', hing: 'Mound RGR-6 · Arda' },
        meta: { en: 'Earlier settlement · Sothi-Siswal', hi: 'पुरानी बस्ती · सोथी-सिसवाल', hing: 'Earlier settlement · Sothi-Siswal' },
        body: {
          en: 'RGR-6, also called Arda, lies outside the main cluster and represents an older occupation, with pre-Harappan dates around 6,400–6,200 years before present. It was later reoccupied in the Kushan period. Not every mound at Rakhigarhi belonged to the same city at the same time.',
          hi: 'RGR-6, जिसे अर्दा भी कहते हैं, मुख्य समूह से बाहर है और पुरानी बस्ती है, जिसके पूर्व-हड़प्पाई माप लगभग 6,400–6,200 वर्ष पूर्व के हैं। बाद में कुषाण काल में यह फिर बसा। राखीगढ़ी के सारे टीले एक ही समय में एक ही शहर के नहीं थे।',
          hing: 'RGR-6 (Arda) main cluster se bahar, older occupation, pre-Harappan dates ~6,400–6,200 BP. Baad mein Kushan period mein reoccupied. Rakhigarhi ke saare mounds ek hi time pe ek hi city ke nahi the.'
        },
        source: 'Possehl 2002 · Nath 2015'
      },
      {
        id: 'houses', type: 'houses', x: 78, y: 56, w: 16, h: 16,
        name: { en: 'Lower Town Houses', hi: 'निचले शहर के घर', hing: 'Lower Town Houses' },
        meta: { en: 'Mud brick · courtyards and lanes', hi: 'मिट्टी-ईंट · आँगन और गलियाँ', hing: 'Mud brick · courtyards + lanes' },
        body: {
          en: 'Houses were built around courtyards, with rooms opening inward and lanes outside. Mud brick and baked brick were used together; the standard 1:2:4 brick ratio appears here as it does across the Indus world. Most of this quarter has never been excavated.',
          hi: 'घर आँगन के चारों ओर बने थे, कमरे भीतर की ओर खुलते और बाहर गलियाँ। मिट्टी और पकी ईंट साथ प्रयोग होती थीं; मानक 1:2:4 अनुपात यहाँ भी है जैसे पूरी सिंधु दुनिया में। इस मोहल्ले का ज़्यादातर हिस्सा कभी खोदा नहीं गया।',
          hing: 'Ghar courtyard ke around, rooms inward khulte, bahar lanes. Mud + baked brick saath; standard 1:2:4 ratio yahan bhi. Is quarter ka zyadatar hissa kabhi excavated nahi hua.'
        },
        source: 'ASI · Kenoyer 1998'
      },
      {
        id: 'market', type: 'market', x: 66, y: 42, w: 8, h: 5,
        name: { en: 'Market Street', hi: 'बाज़ार गली', hing: 'Market Street' },
        meta: { en: 'Main lane · regional exchange', hi: 'मुख्य गली · क्षेत्रीय व्यापार', hing: 'Main lane · regional exchange' },
        body: {
          en: 'A wide north–south lane through the lower town, reconstructed here as a market. Rakhigarhi sat on routes linking the Ghaggar plain to Rajasthan, Punjab and the Indus cities, and its craft goods moved along them.',
          hi: 'निचले शहर से गुज़रती चौड़ी उत्तर–दक्षिण गली, यहाँ बाज़ार के रूप में पुनर्निर्मित। राखीगढ़ी घग्गर मैदान को राजस्थान, पंजाब और सिंधु शहरों से जोड़ने वाले मार्गों पर था, और उसका कारीगरी माल इन्हीं से जाता था।',
          hing: 'Lower town se wide north–south lane, yahan market ke roop mein reconstructed. Rakhigarhi Ghaggar plain ko Rajasthan/Punjab/Indus cities se jodne wale routes pe tha, aur craft goods inhi se jaate the.'
        },
        source: 'Possehl 2002 · ASI'
      },
      {
        id: 'bath', type: 'bath', x: 24, y: 42, w: 6, h: 5,
        name: { en: 'Bathing Platform', hi: 'स्नान-मंच', hing: 'Bathing Platform' },
        meta: { en: 'Mound RGR-1 · paved floor and drain', hi: 'टीला RGR-1 · पक्का फर्श और नाली', hing: 'Mound RGR-1 · paved floor + drain' },
        body: {
          en: 'A small brick-paved bathroom with a sloped floor and a drain, the kind of private water installation found in better-built Harappan houses. Water came from a well; waste left through the street drain.',
          hi: 'ढलान वाले फर्श और नाली वाला छोटा पक्का स्नानागार, जैसा बेहतर बने हड़प्पाई घरों में मिलता है। पानी कुएँ से आता और गंदा पानी सड़क-नाली से बाहर जाता।',
          hing: 'Sloped floor + drain wala chhota brick bathroom, better-built Harappan houses jaisa. Paani well se, waste street drain se bahar.'
        },
        source: 'ASI · Jansen 1989'
      },
      {
        id: 'storage', type: 'warehouse', x: 86, y: 20, w: 10, h: 8,
        name: { en: 'Storage and Administration', hi: 'भंडार और प्रशासन', hing: 'Storage + Administration' },
        meta: { en: 'Interpretive · unpublished area', hi: 'व्याख्यात्मक · अप्रकाशित क्षेत्र', hing: 'Interpretive · unpublished area' },
        body: {
          en: 'This block is a reconstruction, not a published building. Large Harappan sites usually contain storage and administrative spaces near their cores, but at Rakhigarhi only about five per cent of the site had been excavated by 2020. The model is a hypothesis you can walk through.',
          hi: 'यह खंड पुनर्निर्माण है, प्रकाशित भवन नहीं। बड़े हड़प्पाई स्थलों के केंद्र के पास भंडार और प्रशासनिक स्थान होते हैं, पर राखीगढ़ी में 2020 तक लगभग पाँच प्रतिशत ही खुदा था। यह मॉडल एक परिकल्पना है जिसमें आप चल सकते हैं।',
          hing: 'Yeh block reconstruction hai, published building nahi. Bade Harappan sites ke core ke paas storage/admin spaces hote hain, par Rakhigarhi mein 2020 tak sirf ~5% excavated tha. Model ek hypothesis hai jisme tum chal sakte ho.'
        },
        source: 'ASI · Shinde et al. 2019'
      }
    ],
    artifacts: [
      {
        id: 'seal', art: 'script-seal', x: 60, y: 28,
        name: { en: 'Steatite Seal', hi: 'स्टीटाइट मुहर', hing: 'Steatite Seal' },
        meta: { en: 'Steatite · Indus signs and animal', hi: 'स्टीटाइट · सिंधु चिह्न और पशु', hing: 'Steatite · Indus signs + animal' },
        body: {
          en: 'A square steatite seal of the mature Harappan type, with an animal motif and a short row of Indus signs. Seals were pressed into clay to mark goods, ownership or authority; the same seal could travel with a consignment for hundreds of kilometres.',
          hi: 'परिपक्व हड़प्पा प्रकार की वर्गाकार स्टीटाइट मुहर, पशु-आकृति और सिंधु चिह्नों की छोटी पंक्ति के साथ। मुहरें मिट्टी पर दबाकर माल, स्वामित्व या अधिकार चिह्नित करती थीं; एक ही मुहर सैकड़ों किलोमीटर तक माल के साथ जा सकती थी।',
          hing: 'Mature Harappan type square steatite seal, animal motif + short Indus signs. Seals clay pe press karke goods/ownership/authority mark karte the; same seal 100s km tak consignment ke saath ja sakti thi.'
        },
        source: 'Shinde et al. 2019'
      },
      {
        id: 'mirror', art: 'mirror', x: 72, y: 62,
        name: { en: 'Copper Mirror', hi: 'ताँबे का दर्पण', hing: 'Copper Mirror' },
        meta: { en: 'Copper · burial and household find', hi: 'ताँबा · कब्र और घर से', hing: 'Copper · burial + household find' },
        body: {
          en: 'A small copper mirror, the kind placed in some Harappan graves and used in daily life. Copper was worked locally and also imported; a mirror this size needed repeated polishing to stay useful.',
          hi: 'छोटा ताँबे का दर्पण, जैसा कुछ हड़प्पाई कब्रों में रखा जाता था और रोज़मर्रा में भी काम आता था। ताँबा स्थानीय रूप से भी बनता और आयात भी होता; इतने छोटे दर्पण को उपयोगी रखने के लिए बार-बार पॉलिश चाहिए थी।',
          hing: 'Chhota copper mirror, kuch Harappan graves mein rakha jaata tha aur daily use bhi. Copper locally worked + imported; itne chhote mirror ko useful rakhne ke liye baar-baar polish chahiye thi.'
        },
        source: 'ASI'
      },
      {
        id: 'beads', art: 'beads', x: 52, y: 56,
        name: { en: 'Carnelian and Faience Beads', hi: 'कार्नेलियन और फ़ाइंस के मनके', hing: 'Carnelian + faience beads' },
        meta: { en: 'Carnelian, faience · craft production', hi: 'कार्नेलियन, फ़ाइंस · कारीगरी', hing: 'Carnelian, faience · craft production' },
        body: {
          en: 'Beads of carnelian, faience, shell and steatite are common at Rakhigarhi. Long carnelian beads required heating, chipping, drilling from both ends and polishing — a chain of specialised steps that implies full-time craftspeople.',
          hi: 'कार्नेलियन, फ़ाइंस, शंख और स्टीटाइट के मनके राखीगढ़ी में आम हैं। लंबे कार्नेलियन मनकों के लिए गर्म करना, तराशना, दोनों ओर से छिद्रण और पॉलिश — विशेषज्ञ चरणों की श्रृंखला, यानी पूर्णकालिक कारीगर।',
          hing: 'Carnelian, faience, shell aur steatite beads Rakhigarhi mein common. Long carnelian beads ke liye heating, chipping, both ends se drilling aur polishing — specialised steps, matlab full-time craftspeople.'
        },
        source: 'Kenoyer 1998 · Shinde et al. 2019'
      },
      {
        id: 'weights', art: 'weights', x: 88, y: 34,
        name: { en: 'Standard Weights', hi: 'मानक बाट', hing: 'Standard Weights' },
        meta: { en: 'Chert · binary series', hi: 'चर्ट · द्विआधारी श्रेणी', hing: 'Chert · binary series' },
        body: {
          en: 'Weights of the standard Indus binary series — 1, 2, 4, 8, 16, 32, 64 — with a base unit near 13.6 g. Finding the same system at Rakhigarhi, Mohenjo-daro and Lothal is how archaeologists trace a shared commercial culture across a million square kilometres.',
          hi: 'मानक सिंधु द्विआधारी श्रेणी के बाट — 1, 2, 4, 8, 16, 32, 64 — आधार इकाई लगभग 13.6 ग्राम। राखीगढ़ी, मोहनजोदड़ो और लोथल में वही प्रणाली मिलना दस लाख वर्ग किलोमीटर में साझा व्यापारिक संस्कृति का प्रमाण है।',
          hing: 'Standard Indus binary series weights — 1,2,4,8,16,32,64 — base ~13.6 g. Rakhigarhi, Mohenjo-daro aur Lothal mein same system milna 10 lakh km² mein shared commercial culture ka proof.'
        },
        source: 'Hemmy 1931 · Kenoyer 1998'
      },
      {
        id: 'figurine', art: 'figurine', x: 40, y: 74,
        name: { en: 'Terracotta Figurine', hi: 'टेराकोटा मूर्ति', hing: 'Terracotta Figurine' },
        meta: { en: 'Terracotta · handmade', hi: 'टेराकोटा · हाथ से बनी', hing: 'Terracotta · handmade' },
        body: {
          en: 'A hand-modelled terracotta figure, probably a woman, with wide hips and applied ornaments. Such figurines are common across Harappan sites. Their meaning is uncertain — goddess, ancestor, toy or votive — and the absence of texts keeps the question open.',
          hi: 'हाथ से गढ़ी टेराकोटा मूर्ति, संभवतः स्त्री, चौड़े कूल्हों और जड़े आभूषणों के साथ। ऐसी मूर्तियाँ हड़प्पाई स्थलों पर आम हैं। अर्थ अनिश्चित — देवी, पूर्वज, खिलौना या मन्नत — और पाठों के अभाव में सवाल खुला है।',
          hing: 'Hand-modelled terracotta figure, probably woman, wide hips + applied ornaments. Aisi figurines Harappan sites pe common. Meaning uncertain — goddess, ancestor, toy ya votive — texts ke absence mein question open.'
        },
        source: 'ASI'
      },
      {
        id: 'pot', art: 'pot', x: 78, y: 70,
        name: { en: 'Painted Jar', hi: 'चित्रित मटका', hing: 'Painted Jar' },
        meta: { en: 'Terracotta · black-on-red', hi: 'टेराकोटा · लाल पर काला', hing: 'Terracotta · black-on-red' },
        body: {
          en: 'A black-on-red painted jar of a common Harappan shape, used for storing grain, water or oil. Pottery styles change over time and are one of the main tools archaeologists use to date layers at a site like Rakhigarhi.',
          hi: 'लाल सतह पर काले चित्रों वाला मटका, सामान्य हड़प्पाई आकार, अनाज, पानी या तेल रखने के लिए। मिट्टी के बर्तनों की शैली समय के साथ बदलती है और राखीगढ़ी जैसे स्थल की परतों की तिथि तय करने का मुख्य साधन है।',
          hing: 'Black-on-red painted jar, common Harappan shape, grain/water/oil storage ke liye. Pottery styles time ke saath badalti hain aur Rakhigarhi jaisi site ki layers date karne ka main tool hain.'
        },
        source: 'ASI · Kenoyer 1998'
      },
      {
        id: 'bangle', art: 'bangle', x: 30, y: 32,
        name: { en: 'Shell Bangle', hi: 'शंख की चूड़ी', hing: 'Shell Bangle' },
        meta: { en: 'Shell · everyday ornament', hi: 'शंख · रोज़मर्रा का आभूषण', hing: 'Shell · everyday ornament' },
        body: {
          en: 'Bangles cut from shell were everyday ornaments across the Indus world. Their manufacture left rings of waste shell in workshops, a small signature that helps archaeologists identify craft areas even when the finished objects are gone.',
          hi: 'शंख से काटी चूड़ियाँ सिंधु दुनिया में रोज़मर्रा के गहने थीं। इनके निर्माण से कार्यशालाओं में शंख के छल्ले-अपशिष्ट बचते थे, जो पुरातत्वविदों को तैयार वस्तुओं के बिना भी कारीगरी क्षेत्र पहचानने में मदद करते हैं।',
          hing: 'Shell se cut bangles Indus world mein everyday ornaments. Manufacturing se workshops mein shell waste rings bachte the, jo archaeologists ko finished objects ke bina bhi craft areas identify karne mein help karte hain.'
        },
        source: 'Kenoyer 1998'
      },
      {
        id: 'largest', art: 'script-tablet', x: 112, y: 82, egg: true,
        name: { en: 'How Big Is “Largest”?', hi: '“सबसे बड़ा” कितना बड़ा?', hing: '“Largest” kitna large?' },
        meta: { en: 'Area debate · 80–100+ ha core vs 300–350 ha claim', hi: 'क्षेत्र विवाद · 80–100+ हेक्टेयर कोर बनाम 300–350 हेक्टेयर दावा', hing: 'Area debate · 80–100+ ha core vs 300–350 ha claim' },
        body: {
          en: 'Most scholars put the mature urban core of Rakhigarhi at 80 to 100+ hectares across five integrated mounds. After two more mounds were reported in 2014, the ASI claimed a total spread of 300–350 hectares, which would make it the largest Harappan site. The catch: the larger figure includes outlying remains that may never have formed one city at one time.',
          hi: 'अधिकांश विद्वान राखीगढ़ी के परिपक्व शहरी कोर को पाँच जुड़े टीलों में 80 से 100+ हेक्टेयर मानते हैं। 2014 में दो और टीलों की सूचना के बाद ASI ने कुल 300–350 हेक्टेयर दावा किया, जो इसे सबसे बड़ा हड़प्पाई स्थल बनाता। पेच: बड़ा आँकड़ा बाहरी अवशेषों को जोड़ता है जो शायद कभी एक समय में एक शहर नहीं बने।',
          hing: 'Most scholars mature urban core ko 5 integrated mounds mein 80–100+ ha maante hain. 2014 mein 2 aur mounds ke baad ASI ne total 300–350 ha claim kiya, jo isse largest Harappan site banata. Catch: bada figure outlying remains include karta hai jo shayad kabhi ek time pe ek city nahi bane.'
        },
        source: 'Nath et al. 2015 · ASI 2014',
        eggNote: { en: 'Area depends on where you stop measuring.', hi: 'क्षेत्र इस पर निर्भर है कि माप कहाँ रोकें।', hing: 'Area depends on where you stop measuring.' }
      },
      {
        id: 'five-percent', art: 'brick', x: 120, y: 44, egg: true,
        name: { en: 'Ninety-Five Per Cent Underground', hi: 'पंचानवे प्रतिशत ज़मीन के नीचे', hing: '95% still underground' },
        meta: { en: 'By 2020 · about 5% excavated', hi: '2020 तक · लगभग 5% उत्खनित', hing: 'By 2020 · ~5% excavated' },
        body: {
          en: 'By 2020 only about five per cent of Rakhigarhi had been excavated by the ASI and Deccan College. The largest Harappan site is also one of the least understood. Every reconstruction you walk through here is a provisional model built from trenches, surveys and comparisons.',
          hi: '2020 तक राखीगढ़ी का लगभग पाँच प्रतिशत ही ASI और डेक्कन कॉलेज ने खोदा था। सबसे बड़ा हड़प्पाई स्थल सबसे कम समझे गए स्थलों में भी है। यहाँ जो भी पुनर्निर्माण आप देखते हैं, वह खाइयों, सर्वेक्षणों और तुलनाओं से बना अस्थायी मॉडल है।',
          hing: '2020 tak Rakhigarhi ka sirf ~5% ASI aur Deccan College ne excavate kiya. Largest Harappan site sabse kam understood mein bhi hai. Yahan ka har reconstruction trenches, surveys aur comparisons se bana provisional model hai.'
        },
        source: 'Shinde et al. 2019 · ASI',
        eggNote: { en: 'The biggest site is mostly still buried.', hi: 'सबसे बड़ा स्थल ज़्यादातर अब भी दबा है।', hing: 'Biggest site mostly still buried.' }
      },
      {
        id: 'dna', art: 'grave', x: 108, y: 16, egg: true,
        name: { en: 'One Genome, Many Questions', hi: 'एक जीनोम, कई सवाल', hing: 'One genome, many questions' },
        meta: { en: 'RGR-7 · ancient DNA · 2019', hi: 'RGR-7 · प्राचीन DNA · 2019', hing: 'RGR-7 · ancient DNA · 2019' },
        body: {
          en: 'In 2019 a team published DNA from a woman buried at RGR-7. Her genome showed no steppe pastoralist ancestry. That is a real and important result — but it is one individual from one site. It cannot by itself settle how every Indus population moved, mixed or changed.',
          hi: '2019 में एक टीम ने RGR-7 में दफ़न एक स्त्री का DNA प्रकाशित किया। उसके जीनोम में स्टेपी चरवाहों का वंश नहीं था। यह असली और महत्वपूर्ण परिणाम है — पर एक स्थल की एक व्यक्ति है। यह अकेले यह तय नहीं कर सकता कि हर सिंधु आबादी कैसे चली, मिली या बदली।',
          hing: '2019 mein team ne RGR-7 ki ek woman ka DNA publish kiya. Uske genome mein steppe pastoralist ancestry nahi thi. Real aur important result — par ek site ki ek individual. Yeh akela decide nahi kar sakta ki har Indus population kaise move/mix/change hui.'
        },
        source: 'Shinde et al. 2019 · Cell',
        eggNote: { en: 'One burial is not a population.', hi: 'एक दफ़न आबादी नहीं होती।', hing: 'One burial population nahi hoti.' }
      }
    ],
    npcs: [
      { role: 'archaeologist', x: 60, y: 24, female: true, line: { en: 'We have opened a trench here and another 200 metres away. The gaps between them are the real story.', hi: 'यहाँ एक खाई खोली है और 200 मीटर दूर दूसरी। असली कहानी इनके बीच के खाली हिस्से में है।', hing: 'Yahan ek trench khuli hai aur 200 m door dusri. Real story inke beech ke gaps mein hai.' } },
      { role: 'potter', x: 80, y: 60, line: { en: 'Black on red, a row of peacocks, and a rim that does not drip. That is a good jar.', hi: 'लाल पर काला, मोरों की पंक्ति, और ऐसा किनारा जो टपकता नहीं। यही अच्छा मटका है।', hing: 'Black on red, peacocks ki row, aur aisa rim jo drip na kare. Yahi good jar hai.' } },
      { role: 'trader', x: 96, y: 40, line: { en: 'Ghaggar to the west, Rajasthan to the south. Everything passes through somewhere.', hi: 'पश्चिम में घग्गर, दक्षिण में राजस्थान। सब कुछ कहीं से होकर जाता है।', hing: 'West mein Ghaggar, south mein Rajasthan. Sab kuch kahin se hoke jaata hai.' } },
      { role: 'water', x: 72, y: 38, female: true, line: { en: 'The well is deep. In a dry year, that is the whole difference between staying and leaving.', hi: 'कुआँ गहरा है। सूखे साल में यही फ़र्क है रुकने और जाने में।', hing: 'Well gehra hai. Dry year mein yahi difference hai stay aur leave mein.' } },
      { role: 'child', x: 58, y: 80, scale: 0.78, line: { en: 'The archaeologist said my village is sitting on a city. I already knew. My house is full of old bricks.', hi: 'पुरातत्वविद् ने कहा मेरा गाँव एक शहर पर बसा है। मुझे पता था। मेरा घर पुरानी ईंटों से भरा है।', hing: 'Archaeologist ne kaha mera gaon ek city pe basa hai. Mujhe pata tha. Mera ghar old bricks se bhara hai.' } }
    ],
    animals: [
      { kind: 'bull', x: 84, y: 48 }, { kind: 'buffalo', x: 56, y: 68 },
      { kind: 'goat', x: 36, y: 82 }, { kind: 'dog', x: 70, y: 72 },
      { kind: 'peacock', x: 118, y: 28 }, { kind: 'cat', x: 46, y: 36 }
    ],
    quests: ['rgr1', 'rgr3', 'rgr7'],
    questTitle: { en: 'Find Mound RGR-1, the craft workshops and the cemetery', hi: 'टीला RGR-1, कारीगरी कार्यशालाएँ और कब्रिस्तान खोजें', hing: 'Mound RGR-1, craft workshops aur cemetery dhoondo' },
    intro: {
      en: 'Unlocked by your excavation: Rakhigarhi, the largest-known Harappan site by total spread, in the Ghaggar plain of Haryana. Five mounds form the urban core, a sixth is an older settlement, and a seventh is a cemetery. Only about five per cent has been excavated, so this city is a hypothesis you can walk through — brick by brick, trench by trench.',
      hi: 'आपके उत्खनन से खुला: राखीगढ़ी, कुल विस्तार से सबसे बड़ा ज्ञात हड़प्पाई स्थल, हरियाणा के घग्गर मैदान में। पाँच टीले शहरी कोर बनाते हैं, छठा पुरानी बस्ती और सातवाँ कब्रिस्तान। लगभग पाँच प्रतिशत ही खुदा है, इसलिए यह शहर एक परिकल्पना है जिसमें आप चल सकते हैं — ईंट-ईंट, खाई-खाई।',
      hing: 'Tumhare excavation se unlocked: Rakhigarhi, total spread se largest-known Harappan site, Haryana ke Ghaggar plain mein. 5 mounds urban core, 6th older settlement, 7th cemetery. Sirf ~5% excavated, isliye yeh city ek hypothesis hai jisme tum chal sakte ho — brick by brick, trench by trench.'
    },
    highlights: [
      { en: 'Largest site by spread', hi: 'विस्तार से सबसे बड़ा स्थल', hing: 'Largest site by spread' },
      { en: 'Mound RGR-7 cemetery', hi: 'टीला RGR-7 कब्रिस्तान', hing: 'Mound RGR-7 cemetery' },
      { en: 'About 5% excavated', hi: 'लगभग 5% उत्खनित', hing: 'About 5% excavated' }
    ],
    locked: true,
    eggs: 3
  };
  IVC.CITY_ORDER.push('rakhigarhi');
})(window.IVC);
