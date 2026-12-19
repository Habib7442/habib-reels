import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "./logo";

/** Header for simple text pages (About, Privacy): same card as the template page header. */
export function PageHeader() {
  return (
    <header className="px-4 pt-4 sm:px-6 sm:pt-5">
      <div className="mx-auto flex h-16 max-w-[1060px] items-center justify-between rounded-xl bg-white px-4 sm:px-7">
        <Logo />
        <Link href="/#templates" className="inline-flex items-center gap-1.5 text-[15px] font-medium text-ink hover:text-primary">
          <ArrowLeft className="size-4" aria-hidden /> All templates
        </Link>
      </div>
    </header>
  );
}

/** Readable text column for About and Privacy. */
export function Prose({ children }: { children: React.ReactNode }) {
  return (
    <article className="mx-auto w-full max-w-[720px] px-4 pt-10 pb-20 sm:px-6 [&_a]:font-medium [&_a]:text-ink [&_a]:underline [&_a]:underline-offset-4 [&_h1]:text-[36px] [&_h1]:leading-[1.08] [&_h1]:font-bold [&_h1]:tracking-[-0.045em] [&_h1]:text-ink sm:[&_h1]:text-[44px] [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-[-0.03em] [&_h2]:text-ink [&_li]:mt-2 [&_p]:mt-4 [&_p]:text-base [&_p]:leading-relaxed [&_p]:text-muted-foreground [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:text-base [&_ul]:leading-relaxed [&_ul]:text-muted-foreground">
      {children}
    </article>
  );
}
