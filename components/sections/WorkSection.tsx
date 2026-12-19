// components/sections/WorkSection.tsx
import Image from "next/image";
import { ArrowUpRight, Globe } from "lucide-react";
import { FiGithub } from "react-icons/fi";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { projects, type Project } from "@/lib/data";
import { cn } from "@/lib/utils";

const linkClass =
  "hover-underline group/link inline-flex w-fit items-center gap-2 pb-1 text-xs font-medium uppercase tracking-widest text-white transition-colors hover:text-teal-300";
const arrowClass = "transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5";

function ProjectRow({ project, index }: { project: Project; index: number }) {
  const flip = index % 2 === 1;
  // Live demo when deployed, GitHub otherwise.
  const primary = project.live ?? project.repo;

  return (
    <article className="hover-line group grid gap-10 py-14 text-left lg:grid-cols-2 lg:gap-16 md:py-20">
      <div className={cn("flex flex-col", flip && "lg:order-2")}>
        <p className="mb-3 flex items-center gap-3 font-mono-tech text-[11px] uppercase tracking-widest">
          <span className="text-amber-500">{String(index + 1).padStart(2, "0")}</span>
          <span className="h-px w-8 bg-white/15 transition-all duration-700 group-hover:w-16 group-hover:bg-teal-300/70" aria-hidden />
          <span className="text-teal-300">{project.kicker}</span>
        </p>
        <h3 className="mb-3 text-2xl font-semibold tracking-tight text-white md:text-3xl">
          {primary ? (
            <a
              href={primary}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-teal-300"
            >
              {project.name}
              <ArrowUpRight size={20} aria-hidden className="text-zinc-500" />
            </a>
          ) : (
            project.name
          )}
        </h3>
        <p className="mb-6 text-sm leading-relaxed text-zinc-400">{project.summary}</p>

        <ul className="mb-6 space-y-3">
          {project.highlights.map((point) => (
            <li key={point} className="flex gap-3 text-sm leading-relaxed text-zinc-300">
              <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-teal-400" aria-hidden />
              {point}
            </li>
          ))}
        </ul>

        <ul className="mb-6 flex flex-wrap gap-2" aria-label="Tech stack">
          {project.stack.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-x-8 gap-y-3">
          {project.live && (
            <a href={project.live} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <Globe size={14} aria-hidden />
              Live demo
              <ArrowUpRight size={14} aria-hidden className={arrowClass} />
              <span className="sr-only">of {project.name}</span>
            </a>
          )}
          {project.repo && (
            <a href={project.repo} target="_blank" rel="noopener noreferrer" className={linkClass}>
              <FiGithub size={14} aria-hidden />
              GitHub
              <ArrowUpRight size={14} aria-hidden className={arrowClass} />
              <span className="sr-only">repository for {project.name}</span>
            </a>
          )}
        </div>
      </div>

      {project.image && (
        <div className={cn("lg:pt-8", flip && "lg:order-1")}>
          <a
            href={primary ?? project.image}
            target="_blank"
            rel="noopener noreferrer"
            className="block overflow-hidden rounded-lg"
            tabIndex={-1}
            aria-hidden
          >
            <Image
              src={project.image}
              alt=""
              // A browser extension can tag <img> before hydration; ignore that attribute mismatch.
              suppressHydrationWarning
              width={1600}
              height={900}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-auto w-full opacity-90 transition duration-500 group-hover:scale-[1.02] group-hover:opacity-100"
            />
          </a>
        </div>
      )}
    </article>
  );
}

export function WorkSection() {
  return (
    <section id="work" className="w-full py-24 md:py-32">
      <SectionHeading
        index="02"
        label="Work"
        title="Systems that investigate,"
        accent="map, test and audit."
        description="Selected engineering work: agentic investigation tools, static analysis, compliance auditing and autonomous browser-testing infrastructure."
      />

      <div className="flex w-full flex-col">
        {projects.map((project, i) => (
          <Reveal key={project.name} delay={0.05}>
            <ProjectRow project={project} index={i} />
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
