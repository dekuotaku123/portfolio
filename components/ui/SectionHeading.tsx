// components/ui/SectionHeading.tsx
import { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: ReactNode;
  accent: ReactNode;
  description?: ReactNode;
};

export function SectionHeading({ index, label, title, accent, description }: SectionHeadingProps) {
  return (
    <header className="mb-16 flex flex-col items-center text-center md:mb-20">
      <Reveal>
        <p className="mb-6 flex items-center justify-center gap-3 font-mono-tech text-xs uppercase tracking-[0.2em] text-zinc-400">
          <span className="h-px w-6 bg-zinc-600" aria-hidden />
          <span className="text-amber-500">{index}</span> — {label}
          <span className="h-px w-6 bg-zinc-600" aria-hidden />
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="font-editorial text-3xl font-normal leading-[1.2] tracking-tight text-white md:text-5xl">
          {title} <span className="font-light italic text-zinc-300">{accent}</span>
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={0.2}>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-400">{description}</p>
        </Reveal>
      )}
    </header>
  );
}
