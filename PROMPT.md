# Upgraded Architectural Developer Portfolio & CV Prompt

Build a refined architectural developer portfolio and digital CV using **Astro, React, TypeScript, and Tailwind CSS** for **Turki Al-Bariqi**, a Computer Science student at Shaqra University focused on Linux systems, cloud servers, open-source software, AI automation harnesses, and Pine Script technical trading.

## 1. Visual Direction & Color Tokens

Create an editorial dark-navy developer portfolio inspired by architectural print systems and terminal craft:
- Page canvas: `#131E3A` overlaid with a subtle `24px x 24px` dot grid (`color-mix(in srgb, #73c9e8 13%, transparent)`) and a restrained top-edge tint wash.
- Surface layers: `#1C2B4D` for interactive tech tiles, editorial notices, and the contact panel; hairline borders at `color-mix(in srgb, #627b9d 42%, transparent)`.
- Typography colors: `#F4F7FC` primary text, `#B8C5DC` muted secondary text, and `#73C9E8` ice-cyan accent.
- Typography pairing:
  - **Manrope** for English display & body copy
  - **IBM Plex Sans Arabic** for Arabic RTL mode
  - **IBM Plex Mono** (`tabular-nums`) for terminal prompts, dates, and technical readouts
- Wide architectural rhythm (`max-width: 1320px`, fluid gutters `clamp(24px, 5vw, 68px)`) with a top reading progress hairline.

## 2. Core Sections & Signature Interactions

1. **Monumental Display Masthead & Sticky Topbar**
   - Full-scale display name (`clamp(3rem, 9.6vw, 8.2rem)`, tight `-0.055em` tracking) and crisp ice-cyan positioning subtitle.
   - Sticky horizontal navigation bar below the masthead that pins with a subtle blurred navy backdrop on scroll, highlights the active section via `IntersectionObserver`, and collapses cleanly into an accessible mobile menu.
   - Right-side controls: GitHub, LinkedIn, and Email icon links, an instant `EN / عربي` switcher with View Transition animation, and a **Download CV** button for A4 PDF printing.
2. **`$ whoami` Interactive Terminal Bio**
   - Opens directly with a monospace `$ whoami` prompt and subtle blinking cursor.
   - Concise, grounded bio paired with a 4-column system readout (`university`, `daily_os`, `focus`, `soundtrack`) and a circular-arrow anchor link to `#tech-stack`.
3. **`#tech-stack` Categorized Icon Grid**
   - Two-column category rows separated by subtle hairlines (`Programming Languages`, `Databases`, `AI & Agent Harnesses`, `Systems & Cloud`, `Development & Deployment`).
   - Interactive dark-navy tiles featuring bespoke inline SVG icons for every technology, subtle hover border highlights, and concise metadata notes (e.g. `Linux (5+ yrs)`).
4. **Scroll-Filled Vertical Timelines (`Experience`, `Education`, `Volunteering`)**
   - Two-column layout pairing organization headers on the left with a vertical timeline (`border-inline-start`) and circular markers on the right that fills progressively in `#73C9E8` on scroll via `animation-timeline: view()`.
5. **Curated "Coming Soon" Editorial Banners (`Projects` & `Certifications`)**
   - When `projects` or `certifications` arrays are empty, display a bespoke architectural notice banner (`#1C2B4D` surface with dot-grid texture, `3px` ice-cyan start border, custom geometric SVG icon, `COMING SOON` indicator, and upcoming topic previews).
   - Adding items to `src/data/cv.ts` automatically replaces the banner with structured entries.
6. **Languages & Split Contact Panel**
   - Compact two-column language cards and a `#1C2B4D` rounded contact panel featuring one-click email copy and a pre-filled mail composer.
7. **Print-Optimized A4 Mode (`@media print`)**
   - Automatically switches to crisp black-on-white typography on A4 paper, hides navigation/forms/dividers, and prevents broken entries across pages.
