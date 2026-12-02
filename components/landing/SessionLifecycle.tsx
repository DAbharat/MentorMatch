"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/landing/SectionHeading";

const sessionStates = [
  {
    id: "pending",
    label: "Pending",
    actor: "Mentee",
    nextAction: "Mentor confirms time or either participant cancels",
    description:
      "The mentee proposes a session time. It stays pending until the mentor confirms.",
    classes:
      "border-mm-pending-border bg-mm-pending-bg text-mm-pending-text",
    nodeColor: "#dfc47a",
  },
  {
    id: "confirmed",
    label: "Confirmed",
    actor: "Mentor",
    nextAction: "T-15m reminder queued; mentor starts call at session time",
    description:
      "The mentor confirms the slot and EventBridge schedules a reminder 15 minutes before start.",
    classes:
      "border-mm-accepted-border bg-mm-accepted-bg text-mm-accepted-text",
    nodeColor: "#6ee7b7",
  },
  {
    id: "in-progress",
    label: "In progress",
    actor: "Mentor",
    nextAction: "Both peers join WebRTC video + CallEvent duration tracking",
    description:
      "The mentor opens the room. Live audio, video, screen share, and participation timing run.",
    classes: "border-mm-cyan/40 bg-mm-live-bg text-mm-cyan",
    nodeColor: "#22d3ee",
  },
  {
    id: "completed",
    label: "Completed",
    actor: "Mentor or automatic end",
    nextAction: "SQS worker computes active minutes; mentee submits feedback",
    description:
      "Active participation metrics are computed asynchronously and added to mentor analytics.",
    classes:
      "border-mm-accepted-border bg-mm-accepted-bg text-mm-accepted-text",
    nodeColor: "#b7cc7e",
  },
  {
    id: "cancelled",
    label: "Cancelled",
    actor: "Either participant",
    nextAction: "Pending EventBridge reminder schedule is deleted",
    description:
      "Either person can cancel before a call starts. A started session cannot be cancelled.",
    classes: "border-mm-rose-border bg-mm-rose-bg text-mm-rose-text",
    nodeColor: "#f4b8bc",
  },
] as const;

type SessionStateId = (typeof sessionStates)[number]["id"];

export default function SessionLifecycle() {
  const [activeState, setActiveState] = useState<SessionStateId>("pending");
  const reduceMotion = useReducedMotion() === true;
  const currentState =
    sessionStates.find((state) => state.id === activeState) ?? sessionStates[0];

  const mainFlow = sessionStates.filter((s) => s.id !== "cancelled");

  return (
    <section
      aria-labelledby="lifecycle-title"
      className="bg-mm-canvas px-5 py-20 sm:px-7 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="lifecycle-title"
          title="Every session has a clear next step"
          description="Select any state in the machine to inspect transitions, triggers, and background automation."
        />

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-between rounded-2xl border border-mm-border bg-mm-surface p-5 sm:p-6 lg:col-span-7">
            {/* SVG State Graph */}
            <svg
              aria-hidden="true"
              viewBox="0 0 560 96"
              className="mb-5 h-20 w-full rounded-xl border border-mm-divider bg-mm-canvas px-2"
            >
              <line x1="65" y1="48" x2="495" y2="48" stroke="#3c4832" strokeWidth="2" strokeDasharray="5 4" />
              {mainFlow.map((state, idx) => {
                const cx = 65 + idx * 143;
                const active = activeState === state.id;
                return (
                  <g key={state.id}>
                    <circle
                      cx={cx}
                      cy="48"
                      r={active ? 16 : 11}
                      fill={active ? "#1b2116" : "#11140e"}
                      stroke={active ? state.nodeColor : "#5d6a4f"}
                      strokeWidth={active ? 2.5 : 1.5}
                    />
                    <text
                      x={cx}
                      y="82"
                      textAnchor="middle"
                      className={`text-[10px] ${
                        active ? "fill-[#f2f0e8] font-semibold" : "fill-[#8a8f80]"
                      }`}
                    >
                      {state.label}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div>
              <div
                role="group"
                aria-label="Session lifecycle states"
                className="grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {mainFlow.map((state) => (
                  <button
                    key={state.id}
                    type="button"
                    aria-pressed={activeState === state.id}
                    onClick={() => setActiveState(state.id)}
                    className={`flex min-h-11 items-center justify-center rounded-xl border px-3 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mm-accent ${
                      activeState === state.id
                        ? state.classes
                        : "border-mm-border-strong bg-mm-well text-mm-body hover:bg-mm-active hover:text-mm-ink"
                    }`}
                  >
                    {state.label}
                  </button>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-mm-divider pt-4">
                <p className="text-xs font-medium text-mm-muted">
                  Pre-call cancellation branch
                </p>
                <button
                  type="button"
                  aria-pressed={activeState === "cancelled"}
                  onClick={() => setActiveState("cancelled")}
                  className={`inline-flex min-h-11 items-center justify-center rounded-xl border px-4 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mm-accent ${
                    activeState === "cancelled"
                      ? sessionStates[4].classes
                      : "border-mm-border-strong bg-mm-well text-mm-body hover:border-mm-rose-border hover:text-mm-rose-text"
                  }`}
                >
                  Cancelled
                </button>
              </div>
            </div>
          </div>

          <div
            aria-live="polite"
            className="rounded-2xl border border-mm-border-strong bg-mm-surface p-5 sm:p-6 lg:col-span-5"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentState.id}
                initial={
                  reduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              >
                <span
                  className={`inline-flex rounded-md border px-2.5 py-1 text-xs font-medium ${currentState.classes}`}
                >
                  {currentState.label}
                </span>
                <p className="mt-4 text-base leading-7 text-mm-ink">
                  {currentState.description}
                </p>

                <div className="mt-6 space-y-4 border-t border-mm-divider pt-4">
                  <div>
                    <p className="text-xs text-mm-muted">Triggered by</p>
                    <p className="mt-1 text-sm font-medium text-mm-ink">
                      {currentState.actor}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-mm-muted">System effect</p>
                    <p className="mt-1 text-sm text-mm-body">
                      {currentState.nextAction}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
