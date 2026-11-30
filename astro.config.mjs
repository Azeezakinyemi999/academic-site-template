// @ts-check
import { defineConfig } from 'astro/config';

// Where the site is hosted. This works it out automatically, so most people
// never need to touch it:
//   - Vercel → your project's production address (e.g. https://my-site.vercel.app/)
//   - GitHub Pages, repo named `<username>.github.io` → https://<username>.github.io/
//   - GitHub Pages, any other repo name, e.g. `website` → https://<username>.github.io/website/
// For a custom domain on GitHub Pages, set SITE_URL (e.g. https://yourname.com)
// and BASE_PATH=/ as repository variables, or replace the values below.
const env = process.env;
const vercelHost = env.VERCEL_PROJECT_PRODUCTION_URL;
const [owner = '', repo = ''] = env.GITHUB_ACTIONS === 'true' ? (env.GITHUB_REPOSITORY ?? '').split('/') : [];
const isUserSite = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

const site =
  env.SITE_URL ||
  (vercelHost && `https://${vercelHost}`) ||
  (owner && `https://${owner.toLowerCase()}.github.io`) ||
  'http://localhost:4321';
const base = env.BASE_PATH || (repo && !isUserSite ? `/${repo}` : undefined);

// https://astro.build/config
export default defineConfig({
  site,
  base,
});
