# Junyu Zhong — Graphics & Simulation

[English](https://happy1041.github.io/?lang=en) · [中文](https://happy1041.github.io/?lang=zh) · [45-second showreel](https://happy1041.github.io/#reel) · [Object library](https://happy1041.github.io/#objects)

A bilingual portfolio of cloth simulation, geometry processing and robot manipulation. The reel cuts between 15 shots for presentation. Select **Open study** to see the corresponding experiment, its original time window and its measurements.

## Research films

| Project | Gallery | Scope |
| --- | --- | --- |
| [Progressive Dynamics](https://happy1041.github.io/#pd) | [Bowl](https://happy1041.github.io/#pd) · [Bunny](https://happy1041.github.io/#pd/bunny-test) · [Twist](https://happy1041.github.io/#pd/twist) · [Pins](https://happy1041.github.io/#pd/pins) · [Inflated shells](https://happy1041.github.io/#pd/impact) | L6 friction comparison in a periodic-bending variant, four-level friction study on the Stanford bunny, two five-level stress tests and a separate impact test. [PD++ project](https://pcs-sim.github.io/pd++/) |
| [NeDO + IPC](https://happy1041.github.io/#nedo) | [Sphere](https://happy1041.github.io/#nedo) · [Twin spheres](https://happy1041.github.io/#nedo/twin-test) · [Moving plate](https://happy1041.github.io/#nedo/plate) · [IPC handoff](https://happy1041.github.io/#nedo/ipc) | Separate resolution, contact and handoff studies using [Neural Deformable Optimizer](https://zhoujingyu.com/nedo/) by Zhou et al. The paired handoff film shows a cold start. The timing table reports three resident trials. |
| [LOD Binding](https://happy1041.github.io/#lod) | [VORAN](https://happy1041.github.io/#lod) · [Material detail](https://happy1041.github.io/#lod/detail) · [Long take](https://happy1041.github.io/#lod/voran20) · [T-shirt](https://happy1041.github.io/#lod/puma) · [Puffer](https://happy1041.github.io/#lod/lilac) · [Swing](https://happy1041.github.io/#lod/swing) · [Gust](https://happy1041.github.io/#lod/gust) | The [Blender Surface Deform validation](https://github.com/happy1041/Binding-of-Mesh/tree/verify/verification) applies to the 73-frame VORAN test alone. The detailed surface keeps its original UVs, color, normals and packed material channels. [Binding of Mesh source](https://github.com/happy1041/Binding-of-Mesh) |
| [Shirt527](https://happy1041.github.io/#shirt) | [Seven stages](https://happy1041.github.io/#shirt) · [Hem tracking](https://happy1041.github.io/#shirt/hem) · [Method comparison](https://happy1041.github.io/#shirt/fold-test) · [Four levels](https://happy1041.github.io/#shirt/four-levels) | The 55,068-triangle Isaac Sim replay, first-fold trials and revised two-fold trajectory are distinct. The [earlier public baseline](https://github.com/happy1041/genesis-ipc-shirt-demo) uses a different mesh and timeline. |

The material viewer has close-ups of [VORAN](https://happy1041.github.io/#lod/detail), [PUMA](https://happy1041.github.io/#lod/detail/puma) and the [lilac puffer](https://happy1041.github.io/#lod/detail/lilac). All three use the archived UV coordinates and the original color, normal, and packed roughness and metalness textures. The lilac mesh retains its capped collar and hem. The studio takes for PUMA and the lilac jacket remain linked from their comparison views.

## Objects

- [Curved travel bag](https://happy1041.github.io/#zipper) and [straight pouch](https://happy1041.github.io/#zipper/pouch) with three support conditions
- [Hook-and-loop peel](https://happy1041.github.io/#velcro)
- [Ring spring](https://happy1041.github.io/#snap) and [three-snap placket](https://happy1041.github.io/#snap/placket)
- [Four-latch lid](https://happy1041.github.io/#box)
- [Screw and particle cutaway](https://happy1041.github.io/#screw)

Object turntables contain 36 fixed views each. The experiment films use recorded states, with display materials, section cuts and markers for clarity. The WebGL fabric on the landing page is an independent interactive illustration.

## Controls and implementation

- Drag the introductory cloth, use the arrow keys to rotate, press Space to pause and R to reset. A static fallback supports all three display modes.
- In a comparison, drag the divider or switch to **Both**. Pausing and seeking preserves the pairing because both images are encoded in one frame. The bowl replay samples every two physics steps, the sphere every three. The VORAN, PUMA, lilac and handoff players keep every saved sample.
- Use the thumbnails to change studies. Each view updates the URL. Arrow keys move between projects when the focus is outside a player. Escape restores an enlarged comparison or closes the gallery.
- Serve the repository as a static site with HTTP byte ranges for seeking. GitHub Pages publishes the root of the main branch. Videos load on demand. There is no build step or tracking service.
- Edit the bilingual copy in `js/catalog.js`, `js/films.js` and `js/studies.js`. The readers and controls live in `js/site.js`, `js/viewer.js` and `js/tables.js`.
- `js/results.js` and `js/readings.js` contain numeric excerpts. Distances are in mm, step times in ms, force in N and resident times in s. The gallery distinguishes instantaneous positions, windowed RMS and task-specific outcomes. Frame numbers start at zero. Window bounds in the tables are inclusive.

## Credits

Design references include [Bruno Simon’s WebGL portfolio](https://github.com/brunosimon/folio-2019) for interaction and [Brittany Chiang’s portfolio](https://github.com/bchiang7/v4) for project navigation. The layout, shader and gallery were built independently. [Geist](https://github.com/vercel/geist-font) and [IBM Plex Mono](https://github.com/IBM/plex) are locally hosted via Fontsource, with their licenses in `fonts/`.

Renders document local experiments using SIM1-derived garment and robot replays, the Stanford bunny, apparel including the VORAN jacket and PUMA T-shirt, and mechanical models. Original models, logos and materials remain the property of their respective owners. This site distributes web renders and selected measurements. Raw geometry, texture maps, network weights, solver archives and work logs are excluded.
