import { Play } from "lucide-react";
import { Reveal } from "@/components/ui/motion";
import { Button, Container } from "@/components/ui/primitives";
import { site } from "@/config/site";

export function FinalCta() {
  return (
    <section id="contact" className="relative overflow-hidden py-28 sm:py-36">
      <Container className="relative">
        <Reveal className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-medium leading-[1.05] tracking-[-0.02em] text-balance sm:text-6xl">
            Start your 30-day free trial
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fg-muted">
            Everything is included and no card is needed. Add your services and team, then share your booking page.
          </p>
          <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button href={site.links.getStarted} size="lg" arrow>
              Get Started
            </Button>
            <Button href={site.links.demo} size="lg" variant="secondary">
              <Play className="size-4 fill-current" aria-hidden /> View Demo
            </Button>
          </div>
          {site.contactEmail && (
            <p className="mt-8 text-sm text-fg-muted">
              Or email us at{" "}
              <a href={`mailto:${site.contactEmail}`} className="text-fg underline decoration-border underline-offset-4 hover:decoration-accent">
                {site.contactEmail}
              </a>
            </p>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
