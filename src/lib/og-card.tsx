// Shared 1200×630 Open Graph card (home + template pages). Runs at build time only (static images).
// Satori rules: every element with more than one child needs display:flex; images as data URIs.
// Sync reads on purpose: with Cache Components, async fs calls stop prerendering and would make these
// images render on every request (node_modules/next/dist/docs/01-app/01-getting-started/15-route-handlers.md).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import { ImageResponse } from "next/og";
import { SITE_DOMAIN, SITE_NAME } from "@/lib/seo";

export const OG_SIZE = { width: 1200, height: 630 };

const INK = "#141414";
const CREAM = "#F4F2EC";
const MUTED = "#5f5d58";
const LEMON = "#F2F25A";
const GREEN = "#1DA75A";

const fontFile = (w: 500 | 700): Buffer =>
  readFileSync(join(process.cwd(), `src/assets/fonts/plus-jakarta-sans-latin-${w}-normal.woff`));

/** "/assets/x.jpg" (public path) → data URI */
const publicDataUri = (publicPath: string, mime: string): string =>
  `data:${mime};base64,${readFileSync(join(process.cwd(), "public", publicPath)).toString("base64")}`;

type Card = {
  /** small label above the headline, e.g. "Template" */
  eyebrow?: string;
  headline: ReactNode;
  subtitle: string;
  /** public paths of up to 4 photos shown in the phone */
  photos: string[];
};

const FALLBACK_OG_PHOTOS = [1, 2, 3, 4].map((n) => `/assets/templates/t01-summer-grid/0${n}.jpg`);

const mimeFor = (path: string): string | null => {
  if (path.endsWith(".png")) return "image/png";
  if (path.endsWith(".jpg") || path.endsWith(".jpeg")) return "image/jpeg";
  return null;
};

export function renderOgCard({ eyebrow, headline, subtitle, photos }: Card): ImageResponse {
  const medium = fontFile(500);
  const bold = fontFile(700);
  const logo = publicDataUri("/logo.svg", "image/svg+xml");
  // Satori (next/og) only supports PNG/JPEG/GIF/SVG, not WebP; fall back to JPEG demo photos for OG cards.
  const supported = photos.filter((p) => mimeFor(p) !== null);
  const ogPhotos = (supported.length > 0 ? supported : FALLBACK_OG_PHOTOS).slice(0, 4);
  const photoUris = ogPhotos.map((p) => publicDataUri(p, mimeFor(p) ?? "image/jpeg"));

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: CREAM,
          fontFamily: "Jakarta",
          padding: "56px 64px",
          position: "relative",
        }}
      >
        {/* left: brand + text */}
        <div style={{ display: "flex", flexDirection: "column", width: 640, justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img> */}
            <img src={logo} width={52} height={52} alt="" />
            <div style={{ fontSize: 38, fontWeight: 700, color: INK, letterSpacing: -1 }}>{SITE_NAME}</div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            {eyebrow ? (
              <div style={{ display: "flex", fontSize: 24, fontWeight: 500, color: GREEN }}>{eyebrow}</div>
            ) : null}
            <div style={{ display: "flex", flexWrap: "wrap", fontSize: 68, fontWeight: 700, color: INK, lineHeight: 1.06, letterSpacing: -2.5 }}>
              {headline}
            </div>
            <div style={{ display: "flex", fontSize: 26, fontWeight: 500, color: MUTED, lineHeight: 1.4 }}>{subtitle}</div>
          </div>

          <div style={{ display: "flex", fontSize: 22, fontWeight: 500, color: MUTED }}>{SITE_DOMAIN}</div>
        </div>

        {/* right: phone with a 2×2 photo grid */}
        <div style={{ display: "flex", flex: 1, alignItems: "center", justifyContent: "center" }}>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              width: 300,
              height: 533,
              padding: 8,
              gap: 4,
              background: INK,
              borderRadius: 32,
              transform: "rotate(4deg)",
            }}
          >
            {photoUris.map((src, i) => (
              // eslint-disable-next-line @next/next/no-img-element -- Satori renders plain <img>
              <img
                key={i}
                src={src}
                alt=""
                width={140}
                height={256}
                style={{
                  objectFit: "cover",
                  objectPosition: "50% 30%",
                  borderTopLeftRadius: i === 0 ? 24 : 0,
                  borderTopRightRadius: i === 1 ? 24 : 0,
                  borderBottomLeftRadius: i === 2 ? 24 : 0,
                  borderBottomRightRadius: i === 3 ? 24 : 0,
                }}
              />
            ))}
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Jakarta", data: medium, weight: 500, style: "normal" },
        { name: "Jakarta", data: bold, weight: 700, style: "normal" },
      ],
    },
  );
}

/** Lemon highlight behind words, matching the site headline. */
export function Highlight({ children }: { children: string }) {
  return (
    <span style={{ display: "flex", background: LEMON, padding: "0 10px", borderRadius: 10, marginLeft: 4 }}>{children}</span>
  );
}
