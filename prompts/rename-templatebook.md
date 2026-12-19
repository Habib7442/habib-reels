# Rename: Reels → Templatebook, domain templatebook.site

## Goal
Rebrand the site from "Reels" at `reels.habibtanwir.com` to **"Templatebook"** at **`https://templatebook.site`**. The name and domain should each live in one place, so any future rename is a one-line change.

## Skills and docs read
- `AGENTS.md` (§3 UI rules, §8 privacy text, §10 pages)
- `node_modules/next/dist/docs/`: Metadata API (`metadataBase`), `opengraph-image`, `sitemap`, `robots`. I'll re-check before coding.

## Existing code inspected (every brand mention, from a full-repo search)
- `src/lib/seo.ts`: `SITE_URL`, `SITE_NAME = "Reels"`, `DEFAULT_TITLE`, a comment
- `src/components/site/logo.tsx`: hard-coded "Reels" wordmark and `aria-label="Reels home"`
- `src/lib/og-card.tsx`: hard-coded "Reels" wordmark and "reels.habibtanwir.com" on the share images
- `src/app/opengraph-image.tsx`, `src/app/templates/[id]/opengraph-image.tsx`: `alt` texts start with "Reels"
- `src/components/editor/download-dialog.tsx`: download file name `reels-<template>.mp4`
- `public/logo.svg`, `src/app/icon.svg`: only comments and internal SVG ids say "reels"
- `AGENTS.md`, `README.md`: product name and domain
- **Not brand mentions, kept:** "Instagram Reels" in descriptions and keywords (that's Instagram's product, and it's a search term people use), the headline "Turn your images into a sexy reel.", the package and folder name `habib-reels`, and `prd.md` (a separate product's doc).

## Decisions and assumptions (please check)
1. **Name:** "Templatebook" (one word, capital T).
2. **Domain:** `https://templatebook.site`. The `www.` version should redirect to it (set in Vercel).
3. **Logo mark stays** (the green/black card with the play button); only the wordmark text changes. It still fits video templates.
4. **One source of truth:** `seo.ts` exports `SITE_NAME`, `SITE_URL` and a new `SITE_DOMAIN` (`"templatebook.site"`, derived from `SITE_URL`). The logo, share images, alt texts and download file name all read from there. No hard-coded brand anywhere else.
5. **Titles:** the default title becomes "Templatebook — Turn your photos into a video, free". Page titles get the suffix "· Templatebook".
6. **Download file name:** `templatebook-<template>.mp4`, e.g. `templatebook-summer-grid.mp4`.
7. **Old domain:** `reels.habibtanwir.com` gets a permanent (301/308) redirect to `templatebook.site` **in the Vercel dashboard** (no code needed), so old links and Google rankings carry over.
8. **Order matters:** deploy this change only after `templatebook.site` is connected in Vercel. Otherwise canonical URLs and the sitemap would point at a domain that doesn't answer yet.
9. **Docs:** update the product name and domain in `AGENTS.md` and `README.md`. The package name stays `habib-reels` (internal, matches the repo).

## Visual interpretation
- Wordmark: same font, size (22 px), weight and tracking as now; only the text changes. "Templatebook" is wider (~150 px vs ~60 px). I'll check the top bar, editor header and footer at 375 px so the logo and the "Make a video" button still fit on one line. If it's too tight at 375 px, the wordmark drops to 20 px on phones only.
- Share images: same layout; the wordmark and domain text change.

## Files likely to change
- `src/lib/seo.ts`, `src/components/site/logo.tsx`, `src/lib/og-card.tsx`
- `src/app/opengraph-image.tsx`, `src/app/templates/[id]/opengraph-image.tsx`
- `src/components/editor/download-dialog.tsx`
- `public/logo.svg`, `src/app/icon.svg` (comments only)
- `AGENTS.md`, `README.md`

## Security / privacy
- The privacy note text doesn't mention the brand; it stays unchanged and true.

## Acceptance criteria
- No "Reels" brand text left in `src/` or `public/` (except "Instagram Reels").
- The tab title, logo, footer, editor header and share images say "Templatebook". The share images show "templatebook.site".
- Canonical URLs, `sitemap.xml`, `robots.txt` and JSON-LD use `https://templatebook.site`.
- The downloaded file is named `templatebook-<template>.mp4`.
- At 375 px, the top bar and editor header fit on one line with no overflow.

## Checks to run
- `npm run typecheck`, `npm run lint`, `npm run build`
- Repo search for leftover "Reels" / "reels.habibtanwir"
- Headless Chrome: screenshots of the home page (1440 px and 375 px) and an editor page, page `<title>`, `/sitemap.xml`, `/robots.txt`, the two share images, and the download file name from one real render.

## Manual test steps
1. `npm run build && npm start`, open http://localhost:3000. The logo says Templatebook and the tab title starts with "Templatebook".
2. Open http://localhost:3000/opengraph-image and one template's `/opengraph-image`: the new name and domain.
3. Open http://localhost:3000/sitemap.xml: every URL starts with `https://templatebook.site`.
4. Make a video and download it: the file is `templatebook-….mp4`.
5. **Going live (you, in Vercel):**
   1. Project → Settings → Domains → add `templatebook.site` and `www.templatebook.site`. At your registrar, add the DNS records Vercel shows, and wait for "Valid".
   2. Set `www.templatebook.site` to redirect to `templatebook.site`.
   3. Edit `reels.habibtanwir.com` → redirect to `templatebook.site` (permanent).
   4. Deploy this change.
   5. In Google Search Console: add `templatebook.site`, submit `https://templatebook.site/sitemap.xml`, and use "Change of address" from the old property.
