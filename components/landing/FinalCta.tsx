import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function FinalCta() {
  return (
    <section
      aria-labelledby="final-cta-title"
      className="px-5 pb-20 sm:px-7 sm:pb-24 lg:px-8"
    >
      <div className="mx-auto max-w-7xl rounded-2xl border border-mm-border bg-mm-surface px-5 py-8 sm:px-8 sm:py-10 lg:flex lg:items-center lg:justify-between lg:gap-10 lg:px-10">
        <div className="max-w-2xl">
          <h2
            id="final-cta-title"
            className="text-2xl font-semibold tracking-tight text-mm-ink sm:text-3xl"
          >
            What would you like to learn next?
          </h2>
          <p className="mt-3 text-base leading-7 text-mm-muted">
            Find a peer with that skill, send a request, and choose a time to
            meet.
          </p>
        </div>
        <div className="mt-6 flex flex-wrap items-center gap-3 lg:mt-0 lg:shrink-0">
          <Button
            asChild
            className="h-12 rounded-xl bg-mm-primary px-5 text-sm font-semibold text-mm-primary-ink shadow-none hover:bg-mm-primary-hover active:bg-mm-primary-active focus-visible:ring-2 focus-visible:ring-mm-primary/50"
          >
            <Link href="/sign-up">Create your account</Link>
          </Button>
          <Link
            href="/sign-in"
            className="inline-flex min-h-11 items-center rounded-lg px-3 text-sm font-medium text-mm-body underline-offset-4 hover:text-mm-ink hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mm-accent"
          >
            Sign in
          </Link>
        </div>
      </div>
    </section>
  );
}
