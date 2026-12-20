import React, { useEffect, useState } from 'react';
import {
  Mail,
  Github,
  GraduationCap,
  Building2,
  Globe,
  MapPin,
  Check,
  Sparkles,
  FileDown,
  User,
  Newspaper,
  BookOpen,
  FolderGit2,
  Waypoints,
  Award,
  Layers,
  HeartHandshake,
  PlayCircle,
  Calendar,
  List,
  ArrowLeft,
} from 'lucide-react';
import { Language, PageRoute, TocItem } from '../types/academic';
import { profile } from '../data/profile';
import { getStrings } from '../data/uiStrings';
import { VisitorMapWidget } from './VisitorMapWidget';

interface ProfileSidebarProps {
  lang: Language;
  currentPage: PageRoute;
  tocItems: TocItem[];
  onNavigatePage: (page: PageRoute) => void;
  onOpenAssistant: () => void;
  onOpenCV: () => void;
}

const TocIcon: React.FC<{ kind?: TocItem['icon'] }> = ({ kind }) => {
  const cls = 'h-[13.5px] w-[13.5px] shrink-0 stroke-[1.8] opacity-80';
  switch (kind) {
    case 'about':
      return <User className={cls} />;
    case 'news':
      return <Newspaper className={cls} />;
    case 'publications':
      return <BookOpen className={cls} />;
    case 'projects':
      return <FolderGit2 className={cls} />;
    case 'engineering':
      return <Waypoints className={cls} />;
    case 'background':
      return <Award className={cls} />;
    case 'assistant':
      return <Sparkles className={cls} />;
    case 'theme':
      return <Layers className={cls} />;
    case 'service':
      return <HeartHandshake className={cls} />;
    case 'demo':
      return <PlayCircle className={cls} />;
    case 'calendar':
      return <Calendar className={cls} />;
    default:
      return <List className={cls} />;
  }
};

export const ProfileSidebar: React.FC<ProfileSidebarProps> = ({
  lang,
  currentPage,
  tocItems,
  onNavigatePage,
  onOpenAssistant,
  onOpenCV,
}) => {
  const t = getStrings(lang);
  const [emailCopied, setEmailCopied] = useState(false);
  const [activeId, setActiveId] = useState<string>(tocItems[0]?.id || '');

  useEffect(() => {
    setActiveId(tocItems[0]?.id || '');
  }, [currentPage, tocItems]);

  useEffect(() => {
    if (tocItems.length === 0) return;

    const onScroll = () => {
      const scrollPos = window.scrollY + 150;
      let current = tocItems[0].id;
      for (const item of tocItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollPos) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [tocItems]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleJumpSection = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside className="w-full shrink-0 lg:sticky lg:top-[76px] lg:w-[258px] lg:self-start">
      <div className="flex flex-col items-center text-center">
        {/* Clean Circular Portrait */}
        <button
          type="button"
          onClick={() => onNavigatePage('about')}
          className="group h-[144px] w-[144px] overflow-hidden rounded-full border-2 border-[var(--page-bg)] bg-[var(--theme-color-surface)] ring-1 ring-[var(--theme-divider)] shadow-[0_8px_22px_rgba(24,24,24,0.08)] transition-transform duration-300 hover:-translate-y-0.5"
          title={profile.name[lang]}
        >
          <img
            src={profile.avatar}
            alt={profile.name[lang]}
            className="h-full w-full rounded-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </button>

        {/* Name & Title */}
        <h1 className="mt-2.5 text-[1.38rem] font-semibold tracking-tight text-[var(--text-main)]">
          {profile.name[lang]}
        </h1>
        <p className="mt-0.5 text-[13.5px] text-[var(--text-body)]">
          {profile.title[lang]}
        </p>

        {/* Clean Vertical Academic Info & Social Link List (No Circular Icon Clutter) */}
        <ul className="mt-3 w-full max-w-[242px] space-y-0.5 text-left text-[13px]">
          <li className="flex items-center gap-2.5 px-1.5 py-[2.5px] text-[var(--text-body)]">
            <MapPin className="h-[14.5px] w-[14.5px] shrink-0 text-[var(--text-muted)]" />
            <span>{lang === 'zh' ? '中国 · 上海' : 'Shanghai, China'}</span>
          </li>

          <li>
            <a
              href={profile.topsLabUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2.5 rounded-md px-1.5 py-[2.5px] text-[var(--text-body)] transition-colors hover:bg-[var(--theme-color-surface)]/75 hover:text-[var(--theme-color)]"
            >
              <Building2 className="h-[14.5px] w-[14.5px] shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--theme-color)]" />
              <span className="truncate group-hover:underline group-hover:underline-offset-2">
                {lang === 'zh' ? '同济大学 TOPS 课题组' : 'TOPS Research Group'}
              </span>
            </a>
          </li>

          <li>
            <button
              type="button"
              onClick={handleCopyEmail}
              title={emailCopied ? t.sidebar.emailCopied : `${t.sidebar.copyEmail}: ${profile.email}`}
              className="group flex w-full items-center gap-2.5 rounded-md px-1.5 py-[2.5px] text-left text-[var(--text-body)] transition-colors hover:bg-[var(--theme-color-surface)]/75 hover:text-[var(--theme-color)]"
            >
              {emailCopied ? (
                <Check className="h-[14.5px] w-[14.5px] shrink-0 text-[var(--theme-color)]" />
              ) : (
                <Mail className="h-[14.5px] w-[14.5px] shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--theme-color)]" />
              )}
              <span className="truncate group-hover:underline group-hover:underline-offset-2">
                {emailCopied
                  ? `${t.sidebar.emailCopied}`
                  : lang === 'zh'
                    ? '电子邮箱'
                    : 'Email'}
              </span>
            </button>
          </li>

          <li>
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2.5 rounded-md px-1.5 py-[2.5px] text-[var(--text-body)] transition-colors hover:bg-[var(--theme-color-surface)]/75 hover:text-[var(--theme-color)]"
            >
              <Github className="h-[14.5px] w-[14.5px] shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--theme-color)]" />
              <span className="group-hover:underline group-hover:underline-offset-2">GitHub</span>
            </a>
          </li>

          <li>
            <a
              href={profile.scholarUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2.5 rounded-md px-1.5 py-[2.5px] text-[var(--text-body)] transition-colors hover:bg-[var(--theme-color-surface)]/75 hover:text-[var(--theme-color)]"
            >
              <GraduationCap className="h-[15px] w-[15px] shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--theme-color)]" />
              <span className="group-hover:underline group-hover:underline-offset-2">
                Google Scholar
              </span>
            </a>
          </li>

          <li>
            <a
              href={profile.topsProfileUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2.5 rounded-md px-1.5 py-[2.5px] text-[var(--text-body)] transition-colors hover:bg-[var(--theme-color-surface)]/75 hover:text-[var(--theme-color)]"
            >
              <Globe className="h-[14.5px] w-[14.5px] shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--theme-color)]" />
              <span className="group-hover:underline group-hover:underline-offset-2">
                {lang === 'zh' ? '课题组个人主页' : 'TOPS Homepage'}
              </span>
            </a>
          </li>
        </ul>

        {/* Clean Action Buttons: Academic-LaTeX CV + Research Assistant */}
        <div className="mt-2.5 flex w-full max-w-[242px] flex-col gap-1.5">
          <button
            type="button"
            onClick={onOpenCV}
            className="sidebar-action-primary inline-flex w-full items-center justify-center gap-2 rounded-xl px-3.5 py-1.5 text-[13px]"
          >
            <FileDown className="h-3.5 w-3.5" />
            <span>{t.sidebar.cvBtn}</span>
          </button>

          <button
            type="button"
            onClick={onOpenAssistant}
            className="sidebar-action-btn inline-flex w-full items-center justify-center gap-2 rounded-xl px-3.5 py-1.5 text-[13px]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[var(--theme-color)]" />
            <span>{t.sidebar.askAiBtn}</span>
          </button>
        </div>

        {/* Sticky On-Page Table of Contents / Directory (Right Underneath Personal Intro) */}
        {tocItems.length > 0 && (
          <nav
            aria-label={t.nav.tocTitle}
            className="mt-3.5 hidden w-full max-w-[242px] border-t border-[var(--theme-divider)] pt-3 text-left lg:block"
          >
            <div className="mb-1.5 flex items-center justify-between px-2">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                {t.nav.tocTitle}
              </span>
              {currentPage !== 'about' && (
                <button
                  type="button"
                  onClick={() => onNavigatePage('about')}
                  className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--theme-color)] hover:underline"
                >
                  <ArrowLeft className="h-3 w-3" />
                  <span>{t.nav.about}</span>
                </button>
              )}
            </div>

            <ul className="relative space-y-0.5 border-l border-[var(--theme-divider)] pl-2.5">
              {tocItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id} className="relative">
                    {/* Crisp active indicator pill on left rail */}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute -left-[11.5px] top-1/2 h-3.5 w-[2.5px] -translate-y-1/2 rounded-full bg-[var(--theme-color)]"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => handleJumpSection(item.id)}
                      className={`flex w-full items-center gap-2 rounded-lg px-2 py-1 text-left text-[13px] transition-all ${
                        isActive
                          ? 'bg-[var(--theme-color-surface-strong)]/80 font-semibold text-[var(--theme-color)]'
                          : 'font-normal text-[var(--text-body)] hover:bg-[var(--theme-color-surface)] hover:text-[var(--text-main)]'
                      }`}
                    >
                      <TocIcon kind={item.icon} />
                      <span className="truncate">{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}

        {/* Compact Theme-Adaptive 3D Visitor Earth Globe Underneath Directory */}
        <div className="mt-3 w-full max-w-[242px] border-t border-[var(--theme-divider)] pt-3 text-left">
          <VisitorMapWidget lang={lang} variant="sidebar" />
        </div>
      </div>
    </aside>
  );
};
