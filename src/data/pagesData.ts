import { ResearchTheme, ServiceItem } from '../types/academic';

/**
 * Thematic research tracks & community service metadata grounded 100%
 * in Yuhang Chen (NOVAICHEN)'s real papers, OnSite benchmarks, and open-source tools.
 */
export const researchThemes: ResearchTheme[] = [
  {
    id: 'theme-simulation',
    index: '01',
    title: {
      en: 'Generalizable & Adversarial Multi-Agent Traffic Simulation',
      zh: '可泛化与对抗式多智能体交通行为仿真',
    },
    subtitle: {
      en: 'From causal pattern transfer across datasets to diverse adversarial closed-loop stress testing',
      zh: '从跨数据集因果驾驶模式迁移到多样性感知的 3D 闭环对抗交通仿真',
    },
    description: {
      en: 'Modern traffic simulators often overfit a single dataset prior or produce unrealistic collisions under adversarial optimization. Through SIM-CDPT (AAAI 2026) and VAST-Sim, we study diffusion-based causal distillation, kinematics-aware Mamba flow priors, and avoidability-guided asymmetric self-play (GRPO) to generate physically faithful yet challenging closed-loop traffic agents across Waymax, INTERACTION, OnSite, and AlpaSim 3D.',
      zh: '现有交通仿真器容易过拟合单一数据集先验，或在对抗优化中产生不可避免的非物理碰撞。通过 SIM-CDPT（AAAI 2026）与 VAST-Sim，我们结合扩散因果蒸馏、运动学感知 Mamba 流先验与可避免性引导的非对称自博弈（GRPO），在 Waymax、INTERACTION、OnSite 与 AlpaSim 3D 闭环中生成兼具真实感与测试挑战性的多智能体背景交通流。',
    },
    keywords: ['Diffusion Distillation', 'Causal Driving Patterns', 'Mamba Flow', 'GRPO Self-Play', 'AlpaSim 3D'],
    relatedPaperIds: ['sim-cdpt', 'vast-sim'],
    relatedLinks: [
      { label: 'SIM-CDPT Project', href: 'https://nova-chen151.github.io/simCDPT.github.io/', kind: 'project' },
      { label: 'VAST-Sim Project', href: 'https://nova-chen151.github.io/VAST-Sim/', kind: 'project' },
    ],
  },
  {
    id: 'theme-auditing',
    index: '02',
    title: {
      en: 'Closed-Loop Policy Auditing & 3D Scenario Benchmarks',
      zh: '生成式驾驶场景的闭环策略审计与 3D 评测基准',
    },
    subtitle: {
      en: 'Evaluating generated driving scenarios by real policy-testing validity rather than visual metrics alone',
      zh: '超越 FVD 等纯视觉指标，检验生成式场景能否真正有效暴露自动驾驶策略缺陷',
    },
    description: {
      en: 'Visual fidelity alone cannot guarantee that a generated 3D scenario is a valid autonomous driving test—rendering artifacts can falsely degrade end-to-end planners. With DriveAudit (ICLR 2027) and the OnSite 3DSG / UT2SG benchmarks, we build four-level diagnostic evaluation protocols (Observation Quality → Scenario Fidelity → RPDMS Policy Response → QTES Testing Effectiveness) across 550 multi-source scenarios (nuScenes, nuPlan, Argoverse 2, PandaSet).',
      zh: '仅靠视觉逼真度无法保证生成场景是有效的策略测试——渲染畸变可能造成端到端规划器的虚假失效。依托 DriveAudit（ICLR 2027）与 OnSite 3DSG / UT2SG 评测基准，我们构建覆盖 550 个多源场景（nuScenes、nuPlan、Argoverse 2、PandaSet）的四层诊断评测体系（观测质量 → 场景保真度 → RPDMS 责任感知策略响应 → QTES 质量感知测试有效性）。',
    },
    keywords: ['Policy Testing', 'QTES / RPDMS', '3D Generation', 'End-to-End AD', 'Public Leaderboards'],
    relatedPaperIds: ['driveaudit'],
    relatedLinks: [
      { label: 'DriveAudit Project', href: 'https://nova-chen151.github.io/DriveAudit/', kind: 'project' },
      { label: 'Onsite3DSG Leaderboard', href: 'https://nova-chen151.github.io/Onsite3DSG-Benchmark.github.io/#leaderboard', kind: 'leaderboard' },
    ],
  },
  {
    id: 'theme-reconstruction',
    index: '03',
    title: {
      en: 'Dense-Traffic Trajectory Reconstruction & Virtual-Physical Testing',
      zh: '密集交通轨迹重构与虚实融合实车测试工程',
    },
    subtitle: {
      en: 'Turning occluded real-world logs into interaction-complete trajectories and real-vehicle testbeds',
      zh: '将存在遮挡的真实交通日志高质量重构为完整交互场景，并落地虚实融合实车测试',
    },
    description: {
      en: 'Real-world perception logs suffer from occlusion and fragmentation, while pure simulation needs grounding on physical vehicles. TrajBridge bridges missing dense-traffic segments using dual-end history + future-tail conditional flow refinement with zero-shot Waymo transfer; on the engineering side, VP-AutoTest-BV-Controller and OnSite 2025–2027 testbeds connect background-vehicle control algorithms directly to real autonomous testing vehicles and domain controllers.',
      zh: '真实感知数据普遍存在遮挡与轨迹缺失，而纯仿真也亟需实车验证闭环。TrajBridge 利用历史段与未来尾段双端约束和条件流精修补全密集交通缺失轨迹并实现 Waymo 零样本迁移；在工程落地侧，VP-AutoTest-BV-Controller 与历届 OnSite 实车赛系统将背景车控制与真实测试车辆、官方域控打通。',
    },
    keywords: ['Conditional Flow Bridge', 'Zero-Shot Transfer', 'Virtual-Physical Fusion', 'Domain Controller'],
    relatedPaperIds: ['trajbridge'],
    relatedLinks: [
      { label: 'TrajBridge Code', href: 'https://github.com/Nova-chen151/TrajBridge', kind: 'code' },
      { label: 'VP-AutoTest Code', href: 'https://github.com/Nova-chen151/VP-AutoTest-BV-Controller', kind: 'code' },
    ],
  },
];

export const serviceItems: ServiceItem[] = [
  {
    id: 'srv-onsite-2027',
    period: '2026 – 2027',
    role: {
      en: 'Benchmark & Leaderboard Maintainer — 5th OnSite 3D Scenario Generation Track',
      zh: '第五届 OnSite 三维场景生成赛道基准与榜单核心维护者',
    },
    organization: {
      en: 'OnSite Autonomous Driving Challenge · Tongji University TOPS Research Group',
      zh: 'OnSite 自动驾驶挑战赛 · 同济大学 TOPS 课题组',
    },
    description: {
      en: 'Designed and launched the Onsite3DSG-Benchmark evaluation page and public ranking leaderboard for closed-loop 3D generative scenario testing.',
      zh: '负责搭建并上线 Onsite3DSG-Benchmark 公开评测页面与实时榜单系统，服务三维生成式自动驾驶场景闭环评测。',
    },
    links: [
      { label: 'Benchmark', href: 'https://nova-chen151.github.io/Onsite3DSG-Benchmark.github.io/', kind: 'project' },
      { label: 'Leaderboard', href: 'https://nova-chen151.github.io/Onsite3DSG-Benchmark.github.io/#leaderboard', kind: 'leaderboard' },
    ],
  },
  {
    id: 'srv-onsite-2026',
    period: '2025 – 2026',
    role: {
      en: 'Track Baseline & Evaluation Toolchain Developer — 4th OnSite UT2SG Track',
      zh: '第四届 OnSite 训测一体场景生成赛道官方基线与评测工具开发者',
    },
    organization: {
      en: 'OnSite Autonomous Driving Challenge · Tongji University TOPS Research Group',
      zh: 'OnSite 自动驾驶挑战赛 · 同济大学 TOPS 课题组',
    },
    description: {
      en: 'Developed and open-sourced the official data-driven scenario generation baseline (Onsite_Data-driven_Baseline) and UT2SG testing evaluator for participating research teams.',
      zh: '开源维护第四届赛道官方数据驱动场景生成基线（Onsite_Data-driven_Baseline）及 UT2SG 自动化评测工具链，支撑国内外参赛队伍开发评测。',
    },
    links: [
      { label: 'Baseline Code', href: 'https://github.com/Nova-chen151/Onsite_Data-driven_Baseline', kind: 'code' },
      { label: 'UT2SG Testing', href: 'https://github.com/Nova-chen151/Onsite_UT2SG_Testing', kind: 'code' },
    ],
  },
  {
    id: 'srv-onsite-2025',
    period: '2025',
    role: {
      en: 'Real-Vehicle Controller & Technical Documentation Author — 3rd OnSite Challenge',
      zh: '第三届 OnSite 场景生成赛道与虚实融合实车赛技术开发及文档作者',
    },
    organization: {
      en: 'OnSite Autonomous Driving Challenge · Tongji University TOPS Research Group',
      zh: 'OnSite 自动驾驶挑战赛 · 同济大学 TOPS 课题组',
    },
    description: {
      en: 'Built the rule-driven scenario baseline, Ego testing suite, virtual-physical background vehicle controller (VP-AutoTest-BV-Controller), and official Tongji vehicle / domain-controller debugging manuals.',
      zh: '完成规则驱动基线、Ego 评测工具及实车虚实融合背景车控制器二次开发，并撰写同济实车调试与官方域控线上练习官方技术手册。',
    },
    links: [
      { label: 'Vehicle Manual', href: 'https://www.onsite.com.cn/#/dist/costomPage?menuId=288', kind: 'docs' },
      { label: 'Controller Manual', href: 'https://www.onsite.com.cn/#/dist/costomPage?menuId=289', kind: 'docs' },
    ],
  },
  {
    id: 'srv-opensource-community',
    period: '2025 – Present',
    role: {
      en: 'Open-Source Research Tooling & Academic Template Maintainer',
      zh: '开源科研工具链与同济学术排版模板维护者',
    },
    organization: {
      en: 'GitHub Community · Nova-chen151',
      zh: 'GitHub 开源社区 · Nova-chen151',
    },
    description: {
      en: 'Maintaining PaperASTRA (87+ GitHub stars, turning research PDFs into source-traced narrated videos) and lightweight Tongji University LaTeX templates for academic reports and journal cover letters.',
      zh: '持续维护 PaperASTRA（87+ Stars，论文证据溯源科学解读视频生成引擎）与同济大学课程报告及期刊投稿 Cover Letter LaTeX 模板，服务学术社区。',
    },
    links: [
      { label: 'PaperASTRA', href: 'https://github.com/Nova-chen151/PaperASTRA', kind: 'code' },
      { label: 'LaTeX Templates', href: 'https://github.com/Nova-chen151/Tongji-report-latex', kind: 'code' },
    ],
  },
];
