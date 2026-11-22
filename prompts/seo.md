# SEO setup (`src/lib/seo.ts` + sitemap, robots, share image, structured data)

## Goal
Make https://reels.habibtanwir.com/ easy for Google to understand and nice to share, from one central config file: `src/lib/seo.ts`.

## Skills and docs read
- `AGENTS.md` (§1 product, §10 pages)
- `node_modules/next/dist/docs/`: Metadata API (`metadata`, `generateMetadata`, `metadataBase`), file conventions `sitemap.ts`, `robots.ts`, `opengraph-image`. I'll re-check each page before writing code.

## Existing code inspected
- `src/app/layout.tsx`: has a basic `title` and `description` only
- `src/app/templates/[id]/page.tsx`: `generateMetadata` sets only the title
- `src/app/icon.svg`, `apple-icon.png`, `favicon.ico` (done)
- `src/remotion/catalog.ts`: template names, descriptions, categories, preview photos

## Decisions and assumptions (please check)
1. **`src/lib/seo.ts`, the single source of truth:**
   - `SITE_URL = "https://reels.habibtanwir.com"`, `SITE_NAME = "Reels"`, author "Habib Tanwir" (https://www.habibtanwir.com/)
   - default title and description, keywords, locale `en`
   - helper `pageMetadata({ title, description, path, image? })`, used by every page. It returns title, description, canonical URL, Open Graph and Twitter card data.
2. **Titles and descriptions** (edit freely):
   - Home title: **"Reels — Turn your photos into a video, free"**
   - Home description: "Pick a template, drop in your photos and get an HD vertical video for Instagram Reels, YouTube Shorts and TikTok. Free, no sign-up, and your photos never leave your device."
   - Template page title: **"{Template name} — photo reel template · Reels"**, with the template's own description plus "Free, made in your browser."
   - Title template: `%s · Reels` for future pages.
3. **Keywords** (Google mostly ignores these, but other engines use them): photo to video, reel maker, Instagram Reels template, photo slideshow maker, YouTube Shorts maker, TikTok video from photos, free video template, vertical video maker.
4. **`src/app/sitemap.ts`:** lists `/` and every template page from `catalog.ts`, so new templates are added automatically.
5. **`src/app/robots.ts`:** allow everything, and point to `https://reels.habibtanwir.com/sitemap.xml`.
6. **Share image (Open Graph, 1200×630)** for WhatsApp, X, LinkedIn, Facebook and iMessage previews:
   - Home: generated with Next's `opengraph-image` convention as a **static** image built once at build time.
   - Layout: cream background, the logo and "Reels", the headline "Turn your images into a **sexy reel.**" (lemon highlight), and the 4 Summer Grid model photos in a small tilted phone-shaped 2×2 grid on the right.
   - Template pages: their own share image, with the template name plus its 4 preview photos.
7. **Structured data (JSON-LD)** on the home page:
   - `WebApplication`: name, URL, description, `applicationCategory: "MultimediaApplication"`, `operatingSystem: "Any (web browser)"`, `offers: { price: 0, priceCurrency: "USD" }`, author Habib Tanwir
   - **No fake ratings or reviews** in the structured data (Google penalises that); add them only once real reviews exist.
8. **Canonical URLs** on every page. For the home page, `?category=` filter views point back to `/`, so Google doesn't index duplicates.
9. **Not included** (separate, later):
   - making the home page fully static
   - a privacy policy page
   - a blog or articles for SEO content
   - Google Search Console verification (you do that in the Search Console UI after deploying; if it asks for a meta tag, I'll add it to `seo.ts`)

## Files likely to change
- new: `src/lib/seo.ts`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/opengraph-image.tsx`, `src/app/templates/[id]/opengraph-image.tsx`, `src/components/site/json-ld.tsx`
- modified: `src/app/layout.tsx` (`metadataBase` + defaults from `seo.ts`), `src/app/page.tsx` (page metadata + JSON-LD), `src/app/templates/[id]/page.tsx` (`generateMetadata` via `pageMetadata`)

## Implementation requirements
- All URLs are built from `SITE_URL` (via `metadataBase`), never hard-coded per page.
- Share images are generated at build time (static), not on every request.
- JSON-LD rendered as `<script type="application/ld+json">` with escaped JSON.

## Security requirements
None. Public metadata only, with no keys. Search Console verification tokens (later) are public by design.

## Acceptance criteria
- `/sitemap.xml` lists the home page and `/templates/t01-summer-grid` with full `https://reels.habibtanwir.com` URLs.
- `/robots.txt` allows crawling and links the sitemap.
- Home and template pages have the correct title, description, canonical, `og:*` and `twitter:*` tags.
- `/opengraph-image` (home) and the template share image render at 1200×630.
- The JSON-LD validates (structure matches schema.org `WebApplication`).
- typecheck, lint and build pass, and the routes show as static in the build output.

## Checks to run
`npm run typecheck`, `npm run lint`, `npm run build`, then curl the sitemap, robots and page `<head>`, and view the share images.

## Manual test steps
1. `npm run dev`, then open http://localhost:3000/sitemap.xml and http://localhost:3000/robots.txt.
2. Open http://localhost:3000/opengraph-image to see the share card.
3. After deploying: paste the URL into https://www.opengraph.xyz or WhatsApp to see the preview, and test the page with Google's Rich Results Test.
4. In Google Search Console: add `reels.habibtanwir.com` and submit `https://reels.habibtanwir.com/sitemap.xml`.
