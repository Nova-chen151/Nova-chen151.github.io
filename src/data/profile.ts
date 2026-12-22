import { EducationItem, HonorItem, NewsItem } from '../types/academic';

export const profile = {
  brandName: 'NOVAICHEN',
  name: {
    en: 'Yuhang Chen',
    zh: '陈宇航',
  },
  aka: 'NOVAICHEN',
  authorHighlight: 'Yuhang Chen',
  title: {
    en: 'Ph.D. Student · Tongji University',
    zh: '博士研究生 · 同济大学',
  },
  avatar: './assets/avatar.png',
  email: '2512164@tongji.edu.cn',
  githubUrl: 'https://github.com/Nova-chen151',
  scholarUrl: 'https://scholar.google.com/citations?user=npQoBZUAAAAJ&hl=zh-CN',
  topsLabUrl: 'https://tops.tongji.edu.cn/',
  topsProfileUrl: 'https://tops.tongji.edu.cn/info/1204/2565.htm',
  tongjiEnUrl: 'https://en.tongji.edu.cn/',
  tongjiZhUrl: 'https://www.tongji.edu.cn/',
  advisorUrl: 'https://tops.tongji.edu.cn/info/1031/1921.htm',
  sidebarMeta: [
    {
      icon: 'lab' as const,
      en: 'TOPS Research Group, Tongji University',
      zh: '同济大学 TOPS 课题组',
    },
    {
      icon: 'focus' as const,
      en: 'Scenario Generation & Sim Agents',
      zh: '自动驾驶场景生成与行为仿真',
    },
    {
      icon: 'location' as const,
      en: 'Shanghai, China',
      zh: '中国 · 上海',
    },
  ],
  quote: {
    text: {
      en: 'Chase your horizon — turning real driving data and generative simulation into safer autonomous policies.',
      zh: 'Chase your horizon —— 让真实驾驶数据与生成式仿真共同服务于更安全的自动驾驶策略。',
    },
    author: {
      en: 'NOVAICHEN · Autonomous Driving & Generative Simulation',
      zh: 'NOVAICHEN · 自动驾驶与生成式仿真',
    },
  },
  news: [
    {
      id: 'news-0',
      date: 'Dec. 2026',
      year: 2026,
      category: 'paper',
      content: {
        en: 'One paper (**DriveAudit**) accepted by **ICLR 2027**, congrats to all co-authors!',
        zh: '论文 **DriveAudit** 被顶会 **ICLR 2027** 接收，感谢所有合作者！',
      },
      link: 'https://nova-chen151.github.io/DriveAudit/',
      linkLabel: 'DriveAudit',
    },
    {
      id: 'news-startok',
      date: 'Dec. 2026',
      year: 2026,
      category: 'opensource',
      content: {
        en: 'Open-sourced **StarTok** — turning GitHub Stars into a self-updating, LLM-curated knowledge map with code-release tracking.',
        zh: '开源 **StarTok** —— 将 GitHub Stars 自动整理为持续更新的 LLM 个人知识地图，并追踪待开源论文代码进度。',
      },
      link: 'https://github.com/Nova-chen151/StarTok',
      linkLabel: 'GitHub',
    },
    {
      id: 'news-1',
      date: 'Nov. 2026',
      year: 2026,
      category: 'paper',
      content: {
        en: 'Released **VAST-Sim** (realistic-to-adversarial traffic simulation with AlpaSim 3D closed-loop evaluation) and **DriveAudit** benchmark.',
        zh: '开源发布 **VAST-Sim**（结合 AlpaSim 的 3D 闭环对抗交通仿真）与 **DriveAudit** 评测基准。',
      },
      link: 'https://nova-chen151.github.io/VAST-Sim/',
      linkLabel: 'VAST-Sim',
    },
    {
      id: 'news-2',
      date: 'Sep. 2026',
      year: 2026,
      category: 'competition',
      content: {
        en: 'Launched the 5th **OnSite 2027** 3D Scenario Generation Track leaderboard (**Onsite3DSG-Benchmark**).',
        zh: '上线第五届 **OnSite 2027** 三维场景生成赛道榜单（**Onsite3DSG-Benchmark**）。',
      },
      link: 'https://nova-chen151.github.io/Onsite3DSG-Benchmark.github.io/',
      linkLabel: 'Leaderboard',
    },
    {
      id: 'news-3',
      date: 'Jun. 2026',
      year: 2026,
      category: 'opensource',
      content: {
        en: 'Open-sourced **PaperASTRA** (87+ GitHub stars) — turning research papers into narrated scientific videos with source-linked claims.',
        zh: '开源 **PaperASTRA**（87+ GitHub Stars），将学术论文转化为可溯源的科学叙事视频。',
      },
      link: 'https://github.com/Nova-chen151/PaperASTRA',
      linkLabel: 'GitHub',
    },
    {
      id: 'news-4',
      date: 'Feb. 2026',
      year: 2026,
      category: 'paper',
      content: {
        en: 'One paper (**SIM-CDPT**) accepted and published at **AAAI 2026**, congrats to all co-authors!',
        zh: '论文 **SIM-CDPT** 被顶会 **AAAI 2026** 接收并发表，代码与项目主页已全部开源！',
      },
      link: 'https://ojs.aaai.org/index.php/AAAI/article/view/36970',
      linkLabel: 'AAAI 2026',
    },
    {
      id: 'news-5',
      date: 'Jan. 2026',
      year: 2026,
      category: 'competition',
      content: {
        en: 'Released the data-driven baseline and evaluation tools for the 4th **OnSite 2026** Unified Train-Test Scenario Generation Track (**UT2SG**).',
        zh: '发布第四届 **OnSite 2026** 训测一体场景生成赛道官方数据驱动基线与 **UT2SG** 评测工具。',
      },
      link: 'https://github.com/Nova-chen151/Onsite_Data-driven_Baseline',
      linkLabel: 'OnSite 2026',
    },
    {
      id: 'news-6',
      date: 'Sep. 2025',
      year: 2025,
      category: 'milestone',
      content: {
        en: 'Joined **TOPS Research Group**, College of Transportation, Tongji University as a Ph.D. student in Transportation Engineering.',
        zh: '加入同济大学交通学院 **TOPS 课题组**，开始交通运输工程博士阶段研究。',
      },
      link: 'https://tops.tongji.edu.cn/',
      linkLabel: 'TOPS Research Group',
    },
    {
      id: 'news-7',
      date: 'Jun. 2025',
      year: 2025,
      category: 'milestone',
      content: {
        en: "Graduated with B.Eng. in Traffic Engineering from **Chang'an University** (2025 Outstanding Undergraduate Graduate).",
        zh: '本科毕业于 **长安大学** 交通工程专业，获 2025 届本科优秀毕业生与国家奖学金。',
      },
    },
    {
      id: 'news-8',
      date: 'May 2025',
      year: 2025,
      category: 'competition',
      content: {
        en: 'Released rule-driven baseline, Ego testing suite, and **VP-AutoTest-BV-Controller** for the 3rd **OnSite 2025** Challenge.',
        zh: '发布第三届 **OnSite 2025** 场景生成赛道规则基线、评测工具及实车赛虚实融合背景车控制器。',
      },
      link: 'https://github.com/Nova-chen151/Onsite_rule_driven_model',
      linkLabel: 'OnSite 2025',
    },
  ] as NewsItem[],
  education: [
    {
      period: 'Sep. 2025 – Present',
      degree: {
        en: 'Ph.D. in Transportation Engineering',
        zh: '交通运输工程 · 博士研究生',
      },
      institution: {
        en: 'College of Transportation, Tongji University (TOPS Research Group)',
        zh: '同济大学交通学院 · TOPS 交通运行与仿真课题组',
      },
      detail: {
        en: 'Researching autonomous driving scenario generation, multi-agent simulation, and closed-loop policy evaluation.',
        zh: '研究方向：自动驾驶仿真场景生成、多智能体行为仿真与闭环策略测试评价。',
      },
    },
    {
      period: 'Sep. 2021 – Jun. 2025',
      degree: {
        en: 'B.Eng. in Traffic Engineering',
        zh: '交通工程 · 工学学士',
      },
      institution: {
        en: "School of Transportation Engineering, Chang'an University",
        zh: '长安大学运输工程学院',
      },
      detail: {
        en: '2025 Outstanding Undergraduate Graduate & National Scholarship recipient.',
        zh: '长安大学 2025 届本科优秀毕业生、国家奖学金获得者。',
      },
    },
  ] as EducationItem[],
  honors: [
    {
      year: '2025',
      title: {
        en: "Outstanding Undergraduate Graduate, School of Transportation Engineering, Chang'an University",
        zh: '长安大学运输工程学院 2025 届本科优秀毕业生',
      },
    },
    {
      year: '2024',
      title: {
        en: 'MCM / ICM Mathematical Contest in Modeling — Finalist (First Author)',
        zh: '2024 年美国大学生数学建模竞赛 Finalist（第一作者）',
      },
    },
    {
      year: '2024',
      title: {
        en: '19th National College Students Transportation Science & Technology Competition — Shaanxi Provincial 2nd Prize (First Author)',
        zh: '第十九届全国大学生交通运输科技大赛陕西赛区省级二等奖（第一作者）',
      },
    },
    {
      year: '2022',
      title: {
        en: 'National Scholarship of China',
        zh: '国家奖学金',
      },
    },
  ] as HonorItem[],
};
