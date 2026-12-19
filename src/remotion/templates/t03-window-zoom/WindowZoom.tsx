// t03 · Window Zoom (original design, prompts/more-templates.md).
//   The first photo fills the screen. Each next photo appears as a small framed 9:16 window in the
//   middle, holds, then grows to full screen while the photo behind zooms forward, like flying
//   through a doorway. Repeats for every photo.
// Photos arrive only through props (AGENTS.md §7), so the Player and the web renderer match.
import type { FC } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ease, tween } from "../../easings";
import { Photo } from "../../shared/photo";

const WIDTH = 1080;
const HEIGHT = 1920;

export type WindowZoomProps = {
  /** photo URLs in order */
  photos: string[];
  /** shown behind everything (only visible with no photos) */
  bg: string;
  /** window frame colour */
  frameColor: string;
};

export const windowZoomDefaults: Omit<WindowZoomProps, "photos"> = {
  bg: "#141414",
  frameColor: "#ffffff",
};

// ---- timeline (frames at 30 fps) ----
const INTRO = 40; // first photo alone
const CYCLE = 60; // per next photo: appear 0–14, hold 14–30, expand 30–48, full 48–60
const APPEAR = 14;
const EXPAND_AT = 30;
const FULL_AT = 48;
const END_HOLD = 30;

/** when photo k (k ≥ 1) starts appearing as a window */
const cycleStart = (k: number): number => INTRO + (k - 1) * CYCLE;
/** when photo i fills the screen */
const fullFrom = (i: number): number => (i === 0 ? 0 : cycleStart(i) + FULL_AT);

/** 3 photos = 190 frames (6.3 s), 12 photos = 730 frames (24.3 s). */
export const windowZoomDuration = (photoCount: number): number =>
  photoCount > 0 ? INTRO + (photoCount - 1) * CYCLE + END_HOLD : 90;

// ---- window geometry (9:16, same aspect as the video) ----
const WIN_W = 380;
const WIN_H = 676;
const BORDER = 12;
const RADIUS = 28;

const FULL = { width: WIDTH, height: HEIGHT };

const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

export const WindowZoom: FC<WindowZoomProps> = ({ photos, bg, frameColor }) => {
  const frame = useCurrentFrame();

  if (photos.length === 0) return <AbsoluteFill style={{ background: bg }} />;

  /** slow push-in of a full-screen photo, from when it fills the screen */
  const pushIn = (i: number): number =>
    interpolate(frame - fullFrom(i), [0, 90], [1, 1.08], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  // which photo is currently entering as a window (0 = still on the first photo)
  let k = 0;
  for (let i = 1; i < photos.length; i++) if (frame >= cycleStart(i)) k = i;
  const t = k === 0 ? 0 : frame - cycleStart(k);

  if (k === 0 || t >= FULL_AT) {
    return (
      <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>
        <Photo src={photos[k]} box={FULL} scale={pushIn(k)} />
      </AbsoluteFill>
    );
  }

  const grow = tween(t, [0, APPEAR], [0.4, 1], ease.expoOut);
  const fade = tween(t, [0, APPEAR * 0.6], [0, 1], ease.expoOut);
  const e = tween(t, [EXPAND_AT, FULL_AT], [0, 1], ease.cine);
  const w = lerp(WIN_W, WIDTH, e);
  const h = lerp(WIN_H, HEIGHT, e);
  // the photo behind flies forward while the window opens
  const behindZoom = pushIn(k - 1) * tween(t, [EXPAND_AT, FULL_AT], [1, 1.35], ease.cine);
  const inset = BORDER * (1 - e);
  const innerZoom = lerp(tween(t, [0, EXPAND_AT], [1.15, 1.1], ease.expoOut), 1, e);

  return (
    <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>
      <AbsoluteFill style={{ overflow: "hidden" }}>
        <Photo src={photos[k - 1]} box={FULL} scale={behindZoom} />
      </AbsoluteFill>
      {/* The frame is two plain layers (a white rounded card + the photo inset inside it), because the web
          renderer drew no CSS border on an element that clips a photo. */}
      <div
        style={{
          position: "absolute",
          left: (WIDTH - w) / 2,
          top: (HEIGHT - h) / 2,
          width: w,
          height: h,
          background: frameColor,
          borderRadius: RADIUS * (1 - e),
          boxShadow: `0 24px 60px rgba(0,0,0,${0.35 * (1 - e)})`,
          opacity: fade,
          transform: `scale(${grow})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset,
            overflow: "hidden",
            borderRadius: Math.max(0, RADIUS - BORDER) * (1 - e),
            background: bg,
          }}
        >
          <Photo src={photos[k]} box={{ width: w - inset * 2, height: h - inset * 2 }} scale={innerZoom} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
