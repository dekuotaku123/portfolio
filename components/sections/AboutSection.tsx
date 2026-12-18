// components/sections/AboutSection.tsx
import { Bot, GitBranch, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const principles = [
  {
    icon: Bot,
    title: "Agents with guardrails",
    body: "Bounded loops, allowlisted tools and deterministic checks, so a model can help but never decide alone.",
  },
  {
    icon: GitBranch,
    title: "Code as a graph",
    body: "ASTs, call graphs and dependency DAGs turn a large codebase into something you can reason about.",
  },
  {
    icon: ShieldCheck,
    title: "Local-first & honest",
    body: "Runs on a laptop with local models, and every result says how it is known and what it could not verify.",
  },
];

export function AboutSection() {
  return (
    <section id="about" className="w-full py-24 md:py-32">
      <SectionHeading index="01" label="About" title="Code, but make it" accent="intelligent." />

      <div className="mx-auto max-w-2xl space-y-6 text-center text-sm leading-relaxed text-zinc-300 md:text-base">
        <Reveal delay={0.2}>
          <p>
            I&apos;m Sourav, a software engineer working where systems architecture, static analysis and applied AI
            meet. I build tools that live inside complex systems: agents that investigate incidents and check database
            migrations, graphs of repository dependencies, and autonomous browser agents for QA.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <p className="text-zinc-400">
            My path runs through parser design, LLM fine-tuning with QLoRA and DPO, observability and modern web
            infrastructure. I&apos;m deepening that practice through a B.Tech in Computer Science at the University of
            Engineering and Management, Kolkata.
          </p>
        </Reveal>
      </div>

      <ul className="mx-auto mt-16 grid max-w-4xl gap-4 text-left md:grid-cols-3">
        {principles.map(({ icon: Icon, title, body }, i) => (
          <Reveal
            as="li"
            key={title}
            delay={0.1 * (i + 1)}
            className="h-full rounded-2xl border border-white/10 bg-zinc-900/40 p-6 backdrop-blur-sm"
          >
            <Icon className="mb-4 text-amber-500" size={20} aria-hidden />
            <h3 className="mb-2 text-sm font-semibold text-white">{title}</h3>
            <p className="text-sm leading-relaxed text-zinc-400">{body}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
