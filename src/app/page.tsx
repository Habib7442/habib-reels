import type { Metadata } from "next";
import { Suspense } from "react";
import { JsonLd } from "@/components/site/json-ld";
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  DEFINITION,
  HOME_FAQ,
  HOW_TO_STEPS,
  SITE_NAME,
  faqJsonLd,
  howToJsonLd,
  pageMetadata,
  webApplicationJsonLd,
} from "@/lib/seo";
import { Download, ImagePlus, LayoutTemplate } from "lucide-react";
import { GalleryGrid } from "@/components/gallery/gallery-grid";
import { IntroColumn } from "@/components/gallery/intro-column";
import { CtaBand } from "@/components/site/cta-band";
import { Faq } from "@/components/site/faq";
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

const STEP_ICONS = [LayoutTemplate, ImagePlus, Download];
const STEPS = HOW_TO_STEPS.map((s, i) => ({ icon: STEP_ICONS[i], title: s.name, text: s.text }));

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

/**
 * Only the parts that depend on ?category= / ?page= wait inside <Suspense> (Next 16 Cache Components):
 * the topbar's active pill and the grid. The intro column (with the page's only H1) renders once.
 */
async function FilteredTopbar({ searchParams }: { searchParams: SearchParams }) {
  const { category } = await searchParams;
  return <Topbar active={parseCategory(category)} />;
}

async function FilteredGrid({ searchParams }: { searchParams: SearchParams }) {
  const { category, page } = await searchParams;
  return <GalleryGrid category={parseCategory(category)} page={page} />;
}

export default function Home(props: PageProps<"/">) {
  return (
    <>
      <JsonLd data={webApplicationJsonLd()} />
      <JsonLd data={howToJsonLd({ name: `How to make a reel from photos with ${SITE_NAME}`, description: DEFINITION, steps: HOW_TO_STEPS, totalTime: "PT2M" })} />
      <JsonLd data={faqJsonLd(HOME_FAQ)} />

      {/* Topbar + sticky intro column + template grid (layout from vibrant.design) */}
      <Suspense fallback={<Topbar active={null} />}>
        <FilteredTopbar searchParams={props.searchParams} />
      </Suspense>
      <div className="mx-auto w-full max-w-[1400px] px-4 pt-8 pb-16 sm:px-6 lg:grid lg:grid-cols-[280px_1fr] lg:gap-10 lg:pt-10">
        <aside className="mb-8 lg:sticky lg:top-[104px] lg:mb-0 lg:self-start">
          <IntroColumn />
        </aside>
        <section id="templates" aria-label="Templates" className="scroll-mt-24">
          <Suspense fallback={<GalleryGrid category={null} />}>
            <FilteredGrid searchParams={props.searchParams} />
          </Suspense>
        </section>
      </div>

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

        <div className="px-4 pb-20 sm:px-6">
          <Faq id="faq" items={HOME_FAQ} className="mx-auto max-w-[1400px] scroll-mt-24" />
        </div>

        <CtaBand href={FIRST_TEMPLATE} />
      </main>

      <Footer />
    </>
  );
}
