import { catalog } from "@/remotion/catalog";
import { ComingSoonTile } from "./coming-soon-tile";
import { TemplateTile } from "./template-tile";

/** The grid fills at least one row; quiet placeholders cover the gap until real templates exist. */
const MIN_TILES = 3;

export function GalleryGrid({ category }: { category: string | null }) {
  const shown = category ? catalog.filter((t) => t.category === category) : catalog;
  const placeholders = Math.max(0, MIN_TILES - shown.length);
  const total = shown.length + placeholders;
  // 2 columns below md: a placeholder that would sit alone on the last row is hidden there
  const lonelyIndex = total % 2 === 1 && placeholders > 0 ? placeholders - 1 : -1;

  return (
    <ul className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-3">
      {shown.map((t) => (
        <TemplateTile key={t.id} template={t} />
      ))}
      {Array.from({ length: placeholders }, (_, i) => (
        <ComingSoonTile key={`soon-${i}`} className={i === lonelyIndex ? "hidden md:flex" : "flex"} />
      ))}
    </ul>
  );
}
