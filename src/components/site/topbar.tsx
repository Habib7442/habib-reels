import Link from "next/link";
import { cn } from "cn";
import { categories, catalog } from "@/remotion/catalog";
import { Logo } from "./logo";
import { pill } from "./pill";

const FIRST_TEMPLATE = `/templates/${catalog[0].id}`;

function CategoryPills({ active }: { active: string | null }) {
  const items = [{ label: "All", href: "/", on: active === null }].concat(
    categories.map((c) => ({ label: c, href: `/?category=${encodeURIComponent(c)}`, on: active === c })),
  );
  return (
    <ul className="no-scrollbar flex items-center gap-1 overflow-x-auto">
      {items.map((it) => (
        <li key={it.label}>
          <Link
            href={it.href}
            aria-current={it.on ? "page" : undefined}
            className={cn(
              "inline-flex h-8 items-center rounded-full px-3.5 text-sm font-medium whitespace-nowrap outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
              it.on ? "bg-primary text-primary-foreground" : "text-ink hover:bg-muted",
            )}
          >
            {it.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Sticky full-width bar: logo, category pills, How it works, Make a video (layout from vibrant.design). */
export function Topbar({ active }: { active: string | null }) {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-8 px-4 sm:px-6">
        <Logo />
        <nav aria-label="Template categories" className="hidden min-w-0 flex-1 lg:block">
          <CategoryPills active={active} />
        </nav>
        <div className="ml-auto flex items-center gap-6">
          <Link href="/#how-it-works" className="hidden text-sm font-medium text-ink hover:text-primary sm:block">
            How it works
          </Link>
          <Link href={FIRST_TEMPLATE} className={pill({ tone: "ink", size: "md", className: "h-9 px-4 text-sm" })}>
            Make a video
          </Link>
        </div>
      </div>
      <nav aria-label="Template categories" className="mx-auto max-w-[1400px] px-4 pb-3 sm:px-6 lg:hidden">
        <CategoryPills active={active} />
      </nav>
    </header>
  );
}
