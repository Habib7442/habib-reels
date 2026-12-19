// t02 · Polaroid Stack (original design, prompts/more-templates.md).
//   Instant-photo prints fly in from below one by one, land with a small settle at a random
//   (seeded) angle and offset, and pile up into a hand-dropped stack while the camera pushes in.
// Photos arrive only through props (AGENTS.md §7), so the Player and the web renderer match.
import type { FC } from "react";
import { AbsoluteFill, random, spring, useCurrentFrame } from "remotion";
import { tween } from "../../easings";
import { Photo } from "../../shared/photo";

const WIDTH = 1080;
const HEIGHT = 1920;
const FPS = 30;

export type PolaroidStackProps = {
  /** photo URLs in order; each becomes one print */
  photos: string[];
  /** table colour */
  bg: string;
  /** print border colour */
  paper: string;
};

export const polaroidStackDefaults: Omit<PolaroidStackProps, "photos"> = {
  bg: "#efe6d8",
  paper: "#ffffff",
};

// ---- timeline (frames at 30 fps) ----
const LEAD = 10; // empty table before the first print
const EVERY = 34; // a new print every ~1.1 s
const LAND = 24; // a print takes this long to land
const END_HOLD = 50;

const startOf = (i: number): number => LEAD + i * EVERY;

/** 3 photos = 152 frames (5.1 s), 12 photos = 458 frames (15.3 s). */
export const polaroidStackDuration = (photoCount: number): number =>
  photoCount > 0 ? startOf(photoCount - 1) + LAND + END_HOLD : 90;

// ---- print geometry ----
const CARD_W = 820;
const CARD_H = 1000;
const PAD = 34;
const PAD_BOTTOM = 150;
const WINDOW = { width: CARD_W - 2 * PAD, height: CARD_H - PAD - PAD_BOTTOM };

const Print: FC<{ src: string; index: number; frame: number; paper: string }> = ({ src, index, frame, paper }) => {
  const f = frame - startOf(index);
  if (f < 0) return null;

  const p = spring({ frame: f, fps: FPS, config: { damping: 14, mass: 0.9 } });
  const restRot = (random(`rot-${index}`) - 0.5) * 14; // −7°…+7°
  const startRot = index % 2 === 0 ? -14 : 14;
  const restX = (random(`x-${index}`) - 0.5) * 80; // ±40 px
  const restY = (random(`y-${index}`) - 0.5) * 80;

  const rot = startRot + (restRot - startRot) * p;
  const y = restY + (1 - p) * 1500;
  const scale = 1.12 - 0.12 * p;

  return (
    <div
      style={{
        position: "absolute",
        left: (WIDTH - CARD_W) / 2,
        top: (HEIGHT - CARD_H) / 2,
        width: CARD_W,
        height: CARD_H,
        background: paper,
        borderRadius: 6,
        boxShadow: "0 18px 40px rgba(0,0,0,0.22)",
        transform: `translate(${restX}px, ${y}px) rotate(${rot}deg) scale(${scale})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: PAD,
          top: PAD,
          right: PAD,
          bottom: PAD_BOTTOM,
          overflow: "hidden",
          background: "#d9d2c5",
        }}
      >
        {/* the print window is nearly square, so tall photos are cropped hard: keep heads in view */}
        <Photo src={src} box={WINDOW} focus="50% 12%" />
      </div>
    </div>
  );
};

export const PolaroidStack: FC<PolaroidStackProps> = ({ photos, bg, paper }) => {
  const frame = useCurrentFrame();
  const duration = polaroidStackDuration(photos.length);
  const camera = tween(frame, [0, duration], [1, 1.06], (t) => t * (2 - t));

  return (
    <AbsoluteFill
      style={{
        // a linear gradient, not radial: the web renderer in 4.0.537 drew radial-gradient(circle at …) as black
        backgroundColor: bg,
        backgroundImage: `linear-gradient(180deg, #f8f2e8 0%, ${bg} 55%, #e4d8c4 100%)`,
        overflow: "hidden",
      }}
    >
      <AbsoluteFill style={{ transform: `scale(${camera})` }}>
        {photos.map((src, i) => (
          <Print key={i} src={src} index={i} frame={frame} paper={paper} />
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
