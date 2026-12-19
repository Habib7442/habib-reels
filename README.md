# Templatebook

Turn your photos into a ready-to-post vertical video (1080×1920) with motion templates. Live at [templatebook.site](https://www.templatebook.site). Repo name: `habib-reels`.

- Pick a template, add photos, and the preview plays instantly in the browser.
- **Download** renders the MP4 right in the browser with Remotion's web renderer: no upload, no server, free.
- Photos never leave the user's device.

## Stack
Next.js 16 · React 19 · Tailwind CSS 4 · shadcn/ui · Zustand · Remotion 4.0.537 (`@remotion/player`, `@remotion/web-renderer`)

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```

Checks: `npm run typecheck`, `npm run lint`, `npm run build`.

## Project guide
Rules for contributors and AI agents live in [AGENTS.md](AGENTS.md). Feature plans are in [`prompts/`](prompts/).

Made by [Habib Tanwir](https://www.habibtanwir.com/).
