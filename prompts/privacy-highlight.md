# Privacy highlight: "your photos are never saved in a database"

## Goal
Clearly highlight, on the landing page and in the editor, that users' photos are private and not saved in a database.

## Skills and docs read
- `AGENTS.md` §5 (the preview needs no server; photos upload only on Download), §8 (the `renders` table stores storage *keys*, not images; photos and videos are auto-deleted after 7 days), §11
- the current `intro-column.tsx` and `editor.tsx`

## Facts the wording must match (now and after the Download feature)
- **Today:** photos are read only in the browser (object URLs). Nothing is uploaded or stored anywhere.
- **After Download is built** (AGENTS.md §8, §10): photos are uploaded to private storage (S3) **only when the user clicks Download**, used to render the video, and **auto-deleted** (7 days is the current plan). The database stores only file *keys* and render status, **never the images themselves**.

So:
- ✅ "Never saved in our database": true now and later.
- ✅ "Stay on your device while you edit or preview": true now and later.
- ❌ "We never store your photos" or "we never upload your photos": would become false once Download exists. **Not used.**

## Decisions and assumptions (please check)
1. **Landing page, intro column:** a highlighted privacy card under the buttons.
   - soft green tint (`bg-primary/8`), 1 px green-tint border, 12 px radius
   - a green `ShieldCheck` icon
   - title **"Your photos stay private"** (semibold, ink)
   - text: "Photos stay on your device while you edit. **Nothing is saved in our database.**" (the second sentence in semibold ink, for emphasis)
2. **Editor:** the same card, compact, directly under the "Add photos" drop zone, because that's where people decide whether to trust us with their photos.
3. **Trust row** (the green checkmarks at the top): add a 4th item, **"Photos not saved"**, so the message also shows above the fold on phones.
4. **When the Download feature is built:** the card text gets one extra line: "When you download, photos are used only to make your video and deleted automatically." I'll add this to `AGENTS.md` §8 as a rule, so the future render work keeps the promise and updates the text.
5. Green stays the only accent colour (it's already the "trust/action" colour), so this fits the professional look.

## Files likely to change
- `src/components/site/privacy-note.tsx` (new, with `compact` variant)
- `src/components/gallery/intro-column.tsx` (card + trust item)
- `src/components/editor/editor.tsx` (compact card under the drop zone)
- `AGENTS.md` §8 (rule: never store images in the database; keep the privacy note truthful)

## Implementation requirements
- Server component (static text), with no new packages.
- Readable contrast: text is ink or muted-foreground on a light green tint.

## Security requirements
The wording must stay factually true. Any future feature that stores images must update this note (enforced through the AGENTS.md rule).

## Acceptance criteria
- The landing intro shows the highlighted privacy card, and the trust row includes "Photos not saved".
- The editor shows the compact card right under the drop zone.
- No claim says photos are never uploaded or never stored anywhere.

## Checks to run
`npm run typecheck`, `npm run lint`, `npm run build`

## Manual test steps
1. Refresh http://localhost:3000: the green-tinted "Your photos stay private" card sits under the buttons, and the trust row shows "Photos not saved".
2. Open the editor: the compact card sits under "Add photos".
3. Phone width: the card is readable and full-width.
