// t01 · Summer Grid, ported from D:\habib-motiongraphics (remotion/src/templates/t01-summer-grid).
//   1. The first 4 photos unfold into a 2×2 grid, pinwheel style from the centre cross:
//      top-left grows up, top-right grows right, bottom-left grows left, bottom-right grows down.
//   2. The grid holds while the photos breathe.
//   3. Every photo gets a full-screen moment with a slow push-in. Transitions cycle:
//      cover from right → cover from left → push up → push down → …
// Photos arrive only through props (AGENTS.md §7), so the browser Player and Lambda render the same thing.
import type { CSSProperties, FC } from "react";
import { AbsoluteFill, Img, interpolate, useCurrentFrame } from "remotion";
import { ease, tween } from "../../easings";

export const WIDTH = 1080; // keep in sync with VIDEO in ../../catalog.ts
export const HEIGHT = 1920;
export const FPS = 30;

export type SummerGridProps = {
  /** photo URLs in order; the first 4 go in the grid, all get a full-screen moment */
  photos: string[];
  /** background and gutter colour */
  bg: string;
  /** gutter between grid tiles, px */
  gap: number;
  /** CSS object-position for every photo */
  focus: string;
};

export const summerGridDefaults: Omit<SummerGridProps, "photos"> = {
  bg: "#f4f1ec",
  gap: 10,
  focus: "50% 35%",
};

// ---- timeline (frames at 30 fps) ----
const GRID_FRAMES = 144; // finished grid holds until the first full-screen photo
const TRANS = 14; // frames per transition
const HOLD = 30; // frames each full-screen photo holds
const LAST_HOLD = 50; // the last photo holds a bit longer
const UNFOLD = 42; // grid tile reveal length

const startOf = (i: number): number => GRID_FRAMES + i * (TRANS + HOLD);

/** Video length for a given photo count. 4 photos = 340 frames ≈ 11.3 s. */
export const summerGridDuration = (photoCount: number): number =>
  photoCount > 0 ? startOf(photoCount - 1) + TRANS + LAST_HOLD : GRID_FRAMES + 30;

// ---------------------------------------------------------------------------------------------

const Photo: FC<{ src: string; scale: number; focus: string }> = ({ src, scale, focus }) => (
  <Img
    src={src}
    style={{
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: focus,
      transform: `scale(${scale})`,
      transformOrigin: focus,
    }}
  />
);

type Edge = "bottom" | "left" | "right" | "top";
const TILES: { delay: number; from: Edge }[] = [
  { delay: -4, from: "bottom" }, // top-left grows upward
  { delay: 8, from: "left" }, // top-right grows to the right
  { delay: 20, from: "right" }, // bottom-left grows to the left
  { delay: 26, from: "top" }, // bottom-right grows downward
];

const tileClip = (from: Edge, hide: number, side: number): string => {
  switch (from) {
    case "bottom":
      return `inset(${hide}% ${side}% 0 ${side}%)`;
    case "top":
      return `inset(0 ${side}% ${hide}% ${side}%)`;
    case "left":
      return `inset(${side}% ${hide}% ${side}% 0)`;
    case "right":
      return `inset(${side}% 0 ${side}% ${hide}%)`;
  }
};

const Grid: FC<{ props: SummerGridProps; frame: number }> = ({ props, frame }) => {
  const cw = (WIDTH - props.gap) / 2;
  const ch = (HEIGHT - props.gap) / 2;
  return (
    <AbsoluteFill>
      {TILES.map((t, i) => {
        const src = props.photos[i % props.photos.length];
        const f = frame - t.delay;
        const reveal = tween(f, [0, UNFOLD], [0, 1], ease.expoOut);
        // the perpendicular side opens a little too, so the tile unfolds rather than wipes
        const open = tween(f, [0, UNFOLD + 20], [0.86, 1], ease.expoOut);
        const zoom =
          tween(f, [0, UNFOLD], [1.25, 1.06], ease.expoOut) +
          interpolate(frame, [0, GRID_FRAMES + TRANS], [0, 0.05]);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: (i % 2) * (cw + props.gap),
              top: Math.floor(i / 2) * (ch + props.gap),
              width: cw,
              height: ch,
              overflow: "hidden",
              clipPath: tileClip(t.from, (1 - reveal) * 100, ((1 - open) / 2) * 100),
            }}
          >
            {src ? <Photo src={src} scale={zoom} focus={props.focus} /> : null}
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

type Move = "coverRight" | "coverLeft" | "pushUp" | "pushDown";
const CYCLE: Move[] = ["coverLeft", "pushUp", "pushDown", "coverRight"];
/** the first full-screen photo slides over the grid from the right, then the cycle repeats */
const moveFor = (i: number): Move => (i === 0 ? "coverRight" : CYCLE[(i - 1) % CYCLE.length]);

const moveStyles = (move: Move, t: number): { prev: CSSProperties; cur: CSSProperties } => {
  switch (move) {
    case "coverRight":
      return { prev: { transform: `scale(${1 - 0.04 * t})` }, cur: { transform: `translateX(${(1 - t) * WIDTH}px)` } };
    case "coverLeft":
      return { prev: { transform: `translateX(${t * WIDTH * 0.25}px)` }, cur: { transform: `translateX(${-(1 - t) * WIDTH}px)` } };
    case "pushUp":
      return { prev: { transform: `translateY(${-t * HEIGHT}px)` }, cur: { transform: `translateY(${(1 - t) * HEIGHT}px)` } };
    case "pushDown":
      return { prev: { transform: `translateY(${t * HEIGHT}px)` }, cur: { transform: `translateY(${-(1 - t) * HEIGHT}px)` } };
  }
};

export const SummerGrid: FC<SummerGridProps> = (props) => {
  const frame = useCurrentFrame();
  const { photos } = props;

  if (photos.length === 0) {
    return <AbsoluteFill style={{ background: props.bg }} />;
  }

  // which full-screen photo is entering (−1 = still on the grid)
  let k = -1;
  for (let i = 0; i < photos.length; i++) if (frame >= startOf(i)) k = i;

  /** slow push-in of a full-screen photo, measured from when it starts entering */
  const fullZoom = (i: number): number =>
    interpolate(frame - startOf(i), [0, TRANS * 2 + HOLD], [1, 1.07], {
      extrapolateLeft: "clamp",
      extrapolateRight: "extend",
    });

  if (k < 0) {
    return (
      <AbsoluteFill style={{ background: props.bg, overflow: "hidden" }}>
        <Grid props={props} frame={frame} />
      </AbsoluteFill>
    );
  }

  const t = tween(frame, [startOf(k), startOf(k) + TRANS], [0, 1], ease.cine);
  const styles = moveStyles(moveFor(k), t);
  const settled = frame >= startOf(k) + TRANS;

  return (
    <AbsoluteFill style={{ background: props.bg, overflow: "hidden" }}>
      {!settled ? (
        <AbsoluteFill style={styles.prev}>
          {k === 0 ? (
            <Grid props={props} frame={frame} />
          ) : (
            <Photo src={photos[k - 1]} scale={fullZoom(k - 1)} focus={props.focus} />
          )}
        </AbsoluteFill>
      ) : null}
      <AbsoluteFill style={{ ...styles.cur, overflow: "hidden" }}>
        <Photo src={photos[k]} scale={fullZoom(k)} focus={props.focus} />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
