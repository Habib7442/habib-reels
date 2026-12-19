# Polaroid Stack Demo Photos

## Goal

Wire the 4 newly generated Polaroid Stack demo photos (`polaroid/01.jpg`–`04.jpg`) into the `t02-polaroid-stack` template so the gallery preview and template editor use them instead of the shared `T01_PHOTOS` placeholder.

## Skills Read

- `AGENTS.md` (project workflow, architecture, templates, checks)

## Existing Code Inspected

- `src/remotion/catalog.ts` (`t02-polaroid-stack` entry currently uses `demoPhotos: T01_PHOTOS`)
- `src/remotion/registry.ts` (maps `t02-polaroid-stack` to `PolaroidStack`, `polaroidStackDefaults`, `polaroidStackDuration`)
- `public/assets/templates/t01-summer-grid/` (existing asset directory convention: `01.jpg`–`04.jpg`)

## Decisions and Assumptions

- Copy `polaroid/01.jpg`–`04.jpg` (1080×1920, 9:16 JPEG) into `public/assets/templates/t02-polaroid-stack/01.jpg`–`04.jpg`, matching the existing `t01-summer-grid` directory structure.
- Keep `e:\Web Dev\habib-reels\polaroid\` untouched unless the user asks to remove it, since they explicitly requested saving there.
- Update only `t02-polaroid-stack`'s `demoPhotos` in `src/remotion/catalog.ts` (and `updated` date if appropriate, already `2026-12-19`). Leave `t03-window-zoom`, `t04-shutter`, and `t05-quick-cuts` on `T01_PHOTOS` until their own photos are provided.

## Files Likely to Change

- `public/assets/templates/t02-polaroid-stack/01.jpg` (new)
- `public/assets/templates/t02-polaroid-stack/02.jpg` (new)
- `public/assets/templates/t02-polaroid-stack/03.jpg` (new)
- `public/assets/templates/t02-polaroid-stack/04.jpg` (new)
- `src/remotion/catalog.ts` (update `demoPhotos` for `t02-polaroid-stack`)

## Implementation Requirements

1. Create `public/assets/templates/t02-polaroid-stack/` and copy `polaroid/01.jpg`–`04.jpg` into it.
2. In `src/remotion/catalog.ts`, define `T02_PHOTOS` (or inline array) as `[1, 2, 3, 4].map((n) => \`/assets/templates/t02-polaroid-stack/0${n}.jpg\`)` and set `demoPhotos: T02_PHOTOS` on `t02-polaroid-stack`.
3. Do not modify `t02-polaroid-stack`'s `id`, `minPhotos`, `maxPhotos`, `posterFrame`, or composition code.

## Security Requirements

- Local static assets only; no external URLs, network calls, or tracking.
- AI-generated images only, no watermarks or text.

## Acceptance Criteria

- `public/assets/templates/t02-polaroid-stack/01.jpg`–`04.jpg` exist and are 1080×1920 JPEGs.
- `t02-polaroid-stack` in `src/remotion/catalog.ts` points to `/assets/templates/t02-polaroid-stack/01.jpg`–`04.jpg`.
- `npm run typecheck`, `npm run lint`, and `npm run build` pass.

## Checks to Run

- `npm run typecheck`
- `npm run lint`
- `npm run build`

## Exact Manual Test Steps

1. Run `npm run dev` and open `http://localhost:3000`.
2. Verify the **Polaroid Stack** card in the gallery displays the new memories photos (beach friends, birthday cake, park picnic, rooftop selfie).
3. Open `http://localhost:3000/templates/t02-polaroid-stack` and confirm the live preview plays with the 4 new demo photos with faces framed cleanly inside the Polaroid print windows.
