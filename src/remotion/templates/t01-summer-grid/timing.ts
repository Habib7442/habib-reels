// Timeline of this template (frames at 30 fps). No React or Remotion imports here, so server
// components can read the duration too (src/remotion/durations.ts). The component imports the same values.

export const GRID_FRAMES = 144; // finished grid holds until the first full-screen photo
export const TRANS = 14; // frames per transition
export const HOLD = 30; // frames each full-screen photo holds
export const LAST_HOLD = 50; // the last photo holds a bit longer
export const UNFOLD = 42; // grid tile reveal length

export const startOf = (i: number): number => GRID_FRAMES + i * (TRANS + HOLD);

/** Video length for a given photo count. 4 photos = 340 frames ≈ 11.3 s. */
export const summerGridDuration = (photoCount: number): number =>
  photoCount > 0 ? startOf(photoCount - 1) + TRANS + LAST_HOLD : GRID_FRAMES + 30;
