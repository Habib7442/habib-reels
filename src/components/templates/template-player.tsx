"use client";

import { Player, type PlayerRef } from "@remotion/player";
import { useEffect, useMemo, useRef, useSyncExternalStore } from "react";
import { VIDEO } from "@/remotion/catalog";
import { runtimes } from "@/remotion/registry";

type Props = {
  templateId: string;
  photos: string[];
  /** editor: true (play/pause + scrubber). gallery cards: false (silent loop). */
  controls?: boolean;
  /** play only while on screen, so gallery cards don't all run at once */
  playWhenVisible?: boolean;
  /** frame shown before playback starts (gallery tiles start on a full frame, not the empty frame 0) */
  initialFrame?: number;
  className?: string;
};

const noopSubscribe = (): (() => void) => () => {};
/** true in the browser, false while prerendering. The Player reads the clock, which Next forbids at prerender time. */
const useIsBrowser = (): boolean => useSyncExternalStore(noopSubscribe, () => true, () => false);

const aspect = { aspectRatio: `${VIDEO.width} / ${VIDEO.height}` };

/** The same Remotion composition the server will render (AGENTS.md §5), played live in the browser. */
export function TemplatePlayer({
  templateId,
  photos,
  controls = false,
  playWhenVisible = false,
  initialFrame = 0,
  className,
}: Props) {
  const ref = useRef<PlayerRef>(null);
  const box = useRef<HTMLDivElement>(null);
  const runtime = runtimes[templateId];
  const isBrowser = useIsBrowser();

  const inputProps = useMemo(
    () => ({ ...(runtime?.defaultProps ?? {}), photos }),
    [runtime, photos],
  );
  const durationInFrames = runtime ? runtime.durationInFrames(photos.length) : 1;

  useEffect(() => {
    if (!playWhenVisible || !box.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) ref.current?.play();
        else ref.current?.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(box.current);
    return () => observer.disconnect();
  }, [playWhenVisible, isBrowser]);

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
        initialFrame={Math.min(initialFrame, durationInFrames - 1)}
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
