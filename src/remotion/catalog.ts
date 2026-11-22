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
};

export const catalog: TemplateInfo[] = [
  {
    id: "t01-summer-grid",
    name: "Summer Grid",
    description: "A 2×2 photo grid unfolds, then every photo gets its own full-screen moment.",
    category: "Fashion",
    minPhotos: 4,
    maxPhotos: 12,
    demoPhotos: [1, 2, 3, 4].map((n) => `/assets/templates/t01-summer-grid/0${n}.jpg`),
  },
];

export const getTemplateInfo = (id: string): TemplateInfo | undefined => catalog.find((t) => t.id === id);

/** Categories that actually have templates, in catalog order. */
export const categories: string[] = [...new Set(catalog.map((t) => t.category))];

/** Only known categories are accepted; anything else means "All". */
export const parseCategory = (value: unknown): string | null =>
  typeof value === "string" && categories.includes(value) ? value : null;

/** Video format shared by every template (AGENTS.md §7). */
export const VIDEO = { width: 1080, height: 1920, fps: 30 } as const;
