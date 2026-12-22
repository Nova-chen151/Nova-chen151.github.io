import React, { useState } from 'react';
import { X, ArrowUpRight } from 'lucide-react';
import { Language } from '../types/academic';
import { profile } from '../data/profile';
import { getStrings } from '../data/uiStrings';

interface AboutAndNewsProps {
  lang: Language;
  onViewAllNews?: () => void;
}

function renderNewsText(text: string): React.ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-semibold text-[var(--text-main)]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

export const AboutAndNews: React.FC<AboutAndNewsProps> = ({ lang, onViewAllNews }) => {
  const t = getStrings(lang);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const recentNews = profile.news.slice(0, 4);

  return (
    <>
      {/* About Me */}
      <section id="about" className="scroll-mt-24">
        <div className="space-y-4 text-[15.5px] leading-[1.82] text-[var(--text-body)] [text-wrap:pretty]">
          {lang === 'en' ? (
            <>
              <p className="text-pretty">
                I am a second-year Ph.D. student in the{' '}
                <a
                  href={profile.topsLabUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[var(--theme-color)] underline-offset-4 hover:text-[var(--theme-color-hover)] hover:underline"
                >
                  TOPS Research Group
                </a>{' '}
                at{' '}
                <a
                  href={profile.tongjiEnUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[var(--theme-color)] underline-offset-4 hover:text-[var(--theme-color-hover)] hover:underline"
                >
                  Tongji University
                </a>
                , advised by{' '}
                <a
                  href={profile.advisorUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[var(--theme-color)] underline-offset-4 hover:text-[var(--theme-color-hover)] hover:underline"
                >
                  Prof. Jie Sun
                </a>
                . My research lies at the intersection of autonomous driving and generative AI, with a particular
                emphasis on{' '}
                <strong className="font-semibold text-[var(--text-main)]">
                  scenario generation, multi-agent traffic simulation, generative world &amp; motion models, and
                  closed-loop policy testing
                </strong>
                .
              </p>
              <p className="text-pretty">
                I am passionate about bridging real-world driving data with generative simulation to advance the
                safety, realism, and testing effectiveness of autonomous vehicles. Beyond papers, I actively
                contribute official baselines and leaderboards for the{' '}
                <a
                  href="#engineering"
                  className="font-medium text-[var(--theme-color)] underline-offset-4 hover:text-[var(--theme-color-hover)] hover:underline"
                >
                  OnSite Autonomous Driving Challenges
                </a>{' '}
                and build tools like{' '}
                <a
                  href="#projects"
                  className="font-medium text-[var(--theme-color)] underline-offset-4 hover:text-[var(--theme-color-hover)] hover:underline"
                >
                  PaperASTRA
                </a>{' '}
                and{' '}
                <a
                  href="#projects"
                  className="font-medium text-[var(--theme-color)] underline-offset-4 hover:text-[var(--theme-color-hover)] hover:underline"
                >
                  StarTok
                </a>
                .
              </p>
              <p className="text-pretty">
                Prior to joining Tongji University, I received my B.Eng. in Traffic Engineering from Chang&apos;an
                University in 2025.
              </p>
            </>
          ) : (
            <>
              <p className="text-pretty">
                我目前是
                <a
                  href={profile.tongjiZhUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[var(--theme-color)] underline-offset-4 hover:text-[var(--theme-color-hover)] hover:underline"
                >
                  同济大学
                </a>
                交通学院二年级博士研究生，隶属于{' '}
                <a
                  href={profile.topsLabUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[var(--theme-color)] underline-offset-4 hover:text-[var(--theme-color-hover)] hover:underline"
                >
                  TOPS 交通运行与仿真课题组（TOPS Research Group）
                </a>
                ，师从{' '}
                <a
                  href={profile.advisorUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-[var(--theme-color)] underline-offset-4 hover:text-[var(--theme-color-hover)] hover:underline"
                >
                  孙杰长聘副教授
                </a>
                。我的研究聚焦于自动驾驶与生成式人工智能的交叉方向，重点关注{' '}
                <strong className="font-semibold text-[var(--text-main)]">
                  自动驾驶场景生成、多智能体交互行为仿真、生成式世界与轨迹模型及闭环策略测试评价
                </strong>
                。
              </p>
              <p className="text-pretty">
                我致力于将真实驾驶数据与生成式仿真深度融合，以提升自动驾驶系统的安全性、真实性与测试有效性。除学术研究外，我也持续参与并开源{' '}
                <a
                  href="#engineering"
                  className="font-medium text-[var(--theme-color)] underline-offset-4 hover:text-[var(--theme-color-hover)] hover:underline"
                >
                  OnSite 自动驾驶挑战赛
                </a>{' '}
                多届赛道的官方基线与公开榜单，并开发了{' '}
                <a
                  href="#projects"
                  className="font-medium text-[var(--theme-color)] underline-offset-4 hover:text-[var(--theme-color-hover)] hover:underline"
                >
                  PaperASTRA
                </a>{' '}
                与{' '}
                <a
                  href="#projects"
                  className="font-medium text-[var(--theme-color)] underline-offset-4 hover:text-[var(--theme-color-hover)] hover:underline"
                >
                  StarTok
                </a>{' '}
                等开源科研工具。加入同济大学之前，我于 2025 年获长安大学交通工程学士学位。
              </p>
            </>
          )}
        </div>
      </section>

      {/* News Section — Image 2 flat hairline table + "All news" archive modal */}
      <section id="news" className="mt-10 scroll-mt-24">
        <div className="mb-3 flex items-baseline justify-between gap-4">
          <h2 className="section-heading">{t.sections.news}</h2>
          <button
            type="button"
            onClick={() => (onViewAllNews ? onViewAllNews() : setArchiveOpen(true))}
            className="text-[13.5px] font-medium text-[var(--theme-color)] underline decoration-[var(--theme-color)]/50 underline-offset-4 transition-colors hover:text-[var(--theme-color-hover)] hover:decoration-current"
          >
            {t.sections.allNews}
          </button>
        </div>

        <ul className="divide-y divide-[var(--theme-divider)] border-b border-[var(--theme-divider)]">
          {recentNews.map((item) => (
            <li
              key={item.id}
              className="interactive-row -mx-2.5 grid grid-cols-1 gap-1 px-2.5 py-3 text-[15px] leading-relaxed sm:grid-cols-[104px_1fr] sm:items-baseline sm:gap-4"
            >
              <span className="font-mono text-[13.5px] text-[var(--text-muted)]">
                {item.date}
              </span>
              <span className="text-pretty text-[var(--text-body)]">
                {renderNewsText(item.content[lang])}
                {item.link && item.linkLabel && (
                  <>
                    {' '}
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noreferrer"
                      className="group inline-flex items-center gap-0.5 text-[14px] font-medium text-[var(--theme-color)] underline-offset-4 hover:underline"
                    >
                      <span>{item.linkLabel}</span>
                      <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" />
                    </a>
                  </>
                )}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* All News Archive Modal */}
      {archiveOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-xs"
          onClick={() => setArchiveOpen(false)}
        >
          <div
            className="flex max-h-[82vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--theme-divider)] bg-[var(--page-bg)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[var(--theme-divider)] px-6 py-4">
              <h3 className="text-[22px] font-medium tracking-tight text-[var(--text-main)]">
                {t.sections.allNewsTitle}
              </h3>
              <button
                type="button"
                onClick={() => setArchiveOpen(false)}
                aria-label="Close news archive"
                className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--theme-color-surface)] hover:text-[var(--text-main)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-2">
              <ul className="divide-y divide-[var(--theme-divider)]">
                {profile.news.map((item) => (
                  <li
                    key={item.id}
                    className="grid grid-cols-1 gap-1 py-3.5 text-[15px] leading-relaxed sm:grid-cols-[104px_1fr] sm:items-baseline sm:gap-4"
                  >
                    <span className="font-mono text-[13.5px] text-[var(--text-muted)]">
                      {item.date}
                    </span>
                    <span className="text-[var(--text-body)]">
                      {renderNewsText(item.content[lang])}
                      {item.link && item.linkLabel && (
                        <>
                          {' '}
                          <a
                            href={item.link}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-0.5 text-[14px] font-medium text-[var(--theme-color)] underline-offset-4 hover:underline"
                          >
                            <span>{item.linkLabel}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </>
                      )}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
