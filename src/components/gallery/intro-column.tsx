import Link from "next/link";
import { Check, ChevronRight } from "lucide-react";
import { pill } from "@/components/site/pill";
import { PrivacyNote } from "@/components/site/privacy-note";
import { catalog } from "@/remotion/catalog";
import { SurpriseButton } from "./surprise-button";

const TRUST = ["Free to use", "No sign-up to try", "HD 1080×1920", "Photos stay on device"];

/** Left column: trust row, headline, subtext, buttons. Sticky on desktop (see page.tsx). */
export function IntroColumn() {
  return (
    <div className="flex flex-col items-start">
      <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-muted-foreground">
        {TRUST.map((t) => (
          <li key={t} className="inline-flex items-center gap-1.5">
            <Check className="size-3.5 text-primary" strokeWidth={2.5} aria-hidden />
            {t}
          </li>
        ))}
      </ul>

      <h1 className="mt-5 text-[36px] leading-[1.06] font-bold tracking-[-0.045em] text-ink sm:text-[44px] lg:text-[40px]">
        Turn your images into a{" "}
        <span className="relative isolate inline-block whitespace-nowrap">
          <svg
            aria-hidden
            className="absolute -inset-x-[4%] top-[18%] -z-10 h-[78%] w-[108%]"
            viewBox="0 0 400 100"
            preserveAspectRatio="none"
          >
            {/* flat hand-drawn highlighter swash */}
            <path d="M8 34 Q4 18 22 16 L380 8 Q398 8 396 26 L392 74 Q390 90 372 90 L24 96 Q6 96 8 80 Z" fill="var(--lemon)" />
          </svg>
          sexy reel.
        </span>
      </h1>
      <p className="mt-4 max-w-[520px] text-base leading-relaxed text-muted-foreground">
        Pick a template, drop in your photos and watch your video play instantly. Download it in HD and post it
        anywhere.
      </p>

      <div className="mt-6 flex w-full flex-col gap-2.5 sm:w-auto sm:flex-row lg:w-full lg:flex-col">
        <SurpriseButton ids={catalog.map((t) => t.id)} className="w-full sm:w-auto lg:w-full" />
        <Link href={`/templates/${catalog[0].id}`} className={pill({ tone: "green", size: "md", className: "w-full sm:w-auto lg:w-full" })}>
          Make a video <ChevronRight aria-hidden />
        </Link>
      </div>

      <PrivacyNote className="mt-5 w-full max-w-[520px] lg:max-w-none" />
    </div>
  );
}
