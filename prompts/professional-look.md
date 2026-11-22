# Professional look: less colour, no cartoon shapes

## Goal
Make the landing page feel calm and professional. Keep the layout, headline and brand colours, but use colour sparingly.

## Skills and docs read
- `AGENTS.md` §3
- the user's screenshot of the current gallery page
- the current components in `src/components/gallery/`, `site/` and `public/demo/`

## What makes it look "cartoon" now
1. Five fully saturated coming-soon tiles (coral, sky, lemon, pink, ink) with big flat shapes. They dominate the page more than the real template.
2. The demo photos are flat silhouettes ("paper doll" people). They're in the template preview and the avatar trust row.
3. The green CTA block has a coral circle and a pink star.
4. Too many accent colours at once: green, lemon, coral, sky, pink.

## Colour rule from now on (decision; please check)
- **Neutrals carry the page:** cream background, white cards, ink text, grey secondary text, thin borders.
- **Green = the one action colour:** primary buttons and the active pill.
- **Lemon = one accent only:** the highlight behind "sexy reel." Nowhere else.
- **Coral, sky and pink:** no longer used in the UI. The tokens stay in `globals.css`, unused, in case you want them back.
- **No decorative shapes** anywhere. `shapes.tsx` is deleted.

## Changes
1. **Coming-soon tiles become quiet placeholders.**
   - white tile, 1 px border, the same 9:16 size and radius
   - centred: a small grey film icon (lucide `Clapperboard`), "Coming soon" in 14 px grey medium text, and a muted "New templates are added regularly" line underneath
   - no colour, no shapes
   - **Fewer of them: the grid fills one row only** (minimum 3 tiles: the real template + 2 placeholders), so the page doesn't look like an empty shop. Each real template replaces one; at 3 or more templates, none show.
2. **Better demo photos (until the Unsplash pool arrives).** I'll replace the 4 silhouette images with soft, photographic-looking abstract images:
   - warm neutral tones (sand, stone, clay, olive)
   - smooth light gradients, gentle shadow and fine film grain
   - they read as "a photo goes here", not as cartoon people

   Same file names, so nothing else changes. They get replaced by real photos later.
3. **Trust row:** remove the avatar heads. Replace them with three small inline items, each with a green check icon: "Free to use", "No sign-up to try", "HD 1080×1920". Grey 13 px text.
4. **Top bar button "Make a video":** lemon → **ink (black)** pill. Lemon stays only on the headline highlight.
5. **CTA block:** green with shapes → **ink (near-black) card**, no shapes.
   - white heading "Ready to make your reel?"
   - grey-white subtext "Free. No sign-up to try."
   - a **green** "Make a video" pill
6. **Logo mark:** the two-circle mark becomes ink + green (was ink + lemon), matching the action colour.
7. **Unchanged:**
   - the headline and its lemon highlight
   - the subtext
   - the layout (top bar, sticky intro, grid)
   - "How it works" (its lemon number badges become light grey with ink numbers)
   - the editor page and the font

## Files likely to change
- `src/components/gallery/coming-soon-tile.tsx`, `gallery-grid.tsx` (MIN_TILES 6 → 3), `intro-column.tsx` (trust row)
- `src/components/site/topbar.tsx`, `cta-band.tsx`, `logo.tsx`
- `src/components/site/shapes.tsx`: deleted
- `src/app/page.tsx`: How-it-works badge colours
- `public/demo/demo-1.jpg` … `demo-4.jpg`: regenerated

## Implementation requirements
- Use existing tokens (`bg-white`, `border-border`, `text-muted-foreground`, `bg-ink`, `bg-primary`), with no new colours.
- Generated demo images: 1080×1440 JPEG, about 80 KB each.

## Security requirements
None (UI only).

## Acceptance criteria
- Above the fold, the only saturated colours are the green buttons and the lemon highlight.
- No decorative shapes anywhere on the page.
- The grid shows 1 real template + 2 quiet white placeholders in one row.
- No silhouette or cartoon images anywhere.
- At 375 px: clean, no horizontal scroll.

## Checks to run
`npm run typecheck`, `npm run lint`, `npm run build`

## Manual test steps
1. Refresh http://localhost:3000 (Ctrl + Shift + R).
2. Compare it with the previous screenshot: calm neutral page, green actions, lemon only behind "sexy reel."
3. Scroll to the bottom: a black CTA card with a green button.
4. Phone width check (F12, then the device toolbar).
