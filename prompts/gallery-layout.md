# Gallery-style landing page (layout from vibrant.design)

## Goal
Restructure the landing page into a gallery layout like vibrant.design: a sticky intro column on the left and a dense grid of live template previews on the right. Keep all of our colours, fonts, headline and copy.

## Skills and docs read
- `AGENTS.md` (§1, §3 UI rules)
- the user's reference screenshot of vibrant.design (full page)
- the current `src/app/page.tsx` and components

## Visual interpretation of the reference (layout only)
- **Top bar** (full width, white, sticky):
  - logo on the left
  - a row of small rounded **filter pills** (the active one filled, the others plain text)
  - utility links and a primary button on the right
- **Left column (~260 px, sticky while scrolling):**
  - a 2-line heading
  - a 2-line grey subtext
  - two stacked buttons: an outline "Surprise me" and a filled "Explore"
- **Right area:** 3 columns of tiles.
  - small gutters (~8 px)
  - rounded tiles (~10 px)
  - each tile is the work itself (no card padding), with a tiny avatar or label in the bottom-left
- Very calm: no decoration, the work is the hero.

## What we keep (no change)
- Colours: cream page `#F4F2EC`, green primary, lemon, ink, white cards. Coral, sky and pink are used only for the "coming soon" tiles (below).
- Font: Plus Jakarta Sans.
- Headline: "Turn your images into a **sexy reel.**" with the lemon highlight.
- Subtext: "Pick a template, drop in your photos and watch your video play instantly. Download it in HD and post it anywhere."
- The editor page, the "How it works" steps, the green "Ready to make your reel?" block and the footer.

## Decisions and assumptions (please check)
1. **Top bar** (replaces the floating navbar):
   - `Reels` logo
   - category pills: **All** (active, green fill) and one pill per category that actually has templates. Today that's just "Fashion".
   - right side: "How it works" link and the lemon **Make a video** pill
   - On phones the pills scroll sideways in one row.
2. **Left sticky column** (desktop ≥ 1024 px), top to bottom:
   - the trust row ("Free to use · No sign-up to try")
   - the headline (smaller than now, about 40 px, since it sits in a column)
   - the subtext
   - **Surprise me** (white outline pill, opens a random template)
   - **Make a video** (green pill)

   On tablet and phone, this column sits on top as a normal intro block, not sticky.
3. **Grid:** 3 columns on desktop, 2 on tablet, 2 on phone. Every tile is a 9:16 live preview, playing while on screen.
   - On hover: a dark gradient fades in at the bottom, showing the template name, "4+ photos" and a "Use template →" label. The whole tile links to the editor.
   - On phones, the name and photo count always show under the tile, since there's no hover.
4. **Only one template exists today**, so the grid would be one lonely tile. I'll fill it honestly:
   - The real template is tile 1.
   - Then **5 "Coming soon" tiles**: flat coral, sky, lemon, pink and ink blocks (9:16), each with a big flat shape (same shape language as before) and "New template coming soon".

   They are generated from `catalog.length`, so **each real template you add replaces one placeholder automatically**. Once there are 6 or more templates, no placeholders show.
5. **Tiles are all 9:16,** because every video is vertical. Vibrant uses varied heights since its items vary; ours don't, so the grid is even. That looks cleaner for video anyway.
6. **Corner shapes:** the big hero corner shapes are removed (Vibrant has no decoration). The shapes live on in the coming-soon tiles and the green CTA block.
7. **Removed:** the "Instagram Reels · YouTube Shorts · TikTok" strip and the featured template row. The grid replaces both.
8. **Kept below the grid:** "How it works" (3 steps), the green CTA block and the footer.
9. **Category data:** `catalog.ts` gets a `category` field (t01 = "Fashion"). The filter uses a `?category=` URL param, so filtered views are shareable and need no Zustand state.
   - Filtering happens on the server from the catalog.
   - The param is read inside `<Suspense>`, as Next 16 Cache Components requires.

## Files likely to change
- `src/remotion/catalog.ts`: add `category`
- `src/app/page.tsx`: new layout
- `src/components/site/topbar.tsx` (new, replaces the use of `navbar.tsx` on the landing page; `navbar.tsx` is deleted if unused)
- `src/components/gallery/intro-column.tsx`, `gallery-grid.tsx`, `template-tile.tsx`, `coming-soon-tile.tsx`, `surprise-button.tsx` (new)
- removed if unused: `featured-template.tsx`, `template-card.tsx`, `decor-shapes.tsx`

## Implementation requirements
- Server components everywhere except `TemplatePlayer` (already client) and `SurpriseButton` (client: picks a random id, then `router.push`).
- Only tiles on screen play (the existing `playWhenVisible`), so a big grid stays light.
- The hover overlay uses CSS only (`group-hover`), with no JavaScript.
- Focus states: tiles are links with a visible focus ring, and the overlay also shows on `focus-visible`.
- No new packages.

## Security requirements
None. UI only; the category param is checked against the known categories (an unknown value shows "All").

## Acceptance criteria
- Desktop: a sticky left intro column plus a 3-column grid of 9:16 tiles; the top bar has category pills.
- The real template plays in tile 1, and hovering it shows the name, photo count and "Use template →".
- 5 coming-soon tiles in brand colours fill the grid.
- `?category=Fashion` shows only Fashion templates (plus placeholders), and the "Fashion" pill is active.
- Headline, subtext and colours are unchanged.
- At 375 px: intro on top, a 2-column grid, the pills scroll sideways, and there's no horizontal page scroll.

## Checks to run
`npm run typecheck`, `npm run lint`, `npm run build`

## Manual test steps
1. Refresh http://localhost:3000 (Ctrl + Shift + R).
2. Desktop: scroll and check that the left intro column stays in place while the grid scrolls.
3. Hover the first tile and check the overlay.
4. Click **Surprise me** and check that it opens a template.
5. Click the **Fashion** pill and check that the URL shows `?category=Fashion`, the pill is active, and the grid filters.
6. Phone width (F12, then the device toolbar): intro on top, 2 columns, sideways-scrolling pills.
