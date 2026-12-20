import React, { useMemo, useState } from 'react';
import {
  FileText,
  Github,
  Globe,
  Trophy,
  Newspaper,
  Quote,
  Eye,
  Sparkles,
  Check,
  GraduationCap,
  ArrowUpRight,
} from 'lucide-react';
import { Language, LinkItem, Publication } from '../types/academic';
import { publications } from '../data/publications';
import { profile } from '../data/profile';
import { getStrings } from '../data/uiStrings';
import { PublicationCardMedia, PublicationPreviewModal } from './PublicationMediaShowcase';

interface PublicationsSectionProps {
  lang: Language;
  onAskAboutPaper: (pub: Publication) => void;
  onViewAllPublications?: () => void;
}

const LinkIcon: React.FC<{ kind?: LinkItem['kind'] }> = ({ kind }) => {
  switch (kind) {
    case 'paper':
      return <FileText className="h-3.5 w-3.5" />;
    case 'code':
      return <Github className="h-3.5 w-3.5" />;
    case 'leaderboard':
      return <Trophy className="h-3.5 w-3.5" />;
    case 'news':
      return <Newspaper className="h-3.5 w-3.5" />;
    default:
      return <Globe className="h-3.5 w-3.5" />;
  }
};

/**
 * Selected Publications section on the About (Home) page:
 * - Shows ONLY published / accepted papers (!pub.isPreprint)
 * - Left: Clean single/dual live animated demo (dual GIFs for SIM-CDPT, pure 6-camera video for DriveAudit)
 * - Right: Always-visible concise summary, tags & actions; clicking Preview opens the Overview Framework modal
 */
export const PublicationsSection: React.FC<PublicationsSectionProps> = ({
  lang,
  onAskAboutPaper,
  onViewAllPublications,
}) => {
  const t = getStrings(lang);
  const [previewPub, setPreviewPub] = useState<Publication | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedPubs = useMemo(
    () => publications.filter((p) => Boolean(p.selected)),
    []
  );

  const handleCopyBibtex = async (pub: Publication) => {
    if (!pub.bibtex) return;
    try {
      await navigator.clipboard.writeText(pub.bibtex);
      setCopiedId(pub.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // ignore clipboard restriction
    }
  };

  return (
    <section id="publications" className="mt-14 scroll-mt-24">
      {/* Header Row: Selected Publications + All publications + Google Scholar */}
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <h2 className="section-heading">{t.sections.selectedPublications}</h2>
        <div className="flex flex-wrap items-center gap-4">
          {onViewAllPublications && (
            <button
              type="button"
              onClick={onViewAllPublications}
              className="text-[13.5px] font-medium text-[var(--theme-color)] underline decoration-[var(--theme-color)]/50 underline-offset-4 transition-colors hover:text-[var(--theme-color-hover)] hover:decoration-current"
            >
              {t.sections.allPublications} ({publications.length})
            </button>
          )}
          <a
            href={profile.scholarUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--theme-color)] underline-offset-4 hover:text-[var(--theme-color-hover)] hover:underline"
          >
            <GraduationCap className="h-4 w-4" />
            <span>{t.pub.googleScholar}</span>
            <ArrowUpRight className="arrow-nudge h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Author Contribution & Lead Paper Legend */}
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

      {/* Clean Editorial Published Paper Rows */}
      <div className="mt-5 divide-y divide-[var(--theme-divider)] border-y border-[var(--theme-divider)]">
        {selectedPubs.map((pub) => (
          <article
            key={pub.id}
            id={`paper-${pub.id}`}
            className="interactive-row group -mx-3 px-3 py-5"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
              {/* Left: Single / Dual Live Demo */}
              <PublicationCardMedia
                pub={pub}
                lang={lang}
                onOpenPreview={() => setPreviewPub(pub)}
              />

              {/* Right: Ultra-Clean Compact Metadata, Tags & Pill Actions (Full summary & overview in Preview modal) */}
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
                    className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[12px] font-semibold leading-tight ${
                      pub.isPreprint
                        ? 'bg-slate-400/90 text-white dark:bg-slate-600'
                        : 'bg-[var(--theme-color)] text-white dark:text-[#0e141b]'
                    }`}
                  >
                    {pub.venueShort}
                  </span>
                  {pub.venueBadge && (
                    <span className="inline-flex items-center rounded-full border border-[var(--theme-color-pale)] bg-[var(--theme-color-surface-soft)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--theme-color)]">
                      {pub.venueBadge}
                    </span>
                  )}
                </div>

                <h3 className="mt-2 text-[17.5px] font-semibold leading-snug tracking-tight text-[var(--text-main)]">
                  <button
                    type="button"
                    onClick={() => setPreviewPub(pub)}
                    className="text-left transition-colors hover:text-[var(--theme-color)]"
                  >
                    <span className="title-underline">{pub.title}</span>
                  </button>
                </h3>

                <p className="mt-1.5 text-[14px] leading-relaxed text-[var(--text-muted)]">
                  {pub.authors.map((author, idx) => {
                    const isSelf = author.includes(profile.authorHighlight);
                    return (
                      <React.Fragment key={author}>
                        <span className={isSelf ? 'font-semibold text-[var(--text-main)]' : ''}>
                          {author}
                        </span>
                        {idx < pub.authors.length - 1 ? ', ' : ''}
                      </React.Fragment>
                    );
                  })}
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
                      <LinkIcon kind={link.kind} />
                      <span>{link.label}</span>
                    </a>
                  ))}

                  {pub.bibtex && (
                    <button
                      type="button"
                      onClick={() => handleCopyBibtex(pub)}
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
                    className="pill-btn inline-flex items-center gap-1.5 rounded-full bg-[var(--theme-color-surface)] px-3 py-1 text-[13px] font-semibold text-[var(--theme-color)] hover:bg-[var(--theme-color-surface-strong)] hover:text-[var(--theme-color-hover)]"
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

      {/* Overview Framework & Detailed Explanation Preview Modal */}
      <PublicationPreviewModal
        pub={previewPub}
        lang={lang}
        onClose={() => setPreviewPub(null)}
        onAskAboutPaper={onAskAboutPaper}
      />
    </section>
  );
};
