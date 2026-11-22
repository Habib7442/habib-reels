# Website UI + live preview (v1)

## Goal
Build a simple, easy-to-use site in the style of the provided reference: a landing page plus a template editor where the user adds photos and instantly sees their video play. There is no login, upload or render yet.

## Skills and docs read
- `AGENTS.md` (sections 1, 3, 5, 7, 12, 13)
- `node_modules/next/dist/docs/01-app/`: layouts, dynamic routes (in Next 16, `params` is a Promise and must be awaited), `next/font`, server vs client components
- the `@remotion/player` docs for v4.0.537: `<Player>`, `inputProps`, `durationInFrames`, `controls`, `loop`
- the shadcn/ui component files in `src/components/ui/`

## Existing code inspected
- `src/app/layout.tsx`: still uses the Geist fonts and the create-next-app metadata
- `src/app/page.tsx`: the create-next-app placeholder; to be replaced
- `src/app/globals.css`: shadcn `base-nova` tokens; to be re-themed
- `src/store/editor-store.ts`: has `templateId`, `photos`, add, remove, reorder and reset
- `src/components/ui/`: button, card, input, label, progress, sonner
- the template source at `D:\habib-motiongraphics\remotion\src\templates\t01-summer-grid\SummerGrid.tsx`

## Visual interpretation of the reference
We copy the **style only** (layout rhythm, colours, shapes, buttons). We do not copy its brand, logo, wording, avatars, ratings or company logos.

- **Page:** a warm off-white background (`#F4F2EC`), with big flat colour shapes peeking in from the edges:
  - a red quarter-circle at top-left (`#FF4B42`)
  - a sky-blue rounded blob at top-right (`#8FD3EA`)
  - a lemon triangle at bottom-left (`#F2F25A`)
  - a pink rounded star at bottom-right (`#FFB8C6`)

  The shapes are flat, with no gradients or shadows, and sit behind the content.
- **Navbar:** a white floating card (radius about 12 px), inset from the page edges, max-width about 1060 px.
  - Left: the logo mark and wordmark.
  - Middle: plain links.
  - Right: a lemon pill button with dark text, plus a black pill button.
- **Hero:** centred.
  - A small trust row above the heading.
  - A huge, tight, bold two-line heading: about 72 px on desktop, letter-spacing about −0.04em, line-height about 1.05, colour `#141414`.
  - A 2–3 line grey-black paragraph at about 19 px, max-width about 720 px.
  - Two buttons: a **green primary pill** (`#1DA75A`, white text, chevron icon) and a **white secondary pill**.
- **Bottom strip:** a white card (radius about 12 px) containing one grey sentence and a row of names.
- **Typography:** a geometric grotesk. Use **Plus Jakarta Sans** through `next/font/google` (closest free match) for everything, in weights 400, 500, 600 and 700.
- **Buttons:** full pills, height about 48 px (hero) or 40 px (navbar), weight 500–600, no shadows.
- **Radius:** cards 12–16 px, buttons full pill, photos 10 px.

## Decisions and assumptions (please check)
1. **Only 2 pages, to keep it simple.**
   - `/` is the landing page and already lists the templates.
   - `/templates/[id]` is the editor.
   - `/templates` simply redirects to `/#templates`, so there's no separate gallery to maintain.
   - `/my-videos` comes with the login feature.
2. **Brand:** wordmark **"Reels"** with a small two-circle mark (black and lemon, an echo of the reference's logo style, not a copy), plus "by Habib Tanwir" in the footer, linking to habibtanwir.com.
3. **No fake social proof.** The reference's "38,000 professionals / 4.6 rating / company logos" becomes honest content:
   - Trust row: three small template thumbnails, then "Free to use · No sign-up to try".
   - Bottom strip: "Made for vertical video" + **Instagram Reels · YouTube Shorts · TikTok** as plain text (no brand logos).
4. **Copy (placeholder, edit freely):**
   - Heading: "Turn your photos into a reel, in seconds."
   - Paragraph: "Pick a template, drop in your photos and watch your video play instantly. Download it in HD and post it anywhere."
   - Buttons: "Make a video" (green), "See templates" (white, scrolls to `#templates`)
   - Navbar links: Templates · How it works
   - Navbar buttons: "Make a video" (lemon) only. **The black "Log in" button is left out until auth is built.**
5. **Landing sections, in order:**
   - navbar
   - hero
   - bottom strip
   - **Templates:** a grid of cards. Each card has a 9:16 auto-playing, muted preview (the Player in loop mode without controls), the name, the photo count ("4+ photos") and a "Use template" link.
   - **How it works:** 3 numbered steps (Pick a template → Add photos → Download).
   - a tiny footer

   Nothing else: no pricing, FAQ or testimonials.
6. **Demo photos:** template previews need sample photos. I'll use **simple generated placeholder images** (flat colour blocks with soft shapes, in `public/demo/`). Replace them with your own photos later; the Rakul photos aren't yours to use publicly.
7. **Editor layout.**
   - **Desktop:** two columns.
     - Left: template name, an "Add photos" drop zone, a grid of photo thumbnails (each with ← → buttons to reorder and × to remove), a counter ("4 / 12 photos · add at least 4").
     - Right: a phone-sized 9:16 Player (about 360×640) with play/pause and a scrubber.
   - **Mobile:** the Player on top, photos below, and a sticky bottom bar with the Download button.
   - **Reordering** uses arrow buttons, not drag-and-drop. It's simpler, works on phones, and needs no extra library.
8. **Download button:** visible but not working yet. It shows a toast: "Download is coming next — sign-in and rendering are the next step." It's disabled until the minimum number of photos is added.
9. **Before the minimum is reached,** the preview plays with the photos the user has, filling the empty grid tiles with the demo photos, so it's never blank.
10. **Photos are resized on the user's device** to a longest side of ≤ 2160 px (JPEG, 0.9 quality) before going into the preview, so big phone photos don't make it stutter. HEIC and other unsupported files show an error toast.
11. **Dark mode:** none. The design is a single light theme. I'll remove the dark tokens.

## Files likely to change
Create:
- `src/remotion/templates/t01-summer-grid/SummerGrid.tsx`: ported. Photos come from the `photos` prop only, there is no manifest or audio code, and the duration comes from the photo count.
- `src/remotion/registry.ts`: the template registry (`id`, `name`, `description`, `minPhotos: 4`, `maxPhotos: 12`, `component`, `defaultProps`, `durationInFrames(n)`, `demoPhotos`)
- `src/remotion/easings.ts`: the `ease` and `tween` helpers the template needs
- `src/components/site/navbar.tsx`, `footer.tsx`, `decor-shapes.tsx`, `logo.tsx`
- `src/components/templates/template-card.tsx`, `template-preview.tsx` (client: Player in loop mode, muted, no controls, autoplay when visible)
- `src/components/editor/editor.tsx` (client), `photo-dropzone.tsx`, `photo-grid.tsx`, `preview-player.tsx`, `download-bar.tsx`
- `src/lib/resize-image.ts`: client-side downscale
- `src/app/templates/[id]/page.tsx` (server: looks up the template and returns `notFound()` if it doesn't exist) and `src/app/templates/page.tsx` (redirect)
- `public/demo/demo-1.jpg` … `demo-4.jpg` (generated placeholders)

Modify:
- `src/app/layout.tsx`: Plus Jakarta Sans, real metadata ("Reels — turn photos into a video"), Sonner `<Toaster />`
- `src/app/globals.css`: the reference palette as tokens (`--background`, `--primary` = green, plus `--lemon`, `--coral`, `--sky`, `--pink`, `--ink`); remove dark mode
- `src/app/page.tsx`: the landing page
- `src/store/editor-store.ts`: reset photos when the template changes; keep revoking object URLs

## Implementation requirements
- Landing and editor pages are server components. Only the Player, dropzone, grid and download bar are client components.
- The Player and the future Lambda render use the **same** `SummerGrid` component and props (`AGENTS.md` §5, §7).
- The template follows §7: frame-driven motion only, Remotion `<Img>`, no `Math.random`, photos only through props.
- Template card previews only play while on screen (IntersectionObserver), so the landing page stays light.
- Drop zone: click to pick or drag files in; `accept="image/jpeg,image/png,image/webp"`, multiple files. If the user adds more than 12 photos, keep the first 12 and show a toast.
- Accessibility: every button has a label, the drop zone works with the keyboard, focus rings stay visible, and images have alt text.
- No new npm packages except `lucide-react` icons (already installed).

## Security requirements
- No secrets or env vars in this task.
- Photos stay on the user's device (object URLs). Nothing is uploaded or sent anywhere.

## Acceptance criteria
- `/` matches the reference's style: cream background, four corner shapes, white floating navbar, big tight heading, green and white pill buttons, white strip card. It has no fake ratings or logos.
- `/` shows the t01 template card playing a muted looping preview with the demo photos.
- Clicking "Use template" or "Make a video" opens `/templates/t01-summer-grid`.
- Adding photos updates the preview instantly. Reorder and remove work, and the video length grows with the photo count.
- Download is disabled under 4 photos; at 4 or more it shows the "coming next" toast.
- At 375 px wide: no horizontal scroll, the navbar collapses to the logo plus the lemon button, and the editor stacks with a sticky Download bar.
- An unknown template id returns a 404.

## Checks to run
`npm run typecheck`, `npm run lint`, `npm run build`

## Manual test steps
1. `cd "E:\Web Dev\habib-reels"` then `npm run dev`, and open http://localhost:3000.
2. Check the landing page against the reference screenshot, at full width and at about 375 px (browser dev tools, device toolbar).
3. Scroll to Templates and confirm the preview plays.
4. Click **Use template**, add 2 photos and confirm the preview fills the rest with demo photos and Download is disabled.
5. Add 3 more, so 5 in total. Reorder with the arrows, remove one, and watch the preview update.
6. Add a .heic or .gif file and confirm the error toast appears.
7. Click **Download** and confirm the "coming next" toast.
8. Open http://localhost:3000/templates/nope and confirm the 404.
