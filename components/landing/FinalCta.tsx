"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-title"
      className="px-5 pb-20 sm:px-7 sm:pb-24 lg:px-8"
    >
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-mm-border-strong bg-mm-surface px-5 py-10 sm:px-8 sm:py-12 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-10">
        {/* Bounded 3D Perspective Horizon Grid SVG */}
        <svg
          aria-hidden="true"
          viewBox="0 0 900 220"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
        >
          <defs>
            <linearGradient id="mm-cta-fade" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8fa654" stopOpacity="0.02" />
              <stop offset="100%" stopColor="#8fa654" stopOpacity="0.28" />
            </linearGradient>
          </defs>
          <path
            d="M 450 20 L 40 220 M 450 20 L 180 220 M 450 20 L 320 220 M 450 20 L 450 220 M 450 20 L 580 220 M 450 20 L 720 220 M 450 20 L 860 220"
            stroke="url(#mm-cta-fade)"
            strokeWidth="1"
          />
          <line x1="0" y1="95" x2="900" y2="95" stroke="#242a1e" />
          <line x1="0" y1="145" x2="900" y2="145" stroke="#242a1e" />
          <line x1="0" y1="190" x2="900" y2="190" stroke="#3c4832" />
        </svg>

        <div className="relative z-10 max-w-2xl">
          <h2
            id="final-cta-title"
            className="text-2xl font-semibold tracking-tight text-mm-ink sm:text-3xl"
          >
            What would you like to learn next?
          </h2>
          <p className="mt-3 text-base leading-7 text-mm-body">
            Find a peer with that skill, send a request, and choose a time to
            meet in chat or video.
          </p>
        </div>

        <div className="relative z-10 mt-6 flex flex-wrap items-center gap-3 lg:mt-0 lg:shrink-0">
          <Button
            asChild
            className="group h-12 rounded-xl bg-mm-primary px-5 text-sm font-semibold text-mm-primary-ink shadow-none transition-colors hover:bg-mm-primary-hover active:bg-mm-primary-active focus-visible:ring-2 focus-visible:ring-mm-primary/50"
          >
            <Link href="/sign-up" className="inline-flex items-center gap-2">
              <span>Create your account</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          </Button>
          <Link
            href="/sign-in"
            className="inline-flex min-h-11 items-center rounded-xl border border-mm-border-strong bg-mm-well px-4 text-sm font-medium text-mm-ink transition-colors hover:bg-mm-active focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mm-accent"
          >
            Sign in
          </Link>
        </div>
      </div>
    </section>
  );
}
