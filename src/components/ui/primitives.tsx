import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/cn";
import { Reveal } from "./motion";

export function Container({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

type ButtonProps = {
  href: string;
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  arrow?: boolean;
  className?: string;
  children: React.ReactNode;
};

/** Every call to action is a link; destinations come from src/config/site.ts. */
export function Button({ href, variant = "primary", size = "md", arrow, className, children }: ButtonProps) {
  const Tag = href.startsWith("/") ? Link : "a";
  return (
    <Tag
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-[background-color,border-color,color,transform] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.98]",
        size === "md" ? "h-9 px-4 text-sm" : "h-12 px-5 text-[15px]",
        variant === "primary" &&
          "bg-accent text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.16)] hover:bg-[#2f7bf5]",
        variant === "secondary" && "border border-white/10 bg-white/[0.04] text-fg shadow-[inset_0_1px_0_rgb(255_255_255/0.06)] hover:bg-white/[0.08]",
        variant === "ghost" && "text-fg-muted hover:text-fg",
        className,
      )}
    >
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden />}
    </Tag>
  );
}

export function Eyebrow({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("text-sm font-medium text-accent-hover", className)}>{children}</p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  body,
  align = "center",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  align?: "center" | "left";
  className?: string;
}) {
  return (
    <Reveal className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl", className)}>
      {eyebrow && <Eyebrow className="mb-4">{eyebrow}</Eyebrow>}
      <h2 className="text-[2rem] font-medium leading-[1.1] tracking-[-0.02em] text-balance sm:text-5xl">{title}</h2>
      {body && <p className="mt-5 text-lg leading-relaxed text-fg-muted text-pretty">{body}</p>}
    </Reveal>
  );
}


/** Marks a product visual as a mockup so it is never mistaken for a real screenshot. */
export function MockupNote({ className }: { className?: string }) {
  return (
    <p className={cn("text-center font-mono text-xs text-fg-muted/70", className)}>
      Illustrative mockup · sample data
    </p>
  );
}
