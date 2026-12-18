// components/ui/SideRail.tsx
"use client";

import { navItems } from "@/lib/data";
import { useActiveSection } from "@/lib/useActiveSection";
import { cn } from "@/lib/utils";

/** Desktop-only vertical section navigation. */
export function SideRail() {
  const activeSection = useActiveSection();

  return (
    <nav
      aria-label="Sections"
      className="fixed left-8 top-1/2 z-50 hidden -translate-y-1/2 flex-col gap-10 lg:flex xl:left-12"
    >
      <div className="absolute bottom-2 left-[5px] top-2 -z-10 w-px bg-white/10" aria-hidden />

      {navItems.map(({ id, label }) => {
        const isActive = activeSection === id;
        return (
          <a
            key={id}
            href={`#${id}`}
            aria-current={isActive ? "location" : undefined}
            className="group relative flex h-3 items-center"
          >
            <span className="absolute left-0 flex w-[11px] justify-center" aria-hidden>
              <span
                className={cn(
                  "rounded-full transition-all duration-300",
                  isActive
                    ? "h-2.5 w-2.5 bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.4)]"
                    : "h-1.5 w-1.5 bg-zinc-600 group-hover:scale-110 group-hover:bg-zinc-400",
                )}
              />
            </span>
            <span
              className={cn(
                "pl-8 font-mono-tech text-[11px] uppercase tracking-widest transition-all duration-300",
                isActive
                  ? "translate-x-0 text-white opacity-100"
                  : "-translate-x-2 text-zinc-500 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100",
              )}
            >
              {label}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
