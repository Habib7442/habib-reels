import { ShieldCheck } from "lucide-react";
import { cn } from "cn";

/**
 * Privacy promise. The wording must stay true (AGENTS.md §11):
 * v1 previews AND renders in the browser, so photos never leave the device and nothing is stored.
 * If a feature ever uploads photos (e.g. paid server rendering), this note must change first.
 */
export function PrivacyNote({ compact = false, className }: { compact?: boolean; className?: string }) {
  return (
    <aside
      aria-label="Privacy"
      className={cn(
        "flex gap-3 rounded-xl border border-primary/20 bg-primary/8",
        compact ? "items-center px-3.5 py-3" : "items-start p-4",
        className,
      )}
    >
      <ShieldCheck className={cn("shrink-0 text-primary", compact ? "size-5" : "mt-0.5 size-5")} aria-hidden />
      <p className={cn("leading-snug text-muted-foreground", compact ? "text-[13px]" : "text-sm")}>
        {compact ? null : <span className="mb-0.5 block font-semibold text-ink">Your photos never leave your device. </span>}
        Your video is made right in your browser.{" "}
        <strong className="font-semibold text-ink">Nothing is uploaded or saved in our database.</strong>
      </p>
    </aside>
  );
}
