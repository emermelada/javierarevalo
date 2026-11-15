# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Javier Arévalo's portfolio/CV, live at **cv.javierarevalo.dev** (GitHub Pages,
custom domain via `public/CNAME`, TLS through Cloudflare). Built with **Astro**
(static output, no client framework), hand-written CSS and ~15 lines of vanilla JS.

## Commands

```bash
npm run dev       # dev server at http://localhost:4321
npm run build     # static build to dist/
npm run preview   # serve dist/
```

No tests or linting. Deployment: push to `main` → `.github/workflows/deploy.yml`
builds and publishes to GitHub Pages (Pages source = GitHub Actions).

## Architecture

- `src/styles/global.css`: the entire design system, token-driven, organised
  with `@layer tokens, base, layout, components, utilities`. All colour, type
  and spacing come from the `:root` block; prefer changing a custom property
  over adding an override. Design language is **research paper**: white page,
  IBM Plex Sans for structure, Source Serif 4 for reading, one Nordic blue
  accent (`--accent`). Home sections are full-width bands (every other one
  tinted, the award band dark), each with its title on top of its content. Audience it is written for: admissions committees and engineers.
- `src/layouts/Base.astro`: `<head>`, sticky header, contact footer, and the
  only JavaScript (copy-email, degrades to `mailto:`).
- `src/content/work/*.md`: one case study per project (`work` collection,
  schema in `src/content.config.ts`). Frontmatter feeds the home card and case
  header; the markdown body is the Problem/Solution/Result narrative.
- `src/data/cv.ts`: **the CV content itself** (profile, pitch, about, award,
  experience, education, certifications, skills). Read by both the home page
  and `/cv/`, so facts can never drift between the site and the PDF. Edit
  content here, not in the markup.
- `src/pages/index.astro`: home; renders the data module plus the work cards.
- `src/pages/cv.astro` + `src/styles/cv.css`: the printable one-page A4 CV.
  Standalone document (no `Base.astro`, no JS), print-first units, `noindex`.
  This is what `public/cv.pdf` is generated from.
- `src/pages/og-card.astro` + `scripts/make-og.sh`: the 1200x630 Open Graph
  card and the script that captures it to `public/og.jpg`. Reads `profile`
  from `src/data/cv.ts`; re-run the script after changing the role.
- `src/pages/work/[slug].astro`: case-study template. Its media slot renders a
  lead YouTube video (`youtube` in frontmatter) as a poster that loads the player
  only on click; such a case places its pictures inside the markdown as
  `<figure class="case-figure">` (add `case-figure--pair` for two side by side),
  at the text's width. Without one: a self-hosted clip (`video`, set beside the
  text), else the `gallery` screenshots, else nothing. Phone captures sit side
  by side; a landscape capture takes a full row.
  `highlights` (value + label pairs) adds an "At a glance" rail beside the text
  with the case's links under it; it sticks while reading and drops between the
  lead media and the text on a phone.
- The dark band under the hero features one case (`award.case` in `cv.ts`);
  that case is left out of the Projects list. Every win goes in `competitions`.

## Conventions

- **No scroll-triggered motion.** Hover and focus states only. The scroll
  reveal of the previous design was removed on purpose; don't bring it back.
- **Accessibility is part of "done"**: semantic landmarks, skip link, visible
  focus, `aria` labels on icon-only controls, alt text. Touch targets get
  vertical padding under `@media (pointer: coarse)` so they clear the 24px of
  WCAG 2.5.8; padding on an inline link grows the hit area without moving the
  layout, but check it does not overlap its neighbours.
- **The PDF is a build artifact.** `public/cv.pdf` comes from the `/cv/` route
  via `bash scripts/make-pdf.sh` (headless Chromium). Never hand-edit it, and
  re-run the script after touching `src/data/cv.ts` or `cv.css`. It must stay
  **one A4 page**, verified with `pdfinfo public/cv.pdf`. The `@media print`
  block in `global.css` is only a fallback for printing the site itself.
- New project = new markdown file in `src/content/work/` with the next `order`
  value; the home list and prev/next case navigation pick it up automatically.
  `cv: false` keeps a project off the one-page PDF (the site still lists it);
  that is the lever when the sheet spills onto a second page.
- English only. No cache-buster needed (Astro hashes assets).
