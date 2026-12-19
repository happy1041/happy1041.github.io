# Junyu Zhong — Graphics & Simulation

[English](https://happy1041.github.io/?lang=en) · [中文](https://happy1041.github.io/?lang=zh) · [Objects](https://happy1041.github.io/#objects)

A static, bilingual portfolio. The blue cloth on the landing page is an original interactive WebGL surface study. It is separate from the recorded experiments. Turn it with the pointer or arrow keys, use Space to pause, and R to reset. A static fallback supports all three display modes. Object turntables use 36 rendered views each. Their experiment tabs show the underlying studies.

## Studies

- [Progressive Dynamics](https://happy1041.github.io/#pd) — tests of [PD++](https://pcs-sim.github.io/pd++/) across four levels with velocities transferred from the preceding level. The replay uses the 27,811-vertex zero-friction trajectory. The chart compares two friction settings in this particular periodic-bending variant. It does not certify non-intersection.
- [NeDO + IPC](https://happy1041.github.io/#nedo) — resolution and contact experiments with [Neural Deformable Optimizer](https://zhoujingyu.com/nedo/) by Zhou et al. The sphere video shows NeDO only. Rigid-jaw correction and IPC handoff were separate experiments.
- [LOD Binding](https://happy1041.github.io/#lod) — [Binding of Mesh](https://github.com/happy1041/Binding-of-Mesh) and the [VORAN transfer test](https://github.com/happy1041/Binding-of-Mesh/tree/verify/verification). The validation reference is Blender Surface Deform.
- [Shirt527](https://happy1041.github.io/#shirt) — recorded dual-arm simulation using the 55,068-triangle garment. The [earlier public baseline](https://github.com/happy1041/genesis-ipc-shirt-demo) has a different mesh and timeline.

## Running and editing

Serve this directory as a static site with byte-range support for seeking in videos. GitHub Pages publishes the root of the main branch. No bundler, user tracking, external font service or API keys are needed.

- Edit the landing page in `index.html` and `style.css`. The English and Chinese case-study texts are in `js/catalog.js`.
- `js/results.js` contains small numeric excerpts. PD rows use [fine level, coarse level, first step, last step, friction coefficient, RMS in mm]. NeDO rows use [vertex count, iterations, warmed steps per second, saved poses with self-intersections]. Snap rows use [time in seconds, external drive force in N, axial displacement in metres].
- `js/fabric.js` draws the introductory illustration. `js/site.js` manages cards, direct links, viewing controls and reduced motion.
- Orbit previews in `media` are 6 × 6 WebP sheets in row-major order. Videos are silent H.264 replays. Geometry, model weights, full solver archives and work logs are not distributed here.

## Credits

Design references include [Bruno Simon’s WebGL portfolio](https://github.com/brunosimon/folio-2019) for interaction and [Brittany Chiang’s portfolio](https://github.com/bchiang7/v4) for project navigation. This layout, shader and gallery were built independently. [Geist](https://github.com/vercel/geist-font) and [IBM Plex Mono](https://github.com/IBM/plex) are locally hosted via Fontsource, with their licenses in `fonts/`.

The rendered studies use local simulation outputs, including SIM1-derived garment and robot replay data, the VORAN jacket and parametric mechanism illustrations. The imagery documents these studies. Model and software rights remain with the respective owners.
