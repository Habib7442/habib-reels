import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { Editor } from "@/components/editor/editor";
import { Footer } from "@/components/site/footer";
import { JsonLd } from "@/components/site/json-ld";
import { Logo } from "@/components/site/logo";
import { TemplateAbout, templateFaq, templateSteps, templateSummary } from "@/components/templates/template-about";
import { SITE_NAME, abs, breadcrumbJsonLd, faqJsonLd, howToJsonLd, pageMetadata } from "@/lib/seo";
import { catalog, getTemplateInfo, type TemplateInfo } from "@/remotion/catalog";

export function generateStaticParams(): { id: string }[] {
  return catalog.map((t) => ({ id: t.id }));
}

export async function generateMetadata(props: PageProps<"/templates/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  const template = getTemplateInfo(id);
  if (!template) return { title: "Template not found", robots: { index: false } };
  return pageMetadata({
    title: `${template.name} — photo reel template`,
    description: `${template.description} Add ${template.minPhotos}–${template.maxPhotos} photos and download an HD vertical video for Instagram Reels, YouTube Shorts and TikTok. Free, made in your browser.`,
    path: `/templates/${template.id}`,
  });
}

/**
 * The header renders immediately; the editor waits for the URL param inside <Suspense>,
 * so navigations into this page are instant (Next 16 Cache Components).
 */
export default function TemplatePage(props: PageProps<"/templates/[id]">) {
  return (
    <>
      <header className="px-4 pt-4 sm:px-6 sm:pt-5">
        <div className="mx-auto flex h-16 max-w-[1060px] items-center justify-between rounded-xl bg-white px-4 sm:px-7">
          <Logo />
          <Link href="/#templates" className="inline-flex items-center gap-1.5 text-[15px] font-medium text-ink hover:text-primary">
            <ArrowLeft className="size-4" aria-hidden /> All templates
          </Link>
        </div>
      </header>
      <main className="flex-1 pt-8">
        <Suspense fallback={<EditorSkeleton />}>
          <TemplateEditor params={props.params} />
        </Suspense>
      </main>
      {/* clears the fixed mobile download bar */}
      <div className="pb-20 lg:pb-0">
        <Footer />
      </div>
    </>
  );
}

async function TemplateEditor({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const template = getTemplateInfo(id);
  if (!template) notFound();
  return (
    <>
      <TemplateJsonLd template={template} />
      <Editor template={template} />
      <TemplateAbout template={template} />
    </>
  );
}

/** Breadcrumbs, the template as a CreativeWork, how to use it, and its FAQ (same data as the visible copy). */
function TemplateJsonLd({ template: t }: { template: TemplateInfo }) {
  const path = `/templates/${t.id}`;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([["Templates", "/"], [t.name, path]])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: `${t.name} — photo reel template`,
          description: templateSummary(t),
          url: abs(path),
          image: abs(`${path}/opengraph-image`),
          genre: t.category,
          keywords: `${t.name}, ${t.category}, reel template, photo to video, Instagram Reels, YouTube Shorts, TikTok`,
          isAccessibleForFree: true,
          inLanguage: "en",
          dateModified: t.updated,
          publisher: { "@id": `${abs("/")}#organization` },
        }}
      />
      <JsonLd
        data={howToJsonLd({
          name: `How to make a ${t.name} video with ${SITE_NAME}`,
          description: templateSummary(t),
          steps: templateSteps(t),
          totalTime: "PT2M",
        })}
      />
      <JsonLd data={faqJsonLd(templateFaq(t))} />
    </>
  );
}

/** Same layout as the editor, so nothing jumps when it streams in. */
function EditorSkeleton() {
  return (
    <div className="mx-auto grid max-w-[1060px] gap-6 px-4 sm:px-6 lg:grid-cols-[1fr_380px] lg:gap-10" aria-busy>
      <div className="mx-auto aspect-[9/16] w-full max-w-[300px] animate-pulse rounded-[22px] bg-muted lg:order-2 lg:max-w-[360px]" />
      <div className="flex flex-col gap-5 lg:order-1">
        <div className="h-10 w-56 animate-pulse rounded-lg bg-muted" />
        <div className="h-5 w-80 max-w-full animate-pulse rounded bg-muted" />
        <div className="h-40 animate-pulse rounded-xl bg-muted" />
      </div>
    </div>
  );
}
