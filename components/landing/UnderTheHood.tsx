import { Card } from "@/components/ui/card";
import Reveal from "@/components/landing/Reveal";
import SectionHeading from "@/components/landing/SectionHeading";

const systems = [
  {
    title: "Real-time connections",
    description:
      "A custom Go WebSocket server handles chat, presence, and call signalling.",
    proof: "k6 scenario configured to ramp up to 800 concurrent users",
  },
  {
    title: "Account protection",
    description:
      "JWT refresh-token rotation, CSRF protection, account lockout, and tiered rate limiting.",
    proof: "Auth and abuse controls",
  },
  {
    title: "Session reminders",
    description:
      "EventBridge Scheduler and SQS handle reminders, with a dead-letter queue for jobs that fail.",
    proof: "Reminder sent 15 minutes before a session",
  },
  {
    title: "Cached lists and analytics",
    description:
      "Redis caching supports frequently used lists and dashboards.",
    proof: "Redis-backed reads",
  },
];

const stack = ["Next.js", "Go", "PostgreSQL", "Redis", "AWS", "WebRTC"];

export default function UnderTheHood() {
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
          description="The platform keeps discovery, communication, scheduling, and follow-up in one workflow."
        />

        <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {systems.map((system, index) => (
            <Reveal key={system.title} delay={index * 0.05}>
              <Card className="flex h-full flex-col gap-0 rounded-xl border-mm-border bg-mm-surface p-5 text-mm-ink shadow-none">
                <h3 className="text-base font-semibold">{system.title}</h3>
                <p className="mt-3 text-sm leading-6 text-mm-body md:min-h-[4.5rem]">
                  {system.description}
                </p>
                <p className="mt-auto border-t border-mm-divider pt-3 text-xs leading-5 text-mm-muted md:min-h-[3.25rem]">
                  {system.proof}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2">
          <p className="mr-2 text-sm font-medium text-mm-muted">Technology</p>
          {stack.map((item) => (
            <span
              key={item}
              className="inline-flex min-h-9 items-center rounded-md border border-mm-border px-3 text-xs font-medium text-mm-body"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
