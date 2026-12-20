import { useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  ChatMessage,
  Language,
  LLMConfig,
  PageRoute,
  Publication,
  ThemeMode,
  TocItem,
} from './types/academic';
import { siteConfig } from './data/siteConfig';
import { getStrings } from './data/uiStrings';
import { queryResearchAssistant } from './lib/aiTwinEngine';
import { handleGlassPointerMove } from './lib/glassShine';
import { PointerEffects } from './components/PointerEffects';
import { ArchitecturalBackdrop } from './components/ArchitecturalBackdrop';
import { Navbar } from './components/Navbar';
import { ProfileSidebar } from './components/ProfileSidebar';
import { AboutAndNews } from './components/AboutAndNews';
import { PublicationsSection } from './components/PublicationsSection';
import { ProjectsAndEngineering } from './components/ProjectsAndEngineering';
import { ResearchAssistantSection } from './components/ResearchAssistantSection';
import {
  AssistantPageView,
  DemosPageView,
  NewsPageView,
  PublicationsPageView,
  ProjectsPageView,
  ServicePageView,
} from './components/SubpageViews';
import { CommandPalette } from './components/CommandPalette';
import { AssistantDrawer, LLMSettingsModal } from './components/AssistantDrawer';
import { CVModal } from './components/CVModal';
import { FooterCover } from './components/FooterCover';

const STORAGE_THEME = 'novaichen_theme_v3';
const STORAGE_LANG = 'novaichen_lang_v3';
const STORAGE_LLM = 'novaichen_llm_v3';

const VALID_PAGES: PageRoute[] = [
  'about',
  'publications',
  'projects',
  'news',
  'service',
  'demos',
  'assistant',
];

function parseRouteFromHash(): PageRoute {
  const hash = window.location.hash;
  if (!hash.startsWith('#/')) return 'about';
  const raw = hash.replace(/^#\//, '').split(/[?#]/)[0].toLowerCase();
  if ((VALID_PAGES as string[]).includes(raw)) {
    return raw as PageRoute;
  }
  return 'about';
}

function createInitialWelcome(lang: Language): ChatMessage {
  return {
    id: 'welcome',
    role: 'assistant',
    content:
      lang === 'zh'
        ? `你好！可以向我提问关于 **SIM-CDPT (AAAI 2026)**、**DriveAudit (ICLR 2027)**、**VAST-Sim**、**TrajBridge**、**PaperASTRA** 或 **OnSite 自动驾驶赛道** 的研究细节与联系方式。`
        : `Hi! Ask me about **SIM-CDPT (AAAI 2026)**, **DriveAudit (ICLR 2027)**, **VAST-Sim**, **TrajBridge**, **PaperASTRA**, or the **OnSite** autonomous driving benchmarks.`,
    citedPaperIds: ['sim-cdpt', 'driveaudit', 'vast-sim'],
    followUps:
      lang === 'zh'
        ? ['介绍一下 SIM-CDPT (AAAI 2026)', 'DriveAudit 的四层评测框架是什么？', '你在 OnSite 赛道有哪些开源成果？']
        : ['Explain SIM-CDPT (AAAI 2026)', 'What are the four levels in DriveAudit?', 'Tell me about your OnSite work'],
  };
}

export function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG);
      if (saved === 'en' || saved === 'zh') return saved;
    } catch {
      // ignore
    }
    return siteConfig.defaultLanguage;
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // ignore
    }
    return siteConfig.defaultTheme;
  });

  const [currentPage, setCurrentPage] = useState<PageRoute>(() => parseRouteFromHash());
  const [searchOpen, setSearchOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  const [llmConfig, setLlmConfig] = useState<LLMConfig>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LLM);
      if (saved) return JSON.parse(saved) as LLMConfig;
    } catch {
      // ignore
    }
    return {
      mode: 'offline',
      baseUrl: siteConfig.defaultLLMEndpoint,
      apiKey: '',
      model: siteConfig.defaultLLMModel,
    };
  });

  const [messages, setMessages] = useState<ChatMessage[]>(() => [createInitialWelcome(lang)]);
  const [isThinking, setIsThinking] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [focusedPaper, setFocusedPaper] = useState<Publication | null>(null);

  const t = getStrings(lang);

  // Dynamic Sticky Sidebar Directory (Table of Contents) for every page
  const tocItems = useMemo<TocItem[]>(() => {
    switch (currentPage) {
      case 'about':
        return [
          { id: 'about', label: t.nav.about, icon: 'about' },
          { id: 'news', label: t.nav.news, icon: 'news' },
          {
            id: 'publications',
            label: lang === 'zh' ? '代表论文' : 'Selected Publications',
            icon: 'publications',
          },
          { id: 'projects', label: lang === 'zh' ? '开源项目' : 'Projects', icon: 'projects' },
          { id: 'engineering', label: t.nav.engineering, icon: 'engineering' },
          { id: 'background', label: t.nav.education, icon: 'background' },
          { id: 'assistant', label: t.nav.assistant, icon: 'assistant' },
        ];
      case 'publications':
        return [
          { id: 'pub-overview', label: lang === 'zh' ? '筛选与概览' : 'Overview & Filter', icon: 'publications' },
          { id: 'pub-year-2027', label: '2027', icon: 'calendar' },
          { id: 'pub-year-2026', label: '2026', icon: 'calendar' },
          { id: 'pub-year-2025', label: '2025', icon: 'calendar' },
          {
            id: 'pub-under-review',
            label: lang === 'zh' ? '在审预印本' : 'Preprints & Review',
            icon: 'publications',
          },
          {
            id: 'pub-patents',
            label: lang === 'zh' ? '发明专利' : 'Patents',
            icon: 'publications',
          },
        ];
      case 'projects':
        return [
          { id: 'projects-themes', label: lang === 'zh' ? '核心研究方向' : 'Research Themes', icon: 'theme' },
          { id: 'projects-opensource', label: lang === 'zh' ? '开源工具与模板' : 'Open-Source Tools', icon: 'projects' },
          { id: 'projects-onsite', label: lang === 'zh' ? 'OnSite 赛道工程' : 'OnSite Benchmarks', icon: 'engineering' },
        ];
      case 'news':
        return [
          { id: 'news-year-2026', label: '2026', icon: 'calendar' },
          { id: 'news-year-2025', label: '2025', icon: 'calendar' },
        ];
      case 'service':
        return [
          { id: 'service-education', label: t.background.education, icon: 'background' },
          { id: 'service-community', label: lang === 'zh' ? '赛事与社区服务' : 'Community Service', icon: 'service' },
          { id: 'service-honors', label: t.background.honors, icon: 'background' },
        ];
      case 'demos':
        return [
          { id: 'demo-driveaudit', label: 'DriveAudit (ICLR ’27)', icon: 'demo' },
          { id: 'demo-sim-cdpt', label: 'SIM-CDPT (AAAI ’26)', icon: 'demo' },
          { id: 'demo-vast-sim', label: 'VAST-Sim', icon: 'demo' },
          { id: 'demo-trajbridge', label: 'TrajBridge', icon: 'demo' },
        ];
      case 'assistant':
        return [{ id: 'assistant', label: t.nav.assistant, icon: 'assistant' }];
      default:
        return [];
    }
  }, [currentPage, lang, t]);

  // Sync URL hash <-> currentPage for static GitHub Pages routing & Back/Forward support
  useEffect(() => {
    const onRouteChange = () => {
      if (window.location.hash === '' || window.location.hash.startsWith('#/')) {
        setCurrentPage(parseRouteFromHash());
      }
    };
    window.addEventListener('hashchange', onRouteChange);
    window.addEventListener('popstate', onRouteChange);
    return () => {
      window.removeEventListener('hashchange', onRouteChange);
      window.removeEventListener('popstate', onRouteChange);
    };
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    try {
      localStorage.setItem(STORAGE_LANG, lang);
    } catch {
      // ignore
    }
    setMessages((prev) =>
      prev.length === 1 && prev[0].id === 'welcome' ? [createInitialWelcome(lang)] : prev
    );
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavigate = useCallback((page: PageRoute, sectionId?: string) => {
    setCurrentPage(page);
    const targetHash = page === 'about' ? '#/' : `#/${page}`;
    if (window.location.hash !== targetHash) {
      try {
        window.history.pushState(null, '', targetHash);
      } catch {
        window.location.hash = targetHash;
      }
    }
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSaveLLM = (next: LLMConfig) => {
    setLlmConfig(next);
    try {
      localStorage.setItem(STORAGE_LLM, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const handleSendMessage = useCallback(
    async (text: string, paperId?: string) => {
      const clean = text.trim();
      if (!clean) return;

      setMessages((prev) => [...prev, { id: `u-${Date.now()}`, role: 'user', content: clean }]);
      setIsThinking(true);

      const history = messages
        .filter((m) => m.id !== 'welcome')
        .map((m) => ({ role: m.role, content: m.content }));

      if (llmConfig.mode === 'offline') {
        await new Promise((r) => setTimeout(r, 180));
      }

      const reply = await queryResearchAssistant(
        clean,
        lang,
        llmConfig,
        history,
        paperId || focusedPaper?.id
      );

      const aid = `a-${Date.now()}`;
      setIsThinking(false);
      setMessages((prev) => [
        ...prev,
        {
          id: aid,
          role: 'assistant',
          content: '',
          citedPaperIds: reply.citedPaperIds,
          followUps: reply.followUps,
          isStreaming: true,
        },
      ]);

      let cursor = 0;
      const step = Math.max(10, Math.ceil(reply.content.length / 22));
      const timer = window.setInterval(() => {
        cursor = Math.min(reply.content.length, cursor + step);
        const done = cursor >= reply.content.length;
        setMessages((prev) =>
          prev.map((m) =>
            m.id === aid ? { ...m, content: reply.content.slice(0, cursor), isStreaming: !done } : m
          )
        );
        if (done) window.clearInterval(timer);
      }, 20);
    },
    [lang, llmConfig, messages, focusedPaper]
  );

  const handleAskAboutPaper = (pub: Publication) => {
    setFocusedPaper(pub);
    setDrawerOpen(true);
    const prompt =
      lang === 'zh'
        ? `请简要介绍 ${pub.shortName} 的核心方法、亮点和评测数据集。`
        : `Briefly explain the method, key takeaway, and datasets of ${pub.shortName}.`;
    void handleSendMessage(prompt, pub.id);
  };

  const handleJumpToPaper = (paperId: string) => {
    if (currentPage === 'about') {
      const el = document.getElementById(`paper-${paperId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
    }
    handleNavigate('publications', `pub-detail-${paperId}`);
  };

  return (
    <div className="relative flex min-h-screen flex-col">
      {/* Full-Viewport Waymo x Apple Ocean-Slate Architectural Drafting Backdrop + Gliding AV */}
      <ArchitecturalBackdrop />

      {/* Custom Desktop Origami Pointer Orbit & Click Wave Effects */}
      <PointerEffects />

      {/* tongnie.github.io-Inspired Multi-Page Top Header + More Dropdown + Ctrl K Search */}
      <Navbar
        lang={lang}
        theme={theme}
        currentPage={currentPage}
        onNavigate={(page) => handleNavigate(page)}
        onOpenCV={() => setCvOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'zh' : 'en'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      />

      {/* Centered Classic Two-Column Layout over Softly Feathered Paper Veil (Zero Hard Seams) */}
      <div className="no-print relative z-10 mx-auto w-full max-w-[1460px] flex-1 pt-[64px]">
        <div aria-hidden="true" className="reading-paper-veil pointer-events-none absolute inset-0 -z-10" />

        <div className="mx-auto flex max-w-[1220px] flex-col gap-10 px-5 pb-36 pt-10 sm:px-8 lg:flex-row lg:gap-14 lg:px-12 lg:pb-44 lg:pt-12">
          {/* Sticky Left Profile Sidebar + Interactive On-Page Directory (TOC) */}
          <ProfileSidebar
            lang={lang}
            currentPage={currentPage}
            tocItems={tocItems}
            onNavigatePage={(page) => handleNavigate(page)}
            onOpenAssistant={() => setDrawerOpen(true)}
            onOpenCV={() => setCvOpen(true)}
          />

          {/* Spacious Right Editorial Column (Switches Cleanly Across Multi-Page Views) */}
          <main className="min-w-0 flex-1">
            {currentPage === 'about' && (
              <>
                <AboutAndNews lang={lang} onViewAllNews={() => handleNavigate('news')} />
                <PublicationsSection
                  lang={lang}
                  onAskAboutPaper={handleAskAboutPaper}
                  onViewAllPublications={() => handleNavigate('publications')}
                />
                <ProjectsAndEngineering lang={lang} />
                <ResearchAssistantSection
                  lang={lang}
                  messages={messages}
                  isThinking={isThinking}
                  llmConfig={llmConfig}
                  onSendMessage={(text) => void handleSendMessage(text)}
                  onResetChat={() => {
                    setFocusedPaper(null);
                    setMessages([createInitialWelcome(lang)]);
                  }}
                  onOpenSettings={() => setSettingsOpen(true)}
                  onJumpToPaper={handleJumpToPaper}
                />
              </>
            )}

            {currentPage === 'publications' && (
              <PublicationsPageView lang={lang} onAskAboutPaper={handleAskAboutPaper} />
            )}

            {currentPage === 'projects' && (
              <ProjectsPageView
                lang={lang}
                onJumpToPublication={(pubId) => handleNavigate('publications', `pub-detail-${pubId}`)}
              />
            )}

            {currentPage === 'news' && <NewsPageView lang={lang} />}

            {currentPage === 'service' && <ServicePageView lang={lang} />}

            {currentPage === 'demos' && (
              <DemosPageView lang={lang} onAskAboutPaper={handleAskAboutPaper} />
            )}

            {currentPage === 'assistant' && (
              <AssistantPageView
                lang={lang}
                messages={messages}
                isThinking={isThinking}
                llmConfig={llmConfig}
                onSendMessage={(text) => void handleSendMessage(text)}
                onResetChat={() => {
                  setFocusedPaper(null);
                  setMessages([createInitialWelcome(lang)]);
                }}
                onOpenSettings={() => setSettingsOpen(true)}
                onNavigateToPaper={handleJumpToPaper}
                onNavigatePage={(page) => handleNavigate(page)}
              />
            )}
          </main>
        </div>
      </div>

      {/* Full-Width Alpha-Masked Scenic Twilight Highway Cover + Natural Earth 110m Visitor Map */}
      <FooterCover lang={lang} onOpenCV={() => setCvOpen(true)} />

      {/* Liquid-Glass Back-to-Top Circle */}
      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          onMouseMove={handleGlassPointerMove}
          aria-label="Back to top"
          className="no-print glass-capsule fixed bottom-6 right-6 z-30 flex h-11 w-11 items-center justify-center rounded-full text-[var(--text-main)] hover:-translate-y-0.5 hover:text-[var(--theme-color)]"
        >
          <ArrowUp className="h-4.5 w-4.5" />
        </button>
      )}

      {/* Ctrl K / Cmd K Quick Search Command Palette */}
      <CommandPalette
        isOpen={searchOpen}
        lang={lang}
        theme={theme}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
        onOpenCV={() => setCvOpen(true)}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'zh' : 'en'))}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      />

      {/* Academic-LaTeX Auto-Synced CV Preview & PDF / .tex / .md Exporter */}
      <CVModal siteLang={lang} isOpen={cvOpen} onClose={() => setCvOpen(false)} />

      {/* Clean Slide-Over Research Assistant Drawer */}
      <AssistantDrawer
        lang={lang}
        isOpen={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        messages={messages}
        isThinking={isThinking}
        focusedPaper={focusedPaper}
        onClearFocusedPaper={() => setFocusedPaper(null)}
        onSendMessage={(text, pid) => void handleSendMessage(text, pid)}
        onOpenSettings={() => setSettingsOpen(true)}
        onJumpToPaper={handleJumpToPaper}
      />

      {/* Optional BYOK LLM Configuration Modal */}
      <LLMSettingsModal
        lang={lang}
        isOpen={settingsOpen}
        config={llmConfig}
        onClose={() => setSettingsOpen(false)}
        onSave={handleSaveLLM}
      />
    </div>
  );
}

export default App;
