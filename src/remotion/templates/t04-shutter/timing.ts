// Timeline of this template (frames at 30 fps). No React or Remotion imports here, so server
// components can read the duration too (src/remotion/durations.ts). The component imports the same values.

export const TRANS = 18; // strips slide in
export const HOLD = 36; // photo holds with a Ken Burns move
export const SLOT = TRANS + HOLD;
export const END_EXTRA = 20; // the last photo holds a little longer
export const STRIPS = 6;
export const STRIP_STAGGER = 1.2;
export const STRIP_FRAMES = TRANS - STRIP_STAGGER * (STRIPS - 1); // each strip's own slide

export const startOf = (i: number): number => i * SLOT;

/** 3 photos = 182 frames (6.1 s), 12 photos = 668 frames (22.3 s). */
export const shutterDuration = (photoCount: number): number =>
  photoCount > 0 ? photoCount * SLOT + END_EXTRA : 90;
