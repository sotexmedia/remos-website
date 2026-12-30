import { RevealItem } from "@/components/ui/motion";
import { Container, SectionHeading } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

// The site's signature: the order's own status path from the app, with the
// app's status colors (Requested, Scheduled, Editing, Delivered).
const STEPS = [
  {
    status: "Requested",
    dot: "bg-pending",
    title: "An agent books",
    body: "Clients book online with live prices and only the times your team can make.",
  },
  {
    status: "Scheduled",
    dot: "bg-sky",
    title: "It lands on a route",
    body: "The shoot goes to the right photographer, with drive times and access notes.",
  },
  {
    status: "Editing",
    dot: "bg-violet",
    title: "The team gets to work",
    body: "Uploads, editing tasks and a chat on every shoot keep it moving.",
  },
  {
    status: "Delivered",
    dot: "bg-ok",
    title: "The client pays and downloads",
    body: "One branded link with previews, card payment, and full-size and MLS downloads.",
  },
];

export function HowItWorks() {
  return (
    <section className="relative border-y border-border/50 bg-deep/50 py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="How it works" title="From first booking to final delivery" />
        <div className="relative mt-16">
          <div aria-hidden className="absolute left-1.5 right-6 top-[7px] hidden h-px bg-white/10 md:block" />
          <div aria-hidden className="absolute bottom-6 left-[7px] top-2 w-px bg-white/10 md:hidden" />
          <ol className="relative grid gap-10 md:grid-cols-4 md:gap-8">
            {STEPS.map(({ status, dot, title, body }, i) => (
              <RevealItem key={status} delay={i * 0.05} className="relative flex gap-5 md:block">
                <span className="relative z-10 mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-deep md:mt-0">
                  <span className={cn("size-2.5 rounded-full", dot)} />
                </span>
                <div className="md:mt-6">
                  <p className="font-mono text-xs text-fg-muted">{status}</p>
                  <h3 className="mt-2 text-lg font-medium">{title}</h3>
                  <p className="mt-2 leading-relaxed text-fg-muted">{body}</p>
                </div>
              </RevealItem>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
