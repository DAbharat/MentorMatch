import Link from "next/link";

const footerLinks = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
  { href: "/sign-in", label: "Sign in" },
  { href: "/sign-up", label: "Create account" },
];

export default function Footer() {
  return (
    <footer className="border-t border-mm-divider bg-mm-canvas px-5 py-8 sm:px-7 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Link
            href="#top"
            className="inline-flex min-h-11 items-center gap-2.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mm-accent"
          >
            <span className="grid h-8 w-8 place-items-center rounded-lg border border-mm-border-strong bg-mm-tile text-xs font-semibold text-mm-accent">
              MM
            </span>
            <span className="text-sm font-semibold text-mm-ink">MentorMatch</span>
          </Link>
          <p className="mt-2 max-w-sm text-sm leading-6 text-mm-muted">
            Peer skill-sharing for people who want to learn and teach.
          </p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
          {footerLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="inline-flex min-h-11 items-center text-sm text-mm-body underline-offset-4 hover:text-mm-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mm-accent"
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://github.com/DAbharat/MentorMatch"
            className="inline-flex min-h-11 items-center text-sm text-mm-body underline-offset-4 hover:text-mm-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mm-accent"
          >
            GitHub repository
          </a>
        </nav>
      </div>

      <div className="mx-auto mt-6 flex max-w-7xl flex-wrap justify-between gap-2 border-t border-mm-divider pt-4 text-xs text-mm-footer">
        <p>© {new Date().getFullYear()} MentorMatch</p>
        <p>Learn together. Share what you know.</p>
      </div>
    </footer>
  );
}
