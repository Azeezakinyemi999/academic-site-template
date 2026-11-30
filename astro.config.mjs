// @ts-check
import { defineConfig } from 'astro/config';

// Where the site is hosted. On GitHub Pages this works it out automatically
// from the repository name, so most people never need to touch it:
//   - repo named `<username>.github.io` → https://<username>.github.io/
//   - any other repo name, e.g. `website` → https://<username>.github.io/website/
// For a custom domain, set SITE_URL (e.g. https://yourname.com) and
// BASE_PATH=/ as repository variables, or replace the values below.
const [owner = '', repo = ''] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserSite = repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

const site = process.env.SITE_URL || (owner ? `https://${owner.toLowerCase()}.github.io` : 'http://localhost:4321');
const base = process.env.BASE_PATH || (repo && !isUserSite ? `/${repo}` : undefined);

// https://astro.build/config
export default defineConfig({
  site,
  base,
});
