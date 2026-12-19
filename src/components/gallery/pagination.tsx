import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "cn";

type Props = {
  page: number;
  totalPages: number;
  /** kept in every page link */
  category: string | null;
};

const item =
  "inline-flex h-8 min-w-8 items-center justify-center gap-1 rounded-full px-3 text-sm font-medium whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-ring/50";

/** `/?category=X&page=N#templates`; page 1 has no `page` param */
const pageHref = (page: number, category: string | null): string => {
  const params = new URLSearchParams();
  if (category) params.set("category", category);
  if (page > 1) params.set("page", String(page));
  const qs = params.toString();
  return `/${qs ? `?${qs}` : ""}#templates`;
};

/** Page numbers to show: all of them up to 7, otherwise 1 … p−1 p p+1 … last. `null` is a gap. */
const pageList = (page: number, total: number): (number | null)[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const from = Math.max(2, Math.min(page - 1, total - 4));
  const to = Math.min(total - 1, Math.max(page + 1, 5));
  const middle = Array.from({ length: to - from + 1 }, (_, i) => from + i);
  return [1, ...(from > 2 ? [null] : []), ...middle, ...(to < total - 1 ? [null] : []), total];
};

/** Previous / numbered pages / Next below the gallery grid. Renders nothing when everything fits on one page. */
export function Pagination({ page, totalPages, category }: Props) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Template pages" className="mt-8 flex flex-wrap items-center justify-center gap-1">
      {page > 1 ? (
        <Link href={pageHref(page - 1, category)} className={cn(item, "text-ink hover:bg-muted")}>
          <ChevronLeft className="size-4" aria-hidden /> Previous
        </Link>
      ) : null}

      {pageList(page, totalPages).map((p, i) =>
        p === null ? (
          <span key={`gap-${i}`} className="px-1 text-sm text-muted-foreground" aria-hidden>
            …
          </span>
        ) : (
          <Link
            key={p}
            href={pageHref(p, category)}
            aria-current={p === page ? "page" : undefined}
            aria-label={`Page ${p}`}
            className={cn(item, p === page ? "bg-primary text-primary-foreground" : "text-ink hover:bg-muted")}
          >
            {p}
          </Link>
        ),
      )}

      {page < totalPages ? (
        <Link href={pageHref(page + 1, category)} className={cn(item, "text-ink hover:bg-muted")}>
          Next <ChevronRight className="size-4" aria-hidden />
        </Link>
      ) : null}
    </nav>
  );
}
