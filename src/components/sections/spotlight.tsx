import { Check, Megaphone, MessagesSquare, ScreenShare, type LucideIcon } from "lucide-react";
import { BrowserFrame } from "@/components/mockups/frames";
import { ChatMockup, MarketingMockup, RecorderPill, RecordingMockup } from "@/components/mockups/spotlight";
import { Reveal } from "@/components/ui/motion";
import { Container, Glow, MockupNote, SectionHeading } from "@/components/ui/primitives";
import { cn } from "@/lib/cn";

// Three tools that stand in for apps people pay for separately. Every claim
// is in the app today (remos: docs/SYSTEM.md, "Team chat", "Screen
// recordings", "Marketing Studio").
const SPOTLIGHTS: {
  id: string;
  icon: LucideIcon;
  label: string;
  replaces: string;
  plan: string;
  title: string;
  body: string;
  points: string[];
  visual: React.ReactNode;
}[] = [
  {
    id: "chat",
    icon: MessagesSquare,
    label: "Team Chat",
    replaces: "In place of Slack",
    plan: "Every plan",
    title: "Your team's conversations, in the same place as the work.",
    body: "Channels for the whole team or a private group, direct messages, threads, @mentions and reactions. Photographers and editors chat from their own portals on their phones, and clients never see it.",
    points: [
      "Open and private channels, plus direct messages with up to eight people",
      "Photos, videos and files right in the conversation",
      "Phone notifications, and an email if you've been away",
      "A separate chat on every shoot for the people working on it",
    ],
    visual: (
      <BrowserFrame url="Rem.os · Chat" scene>
        <ChatMockup />
      </BrowserFrame>
    ),
  },
  {
    id: "recordings",
    icon: ScreenShare,
    label: "Recordings",
    replaces: "In place of Loom",
    plan: "Recording in every plan · transcripts and documents on Team",
    title: "Record it once. Share it with a link.",
    body: "Record your screen with your camera in a bubble, then share a link anyone can watch. Rem.os writes the transcript, summary and chapters, cuts out silences and filler words, and turns what you said into an SOP, a how-to guide, notes or an email.",
    points: [
      "A floating camera bubble and controls over any tab or app",
      "Captions, reactions, comments, and who watched",
      "Save it as an SOP for your photographers and editors",
      "Record a walkthrough right from an order",
    ],
    visual: (
      <div className="relative">
        <BrowserFrame url="Rem.os · Recordings" scene>
          <RecordingMockup />
        </BrowserFrame>
        <div className="absolute -bottom-9 right-6 hidden sm:block">
          <RecorderPill />
        </div>
      </div>
    ),
  },
  {
    id: "marketing-studio",
    icon: Megaphone,
    label: "Marketing Studio",
    replaces: "Listing copy, done",
    plan: "Team and Studio plans",
    title: "Listing copy, written from the photos.",
    body: "Once a shoot is delivered, Marketing Studio writes the headline, MLS description, full description, Instagram, Facebook, TikTok and LinkedIn posts, and an email, in English and in Spanish. Edit anything and copy it, and your agents can open the same marketing kit from their portal.",
    points: [
      "An MLS description under 1,000 characters, with no contact details",
      "Spanish written fresh, not translated word for word",
      "A Fair Housing check on every piece, in both languages, with what to say instead",
      "Free on every delivered shoot, for you and your agents",
    ],
    visual: (
      <BrowserFrame url="Rem.os · Marketing" scene>
        <MarketingMockup />
      </BrowserFrame>
    ),
  },
];

export function Spotlight() {
  return (
    <section id="tools" className="relative overflow-hidden border-t border-border/50 py-24 sm:py-32">
      <Glow className="left-1/2 top-0 h-[30rem] w-[60rem] -translate-x-1/2 bg-accent/10" />
      <Container className="relative">
        <SectionHeading
          eyebrow="One less subscription. Or three."
          title="Chat, recordings and marketing, built in."
          body="The apps your team pays for on the side are already part of Rem.os, connected to your orders, your team and your clients."
        />

        <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-2">
          {SPOTLIGHTS.map(({ id, icon: Icon, label, replaces }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="flex items-center gap-2 rounded-full border border-border/70 bg-card/50 px-3.5 py-1.5 text-sm transition-colors hover:border-accent/50"
              >
                <Icon className="size-4 text-accent-hover" />
                <span className="font-medium">{label}</span>
                <span className="text-fg-muted">· {replaces}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-10 space-y-6 sm:mt-14">
          {SPOTLIGHTS.map((s, i) => {
            const flip = i % 2 === 1;
            return (
              <article key={s.id} id={s.id} className="scroll-mt-24 py-12 sm:py-16" aria-labelledby={`${s.id}-title`}>
                <div className={cn("grid items-center gap-12 lg:gap-16", flip ? "lg:grid-cols-[1.2fr_0.8fr]" : "lg:grid-cols-[0.8fr_1.2fr]")}>
                  <Reveal className={cn(flip && "lg:order-2")}>
                    <p className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/12 px-2.5 py-1 text-xs font-medium text-accent-hover">
                        <s.icon className="size-3.5" /> {s.label}
                      </span>
                      <span className="text-xs font-medium text-fg-muted">{s.replaces}</span>
                    </p>
                    <h3 id={`${s.id}-title`} className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.03em] text-balance sm:text-4xl">
                      {s.title}
                    </h3>
                    <p className="mt-5 text-lg leading-relaxed text-fg-muted text-pretty">{s.body}</p>
                    <ul className="mt-8 space-y-3">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-start gap-3">
                          <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/15">
                            <Check className="size-3 text-accent-hover" />
                          </span>
                          <span className="text-fg/90">{p}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-6 text-xs text-fg-muted">{s.plan}</p>
                  </Reveal>

                  <Reveal delay={0.1} className={cn("relative", flip && "lg:order-1")}>
                    <Glow className="inset-x-10 inset-y-10 bg-accent/15" />
                    <div className="relative">{s.visual}</div>
                    <MockupNote className="relative mt-12" />
                  </Reveal>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
