"use client";

import { Download } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { pill } from "@/components/site/pill";
import { PrivacyNote } from "@/components/site/privacy-note";
import { TemplatePlayer } from "@/components/templates/template-player";
import type { TemplateInfo } from "@/remotion/catalog";
import { useEditorStore } from "@/store/editor-store";
import { DownloadDialog } from "./download-dialog";
import { PhotoDropzone } from "./photo-dropzone";
import { PhotoGrid } from "./photo-grid";

export function Editor({ template }: { template: TemplateInfo }) {
  const setTemplate = useEditorStore((s) => s.setTemplate);
  const photos = useEditorStore((s) => s.photos);

  useEffect(() => setTemplate(template.id), [setTemplate, template.id]);

  const ready = photos.length >= template.minPhotos;
  const missing = template.minPhotos - photos.length;

  // Until the minimum is reached, demo photos fill the empty slots so the preview is never blank.
  const previewPhotos = useMemo(() => {
    const own = photos.map((p) => p.url);
    return ready ? own : [...own, ...template.demoPhotos.slice(own.length, template.minPhotos)];
  }, [photos, ready, template]);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [rendering, setRendering] = useState(false);
  // photos passed to the renderer are frozen when Download is clicked
  const [renderPhotos, setRenderPhotos] = useState<string[]>([]);

  const onDownload = (): void => {
    setRenderPhotos(photos.map((p) => p.url));
    setDialogOpen(true);
  };

  const status = ready
    ? `${photos.length} / ${template.maxPhotos} photos`
    : `${photos.length} / ${template.maxPhotos} photos · add ${missing} more`;

  const downloadButton = (className: string) => (
    <button type="button" onClick={onDownload} disabled={!ready || rendering} className={pill({ tone: "green", className })}>
      <Download aria-hidden /> Download video
    </button>
  );

  return (
    <div className="mx-auto grid max-w-[1060px] gap-6 px-4 pb-28 sm:px-6 lg:grid-cols-[1fr_380px] lg:gap-10 lg:pb-16">
      {/* preview: top on mobile, right column on desktop */}
      <section aria-label="Preview" className="lg:order-2">
        <div className="mx-auto w-full max-w-[300px] lg:sticky lg:top-6 lg:max-w-[360px]">
          <div className="overflow-hidden rounded-[22px] border-[6px] border-ink bg-ink">
            <TemplatePlayer templateId={template.id} photos={previewPhotos} controls />
          </div>
          {!ready ? (
            <p className="mt-3 text-center text-sm text-muted-foreground">Sample photos fill the empty spots.</p>
          ) : null}
        </div>
      </section>

      {/* photos */}
      {/* locked while a video renders, so photos can't change mid-render */}
      <section
        aria-label="Your photos"
        aria-busy={rendering}
        inert={rendering}
        className={`flex flex-col gap-5 lg:order-1 ${rendering ? "opacity-60" : ""}`}
      >
        <div>
          <h1 className="text-[32px] leading-tight font-bold tracking-[-0.04em] text-ink sm:text-[40px]">
            {template.name}
          </h1>
          <p className="mt-1.5 text-[15px] text-muted-foreground">{template.description}</p>
        </div>

        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold tracking-[-0.02em] text-ink">Your photos</h2>
          <span className={ready ? "text-sm font-medium text-primary" : "text-sm font-medium text-muted-foreground"}>
            {status}
          </span>
        </div>

        <PhotoDropzone maxPhotos={template.maxPhotos} compact={photos.length > 0} />
        <PrivacyNote compact />
        <PhotoGrid />

        <div className="hidden lg:block">{downloadButton("w-full")}</div>
      </section>

      {/* sticky download bar on mobile */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 px-4 py-3 backdrop-blur lg:hidden">
        {downloadButton("w-full")}
      </div>

      <DownloadDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        templateId={template.id}
        photos={renderPhotos}
        onBusyChange={setRendering}
      />
    </div>
  );
}
