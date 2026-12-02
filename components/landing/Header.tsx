"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { Button } from "@/components/ui/button";

const navigation = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#features", label: "Features" },
  { href: "#under-the-hood", label: "Under the hood" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const reduceMotion = useReducedMotion() === true;
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-50 border-b border-mm-divider bg-mm-canvas/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-7 lg:px-8">
        <Link
          href="#top"
          aria-label="MentorMatch home"
          className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mm-accent"
        >
          <span className="grid h-9 w-9 place-items-center rounded-lg border border-mm-border-strong bg-mm-tile text-sm font-semibold text-mm-accent transition-colors hover:border-mm-primary">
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
            className="hidden min-h-11 items-center rounded-lg px-2.5 text-sm font-medium text-mm-body underline-offset-4 transition-colors hover:text-mm-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mm-accent sm:inline-flex"
          >
            Sign in
          </Link>
          <Button
            asChild
            className="h-11 rounded-xl bg-mm-primary px-3.5 text-sm font-semibold text-mm-primary-ink shadow-none transition-colors hover:bg-mm-primary-hover active:bg-mm-primary-active focus-visible:ring-2 focus-visible:ring-mm-primary/50 sm:px-4"
          >
            <Link href="/sign-up">Get started</Link>
          </Button>
          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="landing-mobile-nav"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-mm-border-strong bg-mm-surface text-mm-ink transition-colors hover:bg-mm-active md:hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mm-accent"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="landing-mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-mm-divider bg-mm-section px-5 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-mm-body transition-colors hover:bg-mm-active hover:text-mm-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-mm-accent"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/sign-in"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-mm-accent transition-colors hover:bg-mm-active focus-visible:outline focus-visible:outline-2 focus-visible:outline-mm-accent sm:hidden"
            >
              Sign in
            </Link>
          </div>
        </nav>
      )}

      {/* Scroll progress hairline */}
      <motion.div
        aria-hidden="true"
        className="h-[2px] w-full origin-left bg-mm-primary"
        style={reduceMotion ? { scaleX: 0 } : { scaleX }}
      />
    </header>
  );
}
