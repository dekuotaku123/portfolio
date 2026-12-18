// components/sections/WorkSection.tsx
import { ArrowUpRight } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Tag } from "@/components/ui/Tag";
import { projects, type Project } from "@/lib/data";

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const glow = index % 2 === 0 ? "245,158,11" : "45,212,191";

  return (
    <SpotlightCard glow={glow} className="text-left">
      <article className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-12">
        <div className="flex flex-col">
          <p className="mb-3 flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-widest">
            <span className="text-amber-500">{String(index + 1).padStart(2, "0")}</span>
            <span className="text-teal-300">{project.kicker}</span>
          </p>
          <h3 className="mb-3 text-2xl font-semibold tracking-tight text-white md:text-3xl">{project.name}</h3>
          <p className="mb-6 text-sm leading-relaxed text-zinc-400">{project.summary}</p>

          <ul className="mb-6 flex flex-wrap gap-2" aria-label="Tech stack">
            {project.stack.map((tech) => (
              <Tag key={tech}>{tech}</Tag>
            ))}
          </ul>

          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex w-fit items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-teal-400 hover:text-teal-300"
            >
              <FiGithub size={14} aria-hidden />
              View source
              <ArrowUpRight
                size={14}
                aria-hidden
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
              <span className="sr-only">for {project.name} on GitHub</span>
            </a>
          )}
        </div>

        <ul className="space-y-4 border-t border-white/10 pt-6 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
          {project.highlights.map((point) => (
            <li key={point} className="flex gap-3 text-sm leading-relaxed text-zinc-300">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-400" aria-hidden />
              {point}
            </li>
          ))}
        </ul>
      </article>
    </SpotlightCard>
  );
}

export function WorkSection() {
  return (
    <section id="work" className="w-full border-t border-white/10 py-24 md:py-32">
      <SectionHeading
        index="02"
        label="Work"
        title="Systems that investigate,"
        accent="map, test and review."
        description="Selected engineering work: agentic investigation tools, static analysis, fine-tuned LLMs and autonomous browser-testing infrastructure."
      />

      <div className="flex w-full flex-col gap-6">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={0.05}>
            <ProjectCard project={project} index={i} />
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-12 text-center">
        <a
          href="https://github.com/dekuotaku123?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-mono-tech text-xs uppercase tracking-widest text-zinc-400 transition-colors hover:text-teal-300"
        >
          More on GitHub <ArrowUpRight size={14} aria-hidden />
        </a>
      </Reveal>
    </section>
  );
}
