// t04 · Shutter (original design, prompts/more-templates.md).
//   Clean editorial cuts on black: each photo slides in as 6 strips, one after another, like blinds.
//   Direction alternates: vertical strips dropping from the top, then horizontal strips sliding in
//   from the left. Between transitions each photo gets a slow Ken Burns move.
// Photos arrive only through props (AGENTS.md §7), so the Player and the web renderer match.
import type { CSSProperties, FC } from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ease, tween } from "../../easings";
import { Photo } from "../../shared/photo";

const WIDTH = 1080;
const HEIGHT = 1920;

export type ShutterProps = {
  /** photo URLs in order */
  photos: string[];
  /** background (seen before the first photo lands) */
  bg: string;
};

export const shutterDefaults: Omit<ShutterProps, "photos"> = {
  bg: "#141414",
};

// ---- timeline (frames at 30 fps) ----
const TRANS = 18; // strips slide in
const HOLD = 36; // photo holds with a Ken Burns move
const SLOT = TRANS + HOLD;
const END_EXTRA = 20; // the last photo holds a little longer
const STRIPS = 6;
const STRIP_STAGGER = 1.2;
const STRIP_FRAMES = TRANS - STRIP_STAGGER * (STRIPS - 1); // each strip's own slide

const startOf = (i: number): number => i * SLOT;

/** 3 photos = 182 frames (6.1 s), 12 photos = 668 frames (22.3 s). */
export const shutterDuration = (photoCount: number): number =>
  photoCount > 0 ? photoCount * SLOT + END_EXTRA : 90;

/** even photos: vertical strips from the top; odd photos: horizontal strips from the left */
const isVertical = (i: number): boolean => i % 2 === 0;

/** Ken Burns of photo i: alternate zoom-in / zoom-out with a small drift */
const KenBurns: FC<{ src: string; i: number; frame: number }> = ({ src, i, frame }) => {
  const u = frame - startOf(i);
  const opts = { extrapolateLeft: "clamp", extrapolateRight: "extend" } as const;
  const zoom = i % 2 === 0 ? interpolate(u, [0, SLOT], [1, 1.08], opts) : interpolate(u, [0, SLOT], [1.08, 1], opts);
  const drift = interpolate(u, [0, SLOT], [0, i % 2 === 0 ? 18 : -18], opts);
  return <Photo src={src} box={{ width: WIDTH, height: HEIGHT }} scale={zoom} x={drift} />;
};

export const Shutter: FC<ShutterProps> = ({ photos, bg }) => {
  const frame = useCurrentFrame();

  if (photos.length === 0) return <AbsoluteFill style={{ background: bg }} />;

  let k = 0;
  for (let i = 0; i < photos.length; i++) if (frame >= startOf(i)) k = i;
  const t = frame - startOf(k);
  const vertical = isVertical(k);

  if (t >= TRANS) {
    return (
      <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>
        <KenBurns src={photos[k]} i={k} frame={frame} />
      </AbsoluteFill>
    );
  }

  // the previous photo slides a little in the same direction and darkens underneath
  const pushed = tween(t, [0, TRANS], [0, 0.12], ease.cine);
  const prevStyle: CSSProperties = {
    overflow: "hidden",
    transform: vertical ? `translateY(${pushed * HEIGHT}px)` : `translateX(${pushed * WIDTH}px)`,
  };

  const stripW = vertical ? WIDTH / STRIPS : WIDTH;
  const stripH = vertical ? HEIGHT : HEIGHT / STRIPS;

  return (
    <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>
      {k > 0 ? (
        <AbsoluteFill style={prevStyle}>
          <KenBurns src={photos[k - 1]} i={k - 1} frame={frame} />
          <AbsoluteFill style={{ background: "#000", opacity: tween(t, [0, TRANS], [0, 0.35], ease.cine) }} />
        </AbsoluteFill>
      ) : null}

      {Array.from({ length: STRIPS }, (_, j) => {
        const p = tween(t, [j * STRIP_STAGGER, j * STRIP_STAGGER + STRIP_FRAMES], [0, 1], ease.cine);
        const left = vertical ? j * stripW : 0;
        const top = vertical ? 0 : j * stripH;
        return (
          <div
            key={j}
            style={{
              position: "absolute",
              left,
              top,
              width: stripW,
              height: stripH,
              overflow: "hidden",
              transform: vertical ? `translateY(${-(1 - p) * HEIGHT}px)` : `translateX(${-(1 - p) * WIDTH}px)`,
            }}
          >
            {/* the full photo, shifted so all strips line up into one image */}
            <div style={{ position: "absolute", left: -left, top: -top, width: WIDTH, height: HEIGHT, overflow: "hidden" }}>
              <KenBurns src={photos[k]} i={k} frame={frame} />
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
