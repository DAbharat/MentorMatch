import { Badge } from "@/components/ui/badge";
import SectionHeading from "@/components/landing/SectionHeading";
import Reveal from "@/components/landing/Reveal";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Search peers by the skills they offer and their ratings.",
    preview: (
      <div className="rounded-lg border border-mm-border bg-mm-well p-3">
        <p className="text-xs text-mm-muted">Search by skill</p>
        <span className="mt-2 inline-flex rounded-md border border-mm-border-strong px-2.5 py-1 text-xs text-mm-accent">
          System design
        </span>
      </div>
    ),
  },
  {
    number: "02",
    title: "Request",
    description: "Explain what you want to learn. The mentor can accept or reject.",
    preview: (
      <div className="flex flex-wrap gap-2">
        <Badge className="rounded-md border border-mm-pending-border bg-mm-pending-bg text-mm-pending-text">
          Pending
        </Badge>
        <Badge className="rounded-md border border-mm-accepted-border bg-mm-accepted-bg text-mm-accepted-text">
          Accepted
        </Badge>
      </div>
    ),
  },
  {
    number: "03",
    title: "Schedule",
    description: "Propose a time, then get a reminder 15 minutes before the session.",
    preview: (
      <div className="space-y-2 border-l border-mm-pending-border pl-3">
        <p className="text-xs text-mm-body">Choose a time together</p>
        <p className="text-xs font-medium text-mm-pending-text">
          Reminder · 15 minutes before
        </p>
      </div>
    ),
  },
  {
    number: "04",
    title: "Meet",
    description: "Work through the topic in chat or a peer-to-peer video call.",
    preview: (
      <div className="space-y-2" role="group" aria-label="Example conversation">
        <p className="w-fit rounded-lg rounded-tl-sm bg-mm-well px-3 py-2 text-xs text-mm-body">
          Could you review this approach?
        </p>
        <p className="ml-auto w-fit rounded-lg rounded-tr-sm bg-mm-active px-3 py-2 text-xs text-mm-ink">
          Let&apos;s walk through it.
        </p>
        <p className="text-right text-xs text-mm-cyan">Read</p>
      </div>
    ),
  },
  {
    number: "05",
    title: "Reflect",
    description: "Leave feedback and review active participation after the session.",
    preview: (
      <div className="space-y-3">
        <div>
          <div className="mb-1 flex justify-between text-xs text-mm-muted">
            <span>Mentee active time</span>
            <span>Example</span>
          </div>
          <div className="h-1.5 rounded-full bg-mm-well">
            <div className="h-1.5 w-3/5 rounded-full bg-mm-emerald" />
          </div>
        </div>
        <div>
          <div className="mb-1 flex justify-between text-xs text-mm-muted">
            <span>Mentor active time</span>
            <span>Example</span>
          </div>
          <div className="h-1.5 rounded-full bg-mm-well">
            <div className="h-1.5 w-4/5 rounded-full bg-mm-emerald" />
          </div>
        </div>
      </div>
    ),
  },
];

export default function WorkflowSteps() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="workflow-title"
      className="scroll-mt-20 bg-mm-canvas px-5 pt-10 pb-20 sm:px-7 sm:pt-12 sm:pb-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="workflow-title"
          title="A clear path from question to session"
          description="Find a peer, agree on a time, work together, and carry the learning forward."
        />

        <ol className="mt-10 grid gap-8 md:grid-cols-5 md:gap-6">
          {steps.map((step, index) => (
            <li key={step.number}>
              <Reveal delay={index * 0.045}>
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-mm-border-strong bg-mm-tile text-xs font-semibold tabular-nums text-mm-accent">
                    {step.number}
                  </span>
                  <span className="h-px flex-1 bg-mm-divider md:hidden" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-mm-ink">
                  {step.title}
                </h3>
                <p className="mt-2 min-h-[4.5rem] text-sm leading-6 text-mm-muted">
                  {step.description}
                </p>
                <div className="mt-4 min-h-24 border-t border-mm-divider pt-4">
                  {step.preview}
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
