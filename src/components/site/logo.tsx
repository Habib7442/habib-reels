import Image from "next/image";
import Link from "next/link";
import { SITE_NAME } from "@/lib/seo";

/**
 * Logo mark (public/logo.svg, vectorised from public/brand/reels-logo-source.webp) + the site name as a wordmark.
 * Loaded as a file, not inlined: the logo appears twice per page and inlining would duplicate the SVG's mask ids.
 */
export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50" aria-label={`${SITE_NAME} home`}>
      <Image src="/logo.svg" alt="" width={32} height={32} unoptimized priority className="size-8" />
      <span className="text-[22px] font-bold tracking-[-0.03em] text-ink">{SITE_NAME}</span>
    </Link>
  );
}
