"use client";

import { useState } from "react";
import SectionHeading from "@/components/landing/SectionHeading";

const sessionStates = [
  {
    id: "pending",
    label: "Pending",
    actor: "Mentee",
    description:
      "The mentee proposes a time. The session stays pending until the mentor responds.",
    classes:
      "border-mm-pending-border bg-mm-pending-bg text-mm-pending-text",
  },
  {
    id: "confirmed",
    label: "Confirmed",
    actor: "Mentor",
    description:
      "The mentor confirms the proposed session. A reminder is scheduled for 15 minutes before it starts.",
    classes:
      "border-mm-accepted-border bg-mm-accepted-bg text-mm-accepted-text",
  },
  {
    id: "in-progress",
    label: "In progress",
    actor: "Mentor",
    description:
      "The mentor starts the session. Both people can join the live call and collaborate.",
    classes: "border-mm-cyan/40 bg-mm-live-bg text-mm-cyan",
  },
  {
    id: "completed",
    label: "Completed",
    actor: "Mentor or automatic session end",
    description:
      "The session ends and active participation minutes are available for analytics.",
    classes:
      "border-mm-accepted-border bg-mm-accepted-bg text-mm-accepted-text",
  },
  {
    id: "cancelled",
    label: "Cancelled",
    actor: "Either participant",
    description:
      "Either person can cancel before a call starts. A started session cannot be cancelled.",
    classes: "border-mm-rose-border bg-mm-rose-bg text-mm-rose-text",
  },
] as const;

type SessionStateId = (typeof sessionStates)[number]["id"];

export default function SessionLifecycle() {
  const [activeState, setActiveState] = useState<SessionStateId>("pending");
  const currentState =
    sessionStates.find((state) => state.id === activeState) ?? sessionStates[0];

  return (
    <section
      aria-labelledby="lifecycle-title"
      className="bg-mm-canvas px-5 py-20 sm:px-7 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="lifecycle-title"
          title="Every session has a clear next step"
          description="Select a status to see what happens next and who can move it forward."
        />

        <div className="mt-9 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <div>
            <div
              role="group"
              aria-label="Session lifecycle states"
              className="grid grid-cols-2 gap-2 sm:grid-cols-4"
            >
              {sessionStates
                .filter((state) => state.id !== "cancelled")
                .map((state) => (
                  <button
                    key={state.id}
                    type="button"
                    aria-pressed={activeState === state.id}
                    onClick={() => setActiveState(state.id)}
                    className={`flex min-h-11 items-center justify-center rounded-lg border px-3 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mm-accent ${
                      activeState === state.id
                        ? state.classes
                        : "border-mm-border bg-mm-surface text-mm-body hover:border-mm-border-strong hover:text-mm-ink"
                    }`}
                  >
                    {state.label}
                  </button>
                ))}
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-mm-divider pt-4">
              <p className="text-xs font-medium text-mm-muted">Separate outcome</p>
              <button
                type="button"
                aria-pressed={activeState === "cancelled"}
                onClick={() => setActiveState("cancelled")}
                className={`mt-2 inline-flex min-h-11 items-center justify-center rounded-lg border px-4 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mm-accent ${
                  activeState === "cancelled"
                    ? sessionStates[4].classes
                    : "border-mm-border bg-mm-surface text-mm-body hover:border-mm-rose-border hover:text-mm-rose-text"
                }`}
              >
                Cancelled
              </button>
            </div>
          </div>

          <div
            aria-live="polite"
            className="rounded-2xl border border-mm-border bg-mm-surface p-5 sm:p-6"
          >
            <p className="text-xs font-medium text-mm-muted">Selected status</p>
            <p className="mt-2 text-xl font-semibold text-mm-ink">
              {currentState.label}
            </p>
            <p className="mt-3 text-sm leading-6 text-mm-body">
              {currentState.description}
            </p>
            <div className="mt-5 border-t border-mm-divider pt-4">
              <p className="text-xs text-mm-muted">Triggered by</p>
              <p className="mt-1 text-sm font-medium text-mm-ink">
                {currentState.actor}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
