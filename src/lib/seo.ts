import type { Metadata } from "next";

/** Single source of truth for SEO (prompts/seo.md). Every page builds its metadata from here. */

/** The brand name and domain live only here (prompts/rename-templatebook.md). */
// www is the primary domain in Vercel (templatebook.site redirects to it), so canonical URLs use www.
export const SITE_URL = "https://www.templatebook.site";
export const SITE_NAME = "Templatebook";
/** "templatebook.site", shown on share images (without www, it reads cleaner) */
export const SITE_DOMAIN = new URL(SITE_URL).host.replace(/^www\./, "");
/** The brand's Instagram account (prompts/instagram-link.md). Also listed as `sameAs` in the Organization schema. */
export const INSTAGRAM_URL = "https://www.instagram.com/templatebook.site/";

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
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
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
  verification: verificationMetadata(),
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
    author: { "@id": `${SITE_URL}/#organization` },
  };
}

// --- GEO / AEO (prompts/seo-geo-aeo.md) ---------------------------------------------------------

/** One quotable sentence that says what the site is. Shown under the home H1 and used in llms.txt. */
export const DEFINITION = `${SITE_NAME} is a free online reel maker: pick a motion template, add your photos and download a 1080×1920 MP4 for Instagram Reels, YouTube Shorts or TikTok, with no sign-up, no watermark and nothing uploaded.`;

export type FaqItem = { q: string; a: string };

/** Home page FAQ. The visible FAQ and the FAQPage schema both read this, so they never disagree. */
export const HOME_FAQ: FaqItem[] = [
  {
    q: `Is ${SITE_NAME} free?`,
    a: "Yes. Every template is free to use and download, with no sign-up and no watermark on your video.",
  },
  {
    q: "Do I need an account?",
    a: "No. Open a template, add your photos and download. There's nothing to sign up for.",
  },
  {
    q: "Are my photos uploaded anywhere?",
    a: "No. Your photos stay on your device. The preview and the final video are both made inside your browser, and nothing is uploaded or saved on our servers.",
  },
  {
    q: "What video size and format do I get?",
    a: "An MP4 (H.264) at 1080×1920 pixels, the 9:16 vertical size used by Instagram Reels, YouTube Shorts and TikTok, at 30 frames per second.",
  },
  {
    q: "Can I add music?",
    a: "Videos are silent on purpose, so you can add trending audio inside Instagram, TikTok or YouTube when you post.",
  },
  {
    q: "How many photos can I use?",
    a: "Between 3 and 12, depending on the template. JPG, PNG and WebP photos up to 15 MB work. iPhone HEIC photos aren't supported yet.",
  },
  {
    q: "Which browsers work?",
    a: `The preview works in any modern browser. Downloading needs a browser that can encode video, such as recent Chrome, Edge or Firefox. If yours can't, ${SITE_NAME} tells you before it starts.`,
  },
  {
    q: "How long does it take to make the video?",
    a: "Usually under a minute on a recent computer. Keep the tab open while it's being made; background tabs are slower.",
  },
];

/** The three steps, shared by "How it works" and the HowTo schema. */
export const HOW_TO_STEPS: { name: string; text: string }[] = [
  { name: "Pick a template", text: "Choose a motion style you like from the template gallery." },
  { name: "Add your photos", text: "Drop in your photos. The preview plays instantly, and you can reorder or remove photos." },
  { name: "Download", text: "Click Download to get a 1080×1920 MP4, ready to post as a Reel, Short or TikTok." },
];

/** Square brand image for Organization.logo (Google wants a raster image, at least 112×112). */
const LOGO_URL = abs("/apple-icon.png");

/** Site-wide: who runs the site. Rendered in the root layout. */
export function organizationJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: LOGO_URL,
    description: DEFINITION,
    sameAs: [INSTAGRAM_URL],
  };
}

/** Site-wide: the website itself. Rendered in the root layout. */
export function websiteJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function faqJsonLd(items: FaqItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

export function howToJsonLd({
  name,
  description,
  steps,
  totalTime,
}: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
  /** ISO 8601 duration, e.g. "PT2M" */
  totalTime?: string;
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    ...(totalTime ? { totalTime } : {}),
    estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
    step: steps.map((s, i) => ({ "@type": "HowToStep", position: i + 1, name: s.name, text: s.text })),
  };
}

/** Breadcrumbs from [name, path] pairs, e.g. [["Home", "/"], ["Polaroid Stack", "/templates/t02-polaroid-stack"]]. */
export function breadcrumbJsonLd(items: [name: string, path: string][]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: abs(path),
    })),
  };
}

/** Search engine verification tokens (public by design). Empty env vars print nothing. */
export function verificationMetadata(): Metadata["verification"] {
  const google = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim();
  const bing = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim();
  if (!google && !bing) return undefined;
  return {
    ...(google ? { google } : {}),
    ...(bing ? { other: { "msvalidate.01": bing } } : {}),
  };
}
