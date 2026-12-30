"use client";

import { X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { ease } from "@/components/ui/motion";
import { site } from "@/config/site";

// The demo video in a pop-up. Every "View Demo" link points at #demo
// (site.links.demo); a click on one opens this instead of jumping, and a
// visit to /#demo opens it straight away, so the link can be shared.

const HASH = site.links.demo;

export function DemoVideo() {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const returnTo = useRef<HTMLElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    if (window.location.hash === HASH) history.replaceState(null, "", window.location.pathname + window.location.search);
    returnTo.current?.focus();
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest?.(`a[href="${HASH}"]`);
      if (!link || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      returnTo.current = link as HTMLElement;
      setOpen(true);
    };
    const onHash = () => window.location.hash === HASH && setOpen(true);
    document.addEventListener("click", onClick);
    window.addEventListener("hashchange", onHash);
    onHash();
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("hashchange", onHash);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    // On <html>, so the phone menu letting go of <body> doesn't undo it.
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      root.style.overflow = overflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${site.name} demo video`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-night/85 p-4 backdrop-blur-md sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={(e) => e.target === e.currentTarget && close()}
        >
          <motion.div
            className="relative w-full max-w-5xl"
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98, transition: { duration: 0.2, ease } }}
            transition={{ duration: 0.35, ease }}
          >
            <div className="mb-3 flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-fg">
                {site.name} in five minutes <span className="text-fg-muted">· full product demo</span>
              </p>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close the demo video"
                className="flex size-9 shrink-0 items-center justify-center rounded-full border border-border bg-white/[0.04] text-fg transition-colors hover:bg-white/10"
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="overflow-hidden rounded-xl border border-white/10 bg-black shadow-[0_40px_120px_-30px_#000]">
              <video
                src="/remos-demo.mp4"
                poster="/remos-demo-poster.jpg"
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="aspect-video w-full"
              >
                Your browser can&apos;t play this video. <a href="/remos-demo.mp4">Download the demo</a>.
              </video>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
