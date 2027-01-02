// Rem.os plans, as the app sells them (remos: src/lib/domain/plans.ts and
// docs/SYSTEM.md section 23). Keep these in step with the app when a price
// or plan changes.

export type Plan = {
  name: string;
  audience: string;
  /** Price per month in US dollars. */
  monthly: number;
  /** How many listings a month are included. */
  listings: string;
  /** Highlights the plan. */
  featured?: boolean;
  /** Optional label over a plan, e.g. "Most popular". Only use once it's true. */
  badge?: string;
  features: string[];
};

/** Every plan starts with this, with everything included and no card. */
export const TRIAL_DAYS = 30;

export const plans: Plan[] = [
  {
    name: "Solo",
    audience: "Everything to run your shoots.",
    monthly: 79,
    listings: "30 listings a month, then $5 each",
    features: [
      "Online booking pages",
      "Scheduling and photographer app",
      "Delivery galleries and invoices",
      "Card payments, texts and emails",
      "Property websites",
      "Marketing kit: listing copy, graphics and flyers",
      "Referral program",
      "Reports: pay, profit, clients",
      "Emails and web address on your own domain",
      "Webhooks to your CRM",
      "100 AI photo edits a month",
    ],
  },
  {
    name: "Team",
    audience: "For a busy crew.",
    monthly: 197,
    listings: "Unlimited listings",
    featured: true,
    features: [
      "Everything in Solo",
      "Video and reel scripts, with a writer to chat with",
      "Recording transcripts, summaries and documents",
      "250 AI photo edits a month",
    ],
  },
  {
    name: "Studio",
    audience: "An AI assistant for your office.",
    monthly: 349,
    listings: "Unlimited listings",
    features: [
      "Everything in Team",
      "AI assistant for your office, with a voice",
      "API and AI connector",
      "500 AI photo edits a month",
    ],
  },
];
