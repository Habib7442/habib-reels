import { LIMITS, isAllowedPhotoType } from "./limits";

export type ResizeResult = { ok: true; file: File } | { ok: false; error: string };

/**
 * Validate a picked photo and shrink it on the user's device so the longest side is ≤ 2160 px.
 * Small JPEGs pass through untouched; everything else is re-encoded as JPEG (quality 0.9).
 */
export async function resizeImage(file: File, maxSide: number = LIMITS.maxPhotoSide): Promise<ResizeResult> {
  if (!isAllowedPhotoType(file.type)) {
    return { ok: false, error: `${file.name}: only JPG, PNG and WebP photos are supported.` };
  }
  if (file.size > LIMITS.maxPhotoBytes) {
    return { ok: false, error: `${file.name} is larger than 15 MB.` };
  }

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    return { ok: false, error: `${file.name} couldn't be opened.` };
  }

  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.type === "image/jpeg") {
    bitmap.close();
    return { ok: true, file };
  }

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    return { ok: false, error: `${file.name} couldn't be processed.` };
  }
  ctx.fillStyle = "#ffffff"; // transparent PNGs become white instead of black
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.9));
  if (!blob) return { ok: false, error: `${file.name} couldn't be processed.` };

  const name = file.name.replace(/\.[^.]+$/, "") + ".jpg";
  return { ok: true, file: new File([blob], name, { type: "image/jpeg" }) };
}
