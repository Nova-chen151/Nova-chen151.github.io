# Yuhang Chen (NOVAICHEN) — Academic Homepage

Live site: **https://nova-chen151.github.io/**

Personal academic homepage of **Yuhang Chen (陈宇航 / NOVAICHEN)**, second-year Ph.D. student in the **TOPS Research Group**, College of Transportation, Tongji University, advised by Prof. Jie Sun.

## Highlights

- **Editorial Two-Column Layout & Multi-Page Navigation**: Dedicated views for `About`, `Publications` (11 papers + 3 granted Chinese invention patents), `Projects` (PaperASTRA, StarTok & Tongji Academic LaTeX Templates), `News`, `Service`, `Demos`, `Research Assistant`, and an always-synced `Academic-LaTeX CV`.
- **Interactive 3D Visitor Earth Globe**: Theme-adaptive (Light/Dark) 3D orthographic canvas globe featuring 33 global research hubs, golden great-circle arcs, glowing yellow flow pulses, inertia drag, zoom, and quick-fly navigation.
- **Kinetic 3D Nova Star Mark & Autonomous Trajectory Backdrop**: Real-time 60fps faceted crystal Nova Star brand mark, Ocean-Slate highway dot-matrix margins, and a twilight highway cover footer.
- **Live Synced Academic-LaTeX CV**: Auto-generated bilingual CV (English / 中文) directly from `src/data/*`, supporting one-click A4 Print-to-PDF, `.tex`, and Markdown export.
- **Offline & GitHub Pages Ready**: Built with React 19, TypeScript, Vite 6, and Tailwind CSS v4. Both `https://nova-chen151.github.io/` and direct offline double-click opening of `dist/index.html` work out of the box.

## Local Development

Requires Node.js >= 18:

```bash
npm install
npm run dev
npm run build
```

## Updating Content

- Profile, bio links, news, education & honors: `src/data/profile.ts`
- Publications & patents: `src/data/publications.ts`
- Open-source projects & OnSite benchmarks: `src/data/projects.ts`
- Research themes & academic service: `src/data/pagesData.ts`

Pushing to `main` automatically builds and deploys the site via GitHub Actions (`.github/workflows/deploy.yml`).
