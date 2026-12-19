import type { Metadata } from "next";
import { Suspense } from "react";
import { JsonLd } from "@/components/site/json-ld";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, pageMetadata, webApplicationJsonLd } from "@/lib/seo";
import { Download, ImagePlus, LayoutTemplate } from "lucide-react";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { IntroColumn } from "@/components/gallery/intro-column";
import { CtaBand } from "@/components/site/cta-band";
import { Footer } from "@/components/site/footer";
import { Topbar } from "@/components/site/topbar";
import { catalog, parseCategory } from "@/remotion/catalog";

const FIRST_TEMPLATE = `/templates/${catalog[0].id}`;

/** ?category= views canonicalise to "/" so Google doesn't index filter duplicates. */
export const metadata: Metadata = pageMetadata({
  title: DEFAULT_TITLE,
  absoluteTitle: true,
  description: DEFAULT_DESCRIPTION,
  path: "/",
});

const STEPS = [
  { icon: LayoutTemplate, title: "Pick a template", text: "Choose a motion style you like." },
  { icon: ImagePlus, title: "Add your photos", text: "Drop them in. The preview plays instantly." },
  { icon: Download, title: "Download", text: "Get an HD vertical video, ready to post." },
];

/** Topbar + sticky intro column + template grid (layout from vibrant.design). */
function GalleryView({ category, page }: { category: string | null; page?: unknown }) {
  return (
    <>
      <Topbar active={category} />
      <div className="mx-auto w-full max-w-[1400px] px-4 pt-8 pb-16 sm:px-6 lg:grid lg:grid-cols-[280px_1fr] lg:gap-10 lg:pt-10">
        <aside className="mb-8 lg:sticky lg:top-[104px] lg:mb-0 lg:self-start">
          <IntroColumn />
        </aside>
        <section id="templates" aria-label="Templates" className="scroll-mt-24">
          <GalleryGrid category={category} page={page} />
        </section>
      </div>
    </>
  );
}

/** Reads ?category= and ?page= inside <Suspense> (Next 16 Cache Components); the "All" view is the static fallback. */
async function FilteredGallery({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const { category, page } = await searchParams;
  return <GalleryView category={parseCategory(category)} page={page} />;
}

export default function Home(props: PageProps<"/">) {
  return (
    <>
      <JsonLd data={webApplicationJsonLd()} />
      <Suspense fallback={<GalleryView category={null} />}>
        <FilteredGallery searchParams={props.searchParams} />
      </Suspense>

      <main className="flex-1">
        <section id="how-it-works" className="scroll-mt-24 px-4 pb-20 sm:px-6">
          <div className="mx-auto max-w-[1400px]">
            <h2 className="text-3xl font-bold tracking-[-0.04em] text-ink sm:text-[40px]">How it works</h2>
            <ol className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-6">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex flex-col gap-3 rounded-2xl bg-white p-6">
                  <span className="flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-full bg-muted text-[15px] font-bold text-ink">
                      {i + 1}
                    </span>
                    <s.icon className="size-5 text-primary" aria-hidden />
                  </span>
                  <h3 className="text-lg font-bold tracking-[-0.02em] text-ink">{s.title}</h3>
                  <p className="text-[15px] text-muted-foreground">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <CtaBand href={FIRST_TEMPLATE} />
      </main>

      <Footer />
    </>
  );
}
