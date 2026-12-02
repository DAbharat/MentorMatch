"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarClock,
  Check,
  Mic,
  MonitorUp,
  Pause,
  Play,
  Sparkles,
  Video,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import RatingMark from "@/components/landing/RatingMark";

type HeroTab = "match" | "session" | "analytics";

const heroTabs: { id: HeroTab; label: string }[] = [
  { id: "match", label: "Match" },
  { id: "session", label: "Live call" },
  { id: "analytics", label: "Impact" },
];

export default function Hero() {
  const reduceMotion = useReducedMotion() === true;
  const stageRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState<HeroTab>("session");
  const [timerRunning, setTimerRunning] = useState(true);
  const [elapsedSeconds, setElapsedSeconds] = useState(1122); // 18:42
  const [micActive, setMicActive] = useState(true);
  const [screenSharing, setScreenSharing] = useState(true);

  // 3D perspective tilt values
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const rotateXRaw = useMotionValue(0);
  const rotateYRaw = useMotionValue(0);

  const rotateX = useSpring(rotateXRaw, { stiffness: 140, damping: 20 });
  const rotateY = useSpring(rotateYRaw, { stiffness: 140, damping: 20 });
  const sheenX = useSpring(mouseX, { stiffness: 160, damping: 24 });
  const sheenY = useSpring(mouseY, { stiffness: 160, damping: 24 });
  const sheenPctX = useMotionValue("50%");
  const sheenPctY = useMotionValue("35%");

  useEffect(() => {
    const unsubX = sheenX.on("change", (v) =>
      sheenPctX.set(`${(v * 100).toFixed(1)}%`)
    );
    const unsubY = sheenY.on("change", (v) =>
      sheenPctY.set(`${(v * 100).toFixed(1)}%`)
    );
    return () => {
      unsubX();
      unsubY();
    };
  }, [sheenX, sheenY, sheenPctX, sheenPctY]);

  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${sheenPctX} ${sheenPctY}, rgba(143,166,84,0.14), transparent 70%)`;

  useEffect(() => {
    if (!timerRunning || reduceMotion || activeTab !== "session") return;
    const id = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, reduceMotion, activeTab]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px);
    mouseY.set(py);
    rotateYRaw.set((px - 0.5) * 10);
    rotateXRaw.set((0.5 - py) * 8);
  };

  const handlePointerLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.35);
    rotateXRaw.set(0);
    rotateYRaw.set(0);
  };

  const mins = String(Math.floor(elapsedSeconds / 60)).padStart(2, "0");
  const secs = String(elapsedSeconds % 60).padStart(2, "0");

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden px-5 py-12 sm:px-7 sm:py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left: Editorial Hook */}
        <motion.div
          className="lg:col-span-5"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1
            id="hero-title"
            className="text-4xl font-semibold leading-[1.05] tracking-[-0.04em] text-mm-ink sm:text-5xl lg:text-[3.25rem] xl:text-[3.7rem]"
          >
            <span className="block">Find the right mentor.</span>
            <span className="mt-1 block text-mm-accent">
              Learn in real time.
            </span>
          </h1>

          <p className="mt-5 max-w-[50ch] text-base leading-7 text-mm-body sm:text-lg">
            Search peers by skill and rating, coordinate sessions with automated
            reminders, and meet inside browser video and real-time chat.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              asChild
              className="group h-12 rounded-xl bg-mm-primary px-5 text-sm font-semibold text-mm-primary-ink shadow-none transition-colors hover:bg-mm-primary-hover active:bg-mm-primary-active focus-visible:ring-2 focus-visible:ring-mm-primary/50"
            >
              <Link href="/sign-up" className="inline-flex items-center gap-2">
                <span>Create free account</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="h-12 rounded-xl border-mm-border-strong bg-transparent px-5 text-sm font-medium text-mm-ink shadow-none transition-colors hover:bg-mm-active hover:text-mm-ink focus-visible:ring-2 focus-visible:ring-mm-primary/50"
            >
              <Link href="#how-it-works">Explore the workflow</Link>
            </Button>
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-mm-divider pt-6 text-xs sm:text-sm">
            <div>
              <p className="font-semibold text-mm-ink">Peer exchange</p>
              <p className="mt-1 text-xs text-mm-muted">
                Mentor and learn on one account
              </p>
            </div>
            <div>
              <p className="font-semibold text-mm-ink">Go + WebRTC</p>
              <p className="mt-1 text-xs text-mm-muted">
                Live chat and screen sharing
              </p>
            </div>
            <div>
              <p className="font-semibold text-mm-ink">T-15m alerts</p>
              <p className="mt-1 text-xs text-mm-muted">
                EventBridge session reminders
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right: Interactive 3D Workspace Stage */}
        <div
          ref={stageRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="relative lg:col-span-7"
          style={{ perspective: "1200px" }}
        >
          {/* SVG Skill Topology Backdrop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 640 420"
            className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)] opacity-70"
          >
            <defs>
              <linearGradient id="mm-hero-line" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#8fa654" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#242a1e" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <path
              d="M 40 85 Q 220 20 380 120 T 600 90"
              fill="none"
              stroke="url(#mm-hero-line)"
              strokeWidth="1.25"
            />
            <path
              d="M 20 320 Q 190 250 360 320 T 610 280"
              fill="none"
              stroke="url(#mm-hero-line)"
              strokeWidth="1.25"
            />
            <circle cx="96" cy="64" r="3" fill="#8fa654" opacity="0.7" />
            <circle cx="535" cy="108" r="3" fill="#b7cc7e" opacity="0.6" />
            <circle cx="140" cy="292" r="3" fill="#5ee0aa" opacity="0.55" />
          </svg>

          <motion.div
            initial={
              reduceMotion ? false : { opacity: 0, y: 24, rotateX: 6 }
            }
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            style={
              reduceMotion
                ? undefined
                : {
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                  }
            }
            className="relative mx-auto max-w-2xl"
          >
            {/* Floating 3D top-right reminder chip */}
            <motion.div
              style={reduceMotion ? undefined : { z: 34 }}
              className="mb-3 flex items-center justify-between gap-3 sm:mb-0 sm:block"
            >
              <div className="sm:absolute sm:-top-5 sm:right-4 sm:z-20 inline-flex items-center gap-2 rounded-xl border border-mm-pending-border bg-mm-surface/95 px-3 py-2 text-xs shadow-[0_18px_40px_-14px_rgba(0,0,0,0.9)]">
                <CalendarClock
                  className="h-3.5 w-3.5 text-mm-pending-text"
                  aria-hidden="true"
                />
                <span className="font-medium text-mm-ink">
                  Reminder scheduled
                </span>
                <span className="text-mm-pending-text">15m before start</span>
              </div>
            </motion.div>

            {/* Main 3D Workspace Panel */}
            <div
              role="group"
              aria-label="Interactive illustrative MentorMatch workspace preview"
              className="relative overflow-hidden rounded-2xl border border-mm-border-strong bg-mm-surface shadow-[0_32px_80px_-24px_rgba(0,0,0,0.92)]"
            >
              {/* Pointer-tracked olive surface sheen */}
              {!reduceMotion && (
                <motion.div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-10"
                  style={{ background: spotlight }}
                />
              )}

              {/* Workspace Top Chrome */}
              <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 border-b border-mm-divider bg-mm-section px-4 py-3 sm:px-5">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-7 w-7 place-items-center rounded-md border border-mm-border-strong bg-mm-tile text-[11px] font-bold text-mm-accent">
                    MM
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-mm-ink sm:text-sm">
                      MentorMatch Workspace
                    </p>
                    <p className="text-[11px] text-mm-subtle">
                      Illustrative interactive preview
                    </p>
                  </div>
                </div>

                {/* Shared-element animated mode tabs */}
                <div
                  role="tablist"
                  aria-label="Preview workspace mode"
                  className="relative inline-flex items-center rounded-xl border border-mm-border bg-mm-well p-1"
                >
                  {heroTabs.map((tab) => {
                    const isSelected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        onClick={() => setActiveTab(tab.id)}
                        className={`relative z-10 min-h-9 rounded-lg px-3 py-1 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-mm-accent ${
                          isSelected
                            ? "text-mm-primary-ink font-semibold"
                            : "text-mm-muted hover:text-mm-ink"
                        }`}
                      >
                        {isSelected && (
                          <motion.span
                            layoutId="hero-tab-pill"
                            transition={{
                              type: "spring",
                              stiffness: 360,
                              damping: 30,
                            }}
                            className="absolute inset-0 -z-10 rounded-lg bg-mm-primary"
                          />
                        )}
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dynamic Mode Content */}
              <div className="relative z-20 min-h-[275px] p-4 sm:p-6">
                <AnimatePresence mode="wait">
                  {activeTab === "match" && (
                    <motion.div
                      key="match"
                      initial={
                        reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
                      }
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-4"
                    >
                      <div className="flex items-start gap-3.5 rounded-xl border border-mm-border bg-mm-well p-4">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-mm-border-strong bg-mm-tile text-xs font-semibold text-mm-accent">
                          PM
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-mm-ink">
                              Peer mentor profile
                            </p>
                            <Badge className="rounded-md border border-mm-accepted-border bg-mm-accepted-bg text-xs text-mm-accepted-text">
                              Request accepted
                            </Badge>
                          </div>
                          <p className="mt-1 text-xs text-mm-muted">
                            Skills offered for 1:1 sessions
                          </p>
                          <div className="mt-2.5 flex flex-wrap gap-2">
                            {["System design", "Go", "PostgreSQL"].map(
                              (skill) => (
                                <span
                                  key={skill}
                                  className="rounded-md border border-mm-border-strong bg-mm-tile px-2.5 py-1 text-xs text-mm-accent"
                                >
                                  {skill}
                                </span>
                              )
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-mm-border bg-mm-well p-3.5">
                          <div className="flex items-center gap-2 text-xs text-mm-muted">
                            <RatingMark />
                            <span>Verified post-session ratings</span>
                          </div>
                          <p className="mt-2 text-sm font-medium text-mm-ink">
                            Reviews tied to each skill
                          </p>
                        </div>
                        <div className="rounded-xl border border-mm-border bg-mm-well p-3.5">
                          <div className="flex items-center gap-2 text-xs text-mm-accent">
                            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Redis-cached matching</span>
                          </div>
                          <p className="mt-2 text-sm font-medium text-mm-ink">
                            Recommended by wanted skills
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "session" && (
                    <motion.div
                      key="session"
                      initial={
                        reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
                      }
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="grid gap-4 sm:grid-cols-12"
                    >
                      {/* WebRTC Video Stage */}
                      <div className="flex flex-col justify-between rounded-xl border border-mm-border bg-mm-well p-4 sm:col-span-7">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <Badge className="rounded-md border border-mm-cyan/35 bg-mm-live-bg px-2 py-0.5 text-xs font-medium text-mm-cyan">
                              <span
                                className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-mm-cyan"
                                aria-hidden="true"
                              />
                              In progress
                            </Badge>
                            <span className="text-xs text-mm-muted">
                              WebRTC P2P
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => setTimerRunning((p) => !p)}
                            aria-label={
                              timerRunning
                                ? "Pause sample call timer"
                                : "Resume sample call timer"
                            }
                            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-mm-border-strong bg-mm-surface text-mm-body hover:text-mm-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-mm-accent"
                          >
                            {timerRunning ? (
                              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                            ) : (
                              <Play className="h-3.5 w-3.5" aria-hidden="true" />
                            )}
                          </button>
                        </div>

                        {/* Animated SVG Screen-Share Canvas Graphic */}
                        <div className="my-4 rounded-lg border border-mm-divider bg-mm-canvas p-3">
                          <div className="flex items-center justify-between text-[11px] text-mm-subtle">
                            <span>
                              {screenSharing
                                ? "Screen share active"
                                : "Camera view"}
                            </span>
                            <span className="font-mono text-sm font-semibold tabular-nums text-mm-ink">
                              {mins}:{secs}
                            </span>
                          </div>
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 260 58"
                            className="mt-2 h-14 w-full"
                          >
                            <rect
                              x="2"
                              y="6"
                              width="160"
                              height="46"
                              rx="6"
                              fill="#11140e"
                              stroke="#242a1e"
                            />
                            <line
                              x1="14"
                              y1="20"
                              x2="112"
                              y2="20"
                              stroke="#8fa654"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                            />
                            <line
                              x1="14"
                              y1="30"
                              x2="142"
                              y2="30"
                              stroke="#5d6a4f"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                            />
                            <line
                              x1="14"
                              y1="40"
                              x2="88"
                              y2="40"
                              stroke="#5d6a4f"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                            />
                            <rect
                              x="174"
                              y="6"
                              width="84"
                              height="46"
                              rx="6"
                              fill="#161b12"
                              stroke="#5d6a4f"
                            />
                            <circle cx="216" cy="24" r="8" fill="#8fa654" opacity="0.35" />
                            <path
                              d="M202 44 C205 36, 227 36, 230 44"
                              fill="none"
                              stroke="#b7cc7e"
                              strokeWidth="2"
                              strokeLinecap="round"
                            />
                          </svg>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            aria-pressed={micActive}
                            onClick={() => setMicActive((p) => !p)}
                            className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-mm-accent ${
                              micActive
                                ? "border-mm-border-strong bg-mm-tile text-mm-ink"
                                : "border-mm-rose-border bg-mm-rose-bg text-mm-rose-text"
                            }`}
                          >
                            <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                            {micActive ? "Mic on" : "Muted"}
                          </button>
                          <button
                            type="button"
                            aria-pressed={screenSharing}
                            onClick={() => setScreenSharing((p) => !p)}
                            className={`inline-flex min-h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-mm-accent ${
                              screenSharing
                                ? "border-mm-accepted-border bg-mm-accepted-bg text-mm-accepted-text"
                                : "border-mm-border-strong bg-mm-surface text-mm-muted"
                            }`}
                          >
                            <MonitorUp
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            Share screen
                          </button>
                        </div>
                      </div>

                      {/* Real-time Chat Thread */}
                      <div className="flex flex-col justify-between rounded-xl border border-mm-border bg-mm-well p-4 sm:col-span-5">
                        <div>
                          <p className="text-xs font-medium text-mm-muted">
                            Go WebSocket chat
                          </p>
                          <div className="mt-3 space-y-2.5">
                            <div className="w-fit max-w-[90%] rounded-xl rounded-tl-sm border border-mm-border bg-mm-surface px-3 py-2 text-xs text-mm-body">
                              Can we trace the Redis rate limiter next?
                            </div>
                            <div className="ml-auto w-fit max-w-[90%] rounded-xl rounded-tr-sm border border-mm-border-strong bg-mm-tile px-3 py-2 text-xs text-mm-ink">
                              Sharing my terminal window now.
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-mm-divider pt-3 text-[11px]">
                          <span className="text-mm-muted">Sample thread</span>
                          <span className="inline-flex items-center gap-1 font-medium text-mm-cyan">
                            <Check className="h-3 w-3" aria-hidden="true" />
                            Read receipt
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {activeTab === "analytics" && (
                    <motion.div
                      key="analytics"
                      initial={
                        reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
                      }
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="space-y-4"
                    >
                      <div className="rounded-xl border border-mm-border bg-mm-well p-4">
                        <div className="flex items-center justify-between gap-2">
                          <p className="text-sm font-semibold text-mm-ink">
                            CallEvent active minutes
                          </p>
                          <span className="text-xs text-mm-subtle">
                            Computed asynchronously via SQS
                          </span>
                        </div>
                        <div className="mt-4 space-y-3">
                          <div>
                            <div className="mb-1.5 flex justify-between text-xs text-mm-body">
                              <span>Mentor active participation</span>
                              <span className="text-mm-accent">Tracked</span>
                            </div>
                            <div className="h-2 overflow-hidden rounded-full bg-mm-active">
                              <motion.div
                                initial={
                                  reduceMotion ? { width: "78%" } : { width: 0 }
                                }
                                animate={{ width: "78%" }}
                                transition={{
                                  duration: 0.65,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="h-full rounded-full bg-mm-primary"
                              />
                            </div>
                          </div>
                          <div>
                            <div className="mb-1.5 flex justify-between text-xs text-mm-body">
                              <span>Mentee active participation</span>
                              <span className="text-mm-accepted-text">
                                Tracked
                              </span>
                            </div>
                            <div className="h-2 overflow-hidden rounded-full bg-mm-active">
                              <motion.div
                                initial={
                                  reduceMotion ? { width: "64%" } : { width: 0 }
                                }
                                animate={{ width: "64%" }}
                                transition={{
                                  duration: 0.65,
                                  delay: 0.08,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="h-full rounded-full bg-mm-emerald"
                              />
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-xl border border-mm-border bg-mm-well p-4 flex items-center justify-between gap-3">
                        <div>
                          <p className="text-xs text-mm-muted">
                            Post-session loop
                          </p>
                          <p className="mt-1 text-sm font-medium text-mm-ink">
                            Confidence delta and written peer feedback
                          </p>
                        </div>
                        <RatingMark />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Floating 3D bottom-left status badge */}
            <motion.div
              style={reduceMotion ? undefined : { z: 28 }}
              className="mt-3 sm:mt-0"
            >
              <div className="sm:absolute sm:-bottom-4 sm:left-4 sm:z-20 inline-flex items-center gap-2 rounded-xl border border-mm-border-strong bg-mm-tile/95 px-3.5 py-2 text-xs shadow-[0_18px_40px_-14px_rgba(0,0,0,0.9)]">
                <Video
                  className="h-3.5 w-3.5 text-mm-accent"
                  aria-hidden="true"
                />
                <span className="text-mm-body">
                  From discovery to video call in one tab
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
