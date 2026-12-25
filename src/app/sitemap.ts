import type { MetadataRoute } from "next";
import { catalog } from "@/remotion/catalog";
import { abs } from "@/lib/seo";

/** Newest template change, used as the home page's lastmod. */
const latest = catalog.map((t) => t.updated).sort().at(-1);

/**
 * Home, About, Privacy and every template page. New templates in catalog.ts are added automatically.
 * No `images`: Next writes <image:image> before <lastmod>, which breaks the sitemap schema's element order,
 * and the share images aren't page content anyway.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: abs("/"), lastModified: latest, changeFrequency: "weekly", priority: 1 },
    ...catalog.map((t) => ({
      url: abs(`/templates/${t.id}`),
      lastModified: t.updated,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    { url: abs("/about"), lastModified: "2026-12-19", changeFrequency: "yearly", priority: 0.4 },
    { url: abs("/privacy"), lastModified: "2026-12-19", changeFrequency: "yearly", priority: 0.3 },
  ];
}
