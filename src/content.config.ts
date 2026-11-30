// Content model for the whole site. One collection per kind of entry, as laid
// out in Stage 3 of docs/Personal_Website_Blueprint.docx. Every page renders
// from these collections; no entry text is hard-coded in page files.
import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** Entries marked draft show in local preview but never in the production build. */
const draft = z.boolean().default(false);

/** IDs are file names without the extension, e.g. `research-1`. */
const fileId = ({ entry }: { entry: string }) =>
  entry.split('/').pop()!.replace(/\.(md|mdx|ya?ml)$/, '');

const link = z.object({ label: z.string(), href: z.string() });

// ── Site-wide settings ──────────────────────────────────────────────────────

const settings = defineCollection({
  loader: glob({ base: './src/content/site', pattern: 'settings.yml', generateId: fileId }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    focus: z.string(),
    intro: z.string(),
    description: z.string(),
    /** Names to bold in publication author lists. */
    authorNames: z.array(z.string()).default([]),
    cv: z.string().optional(),
    contact: z.object({
      label: z.string(),
      href: z.string(),
      note: z.string().optional(),
      /** Large line in the footer that links to the Contact page. */
      invite: z.string().default("Let's talk research, collaboration or ideas."),
    }),
    profiles: z.array(link).default([]),
    /** Ask search engines not to index the site (while it still shows placeholders). */
    hideFromSearch: z.boolean().default(false),
  }),
});

const navigation = defineCollection({
  loader: glob({ base: './src/content/site', pattern: 'navigation.yml', generateId: fileId }),
  schema: z.object({
    primary: z.array(link),
    footer: z.array(link).default([]),
  }),
});

const featured = defineCollection({
  loader: glob({ base: './src/content/home', pattern: 'featured.yml', generateId: fileId }),
  schema: z.object({
    research: z.array(reference('projects')).default([]),
    leadership: z.array(reference('leadership')).default([]),
    publications: z.array(reference('publications')).default([]),
    honors: z.array(reference('honors')).default([]),
    personal: reference('personal').optional(),
  }),
});

// ── Section introductions (content/<section>/index.md) ─────────────────────

const pages = defineCollection({
  loader: glob({
    base: './src/content',
    pattern: '{about,research,publications,leadership,updates,personal,contact}/index.md',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      intro: z.string().optional(),
      portrait: image().optional(),
      portraitAlt: z.string().optional(),
    }),
});

// ── About ───────────────────────────────────────────────────────────────────

const education = defineCollection({
  loader: glob({ base: './src/content/about/education', pattern: '*.md', generateId: fileId }),
  schema: z.object({
    degree: z.string(),
    institution: z.string(),
    location: z.string().optional(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    note: z.string().optional(),
    draft,
  }),
});

const experience = defineCollection({
  loader: glob({ base: './src/content/about/experience', pattern: '*.md', generateId: fileId }),
  schema: z.object({
    title: z.string(),
    organization: z.string(),
    location: z.string().optional(),
    start: z.coerce.date(),
    end: z.coerce.date().optional(),
    contribution: z.string(),
    draft,
  }),
});

const honors = defineCollection({
  loader: glob({ base: './src/content/about/honors', pattern: '*.md', generateId: fileId }),
  schema: z.object({
    name: z.string(),
    issuer: z.string(),
    year: z.number(),
    url: z.string().optional(),
    note: z.string().optional(),
    draft,
  }),
});

// ── Research ────────────────────────────────────────────────────────────────

const areas = defineCollection({
  loader: glob({
    base: './src/content/research',
    pattern: '*/index.md',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number().default(0),
    draft,
  }),
});

const projects = defineCollection({
  loader: glob({ base: './src/content/research', pattern: '*/projects/*.md', generateId: fileId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      area: reference('areas'),
      question: z.string().optional(),
      status: z.enum(['ongoing', 'completed', 'planned']).optional(),
      period: z.string().optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      caption: z.string().optional(),
      order: z.number().default(0),
      draft,
    }),
});

// ── Publications & presentations ────────────────────────────────────────────

const publications = defineCollection({
  loader: glob({ base: './src/content/publications/entries', pattern: '*.md', generateId: fileId }),
  schema: z.object({
    title: z.string(),
    authors: z.array(z.string()),
    venue: z.string().optional(),
    year: z.number(),
    type: z.enum(['journal', 'conference', 'chapter', 'preprint', 'talk', 'poster']),
    status: z.string().optional(),
    url: z.string().optional(),
    doi: z.string().optional(),
    projects: z.array(reference('projects')).default([]),
    draft,
  }),
});

// ── Leadership & community ──────────────────────────────────────────────────

const leadership = defineCollection({
  loader: glob({ base: './src/content/leadership/entries', pattern: '*.md', generateId: fileId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      organization: z.string(),
      kind: z.enum(['role', 'initiative', 'outreach']),
      start: z.coerce.date(),
      end: z.coerce.date().optional(),
      summary: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      links: z.array(link).default([]),
      draft,
    }),
});

// ── Updates ─────────────────────────────────────────────────────────────────

const updates = defineCollection({
  loader: glob({ base: './src/content/updates/entries', pattern: '*.md', generateId: fileId }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    type: z.enum(['research', 'publication', 'award', 'talk', 'leadership', 'news']),
    summary: z.string(),
    /** Public source to link to when the update has no story of its own. */
    link: z.string().optional(),
    projects: z.array(reference('projects')).default([]),
    publications: z.array(reference('publications')).default([]),
    honors: z.array(reference('honors')).default([]),
    leadership: z.array(reference('leadership')).default([]),
    draft,
  }),
});

// ── Beyond research ─────────────────────────────────────────────────────────

const personal = defineCollection({
  loader: glob({ base: './src/content/personal/entries', pattern: '*.md', generateId: fileId }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date().optional(),
      kind: z.enum(['story', 'milestone', 'collection']),
      summary: z.string(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      gallery: z
        .array(z.object({ src: image(), alt: z.string(), caption: z.string().optional() }))
        .default([]),
      order: z.number().default(0),
      draft,
    }),
});

export const collections = {
  settings,
  navigation,
  featured,
  pages,
  education,
  experience,
  honors,
  areas,
  projects,
  publications,
  leadership,
  updates,
  personal,
};
