// Timeline of this template (frames at 30 fps). No React or Remotion imports here, so server
// components can read the duration too (src/remotion/durations.ts). The component imports the same values.

export const LEAD = 10; // empty table before the first print
export const EVERY = 34; // a new print every ~1.1 s
export const LAND = 24; // a print takes this long to land
export const END_HOLD = 50;

export const startOf = (i: number): number => LEAD + i * EVERY;

/** 3 photos = 152 frames (5.1 s), 12 photos = 458 frames (15.3 s). */
export const polaroidStackDuration = (photoCount: number): number =>
  photoCount > 0 ? startOf(photoCount - 1) + LAND + END_HOLD : 90;
