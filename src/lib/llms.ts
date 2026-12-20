import { DEFINITION, HOME_FAQ, INSTAGRAM_URL, HOW_TO_STEPS, SITE_NAME, abs } from "@/lib/seo";
import { templateFaq, templateSummary } from "@/components/templates/template-about";
import { LIMITS } from "@/lib/limits";
import { VIDEO, catalog } from "@/remotion/catalog";
import { videoLengthLabel } from "@/remotion/durations";

/** Plain-text summaries for AI crawlers (llmstxt.org), built from the catalog at build time. */

const facts = (): string[] => [
  "- Price: free. No sign-up, no account, no watermark.",
  `- Output: MP4 (H.264), ${VIDEO.width}×${VIDEO.height} (9:16 vertical), ${VIDEO.fps} fps, silent (add music in the app you post to).`,
  `- Photos: JPG, PNG or WebP up to ${LIMITS.maxPhotoBytes / 1024 / 1024} MB each; 3–${LIMITS.hardMaxPhotos} per video depending on the template. HEIC is not supported yet.`,
  "- Privacy: the preview and the video are made in the browser. Photos are never uploaded or stored.",
  "- Works in: any modern browser for the preview; downloading needs a browser that can encode video (recent Chrome, Edge or Firefox).",
];

export function llmsTxt(): string {
  return [
    `# ${SITE_NAME}`,
    "",
    `> ${DEFINITION}`,
    "",
    ...facts(),
    "",
    "## Templates",
    "",
    ...catalog.map(
      (t) =>
        `- [${t.name}](${abs(`/templates/${t.id}`)}): ${t.description} ${t.minPhotos}–${t.maxPhotos} photos, ${videoLengthLabel(t)}. Best for ${t.bestFor}.`,
    ),
    "",
    "## Pages",
    "",
    `- [Home and template gallery](${abs("/")}): all templates, how it works and FAQ`,
    `- [About](${abs("/about")}): who makes ${SITE_NAME} and how it works`,
    `- [Privacy policy](${abs("/privacy")}): what data does and doesn't leave the device`,
    `- [Instagram](${INSTAGRAM_URL}): new templates and example videos`,
    "",
    "## Optional",
    "",
    `- [Full text for AI tools](${abs("/llms-full.txt")}): every template, step and answer in one file`,
    "",
  ].join("\n");
}

export function llmsFullTxt(): string {
  const qa = (items: { q: string; a: string }[]): string[] => items.flatMap((it) => [`### ${it.q}`, "", it.a, ""]);
  return [
    `# ${SITE_NAME}`,
    "",
    `> ${DEFINITION}`,
    "",
    `Website: ${abs("/")}`,
    "",
    "## Key facts",
    "",
    ...facts(),
    "",
    "## How it works",
    "",
    ...HOW_TO_STEPS.map((s, i) => `${i + 1}. ${s.name}: ${s.text}`),
    "",
    "## Frequently asked questions",
    "",
    ...qa(HOME_FAQ),
    "## Templates",
    "",
    ...catalog.flatMap((t) => [
      `### ${t.name}`,
      "",
      `URL: ${abs(`/templates/${t.id}`)}`,
      `Category: ${t.category}`,
      `Photos: ${t.minPhotos}–${t.maxPhotos}`,
      `Video length: ${videoLengthLabel(t)}`,
      "",
      templateSummary(t),
      "",
      ...templateFaq(t).flatMap((it) => [`Q: ${it.q}`, `A: ${it.a}`, ""]),
    ]),
  ].join("\n");
}
