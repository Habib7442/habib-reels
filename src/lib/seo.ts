import type { Metadata } from "next";

/** Single source of truth for SEO (prompts/seo.md). Every page builds its metadata from here. */

/** The brand name and domain live only here (prompts/rename-templatebook.md). */
// www is the primary domain in Vercel (templatebook.site redirects to it), so canonical URLs use www.
export const SITE_URL = "https://www.templatebook.site";
export const SITE_NAME = "Templatebook";
/** "templatebook.site", shown on share images (without www, it reads cleaner) */
export const SITE_DOMAIN = new URL(SITE_URL).host.replace(/^www\./, "");
export const AUTHOR = { name: "Habib Tanwir", url: "https://www.habibtanwir.com/" } as const;

export const DEFAULT_TITLE = `${SITE_NAME} — Turn your photos into a video, free`;
export const DEFAULT_DESCRIPTION =
  "Pick a template, drop in your photos and get an HD vertical video for Instagram Reels, YouTube Shorts and TikTok. Free, no sign-up, and your photos never leave your device.";

export const KEYWORDS = [
  "photo to video",
  "reel maker",
  "Instagram Reels template",
  "photo slideshow maker",
  "YouTube Shorts maker",
  "TikTok video from photos",
  "free video template",
  "vertical video maker",
];

/** Absolute URL for a site path, e.g. abs("/templates/t01-summer-grid"). */
export const abs = (path: string): string => new URL(path, SITE_URL).toString();

/** Site-wide defaults for the root layout. Page metadata is merged on top. */
export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: `%s · ${SITE_NAME}` },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: KEYWORDS,
  authors: [{ name: AUTHOR.name, url: AUTHOR.url }],
  creator: AUTHOR.name,
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_US",
    url: SITE_URL,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  robots: { index: true, follow: true },
  alternates: { canonical: "/" },
};

type PageSeo = {
  /** Shown in the tab and in Google. `absoluteTitle` skips the "· <site name>" suffix. */
  title: string;
  absoluteTitle?: boolean;
  description: string;
  /** canonical path, e.g. "/" or "/templates/t01-summer-grid" (query strings never belong here) */
  path: string;
};

/**
 * Per-page metadata: title, description, canonical URL, Open Graph and Twitter.
 * Share images come from the `opengraph-image.tsx` file next to each page (Next adds those tags itself).
 */
export function pageMetadata({ title, absoluteTitle = false, description, path }: PageSeo): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} · ${SITE_NAME}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", siteName: SITE_NAME, url: path, title: fullTitle, description },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}

/** schema.org structured data for the home page. No ratings until real reviews exist (prompts/seo.md §7). */
export function webApplicationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: SITE_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    applicationCategory: "MultimediaApplication",
    operatingSystem: "Any (web browser)",
    browserRequirements: "Requires a modern browser with WebCodecs (Chrome, Edge, Firefox, Safari 26+)",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    author: { "@type": "Person", name: AUTHOR.name, url: AUTHOR.url },
  };
}
