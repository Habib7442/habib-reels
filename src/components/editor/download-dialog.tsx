"use client";

import { CircleCheck, Download, Loader2, MonitorSmartphone, TriangleAlert } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { pill } from "@/components/site/pill";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { checkRenderSupport, renderVideo } from "@/lib/render-video";
import { SITE_NAME } from "@/lib/seo";

type Phase =
  | { kind: "preparing" }
  | { kind: "rendering"; progress: number }
  | { kind: "done"; url: string }
  | { kind: "unsupported"; detail: string }
  | { kind: "error"; message: string };

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  templateId: string;
  photos: string[];
  /** lets the editor lock photo editing while a render runs */
  onBusyChange: (busy: boolean) => void;
};

const triggerDownload = (url: string, templateId: string): void => {
  const a = document.createElement("a");
  a.href = url;
  a.download = `${SITE_NAME.toLowerCase()}-${templateId.replace(/^t\d+-/, "")}.mp4`;
  document.body.appendChild(a);
  a.click();
  a.remove();
};

/** Renders the video in this browser (no upload), shows progress, then saves the MP4. */
export function DownloadDialog({ open, onOpenChange, templateId, photos, onBusyChange }: Props) {
  const [phase, setPhase] = useState<Phase>({ kind: "preparing" });
  const abortRef = useRef<AbortController | null>(null);
  const urlRef = useRef<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!open) return;
    const controller = new AbortController();
    abortRef.current = controller;
    onBusyChange(true);

    const run = async (): Promise<void> => {
      setPhase({ kind: "preparing" });
      const support = await checkRenderSupport();
      if (controller.signal.aborted) return;
      if (!support.ok) {
        setPhase({ kind: "unsupported", detail: support.message });
        return;
      }
      setPhase({ kind: "rendering", progress: 0 });
      const res = await renderVideo({
        templateId,
        photos,
        signal: controller.signal,
        onProgress: (p) => setPhase({ kind: "rendering", progress: p }),
      });
      if (controller.signal.aborted) return;
      if (!res.ok) {
        setPhase({ kind: "error", message: res.message });
        return;
      }
      const url = URL.createObjectURL(res.blob);
      urlRef.current = url;
      setPhase({ kind: "done", url });
      triggerDownload(url, templateId);
    };

    void run().finally(() => onBusyChange(false));

    return () => {
      controller.abort();
      // unlock right away: an aborted render may take a while to settle (or never resolve)
      onBusyChange(false);
      if (urlRef.current) {
        URL.revokeObjectURL(urlRef.current);
        urlRef.current = null;
      }
    };
    // photos are locked while open, so they can't change mid-render; attempt re-runs on "Try again"
  }, [open, attempt]); // eslint-disable-line react-hooks/exhaustive-deps

  const close = (): void => onOpenChange(false);
  const busy = phase.kind === "preparing" || phase.kind === "rendering";

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) close();
      }}
    >
      <DialogContent showCloseButton={!busy} className="sm:max-w-md">
        {busy ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <Loader2 className="size-5 animate-spin text-primary" aria-hidden />
              <DialogTitle>{phase.kind === "preparing" ? "Getting ready…" : "Making your video…"}</DialogTitle>
            </div>
            <Progress value={phase.kind === "rendering" ? Math.round(phase.progress * 100) : 0} aria-label="Render progress" />
            <DialogDescription>
              {phase.kind === "rendering" ? `${Math.round(phase.progress * 100)}% · ` : ""}
              Your video is made right here in your browser. Keep this tab open, it&apos;s faster.
            </DialogDescription>
            <button type="button" onClick={close} className={pill({ tone: "white", size: "md", className: "border border-border" })}>
              Cancel
            </button>
          </div>
        ) : null}

        {phase.kind === "done" ? (
          <div className="flex flex-col items-center gap-3 text-center">
            <CircleCheck className="size-10 text-primary" aria-hidden />
            <DialogTitle>Your video is ready</DialogTitle>
            <DialogDescription>It should be in your downloads. Didn&apos;t start? Download it again below.</DialogDescription>
            <button
              type="button"
              onClick={() => triggerDownload(phase.url, templateId)}
              className={pill({ tone: "green", size: "md", className: "mt-2 w-full" })}
            >
              <Download aria-hidden /> Download again
            </button>
            <button type="button" onClick={close} className="text-sm font-medium text-muted-foreground hover:text-ink">
              Close
            </button>
          </div>
        ) : null}

        {phase.kind === "unsupported" ? (
          <div className="flex flex-col items-center gap-3 text-center">
            <MonitorSmartphone className="size-10 text-muted-foreground" aria-hidden />
            <DialogTitle>Your browser can&apos;t make the video</DialogTitle>
            <DialogDescription>
              Please use Chrome, Edge or Firefox on a computer. The preview still works here.
            </DialogDescription>
            <p className="text-xs text-muted-foreground/80">{phase.detail}</p>
            <button type="button" onClick={close} className={pill({ tone: "ink", size: "md", className: "mt-2 w-full" })}>
              OK
            </button>
          </div>
        ) : null}

        {phase.kind === "error" ? (
          <div className="flex flex-col items-center gap-3 text-center">
            <TriangleAlert className="size-10 text-destructive" aria-hidden />
            <DialogTitle>Something went wrong</DialogTitle>
            <DialogDescription>{phase.message}</DialogDescription>
            <button
              type="button"
              onClick={() => setAttempt((a) => a + 1)}
              className={pill({ tone: "green", size: "md", className: "mt-2 w-full" })}
            >
              Try again
            </button>
            <button type="button" onClick={close} className="text-sm font-medium text-muted-foreground hover:text-ink">
              Close
            </button>
          </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}
