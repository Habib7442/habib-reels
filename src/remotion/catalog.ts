/** Plain template info, safe to import from server components (no Remotion code). */
export type TemplateInfo = {
  /** permanent id, `tNN-name`; past renders reference it */
  id: string;
  name: string;
  description: string;
  /** gallery filter pill, e.g. "Fashion" */
  category: string;
  minPhotos: number;
  maxPhotos: number;
  /** sample photos for gallery previews and to fill empty slots in the editor */
  demoPhotos: string[];
  /** frame the gallery tile starts on (a good-looking frame, not the empty frame 0) */
  posterFrame: number;
  /** what the template suits, for the template page copy, e.g. "outfit drops, lookbooks and shopping hauls" */
  bestFor: string;
  /** last time the template changed (YYYY-MM-DD), for the sitemap's lastmod */
  updated: string;
};

/** The 4 photos we own (t01's). New templates share them until they get their own (prompts/more-templates.md). */
const T01_PHOTOS = [1, 2, 3, 4].map((n) => `/assets/templates/t01-summer-grid/0${n}.jpg`);
const T02_PHOTOS = [1, 2, 3, 4].map((n) => `/assets/templates/t02-polaroid-stack/0${n}.webp`);
const T03_PHOTOS = [1, 2, 3, 4].map((n) => `/assets/templates/t03-window-zoom/0${n}.webp`);
/** 3 of 4 so far (03, the sneaker shot, is still to come); Shutter needs only 3. */
const T04_PHOTOS = [1, 2, 4].map((n) => `/assets/templates/t04-shutter/0${n}.webp`);
/** Quick Cuts has no photos of its own yet: a mix from the Polaroid and Window Zoom sets (prompts/site-feedback-fixes.md). */
const T05_PHOTOS = [T02_PHOTOS[0], T03_PHOTOS[2], T02_PHOTOS[3], T03_PHOTOS[3]];

export const catalog: TemplateInfo[] = [
  {
    id: "t01-summer-grid",
    name: "Summer Grid",
    description: "A 2×2 photo grid unfolds, then every photo gets its own full-screen moment.",
    category: "Fashion",
    minPhotos: 4,
    maxPhotos: 12,
    demoPhotos: T01_PHOTOS,
    posterFrame: 70,
    bestFor: "outfit drops, lookbooks, shopping hauls and style posts",
    updated: "2026-11-22",
  },
  {
    id: "t02-polaroid-stack",
    name: "Polaroid Stack",
    description: "Instant-photo prints drop onto the table one by one and pile up into a stack.",
    category: "Memories",
    minPhotos: 3,
    maxPhotos: 12,
    demoPhotos: T02_PHOTOS,
    posterFrame: 105,
    bestFor: "trip memories, birthdays, friends and family moments",
    updated: "2026-12-19",
  },
  {
    id: "t03-window-zoom",
    name: "Window Zoom",
    description: "Each photo opens as a framed window, then grows to fill the screen like flying through a door.",
    category: "Travel",
    minPhotos: 3,
    maxPhotos: 12,
    demoPhotos: T03_PHOTOS,
    posterFrame: 62,
    bestFor: "travel diaries, city walks, holidays and new places",
    updated: "2026-12-19",
  },
  {
    id: "t04-shutter",
    name: "Shutter",
    description: "Clean editorial cuts: every photo slides in as strips, like blinds, then drifts slowly.",
    category: "Minimal",
    minPhotos: 3,
    maxPhotos: 12,
    demoPhotos: T04_PHOTOS,
    posterFrame: 63,
    bestFor: "portfolios, product shots, interiors and clean editorial posts",
    updated: "2026-12-19",
  },
  {
    id: "t05-quick-cuts",
    name: "Quick Cuts",
    description: "Fast punchy cuts with a flash on every photo, then they all pop into a grid.",
    category: "Lifestyle",
    minPhotos: 4,
    maxPhotos: 12,
    demoPhotos: T05_PHOTOS,
    posterFrame: 95,
    bestFor: "weekend recaps, events, food and day-in-my-life posts",
    updated: "2026-12-19",
  },
];

export const getTemplateInfo = (id: string): TemplateInfo | undefined => catalog.find((t) => t.id === id);

/** Categories that actually have templates, in catalog order. */
export const categories: string[] = [...new Set(catalog.map((t) => t.category))];

/** Only known categories are accepted; anything else means "All". */
export const parseCategory = (value: unknown): string | null =>
  typeof value === "string" && categories.includes(value) ? value : null;

/** Templates per gallery page (prompts/gallery-pagination.md). */
export const PAGE_SIZE = 12;

/** `?page=` value → 1…totalPages. Anything invalid or out of range means page 1. */
export const parsePage = (value: unknown, totalPages: number): number => {
  const n = typeof value === "string" && /^\d+$/.test(value) ? Number(value) : NaN;
  return Number.isInteger(n) && n >= 1 && n <= totalPages ? n : 1;
};

/** Video format shared by every template (AGENTS.md §7). */
export const VIDEO = { width: 1080, height: 1920, fps: 30 } as const;
