import React, { useState } from 'react';
import {
  Star,
  ExternalLink,
  Github,
  Globe,
  Trophy,
  FileText,
  BookOpen,
  Newspaper,
  GraduationCap,
  Award,
  Eye,
  X,
} from 'lucide-react';
import { Language, LinkItem, ProjectItem } from '../types/academic';
import { projects, engineeringItems } from '../data/projects';
import { profile } from '../data/profile';
import { getStrings } from '../data/uiStrings';

interface ProjectsAndEngineeringProps {
  lang: Language;
}

const SmallLinkIcon: React.FC<{ kind?: LinkItem['kind'] }> = ({ kind }) => {
  switch (kind) {
    case 'code':
      return <Github className="h-3.5 w-3.5" />;
    case 'project':
      return <Globe className="h-3.5 w-3.5" />;
    case 'leaderboard':
      return <Trophy className="h-3.5 w-3.5" />;
    case 'paper':
      return <FileText className="h-3.5 w-3.5" />;
    case 'docs':
      return <BookOpen className="h-3.5 w-3.5" />;
    case 'news':
      return <Newspaper className="h-3.5 w-3.5" />;
    default:
      return <ExternalLink className="h-3.5 w-3.5" />;
  }
};

/**
 * Editorial Horizontal Project Showcase matching the Selected Publications layout:
 * - Left: 292×160 rounded live video (PaperASTRA) or real compiled PDF preview (Tongji LaTeX)
 * - Right: Category & Stars badges, clickable title, crisp tagline, single-row tags & pill actions
 * - Clicking the thumbnail or Preview opens a spacious modal with full controls / high-res PDF view
 */
export const ProjectShowcaseList: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = getStrings(lang);
  const [previewProject, setPreviewProject] = useState<ProjectItem | null>(null);

  return (
    <>
      <div className="divide-y divide-[var(--theme-divider)] border-y border-[var(--theme-divider)]">
        {projects.map((proj) => {
          const primaryHref = proj.links[0]?.href;
          return (
            <article key={proj.id} className="interactive-row group -mx-3 px-3 py-5">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                {/* Left: 336px Live Video, Crisp Framed Preview, or Background-Free PDF Sheets */}
                <button
                  type="button"
                  onClick={() => setPreviewProject(proj)}
                  title={t.pub.preview}
                  className={`group/demo relative block w-full shrink-0 overflow-hidden transition-all duration-300 sm:w-[336px] ${
                    proj.video
                      ? 'aspect-[16/9] rounded-xl border border-[var(--theme-divider)] bg-[#0b111c] shadow-[0_3px_14px_rgba(24,24,24,0.06)] hover:border-[var(--theme-color-border)]'
                      : proj.frameless
                        ? 'rounded-xl bg-transparent'
                        : 'rounded-xl border border-[var(--theme-divider)] bg-white shadow-[0_3px_14px_rgba(24,24,24,0.06)] hover:border-[var(--theme-color-border)]'
                  }`}
                >
                  {proj.video ? (
                    <video
                      src={proj.video}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="h-full w-full object-cover"
                    />
                  ) : proj.image ? (
                    <img
                      src={proj.image}
                      alt={proj.name}
                      loading="lazy"
                      className="block h-auto w-full transition-transform duration-300 group-hover/demo:scale-[1.02]"
                    />
                  ) : null}

                  <span className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-[#181818]/78 px-2.5 py-0.5 text-[11.5px] font-medium text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover/demo:opacity-100">
                    {t.pub.preview}
                  </span>
                </button>

                {/* Right: Category & Stars, Title, Tagline, Single-Row Tags & Action Pills */}
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center rounded-full bg-[var(--theme-color)] px-2.5 py-0.5 text-[12px] font-semibold leading-tight text-white dark:text-[#0e141b]">
                      {proj.category[lang]}
                    </span>
                    {proj.stars && (
                      <span className="inline-flex items-center gap-1 rounded-full border border-[var(--theme-color-pale)] bg-[var(--theme-color-surface-soft)] px-2.5 py-0.5 font-mono text-[11.5px] font-semibold leading-tight text-[var(--theme-color)]">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span>{proj.stars}</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-1.5 text-[16.5px] font-semibold leading-snug tracking-tight text-[var(--text-main)]">
                    {primaryHref ? (
                      <a
                        href={primaryHref}
                        target="_blank"
                        rel="noreferrer"
                        className="transition-colors hover:text-[var(--theme-color)] hover:underline hover:decoration-[var(--theme-color)]/50 hover:underline-offset-4"
                      >
                        {proj.name}
                      </a>
                    ) : (
                      proj.name
                    )}
                  </h3>

                  <p className="mt-1 text-[13.5px] leading-snug text-[var(--text-body)]">
                    {proj.tagline[lang]}
                  </p>

                  {proj.tags && proj.tags.length > 0 && (
                    <div className="mt-2 flex flex-nowrap items-center gap-1.5 overflow-hidden">
                      {proj.tags.map((tag) => (
                        <span
                          key={tag}
                          className="shrink-0 whitespace-nowrap rounded-md bg-[var(--theme-color-surface)] px-2 py-0.5 text-[11.5px] font-medium text-[var(--text-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    {proj.links.map((link) => (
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

                    <button
                      type="button"
                      onClick={() => setPreviewProject(proj)}
                      className="pill-btn inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-3 py-1 text-[12.5px] font-medium text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>{t.pub.preview}</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Spacious Project Preview Modal (Video Player or High-Res PDF Preview) */}
      {previewProject && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-xs"
          onClick={() => setPreviewProject(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--theme-divider)] bg-[var(--page-bg)] p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-[var(--theme-color)] px-3 py-0.5 text-[12px] font-semibold text-white dark:text-[#0e141b]">
                    {previewProject.category[lang]}
                  </span>
                  {previewProject.stars && (
                    <span className="inline-flex items-center gap-1 rounded-full border border-[var(--theme-color-pale)] bg-[var(--theme-color-surface-soft)] px-2.5 py-0.5 font-mono text-[12px] font-semibold text-[var(--theme-color)]">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span>{previewProject.stars} Stars</span>
                    </span>
                  )}
                </div>
                <h3 className="mt-2 text-xl font-semibold text-[var(--text-main)]">
                  {previewProject.name}
                </h3>
                <p className="mt-0.5 text-[14px] text-[var(--text-muted)]">
                  {previewProject.tagline[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Close project preview"
                className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--theme-color-surface)] hover:text-[var(--text-main)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              className={`mt-5 overflow-hidden rounded-xl ${
                previewProject.video
                  ? 'border border-[var(--theme-divider)] bg-[#0b111c]'
                  : previewProject.frameless
                    ? 'bg-transparent py-1'
                    : 'border border-[var(--theme-divider)] bg-white'
              }`}
            >
              {previewProject.video ? (
                <video
                  src={previewProject.video}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="mx-auto max-h-[420px] w-full object-contain"
                />
              ) : previewProject.image ? (
                <img
                  src={previewProject.image}
                  alt={previewProject.name}
                  className="mx-auto max-h-[460px] w-full rounded-lg object-contain"
                />
              ) : null}
            </div>

            <p className="mt-4 text-[14.5px] leading-relaxed text-[var(--text-body)]">
              {previewProject.description[lang]}
            </p>

            <div className="mt-5 flex flex-wrap gap-2 border-t border-[var(--theme-divider)] pt-4">
              {previewProject.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="pill-btn inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-divider)] px-3.5 py-1.5 text-[13.5px] font-medium text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
                >
                  <SmallLinkIcon kind={link.kind} />
                  <span>{link.label}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export const ProjectsAndEngineering: React.FC<ProjectsAndEngineeringProps> = ({ lang }) => {
  const t = getStrings(lang);

  return (
    <>
      {/* Open-Source Projects (Selected Publications Editorial Row Style) */}
      <section id="projects" className="mt-14 scroll-mt-24">
        <div className="mb-4">
          <h2 className="section-heading">{t.sections.projects}</h2>
          <p className="mt-1 text-[14.5px] text-[var(--text-muted)]">
            {lang === 'zh'
              ? '开源科研工具链与同济学术排版模板。'
              : 'Open-source research tooling and academic templates.'}
          </p>
        </div>

        <ProjectShowcaseList lang={lang} />
      </section>

      {/* Engineering & Benchmarks (OnSite) */}
      <section id="engineering" className="mt-14 scroll-mt-24">
        <div className="mb-3">
          <h2 className="section-heading">{t.sections.engineering}</h2>
          <p className="mt-1 text-[14.5px] text-[var(--text-muted)]">
            {lang === 'zh'
              ? '持续维护多届 OnSite 自动驾驶挑战赛官方基线、评测套件、实车虚实融合控制器与榜单。'
              : 'Official baselines, evaluation suites, real-vehicle controllers, and leaderboards across the OnSite Challenges.'}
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
                <span className="font-mono text-[12px] text-[var(--text-muted)]">
                  {item.tag}
                </span>
              </div>
              <h3 className="mt-1.5 text-[16.5px] font-semibold leading-snug text-[var(--text-main)]">
                {item.title[lang]}
              </h3>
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

      {/* Education & Honors */}
      <section id="background" className="mt-14 scroll-mt-24">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {/* Education */}
          <div>
            <h2 className="mb-4 flex items-center gap-2 text-[22px] font-medium tracking-tight text-[var(--text-main)]">
              <GraduationCap className="h-5 w-5 text-[var(--theme-color)]" />
              <span>{t.background.education}</span>
            </h2>
            <div className="space-y-4 border-l-2 border-[var(--theme-color-pale)] pl-4">
              {profile.education.map((edu, idx) => (
                <div key={idx}>
                  <div className="font-mono text-[12.5px] font-medium text-[var(--theme-color)]">
                    {edu.period}
                  </div>
                  <div className="mt-0.5 text-[15px] font-semibold text-[var(--text-main)]">
                    {edu.degree[lang]}
                  </div>
                  <div className="text-[14px] text-[var(--text-body)]">
                    {edu.institution[lang]}
                  </div>
                  {edu.detail && (
                    <p className="mt-1 text-[13.5px] leading-relaxed text-[var(--text-muted)]">
                      {edu.detail[lang]}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Honors */}
          <div>
            <h2 className="mb-4 flex items-center gap-2 text-[22px] font-medium tracking-tight text-[var(--text-main)]">
              <Award className="h-5 w-5 text-[var(--theme-color)]" />
              <span>{t.background.honors}</span>
            </h2>
            <ul className="space-y-3 text-[14.5px] leading-relaxed text-[var(--text-body)]">
              {profile.honors.map((honor, idx) => (
                <li key={idx} className="flex items-baseline gap-3">
                  <span className="shrink-0 font-mono text-[13px] font-medium text-[var(--theme-color)]">
                    {honor.year}
                  </span>
                  <span>{honor.title[lang]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};
