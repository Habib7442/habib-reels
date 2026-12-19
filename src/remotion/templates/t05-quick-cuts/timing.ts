// Timeline of this template (frames at 30 fps). No React or Remotion imports here, so server
// components can read the duration too (src/remotion/durations.ts). The component imports the same values.

export const LEAD = 8; // the first photo stays a little longer
export const CUT = 14; // each photo on screen
export const POP_STAGGER = 3; // grid tiles pop in one after another
export const POP_SETTLE = 18;
export const END_HOLD = 50;

export const cutStart = (i: number): number => (i === 0 ? 0 : LEAD + i * CUT);
export const cutsEnd = (n: number): number => LEAD + n * CUT;

/** 4 photos = 144 frames (4.8 s), 12 photos = 280 frames (9.3 s). */
export const quickCutsDuration = (photoCount: number): number =>
  photoCount > 0 ? cutsEnd(photoCount) + photoCount * POP_STAGGER + POP_SETTLE + END_HOLD : 90;
