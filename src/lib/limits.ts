/** Upload and render limits (AGENTS.md §9). Shared by the browser and, later, the server. Change them only here. */
export const LIMITS = {
  photoTypes: ["image/jpeg", "image/png", "image/webp"] as const,
  maxPhotoBytes: 15 * 1024 * 1024,
  maxPhotoSide: 2160,
  hardMaxPhotos: 12,
  rendersPerDay: 5,
  concurrentRenders: 1,
} as const;

export const isAllowedPhotoType = (type: string): boolean =>
  (LIMITS.photoTypes as readonly string[]).includes(type);
