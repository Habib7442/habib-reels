import { Highlight, OG_SIZE, renderOgCard } from "@/lib/og-card";
import { catalog } from "@/remotion/catalog";
import { SITE_NAME } from "@/lib/seo";

export const alt = `${SITE_NAME}: turn your images into a sexy reel. Free, made in your browser.`;
export const size = OG_SIZE;
export const contentType = "image/png";

/** Home share card, generated once at build time. */
export default async function Image() {
  return renderOgCard({
    headline: (
      <>
        <span>Turn your images into a</span>
        <Highlight>sexy reel.</Highlight>
      </>
    ),
    subtitle: "Free · No sign-up · Your photos never leave your device",
    photos: catalog[0].demoPhotos,
  });
}
