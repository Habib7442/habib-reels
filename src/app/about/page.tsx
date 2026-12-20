import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/site/footer";
import { JsonLd } from "@/components/site/json-ld";
import { PageHeader, Prose } from "@/components/site/page-header";
import { DEFINITION, INSTAGRAM_URL, abs, SITE_NAME, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { VIDEO, catalog } from "@/remotion/catalog";

export const metadata: Metadata = pageMetadata({
  title: `About ${SITE_NAME}`,
  description: `Who makes ${SITE_NAME}, why it's free, and how it turns your photos into a vertical video right in your browser without uploading them.`,
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([["Home", "/"], ["About", "/about"]])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: `About ${SITE_NAME}`,
          url: abs("/about"),
          about: { "@id": `${abs("/")}#organization` },
        }}
      />
      <PageHeader />
      <main className="flex-1">
        <Prose>
          <h1>About {SITE_NAME}</h1>
          <p>{DEFINITION}</p>

          <h2>Why it exists</h2>
          <p>
            Making a good-looking reel from a few photos usually means learning a video editor, signing up for an app, or
            paying to remove a watermark. {SITE_NAME} skips all of that. You pick a motion template, add your photos and
            get a finished video you can post straight away.
          </p>

          <h2>How it works</h2>
          <ul>
            <li>
              There are {catalog.length} templates today, each a short motion design built for {VIDEO.width}×{VIDEO.height}{" "}
              vertical video. Every template plays a live preview with your own photos the moment you add them.
            </li>
            <li>
              When you click Download, the same template is turned into an MP4 (H.264, {VIDEO.fps} fps) by your browser.
              What you see in the preview is exactly what you get.
            </li>
            <li>
              Videos are silent on purpose, so you can add trending audio inside Instagram, TikTok or YouTube.
            </li>
          </ul>

          <h2>Your photos stay with you</h2>
          <p>
            Everything happens on your device. Your photos are never uploaded, and there is no account and no database of
            your images. Read the <Link href="/privacy">privacy policy</Link> for the details.
          </p>

          <h2>Who makes it</h2>
          <p>
            {SITE_NAME} is built and run by an independent developer. It&apos;s free to use. New templates are added over
            time; the <Link href="/#templates">template gallery</Link> always shows the latest.
          </p>
          <p>
            Follow{" "}
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              @templatebook.site on Instagram
            </a>{" "}
            for new templates and examples.
          </p>
        </Prose>
      </main>
      <Footer />
    </>
  );
}
