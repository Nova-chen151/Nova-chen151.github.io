import { EngineeringItem, ProjectItem } from '../types/academic';

export const projects: ProjectItem[] = [
  {
    id: 'paperastra',
    name: 'PaperASTRA',
    category: { en: 'Open-Source Tool', zh: '开源科研工具' },
    stars: '87',
    tagline: {
      en: 'Drop a paper. Wake the research. Trace every major claim.',
      zh: '上传论文，唤醒研究——将学术论文转化为可溯源的科学叙事视频。',
    },
    description: {
      en: 'An open-source evidence-to-cinema engine that turns PDF, arXiv, or paper URLs into 45-second 1080p narrated scientific videos where every major claim traces back to its exact source page and sentence.',
      zh: '开源的“证据到影像”科研引擎：支持 PDF / arXiv / 论文链接输入，自动生成 1080p 旁白科学解读视频，并将每一条核心论断精准溯源到原论文页码与原句。',
    },
    tags: ['Evidence-to-Video', '1080p Narration', 'Claim Tracing', 'Open Source'],
    video: './assets/demo-paperastra.mp4',
    links: [
      { label: 'GitHub', href: 'https://github.com/Nova-chen151/PaperASTRA', kind: 'code' },
      { label: 'Watch Demo', href: 'https://github.com/Nova-chen151/PaperASTRA#watch-paperastra', kind: 'project' },
    ],
  },
  {
    id: 'startok',
    name: 'StarTok',
    category: { en: 'Open-Source Tool', zh: '开源科研工具' },
    tagline: {
      en: 'Turn your GitHub Stars into a self-updating, LLM-curated knowledge map — in one README.',
      zh: '将凌乱的 GitHub Stars 转化为自动更新、LLM 整理的个人知识地图。',
    },
    description: {
      en: 'A zero-dependency GitHub Actions workflow powered by any OpenAI-compatible LLM that automatically organizes your starred repositories into a multi-level knowledge map with domain takeaways, tracks pending paper code releases, and renders crisp zero-wrap Markdown tables every 3 days.',
      zh: '零依赖、基于 GitHub Actions 与任意 OpenAI 兼容大模型的开源工具：每 3 天增量同步 GitHub Stars，自动构建多级主题知识图谱与领域洞察，追踪待开源论文代码仓库状态，并在单份 README 中输出清爽不折行的表格。',
    },
    tags: ['GitHub Stars', 'LLM Curated', 'GitHub Actions', 'Zero-Dep'],
    image: './assets/project-startok.png',
    links: [
      { label: 'GitHub', href: 'https://github.com/Nova-chen151/StarTok', kind: 'code' },
      { label: 'Showcase', href: 'https://github.com/Nova-chen151/StarTok/blob/main/examples/researchtok_showcase.md', kind: 'project' },
    ],
  },
  {
    id: 'tongji-latex',
    name: 'Tongji Academic LaTeX Templates',
    category: { en: 'Academic Templates', zh: '学术排版模板' },
    stars: '8',
    tagline: {
      en: 'Clean reusable LaTeX templates for Tongji University reports and journal cover letters.',
      zh: '同济大学学术课程报告与期刊投稿 Cover Letter 通用 LaTeX 模板。',
    },
    description: {
      en: 'Two lightweight, well-structured LaTeX templates maintained for students and researchers at Tongji University—covering course/research reports and academic submission cover letters.',
      zh: '面向同济大学研究生与科研人员维护的两套清爽规范 LaTeX 模板，分别覆盖课程/科研报告与国际期刊投稿 Cover Letter。',
    },
    tags: ['Tongji University', 'Course Report', 'Cover Letter', 'LaTeX'],
    image: './assets/project-tongji-latex.png',
    frameless: true,
    links: [
      { label: 'Report Template', href: 'https://github.com/Nova-chen151/Tongji-report-latex', kind: 'code' },
      { label: 'Cover Letter', href: 'https://github.com/Nova-chen151/Tongji-cover_letter-latex', kind: 'code' },
    ],
  },
];

export const engineeringItems: EngineeringItem[] = [
  {
    id: 'onsite-2027',
    year: 'OnSite 2027',
    tag: '5th Edition',
    title: {
      en: 'OnSite 3D Scenario Generation Track (Onsite3DSG-Benchmark)',
      zh: '第五届 OnSite 三维场景生成赛道（Onsite3DSG-Benchmark）',
    },
    description: {
      en: 'Benchmark platform and public leaderboard evaluating 3D generative autonomous driving scenarios as closed-loop policy tests.',
      zh: '面向三维生成式自动驾驶场景的公开评测基准与实时榜单平台。',
    },
    links: [
      { label: 'Leaderboard', href: 'https://nova-chen151.github.io/Onsite3DSG-Benchmark.github.io/#leaderboard', kind: 'leaderboard' },
      { label: 'Benchmark Page', href: 'https://nova-chen151.github.io/Onsite3DSG-Benchmark.github.io/', kind: 'project' },
    ],
  },
  {
    id: 'onsite-2026',
    year: 'OnSite 2026',
    tag: '4th Edition',
    title: {
      en: 'OnSite Unified Train-Test Scenario Generation Track (UT2SG)',
      zh: '第四届 OnSite 训测一体场景生成赛道（UT2SG）',
    },
    description: {
      en: 'Developed the official data-driven scenario generation baseline, UT2SG evaluation toolchain, and competition leaderboard.',
      zh: '构建官方数据驱动场景生成基线模型、UT2SG 评测工具链及竞赛排行榜。',
    },
    links: [
      { label: 'Data-driven Baseline', href: 'https://github.com/Nova-chen151/Onsite_Data-driven_Baseline', kind: 'code' },
      { label: 'UT2SG Testing', href: 'https://github.com/Nova-chen151/Onsite_UT2SG_Testing', kind: 'code' },
      { label: 'Leaderboard', href: 'https://www.onsite.com.cn/#/dist/rankingList4', kind: 'leaderboard' },
      { label: 'News', href: 'https://www.onsite.com.cn/#/dist/newsDetail?id=netNews&menuId=52&ids=391', kind: 'news' },
    ],
  },
  {
    id: 'onsite-2025-gen',
    year: 'OnSite 2025',
    tag: '3rd Edition',
    title: {
      en: 'OnSite Scenario Intelligent Generation Track',
      zh: '第三届 OnSite 场景智能生成赛道',
    },
    description: {
      en: 'Official rule-driven baseline model, scenario testing evaluator, and companion methodology paper published in China Journal of Highway and Transport.',
      zh: '开源官方规则驱动基线与场景评测工具，并形成配套方法论文发表于《中国公路学报》。',
    },
    links: [
      { label: 'Rule-driven Baseline', href: 'https://github.com/Nova-chen151/Onsite_rule_driven_model', kind: 'code' },
      { label: 'Ego Testing', href: 'https://github.com/Nova-chen151/Onsite_Ego_Testing', kind: 'code' },
      { label: 'CNKI Paper', href: 'https://zgglxb.chd.edu.cn/EN/10.19721/j.cnki.1001-7372.2026.11.008', kind: 'paper' },
      { label: 'Leaderboard', href: 'https://www.onsite.com.cn/#/dist/rankingList3', kind: 'leaderboard' },
    ],
  },
  {
    id: 'onsite-2025-vp',
    year: 'OnSite 2025',
    tag: 'Real-Vehicle Test',
    title: {
      en: 'OnSite Virtual-Physical Fusion Autonomous Vehicle Road Test',
      zh: '第三届 OnSite 自动驾驶挑战赛联网联测实车赛',
    },
    description: {
      en: 'Secondary development of the virtual-physical fusion background vehicle controller and official vehicle/domain-controller debugging manuals.',
      zh: '负责虚实融合背景车控制器二次开发，并编写同济实车调试与官方域控线上练习操作说明文档。',
    },
    links: [
      { label: 'VP-AutoTest Code', href: 'https://github.com/Nova-chen151/VP-AutoTest-BV-Controller', kind: 'code' },
      { label: 'Vehicle Docs', href: 'https://www.onsite.com.cn/#/dist/costomPage?menuId=288', kind: 'docs' },
      { label: 'Controller Docs', href: 'https://www.onsite.com.cn/#/dist/costomPage?menuId=289', kind: 'docs' },
      { label: 'News', href: 'https://www.onsite.com.cn/#/dist/newsDetail?id=netNews&menuId=52&ids=356', kind: 'news' },
    ],
  },
];
