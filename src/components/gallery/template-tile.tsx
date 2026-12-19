import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { TemplatePlayer } from "@/components/templates/template-player";
import type { TemplateInfo } from "@/remotion/catalog";

/** A 9:16 preview that plays on hover/focus (desktop) or in the middle of the screen (touch). Hover also reveals name, photo count and "Use template". */
export function TemplateTile({ template }: { template: TemplateInfo }) {
  return (
    <li className="flex flex-col gap-2">
      <Link
        href={`/templates/${template.id}`}
        aria-label={`${template.name}: use this template`}
        data-preview-root
        className="group relative block overflow-hidden rounded-[10px] bg-muted outline-none focus-visible:ring-3 focus-visible:ring-ring/60"
      >
        <TemplatePlayer templateId={template.id} photos={template.demoPhotos} preview="gallery" initialFrame={template.posterFrame} />
        {/* the Player captures clicks; this layer keeps the whole tile a link */}
        <span className="absolute inset-0" aria-hidden />
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 hidden flex-col gap-1 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-4 pt-16 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 sm:flex"
        >
          <span className="text-base font-bold tracking-[-0.02em]">{template.name}</span>
          <span className="flex items-center justify-between text-[13px] text-white/85">
            {template.minPhotos}+ photos
            <span className="inline-flex items-center gap-1 font-semibold text-white">
              Use template <ArrowRight className="size-3.5" />
            </span>
          </span>
        </span>
      </Link>
      {/* no hover on touch screens: always-visible caption on small screens */}
      <p className="px-1 text-sm sm:hidden">
        <span className="font-semibold text-ink">{template.name}</span>
        <span className="text-muted-foreground"> · {template.minPhotos}+ photos</span>
      </p>
    </li>
  );
}
