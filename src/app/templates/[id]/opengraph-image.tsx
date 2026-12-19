import { notFound } from "next/navigation";
import { OG_SIZE, renderOgCard } from "@/lib/og-card";
import { catalog, getTemplateInfo } from "@/remotion/catalog";
import { SITE_NAME } from "@/lib/seo";

export const alt = `${SITE_NAME} photo reel template`;
export const size = OG_SIZE;
export const contentType = "image/png";

/** One static share card per template, built at build time. */
export function generateStaticParams(): { id: string }[] {
  return catalog.map((t) => ({ id: t.id }));
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const template = getTemplateInfo(id);
  if (!template) notFound();
  return renderOgCard({
    eyebrow: "Photo reel template",
    headline: <span>{template.name}</span>,
    subtitle: `${template.description} Free, made in your browser.`,
    photos: template.demoPhotos,
  });
}
