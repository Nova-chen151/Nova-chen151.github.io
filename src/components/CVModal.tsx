import React, { useEffect, useState } from 'react';
import {
  X,
  Printer,
  FileCode2,
  FileText,
  Download,
  Languages,
  Mail,
  Github,
  GraduationCap,
  Globe,
  MapPin,
} from 'lucide-react';
import { Language } from '../types/academic';
import { profile } from '../data/profile';
import { publications, patents } from '../data/publications';
import { projects, engineeringItems } from '../data/projects';
import { siteConfig } from '../data/siteConfig';
import { getStrings } from '../data/uiStrings';

interface CVModalProps {
  siteLang: Language;
  isOpen: boolean;
  onClose: () => void;
}

function escapeTex(str: string): string {
  return str
    .replace(/\\/g, '\\textbackslash{}')
    .replace(/&/g, '\\&')
    .replace(/%/g, '\\%')
    .replace(/\$/g, '\\$')
    .replace(/#/g, '\\#')
    .replace(/_/g, '\\_')
    .replace(/\{/g, '\\{')
    .replace(/\}/g, '\\}')
    .replace(/~/g, '\\textasciitilde{}');
}

/**
 * Generates an authentic CunchuanHuang/Academic-LaTeX CV (.tex) directly from live src/data/*:
 * - cfr-lm + fontawesome5 + titlesec bold small-caps \titlerule + darkblue (0,0,139) links + tabularx
 */
function buildAcademicLatexCV(): string {
  const eduBlocks = profile.education
    .map(
      (e) =>
        `\\begin{tabularx}{\\linewidth}{@{}L R@{}}\n` +
        `\\textbf{${escapeTex(e.institution.en)}} & ${escapeTex(e.period)} \\\\\n` +
        `\\textit{${escapeTex(e.degree.en)}} & ${e.institution.en.includes('Tongji') ? 'Shanghai, China' : "Xi'an, China"} \\\\\n` +
        `\\end{tabularx}\n` +
        (e.detail ? `\\begin{itemize}[leftmargin=1.2em,topsep=2pt,itemsep=1pt]\n  \\item ${escapeTex(e.detail.en)}\n\\end{itemize}\n` : '')
    )
    .join('\n\\vspace{4pt}\n');

  const pubBlocks = publications
    .map((p) => {
      const authorsTex = p.authors
        .map((a) =>
          a.includes(profile.authorHighlight) || a.includes(profile.name.zh)
            ? `\\textbf{${escapeTex(a)}}`
            : escapeTex(a)
        )
        .join(', ');
      const primaryLink = p.links[0]?.href ? ` \\href{${p.links[0].href}}{[${escapeTex(p.links[0].label)}]}` : '';
      return `  \\item \\textbf{${escapeTex(p.title)}}.${primaryLink} \\\\\n  ${authorsTex}. \\textit{${escapeTex(p.venueFull)}}.`;
    })
    .join('\n');

  const patentBlocks = patents
    .map(
      (pat) =>
        `  \\item \\textbf{${escapeTex(pat.title.en)}} (${escapeTex(pat.title.zh)}). \\textit{${escapeTex(pat.status.en)}}, Patent No. \\texttt{${escapeTex(pat.patentNo)}}.`
    )
    .join('\n');

  const engBlocks = engineeringItems
    .map(
      (e) =>
        `  \\item \\textbf{[${escapeTex(e.year)}] ${escapeTex(e.title.en)}}: ${escapeTex(e.description.en)}`
    )
    .join('\n');

  const projBlocks = projects
    .map(
      (p) =>
        `  \\item \\textbf{${escapeTex(p.name)}}${p.stars ? ` (${escapeTex(p.stars)} GitHub Stars)` : ''}: ${escapeTex(p.description.en)}`
    )
    .join('\n');

  const honorBlocks = profile.honors
    .map(
      (h) =>
        `\\begin{tabularx}{\\linewidth}{@{}L R@{}}\n  ${escapeTex(h.title.en)} & ${escapeTex(h.year)} \\\\\n\\end{tabularx}`
    )
    .join('\n');

  return `% Based on CunchuanHuang/Academic-LaTeX (MIT License)
% Auto-generated from live homepage data (${siteConfig.lastUpdated})
\\documentclass[a4paper,11pt]{article}

\\usepackage[T1]{fontenc}
\\usepackage{cfr-lm}
\\usepackage{fontawesome5}
\\usepackage{tabularx}
\\usepackage{enumitem}
\\usepackage{fancyhdr}
\\usepackage{geometry}
\\usepackage{xcolor}
\\usepackage{titlesec}
\\usepackage[hidelinks]{hyperref}

\\geometry{left=1.4cm, top=1.6cm, right=1.4cm, bottom=1.8cm}
\\pagestyle{empty}
\\setlength{\\parindent}{0pt}
\\setlength{\\tabcolsep}{0in}

\\definecolor{darkblue}{RGB}{0,0,139}
\\hypersetup{colorlinks=true,linkcolor=darkblue,filecolor=darkblue,urlcolor=darkblue}

\\titleformat{\\section}{%
  \\bfseries\\scshape\\raggedright\\Large%
}{}{0pt}{}[\\color{black}\\titlerule\\vspace{-4pt}]

\\newcolumntype{L}{>{\\raggedright\\arraybackslash}X}
\\newcolumntype{R}{>{\\raggedleft\\arraybackslash}p{4.2cm}}
\\renewcommand{\\labelitemi}{$\\vcenter{\\hbox{\\tiny$\\bullet$}}$}

\\begin{document}

\\begin{center}
  {\\Huge \\bfseries ${escapeTex(profile.name.en)} (${escapeTex(profile.aka)})} \\\\[6pt]
  \\small
  \\faEnvelope\\ \\href{mailto:${profile.email}}{${escapeTex(profile.email)}} \\quad|\\quad
  \\faGithub\\ \\href{${profile.githubUrl}}{Nova-chen151} \\quad|\\quad
  \\faGraduationCap\\ \\href{${profile.scholarUrl}}{Google Scholar} \\quad|\\quad
  \\faGlobe\\ \\href{${profile.topsProfileUrl}}{TOPS Research Group} \\quad|\\quad
  \\faMapMarker*\\ Shanghai, China
\\end{center}

\\section{Research Interests}
Autonomous Driving Scenario Generation, Multi-Agent Traffic Simulation, Generative World \\& Motion Models, Closed-Loop End-to-End Policy Testing.

\\section{Education}
${eduBlocks}

\\section{Publications}
\\begin{enumerate}[leftmargin=1.4em,itemsep=4pt,topsep=4pt]
${pubBlocks}
\\end{enumerate}

\\section{Patents}
\\begin{itemize}[leftmargin=1.2em,itemsep=3pt,topsep=4pt]
${patentBlocks}
\\end{itemize}

\\section{Engineering \\& Benchmarks (OnSite Challenges)}
\\begin{itemize}[leftmargin=1.2em,itemsep=3pt,topsep=4pt]
${engBlocks}
\\end{itemize}

\\section{Open-Source Projects}
\\begin{itemize}[leftmargin=1.2em,itemsep=3pt,topsep=4pt]
${projBlocks}
\\end{itemize}

\\section{Honors \\& Awards}
\\vspace{2pt}
${honorBlocks}

\\end{document}
`;
}

function buildMarkdownCV(lang: Language): string {
  return [
    `# ${profile.name[lang]} (${profile.aka})`,
    `${profile.title[lang]} · ${profile.email} · ${profile.githubUrl}`,
    '',
    lang === 'zh' ? '## 教育经历' : '## Education',
    ...profile.education.map(
      (e) => `- **${e.institution[lang]}** (${e.period}) — ${e.degree[lang]}${e.detail ? ` | ${e.detail[lang]}` : ''}`
    ),
    '',
    lang === 'zh' ? '## 学术论文' : '## Publications',
    ...publications.map(
      (p) => `- **[${p.venueShort}] ${p.title}** — ${p.authors.join(', ')} (${p.venueFull})`
    ),
    '',
    lang === 'zh' ? '## 发明专利' : '## Patents',
    ...patents.map(
      (pat) =>
        `- **${pat.title.zh}**${lang === 'en' ? ` (${pat.title.en})` : ''} — ${pat.patentNo} (${pat.status[lang]})`
    ),
    '',
    lang === 'zh' ? '## 工程实践与 OnSite 竞赛基准' : '## Engineering & Benchmarks (OnSite)',
    ...engineeringItems.map((e) => `- **[${e.year}] ${e.title[lang]}** — ${e.description[lang]}`),
    '',
    lang === 'zh' ? '## 开源项目' : '## Open-Source Projects',
    ...projects.map((p) => `- **${p.name}** — ${p.description[lang]}`),
    '',
    lang === 'zh' ? '## 个人荣誉与奖项' : '## Honors & Awards',
    ...profile.honors.map((h) => `- (${h.year}) ${h.title[lang]}`),
  ].join('\n');
}

function triggerFileDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Faithful Academic-LaTeX A4 CV Sheet (CunchuanHuang/Academic-LaTeX styling):
 * - Latin Modern / Crimson Pro classic serif
 * - Centered header with crisp monochrome icons & darkblue (#00008B) hyperlinks
 * - Bold small-caps section titles with full-width 1px solid black \titlerule
 * - Right-aligned dates & tight academic typography
 */
export const AcademicLatexCVSheet: React.FC<{ lang: Language }> = ({ lang }) => {
  return (
    <div className="academic-latex-cv mx-auto max-w-[794px] border border-neutral-200 bg-white px-8 py-9 text-[15px] shadow-xs sm:px-12 sm:py-11 print:border-0 print:p-0 print:shadow-none">
      {/* Classic Academic-LaTeX Centered Header */}
      <header className="text-center">
        <h1 className="text-[2rem] font-bold tracking-tight text-black">
          {profile.name[lang]}{' '}
          <span className="text-[1.15rem] font-normal text-neutral-700">({profile.aka})</span>
        </h1>
        <p className="mt-1 text-[15px] text-neutral-800">
          {profile.title[lang]} ·{' '}
          {lang === 'zh'
            ? '同济大学交通学院 TOPS 交通运行与仿真课题组'
            : 'TOPS Research Group, College of Transportation, Tongji University'}
        </p>

        <div className="mt-2.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[13.5px] text-neutral-800">
          <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-1">
            <Mail className="h-3.5 w-3.5 text-black" />
            <span>{profile.email}</span>
          </a>
          <span className="text-neutral-400">|</span>
          <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1">
            <Github className="h-3.5 w-3.5 text-black" />
            <span>Nova-chen151</span>
          </a>
          <span className="text-neutral-400">|</span>
          <a href={profile.scholarUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1">
            <GraduationCap className="h-3.5 w-3.5 text-black" />
            <span>Google Scholar</span>
          </a>
          <span className="text-neutral-400">|</span>
          <a href={profile.topsProfileUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1">
            <Globe className="h-3.5 w-3.5 text-black" />
            <span>TOPS Homepage</span>
          </a>
          <span className="text-neutral-400">|</span>
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-black" />
            <span>{lang === 'zh' ? '中国 · 上海' : 'Shanghai, China'}</span>
          </span>
        </div>
      </header>

      {/* Research Interests */}
      <section className="mt-5">
        <h2 className="academic-latex-section">
          {lang === 'zh' ? '研究方向' : 'Research Interests'}
        </h2>
        <p className="text-[14.5px] text-black">
          {lang === 'zh'
            ? '自动驾驶仿真场景生成、多智能体交互行为仿真、生成式世界与轨迹模型、端到端自动驾驶闭环测试评价。'
            : 'Autonomous Driving Scenario Generation, Multi-Agent Traffic Simulation, Generative World & Motion Models, and Closed-Loop End-to-End Policy Testing.'}
        </p>
      </section>

      {/* Education */}
      <section className="mt-5">
        <h2 className="academic-latex-section">
          {lang === 'zh' ? '教育经历' : 'Education'}
        </h2>
        <div className="space-y-2.5 text-[14.5px]">
          {profile.education.map((edu, idx) => (
            <div key={idx}>
              <div className="flex flex-wrap justify-between gap-2">
                <strong className="font-bold text-black">{edu.institution[lang]}</strong>
                <span className="text-neutral-800">{edu.period}</span>
              </div>
              <div className="flex flex-wrap justify-between gap-2 italic text-neutral-800">
                <span>{edu.degree[lang]}</span>
                <span>{edu.institution.en.includes('Tongji') ? (lang === 'zh' ? '上海' : 'Shanghai, China') : (lang === 'zh' ? '西安' : "Xi'an, China")}</span>
              </div>
              {edu.detail && (
                <ul className="mt-0.5 list-disc pl-5 text-[14px] text-neutral-900">
                  <li>{edu.detail[lang]}</li>
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Publications */}
      <section className="mt-5">
        <h2 className="academic-latex-section">
          {lang === 'zh' ? '学术论文' : 'Publications'}
        </h2>
        <ol className="list-decimal space-y-2.5 pl-5 text-[14.5px]">
          {publications.map((pub) => (
            <li key={pub.id}>
              <div>
                <strong className="font-bold text-black">{pub.title}.</strong>{' '}
                {pub.links[0] && (
                  <a href={pub.links[0].href} target="_blank" rel="noreferrer" className="text-[13.5px]">
                    [{pub.links[0].label}]
                  </a>
                )}
              </div>
              <div className="text-[14px] text-neutral-900">
                {pub.authors.map((a, i) => (
                  <React.Fragment key={a}>
                    {a.includes(profile.authorHighlight) || a.includes(profile.name.zh) ? (
                      <strong>{a}</strong>
                    ) : (
                      a
                    )}
                    {i < pub.authors.length - 1 ? ', ' : '.'}
                  </React.Fragment>
                ))}{' '}
                <em className="italic">{pub.venueFull}</em>.
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Patents */}
      <section className="mt-5">
        <h2 className="academic-latex-section">
          {lang === 'zh' ? '发明专利' : 'Patents'}
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-[14px]">
          {patents.map((pat) => (
            <li key={pat.id}>
              <strong className="font-bold text-black">{pat.title.zh}</strong>
              {lang === 'en' && <span className="text-neutral-700"> ({pat.title.en})</span>}.{' '}
              <span className="font-mono text-[13px] text-neutral-800">{pat.patentNo}</span>.{' '}
              <em className="italic text-neutral-700">{pat.status[lang]}</em>.
            </li>
          ))}
        </ul>
      </section>

      {/* Engineering & Benchmarks */}
      <section className="mt-5">
        <h2 className="academic-latex-section">
          {lang === 'zh' ? '工程实践与 OnSite 竞赛基准' : 'Engineering & Benchmarks (OnSite)'}
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-[14px]">
          {engineeringItems.map((item) => (
            <li key={item.id}>
              <strong className="font-bold text-black">
                [{item.year}] {item.title[lang]}:
              </strong>{' '}
              {item.description[lang]}
            </li>
          ))}
        </ul>
      </section>

      {/* Open-Source Projects */}
      <section className="mt-5">
        <h2 className="academic-latex-section">
          {lang === 'zh' ? '开源项目' : 'Open-Source Projects'}
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-[14px]">
          {projects.map((proj) => (
            <li key={proj.id}>
              <strong className="font-bold text-black">
                {proj.name}
                {proj.stars ? ` (${proj.stars} Stars)` : ''}:
              </strong>{' '}
              {proj.description[lang]}
            </li>
          ))}
        </ul>
      </section>

      {/* Honors & Awards */}
      <section className="mt-5">
        <h2 className="academic-latex-section">
          {lang === 'zh' ? '荣誉奖项' : 'Honors & Awards'}
        </h2>
        <div className="space-y-1 text-[14px]">
          {profile.honors.map((h, idx) => (
            <div key={idx} className="flex justify-between gap-4">
              <span>• {h.title[lang]}</span>
              <span className="shrink-0 text-neutral-800">{h.year}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export const CVModal: React.FC<CVModalProps> = ({ siteLang, isOpen, onClose }) => {
  const t = getStrings(siteLang);
  const [cvLang, setCvLang] = useState<Language>(siteLang);

  useEffect(() => {
    setCvLang(siteLang);
  }, [siteLang]);

  if (!isOpen) return null;

  const hasCustomPdf = Boolean(siteConfig.cvPdfUrl.trim());

  const handleDownloadPdf = () => {
    if (hasCustomPdf) {
      const a = document.createElement('a');
      a.href = siteConfig.cvPdfUrl;
      a.download = 'Yuhang_Chen_CV.pdf';
      a.target = '_blank';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      return;
    }
    window.print();
  };

  return (
    <>
      {/* Dedicated Print-Only Academic-LaTeX A4 Sheet */}
      <div className="cv-print-only hidden">
        <AcademicLatexCVSheet lang={cvLang} />
      </div>

      {/* Interactive Preview Modal */}
      <div
        className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-xs sm:p-5"
        onClick={onClose}
      >
        <div
          className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[var(--theme-divider)] bg-[var(--theme-color-surface)] shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--theme-divider)] bg-[var(--page-bg)] px-5 py-3.5">
            <div>
              <h3 className="text-[16px] font-semibold text-[var(--text-main)]">{t.cv.modalTitle}</h3>
              <p className="text-[12.5px] text-[var(--text-muted)]">{t.cv.syncHint}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setCvLang((prev) => (prev === 'en' ? 'zh' : 'en'))}
                className="pill-btn inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-3 py-1.5 text-[13px] font-medium text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
              >
                <Languages className="h-3.5 w-3.5" />
                <span>{cvLang === 'en' ? '中文简历' : 'English CV'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  triggerFileDownload(
                    'Yuhang_Chen_Academic_LaTeX_CV.tex',
                    buildAcademicLatexCV(),
                    'application/x-tex;charset=utf-8'
                  )
                }
                className="pill-btn inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-3 py-1.5 text-[13px] font-medium text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
              >
                <FileCode2 className="h-3.5 w-3.5" />
                <span>{t.cv.downloadTex}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  triggerFileDownload(
                    `Yuhang_Chen_CV_${cvLang}.md`,
                    buildMarkdownCV(cvLang),
                    'text/markdown;charset=utf-8'
                  )
                }
                className="pill-btn inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-divider)] bg-[var(--page-bg)] px-3 py-1.5 text-[13px] font-medium text-[var(--text-body)] hover:border-[var(--theme-color)] hover:text-[var(--theme-color)]"
              >
                <FileText className="h-3.5 w-3.5" />
                <span>{t.cv.downloadMd}</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPdf}
                className="pill-btn inline-flex items-center gap-1.5 rounded-full bg-[var(--theme-color)] px-4 py-1.5 text-[13px] font-medium text-white hover:bg-[var(--theme-color-hover)] dark:text-[#0e141b]"
              >
                {hasCustomPdf ? <Download className="h-3.5 w-3.5" /> : <Printer className="h-3.5 w-3.5" />}
                <span>{hasCustomPdf ? t.cv.downloadCustomPdf : t.cv.downloadPdf}</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close CV preview"
                className="rounded-lg p-1.5 text-[var(--text-muted)] hover:bg-[var(--theme-color-surface)] hover:text-[var(--text-main)]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Scrollable Live A4 Preview */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6">
            <AcademicLatexCVSheet lang={cvLang} />
          </div>
        </div>
      </div>
    </>
  );
};
