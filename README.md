# Indus Reborn

**A navigable pixel-art journey through the Indus Valley Civilisation.**

[**Live site →**](https://ajeet-iitk.github.io/IVC/) · [Report an issue](https://github.com/Ajeet-iitk/IVC/issues)

![Indus Reborn home page](assets/screenshots/home.png)

Indus Reborn is a hand-built, static website that turns five Harappan cities into places you can walk through. Streets, drains, granaries, wells, reservoirs, dockyards and houses are reconstructed in pixel art from published excavation plans. Along the way you can inspect artefacts, meet townspeople, find 35 historically accurate hidden details, play six games, browse a virtual museum, watch a city empty in an interactive valley and stress-test the theories behind the civilisation's decline. At night the world is lit only by sun, moon and fire.

No frameworks, no build step, no external image assets — every scene, object, person and animal is drawn procedurally on canvas. The only audio files are the theme song and one recorded puppy whimper; everything else is synthesised.

---

## What's inside

| | |
|---|---|
| **5 walkable cities** | Harappa, Mohenjo-daro, Dholavira, Lothal and unlockable Rakhigarhi |
| **29 mapped sites** | A pan-and-zoom subcontinent map with filters and site files |
| **35 hidden eggs** | Real archaeological details, not internet myths |
| **6 games** | Seal memory, drain puzzle, binary weights, boat arcade, ASI excavation and Pot Smash, each with Easy / Normal / Hard |
| **3 camera views** | Tilted 3D, isometric and top-down in every city, rotatable |
| **16 museum objects** | A navigable gallery with labels and a guided tour |
| **Living valley** | An interactive diorama of a city declining under monsoon, river and trade stress |
| **6 decline theories** | Evidence cards plus a four-shock resilience simulation |
| **8 companions** | Six dog breeds, a cat and a sabre-tooth cub that follow your cursor and your steps |
| **Music player** | The *Mohenjo Mohenjo* theme plus eight generated tracks, tempo, reverb, shuffle, time-aware mood |
| **Firelight** | Wooden torches that ignite at night and gutter out at dawn |
| **3 languages** | English, Hindi and Hinglish, switchable everywhere |
| **Day / night** | A slider and automatic mode in the cities, and a sunset / sunrise sweep when you switch |

---

## The cities

Each city is a tile map with collision, NPCs, animals, feature labels, a minimap and a numbered city plan. Interact with a monument or artefact to open its file, complete the city quest, and record it in the codex.

**Depth and cameras.** Houses and major buildings are extruded with brick walls, doors, lifted roofs and cast shadows, and everything is depth-sorted. Press `V` to cycle **tilted 3D → isometric → top-down** and `Q` / `R` to rotate (or use the HUD buttons / Settings). Movement and taps follow the camera.

**Night.** The clock pill opens a **day/night slider** with an *Auto* mode and a *Local time* button. After dusk the city is dark: you carry a flaming wooden torch, torches flank every monument, and fireflies drift past. Your companion follows, sits, scratches, naps and wanders on its own, and you can tap it to pat it.

### Harappa
![Harappa](assets/screenshots/city-harappa.png)

The type site of the civilisation. Walk the citadel and lower town, find the granary, the working-platforms, Cemetery R-37 and the red sandstone torso. The city that gave the civilisation its name — and whose bricks were looted for railway ballast.

### Mohenjo-daro
![Mohenjo-daro](assets/screenshots/city-mohenjodaro.png)

The largest excavated Indus city. The Great Bath (12 × 7 m, 2.4 m deep), the Great Granary (45.71 × 15.23 m), covered street drains and more than 700 wells. Home of the Dancing Girl, the "Priest-King" and the Pashupati seal.

### Dholavira
![Dholavira](assets/screenshots/city-dholavira.png)

A stone city on Khadir Bet in the Rann of Kutch, with no perennial river. Sixteen-plus reservoirs, check dams, the 73.4 m stepwell, the ten-sign gypsum signboard and a bead industry built on carnelian and steatite. UNESCO World Heritage since 2021.

### Lothal
![Lothal](assets/screenshots/city-lothal.png)

A port town in Gujarat with a 215 × 35 m dockyard basin and sluice gate, a warehouse on a raised platform, a bead factory, fire altars and a Persian Gulf seal. The best evidence for Harappan maritime trade with Meluhha.

### Rakhigarhi — locked at the start
![Rakhigarhi](assets/screenshots/city-rakhigarhi.png)

The largest known Harappan site by total spread, in the Ghaggar plain of Hisar district, Haryana. Five integrated mounds, a sixth settlement and a seventh cemetery. Only about 5% has been excavated. **Unlock it by finishing the ASI Excavation game.**

---

## Six games, six real mechanics

![Games](assets/screenshots/games.png)

| Game | Mechanic | The history behind it |
|---|---|---|
| **Seal Match** | Memory pairs (4, 6 or 8 pairs) | Harappan seals pair animal motifs with script signs; matching them mirrors what an archaeologist does with sealings and tablets. |
| **Drain Logic** | Rotate pipe tiles (4×4 to 6×6, par moves) | Mohenjo-daro's covered drains ran under the streets with inspection slabs and a careful fall. |
| **Weight of Trade** | Balance binary weights (5–8 rounds) | Indus weights follow a binary series (1, 2, 4, 8, 16…), ideal for a two-pan balance. |
| **Lothal Sail** | Boat arcade | A cargo boat leaving Lothal's dockyard must dodge rocks, collect carnelian and pots, and keep the hull intact. |
| **ASI Excavation** | Dig a buried city with shovel, trowel, brush, sieve, ground radar and a JCB | Only about 5% of Rakhigarhi has been excavated; careless digging destroys evidence. Uncover every structure to unlock it. |
| **Pot Smash** | Breakout with Harappan vessels, three levels, combos and gifts | Jars, lidded urns, dish-on-stands, goblets and painted vases, each with a short note on what it was for. Full sound effects. |

**Shared game host.** Every game opens with an intro card where you pick **Easy / Normal / Hard** (also in Settings). There is pause (`P`), auto-pause when you switch tabs, a sound toggle, fullscreen, and a textured stage. Best scores are kept per difficulty. All games work with touch, mouse and keyboard.

---

## The virtual museum

![Museum](assets/screenshots/museum.png)

A dark, holographic gallery with sixteen labelled objects across six categories: sculpture, seals, ornament, trade, daily life and writing. Use the arrows, the thumbnail strip or the guided tour. Every label gives material, period, findspot, a short description and a "why it matters" note.

Objects include the Dancing Girl, the "Priest-King", the Pashupati seal, the unicorn seal, the Dholavira signboard, cubical dice, shell bangles, carnelian beads and the standardized weights.

---

## The decline — theories and a simulation

![Decline](assets/screenshots/decline.png)

The end of the cities is presented as a debate, not a single story. Six theory cards cover:

- rivers changing course and the Ghaggar-Hakra system weakening
- monsoon failure and drought
- contracted trade networks
- internal de-urbanisation
- migration, including later Indo-Aryan-speaking arrivals
- cumulative, multi-causal stress

Each card has a strength badge, expandable evidence and a **Show in the valley** button.

**The Living Valley.** An interactive diorama above the cards: drag the river's edge away from the mounds, tap the clouds, turn the monsoon / river / trade dials or replay 2600 → 1300 BCE. The city's vitality eases up and down with inertia; buildings crumble, people walk east, fields wither and ships strand. A live note explains the result — one failure is survivable, stacked stresses are not.

Then play the **Stress-Test a City** simulation: spend 12 resilience points across water, trade, farming and governance, then survive four timed shocks. There is no perfect build — every choice leaves something exposed.

---

## Hidden details, not myths

![Codex](assets/screenshots/codex.png)

There are **35 easter eggs** across the five cities. They are small, labelled interactions that reward curiosity with a real detail: the bitumen layer under the Great Bath, the "no war" reading of Harappan archaeology, the debated function of the so-called granary, the Persian Gulf seal at Lothal, the single Rakhigarhi genome with no steppe ancestry, and more.

Every egg cites a source line in the info panel, which is styled as a museum tablet with a lit display case. Progress is saved locally, and the codex tracks eggs, artefacts, cities visited and quests, with milestone badges, per-city filters and a **seal cabinet**.

---

## Map of the civilisation

![Site map](assets/screenshots/map.png)

Twenty-nine sites from the subcontinent, plotted from published coordinates, on an extruded relief with snow-capped peaks, a coastal shelf, flowing rivers, trade ships out of Lothal, caravans between the cities, monsoon clouds and pennants on the great cities. Pan, zoom, filter by major city, port, late Harappan or town/village, and open a site file. The Ghaggar-Hakra is drawn as a dashed palaeochannel, and the coastline is deliberately simplified for legibility.

---

## Firelight, day and night

![Night mode](assets/screenshots/home-night.png)

There was no artificial light in the Bronze Age, so the site has none. At night **wooden torches** (grained poles, charred heads, layered flames, rising embers) stand along the page edges and beside the main frames, leaning inwards and carving warm pools out of the dark. They are part of the page, so they scroll with it, and off-screen torches sleep to save power. At dawn they gutter out with a wisp of smoke. Switching theme plays a **sunset / sunrise sweep**: a sky gradient slides past while the sun sinks and the moon rises (or the reverse).

The E / हि / EH switch changes every label, description, game instruction and museum panel between English, Hindi and Hinglish. Preferences persist in `localStorage`.

---

## Your companion

Choose a character in **Settings → The World**: Sheru (golden pup), Moti (beagle), Barfi (husky), Chitti (dalmatian), Bholu (pug), Kalu (Indian pariah), Billo (cat) or Dantu (sabre-tooth cub). Each has its own pitch of bark.

- **Follows your cursor** at one steady trot, sits when you stop, and gets up when you walk away. When you scroll, it is carried with the page, then walks slowly back.
- **Lives on its own:** scratches, yawns, sniffs, shakes, hops, naps with floating *z*s and wanders when you are idle. When it gets bored it digs a real hole, flinging soil.
- **Fetch:** double-click or `F` throws a stick, `Shift`+double-click or `T` throws it far (a 🦴 button on touch). Streaks and every fifth catch bring a gem.
- **Dig for treasure:** press and hold (or `G`) to send it digging for carnelian, lapis, agate, a gold pin or a seal.
- **Puppy house:** click the house at the bottom-left and it trots over, goes in and sleeps; click again to wake it.
- **Voice:** a recorded whimper plays when you click it. Switch the voice off, change its volume, or pick bark / yip / mixed in Settings.

## Music

A navbar **music player** controls the soundtrack: the default *Mohenjo Mohenjo* theme or eight generated tracks (dawn raga, market tabla, desert caravan, monsoon rain, starlit bells…), with volume, tempo (it also speeds the song), hall reverb, shuffle and a **time-aware mood** that follows the hour. Mute lives in the same panel.

## Seal stamps (optional)

Turn on **Settings → Seal Stamps** and clicking empty page space presses a clay Indus seal that fades away. There are eight motifs to collect in the Codex's seal cabinet. Size, lifetime, motif and sound are adjustable. Off by default.

---

## Mobile

| Home | City | Museum |
|---|---|---|
| ![Mobile home](assets/screenshots/mobile-home.png) | ![Mobile city](assets/screenshots/mobile-city.png) | ![Mobile museum](assets/screenshots/mobile-museum.png) |

The city view switches to an on-screen joystick, a compact HUD and a bottom navigation bar. Tap a marker to interact; pinch-free pan and zoom are handled by the camera. The museum reflows its canvas and label panel for narrow screens. The top bar fits down to 320px, cards shrink, and the edge torches are hidden so they never cover text.

---

## Controls

| Action | Desktop | Touch |
|---|---|---|
| Move | `WASD` / arrow keys | On-screen joystick |
| Interact | `E` or `Enter` | Tap a marker or NPC |
| City plan | `M` | Plan button in the HUD |
| Feature index | `I` | Index button in the HUD |
| Close panel | `Esc` | Close button |
| Museum | `←` / `→`, click left/right of the canvas | Arrow buttons |
| Camera (cities) | `V` cycle view, `Q` / `R` rotate | HUD camera buttons |
| Time of day (cities) | Click the clock pill | Tap the clock pill |
| Day/night theme | Sun button in the navbar | Sun button |
| Music player | Note button in the navbar | Note button |
| Throw a stick | Double-click / `F`; far: `Shift`+double-click / `T` | 🦴 button |
| Pup digs | Press and hold / `G` | Press and hold |
| Games | `P` pause, `R` restart, `Space` start | Tap |

---

## Run it locally

Because everything is plain HTML, CSS and JavaScript, you can open `index.html` directly. For the best experience (and to avoid browser restrictions on local files), serve the folder:

```bash
# Python 3
python -m http.server 8000

# or Node
npx serve .
```

Then visit <http://localhost:8000>.

---

## Project layout

```
IVC/
├─ index.html                 app shell, screens, HUD, museum and decline markup
├─ css/style.css              design system, themes, responsive layout
├─ js/
│  ├─ main.js                 hash router and module lifecycle
│  ├─ i18n.js                 English / Hindi / Hinglish dictionary
│  ├─ settings.js             persisted settings and progress
│  ├─ audio.js                music player engine, theme song, procedural tracks and effects
│  ├─ pixel.js                all procedural pixel art (with a finishing pass for artefacts)
│  ├─ pet.js                  cursor companion, puppy house, fetch, digging, shared sprite renderer
│  ├─ stamp.js                optional seal stamps and the seal cabinet
│  ├─ torches.js              night torches and the sunset / sunrise sweep
│  ├─ valley.js               the living decline valley
│  ├─ data-sites.js           29 mapped sites
│  ├─ data-cities*.js         city layouts, monuments, artefacts, NPCs
│  ├─ world.js                city engine: tiles, 3D boxes, cameras, lighting, NPCs, companion
│  ├─ map.js                  subcontinent map
│  ├─ games.js                six canvas games and the shared game host
│  ├─ museum.js               gallery, filters and guided tour
│  ├─ decline.js              theory cards and resilience simulation (drives the valley)
│  ├─ home.js                 animated home page
│  └─ ui.js                   settings, codex, modal, toasts
├─ assets/
│  ├─ favicon.svg             pixel seal favicon
│  ├─ audio/                  theme song and the recorded puppy whimper
│  └─ screenshots/            images used in this README
└─ .nojekyll                  serve files as-is on GitHub Pages
```

---

## Accuracy and sources

The reconstructions are interpretive, not scans. Layouts are based on published plans and reports; where scholars disagree, the site says so. Dates are approximate and follow the conventional chronology.

Key sources include the Archaeological Survey of India, UNESCO World Heritage listings, and standard site reports and syntheses for Harappa, Mohenjo-daro, Dholavira, Lothal and Rakhigarhi. Fact-checking was done against Wikipedia's site articles and the literature they cite, including work by Marshall, Mackay, Wheeler, Possehl, Kenoyer, Jansen, Bisht, Rao and Shinde.

A few deliberate caveats:

- The "nine cities" of Mohenjo-daro is a popular phrase; the number of major rebuilding phases is debated.
- The function of the so-called Great Granary is not certain.
- The Lothal "dockyard" identification has been questioned; the site presents the mainstream reading and notes the debate.
- Rakhigarhi's total area is disputed (80–100+ ha core, with larger claims).
- The 2019 ancient-DNA result comes from one individual and should not be generalized to the whole population.
- "Dancing Girl" and "Priest-King" are modern nicknames, not ancient titles.

If you spot an error, please open an issue with a source.

---

## Tech

- Vanilla JavaScript with classic `<script>` tags — no bundler, no modules, works from `file://`
- Canvas 2D for city maps, games, museum, map and procedural art
- Web Audio API for synthesised tanpura, flute, tabla, bells, rain and every sound effect; an `<audio>` element plays the theme song and the puppy whimper
- CSS custom properties for day/night theming; transform-only animation, off-screen work paused, frame-rate budgets for every canvas
- `localStorage` for settings, progress, seals and gems

---

## Deploying to GitHub Pages

The site is already configured for Pages: it is static and launches from the root `index.html`.

1. Create a public repository named `IVC` under `Ajeet-iitk`.
2. Push this folder to the `main` branch.
3. In **Settings → Pages**, set **Source** to *Deploy from a branch*, branch `main`, folder `/ (root)`.
4. The site appears at **<https://ajeet-iitk.github.io/IVC/>**.

The included `.nojekyll` file tells Pages to serve the files without Jekyll processing.

---

## Credits

Built as a single, self-contained interactive museum: design, pixel art, writing, games and code by **Ajeet**. Historical content draws on the work of the archaeologists and institutions listed above. Any errors are the site's own.

**Audio.** The theme song *Mohenjo Mohenjo* (PenduJatt.dev) and the dog-whimpering clip are third-party recordings included by the site owner; all rights belong to their creators. Replace or remove `assets/audio/mohenjo-mohenjo.mp3` and `assets/audio/puppy-whimper.mp3` if you do not hold the rights to publish them.

If you enjoyed walking through the Bronze Age, share the [live site](https://ajeet-iitk.github.io/IVC/).
