import { useEffect, useRef, useState } from 'react';
import { cvData, type Locale, type TimelineOrganization } from '../data/cv';
import ComingSoonNotice from './ComingSoonNotice';
import TechIcon from './TechIcon';
import {
  MarginStickers,
  StickerCluster,
  STRIP_STICKERS_LOWER,
  STRIP_STICKERS_MID,
  STRIP_STICKERS_TOP,
} from './TechStickers';

function SocialIcon({ id }: { id: 'github' | 'linkedin' | 'email' }) {
  if (id === 'github') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.89-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
      </svg>
    );
  }
  if (id === 'linkedin') {
    return (
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
        <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2.2" />
      <path d="M3.5 6.5L12 13L20.5 6.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function SectionDivider({ align = 'end' }: { align?: 'start' | 'end' }) {
  return (
    <div
      aria-hidden="true"
      className={`no-print pointer-events-none flex min-h-[var(--section-gap)] items-center px-[clamp(24px,6vw,96px)] ${
        align === 'end' ? 'justify-end' : 'justify-start'
      }`}
    >
      <div className="flex items-center gap-3 opacity-35">
        <span className="h-px w-12 bg-[var(--accent)] sm:w-20" />
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M6 0V12M0 6H12" stroke="var(--accent)" strokeWidth="1.2" />
        </svg>
        <span className="h-px w-5 bg-[var(--border)]" />
      </div>
    </div>
  );
}

function TimelineBlock({ items }: { items: TimelineOrganization[] }) {
  return (
    <ol className="m-0 grid list-none p-0">
      {items.map((org, orgIdx) => (
        <li key={orgIdx} className="experience-organization">
          <div className="mb-4 md:mb-0">
            <h3 className="m-0 text-lg font-semibold leading-snug text-[var(--accent)] sm:text-xl">
              {org.organization}
            </h3>
            {org.subtitle && (
              <p className="mt-1 text-sm text-[var(--muted)]">{org.subtitle}</p>
            )}
          </div>

          <ol className="experience-roles">
            {org.roles.map((role, rIdx) => (
              <li key={rIdx} className="experience-role">
                <h4 className="m-0 text-lg font-semibold leading-snug text-[var(--text)] sm:text-[1.2rem]">
                  {role.title}
                </h4>
                <p className="font-mono-tabular mt-1 text-sm text-[var(--muted)]">
                  {role.period}
                </p>
                {role.summary && (
                  <p className="mt-2.5 max-w-[65ch] text-[0.96rem] leading-relaxed text-[var(--muted)]">
                    {role.summary}
                  </p>
                )}
                {role.highlights.length > 0 && (
                  <ul className="experience-highlights">
                    {role.highlights.map((point, pIdx) => (
                      <li key={pIdx}>{point}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}

type Theme = 'dark' | 'light';

function ThemeIcon({ theme }: { theme: Theme }) {
  if (theme === 'dark') {
    return (
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4.2" />
        <path d="M12 2.5V4.8M12 19.2V21.5M4.93 4.93L6.55 6.55M17.45 17.45L19.07 19.07M2.5 12H4.8M19.2 12H21.5M4.93 19.07L6.55 17.45M17.45 6.55L19.07 4.93" />
      </svg>
    );
  }
  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M20.354 15.354A9 9 0 0 1 8.646 3.646 9.003 9.003 0 0 0 12 21a9.003 9.003 0 0 0 8.354-5.646Z" />
    </svg>
  );
}

export default function CVDocument() {
  const [locale, setLocale] = useState<Locale>('en');
  const [theme, setTheme] = useState<Theme>('dark');
  const [themeReady, setThemeReady] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('whoami');
  const [copied, setCopied] = useState(false);
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const topbarSentinelRef = useRef<HTMLDivElement | null>(null);
  const mobileDetailsRef = useRef<HTMLDetailsElement | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const q = params.get('lang');
    if (q === 'ar' || q === 'en') {
      setLocale(q);
    }
    const initialTheme: Theme =
      document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
    setTheme(initialTheme);
    setThemeReady(true);
  }, []);

  useEffect(() => {
    if (!themeReady) return;
    const html = document.documentElement;
    html.dataset.theme = theme;
    try {
      localStorage.setItem('turki-cv-theme', theme);
    } catch {}
    const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
    if (colorSchemeMeta) {
      colorSchemeMeta.setAttribute('content', theme);
    }
    const themeColorMeta = document.querySelector('meta[name="theme-color"]');
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', theme === 'light' ? '#F6F8FC' : '#131E3A');
    }
  }, [theme, themeReady]);

  useEffect(() => {
    const html = document.documentElement;
    html.lang = locale;
    html.dir = locale === 'ar' ? 'rtl' : 'ltr';
    document.title = cvData[locale].meta.pageTitle;
  }, [locale]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      doc.style.setProperty('--reading-progress', ratio.toFixed(4));
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sentinel = topbarSentinelRef.current;
    if (!sentinel || !('IntersectionObserver' in window)) return;

    const pinObserver = new IntersectionObserver(
      ([entry]) => setIsPinned(!entry.isIntersecting),
      { threshold: 0 }
    );
    pinObserver.observe(sentinel);
    return () => pinObserver.disconnect();
  }, []);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main > .portfolio-section')
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            revealObserver.unobserve(entry.target);
            entry.target.classList.remove('section-awaiting');
            if (!reduced) {
              entry.target.classList.add('section-entering');
            }
          }
        }
      },
      { rootMargin: '0px 0px -32px 0px' }
    );

    const spyObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );

    sections.forEach((sec, index) => {
      if (!reduced && index > 0) {
        sec.classList.add('section-awaiting');
      }
      revealObserver.observe(sec);
      spyObserver.observe(sec);
    });

    return () => {
      revealObserver.disconnect();
      spyObserver.disconnect();
    };
  }, []);

  const data = cvData[locale];
  const { ui, header } = data;

  const hasTechStack = data.techStack.length > 0;
  const hasExperience = data.experience.length > 0;
  const hasEducation = data.education.length > 0;
  const hasProjects = data.projects.length > 0 || Boolean(data.projectsComingSoon);
  const hasCertifications =
    data.certifications.length > 0 || Boolean(data.certificationsComingSoon);
  const hasVolunteering = data.volunteering.length > 0;
  const hasLanguages = data.languages.length > 0;

  const navItems = [
    { id: 'whoami', label: ui.sections.whoami },
    hasTechStack ? { id: 'tech-stack', label: ui.sections.techStack } : null,
    hasExperience ? { id: 'experience', label: ui.sections.experience } : null,
    hasProjects ? { id: 'projects', label: ui.sections.projects } : null,
    hasCertifications ? { id: 'certificates', label: ui.sections.certifications } : null,
    hasVolunteering ? { id: 'volunteers', label: ui.sections.volunteering } : null,
    { id: 'contact', label: ui.sections.contact },
  ].filter((item): item is { id: string; label: string } => item !== null);

  const toggleLanguage = () => {
    const next: Locale = locale === 'en' ? 'ar' : 'en';
    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (docWithVT.startViewTransition) {
      docWithVT.startViewTransition(() => setLocale(next));
    } else {
      setLocale(next);
    }
  };

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (docWithVT.startViewTransition) {
      docWithVT.startViewTransition(() => setTheme(next));
    } else {
      setTheme(next);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(header.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${header.email}`;
    }
  };

  const handleContactSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio inquiry from ${contactName.trim() || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `${contactMessage.trim()}\n\nFrom: ${contactName.trim() || 'Visitor'}${
        contactEmail.trim() ? ` (${contactEmail.trim()})` : ''
      }`
    );
    window.location.href = `mailto:${header.email}?subject=${subject}&body=${body}`;
  };

  const closeMobileMenu = () => {
    if (mobileDetailsRef.current) {
      mobileDetailsRef.current.open = false;
    }
  };

  return (
    <>
      <div className="reading-progress-track no-print" aria-hidden="true">
        <div className="reading-progress-bar" />
      </div>

      <a href="#cv-main" className="skip-link no-print">
        {ui.skipToContent}
      </a>

      <div className="relative z-10 mx-auto w-full max-w-[var(--content-width)] px-[var(--page-gutter)] pt-[var(--page-top)] pb-[var(--page-bottom)]">
        <MarginStickers />
        {/* Monumental Editorial Masthead */}
        <header className="masthead">
          <h1 className="brand">
            <a href="#top">{header.name}</a>
          </h1>
          <p className="brand-subtitle">{header.subtitle}</p>
        </header>

        {/* Sentinel for sticky backdrop */}
        <div ref={topbarSentinelRef} className="h-px w-full" aria-hidden="true" />

        {/* Sticky Navigation & Controls Bar */}
        <div className={`topbar no-print ${isPinned ? 'is-pinned' : ''}`}>
          <div className="flex items-center justify-between gap-4">
            {/* Desktop Horizontal Nav */}
            <nav
              aria-label="Primary sections"
              className="hidden items-center gap-[clamp(18px,2.4vw,34px)] lg:flex"
            >
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={activeSection === item.id ? 'location' : undefined}
                  className="desktop-nav-link"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Mobile / Tablet Compact Dropdown Menu */}
            <details ref={mobileDetailsRef} className="relative lg:hidden">
              <summary className="flex min-h-[42px] cursor-pointer list-none items-center gap-2.5 text-sm font-medium text-[var(--muted)] hover:text-[var(--accent)]">
                <span className="grid gap-1.5" aria-hidden="true">
                  <span className="block h-px w-5 bg-current" />
                  <span className="block h-px w-3.5 bg-current" />
                  <span className="block h-px w-5 bg-current" />
                </span>
                <span>{ui.menuLabel}</span>
              </summary>
              <nav
                aria-label="Mobile sections"
                className="absolute inset-inline-start-0 top-[calc(100%+10px)] z-50 grid w-[min(250px,calc(100vw-48px))] rounded-lg border border-[var(--border)] bg-[var(--surface)] p-2 shadow-[0_18px_32px_var(--menu-shadow)]"
              >
                {navItems.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={closeMobileMenu}
                    aria-current={activeSection === item.id ? 'location' : undefined}
                    className={`rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                      activeSection === item.id
                        ? 'bg-[var(--background)] text-[var(--accent)]'
                        : 'text-[var(--text)] hover:text-[var(--accent)]'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </details>

            {/* Right Controls: Social Icons + Language Switch + Print CV */}
            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <ul className="m-0 flex list-none items-center gap-0.5 p-0 sm:gap-1">
                {header.socials.map((social) => (
                  <li
                    key={social.id}
                    className={social.comingSoon ? 'hidden sm:block' : ''}
                  >
                    {social.comingSoon || !social.url ? (
                      <span
                        title={social.label}
                        aria-label={social.label}
                        aria-disabled="true"
                        className="inline-flex h-9 w-9 cursor-default items-center justify-center rounded-lg text-[var(--muted)]/40 sm:h-10 sm:w-10"
                      >
                        <SocialIcon id={social.id} />
                      </span>
                    ) : (
                      <a
                        href={social.url}
                        target={social.id === 'email' ? undefined : '_blank'}
                        rel={social.id === 'email' ? undefined : 'noopener noreferrer'}
                        aria-label={social.label}
                        title={social.label}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[var(--muted)] transition-colors hover:bg-[var(--surface)] hover:text-[var(--accent)] sm:h-10 sm:w-10"
                      >
                        <SocialIcon id={social.id} />
                      </a>
                    )}
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  theme === 'dark' ? ui.switchToLightLabel : ui.switchToDarkLabel
                }
                title={
                  theme === 'dark' ? ui.switchToLightLabel : ui.switchToDarkLabel
                }
                aria-pressed={theme === 'light'}
                className="subtle-btn min-h-[38px] min-w-[38px] px-0 sm:min-h-[40px] sm:min-w-[40px]"
              >
                <ThemeIcon theme={theme} />
              </button>

              <button
                type="button"
                onClick={toggleLanguage}
                aria-label={ui.switchLangLabel}
                className="subtle-btn font-mono-tabular min-h-[38px] min-w-[44px] px-2.5 sm:min-h-[40px] sm:min-w-[52px] sm:px-3.5"
              >
                {ui.switchLangText}
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                aria-label={ui.downloadCv}
                className="primary-cta min-h-[38px] px-2.5 text-sm sm:min-h-[40px] sm:px-4"
              >
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M8 2.25V10.25M8 10.25L4.75 7M8 10.25L11.25 7M2.75 13.25H13.25"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="hidden sm:inline">{ui.downloadCv}</span>
                <span className="sm:hidden">CV</span>
              </button>
            </div>
          </div>
        </div>

        {/* Print-only Contact Line */}
        <p className="font-mono-tabular mt-2 hidden text-xs text-[var(--muted)] print:block">
          {header.location} · {header.email} · {header.socials[0]?.handle}
        </p>

        <main id="cv-main" className="mt-[clamp(44px,6.5vw,88px)]">
          {/* $ whoami Section */}
          <section id="whoami" className="portfolio-section">
            <h2 className="whoami-command" dir="ltr">
              <span className="whoami-prompt-symbol">$</span>
              <span>whoami</span>
              <span className="whoami-cursor no-print" aria-hidden="true" />
            </h2>

            <div className="max-w-[70ch] space-y-4 text-[clamp(1.02rem,1.4vw,1.16rem)] leading-[1.75] text-[var(--muted)]">
              {data.whoami.paragraphs.map((p, idx) => (
                <p key={idx} className="m-0">
                  {p}
                </p>
              ))}
            </div>

            {/* Compact Terminal-Inspired Personal Spec Readout */}
            <dl className="mt-8 grid max-w-[780px] grid-cols-1 gap-4 border-t border-[var(--line-color)] pt-6 sm:grid-cols-3">
              {data.whoami.facts.map((fact, idx) => (
                <div key={idx} className="space-y-1">
                  <dt className="font-mono-tabular text-xs text-[var(--accent)]">
                    {fact.key}
                  </dt>
                  <dd className="m-0 text-sm font-medium text-[var(--text)]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <a href="#tech-stack" className="intro-link no-print">
              <span className="intro-link-circle" aria-hidden="true">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 5V19M12 19L6.5 13.5M12 19L17.5 13.5"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span>{ui.exploreTechStack}</span>
            </a>
          </section>

          {/* Tech Stack */}
          {hasTechStack && (
            <>
              <StickerCluster stickers={STRIP_STICKERS_TOP} align="end" />
              <section id="tech-stack" className="portfolio-section">
                <h2 className="section-heading">{ui.sections.techStack}</h2>
                <div className="grid gap-[var(--tech-group-gap)]">
                  {data.techStack.map((group, gIdx) => (
                    <div key={gIdx} className="tech-field">
                      <h3 className="tech-field-title">{group.category}</h3>
                      <ul className="m-0 flex list-none flex-wrap gap-2.5 p-0">
                        {group.items.map((tech, tIdx) => (
                          <li key={tIdx} className="tech-chip">
                            <TechIcon name={tech.icon} />
                            <span>{tech.name}</span>
                            {tech.note && (
                              <span className="tech-chip-note">({tech.note})</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}

          {/* Experience */}
          {hasExperience && (
            <>
              <SectionDivider align="start" />
              <section id="experience" className="portfolio-section">
                <h2 className="section-heading">{ui.sections.experience}</h2>
                <TimelineBlock items={data.experience} />
              </section>
            </>
          )}

          {/* Education */}
          {hasEducation && (
            <>
              <SectionDivider align="end" />
              <section id="education" className="portfolio-section">
                <h2 className="section-heading">{ui.sections.education}</h2>
                <TimelineBlock items={data.education} />
              </section>
            </>
          )}

          {/* Projects */}
          {hasProjects && (
            <>
              <StickerCluster stickers={STRIP_STICKERS_MID} align="start" />
              <section id="projects" className="portfolio-section">
                <h2 className="section-heading">{ui.sections.projects}</h2>
                {data.projects.length > 0 ? (
                  <div className="divide-y divide-[var(--line-color)]">
                    {data.projects.map((project, idx) => (
                      <article key={idx} className="py-6 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-3">
                          <h3 className="m-0 text-xl font-semibold text-[var(--text)]">
                            {project.url || project.repoUrl ? (
                              <a
                                href={project.url || project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 transition-colors hover:text-[var(--accent)]"
                              >
                                <span>{project.name}</span>
                                <span aria-hidden="true" className="text-[var(--accent)]">
                                  ↗
                                </span>
                              </a>
                            ) : (
                              project.name
                            )}
                          </h3>
                          <div className="flex items-center gap-4 text-sm text-[var(--accent)]">
                            {project.url && (
                              <a
                                href={project.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline"
                              >
                                {ui.projectLinks.live} ↗
                              </a>
                            )}
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline"
                              >
                                {ui.projectLinks.source} ↗
                              </a>
                            )}
                          </div>
                        </div>
                        <p className="mt-2.5 max-w-[66ch] text-[0.98rem] leading-relaxed text-[var(--muted)]">
                          {project.summary}
                        </p>
                        {project.stack.length > 0 && (
                          <p className="font-mono-tabular mt-3 text-xs text-[var(--accent)]">
                            {project.stack.join(' · ')}
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                ) : (
                  data.projectsComingSoon && (
                    <ComingSoonNotice
                      notice={data.projectsComingSoon}
                      kind="projects"
                      locale={locale}
                      ownerName={header.name}
                    />
                  )
                )}
              </section>
            </>
          )}

          {/* Certifications */}
          {hasCertifications && (
            <>
              <StickerCluster stickers={STRIP_STICKERS_LOWER} align="end" />
              <section id="certificates" className="portfolio-section">
                <h2 className="section-heading">{ui.sections.certifications}</h2>
                {data.certifications.length > 0 ? (
                  <ul className="m-0 divide-y divide-[var(--line-color)] p-0">
                    {data.certifications.map((cert, idx) => (
                      <li
                        key={idx}
                        className="flex flex-col justify-between gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline"
                      >
                        <div>
                          <h3 className="m-0 text-base font-semibold text-[var(--text)]">
                            {cert.name}
                          </h3>
                          <p className="mt-1 text-sm text-[var(--muted)]">
                            {cert.issuer}
                            {cert.credentialUrl && (
                              <>
                                {' · '}
                                <a
                                  href={cert.credentialUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-[var(--accent)] hover:underline"
                                >
                                  {ui.credentialLink} ↗
                                </a>
                              </>
                            )}
                          </p>
                        </div>
                        <span className="font-mono-tabular shrink-0 text-sm text-[var(--muted)]">
                          {cert.date}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  data.certificationsComingSoon && (
                    <ComingSoonNotice
                      notice={data.certificationsComingSoon}
                      kind="certifications"
                      locale={locale}
                      ownerName={header.name}
                    />
                  )
                )}
              </section>
            </>
          )}

          {/* Leadership & Volunteering */}
          {hasVolunteering && (
            <>
              <SectionDivider align="start" />
              <section id="volunteers" className="portfolio-section">
                <h2 className="section-heading">{ui.sections.volunteering}</h2>
                <TimelineBlock items={data.volunteering} />
              </section>
            </>
          )}

          {/* Languages */}
          {hasLanguages && (
            <>
              <SectionDivider align="end" />
              <section id="languages" className="portfolio-section">
                <h2 className="section-heading">{ui.sections.languages}</h2>
                <dl className="grid max-w-[760px] grid-cols-1 gap-4 sm:grid-cols-2">
                  {data.languages.map((lang, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[var(--chip-border)] bg-[var(--chip-background)] px-5 py-4"
                    >
                      <dt className="text-base font-semibold text-[var(--text)]">
                        {lang.name}
                      </dt>
                      <dd className="m-0 mt-1 text-sm text-[var(--muted)]">
                        {lang.level}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            </>
          )}

          {/* Contact Panel */}
          <SectionDivider align="start" />
          <section id="contact" className="portfolio-section no-print">
            <h2 className="section-heading">{ui.sections.contact}</h2>
            <div className="contact-panel grid grid-cols-1 gap-8 lg:grid-cols-[minmax(240px,36%)_1fr] lg:gap-14">
              <div className="flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <p className="m-0 text-lg font-medium leading-relaxed text-[var(--text)]">
                    {ui.contactForm.lead}
                  </p>
                  <p className="m-0 text-sm leading-relaxed text-[var(--muted)]">
                    {ui.contactForm.sublead}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${header.email}`}
                      className="font-mono-tabular text-sm text-[var(--accent)] underline underline-offset-4"
                    >
                      {header.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="subtle-btn min-h-[34px] px-3 text-xs"
                    >
                      {copied ? ui.emailCopied : ui.copyEmail}
                    </button>
                  </div>

                  {header.socials[0]?.url && (
                    <a
                      href={header.socials[0].url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono-tabular inline-flex items-center gap-2 text-sm text-[var(--muted)] transition-colors hover:text-[var(--accent)]"
                    >
                      <SocialIcon id="github" />
                      <span className="underline underline-offset-4">
                        {header.socials[0].handle}
                      </span>
                    </a>
                  )}

                  <p className="font-mono-tabular m-0 text-xs text-[var(--muted)]">
                    {header.location}
                  </p>
                </div>
              </div>

              <form onSubmit={handleContactSubmit} className="grid gap-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="grid gap-1.5 text-sm font-medium text-[var(--muted)]">
                    <span>{ui.contactForm.nameLabel}</span>
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder={ui.contactForm.namePlaceholder}
                      className="contact-input"
                    />
                  </label>
                  <label className="grid gap-1.5 text-sm font-medium text-[var(--muted)]">
                    <span>{ui.contactForm.emailLabel}</span>
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder={ui.contactForm.emailPlaceholder}
                      className="contact-input"
                    />
                  </label>
                </div>

                <label className="grid gap-1.5 text-sm font-medium text-[var(--muted)]">
                  <span>{ui.contactForm.messageLabel}</span>
                  <textarea
                    rows={4}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder={ui.contactForm.messagePlaceholder}
                    className="contact-input resize-y"
                  />
                </label>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button type="submit" className="primary-cta">
                    {ui.contactForm.submitLabel}
                  </button>
                  <span className="text-xs text-[var(--muted)]">
                    {ui.contactForm.helperNote}
                  </span>
                </div>
              </form>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="no-print mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--line-color)] pt-5 text-sm text-[var(--muted)]">
          <span>{ui.copyright}</span>
          <a
            href="#top"
            className="inline-flex min-h-[40px] items-center gap-2 transition-colors hover:text-[var(--accent)]"
          >
            <span>{ui.backToTop}</span>
            <span aria-hidden="true">↑</span>
          </a>
        </footer>
      </div>
    </>
  );
}
