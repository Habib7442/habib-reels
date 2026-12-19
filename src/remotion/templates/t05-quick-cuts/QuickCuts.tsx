// t05 · Quick Cuts (original design, prompts/more-templates.md).
//   High energy: every photo flashes by for under half a second with a white flash and a punch-in,
//   then all the photos pop into a grid that holds to the end.
// Photos arrive only through props (AGENTS.md §7), so the Player and the web renderer match.
import type { FC } from "react";
import { AbsoluteFill, spring, useCurrentFrame } from "remotion";
import { ease, tween } from "../../easings";
import { Photo } from "../../shared/photo";

const WIDTH = 1080;
const HEIGHT = 1920;
const FPS = 30;

export type QuickCutsProps = {
  /** photo URLs in order */
  photos: string[];
  /** grid background */
  bg: string;
  /** colour of the flash on every cut */
  flash: string;
};

export const quickCutsDefaults: Omit<QuickCutsProps, "photos"> = {
  bg: "#f4f1ec",
  flash: "#ffffff",
};

// ---- timeline (frames at 30 fps) ----
const LEAD = 8; // the first photo stays a little longer
const CUT = 14; // each photo on screen
const POP_STAGGER = 3; // grid tiles pop in one after another
const POP_SETTLE = 18;
const END_HOLD = 50;

const cutStart = (i: number): number => (i === 0 ? 0 : LEAD + i * CUT);
const cutsEnd = (n: number): number => LEAD + n * CUT;

/** 4 photos = 144 frames (4.8 s), 12 photos = 280 frames (9.3 s). */
export const quickCutsDuration = (photoCount: number): number =>
  photoCount > 0 ? cutsEnd(photoCount) + photoCount * POP_STAGGER + POP_SETTLE + END_HOLD : 90;

// ---- grid geometry ----
const GAP = 12;
const RADIUS = 14;

type Cell = { left: number; top: number; width: number; height: number };

/** 2 columns for up to 4 photos, otherwise 3; a short last row is centred; the grid is centred vertically */
const gridCells = (n: number): Cell[] => {
  const cols = n <= 4 ? 2 : 3;
  const rows = Math.ceil(n / cols);
  const width = (WIDTH - GAP * (cols + 1)) / cols;
  const height = Math.min((HEIGHT - GAP * (rows + 1)) / rows, width * 1.6);
  const gridH = rows * height + (rows - 1) * GAP;
  const top0 = (HEIGHT - gridH) / 2;
  return Array.from({ length: n }, (_, i) => {
    const row = Math.floor(i / cols);
    const col = i % cols;
    const inRow = row === rows - 1 ? n - row * cols : cols;
    const rowW = inRow * width + (inRow - 1) * GAP;
    const left0 = (WIDTH - rowW) / 2;
    return { left: left0 + col * (width + GAP), top: top0 + row * (height + GAP), width, height };
  });
};

export const QuickCuts: FC<QuickCutsProps> = ({ photos, bg, flash }) => {
  const frame = useCurrentFrame();
  const n = photos.length;

  if (n === 0) return <AbsoluteFill style={{ background: bg }} />;

  // ---- part 1: fast cuts ----
  if (frame < cutsEnd(n)) {
    let k = 0;
    for (let i = 0; i < n; i++) if (frame >= cutStart(i)) k = i;
    const t = frame - cutStart(k);
    const punch = tween(t, [0, 10], [1.18, 1], ease.expoOut);
    const kick = tween(t, [0, 10], [k % 2 === 0 ? -1.5 : 1.5, 0], ease.expoOut);
    return (
      <AbsoluteFill style={{ background: "#000", overflow: "hidden" }}>
        <AbsoluteFill style={{ transform: `rotate(${kick}deg) scale(${punch})` }}>
          <Photo src={photos[k]} box={{ width: WIDTH, height: HEIGHT }} />
        </AbsoluteFill>
        <AbsoluteFill style={{ background: flash, opacity: tween(t, [0, 4], [0.55, 0], ease.expoOut) }} />
      </AbsoluteFill>
    );
  }

  // ---- part 2: grid finale ----
  const start = cutsEnd(n);
  const push = tween(frame, [start, quickCutsDuration(n)], [1, 1.04], ease.cine);
  const cells = gridCells(n);

  return (
    <AbsoluteFill style={{ background: bg, overflow: "hidden" }}>
      <AbsoluteFill style={{ transform: `scale(${push})` }}>
        {cells.map((c, i) => {
          const f = frame - (start + i * POP_STAGGER);
          if (f < 0) return null;
          const s = spring({ frame: f, fps: FPS, config: { damping: 13 } });
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                ...c,
                borderRadius: RADIUS,
                overflow: "hidden",
                background: "#e4dfd6",
                opacity: Math.min(1, s * 1.4),
                transform: `scale(${0.6 + 0.4 * s})`,
              }}
            >
              <Photo src={photos[i]} box={c} />
            </div>
          );
        })}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
