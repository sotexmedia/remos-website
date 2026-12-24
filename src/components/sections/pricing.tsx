"use client";

import { Check } from "lucide-react";
import { motion } from "motion/react";
import { ease } from "@/components/ui/motion";
import { Button, Container, SectionHeading } from "@/components/ui/primitives";
import { plans, TRIAL_DAYS, type Plan } from "@/config/pricing";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

export function Pricing() {
  return (
    <section id="pricing" className="relative border-t border-border/50 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Pricing"
          title="Simple pricing. Powerful possibilities."
          body={`Every plan starts with a ${TRIAL_DAYS}-day free trial with everything included. No card needed.`}
        />

        <div className="mx-auto mt-14 grid max-w-6xl gap-5 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <PlanCard key={plan.name} plan={plan} delay={i * 0.08} />
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-2xl text-center text-sm leading-relaxed text-fg-muted/80">
          Prices in US dollars, billed monthly. A listing counts once, the first time its order is delivered. Change or cancel your plan any time from Billing.
        </p>
      </Container>
    </section>
  );
}

function PlanCard({ plan, delay }: { plan: Plan; delay: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease }}
      className={cn(
        "relative flex flex-col rounded-2xl border p-8 transition-colors duration-300",
        plan.featured
          ? "border-accent/50 bg-gradient-to-b from-raised/80 to-card/60 shadow-[0_30px_80px_-30px_#438bff66]"
          : "border-border/70 bg-card/40 hover:border-[#35517a]",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3 left-8 rounded-full bg-accent px-3 py-1 text-xs font-medium text-white">{plan.badge}</span>
      )}
      <h3 className="text-lg font-semibold">{plan.name}</h3>
      <p className="mt-1 text-sm text-fg-muted">{plan.audience}</p>
      <div className="mt-8 flex items-end gap-1.5">
        <span className="text-5xl font-semibold tracking-tight">${plan.monthly}</span>
        <span className="mb-1.5 text-sm text-fg-muted">/ month</span>
      </div>
      <p className="mt-3 text-sm font-medium text-accent-hover">{plan.listings}</p>
      <Button href={site.links.getStarted} variant={plan.featured ? "primary" : "secondary"} className="mt-8 h-11 w-full">
        Start free trial
      </Button>
      <ul className="mt-8 space-y-3 border-t border-border/60 pt-8">
        {plan.features.map((f) => (
          <li key={f} className="flex items-start gap-3 text-sm">
            <Check className="mt-0.5 size-4 shrink-0 text-accent-hover" />
            <span className="text-fg/90">{f}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
