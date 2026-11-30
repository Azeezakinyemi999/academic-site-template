# Academic Site Template

A personal website template for researchers, PhD students and academics, built with [Astro](https://astro.build). It has pages for research projects, publications, leadership, news updates and personal stories. Every page is filled with placeholder content, so you can see the whole site working before you write a word.

**[See the live demo →](https://academic-site-template-zeta.vercel.app/)**

**Features**

- Home, About, Research (areas and project pages), Publications & Presentations, Leadership & Community, Updates, Beyond Research and Contact pages
- All content in plain Markdown and YAML files: one file per project, paper, role or update
- Entries link to each other by ID: a paper tagged with a project appears on both pages
- Drafts: mark an entry `draft: true` to preview it locally without publishing it
- Sections with no entries hide themselves, from the menu too
- Responsive layout with a mobile menu, automatic dark mode and optimised images
- Self-hosted fonts and no tracking
- One-click publishing to GitHub Pages, free

## Quick start

1. Click **Use this template → Create a new repository** at the top of this page.
   - Name it `<your-username>.github.io` to publish at `https://<your-username>.github.io/`.
   - Any other name (e.g. `website`) publishes at `https://<your-username>.github.io/website/`. Both work with no configuration.
2. In your new repository go to **Settings → Pages** and set **Source** to **GitHub Actions**. The first automatic run (from creating the repository) fails because Pages wasn't on yet. Re-run it from the **Actions** tab, or just make your first edit.
3. Edit any file on `main` (start with `src/content/site/settings.yml`). Every push publishes the site, in about two minutes.

### Or host it on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FAzeezakinyemi999%2Facademic-site-template)

The button copies the template into a new GitHub repository of yours and publishes it on Vercel. The free Hobby plan covers personal sites, and every push to `main` redeploys. No settings are needed: `vercel.json` and `astro.config.mjs` take care of it. If you host on Vercel, you can delete `.github/workflows/deploy.yml`.

### Working on your computer

You need [Node.js](https://nodejs.org) 24 LTS (22.23.4 or newer works).

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
npm install
npm run dev
```

Open http://localhost:4321. Pages update as you save files.

## Making it yours

All the writing lives in `src/content/`. Each placeholder file explains what belongs in it, so you can replace them one at a time.

| To change | Edit |
|---|---|
| Your name, role, intro, CV link, contact and profile links | `src/content/site/settings.yml` |
| Keep search engines away until you launch | `hideFromSearch` in `settings.yml`. It starts as `true`; set it to `false` once your real content is in |
| Menu items | `src/content/site/navigation.yml` |
| What appears on the homepage, and in what order | `src/content/home/featured.yml` |
| About page biography and portrait | `src/content/about/index.md` |
| Education, experience, honors | One file each in `src/content/about/education/`, `experience/`, `honors/` |
| Research areas | `src/content/research/<area>/index.md` |
| Research projects | `src/content/research/<area>/projects/<project>.md` |
| Publications, talks, posters | `src/content/publications/entries/` |
| Leadership roles and initiatives | `src/content/leadership/entries/` |
| News updates | `src/content/updates/entries/` |
| Personal stories and galleries | `src/content/personal/entries/` |
| Page introductions | `index.md` in each folder under `src/content/` |
| Your CV | Replace `public/cv-placeholder.pdf` and update `cv:` in `settings.yml` |

### How entries work

- **File names become addresses.** `research-1.md` is published at `/research/<area>/research-1/`. The homepage list in `featured.yml` refers to entries by these file names.
- **Linking entries.** A publication with `projects: [research-1]` is listed on that project's page. Updates can link to projects, publications, honors and leadership roles the same way.
- **Detail pages are automatic.** A leadership role, update or personal story gets its own page only when its file has text below the `---` front matter. Without text, it shows as a single entry on its listing page.
- **Images.** Put images in `src/assets/` and point to them with a relative path, e.g. `image: ../../../assets/my-photo.jpg`. They're resized and compressed automatically. Delete `src/assets/placeholders/` once nothing uses it.
- **Drafts.** Add `draft: true` to any entry. It shows with a "Draft" badge in `npm run dev` and is left out of the published site.
- **Mistakes are caught early.** If a required field is missing or `featured.yml` names an entry that doesn't exist, the build stops and says which file to fix.

### Changing the design

Colours, fonts, type sizes and spacing are defined once at the top of `src/styles/global.css`. Change them there to restyle the whole site, including dark mode. Page layouts are in `src/pages/` and shared pieces (header, footer, cards) in `src/components/`.

## Custom domain

**On Vercel:** add the domain under your project's **Settings → Domains**. The site picks up the new address automatically on the next deploy.

**On GitHub Pages:**

1. Add your domain under **Settings → Pages → Custom domain** and follow GitHub's DNS instructions.
2. Under **Settings → Secrets and variables → Actions → Variables**, add `SITE_URL` (e.g. `https://yourname.com`) and `BASE_PATH` set to `/`.
3. Re-run the deploy workflow, or push any change.

## Notes

- Links you write inside Markdown text should be full addresses or start with your site's base path if it's hosted under a sub-path (e.g. `/website/research/`).
- `npm run build` builds the production site into `dist/`, and `npm run preview` serves it locally.
- `npx astro check` type-checks the project.

## License

[MIT](LICENSE). Use it, change it and share it freely. The fonts (Instrument Serif, Hanken Grotesk, IBM Plex Mono) are under the SIL Open Font License.
