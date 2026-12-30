"use client";

import { ArrowRight, Play } from "lucide-react";
import { motion } from "motion/react";
import { DashboardMockup } from "@/components/mockups/dashboard";
import { BrowserFrame } from "@/components/mockups/frames";
import { ease } from "@/components/ui/motion";
import { Button, Container, MockupNote } from "@/components/ui/primitives";
import { site } from "@/config/site";

// One entrance on load: the text fades and rises, then the product view.
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease },
});

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36">
      <Container className="relative">
        <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <motion.a
              {...rise(0)}
              href="#ai"
              className="group inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg"
            >
              Now connects to ChatGPT, Claude and other AI assistants
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </motion.a>
            <motion.h1
              {...rise(0.05)}
              className="mt-6 max-w-[13ch] text-[2.5rem] font-medium leading-[1.04] tracking-[-0.02em] text-balance sm:text-6xl lg:text-[4.5rem]"
            >
              Every shoot, from booking to paid delivery
            </motion.h1>
          </div>
          <motion.div {...rise(0.1)} className="lg:pb-2">
            <p className="max-w-[36rem] text-lg leading-relaxed text-fg-muted text-pretty sm:text-xl">
              Agents book online, each shoot lands on a real route, and clients pay before they download. {site.name} runs it for
              real estate photographers and media teams.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href={site.links.getStarted} size="lg" arrow>
                Get Started
              </Button>
              <Button href={site.links.demo} size="lg" variant="secondary">
                <Play className="size-4 fill-current" aria-hidden /> View Demo
              </Button>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease }}
          className="relative mt-14 sm:mt-20"
        >
          <BrowserFrame scene>
            <DashboardMockup />
          </BrowserFrame>
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-night to-transparent" />
        </motion.div>
        <MockupNote className="relative -mt-4 pb-4" />
      </Container>
    </section>
  );
}
