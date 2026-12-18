// components/ui/SiteHeader.tsx
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, profile } from "@/lib/data";
import { useActiveSection } from "@/lib/useActiveSection";
import { cn } from "@/lib/utils";

/** Sticky top bar. On small screens it carries the section menu that SideRail provides on desktop. */
export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        open
          ? "border-b border-white/10 bg-zinc-950"
          : scrolled
            ? "border-b border-white/10 bg-zinc-950/80 backdrop-blur-md"
            : "border-b border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-12">
        <a href="#intro" className="group flex items-center gap-3" aria-label={`${profile.name}, back to top`}>
          <span className="grid h-8 w-8 place-items-center rounded-full border border-white/15 font-editorial text-sm italic text-white transition-colors group-hover:border-amber-500/60">
            {initials}
          </span>
          <span className="hidden font-mono-tech text-xs uppercase tracking-widest text-zinc-400 sm:inline">
            {profile.name}
          </span>
        </a>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="rounded-full border border-white/15 px-4 py-1.5 text-xs font-medium text-white transition-colors hover:border-teal-400 hover:text-teal-300"
          >
            Get in touch
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-9 w-9 place-items-center rounded-full text-zinc-300 hover:bg-white/5 lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Sections"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="mx-auto flex max-w-6xl flex-col px-6 pb-4">
              {navItems.map(({ id, label }, i) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    aria-current={active === id ? "location" : undefined}
                    className={cn(
                      "flex items-center gap-4 border-b border-white/5 py-3 font-mono-tech text-sm uppercase tracking-widest",
                      active === id ? "text-white" : "text-zinc-400",
                    )}
                  >
                    <span className="text-[11px] text-amber-500">{String(i).padStart(2, "0")}</span>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
