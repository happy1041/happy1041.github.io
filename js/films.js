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
    clip('quilt', 'Binding', '高低模', null, null, 'winter-cover'),
    clip(
      'flex',
      'Stiffness',
      '软硬对照',
      [
        'Same hanger, release and camera. Compare the cuffs as they swing through the bottom and the hem as it turns.',
        '同一衣架、初始姿态和机位。过最低点时看两只袖口，反摆时看下摆。',
      ],
      'flex',
      'winter-firm',
    ),
    clip(
      'hanger',
      'Hanger',
      '衣架剖视',
      [
        'The camera follows the hanger. The green edge marks a temporary cutaway in the render.',
        '镜头跟随衣架。绿色边线标出渲染时临时隐去的区域，能看到木架两端抵住肩部。',
      ],
      'hanger',
    ),
    clip(
      'pendulum',
      'Swing',
      '悬挂摆动',
      [
        'A fixed camera shows the swing. Drag along the curves or select a turning point to pause.',
        '固定机位记录整段摆动。拖动曲线或点选转折点，比较下摆和衣架的角度。',
      ],
      'pendulum',
    ),
    clip(
      'ziptrack',
      'Close-up',
      '拉链跟拍',
      [
        'The camera moves from the collar to the pocket. The orange and green jackets share the same trajectory.',
        '镜头由立领沿前襟移向口袋。橙色和青柠色外套采用同一条运动轨迹。',
      ],
      'ziptrack',
    ),
    clip(
      'detail',
      'Materials',
      '面料特写',
      [
        'Select a detail to magnify the image. All four views show frame 15.',
        '选择要放大的位置。四张特写都取自第 15 帧。',
      ],
      'tailoring',
      'chest-detail',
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
export const materials = [
  {
    id: 'chest',
    name: ['Yoke', '肩片'],
    study: 'tailoring',
    caption: [
      'Lime body, graphite yoke. The pale stitching follows the panel boundary.',
      '青柠色衣身与石墨色肩片。浅色缝线沿拼接边缘延伸。',
    ],
  },
  {
    id: 'collar',
    name: ['Collar', '立领'],
    study: 'tailoring',
    caption: ['The wooden hanger sits just inside the rolled collar.', '木架从卷边的立领内侧穿出。'],
  },
  {
    id: 'side',
    name: ['Zipper', '拉链'],
    study: 'tailoring',
    caption: [
      'The zipper teeth, tape and pull travel with the bound surface.',
      '拉链齿、织带和拉片随绑定后的表面运动。',
    ],
  },
  {
    id: 'pocket',
    name: ['Pocket', '口袋'],
    study: 'tailoring',
    caption: ['The quilting tapers around each slanted pocket opening.', '绗缝在斜插袋的开口附近逐渐收薄。'],
  },
];
export const pairs = {
  flex: {
    left: 'winter-firm',
    right: 'winter-soft',
    track: 'winter-flex',
    labels: [
      ['Firm', '原刚度'],
      ['Soft', '调软后'],
    ],
    parallel: true,
    rate: 30,
    last: 180,
    step: 1,
    ratio: 1,
    start: 26,
    unit: ['frame', '帧'],
  },
  quilt: {
    left: 'winter-low',
    right: 'winter-high',
    track: 'winter-pair',
    labels: [
      ['Driver', '低模'],
      ['Quilted', '绗缝高模'],
    ],
    rate: 30,
    last: 180,
    step: 1,
    ratio: 1,
    start: 15,
    unit: ['frame', '帧'],
  },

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
