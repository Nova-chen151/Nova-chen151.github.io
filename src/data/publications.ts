import { PatentItem, Publication } from '../types/academic';

export const publications: Publication[] = [
  {
    id: 'driveaudit',
    shortName: 'DriveAudit',
    title: 'Beyond Visual Realism: Benchmarking Generated Driving Scenarios as Policy Tests',
    authors: ['Yuhang Chen', 'Ruyi Fu', 'Shuheng Yuan', 'Haotian Shi', 'Ye Tian', 'Jian Sun', 'Jie Sun*'],
    venueShort: "ICLR '27",
    venueFull: 'International Conference on Learning Representations (ICLR 2027)',
    venueBadge: 'CCF A',
    selected: true,
    isLead: true,
    year: 2027,
    categories: ['Benchmark', 'Scenario Generation'],
    tags: ['Policy Testing', '3D Scenario Gen', 'Closed-Loop', 'QTES / RPDMS'],
    image: './assets/paper-driveaudit.png',
    demoGif: './assets/demo-driveaudit-policy.gif',
    heroDemo: {
      layout: 'single',
      darkSurface: true,
      items: [
        {
          id: 'da-6cam',
          src: './assets/demo-driveaudit-6cam.mp4',
          kind: 'video',
          label: { en: '6-Camera Closed-Loop Simulation', zh: '6 相机闭环仿真视角' },
          darkSurface: true,
        },
      ],
    },
    mediaGallery: [
      {
        id: 'da-6cam',
        src: './assets/demo-driveaudit-6cam.mp4',
        kind: 'video',
        label: { en: '6-Camera Closed-Loop', zh: '6 相机闭环视角' },
        darkSurface: true,
      },
      {
        id: 'da-policy',
        src: './assets/demo-driveaudit-policy.gif',
        kind: 'gif',
        label: { en: 'Policy Response (RPDMS)', zh: '策略响应 (RPDMS)' },
        darkSurface: true,
      },
      {
        id: 'da-qtes',
        src: './assets/demo-driveaudit-qtes.gif',
        kind: 'gif',
        label: { en: 'Testing Effectiveness', zh: '测试有效性 (QTES)' },
        darkSurface: true,
      },
      {
        id: 'da-arch',
        src: './assets/paper-driveaudit.png',
        kind: 'image',
        label: { en: '4-Level Framework', zh: '四层评测框架' },
      },
    ],
    summary: {
      en: 'A four-level diagnostic benchmark evaluating generated driving scenarios not merely by visual quality, but by their validity as policy tests—spanning observation quality, scenario fidelity, responsibility-aware policy response (RPDMS), and quality-aware testing effectiveness (QTES).',
      zh: '构建面向生成式驾驶场景的四层诊断式评测基准，超越单纯视觉逼真度，从观测质量、场景保真度、责任感知策略响应（RPDMS）与质量感知测试有效性（QTES）四个维度系统检验生成场景能否真正作为自动驾驶策略测试。',
    },
    highlights: {
      en: [
        '550 multi-source scenarios across nuScenes, nuPlan, Argoverse 2, and PandaSet with 90+ evaluation items.',
        'Introduces QTES (quality-aware testing effectiveness) and RPDMS (responsibility-aware collision scoring).',
        'Benchmarks 7 scenario generation baselines against 6 end-to-end driving policies in paired & closed-loop tests.',
      ],
      zh: [
        '汇集 nuScenes、nuPlan、Argoverse 2 与 PandaSet 共 550 个多源测试场景与 90+ 评测指标；',
        '提出 QTES（质量感知测试有效性）与 RPDMS（责任感知碰撞评分），防止“靠画质畸变刷低策略分”；',
        '统一评测 7 类场景生成模型与 6 种端到端驾驶策略，并开放公开榜单。',
      ],
    },
    links: [
      { label: 'Code', href: 'https://github.com/Nova-chen151/DriveAudit', kind: 'code' },
      { label: 'Project Page', href: 'https://nova-chen151.github.io/DriveAudit/', kind: 'project' },
      { label: 'Leaderboard', href: 'https://nova-chen151.github.io/Onsite3DSG-Benchmark.github.io/#leaderboard', kind: 'leaderboard' },
    ],
    bibtex: `@inproceedings{chen2027driveaudit,
  title     = {Beyond Visual Realism: Benchmarking Generated Driving Scenarios as Policy Tests},
  author    = {Chen, Yuhang and Fu, Ruyi and Yuan, Shuheng and Shi, Haotian and Tian, Ye and Sun, Jian and Sun, Jie},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year      = {2027}
}`,
    aiNotes: {
      method: {
        en: 'DriveAudit unifies single-view/multi-view driving records into a common benchmark format and audits generated scenarios along four linked layers: Observation Quality (FVD, CLIP-IQA+), Scenario Fidelity (TVC, TRS), Policy Response (RPDMS, Route Completion), and Testing Effectiveness (QTES).',
        zh: 'DriveAudit 统一多源数据格式，沿「观测质量 → 场景保真度 → 策略响应 → 测试有效性」四层递进评估生成场景，区分真正的交互挑战与渲染伪影引起的策略失效。',
      },
      datasets: '550 curated multi-source scenarios (nuScenes, nuPlan, AV2, PandaSet)',
      keyTakeaway: {
        en: 'Visual realism alone does not guarantee valid autonomous driving tests; QTES explicitly rewards scenarios that expose genuine policy weaknesses while remaining visually and physically faithful.',
        zh: '单纯追求 FVD/视觉逼真度并不等于有效的自动驾驶测试；QTES 指标联合考量场景保真度与策略暴露能力。',
      },
      suggestedQuestions: {
        en: [
          'What are the four diagnostic levels in DriveAudit?',
          'How do QTES and RPDMS improve over standard visual metrics?',
        ],
        zh: [
          'DriveAudit 的四层诊断式评估框架包含哪些维度？',
          'QTES 和 RPDMS 指标解决了传统评测的什么问题？',
        ],
      },
    },
  },
  {
    id: 'sim-cdpt',
    shortName: 'SIM-CDPT',
    title: 'Transferring Causal Driving Patterns for Generalizable Traffic Simulation with Diffusion-Based Distillation',
    authors: ['Yuhang Chen', 'Jie Sun*', 'Jialin Fan', 'Jian Sun'],
    venueShort: "AAAI '26",
    venueFull: 'Proceedings of the AAAI Conference on Artificial Intelligence (AAAI 2026), Vol. 40, No. 1, pp. 110–118',
    venueBadge: 'CCF A',
    selected: true,
    isLead: true,
    year: 2026,
    categories: ['Simulation', 'Scenario Generation'],
    tags: ['Traffic Simulation', 'Causal Patterns', 'Diffusion Distillation', 'Waymax'],
    image: './assets/paper-cdpt.png',
    demoGif: './assets/demo-cdpt.gif',
    heroDemo: {
      layout: 'dual',
      items: [
        {
          id: 'cdpt-demo-1',
          src: './assets/demo-cdpt.gif',
          kind: 'gif',
          label: { en: 'Waymax Closed-Loop', zh: 'Waymax 闭环' },
        },
        {
          id: 'cdpt-demo-2',
          src: './assets/demo-cdpt-2.gif',
          kind: 'gif',
          label: { en: 'Dense Interaction', zh: '密集交互' },
        },
      ],
    },
    mediaGallery: [
      {
        id: 'cdpt-demo-1',
        src: './assets/demo-cdpt.gif',
        kind: 'gif',
        label: { en: 'Waymax Rollout', zh: 'Waymax 闭环推演' },
      },
      {
        id: 'cdpt-demo-2',
        src: './assets/demo-cdpt-2.gif',
        kind: 'gif',
        label: { en: 'Dense Interaction', zh: '密集交互场景' },
      },
      {
        id: 'cdpt-demo-3',
        src: './assets/demo-cdpt-3.gif',
        kind: 'gif',
        label: { en: 'Cross-Domain', zh: '跨数据集迁移' },
      },
      {
        id: 'cdpt-arch',
        src: './assets/paper-cdpt.png',
        kind: 'image',
        label: { en: 'Method Overview', zh: '方法架构图' },
      },
    ],
    summary: {
      en: 'A two-phase diffusion-based distillation framework that extracts and transfers causal driving patterns across domains (Waymo Open Motion, INTERACTION, and OnSite) for realistic, generalizable closed-loop multi-agent traffic simulation.',
      zh: '提出两阶段扩散蒸馏框架：在源域提炼因果驾驶模式并在目标域持续迁移适配，显著提升多智能体闭环交通仿真在 Waymo、INTERACTION 与 OnSite 跨数据集场景下的泛化真实感。',
    },
    highlights: {
      en: [
        'Phase I performs hybrid self-distillation with scene-conditioned causal pattern alignment and saliency attribution.',
        'Phase II conducts few-shot continual distillation across new road topologies and driving cultures.',
        'Evaluated in closed-loop on Waymo Open Motion (Waymax), INTERACTION, and OnSite benchmarks.',
      ],
      zh: [
        '阶段一通过场景条件因果重塑与显著性归因执行混合自蒸馏，捕捉交互决策本质；',
        '阶段二利用少量目标域样本进行持续蒸馏，实现跨区域、跨拓扑的快速迁移；',
        '在 Waymo Open Motion（Waymax）、INTERACTION 与 OnSite 闭环基准中验证了显著泛化提升。',
      ],
    },
    links: [
      { label: 'Paper', href: 'https://ojs.aaai.org/index.php/AAAI/article/view/36970', kind: 'paper' },
      { label: 'Code', href: 'https://github.com/Nova-chen151/SIM-CDPT', kind: 'code' },
      { label: 'Project Page', href: 'https://nova-chen151.github.io/simCDPT.github.io/', kind: 'project' },
      { label: 'News', href: 'https://tops.tongji.edu.cn/info/1225/2649.htm', kind: 'news' },
    ],
    bibtex: `@inproceedings{chen2026transferring,
  title     = {Transferring Causal Driving Patterns for Generalizable Traffic Simulation with Diffusion-Based Distillation},
  author    = {Chen, Yuhang and Sun, Jie and Fan, Jialin and Sun, Jian},
  booktitle = {Proceedings of the AAAI Conference on Artificial Intelligence},
  volume    = {40},
  number    = {1},
  pages     = {110--118},
  year      = {2026},
  url       = {https://doi.org/10.1609/aaai.v40i1.36970}
}`,
    aiNotes: {
      method: {
        en: 'CDPT decouples traffic simulation generalization into Phase I (hybrid self-distillation aligning scene-level features, saliency attribution, and interaction response distributions inside a frozen-teacher / tunable-student diffusion model) and Phase II (few-shot reward-guided continual distillation onto unseen target domains).',
        zh: 'CDPT 将交通仿真泛化拆分为两个阶段：第一阶段在扩散模型内通过场景级特征、显著性归因与交互响应分布对齐完成混合自蒸馏；第二阶段引入奖励引导的小样本持续蒸馏，快速适配未见过的目标域道路与驾驶风格。',
      },
      datasets: 'Waymo Open Motion Dataset (V1.2 / Waymax), INTERACTION, OnSite Benchmark',
      keyTakeaway: {
        en: 'Prevents diffusion traffic simulators from overfitting to dataset-specific road priors, achieving realistic closed-loop multi-agent behavior even under domain shifts.',
        zh: '避免扩散交通仿真器过拟合单一数据集先验，在跨数据集闭环推演中保持低碰撞与高交互真实感。',
      },
      suggestedQuestions: {
        en: [
          'How does SIM-CDPT transfer causal driving patterns across datasets?',
          'Which datasets and simulators does SIM-CDPT evaluate on?',
          'Give me the BibTeX citation for SIM-CDPT.',
        ],
        zh: [
          'SIM-CDPT 的两阶段扩散蒸馏具体是怎么做跨数据集迁移的？',
          'SIM-CDPT 用了哪些数据集和仿真平台（Waymax）？',
          '请给我 SIM-CDPT（AAAI 2026）的 BibTeX 引用。',
        ],
      },
    },
  },
  {
    id: 'vast-sim',
    shortName: 'VAST-Sim',
    title: 'From Realistic to Adversarial: Diverse Traffic Scenario Generation for End-to-End Autonomous Driving Testing',
    authors: ['Yuhang Chen', 'et al.', 'Jie Sun*'],
    venueShort: 'Under Review',
    venueFull: 'Preprint / Under Review · Diverse Realistic-to-Adversarial Scenario Generation',
    isPreprint: true,
    selected: true,
    isLead: true,
    year: 2026,
    categories: ['Simulation', 'Scenario Generation'],
    tags: ['Adversarial Sim', 'Mamba Flow', 'AlpaSim 3D', 'End-to-End AD'],
    image: './assets/paper-vastsim.png',
    demoGif: './assets/demo-vastsim-nurec.gif',
    heroDemo: {
      layout: 'single',
      darkSurface: true,
      items: [
        {
          id: 'vast-nurec',
          src: './assets/demo-vastsim-nurec.gif',
          kind: 'gif',
          label: { en: 'AlpaSim 3D Closed-Loop', zh: 'AlpaSim 3D 闭环' },
          darkSurface: true,
        },
      ],
    },
    mediaGallery: [
      {
        id: 'vast-nurec',
        src: './assets/demo-vastsim-nurec.gif',
        kind: 'gif',
        label: { en: 'AlpaSim NuRec 3D', zh: 'AlpaSim NuRec 3D' },
        darkSurface: true,
      },
      {
        id: 'vast-omni',
        src: './assets/demo-vastsim-omnidreams.gif',
        kind: 'gif',
        label: { en: 'OmniDreams 4-View', zh: 'OmniDreams 多视角' },
        darkSurface: true,
      },
      {
        id: 'vast-adv',
        src: './assets/demo-vastsim-adv.mp4',
        kind: 'video',
        label: { en: 'Adversarial BEV', zh: '对抗交通流 BEV' },
      },
      {
        id: 'vast-arch',
        src: './assets/paper-vastsim.png',
        kind: 'image',
        label: { en: 'Method Overview', zh: '方法架构图' },
      },
    ],
    summary: {
      en: 'Combines a kinematics-aware interactive Mamba flow prior with diverse-aware adversarial alignment (GRPO + asymmetric self-play) and an AlpaSim 3D closed-loop pipeline (NuRec & OmniDreams) to stress-test vision-based end-to-end driving policies.',
      zh: '结合运动学感知的交互 Mamba 流模型先验与多样性感知对抗对齐（非对称自博弈 + GRPO），并打通基于 AlpaSim（NuRec / OmniDreams 渲染）的 3D 闭环测试链路，用于全面压测视觉端到端自动驾驶策略。',
    },
    highlights: {
      en: [
        'Kinematics-aware interactive Mamba flow decoder generates diverse, physically plausible naturalistic traffic priors.',
        'Prior-constrained avoidability-guided adversarial alignment balances realism, diversity, and test criticality.',
        'Unified 3D closed-loop testing pipeline on AlpaSim supporting DriveWAM, Alpamayo, Qwen-Drive, and TransFuser.',
      ],
      zh: [
        '交互感知 Mamba 流解码器学习物理可行的自然交通流先验；',
        '先验约束 + 可避免性引导的对抗对齐，兼顾交通真实性、交互多样性与测试攻击有效性；',
        '集成 AlpaSim 3D 闭环评测管线，支持评估 World-Action、VLA 与多传感器融合端到端模型。',
      ],
    },
    links: [
      { label: 'Code', href: 'https://github.com/Nova-chen151/VAST-Sim', kind: 'code' },
      { label: 'Project Page', href: 'https://nova-chen151.github.io/VAST-Sim/', kind: 'project' },
    ],
    aiNotes: {
      method: {
        en: 'VAST-Sim first learns a naturalistic multi-agent traffic prior via a Spatiotemporal Scenario Encoder + Interaction-Aware Mamba Flow Decoder (Heun sampling), then performs Asymmetric Self-Play with Interaction Diversity-Aware GRPO guided by avoidability and feasibility rewards, finally rendering BEV scenarios into 3D closed-loop rollouts via AlpaSim.',
        zh: 'VAST-Sim 先通过时空场景编码器与交互感知 Mamba 流解码器学习自然交通先验，再通过非对称自博弈与多样性感知 GRPO 优化对抗背景车策略，最终接入 AlpaSim（NuRec / OmniDreams）开展 3D 视觉端到端闭环测试。',
      },
      datasets: 'Waymo Open Motion Dataset (WOMD / WOSAC), AlpaSim 3D Closed-Loop',
      keyTakeaway: {
        en: 'Bridges BEV multi-agent adversarial trajectory generation with photorealistic 3D vision-based end-to-end policy evaluation.',
        zh: '将 BEV 多智能体对抗场景生成与高保真 3D 视觉端到端自动驾驶闭环测试完整贯通。',
      },
      suggestedQuestions: {
        en: [
          'How does VAST-Sim balance adversarial difficulty with traffic realism?',
          'Which end-to-end driving policies can be tested in VAST-Sim + AlpaSim?',
        ],
        zh: [
          'VAST-Sim 如何在生成对抗高危场景的同时保证真实性与可避免性？',
          'VAST-Sim 结合 AlpaSim 可以评测哪些端到端自动驾驶策略？',
        ],
      },
    },
  },
  {
    id: 'trajbridge',
    shortName: 'TrajBridge',
    title: 'TrajBridge: Future-Constrained Conditional Flow Bridge for Multi-Agent Trajectory Reconstruction in Dense Traffic',
    authors: ['Yuhang Chen', 'et al.', 'Jie Sun*'],
    venueShort: 'Under Review',
    venueFull: 'Preprint / Under Review · Multi-Agent Trajectory Reconstruction',
    isPreprint: true,
    selected: true,
    isLead: true,
    year: 2026,
    categories: ['Reconstruction', 'Simulation'],
    tags: ['Trajectory Recon', 'Conditional Flow', 'Dense Traffic', 'Zero-Shot'],
    image: './assets/paper-trajbridge.png',
    demoGif: './assets/demo-trajbridge-interaction.gif',
    heroDemo: {
      layout: 'single',
      items: [
        {
          id: 'tb-inter',
          src: './assets/demo-trajbridge-interaction.gif',
          kind: 'gif',
          label: { en: 'Dense-Traffic Reconstruction', zh: '密集交通轨迹重构' },
        },
      ],
    },
    mediaGallery: [
      {
        id: 'tb-inter',
        src: './assets/demo-trajbridge-interaction.gif',
        kind: 'gif',
        label: { en: 'INTERACTION Dense', zh: 'INTERACTION 密集流' },
      },
      {
        id: 'tb-waymo',
        src: './assets/demo-trajbridge-waymo.gif',
        kind: 'gif',
        label: { en: 'Waymo Zero-Shot', zh: 'Waymo 零样本迁移' },
      },
      {
        id: 'tb-window',
        src: './assets/demo-trajbridge-window.gif',
        kind: 'gif',
        label: { en: 'Bridge Window', zh: '双端桥接任务' },
      },
      {
        id: 'tb-arch',
        src: './assets/paper-trajbridge.png',
        kind: 'image',
        label: { en: 'Method Overview', zh: '方法架构图' },
      },
    ],
    summary: {
      en: 'Reconstructs missing multi-agent trajectory segments in dense traffic using two-sided history + future-tail constraints, factorized agent-temporal-mode attention, and conditional flow refinement with strong zero-shot transfer to Waymo.',
      zh: '针对密集交通流中的轨迹缺失重构问题，利用历史片段与未来尾部双端约束、分解式多维交互注意力与条件流精修，在 INTERACTION 及 500 个 Waymo 零样本迁移场景上取得优异重构精度。',
    },
    highlights: {
      en: [
        'Jointly conditions on 10 observed history frames and 5 future-tail frames to bridge 20 missing frames.',
        'Factorized agent, temporal, and mode attention produces coherent multi-modal interaction priors.',
        'Validated on INTERACTION dense traffic and zero-shot transfer to 500 Waymo scenes.',
      ],
      zh: [
        '联合利用前 10 帧历史与后 5 帧未来尾部观测，双端约束重建中间 20 帧缺失轨迹；',
        '分解式智能体-时间-模态注意力生成交互一致的多模态轨迹先验并经条件流渐进精修；',
        '在 INTERACTION 密集交通与 500 个 Waymo 零样本场景上均表现出色。',
      ],
    },
    links: [
      { label: 'Code', href: 'https://github.com/Nova-chen151/TrajBridge', kind: 'code' },
    ],
    aiNotes: {
      method: {
        en: 'Encodes HD map, observed history, and measured future tail; builds factorized multi-dimensional interaction embeddings (Agent, Temporal, Mode); and refines multimodal trajectory priors through a future-tail-conditioned flow vector field.',
        zh: '联合编码地图拓扑、历史观测与未来尾段，通过智能体/时间/模态三维分解注意力建模交互，并由条件流矢量场对多模态轨迹先验进行渐进式精修。',
      },
      datasets: 'INTERACTION Dataset & 500 Zero-Shot Waymo Open Motion Scenes',
      keyTakeaway: {
        en: 'Turns sparse or occluded real-world traffic logs into physically consistent, interaction-complete multi-agent trajectories for downstream training and simulation.',
        zh: '将存在遮挡或缺失的真实交通观测数据高质量补全为交互连贯的完整多车轨迹，反哺仿真与训练。',
      },
      suggestedQuestions: {
        en: [
          'How does TrajBridge leverage future-tail observations?',
          'How well does TrajBridge transfer zero-shot to Waymo?',
        ],
        zh: [
          'TrajBridge 是如何利用历史与未来尾段双端信息重建缺失轨迹的？',
          'TrajBridge 在 Waymo 上的零样本迁移效果如何？',
        ],
      },
    },
  },
  {
    id: 'unidbo',
    shortName: 'UniDBO',
    title: 'UniDBO: A Unified Dual-Branch One-Step Denoising Framework for Autonomous Driving Scenario Generation',
    authors: ['Da Zhao', 'Yuhang Chen', 'Jialin Fan', 'Jian Sun', 'Jie Sun*'],
    venueShort: "NeurIPS '26",
    venueFull: 'The Fortieth Annual Conference on Neural Information Processing Systems (NeurIPS 2026)',
    venueBadge: 'CCF A',
    isLead: false,
    year: 2026,
    categories: ['Scenario Generation', 'Simulation'],
    tags: ['Scenario Gen', 'One-Step Denoising', 'Dual-Branch', 'Closed-Loop'],
    image: './assets/paper-unidbo.svg',
    heroDemo: {
      layout: 'single',
      items: [
        {
          id: 'unidbo-arch',
          src: './assets/paper-unidbo.svg',
          kind: 'image',
          label: { en: 'Method Overview', zh: '方法架构图' },
        },
      ],
    },
    mediaGallery: [
      {
        id: 'unidbo-arch',
        src: './assets/paper-unidbo.svg',
        kind: 'image',
        label: { en: 'Method Overview', zh: '方法架构图' },
      },
    ],
    summary: {
      en: 'A unified dual-branch one-step denoising framework combining a continuous-scale branch (CS) for accurate open-loop trajectory fitting and a discrete high-noise branch (DHN) for robust closed-loop multi-agent traffic simulation with high inference throughput.',
      zh: '提出统一双分支单步去噪场景生成框架：共享场景编码器联合优化连续尺度分支（CS，用于精准开环轨迹拟合）与离散高噪声分支（DHN，用于鲁棒闭环多智能体仿真），兼顾开闭环平衡、跨数据集零样本泛化与高推理效率。',
    },
    highlights: {
      en: [
        'Jointly optimizes a Continuous-Scale (CS) branch for open-loop accuracy and a Discrete High-Noise (DHN) branch for closed-loop stability.',
        'Mode-aware activation preserves one-step denoising efficiency during online multi-agent replanning.',
        'Evaluated across WOMD in-domain rollouts, zero-shot INTERACTION transfer, and system-level OnSite AV testing.',
      ],
      zh: [
        '联合训练连续尺度分支（CS）与渐进高噪声离散分支（DHN），协同兼顾开环拟合精度与闭环仿真鲁棒性；',
        '推理阶段采用模式感知单步去噪激活，彻底消除多步迭代扩散的高延迟瓶颈；',
        '在 WOMD 同域评测、INTERACTION 零样本跨数据集迁移与 OnSite 系统级闭环测试中均表现优异。',
      ],
    },
    links: [
      { label: 'Paper', href: 'https://openreview.net/forum?id=lcbL2baE12', kind: 'paper' },
      { label: 'Project Page', href: 'https://canalone.github.io/UniDBO-page/', kind: 'project' },
      { label: 'News', href: 'https://tops.tongji.edu.cn/info/1002/2727.htm', kind: 'news' },
    ],
    bibtex: `@inproceedings{zhao2026unidbo,
  title     = {Uni{DBO}: A Unified Dual-Branch One-Step Denoising Framework for Autonomous Driving Scenario Generation},
  author    = {Da Zhao and Yuhang Chen and Jialin Fan and Jian Sun and Jie Sun},
  booktitle = {The Fortieth Annual Conference on Neural Information Processing Systems},
  year      = {2026},
  url       = {https://openreview.net/forum?id=lcbL2baE12}
}`,
    aiNotes: {
      method: {
        en: 'UniDBO pairs a shared scene encoder with two jointly trained complementary branches—a Continuous-Scale branch for open-loop trajectory fitting and a Discrete High-Noise branch trained with a progressive high-noise curriculum for closed-loop multi-agent control—activating either branch in a single denoising step at inference.',
        zh: 'UniDBO 在共享场景编码器上并联连续尺度（CS）与离散高噪声（DHN）双分支，通过联合训练协调开环精度与闭环抗偏移能力，推理时仅需单步去噪即可输出多智能体控制。',
      },
      datasets: 'Waymo Open Motion Dataset (WOMD), INTERACTION (Zero-Shot), OnSite Benchmark',
      keyTakeaway: {
        en: 'Resolves the three-way trade-off between open-loop fidelity, closed-loop robustness, and inference throughput in generative traffic simulation.',
        zh: '有效化解了交通场景生成中开环拟合精度、闭环推演稳定性与推理吞吐率的三难权衡。',
      },
      suggestedQuestions: {
        en: [
          'How do the CS and DHN branches work together in UniDBO?',
          'Give me the BibTeX citation for UniDBO (NeurIPS 2026).',
        ],
        zh: [
          'UniDBO 的 CS 与 DHN 双分支是如何协同实现单步去噪仿真的？',
          '请给我 UniDBO (NeurIPS 2026) 的 BibTeX 引用。',
        ],
      },
    },
  },
  {
    id: 'higtop-sim-ae-2026',
    shortName: 'HIGTOP-Sim',
    title: '基于数据驱动模型的自动驾驶仿真测试系统研究与应用',
    authors: ['孙杰', '陈宇航', '范镓麟', '杨宇豪', '孙剑*'],
    venueShort: "汽车工程 '26",
    venueFull: '汽车工程 (Automotive Engineering), 2026, 48(12): 3013–3022',
    venueBadge: 'Journal',
    isLead: false,
    year: 2026,
    categories: ['Simulation', 'Scenario Generation'],
    tags: ['HIGTOP-Sim', 'Token Prediction', 'SIL / HIL Testing', 'Data-Driven Sim'],
    image: './assets/paper-higtop-ae.png',
    heroDemo: {
      layout: 'single',
      items: [
        {
          id: 'higtop-arch',
          src: './assets/paper-higtop-ae.png',
          kind: 'image',
          label: { en: 'System Overview', zh: '仿真测试系统整体架构' },
        },
      ],
    },
    mediaGallery: [
      {
        id: 'higtop-arch',
        src: './assets/paper-higtop-ae.png',
        kind: 'image',
        label: { en: 'System Overview', zh: '仿真测试系统整体架构' },
      },
    ],
    summary: {
      en: 'Presents a modular data-driven autonomous driving simulation testing system integrating map parsing, environment control, background traffic simulation (HIGTOP-Sim token-based graph attention engine), ego vehicle update, and comprehensive evaluation, validated across Waymo, zero-shot multi-dataset transfer, and SIL/HIL domain-controller testing.',
      zh: '构建模块化、数据驱动的自动驾驶仿真测试系统（涵盖地图解析、环境控制、背景交通流仿真、主车更新与综合评价五大模块），核心提出基于离散基元预测与多图注意力机制的 HIGTOP-Sim 仿真引擎，在 Waymo 精度、跨地图零样本迁移及软件在环/硬件在环（Orin 域控）测试中显著优于规则驱动方法。',
    },
    highlights: {
      en: [
        'Proposes HIGTOP-Sim, a hierarchical graph-based next-token predictor capturing map–agent–temporal triadic interactions.',
        'Reduces ADE by 58.4% and FDE by 25.8% vs. TrafficBots on Waymo, with all 8 kinematic JS divergences below 0.3 in zero-shot transfer (highD, INTERACTION, SinD, CitySim).',
        'Validated in both SIL and Jetson AGX Orin HIL testing: +17.5% comprehensive score and BV collision rate reduced from 27.28% to 14.21%.',
      ],
      zh: [
        '提出图增强离散基元预测引擎 HIGTOP-Sim，统一建模地图拓扑、智能体时序与多智能体三维交互；',
        '在 Waymo 上较 TrafficBots 降低 ADE 58.4%、FDE 25.8%，在 highD / INTERACTION / SinD / CitySim 零样本迁移中 8 项运动学 JS 散度均低于 0.3；',
        '完成软件在环与 Jetson AGX Orin 域控硬件在环验证，综合评分较规则方法提升 17.5%、背景车碰撞率由 27.28% 降至 14.21%。',
      ],
    },
    links: [
      {
        label: 'Paper',
        href: 'https://www.qichegongcheng.com/CN/10.19562/j.chinasae.qcgc.2026.12.014',
        kind: 'paper',
      },
    ],
    bibtex: `@article{sun2026datadriven,
  title   = {Data-Driven Traffic Simulation for Autonomous Driving Testing: Methodology and Applications (基于数据驱动模型的自动驾驶仿真测试系统研究与应用)},
  author  = {Sun, Jie and Chen, Yuhang and Fan, Jialin and Yang, Yuhao and Sun, Jian},
  journal = {Automotive Engineering (汽车工程)},
  volume  = {48},
  number  = {12},
  pages   = {3013--3022},
  year    = {2026},
  doi     = {10.19562/j.chinasae.qcgc.2026.12.014},
  url     = {https://www.qichegongcheng.com/CN/10.19562/j.chinasae.qcgc.2026.12.014}
}`,
    aiNotes: {
      method: {
        en: 'Combines an OpenDRIVE 1.6 modular testing platform with the HIGTOP-Sim engine, which discretizes map polylines and multi-class trajectories into tokens and updates embeddings through temporal, map–agent, and agent–agent edge-enhanced graph attention layers.',
        zh: '基于 OpenDRIVE 1.6 构建五模块解耦仿真平台，并设计 HIGTOP-Sim 离散基元图注意力引擎，融合时序图、地图-智能体图与智能体-智能体图实现高保真闭环仿真与 SIL/HIL 评测。',
      },
      datasets: 'Waymo Open Motion Dataset, highD, INTERACTION, SinD, CitySim, OnSite SIL/HIL',
      keyTakeaway: {
        en: 'Establishes a complete end-to-end technical pipeline from data-driven simulation engine design to modular SIL/HIL domain-controller verification.',
        zh: '打通了从数据驱动仿真引擎建模、模块化平台搭建到域控制器硬件在环实测的完整闭环。',
      },
      suggestedQuestions: {
        en: [
          'How does HIGTOP-Sim improve over TrafficBots and rule-based simulators?',
          'How was the system validated in SIL and HIL testing?',
        ],
        zh: [
          'HIGTOP-Sim 在《汽车工程》这篇论文中是如何提升跨地图泛化与 SIL/HIL 测试效果的？',
          '请给我这篇《汽车工程》论文的 BibTeX 引用。',
        ],
      },
    },
  },
  {
    id: 'onsite-cjht-2026',
    shortName: 'OnSite-CJHT',
    title: '人工智能赋能自动驾驶测试：OnSite场景智能生成比赛的技术实践与启示',
    authors: ['范镓麟', '倪颖', '杨宇豪', '陈宇航', '孙剑', '孙杰*'],
    venueShort: "中国公路学报 '26",
    venueFull: '中国公路学报 (China Journal of Highway and Transport), 2026, 39(11): 133–149',
    venueBadge: 'Journal',
    isLead: false,
    year: 2026,
    categories: ['Benchmark', 'Scenario Generation'],
    tags: ['OnSite Challenge', 'Scenario Gen', 'AI vs. AI', 'Benchmark'],
    image: './assets/paper-onsite-cjht.png',
    heroDemo: {
      layout: 'single',
      items: [
        {
          id: 'cjht-arch',
          src: './assets/paper-onsite-cjht.png',
          kind: 'image',
          label: { en: 'OnSite Challenge Overview', zh: '场景智能生成比赛概览' },
        },
      ],
    },
    mediaGallery: [
      {
        id: 'cjht-arch',
        src: './assets/paper-onsite-cjht.png',
        kind: 'image',
        label: { en: 'Overview', zh: '比赛概览图' },
      },
    ],
    summary: {
      en: 'Systematically presents the task design, standardized evaluation framework (realism, foreseeability, challenge), and “AI vs. AI” closed-loop validation results of the OnSite Autonomous Driving Scenario Generation Challenge, outlining future directions toward road-equivalent simulation, real-time adversarial interaction, and 3D world generation.',
      zh: '围绕 OnSite 自动驾驶场景智能生成赛道，系统阐述任务设计、统一测试工具与真实性/可预见性/挑战性评测体系，将 AI 生成场景直接应用于乘用车规控赛道实现“AI vs. AI”闭环验证，并展望“等效路测—实时对抗—三维世界生成”的发展路径。',
    },
    highlights: {
      en: [
        'Establishes a standardized scenario-generation benchmark combining unified testing tools, a high-coverage scenario library, and consistent metrics.',
        'Applies AI-generated scenarios directly to the OnSite Passenger Vehicle Track (“AI vs. AI”), accelerating policy weakness discovery over naturalistic logs.',
        'Outlines foundational directions across road-equivalent simulation, real-time adversarial interaction, and 3D world generation.',
      ],
      zh: [
        '构建包含统一测试工具、高覆盖度场景库与多维一致评价指标的标准化场景生成评测框架；',
        '将 AI 生成场景直接赋能 OnSite 乘用车自动驾驶赛道实现“AI vs. AI”，显著提升测试有效性与问题暴露效率；',
        '凝练面向“仿真等效路测—实时对抗交互—三维世界生成”的基础研究与应用演进方向。',
      ],
    },
    links: [
      {
        label: 'Paper',
        href: 'https://zgglxb.chd.edu.cn/EN/10.19721/j.cnki.1001-7372.2026.11.008',
        kind: 'paper',
      },
      {
        label: 'Code',
        href: 'https://github.com/Nova-chen151/Onsite_Ego_Testing',
        kind: 'code',
      },
      {
        label: 'Leaderboard',
        href: 'https://www.onsite.com.cn/#/dist/rankingList3',
        kind: 'leaderboard',
      },
    ],
    bibtex: `@article{fan2026onsite,
  title   = {AI-driven Scenario Generation for Autonomous Driving Test: Technical Practices and Revelations from the OnSite Scenario Generation Challenge},
  author  = {Fan, Jialin and Ni, Ying and Yang, Yuhao and Chen, Yuhang and Sun, Jian and Sun, Jie},
  journal = {China Journal of Highway and Transport (中国公路学报)},
  volume  = {39},
  number  = {11},
  pages   = {133--149},
  year    = {2026},
  doi     = {10.19721/j.cnki.1001-7372.2026.11.008}
}`,
    aiNotes: {
      method: {
        en: 'Introduces the OnSite Scenario Generation Challenge framework with unified simulation evaluators, realistic/foreseeable/challenging scoring metrics, and direct “AI vs. AI” closed-loop testing against autonomous driving policies.',
        zh: '基于 OnSite 自动驾驶场景智能生成赛道，构建统一评测工具链与真实性/可预见性/挑战性指标，并通过“AI vs. AI”闭环实测验证生成场景对规控算法缺陷暴露的显著加速作用。',
      },
      datasets: 'OnSite Autonomous Driving Scenario Generation & Passenger Vehicle Challenge Tracks',
      keyTakeaway: {
        en: 'Demonstrates at competition scale that AI-generated scenarios markedly outperform naturalistic driving logs in testing effectiveness and fault discovery.',
        zh: '在大型公开赛事中实证了 AI 生成场景相比自然驾驶数据能显著提升自动驾驶测试有效性与缺陷发现效率。',
      },
      suggestedQuestions: {
        en: [
          'What is the “AI vs. AI” testing paradigm in the China Journal of Highway and Transport paper?',
          'Give me the BibTeX citation for the OnSite China Journal of Highway and Transport paper.',
        ],
        zh: [
          '这篇《中国公路学报》论文中的“AI vs. AI”闭环测试范式具体指什么？',
          '请给我这篇《中国公路学报》论文的 BibTeX 引用。',
        ],
      },
    },
  },
  {
    id: 'somix',
    shortName: 'SoMix',
    title: 'SoMix: Sociality-aware mixed-flow modelling and simulation for autonomous vehicle social interaction testing',
    authors: ['Jie Sun*', 'Yuhang Chen', 'Shihan Wang', 'Ruyi Fu', 'Ying Ni*', 'Jian Sun'],
    venueShort: 'Under Review',
    venueFull: 'Preprint / Under Review · Sociality-Aware Mixed-Flow Simulation for AV Testing',
    isPreprint: true,
    isLead: false,
    year: 2026,
    categories: ['Simulation', 'Scenario Generation'],
    tags: ['Mixed Traffic', 'Social Interaction', 'Group Modelling', 'MAIL'],
    image: './assets/paper-somix.png',
    heroDemo: {
      layout: 'single',
      items: [
        {
          id: 'somix-arch',
          src: './assets/paper-somix.png',
          kind: 'image',
          label: { en: 'SoMix Framework', zh: 'SoMix 方法架构图' },
        },
      ],
    },
    mediaGallery: [
      {
        id: 'somix-arch',
        src: './assets/paper-somix.png',
        kind: 'image',
        label: { en: 'Method Overview', zh: '方法架构图' },
      },
    ],
    summary: {
      en: 'A sociality-aware heterogeneous mixed-traffic simulation model integrating dynamic group partitioning and group conformity modelling for vulnerable road users (cyclists and pedestrians) with a hierarchical tendency-to-action multi-agent imitation learning policy for interpretable, sociality-controllable AV social interaction testing.',
      zh: '提出社会性感知的异构机非人混合交通流仿真模型 SoMix：融合弱势交通参与者（非机动车与行人）动态群体划分与群体从众建模，以及“社会倾向—行为方向—动作执行”三层分层策略网络，实现可解释、社会性可控的自动驾驶社会交互闭环测试。',
    },
    highlights: {
      en: [
        'Unifies heterogeneous vehicles, non-motorised vehicles, and pedestrians with dynamic group partitioning and conformity modelling.',
        'Hierarchical tendency-to-action MAIL policy achieves lowest ADE and 87% (XXJH) / 82% (SinD) overall decision accuracy (ODA).',
        'Closed-loop testing with a Lattice planner under natural sociality evolution and directed intervention exposes conservative yielding and delayed adaptation unobservable in replay testing.',
      ],
      zh: [
        '在统一多智能体模仿学习框架下同时刻画机动车、非机动车与行人，引入动态群体划分与群体从众交互机制；',
        '在 XXJH 与 SinD 真实无保护左转混合交通数据集上取得最低 ADE，并分别达到 87% 与 82% 的整体决策准确率（ODA）；',
        '接入 Lattice 规划器开展自然社会性演化与定向社会性干预闭环测试，有效暴露回放测试无法发现的保守让行与策略响应迟滞问题。',
      ],
    },
    links: [],
    bibtex: `@article{sun2026somix,
  title   = {SoMix: Sociality-aware mixed-flow modelling and simulation for autonomous vehicle social interaction testing},
  author  = {Sun, Jie and Chen, Yuhang and Wang, Shihan and Fu, Ruyi and Ni, Ying and Sun, Jian},
  journal = {Under Review},
  year    = {2026}
}`,
    aiNotes: {
      method: {
        en: 'Extends Social-MAIL to full heterogeneous mixed traffic by coupling dynamic VRU group partitioning and conformity modelling with a three-level hierarchical policy (cooperative/competitive social tendency → behavioural direction → constrained action execution).',
        zh: '在 Social-MAIL 基础上扩展至完整机非人混合交通流，耦合动态群体划分、从众行为建模与三层分层倾向-动作策略网络，支持对合作/竞争社会倾向的定向干预与闭环评测。',
      },
      datasets: 'XXJH & SinD naturalistic unprotected left-turn mixed-traffic datasets; Lattice planner closed-loop testing',
      keyTakeaway: {
        en: 'Enables responsive, interpretable, and sociality-controllable mixed-traffic simulation to systematically audit how AV planners adapt to evolving cooperative or competitive road users.',
        zh: '构建了可响应、可解释且社会性可控的混合交通仿真环境，系统评测自动驾驶规划器应对合作/竞争博弈演化的适应能力。',
      },
      suggestedQuestions: {
        en: [
          'How does SoMix model group dynamics for cyclists and pedestrians?',
          'What planner behaviours does SoMix uncover under directed sociality intervention?',
        ],
        zh: [
          'SoMix 是如何刻画非机动车与行人的群体动态及社会倾向的？',
          'SoMix 在定向社会性干预闭环测试中揭示了自动驾驶规划器的哪些问题？',
        ],
      },
    },
  },
  {
    id: 'aether',
    shortName: 'AETHER',
    title: 'AETHER: An Autonomous-driving Evaluation Testbed with High-fidelity Environment Reconstruction',
    authors: ['Siying Li', 'Yujia Zhao', 'Yuanbiao Cao', 'An Xie', 'Yuhang Chen', 'Jie Sun', 'Jian Sun', 'Ying Ni*', 'Haotian Shi*'],
    venueShort: "arXiv '26",
    venueFull: 'arXiv preprint arXiv:2611.37062',
    isPreprint: true,
    isLead: false,
    year: 2026,
    categories: ['Benchmark', 'Reconstruction', 'Simulation'],
    tags: ['3D Gaussian', 'Camera-LiDAR', 'Closed-Loop Testbed', 'E2E Driving'],
    image: './assets/paper-aether.png',
    heroDemo: {
      layout: 'single',
      items: [
        {
          id: 'aether-overview',
          src: './assets/paper-aether.png',
          kind: 'image',
          label: { en: 'AETHER Pipeline', zh: 'AETHER 闭环评测框架' },
        },
      ],
    },
    mediaGallery: [
      {
        id: 'aether-overview',
        src: './assets/paper-aether.png',
        kind: 'image',
        label: { en: 'Method Overview', zh: '方法架构图' },
      },
    ],
    summary: {
      en: 'An interactive 3D Gaussian closed-loop evaluation testbed that jointly renders camera and LiDAR observations from shared geometry, restores novel off-log viewpoints with explicit fidelity flags, and animates reactive vehicles, pedestrians, and riders across nuScenes and PandaSet.',
      zh: '构建基于 3D 高斯重建的相机-激光雷达联合闭环评测平台：从共享高斯几何同步渲染多视角图像与 LiDAR 点云，结合离轨视角修复与感知保真度标记，并驱动响应式车辆、行人与骑行者，在 nuScenes 与 PandaSet 上评测主流端到端规划器。',
    },
    highlights: {
      en: [
        'Jointly renders consistent camera views and LiDAR sweeps from shared 3D Gaussian geometry with learned off-log restoration.',
        'Explicitly flags per-step perception fidelity as the tested planner deviates from the recorded trajectory.',
        'Couples route-anchored vehicle kinematics with an online crossing-intent, full-body pose, and ground-contact VRU model.',
      ],
      zh: [
        '基于共享 3D 高斯场景同步渲染相机与激光雷达观测，并利用学习型修复器保障离轨新视角保真度；',
        '每步显式给出感知保真度置信标记，区分真实策略失误与大偏移视角伪影；',
        '集成路径锚定车辆姿态动力学与在线行人/骑行者过街意图-全身姿态交互模型，揭示日志回放对碰撞统计的失真偏差。',
      ],
    },
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2611.37062', kind: 'paper' },
      { label: 'Code', href: 'https://github.com/siyingli99/Aether', kind: 'code' },
    ],
    bibtex: `@article{li2026aether,
  title   = {{AETHER}: An Autonomous-driving Evaluation Testbed with High-fidelity Environment Reconstruction},
  author  = {Li, Siying and Zhao, Yujia and Cao, Yuanbiao and Xie, An and Chen, Yuhang and Sun, Jie and Sun, Jian and Ni, Ying and Shi, Haotian},
  journal = {arXiv preprint arXiv:2611.37062},
  year    = {2026}
}`,
    aiNotes: {
      method: {
        en: 'AETHER reconstructs real driving logs into interactive 3D Gaussian worlds, jointly renders camera and LiDAR from shared geometry, applies a learned novel-view restorer with fidelity flags, and couples reactive traffic simulators (LimSim/SUMO/IDM) with online SMPL pedestrian and cyclist agents.',
        zh: 'AETHER 将真实驾驶日志重建为可交互 3D 高斯环境，共享几何渲染相机与 LiDAR 观测并配备离轨视角修复与保真度标记，同时耦合反应式背景车流与在线行人/骑行者全身交互模型。',
      },
      datasets: 'nuScenes & PandaSet (closed-loop evaluation of UniAD, VAD, LTF, VLA planners)',
      keyTakeaway: {
        en: 'Shows that open-loop or log-replay evaluation inflates passive collisions while under-counting ego-caused collisions; reactive multimodal Gaussian testbeds are essential for faithful end-to-end evaluation.',
        zh: '实验表明传统日志回放会虚增被动碰撞却漏计自车引发的主动碰撞，高保真多模态交互式高斯闭环平台是端到端评测的关键。',
      },
      suggestedQuestions: {
        en: [
          'How does AETHER maintain camera and LiDAR fidelity when the ego departs from the log?',
          'Give me the BibTeX citation for AETHER.',
        ],
        zh: [
          'AETHER 在自车偏离原始录制轨迹时如何保证相机与 LiDAR 的渲染保真度？',
          '请给我 AETHER 的 BibTeX 引用。',
        ],
      },
    },
  },
  {
    id: 'evroot',
    shortName: 'EvRoot',
    title: 'Events as Roots: Error-Controlled Continuous-Time Event Simulation in Gaussian Driving Scenes',
    authors: ['Siying Li', 'Yuhang Chen', 'An Xie', 'Yujia Zhao', 'Yuanbiao Cao', 'Ying Ni*', 'Jie Sun', 'Jian Sun', 'Haotian Shi*'],
    venueShort: "arXiv '26",
    venueFull: 'arXiv preprint arXiv:2611.37103',
    isPreprint: true,
    isLead: false,
    year: 2026,
    categories: ['Simulation', 'Reconstruction'],
    tags: ['Event Simulation', '3D Gaussian', 'Continuous-Time', 'Root Finding'],
    image: './assets/paper-evroot.png',
    heroDemo: {
      layout: 'single',
      items: [
        {
          id: 'evroot-arch',
          src: './assets/paper-evroot.png',
          kind: 'image',
          label: { en: 'Method Overview', zh: '方法架构图' },
        },
      ],
    },
    mediaGallery: [
      {
        id: 'evroot-arch',
        src: './assets/paper-evroot.png',
        kind: 'image',
        label: { en: 'Method Overview', zh: '方法架构图' },
      },
    ],
    summary: {
      en: 'Formulates continuous-time event camera simulation in 3D Gaussian driving scenes as error-controlled root finding for the brightness-threshold equation, combining an analytic tangent renderer, embedded Hermite controller, visibility-aware bracketing, and sparse tile scheduling.',
      zh: '将 3D 高斯驾驶场景中的连续时间事件相机仿真建模为带显式误差控制的亮度阈值方程求根问题，融合解析切线渲染器、嵌入式 Hermite 自适应步长控制、遮挡可见性区间界定与稀疏瓦片调度，在 1/100 渲染开销下达到 64 kHz 级时间精度并提速 5×。',
    },
    highlights: {
      en: [
        'Single-pass analytic tangent renderer computes both log brightness and its exact temporal derivative in 3D Gaussian scenes.',
        'Embedded Hermite controller + visibility-aware bracketing guarantees timing error control even at sharp occlusion boundaries.',
        'Matches 64 kHz frame-driven timing accuracy (99.88% F1 at 5 µs) with ~1/100 rendered area and 5× faster runtime.',
      ],
      zh: [
        '单次解析切线渲染同时输出对数亮度及其精确时间导数，摆脱密集视频帧采样依赖；',
        '嵌入式 Hermite 控制器与遮挡感知求根界定确保遮挡边缘的事件时间误差严格可控；',
        '在合成驾驶基准上达到 99.88% F1@5 µs（媲美 64 kHz 帧驱动仿真），渲染面积缩减至约 1/100 且提速 5×。',
      ],
    },
    links: [
      { label: 'Paper', href: 'https://arxiv.org/abs/2611.37103', kind: 'paper' },
      { label: 'Code', href: 'https://github.com/siyingli99/EvRoot', kind: 'code' },
    ],
    bibtex: `@article{li2026evroot,
  title   = {Events as Roots: Error-Controlled Continuous-Time Event Simulation in Gaussian Driving Scenes},
  author  = {Li, Siying and Chen, Yuhang and Xie, An and Zhao, Yujia and Cao, Yuanbiao and Ni, Ying and Sun, Jie and Sun, Jian and Shi, Haotian},
  journal = {arXiv preprint arXiv:2611.37103},
  year    = {2026}
}`,
    aiNotes: {
      method: {
        en: 'EvRoot solves L(x,t) - L_ref = ±C directly in continuous time over 3D Gaussian scenes using a single-pass analytic tangent renderer, an adaptive embedded Hermite controller under explicit time tolerance, visibility-aware occlusion bracketing, and 8×8 sparse tile scheduling.',
        zh: 'EvRoot 直接在连续时间内求解亮度阈值方程 L(x,t) − L_ref = ±C，通过单遍解析切线渲染、显式时间容差下的嵌入式 Hermite 自适应细分、遮挡边界求根界定与 8×8 稀疏瓦片调度实现高精度极速事件仿真。',
      },
      datasets: 'PandaSet, nuScenes, and M3ED real event-camera benchmarks',
      keyTakeaway: {
        en: 'Decouples event timing accuracy from dense frame rendering, enabling photorealistic continuous-time event streams whose trained optical-flow networks rival models trained on real event cameras.',
        zh: '将事件时间精度与密集帧渲染解耦，基于 EvRoot 仿真事件训练的光流模型性能已可媲美真实事件相机数据训练结果。',
      },
      suggestedQuestions: {
        en: [
          'How does EvRoot achieve 64 kHz timing accuracy at 1/100th the rendering cost?',
          'Give me the BibTeX citation for EvRoot.',
        ],
        zh: [
          'EvRoot 如何仅用约 1/100 的渲染开销就达到 64 kHz 帧驱动仿真的时间精度？',
          '请给我 EvRoot 的 BibTeX 引用。',
        ],
      },
    },
  },
  {
    id: 'capo',
    shortName: 'CAPO',
    title: 'Interactive Adversarial Scenario Generation for Autonomous Driving: A Continual Learning Framework with Safety Constraints',
    authors: ['Jialin Fan', 'Ying Ni*', 'Yuhang Chen', 'Siying Li', 'Jie Sun', 'Jian Sun'],
    venueShort: "IEEE ITSC '25",
    venueFull: '2025 IEEE 28th International Conference on Intelligent Transportation Systems (ITSC), pp. 4656–4662',
    isLead: false,
    year: 2025,
    categories: ['Scenario Generation', 'Simulation'],
    tags: ['Adversarial Gen', 'Continual Learning', 'Safety Constraints', 'MARL'],
    image: './assets/paper-capo.png',
    heroDemo: {
      layout: 'single',
      items: [
        {
          id: 'capo-arch',
          src: './assets/paper-capo.png',
          kind: 'image',
          label: { en: 'CAPO Framework', zh: 'CAPO 方法框架图' },
        },
      ],
    },
    mediaGallery: [
      {
        id: 'capo-arch',
        src: './assets/paper-capo.png',
        kind: 'image',
        label: { en: 'Method Overview', zh: '方法架构图' },
      },
    ],
    summary: {
      en: 'Introduces Constrained-Adversarial Policy Optimization (CAPO), a two-phase continual-learning framework with Hamilton–Jacobi safety constraints that generates challenging yet solvable interactive adversarial driving scenarios without collapsing into unavoidable crashes.',
      zh: '提出约束对抗策略优化（CAPO）两阶段持续学习框架：第一阶段结合多智能体 PPO 与近似 Hamilton–Jacobi 可达性的安全约束函数学习自然安全交互，第二阶段冻结任务价值并依据专家车安全边界约束对抗压力，生成高挑战且可解的安全关键测试场景。',
    },
    highlights: {
      en: [
        'Phase I augments independent multi-agent PPO with a learned safety-constraint function approximating Hamilton–Jacobi reachability.',
        'Phase II freezes the task value function and regulates adversarial background agents against an AV expert’s safety margin.',
        'Produces physically plausible, near-conflict testing scenarios while avoiding unrealistic or unavoidable collisions.',
      ],
      zh: [
        '阶段一在独立多智能体 PPO 中嵌入近似 Hamilton–Jacobi 可达性的安全约束函数，学习真实交互与任务完成；',
        '阶段二引入自动驾驶专家策略并冻结任务价值函数，在最小安全边界内优化背景车对抗行为；',
        '在开环与闭环测试中稳定生成高价值近冲突场景，避免不可避免碰撞与失真轨迹。',
      ],
    },
    links: [
      { label: 'Paper', href: 'https://doi.org/10.1109/ITSC60802.2025.11423840', kind: 'paper' },
      { label: 'Project Page', href: 'https://fantastic8124.github.io/publication/CAPO', kind: 'project' },
    ],
    bibtex: `@inproceedings{fan2025interactive,
  title     = {Interactive Adversarial Scenario Generation for Autonomous Driving: A Continual Learning Framework with Safety Constraints},
  author    = {Fan, Jialin and Ni, Ying and Chen, Yuhang and Li, Siying and Sun, Jie and Sun, Jian},
  booktitle = {2025 IEEE 28th International Conference on Intelligent Transportation Systems (ITSC)},
  pages     = {4656--4662},
  year      = {2025},
  doi       = {10.1109/ITSC60802.2025.11423840}
}`,
    aiNotes: {
      method: {
        en: 'CAPO splits interactive adversarial scenario generation into Phase I (independent MAPPO with a learned Hamilton–Jacobi reachability safety-constraint function) and Phase II (continual optimization with frozen task values constrained by an AV expert’s estimated safety margin).',
        zh: 'CAPO 采用两阶段持续学习机制：先基于安全约束多智能体强化学习获得自然安全交互策略，再在冻结任务价值的前提下受专家车安全裕度约束优化对抗策略。',
      },
      datasets: 'Open-loop & Closed-loop Interactive Adversarial Driving Benchmarks',
      keyTakeaway: {
        en: 'Enforces adversarial rationality so generated safety-critical scenarios remain solvable and meaningful for autonomous-driving validation.',
        zh: '通过安全边界约束保证“对抗合理性”，让生成的高危交互场景既具挑战又存在可行避险解。',
      },
      suggestedQuestions: {
        en: [
          'How does CAPO prevent unavoidable collisions in adversarial scenario generation?',
          'Give me the BibTeX citation for CAPO (IEEE ITSC 2025).',
        ],
        zh: [
          'CAPO（IEEE ITSC 2025）如何避免对抗场景退化为不可避免的碰撞？',
          '请给我 CAPO 的 BibTeX 引用。',
        ],
      },
    },
  },
];

export const patents: PatentItem[] = [
  {
    id: 'patent-unidbo',
    patentNo: 'ZL202611201126.4',
    title: {
      zh: '一种基于统一双分支单步去噪的自动驾驶测试场景生成方法及系统',
      en: 'Method and System for Autonomous Driving Test Scenario Generation Based on Unified Dual-Branch One-Step Denoising',
    },
    status: {
      zh: '中国发明专利 · 已授权',
      en: 'Chinese Invention Patent · Granted',
    },
    year: 2026,
    relatedWork: 'UniDBO',
  },
  {
    id: 'patent-datadriven',
    patentNo: 'ZL202610739884.5',
    title: {
      zh: '一种数据驱动的自动驾驶仿真场景生成方法与测试系统',
      en: 'Data-Driven Autonomous Driving Simulation Scenario Generation Method and Testing System',
    },
    status: {
      zh: '中国发明专利 · 已授权',
      en: 'Chinese Invention Patent · Granted',
    },
    year: 2026,
  },
  {
    id: 'patent-cdpt',
    patentNo: 'ZL202610243859.8',
    title: {
      zh: '一种基于知识蒸馏的自动驾驶测试场景仿真泛化生成方法与系统',
      en: 'Knowledge-Distillation-Based Generalizable Autonomous Driving Test Scenario Simulation Method and System',
    },
    status: {
      zh: '中国发明专利 · 已授权',
      en: 'Chinese Invention Patent · Granted',
    },
    year: 2026,
    relatedWork: 'SIM-CDPT',
  },
];
