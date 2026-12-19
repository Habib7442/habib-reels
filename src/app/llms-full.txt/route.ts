import { llmsFullTxt } from "@/lib/llms";

/** Static text file built at build time (no input, no request-time work). AGENTS.md §10 allows it. */
export function GET(): Response {
  return new Response(llmsFullTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
