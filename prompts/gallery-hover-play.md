# Gallery previews: play on hover (desktop), centre of screen (mobile)

## Goal
Stop every gallery tile from playing at once. Save visitors' CPU and battery as the catalog grows, and keep the gallery calm.

## Skills and docs read
- `AGENTS.md` (§3 UI rules, §12 traps: the Player mounts only in the browser)
- `@remotion/player` 4.0.537 `PlayerRef`: `play()`, `pause()`, `seekTo(frame)`

## Existing code inspected
- `src/components/templates/template-player.tsx`: `playWhenVisible` plays while ≥ 35% of the tile is on screen (an IntersectionObserver)
- `src/components/gallery/template-tile.tsx` (server component): `<Link class="group">` wraps the Player, a transparent click layer and the hover caption; passes `playWhenVisible` and `initialFrame={template.posterFrame}`
- The editor's Player (`controls`) is not affected.

## Decisions
1. **Desktop** (a device with `(hover: hover) and (pointer: fine)`): tiles show their poster frame, still. A tile plays on mouse enter or keyboard focus, and pauses and jumps back to its poster frame on leave or blur.
2. **Mobile / touch** (no hover): a tile plays only while it crosses the **middle band** of the screen (the middle 30% of the viewport height). Others stay on their poster frame. In the 2-column phone grid, that's the one row in the middle: at most 2 tiles at once.
3. **`prefers-reduced-motion: reduce`:** no scroll autoplay on touch devices. Hover playback still works on desktop, since it's started by the user.
4. The media queries are read in the browser only, and react to changes (e.g. plugging in a mouse).
5. Replace the `playWhenVisible` prop with `preview="gallery"`. Only gallery tiles use it.
6. The hover target is the whole tile link, marked with `data-preview-root`, because the transparent click layer sits on top of the Player and would otherwise catch the mouse.

## Files likely to change
- `src/components/templates/template-player.tsx`
- `src/components/gallery/template-tile.tsx` (prop change + `data-preview-root` on the `<Link>`)

## Implementation requirements
- No new dependencies; plain `matchMedia` and `IntersectionObserver` inside a `useEffect`.
- Listeners: `pointerenter`/`pointerleave` and `focusin`/`focusout` on the `[data-preview-root]` ancestor (fallback: the Player box).
- On stop: `pause()` then `seekTo(posterFrame)`.
- Clean up every listener and observer on unmount or when the media query changes.
- Server-rendered markup is unchanged (the Player still mounts only in the browser).

## Visual / states
- No visual change to the tiles, caption, layout or hover overlay. Only playback behaviour changes.
- Still state = the poster frame, the same frame tiles show today before playing.

## Security / privacy
- None; no network calls.

## Acceptance criteria
- Desktop: on load, no tile is playing. Hovering one plays it; leaving pauses it on its poster frame. Tab focus does the same.
- Mobile (375 px, touch emulation): scrolling plays only the row in the middle of the screen; tiles above and below are still.
- With reduced motion on a touch device, nothing autoplays.
- The editor preview behaves exactly as before (autoplay, controls).

## Checks to run
- `npm run typecheck`, `npm run lint`, `npm run build`
- Headless Chrome over CDP, production build: desktop (count playing tiles before and during hover), mobile emulation with touch (scroll and count playing tiles), reduced-motion emulation.

## Manual test steps
1. `npm run build && npm start`, open http://localhost:3000 on a computer. All tiles are still. Hover each: it plays; move away: it stops on its first frame.
2. Press Tab to move through the tiles: the focused one plays.
3. Open the site on your phone (or DevTools device mode, refresh after switching): scroll slowly; only the row in the middle of the screen plays.
4. Open a template: the editor preview still autoplays with controls.
