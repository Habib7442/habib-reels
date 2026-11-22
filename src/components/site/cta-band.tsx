import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { pill } from "./pill";

/** Final call to action before the footer: quiet ink card, green button. */
export function CtaBand({ href }: { href: string }) {
  return (
    <section className="px-4 pb-16 sm:px-6 sm:pb-20">
      <div className="mx-auto max-w-[1400px] rounded-2xl bg-ink px-6 py-14 text-center sm:px-12 sm:py-20">
        <h2 className="text-[34px] leading-[1.08] font-bold tracking-[-0.045em] text-white sm:text-[52px]">
          Ready to make your reel?
        </h2>
        <p className="mt-3 text-[17px] text-white/65 sm:text-[19px]">Free. No sign-up to try.</p>
        <Link href={href} className={pill({ tone: "green", className: "mt-8 w-full sm:w-auto" })}>
          Make a video <ChevronRight aria-hidden />
        </Link>
      </div>
    </section>
  );
}
