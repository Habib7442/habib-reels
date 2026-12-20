# Add the Templatebook Instagram account to the site

## Goal
Link the brand's Instagram account, https://www.instagram.com/templatebook.site/, from the site. It helps visitors find the account, and it tells Google and AI tools that the account and the website are the same brand (schema.org `sameAs`). That's one of the cheapest fixes for the "Brand authority 5/100" gap in `docs/GEO-AUDIT-REPORT.md`.

## Skills and docs read
- `AGENTS.md` (§3 UI, §6 name and domain live in `src/lib/seo.ts`)
- `docs/GEO-AUDIT-REPORT.md` (brand authority, `sameAs`)

## Existing code inspected
- `src/lib/seo.ts`: `SITE_NAME`, `SITE_URL`, `organizationJsonLd()` (no `sameAs` yet)
- `src/components/site/footer.tsx`: text links Templates, FAQ, About, Privacy
- `src/app/about/page.tsx`, `src/lib/llms.ts`

## Decisions and assumptions
1. One constant in `src/lib/seo.ts`: `INSTAGRAM_URL = "https://www.instagram.com/templatebook.site/"`. Every use reads it, so the handle lives in one place (like the name and domain).
2. **Structured data:** `organizationJsonLd()` gets `sameAs: [INSTAGRAM_URL]`. More profiles (YouTube, X, Product Hunt) can be added to the same list later.
3. **Footer:** add an "Instagram" text link after Privacy, matching the existing links. It opens in a new tab with `rel="noopener noreferrer"`. A text link, not an icon: the installed lucide-react version has no brand icons, and adding an icon set for one logo isn't worth it.
4. **About page:** one sentence under "Who makes it": "Follow @templatebook.site on Instagram for new templates and examples." linking to the account.
5. **llms.txt:** add an "Instagram" line under Pages.
6. No tracking parameters and no Instagram embed or script (no third-party code, privacy page stays true).

## Files likely to change
- `src/lib/seo.ts`, `src/components/site/footer.tsx`, `src/app/about/page.tsx`, `src/lib/llms.ts`

## Implementation requirements
- External link: `target="_blank" rel="noopener noreferrer"`.
- No new packages, no client JS.

## Security / privacy
- Plain links only. Nothing from Instagram loads on the site, so no new network calls and no cookies.

## Acceptance criteria
- Footer shows "Instagram" on every page that has the footer, at 1440 px and 375 px, with no wrapping problems.
- Home page JSON-LD `Organization` has `"sameAs": ["https://www.instagram.com/templatebook.site/"]`.
- `/about` and `/llms.txt` mention the account.

## Checks to run
- `npm run typecheck`, `npm run lint`, `npm run build`
- Local production server: parse the home JSON-LD, check the footer link and its `rel`, 375 px screenshot of the footer

## Manual test steps
1. `npm run build && npm start`, open http://localhost:3000 and scroll to the footer: click "Instagram"; it opens the account in a new tab.
2. Open http://localhost:3000/about and http://localhost:3000/llms.txt and find the Instagram mention.
3. After deploying, run the Rich Results Test on the home page and check `sameAs` under Organization.
