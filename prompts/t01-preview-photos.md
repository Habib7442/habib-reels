# Real preview photos for t01 Summer Grid

## Goal
Use the user's 4 AI-generated fashion editorial photos as the preview (demo) photos of the first template, stored in their own folder.

## What I inspected
- `C:\Users\Hbib\Downloads\fashion_editorial_1.webp` … `_4.webp`
  - 1 and 4: 1086×1448 (3:4)
  - 2 and 3: 941×1672 (≈ 9:16)
  - RGB, 115–183 KB
  - Content: woman in denim on a white cube; man in a sports jacket on a chair; woman in a burgundy blazer in a green panelled room; woman in a burgundy dress in the same room
- `src/remotion/catalog.ts`: `demoPhotos` for t01 currently points to `/demo/demo-1.jpg` … `demo-4.jpg` (the generated soft backdrops)
- Where `demoPhotos` is used: gallery tile preview, and filling empty slots in the editor preview

## Decisions and assumptions (please check)
1. **Folder:** `public/assets/templates/t01-summer-grid/`, with files `01.jpg` … `04.jpg`, in the same order as your file numbers. (In Next.js, files in `public/` are served from the site root, so they're at `/assets/templates/t01-summer-grid/01.jpg`.) Each future template gets its own folder next to it.
2. **Optimised for the web:** converted to JPEG, **1080 px wide, original aspect ratio kept** (1080×1440 and 1080×1919), quality ~82. Your originals in Downloads aren't touched.
3. **Order in the video:** 1 (top-left), 2 (top-right), 3 (bottom-left), 4 (bottom-right), then full-screen moments in the same order.
4. **`catalog.ts`:** t01's `demoPhotos` points to the new files.
5. **Old placeholder backdrops** (`public/demo/demo-1..4.jpg`) are no longer used by anything, so they're **deleted** to keep the project clean.
6. **Licensing:** these are AI-generated fictional people. Confirm your image tool allows commercial use (most do).

## Files likely to change
- new: `public/assets/templates/t01-summer-grid/01.jpg` … `04.jpg`
- modified: `src/remotion/catalog.ts`
- deleted: `public/demo/` (4 files)

## Checks to run
- `npm run typecheck`, `npm run lint`, `npm run build`
- Screenshots of the gallery and the editor, plus a real in-browser render test with the new demo photos (AGENTS.md §13)

## Manual test steps
1. Refresh http://localhost:3000 (Ctrl + Shift + R): the template tile shows the 4 models.
2. Open the editor with 0–3 photos: the empty spots are filled with these photos.
