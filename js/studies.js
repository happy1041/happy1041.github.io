// Returning to a different trial also changes the text, units and data panel.
export const studies = {
  twist: {
    lead: [
      'Two ends turn in opposite directions while the strip folds into itself. Can a more accurate search direction get the solver through this motion?',
      '布条两端反向拧转，布料不断折回。用更精确的搜索方向，能减少求解器触及迭代上限的次数吗？',
    ],
    stats: [
      ['46,665', 'Fine vertices', '最细层顶点'],
      ['720°', 'Target twist', '目标相对转角'],
      ['1.2 s', 'Motion', '仿真时长'],
    ],
    text: [
      'I put a 180° return fold in the strip before twisting it. Across five levels, switching the search from linear interpolation U to the full proxy Jacobian J on difficult steps reduced iteration-limit hits from 40 to 29. Total runtime rose by 2.13%.',
      '布条预先带有一条 180° 回折边。我在困难步将搜索计算从线性延拓 U 切到完整代理雅可比 J。五层合计，触及迭代上限的步数从 40 减到 29，总耗时增加了 2.13%。',
    ],
    note: [
      'Each run has 600 level-steps. Both use the full proxy gradient. Both had a crossing in one linearly interpolated interval, despite clear saved poses.',
      '每组为五层各 120 步，梯度均使用完整代理导数。两组保存姿态都没有检出相交，但各有一个步间线性插值区间发生穿越。',
    ],
    table: 'twist',
  },
  pins: {
    lead: [
      'A sheet slides across sharp tips. Can the vertices stay clear while an edge crosses between frames?',
      '方布从尖柱上滑过。保存的顶点都在柱外，两帧之间仍会穿过针尖吗？',
    ],
    stats: [
      ['15 × 11', 'Pin array', '针阵'],
      ['47,089', 'Fine vertices', '最细层顶点'],
      ['180 mm', 'Target travel', '目标行程'],
    ],
    text: [
      'I pulled the right edge across a fixed array. The on-demand search used the full proxy Jacobian on 329 of 600 level-steps. That saved four Newton iterations across the entire chain and cost 8.16% more time.',
      '我把右侧边缘拉过固定针阵。按需策略在五层共 600 步中的 329 步使用完整代理雅可比。整条链只减少了 4 轮 Newton 迭代，总耗时增加了 8.16%。',
    ],
    note: [
      'Both runs finished without hitting the iteration cap. Each had a crossing in one linearly interpolated interval.',
      '两组均未触及迭代上限，各有一个步间线性插值区间发生穿越。',
    ],
    table: 'pins',
  },
  shell: {
    lead: [
      'If the contact mesh stays coarse, can finer elasticity recover a better bounce?',
      '接触网格保持不变，只换成细层弹性，能让回弹更接近细壳吗？',
    ],
    stats: [
      ['930', 'Coarse vertices', '粗层顶点'],
      ['3,714', 'Fine vertices', '细层顶点'],
      ['600 Hz', 'Physics rate', '物理频率'],
    ],
    text: [
      'I dropped three inflated shells onto a frictionless plane. The proxy brought the first rebound closer to the fine reference. It moved peak compression further away.',
      '我让三组充气薄壳撞向无摩擦平面。引入细层弹性后，第一次回弹高度更接近独立细壳，但最大压缩率的差距反而变大。',
    ],
    note: [
      'Rebound is the first peak in center-of-mass height. The colored shells are separate runs aligned in time.',
      '回弹高度取首次离地后的质心高度峰值。三组分别求解，按物理时刻同步。',
    ],
    table: 'shell',
  },
  rabbit: {
    lead: [
      'What changes when the cloth slides off? I dropped a square of fabric on the Stanford bunny at three friction settings.',
      '如果布料已经滑走，较小的跨层误差意味着什么？我把一块方布落在固定的斯坦福兔上，比较三档摩擦。',
    ],
    stats: [
      ['4', 'Mesh levels', '网格层级'],
      ['100 Hz', 'Physics rate', '物理频率'],
      ['2.2 s', 'Full trial', '完整时间窗'],
    ],
    text: [
      'In the first 38 steps, zero friction gives the largest error on both solvers. Across 220 steps it gives the smallest. At zero friction the last close approaches occur at steps 63–70. The layers then fall together.',
      '前 38 步，两套求解器的零摩擦组误差都最大。看完 220 步，排序反过来。零摩擦的各层在第 63–70 步最后一次靠近兔面，此后一起下落。',
    ],
    note: [
      'Position RMS from L3 back to L0. Both cloth–cloth and cloth–bunny friction change. GPU runs use libuipc and include iteration-limit hits. CPU runs use C-IPC. The settings differ.',
      'L3 回投 L0 的位置 RMS。布布和布兔摩擦同时改变。GPU 使用 libuipc，部分步骤触及迭代上限。CPU 使用 C-IPC，两端求解设置有差异。',
    ],
    table: 'rabbit',
  },
  twins: {
    lead: [
      'Two offset spheres put the resolution test under more strain. Do more vertices consistently improve the preview?',
      '两个偏心球把布料分向不同方向。增加顶点数，是否总能让预览更接近细网格？',
    ],
    stats: [
      ['1,681', 'Shared points', '共同材料点'],
      ['78,961', 'Reference vertices', '参照顶点'],
      ['300 Hz', 'Physics rate', '物理频率'],
    ],
    text: [
      'At five iterations, the 6,561-vertex mesh departs further from the reference than the coarsest mesh. I measured the distance at shared material points over steps 1–180, using the finest NeDO run at each iteration count as the reference.',
      '每步 5 轮时，6,561 点网格偏离参照的程度比最粗层还大。我用相同迭代次数下的最细层 NeDO 轨迹作参照，在共同材料点上统计第 1–180 步的位置差。',
    ],
    note: [
      'Mean step time across 360 warmed steps on an RTX 4090. *The largest 20-iteration timing used a separate run without CUDA Graph after two out-of-memory errors.',
      'RTX 4090 预热后 360 步的平均耗时。*最细层 20 轮计时两次显存不足，改用关闭 CUDA Graph 的补测值。录像和 RMS 保留原轨迹。',
    ],
    table: 'twins',
  },
  contact: {
    lead: [
      'Can a thin plate lift the cloth without passing between its vertices?',
      '一片薄板能否把布料顶起，又不从稀疏的顶点之间穿过去？',
    ],
    stats: [
      ['6 mm', 'Plate thickness', '薄片厚度'],
      ['31 × 31', 'Cloth grid', '方布网格'],
      ['300 Hz', 'Physics rate', '物理频率'],
    ],
    text: [
      'Checking cloth vertices against the plate missed crossings. I added reverse point–triangle and edge–edge tests, then corrected local displacements along the contact normal. In the fast trial, 40 of 45 steps needed correction.',
      '只查布点到薄片会漏掉穿越。我补上反向点面和边边检测，沿接触法向局部修正位移。快组 45 步中有 40 步用到了修正。',
    ],
    note: [
      'Both final trajectories passed the zero-thickness geometry checks. The test measures clearance and plate tracking. Grasp force and momentum conservation were outside its scope.',
      '两档最终轨迹均通过零厚度几何检查。这里验证了间隙和薄片跟踪，抓持力与动量守恒仍待验证。',
    ],
    table: 'contact',
  },
  handoff: {
    lead: [
      'How much time can a neural preview save before contact starts?',
      '接触发生前先用神经网络预览，能省下多少时间？',
    ],
    stats: [
      ['961', 'Preview vertices', '预览顶点'],
      ['3,721', 'Fine vertices', '细层顶点'],
      ['42', 'Preview steps', '预览步数'],
    ],
    text: [
      'I initialized the fine IPC solver once and handed it the position and velocity fields from NeDO before contact. Over three paired trials, the hybrid took 69.70 s and direct IPC took 69.43 s.',
      '我先初始化常驻的细网格 IPC 求解器，再在接触前把 NeDO 的位置和速度交给它。三次配对运行合计，混合方案耗时 69.70 秒，直接 IPC 耗时 69.43 秒。',
    ],
    note: [
      'One of three hybrid runs passed the offline geometry checks. The others had crossings between poses. Timings exclude those checks. The separate cold-start replay ends with 19.64 mm of position RMS between the two methods.',
      '混合方案三次常驻运行仅一次通过几何检查，另两次在相邻姿态之间检出了穿越。计时不含离线检查。另行拍摄的冷启动配对组中，两种方法的末帧位置 RMS 相差 19.64 mm。',
    ],
    table: 'handoff',
  },
  flex: {
    lead: ['How much does the coat change shape as it swings?', '扣掉整件衣服的摆动，布料本身变了多少？'],
    stats: [
      ['6.65 mm', 'Firm · RMS', '原刚度 · RMS'],
      ['49.48 mm', 'Soft · RMS', '调软后 · RMS'],
      ['6 s', 'Time window', '统计时长'],
    ],
    text: [
      'Both runs use the same coat and hanger. I reduced the elastic modulus from 3.2 to 0.55 MPa and varied the bending stiffness by region. Watch the hem curl and the sleeves swing inward on the right.',
      '两组用同一件外套和同一个衣架。右侧将杨氏模量从 3.2 降至 0.55 MPa，并分区调整弯曲刚度。留意下摆怎样卷曲，袖口怎样向内收。',
    ],
    note: [
      'At each step I aligned the driver with its initial pose, removing translation and rotation. The numbers show the area-weighted RMS displacement over 360 steps. They measure deformation in this test. The settings have no calibration to a physical fabric.',
      '每一步先把低模与初态做刚体配准，去掉平移和转动，再按顶点分摊的面积和 360 个时间步计算位移均方根。这个量描述本次形变幅度，材料参数未经实物标定。',
    ],
  },
  hanger: {
    lead: [
      'What holds the coat up when every cloth vertex is free to move?',
      '衣服上没有固定点，两肩是怎么挂住的？',
    ],
    stats: [
      ['48.6 cm', 'Hanger width', '衣架宽度'],
      ['0', 'Pinned vertices', '固定顶点'],
      ['0.50', 'Friction · μ', '接触摩擦系数'],
    ],
    text: [
      'The wooden arms support the shoulders through contact and friction. The cloth settles onto both sides within 0.05 seconds of release. Watch how the collar shifts against the wood.',
      '木架两端靠接触和摩擦托住双肩。释放后 0.05 秒，两侧布面都已进入接触范围。留意领口和木架之间的相对滑动。',
    ],
    note: [
      'I modelled the hook as a hinge about the rail, with no sliding along it. The front panel stays intact in the simulation. The cutaway only changes what the camera sees.',
      '挂钩简化为绕横杆转动的铰链，沿杆方向固定。仿真中的前襟始终完整，剖视只改变镜头里可见的部分。',
    ],
  },
  pendulum: {
    lead: [
      'The hanger turns back first. How long does the hem keep moving?',
      '衣架先回头，下摆还会继续向前摆多久？',
    ],
    stats: [
      ['83 ms', 'First turn lag', '首次折返时差'],
      ['60 Hz', 'Physics rate', '物理频率'],
      ['6 s', 'Elapsed time', '仿真时长'],
    ],
    text: [
      'At the first turn the hanger reaches −31.76° at step 50. The center of the hem reaches −40.68° five steps later. Both angles use the downward vertical through the pivot as zero.',
      '第一次反摆时，衣架在第 50 步到达 −31.76°。再过 5 步，下摆中心才到达 −40.68°。两个角度都以悬点处竖直向下为零度。',
    ],
    note: [
      'All 360 steps met the solver’s convergence check. The curves include the initial pose and every step. The film samples even steps, so at an odd step the image is 1/60 s earlier.',
      '360 个物理步均通过求解器收敛检查。曲线包含初态和每个物理步。视频只采偶数步，选中奇数步时，画面早 1/60 秒。',
    ],
  },
  ziptrack: {
    lead: [
      'A small fold travels through the zipper tape. What has to move with it?',
      '当褶皱经过拉链时，哪些细节需要跟着一起移动？',
    ],
    stats: [
      ['15,792', 'Driver triangles', '低模三角面'],
      ['309,660', 'Detail triangles', '高模三角面'],
      ['30 Hz', 'Playback rate', '回放帧率'],
    ],
    text: [
      'I bound each detail to nearby triangles on the coarse mesh in its starting pose. The same map reconstructs all 181 frames. This close-up follows the garment as it swings under gravity.',
      '我在初始姿态下，把高模细节绑定到附近的低模三角形。181 帧共用同一套映射。这段特写跟着衣服在重力下的摆动移动。',
    ],
    note: [
      'The zipper stays closed. This study tests how the surface carries small details. The object library has separate mechanical opening tests.',
      '拉链在这段实验里保持闭合，重点是观察表面如何带动细节。拉头开合的力学实验单独收录在资产库中。',
    ],
  },
  tailoring: {
    lead: [
      'A closer look at the surface. The quilting, pocket openings and edging all share the same cloth motion.',
      '近看绗缝、口袋开口和包边。它们跟随同一层布料运动。',
    ],
    stats: [
      ['4', 'Detail views', '细节视角'],
      ['2,280', 'Image width · px', '图片宽度 · 像素'],
      ['15', 'Sample frame', '采样帧号'],
    ],
    text: [
      'I built the loft into the geometry and used a procedural material for the fabric and edge stripes. I tapered the padding at the shoulders and where the sleeves brush the body.',
      '我用几何塑造绗缝起伏，用程序化材质生成织物纹理和拼接线。我在肩部受力区、袖子内侧和衣身两边收薄绗缝，给摆动留出空间。',
    ],
    note: [
      'In 181 saved poses, the outer cloth showed no detected self-intersection or penetration of the hanger. These checks exclude hardware and motion between samples.',
      '181 个保存姿态中，高模外层布面均未检出自交或穿过衣架。这项检查不包括拉链等附件，也不覆盖采样之间的运动。',
    ],
  },
  first: {
    lead: [
      'Can a coarse simulation predict where the hem will land after the first fold?',
      '粗网格能否提前预测第一折松手后，下摆会落在哪里？',
    ],
    stats: [
      ['740', 'Source frames', '统计源帧'],
      ['4', 'Mesh levels', '网格层级'],
      ['5', 'Iterations / step', '每步迭代'],
    ],
    text: [
      'VelPro carries the parent velocity to the finer level. I also tested using L6 elasticity on all three coarser levels. In this run the largest reduction in cross-level error came from velocity transfer.',
      'VelPro 把父层速度传给细层。我还尝试让三个粗层的弹性都由 L6 代理计算。此次回放中，跨层误差最大的降幅来自速度传递。',
    ],
    note: [
      'Position RMS, L6 projected to L3, frames 0–739. In a repeat, the two velocity-transfer variants changed order. The independent run also missed two of the 16 tracking targets.',
      '第 0–739 帧，L6 回投 L3 的位置 RMS。复测时两种速度传递方案的排序发生反转。独立组另有 2 个材料点未通过严格跟手检查，共检查 16 点。',
    ],
    table: 'first',
  },
  prefix: {
    lead: [
      'The fingers move together across four levels. Did they pick up the same piece of fabric?',
      '四层的夹指动作同步，但它们夹住的是同一片布吗？',
    ],
    stats: [
      ['1,940', 'Source frames', '源帧数'],
      ['L3–L6', 'Mesh levels', '网格层级'],
      ['36.28 mm', 'Full RMS', '整段 RMS'],
    ],
    text: [
      'In a separate run with a revised motion, no crossing was detected through frame 1,939. During the second fold the left gripper at L6 missed its intended patch.',
      '另一组调整过动作的连续试验中，直到第 1,939 帧都没有检出穿模。但第二折时，L6 左手没有夹中指定布片。',
    ],
    note: [
      'L6 positions projected to L3. Tracking the material under each fingertip revealed a miss that the geometry checks could not identify.',
      '表中为 L6 回投 L3 的位置 RMS。跟踪指尖下方的目标布片，才能发现单靠穿模检查漏掉的误抓。',
    ],
    table: 'prefix',
  },
  small: {
    lead: [
      'When you pull a zipper, does the slider move or does the whole pouch go with it?',
      '拉一下拉链，究竟是拉头在走，还是整只包被拖走？',
    ],
    stats: [
      ['0.75 s', 'Simulated time', '仿真时长'],
      ['8 N', 'Support target', '按压力目标'],
      ['3', 'Hand positions', '操作方式'],
    ],
    text: [
      'With no support the pouch traveled about 80 mm while the slider barely advanced. Corner pressure turned the pouch. Pressing near the middle let the slider advance 76.74 mm relative to the seam.',
      '单手拉时，包身移动了约 80 mm，拉头几乎没有相对前进。按住左角时，包身发生旋转。居中按压后，拉头相对接缝前进了 76.74 mm。',
    ],
    note: [
      'Slider travel is relative to the seam. The measurements are taken at the end of the same pull command. The straight pouch and the curved travel bag are separate models.',
      '读数取自相同拉动指令结束时。直缝小包与弧形拉链旅行包是两套独立模型。',
    ],
    table: 'small',
  },
  garment: {
    lead: [
      'Can the middle snap release while its neighbors stay fastened?',
      '拉开中间这枚按扣时，上下两枚还能保持闭合吗？',
    ],
    stats: [
      ['3', 'Fasteners', '按扣'],
      ['2.25 s', 'Cycle', '周期'],
      ['5.5 mm', 'Initial gap', '初始间隙'],
    ],
    text: [
      'In this garment trial I pressed the open center snap shut, removed the load, tugged gently and then pulled it open. The two outer snaps stayed fastened.',
      '在这组门襟试验里，我按合原本打开的中间扣，卸载后轻拉，再将它拉开。上下两枚按扣全程保持接合。',
    ],
    note: [
      'The visible caps follow the attachment triangles. The gap is measured between the modeled seats of the center snap.',
      '扣帽随连接三角面运动。间隙取自中间按扣两侧扣座的模型读数。',
    ],
    table: 'garment',
  },
};
