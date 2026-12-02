"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import SectionHeading from "@/components/landing/SectionHeading";

const systems = [
  {
    id: "ws",
    layer: "Layer 01 · Realtime Transport",
    title: "Go WebSocket Hub",
    description:
      "A custom Go WebSocket server handles chat, presence, and WebRTC signalling concurrently.",
    proof: "k6 scenario configured to ramp up to 800 concurrent users",
    badge: "Go + WebRTC",
  },
  {
    id: "auth",
    layer: "Layer 02 · Application & Guardrails",
    title: "JWT + Redis Rate Limiter",
    description:
      "Refresh-token rotation, CSRF verification, account lockout, and tiered Lua token-bucket limits.",
    proof: "Auth, recommendation, mutation, and general rate-limit tiers",
    badge: "Next.js API",
  },
  {
    id: "aws",
    layer: "Layer 03 · Async Cloud Pipeline",
    title: "EventBridge + SQS DLQ",
    description:
      "One-off EventBridge triggers route T-15m reminders and CallEvent metrics through SQS with CloudWatch alerts.",
    proof: "Reminder sent 15 minutes before each confirmed session",
    badge: "AWS Cloud",
  },
  {
    id: "data",
    layer: "Layer 04 · Storage & Cache",
    title: "PostgreSQL + Redis Cache",
    description:
      "Prisma ORM relational persistence backed by Redis read caching across feeds, chats, and analytics.",
    proof: "Automated cache invalidation on session and request mutations",
    badge: "PG + Redis",
  },
];

const stack = ["Next.js", "Go", "PostgreSQL", "Redis", "AWS", "WebRTC"];

export default function UnderTheHood() {
  const [activeLayer, setActiveLayer] = useState(0);
  const reduceMotion = useReducedMotion() === true;

  return (
    <section
      id="under-the-hood"
      aria-labelledby="systems-title"
      className="scroll-mt-20 border-y border-mm-divider bg-mm-section px-5 py-20 sm:px-7 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="systems-title"
          title="Built around the live session"
          description="Explore the four-layer architecture powering real-time collaboration and background reliability."
        />

        <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-12">
          {/* Interactive 3D Isometric Stack + Technology Footer */}
          <div className="flex h-full flex-col justify-between rounded-2xl border border-mm-border bg-mm-well p-6 lg:col-span-5">
            <div
              className="flex flex-1 items-center justify-center py-4"
              style={{ perspective: "1000px" }}
            >
              <div
                className="w-full max-w-xs space-y-4"
                style={
                  reduceMotion
                    ? undefined
                    : {
                        transform: "rotateX(44deg) rotateZ(-22deg)",
                        transformStyle: "preserve-3d",
                      }
                }
              >
                {systems.map((sys, idx) => {
                  const isSelected = activeLayer === idx;
                  return (
                    <motion.button
                      key={sys.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setActiveLayer(idx)}
                      onMouseEnter={() => setActiveLayer(idx)}
                      animate={
                        reduceMotion
                          ? undefined
                          : {
                              z: isSelected ? 24 : 0,
                              scale: isSelected ? 1.03 : 1,
                            }
                      }
                      transition={{ type: "spring", stiffness: 280, damping: 24 }}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-mm-accent ${
                        isSelected
                          ? "border-mm-primary bg-mm-active text-mm-ink shadow-[0_18px_36px_-12px_rgba(0,0,0,0.85)]"
                          : "border-mm-border-strong bg-mm-surface text-mm-muted hover:text-mm-ink"
                      }`}
                    >
                      <span className="text-xs font-semibold">{sys.title}</span>
                      <span
                        className={`rounded px-2 py-0.5 text-[10px] font-medium ${
                          isSelected
                            ? "bg-mm-primary text-mm-primary-ink"
                            : "bg-mm-tile text-mm-accent"
                        }`}
                      >
                        {sys.badge}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 border-t border-mm-divider pt-4">
              <p className="text-xs font-medium text-mm-muted">Technology</p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {stack.map((item) => (
                  <span
                    key={item}
                    className="inline-flex min-h-8 items-center rounded-md border border-mm-border bg-mm-surface px-2.5 text-xs font-medium text-mm-body"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Interactive Layer Cards (Right 2x2 Grid) */}
          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {systems.map((system, index) => {
              const isSelected = activeLayer === index;
              return (
                <button
                  key={system.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveLayer(index)}
                  onMouseEnter={() => setActiveLayer(index)}
                  className={`flex h-full flex-col justify-between rounded-xl border p-5 text-left transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-mm-accent ${
                    isSelected
                      ? "border-mm-primary bg-mm-active"
                      : "border-mm-border bg-mm-surface hover:border-mm-border-strong"
                  }`}
                >
                  <div>
                    <p className="text-[11px] font-medium text-mm-accent">
                      {system.layer}
                    </p>
                    <h3 className="mt-1.5 text-base font-semibold text-mm-ink">
                      {system.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-6 text-mm-body">
                      {system.description}
                    </p>
                  </div>
                  <p className="mt-4 border-t border-mm-divider pt-3 text-xs leading-5 text-mm-muted">
                    {system.proof}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
