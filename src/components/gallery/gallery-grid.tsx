import { PAGE_SIZE, catalog, parsePage } from "@/remotion/catalog";
import { ComingSoonTile } from "./coming-soon-tile";
import { Pagination } from "./pagination";
import { TemplateTile } from "./template-tile";

/** The grid fills at least one row; quiet placeholders cover the gap until real templates exist. */
const MIN_TILES = 3;

type Props = {
  category: string | null;
  /** raw `?page=` value; parsed against the number of pages */
  page?: unknown;
};

export function GalleryGrid({ category, page: rawPage }: Props) {
  const filtered = category ? catalog.filter((t) => t.category === category) : catalog;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const page = parsePage(rawPage, totalPages);
  const shown = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  // placeholders only fill a short catalog (never the last page of a long one)
  const placeholders = Math.max(0, MIN_TILES - filtered.length);
  const total = shown.length + placeholders;
  // 2 columns below md: a placeholder that would sit alone on the last row is hidden there
  const lonelyIndex = total % 2 === 1 && placeholders > 0 ? placeholders - 1 : -1;

  return (
    <>
      <ul className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3">
        {shown.map((t) => (
          <TemplateTile key={t.id} template={t} />
        ))}
        {Array.from({ length: placeholders }, (_, i) => (
          <ComingSoonTile key={`soon-${i}`} className={i === lonelyIndex ? "hidden md:flex" : "flex"} />
        ))}
      </ul>
      <Pagination page={page} totalPages={totalPages} category={category} />
    </>
  );
}
