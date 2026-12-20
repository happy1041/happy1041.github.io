// Hem angle in degrees, from the shoulder axis looking toward the hem, 60 Hz including t=0.
const angleSamples = [
  60.35695, 60.16603, 59.76052, 59.11206, 58.19839, 57.01086, 55.55633, 53.8546, 51.93295, 49.82, 47.54052,
  45.11302, 42.55004, 39.86049, 37.0525, 34.13578, 31.12366, 28.03354, 24.88592, 21.70269, 18.50448, 15.30971,
  12.13361, 8.98834, 5.88383, 2.82957, -0.16527, -3.09099, -5.93706, -8.69225, -11.3452, -13.88504, -16.30178,
  -18.58653, -20.73149, -22.72977, -24.57527, -26.26243, -27.78619, -29.14196, -30.32572, -31.33411,
  -32.16444, -32.81504, -33.28534, -33.57573, -33.68745, -33.62289, -33.38509, -32.97787, -32.40543,
  -31.67278, -30.78574, -29.75054, -28.57411, -27.26396, -25.82807, -24.2748, -22.61285, -20.85125, -18.99932,
  -17.06668, -15.06316, -12.99881, -10.88384, -8.72861, -6.5435, -4.33896, -2.12536, 0.08698, 2.28788,
  4.46732, 6.6155, 8.72287, 10.78012, 12.77831, 14.70879, 16.56334, 18.33378, 20.01278, 21.59377, 23.07069,
  24.43792, 25.69037, 26.82348, 27.83331, 28.71657, 29.47037, 30.09271, 30.58248, 30.93918, 31.16287,
  31.25407, 31.21413, 31.04512, 30.74941, 30.33001, 29.79069, 29.13591, 28.37074, 27.5005, 26.53121, 25.46954,
  24.32259, 23.09774, 21.80257, 20.44479, 19.03227, 17.57292, 16.07472, 14.54562, 12.99321, 11.42529, 9.84983,
  8.27462, 6.7072, 5.15481, 3.62437, 2.12298, 0.65708, -0.76747, -2.14502, -3.47006, -4.73723, -5.94143,
  -7.07783, -8.14199, -9.12987, -10.03789, -10.86291, -11.60226, -12.25374, -12.8156, -13.28652, -13.66539,
  -13.95179, -14.14593, -14.24819, -14.25961, -14.18178, -14.01622, -13.76477, -13.42972, -13.01381,
  -12.51981, -11.95108, -11.31155, -10.60541, -9.83708, -9.0111, -8.13217, -7.20509, -6.23481, -5.22641,
  -4.18511, -3.11622, -2.02515, -0.91739, 0.20157, 1.32622, 2.45112, 3.57086, 4.68017, 5.77388, 6.84698,
  7.89461, 8.9121, 9.89498, 10.83899, 11.74011, 12.59458, 13.39889, 14.14984, 14.8445, 15.4799, 16.05374,
  16.56428, 17.01014, 17.39011, 17.70326, 17.94891, 18.12642, 18.23581, 18.27773, 18.25314, 18.16323,
  18.00939, 17.79296, 17.51569, 17.1799, 16.78823, 16.34356, 15.84898, 15.30775, 14.72329, 14.09915, 13.43859,
  12.7453, 12.02336, 11.27694, 10.51016, 9.7271, 8.9318, 8.12822, 7.32032, 6.51197, 5.70703, 4.90929, 4.12246,
  3.35015, 2.59585, 1.86292, 1.15505, 0.47532, -0.17374, -0.78981, -1.37058, -1.91383, -2.41746, -2.87956,
  -3.29843, -3.67261, -4.00095, -4.28254, -4.51675, -4.70322, -4.8415, -4.93172, -4.97446, -4.97045, -4.92048,
  -4.82545, -4.68641, -4.50418, -4.28004, -4.0157, -3.71315, -3.37452, -3.00202, -2.59798, -2.16479, -1.7049,
  -1.22085, -0.71524, -0.19075, 0.34988, 0.90384, 1.46831, 2.04042, 2.6173, 3.1961, 3.77402, 4.34828, 4.91617,
  5.47506, 6.02239, 6.55568, 7.07258, 7.57083, 8.04828, 8.50292, 8.93287, 9.3364, 9.71192, 10.05801, 10.37341,
  10.65702, 10.90792, 11.12535, 11.30838, 11.45661, 11.57007, 11.64894, 11.69344, 11.70387, 11.68062,
  11.62423, 11.53538, 11.41496, 11.264, 11.08371, 10.87505, 10.63937, 10.37843, 10.0941, 9.78826, 9.46279,
  9.11956, 8.76043, 8.38732, 8.00218, 7.607, 7.20383, 6.79474, 6.3818, 5.96712, 5.55273, 5.14066, 4.73287,
  4.33125, 3.93765, 3.55382, 3.18145, 2.82215, 2.47745, 2.14877, 1.83747, 1.54477, 1.27181, 1.01961, 0.78908,
  0.58099, 0.39603, 0.23506, 0.09854, -0.01348, -0.10104, -0.16418, -0.20298, -0.21755, -0.20813, -0.17503,
  -0.11873, -0.03982, 0.06098, 0.18285, 0.32483, 0.48592, 0.66542, 0.8623, 1.07517, 1.30258, 1.54312, 1.79542,
  2.05813, 2.3299, 2.60937, 2.89516, 3.18585, 3.47999, 3.77611, 4.07273, 4.3684, 4.66168, 4.95118, 5.23553,
  5.51345, 5.7837, 6.04509, 6.29649, 6.53684, 6.76514, 6.98046, 7.18195, 7.36844, 7.5392, 7.69386, 7.8321,
  7.95361, 8.05807, 8.14518,
];
const extrema = [46, 92, 138];
const angleString = (value) => (value > 0 ? '+' : '') + value.toFixed(2).replace('-', '−') + '°';

export function attachTrace(panel, video, tr) {
  const last = angleSamples.length - 1;
  const y = (v) => (68 - v) / 1.1;
  const points = angleSamples.map((v, i) => i + ',' + y(v).toFixed(3)).join(' ');
  const label = tr('Hem angle', '下摆摆角');
  const target = (i) =>
    tr('Pause at ', '暂停至 ') + (i / 60).toFixed(2) + ' s · ' + angleString(angleSamples[i]);
  panel.insertAdjacentHTML(
    'beforeend',
    `<div class="hem-trace">
 <div class="hem-header"><strong>${label}</strong><output aria-live="off"></output></div>
 <div class="hem-drawing">
 <svg viewBox="0 0 360 100" preserveAspectRatio="none" aria-hidden="true">
  <path d="M0 ${y(0)}H360" stroke="#adb4bf" stroke-width=".85" vector-effect="non-scaling-stroke"/>
  <polyline stroke="var(--blue)" stroke-width="2.2" vector-effect="non-scaling-stroke" points="${points}"/>
 </svg>
 <input type="range" min="0" max="180" value="0" aria-label="${tr('Scrub the hem trajectory', '拖动查看下摆轨迹')}">
 ${extrema.map((i) => `<button data-step="${i}" style="left:${(i / last) * 100}%;top:${y(angleSamples[i])}%" title="${target(i)}" aria-label="${target(i)}"></button>`).join('')}
 <span class="time-line" aria-hidden="true"><i></i></span></div>
 <div class="time-marks"><span>0 s</span><span>2 s</span><span>4 s</span><span>6 s</span></div></div>`,
  );
  const graph = panel.querySelector('.hem-trace');
  const desktop = matchMedia('(min-width:1001px)');
  // Keep video and goal positions visible together. On narrow screens the trace sits under the player.
  function place() {
    if (desktop.matches) panel.closest('#sheet').querySelector('.metrics').after(graph);
    else panel.append(graph);
  }
  place();
  desktop.addEventListener('change', place);
  const needle = graph.querySelector('.time-line');
  const scrub = graph.querySelector('input');
  const readout = graph.querySelector('output');
  let frame = -1,
    raf = 0;
  function plot(i) {
    const n = Math.min(180, Math.max(0, i));
    if (frame === n) return;
    frame = n;
    needle.style.left = (n / 180) * 100 + '%';
    needle.firstElementChild.style.top = y(angleSamples[2 * n]) + '%';
    readout.textContent = (n / 30).toFixed(2) + ' s  ·  ' + angleString(angleSamples[2 * n]);
    scrub.value = n;
    scrub.setAttribute('aria-valuetext', readout.textContent);
  }
  function seek(i) {
    video.pause();
    video.currentTime = (i + 0.025) / 30;
    plot(i);
  }
  function track() {
    cancelAnimationFrame(raf);
    plot(Math.floor(video.currentTime * 30 + 0.001));
    if (!video.paused) raf = requestAnimationFrame(track);
  }
  scrub.oninput = () => seek(+scrub.value);
  graph.querySelectorAll('button').forEach((b) => (b.onclick = () => seek(+b.dataset.step / 2)));
  video.onplay = video.onpause = video.onseeked = track;
  track();
  return () => {
    cancelAnimationFrame(raf);
    desktop.removeEventListener('change', place);
    graph.remove();
    video.onplay = video.onpause = video.onseeked = null;
  };
}
