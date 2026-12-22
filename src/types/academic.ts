export type Language = 'en' | 'zh';
export type ThemeMode = 'light' | 'dark';

export type PageRoute =
  | 'about'
  | 'publications'
  | 'projects'
  | 'news'
  | 'service'
  | 'demos'
  | 'assistant';

export interface TocItem {
  id: string;
  label: string;
  icon?:
    | 'about'
    | 'news'
    | 'publications'
    | 'projects'
    | 'engineering'
    | 'background'
    | 'assistant'
    | 'theme'
    | 'service'
    | 'demo'
    | 'calendar';
}

export type NewsCategory = 'paper' | 'competition' | 'opensource' | 'milestone';

export interface ResearchTheme {
  id: string;
  index: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  keywords: string[];
  relatedPaperIds: string[];
  relatedLinks: LinkItem[];
}

export interface ServiceItem {
  id: string;
  period: string;
  role: BilingualText;
  organization: BilingualText;
  description: BilingualText;
  links?: LinkItem[];
}

export interface BilingualText {
  en: string;
  zh: string;
}

export type PublicationCategory =
  | 'Simulation'
  | 'Scenario Generation'
  | 'Benchmark'
  | 'Reconstruction';

export interface LinkItem {
  label: string;
  href: string;
  kind?: 'paper' | 'code' | 'project' | 'leaderboard' | 'news' | 'docs';
}

export interface PublicationMediaItem {
  id: string;
  src: string;
  kind: 'gif' | 'video' | 'image';
  label: BilingualText;
  /** Optional dark stage background for 3D camera / night driving videos */
  darkSurface?: boolean;
}

export interface PublicationHeroDemo {
  layout: 'single' | 'dual';
  items: PublicationMediaItem[];
  darkSurface?: boolean;
}

export interface Publication {
  id: string;
  shortName: string;
  title: string;
  authors: string[];
  venueShort: string;
  venueFull: string;
  venueBadge?: string;
  isPreprint?: boolean;
  /** Whether to feature in Selected Publications on the About (Home) page */
  selected?: boolean;
  /** Marks representative / lead paper with a crisp ◆ badge */
  isLead?: boolean;
  year: number;
  categories: PublicationCategory[];
  tags: string[];
  image: string;
  demoGif?: string;
  /** Clean default demo shown on collapsed card (single GIF/MP4 or dual side-by-side sub-demos) */
  heroDemo: PublicationHeroDemo;
  /** Rich multi-media gallery used on the dedicated Demos page */
  mediaGallery: PublicationMediaItem[];
  summary: BilingualText;
  highlights: {
    en: string[];
    zh: string[];
  };
  links: LinkItem[];
  bibtex?: string;
  aiNotes: {
    method: BilingualText;
    datasets: string;
    keyTakeaway: BilingualText;
    suggestedQuestions: {
      en: string[];
      zh: string[];
    };
  };
}

export interface ProjectItem {
  id: string;
  name: string;
  category: BilingualText;
  stars?: string;
  tagline: BilingualText;
  description: BilingualText;
  tags?: string[];
  video?: string;
  image?: string;
  /** Render image directly on the page sheet without outer frame/background tint */
  frameless?: boolean;
  links: LinkItem[];
}

export interface EngineeringItem {
  id: string;
  year: string;
  tag: string;
  title: BilingualText;
  description: BilingualText;
  links: LinkItem[];
}

export interface NewsItem {
  id: string;
  date: string;
  year: number;
  category: NewsCategory;
  content: BilingualText;
  link?: string;
  linkLabel?: string;
}

export interface EducationItem {
  period: string;
  degree: BilingualText;
  institution: BilingualText;
  detail?: BilingualText;
}

export interface HonorItem {
  year: string;
  title: BilingualText;
}

export interface PatentItem {
  id: string;
  patentNo: string;
  title: BilingualText;
  status: BilingualText;
  year: number;
  relatedWork?: string;
}

export interface DiscussionReply {
  id: string;
  author: string;
  isOwner?: boolean;
  timestamp: string;
  content: string;
}

export interface DiscussionPost {
  id: string;
  author: string;
  affiliation: string;
  topicId: string;
  timestamp: string;
  content: string;
  likes: number;
  likedByMe?: boolean;
  replies: DiscussionReply[];
}

export interface LLMConfig {
  mode: 'offline' | 'live';
  baseUrl: string;
  apiKey: string;
  model: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citedPaperIds?: string[];
  followUps?: string[];
  isStreaming?: boolean;
}

export interface SiteConfig {
  defaultLanguage: Language;
  defaultTheme: ThemeMode;
  lastUpdated: string;
  /**
   * Optional custom compiled PDF path (e.g., './cv.pdf' placed in public/cv.pdf).
   * Leave empty to always export directly from your live auto-synced data via A4 Print-to-PDF!
   */
  cvPdfUrl: string;
  /**
   * Visitor World Map config:
   * - provider: 'builtin' renders the clean interactive SVG visitor map out of the box.
   * - provider: 'mapmyvisitors' or 'clustrmaps' with scriptUrl mounts real IP-tracked MapMyVisitors/ClustrMaps script.
   */
  visitorMap: {
    provider: 'builtin' | 'mapmyvisitors' | 'clustrmaps';
    scriptUrl: string;
    initialPageviews: number;
  };
  giscus: {
    enabled: boolean;
    repo: string;
    repoId: string;
    category: string;
    categoryId: string;
  };
  defaultLLMEndpoint: string;
  defaultLLMModel: string;
}
