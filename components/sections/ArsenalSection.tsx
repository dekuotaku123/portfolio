// components/sections/ArsenalSection.tsx
import { Brain, Code2, Database, Layout, Server } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { skillGroups } from "@/lib/data";

const icons = [Code2, Layout, Server, Brain, Database];

export function ArsenalSection() {
  return (
    <section id="arsenal" className="w-full border-t border-white/10 py-24 md:py-32">
      <SectionHeading
        index="03"
        label="Arsenal"
        title="Technologies &"
        accent="stack depth."
        description="Languages, frameworks and infrastructure I use to ship real systems, from parsers and agents to dashboards."
      />

      <div className="grid w-full gap-4 text-left sm:grid-cols-2 lg:grid-cols-6">
        {skillGroups.map((group, i) => {
          const Icon = icons[i % icons.length];
          const accent = i % 2 === 0 ? "text-amber-500" : "text-teal-400";
          return (
            <Reveal
              key={group.title}
              delay={0.05 * i}
              className={i < 3 ? "h-full lg:col-span-2" : "h-full sm:last:col-span-2 lg:col-span-3 lg:last:col-span-3"}
            >
              <div className="h-full rounded-2xl border border-white/10 bg-zinc-900/40 p-6 backdrop-blur-sm transition-colors hover:border-white/20">
                <div className="mb-5 flex items-center gap-3">
                  <Icon size={18} className={accent} aria-hidden />
                  <h3 className="text-base font-semibold text-white">{group.title}</h3>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
