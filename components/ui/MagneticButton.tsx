// components/ui/MagneticButton.tsx
"use client";

import { motion, useReducedMotion, useSpring } from "framer-motion";
import { ReactNode, useRef } from "react";
import { cn } from "@/lib/utils";

type MagneticButtonProps = {
  children: ReactNode;
  href: string;
  className?: string;
  variant?: "primary" | "ghost";
};

const variants = {
  primary: "bg-white text-zinc-950 border-white hover:bg-teal-300 hover:border-teal-300",
  ghost: "bg-white/5 text-white border-white/10 hover:bg-white hover:text-zinc-950 hover:border-white",
};

export function MagneticButton({ children, href, className, variant = "ghost" }: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, { stiffness: 150, damping: 15, mass: 0.1 });
  const y = useSpring(0, { stiffness: 150, damping: 15, mass: 0.1 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current || reduceMotion) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    x.set((e.clientX - (left + width / 2)) * 0.3);
    y.set((e.clientY - (top + height / 2)) * 0.3);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const external = href.startsWith("http");

  return (
    <motion.a
      ref={ref}
      href={href}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      style={{ x, y }}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-colors",
        variants[variant],
        className,
      )}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {children}
    </motion.a>
  );
}
