import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  GraduationCap,
  ArrowUpRight,
  FileText,
  Github,
  Globe,
  Trophy,
  Newspaper,
  BookOpen,
  Sparkles,
  Quote,
  Check,
  Eye,
  Search,
  ExternalLink,
  Award,
  HeartHandshake,
  Maximize2,
  X,
} from 'lucide-react';
import {
  ChatMessage,
  Language,
  LinkItem,
  LLMConfig,
  NewsCategory,
  PageRoute,
  Publication,
  PublicationCategory,
} from '../types/academic';
import { publications, patents } from '../data/publications';
import { engineeringItems } from '../data/projects';
import { profile } from '../data/profile';
import { researchThemes, serviceItems } from '../data/pagesData';
import { getStrings } from '../data/uiStrings';
import { handleGlassPointerMove } from '../lib/glassShine';
import { ResearchAssistantSection } from './ResearchAssistantSection';
import { ProjectShowcaseList } from './ProjectsAndEngineering';
import {
  PublicationCardMedia,
  PublicationPreviewModal,
} from './PublicationMediaShowcase';

const SmallLinkIcon: React.FC<{ kind?: LinkItem['kind'] }> = ({ kind }) => {
  switch (kind) {
    case 'paper':
      return <FileText className="h-3.5 w-3.5" />;
    case 'code':
      return <Github className="h-3.5 w-3.5" />;
    case 'leaderboard':
      return <Trophy className="h-3.5 w-3.5" />;
    case 'news':
      return <Newspaper className="h-3.5 w-3.5" />;
    case 'docs':
      return <BookOpen className="h-3.5 w-3.5" />;
    case 'project':
      return <Globe className="h-3.5 w-3.5" />;
    default:
      return <ExternalLink className="h-3.5 w-3.5" />;
  }
};

function renderBoldText(text: string): React.ReactNode[] {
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

/* ============================================================================
 * 1. Dedicated Detailed Publications Page (grouped by year, searchable, expandable)
 * ============================================================================ */
interface PublicationsPageViewProps {
  lang: Language;
  onAskAboutPaper: (pub: Publication) => void;
}

const PUB_CATEGORIES: Array<'All' | PublicationCategory> = [
  'All',
  'Scenario Generation',
  'Simulation',
  'Benchmark',
  'Reconstruction',
];

export const PublicationsPageView: React.FC<PublicationsPageViewProps> = ({
  lang,
  onAskAboutPaper,
}) => {
  const t = getStrings(lang);
  const [category, setCategory] = useState<'All' | PublicationCategory>('All');
  const [query, setQuery] = useState('');
  const [previewPub, setPreviewPub] = useState<Publication | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filterBarRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [sliderStyle, setSliderStyle] = useState<{
    left: number;
    top: number;
    width: number;
    height: number;
    visible: boolean;
  }>({ left: 0, top: 0, width: 0, height: 0, visible: false });

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: publications.length };
    for (const cat of PUB_CATEGORIES) {
      if (cat === 'All') continue;
      counts[cat] = publications.filter((p) => p.categories.includes(cat)).length;
    }
    return counts;
  }, []);

  useEffect(() => {
    const bar = filterBarRef.current;
    const btn = tabRefs.current[category];
    if (!bar || !btn) return;
    const barRect = bar.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    setSliderStyle({
      left: btnRect.left - barRect.left,
      top: btnRect.top - barRect.top,
      width: btnRect.width,
      height: btnRect.height,
      visible: true,
    });
  }, [category, lang]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return publications.filter((p) => {
      const catMatch = category === 'All' || p.categories.includes(category);
      const textMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.shortName.toLowerCase().includes(q) ||
        p.venueFull.toLowerCase().includes(q) ||
        p.tags.some((tg) => tg.toLowerCase().includes(q)) ||
        p.summary[lang].toLowerCase().includes(q);
      return catMatch && textMatch;
    });
  }, [category, query, lang]);

  const displayGroups = useMemo(() => {
    const published = filtered.filter((p) => !p.isPreprint);
    const preprints = filtered.filter((p) => Boolean(p.isPreprint));
    const years = Array.from(new Set(published.map((p) => p.year))).sort((a, b) => b - a);
    const groups = years.map((year) => ({
      id: `pub-year-${year}`,
      heading: String(year),
      items: published.filter((p) => p.year === year),
    }));
    if (preprints.length > 0) {
      groups.push({
        id: 'pub-under-review',
        heading: lang === 'zh' ? '在审论文与预印本 (Under Review)' : 'Preprints & Under Review',
        items: preprints,
      });
    }
    return groups;
  }, [filtered, lang]);

  const handleCopyBib = async (pub: Publication) => {
    if (!pub.bibtex) return;
    try {
      await navigator.clipboard.writeText(pub.bibtex);
      setCopiedId(pub.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <header id="pub-overview" className="scroll-mt-24 border-b border-[var(--theme-divider)] pb-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 className="text-[2rem] font-medium tracking-tight text-[var(--text-main)]">
              {t.sections.publications}
            </h2>
            <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--text-muted)]">
              {lang === 'zh'
                ? '完整收录已发表会议论文、基准工作与在审预印本（Under Review），支持按方向筛选、展开技术要点与一键引用。'
                : 'Complete bibliography including published papers, benchmarks, and manuscripts under review.'}
            </p>
          </div>
          <a
            href={profile.scholarUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)] px-3.5 py-1.5 text-[13.5px] font-medium text-[var(--theme-color)] hover:border-[var(--theme-color)]"
          >
            <GraduationCap className="h-4 w-4" />
            <span>{t.pub.googleScholar}</span>
            <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" />
          </a>
        </div>

        {/* Author Contribution Legend */}
        <ul className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] text-[var(--text-body)]">
          <li className="legend-chip inline-flex cursor-default items-center gap-2">
            <span className="flex h-5.5 w-5.5 items-center justify-center rounded-full bg-[var(--theme-color-surface)] text-[var(--text-main)] ring-1 ring-[var(--theme-divider)]">
              <svg viewBox="0 0 16 16" className="legend-icon-cross h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.6">
                <path d="M8 2.5v11M4.5 6h7" strokeLinecap="round" />
              </svg>
            </span>
            <span>{t.pub.legendEqual}</span>
          </li>
          <li className="legend-chip inline-flex cursor-default items-center gap-2">
            <span className="flex h-5.5 w-5.5 items-center justify-center rounded-full bg-[var(--theme-color-surface)] text-[var(--text-main)] ring-1 ring-[var(--theme-divider)]">
              <svg viewBox="0 0 16 16" className="legend-icon-star h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M8 2.5v11M3.2 5.2l9.6 5.6M12.8 5.2l-9.6 5.6" strokeLinecap="round" />
              </svg>
            </span>
            <span>{t.pub.legendCorresponding}</span>
          </li>
          <li className="legend-chip inline-flex cursor-default items-center gap-2">
            <span className="flex h-5.5 w-5.5 items-center justify-center rounded-full bg-[var(--theme-color-surface)] text-[var(--theme-color)] ring-1 ring-[var(--theme-divider)]">
              <svg viewBox="0 0 16 16" className="legend-icon-diamond h-2.5 w-2.5" fill="currentColor">
                <path d="M8 1.8 L13.5 8 L8 14.2 L2.5 8 Z" />
              </svg>
            </span>
            <span>{t.pub.legendLead}</span>
          </li>
        </ul>

        {/* Liquid-Glass Sliding Category Filter + Inline Search */}
        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div
            ref={filterBarRef}
            onMouseMove={handleGlassPointerMove}
            className="glass-capsule relative inline-flex max-w-full flex-wrap items-center gap-1 rounded-[22px] p-1"
            role="tablist"
            aria-label="Filter publications by category"
          >
            {sliderStyle.visible && (
              <span
                aria-hidden="true"
                className="glass-pill-active pointer-events-none absolute rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  left: `${sliderStyle.left}px`,
                  top: `${sliderStyle.top}px`,
                  width: `${sliderStyle.width}px`,
                  height: `${sliderStyle.height}px`,
                }}
              />
            )}

            {PUB_CATEGORIES.map((cat) => {
              const isActive = category === cat;
              const label = cat === 'All' ? t.pub.allCategory : t.pub.categoryLabels[cat];
              return (
                <button
                  key={cat}
                  ref={(el) => {
                    tabRefs.current[cat] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategory(cat)}
                  className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] transition-colors ${
                    isActive
                      ? 'font-semibold text-[var(--text-main)]'
                      : 'font-medium text-[var(--text-muted)] hover:text-[var(--text-main)]'
                  }`}
                >
                  <span>{label}</span>
                  <span className="font-mono text-[11.5px] opacity-75">{categoryCounts[cat]}</span>
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-[215px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={lang === 'zh' ? '筛选论文标题 / 关键词...' : 'Filter title / keyword...'}
              className="w-full rounded-full border border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)] py-1.5 pl-8.5 pr-3 text-[13px] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:border-[var(--theme-color)] focus:bg-[var(--page-bg)] focus:outline-none"
            />
          </div>
        </div>
      </header>

      {/* Complete Publications: Published Years + Preprints & Under Review */}
      {displayGroups.length === 0 ? (
        <p className="py-8 text-[14.5px] text-[var(--text-muted)]">
          {lang === 'zh' ? '当前筛选条件下没有匹配的论文。' : 'No publications match the current filter.'}
        </p>
      ) : (
        displayGroups.map((group) => {
          const items = group.items;
          return (
            <section key={group.id} id={group.id} className="scroll-mt-24">
              <div className="mb-4 flex items-center gap-3">
                <h3 className="font-mono text-[1.15rem] font-semibold tracking-tight text-[var(--theme-color)]">
                  {group.heading}
                </h3>
                <div className="h-px flex-1 bg-[var(--theme-divider)]" />
                <span className="font-mono text-[12px] text-[var(--text-muted)]">
                  {items.length} {lang === 'zh' ? '篇' : items.length === 1 ? 'paper' : 'papers'}
                </span>
              </div>

              <div className="space-y-4">
                {items.map((pub) => (
                  <article
                    key={pub.id}
                    id={`pub-detail-${pub.id}`}
                    className="scroll-mt-24 rounded-2xl border border-[var(--theme-divider)] bg-[var(--page-bg)] p-5 shadow-[0_2px_10px_rgba(24,24,24,0.03)] transition-colors hover:border-[var(--theme-color-border)]"
                  >
                    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                      {/* Left: Single / Dual Live Demo */}
                      <PublicationCardMedia
                        pub={pub}
                        lang={lang}
                        onOpenPreview={() => setPreviewPub(pub)}
                      />

                      {/* Right: Ultra-Clean Compact Metadata, Tags & Pill Actions (Full overview in Preview modal) */}
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          {pub.isLead && (
                            <span title={t.pub.legendLead} className="inline-flex items-center text-[var(--theme-color)]">
                              <svg viewBox="0 0 16 16" className="h-3 w-3" fill="currentColor" aria-hidden="true">
                                <path d="M8 1.8 L13.5 8 L8 14.2 L2.5 8 Z" />
                              </svg>
                            </span>
                          )}
                          <span
                            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${
                              pub.isPreprint
                                ? 'bg-slate-400/90 text-white dark:bg-slate-600'
                                : 'bg-[var(--theme-color)] text-white dark:text-[#0e141b]'
                            }`}
                          >
                            {pub.venueShort}
                          </span>
                          {pub.venueBadge && (
                            <span className="rounded-full border border-[var(--theme-color-pale)] bg-[var(--theme-color-surface-soft)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--theme-color)]">
                              {pub.venueBadge}
                            </span>
                          )}
                        </div>

                        <h4 className="mt-2 text-[17.5px] font-semibold leading-snug text-[var(--text-main)]">
                          <button
                            type="button"
                            onClick={() => setPreviewPub(pub)}
                            className="text-left transition-colors hover:text-[var(--theme-color)]"
                          >
                            <span className="title-underline">{pub.title}</span>
                          </button>
                        </h4>

                        <p className="mt-1.5 text-[14px] text-[var(--text-muted)]">
                          {pub.authors.map((author, idx) => (
                            <React.Fragment key={author}>
                              <span
                                className={
                                  author.includes(profile.authorHighlight) ||
                                  author.includes(profile.name.zh)
                                    ? 'font-semibold text-[var(--text-main)]'
                                    : ''
                                }
                              >
                                {author}
                              </span>
                              {idx < pub.authors.length - 1 ? ', ' : ''}
                            </React.Fragment>
                          ))}
                        </p>

                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {pub.tags.map((tag) => (
                            <span
                              key={tag}
                              className="whitespace-nowrap rounded-md bg-[var(--theme-color-surface)] px-2 py-0.5 text-[11.5px] font-medium text-[var(--text-muted)]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                        <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
                          {pub.links.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              target="_blank"
                              rel="noreferrer"
                              className="pill-btn inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-3 py-1 text-[13px] font-medium text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
                            >
                              <SmallLinkIcon kind={link.kind} />
                              <span>{link.label}</span>
                            </a>
                          ))}

                          {pub.bibtex && (
                            <button
                              type="button"
                              onClick={() => handleCopyBib(pub)}
                              className="pill-btn inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-3 py-1 text-[13px] font-medium text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
                            >
                              {copiedId === pub.id ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-[var(--theme-color)]" />
                                  <span>{t.pub.copiedBib}</span>
                                </>
                              ) : (
                                <>
                                  <Quote className="h-3.5 w-3.5" />
                                  <span>{t.pub.cite}</span>
                                </>
                              )}
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => setPreviewPub(pub)}
                            className="pill-btn inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-3 py-1 text-[13px] font-medium text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
                          >
                            <Eye className="h-3.5 w-3.5" />
                            <span>{t.pub.preview}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onAskAboutPaper(pub)}
                            className="pill-btn inline-flex items-center gap-1.5 rounded-full bg-[var(--theme-color-surface)] px-3 py-1 text-[13px] font-semibold text-[var(--theme-color)] hover:bg-[var(--theme-color-surface-strong)]"
                          >
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>{t.pub.ask}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })
      )}

      {/* Authorized Invention Patents */}
      <section id="pub-patents" className="scroll-mt-24 pt-2">
        <div className="mb-4 flex items-center gap-3">
          <h3 className="font-mono text-[1.15rem] font-semibold tracking-tight text-[var(--theme-color)]">
            {lang === 'zh' ? '发明专利' : 'Patents'}
          </h3>
          <div className="h-px flex-1 bg-[var(--theme-divider)]" />
          <span className="font-mono text-[12px] text-[var(--text-muted)]">
            {patents.length} {lang === 'zh' ? '项' : 'granted'}
          </span>
        </div>

        <div className="divide-y divide-[var(--theme-divider)] rounded-2xl border border-[var(--theme-divider)] bg-[var(--page-bg)] px-5 shadow-[0_2px_10px_rgba(24,24,24,0.03)]">
          {patents.map((pat) => (
            <div
              key={pat.id}
              className="flex flex-col gap-1.5 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center rounded-full bg-[var(--theme-color-surface)] px-2.5 py-0.5 font-mono text-[11.5px] font-semibold text-[var(--theme-color)]">
                    {pat.patentNo}
                  </span>
                  <span className="rounded-full border border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)] px-2.5 py-0.5 text-[11.5px] font-medium text-[var(--text-muted)]">
                    {pat.status[lang]}
                  </span>
                  {pat.relatedWork && (
                    <span className="rounded-md bg-[var(--theme-color-surface)] px-2 py-0.5 text-[11.5px] font-medium text-[var(--text-muted)]">
                      {pat.relatedWork}
                    </span>
                  )}
                </div>
                <h4 className="mt-2 text-[15.5px] font-semibold leading-snug text-[var(--text-main)]">
                  {pat.title.zh}
                </h4>
                {lang === 'en' && (
                  <p className="mt-0.5 text-[13px] leading-relaxed text-[var(--text-muted)]">
                    {pat.title.en}
                  </p>
                )}
              </div>
              <span className="shrink-0 font-mono text-[12.5px] font-medium text-[var(--text-muted)]">
                {pat.year}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Overview Framework & Detailed Explanation Preview Modal */}
      <PublicationPreviewModal
        pub={previewPub}
        lang={lang}
        onClose={() => setPreviewPub(null)}
        onAskAboutPaper={onAskAboutPaper}
      />
    </div>
  );
};

/* ============================================================================
 * 2. Dedicated Research Themes, Open-Source Tooling & OnSite Page
 * ============================================================================ */
interface ProjectsPageViewProps {
  lang: Language;
  onJumpToPublication: (pubId: string) => void;
}

export const ProjectsPageView: React.FC<ProjectsPageViewProps> = ({
  lang,
  onJumpToPublication,
}) => {
  const t = getStrings(lang);

  return (
    <div className="space-y-12">
      {/* Header */}
      <header className="border-b border-[var(--theme-divider)] pb-6">
        <h2 className="text-[2rem] font-medium tracking-tight text-[var(--text-main)]">
          {lang === 'zh' ? '研究方向与开源项目' : 'Research Themes & Projects'}
        </h2>
        <p className="mt-1.5 text-[15px] leading-relaxed text-[var(--text-muted)]">
          {lang === 'zh'
            ? '围绕自动驾驶生成式仿真、策略审计基准、密集轨迹重构及 OnSite 历届挑战赛开源基线展开的系统性研究与工程实践。'
            : 'Core research themes in generative autonomous driving simulation, closed-loop policy auditing, open-source tooling, and OnSite benchmark engineering.'}
        </p>
      </header>

      {/* Section 1: Research Themes (tongnie.github.io/projects/ thematic showcase) */}
      <section id="projects-themes" className="scroll-mt-24 space-y-5">
        <h3 className="text-[1.4rem] font-medium tracking-tight text-[var(--text-main)]">
          {lang === 'zh' ? '核心研究方向' : 'Research Directions'}
        </h3>

        <div className="space-y-4">
          {researchThemes.map((theme) => (
            <div
              key={theme.id}
              className="rounded-2xl border border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)]/70 p-6 transition-colors hover:border-[var(--theme-color-border)] hover:bg-[var(--page-bg)]"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-[13px] font-semibold text-[var(--theme-color)]">
                  {theme.index}
                </span>
                <h4 className="text-[18.5px] font-semibold tracking-tight text-[var(--text-main)]">
                  {theme.title[lang]}
                </h4>
              </div>
              <p className="mt-1 pl-7 text-[14px] font-medium text-[var(--theme-color)]">
                {theme.subtitle[lang]}
              </p>
              <p className="mt-2.5 pl-7 text-[14.5px] leading-relaxed text-[var(--text-body)]">
                {theme.description[lang]}
              </p>

              <div className="mt-3.5 flex flex-wrap gap-1.5 pl-7">
                {theme.keywords.map((kw) => (
                  <span
                    key={kw}
                    className="rounded-md bg-[var(--theme-color-surface)] px-2.5 py-0.5 text-[12.5px] font-medium text-[var(--text-muted)]"
                  >
                    {kw}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2 pl-7">
                {theme.relatedPaperIds.map((pid) => {
                  const pub = publications.find((p) => p.id === pid);
                  if (!pub) return null;
                  return (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => onJumpToPublication(pid)}
                      className="pill-btn inline-flex items-center gap-1.5 rounded-full bg-[var(--theme-color-surface-strong)] px-3 py-1 text-[13px] font-semibold text-[var(--theme-color)]"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      <span>
                        {pub.shortName} ({pub.venueShort})
                      </span>
                    </button>
                  );
                })}
                {theme.relatedLinks.map((lk) => (
                  <a
                    key={lk.label}
                    href={lk.href}
                    target="_blank"
                    rel="noreferrer"
                    className="pill-btn inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-3 py-1 text-[13px] font-medium text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
                  >
                    <SmallLinkIcon kind={lk.kind} />
                    <span>{lk.label}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Open-Source Software & Tooling (Selected Publications Editorial Row Style) */}
      <section id="projects-opensource" className="scroll-mt-24 space-y-4">
        <h3 className="text-[1.4rem] font-medium tracking-tight text-[var(--text-main)]">
          {t.sections.projects}
        </h3>
        <ProjectShowcaseList lang={lang} />
      </section>

      {/* Section 3: OnSite Autonomous Driving Engineering & Benchmarks */}
      <section id="projects-onsite" className="scroll-mt-24 space-y-4">
        <div>
          <h3 className="text-[1.4rem] font-medium tracking-tight text-[var(--text-main)]">
            {t.sections.engineering}
          </h3>
          <p className="mt-1 text-[14.5px] text-[var(--text-muted)]">
            {lang === 'zh'
              ? '持续维护第三至第五届 OnSite 自动驾驶挑战赛官方基线、评测套件、实车虚实融合控制器与公开榜单。'
              : 'Official baselines, evaluation suites, real-vehicle controllers, and public leaderboards across the 3rd–5th OnSite Challenges.'}
          </p>
        </div>

        <div className="divide-y divide-[var(--theme-divider)] border-y border-[var(--theme-divider)]">
          {engineeringItems.map((item) => (
            <div
              key={item.id}
              className="interactive-row -mx-3 px-3 py-4.5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-[var(--theme-color)] px-2.5 py-0.5 font-mono text-[11.5px] font-semibold text-white dark:text-[#0e141b]">
                  {item.year}
                </span>
                <span className="font-mono text-[12px] text-[var(--text-muted)]">{item.tag}</span>
              </div>
              <h4 className="mt-1.5 text-[16.5px] font-semibold text-[var(--text-main)]">
                {item.title[lang]}
              </h4>
              <p className="mt-1 text-[14px] leading-relaxed text-[var(--text-body)]">
                {item.description[lang]}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {item.links.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="pill-btn inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-3 py-1 text-[12.5px] font-medium text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
                  >
                    <SmallLinkIcon kind={link.kind} />
                    <span>{link.label}</span>
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ============================================================================
 * 3. Dedicated Full News Archive Page (tongnie.github.io/news/)
 * ============================================================================ */
export const NewsPageView: React.FC<{ lang: Language }> = ({ lang }) => {
  const [filter, setFilter] = useState<'all' | NewsCategory>('all');

  const categories: Array<{ id: 'all' | NewsCategory; label: { en: string; zh: string } }> = [
    { id: 'all', label: { en: 'All', zh: '全部' } },
    { id: 'paper', label: { en: 'Papers', zh: '论文动态' } },
    { id: 'competition', label: { en: 'OnSite Tracks', zh: 'OnSite 赛道' } },
    { id: 'opensource', label: { en: 'Open Source', zh: '开源发布' } },
    { id: 'milestone', label: { en: 'Milestones', zh: '学术履历' } },
  ];

  const filtered = useMemo(() => {
    if (filter === 'all') return profile.news;
    return profile.news.filter((n) => n.category === filter);
  }, [filter]);

  const years = useMemo(() => {
    return Array.from(new Set(filtered.map((n) => n.year))).sort((a, b) => b - a);
  }, [filtered]);

  return (
    <div className="space-y-8">
      <header className="border-b border-[var(--theme-divider)] pb-6">
        <h2 className="text-[2rem] font-medium tracking-tight text-[var(--text-main)]">
          {lang === 'zh' ? '动态归档' : 'News & Updates'}
        </h2>
        <p className="mt-1.5 text-[15px] text-[var(--text-muted)]">
          {lang === 'zh'
            ? '按时间顺序记录论文录用、开源工具发布、OnSite 赛道上线与个人学术进展。'
            : 'Complete chronological log of paper acceptances, open-source releases, OnSite benchmarks, and milestones.'}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const active = filter === cat.id;
            const count =
              cat.id === 'all'
                ? profile.news.length
                : profile.news.filter((n) => n.category === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[13px] transition-colors ${
                  active
                    ? 'bg-[var(--theme-color)] font-semibold text-white dark:text-[#0e141b]'
                    : 'border border-[var(--theme-divider)] bg-[var(--page-bg)] font-medium text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]'
                }`}
              >
                <span>{cat.label[lang]}</span>
                <span className="font-mono text-[11.5px] opacity-80">{count}</span>
              </button>
            );
          })}
        </div>
      </header>

      {years.map((year) => {
        const items = filtered.filter((n) => n.year === year);
        return (
          <section key={year} id={`news-year-${year}`} className="scroll-mt-24">
            <div className="mb-3 flex items-center gap-3">
              <h3 className="font-mono text-[1.2rem] font-semibold text-[var(--theme-color)]">
                {year}
              </h3>
              <div className="h-px flex-1 bg-[var(--theme-divider)]" />
            </div>

            <ul className="divide-y divide-[var(--theme-divider)] border-b border-[var(--theme-divider)]">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="interactive-row -mx-2.5 grid grid-cols-1 gap-1 px-2.5 py-3.5 text-[15px] leading-relaxed sm:grid-cols-[106px_1fr] sm:items-baseline sm:gap-4"
                >
                  <span className="font-mono text-[13.5px] text-[var(--text-muted)]">
                    {item.date}
                  </span>
                  <span className="text-[var(--text-body)]">
                    {renderBoldText(item.content[lang])}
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
        );
      })}
    </div>
  );
};

/* ============================================================================
 * 4. Dedicated Service, Education & Honors Page (tongnie.github.io/services/)
 * ============================================================================ */
export const ServicePageView: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = getStrings(lang);

  return (
    <div className="space-y-12">
      <header className="border-b border-[var(--theme-divider)] pb-6">
        <h2 className="text-[2rem] font-medium tracking-tight text-[var(--text-main)]">
          {t.nav.service}
        </h2>
        <p className="mt-1.5 text-[15px] text-[var(--text-muted)]">
          {lang === 'zh'
            ? '涵盖学术教育背景、OnSite 自动驾驶挑战赛基准与开源社区服务，以及个人代表性荣誉奖项。'
            : 'Academic background, OnSite Challenge engineering & community service, and honors.'}
        </p>
      </header>

      {/* Education */}
      <section id="service-education" className="scroll-mt-24">
        <h3 className="mb-4 flex items-center gap-2 text-[1.35rem] font-medium text-[var(--text-main)]">
          <GraduationCap className="h-5 w-5 text-[var(--theme-color)]" />
          <span>{t.background.education}</span>
        </h3>
        <div className="space-y-4 border-l-2 border-[var(--theme-color-pale)] pl-5">
          {profile.education.map((edu, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)]/70 p-4"
            >
              <div className="font-mono text-[12.5px] font-semibold text-[var(--theme-color)]">
                {edu.period}
              </div>
              <div className="mt-0.5 text-[16px] font-semibold text-[var(--text-main)]">
                {edu.degree[lang]}
              </div>
              <div className="text-[14.5px] text-[var(--text-body)]">{edu.institution[lang]}</div>
              {edu.detail && (
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--text-muted)]">
                  {edu.detail[lang]}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Competition & Community Service */}
      <section id="service-community" className="scroll-mt-24">
        <h3 className="mb-4 flex items-center gap-2 text-[1.35rem] font-medium text-[var(--text-main)]">
          <HeartHandshake className="h-5 w-5 text-[var(--theme-color)]" />
          <span>{lang === 'zh' ? '赛事组织与开源社区服务' : 'Competition & Community Service'}</span>
        </h3>
        <div className="divide-y divide-[var(--theme-divider)] border-y border-[var(--theme-divider)]">
          {serviceItems.map((srv) => (
            <div key={srv.id} className="py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="text-[16px] font-semibold text-[var(--text-main)]">
                  {srv.role[lang]}
                </h4>
                <span className="font-mono text-[12.5px] font-medium text-[var(--theme-color)]">
                  {srv.period}
                </span>
              </div>
              <p className="mt-0.5 text-[13.5px] font-medium text-[var(--text-muted)]">
                {srv.organization[lang]}
              </p>
              <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-body)]">
                {srv.description[lang]}
              </p>
              {srv.links && srv.links.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {srv.links.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                      className="pill-btn inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-3 py-1 text-[12.5px] font-medium text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
                    >
                      <SmallLinkIcon kind={link.kind} />
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Honors */}
      <section id="service-honors" className="scroll-mt-24">
        <h3 className="mb-4 flex items-center gap-2 text-[1.35rem] font-medium text-[var(--text-main)]">
          <Award className="h-5 w-5 text-[var(--theme-color)]" />
          <span>{t.background.honors}</span>
        </h3>
        <ul className="divide-y divide-[var(--theme-divider)] border-y border-[var(--theme-divider)] text-[14.5px] text-[var(--text-body)]">
          {profile.honors.map((honor, idx) => (
            <li key={idx} className="flex items-baseline gap-4 py-3.5">
              <span className="shrink-0 font-mono text-[13px] font-semibold text-[var(--theme-color)]">
                {honor.year}
              </span>
              <span>{honor.title[lang]}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

/* ============================================================================
 * 5. Dedicated Demos & Visual Architecture Gallery (tongnie.github.io/talks + gallery)
 * ============================================================================ */
interface DemosPageViewProps {
  lang: Language;
  onAskAboutPaper: (pub: Publication) => void;
}

export const DemosPageView: React.FC<DemosPageViewProps> = ({ lang, onAskAboutPaper }) => {
  const t = getStrings(lang);
  const [lightbox, setLightbox] = useState<{ src: string; title: string; caption: string } | null>(
    null
  );

  return (
    <div className="space-y-8">
      <header className="border-b border-[var(--theme-divider)] pb-6">
        <h2 className="text-[2rem] font-medium tracking-tight text-[var(--text-main)]">
          {t.nav.demos}
        </h2>
        <p className="mt-1.5 text-[15px] text-[var(--text-muted)]">
          {lang === 'zh'
            ? '每篇核心研究并排展示动态仿真演示与方法架构概览（Overview），点击架构图可高清放大查看。'
            : 'Side-by-side live simulation demos and method overview diagrams across all research works.'}
        </p>
      </header>

      {/* Clean One-Demo + One-Overview Showcase for Papers with Live Animated Demos */}
      <div className="space-y-6">
        {publications
          .filter((pub) =>
            (pub.heroDemo?.items ?? []).some((item) => item.kind === 'gif' || item.kind === 'video')
          )
          .map((pub) => {
          const demo = pub.heroDemo;
          const items = demo?.items ?? [];
          const isDual = demo?.layout === 'dual' && items.length >= 2;
          const isDark = Boolean(demo?.darkSurface);

          return (
            <section
              key={pub.id}
              id={`demo-${pub.id}`}
              className="scroll-mt-24 overflow-hidden rounded-2xl border border-[var(--theme-divider)] bg-[var(--page-bg)] p-5 shadow-[0_3px_14px_rgba(24,24,24,0.03)]"
            >
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="text-[17.5px] font-semibold leading-snug text-[var(--text-main)]">
                  {pub.shortName} — {pub.title}
                </h3>
                <span
                  className={`shrink-0 rounded-full px-2.5 py-0.5 text-[12px] font-semibold ${
                    pub.isPreprint
                      ? 'bg-slate-400/90 text-white dark:bg-slate-600'
                      : 'bg-[var(--theme-color)] text-white dark:text-[#0e141b]'
                  }`}
                >
                  {pub.venueShort}
                </span>
              </div>

              {/* Clean 2-Column Side-by-Side Pair: Live Demo (Left) + Method Overview (Right) */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Panel 1: Live Animated Demo */}
                <div className="flex flex-col">
                  <span className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--theme-color)]">
                    {lang === 'zh' ? '动态演示 · Demo' : 'Live Demo'}
                  </span>
                  <div
                    className={`h-[224px] w-full overflow-hidden rounded-xl border border-[var(--theme-divider)] ${
                      isDark ? 'bg-[#0b111c]' : 'bg-white'
                    }`}
                  >
                    {isDual ? (
                      <div className="grid h-full w-full grid-cols-2 gap-1 bg-[var(--theme-color-surface)] p-1">
                        {items.slice(0, 2).map((item) => (
                          <div
                            key={item.id}
                            className="flex h-full w-full items-center justify-center overflow-hidden rounded-lg bg-white"
                          >
                            <img
                              src={item.src}
                              alt={`${pub.shortName} — ${item.label[lang]}`}
                              loading="lazy"
                              className="h-full w-full object-cover"
                            />
                          </div>
                        ))}
                      </div>
                    ) : items[0]?.kind === 'video' ? (
                      <video
                        src={items[0].src}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="h-full w-full object-contain"
                      />
                    ) : items[0] ? (
                      <img
                        src={items[0].src}
                        alt={`${pub.shortName} — ${items[0].label[lang]}`}
                        loading="lazy"
                        className={`h-full w-full ${isDark ? 'object-contain' : 'object-cover'}`}
                      />
                    ) : null}
                  </div>
                </div>

                {/* Panel 2: Method Overview Framework Diagram */}
                <div className="flex flex-col">
                  <span className="mb-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    {lang === 'zh' ? '方法概览 · Overview' : 'Method Overview'}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: pub.image,
                        title: `${pub.shortName} — ${pub.title}`,
                        caption: pub.summary[lang],
                      })
                    }
                    className="group relative flex h-[224px] w-full items-center justify-center overflow-hidden rounded-xl border border-[var(--theme-divider)] bg-white p-2.5 transition-colors hover:border-[var(--theme-color-border)]"
                  >
                    <img
                      src={pub.image}
                      alt={`${pub.shortName} Method Overview`}
                      loading="lazy"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-[#181818]/75 px-2.5 py-0.5 text-[11px] font-medium text-white opacity-0 transition-opacity group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3" />
                      <span>{lang === 'zh' ? '放大查看' : 'Zoom'}</span>
                    </span>
                  </button>
                </div>
              </div>

              <p className="mt-4 text-[14px] leading-relaxed text-[var(--text-body)]">
                {pub.summary[lang]}
              </p>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {pub.links.map((lk) => (
                  <a
                    key={lk.label}
                    href={lk.href}
                    target="_blank"
                    rel="noreferrer"
                    className="pill-btn inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-3 py-1 text-[13px] font-medium text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
                  >
                    <SmallLinkIcon kind={lk.kind} />
                    <span>{lk.label}</span>
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => onAskAboutPaper(pub)}
                  className="pill-btn inline-flex items-center gap-1.5 rounded-full bg-[var(--theme-color-surface)] px-3 py-1 text-[13px] font-semibold text-[var(--theme-color)]"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{t.pub.ask}</span>
                </button>
              </div>
            </section>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
          onClick={() => setLightbox(null)}
        >
          <div
            className="max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-[var(--theme-divider)] bg-[var(--page-bg)] p-5 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-start justify-between gap-4">
              <h4 className="text-[17px] font-semibold text-[var(--text-main)]">{lightbox.title}</h4>
              <button
                type="button"
                onClick={() => setLightbox(null)}
                aria-label="Close lightbox"
                className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--theme-color-surface)] hover:text-[var(--text-main)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="rounded-xl bg-white p-3">
              <img
                src={lightbox.src}
                alt={lightbox.title}
                className="mx-auto max-h-[68vh] w-full object-contain"
              />
            </div>
            <p className="mt-3 text-[14px] leading-relaxed text-[var(--text-body)]">
              {lightbox.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

/* ============================================================================
 * 6. Dedicated Full-Page Research Assistant Workspace
 * ============================================================================ */
interface AssistantPageViewProps {
  lang: Language;
  messages: ChatMessage[];
  isThinking: boolean;
  llmConfig: LLMConfig;
  onSendMessage: (text: string) => void;
  onResetChat: () => void;
  onOpenSettings: () => void;
  onNavigateToPaper: (paperId: string) => void;
  onNavigatePage: (page: PageRoute) => void;
}

export const AssistantPageView: React.FC<AssistantPageViewProps> = ({
  lang,
  messages,
  isThinking,
  llmConfig,
  onSendMessage,
  onResetChat,
  onOpenSettings,
  onNavigateToPaper,
}) => {
  const quickStarters =
    lang === 'zh'
      ? [
          'SIM-CDPT（AAAI 2026）的两阶段扩散蒸馏是如何实现跨数据集泛化的？',
          'DriveAudit 的四层评测体系（QTES 与 RPDMS）解决了什么问题？',
          'VAST-Sim 如何结合 Mamba Flow 与 AlpaSim 开展 3D 闭环对抗测试？',
          '介绍一下历届 OnSite 自动驾驶挑战赛开源基线与实车控制器工作。',
        ]
      : [
          'How does SIM-CDPT (AAAI 2026) generalize traffic simulation across Waymax, INTERACTION & OnSite?',
          'Explain the four diagnostic levels, QTES, and RPDMS in DriveAudit.',
          'How does VAST-Sim combine Mamba Flow, GRPO self-play, and AlpaSim 3D?',
          'Summarize Yuhang’s OnSite 2025–2027 open-source baselines and real-vehicle controller.',
        ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)]/70 p-5">
        <div className="font-mono text-[11.5px] font-semibold uppercase tracking-wider text-[var(--theme-color)]">
          {lang === 'zh' ? '推荐深度提问' : 'Suggested Deep-Dive Prompts'}
        </div>
        <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
          {quickStarters.map((q) => (
            <button
              key={q}
              type="button"
              disabled={isThinking}
              onClick={() => onSendMessage(q)}
              className="rounded-xl border border-[var(--theme-divider)] bg-[var(--page-bg)] px-3.5 py-2.5 text-left text-[13.5px] leading-snug text-[var(--text-body)] transition-colors hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      <div className="-mt-8">
        <ResearchAssistantSection
          lang={lang}
          messages={messages}
          isThinking={isThinking}
          llmConfig={llmConfig}
          onSendMessage={onSendMessage}
          onResetChat={onResetChat}
          onOpenSettings={onOpenSettings}
          onJumpToPaper={onNavigateToPaper}
        />
      </div>
    </div>
  );
};
