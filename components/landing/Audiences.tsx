import { Card } from "@/components/ui/card";
import Reveal from "@/components/landing/Reveal";
import SectionHeading from "@/components/landing/SectionHeading";

const audiences = [
  {
    title: "For learners",
    description: "Bring a skill or a question you want to work through.",
    items: [
      "Find peers by the skills they offer and their ratings.",
      "Explain what you want to learn in your request.",
      "Meet in chat or video, then leave a review.",
    ],
  },
  {
    title: "For mentors",
    description: "Share the skills and experience you want to offer.",
    items: [
      "Show the skills you can help others practice.",
      "Accept or reject incoming mentorship requests.",
      "Run sessions and review active participation analytics.",
    ],
  },
];

export default function Audiences() {
  return (
    <section
      aria-labelledby="audiences-title"
      className="bg-mm-canvas px-5 py-20 sm:px-7 sm:py-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="audiences-title"
          title="One community, two ways to take part"
          description="People can learn in one mentorship and share what they know in another."
        />

        <div className="mt-9 grid gap-4 md:grid-cols-2">
          {audiences.map((audience, index) => (
            <Reveal key={audience.title} delay={index * 0.06}>
              <Card className="h-full gap-0 rounded-2xl border-mm-border bg-mm-surface p-5 text-mm-ink shadow-none sm:p-6">
                <h3 className="text-xl font-semibold">{audience.title}</h3>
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
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
