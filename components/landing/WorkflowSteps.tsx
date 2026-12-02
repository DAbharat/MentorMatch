"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import SectionHeading from "@/components/landing/SectionHeading";

const steps = [
  {
    number: "01",
    id: "discover",
    title: "Discover",
    description: "Search peers by the skills they offer and their ratings.",
    caption: "Skill-indexed search and recommendations",
    visual: (
      <div className="space-y-4">
        <div className="flex items-center justify-between rounded-xl border border-mm-border-strong bg-mm-well px-3.5 py-2.5">
          <span className="text-xs text-mm-body">
            Searching mentors for <strong className="text-mm-accent">System design</strong>
          </span>
          <span className="text-[11px] text-mm-subtle">Skill filter</span>
        </div>

        <svg
          aria-hidden="true"
          viewBox="0 0 360 150"
          className="h-36 w-full rounded-xl border border-mm-divider bg-mm-canvas p-2"
        >
          <line x1="70" y1="75" x2="180" y2="38" stroke="#3c4832" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="70" y1="75" x2="180" y2="112" stroke="#3c4832" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="180" y1="38" x2="290" y2="75" stroke="#8fa654" strokeWidth="2" />
          <line x1="180" y1="112" x2="290" y2="75" stroke="#5d6a4f" strokeWidth="1.5" />

          <circle cx="70" cy="75" r="22" fill="#161b12" stroke="#5d6a4f" strokeWidth="1.5" />
          <text x="70" y="79" textAnchor="middle" className="fill-[#f2f0e8] text-[10px] font-semibold">
            You
          </text>

          <rect x="135" y="20" width="90" height="34" rx="8" fill="#11140e" stroke="#8fa654" strokeWidth="1.5" />
          <text x="180" y="41" textAnchor="middle" className="fill-[#b7cc7e] text-[10px] font-medium">
            System design
          </text>

          <rect x="135" y="96" width="90" height="34" rx="8" fill="#11140e" stroke="#3c4832" strokeWidth="1.5" />
          <text x="180" y="117" textAnchor="middle" className="fill-[#c7cabf] text-[10px] font-medium">
            Go + Redis
          </text>

          <circle cx="290" cy="75" r="24" fill="#1b2116" stroke="#8fa654" strokeWidth="2" />
          <text x="290" y="79" textAnchor="middle" className="fill-[#b7cc7e] text-[10px] font-semibold">
            Mentor
          </text>
        </svg>
      </div>
    ),
  },
  {
    number: "02",
    id: "request",
    title: "Request",
    description: "Explain what you want to learn. The mentor can accept or reject.",
    caption: "Explicit request status with zero ambiguity",
    visual: (
      <div className="space-y-4">
        <div className="rounded-xl border border-mm-border bg-mm-well p-4">
          <p className="text-xs text-mm-muted">Context sent with request</p>
          <p className="mt-2 text-sm text-mm-ink">
            &ldquo;Would love feedback on partitioning our WebSocket room state.&rdquo;
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-mm-divider bg-mm-canvas p-4">
          <span className="text-xs text-mm-muted">Status transition</span>
          <div className="flex items-center gap-2">
            <Badge className="rounded-md border border-mm-pending-border bg-mm-pending-bg text-mm-pending-text">
              Pending
            </Badge>
            <span className="text-xs text-mm-subtle" aria-hidden="true">
              -&gt;
            </span>
            <Badge className="rounded-md border border-mm-accepted-border bg-mm-accepted-bg text-mm-accepted-text">
              Accepted
            </Badge>
          </div>
        </div>
      </div>
    ),
  },
  {
    number: "03",
    id: "schedule",
    title: "Schedule",
    description: "Propose a time, then get a reminder 15 minutes before the session.",
    caption: "AWS EventBridge Scheduler + SQS reminder delivery",
    visual: (
      <div className="space-y-4">
        <div className="rounded-xl border border-mm-border bg-mm-well p-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-mm-muted">Automated trigger</span>
            <span className="font-mono text-mm-pending-text">T - 15m</span>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <span className="rounded-md border border-mm-border-strong bg-mm-surface px-2.5 py-1 text-xs text-mm-ink">
              Confirmed
            </span>
            <span className="h-0.5 flex-1 bg-mm-pending-border" />
            <span className="rounded-md border border-mm-pending-border bg-mm-pending-bg px-2.5 py-1 text-xs font-medium text-mm-pending-text">
              Reminder sent
            </span>
            <span className="h-0.5 flex-1 bg-mm-accepted-border" />
            <span className="rounded-md border border-mm-cyan/40 bg-mm-live-bg px-2.5 py-1 text-xs text-mm-cyan">
              Join call
            </span>
          </div>
        </div>
        <p className="text-xs text-mm-muted">
          One-off schedules delete themselves automatically after firing or if a session is cancelled.
        </p>
      </div>
    ),
  },
  {
    number: "04",
    id: "meet",
    title: "Meet",
    description: "Work through the topic in chat or a peer-to-peer video call.",
    caption: "Go WebSocket chat paired with WebRTC video and screen share",
    visual: (
      <div className="space-y-3" role="group" aria-label="Example session conversation">
        <div className="rounded-xl border border-mm-border bg-mm-well p-3.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium text-mm-ink">Live WebRTC call</span>
            <Badge className="rounded-md border border-mm-cyan/35 bg-mm-live-bg text-mm-cyan">
              Screen share ready
            </Badge>
          </div>
        </div>
        <div className="space-y-2 rounded-xl border border-mm-divider bg-mm-canvas p-3.5">
          <p className="w-fit rounded-lg rounded-tl-sm bg-mm-well px-3 py-2 text-xs text-mm-body">
            Could you review this approach?
          </p>
          <p className="ml-auto w-fit rounded-lg rounded-tr-sm bg-mm-active px-3 py-2 text-xs text-mm-ink">
            Let&apos;s walk through it together.
          </p>
          <p className="text-right text-[11px] text-mm-cyan">Read</p>
        </div>
      </div>
    ),
  },
  {
    number: "05",
    id: "reflect",
    title: "Reflect",
    description: "Leave feedback and review active participation after the session.",
    caption: "CallEvent metrics and confidence progression",
    visual: (
      <div className="space-y-4">
        <div className="space-y-3 rounded-xl border border-mm-border bg-mm-well p-4">
          <div>
            <div className="mb-1.5 flex justify-between text-xs text-mm-muted">
              <span>Mentee active time</span>
              <span>Illustrative</span>
            </div>
            <div className="h-2 rounded-full bg-mm-active">
              <div className="h-2 w-3/5 rounded-full bg-mm-emerald" />
            </div>
          </div>
          <div>
            <div className="mb-1.5 flex justify-between text-xs text-mm-muted">
              <span>Mentor active time</span>
              <span>Illustrative</span>
            </div>
            <div className="h-2 rounded-full bg-mm-active">
              <div className="h-2 w-4/5 rounded-full bg-mm-primary" />
            </div>
          </div>
        </div>
        <p className="text-xs text-mm-muted">
          Post-session reviews pair a 5-star rating with before/after confidence scores.
        </p>
      </div>
    ),
  },
];

export default function WorkflowSteps() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion() === true;
  const activeStep = steps[activeIndex];

  return (
    <section
      id="how-it-works"
      aria-labelledby="workflow-title"
      className="scroll-mt-20 bg-mm-canvas px-5 py-20 sm:px-7 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="workflow-title"
          title="A clear path from question to session"
          description="Select any stage to preview how MentorMatch moves from peer discovery to post-session reflection."
        />

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Interactive Step Rail */}
          <ol className="space-y-2 lg:col-span-5">
            {steps.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <li key={step.number}>
                  <button
                    type="button"
                    aria-current={isActive ? "step" : undefined}
                    onClick={() => setActiveIndex(index)}
                    className={`relative flex w-full items-start gap-4 rounded-xl border px-4 py-3.5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-mm-accent ${
                      isActive
                        ? "border-mm-border-strong bg-mm-surface"
                        : "border-transparent bg-transparent hover:bg-mm-section"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="workflow-active-bar"
                        transition={{
                          type: "spring",
                          stiffness: 350,
                          damping: 30,
                        }}
                        aria-hidden="true"
                        className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-mm-primary"
                      />
                    )}

                    <span
                      className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border text-xs font-semibold tabular-nums transition-colors ${
                        isActive
                          ? "border-mm-primary bg-mm-primary text-mm-primary-ink"
                          : "border-mm-border-strong bg-mm-tile text-mm-accent"
                      }`}
                    >
                      {step.number}
                    </span>

                    <div className="min-w-0">
                      <p
                        className={`text-base font-semibold ${
                          isActive ? "text-mm-ink" : "text-mm-body"
                        }`}
                      >
                        {step.title}
                      </p>
                      <p className="mt-1 text-sm leading-5 text-mm-muted">
                        {step.description}
                      </p>
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* 3D Depth Stage Preview */}
          <div className="lg:col-span-7" style={{ perspective: "1000px" }}>
            <div className="overflow-hidden rounded-2xl border border-mm-border-strong bg-mm-surface p-5 shadow-[0_24px_64px_-28px_rgba(0,0,0,0.85)] sm:p-7">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-mm-divider pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-md border border-mm-border-strong bg-mm-tile px-2 py-0.5 text-xs font-semibold tabular-nums text-mm-accent">
                    Step {activeStep.number}
                  </span>
                  <h3 className="text-lg font-semibold text-mm-ink">
                    {activeStep.title}
                  </h3>
                </div>
                <p className="text-xs text-mm-muted">{activeStep.caption}</p>
              </div>

              <div className="min-h-[210px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.id}
                    initial={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 12, scale: 0.985 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={
                      reduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -10, scale: 0.985 }
                    }
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {activeStep.visual}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
