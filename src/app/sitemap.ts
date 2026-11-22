import type { MetadataRoute } from "next";
import { catalog } from "@/remotion/catalog";
import { abs } from "@/lib/seo";

/** Home + every template page. New templates in catalog.ts are added automatically. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: abs("/"), changeFrequency: "weekly", priority: 1 },
    ...catalog.map((t) => ({
      url: abs(`/templates/${t.id}`),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
