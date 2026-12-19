// Remotion components per template. Import this only from client components (or the future Lambda bundle).
// Plain template info (name, photo limits, demo photos) lives in ./catalog.ts for server components.
import type { ComponentType } from "react";
import { SummerGrid, summerGridDefaults, summerGridDuration } from "./templates/t01-summer-grid/SummerGrid";
import { PolaroidStack, polaroidStackDefaults, polaroidStackDuration } from "./templates/t02-polaroid-stack/PolaroidStack";
import { WindowZoom, windowZoomDefaults, windowZoomDuration } from "./templates/t03-window-zoom/WindowZoom";
import { Shutter, shutterDefaults, shutterDuration } from "./templates/t04-shutter/Shutter";
import { QuickCuts, quickCutsDefaults, quickCutsDuration } from "./templates/t05-quick-cuts/QuickCuts";

export type TemplateRuntime = {
  // Each template has its own prop type; the shared contract is `photos: string[]` plus its defaults.
  component: ComponentType<{ photos: string[] } & Record<string, unknown>>;
  defaultProps: Record<string, unknown>;
  durationInFrames: (photoCount: number) => number;
};

export const runtimes: Record<string, TemplateRuntime> = {
  "t01-summer-grid": {
    component: SummerGrid as unknown as TemplateRuntime["component"],
    defaultProps: summerGridDefaults,
    durationInFrames: summerGridDuration,
  },
  "t02-polaroid-stack": {
    component: PolaroidStack as unknown as TemplateRuntime["component"],
    defaultProps: polaroidStackDefaults,
    durationInFrames: polaroidStackDuration,
  },
  "t03-window-zoom": {
    component: WindowZoom as unknown as TemplateRuntime["component"],
    defaultProps: windowZoomDefaults,
    durationInFrames: windowZoomDuration,
  },
  "t04-shutter": {
    component: Shutter as unknown as TemplateRuntime["component"],
    defaultProps: shutterDefaults,
    durationInFrames: shutterDuration,
  },
  "t05-quick-cuts": {
    component: QuickCuts as unknown as TemplateRuntime["component"],
    defaultProps: quickCutsDefaults,
    durationInFrames: quickCutsDuration,
  },
};
