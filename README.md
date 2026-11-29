# Indus Reborn

**A navigable pixel-art journey through the Indus Valley Civilisation.**

[**Live site →**](https://ajeet-iitk.github.io/IVC/) · [Report an issue](https://github.com/Ajeet-iitk/IVC/issues)

![Indus Reborn home page](assets/screenshots/home.png)

Indus Reborn is a hand-built, static website that turns five Harappan cities into places you can walk through. Streets, drains, granaries, wells, reservoirs, dockyards and houses are reconstructed in pixel art from published excavation plans. Along the way you can inspect artefacts, meet townspeople, find 35 historically accurate hidden details, play five games, browse a virtual museum and stress-test the theories behind the civilisation's decline.

No frameworks, no build step, no external image assets — every scene, object, person and animal is drawn procedurally on canvas.

---

## What's inside

| | |
|---|---|
| **5 walkable cities** | Harappa, Mohenjo-daro, Dholavira, Lothal and unlockable Rakhigarhi |
| **29 mapped sites** | A pan-and-zoom subcontinent map with filters and site files |
| **35 hidden eggs** | Real archaeological details, not internet myths |
| **5 games** | Seal memory, drain puzzle, binary weights, boat arcade, ASI excavation |
| **16 museum objects** | A navigable 3D-feel gallery with labels and a guided tour |
| **6 decline theories** | Evidence cards plus a four-shock resilience simulation |
| **3 languages** | English, Hindi and Hinglish, switchable everywhere |
| **Day / night** | A smooth, continuous cycle with a manual override |

---

## The cities

Each city is a tile map with collision, NPCs, animals, feature labels, a minimap and a numbered city plan. Interact with a monument or artefact to open its file, complete the city quest, and record it in the codex.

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

## Five games, five real mechanics

![Games](assets/screenshots/games.png)

| Game | Mechanic | The history behind it |
|---|---|---|
| **Seal Match** | Memory pairs | Harappan seals pair animal motifs with script signs; matching them mirrors what an archaeologist does with sealings and tablets. |
| **Drain Logic** | Rotate pipe tiles | Mohenjo-daro's covered drains ran under the streets with inspection slabs and a careful fall. |
| **Weight of Trade** | Balance binary weights | Indus weights follow a binary series (1, 2, 4, 8, 16…), ideal for a two-pan balance. |
| **Lothal Sail** | Boat arcade | A cargo boat leaving Lothal's dockyard must dodge rocks, collect carnelian and pots, and keep the hull intact. |
| **ASI Excavation** | Two-layer dig | Remove topsoil and occupation layers across a 6 × 4 trench, record ten finds, and expose Rakhigarhi. |

All games are canvas-based and work with touch, mouse and keyboard.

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

Each card has a strength badge and expandable evidence. Then play the **Stress-Test a City** simulation: spend 12 resilience points across water, trade, farming and governance, then survive four timed shocks. There is no perfect build — every choice leaves something exposed.

---

## Hidden details, not myths

![Codex](assets/screenshots/codex.png)

There are **35 easter eggs** across the five cities. They are small, labelled interactions that reward curiosity with a real detail: the bitumen layer under the Great Bath, the "no war" reading of Harappan archaeology, the debated function of the so-called granary, the Persian Gulf seal at Lothal, the single Rakhigarhi genome with no steppe ancestry, and more.

Every egg cites a source line in the info panel. Progress is saved locally, and the codex tracks eggs, artefacts, cities visited and quests.

---

## Map of the civilisation

![Site map](assets/screenshots/map.png)

Twenty-nine sites from the subcontinent, plotted from published coordinates. Pan, zoom, filter by major city, port, late Harappan or town/village, and open a site file. The Ghaggar-Hakra is drawn as a dashed palaeochannel, and the coastline is deliberately simplified for legibility.

---

## Day, night and languages

![Night mode](assets/screenshots/home-night.png)

The day/night cycle runs continuously in the cities and recolours the whole interface. The sun button toggles a manual override. The E / हि / EH switch changes every label, description, game instruction and museum panel between English, Hindi and Hinglish. Preferences persist in `localStorage`.

---

## Mobile

| Home | City | Museum |
|---|---|---|
| ![Mobile home](assets/screenshots/mobile-home.png) | ![Mobile city](assets/screenshots/mobile-city.png) | ![Mobile museum](assets/screenshots/mobile-museum.png) |

The city view switches to an on-screen joystick, a compact HUD and a bottom navigation bar. Tap a marker to interact; pinch-free pan and zoom are handled by the camera. The museum reflows its canvas and label panel for narrow screens.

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
| Day/night | Sun button in the navbar | Sun button |
| Music | Note button in the navbar | Note button |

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
│  ├─ audio.js                procedural music and sound effects
│  ├─ pixel.js                all procedural pixel art
│  ├─ data-sites.js           29 mapped sites
│  ├─ data-cities*.js         city layouts, monuments, artefacts, NPCs
│  ├─ world.js                city engine: tiles, camera, NPCs, companion
│  ├─ map.js                  subcontinent map
│  ├─ games.js                five canvas games
│  ├─ museum.js               gallery, filters and guided tour
│  ├─ decline.js              theory cards and resilience simulation
│  ├─ home.js                 animated home page
│  └─ ui.js                   settings, codex, modal, toasts
├─ assets/
│  ├─ favicon.svg             pixel seal favicon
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
- Web Audio API for synthesized tanpura, flute, tabla and sound effects — no audio files
- CSS custom properties for day/night theming
- `localStorage` for settings and progress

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

If you enjoyed walking through the Bronze Age, share the [live site](https://ajeet-iitk.github.io/IVC/).
