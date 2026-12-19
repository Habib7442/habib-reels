import Link from "next/link";
import { Faq } from "@/components/site/faq";
import type { FaqItem } from "@/lib/seo";
import { SITE_NAME } from "@/lib/seo";
import { LIMITS } from "@/lib/limits";
import { VIDEO, catalog, type TemplateInfo } from "@/remotion/catalog";
import { videoLengthLabel, videoSeconds } from "@/remotion/durations";

/** Copy for a template page. The page's JSON-LD reads the same functions, so text and schema always agree. */
export function templateSummary(t: TemplateInfo): string {
  return `${t.name} is a free photo-to-video template on ${SITE_NAME}. ${t.description} It suits ${t.bestFor}. Add ${t.minPhotos}–${t.maxPhotos} photos and download a ${videoLengthLabel(t).replace(" seconds", "-second")} vertical MP4 (${VIDEO.width}×${VIDEO.height}) for Instagram Reels, YouTube Shorts or TikTok.`;
}

export function templateSteps(t: TemplateInfo): { name: string; text: string }[] {
  return [
    {
      name: "Add your photos",
      text: `Add ${t.minPhotos} to ${t.maxPhotos} JPG, PNG or WebP photos. The preview plays straight away; sample photos fill any empty spots.`,
    },
    {
      name: "Set the order",
      text: "Move photos earlier or later, or remove one. The preview updates instantly.",
    },
    {
      name: "Download the video",
      text: `Click Download. Your browser makes a ${VIDEO.width}×${VIDEO.height} MP4 and saves it, ready to post.`,
    },
  ];
}

export function templateFaq(t: TemplateInfo): FaqItem[] {
  const s = videoSeconds(t);
  return [
    {
      q: `How many photos do I need for ${t.name}?`,
      a: `At least ${t.minPhotos} and up to ${t.maxPhotos}. Until you add ${t.minPhotos}, sample photos fill the empty spots so the preview is never blank.`,
    },
    {
      q: `How long is a ${t.name} video?`,
      a: `About ${s.min} seconds with ${t.minPhotos} photos and ${s.max} seconds with ${t.maxPhotos} photos. It's always ${VIDEO.width}×${VIDEO.height} at ${VIDEO.fps} fps, with no sound, so you can add music when you post.`,
    },
    {
      q: "Can I change the order of my photos?",
      a: "Yes. Move any photo earlier or later, or remove it, at any time before you download. The preview follows every change.",
    },
  ];
}

/** "About this template": plain, server-rendered facts below the editor (prompts/seo-geo-aeo.md §4). */
export function TemplateAbout({ template: t }: { template: TemplateInfo }) {
  const specs: [string, string][] = [
    ["Photos", `${t.minPhotos}–${t.maxPhotos}`],
    ["Video length", videoLengthLabel(t)],
    ["Size", `${VIDEO.width}×${VIDEO.height} (9:16)`],
    ["Format", `MP4 (H.264), ${VIDEO.fps} fps, silent`],
    ["Photo types", `JPG, PNG, WebP up to ${LIMITS.maxPhotoBytes / 1024 / 1024} MB`],
    ["Price", "Free, no watermark"],
  ];
  const others = catalog.filter((o) => o.id !== t.id);

  return (
    <div className="mx-auto flex max-w-[1060px] flex-col gap-14 px-4 pb-20 sm:px-6">
      <section aria-labelledby="about-title">
        <h2 id="about-title" className="text-3xl font-bold tracking-[-0.04em] text-ink sm:text-[40px]">
          About this template
        </h2>
        <p className="mt-4 max-w-[720px] text-base leading-relaxed text-muted-foreground">{templateSummary(t)}</p>
        <dl className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-border sm:grid-cols-2 lg:grid-cols-3">
          {specs.map(([k, v]) => (
            <div key={k} className="flex flex-col gap-1 bg-white p-5">
              <dt className="text-[13px] text-muted-foreground">{k}</dt>
              <dd className="text-[15px] font-semibold text-ink">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="steps-title">
        <h2 id="steps-title" className="text-3xl font-bold tracking-[-0.04em] text-ink sm:text-[40px]">
          How to make a {t.name} video
        </h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-3 sm:gap-6">
          {templateSteps(t).map((s, i) => (
            <li key={s.name} className="flex flex-col gap-3 rounded-2xl bg-white p-6">
              <span className="flex size-9 items-center justify-center rounded-full bg-muted text-[15px] font-bold text-ink">
                {i + 1}
              </span>
              <h3 className="text-lg font-bold tracking-[-0.02em] text-ink">{s.name}</h3>
              <p className="text-[15px] text-muted-foreground">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <Faq id="template-faq" title={`Questions about ${t.name}`} items={templateFaq(t)} />

      {others.length > 0 ? (
        <section aria-labelledby="more-title">
          <h2 id="more-title" className="text-3xl font-bold tracking-[-0.04em] text-ink sm:text-[40px]">
            More templates
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.id}>
                <Link
                  href={`/templates/${o.id}`}
                  className="flex h-full flex-col gap-1.5 rounded-2xl bg-white p-6 outline-none hover:ring-2 hover:ring-primary/40 focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="text-[13px] text-muted-foreground">{o.category}</span>
                  <span className="text-lg font-bold tracking-[-0.02em] text-ink">{o.name}</span>
                  <span className="text-[15px] text-muted-foreground">{o.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
