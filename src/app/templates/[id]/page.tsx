import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft } from "lucide-react";
import { Editor } from "@/components/editor/editor";
import { Logo } from "@/components/site/logo";
import { pageMetadata } from "@/lib/seo";
import { catalog, getTemplateInfo } from "@/remotion/catalog";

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
    </>
  );
}

async function TemplateEditor({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const template = getTemplateInfo(id);
  if (!template) notFound();
  return <Editor template={template} />;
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
