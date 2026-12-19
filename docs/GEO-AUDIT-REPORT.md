# GEO Audit Report: Templatebook

**Audit Date:** 2026-12-19
**URL:** https://www.templatebook.site
**Business Type:** SaaS (free web tool, no sign-up): photo-to-video template maker
**Pages Analyzed:** 6 (home + 5 template pages, all from the sitemap) plus robots.txt, sitemap.xml and common files

---

## Executive Summary

**Overall GEO Score: 31/100 (Critical)**

The technical base is solid: server-rendered HTML, HTTPS with HSTS, a valid sitemap, AI crawlers allowed, canonical URLs and share images. But there is very little for a search engine or AI assistant to *quote*. Template pages have about 75 words each, there are no Q&A blocks, no FAQ, no About or Privacy page, no `llms.txt`, and structured data exists only on the home page. The brand is brand new and has zero mentions anywhere else, which is the biggest long-term gap and can only be fixed off-site.

### Score Breakdown

| Category | Score | Weight | Weighted Score |
|---|---|---|---|
| AI Citability | 30/100 | 25% | 7.5 |
| Brand Authority | 5/100 | 20% | 1.0 |
| Content E-E-A-T | 35/100 | 20% | 7.0 |
| Technical GEO | 65/100 | 15% | 9.8 |
| Schema & Structured Data | 40/100 | 10% | 4.0 |
| Platform Optimization | 15/100 | 10% | 1.5 |
| **Overall GEO Score** | | | **31/100** |

---

## Critical Issues (Fix Immediately)

1. **Brand not recognised anywhere.** A web search for "Templatebook" / "templatebook.site" returns nothing about the site; competitors (CapCut/Pippit, Adobe Express, Animoto, InVideo) own every "photo reel template" result. *Fix:* off-site presence (see the 30-day plan); on-site, give AI systems clear, quotable facts about what Templatebook is and how it differs.

## High Priority Issues

2. **No `llms.txt`.** `/llms.txt` and `/llms-full.txt` return 404. *Fix:* generate both from the template catalog (name, what it does, how it works, privacy, every template with its photo range and video length).
3. **No question-and-answer content.** The home page has no FAQ; the template pages have none either. AI Overviews, ChatGPT and Perplexity lift short, direct answers to questions like "Is it free?", "Is there a watermark?", "Are my photos uploaded?" or "What size is the video?". *Fix:* a server-rendered FAQ on the home page (with `FAQPage` schema) and 3–4 template-specific questions on each template page.
4. **Template pages are thin (~75 words).** They show only the name, one sentence and the photo uploader. *Fix:* add a server-rendered "About this template" block: what it's best for, a spec list (photos, video length, format, resolution, fps, price, watermark), 3 steps, the template FAQ, and links to related templates.
5. **No Organization / WebSite schema; no schema on template pages.** *Fix:* `Organization` + `WebSite` sitewide; `BreadcrumbList` + `CreativeWork` (+ `FAQPage`) on template pages; `HowTo` for the 3 steps.
6. **No About page and no Privacy page.** These are E-E-A-T trust signals AI systems look for. `AGENTS.md` §8 also *requires* the privacy policy to disclose that `@remotion/web-renderer` sends a small telemetry event (domain, success/failure, IP; no media). *Fix:* `/about` and `/privacy`, linked from the footer.

## Medium Priority Issues

7. **The home page HTML contains the H1 and the whole gallery twice.** The `<Suspense>` fallback (static shell) and the streamed result (which reads `?category=`) both render the intro column, topbar and grid, so crawlers see two H1s. *Fix:* render the intro column, H1 and "How it works" outside `<Suspense>`; only the category-dependent parts (topbar pills and the grid) wait for `searchParams`.
8. **Missing security headers.** Only HSTS is set. *Fix:* `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, and `Permissions-Policy: camera=(), microphone=(), geolocation=()`. A strict CSP needs care with Remotion's `blob:` URLs and WebCodecs workers; leave it for a separate, tested change.
9. **No web app manifest** (`/manifest.webmanifest` is 404).
10. **Sitemap has no `lastmod` and no images.**
11. **No Search Console / Bing verification hooks** (verification is DNS-first, with a meta tag as backup).

## Low Priority Issues

12. **No `security.txt`** (`/.well-known/security.txt` 404). Nice-to-have for trust.
13. **Home page copy is short on facts.** "HD", "free" and "in your browser" are there, but not "1080×1920", "30 fps", "MP4", "no watermark" or "no account" in sentences an AI can quote.
14. **Core Web Vitals not measured.** The gallery loads the Remotion Player on the home page; run PageSpeed Insights on mobile after the changes.

---

## Category Deep Dives

### AI Citability (30/100)
- **Good:** the meta description is a clean, quotable summary. The privacy promise ("Your photos never leave your device… Nothing is uploaded or saved in our database") is distinctive and citable.
- **Weak:** no definitions ("Templatebook is a free…"), no Q&A, no numbers in prose, and template pages are UI rather than content.
- **Rewrite example (home, under the H1):** "Templatebook is a free online reel maker. Pick a motion template, add 3–12 photos, and download a 1080×1920 MP4 for Instagram Reels, YouTube Shorts or TikTok. There's no sign-up and no watermark, and your photos never leave your device: the video is made in your browser."

### Brand Authority (5/100)
- No mentions on Reddit, YouTube, Product Hunt, LinkedIn, X or directories. No Wikipedia/Wikidata entity (and it's too early for one).
- The author (Habib Tanwir, habibtanwir.com) is linked from the footer and JSON-LD, which is the only entity signal today.

### Content E-E-A-T (35/100)
- **Present:** named maker with a link, a clear privacy promise, accurate claims (verified: the app really renders in the browser).
- **Missing:** About page (who built it, why, how it works), Privacy page, contact route, "last updated" dates.

### Technical GEO (65/100)
- **Good:** SSR/prerendered HTML (content readable without JS), HTTPS + HSTS (2 years), robots.txt allows all crawlers including GPTBot, ClaudeBot and PerplexityBot, valid sitemap (6 URLs), canonical URLs on www, `lang="en"`, OG/Twitter tags with 1200×630 images, every image has `alt`, apex → www 301.
- **Gaps:** no `llms.txt`, duplicate H1 from streaming, missing security headers, no manifest, no `lastmod`.

### Schema & Structured Data (40/100)
- **Found:** `WebApplication` (+ `Offer` price 0, `Person` author) on the home page only. Valid.
- **Missing:** `Organization`, `WebSite`, `FAQPage`, `HowTo`, `BreadcrumbList`, and any schema on template pages.

### Platform Optimization (15/100)
- **Google AI Overviews:** needs Q&A blocks and FAQ schema.
- **ChatGPT / Bing Copilot:** both use Bing's index, so verify in Bing Webmaster Tools.
- **Perplexity:** favours Reddit and comparison content, of which there is none yet.
- **YouTube:** a 30-second demo per template would be both content and a backlink.

---

## Quick Wins (Implement This Week)

1. Add a home-page FAQ (8 questions) with `FAQPage` schema: the biggest AEO gain.
2. Add `llms.txt` and `llms-full.txt` generated from the catalog.
3. Add "About this template" blocks with specs, steps and FAQ to every template page.
4. Add `/about` and `/privacy` (the privacy page is also an `AGENTS.md` requirement) and link them in the footer.
5. Verify the site in Google Search Console (DNS) and import it into Bing Webmaster Tools, then submit the sitemap.

## 30-Day Action Plan

### Week 1: On-site content and schema
- [ ] Home FAQ, definition paragraph, `Organization`/`WebSite`/`HowTo`/`FAQPage` schema
- [ ] Template page content blocks + `BreadcrumbList`/`CreativeWork`/`FAQPage`
- [ ] `/about`, `/privacy`, footer links

### Week 2: Technical
- [ ] `llms.txt`, `llms-full.txt`, manifest, security headers, sitemap `lastmod` + images
- [ ] Fix the duplicate H1 (Suspense boundary)
- [ ] Search Console + Bing Webmaster verification; submit the sitemap; request indexing of all 6 URLs

### Week 3: Off-site presence (owner)
- [ ] Launch on Product Hunt; list on AlternativeTo (as an alternative to CapCut templates and Canva video) and free-tool directories
- [ ] Post a short demo on YouTube Shorts and Instagram showing "photos → reel in 30 seconds", linking to the site
- [ ] Answer genuine Reddit questions (r/InstagramMarketing, r/NewTubers, r/socialmedia) where a free, no-upload reel maker helps; no spam

### Week 4: Measure and iterate
- [ ] PageSpeed Insights (mobile) on home and one template page
- [ ] Search Console: impressions/queries; Bing: index coverage
- [ ] Ask ChatGPT, Perplexity and Gemini "free reel maker no watermark no sign-up" and note whether Templatebook appears

---

## Appendix: Pages Analyzed

| URL | Title | GEO Issues |
|---|---|---|
| https://www.templatebook.site/ | Templatebook — Turn your photos into a video, free | 5 (no FAQ, duplicate H1, thin facts, no Org/WebSite schema, no HowTo) |
| /templates/t01-summer-grid | Summer Grid — photo reel template · Templatebook | 3 (thin content, no schema, no FAQ) |
| /templates/t02-polaroid-stack | Polaroid Stack — photo reel template · Templatebook | 3 |
| /templates/t03-window-zoom | Window Zoom — photo reel template · Templatebook | 3 |
| /templates/t04-shutter | Shutter — photo reel template · Templatebook | 3 |
| /templates/t05-quick-cuts | Quick Cuts — photo reel template · Templatebook | 3 |
| /llms.txt, /llms-full.txt, /manifest.webmanifest, /about, /privacy, /.well-known/security.txt | — | 404 |

Sources consulted for the brand/competitor check: [Pippit (CapCut) photo reel templates](https://pippit.capcut.com/templates/photo-reel-template), [Adobe Express reel templates](https://www.adobe.com/express/templates/video/instagram/reel), [Animoto portfolio reel](https://animoto.com/video-templates/portfolio-reel), [InVideo reel templates](https://invideo.io/templates/instagram-reel/), [CapCut photography reels](https://www.capcut.com/explore/photography-reels).
