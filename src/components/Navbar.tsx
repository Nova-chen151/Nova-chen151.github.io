import React, { useEffect, useRef, useState } from 'react';
import { Search, Moon, Sun, Menu, X, FileDown } from 'lucide-react';
import { Language, PageRoute, ThemeMode } from '../types/academic';
import { profile } from '../data/profile';
import { getStrings } from '../data/uiStrings';
import { handleGlassPointerMove } from '../lib/glassShine';
import { NovaStarMark } from './NovaStarMark';

interface NavbarProps {
  lang: Language;
  theme: ThemeMode;
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  onOpenCV: () => void;
  onOpenSearch: () => void;
  onToggleLang: () => void;
  onToggleTheme: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  theme,
  currentPage,
  onNavigate,
  onOpenCV,
  onOpenSearch,
  onToggleLang,
  onToggleTheme,
}) => {
  const t = getStrings(lang);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [brandHovered, setBrandHovered] = useState(false);

  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLElement | null>>({});
  const [pillRect, setPillRect] = useState<{ left: number; width: number; visible: boolean }>({
    left: 0,
    width: 0,
    visible: false,
  });

  const navTabs: Array<{ id: PageRoute; label: string; mobileLabel: string }> = [
    { id: 'about', label: lang === 'zh' ? '主页' : t.nav.about, mobileLabel: t.nav.about },
    { id: 'publications', label: lang === 'zh' ? '论文' : t.nav.publications, mobileLabel: t.nav.publications },
    { id: 'projects', label: lang === 'zh' ? '项目' : t.nav.projects, mobileLabel: t.nav.projects },
    { id: 'news', label: lang === 'zh' ? '动态' : t.nav.news, mobileLabel: t.nav.news },
    { id: 'service', label: lang === 'zh' ? '服务' : t.nav.serviceShort, mobileLabel: t.nav.service },
    { id: 'demos', label: lang === 'zh' ? '演示' : t.nav.demosShort, mobileLabel: t.nav.demos },
    { id: 'assistant', label: lang === 'zh' ? '助手' : t.nav.assistant, mobileLabel: t.nav.assistant },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const updatePill = () => {
      const container = navRef.current;
      const activeEl = itemRefs.current[currentPage];
      if (!container || !activeEl) return;
      const cRect = container.getBoundingClientRect();
      const aRect = activeEl.getBoundingClientRect();
      if (aRect.width === 0) return;
      setPillRect({
        left: aRect.left - cRect.left,
        width: aRect.width,
        visible: true,
      });
    };

    const rafId = window.requestAnimationFrame(updatePill);
    window.addEventListener('resize', updatePill);

    let ro: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined' && navRef.current) {
      ro = new ResizeObserver(updatePill);
      ro.observe(navRef.current);
    }

    if (document.fonts && document.fonts.ready) {
      void document.fonts.ready.then(updatePill);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', updatePill);
      ro?.disconnect();
    };
  }, [currentPage, lang]);

  const handleSelectPage = (page: PageRoute) => {
    setMobileOpen(false);
    onNavigate(page);
  };

  return (
    <header
      className={`no-print fixed left-0 top-0 z-40 h-[64px] w-full border-b transition-all duration-300 ${
        scrolled
          ? 'border-[var(--theme-divider)]/75 bg-white/86 shadow-[0_4px_18px_rgba(24,24,24,0.06)] backdrop-blur-md dark:bg-[#111317]/88 dark:shadow-[0_4px_18px_rgba(0,0,0,0.35)]'
          : 'border-transparent bg-white/65 backdrop-blur-md dark:bg-[#111317]/68'
      }`}
    >
      <div className="mx-auto flex h-full max-w-[1220px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
        {/* Original Floating 3D Kinetic Faceted Nova Star + Clean Wordmark -> returns to About */}
        <button
          type="button"
          onClick={() => handleSelectPage('about')}
          onMouseEnter={() => setBrandHovered(true)}
          onMouseLeave={() => setBrandHovered(false)}
          onFocus={() => setBrandHovered(true)}
          onBlur={() => setBrandHovered(false)}
          className="group flex shrink-0 items-center gap-2 text-left"
          aria-label={`${profile.brandName} — home`}
        >
          <NovaStarMark theme={theme} hovered={brandHovered} />
          <span className="brand-wordmark text-[1.02rem] font-semibold tracking-[0.07em]">
            {profile.brandName}
          </span>
        </button>

        {/* Flat Single-Row Liquid-Glass Navigation Capsule (All Views Directly Accessible) */}
        <nav
          ref={navRef}
          onMouseMove={handleGlassPointerMove}
          className="glass-capsule relative hidden items-center gap-0.5 rounded-full p-1 lg:flex"
          aria-label="Primary navigation"
        >
          {pillRect.visible && (
            <span
              aria-hidden="true"
              className="glass-pill-active pointer-events-none absolute bottom-1 top-1 rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
              style={{ left: `${pillRect.left}px`, width: `${pillRect.width}px` }}
            />
          )}

          {navTabs.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => {
                  itemRefs.current[item.id] = el;
                }}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                className={`relative z-10 inline-flex items-center whitespace-nowrap rounded-full px-3 py-1.5 text-[13.5px] transition-colors ${
                  isActive
                    ? 'font-medium text-[var(--text-main)]'
                    : 'font-normal text-[var(--text-body)] hover:text-[var(--theme-color)]'
                }`}
              >
                {item.label}
              </button>
            );
          })}

          <span aria-hidden="true" className="mx-0.5 h-3.5 w-px bg-[var(--theme-divider)]" />

          {/* Direct CV Action */}
          <button
            type="button"
            onClick={onOpenCV}
            className="relative z-10 inline-flex items-center whitespace-nowrap rounded-full px-3 py-1.5 text-[13.5px] font-medium text-[var(--theme-color)] transition-colors hover:text-[var(--theme-color-hover)]"
          >
            {t.nav.cv}
          </button>
        </nav>

        {/* Right Utility Cluster: Ctrl K Search + Language + Theme */}
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenSearch}
            onMouseMove={handleGlassPointerMove}
            title={`${t.nav.search} (Ctrl+K)`}
            aria-label={t.nav.search}
            className="glass-capsule inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[13px] font-medium text-[var(--text-body)] hover:text-[var(--theme-color)]"
          >
            <Search className="h-3.5 w-3.5" />
            <span className="hidden font-mono text-[11.5px] opacity-75 xl:inline">Ctrl K</span>
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            onMouseMove={handleGlassPointerMove}
            className="glass-capsule rounded-full px-3 py-1 text-[13px] font-medium text-[var(--text-body)] hover:text-[var(--theme-color)]"
            title="Switch Language / 切换语言"
          >
            {lang === 'en' ? '中文' : 'EN'}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            onMouseMove={handleGlassPointerMove}
            className="glass-capsule inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-body)] hover:text-[var(--theme-color)]"
            title={theme === 'light' ? 'Dark Mode' : 'Light Mode'}
            aria-label="Toggle color theme"
          >
            {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-body)] hover:bg-[var(--theme-color-surface)] lg:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="border-b border-[var(--theme-divider)] bg-[var(--page-bg)] px-5 py-3 shadow-md lg:hidden">
          <div className="flex flex-col gap-1">
            {navTabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectPage(item.id)}
                className={`rounded-lg px-3 py-2 text-left text-[15px] font-medium ${
                  currentPage === item.id
                    ? 'bg-[var(--theme-color-surface-strong)] text-[var(--theme-color)]'
                    : 'text-[var(--text-body)] hover:bg-[var(--theme-color-surface)]'
                }`}
              >
                {item.mobileLabel}
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCV();
              }}
              className="mt-1 flex items-center gap-2 border-t border-[var(--theme-divider)] px-3 pb-1 pt-2.5 text-left text-[14.5px] font-medium text-[var(--theme-color)] hover:bg-[var(--theme-color-surface)]"
            >
              <FileDown className="h-4 w-4" />
              <span>{t.sidebar.cvBtn}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
