// Duration functions only, for server components (template pages, llms.txt).
// They are the same functions the registry uses, so the copy always matches the real video length.
import { summerGridDuration } from "./templates/t01-summer-grid/timing";
import { polaroidStackDuration } from "./templates/t02-polaroid-stack/timing";
import { windowZoomDuration } from "./templates/t03-window-zoom/timing";
import { shutterDuration } from "./templates/t04-shutter/timing";
import { quickCutsDuration } from "./templates/t05-quick-cuts/timing";
import { VIDEO, type TemplateInfo } from "./catalog";

const durations: Record<string, (photoCount: number) => number> = {
  "t01-summer-grid": summerGridDuration,
  "t02-polaroid-stack": polaroidStackDuration,
  "t03-window-zoom": windowZoomDuration,
  "t04-shutter": shutterDuration,
  "t05-quick-cuts": quickCutsDuration,
};

/** Video length in whole seconds with the fewest and the most photos, e.g. { min: 5, max: 15 }. */
export function videoSeconds(t: TemplateInfo): { min: number; max: number } {
  const fn = durations[t.id];
  if (!fn) throw new Error(`No duration function for ${t.id}`);
  return { min: Math.round(fn(t.minPhotos) / VIDEO.fps), max: Math.round(fn(t.maxPhotos) / VIDEO.fps) };
}

/** "5–15 seconds" */
export function videoLengthLabel(t: TemplateInfo): string {
  const { min, max } = videoSeconds(t);
  return min === max ? `${min} seconds` : `${min}–${max} seconds`;
}
