import { Language, LLMConfig, Publication } from '../types/academic';
import { profile } from '../data/profile';
import { publications, patents } from '../data/publications';
import { projects, engineeringItems } from '../data/projects';

export interface AssistantReply {
  content: string;
  citedPaperIds: string[];
  followUps: string[];
}

function detectLang(query: string, fallback: Language): Language {
  return /[\u4e00-\u9fa5]/.test(query) ? 'zh' : fallback;
}

function matchPublication(q: string, focusedPaperId?: string): { pub: Publication; score: number } | null {
  const tokenMap: Record<string, string[]> = {
    'sim-cdpt': ['cdpt', 'sim-cdpt', 'causal', 'aaai', 'distillation', 'waymax', '因果', '蒸馏', '跨数据集'],
    driveaudit: ['driveaudit', 'audit', 'iclr', 'qtes', 'rpdms', 'visual realism', 'benchmark', '评测', '诊断', '视觉逼真'],
    'vast-sim': ['vast', 'vast-sim', 'adversarial', 'mamba', 'grpo', 'alpasim', 'nurec', 'omnidreams', '对抗', '端到端'],
    trajbridge: ['trajbridge', 'bridge', 'reconstruction', 'future-tail', 'interaction', '重构', '轨迹补全', '缺失'],
    unidbo: ['unidbo', 'neurips', 'one-step', 'dual-branch', 'denoising', 'dhn', '单步', '双分支', '去噪'],
    capo: ['capo', 'itsc', 'continual learning', 'safety constraints', 'hamilton', 'jacobi', 'marl', '安全约束', '持续学习'],
    aether: ['aether', 'testbed', 'environment reconstruction', 'gaussian', 'lidar', 'pedestrian', '高斯', '重建', '激光雷达'],
    evroot: ['evroot', 'events as roots', 'event camera', 'event simulation', 'hermite', 'tangent', '事件相机', '事件仿真', '求根'],
    'onsite-cjht-2026': ['中国公路学报', '公路学报', '技术实践与启示', 'ai vs ai', 'ai vs. ai', 'cjht', 'highway and transport'],
    'higtop-sim-ae-2026': ['higtop', 'higtop-sim', '汽车工程', 'automotive engineering', 'token', '基元预测', '硬件在环', 'hil', 'sil', 'orin'],
    somix: ['somix', 'sociality', 'mixed-flow', 'mixed-traffic', 'group conformity', 'social interaction', '混合交通', '社会性', '机非人', '非机动车'],
  };

  let best: { pub: Publication; score: number } | null = null;
  for (const pub of publications) {
    let score = 0;
    if (q.includes(pub.shortName.toLowerCase()) || q.includes(pub.id)) score += 10;
    if (focusedPaperId && pub.id === focusedPaperId) score += 4;
    for (const kw of tokenMap[pub.id] || []) {
      if (q.includes(kw)) score += 3;
    }
    if (!best || score > best.score) best = { pub, score };
  }
  return best;
}

function answerOffline(query: string, uiLang: Language, focusedPaperId?: string): AssistantReply {
  const lang = detectLang(query, uiLang);
  const q = query.toLowerCase();

  // Check Patents
  if (q.includes('patent') || q.includes('专利') || q.includes('zl2026')) {
    const list = patents
      .map((pat) => `- **${pat.title.zh}**（\`${pat.patentNo}\`，${pat.status[lang]}）`)
      .join('\n');
    return {
      content:
        lang === 'zh'
          ? `目前共有 **${patents.length} 项已授权中国发明专利**，均聚焦自动驾驶仿真测试场景生成核心方法：\n\n${list}`
          : `I hold **${patents.length} granted Chinese invention patents** on autonomous driving test scenario generation:\n\n${patents
              .map((pat) => `- **${pat.title.en}** (*${pat.title.zh}*, \`${pat.patentNo}\`)`)
              .join('\n')}`,
      citedPaperIds: ['sim-cdpt', 'unidbo'],
      followUps:
        lang === 'zh'
          ? ['介绍一下 UniDBO (NeurIPS 2026)', '介绍一下 SIM-CDPT (AAAI 2026)']
          : ['Tell me about UniDBO (NeurIPS 2026)', 'Tell me about SIM-CDPT (AAAI 2026)'],
    };
  }

  // Check PaperASTRA / StarTok / Projects
  if (
    q.includes('paperastra') ||
    q.includes('startok') ||
    q.includes('stars') ||
    q.includes('knowledge map') ||
    q.includes('星标') ||
    q.includes('video') ||
    q.includes('cinema') ||
    q.includes('latex') ||
    q.includes('视频') ||
    q.includes('模板')
  ) {
    const text =
      lang === 'zh'
        ? `除了自动驾驶论文外，我还开源维护了以下科研工具与模板：\n\n- **PaperASTRA**（GitHub 87+ Stars）：支持输入 PDF / arXiv / 论文链接，自动生成 1080p 旁白科学解读视频，且每条核心论断都能回溯到原论文页码与原句。\n- **StarTok**：零依赖的 GitHub Actions + LLM 工具，每 3 天自动将 GitHub Stars 整理为多级知识地图与领域洞察，并自动追踪待开源论文的代码发布进度。\n- **同济大学 LaTeX 模板**：涵盖课程/科研报告与国际期刊投稿 Cover Letter。`
        : `Beyond autonomous driving papers, I maintain several open-source research tools and templates:\n\n- **PaperASTRA** (87+ GitHub stars): Turns PDF/arXiv papers into 1080p narrated scientific videos with every major claim traced back to its exact source page and sentence.\n- **StarTok**: A zero-dependency GitHub Actions + LLM workflow that turns GitHub Stars into a self-updating multi-level knowledge map with domain takeaways and automated paper code-release tracking.\n- **Tongji Academic LaTeX Templates**: Clean reusable templates for course/research reports and journal submission cover letters.`;
    return {
      content: text,
      citedPaperIds: [],
      followUps:
        lang === 'zh'
          ? ['介绍一下 AAAI 2026 的 SIM-CDPT', '介绍一下 OnSite 自动驾驶赛道工作']
          : ['Tell me about SIM-CDPT (AAAI 2026)', 'What have you built for the OnSite challenges?'],
    };
  }

  // Check OnSite Engineering Challenges
  if (q.includes('onsite') || q.includes('ut2sg') || q.includes('3dsg') || q.includes('实车') || q.includes('赛道') || q.includes('竞赛')) {
    const text =
      lang === 'zh'
        ? `我深度参与并开源了 **OnSite 自动驾驶挑战赛**多届核心赛道工具链：\n\n- **OnSite 2027（第五届）**：三维场景生成赛道评测榜单（\`Onsite3DSG-Benchmark\`）。\n- **OnSite 2026（第四届）**：训测一体场景生成赛道官方数据驱动基线与 \`UT2SG\` 评测工具。\n- **OnSite 2025（第三届）**：场景智能生成赛道规则基线、评测工具及《中国公路学报》配套论文；同时参与虚实融合实车赛背景车控制器开发与调试手册编写。`
        : `I have built open-source baselines, evaluators, and leaderboards across multiple editions of the **OnSite Autonomous Driving Challenges**:\n\n- **OnSite 2027 (5th)**: 3D Scenario Generation Track leaderboard (\`Onsite3DSG-Benchmark\`).\n- **OnSite 2026 (4th)**: Unified Train-Test Scenario Generation (\`UT2SG\`) data-driven baseline & evaluation suite.\n- **OnSite 2025 (3rd)**: Rule-driven baseline, Ego testing tool, companion paper in *China Journal of Highway and Transport*, plus the Virtual-Physical Fusion road test controller (\`VP-AutoTest-BV-Controller\`).`;
    return {
      content: text,
      citedPaperIds: ['driveaudit'],
      followUps:
        lang === 'zh'
          ? ['DriveAudit 和 OnSite 3D 榜单有什么联系？', '介绍一下你的博士课题组与联系方式']
          : ['How does DriveAudit connect to the OnSite 3D leaderboard?', 'How can I contact you for collaboration?'],
    };
  }

  // Check Contact / Background / Collaboration
  if (
    q.includes('email') ||
    q.includes('contact') ||
    q.includes('collaborat') ||
    q.includes('tongji') ||
    q.includes('tops') ||
    q.includes('who') ||
    q.includes('about') ||
    q.includes('背景') ||
    q.includes('同济') ||
    q.includes('联系') ||
    q.includes('合作') ||
    q.includes('邮箱') ||
    q.includes('介绍')
  ) {
    const text =
      lang === 'zh'
        ? `我是 **陈宇航（NOVAICHEN）**，同济大学交通学院 **TOPS 交通运行与仿真课题组**二年级博士研究生，师从 **孙杰长聘副教授**；本科毕业于长安大学交通工程专业（2022 国家奖学金、2025 届优秀毕业生）。\n\n我的研究聚焦 **自动驾驶仿真场景生成、多智能体行为仿真、生成式世界与轨迹模型以及闭环策略测试**。非常欢迎同行交流、论文讨论或科研合作，欢迎随时发邮件至 \`${profile.email}\`。`
        : `I am **Yuhang Chen (NOVAICHEN)**, a second-year Ph.D. student in **TOPS Research Group, Tongji University**, advised by **Prof. Jie Sun** (B.Eng. from Chang'an University, 2022 National Scholarship & 2025 Outstanding Graduate).\n\nMy research focuses on **autonomous driving scenario generation, multi-agent traffic simulation, generative world & motion models, and closed-loop policy testing**. Feel free to reach out directly at \`${profile.email}\` for paper discussions or collaborations!`;
    return {
      content: text,
      citedPaperIds: ['sim-cdpt', 'driveaudit', 'vast-sim'],
      followUps:
        lang === 'zh'
          ? ['介绍一下 SIM-CDPT (AAAI 2026)', 'DriveAudit 如何评估生成式驾驶场景？', 'VAST-Sim 如何生成对抗交通场景？']
          : ['Tell me about SIM-CDPT (AAAI 2026)', 'How does DriveAudit benchmark generated scenarios?', 'How does VAST-Sim generate adversarial traffic?'],
    };
  }

  // Check specific Publication match
  const bestPub = matchPublication(q, focusedPaperId);
  if (bestPub && bestPub.score >= 4) {
    const pub = bestPub.pub;
    if ((q.includes('bibtex') || q.includes('cite') || q.includes('引用')) && pub.bibtex) {
      return {
        content:
          lang === 'zh'
            ? `以下是 **${pub.shortName}** 的 BibTeX 引用：\n\n\`\`\`bibtex\n${pub.bibtex}\n\`\`\``
            : `Here is the BibTeX citation for **${pub.shortName}**:\n\n\`\`\`bibtex\n${pub.bibtex}\n\`\`\``,
        citedPaperIds: [pub.id],
        followUps: pub.aiNotes.suggestedQuestions[lang].slice(0, 2),
      };
    }

    const text =
      lang === 'zh'
        ? `**${pub.shortName}**（${pub.venueShort}）— *${pub.title}*\n\n- **核心思路**：${pub.aiNotes.method.zh}\n- **关键结论**：${pub.aiNotes.keyTakeaway.zh}\n- **数据集 / 仿真环境**：${pub.aiNotes.datasets}`
        : `**${pub.shortName}** (${pub.venueShort}) — *${pub.title}*\n\n- **Method**: ${pub.aiNotes.method.en}\n- **Key Takeaway**: ${pub.aiNotes.keyTakeaway.en}\n- **Datasets / Simulators**: ${pub.aiNotes.datasets}`;

    return {
      content: text,
      citedPaperIds: [pub.id],
      followUps: pub.aiNotes.suggestedQuestions[lang],
    };
  }

  // Helpful overview fallback
  return {
    content:
      lang === 'zh'
        ? `你好！我是基于陈宇航（NOVAICHEN）真实主页内容构建的学术问答助手。你可以问我关于 **SIM-CDPT (AAAI 2026)**、**DriveAudit (ICLR 2027)**、**VAST-Sim**、**TrajBridge**、**PaperASTRA** 或 **OnSite 自动驾驶挑战赛** 的任何问题，也可以在「模型配置」中接入你自己的 OpenAI 兼容 API。`
        : `Hi! I'm Yuhang Chen's research assistant, grounded in his publications (**SIM-CDPT**, **DriveAudit**, **VAST-Sim**, **TrajBridge**), open-source projects (**PaperASTRA**), and **OnSite** autonomous driving benchmarks. Ask about any paper, method, dataset, or collaboration — or connect your own OpenAI-compatible API in Settings.`,
    citedPaperIds: ['sim-cdpt', 'driveaudit', 'vast-sim'],
    followUps:
      lang === 'zh'
        ? ['介绍一下 SIM-CDPT (AAAI 2026)', 'DriveAudit 如何评估生成式驾驶场景？', '你在 OnSite 赛道做了哪些工作？']
        : ['Explain SIM-CDPT (AAAI 2026)', 'What makes DriveAudit different from visual metrics?', 'Tell me about PaperASTRA & OnSite'],
  };
}

function buildSystemPrompt(): string {
  const pubCtx = publications
    .map(
      (p) =>
        `- ${p.shortName} (${p.venueShort}): ${p.title}. Summary: ${p.summary.en} Method: ${p.aiNotes.method.en} Datasets: ${p.aiNotes.datasets}`
    )
    .join('\n');
  const projCtx = projects.map((p) => `- ${p.name}: ${p.description.en}`).join('\n');
  const engCtx = engineeringItems.map((e) => `- ${e.year} ${e.title.en}: ${e.description.en}`).join('\n');

  return `You are the concise, helpful academic research assistant for Yuhang Chen (陈宇航, NOVAICHEN), Ph.D. student at TOPS Research Group, College of Transportation, Tongji University. Email: ${profile.email}.
Reply in the visitor's language (English or Chinese) concisely and accurately based strictly on the facts below:

PUBLICATIONS:
${pubCtx}

PROJECTS:
${projCtx}

ONSITE ENGINEERING BENCHMARKS:
${engCtx}`;
}

export async function queryResearchAssistant(
  query: string,
  uiLang: Language,
  llmConfig: LLMConfig,
  history: { role: 'user' | 'assistant'; content: string }[],
  focusedPaperId?: string
): Promise<AssistantReply> {
  if (llmConfig.mode === 'live' && llmConfig.apiKey.trim() && llmConfig.baseUrl.trim()) {
    try {
      const res = await fetch(llmConfig.baseUrl.trim(), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${llmConfig.apiKey.trim()}`,
        },
        body: JSON.stringify({
          model: llmConfig.model.trim() || 'gpt-4o-mini',
          temperature: 0.4,
          messages: [
            { role: 'system', content: buildSystemPrompt() },
            ...history.slice(-6),
            {
              role: 'user',
              content: focusedPaperId ? `[About ${focusedPaperId}] ${query}` : query,
            },
          ],
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const text: string | undefined = data?.choices?.[0]?.message?.content;
      if (!text) throw new Error('Empty response');

      const lower = text.toLowerCase();
      const citedPaperIds = publications
        .filter((p) => lower.includes(p.shortName.toLowerCase()))
        .map((p) => p.id);

      const lang = detectLang(query, uiLang);
      return {
        content: text,
        citedPaperIds,
        followUps:
          lang === 'zh'
            ? ['介绍一下你的其他代表论文', '怎么联系你交流或合作？']
            : ['Tell me about your other papers', 'How can I reach out for collaboration?'],
      };
    } catch {
      return answerOffline(query, uiLang, focusedPaperId);
    }
  }

  return answerOffline(query, uiLang, focusedPaperId);
}
