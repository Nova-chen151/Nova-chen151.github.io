import React, { useState } from 'react';
import {
  X,
  Check,
  Copy,
  Sparkles,
  FileText,
  Github,
  Globe,
  Trophy,
  Newspaper,
  BookOpen,
  Database,
} from 'lucide-react';
import { Language, LinkItem, Publication } from '../types/academic';
import { getStrings } from '../data/uiStrings';

const ModalLinkIcon: React.FC<{ kind?: LinkItem['kind'] }> = ({ kind }) => {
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
    default:
      return <Globe className="h-3.5 w-3.5" />;
  }
};

interface PublicationCardMediaProps {
  pub: Publication;
  lang: Language;
  onOpenPreview: () => void;
}

/**
 * Clean single/dual live animated demo frame for publication cards:
 * - SIM-CDPT: two side-by-side animated closed-loop GIFs
 * - DriveAudit: pure 6-camera looping MP4 video (no BEV)
 * - VAST-Sim / TrajBridge: crisp single looping demo GIF
 * Clicking opens the detailed Overview Framework Preview modal.
 */
export const PublicationCardMedia: React.FC<PublicationCardMediaProps> = ({
  pub,
  lang,
  onOpenPreview,
}) => {
  const t = getStrings(lang);
  const demo = pub.heroDemo;
  const items = demo?.items ?? [];
  const isDual = demo?.layout === 'dual' && items.length >= 2;
  const isDark = Boolean(demo?.darkSurface);
  const firstItem = items[0];
  const isStaticOverview = !isDual && (!firstItem || firstItem.kind === 'image');
  // Edge-to-edge natural aspect for wide videos/dark GIFs (eliminates black letterbox bars);
  // generous fixed height for dual squares, 16:10 GIFs, and static paper overview figures.
  const isNaturalFlush = !isDual && firstItem && (firstItem.kind === 'video' || (firstItem.kind === 'gif' && isDark));

  return (
    <button
      type="button"
      onClick={onOpenPreview}
      title={t.pub.preview}
      className={`group/demo relative block w-full shrink-0 overflow-hidden rounded-xl border border-[var(--theme-divider)] shadow-[0_3px_14px_rgba(24,24,24,0.06)] transition-all duration-300 hover:border-[var(--theme-color-border)] sm:w-[336px] ${
        isNaturalFlush
          ? isDark
            ? 'bg-[#0b111c]'
            : 'bg-white'
          : isDual
            ? 'h-[172px] bg-white'
            : isStaticOverview
              ? 'h-[184px] bg-white'
              : 'h-[188px] bg-white'
      }`}
    >
      {isDual ? (
        <div className="grid h-full w-full grid-cols-2 gap-[2px] bg-[var(--theme-divider)]">
          {items.slice(0, 2).map((item) => (
            <div
              key={item.id}
              className="relative flex h-full w-full items-center justify-center overflow-hidden bg-white"
            >
              {item.kind === 'video' ? (
                <video
                  src={item.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="h-full w-full object-cover"
                />
              ) : (
                <img
                  src={item.src}
                  alt={`${pub.shortName} — ${item.label[lang]}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover/demo:scale-[1.03]"
                />
              )}
            </div>
          ))}
        </div>
      ) : firstItem ? (
        isNaturalFlush ? (
          firstItem.kind === 'video' ? (
            <video
              src={firstItem.src}
              autoPlay
              loop
              muted
              playsInline
              className="block h-auto w-full"
            />
          ) : (
            <img
              src={firstItem.src}
              alt={`${pub.shortName} — ${firstItem.label[lang]}`}
              loading="lazy"
              className="block h-auto w-full transition-transform duration-300 group-hover/demo:scale-[1.02]"
            />
          )
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <img
              src={firstItem.src}
              alt={`${pub.shortName} — ${firstItem.label[lang]}`}
              loading="lazy"
              className={`h-full w-full transition-transform duration-300 group-hover/demo:scale-[1.02] ${
                firstItem.kind === 'image' ? 'object-contain p-2' : 'object-cover'
              }`}
            />
          </div>
        )
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-white p-2">
          <img
            src={pub.image}
            alt={pub.title}
            loading="lazy"
            className="h-full w-full object-contain"
          />
        </div>
      )}

      <span className="pointer-events-none absolute bottom-2 right-2 rounded-full bg-[#181818]/78 px-2.5 py-0.5 text-[11.5px] font-medium text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover/demo:opacity-100">
        {t.pub.preview}
      </span>
    </button>
  );
};

interface PublicationPreviewModalProps {
  pub: Publication | null;
  lang: Language;
  onClose: () => void;
  onAskAboutPaper: (pub: Publication) => void;
}

/**
 * Spacious Preview Modal displaying the paper's Overview / Framework diagram,
 * full method & highlight breakdown, datasets, BibTeX copy, and links.
 */
export const PublicationPreviewModal: React.FC<PublicationPreviewModalProps> = ({
  pub,
  lang,
  onClose,
  onAskAboutPaper,
}) => {
  const t = getStrings(lang);
  const [copied, setCopied] = useState(false);

  if (!pub) return null;

  const handleCopyBib = async () => {
    if (!pub.bibtex) return;
    try {
      await navigator.clipboard.writeText(pub.bibtex);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restriction
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[var(--theme-divider)] bg-[var(--page-bg)] p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-3 py-0.5 text-[12.5px] font-semibold ${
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
              <span className="text-[13px] text-[var(--text-muted)]">{pub.venueFull}</span>
            </div>
            <h3 className="mt-2 text-xl font-semibold leading-snug text-[var(--text-main)]">
              {pub.title}
            </h3>
            <p className="mt-1 text-[14px] text-[var(--text-muted)]">
              {pub.authors.join(', ')}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close paper preview"
            className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--theme-color-surface)] hover:text-[var(--text-main)]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Overview / Framework Figure */}
        <div className="mt-5 overflow-hidden rounded-xl border border-[var(--theme-divider)] bg-white p-3">
          <div className="mb-2 flex items-center justify-between px-1">
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#174b78]">
              {lang === 'zh' ? '框架概览 · Method Overview' : 'Method Overview · Framework'}
            </span>
          </div>
          <img
            src={pub.image}
            alt={`${pub.shortName} Overview Framework`}
            className="mx-auto max-h-[400px] w-full object-contain"
          />
        </div>

        {/* Detailed Method Explanation, Highlights & Datasets */}
        <div className="mt-5 space-y-3">
          <h4 className="text-[15px] font-semibold text-[var(--theme-color)]">
            {t.pub.abstractTitle}
          </h4>
          <p className="text-[14.5px] leading-relaxed text-[var(--text-body)]">
            {pub.summary[lang]}
          </p>
          <p className="text-[14px] leading-relaxed text-[var(--text-body)]">
            {pub.aiNotes.method[lang]}
          </p>
          <ul className="list-disc space-y-1.5 pl-5 text-[14px] leading-relaxed text-[var(--text-body)]">
            {pub.highlights[lang].map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[13px] text-[var(--text-muted)]">
            <Database className="h-3.5 w-3.5 shrink-0 text-[var(--theme-color)]" />
            <span>{pub.aiNotes.datasets}</span>
          </div>
        </div>

        {/* BibTeX Citation */}
        {pub.bibtex && (
          <div className="mt-5">
            <div className="mb-1.5 flex items-center justify-between">
              <h4 className="text-[14.5px] font-semibold text-[var(--theme-color)]">
                {t.pub.bibtexTitle}
              </h4>
              <button
                type="button"
                onClick={handleCopyBib}
                className="pill-btn inline-flex items-center gap-1.5 rounded-lg bg-[var(--theme-color-surface)] px-3 py-1 text-[13px] font-semibold text-[var(--theme-color)] hover:bg-[var(--theme-color-surface-strong)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>{t.pub.copiedBib}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{t.pub.copyBib}</span>
                  </>
                )}
              </button>
            </div>
            <pre className="overflow-x-auto rounded-xl border border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)] p-3.5 font-mono text-[13px] leading-relaxed text-[var(--text-body)]">
              {pub.bibtex}
            </pre>
          </div>
        )}

        {/* Footer Actions */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--theme-divider)] pt-4">
          <div className="flex flex-wrap gap-2">
            {pub.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="pill-btn inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-divider)] px-3.5 py-1.5 text-[13.5px] font-medium text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
              >
                <ModalLinkIcon kind={link.kind} />
                <span>{link.label}</span>
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              const target = pub;
              onClose();
              onAskAboutPaper(target);
            }}
            className="pill-btn inline-flex items-center gap-1.5 rounded-full bg-[var(--theme-color)] px-4 py-1.5 text-[13.5px] font-semibold text-white hover:bg-[var(--theme-color-hover)] dark:text-[#0e141b]"
          >
            <Sparkles className="h-4 w-4" />
            <span>{t.pub.ask}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
