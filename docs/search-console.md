# Getting Templatebook found: Google, Bing and AI search

Owner checklist. The code side (sitemap, structured data, llms.txt, FAQ, About and Privacy pages) is done (`prompts/seo-geo-aeo.md`). These steps need your accounts.

## 1. Google Search Console (about 10 minutes)

1. Go to https://search.google.com/search-console and click **Add property**.
2. Choose **Domain** and enter `templatebook.site` (covers www and the apex).
3. Google shows a TXT record. Add it at your domain registrar's DNS settings (type TXT, host `@`), wait a few minutes, then click **Verify**.
   - No DNS access? Use **URL prefix** `https://www.templatebook.site/` → **HTML tag** instead. Copy only the `content="..."` value into Vercel → Project → Settings → Environment Variables as `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION`, redeploy, then click Verify.
4. **Sitemaps** → submit `https://www.templatebook.site/sitemap.xml`.
5. **URL inspection** → paste `https://www.templatebook.site/` → **Request indexing**. Repeat for each template page (5 URLs).

## 2. Bing Webmaster Tools (about 5 minutes)

Bing's index also feeds ChatGPT search and Copilot, so this matters for AI answers.

1. Go to https://www.bing.com/webmasters and sign in.
2. Choose **Import from Google Search Console** (fastest; it copies the site and the sitemap).
   - Or add the site by hand and use the meta tag option: put the value in `NEXT_PUBLIC_BING_SITE_VERIFICATION` on Vercel and redeploy.
3. Check that the sitemap is listed under **Sitemaps**.

## 3. Check the structured data (after deploying)

- Google Rich Results Test: https://search.google.com/test/rich-results?url=https://www.templatebook.site/
- Schema.org validator: https://validator.schema.org/#url=https://www.templatebook.site/templates/t02-polaroid-stack

Expect no errors. (Google shows FAQ and HowTo rich results only for a few kinds of sites now, but the markup still helps AI tools understand the pages.)

## 4. Off-site: the biggest remaining gap

AI tools recommend brands that other sites talk about. Nobody mentions Templatebook yet. In rough order of value:

1. **Product Hunt launch.** Tagline idea: "Turn photos into a Reel in your browser. Free, no sign-up, no upload."
2. **AlternativeTo and free-tool directories.** List it as an alternative to CapCut templates, Canva video and InVideo.
3. **YouTube Shorts / Instagram Reels.** Post the template videos themselves, with "Made with templatebook.site" in the caption. A 30-second "photos to reel in 3 clicks" screen recording works well.
4. **Reddit.** Answer real questions in r/InstagramMarketing, r/NewTubers or r/SideProject ("how do I make a reel from photos without an app"). Be honest that you built it; don't spam.
5. **Your own site** (habibtanwir.com): a project page that links to Templatebook.

## 5. Weekly check (5 minutes)

- Search Console → **Pages**: are all 8 URLs indexed? Any errors?
- Search Console → **Performance**: which searches show the site; write FAQ answers for real questions that appear.
- Ask ChatGPT, Perplexity and Gemini "free tool to turn photos into an Instagram Reel without uploading" and note whether Templatebook appears.
- When you add a template, set its `updated` date in `src/remotion/catalog.ts` (the sitemap and llms.txt update themselves).
