// Client-only: renders a template to an MP4 inside the user's browser with @remotion/web-renderer.
// The renderer is loaded lazily (dynamic import) so it never slows down page load.
// Same composition and props as the Player preview, so preview = download (AGENTS.md §5).
import { VIDEO } from "@/remotion/catalog";
import { runtimes } from "@/remotion/registry";
import { REMOTION_LICENSE_KEY } from "./remotion-license";

const OUTPUT = { container: "mp4", videoCodec: "h264" } as const;

export type SupportResult = { ok: true } | { ok: false; message: string };

export type RenderResult =
  | { ok: true; blob: Blob }
  | { ok: false; reason: "cancelled" | "failed"; message: string };

/** Can this browser encode a 1080×1920 H.264 MP4? */
export async function checkRenderSupport(): Promise<SupportResult> {
  try {
    const { canRenderMediaOnWeb } = await import("@remotion/web-renderer");
    const res = await canRenderMediaOnWeb({
      ...OUTPUT,
      width: VIDEO.width,
      height: VIDEO.height,
      muted: true,
    });
    if (res.canRender) return { ok: true };
    const reason = res.issues.find((i) => i.severity === "error")?.message;
    return { ok: false, message: reason ?? "This browser can't encode video." };
  } catch (e) {
    return { ok: false, message: e instanceof Error ? e.message : "This browser can't encode video." };
  }
}

type RenderArgs = {
  templateId: string;
  photos: string[];
  signal: AbortSignal;
  /** 0..1 */
  onProgress: (progress: number) => void;
};

export async function renderVideo({ templateId, photos, signal, onProgress }: RenderArgs): Promise<RenderResult> {
  const runtime = runtimes[templateId];
  if (!runtime) return { ok: false, reason: "failed", message: "Unknown template." };

  try {
    const { renderMediaOnWeb } = await import("@remotion/web-renderer");
    const inputProps = { ...runtime.defaultProps, photos };
    const result = await renderMediaOnWeb({
      composition: {
        id: templateId,
        component: runtime.component,
        width: VIDEO.width,
        height: VIDEO.height,
        fps: VIDEO.fps,
        durationInFrames: runtime.durationInFrames(photos.length),
        defaultProps: inputProps,
      },
      inputProps,
      ...OUTPUT,
      videoBitrate: "high",
      muted: true, // videos are silent (AGENTS.md §1)
      signal,
      licenseKey: REMOTION_LICENSE_KEY,
      onProgress: (p) => onProgress(Math.min(1, Math.max(0, p.progress))),
    });
    const blob = await result.getBlob();
    return { ok: true, blob };
  } catch (e) {
    if (signal.aborted) return { ok: false, reason: "cancelled", message: "Cancelled." };
    return { ok: false, reason: "failed", message: e instanceof Error ? e.message : "Something went wrong." };
  }
}
