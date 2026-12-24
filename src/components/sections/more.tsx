import {
  Clapperboard,
  Globe,
  Megaphone,
  MessageSquareText,
  MessagesSquare,
  MonitorPlay,
  Ruler,
  ScreenShare,
  ShoppingBag,
  SlidersHorizontal,
  Store,
  Trees,
  WandSparkles,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/ui/motion";
import { Container, SectionHeading } from "@/components/ui/primitives";

// Everything here is in the app today (remos: docs/SYSTEM.md). `plan` marks
// what starts at a higher plan; the rest is in every plan.
const TOOLS: { icon: LucideIcon; title: string; body: string; plan?: string }[] = [
  {
    icon: Globe,
    title: "Property websites",
    body: "A website for every listing, branded with the agent or unbranded for the MLS. 3D tours play right on the page, and it goes live once the order is delivered and paid.",
  },
  {
    icon: Megaphone,
    title: "Marketing Studio",
    body: "Listing copy written from the photos: headline, MLS description, Instagram, Facebook, TikTok and LinkedIn posts, and an email. In English and in Spanish.",
    plan: "Team",
  },
  {
    icon: Clapperboard,
    title: "Video and reel scripts",
    body: "Listing videos and social reels written in your house style and tone, from a few questions. Chat with the writer to change any part.",
    plan: "Team",
  },
  {
    icon: ScreenShare,
    title: "Screen recordings",
    body: "Record your screen with a camera bubble and share a link. Get a transcript, summary and chapters, then turn it into an SOP, how-to guide, notes or email.",
    plan: "Transcripts on Team",
  },
  {
    icon: WandSparkles,
    title: "AI photo retouching",
    body: "One-tap virtual twilight and rain away. Remove things by name, like “the trash cans”, or expand a photo to a new shape instead of cropping it.",
  },
  {
    icon: SlidersHorizontal,
    title: "Photo and video editor",
    body: "Crop, adjust colors and draw lot lines on photos. Trim videos on a timeline with text, logos and music, then export for any shape, including 9:16 reels.",
  },
  {
    icon: ShoppingBag,
    title: "Studio add-ons for clients",
    body: "Clients buy extra edits like twilight, restyles and photo-to-video clips right from their gallery, at your prices, made through your AutoHDR account.",
  },
  {
    icon: MonitorPlay,
    title: "Video review",
    body: "Versions of every cut, with time-stamped notes. Clients review the cut you release, even before they pay.",
  },
  {
    icon: Ruler,
    title: "CubiCasa floor plans",
    body: "Connect your CubiCasa account and floor plan orders start a CubiCasa draft by themselves, with the finished plans brought into the order.",
  },
  {
    icon: Trees,
    title: "Community photos",
    body: "Build a library of amenity photos by community. New shoots are matched by address, so you can add the pool and clubhouse to a listing in a click.",
  },
  {
    icon: Store,
    title: "Stock photo and video store",
    body: "Sell photos and video of the areas you cover, one at a time or in packs, on their own pages and on the download page of shoots nearby.",
  },
  {
    icon: MessagesSquare,
    title: "Live chat and announcements",
    body: "Put your GoHighLevel chat widget on your client pages, and show a bar with news or a heads-up on your booking pages or for your team.",
  },
];

export function More() {
  return (
    <section id="marketing" className="relative border-t border-border/50 py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Beyond the shoot"
          title="Marketing, editing and more. Built in."
          body="The tools you'd otherwise pay for one by one: websites, listing copy, scripts, AI retouching, recordings and new ways to earn from every shoot."
        />
        <div className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TOOLS.map(({ icon: Icon, title, body, plan }, i) => (
            <Reveal
              key={title}
              delay={(i % 4) * 0.06}
              className="group flex flex-col rounded-2xl border border-border/70 bg-card/40 p-6 transition-colors duration-300 hover:border-[#35517a] hover:bg-card/70"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="flex size-9 items-center justify-center rounded-lg bg-accent/12 text-accent-hover">
                  <Icon className="size-4" />
                </span>
                {plan && (
                  <span className="rounded-full border border-border/70 px-2.5 py-0.5 text-[11px] font-medium text-fg-muted">{plan}</span>
                )}
              </div>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">{body}</p>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-fg-muted/80">
          <MessageSquareText className="size-4" /> Plan tags show where a tool starts. Everything else is in every plan.
        </p>
      </Container>
    </section>
  );
}
