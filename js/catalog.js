// Pairs use [English, Simplified Chinese]. Public numbers are scoped to individual runs.
export const work = [
  {
    id: 'pd',
    title: 'Progressive Dynamics',
    subtitle: ['Multiresolution cloth simulation', '多分辨率布料仿真'],
    category: ['Physical simulation  /  PD++', '物理仿真  /  PD++'],
    caption: [
      'A shirt drops into a bowl. L6, zero friction, half-speed replay.',
      '短袖落盆。L6 层，零摩擦，0.5 倍速回放。',
    ],
    lead: [
      'Does a quick preview predict the folds of a much finer simulation? I tested the same falling shirt at four mesh resolutions, with and without friction.',
      '粗网格的快速预览能多准确地预测细网格的折痕？我在四种网格分辨率下让同一件短袖落入盆中，比较有摩擦和零摩擦两种情况。',
    ],
    text: [
      'I evaluated elasticity on a fine proxy while each level handled its own contact. With a periodic bending term on the proxy, all eight trajectories met the solver’s direction test for 300 steps. The proxy still intersected itself in some poses.',
      '各层独立处理接触，弹性由细层代理计算。为代理引入周期弯曲能量后，八条轨迹都通过了 300 步的搜索方向检查，但一些姿态仍有代理自交。',
    ],
    stats: [
      ['4,090', 'Coarse vertices', '粗层顶点'],
      ['27,811', 'Fine vertices', '细层顶点'],
      ['120 Hz', 'Physics rate', '物理频率'],
    ],
    note: [
      'I projected the finer positions onto the coarser mesh and measured mass-weighted RMS distance. A smaller value means closer agreement. The friction ranking changes with the time window.',
      '把细层位置回投到粗网格，再计算质量加权的均方根距离。数值越小，跨层越接近。摩擦组的排序会随时间窗改变。',
    ],
    links: [['PD++ paper & project', 'PD++ 论文与项目', 'https://pcs-sim.github.io/pd++/']],
  },
  {
    id: 'nedo',
    title: 'NeDO + IPC',
    subtitle: ['Neural simulation and contact', '神经仿真与接触处理'],
    category: ['Neural solver  /  Contact', '神经求解器  /  接触'],
    caption: [
      'NeDO sphere drape. 40,401 vertices, 20 iterations, slowed to 0.30×.',
      'NeDO 静球落布。40,401 个顶点，20 轮迭代，0.30 倍速回放。',
    ],
    lead: [
      'How much speed buys a clean drape? I used the same pretrained NeDO model at four resolutions and checked every saved pose for self-intersections.',
      '要让布料顺利垂落，需要付出多少计算成本？我用同一个预训练 NeDO 模型测试四种分辨率，对每个保存的姿态逐帧检查自交。',
    ],
    text: [
      'I also tested a handoff from a neural prediction to a resident IPC solver. Across three paired runs, the hybrid took 69.70 seconds versus 69.43 for direct IPC. In a separate moving-jaw study, adding reverse point–triangle and edge–edge checks helped catch crossings missed by forward checks alone.',
      '我还尝试把神经求解器的预测交给常驻 IPC 精修。三次配对运行合计，混合方案耗时 69.70 秒，直接 IPC 耗时 69.43 秒。另一组移动夹片试验中，补上反向点面和边边检测，找到了单向检查漏掉的穿越。',
    ],
    stats: [
      ['4', 'Resolutions', '分辨率档数'],
      ['451', 'Poses per trial', '每组姿态数'],
      ['300 Hz', 'Physics rate', '物理频率'],
    ],
    note: [
      'The table shows the NeDO-only drape. Throughput excludes rendering. A saved frame can be clear even if surfaces cross between frames.',
      '表中为 NeDO 单独落布测试，速度不含渲染。保存姿态没有自交，仍可能在相邻帧之间发生穿越。',
    ],
    extra: [
      'jaw',
      'Jaw contact',
      '夹片接触',
      'A translating plate with geometric correction. This test measures clearance. Grasp strength remains untested.',
      '平移夹片与局部几何修正。测试衡量间隙与穿越，未测抓持力。',
    ],
    links: [['NeDO by Zhou et al.', 'NeDO 原项目 · Zhou 等', 'https://zhoujingyu.com/nedo/']],
  },
  {
    id: 'lod',
    title: 'LOD Binding',
    subtitle: ['Motion transfer across meshes', '高低模运动传递'],
    category: ['Geometry processing  /  Binding of Mesh', '几何处理  /  Binding of Mesh'],
    caption: [
      'VORAN jacket. Simulated coarse mesh at left, transferred detailed mesh at right.',
      'VORAN 羽绒服。左侧为低模仿真，右侧为运动传递后的高模。',
    ],
    lead: [
      'A jacket has millions of tiny details. I built a tool to simulate the motion once on a lightweight mesh and carry it across to the detailed surface.',
      '一件羽绒服有上百万个细节点。我做了一个工具，让低模只需仿真一次，就能把整段运动传递到高模表面。',
    ],
    text: [
      'The C++ binding step establishes a fixed surface map between garments with different topology. A NumPy evaluator then reconstructs each frame. I compared all 73 frames with Blender Surface Deform on the same VORAN sequence.',
      'C++ 绑定阶段在拓扑不同的两套服装网格间建立固定表面映射，随后用 NumPy 逐帧重建高模。我用同一段 VORAN 轨迹，对照了 Blender Surface Deform 的 73 帧输出。',
    ],
    stats: [
      ['21,330', 'Input vertices', '低模顶点'],
      ['1,742,702', 'Output vertices', '高模顶点'],
      ['73', 'Frames', '采样帧'],
    ],
    note: [
      'Maximum relative difference from the Blender reference was 5.01 × 10⁻⁷. This measures transfer fidelity. The underlying cloth motion comes from the input simulation.',
      '与 Blender 参考序列的最大相对误差为 5.01 × 10⁻⁷。该误差衡量传递一致性，布料运动本身由输入的低模仿真决定。',
    ],
    links: [
      ['Source on GitHub', 'GitHub 源码', 'https://github.com/happy1041/Binding-of-Mesh'],
      [
        'Validation data',
        '验证数据',
        'https://github.com/happy1041/Binding-of-Mesh/tree/verify/verification',
      ],
    ],
  },
  {
    id: 'shirt',
    title: 'Shirt527',
    subtitle: ['Dual-arm robotic folding', '双臂机器人叠衣'],
    category: ['Robotics  /  Scene 527', '机器人操作  /  Scene 527'],
    caption: [
      'Seven-stage simulation replay from the 55k-face run. Select a stage to seek.',
      '55k 面版本七阶段仿真回放。选择动作可跳转到相应片段。',
    ],
    lead: [
      'Two robot arms fold a shirt using contact and friction. I tracked the fabric under the fingertips to see where the grasp slipped during each fold.',
      '两条机械臂通过接触与摩擦折叠短袖。我追踪指尖下方的布料，观察每次折叠时抓点在哪里滑移。',
    ],
    text: [
      'I recorded the cloth and robot states before rendering the replay in Isaac Sim. The seven stages cover the first fold, a pull to reset the hem, a second fold, two side folds, a smoothing pass and a final press.',
      '我先记录布料与机械臂的状态，再用 Isaac Sim 渲染回放。七个阶段覆盖首折、回拉、第二折、左右两侧折叠、扫平，以及最后的下压。',
    ],
    stats: [
      ['55,068', 'Cloth triangles', '布料三角面'],
      ['4,373', 'Source frames', '源帧数'],
      ['7', 'Stages', '操作阶段'],
    ],
    note: [
      'The linked public demo is an earlier 13,767-face baseline. It completed three folds, with about 90 mm of slip in the last right-hand grasp. The replay above uses a later, finer mesh.',
      '链接里的公开演示是较早的 13,767 面基线，完成了三折，最后一次右手抓取有约 90 mm 的滑移。上方回放采用后续的高分辨率版本。',
    ],
    links: [['Public baseline', '公开基线', 'https://github.com/happy1041/genesis-ipc-shirt-demo']],
  },
];

export const objects = [
  {
    id: 'zipper',
    title: ['Travel bag', '拉链旅行包'],
    category: ['Zipper  /  Flexible opening', '拉链  /  柔性开口'],
    lead: [
      'Opening a zipper and making room for an object are two different actions.',
      '解开拉链和撑开包口，是两个不同的动作。',
    ],
    text: [
      'In this fixed-body model, releasing all 51 stations left only 3.53 mm of clear width. Two spreaders opened the flexible tapes to 52.68 mm so a 36 mm bottle could pass. I tracked the carriage, gap and latch state separately.',
      '在这个固定包身的模型里，51 个接合点全部解锁后，净宽只有 3.53 mm。两侧撑片把柔性布带撑至 52.68 mm，直径 36 mm 的瓶子才得以通过。我分别记录了拉头位置、包口净宽和接合状态。',
    ],
    stats: [
      ['51', 'Latch stations', '接合点'],
      ['3.53 mm', 'Unlocked gap', '解锁净宽'],
      ['52.68 mm', 'Spread gap', '撑开净宽'],
    ],
    caption: [
      'Unlock, spread, load and close. Tools are visible in the recorded experiment.',
      '解锁、撑开、装瓶、拉合。实验回放保留施力工具。',
    ],
  },
  {
    id: 'velcro',
    title: ['Hook & loop', '魔术贴'],
    category: ['Fastener  /  Peel mechanics', '连接件  /  剥离力学'],
    lead: [
      'A strip bends while the bonded region gives way, a few millimetres at a time.',
      '随着背衬弯曲，粘合区从边缘开始逐段分离。',
    ],
    text: [
      'I used a flexible backing and a distributed damage model to study peeling. The illustrated hooks and loops show the contact interface. The solver represents their collective response.',
      '我用柔性背衬和分布损伤模型研究剥离。渲染中的细钩和绒圈用于示意接触界面，求解器计算整体响应，没有逐根模拟纤维。',
    ],
    stats: [
      ['90°', 'Pull direction', '拉动方向'],
      ['49', 'Strip nodes', '背衬节点'],
      ['0.446 N', 'Model peak', '模型峰值'],
    ],
    caption: [
      'Peeling against a fixed base. A 3D visualization of the 2D strip states.',
      '固定底面上的剥离过程，由二维条带状态生成三维示意。',
    ],
  },
  {
    id: 'snap',
    title: ['Snap fastener', '按扣'],
    category: ['Fastener  /  Ring spring', '连接件  /  环簧'],
    lead: ['What creates the sudden change in force as a snap closes?', '按扣扣合时，力为何会突然改变？'],
    text: [
      'I modelled a spring ring expanding over the stud and contracting around its neck. An axial test cycles through engagement, a hold and release. The exploded assembly illustrates a one-dimensional model with illustrative parameters.',
      '我用环簧越过凸头后回缩至颈部的过程，描述按扣的接合、保持和拉脱。分解图示意一维轴向模型，参数未经实物标定。',
    ],
    stats: [
      ['1.253 N', 'Insertion peak', '准静态压入峰值'],
      ['2.506 N', 'Release peak', '准静态拉脱峰值'],
      ['5.2 s', 'Bench cycle', '台架周期'],
    ],
    caption: [
      'Axial cross-section and force traces. The listed peaks are quasi-static model predictions.',
      '轴向剖面与力曲线。上方峰值来自准静态模型预测。',
    ],
  },
  {
    id: 'box',
    title: ['Snap-fit box', '卡扣塑料盒'],
    category: ['Elastic contact  /  Four latches', '弹性接触  /  四处卡扣'],
    lead: [
      'Can a flexible lid stay closed after every external grip is removed?',
      '全部外部抓取撤掉以后，柔性盒盖还能保持闭合吗？',
    ],
    text: [
      'I simulated a fixed container and a flexible lid with four integral latches. In the P1 trial, I released all four sides, lifted the lid clear, moved it 100 mm sideways and pressed it back into place. Seal tightness is a separate question.',
      '我模拟固定盒体与带四个一体卡扣的柔性盖板。P1 试验依次解锁四侧，将盖板完全取下、侧移 100 mm，再放回压合。这项试验没有验证气密性。',
    ],
    stats: [
      ['4', 'Latches', '卡扣'],
      ['100 mm', 'Lateral travel', '水平行程'],
      ['760', 'Simulated frames', '仿真帧'],
    ],
    caption: [
      'P1 lid cycle, μ = 0.1. Sampled deformation states with display materials.',
      'P1 盒盖完整开合，μ = 0.1。画面来自形变采样，材质为展示配色。',
    ],
  },
  {
    id: 'screw',
    title: ['Threaded screw', '自攻螺钉'],
    category: ['Thread contact  /  Plasticity', '螺纹接触  /  塑性'],
    lead: [
      'A rotating thread advances into a smooth pilot hole and leaves a material history.',
      '旋转的螺纹进入光滑导孔，在材料中留下塑性变形。',
    ],
    text: [
      'I coupled a rigid screw to an elastoplastic block in an implicit material point simulation. Contact feedback drives axial feed. The socket head is a display detail. The cutaway shows the thread geometry used in the soft-material prototype.',
      '我用隐式物质点法耦合刚性螺钉和弹塑性材料，通过接触反力控制轴向进给。内六角头为展示细节，剖视回放保留了软材料原型中实际参与碰撞的螺纹。',
    ],
    stats: [
      ['15,552', 'Particles', '粒子'],
      ['4 mm', 'Pitch', '螺距'],
      ['8.41 mm', 'Added depth', '新增旋入深度'],
    ],
    caption: [
      'Drive and reverse in a pre-existing pilot hole. The cutaway is for display only.',
      '在已有光滑导孔中旋入并反转退出。剖切仅用于显示。',
    ],
  },
];
