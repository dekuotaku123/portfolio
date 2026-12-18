// components/sections/ArsenalSection.tsx
"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, MousePointerClick } from "lucide-react";
import { useMemo, useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects, skillGroups } from "@/lib/data";
import { fallbackTech, techAliases, techMeta } from "@/lib/techMeta";
import { cn } from "@/lib/utils";

type Tech = { name: string; category: string };

const ALL = "All";
const categories = [ALL, ...skillGroups.map((g) => g.title)];
const techs: Tech[] = skillGroups.flatMap((g) => g.items.map((name) => ({ name, category: g.title })));

function projectsUsing(name: string) {
  const names = [name, ...(techAliases[name] ?? [])];
  return projects.filter((p) => p.stack.some((s) => names.includes(s)));
}

function TechTile({ tech, active, onSelect }: { tech: Tech; active: boolean; onSelect: () => void }) {
  const { icon: Icon, color } = techMeta[tech.name] ?? fallbackTech;
  const count = projectsUsing(tech.name).length;

  return (
    <motion.li
      layout
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ type: "spring", stiffness: 380, damping: 30 }}
    >
      <button
        type="button"
        onClick={onSelect}
        onMouseEnter={onSelect}
        onFocus={onSelect}
        aria-pressed={active}
        className={cn(
          "group relative flex h-full w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border px-3 py-5 text-center transition-all duration-300",
          active
            ? "-translate-y-1 bg-white/[0.06]"
            : "border-white/10 bg-zinc-900/40 hover:-translate-y-1 hover:border-white/25",
        )}
        style={active ? { borderColor: `${color}99`, boxShadow: `0 10px 30px -10px ${color}` } : undefined}
      >
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300",
            active && "opacity-100",
          )}
          style={{ background: `radial-gradient(120px circle at 50% 30%, ${color}26, transparent 70%)` }}
        />
        <Icon
          size={28}
          aria-hidden
          className={cn("relative transition-all duration-300 group-hover:scale-110", !active && "text-zinc-400")}
          style={active ? { color } : undefined}
        />
        <span className={cn("relative text-xs font-medium", active ? "text-white" : "text-zinc-300")}>{tech.name}</span>
        {count > 0 && (
          <span
            className="absolute right-2 top-2 grid h-4 min-w-4 place-items-center rounded-full bg-white/10 px-1 font-mono-tech text-[9px] text-zinc-300"
            title={`Used in ${count} project${count > 1 ? "s" : ""}`}
          >
            {count}
          </span>
        )}
      </button>
    </motion.li>
  );
}

function DetailPanel({ tech }: { tech: Tech }) {
  const { icon: Icon, color } = techMeta[tech.name] ?? fallbackTech;
  const used = projectsUsing(tech.name);

  return (
    <div className="relative h-full overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/60 p-6 backdrop-blur-sm">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl transition-colors duration-500"
        style={{ background: `${color}33` }}
      />
      <AnimatePresence mode="wait">
        <motion.div
          key={tech.name}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
          className="relative"
          aria-live="polite"
        >
          <div className="mb-5 flex items-center gap-4">
            <span
              className="grid h-14 w-14 place-items-center rounded-xl border border-white/10 bg-black/40"
              style={{ color }}
            >
              <Icon size={28} aria-hidden />
            </span>
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-widest text-zinc-500">{tech.category}</p>
              <h3 className="text-2xl font-semibold tracking-tight text-white">{tech.name}</h3>
            </div>
          </div>

          <p className="mb-3 font-mono-tech text-[11px] uppercase tracking-widest text-zinc-500">
            {used.length > 0 ? `Shipped in ${used.length} project${used.length > 1 ? "s" : ""}` : "Toolkit"}
          </p>

          {used.length > 0 ? (
            <ul className="space-y-2">
              {used.map((p) => (
                <li key={p.name}>
                  <a
                    href={p.repo ?? "#work"}
                    {...(p.repo && { target: "_blank", rel: "noopener noreferrer" })}
                    className="group/link flex items-center justify-between gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-2.5 transition-colors hover:border-white/20 hover:bg-white/[0.05]"
                  >
                    <span>
                      <span className="block text-sm text-white">{p.name}</span>
                      <span className="block text-xs text-zinc-500">{p.kicker}</span>
                    </span>
                    <ArrowUpRight
                      size={14}
                      aria-hidden
                      className="shrink-0 text-zinc-500 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-white"
                    />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm leading-relaxed text-zinc-400">
              Part of my day-to-day toolkit across coursework, side projects and experiments.
            </p>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export function ArsenalSection() {
  const [category, setCategory] = useState(ALL);
  const [selected, setSelected] = useState<Tech>(techs[0]);

  const visible = useMemo(() => (category === ALL ? techs : techs.filter((t) => t.category === category)), [category]);

  const pickCategory = (c: string) => {
    setCategory(c);
    if (c !== ALL && selected.category !== c) {
      const first = techs.find((t) => t.category === c);
      if (first) setSelected(first);
    }
  };

  return (
    <section id="arsenal" className="w-full border-t border-white/10 py-24 md:py-32">
      <SectionHeading
        index="03"
        label="Arsenal"
        title="Technologies &"
        accent="stack depth."
        description="Hover or tap any tool to see where I've actually shipped it."
      />

      <Reveal className="mb-8 flex justify-center">
        <div
          role="tablist"
          aria-label="Filter technologies"
          className="flex max-w-full flex-wrap justify-center gap-1 rounded-2xl border border-white/10 bg-zinc-900/60 p-1 backdrop-blur-sm sm:rounded-full"
        >
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              role="tab"
              aria-selected={category === c}
              onClick={() => pickCategory(c)}
              className={cn(
                "relative shrink-0 rounded-full px-4 py-1.5 text-xs font-medium transition-colors",
                category === c ? "text-zinc-950" : "text-zinc-400 hover:text-white",
              )}
            >
              {category === c && (
                <motion.span
                  layoutId="arsenal-pill"
                  className="absolute inset-0 rounded-full bg-white"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative">{c}</span>
            </button>
          ))}
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="grid gap-4 text-left lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="lg:order-2">
            <div className="lg:sticky lg:top-24">
              <DetailPanel tech={selected} />
            </div>
          </div>

          <div className="lg:order-1">
            <motion.ul layout className="grid grid-cols-3 gap-3 sm:grid-cols-4 xl:grid-cols-5">
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((tech) => (
                  <TechTile
                    key={tech.name}
                    tech={tech}
                    active={selected.name === tech.name}
                    onSelect={() => setSelected(tech)}
                  />
                ))}
              </AnimatePresence>
            </motion.ul>
            <p className="mt-4 flex items-center gap-2 font-mono-tech text-[11px] text-zinc-500">
              <MousePointerClick size={12} aria-hidden />
              {techs.length} tools · badge = number of projects using it
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
