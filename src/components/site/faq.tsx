import type { FaqItem } from "@/lib/seo";

/**
 * Always-open FAQ: every answer is in the HTML (no accordion), so people, search engines and AI tools can read it.
 * Pair it with `faqJsonLd(items)` on the same page, from the same data.
 */
export function Faq({
  id,
  title = "Questions and answers",
  items,
  className,
}: {
  id?: string;
  title?: string;
  items: FaqItem[];
  className?: string;
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-title` : undefined} className={className}>
      <h2 id={id ? `${id}-title` : undefined} className="text-3xl font-bold tracking-[-0.04em] text-ink sm:text-[40px]">
        {title}
      </h2>
      <dl className="mt-8 grid gap-4 sm:gap-6 md:grid-cols-2">
        {items.map((it) => (
          <div key={it.q} className="flex flex-col gap-2 rounded-2xl bg-white p-6">
            <dt className="text-lg font-bold tracking-[-0.02em] text-ink">{it.q}</dt>
            <dd className="text-[15px] leading-relaxed text-muted-foreground">{it.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
