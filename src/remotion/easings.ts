import { Easing, interpolate } from "remotion";

/** Shared easing curves for templates. Nothing moves linearly. */
export const ease = {
  /** fast attack, long silky settle (reveals, push-ins) */
  expoOut: Easing.bezier(0.16, 1, 0.3, 1),
  /** cinematic in-out for slides and pushes */
  cine: Easing.bezier(0.65, 0, 0.35, 1),
} as const;

/** interpolate() with clamping and easing in one call */
export const tween = (
  frame: number,
  range: [number, number],
  out: [number, number],
  easing: (t: number) => number = ease.expoOut,
): number =>
  interpolate(frame, range, out, {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
