"use client";

import { Shuffle } from "lucide-react";
import { useRouter } from "next/navigation";
import { pill } from "@/components/site/pill";

/** Opens a random template. Randomness happens on click only, so rendering stays deterministic. */
export function SurpriseButton({ ids, className }: { ids: string[]; className?: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      title="Open a random template"
      onClick={() => router.push(`/templates/${ids[Math.floor(Math.random() * ids.length)]}`)}
      className={pill({ tone: "white", size: "md", className: `border border-border ${className ?? ""}` })}
    >
      <Shuffle aria-hidden /> Random template
    </button>
  );
}
