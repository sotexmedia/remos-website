import { Hash, Lock, Mic, Paperclip, Pause, Play, Search, Smile, Square } from "lucide-react";
import { cn } from "@/lib/cn";
import { Avatar, Photo } from "./bits";

// Mockups for the spotlight section. Every name, address and message is
// sample data.

/* ---------- Team chat ---------- */

export function ChatMockup() {
  return (
    <div className="flex h-[440px] text-[11px] @xl:h-[480px]">
      <aside className="hidden w-44 shrink-0 flex-col border-r border-border/70 bg-[#0a1a30] p-3 @xl:flex">
        <p className="px-1.5 text-[10px] font-medium uppercase tracking-wider text-fg-muted/70">Channels</p>
        <ul className="mt-2 space-y-0.5">
          {[
            ["general", false, 0],
            ["shoots-today", false, 3],
            ["editing", false, 0],
            ["office", true, 0],
          ].map(([name, priv, unread]) => (
            <li
              key={name as string}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-1.5 py-1",
                name === "shoots-today" ? "bg-accent/15 text-fg" : "text-fg-muted",
              )}
            >
              {priv ? <Lock className="size-3" /> : <Hash className="size-3" />}
              <span className="flex-1 truncate">{name as string}</span>
              {(unread as number) > 0 && <span className="rounded-full bg-accent px-1.5 text-[9px] font-semibold text-white">{unread as number}</span>}
            </li>
          ))}
        </ul>
        <p className="mt-5 px-1.5 text-[10px] font-medium uppercase tracking-wider text-fg-muted/70">Direct messages</p>
        <ul className="mt-2 space-y-1">
          {["Maya Torres", "Leo Kim", "Ana & Chris"].map((n, i) => (
            <li key={n} className="flex items-center gap-2 px-1.5 text-fg-muted">
              <span className="relative">
                <Avatar name={n} className="size-5 text-[8px]" />
                {i < 2 && <span className="absolute -bottom-0.5 -right-0.5 size-2 rounded-full border border-[#0a1a30] bg-ok" />}
              </span>
              <span className="truncate">{n}</span>
            </li>
          ))}
        </ul>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-center justify-between border-b border-border/70 px-4 py-2.5">
          <div>
            <p className="flex items-center gap-1 font-medium text-fg">
              <Hash className="size-3.5 text-fg-muted" /> shoots-today
            </p>
            <p className="text-[10px] text-fg-muted">Today&apos;s shoots, access notes and changes</p>
          </div>
          <Search className="size-3.5 text-fg-muted" />
        </div>

        <div className="flex-1 space-y-4 overflow-hidden px-4 py-4">
          <Message name="Maya Torres" time="8:02 AM">
            Gate code for 412 Palm Ave is <span className="font-mono text-fg">2580</span>. Owner&apos;s dog will be in the yard 🐕
            <Reactions items={[["👍", 3], ["🙌", 1]]} />
          </Message>
          <Message name="Leo Kim" time="9:41 AM">
            Twilight at Harbor Point is on for tonight. Sky looks perfect.
            <div className="mt-2 flex gap-1.5">
              <Photo variant={0} className="h-16 w-24 rounded-md" />
              <Photo variant={3} className="h-16 w-24 rounded-md" />
            </div>
            <p className="mt-1.5 text-[10px] font-medium text-accent-hover">4 replies · last reply 2m ago</p>
          </Message>
          <Message name="Chris Allen" time="9:44 AM">
            <span className="rounded bg-accent/15 px-1 text-accent-hover">@Leo Kim</span> drone batteries are charged and in the van.
            <Reactions items={[["🔥", 2]]} />
          </Message>
        </div>

        <div className="m-3 mt-0 flex items-center gap-2 rounded-lg border border-border/80 bg-card/60 px-3 py-2 text-fg-muted">
          <Paperclip className="size-3.5" />
          <span className="flex-1 truncate">Message #shoots-today</span>
          <Smile className="size-3.5" />
        </div>
      </div>
    </div>
  );
}

function Message({ name, time, children }: { name: string; time: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-2.5">
      <Avatar name={name} className="size-7 text-[9px]" />
      <div className="min-w-0">
        <p>
          <span className="font-medium text-fg">{name}</span> <span className="ml-1 text-[10px] text-fg-muted/70">{time}</span>
        </p>
        <div className="mt-0.5 leading-relaxed text-fg/85">{children}</div>
      </div>
    </div>
  );
}

function Reactions({ items }: { items: [string, number][] }) {
  return (
    <div className="mt-1.5 flex gap-1">
      {items.map(([e, n]) => (
        <span key={e} className="rounded-full border border-border/80 bg-card/60 px-1.5 py-0.5 text-[10px]">
          {e} <span className="text-fg-muted">{n}</span>
        </span>
      ))}
    </div>
  );
}

/* ---------- Screen recordings ---------- */

const CHAPTERS = [
  ["0:00", "Opening the order"],
  ["0:42", "Uploading the photos"],
  ["1:35", "Sending the delivery"],
];

export function RecordingMockup() {
  return (
    <div className="grid gap-4 p-4 text-[11px] @2xl:grid-cols-[1.5fr_1fr]">
      <div>
        <div className="relative aspect-video overflow-hidden rounded-lg border border-border/70 bg-[#0c1e36]">
          {/* A recorded screen */}
          <div className="absolute inset-3 rounded-md border border-border/60 bg-deep/90 p-2.5">
            <div className="flex gap-2">
              <div className="w-1/4 space-y-1.5">
                {[70, 55, 80, 50, 65].map((w, i) => (
                  <div key={i} className="h-1.5 rounded-full bg-white/10" style={{ width: `${w}%` }} />
                ))}
              </div>
              <div className="grid flex-1 grid-cols-3 gap-1.5">
                {[0, 1, 2, 3, 4, 5].map((v) => (
                  <Photo key={v} variant={v} className="aspect-[4/3] rounded-sm" />
                ))}
              </div>
            </div>
          </div>
          {/* Camera bubble */}
          <div className="absolute bottom-3 left-3 size-16 overflow-hidden rounded-full border-2 border-white/80 bg-gradient-to-b from-[#c9a98a] to-[#6b4f3a] shadow-lg @xl:size-20">
            <div className="absolute left-1/2 top-[22%] size-[38%] -translate-x-1/2 rounded-full bg-[#e3c3a3]" />
            <div className="absolute bottom-[-18%] left-1/2 h-[45%] w-[78%] -translate-x-1/2 rounded-t-full bg-[#2c3e5c]" />
          </div>
          {/* Captions */}
          <p className="absolute bottom-4 left-1/2 max-w-[60%] -translate-x-1/2 rounded bg-black/70 px-2 py-0.5 text-center text-[10px] text-white">
            Then drag the edited photos straight in here.
          </p>
        </div>
        <div className="mt-2.5 flex items-center gap-2.5">
          <Play className="size-3.5 fill-fg text-fg" />
          <div className="relative h-1 flex-1 rounded-full bg-white/10">
            <div className="h-full w-[38%] rounded-full bg-accent" />
            {[0, 0.3, 0.68].map((x) => (
              <span key={x} className="absolute top-1/2 h-2.5 w-0.5 -translate-y-1/2 bg-fg/60" style={{ left: `${x * 100}%` }} />
            ))}
          </div>
          <span className="font-mono text-[10px] text-fg-muted">0:52 / 2:20</span>
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {["❤️ 4", "👍 6", "👏 2"].map((r) => (
            <span key={r} className="rounded-full border border-border/80 bg-card/60 px-2 py-0.5 text-[10px]">
              {r}
            </span>
          ))}
          <span className="ml-auto text-[10px] text-fg-muted">Seen by 9</span>
        </div>
      </div>

      <div className="space-y-3">
        <div className="rounded-lg border border-border/80 bg-card/70 p-3">
          <p className="text-[10px] font-medium uppercase tracking-wider text-violet">Summary</p>
          <p className="mt-1.5 leading-relaxed text-fg/85">
            How to deliver a shoot: open the order, upload the edited photos, check the property website and send the delivery.
          </p>
        </div>
        <div className="rounded-lg border border-border/80 bg-card/70 p-3">
          <p className="text-[10px] font-medium uppercase tracking-wider text-fg-muted">Chapters</p>
          <ul className="mt-1.5 space-y-1">
            {CHAPTERS.map(([t, c]) => (
              <li key={t} className="flex gap-2">
                <span className="font-mono text-accent-hover">{t}</span>
                <span className="text-fg/85">{c}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border border-violet/30 bg-violet/[0.07] p-3">
          <p className="font-medium text-fg">Make a document</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {["SOP", "How-to guide", "Meeting notes", "Email"].map((d, i) => (
              <span
                key={d}
                className={cn("rounded-full px-2 py-0.5 text-[10px]", i === 0 ? "bg-violet text-white" : "border border-border/80 text-fg-muted")}
              >
                {d}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** The floating recorder controls, shown over the recording mockup. */
export function RecorderPill() {
  return (
    <div className="flex items-center gap-2.5 rounded-full border border-white/10 bg-[#0a1a30]/95 py-1.5 pl-1.5 pr-3 text-[11px] shadow-[0_20px_50px_-15px_#000] backdrop-blur">
      <span className="size-9 rounded-full border-2 border-white/80 bg-gradient-to-b from-[#c9a98a] to-[#6b4f3a]" />
      <span className="flex items-center gap-1.5 font-mono text-fg">
        <span className="size-2 animate-pulse rounded-full bg-[#f87171]" /> 01:24
      </span>
      <Mic className="size-3.5 text-fg-muted" />
      <Pause className="size-3.5 text-fg-muted" />
      <Square className="size-3.5 fill-[#f87171] text-[#f87171]" />
    </div>
  );
}

/* ---------- Marketing Studio ---------- */

export function MarketingMockup() {
  return (
    <div className="p-4 text-[11px]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[10px] text-fg-muted">1840 Harbor Point Dr · Marketing</p>
          <p className="mt-0.5 text-[13px] font-semibold text-fg">Marketing Studio</p>
        </div>
        <div className="flex rounded-full border border-border bg-deep p-0.5 text-[10px]">
          <span className="rounded-full bg-accent px-2.5 py-0.5 text-white">English</span>
          <span className="px-2.5 py-0.5 text-fg-muted">Español</span>
        </div>
      </div>

      <div className="mt-4 grid gap-3 @2xl:grid-cols-[1fr_0.9fr]">
        <div className="space-y-3">
          <Copy label="Headline">Sunset views over the water, steps from the marina</Copy>
          <Copy label="MLS description" meta="812 / 1,000">
            Wake up to wide water views in this light-filled 3-bedroom home on a quiet cul-de-sac. The open kitchen flows to a screened
            lanai and heated pool, and the primary suite has its own private balcony…
          </Copy>
          <div className="flex flex-wrap gap-1">
            {["Full description", "Facebook", "TikTok", "LinkedIn", "Email"].map((t) => (
              <span key={t} className="rounded-full border border-border/80 px-2 py-0.5 text-[10px] text-fg-muted">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-border/80 bg-card/70 p-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-medium uppercase tracking-wider text-fg-muted">Instagram</span>
            <span className="text-[10px] text-accent-hover">Copy</span>
          </div>
          <Photo variant={0} className="mt-2 aspect-[4/3] rounded-md" />
          <p className="mt-2 leading-relaxed text-fg/85">
            Golden hour, every single night 🌅 3 beds, a heated pool and a lanai made for slow evenings. Link in bio for the full tour.
          </p>
          <p className="mt-1.5 text-accent-hover">#waterfront #justlisted #floridahomes</p>
        </div>
      </div>
    </div>
  );
}

function Copy({ label, meta, children }: { label: string; meta?: string; children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-border/80 bg-card/70 p-3">
      <div className="flex items-center justify-between">
        <span className="text-[10px] font-medium uppercase tracking-wider text-fg-muted">{label}</span>
        <span className="text-[10px] text-fg-muted/70">{meta ?? <span className="text-accent-hover">Copy</span>}</span>
      </div>
      <p className="mt-1.5 leading-relaxed text-fg/90">{children}</p>
    </div>
  );
}
