// Shared helpers for reading content collections. Pages use these instead of
// calling getCollection directly so draft handling and sorting stay consistent.
import {
  getCollection,
  getEntries,
  getEntry,
  type CollectionEntry,
  type CollectionKey,
} from 'astro:content';

/** Drafts are visible in `npm run dev` (with a Draft badge) and hidden in production builds. */
export const showDrafts = import.meta.env.DEV;

type MaybeDraft = { data: object };
export const isDraft = (entry: MaybeDraft) => (entry.data as { draft?: boolean }).draft === true;
export const isVisible = (entry: MaybeDraft) => showDrafts || !isDraft(entry);

export async function getVisible<C extends CollectionKey>(collection: C) {
  const all = (await getCollection(collection)) as CollectionEntry<C>[];
  return all.filter(isVisible);
}

/** Resolve a list of references, dropping any that are missing or hidden drafts. */
export async function resolve<C extends CollectionKey>(
  refs: { collection: C; id: string }[] | undefined,
): Promise<CollectionEntry<C>[]> {
  if (!refs || refs.length === 0) return [];
  const entries = (await getEntries(refs as never)) as (CollectionEntry<C> | undefined)[];
  return entries.filter((e): e is CollectionEntry<C> => Boolean(e) && isVisible(e!));
}

async function single<C extends 'settings' | 'navigation' | 'featured'>(collection: C) {
  const entry = await getEntry(collection, collection);
  if (!entry) throw new Error(`Missing src/content file for "${collection}"`);
  return entry.data as CollectionEntry<C>['data'];
}

export const getSettings = () => single('settings');
export const getNavigation = () => single('navigation');
export const getFeatured = () => single('featured');

export async function getPage(id: string) {
  const page = await getEntry('pages', id);
  if (!page) throw new Error(`Missing src/content/${id}/index.md`);
  return page;
}

/** True when an entry has a written story (Markdown body), so it earns a detail page. */
export const hasStory = (entry: { body?: string }) => Boolean(entry.body?.trim());

// ── Base path ───────────────────────────────────────────────────────────────

const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/**
 * Prefix a site-internal path with the configured base path (for example
 * `/my-repo` on a GitHub project site) so links work wherever the site is
 * hosted. External links, `#anchors` and `mailto:` are returned unchanged,
 * and calling it twice is safe.
 */
export function withBase(href: string): string;
export function withBase(href: string | undefined): string | undefined;
export function withBase(href?: string) {
  if (!href || !base || !href.startsWith('/') || href.startsWith('//')) return href;
  if (href === base || href.startsWith(`${base}/`) || href.startsWith(`${base}#`)) return href;
  return `${base}${href}`;
}

// ── URLs ────────────────────────────────────────────────────────────────────

export const areaUrl = (area: CollectionEntry<'areas'>) => withBase(`/research/${area.id}/`);
export const projectUrl = (project: CollectionEntry<'projects'>) =>
  withBase(`/research/${project.data.area.id}/${project.id}/`);
export const leadershipUrl = (entry: CollectionEntry<'leadership'>) => withBase(`/leadership/${entry.id}/`);
export const updateUrl = (entry: CollectionEntry<'updates'>) => withBase(`/updates/${entry.id}/`);
export const personalUrl = (entry: CollectionEntry<'personal'>) => withBase(`/personal/${entry.id}/`);
export const honorUrl = (entry: CollectionEntry<'honors'>) => withBase(`/about/#honor-${entry.id}`);

// ── Sorting ─────────────────────────────────────────────────────────────────

export const byOrder = <T extends { data: { order: number } }>(a: T, b: T) =>
  a.data.order - b.data.order;
export const byDateDesc = <T extends { data: { date: Date } }>(a: T, b: T) =>
  b.data.date.getTime() - a.data.date.getTime();
export const byStartDesc = <T extends { data: { start: Date } }>(a: T, b: T) =>
  b.data.start.getTime() - a.data.start.getTime();
export const byYearDesc = <T extends { data: { year: number } }>(a: T, b: T) =>
  b.data.year - a.data.year;

// ── Formatting ──────────────────────────────────────────────────────────────

const fullDate = new Intl.DateTimeFormat('en-US', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});
const monthYear = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});

export const formatDate = (date: Date) => fullDate.format(date);
export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

export function formatRange(start: Date, end?: Date, precision: 'month' | 'year' = 'month') {
  const fmt = (d: Date) => (precision === 'year' ? String(d.getUTCFullYear()) : monthYear.format(d));
  if (!end) return `${fmt(start)} – Present`;
  const a = fmt(start);
  const b = fmt(end);
  return a === b ? a : `${a} – ${b}`;
}

// ── Publications ────────────────────────────────────────────────────────────

export const publicationTypeLabel: Record<CollectionEntry<'publications'>['data']['type'], string> = {
  journal: 'Journal',
  conference: 'Conference',
  chapter: 'Chapter',
  preprint: 'Preprint',
  talk: 'Talk',
  poster: 'Poster',
};

export const publicationGroups = [
  { id: 'articles', title: 'Journal articles', types: ['journal', 'conference', 'chapter'] },
  { id: 'preprints', title: 'Preprints', types: ['preprint'] },
  { id: 'presentations', title: 'Talks & posters', types: ['talk', 'poster'] },
] as const;

export const updateTypeLabel: Record<CollectionEntry<'updates'>['data']['type'], string> = {
  research: 'Research',
  publication: 'Publication',
  award: 'Recognition',
  talk: 'Talk',
  leadership: 'Leadership',
  news: 'News',
};

export const statusLabel = { ongoing: 'Ongoing', completed: 'Completed', planned: 'Planned' } as const;

export const leadershipKindLabel = {
  role: 'Leadership role',
  initiative: 'Community initiative',
  outreach: 'Outreach',
} as const;

export const personalKindLabel = {
  story: 'Story',
  milestone: 'Milestone',
  collection: 'Collection',
} as const;

// ── Section visibility ──────────────────────────────────────────────────────

/** Sections with zero visible entries are hidden from navigation and the homepage. */
export async function getSectionCounts() {
  const [projects, publications, leadership, updates, personal] = await Promise.all([
    getVisible('projects'),
    getVisible('publications'),
    getVisible('leadership'),
    getVisible('updates'),
    getVisible('personal'),
  ]);
  return {
    '/research/': projects.length,
    '/publications/': publications.length,
    '/leadership/': leadership.length,
    '/updates/': updates.length,
    '/personal/': personal.length,
  } as Record<string, number>;
}

/** Keep a link unless it points at a section that currently has no entries. */
export function linkIsLive(href: string, counts: Record<string, number>) {
  const key = Object.keys(counts).find((k) => href.startsWith(k));
  return key === undefined || counts[key] > 0;
}
