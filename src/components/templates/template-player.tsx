"use client";

import { Player, type PlayerRef } from "@remotion/player";
import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { VIDEO } from "@/remotion/catalog";
import { runtimes } from "@/remotion/registry";

type Props = {
  templateId: string;
  photos: string[];
  /** editor: true (play/pause + scrubber, autoplay). gallery tiles: false. */
  controls?: boolean;
  /**
   * "gallery": the tile rests on `initialFrame` and plays only on hover/focus (desktop) or while it
   * crosses the middle of the screen (touch). See prompts/gallery-hover-play.md.
   */
  preview?: "gallery";
  /** frame shown when not playing (gallery tiles rest on a good frame, not the empty frame 0) */
  initialFrame?: number;
  className?: string;
};

const noopSubscribe = (): (() => void) => () => {};
/** true in the browser, false while prerendering. The Player reads the clock, which Next forbids at prerender time. */
const useIsBrowser = (): boolean => useSyncExternalStore(noopSubscribe, () => true, () => false);

const subscribeMedia = (query: string) => (onChange: () => void): (() => void) => {
  const mq = window.matchMedia(query);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
/** live media query (false while prerendering) */
const useMedia = (query: string): boolean =>
  useSyncExternalStore(
    useMemo(() => subscribeMedia(query), [query]),
    () => window.matchMedia(query).matches,
    () => false,
  );

const aspect = { aspectRatio: `${VIDEO.width} / ${VIDEO.height}` };

/** The same Remotion composition the web renderer turns into the MP4 (AGENTS.md §5), played live in the browser. */
export function TemplatePlayer({ templateId, photos, controls = false, preview, initialFrame = 0, className }: Props) {
  const ref = useRef<PlayerRef>(null);
  const box = useRef<HTMLDivElement>(null);
  const runtime = runtimes[templateId];
  const isBrowser = useIsBrowser();
  const canHover = useMedia("(hover: hover) and (pointer: fine)");
  const reducedMotion = useMedia("(prefers-reduced-motion: reduce)");

  const inputProps = useMemo(() => ({ ...(runtime?.defaultProps ?? {}), photos }), [runtime, photos]);
  const durationInFrames = runtime ? runtime.durationInFrames(photos.length) : 1;
  const restFrame = Math.min(initialFrame, durationInFrames - 1);

  useEffect(() => {
    const el = box.current;
    if (preview !== "gallery" || !el) return;
    const play = (): void => ref.current?.play();
    const stop = (): void => {
      ref.current?.pause();
      ref.current?.seekTo(restFrame);
    };

    if (canHover) {
      // desktop: the whole tile (link) is the hover target; a click layer covers the Player itself
      const root = el.closest<HTMLElement>("[data-preview-root]") ?? el;
      root.addEventListener("pointerenter", play);
      root.addEventListener("pointerleave", stop);
      root.addEventListener("focusin", play);
      root.addEventListener("focusout", stop);
      return () => {
        root.removeEventListener("pointerenter", play);
        root.removeEventListener("pointerleave", stop);
        root.removeEventListener("focusin", play);
        root.removeEventListener("focusout", stop);
        stop();
      };
    }

    if (reducedMotion) return;
    // touch: play only while the tile crosses the middle 30% of the screen
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : stop()), {
      rootMargin: "-35% 0px -35% 0px",
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [preview, canHover, reducedMotion, restFrame, isBrowser]);

  if (!runtime) return null;

  if (!isBrowser) {
    return (
      <div className={className}>
        <div style={aspect} className="w-full bg-muted" />
      </div>
    );
  }

  return (
    <div ref={box} className={className}>
      <Player
        ref={ref}
        component={runtime.component}
        inputProps={inputProps}
        durationInFrames={durationInFrames}
        compositionWidth={VIDEO.width}
        compositionHeight={VIDEO.height}
        fps={VIDEO.fps}
        controls={controls}
        initialFrame={restFrame}
        showVolumeControls={false}
        initiallyMuted // templates are silent; avoids the browser's autoplay-with-sound block
        loop
        autoPlay={controls}
        clickToPlay={controls}
        doubleClickToFullscreen={false}
        allowFullscreen={false}
        spaceKeyToPlayOrPause={controls}
        acknowledgeRemotionLicense
        style={{ width: "100%", ...aspect }}
      />
    </div>
  );
}
