# Junyu Zhong — Graphics & Simulation

[English](https://happy1041.github.io/?lang=en) · [中文](https://happy1041.github.io/?lang=zh) · [45-second showreel](https://happy1041.github.io/#reel) · [Object library](https://happy1041.github.io/#objects)

A bilingual portfolio of cloth simulation, geometry processing and robot manipulation. The reel cuts between 15 shots for presentation. Select **Open study** to see the corresponding experiment, its original time window and its measurements.

## Research films

| Project | Gallery | Scope |
| --- | --- | --- |
| [Progressive Dynamics](https://happy1041.github.io/#pd) | [Bowl](https://happy1041.github.io/#pd) · [Bunny](https://happy1041.github.io/#pd/bunny-test) · [Twist](https://happy1041.github.io/#pd/twist) · [Pins](https://happy1041.github.io/#pd/pins) · [Inflated shells](https://happy1041.github.io/#pd/impact) | L6 friction comparison in a periodic-bending variant, four-level friction study on the Stanford bunny, two five-level stress tests and a separate impact test. [PD++ project](https://pcs-sim.github.io/pd++/) |
| [NeDO + IPC](https://happy1041.github.io/#nedo) | [Sphere](https://happy1041.github.io/#nedo) · [Twin spheres](https://happy1041.github.io/#nedo/twin-test) · [Moving plate](https://happy1041.github.io/#nedo/plate) · [IPC handoff](https://happy1041.github.io/#nedo/ipc) | Separate resolution, contact and handoff studies using [Neural Deformable Optimizer](https://zhoujingyu.com/nedo/) by Zhou et al. The paired handoff film shows a cold start. The timing table reports three resident trials. |
| [LOD Binding](https://happy1041.github.io/#lod) | [Driver and garment](https://happy1041.github.io/#lod) · [Swing](https://happy1041.github.io/#lod/pendulum) · [Zipper](https://happy1041.github.io/#lod/ziptrack) · [Materials](https://happy1041.github.io/#lod/detail) | One fixed-shoulder release, 60 Hz dynamics and 30 Hz playback. The high surface receives the coarse trajectory through [Binding of Mesh](https://github.com/happy1041/Binding-of-Mesh/tree/main/scripts). |
| [Shirt527](https://happy1041.github.io/#shirt) | [Seven stages](https://happy1041.github.io/#shirt) · [Hem tracking](https://happy1041.github.io/#shirt/hem) · [Method comparison](https://happy1041.github.io/#shirt/fold-test) · [Four levels](https://happy1041.github.io/#shirt/four-levels) | The 55,068-triangle Isaac Sim replay, first-fold trials and revised two-fold trajectory are distinct. The [earlier public baseline](https://github.com/happy1041/genesis-ipc-shirt-demo) uses a different mesh and timeline. |

### Winter Coat credit and scope

[Winter Coat](https://github.com/k3yg4n/glamcam-makehuman-clothing-assets/tree/5906182768b85c11603dc7fc462704b27a003270/finalized_clothes/Winter_coat) by **punkduck**, [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/). Junyu Zhong adapted the garment for this study, sampling the coat’s sections, reshaping the sleeves, rebuilding the surface mesh, adding the quilted cover and fasteners, and creating new procedural materials, dynamics and renders. The same credit applies to the opening shots of both showreels. The model files and original textures are excluded from this site.

A single shell with 8,022 vertices was held at four vertices per shoulder and released from 60°. Motion was recorded for six seconds. All 360 physical steps met the configured solver check. The 161,510-vertex display assembly includes hardware. The loft is geometric. Down filling and clamp contact are outside the simulation. The chart is the signed angle of the hem center relative to the vertical in the swing plane. It uses 361 low-resolution states, including the starting pose. The 181 rendered samples use every other step. The three camera views use one trajectory and different material colors.

## Objects

- [Curved travel bag](https://happy1041.github.io/#zipper) and [straight pouch](https://happy1041.github.io/#zipper/pouch) with three support conditions
- [Hook-and-loop peel](https://happy1041.github.io/#velcro)
- [Ring spring](https://happy1041.github.io/#snap) and [three-snap placket](https://happy1041.github.io/#snap/placket)
- [Four-latch lid](https://happy1041.github.io/#box)
- [Screw and particle cutaway](https://happy1041.github.io/#screw)

Object turntables contain 36 fixed views each. The experiment films use recorded states, with display materials, section cuts and markers for clarity. The WebGL fabric on the landing page is an independent interactive illustration.

## Controls and implementation

- Drag the introductory cloth, use the arrow keys to rotate, press Space to pause and R to reset. A static fallback supports all three display modes.
- In a comparison, drag the divider or switch to **Both**. Pausing and seeking preserves the pairing because both images are encoded in one frame. The bowl replay samples every two physics steps, the sphere every three. The garment and handoff players keep every video sample.
- Use the thumbnails to change studies. Each view updates the URL. Arrow keys move between projects when the focus is outside a player. Escape restores an enlarged comparison or closes the gallery.
- Serve the repository as a static site with HTTP byte ranges for seeking. GitHub Pages publishes the root of the main branch. Videos load on demand. There is no build step or tracking service.
- Edit the bilingual copy in `js/catalog.js`, `js/films.js` and `js/studies.js`. The readers and controls live in `js/site.js`, `js/viewer.js`, `js/hem.js` and `js/tables.js`.
- `js/results.js` and `js/readings.js` contain numeric excerpts. Distances are in mm, step times in ms, force in N and resident times in s. The gallery distinguishes instantaneous positions, windowed RMS and task-specific outcomes. Frame numbers start at zero. Window bounds in the tables are inclusive.

## Credits

Design references include [Bruno Simon’s WebGL portfolio](https://github.com/brunosimon/folio-2019) for interaction and [Brittany Chiang’s portfolio](https://github.com/bchiang7/v4) for project navigation. The layout, shader and gallery were built independently. [Geist](https://github.com/vercel/geist-font) and [IBM Plex Mono](https://github.com/IBM/plex) are locally hosted via Fontsource, with their licenses in `fonts/`.

Renders document local experiments using SIM1-derived garment and robot replays, the Stanford bunny, the Winter Coat adaptation, and mechanical models. Original models, logos and materials remain the property of their respective owners. This site distributes web renders and selected measurements. Raw geometry, texture maps, network weights, solver archives and work logs are excluded.
