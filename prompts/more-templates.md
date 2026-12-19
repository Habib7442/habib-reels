# Four new photo templates (t02–t05)

## Goal
Grow the gallery from 1 to 5 templates. Each one is a different, good-looking motion style that works with any photos. All four are original designs (no reference reel), built with the same rules as t01, so the live preview and the downloaded MP4 stay identical.

## Skills and docs read
- `AGENTS.md` (§1 scope, §5 architecture, §7 templates, §9 limits, §12 traps, §13 checks)
- Remotion web renderer limitations (read today): https://www.remotion.dev/docs/client-side-rendering/limitations
  - **Supported and used here:** `transform` (translate, scale, rotate), `transform-origin`, `opacity`, `overflow`, `border-radius`, `border`, basic `box-shadow`, `clip-path: inset()`, `object-fit`/`object-position`, linear and radial gradient backgrounds, absolute layout, `width`/`height`/`left`/`top`.
  - **Avoided:** `mix-blend-mode` (only from v4.0.540; we're pinned to 4.0.537), CSS filters (not in Safari), `clip-path: inset(... round …)` (rounding isn't confirmed on that page; use `border-radius` + `overflow: hidden` instead), 3D, `backdrop-filter`, text (no template needs it).

## Existing code inspected
- `src/remotion/templates/t01-summer-grid/SummerGrid.tsx`: the pattern to follow (props `photos`, `useCurrentFrame()`, `tween`/`ease`, `<Img>`, a duration function from the photo count)
- `src/remotion/catalog.ts`, `src/remotion/registry.ts`, `src/remotion/easings.ts`
- `src/components/gallery/template-tile.tsx`: hard-codes `initialFrame={70}` for the gallery thumbnail (a good frame for t01 only)
- `src/components/gallery/gallery-grid.tsx`: shows "Coming soon" tiles while there are fewer than 3 templates (they disappear automatically at 5)
- `src/components/site/topbar.tsx`: category pills come from the catalog automatically
- `src/components/editor/editor.tsx`: fills empty slots up to `minPhotos` from `demoPhotos`
- `D:\habib-motiongraphics`: only t01 is a photo template there. The other pieces (Mass Entry, Lyric Frame, King Vice City, Rakul Lookbook) are single-subject cutout graphics with titles and audio, so there's nothing else to port.

## Decisions and assumptions (please check)
1. **Four original templates**, described below. Names, categories and motion are my proposal; change anything you don't like before I build.
2. **Demo photos:** we only own the 4 t01 fashion photos (`public/assets/templates/t01-summer-grid/`). Until you send new ones, every new template uses those same 4 as its demo photos (referenced from the t01 folder, not copied). The gallery will look a bit samey; send 4+ photos per template whenever you can and I'll swap them in.
3. Because of (2), every new template has `minPhotos` ≤ 4, so the editor can always fill the empty slots with demo photos.
4. **New categories:** Memories, Travel, Minimal, Lifestyle (plus the existing Fashion). Each gets a pill in the top bar automatically.
5. **Per-template thumbnail frame:** add `posterFrame` to `TemplateInfo` in `catalog.ts` so each gallery tile starts on a good frame (t01 keeps 70). `template-tile.tsx` reads it instead of the hard-coded 70.
6. **Silent, no text, no watermark** (AGENTS.md §1).
7. All randomness uses Remotion's `random(seed)` with fixed seeds, so every render is identical.
8. A tiny shared helper `src/remotion/shared/photo.tsx` (`<Photo src scale focus x y />`, an `<Img>` that covers its box) is used by the new templates. t01 is not touched.

## The four templates

All: 1080×1920, 30 fps, `photos: string[]` via props, all motion from `useCurrentFrame()`, nothing moves linearly (`ease.expoOut` / `ease.cine`, plus Remotion `spring()` where noted).

### t02-polaroid-stack · "Polaroid Stack" · Memories · 3–12 photos
Prints drop onto a table one by one and pile up into a messy stack.
- **Background:** warm paper `#efe6d8` with a soft radial gradient (lighter centre).
- **Print:** white card 820×1000 px, 34 px padding on top and sides, 150 px at the bottom (the classic instant-photo look), `border-radius: 6px`, a basic `box-shadow` (`0 18px 40px rgba(0,0,0,0.22)`). The photo covers the window inside the card.
- **Motion per photo i** (starts at `10 + i * 34`): flies in from below the frame (y +1500 px → its resting spot) and from 1.12 → 1.0 scale with a `spring()` (damping ~14, so it lands with a small settle). The rotation goes from `±14°` to its resting angle `random("rot"+i)` in −7°…+7°; the resting offset is `random("x"+i)` / `random("y"+i)` within ±40 px, so the stack looks hand-dropped.
- When a new print lands, the prints underneath stay put (the stack builds up).
- **Camera:** the whole table slowly pushes in 1.0 → 1.06 over the video.
- **End:** the last print holds for 50 frames.
- **Duration:** `10 + (n − 1) * 34 + 24 + 50` frames → 3 photos = 152 f (5.1 s), 12 photos = 458 f (15.3 s).
- **Poster frame:** the frame where the 3rd print has landed.

### t03-window-zoom · "Window Zoom" · Travel · 3–12 photos
Each next photo appears as a small framed window in the middle of the current one, then the window grows to fill the screen, like flying through a doorway.
- **Photo 1** starts full screen with a slow push-in (1.0 → 1.08).
- **Each next photo, 60-frame cycle:**
  - 0–14: a window 380×676 px (9:16) centred on screen grows from scale 0.4 → 1 with opacity 0 → 1 (`ease.expoOut`). It has a 12 px white border and `border-radius: 28px`.
  - 14–30: it holds while the photo inside slowly zooms (1.15 → 1.1).
  - 30–48: the window expands to full screen (width, height, left and top animate; border and radius go to 0; `ease.cine`). At the same time the photo behind scales 1.0 → 1.35, so it feels like the camera flies forward through the window.
  - 48–60: full-screen hold with a gentle push-in.
- **Duration:** `40 + (n − 1) * 60 + 30` → 3 photos = 190 f (6.3 s), 12 photos = 730 f (24.3 s).
- **Poster frame:** mid-hold of the first window (`40 + 22`).

### t04-shutter · "Shutter" · Minimal · 3–12 photos
Clean editorial cuts: each photo slides in as 6 strips, one after another, like blinds closing.
- **Background:** ink `#141414`.
- **Transition (18 frames):** the new photo is cut into 6 strips. Each strip is a `div` with `overflow: hidden` holding the full photo, shifted so the strips line up into one image. Strips slide in with `ease.cine`, staggered 2 frames apart. The direction alternates per photo: odd photos have vertical strips dropping from the top, even photos have horizontal strips sliding in from the left. The previous photo slides 12% in the same direction and darkens slightly (a black layer at 0 → 35% opacity) underneath.
- **Hold (36 frames):** slow Ken Burns, alternating zoom-in (1.0 → 1.08) and zoom-out (1.08 → 1.0) with a small drift.
- **Photo 1** also enters with the shutter (from black).
- **Duration:** `n * (18 + 36) + 20` → 3 photos = 182 f (6.1 s), 12 photos = 668 f (22.3 s).
- **Poster frame:** the middle of the 2nd photo's transition (strips half in).

### t05-quick-cuts · "Quick Cuts" · Lifestyle · 4–12 photos
High energy: fast punchy cuts, then all the photos pop into a final grid.
- **Cuts:** each photo shows for 14 frames. On every cut a white flash layer fades from 55% → 0 opacity over 4 frames, and the photo punches from 1.18 → 1.0 (`ease.expoOut`) with a tiny rotation kick (±1.5°, alternating).
- **Grid finale:** after the cuts, every photo pops into a grid on a cream `#f4f1ec` background: 2 columns for 4 photos, 3 columns for 5–12, rows as needed, 12 px gaps, `border-radius: 14px`. The grid is centred vertically if it doesn't fill the height. Each tile scales 0.6 → 1 and fades in with `spring()`, staggered 3 frames in photo order.
- **End:** the grid holds for 50 frames with a slow push-in (1.0 → 1.04).
- **Duration:** `8 + n * 14 + 18 + n * 3 + 50` → 4 photos = 144 f (4.8 s), 12 photos = 280 f (9.3 s).
- **Poster frame:** the grid with every tile in.

## Files likely to change
- `src/remotion/shared/photo.tsx` (new)
- `src/remotion/templates/t02-polaroid-stack/PolaroidStack.tsx` (new)
- `src/remotion/templates/t03-window-zoom/WindowZoom.tsx` (new)
- `src/remotion/templates/t04-shutter/Shutter.tsx` (new)
- `src/remotion/templates/t05-quick-cuts/QuickCuts.tsx` (new)
- `src/remotion/catalog.ts` (4 entries + `posterFrame`)
- `src/remotion/registry.ts` (4 entries)
- `src/components/gallery/template-tile.tsx` (use `posterFrame`)

Nothing else. The sitemap, share images, editor and Download pick up new templates automatically.

## Implementation requirements
- Follow AGENTS.md §7 exactly: photos only through props, `<Img>` only, no CSS transitions or animations, no `setTimeout`, no `Math.random()`, duration only from the photo count via the registry.
- Each template exports `<Name>`, `<name>Defaults` (bg colours etc.) and `<name>Duration(photoCount)`.
- Each handles 0 photos (plain background) and fewer photos than its minimum without crashing, because the editor can briefly pass fewer.
- Portrait and landscape photos both crop well (`object-fit: cover`, focus `50% 35%`).
- No new dependencies. No changes to Remotion versions.

## Security / privacy
- No network calls, no uploads; photos stay `blob:` URLs. The privacy note stays true and unchanged.

## Acceptance criteria
- The gallery shows 5 live tiles. Each starts on its poster frame and plays while visible. The "Coming soon" placeholders are gone.
- The top bar has 6 pills (All, Fashion, Memories, Travel, Minimal, Lifestyle), and each filters correctly.
- Every template opens in the editor, previews with demo photos, and updates live when photos are added, reordered or removed.
- Every template downloads an H.264 MP4, 1080×1920, 30 fps, whose frame count equals its duration function for that photo count, and it looks the same as the preview.

## Checks to run
- `npm run typecheck`, `npm run lint`, `npm run build`
- For each new template: scrub the preview to the start, middle, each transition and the last frame with the minimum and the maximum (12) number of photos, plus portrait and landscape photos.
- For each new template: a real in-browser render in headless Chrome over CDP (add photos, click Download, wait for the file), then `ffprobe` for codec, size, fps, frame count and duration.

## Manual test steps
1. `npm run dev`, open http://localhost:3000.
2. Check the gallery: 5 tiles, each animating, each with a sensible first frame. Click each category pill.
3. Open each template from its tile. With no photos, the preview plays with sample photos.
4. Add 4 of your own photos (mix portrait and landscape). The preview updates instantly. Reorder one and remove one.
5. Add up to 12 photos and scrub through to the end.
6. Click **Download video**, wait for the MP4, and open it. Check it matches the preview.
7. Repeat on a phone-sized window (375 px wide).
