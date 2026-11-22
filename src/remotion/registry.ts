// Remotion components per template. Import this only from client components (or the future Lambda bundle).
// Plain template info (name, photo limits, demo photos) lives in ./catalog.ts for server components.
import type { ComponentType } from "react";
import { SummerGrid, summerGridDefaults, summerGridDuration } from "./templates/t01-summer-grid/SummerGrid";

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
};
