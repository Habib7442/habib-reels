# Site feedback fixes: headline, repeated-looking tiles, missing space, "Surprise me"

## Goal
Act on outside feedback on the live site:
1. The headline "sexy reel" clashes with the clean look and may put off brands and families.
2. The gallery looks like it shows Summer Grid more than once.
3. Some text runs together ("Your photos never leave your deviceYour video").
4. "Surprise me" doesn't say what it does.

## Skills and docs read
- `AGENTS.md` (§3 UI rules, §8 privacy promise, §7 demo photos)

## Existing code inspected
- `src/components/gallery/intro-column.tsx`: H1 "Turn your images into a <swash>sexy reel.</swash>"
- `src/app/opengraph-image.tsx`: the same headline and alt text on the home share image
- `src/remotion/catalog.ts`: t04 Shutter and t05 Quick Cuts still use `T01_PHOTOS` (Summer Grid's 4 model photos)
- `public/assets/templates/t04-shutter/`: 01, 02, 04 exist (03, the sneaker shot, is missing). Shutter's `minPhotos` is 3, so 3 photos are enough.
- `src/components/site/privacy-note.tsx`: the `<span className="block">` title is followed directly by the sentence with no space, so the text content reads "deviceYour"
- `src/components/gallery/surprise-button.tsx`: label "Surprise me", opens a random template

## Decisions and assumptions (please check)
1. **Headline:** "Turn your photos into a reel **in a minute.**" The lemon swash moves to "in a minute." (same size, same swash, no layout change). The home share image gets the same words, and its alt text becomes "Templatebook: turn your photos into a reel in a minute. Free, made in your browser."
2. **Repeated-looking tiles:**
   - Shutter uses its own 3 photos (01, 02, 04 → listed in that order). When you make the 4th (sneaker) photo, it's one line to add.
   - Quick Cuts has no photos of its own yet. Until it does, it uses a mix of 4 photos from the Polaroid and Window Zoom sets (Polaroid 01 beach friends, Window Zoom 03 night market, Polaroid 04 rooftop selfie, Window Zoom 04 lake), so no two tiles start on the same faces. Its "updated" date stays the same (motion unchanged).
   - Result: Summer Grid is the only tile with the model photos.
3. **Missing space:** add a real space after the title in the privacy note. Nothing changes visually (the title is still its own line). Then search the other components for the same block-span pattern and fix any others.
4. **Surprise me:** keep the shuffle icon and change the label to **"Random template"**, plus `title="Open a random template"`. Short, says what it does, same button size.
5. **Not changing:** the privacy note text, layout, colours or anything else. The privacy promise stays word-for-word (only a space is added).

## Visual interpretation
No new design. Same fonts, sizes and lemon swash; only words change. At 375 px the new headline must still wrap cleanly with the swash on one line ("in a minute." is about the same width as "sexy reel.").

## Files likely to change
- `src/components/gallery/intro-column.tsx`
- `src/app/opengraph-image.tsx`
- `src/remotion/catalog.ts`
- `src/components/site/privacy-note.tsx`
- `src/components/gallery/surprise-button.tsx`

## Implementation requirements
- Demo photos stay local files we have the rights to (AI-generated sets already in `public/assets/templates/`).
- No new client JS; no layout changes.

## Security / privacy
- No new network calls. The privacy promise wording is unchanged.

## Acceptance criteria
- Home H1 text reads "Turn your photos into a reel in a minute." with the swash behind "in a minute.", at 1440 px and 375 px.
- Home share image shows the new headline.
- The 5 gallery tiles show 4 different photo sets (Summer Grid models, Polaroid friends, Window Zoom traveller, Shutter interiors) plus the Quick Cuts mix; no two tiles start on the same photo.
- The page text contains "Your photos never leave your device Your video" (with a space), never "deviceYour".
- The button reads "Random template" and still opens a random template.

## Checks to run
- `npm run typecheck`, `npm run lint`, `npm run build`
- Local production server: screenshots of the home page at 1440 px and 375 px; check the H1 text and the privacy note text content; open `/opengraph-image`
- One real render of Shutter and Quick Cuts with ffprobe (demo photos changed)

## Manual test steps
1. `npm run build && npm start`, open http://localhost:3000.
2. Read the headline; resize to phone width and check it wraps cleanly.
3. Look at the gallery: each tile starts on different photos.
4. Click "Random template" a few times: it opens different templates.
5. Open http://localhost:3000/opengraph-image and check the new headline.
