import { useEffect, useState, type CSSProperties, type FC } from "react";
import { continueRender, delayRender, Img } from "remotion";

/** Default crop focus for people photos: a bit above centre keeps faces in frame. */
export const FOCUS = "50% 35%";

type Size = { width: number; height: number };

/**
 * Natural photo sizes, cached per URL. Why: @remotion/web-renderer 4.0.537 ignores `object-position`
 * (its cover crop is always centred) while the browser Player honours it, so preview and download
 * would frame photos differently. Instead we size and place the <Img> ourselves, which both runtimes
 * draw the same way.
 */
const sizes = new Map<string, Size>();

const useNaturalSize = (src: string): Size | null => {
  // the cache is the source of truth; the counter only re-renders once a size arrives
  const [, setLoaded] = useState(0);
  const size = sizes.get(src) ?? null;

  useEffect(() => {
    if (sizes.has(src)) return;
    // hold the render (web renderer) until the size is known, so no frame is drawn with the fallback crop
    const handle = delayRender(`photo size: ${src.slice(0, 60)}`);
    let alive = true;
    const img = new Image();
    const done = (): void => {
      if (img.naturalWidth > 0) sizes.set(src, { width: img.naturalWidth, height: img.naturalHeight });
      if (alive) setLoaded((n) => n + 1);
      continueRender(handle);
    };
    img.onload = done;
    img.onerror = done;
    img.src = src;
    return () => {
      alive = false;
    };
  }, [src]);

  return size;
};

const parseFocus = (focus: string): { fx: number; fy: number } => {
  const [x = "50%", y = "50%"] = focus.split(/\s+/);
  return { fx: parseFloat(x) / 100, fy: parseFloat(y) / 100 };
};

type Props = {
  src: string;
  /** size of the (positioned) parent box the photo must cover, px */
  box: Size;
  /** zoom of the photo inside its box (1 = cover exactly) */
  scale?: number;
  /** drift in px, applied before the zoom */
  x?: number;
  y?: number;
  /** which part of the photo stays in view when it's cropped, CSS-like "50% 35%" */
  focus?: string;
  style?: CSSProperties;
};

/** A photo that covers its parent box, cropped around `focus`. Uses Remotion's <Img> so renders wait for it. */
export const Photo: FC<Props> = ({ src, box, scale = 1, x = 0, y = 0, focus = FOCUS, style }) => {
  const natural = useNaturalSize(src);
  const { fx, fy } = parseFocus(focus);

  // cover: scale the photo so it fills the box, then offset it so the focus point stays in view
  const cover = natural ? Math.max(box.width / natural.width, box.height / natural.height) : 1;
  const w = natural ? natural.width * cover : box.width;
  const h = natural ? natural.height * cover : box.height;
  const left = (box.width - w) * fx;
  const top = (box.height - h) * fy;
  // zoom around the focus point of the box
  const origin = `${box.width * fx - left}px ${box.height * fy - top}px`;

  return (
    <Img
      src={src}
      style={{
        position: "absolute",
        left,
        top,
        width: w,
        height: h,
        maxWidth: "none",
        // only used for the brief moment before the size is known (Player, first load)
        objectFit: natural ? "fill" : "cover",
        transform: `translate(${x}px, ${y}px) scale(${scale})`,
        transformOrigin: origin,
        ...style,
      }}
    />
  );
};
