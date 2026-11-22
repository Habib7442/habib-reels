"use client";

import { ImagePlus, Loader2 } from "lucide-react";
import { useRef, useState, type DragEvent } from "react";
import { toast } from "sonner";
import { cn } from "cn";
import { LIMITS } from "@/lib/limits";
import { resizeImage } from "@/lib/resize-image";
import { useEditorStore } from "@/store/editor-store";

/** Click or drag photos in. Files are checked and resized on the device, then added to the store. */
export function PhotoDropzone({ maxPhotos, compact = false }: { maxPhotos: number; compact?: boolean }) {
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const addPhotos = useEditorStore((s) => s.addPhotos);
  const count = useEditorStore((s) => s.photos.length);
  const full = count >= maxPhotos;

  const handleFiles = async (list: FileList | null): Promise<void> => {
    if (!list || list.length === 0) return;
    setBusy(true);
    const ready: File[] = [];
    for (const file of Array.from(list)) {
      const res = await resizeImage(file);
      if (res.ok) ready.push(res.file);
      else toast.error(res.error);
    }
    const dropped = addPhotos(ready, maxPhotos);
    if (dropped > 0) toast.warning(`This template takes up to ${maxPhotos} photos. ${dropped} were left out.`);
    setBusy(false);
    if (input.current) input.current.value = "";
  };

  const onDrop = (e: DragEvent<HTMLButtonElement>): void => {
    e.preventDefault();
    setDragging(false);
    if (!full) void handleFiles(e.dataTransfer.files);
  };

  return (
    <>
      <input
        ref={input}
        type="file"
        accept={LIMITS.photoTypes.join(",")}
        multiple
        className="sr-only"
        tabIndex={-1}
        aria-hidden
        onChange={(e) => void handleFiles(e.target.files)}
      />
      <button
        type="button"
        disabled={full || busy}
        onClick={() => input.current?.click()}
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={cn(
          "flex w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-input bg-white text-center transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-60",
          compact ? "py-5" : "py-10",
          dragging && "border-primary bg-primary/5",
        )}
      >
        {busy ? (
          <Loader2 className="size-7 animate-spin text-primary" aria-hidden />
        ) : (
          <ImagePlus className="size-7 text-primary" aria-hidden />
        )}
        <span className="text-[15px] font-semibold text-ink">
          {busy ? "Adding photos…" : full ? "Photo limit reached" : "Add photos"}
        </span>
        {!full && !busy ? (
          <span className="text-sm text-muted-foreground">Click or drag them here · JPG, PNG, WebP</span>
        ) : null}
      </button>
    </>
  );
}
