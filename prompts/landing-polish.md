# Landing page polish + new headline

## Goal
Use the user's new headline and make the landing page feel fuller and more convincing, while staying simple and in the same reference style.

## Skills and docs read
- `AGENTS.md` (§1 scope, §3 UI rules)
- the user's full-page screenshot of the current landing page

## Existing code inspected
- `src/app/page.tsx` (hero, strip, templates, how it works)
- `src/components/templates/template-card.tsx`, `template-player.tsx`
- `src/components/site/*`

## Problems seen in the screenshot
1. **Templates section looks empty:** a single ~290 px card on the left, with about 70 % of the row blank.
2. **Too much empty space** (about 150 px) between the white strip card and the "Templates" heading.
3. **The page ends abruptly** after "How it works": nothing pushes the visitor to start.
4. The round "N" icons are the Next.js dev indicator, not part of the site. No change needed.

## Decisions and assumptions (please check)
1. **Headline:** "Turn your images into a sexy reel." The second line wraps naturally. "sexy reel" gets a hand-drawn lemon highlighter swash behind it (a flat lemon shape behind the words, matching the reference's flat colours, with no glow or gradient).
2. **Templates becomes a featured row while there's only one template.**
   - Left: a large phone-framed live preview (the same black frame as the editor, about 340 px wide).
   - Right: the name, the description, chips ("4–12 photos", "about 11 s", "1080×1920 HD") and a green "Use this template" pill.

   Once there are 2 or more templates, the section automatically switches back to the card grid. The existing `TemplateCard` is kept for that.
3. **Spacing:** the strip-to-Templates gap goes from about 150 px to about 64 px on desktop.
4. **New final call-to-action block** before the footer:
   - a full-width rounded green card (`--primary`), white heading "Ready to make your reel?", one line "Free. No sign-up to try."
   - a lemon pill "Make a video"
   - flat coral and pink shape corners peeking in, the same shape language as the hero
5. **"How it works" stays as it is.**
6. **No other copy changes,** no new sections (no pricing, testimonials or FAQ), and no new packages.

## Files likely to change
- `src/app/page.tsx`: headline, spacing, featured template row, final CTA block
- `src/components/templates/featured-template.tsx` (new)
- `src/components/site/cta-band.tsx` (new)

## Implementation requirements
- Server components except the existing `TemplatePlayer` (client).
- The featured preview uses `TemplatePlayer` with `playWhenVisible`.
- The highlight swash is an absolutely positioned inline SVG behind the words (`aria-hidden`), so the heading text stays real, selectable text.
- Mobile (375 px): the featured row stacks (phone on top, details below), the phone is max 280 px wide, the CTA card has 24 px padding, and there's no horizontal scroll.

## Security requirements
None. UI only, no data, no env vars.

## Acceptance criteria
- The hero reads "Turn your images into a sexy reel." with the lemon swash behind "sexy reel".
- With 1 template, the Templates section has no big empty area at desktop width.
- The green CTA block appears above the footer, and its button opens the editor.
- The 375 px layout is clean, with no horizontal scroll.

## Checks to run
`npm run typecheck`, `npm run lint`, `npm run build`

## Manual test steps
1. `npm run dev`, then open http://localhost:3000.
2. Check the new headline and the highlight.
3. Scroll to Templates: a big phone preview plays, with the details beside it.
4. Scroll to the bottom: the green "Ready to make your reel?" block is there, and its button opens the editor.
5. Repeat at phone width (F12, then the device toolbar at 375 px).
