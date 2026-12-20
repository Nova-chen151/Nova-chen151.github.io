import { SiteConfig } from '../types/academic';

export const siteConfig: SiteConfig = {
  defaultLanguage: 'en',
  defaultTheme: 'light',
  lastUpdated: '2026/12',
  // Drop your own compiled PDF into public/cv.pdf and set cvPdfUrl: './cv.pdf'
  // Leave empty '' to automatically render & export an up-to-date A4 PDF from src/data/*
  cvPdfUrl: '',
  visitorMap: {
    // Switch to 'mapmyvisitors' or 'clustrmaps' and paste your widget script URL from https://mapmyvisitors.com/ or https://clustrmaps.com/
    provider: 'builtin',
    scriptUrl: '',
    initialPageviews: 3138,
  },
  giscus: {
    enabled: false,
    repo: 'Nova-chen151/Nova-chen151',
    repoId: '',
    category: 'General',
    categoryId: '',
  },
  defaultLLMEndpoint: 'https://api.openai.com/v1/chat/completions',
  defaultLLMModel: 'gpt-4o-mini',
};
