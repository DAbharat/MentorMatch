"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/landing/SectionHeading";

const audiences = [
  {
    id: "learners",
    title: "For learners",
    description: "Bring a skill or a question you want to work through.",
    items: [
      "Find peers by the skills they offer and their ratings.",
      "Explain what you want to learn in your mentorship request.",
      "Meet in real-time chat or video, then leave confidence feedback.",
    ],
  },
  {
    id: "mentors",
    title: "For mentors",
    description: "Share the skills and practical experience you want to offer.",
    items: [
      "Showcase the skills you can help peers practice.",
      "Accept or reject incoming mentorship requests on your schedule.",
      "Run sessions and track active participation analytics.",
    ],
  },
] as const;

export default function Audiences() {
  const [focusedRole, setFocusedRole] = useState<"learners" | "mentors">(
    "learners"
  );

  return (
    <section
      aria-labelledby="audiences-title"
      className="bg-mm-canvas px-5 py-20 sm:px-7 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="audiences-title"
            title="One community, two ways to take part"
            description="People can learn in one mentorship and share what they know in another."
          />

          <div
            role="tablist"
            aria-label="Highlight community role"
            className="inline-flex self-start rounded-xl border border-mm-border-strong bg-mm-surface p-1"
          >
            {audiences.map((role) => {
              const active = focusedRole === role.id;
              return (
                <button
                  key={role.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFocusedRole(role.id)}
                  className={`relative z-10 min-h-10 rounded-lg px-4 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-mm-accent ${
                    active
                      ? "text-mm-primary-ink font-semibold"
                      : "text-mm-body hover:text-mm-ink"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="audience-role-pill"
                      transition={{
                        type: "spring",
                        stiffness: 340,
                        damping: 28,
                      }}
                      className="absolute inset-0 -z-10 rounded-lg bg-mm-primary"
                    />
                  )}
                  {role.title}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-9 grid gap-4 md:grid-cols-2">
          {audiences.map((audience) => {
            const highlighted = focusedRole === audience.id;
            return (
              <div
                key={audience.id}
                className={`rounded-2xl border p-5 transition-colors duration-200 sm:p-6 ${
                  highlighted
                    ? "border-mm-primary bg-mm-surface"
                    : "border-mm-border bg-mm-section"
                }`}
              >
                <h3 className="text-xl font-semibold text-mm-ink">
                  {audience.title}
                </h3>
                <p className="mt-2 text-sm leading-6 text-mm-muted">
                  {audience.description}
                </p>
                <ul className="mt-5">
                  {audience.items.map((item) => (
                    <li
                      key={item}
                      className="border-t border-mm-divider py-3 text-sm leading-6 text-mm-body first:border-t-0 first:pt-0 last:pb-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
