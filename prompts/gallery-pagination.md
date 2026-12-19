# Gallery pagination

## Goal
Split the template gallery into pages so the landing page stays fast and tidy as the catalog grows.

## Skills and docs read
- `AGENTS.md` (§3 UI rules, §10 pages: `?category=` is read inside `<Suspense>`)
- `node_modules/next/dist/docs/` on `searchParams` (a Promise in Next 16) and `<Link>`. I'll re-check before coding.

## Existing code inspected
- `src/app/page.tsx`: `FilteredGallery` awaits `searchParams` inside `<Suspense>`; the fallback renders the "All" view
- `src/components/gallery/gallery-grid.tsx`: filters by category, adds "Coming soon" tiles up to 3
- `src/components/site/topbar.tsx`: category pills link to `/` and `/?category=X`
- `src/remotion/catalog.ts`: `parseCategory`
- `src/components/site/pill.tsx`: the site's pill buttons

## Decisions and assumptions (please check)
1. **12 templates per page** (a 4-row grid on desktop, 6 rows on phones). With today's 5 templates there is only one page, so **no pagination shows yet**. It appears automatically from the 13th template.
2. **The page is in the URL:** `/?page=2`, combined with the filter as `/?category=Travel&page=2`. Shareable, works with Back/Forward, and no JavaScript is needed (plain links, server-rendered).
3. **Choosing a category goes back to page 1.** The category pills already link without `page`.
4. **Bad values** (`?page=0`, `?page=abc`, a page past the end) show page 1. No error page.
5. **Controls, below the grid, centred:** `‹ Previous`, numbered pages, `Next ›`. The current page is filled green (like the active category pill), others are plain. Previous/Next are hidden on the first/last page. With more than 7 pages, it shows `1 … 4 5 6 … 12`.
6. **Scroll:** page links go to `#templates`, so the new page opens at the top of the grid, not the top of the site.
7. **SEO:** paginated URLs keep the canonical `/` (as the category filter already does), and the sitemap is unchanged.
8. "Coming soon" tiles stay as now (only when a filter has fewer than 3 templates).

## Visual interpretation
No reference was given. I'll use the site's existing look so it doesn't stand out: the same 32 px-tall rounded pills as the category filter in the top bar (`text-sm font-medium`), green for the current page, hover `bg-muted`. Gap 4 px, 32 px top margin. Please send a reference if you want something different.

## States
- One page: nothing rendered.
- First page: no Previous. Last page: no Next.
- An empty filter can't happen (category pills only list categories that have templates).

## Files likely to change
- `src/components/gallery/pagination.tsx` (new, server component)
- `src/components/gallery/gallery-grid.tsx` (slice the page, render pagination)
- `src/app/page.tsx` (read `page` next to `category`)
- `src/remotion/catalog.ts` (`parsePage`, `PAGE_SIZE`)

## Implementation requirements
- Server components only; no client state.
- `parsePage(value, totalPages)` returns 1…totalPages, typed, no `any`.
- `aria-label="Template pages"` on a `<nav>`, `aria-current="page"` on the current page.
- Links built with `URLSearchParams`, so the category is encoded and kept.

## Security / privacy
- None; no network calls, no new data.

## Acceptance criteria
- With ≤ 12 templates (today): the page looks exactly as now.
- With more than 12 (tested by temporarily setting the page size to 2): page 1 shows the first N, page links move between pages, the filter is kept, choosing a category resets to page 1, bad `page` values show page 1, and the controls are accessible by keyboard.
- Works at 375 px wide (controls wrap, no horizontal scroll).

## Checks to run
- `npm run typecheck`, `npm run lint`, `npm run build`
- Headless Chrome with the page size temporarily set to 2: check tiles per page, links, filter + page, bad values, 375 px. Then set it back to 12 and rebuild.

## Manual test steps
1. Today nothing changes visually: open http://localhost:3000 and confirm the gallery is as before.
2. To see it working: temporarily change `PAGE_SIZE` in `src/remotion/catalog.ts` to 2, run `npm run dev`, then:
   - page 1 shows 2 templates, and Previous is hidden
   - click 2 and Next, then check the URL changes and the view stays on the grid
   - pick a category, then check it returns to page 1
   - open `/?page=99` and check it shows page 1
3. Set `PAGE_SIZE` back to 12.
