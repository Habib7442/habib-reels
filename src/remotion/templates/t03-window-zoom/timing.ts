// Timeline of this template (frames at 30 fps). No React or Remotion imports here, so server
// components can read the duration too (src/remotion/durations.ts). The component imports the same values.

export const INTRO = 40; // first photo alone
export const CYCLE = 60; // per next photo: appear 0–14, hold 14–30, expand 30–48, full 48–60
export const APPEAR = 14;
export const EXPAND_AT = 30;
export const FULL_AT = 48;
export const END_HOLD = 30;

/** when photo k (k ≥ 1) starts appearing as a window */
export const cycleStart = (k: number): number => INTRO + (k - 1) * CYCLE;
/** when photo i fills the screen */
export const fullFrom = (i: number): number => (i === 0 ? 0 : cycleStart(i) + FULL_AT);

/** 3 photos = 190 frames (6.3 s), 12 photos = 730 frames (24.3 s). */
export const windowZoomDuration = (photoCount: number): number =>
  photoCount > 0 ? INTRO + (photoCount - 1) * CYCLE + END_HOLD : 90;
