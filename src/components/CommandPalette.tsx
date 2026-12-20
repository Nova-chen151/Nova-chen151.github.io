import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  X,
  BookOpen,
  FolderGit2,
  Newspaper,
  HeartHandshake,
  PlayCircle,
  Sparkles,
  User,
  FileDown,
  Mail,
  Sun,
  Moon,
  Languages,
  Waypoints,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { Language, PageRoute, ThemeMode } from '../types/academic';
import { publications } from '../data/publications';
import { projects, engineeringItems } from '../data/projects';
import { profile } from '../data/profile';
import { getStrings } from '../data/uiStrings';

interface CommandPaletteProps {
  isOpen: boolean;
  lang: Language;
  theme: ThemeMode;
  onClose: () => void;
  onNavigate: (page: PageRoute, sectionId?: string) => void;
  onOpenCV: () => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

interface SearchAction {
  id: string;
  group: string;
  title: string;
  subtitle: string;
  keywords: string;
  icon: React.FC<{ className?: string }>;
  external?: boolean;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  lang,
  theme,
  onClose,
  onNavigate,
  onOpenCV,
  onToggleLang,
  onToggleTheme,
}) => {
  const t = getStrings(lang);
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const actions = useMemo<SearchAction[]>(() => {
    const gPages = lang === 'zh' ? '页面导航' : 'Pages';
    const gPubs = lang === 'zh' ? '学术论文' : 'Publications';
    const gProj = lang === 'zh' ? '项目与 OnSite 工程' : 'Projects & OnSite';
    const gQuick = lang === 'zh' ? '快捷操作' : 'Quick Actions';

    const list: SearchAction[] = [
      {
        id: 'pg-about',
        group: gPages,
        title: t.nav.about,
        subtitle: lang === 'zh' ? '主页总览与页面目录' : 'Personal homepage overview & directory',
        keywords: 'home about intro bio profile',
        icon: User,
        run: () => onNavigate('about'),
      },
      {
        id: 'pg-pubs',
        group: gPages,
        title: t.nav.publications,
        subtitle: lang === 'zh' ? '按年份与方向浏览全部论文与 BibTeX' : 'Full publication list by year, highlights & BibTeX',
        keywords: 'publications papers aaai iclr bibtex',
        icon: BookOpen,
        run: () => onNavigate('publications'),
      },
      {
        id: 'pg-projects',
        group: gPages,
        title: t.nav.projects,
        subtitle: lang === 'zh' ? '三大研究方向、开源工具与 OnSite 赛道' : 'Research themes, open-source tooling & OnSite tracks',
        keywords: 'projects research themes onsite paperastra latex',
        icon: FolderGit2,
        run: () => onNavigate('projects'),
      },
      {
        id: 'pg-news',
        group: gPages,
        title: t.nav.news,
        subtitle: lang === 'zh' ? '完整学术与竞赛动态时间轴' : 'Full chronological updates & milestones',
        keywords: 'news updates archive timeline',
        icon: Newspaper,
        run: () => onNavigate('news'),
      },
      {
        id: 'pg-service',
        group: gPages,
        title: t.nav.service,
        subtitle: lang === 'zh' ? '教育背景、OnSite 赛事服务与荣誉奖项' : 'Education, OnSite community service & awards',
        keywords: 'service honors awards education scholarship',
        icon: HeartHandshake,
        run: () => onNavigate('service'),
      },
      {
        id: 'pg-demos',
        group: gPages,
        title: t.nav.demos,
        subtitle: lang === 'zh' ? 'SIM-CDPT 闭环演示动图与架构图集' : 'SIM-CDPT closed-loop demo GIF & architecture gallery',
        keywords: 'demos gallery gif video visual figures',
        icon: PlayCircle,
        run: () => onNavigate('demos'),
      },
      {
        id: 'pg-assistant',
        group: gPages,
        title: t.nav.assistant,
        subtitle: lang === 'zh' ? '与学术问答助手深入交流研究细节' : 'Ask questions grounded in papers & OnSite benchmarks',
        keywords: 'ai assistant chat qa questions',
        icon: Sparkles,
        run: () => onNavigate('assistant'),
      },
    ];

    // Publications
    for (const pub of publications) {
      list.push({
        id: `pub-${pub.id}`,
        group: gPubs,
        title: `${pub.shortName} · ${pub.venueShort}`,
        subtitle: pub.title,
        keywords: `${pub.shortName} ${pub.title} ${pub.tags.join(' ')} ${pub.venueShort} ${pub.year}`,
        icon: BookOpen,
        run: () => onNavigate('publications', `pub-detail-${pub.id}`),
      });
    }

    // Projects & OnSite Engineering
    for (const proj of projects) {
      list.push({
        id: `proj-${proj.id}`,
        group: gProj,
        title: proj.name,
        subtitle: proj.tagline[lang],
        keywords: `${proj.name} ${proj.tagline.en} ${proj.tagline.zh}`,
        icon: FolderGit2,
        run: () => onNavigate('projects', 'projects-opensource'),
      });
    }

    for (const eng of engineeringItems) {
      list.push({
        id: `eng-${eng.id}`,
        group: gProj,
        title: `${eng.year} · ${eng.title[lang]}`,
        subtitle: eng.description[lang],
        keywords: `${eng.year} ${eng.tag} ${eng.title.en} ${eng.title.zh}`,
        icon: Waypoints,
        run: () => onNavigate('projects', 'projects-onsite'),
      });
    }

    // Quick Actions
    list.push(
      {
        id: 'act-cv',
        group: gQuick,
        title: t.sidebar.cvBtn,
        subtitle: lang === 'zh' ? '打开 Academic-LaTeX 简历并导出 PDF / .tex' : 'Open Academic-LaTeX CV & export PDF / .tex',
        keywords: 'cv resume pdf latex download export',
        icon: FileDown,
        run: () => onOpenCV(),
      },
      {
        id: 'act-email',
        group: gQuick,
        title: `${t.sidebar.copyEmail}: ${profile.email}`,
        subtitle: lang === 'zh' ? '复制联系邮箱到剪贴板' : 'Copy email address to clipboard',
        keywords: 'email contact mail tongji',
        icon: Mail,
        run: () => {
          void navigator.clipboard?.writeText(profile.email);
        },
      },
      {
        id: 'act-lang',
        group: gQuick,
        title: lang === 'en' ? 'Switch to Chinese (切换到中文)' : 'Switch to English (切换为英文)',
        subtitle: lang === 'en' ? 'Toggle interface language' : '切换双语界面显示',
        keywords: 'language chinese english 中文 英文',
        icon: Languages,
        run: () => onToggleLang(),
      },
      {
        id: 'act-theme',
        group: gQuick,
        title: theme === 'light' ? (lang === 'zh' ? '切换深色模式' : 'Switch to Dark Mode') : (lang === 'zh' ? '切换浅色模式' : 'Switch to Light Mode'),
        subtitle: lang === 'zh' ? '切换明暗主题外观' : 'Toggle light / dark color appearance',
        keywords: 'theme dark light mode 主题 深色 浅色',
        icon: theme === 'light' ? Moon : Sun,
        run: () => onToggleTheme(),
      },
      {
        id: 'act-scholar',
        group: gQuick,
        title: 'Google Scholar',
        subtitle: profile.scholarUrl,
        keywords: 'google scholar citations profile',
        icon: ExternalLink,
        external: true,
        run: () => window.open(profile.scholarUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'act-github',
        group: gQuick,
        title: 'GitHub · Nova-chen151',
        subtitle: profile.githubUrl,
        keywords: 'github code repos nova-chen151',
        icon: ExternalLink,
        external: true,
        run: () => window.open(profile.githubUrl, '_blank', 'noopener,noreferrer'),
      }
    );

    return list;
  }, [lang, theme, t, onNavigate, onOpenCV, onToggleLang, onToggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.subtitle.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q) ||
        a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        const target = filtered[activeIdx];
        onClose();
        target.run();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, activeIdx, onClose]);

  if (!isOpen) return null;

  // Group filtered items preserving order
  const grouped: Array<{ group: string; items: Array<SearchAction & { flatIdx: number }> }> = [];
  filtered.forEach((item, flatIdx) => {
    let bucket = grouped.find((g) => g.group === item.group);
    if (!bucket) {
      bucket = { group: item.group, items: [] };
      grouped.push(bucket);
    }
    bucket.items.push({ ...item, flatIdx });
  });

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-start justify-center bg-slate-950/45 px-4 pt-[11vh] backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="flex max-h-[72vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[var(--theme-divider)] bg-[var(--page-bg)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Header */}
        <div className="flex items-center gap-3 border-b border-[var(--theme-divider)] px-4 py-3.5">
          <Search className="h-4.5 w-4.5 shrink-0 text-[var(--theme-color)]" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'zh'
                ? '搜索论文、研究方向、OnSite 赛道、简历或页面...'
                : 'Search papers, research themes, OnSite tracks, CV, or pages...'
            }
            className="flex-1 bg-transparent text-[15px] text-[var(--text-main)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="rounded-lg p-1 text-[var(--text-muted)] hover:bg-[var(--theme-color-surface)] hover:text-[var(--text-main)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Grouped Results */}
        <div className="flex-1 overflow-y-auto p-2">
          {grouped.length === 0 ? (
            <div className="px-4 py-10 text-center text-[14px] text-[var(--text-muted)]">
              {lang === 'zh' ? '没有找到匹配的结果。' : 'No matching results found.'}
            </div>
          ) : (
            grouped.map((section) => (
              <div key={section.group} className="mb-2 last:mb-0">
                <div className="px-3 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  {section.group}
                </div>
                {section.items.map((item) => {
                  const Icon = item.icon;
                  const isSelected = item.flatIdx === activeIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIdx(item.flatIdx)}
                      onClick={() => {
                        onClose();
                        item.run();
                      }}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors ${
                        isSelected
                          ? 'bg-[var(--theme-color-surface-strong)] text-[var(--theme-color)]'
                          : 'text-[var(--text-main)] hover:bg-[var(--theme-color-surface)]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0 text-[var(--theme-color)]" />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[14px] font-medium text-[var(--text-main)]">
                          {item.title}
                        </div>
                        <div className="truncate text-[12.5px] text-[var(--text-muted)]">
                          {item.subtitle}
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                          isSelected ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            ))
          )}
        </div>

        {/* Keyboard Footer Hint */}
        <div className="flex items-center justify-between border-t border-[var(--theme-divider)] bg-[var(--theme-color-surface-soft)] px-4 py-2 font-mono text-[11.5px] text-[var(--text-muted)]">
          <span>↑↓ {lang === 'zh' ? '选择' : 'Navigate'} · Enter {lang === 'zh' ? '打开' : 'Open'}</span>
          <span>ESC {lang === 'zh' ? '关闭' : 'Close'}</span>
        </div>
      </div>
    </div>
  );
};
