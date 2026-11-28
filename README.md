# Turki Al-Bariqi | Editorial Digital CV

A minimalist editorial CV built with **Astro, React, TypeScript, and Tailwind CSS**.

## Highlights

- Editorial dark navy palette (`#131E3A`) with restrained typography (`IBM Plex Sans` + `IBM Plex Mono`).
- English (LTR) default with instant Arabic (RTL) toggle.
- Print-optimized A4 stylesheet (`@media print`) that automatically converts to crisp black-on-white typography for PDF export.
- Single structured data file (`src/data/cv.ts`) with automatic empty-section hiding and curated "Adding soon" editorial notices for **Projects** and **Certifications**.
- Upgraded design prompt saved in `PROMPT.md`.

## Quick Start

```bash
pnpm install
pnpm dev
```

Build for production:

```bash
pnpm build
pnpm preview
```

## Updating Your Content

Edit `src/data/cv.ts`:
- Update `header.email` and `header.socials` with your real links.
- Add entries to `projects` or `certifications` — as soon as an array is non-empty, it automatically replaces the "Adding soon" banner with your structured items.
