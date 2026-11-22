# Free in-browser Download (and AGENTS.md update)

## Goal
Make the **Download video** button work for free: the MP4 is rendered **inside the user's browser** with Remotion's official `@remotion/web-renderer`. No server, no AWS, no database, no login. Update AGENTS.md to match the new free-first architecture.

## Skills and docs read
- `AGENTS.md` (§1, §5, §6, §8–§12)
- Remotion docs (read today): `/docs/web-renderer/`, `/docs/web-renderer/render-media-on-web`, `/docs/client-side-rendering`, `/docs/client-side-rendering/limitations`, `/docs/licensing`
- `npm view @remotion/web-renderer@4.0.537`: exists at our pinned version, "Render videos in the browser"

## Existing code inspected
- `src/components/editor/editor.tsx`: the Download button currently shows a "coming next" toast
- `src/components/templates/template-player.tsx`, `src/remotion/registry.ts`, `src/remotion/catalog.ts` (`VIDEO` 1080×1920 @30)
- `src/remotion/templates/t01-summer-grid/SummerGrid.tsx`: uses `<Img>`, CSS `transform` (translate/scale), `clip-path: inset()`, `object-fit`/`object-position`, `overflow: hidden`, absolute positioning. **All are listed as supported** on the limitations page.
- `src/components/site/privacy-note.tsx`, `src/store/editor-store.ts` (photos are `blob:` object URLs)

## Decisions and assumptions (please check)
1. **Rendering in the browser** with `renderMediaOnWeb()`:
   - the same composition (component, defaultProps, duration from the photo count) as the Player preview, so **preview = download**, as before
   - `container: "mp4"`, `videoCodec: "h264"`, `videoBitrate: "high"`, `muted: true` (videos are silent)
   - `inputProps.photos` = the user's `blob:` URLs. These work because rendering happens in the same browser tab.
   - `onProgress` drives a progress bar; an `AbortController` powers a **Cancel** button
   - when done: `getBlob()` → object URL → automatic file download named `reels-summer-grid.mp4`, plus a "Download again" button
2. **Support check first:** call `canRenderMediaOnWeb()` before starting. If the browser can't render, show: "Your browser can't make the video. Please use Chrome, Edge or Firefox on a computer." The docs list Chrome 94+, Firefox 130+ and Safari 26+; mobile isn't documented, and I'll test what I can.
3. **UI: a modal dialog** (adding shadcn `dialog`) with these states:
   - **Preparing**
   - **Making your video… 37%**, with a progress bar, "Keep this tab open, it's faster", and a **Cancel** button
   - **Done ✓**, with **Download again** and a **Close** button
   - **Error**, with a short message and **Try again**
4. **No login, no upload, no database, no limits** for v1: everything runs on the user's device and costs you nothing.
   - Clerk, AWS (Lambda + S3) and Supabase move to a **"Later: paid tier"** section in AGENTS.md (fast server rendering for paying users).
   - The `renders` table and API routes move there too.
5. **Privacy note becomes stronger, and still true:**
   - Card title: **"Your photos never leave your device"**
   - Text: "Your video is made right in your browser. **Nothing is uploaded or saved in our database.**"
   - Trust-row item: "Photos not saved" → **"Photos stay on device"**
   - AGENTS.md privacy rule updated: v1 never uploads photos. Any future upload (the paid server rendering) must update this note first.
6. **Remotion license key:** `renderMediaOnWeb` takes a `licenseKey`.
   - Remotion's free license covers individuals and companies with up to 3 employees; bigger companies need a paid Company License.
   - **I'll pass `licenseKey: "free-license"` only if you confirm you're eligible.** Otherwise I'll leave it unset (rendering still works) and you'd need to buy a key.
   - The value goes in `src/lib/remotion-license.ts` as one constant.
7. **Telemetry disclosure:** per Remotion's docs, the web renderer always sends a small event to Remotion (your domain, success/failure, the visitor's IP; no media).
   - I'll add a **"Privacy" section to "How it works"** in a later privacy-policy task. For now it's noted under "Needs your attention" and in AGENTS.md §11.
8. **Out of scope:** the "Share to Instagram" button (the Web Share API), audio, watermarks, server rendering.

## AGENTS.md changes
- **§1 Product:** Download renders in the browser and is free; login, payments and server rendering are "later". Flow steps 3–6 rewritten.
- **§5 Architecture:** rendering layer = the browser (`@remotion/web-renderer`); "one composition, two runtimes" becomes Player + web renderer (and later Lambda).
- **§6 Stack:** installed `@remotion/web-renderer` 4.0.537 (exact pin). Planned items move to "Later (paid tier)". The "Do not use" entry for MediaRecorder/canvas recording stays (we use the official renderer, not screen recording).
- **§8 / §10:** marked "Later (paid tier)".
- **§9 Limits:** photo limits stay; render-per-day limits move to the paid tier.
- **§11 Security/privacy:** the new privacy promise, the telemetry note, and the license key constant.
- **§12 Traps:** check `canRenderMediaOnWeb()` before rendering; rendering slows down in background tabs; only use CSS from Remotion's supported list in templates (the limitations page); test every new template with a real browser render.
- **§13 Checks:** template work must include a real in-browser render test.

## Files likely to change
- `package.json` / lock: add `@remotion/web-renderer@4.0.537` (exact)
- new: `src/lib/render-video.ts` (client-only wrapper: support check, render, progress, abort, blob)
- new: `src/lib/remotion-license.ts`
- new: `src/components/editor/download-dialog.tsx`
- new (via shadcn): `src/components/ui/dialog.tsx`
- modified: `src/components/editor/editor.tsx`, `src/components/site/privacy-note.tsx`, `src/components/gallery/intro-column.tsx`, `AGENTS.md`

## Implementation requirements
- `render-video.ts` is only imported from client components, and lazy-loaded (`import()`) when Download is clicked, so the renderer doesn't slow down page load.
- Revoke the output object URL when the dialog closes or a new render starts.
- Disable editing (add, remove, reorder) while rendering, so the photos can't change mid-render.
- Progress is clamped 0–100 % and shown as a percentage plus a bar.

## Security requirements
- No secrets. `"free-license"` is not a secret.
- Photos never leave the device; no network calls are added except Remotion's documented telemetry event.

## Acceptance criteria
- With 4+ photos, Download opens the dialog, shows progress, and saves a playable **1080×1920, 30 fps, H.264 MP4** whose length matches the preview (~11.3 s for 4 photos).
- Cancel stops the render.
- An unsupported browser shows the friendly message instead of failing.
- The privacy card and trust row show the new wording.
- AGENTS.md reflects the free-first architecture.

## Checks to run
- `npm run typecheck`, `npm run lint`, `npm run build`
- A **real render test**: I'll drive headless Chrome over CDP to add 4 photos, click Download, wait, and check the output file with `ffprobe` (resolution, fps, codec, duration).

## Manual test steps
1. Restart `npm run dev` and open http://localhost:3000/templates/t01-summer-grid in Chrome.
2. Add 4 photos and click **Download video**.
3. Watch the progress; the MP4 downloads automatically when it's done.
4. Play it: same animation as the preview, 1080×1920, no audio.
5. Start again and click **Cancel** mid-render: it stops cleanly.
6. Optional: try it on your phone (Chrome on Android, or Safari on iPhone with iOS 26+) and tell me if it works.
