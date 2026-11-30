# Academic site template

A personal academic website built with Astro 7. Every page renders from content collections in `src/content/`, which start out filled with placeholder entries. `README.md` explains how a user customizes it.

@AGENTS.md

## Stack

- Astro 7, static output, TypeScript strict. Node >= 22.23.4 (`.nvmrc` pins 24 LTS).
- Plain CSS: component-scoped styles plus `src/styles/global.css`, whose top section holds every design token. Add no UI framework or Tailwind unless the user asks for one.
- Hosted on GitHub Pages (`.github/workflows/deploy.yml`) or Vercel (`vercel.json`). `astro.config.mjs` derives `site` and `base` from `GITHUB_REPOSITORY`, or from `SITE_URL` / `BASE_PATH` when set.

## Rules

- One file per entry under `src/content/<section>/`. Pages render from collections; never hard-code entry text in page files. The schemas are in `src/content.config.ts`.
- Link records by ID with `reference()`. Homepage selections live in `src/content/home/featured.yml`.
- Wrap every internal link in `withBase()` from `src/lib/content.ts` (the URL helpers there already do), so the site works under a sub-path such as `/website/`.
- Entries with `draft: true` never appear in production builds. A section with zero published entries is hidden, both on its page and on the homepage.
- File names are URL slugs. Don't rename a published entry without adding a redirect.
- Keep the placeholder edge cases when changing components: a project with no image, a long title, a draft, entries with no story, an update that links to its source.

## Working conventions

- Astro 7 is newer than most training data: check current docs (Context7 or docs.astro.build) before using an Astro API.
- After any change, `npm run build` and `npx astro check` must pass. For UI changes, look at the page at desktop and mobile widths.
- Optimised images go in `src/assets/`. Files offered for download go in `public/`.
