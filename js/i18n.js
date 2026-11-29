/* ═══════════════════════════════════════════════════════════════
   i18n — English / हिन्दी / Hinglish (Gen-Z)
   ═══════════════════════════════════════════════════════════════ */
window.IVC = window.IVC || {};
(function (IVC) {
  const dict = {
    /* nav & global */
    nav_home: { en: 'Home', hi: 'होम', hing: 'Home' },
    nav_cities: { en: 'Cities', hi: 'शहर', hing: 'Cities' },
    nav_map: { en: 'Map', hi: 'नक्शा', hing: 'Map' },
    nav_games: { en: 'Games', hi: 'खेल', hing: 'Games' },
    nav_codex: { en: 'Codex', hi: 'कोडेक्स', hing: 'Codex' },
    nav_settings: { en: 'Settings', hi: 'सेटिंग्स', hing: 'Settings' },
    close: { en: 'Close', hi: 'बंद करें', hing: 'Band karo' },
    back: { en: 'Back', hi: 'वापस', hing: 'Wapas' },
    loading: { en: 'Loading…', hi: 'लोड हो रहा है…', hing: 'Load ho raha hai…' },

    /* hero */
    hero_eyebrow: { en: 'BRONZE AGE · 3300–1300 BCE', hi: 'कांस्य युग · 3300–1300 ई.पू.', hing: 'BRONZE AGE · 3300–1300 BCE' },
    hero_title_1: { en: 'Walk through the', hi: 'चलिए, इस', hing: 'Chalo ghoomein' },
    hero_title_2: { en: 'Indus', hi: 'सिंधु', hing: 'Indus' },
    hero_title_3: { en: 'before it was dust.', hi: 'की धूल बनने से पहले।', hing: 'dust banne se pehle.' },
    hero_sub: {
      en: 'Five cities, rebuilt brick by brick in pixels. Wander Harappa, Mohenjo-daro, Dholavira and Lothal — then excavate the buried fifth. Read the seals, follow the drains, meet the people, and find what the archaeologists left behind.',
      hi: 'पाँच शहर, ईंट-दर-ईंट पिक्सल में फिर से बने। हड़प्पा, मोहनजोदड़ो, धोलावीरा और लोथल में घूमिए — फिर दबे हुए पाँचवें शहर को खोदिए। मुहरें पढ़िए, नालियों पर चलिए, लोगों से मिलिए — और वो ढूँढिए जो पुरातत्वविदों ने छोड़ा था।',
      hing: 'Paanch sheher, brick-by-brick pixels mein rebuilt. Harappa, Mohenjo-daro, Dholavira aur Lothal mein ghoomo — phir buried fifth city excavate karo. Seals padho, drains follow karo, logon se milo — aur woh chhupi cheezein dhoondo jo archaeologists ne chhodi thi.'
    },
    hero_cta1: { en: 'Enter a city', hi: 'शहर में जाएँ', hing: 'City mein ghuso' },
    hero_cta2: { en: 'Open the map', hi: 'नक्शा खोलें', hing: 'Map kholo' },
    stat_cities: { en: 'cities', hi: 'शहर', hing: 'cities' },
    stat_sites: { en: 'mapped sites', hi: 'स्थल', hing: 'sites' },
    stat_eggs: { en: 'hidden eggs', hi: 'छिपे राज़', hing: 'hidden eggs' },
    stat_games: { en: 'games', hi: 'खेल', hing: 'games' },
    live_dig: { en: 'LIVE PIXEL DIG', hi: 'लाइव पिक्सल खुदाई', hing: 'LIVE PIXEL DIG' },

    /* home sections */
    cities_eyebrow: { en: 'THE GREAT CITIES', hi: 'महान शहर', hing: 'THE GREAT CITIES' },
    cities_title: { en: 'Pick a mound. Start digging.', hi: 'एक टीला चुनिए। खुदाई शुरू कीजिए।', hing: 'Ek mound pick karo. Digging shuru.' },
    cities_sub: {
      en: 'Each city is a hand-laid tile map based on published excavation plans — citadels, streets, granaries, baths and reservoirs included.',
      hi: 'हर शहर प्रकाशित उत्खनन योजनाओं पर आधारित हाथ से बना टाइल नक्शा है — गढ़ी, गलियाँ, अन्नागार, स्नानागार और जलाशय शामिल।',
      hing: 'Har city ek hand-laid tile map hai, published excavation plans ke base pe — citadel, streets, granaries, baths aur reservoirs sab included.'
    },
    explore_eyebrow: { en: 'EXPLORE EVERYTHING', hi: 'सब कुछ देखिए', hing: 'SAB KUCH EXPLORE KARO' },
    explore_title: { en: 'The whole site, at a glance.', hi: 'पूरी साइट, एक नज़र में।', hing: 'Poora site, ek nazar mein.' },
    explore_sub: { en: 'Twelve ways in: 3D cities lit by torches at night, six games, a living map, a museum, a codex, a decline diorama, a music player, a pup with a house and a clay seal to press.', hi: 'बारह रास्ते: रात में मशालों से रोशन 3D शहर, छह खेल, जीवंत नक्शा, संग्रहालय, कोडेक्स, पतन का दृश्य, संगीत प्लेयर, घर वाला पिल्ला और दबाने को मिट्टी की मुहर।', hing: 'Baarah raaste: raat mein mashaalon se roshan 3D cities, 6 games, living map, museum, codex, decline diorama, music player, ghar wala pup aur press karne ko clay seal.' },
    fact_label: { en: 'FROM THE FIELD NOTES', hi: 'फील्ड नोट्स से', hing: 'FIELD NOTES SE' },
    another_fact: { en: 'Another fact', hi: 'एक और तथ्य', hing: 'Ek aur fact' },
    footer_note: {
      en: 'An independent, non-commercial pixel tribute to the Indus Valley Civilisation. Reconstructions are interpretive; positions and proportions are simplified for play.',
      hi: 'सिंधु घाटी सभ्यता को एक स्वतंत्र, गैर-व्यावसायिक पिक्सल श्रद्धांजलि। पुनर्निर्माण व्याख्यात्मक हैं; स्थिति और अनुपात खेल के लिए सरल किए गए हैं।',
      hing: 'Indus Valley Civilisation ko ek independent, non-commercial pixel tribute. Reconstructions interpretive hain; positions aur proportions game ke liye simplify kiye gaye hain.'
    },
    footer_made: { en: 'Built with canvas, curiosity and no external art.', hi: 'कैनवास, जिज्ञासा और बिना किसी बाहरी कला से बना।', hing: 'Canvas, curiosity aur zero external art se bana.' },

    /* cities page */
    cities_page_title: { en: 'Five cities. Five ways of living with water.', hi: 'पाँच शहर। पानी के साथ जीने के पाँच तरीके।', hing: 'Paanch sheher. Paani ke saath jeene ke paanch tareeke.' },
    cities_page_sub: {
      en: 'Use WASD / arrows or the on-screen stick to walk. Stand near a glowing marker and press E — or tap it — to inspect.',
      hi: 'चलने के लिए WASD / तीर कुंजियाँ या स्क्रीन का जॉयस्टिक इस्तेमाल करें। चमकते निशान के पास खड़े होकर E दबाएँ — या उसे टैप करें।',
      hing: 'WASD / arrows ya on-screen stick se chalo. Glowing marker ke paas jao aur E dabao — ya tap karo — inspect karne ke liye.'
    },
    note_controls_t: { en: 'Controls', hi: 'नियंत्रण', hing: 'Controls' },
    note_controls_d: {
      en: 'Desktop: WASD / arrow keys, E to inspect, M for map, Esc to close. Mobile: drag the joystick, tap markers and the round action button.',
      hi: 'डेस्कटॉप: WASD / तीर, E से निरीक्षण, M से नक्शा, Esc से बंद। मोबाइल: जॉयस्टिक खींचें, निशान टैप करें और गोल एक्शन बटन दबाएँ।',
      hing: 'Desktop: WASD / arrows, E to inspect, M for map, Esc to close. Mobile: joystick drag karo, markers tap karo aur round action button dabao.'
    },
    note_accuracy_t: { en: 'On accuracy', hi: 'सटीकता के बारे में', hing: 'Accuracy ki baat' },
    note_accuracy_d: {
      en: 'Street grids, monument positions and building forms follow published plans. Scale, colours and daily life are interpretive reconstructions, not photographs.',
      hi: 'गली-ग्रिड, स्मारकों की स्थिति और इमारतों के रूप प्रकाशित योजनाओं का पालन करते हैं। पैमाना, रंग और दैनिक जीवन व्याख्यात्मक पुनर्निर्माण हैं, तस्वीरें नहीं।',
      hing: 'Street grids, monument positions aur building forms published plans follow karte hain. Scale, colours aur daily life interpretive hain, photos nahi.'
    },
    note_time_t: { en: 'Time of day', hi: 'दिन का समय', hing: 'Time of day' },
    note_time_d: { en: 'The sun moves on its own. Change its speed, or freeze it, in Settings.', hi: 'सूरज अपने आप चलता है। सेटिंग्स में गति बदलें या रोक दें।', hing: 'Sun apne aap chalta hai. Settings mein speed badlo ya freeze kar do.' },

    /* map */
    map_eyebrow: { en: 'THE SUBCONTINENT · c. 2600–1900 BCE', hi: 'उपमहाद्वीप · लगभग 2600–1900 ई.पू.', hing: 'SUBCONTINENT · c. 2600–1900 BCE' },
    map_title: { en: 'A civilisation the size of Europe.', hi: 'यूरोप जितनी बड़ी सभ्यता।', hing: 'Europe jitni badi civilisation.' },
    map_sub: {
      en: 'Over 1,000 known settlements across modern Pakistan, India and Afghanistan. Tap any dot for the site file.',
      hi: 'आज के पाकिस्तान, भारत और अफ़ग़ानिस्तान में 1,000 से अधिक ज्ञात बस्तियाँ। किसी भी बिंदु को टैप करें।',
      hing: 'Aaj ke Pakistan, India aur Afghanistan mein 1,000+ known settlements. Kisi bhi dot pe tap karo.'
    },
    filter_all: { en: 'All sites', hi: 'सभी स्थल', hing: 'Sab sites' },
    filter_major: { en: 'Major cities', hi: 'प्रमुख शहर', hing: 'Major cities' },
    filter_coastal: { en: 'Coastal', hi: 'तटीय', hing: 'Coastal' },
    filter_late: { en: 'Late Harappan', hi: 'उत्तर हड़प्पा', hing: 'Late Harappan' },
    map_hint: { en: 'Tap a site · scroll to zoom', hi: 'स्थल टैप करें · ज़ूम के लिए स्क्रॉल', hing: 'Site tap karo · scroll to zoom' },
    map_pick: { en: 'SITE FILE', hi: 'स्थल फ़ाइल', hing: 'SITE FILE' },
    map_visit: { en: 'Walk this city', hi: 'इस शहर में चलें', hing: 'Is city mein chalo' },
    map_fine: {
      en: 'Coastline and rivers are simplified for legibility. Site positions use published coordinates. The Ghaggar–Hakra is shown as a dashed palaeochannel.',
      hi: 'तटरेखा और नदियाँ पठनीयता के लिए सरल की गई हैं। स्थलों की स्थिति प्रकाशित निर्देशांकों पर है। घग्गर–हाकरा को डैश्ड पुरा-वाहिका के रूप में दिखाया गया है।',
      hing: 'Coastline aur rivers legibility ke liye simplified hain. Site positions published coordinates pe hain. Ghaggar–Hakra dashed palaeochannel hai.'
    },

    /* city HUD */
    egg_found: { en: 'Easter egg found', hi: 'ईस्टर एग मिला', hing: 'Easter egg mil gaya' },
    next_stop: { en: 'Next stop', hi: 'अगला पड़ाव', hing: 'Next stop' },
    city_map: { en: 'City plan', hi: 'शहर की योजना', hing: 'City plan' },
    quest_label: { en: 'Field quest', hi: 'फील्ड क्वेस्ट', hing: 'Field quest' },
    all_found: { en: 'All quest stops found', hi: 'सभी पड़ाव मिल गए', hing: 'Saare stops mil gaye' },

    /* games */
    games_eyebrow: { en: 'PLAY THE BRONZE AGE', hi: 'कांस्य युग खेलिए', hing: 'BRONZE AGE KHELO' },
    games_title: { en: 'Six games. One lost civilisation.', hi: 'छह खेल। एक खोई सभ्यता।', hing: 'Chhe games. Ek lost civilisation.' },
    games_sub: {
      en: 'Every mechanic is borrowed from something the Harappans actually did: seals, drains, binary weights, the Lothal–Meluhha trade and the slow work of excavation.',
      hi: 'हर तंत्र हड़प्पावासियों के वास्तविक काम से लिया गया है: मुहरें, नालियाँ, द्विआधारी बाट, लोथल–मेलुहा व्यापार और उत्खनन का धीमा काम।',
      hing: 'Har mechanic Harappans ke real kaam se aaya hai: seals, drains, binary weights, Lothal–Meluhha trade aur excavation ka slow kaam.'
    },
    games_all: { en: 'All games', hi: 'सभी खेल', hing: 'Saare games' },
    play: { en: 'Play', hi: 'खेलें', hing: 'Khelo' },
    best: { en: 'Best', hi: 'सर्वश्रेष्ठ', hing: 'Best' },
    moves: { en: 'Moves', hi: 'चालें', hing: 'Moves' },
    time: { en: 'Time', hi: 'समय', hing: 'Time' },
    win: { en: 'Solved!', hi: 'हल हो गया!', hing: 'Solved!' },
    try_again: { en: 'Try again', hi: 'फिर कोशिश करें', hing: 'Phir try karo' },
    level: { en: 'Level', hi: 'स्तर', hing: 'Level' },
    restart: { en: 'Restart', hi: 'फिर से', hing: 'Restart' },

    /* codex */
    codex_eyebrow: { en: "THE EXPLORER'S CODEX", hi: 'खोजी की कोडेक्स', hing: "EXPLORER'S CODEX" },
    codex_title: { en: 'Everything you have noticed.', hi: 'जो कुछ आपने देखा।', hing: 'Jo kuch tumne notice kiya.' },
    codex_sub: {
      en: 'Artefacts you have inspected and easter eggs you have uncovered. The Indus script is still undeciphered — but these stories are not.',
      hi: 'आपने जो कलाकृतियाँ देखीं और जो छिपे राज़ खोले। सिंधु लिपि आज भी अपठित है — लेकिन ये कहानियाँ नहीं।',
      hing: 'Artefacts jo tumne inspect kiye aur eggs jo uncover kiye. Indus script abhi bhi undeciphered hai — par ye stories nahi.'
    },
    codex_hint: {
      en: 'Hint: look for the tiny gold sparkle. It only appears when you are close.',
      hi: 'संकेत: छोटी सुनहरी चमक देखें। वह पास आने पर ही दिखती है।',
      hing: 'Hint: chhoti gold sparkle dekho. Woh paas aane pe hi dikhti hai.'
    },
    tab_eggs: { en: 'Easter eggs', hi: 'छिपे राज़', hing: 'Easter eggs' },
    tab_artefacts: { en: 'Artefacts', hi: 'कलाकृतियाँ', hing: 'Artefacts' },
    tab_all: { en: 'All', hi: 'सब', hing: 'Sab' },
    eggs_found: { en: 'eggs found', hi: 'राज़ मिले', hing: 'eggs mile' },
    undiscovered: { en: 'Undiscovered', hi: 'अनदेखा', hing: 'Undiscovered' },
    locked_hint: { en: 'Keep exploring. The sparkle is real.', hi: 'खोजते रहिए। चमक सच है।', hing: 'Explore karte raho. Sparkle real hai.' },

    /* settings */
    settings_eyebrow: { en: 'YOUR DIG, YOUR RULES', hi: 'आपकी खुदाई, आपके नियम', hing: 'YOUR DIG, YOUR RULES' },
    settings_title: { en: 'Settings.', hi: 'सेटिंग्स।', hing: 'Settings.' },
    settings_sub: { en: 'Every feature on the site can be tuned here. Changes save automatically.', hi: 'साइट की हर सुविधा यहाँ से बदलें। बदलाव अपने आप सहेजे जाते हैं।', hing: 'Site ka har feature yahan se tune karo. Changes auto-save hote hain.' },
    reset_progress: { en: 'Reset all progress', hi: 'सारी प्रगति रीसेट करें', hing: 'Saari progress reset karo' },
    reset_note: { en: 'Clears codex finds and game bests. Settings are kept.', hi: 'कोडेक्स और खेल रिकॉर्ड मिटाता है। सेटिंग्स रहती हैं।', hing: 'Codex finds aur game bests clear karega. Settings rahenge.' },
    reset_confirm: { en: 'Reset everything? This cannot be undone.', hi: 'सब कुछ रीसेट करें? इसे वापस नहीं लाया जा सकता।', hing: 'Sab reset? Ye undo nahi hoga.' },

    /* settings groups & rows */
    set_group_look: { en: 'LOOK & FEEL', hi: 'रूप-रंग', hing: 'LOOK & FEEL' },
    set_group_world: { en: 'THE WORLD', hi: 'दुनिया', hing: 'THE WORLD' },
    set_group_audio: { en: 'SOUND', hi: 'आवाज़', hing: 'SOUND' },
    set_group_stamps: { en: 'SEAL STAMPS', hi: 'मुहर छापें', hing: 'SEAL STAMPS' },
    set_group_games: { en: 'GAMES', hi: 'खेल', hing: 'GAMES' },
    set_group_access: { en: 'ACCESSIBILITY', hi: 'सुगम्यता', hing: 'ACCESSIBILITY' },
    set_group_data: { en: 'PROGRESS', hi: 'प्रगति', hing: 'PROGRESS' },

    set_lang: { en: 'Language', hi: 'भाषा', hing: 'Language' },
    set_lang_d: { en: 'English, हिन्दी, or Hinglish with a Gen-Z accent.', hi: 'अंग्रेज़ी, हिन्दी या जेन-ज़ेड अंदाज़ में हिंग्लिश।', hing: 'English, Hindi ya Gen-Z Hinglish.' },
    set_theme: { en: 'Day / night mode', hi: 'दिन / रात मोड', hing: 'Day / Night mode' },
    set_theme_d: { en: 'Auto follows your local clock. Transitions are smoothed.', hi: 'ऑटो आपकी घड़ी के अनुसार। बदलाव धीमे और सहज हैं।', hing: 'Auto tumhari local clock follow karta hai. Transitions smooth hain.' },
    set_theme_auto: { en: 'Auto', hi: 'ऑटो', hing: 'Auto' },
    set_theme_day: { en: 'Day', hi: 'दिन', hing: 'Day' },
    set_theme_night: { en: 'Night', hi: 'रात', hing: 'Night' },
    set_pixel: { en: 'Pixel scale', hi: 'पिक्सल स्केल', hing: 'Pixel scale' },
    set_pixel_d: { en: 'Chunkier pixels, or a wider view of the city.', hi: 'मोटे पिक्सल, या शहर का चौड़ा दृश्य।', hing: 'Mote pixels, ya city ka wider view.' },
    set_crt: { en: 'CRT scanlines', hi: 'सीआरटी स्कैनलाइन', hing: 'CRT scanlines' },
    set_crt_d: { en: 'A soft 1990s monitor texture over the whole site.', hi: 'पूरी साइट पर 1990 के मॉनिटर जैसी बनावट।', hing: 'Poori site pe 90s monitor wali feel.' },
    set_grain: { en: 'Film grain', hi: 'फ़िल्म ग्रेन', hing: 'Film grain' },
    set_grain_d: { en: 'Animated paper grain. Off = cleaner and faster.', hi: 'हिलता कागज़ी दाना। बंद = साफ़ और तेज़।', hing: 'Animated paper grain. Off = cleaner + faster.' },
    set_time: { en: 'Time of day', hi: 'दिन का समय', hing: 'Time of day' },
    set_time_d: { en: 'Set the sun manually. Auto-advance continues from here.', hi: 'सूरज खुद सेट करें। आगे अपने आप चलेगा।', hing: 'Sun manually set karo. Auto aage yahin se chalega.' },
    set_speed: { en: 'Day length', hi: 'दिन की लंबाई', hing: 'Day length' },
    set_speed_d: { en: 'How fast the city sky moves. Frozen stops the clock.', hi: 'शहर का आसमान कितनी तेज़ी से बदले। रुका हुआ घड़ी रोक देता है।', hing: 'City sky kitni fast move kare. Frozen = clock stop.' },
    set_labels: { en: 'Place labels', hi: 'स्थान नाम', hing: 'Place labels' },
    set_labels_d: { en: 'Show monument names in the world.', hi: 'दुनिया में स्मारकों के नाम दिखाएँ।', hing: 'World mein monument names dikhao.' },
    set_minimap: { en: 'Minimap', hi: 'मिनी-नक्शा', hing: 'Minimap' },
    set_minimap_d: { en: 'A live city plan in the corner.', hi: 'कोने में जीवंत शहर नक्शा।', hing: 'Corner mein live city plan.' },
    set_hints: { en: 'Explorer hints', hi: 'खोजी संकेत', hing: 'Explorer hints' },
    set_hints_d: { en: 'Sparkles and prompts for hidden easter eggs.', hi: 'छिपे राज़ों के लिए चमक और संकेत।', hing: 'Hidden eggs ke liye sparkles aur prompts.' },
    set_music: { en: 'Music', hi: 'संगीत', hing: 'Music' },
    set_music_d: { en: 'Procedural tanpura, flute and tabla. No audio files.', hi: 'तानपुरा, बाँसुरी और तबला — सब कोड से बना। कोई ऑडियो फ़ाइल नहीं।', hing: 'Procedural tanpura, flute aur tabla. Zero audio files.' },
    set_music_vol: { en: 'Music volume', hi: 'संगीत की आवाज़', hing: 'Music volume' },
    set_track: { en: 'Soundtrack', hi: 'धुन', hing: 'Soundtrack' },
    set_sfx: { en: 'Sound effects', hi: 'ध्वनि प्रभाव', hing: 'Sound effects' },
    set_sfx_d: { en: 'Footsteps, water, seals and clicks.', hi: 'कदम, पानी, मुहरें और क्लिक।', hing: 'Footsteps, paani, seals aur clicks.' },
    set_sfx_vol: { en: 'Effects volume', hi: 'प्रभाव की आवाज़', hing: 'SFX volume' },
    set_motion: { en: 'Reduce motion', hi: 'गति कम करें', hing: 'Reduce motion' },
    set_motion_d: { en: 'Stops background animation and screen shake.', hi: 'पृष्ठभूमि एनिमेशन और स्क्रीन हिलना रोकता है।', hing: 'Background animation aur screen shake band.' },
    set_speedrun: { en: 'Fast travel', hi: 'तेज़ यात्रा', hing: 'Fast travel' },
    set_speedrun_d: { en: 'Hold Shift to walk faster in the cities.', hi: 'शहरों में तेज़ चलने के लिए Shift दबाएँ।', hing: 'Cities mein fast chalne ke liye Shift dabao.' },
    set_sync: { en: 'Sync UI to city clock', hi: 'UI को शहर की घड़ी से जोड़ें', hing: 'UI ko city clock se sync karo' },
    set_sync_d: { en: 'The website theme follows the in-city time of day.', hi: 'साइट का रूप शहर के समय के साथ बदले।', hing: 'Website theme city time follow kare.' },
    set_companion: { en: 'Animal companion', hi: 'पशु साथी', hing: 'Animal companion' },
    set_companion_d: { en: 'A dog, cat or prehistoric sabre-tooth cub follows your cursor everywhere.', hi: 'एक कुत्ता, बिल्ली या प्रागैतिहासिक शावक हर जगह आपके कर्सर के पीछे चलेगा।', hing: 'Ek dog, cat ya prehistoric cub har jagah tumhare cursor ke peeche chalega.' },
    set_companion_kind: { en: 'Companion', hi: 'साथी', hing: 'Companion' },
    companion_dog: { en: 'Dog · Sheru', hi: 'कुत्ता · शेरू', hing: 'Dog · Sheru' },
    companion_smilodon: { en: 'Sabre-tooth cub · Dantu', hi: 'सेबर-टूथ शावक · दंतु', hing: 'Sabre-tooth cub · Dantu' },
    set_companion_kind_d: { en: 'Pick a breed — they sit, scratch, nap and wander on their own.', hi: 'नस्ल चुनें — वे खुद बैठते, खुजलाते, सोते और घूमते हैं।', hing: 'Breed chuno — woh khud baithte, khujlate, sote aur ghoomte hain.' },
    breed_dog: { en: 'Golden pup · Sheru', hi: 'सुनहरा पिल्ला · शेरू', hing: 'Golden pup · Sheru' },
    breed_beagle: { en: 'Beagle · Moti', hi: 'बीगल · मोती', hing: 'Beagle · Moti' },
    breed_husky: { en: 'Husky · Barfi', hi: 'हस्की · बर्फी', hing: 'Husky · Barfi' },
    breed_dalmatian: { en: 'Dalmatian · Chitti', hi: 'डालमेशियन · चित्ती', hing: 'Dalmatian · Chitti' },
    breed_pug: { en: 'Pug · Bholu', hi: 'पग · भोलू', hing: 'Pug · Bholu' },
    breed_pariah: { en: 'Indian pariah · Kalu', hi: 'देसी कुत्ता · कालू', hing: 'Desi pariah · Kalu' },
    set_camera: { en: 'Camera view', hi: 'कैमरा दृश्य', hing: 'Camera view' },
    set_camera_d: { en: 'Tilted 3D, isometric or flat top-down. In a city press V to switch, Q and R to rotate.', hi: 'झुका 3D, आइसोमेट्रिक या सपाट ऊपरी दृश्य। शहर में V से बदलें, Q और R से घुमाएँ।', hing: 'Tilted 3D, isometric ya flat top-down. City mein V se badlo, Q aur R se ghumao.' },
    view_tilt: { en: 'Tilted 3D', hi: 'झुका 3D', hing: 'Tilted 3D' },
    view_iso: { en: 'Isometric', hi: 'आइसोमेट्रिक', hing: 'Isometric' },
    view_top: { en: 'Top-down', hi: 'ऊपर से', hing: 'Top-down' },
    companion_cat: { en: 'Cat · Billo', hi: 'बिल्ली · बिल्लो', hing: 'Cat · Billo' },

    /* museum */    nav_museum: { en: 'Museum', hi: 'संग्रहालय', hing: 'Museum' },
    locked_city_t: { en: 'Undiscovered city', hi: 'अनदेखा शहर', hing: 'Undiscovered city' },
    locked_city_d: { en: 'A fifth Harappan city is still buried. Complete the ASI excavation to reveal it.', hi: 'पाँचवाँ हड़प्पाई शहर अभी दबा है। सामने लाने के लिए ASI उत्खनन पूरा करें।', hing: 'Fifth Harappan city abhi buried hai. Reveal karne ke liye ASI excavation complete karo.' },
    locked_city_cta: { en: 'Excavate it', hi: 'इसे खोदें', hing: 'Excavate it' },
    museum_eyebrow: { en: 'THE VIRTUAL GALLERY', hi: 'आभासी दीर्घा', hing: 'THE VIRTUAL GALLERY' },
    museum_title: { en: 'A museum with no glass cases.', hi: 'बिना शीशे का संग्रहालय।', hing: 'Museum, bina glass cases ke.' },
    museum_sub: { en: 'Walk the gallery, open a label, and look closely at the objects that outlived the cities.', hi: 'दीर्घा में घूमें, लेबल खोलें और उन वस्तुओं को करीब से देखें जो शहरों से ज़्यादा जीवित रहीं।', hing: 'Gallery mein ghoomo, label kholo aur un objects ko dekho jo cities se zyada jeeye.' },
    museum_all: { en: 'All objects', hi: 'सभी वस्तुएँ', hing: 'All objects' },
    museum_hint: { en: 'Use ← → or tap an object. Every label is drawn from excavation reports.', hi: '← → दबाएँ या वस्तु पर टैप करें। हर लेबल उत्खनन रिपोर्ट से है।', hing: '← → dabao ya object pe tap karo. Har label excavation reports se hai.' },
    museum_prev: { en: 'Previous', hi: 'पिछला', hing: 'Previous' },
    museum_next: { en: 'Next', hi: 'अगला', hing: 'Next' },
    museum_tour: { en: 'Start guided tour', hi: 'निर्देशित यात्रा शुरू करें', hing: 'Guided tour start karo' },
    museum_stop: { en: 'Stop tour', hi: 'यात्रा रोकें', hing: 'Tour stop' },
    museum_material: { en: 'Material', hi: 'सामग्री', hing: 'Material' },
    museum_period: { en: 'Period', hi: 'काल', hing: 'Period' },
    museum_found: { en: 'Found at', hi: 'कहाँ मिला', hing: 'Found at' },
    museum_note: { en: 'Why it matters', hi: 'क्यों ज़रूरी है', hing: 'Why it matters' },
    museum_count: { en: 'objects in the gallery', hi: 'दीर्घा में वस्तुएँ', hing: 'objects gallery mein' },

    /* decline */
    nav_decline: { en: 'Decline', hi: 'पतन', hing: 'Decline' },
    decline_eyebrow: { en: 'THE END OF THE CITIES', hi: 'शहरों का अंत', hing: 'THE END OF THE CITIES' },
    decline_title: { en: 'Nothing collapses for one reason.', hi: 'कोई भी पतन एक कारण से नहीं होता।', hing: 'Koi collapse ek reason se nahi hota.' },
    decline_sub: { en: 'The Indus cities were not destroyed in a single war. Explore the competing theories, then stress-test a city through four real shocks.', hi: 'सिंधु शहर किसी एक युद्ध में नष्ट नहीं हुए। अलग-अलग सिद्धांत देखें, फिर चार वास्तविक झटकों से एक शहर की परीक्षा लें।', hing: 'Indus cities ek war mein destroy nahi hue. Theories dekho, phir 4 real shocks se city ka stress test karo.' },
    decline_intro: { en: 'Between about 1900 and 1300 BCE the cities emptied. Some were abandoned, some shrank into villages, and the script fell out of use. No single cause explains every site — but the strongest explanations are environmental, economic and slow.', hi: 'लगभग 1900 से 1300 ई.पू. के बीच शहर खाली हो गए। कुछ छोड़ दिए गए, कुछ गाँव बन गए, और लिपि प्रयोग से बाहर हो गई। हर स्थल के लिए एक कारण नहीं है — पर सबसे मज़बूत व्याख्याएँ पर्यावरणीय, आर्थिक और धीमी हैं।', hing: '~1900–1300 BCE mein cities khaali ho gayi. Kuch abandoned, kuch villages ban gayi, script use se bahar. Har site ke liye ek cause nahi — strongest explanations environmental, economic aur slow hain.' },
    decline_play_title: { en: 'Stress-test a city', hi: 'शहर का तनाव-परीक्षण', hing: 'Stress-test a city' },
    decline_play_sub: { en: 'Spend 12 resilience points, then face four shocks. There is no perfect build — every choice leaves something exposed.', hi: '12 लचीलापन अंक बाँटें, फिर चार झटकों का सामना करें। कोई सही निर्माण नहीं — हर चुनाव कुछ न कुछ खुला छोड़ता है।', hing: '12 resilience points baanto, phir 4 shocks face karo. Perfect build nahi — har choice kuch expose karti hai.' },
    decline_start: { en: 'Face the shocks', hi: 'झटकों का सामना करें', hing: 'Shocks face karo' },
    decline_reset: { en: 'Rebuild', hi: 'फिर बनाएँ', hing: 'Rebuild' },
    decline_water: { en: 'Water', hi: 'पानी', hing: 'Water' },
    decline_trade: { en: 'Trade', hi: 'व्यापार', hing: 'Trade' },
    decline_farm: { en: 'Farming', hi: 'खेती', hing: 'Farming' },
    decline_gov: { en: 'Governance', hi: 'शासन', hing: 'Governance' },
    decline_points: { en: 'points left', hi: 'अंक बचे', hing: 'points left' },
    decline_again: { en: 'Try another balance', hi: 'दूसरा संतुलन आज़माएँ', hing: 'Another balance try karo' },
    decline_survive: { en: 'The city bends but survives.', hi: 'शहर झुकता है, पर बच जाता है।', hing: 'City bends, par survive karti hai.' },
    decline_collapse: { en: 'The city empties. Its people move, not vanish.', hi: 'शहर खाली हो जाता है। लोग जाते हैं, मिटते नहीं।', hing: 'City khaali. Log jaate hain, mitte nahi.' },

    /* misc */
    not_found: { en: 'That page is still buried.', hi: 'वह पृष्ठ अभी दबा हुआ है।', hing: 'Woh page abhi buried hai.' },
    egg_unlocked: { en: 'Added to your codex', hi: 'कोडेक्स में जुड़ा', hing: 'Codex mein add ho gaya' },
    artefact_added: { en: 'Artefact recorded', hi: 'कलाकृति दर्ज', hing: 'Artefact record ho gaya' },
    all_eggs: { en: 'You found every hidden egg. The mound keeps no more secrets.', hi: 'आपने सारे छिपे राज़ ढूँढ लिए। टीले का कोई राज़ नहीं बचा।', hing: 'Tumne saare hidden eggs dhoond liye. Mound ke paas aur koi secret nahi.' },
    about: { en: 'About', hi: 'परिचय', hing: 'About' }
  };

  let lang = 'en';
  const listeners = new Set();

  function t(key) {
    const e = dict[key];
    if (!e) return key;
    return e[lang] || e.en || key;
  }
  function tr(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.en || '';
  }
  function apply() {
    document.documentElement.lang = lang === 'hi' ? 'hi' : 'en';
    document.body.dataset.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) el.textContent = t(k);
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
      const k = el.getAttribute('data-i18n-title');
      if (dict[k]) el.title = t(k);
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
      const k = el.getAttribute('data-i18n-aria');
      if (dict[k]) el.setAttribute('aria-label', t(k));
    });
    listeners.forEach(fn => { try { fn(lang); } catch (e) {} });
  }
  function setLang(l) {
    if (!dict.nav_home[l]) l = 'en';
    lang = l;
    document.querySelectorAll('.lang-seg .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.lang === l));
    apply();
  }

  IVC.i18n = { dict, t, tr, apply, setLang, get lang() { return lang; }, onChange(fn) { listeners.add(fn); } };
})(window.IVC);
