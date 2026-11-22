# Custom scrollbar

## Goal
Replace the browser's default grey scrollbar with one that matches the site's look.

## Skills and docs read
- `AGENTS.md` (§3 UI rules, §12)
- `src/app/globals.css` (colour tokens: `--background` #f4f2ec, `--ink` #141414, `--primary` green, `--lemon`)

## Decisions and assumptions (please check)
- **Look:**
  - thin (10 px) rounded pill thumb in **ink/black at 35 % opacity**, turning **green** (`--primary`) on hover and while dragging
  - the track is the page's cream colour, so the scrollbar blends into the page
  - the thumb has a 2 px cream border, so it looks like a floating pill, not a block
- **Where:** the whole page, plus any scrollable box inside it, through the same CSS.
- **Browsers:**
  - Chrome, Edge and Safari use `::-webkit-scrollbar` (full styling, including the pill and the hover colour).
  - Firefox uses the standard `scrollbar-width: thin` + `scrollbar-color` (thin, same colours, no pill shape; Firefox doesn't allow that).
- **Phones:** unchanged. iOS and Android use their own overlay scrollbars, which can't be styled, and that's fine.
- No JavaScript, no scroll library, no new packages.

## Files likely to change
- `src/app/globals.css` only

## Implementation requirements
- Use the existing tokens (`var(--ink)`, `var(--primary)`, `var(--background)`), not new hex values.
- Use `color-mix()` for the 35 % ink thumb.
- Apply the standard `scrollbar-*` properties only in Firefox, using `@supports not selector(::-webkit-scrollbar)`. Recent Chrome also understands `scrollbar-color`, and it would override the custom pill there.

## Security requirements
None (CSS only).

## Acceptance criteria
- In Chrome/Edge on desktop, the page scrollbar is a thin dark pill on cream that turns green on hover.
- In Firefox, it's a thin scrollbar with the same colours.
- No layout shift and no horizontal scrollbar appears.

## Checks to run
`npm run lint`, `npm run build`

## Manual test steps
1. Refresh http://localhost:3000 in Chrome or Edge.
2. Look at the right edge: a thin dark pill on cream.
3. Hover or drag it: it turns green.
4. Optional: open the page in Firefox and check that the scrollbar is thin and uses the same colours.
