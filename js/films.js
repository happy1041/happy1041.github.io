// A view selects a player, a thumbnail and the study its measurements belong to.
const clip = (id, en, cn, caption, study, poster = id) => ({ id, label: [en, cn], caption, study, poster });
const spin = (id) => clip('spin', '360°', '360°', null, null, id + '-small');
const records = (id) => clip(id, 'Readout', '数据回放', null, null, id + '-film');

export const films = {
  pd: [
    clip('bowl', 'Bowl', '落盆', null, null, 'pd'),
    clip(
      'bunny',
      'Bunny μ=1',
      '落兔 μ=1',
      [
        'GPU, L3. The fabric stays on the bunny. Both friction coefficients are 1. Steps 0–220 at ¼ speed.',
        'GPU 最细层 L3，布布、布兔摩擦系数均为 1。方布留在兔面上。第 0–220 步，0.25 倍速。',
      ],
      'rabbit',
    ),
    clip(
      'slip',
      'Bunny μ=0',
      '落兔 μ=0',
      [
        'GPU, L3. With zero friction the cloth slips off the bunny. No floor. Steps 0–100 at ¼ speed.',
        'GPU 最细层 L3，零摩擦。方布滑离兔面后继续下落，场景没有地面。截取第 0–100 步，0.25 倍速。',
      ],
      'rabbit',
    ),
    clip(
      'bunny-test',
      'GPU / CPU',
      '双端对照',
      [
        'GPU above, CPU below. From left to right, μ = 0, 0.3 and 1. Each panel shows L3.',
        '上排 GPU，下排 CPU，每排从左到右依次为 μ = 0、0.3、1。六格均回放 L3。',
      ],
      'rabbit',
    ),
    clip(
      'twist',
      'Twist',
      '拧布',
      [
        'L4 cloth with on-demand J. Orange marks the driven ends. The white band follows the center of the strip at ¼ speed.',
        '按需 J 组的 L4 轨迹。橙色标记受控两端，白带标记布条中部。0.25 倍速。',
      ],
      'twist',
    ),
    clip(
      'pins',
      'Pins',
      '针阵',
      [
        'L4, on-demand J at ¼ speed. The yellow edge pulls the cloth across 165 stationary tips.',
        '按需 J 组的 L4 轨迹。黄色边带动方布从 165 根固定尖柱上滑过。0.25 倍速。',
      ],
      'pins',
    ),
    clip(
      'impact',
      'Impact',
      '撞地',
      [
        'Blue is the native coarse shell, orange uses fine elasticity, white is the independent fine solve. All three use the same clock at 0.05× speed.',
        '蓝色为原生粗壳，橙色为用细层弹性的粗壳，白色为独立细壳。同步慢放至 0.05 倍速。',
      ],
      'shell',
    ),
  ],
  nedo: [
    clip('sphere', 'Sphere', '静球', null, null, 'nedo'),
    clip(
      'twin',
      'Twin',
      '双球',
      [
        'The finest mesh drapes across two offset spheres. 78,961 vertices, 20 iterations per step, 0.1× speed.',
        '方布落在两个错开的球上。78,961 个顶点，每步 20 轮迭代，0.1 倍速。',
      ],
      'twins',
    ),
    clip(
      'twin-test',
      '8 trials',
      '八组对照',
      [
        'Read across for increasing resolution. The top row uses 5 iterations per step, the bottom row 20.',
        '横向看四种网格由粗到细，上排每步 5 轮迭代，下排 20 轮。八格按物理时间同步。',
      ],
      'twins',
    ),
    clip(
      'plate',
      'Plate',
      '薄片',
      [
        'An orange plate rises through the space between two rows of cloth vertices at 2.4 m/s. 46 poses at 0.04× speed.',
        '橙色薄片对准布料两列顶点之间的空隙，以 2.4 m/s 上推。共 46 个姿态，0.04 倍速。',
      ],
      'contact',
    ),
    clip(
      'jaw',
      'Checks',
      '穿越检查',
      [
        'The replay compares contact checks in cross-section. The line below each panel tracks the plate relative to the cloth.',
        '对照不同的碰撞检查方法。下排剖面显示布料、实际夹片和目标位置的关系。',
      ],
      'contact',
      'jaw-film',
    ),
    clip(
      'ipc',
      'Handoff',
      'IPC 接管',
      [
        'Same initial state. Direct IPC on the left, NeDO followed by IPC on the right. Cold-start pair, steps 0–145 at 0.1× speed.',
        '同一初始状态，左侧直接 IPC，右侧 NeDO 后接 IPC。冷启动配对轨迹第 0–145 步，0.1 倍速。',
      ],
      'handoff',
      'ipc-right',
    ),
    clip(
      'transfer',
      'Errors',
      '误差',
      [
        'Direct fine IPC on the left. On the right, IPC takes over from NeDO after step 42. This clip shows the cold-start pair.',
        '左侧全程使用细网格 IPC，右侧在第 42 步后从 NeDO 切换至 IPC。画面来自独立进程冷启动组。',
      ],
      'handoff',
    ),
  ],
  lod: [
    clip('lod', 'VORAN', 'VORAN', null, null, 'lod'),
    clip(
      'puma',
      'PUMA',
      'PUMA 短袖',
      [
        'Drag to compare the 49,000-face driver with the 399,200-face shirt. Follow the original print through the folds.',
        '对照 49,000 面驱动网格和 399,200 面的 PUMA 短袖。胸前印花随褶皱一起变形。',
      ],
      'tee',
      'puma-cover',
    ),
    clip(
      'lilac',
      'Lilac',
      '紫色短款',
      [
        'A 47,948-face shell drives a 48,211-face puffer. Compare the quilting, drawcord and hood on the same frame.',
        '用 47,948 面的壳驱动 48,211 面的淡紫羽绒服。逐帧对照绗缝、腰绳和兜帽。',
      ],
      'puffer',
      'lilac-cover',
    ),
    clip(
      'detail',
      'Material',
      '面料',
      [
        'VORAN, frame 23. Inspect the collar, shoulder seam, chest logo and zipper teeth.',
        'VORAN 第 23 帧。可放大查看领口绒面、肩线、胸标和拉链。',
      ],
      'material',
      'voran-detail',
    ),
    clip(
      'voran20',
      '20 s',
      '20 秒',
      [
        'A separate VORAN swing with air damping set to 0.4. Driver on the left, textured output on the right.',
        'VORAN 的另一条轨迹。空气阻尼设为 0.4。左侧是驱动网格，右侧是贴图高模。',
      ],
      'long',
    ),
    clip(
      'swing',
      'Swing',
      '自由摆动',
      [
        'Long puffer, jacket and shirt, left to right. A 75° release under gravity, without wind.',
        '从左至右为长款羽绒服、夹克和衬衫。三件衣物从 75° 静止释放，无风。',
      ],
      'hang',
    ),
    clip(
      'gust',
      'Gust',
      '阵风',
      [
        'Shirt, jacket and long puffer, left to right. Five seconds of changing wind on a shared line.',
        '从左至右为衬衫、夹克和长款羽绒服。同一根晾衣绳上，风向在五秒内改变。',
      ],
      'wind',
    ),
  ],
  shirt: [
    clip('shirt', 'Seven stages', '完整七段'),
    clip(
      'hem',
      'First fold',
      '首折',
      [
        'Finest level, L6. The yellow stripe follows the same material near the hem throughout the fold.',
        '最细层 L6 的首折。黄色标记带跟随下摆附近同一片布料运动，便于观察滑移。',
      ],
      'first',
    ),
    clip(
      'fold-test',
      'Methods',
      '三组方法',
      [
        'Top row L3, bottom row L6. From left to right, independent NeDO, velocity transfer, then velocity transfer with proxy elasticity.',
        '上排 L3，下排 L6。从左到右依次为独立 NeDO、父层速度传递、速度传递加代理弹性。',
      ],
      'first',
    ),
    clip(
      'four-levels',
      'Four levels',
      '四层跟踪',
      [
        'The first fold, pull and second fold. Four resolutions from L3 to L6 in reading order, frames 0–1,939.',
        '从左上至右下依次为 L3 到 L6。第 0–1,939 帧，连续回放首折、回拉和第二折。',
      ],
      'prefix',
    ),
  ],
  zipper: [
    clip('bag', 'Travel bag', '旅行包', [
      'The slider releases the teeth, two tools spread the opening and the bottle moves inside.',
      '拉头解锁链牙，撑片分开布带，瓶子进入包内。镜头根据记录的拉头位置和开口宽度重建。',
    ]),
    clip(
      'pouch',
      'Small pouch',
      '小包对照',
      [
        'Pull only, support at the left corner, then centered support. Pink dots mark the loaded area in the two supported trials.',
        '从左至右为单手拉、按住左角、居中按压。粉点标出后两组受力区域，四角标记保留初始位置。',
      ],
      'small',
    ),
    spin('zipper'),
    records('zipper'),
  ],
  velcro: [clip('velcro', 'Peel', '剥离过程', null, null, 'velcro-film'), spin('velcro')],
  snap: [
    clip('ring', 'Ring spring', '环簧剖面', [
      'The orange ring expands over the stud. The section follows the recorded displacement and ring expansion.',
      '橙色环簧越过凸头时扩张。剖面按记录的轴向位移和环簧扩张量重建。',
    ]),
    clip(
      'placket',
      'On cloth',
      '门襟按扣',
      [
        'The center snap closes, withstands a small pull and releases. Colored caps mark the fastener positions.',
        '中间一枚按扣先扣合，受小幅拉力后保持接合，随后拉开。彩色扣帽标出连接位置。',
      ],
      'garment',
    ),
    spin('snap'),
    records('snap'),
  ],
  box: [clip('box', 'Lid cycle', '盒盖开合', null, null, 'box-film'), spin('box')],
  screw: [
    clip('thread', 'Cutaway', '剖面', [
      'The screw drives in and reverses. Redder particles indicate a larger plastic volume change, measured by |log Jₚ|.',
      '螺钉旋入后反转。粒子越红，局部塑性体积变化指标 |log Jₚ| 越大。剖切只影响显示。',
    ]),
    spin('screw'),
    records('screw'),
  ],
};

// Each comparison decodes one side-by-side film. Coordinates in the two halves share one camera.
const garmentPair = (asset, track) => ({
  left: asset + '-low',
  right: asset + '-high',
  track,
  labels: [
    ['Driver', '低模'],
    ['Textured', '贴图高模'],
  ],
  rate: 24,
  last: 72,
  step: 1,
  ratio: 1,
  start: 23,
  unit: ['frame', '帧'],
});

export const materials = [
  {
    id: 'voran',
    name: 'VORAN',
    study: 'material',
    caption: films.lod.find((f) => f.id === 'detail').caption,
  },
  {
    id: 'puma',
    name: 'PUMA',
    study: 'teeMaterial',
    caption: [
      'PUMA, frame 23. Zoom in on the printed logo and the seam at the collar.',
      'PUMA 第 23 帧。放大可看胸前图案的变形和领口走线。',
    ],
  },
  {
    id: 'lilac',
    name: ['Lilac', '淡紫羽绒服'],
    study: 'pufferMaterial',
    caption: [
      'Lilac puffer, frame 23. Magnify the cinched waist, toggles and placket.',
      '淡紫羽绒服第 23 帧。放大可看收腰处的皱褶、绳扣与门襟。',
    ],
  },
];
export const pairs = {
  lod: garmentPair('voran', 'lod'),
  puma: garmentPair('puma', 'puma-pair'),
  lilac: garmentPair('lilac', 'lilac-pair'),
  bowl: {
    left: 'bowl-left',
    right: 'bowl-right',
    labels: ['μ = 0', 'μ = 1'],
    rate: 30,
    last: 150,
    step: 2,
    ratio: 1.5,
    start: 103,
    unit: ['step', '步'],
  },
  ipc: {
    left: 'ipc-left',
    right: 'ipc-right',
    labels: [['Direct IPC', '直接 IPC'], 'NeDO → IPC'],
    rate: 30,
    last: 145,
    step: 1,
    ratio: 1.5,
    start: 126,
    unit: ['step', '步'],
  },
  sphere: {
    left: 'sphere-left',
    right: 'sphere-right',
    labels: [
      ['5 iterations', '5 轮'],
      ['20 iterations', '20 轮'],
    ],
    rate: 30,
    last: 150,
    step: 3,
    ratio: 1.5,
    start: 100,
    unit: ['step', '步'],
  },
};
