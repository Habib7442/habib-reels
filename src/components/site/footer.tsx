import Link from "next/link";
import { INSTAGRAM_URL, SITE_NAME } from "@/lib/seo";
import { Logo } from "./logo";

const LINKS = [
  { href: "/#templates", label: "Templates" },
  { href: "/#faq", label: "FAQ" },
  { href: "/about", label: "About" },
  { href: "/privacy", label: "Privacy" },
];

export function Footer() {
  return (
    <footer className="px-4 pt-4 pb-8 sm:px-6">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
        <Logo />
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-1.5">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="font-medium text-ink underline-offset-4 hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline-offset-4 hover:underline"
              >
                Instagram
              </a>
            </li>
          </ul>
        </nav>
        <p>© {SITE_NAME}</p>
      </div>
    </footer>
  );
}
