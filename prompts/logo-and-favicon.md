# Logo + favicon from the user's mark

## Goal
Use the user's new logo (`C:\Users\Hbib\Downloads\reels-logo.webp`) as the site logo and the favicon, crisp at every size.

## What I inspected
- The source image: 1254×1254 WebP, RGB, no transparency, on an off-white background. It's an AI-generated raster.
- The mark: a tilted **green** (≈ #1DA75A) back card, a **near-black** (≈ #141414) front card with rounded corners separated by a thin background-coloured gap, a cream **play triangle**, a small cream **sun circle**, and **green mountains** at the bottom. These are our exact brand colours.
- The current logo: `src/components/site/logo.tsx` (two circles + "Reels" wordmark), used in the top bar, the editor header and the footer.
- Next.js 16 app icon conventions: `src/app/icon.svg`, `src/app/apple-icon.png` and `src/app/favicon.ico` are picked up automatically (checked in `node_modules/next/dist/docs/`).

## Decisions and assumptions (please check)
1. **Rebuild the mark as a hand-made SVG** (simple rounded rects, a triangle, a circle and a mountain path), matching the image as closely as possible. I won't embed the WebP.
   - It's razor sharp at any size, a few hundred bytes, and has a transparent background.
   - I'll put my SVG next to your original for you to compare before using it everywhere.
2. **Two versions:**
   - **Full mark** (`public/logo.svg`): exactly your design, for the top bar, the editor header and the footer.
   - **Favicon** (`src/app/icon.svg`): the same mark **without the sun circle and the mountains**, with a slightly thicker play triangle. At 16–32 px those details turn into mush; cards + play stays readable.
3. **Wordmark stays as live text:** "Reels" in Plus Jakarta Sans Bold next to the symbol, as now. Only the two circles are replaced by your symbol.
4. **Also generated:**
   - `src/app/apple-icon.png` (180×180, cream background, for iPhone home screens)
   - `src/app/favicon.ico` (16/32/48 px, for old browsers and Google results)
5. **Your original file** is copied into the project as `public/brand/reels-logo-source.webp` for reference (not used on the site).
6. The default Next.js `favicon.ico` is replaced.

## Files likely to change
- new: `public/logo.svg`, `src/app/icon.svg`, `src/app/apple-icon.png`, `public/brand/reels-logo-source.webp`
- replaced: `src/app/favicon.ico`
- modified: `src/components/site/logo.tsx` (use the SVG mark instead of the two circles)

## Implementation requirements
- The SVGs use our exact tokens' hex values (#141414, #1DA75A, #F4F2EC) and have no background, except the apple icon (cream, because iOS doesn't allow transparency).
- `logo.tsx` renders the SVG inline (so it inherits sharpness and needs no extra request), with `aria-hidden` on the mark; the link keeps `aria-label="Reels home"`.
- No new packages. The PNG and ICO are generated with the existing Python/Pillow tooling in `D:\habib-motiongraphics\tools\.venv`.

## Security requirements
None. The downloaded file is only read as an image and copied; it's never executed.

## Acceptance criteria
- A side-by-side render of the original and my SVG looks the same.
- The browser tab shows the new favicon (cards + play) at 16/32 px, clearly readable.
- The top bar, editor header and footer show the new mark next to "Reels".
- typecheck, lint and build pass.

## Checks to run
`npm run typecheck`, `npm run lint`, `npm run build`

## Manual test steps
1. Restart `npm run dev`. Browsers cache favicons hard, so open the site in a new incognito window, or press Ctrl + Shift + R.
2. Check the browser tab icon.
3. Check the logo in the top bar, on the editor page and in the footer.
4. Optional: on a phone, "Add to Home Screen" and check the icon.
