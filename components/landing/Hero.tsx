import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import RatingMark from "@/components/landing/RatingMark";

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="px-5 py-12 sm:px-7 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2 lg:gap-10 xl:gap-12">
        <div className="max-w-xl">
          <h1
            id="hero-title"
            className="text-3xl font-semibold leading-[1.08] tracking-[-0.04em] text-mm-ink sm:text-5xl lg:text-[2.8rem] xl:text-[3.55rem]"
          >
            <span className="block">Find the right mentor.</span>
            <span className="block">Learn in real time.</span>
          </h1>
          <p className="mt-5 max-w-[52ch] text-base leading-7 text-mm-body sm:text-lg">
            Search peers by skill and rating, send a request with context, then
            keep learning in chat or video.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              asChild
              className="h-12 rounded-xl bg-mm-primary px-5 text-sm font-semibold text-mm-primary-ink shadow-none hover:bg-mm-primary-hover active:bg-mm-primary-active focus-visible:ring-2 focus-visible:ring-mm-primary/50"
            >
              <Link href="/sign-up">Get started</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              className="h-12 rounded-xl border-mm-border-strong bg-transparent px-5 text-sm font-medium text-mm-ink shadow-none hover:bg-mm-active hover:text-mm-ink focus-visible:ring-2 focus-visible:ring-mm-primary/50"
            >
              <Link href="#how-it-works">See how it works</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-mm-muted">
            For people who want to learn and people ready to share what they know.
          </p>
        </div>

        <div className="min-w-0">
          <Card
            role="group"
            aria-label="Illustrative MentorMatch workspace preview"
            className="gap-0 overflow-hidden rounded-2xl border-mm-border bg-mm-surface p-0 text-mm-ink shadow-[0_24px_64px_-32px_rgba(0,0,0,0.75)]"
          >
            <div className="flex items-center justify-between gap-4 border-b border-mm-divider px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">MentorMatch workspace</p>
                <p className="mt-0.5 text-xs text-mm-muted">Illustrative interface</p>
              </div>
              <span className="shrink-0 text-xs text-mm-subtle">Sample content</span>
            </div>

            <div className="p-4 sm:p-5">
              <div className="flex items-start gap-3 sm:gap-4">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg border border-mm-border-strong bg-mm-tile text-xs font-semibold text-mm-accent">
                  PM
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-mm-ink">Peer mentor</p>
                  <p className="mt-1 text-xs text-mm-muted">Skills offered</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="rounded-md border border-mm-border bg-mm-well px-2.5 py-1 text-xs text-mm-body">
                      System design
                    </span>
                    <span className="rounded-md border border-mm-border bg-mm-well px-2.5 py-1 text-xs text-mm-body">
                      Go
                    </span>
                  </div>
                  <div className="mt-3 flex items-center gap-2 text-xs text-mm-muted">
                    <RatingMark />
                    <span>Ratings and reviews</span>
                  </div>
                </div>
                <span className="hidden shrink-0 text-xs text-mm-subtle sm:inline">
                  Profile
                </span>
              </div>
            </div>

            <div className="grid border-t border-mm-divider sm:grid-cols-2">
              <div className="border-b border-mm-divider p-4 sm:border-b-0 sm:border-r sm:p-5">
                <p className="text-xs font-medium text-mm-muted">Request status</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Badge className="rounded-md border border-mm-pending-border bg-mm-pending-bg px-2.5 py-1 text-xs font-medium text-mm-pending-text">
                    Pending
                  </Badge>
                  <Badge className="rounded-md border border-mm-accepted-border bg-mm-accepted-bg px-2.5 py-1 text-xs font-medium text-mm-accepted-text">
                    Accepted
                  </Badge>
                </div>
                <p className="mt-2 text-xs leading-5 text-mm-muted">
                  Each request carries its own status.
                </p>
              </div>

              <div className="p-4 sm:p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs font-medium text-mm-muted">Video session</p>
                  <Badge className="rounded-md border border-mm-cyan/30 bg-mm-live-bg px-2 py-1 text-xs font-medium text-mm-cyan">
                    <span className="h-1.5 w-1.5 rounded-full bg-mm-cyan" aria-hidden="true" />
                    Live
                  </Badge>
                </div>
                <div className="mt-3 flex items-baseline gap-2">
                  <span className="font-mono text-2xl font-medium tabular-nums text-mm-ink">
                    18:42
                  </span>
                  <span className="text-xs text-mm-muted">sample call timer</span>
                </div>
                <p className="mt-2 text-xs text-mm-body">Screen sharing available</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
