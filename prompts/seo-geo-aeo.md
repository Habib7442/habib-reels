# SEO + GEO + AEO: make Templatebook easy to find, understand and quote

Replaces `prompts/search-console-setup.md` (merged in here). Based on the audit in `docs/GEO-AUDIT-REPORT.md` (score 31/100).

## Goal
Make www.templatebook.site rank in Google and Bing, show up in AI answers (ChatGPT, Perplexity, Gemini, Google AI Overviews), and answer common questions directly, while staying a small, fast, privacy-first site.

## Skills and docs read
- Skill `geo-audit` (run on the live site → `docs/GEO-AUDIT-REPORT.md`)
- `AGENTS.md` (§1 scope, §3 UI, §8 privacy and the telemetry disclosure, §10 pages, §11 security, §12)
- `node_modules/next/dist/docs/`: metadata files (`sitemap`, `robots`, `manifest`), `generateMetadata` (`verification`), route handlers (static text responses), `next.config` `headers()`

## Existing code inspected
- `src/app/page.tsx`: the intro column (H1), the topbar and the grid all sit inside `<Suspense>`, so the H1 appears twice in the HTML
- `src/app/templates/[id]/page.tsx`: header + client editor only (~75 words)
- `src/lib/seo.ts`: metadata helpers, `webApplicationJsonLd`
- `src/app/sitemap.ts`, `src/app/robots.ts`, `src/components/site/footer.tsx`, `next.config.ts`
- `src/remotion/catalog.ts`, the template duration functions

## Decisions and assumptions (please check)
1. **Facts used in copy (all verified in code or tests):** free; no sign-up; no watermark; videos are MP4 (H.264), 1080×1920 (9:16), 30 fps, silent; 3–12 photos depending on the template; JPG/PNG/WebP up to 15 MB (HEIC not supported); made in the browser, nothing uploaded or stored.
2. **Home page FAQ** (8 questions, server-rendered, `FAQPage` schema). Draft answers are below; edit any wording you like.
3. **A one-sentence definition** under the H1, so AI systems have a quotable summary: "Templatebook is a free online reel maker: pick a motion template, add your photos and download a 1080×1920 MP4 for Instagram Reels, YouTube Shorts or TikTok, with no sign-up, no watermark and nothing uploaded." The current subtext ("Pick a template, drop in…") is replaced by this.
4. **Template pages get an "About this template" section** below the editor (server-rendered, so it doesn't slow the editor):
   - a 2–3 sentence description, using a new `bestFor` field in the catalog (e.g. Polaroid Stack: "trip memories, birthdays, friends")
   - a spec list: photos (min–max), video length (worked out from the template's own duration function, e.g. "5–15 seconds"), format, resolution, fps, price "Free", watermark "None"
   - "How to make it" in 3 steps (`HowTo` schema)
   - 3 template FAQs (photos needed, video length, can I reorder) with `FAQPage` schema
   - "More templates": links to the other templates (internal linking)
   - `BreadcrumbList` + `CreativeWork` schema
5. **New pages:** `/about` (who makes it, why, how it works, privacy approach, link to habibtanwir.com) and `/privacy` (what happens to photos: nothing leaves the device; the Remotion telemetry disclosure required by `AGENTS.md` §8; Vercel hosting logs; no cookies, no analytics; contact via habibtanwir.com). Both are linked in the footer and listed in the sitemap.
6. **`/llms.txt` and `/llms-full.txt`:** plain-text summaries for AI crawlers, generated at build time from the catalog. These are **static text files built by route handlers**, not APIs (no input, no server work at request time). `AGENTS.md` §10 ("v1 has no API routes") gets a line allowing them.
7. **Sitewide schema:** `Organization` (name, url, logo, founder) + `WebSite` in the root layout; the home page keeps `WebApplication`, plus `FAQPage` and `HowTo`.
8. **Fix the duplicate H1:** only the parts that depend on `?category=` / `?page=` (topbar pills and grid) stay inside `<Suspense>`. The intro column, "How it works" and the FAQ render once.
9. **Security headers** in `next.config.ts`: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`. **No CSP yet:** a strict CSP needs careful testing with Remotion's `blob:` URLs and workers, so it's a separate change.
10. **From the earlier search-console plan:** sitemap `lastmod` (a new `updated` date per template) + share images; web app manifest; optional verification meta tags from `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` / `NEXT_PUBLIC_BING_SITE_VERIFICATION` (empty = nothing printed); `.env.example`.
11. **Owner guide** `docs/search-console.md`: Google Search Console (DNS TXT, sitemap, URL inspection), Bing Webmaster (import from Google), and the off-site plan (Product Hunt, AlternativeTo, YouTube Shorts demo, Reddit) with what to check weekly.
12. **robots.txt stays "allow all".** All AI crawlers (GPTBot, ClaudeBot, PerplexityBot, Google-Extended) are already allowed.
13. **Not doing:** a blog, comparison pages ("vs CapCut"), fake reviews or ratings, `security.txt` (it needs a public contact email; tell me one if you want it).

### Draft home FAQ (please review)
1. **Is Templatebook free?** Yes. Every template is free to use and download, with no sign-up and no watermark on your video.
2. **Do I need an account?** No. Open a template, add your photos and download. There's nothing to sign up for.
3. **Are my photos uploaded anywhere?** No. Your photos stay on your device. The preview and the final video are both made inside your browser, and nothing is uploaded or saved on our servers.
4. **What video size and format do I get?** An MP4 (H.264) at 1080×1920 pixels, the 9:16 vertical size used by Instagram Reels, YouTube Shorts and TikTok, at 30 frames per second.
5. **Can I add music?** Videos are silent on purpose, so you can add trending audio inside Instagram, TikTok or YouTube when you post.
6. **How many photos can I use?** Between 3 and 12, depending on the template. JPG, PNG and WebP photos up to 15 MB work. iPhone HEIC photos aren't supported yet.
7. **Which browsers work?** The preview works in any modern browser. Downloading needs a browser that can encode video, such as recent Chrome, Edge or Firefox. If yours can't, Templatebook tells you before it starts.
8. **How long does it take to make the video?** Usually under a minute on a recent computer. Keep the tab open while it's being made; background tabs are slower.

## Visual interpretation
No reference was given, so the new sections reuse the existing look: the cream page, white `rounded-2xl` cards like "How it works", the same heading sizes and tracking (`text-3xl sm:text-[40px]` section titles, `text-lg` card titles), `text-[15px] text-muted-foreground` body text, and pill links. The FAQ is a list of white cards, each with a question (bold) and an answer, all visible with no accordion, so everything is in the HTML and readable. About/Privacy are simple text pages (max width ~720 px) with the standard header and footer. Mobile: single column at 375 px.

## Files likely to change
- `src/app/page.tsx` (Suspense boundary, definition line, FAQ section)
- `src/components/gallery/intro-column.tsx` (definition copy)
- `src/components/site/faq.tsx` (new, server; used by home and template pages)
- `src/components/templates/template-about.tsx` (new, server)
- `src/app/templates/[id]/page.tsx` (render the about section + JSON-LD)
- `src/app/about/page.tsx`, `src/app/privacy/page.tsx` (new)
- `src/app/llms.txt/route.ts`, `src/app/llms-full.txt/route.ts` (new, static)
- `src/app/manifest.ts` (new), `src/app/sitemap.ts`, `src/app/layout.tsx` (sitewide JSON-LD)
- `src/lib/seo.ts` (schema helpers, verification, FAQ data), `src/remotion/catalog.ts` (`bestFor`, `updated`)
- `src/remotion/durations.ts` (new: duration functions for server use)
- `src/components/site/footer.tsx` (About, Privacy links)
- `next.config.ts` (headers), `.env.example` (new), `AGENTS.md` (§10 line), `docs/search-console.md` (new)

## Implementation requirements
- All copy is server-rendered (in the HTML, readable without JS).
- FAQ text lives once in `seo.ts`; the visible FAQ and the `FAQPage` schema use the same data, so they never disagree (Google requires that).
- JSON-LD goes through `<JsonLd>`; absolute URLs come from `abs()`.
- Video lengths come from the real duration functions, never hard-coded.
- Pages stay static/prerendered; no client JS added except what exists.
- Explicit return types, no `any`.

## Security / privacy
- No new network calls; the privacy note stays true. The new Privacy page states the Remotion telemetry and the hosting logs accurately.

## Acceptance criteria
- Home: one H1; the definition line; 8 FAQ cards; JSON-LD `Organization`, `WebSite`, `WebApplication`, `FAQPage`, `HowTo`, all valid JSON.
- Each template page: the about section with correct photo ranges and video lengths; `BreadcrumbList`, `CreativeWork`, `HowTo`, `FAQPage` JSON-LD.
- `/about`, `/privacy`, `/llms.txt`, `/llms-full.txt`, `/manifest.webmanifest` return 200; the sitemap has 8 URLs with `lastmod` and images.
- Security headers present on every page; the editor, preview and a real download still work (no header breaks rendering).
- 375 px: no horizontal scroll on any page.

## Checks to run
- `npm run typecheck`, `npm run lint`, `npm run build`
- Production build: `curl` every new URL; parse every JSON-LD block; count H1s; check headers
- Headless Chrome: home and one template page at 1440 px and 375 px (screenshots); one real render + `ffprobe`
- After deploy: Google Rich Results Test and Schema.org validator on home + one template page (I'll give you the links)

## Manual test steps
1. `npm run build && npm start`, open http://localhost:3000: the definition line, "How it works" and the FAQ under the gallery.
2. Open a template: scroll below the editor to "About this template" and check the specs, steps, FAQ and "More templates".
3. Open http://localhost:3000/about, /privacy, /llms.txt, /llms-full.txt, /sitemap.xml.
4. Download a video from any template to confirm nothing broke.
5. After deploying, follow `docs/search-console.md`.
