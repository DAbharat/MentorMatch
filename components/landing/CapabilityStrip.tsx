"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";

const capabilities = [
  "Skill-based mentor search",
  "Custom mentorship requests",
  "EventBridge T-15m reminders",
  "Go WebSocket real-time chat",
  "Peer-to-peer WebRTC video",
  "Active-minute impact analytics",
];

export default function CapabilityStrip() {
  const reduceMotion = useReducedMotion() === true;
  const [paused, setPaused] = useState(false);

  const items = reduceMotion ? capabilities : [...capabilities, ...capabilities];

  return (
    <section
      aria-label="MentorMatch capabilities"
      className="relative border-y border-mm-divider bg-mm-section"
    >
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-5 py-3.5 sm:px-7 lg:px-8">
        <div
          className="relative flex-1 overflow-hidden"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <ul
            className={`flex w-max items-center gap-8 text-xs sm:text-sm text-mm-body ${
              reduceMotion
                ? "flex-wrap justify-center w-full gap-y-2"
                : `mm-marquee-track ${paused ? "mm-marquee-paused" : ""}`
            }`}
          >
            {items.map((capability, idx) => (
              <li
                key={`${capability}-${idx}`}
                aria-hidden={!reduceMotion && idx >= capabilities.length}
                className="flex items-center gap-3 whitespace-nowrap"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full bg-mm-primary"
                  aria-hidden="true"
                />
                <span>{capability}</span>
              </li>
            ))}
          </ul>
        </div>

        {!reduceMotion && (
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume capability ticker" : "Pause capability ticker"}
            aria-pressed={paused}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-mm-border-strong bg-mm-surface text-mm-muted transition-colors hover:bg-mm-active hover:text-mm-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-mm-accent"
          >
            {paused ? (
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>
    </section>
  );
}
