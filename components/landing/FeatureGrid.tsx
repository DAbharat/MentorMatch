import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import RatingMark from "@/components/landing/RatingMark";
import Reveal from "@/components/landing/Reveal";
import SectionHeading from "@/components/landing/SectionHeading";

type FeatureCardProps = {
  title: string;
  description: string;
  className: string;
  children: ReactNode;
  delay: number;
};

function FeatureCard({
  title,
  description,
  className,
  children,
  delay,
}: FeatureCardProps) {
  return (
    <Reveal className={className} delay={delay}>
      <Card className="h-full gap-0 rounded-2xl border-mm-border bg-mm-surface p-5 text-mm-ink shadow-none sm:p-6">
        <h3 className="text-lg font-semibold text-mm-ink">{title}</h3>
        <p className="mt-2 max-w-[60ch] text-sm leading-6 text-mm-muted">
          {description}
        </p>
        <div className="mt-6">{children}</div>
      </Card>
    </Reveal>
  );
}

export default function FeatureGrid() {
  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="scroll-mt-20 bg-mm-section px-5 py-20 sm:px-7 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="features-title"
          title="Tools for the work around a session"
          description="The useful details stay together, from the first search to the follow-up."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
          <FeatureCard
            title="Search by skill and rating"
            description="Find peers who offer the skills you want to learn, then compare their ratings."
            className="md:col-span-7"
            delay={0}
          >
            <div className="rounded-xl border border-mm-border bg-mm-well p-3 sm:p-4">
              <p className="text-xs text-mm-muted">Search mentors</p>
              <div className="mt-3 flex min-h-11 flex-wrap items-center gap-2 rounded-lg border border-mm-border-strong px-3 py-2">
                <span className="text-sm text-mm-body">System design</span>
                <span className="ml-auto text-xs text-mm-subtle">Skill</span>
              </div>
              <div className="mt-3 flex items-center gap-2 text-xs text-mm-muted">
                <RatingMark />
                <span>Ratings and reviews help with discovery</span>
              </div>
            </div>
          </FeatureCard>

          <FeatureCard
            title="Requests with clear status"
            description="Send a custom message and keep each response easy to follow."
            className="md:col-span-5"
            delay={0.04}
          >
            <div className="flex flex-wrap gap-2">
              <Badge className="rounded-md border border-mm-pending-border bg-mm-pending-bg text-mm-pending-text">
                Pending
              </Badge>
              <Badge className="rounded-md border border-mm-accepted-border bg-mm-accepted-bg text-mm-accepted-text">
                Accepted
              </Badge>
              <Badge className="rounded-md border border-mm-rose-border bg-mm-rose-bg text-mm-rose-text">
                Rejected
              </Badge>
            </div>
            <p className="mt-4 text-sm text-mm-muted">
              A status always appears with its label.
            </p>
          </FeatureCard>

          <FeatureCard
            title="Scheduling and reminders"
            description="Propose a session time after a request is accepted. A reminder is sent 15 minutes before it starts."
            className="md:col-span-4"
            delay={0.08}
          >
            <div className="flex items-center justify-between gap-3 border-t border-mm-divider pt-4">
              <span className="text-sm text-mm-body">Session reminder</span>
              <span className="rounded-md border border-mm-pending-border bg-mm-pending-bg px-2.5 py-1.5 text-xs font-medium text-mm-pending-text">
                15 minutes before
              </span>
            </div>
          </FeatureCard>

          <FeatureCard
            title="Chat with delivery and read receipts"
            description="Keep messages and presence in the same place as the mentorship."
            className="md:col-span-4"
            delay={0.12}
          >
            <div className="space-y-3 rounded-xl border border-mm-border bg-mm-well p-3">
              <p className="text-[11px] text-mm-subtle">Example conversation</p>
              <p className="w-fit rounded-lg rounded-tl-sm bg-mm-active px-3 py-2 text-xs text-mm-body">
                I have a question about this function.
              </p>
              <div>
                <p className="ml-auto w-fit rounded-lg rounded-tr-sm bg-mm-tile px-3 py-2 text-xs text-mm-ink">
                  Let&apos;s take a look.
                </p>
                <p className="mt-1 text-right text-xs text-mm-cyan">Read</p>
              </div>
            </div>
          </FeatureCard>

          <FeatureCard
            title="Peer-to-peer video calls"
            description="Meet in the browser, share a screen, and keep the session timer visible."
            className="md:col-span-4"
            delay={0.16}
          >
            <div className="flex min-h-28 flex-col justify-between rounded-xl border border-mm-border bg-mm-well p-4">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm text-mm-body">Live session</span>
                <Badge className="rounded-md border border-mm-cyan/30 bg-mm-live-bg text-mm-cyan">
                  <span className="h-1.5 w-1.5 rounded-full bg-mm-cyan" aria-hidden="true" />
                  Live
                </Badge>
              </div>
              <div className="mt-4 flex items-end justify-between gap-3">
                <span className="font-mono text-lg tabular-nums text-mm-ink">18:42</span>
                <span className="text-xs text-mm-muted">Screen sharing</span>
              </div>
            </div>
          </FeatureCard>

          <FeatureCard
            title="Participation and impact analytics"
            description="Review active minutes for both people and track mentor impact over time."
            className="md:col-span-7"
            delay={0.2}
          >
            <div className="rounded-xl border border-mm-border bg-mm-well p-4">
              <div className="mb-4 flex items-center justify-between gap-3">
                <p className="text-sm font-medium text-mm-body">Active participation</p>
                <span className="text-xs text-mm-subtle">Illustrative chart</span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-2">
                  <p className="text-xs text-mm-muted">Mentee minutes</p>
                  <div className="h-2 rounded-full bg-mm-active">
                    <div className="h-2 w-3/5 rounded-full bg-mm-emerald" />
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-xs text-mm-muted">Mentor minutes</p>
                  <div className="h-2 rounded-full bg-mm-active">
                    <div className="h-2 w-4/5 rounded-full bg-mm-emerald" />
                  </div>
                </div>
              </div>
            </div>
          </FeatureCard>

          <FeatureCard
            title="Ratings and written feedback"
            description="Close the loop with a rating and a review after the session."
            className="md:col-span-5"
            delay={0.24}
          >
            <div className="flex items-center gap-3 rounded-xl border border-mm-border bg-mm-well p-4">
              <RatingMark />
              <div>
                <p className="text-sm font-medium text-mm-body">Peer rating</p>
                <p className="mt-1 text-xs text-mm-muted">Add written feedback after a session</p>
              </div>
            </div>
          </FeatureCard>
        </div>
      </div>
    </section>
  );
}
