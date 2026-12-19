import type { Metadata } from "next";
import { Footer } from "@/components/site/footer";
import { JsonLd } from "@/components/site/json-ld";
import { PageHeader, Prose } from "@/components/site/page-header";
import { SITE_NAME, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

/** Must stay true (AGENTS.md §8). Any feature that uploads photos changes this page and the privacy note first. */
const UPDATED = "2026-12-19";

export const metadata: Metadata = pageMetadata({
  title: "Privacy policy",
  description: `${SITE_NAME} makes your video in your browser. Your photos are never uploaded or stored. Here is exactly what data does and doesn't leave your device.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([["Home", "/"], ["Privacy", "/privacy"]])} />
      <PageHeader />
      <main className="flex-1">
        <Prose>
          <h1>Privacy policy</h1>
          <p>
            Last updated: <time dateTime={UPDATED}>19 December 2026</time>
          </p>

          <h2>The short version</h2>
          <p>
            Your photos never leave your device. Your video is made right in your browser. Nothing is uploaded or saved in
            our database, and there is no account to create.
          </p>

          <h2>Your photos and videos</h2>
          <ul>
            <li>Photos you add are read by your browser and kept only in that browser tab&apos;s memory.</li>
            <li>The live preview and the final MP4 are both made on your device. No photo or video is sent to us or anyone else.</li>
            <li>When you close or reload the tab, the photos are gone. We have no copy.</li>
          </ul>

          <h2>Rendering telemetry (Remotion)</h2>
          <p>
            {SITE_NAME} makes videos with Remotion&apos;s in-browser renderer. Each time a video is made, the renderer sends a
            small usage event to Remotion (remotion.pro) with the website&apos;s domain, whether the render succeeded and a
            random event ID. Like any web request, it also reveals your IP address to Remotion. It contains no photos, no
            video and nothing from your files. See <a href="https://remotion.dev/license">Remotion&apos;s license</a> for why
            it exists.
          </p>

          <h2>Hosting</h2>
          <p>
            The website is hosted on Vercel. Like every web host, Vercel processes standard request data (such as your IP
            address, browser type and the pages you open) to deliver the site and keep it secure, and keeps short-lived
            logs. See <a href="https://vercel.com/legal/privacy-policy">Vercel&apos;s privacy policy</a>.
          </p>

          <h2>Cookies, analytics and ads</h2>
          <p>{SITE_NAME} sets no cookies and uses no analytics, advertising or tracking scripts.</p>

          <h2>Changes</h2>
          <p>
            If a future feature ever needs to upload files (for example optional faster rendering on a server), this page
            and the privacy note on the site will be updated before that feature goes live, and it will be clearly
            optional.
          </p>
        </Prose>
      </main>
      <Footer />
    </>
  );
}
