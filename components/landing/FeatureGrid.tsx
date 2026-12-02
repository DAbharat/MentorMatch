"use client";

import { useState, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import RatingMark from "@/components/landing/RatingMark";
import Reveal from "@/components/landing/Reveal";
import SectionHeading from "@/components/landing/SectionHeading";

const skillFilters = ["System design", "Go", "React", "PostgreSQL"] as const;

function ShowcaseTile({
  title,
  description,
  className,
  children,
  delay,
}: {
  title: string;
  description: string;
  className: string;
  children: ReactNode;
  delay: number;
}) {
  return (
    <Reveal className={className} delay={delay}>
      <div className="group h-full rounded-2xl border border-mm-border bg-mm-surface p-5 transition-colors duration-200 hover:border-mm-border-strong sm:p-6">
        <div className="flex h-full flex-col justify-between transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transform-none">
          <div>
            <h3 className="text-lg font-semibold text-mm-ink">{title}</h3>
            <p className="mt-2 max-w-[58ch] text-sm leading-6 text-mm-muted">
              {description}
            </p>
          </div>
          <div className="mt-6">{children}</div>
        </div>
      </div>
    </Reveal>
  );
}

export default function FeatureGrid() {
  const reduceMotion = useReducedMotion() === true;
  const [selectedSkill, setSelectedSkill] =
    useState<(typeof skillFilters)[number]>("System design");
  const [requestStatus, setRequestStatus] = useState<
    "pending" | "accepted" | "rejected"
  >("accepted");
  const [selectedStar, setSelectedStar] = useState(5);

  return (
    <section
      id="features"
      aria-labelledby="features-title"
      className="scroll-mt-20 border-t border-mm-divider bg-mm-section px-5 py-20 sm:px-7 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="features-title"
          title="Tools for the work around a session"
          description="Interactive graphics and workflows that stay together from the first search to follow-up."
        />

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-12">
          {/* 1. Interactive Skill Search & Topology Graph */}
          <ShowcaseTile
            title="Search by skill and rating"
            description="Filter peers by the exact skills they offer, then inspect ratings before sending a request."
            className="md:col-span-7"
            delay={0}
          >
            <div className="rounded-xl border border-mm-border bg-mm-well p-4">
              <div className="flex flex-wrap items-center gap-2">
                {skillFilters.map((skill) => {
                  const active = selectedSkill === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSelectedSkill(skill)}
                      className={`min-h-9 rounded-lg border px-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-mm-accent ${
                        active
                          ? "border-mm-primary bg-mm-primary text-mm-primary-ink font-semibold"
                          : "border-mm-border-strong bg-mm-surface text-mm-body hover:text-mm-ink"
                      }`}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg border border-mm-divider bg-mm-canvas px-3.5 py-3">
                <div>
                  <p className="text-xs text-mm-muted">Matched skill</p>
                  <p className="mt-0.5 text-sm font-semibold text-mm-accent">
                    {selectedSkill}
                  </p>
                </div>
                <div className="flex items-center gap-2 text-xs text-mm-body">
                  <RatingMark />
                  <span>Peer ratings + reviews</span>
                </div>
              </div>
            </div>
          </ShowcaseTile>

          {/* 2. Interactive Request Status */}
          <ShowcaseTile
            title="Requests with clear status"
            description="Send a custom message and track every decision explicitly."
            className="md:col-span-5"
            delay={0.04}
          >
            <div className="rounded-xl border border-mm-border bg-mm-well p-4">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={requestStatus === "pending"}
                  onClick={() => setRequestStatus("pending")}
                  className={`min-h-9 rounded-md border px-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-mm-accent ${
                    requestStatus === "pending"
                      ? "border-mm-pending-border bg-mm-pending-bg text-mm-pending-text"
                      : "border-mm-border bg-mm-surface text-mm-muted hover:text-mm-ink"
                  }`}
                >
                  Pending
                </button>
                <button
                  type="button"
                  aria-pressed={requestStatus === "accepted"}
                  onClick={() => setRequestStatus("accepted")}
                  className={`min-h-9 rounded-md border px-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-mm-accent ${
                    requestStatus === "accepted"
                      ? "border-mm-accepted-border bg-mm-accepted-bg text-mm-accepted-text"
                      : "border-mm-border bg-mm-surface text-mm-muted hover:text-mm-ink"
                  }`}
                >
                  Accepted
                </button>
                <button
                  type="button"
                  aria-pressed={requestStatus === "rejected"}
                  onClick={() => setRequestStatus("rejected")}
                  className={`min-h-9 rounded-md border px-3 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-mm-accent ${
                    requestStatus === "rejected"
                      ? "border-mm-rose-border bg-mm-rose-bg text-mm-rose-text"
                      : "border-mm-border bg-mm-surface text-mm-muted hover:text-mm-ink"
                  }`}
                >
                  Rejected
                </button>
              </div>
              <p className="mt-4 text-xs leading-5 text-mm-body">
                {requestStatus === "pending" &&
                  "Awaiting mentor review before scheduling."}
                {requestStatus === "accepted" &&
                  "Unlocked: chat room open and session scheduling enabled."}
                {requestStatus === "rejected" &&
                  "Closed cleanly so learners can reach out to another mentor."}
              </p>
            </div>
          </ShowcaseTile>

          {/* 3. EventBridge + SQS Reminder SVG Pipeline */}
          <ShowcaseTile
            title="Automated T-15m reminders"
            description="EventBridge Scheduler triggers SQS 15 minutes before every confirmed session."
            className="md:col-span-4"
            delay={0.08}
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 280 86"
              className="w-full rounded-xl border border-mm-border bg-mm-well p-2"
            >
              <line x1="56" y1="43" x2="224" y2="43" stroke="#5d6a4f" strokeWidth="1.5" strokeDasharray="4 3" />
              <rect x="14" y="25" width="76" height="36" rx="8" fill="#11140e" stroke="#5d6a4f" />
              <text x="52" y="47" textAnchor="middle" className="fill-[#c7cabf] text-[10px] font-medium">
                EventBridge
              </text>
              <rect x="106" y="25" width="68" height="36" rx="8" fill="#2b2517" stroke="#6b5528" />
              <text x="140" y="47" textAnchor="middle" className="fill-[#dfc47a] text-[10px] font-semibold">
                T-15m SQS
              </text>
              <rect x="190" y="25" width="76" height="36" rx="8" fill="#14231f" stroke="#265944" />
              <text x="228" y="47" textAnchor="middle" className="fill-[#6ee7b7] text-[10px] font-medium">
                Notify peers
              </text>
            </svg>
          </ShowcaseTile>

          {/* 4. Chat with Read Receipts */}
          <ShowcaseTile
            title="Real-time Go WebSocket chat"
            description="Delivery, read receipts, and presence live alongside your mentorship."
            className="md:col-span-4"
            delay={0.12}
          >
            <div className="space-y-2.5 rounded-xl border border-mm-border bg-mm-well p-3.5">
              <p className="w-fit rounded-lg rounded-tl-sm bg-mm-active px-3 py-1.5 text-xs text-mm-body">
                Ready for our code walkthrough?
              </p>
              <div className="flex flex-col items-end">
                <p className="w-fit rounded-lg rounded-tr-sm border border-mm-border-strong bg-mm-tile px-3 py-1.5 text-xs text-mm-ink">
                  Joining the room now.
                </p>
                <span className="mt-1 text-[11px] font-medium text-mm-cyan">
                  Delivered · Read
                </span>
              </div>
            </div>
          </ShowcaseTile>

          {/* 5. WebRTC Video & Audio Waveform Graphic */}
          <ShowcaseTile
            title="Peer-to-peer video calls"
            description="Meet in the browser with screen sharing and live call tracking."
            className="md:col-span-4"
            delay={0.16}
          >
            <div className="flex min-h-28 flex-col justify-between rounded-xl border border-mm-border bg-mm-well p-4">
              <div className="flex items-center justify-between">
                <Badge className="rounded-md border border-mm-cyan/30 bg-mm-live-bg text-mm-cyan">
                  WebRTC P2P
                </Badge>
                <span className="font-mono text-sm tabular-nums text-mm-ink">
                  18:42
                </span>
              </div>

              <div
                aria-hidden="true"
                className="mt-4 flex h-8 items-end gap-1.5"
              >
                {[0.42, 0.78, 0.55, 0.92, 0.64, 0.84, 0.48, 0.72, 0.6, 0.88].map(
                  (ratio, i) => (
                    <motion.span
                      key={i}
                      className="h-full w-full origin-bottom rounded-full bg-mm-primary/80"
                      initial={{ scaleY: ratio }}
                      whileHover={
                        reduceMotion ? undefined : { scaleY: 1 }
                      }
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )
                )}
              </div>
            </div>
          </ShowcaseTile>

          {/* 6. Animated SVG Participation & Impact Chart */}
          <ShowcaseTile
            title="Participation and impact analytics"
            description="Track active minutes per participant and monitor confidence lift across sessions."
            className="md:col-span-7"
            delay={0.2}
          >
            <div className="rounded-xl border border-mm-border bg-mm-well p-4">
              <div className="mb-2 flex items-center justify-between text-xs">
                <span className="font-medium text-mm-body">
                  Active participation curve
                </span>
                <span className="text-mm-subtle">Illustrative trend</span>
              </div>
              <svg
                aria-hidden="true"
                viewBox="0 0 420 110"
                className="h-28 w-full"
              >
                <defs>
                  <linearGradient id="mm-area-olive" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8fa654" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#8fa654" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <line x1="0" y1="28" x2="420" y2="28" stroke="#1e2419" strokeDasharray="3 3" />
                <line x1="0" y1="64" x2="420" y2="64" stroke="#1e2419" strokeDasharray="3 3" />
                <line x1="0" y1="98" x2="420" y2="98" stroke="#242a1e" />

                <path
                  d="M 8 86 C 72 78, 120 44, 185 52 C 250 60, 315 24, 412 18 L 412 98 L 8 98 Z"
                  fill="url(#mm-area-olive)"
                />
                <motion.path
                  d="M 8 86 C 72 78, 120 44, 185 52 C 250 60, 315 24, 412 18"
                  fill="none"
                  stroke="#b7cc7e"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                />
                <motion.path
                  d="M 8 92 C 80 88, 130 68, 195 66 C 270 64, 325 46, 412 36"
                  fill="none"
                  stroke="#5ee0aa"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={reduceMotion ? { pathLength: 1 } : { pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.9,
                    delay: 0.12,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                />
              </svg>
            </div>
          </ShowcaseTile>

          {/* 7. Interactive Rating & Confidence Loop */}
          <ShowcaseTile
            title="Ratings and confidence lift"
            description="Close every session with a verified rating, comment, and confidence check."
            className="md:col-span-5"
            delay={0.24}
          >
            <div className="rounded-xl border border-mm-border bg-mm-well p-4">
              <div className="flex items-center justify-between gap-2">
                <div
                  role="group"
                  aria-label="Sample rating preview"
                  className="flex items-center gap-1"
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      aria-label={`Select ${star} stars`}
                      aria-pressed={selectedStar === star}
                      onClick={() => setSelectedStar(star)}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md transition-transform hover:scale-110 motion-reduce:transform-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-mm-accent"
                    >
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        className={`h-4 w-4 fill-current ${
                          star <= selectedStar
                            ? "text-mm-amber"
                            : "text-mm-border-strong"
                        }`}
                      >
                        <path d="m12 2.7 2.83 5.73 6.32.92-4.57 4.45 1.08 6.29L12 17.12l-5.66 2.98 1.08-6.29-4.57-4.45 6.32-.92L12 2.7Z" />
                      </svg>
                    </button>
                  ))}
                </div>
                <span className="text-xs font-semibold tabular-nums text-mm-ink">
                  {selectedStar}.0 / 5.0
                </span>
              </div>
              <p className="mt-3 text-xs text-mm-muted">
                Paired with pre/post confidence scores to surface real skill growth.
              </p>
            </div>
          </ShowcaseTile>
        </div>
      </div>
    </section>
  );
}
