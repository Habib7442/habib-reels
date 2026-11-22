"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEditorStore } from "@/store/editor-store";

const iconBtn =
  "flex size-7 items-center justify-center rounded-full bg-white/95 text-ink shadow-sm outline-none hover:bg-white focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-30 [&_svg]:size-4";

/** Thumbnails in video order, with move-left / move-right / remove buttons (no drag-and-drop on purpose). */
export function PhotoGrid() {
  const photos = useEditorStore((s) => s.photos);
  const movePhoto = useEditorStore((s) => s.movePhoto);
  const removePhoto = useEditorStore((s) => s.removePhoto);

  if (photos.length === 0) return null;

  return (
    <ol className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
      {photos.map((p, i) => (
        <li key={p.id} className="relative overflow-hidden rounded-[10px] bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element -- local blob: URL, next/image can't optimise it */}
          <img src={p.url} alt={`Photo ${i + 1}`} className="aspect-[3/4] w-full object-cover" />
          <span className="absolute top-1.5 left-1.5 flex size-6 items-center justify-center rounded-full bg-ink text-xs font-bold text-white">
            {i + 1}
          </span>
          <button
            type="button"
            className={`${iconBtn} absolute top-1.5 right-1.5`}
            onClick={() => removePhoto(p.id)}
            aria-label={`Remove photo ${i + 1}`}
          >
            <X />
          </button>
          <div className="absolute inset-x-1.5 bottom-1.5 flex justify-between">
            <button
              type="button"
              className={iconBtn}
              onClick={() => movePhoto(p.id, -1)}
              disabled={i === 0}
              aria-label={`Move photo ${i + 1} earlier`}
            >
              <ChevronLeft />
            </button>
            <button
              type="button"
              className={iconBtn}
              onClick={() => movePhoto(p.id, 1)}
              disabled={i === photos.length - 1}
              aria-label={`Move photo ${i + 1} later`}
            >
              <ChevronRight />
            </button>
          </div>
        </li>
      ))}
    </ol>
  );
}
