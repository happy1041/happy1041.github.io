import { results } from './results.js?v=2';
import { readings } from './readings.js?v=2';

export function fillTable(el, kind, note, { tr, number }) {
  const rms = 'RMS · mm';
  const iter = [5, 20].map((n) => n + tr(' iterations', ' 轮迭代'));
  const range = (pair) => tr('Steps ', '第 ') + pair.join('–') + tr('', ' 步');
  const positions = [tr('Grasp', '闭爪'), tr('Lift', '抬升'), tr('Release', '松爪'), tr('All', '全程')];
  const two = (n) => n.toFixed(2);
  const sources = {
    pd: {
      title: tr('Bowl · cross-level RMS · mm', '落盆 · 跨层 RMS · mm'),
      columns: [tr('Projection', '回投'), 'μ = 0', 'μ = 1'],
      windows: [
        [1, 24],
        [26, 32],
        [1, 45],
        [46, 90],
        [1, 90],
        [1, 300],
      ],
      values([a, b]) {
        return results.pd
          .filter(([, , l, h, mu]) => l === a && h === b && !mu)
          .map(([i, j, , , , x]) => [
            'L' + i + ' → L' + j,
            x.toFixed(3),
            results.pd
              .find(([m, n, l, h, mu]) => m === i && n === j && l === a && h === b && mu === 1)[5]
              .toFixed(3),
          ]);
      },
    },
    twist: {
      title: tr('Twist · five levels', '拧布 · 五层合计'),
      columns: [tr('Search', '搜索'), tr('Cap hits', '触顶步'), tr('Time · min', '耗时 · 分')],
      values: () => [
        ['U', '40 / 600', '22.59'],
        [tr('On-demand J', '按需 J'), '29 / 600', '23.07'],
      ],
    },
    pins: {
      title: tr('Pins · five levels', '针阵 · 五层合计'),
      columns: [tr('Search', '搜索'), tr('Newton iters.', 'Newton 轮数'), tr('Time · min', '耗时 · 分')],
      values: () => [
        ['U', '12,312', '9.19'],
        [tr('On-demand J', '按需 J'), '12,308', '9.94'],
      ],
    },
    shell: {
      title: tr('Impact · first bounce', '撞地 · 第一次回弹'),
      columns: [tr('Shell', '壳模型'), tr('Compression', '最大压缩率'), tr('Peak · mm', '回弹 · mm')],
      values: () => [
        [tr('Coarse', '粗壳'), '35.34%', '279.9'],
        [tr('Proxy', '粗壳加代理'), '34.25%', '307.4'],
        [tr('Fine', '细壳'), '41.49%', '324.3'],
      ],
    },
    rabbit: {
      title: 'L3 → L0 · ' + rms,
      columns: [tr('Solver', '求解器'), 'μ = 0', 'μ = 0.3', 'μ = 1'],
      windows: [
        [1, 38],
        [1, 50],
        [1, 90],
        [71, 220],
        [1, 220],
      ],
      values: ([a, b]) =>
        readings.rabbit
          .filter(([l, h]) => l === a && h === b)
          .map(([, , name, ...data]) => [name, ...data.map(two)]),
    },
    nedo: {
      title: tr('Sphere · speed and self-intersection', '静球 · 速度与自交'),
      columns: [tr('Vertices', '顶点数'), tr('Steps / s', '步 / 秒'), tr('Self-hit frames', '自交帧')],
      choices: iter,
      values: (i) =>
        results.nedo
          .filter((r) => r[1] === [5, 20][i])
          .map(([n, , hz, hits]) => [number(n), hz.toFixed(1), hits + ' / 451']),
    },
    twins: {
      title: tr('Twin spheres · cost and error', '双球 · 耗时和误差'),
      columns: [tr('Vertices', '顶点数'), tr('ms / step', 'ms / 步'), rms],
      choices: iter,
      values: (i) =>
        readings.twins
          .filter((r) => r[1] === [5, 20][i])
          .map(([n, , ms, d, graph]) => [
            number(n),
            two(ms) + (graph ? '' : '*'),
            d === null ? tr('Ref.', '参照') : two(d),
          ]),
    },
    contact: {
      title: tr('Local corrections', '局部几何修正'),
      columns: [tr('Speed', '速度'), tr('Steps', '修正步数'), tr('Max. shift', '最大修正')],
      values: () => [
        ['2.4 m/s', '40 / 45', '3.18 mm'],
        ['0.6 m/s', '62 / 75', '10.60 mm'],
      ],
    },
    handoff: {
      title: tr('Resident solver · time in s', '常驻求解耗时 · 秒'),
      columns: [tr('Trial', '试次'), tr('Direct', '直接 IPC'), 'NeDO → IPC'],
      values: () => [
        ['01', '23.754', '24.221'],
        ['02', '22.937', '22.188'],
        ['03', '22.741', '23.291'],
      ],
    },
    first: {
      title: 'L6 → L3 · ' + rms,
      columns: [tr('Method', '方法'), tr('Frame range', '源帧窗'), rms],
      choices: positions,
      values: (i) =>
        ['NeDO', '+ VelPro', tr('+ proxy', '+ 全代理')].map((s, k) => [
          s,
          readings.first[i].slice(0, 2).join('–'),
          two(readings.first[i][k + 2]),
        ]),
    },
    prefix: {
      title: 'L6 → L3 · ' + rms,
      columns: [tr('Action', '动作'), tr('Frames', '源帧窗'), rms],
      values: () =>
        [tr('Fold 1', '首折'), tr('Pull', '回拉'), tr('Fold 2', '第二折'), tr('All', '全程')].map(
          (label, k) => [label, readings.prefix[k].slice(0, 2).join('–'), two(readings.prefix[k][2])],
        ),
    },
    small: {
      title: tr('Travel · mm', '位移 · mm'),
      columns: [tr('Support', '支撑'), tr('Slider', '拉头相对行程'), tr('Bag center', '包身质心')],
      values: () =>
        [tr('None', '无'), tr('Corner', '左角'), tr('Center', '居中')].map((s, i) => [
          s,
          ...readings.small[i].map(two),
        ]),
    },
    garment: {
      title: tr('Center snap · gap', '中扣间隙'),
      columns: [tr('Stage', '阶段'), tr('Gap · mm', '间隙 · mm')],
      values: () =>
        [
          tr('Open', '初始'),
          tr('Unloaded', '卸载后'),
          tr('Gentle pull', '轻拉'),
          tr('Released', '拉脱后'),
        ].map((s, i) => [s, readings.garment[i].toFixed(3)]),
    },
  };
  const src = sources[kind];
  const opts = src.choices || src.windows?.map((a) => range(a)) || [];
  const row = (data, cell) =>
    '<tr>' + data.map((s) => '<' + cell + '>' + s + '</' + cell + '>').join('') + '</tr>';
  el.innerHTML =
    '<h3>' +
    src.title +
    '</h3>' +
    (opts.length
      ? '<div class="picker">' + opts.map((s) => '<button>' + s + '</button>').join('') + '</div>'
      : '') +
    '<table aria-label="' +
    src.title +
    '"><thead>' +
    row(src.columns, 'th') +
    '</thead><tbody aria-live="polite"></tbody></table>' +
    (note ? '<p>' + note + '</p>' : '');
  const controls = Array.from(el.querySelectorAll('button'));
  function show(i) {
    controls.forEach((b, k) => b.setAttribute('aria-pressed', String(i === k)));
    el.querySelector('tbody').innerHTML = src
      .values(src.windows ? src.windows[i] : i)
      .map((a) => row(a, 'td'))
      .join('');
  }
  controls.forEach((b, i) => (b.onclick = () => show(i)));
  show(opts.length - 1);
}
