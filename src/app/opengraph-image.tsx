import { Highlight, OG_SIZE, renderOgCard } from "@/lib/og-card";
import { catalog } from "@/remotion/catalog";
import { SITE_NAME } from "@/lib/seo";

export const alt = `${SITE_NAME}: turn your photos into a reel in a minute. Free, made in your browser.`;
export const size = OG_SIZE;
export const contentType = "image/png";

/** Home share card, generated once at build time. */
export default async function Image() {
  return renderOgCard({
    headline: (
      <>
        <span>Turn your photos into a reel</span>
        <Highlight>in a minute.</Highlight>
      </>
    ),
    subtitle: "Free · No sign-up · Your photos never leave your device",
    photos: catalog[0].demoPhotos,
  });
}
