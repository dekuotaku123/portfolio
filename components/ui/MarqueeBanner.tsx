// components/ui/MarqueeBanner.tsx
"use client";

import { motion, useReducedMotion } from "framer-motion";

type MarqueeBannerProps = {
  items: string[];
  /** Seconds for one full loop. */
  speed?: number;
};

export function MarqueeBanner({ items, speed = 35 }: MarqueeBannerProps) {
  const reduceMotion = useReducedMotion();
  // Two identical halves: scrolling by -50% lands exactly on the start of the second half.
  const track = [...items, ...items, ...items, ...items];

  return (
    <div
      className="relative my-20 w-full overflow-hidden border-y border-white/10 bg-white/[0.02] py-5"
      aria-label={items.join(", ")}
      role="marquee"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-32 bg-gradient-to-r from-[#09090b] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-32 bg-gradient-to-l from-[#09090b] to-transparent" />

      <motion.div
        aria-hidden
        animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
        transition={{ duration: speed, repeat: Infinity, ease: "linear" }}
        className="flex w-max select-none items-center whitespace-nowrap"
      >
        {track.map((item, idx) => (
          <span
            key={idx}
            className="flex items-center gap-12 pr-12 font-mono-tech text-xs uppercase tracking-widest text-zinc-400"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-teal-400/60" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
