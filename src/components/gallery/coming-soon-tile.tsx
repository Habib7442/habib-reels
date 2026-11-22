import { Clapperboard } from "lucide-react";

/** Quiet placeholder while the catalog is small; each real template replaces one. */
export function ComingSoonTile({ className = "flex" }: { className?: string }) {
  return (
    <li aria-label="New template coming soon" className={`flex-col gap-2 ${className}`}>
      <div className="flex aspect-[9/16] flex-col items-center justify-center gap-2 rounded-[10px] border border-border bg-white px-6 text-center">
        <Clapperboard className="size-6 text-muted-foreground/70" aria-hidden />
        <p className="text-sm font-medium text-muted-foreground">Coming soon</p>
        <p className="text-xs text-muted-foreground/70">New templates are added regularly</p>
      </div>
    </li>
  );
}
