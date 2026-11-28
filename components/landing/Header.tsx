import Link from "next/link";
import { Button } from "@/components/ui/button";

const navigation = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#under-the-hood", label: "Under the hood" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-mm-divider bg-mm-canvas/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-7 lg:px-8">
        <Link
          href="#top"
          aria-label="MentorMatch home"
          className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mm-accent"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-mm-border-strong bg-mm-tile text-sm font-semibold text-mm-accent">
            MM
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-mm-ink min-[360px]:inline sm:text-base">
            MentorMatch
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center text-sm text-mm-body underline-offset-4 transition-colors hover:text-mm-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mm-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <Link
            href="/sign-in"
            className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-medium text-mm-body underline-offset-4 transition-colors hover:text-mm-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mm-accent sm:px-3"
          >
            Sign in
          </Link>
          <Button
            asChild
            className="h-11 rounded-xl bg-mm-primary px-3 text-sm font-semibold text-mm-primary-ink shadow-none hover:bg-mm-primary-hover active:bg-mm-primary-active focus-visible:ring-2 focus-visible:ring-mm-primary/50 sm:px-4"
          >
            <Link href="/sign-up">Get started</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
