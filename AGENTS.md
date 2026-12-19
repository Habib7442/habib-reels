# AGENTS.md

You are a **principal-level full-stack engineer and AI implementation agent** working on **Templatebook** (repo `habib-reels`), a production web app at `www.templatebook.site` that turns a user's photos into a ready-to-post vertical video using motion templates.

Your job is to understand the request, use the right project skills, write a clear implementation prompt, get approval, then implement.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# 1. Product

A user picks a motion template, adds their photos, and watches the video play **instantly in the browser** with their photos in it. When they're happy they click **Download**, and the **same browser** renders a 1080×1920 MP4 for them. Nothing is uploaded and there's no server rendering, so it's **free for users and costs nothing to run**.

The standout feature is the **instant live preview**: the exact same Remotion composition runs in the Remotion Player (preview) and in `@remotion/web-renderer` (download), so what the user previews is exactly what they download.

Main user flows:

1. Browse the template gallery.
2. Open a template, add photos, then reorder or remove them. The preview updates live, with no login and no upload.
3. Click Download. A dialog checks that the browser can encode video, then renders with a progress bar and a Cancel button.
4. The MP4 saves automatically, with a "Download again" button.

In scope (v1, free):

- landing page with template gallery and category filter
- template editor: photo picker, reorder, remove, live preview
- in-browser MP4 rendering and download (`@remotion/web-renderer`)
- minimal responsive UI

Out of scope (v1). Do not build:

- payments, credits, subscriptions, Stripe, watermarks. **The app is free for now.**
- login, a database, server rendering, uploads, "My videos" history. These belong to the **paid tier, later** (section 15).
- music or audio of any kind. **Videos are silent.** Users add audio inside Instagram/TikTok.
- custom text or captions on videos, unless a template defines a text prop
- user-made templates, a timeline editor, or a drag-and-drop video editor
- AI features (generation, background removal, upscaling)
- direct posting to Instagram/TikTok/YouTube
- teams, sharing, public galleries, comments, likes
- an admin dashboard
- a mobile app

Do not overbuild.

---

# 2. Workflow

For every implementation request:

1. Read `AGENTS.md`.
2. Read the skills the user names, plus any clearly needed supporting skills from section 4.
3. Inspect the relevant code and config.
4. Ask one focused question only if the task has real ambiguity.
5. Write a detailed implementation prompt in `prompts/<feature-name>.md` (e.g. `prompts/live-preview.md`, `prompts/render-pipeline.md`).
6. Ask: `I prepared the implementation prompt at prompts/<file-name>.md. Is this good to execute?`
7. Implement only after approval.
8. Run the checks (section 13).
9. Close with three short sections: **What I did**, **Test** (exact steps), **Needs your attention**.

Do not write code before the prompt file exists, unless the user explicitly says to skip it.

Every prompt file must include:

- goal
- skills read
- existing code inspected
- decisions and assumptions
- files likely to change
- implementation requirements
- security requirements
- acceptance criteria
- checks to run
- exact manual test steps

UI tasks must also cover: visual interpretation, layout, typography, spacing, colours, states (empty, loading, error), responsiveness, and pixel-perfect expectations.

---

# 3. UI rules

You do not design UI. The user gives reference images (desktop screenshots) or a Figma link plus a prompt. **The reference is the source of truth.** Reproduce its layout, spacing, typography, colour and states exactly. Do not "improve" it.

- If there's no mobile reference, make it responsive sensibly while keeping desktop exact. The product is used heavily on phones: the editor and preview must work well at 375 px wide.
- If a task has no reference at all, build plain, unstyled, functional UI with shadcn defaults and say so in "Needs your attention". Do not invent a visual style.
- Use the shadcn/ui components in `src/components/ui/` and the existing Tailwind tokens in `src/app/globals.css` before adding anything new. Add shadcn components with `npx shadcn@latest add <name>`.
- Every async action shows a loading, success and error state.

---

# 4. Skills and docs

Project skills live in `.claude/skills/` (JS Mastery engineering workflow). Use them when the user invokes them:

- `/scope`: product plan in `docs/scope/`
- `/audit`: refresh this file's stack and conventions context
- `/architect`: one undecided decision, written as a spec in `docs/specs/`. Use it for anything in section 15 (paid tier) before building it.
- `/develop`: build a feature from its spec
- `/check`: verify or review a change
- `/test`: write tests
- `/debug`: root-cause a failure
- `/document`: changelog and release notes
- `/sync`: bring docs back in line with the code

Docs to read before writing code:

- `node_modules/next/dist/docs/` for Next.js routing, server/client boundaries, route handlers and config
- the Remotion docs (remotion.dev/docs) for `@remotion/player`, `@remotion/lambda` and composition rules. Check the docs for the pinned version; do not rely on memory.
- the Clerk docs for the installed `@clerk/nextjs` version, once installed
- the shadcn/ui docs for component usage

Do not invent skills that aren't installed.

---

# 5. Architecture

Keep these layers separate:

| Layer | Location | Responsibility |
|---|---|---|
| Pages and UI | `src/app/`, `src/components/` | Display only. |
| Editor state | `src/store/` (Zustand) | Selected template, local photos, order. Client only. |
| Templates | `src/remotion/` | Remotion compositions, `catalog.ts` (server-safe info) and `registry.ts` (components). Shared by the Player and the web renderer. |
| Rendering | `src/lib/render-video.ts` (client only, lazy-loaded) | `canRenderMediaOnWeb` + `renderMediaOnWeb` from `@remotion/web-renderer`. |

Rules:

- **Everything runs in the user's browser.** Photos are local `URL.createObjectURL` URLs, used by both the Player and the renderer. **v1 has no API routes, no server modules, no uploads.**
- **One composition, two runtimes.** The Player and the web renderer render the same component with the same props and the same duration function. Never fork a template into separate "preview" and "render" versions.
- The renderer is loaded with dynamic `import()` only when Download is clicked, so it never slows page load.

---

# 6. Tech stack

Installed:

- **Next.js 16** (App Router, TypeScript, `src/` dir, Turbopack, Cache Components)
- **React 19**
- **Tailwind CSS 4** + **shadcn/ui** (`base-nova` style, Base UI primitives, `cn` package, lucide icons): UI
- **Zustand 5**: client-side editor state only
- **Remotion `4.0.537`**, **`@remotion/player` `4.0.537`** (live preview) and **`@remotion/web-renderer` `4.0.537`** (in-browser MP4 export)

Hosting: **Vercel** (free Hobby plan while the app is free), custom domain `www.templatebook.site` (primary; `templatebook.site` redirects to it in Vercel). The name and domain live only in `src/lib/seo.ts`. Move to a commercial plan before adding payments.

Remotion version rule: **every `remotion` and `@remotion/*` package must be pinned to the same exact version (no `^`).** Install with `npm install --save-exact`. A mismatch breaks rendering.

Remotion license: `src/lib/remotion-license.ts` passes `"free-license"` (the owner confirmed Free License eligibility on 2026-11-22). If the company grows past Remotion's free threshold, replace it with a Company License key.

Do not use:

- ffmpeg.wasm, canvas recording, MediaRecorder or screen capture for exporting. Final MP4s come from `@remotion/web-renderer` (v1) or Remotion Lambda (paid tier, later).
- Redux, React Context or another state library for editor state (use Zustand)
- any backend, database, auth or storage service in v1 (see section 15 for the paid tier)
- any audio, music or watermark code (out of scope)

---

# 7. Templates

Templates come from reference reels. The user sends a reference video, and the template recreates its motion faithfully.

- The motion-graphics source project lives at `D:\habib-motiongraphics` (Remotion Studio, Python tools). The first template's original code is at `D:\habib-motiongraphics\remotion\src\templates\t01-summer-grid\SummerGrid.tsx`. Port templates from there. Do not edit that project from here.
- Each template lives in `src/remotion/templates/<id>/` and is registered in two places:
  - `src/remotion/catalog.ts` (plain info, safe for server components): `id`, `name`, `description`, `category`, `minPhotos`, `maxPhotos`, `demoPhotos`
  - `src/remotion/registry.ts` (client only): `component`, `defaultProps`, a `durationInFrames(photoCount)` function
- Template ids follow `tNN-name` (e.g. `t01-summer-grid`). Ids are permanent, because past renders reference them.
- Video format: **1080×1920, 30 fps**, H.264 MP4.

Composition rules (these are what keep the preview and the render identical):

- Photos arrive **only through props** as `photos: string[]` (URLs). Templates never fetch manifests, list folders or call APIs.
- All motion is driven by `useCurrentFrame()`. No CSS transitions or animations, no `setTimeout`, no `Math.random()` (use Remotion's `random(seed)`).
- Use Remotion's `<Img>`, never a raw `<img>`, so rendering waits for images to load.
- Fonts are loaded with `@remotion/google-fonts` or local font files, never from a CSS `@import` alone.
- Duration depends only on the photo count, through the registry function.
- Never ship a reference reel's own photos, music or branding. Demo previews use photos the user owns.
- Use **only CSS the web renderer supports** (https://www.remotion.dev/docs/client-side-rendering/limitations): e.g. `transform` (translate/scale/rotate), `clip-path` with `inset()`/`polygon()`/`circle()`/`ellipse()`/`path()`, `object-fit`, `object-position`, `border-radius`, `overflow`, flex/grid, opacity, linear gradients. **Not supported:** `backdrop-filter`, 3D (`perspective`, `preserve-3d`), `writing-mode`, CSS filters in Safari. Anything not on that page counts as unsupported.

---

# 8. Privacy and data

**v1 has no database and stores nothing.** Photos and the rendered video exist only in the user's browser.

Privacy promise (shown to users in `src/components/site/privacy-note.tsx` and the trust row):

- "Your photos never leave your device. Your video is made right in your browser. Nothing is uploaded or saved in our database."
- The promise must stay true. **Any feature that uploads photos (e.g. paid server rendering) must change this text first**, in the same change.
- **Images are never stored in a database**, now or later. A future database stores only references and status, never image bytes, base64 or blobs.
- Disclosure: `@remotion/web-renderer` always sends a small telemetry event to Remotion (domain, success/failure, the visitor's IP; no media). The privacy policy must mention this.

---

# 9. Limits (central constants in `src/lib/limits.ts`)

| Limit | Default |
|---|---|
| Photo types | jpg, jpeg, png, webp |
| Max size per photo (before resizing) | 15 MB |
| Client-side resize | longest side ≤ 2160 px |
| Photos per video | from the template's `minPhotos` / `maxPhotos` (hard cap 12) |

Render-per-day limits only matter once rendering costs money (paid tier). Change limits only in `src/lib/limits.ts`.

---

# 10. Pages

- `/`: landing + gallery (`?category=` filter, read inside `<Suspense>`)
- `/templates`: redirects to `/#templates`
- `/templates/[id]`: editor, preview, Download, and a server-rendered "About this template" section (specs, steps, FAQ)
- `/about`, `/privacy`: text pages. The privacy page must stay true (section 8).
- `/llms.txt`, `/llms-full.txt`: plain-text summaries for AI crawlers, built from the catalog (`src/lib/llms.ts`)

v1 has **no API routes**. The `llms.txt` route handlers are the one exception: static text built at build time, with no input and no request-time work. SEO copy (definition, FAQs) lives once in `src/lib/seo.ts`, so the visible text and the JSON-LD never disagree.

---

# 11. Security

- No secrets exist in v1. `"free-license"` is not a secret.
- Never add network calls that send photos or videos anywhere (privacy promise, section 8).
- Before rendering, always call `canRenderMediaOnWeb()` and show a friendly message when the browser can't encode.
- Lock photo editing while a render runs, and unlock it on close or cancel.

---

# 12. Code standards

- TypeScript everywhere. No `any`. Explicit return types on server modules.
- Small functions. Typed results, e.g. `{ ok: true, data } | { ok: false, error }`, for server modules.
- `"use client"` only where needed (the editor, the Player, the upload widget). Pages are server components by default.
- Server-only modules start with `import "server-only"`.
- No unrelated refactors, no speculative abstractions, no unrequested features.
- Revoke object URLs when photos are removed or the editor resets (the store already does this).

Common traps:

- `@remotion/player` and `@remotion/web-renderer` must run in client components. Import compositions from `src/remotion/`, never from `D:\habib-motiongraphics`.
- The Player reads the clock while rendering, so it's mounted only in the browser (`useIsBrowser` in `template-player.tsx`), never during prerendering.
- Rendering slows down when the tab is in the background. The dialog tells users to keep the tab open.
- An aborted `renderMediaOnWeb` may settle late or not at all. Never rely on its promise to unlock the UI; unlock on dialog close.
- In `next dev`, React Strict Mode makes Remotion's `<Img>` log `EncodingError: The source image cannot be decoded`. It's dev-only and harmless; production has none.
- The web renderer (4.0.537) draws `radial-gradient(circle at …)` as black, and draws no CSS `border` on an element that clips a photo with `overflow: hidden`. Use linear gradients, and build frames from a coloured box with the photo inset inside it.
- Large phone photos (10 MB+) make previews slow. Resize on the client before using them. HEIC isn't supported in v1, so show a clear error.

---

# 13. Checks

Scripts (run from the project root):

- `npm run typecheck`: `tsc --noEmit`
- `npm run lint`: ESLint
- `npm run build`: production build. Run it when routes, config, server modules or templates changed.
- `npm run dev`: dev server at http://localhost:3000

After every implementation, run `typecheck` and `lint` at minimum, and `build` when the change could affect it. Report the real output. **Never claim a check passed without running it.**

For template work, also scrub the preview to the start, middle, each transition and the last frame, with 1, the minimum and the maximum number of photos, plus portrait and landscape photos.

For template and render work, do a **real in-browser render** end to end (headless Chrome over CDP: add photos, click Download, wait for the file) and confirm with `ffprobe` that the MP4 is H.264, 1080×1920, 30 fps, with the expected frame count and duration.

---

# 14. When in doubt

1. Keep it small.
2. Use the relevant skill or docs.
3. Keep the preview and the render as one composition.
4. Keep photos on the user's device; never upload them in v1.
5. Match the provided UI exactly; don't invent design.
6. Ask one focused question.
7. Save a prompt, get approval, then implement.
8. Run the checks and share exact test steps.

---

# 15. Later: paid tier (not in v1)

Only after the free version has traffic and reviews. Confirm each piece with `/architect` before building.

- **Clerk** for auth (no users table; identity comes from Clerk).
- **Fast server rendering for paid users** with **Remotion Lambda** on AWS and an S3 bucket (private, lifecycle auto-delete after 7 days). Same compositions; the free tier keeps in-browser rendering.
- **Supabase Postgres** (database only, server-side service role) for a `renders` table: `id`, `clerk_user_id`, `template_id`, `photo_keys` (storage keys only), `status`, `progress`, `lambda_render_id`, `output_key`, `error`, timestamps. **Never image bytes.**
- Route handlers stay thin (auth, Zod validation, then call `src/server/*` modules marked `import "server-only"`). Planned routes: `POST /api/uploads`, `POST /api/renders`, `GET /api/renders/[id]`, `GET /api/renders`.
- Secrets (Clerk secret, AWS keys, Supabase service role key) stay server-side. Keep `.env.example` in sync.
- Render limits per user and per day, to protect the AWS bill.
- **Stripe** for payments, and a commercial Vercel plan.
- When uploads start, **update the privacy note first** (section 8): uploads happen only for server rendering, and files are deleted automatically.
