import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="px-4 pt-4 pb-8 sm:px-6">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
        <Logo />
        <p>
          Made by{" "}
          <a href="https://www.habibtanwir.com/" className="font-medium text-ink underline-offset-4 hover:underline">
            Habib Tanwir
          </a>
        </p>
      </div>
    </footer>
  );
}
