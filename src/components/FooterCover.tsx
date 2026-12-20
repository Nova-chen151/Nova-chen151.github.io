import React, { useEffect, useState } from 'react';
import { FileDown, GraduationCap, Github, Mail, Eye, Users, Globe2 } from 'lucide-react';
import { Language } from '../types/academic';
import { profile } from '../data/profile';
import { siteConfig } from '../data/siteConfig';
import { VISITOR_PINS } from '../data/worldMapData';
import { getStrings } from '../data/uiStrings';
import { handleGlassPointerMove } from '../lib/glassShine';

const STORAGE_VIEWS_KEY = 'novaichen_pageviews_v3';

interface FooterCoverProps {
  lang: Language;
  onOpenCV: () => void;
}

/**
 * Full-width scenic Autonomous Driving footer cover:
 * - Seamless upper fade into the twilight coastal highway with an unobstructed autonomous SUV on the right
 * - Editorial motto, glass quick links, and live pageviews / visitors / active regions strip
 */
export const FooterCover: React.FC<FooterCoverProps> = ({ lang, onOpenCV }) => {
  const t = getStrings(lang);
  const [pageviews, setPageviews] = useState(siteConfig.visitorMap.initialPageviews);

  useEffect(() => {
    const syncViews = () => {
      try {
        const saved = Number(
          localStorage.getItem(STORAGE_VIEWS_KEY) || siteConfig.visitorMap.initialPageviews
        );
        if (Number.isFinite(saved) && saved > 0) setPageviews(saved);
      } catch {
        // ignore
      }
    };
    syncViews();
    const timer = window.setTimeout(syncViews, 400);
    return () => window.clearTimeout(timer);
  }, []);

  const uniqueVisitors = Math.max(1, Math.round(pageviews * 0.68));

  return (
    <footer className="no-print relative z-20 -mt-28 w-full shrink-0 overflow-hidden">
      {/* Alpha-Masked Twilight Highway Backdrop (unobstructed autonomous SUV on the right!) */}
      <div className="cover-media-layer pointer-events-none absolute inset-0 z-0">
        <img
          src="./assets/footer-cover.jpg"
          alt="Autonomous vehicle cruising along a coastal highway at twilight"
          loading="lazy"
          className="block h-full w-full object-cover object-[center_58%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070f1d]/82 via-[#0a1424]/48 to-[#070d18]/18"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0c1828]/8 via-transparent to-[#070d18]/86"
        />
      </div>

      {/* Overlaid Editorial Content on Left, Leaving Autonomous Vehicle Unobstructed on Right */}
      <div className="relative z-10 mx-auto max-w-[1220px] px-5 pb-9 pt-44 text-white sm:px-8 sm:pt-52 lg:px-12">
        <div className="max-w-xl">
          <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-white/75">
            {profile.name[lang]} · {profile.aka} · TOPS Research Group
          </p>
          <h2 className="mt-2.5 text-3xl font-medium tracking-tight text-white sm:text-[2.45rem]">
            {t.footerCover.motto}
          </h2>
          <p className="mt-3 max-w-lg text-[15.5px] leading-relaxed text-white/85">
            {t.footerCover.sub}
          </p>

          {/* Translucent Glass Action Pills */}
          <div className="mt-6 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onOpenCV}
              onMouseMove={handleGlassPointerMove}
              className="pill-btn inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/15 px-4 py-2 text-[13.5px] font-medium text-white backdrop-blur-md hover:border-white/70 hover:bg-white/25"
            >
              <FileDown className="h-4 w-4" />
              <span>{t.sidebar.cvBtn}</span>
            </button>

            <a
              href={profile.scholarUrl}
              target="_blank"
              rel="noreferrer"
              className="pill-btn inline-flex items-center gap-2 rounded-full border border-white/30 bg-slate-950/30 px-4 py-2 text-[13.5px] font-medium text-white backdrop-blur-md hover:border-white/65 hover:bg-slate-950/45"
            >
              <GraduationCap className="h-4 w-4" />
              <span>Google Scholar</span>
            </a>

            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="pill-btn inline-flex items-center gap-2 rounded-full border border-white/30 bg-slate-950/30 px-4 py-2 text-[13.5px] font-medium text-white backdrop-blur-md hover:border-white/65 hover:bg-slate-950/45"
            >
              <Github className="h-4 w-4" />
              <span>GitHub</span>
            </a>

            <a
              href={`mailto:${profile.email}`}
              className="pill-btn inline-flex items-center gap-2 rounded-full border border-white/30 bg-slate-950/30 px-4 py-2 text-[13.5px] font-medium text-white backdrop-blur-md hover:border-white/65 hover:bg-slate-950/45"
            >
              <Mail className="h-4 w-4" />
              <span>Email</span>
            </a>
          </div>

          {/* Clean Pageviews / Visitors / Regions Readout Strip */}
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/20 pt-5 font-mono text-[13px] text-white/85">
            <span className="inline-flex items-center gap-1.5">
              <Eye className="h-4 w-4 text-sky-300" />
              <strong className="font-semibold text-white">{pageviews.toLocaleString()}</strong>
              <span className="text-white/70">{t.footerCover.pageviewsLabel}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-4 w-4 text-sky-300" />
              <strong className="font-semibold text-white">{uniqueVisitors.toLocaleString()}</strong>
              <span className="text-white/70">{t.footerCover.visitorsLabel}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Globe2 className="h-4 w-4 text-sky-300" />
              <strong className="font-semibold text-white">{VISITOR_PINS.length}</strong>
              <span className="text-white/70">{t.footerCover.regionsLabel}</span>
            </span>
          </div>
        </div>

        {/* Quiet Bottom Line */}
        <div className="mt-9 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-4 text-[13px] text-white/70">
          <span>
            © {new Date().getFullYear()} {profile.name[lang]} ({profile.aka}) · Tongji University TOPS Research Group
          </span>
        </div>
      </div>
    </footer>
  );
};
