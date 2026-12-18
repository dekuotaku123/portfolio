// components/sections/IntroSection.tsx
import { ArrowDown, Mail } from "lucide-react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { Reveal } from "@/components/ui/Reveal";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { profile } from "@/lib/data";

export function IntroSection() {
  return (
    <section
      id="intro"
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center pb-16 pt-28"
    >
      <div className="relative z-10 flex max-w-2xl flex-col items-center text-center">
        <Reveal>
          <p className="mb-8 inline-flex items-center gap-2 rounded-full border border-teal-400/20 bg-teal-400/5 px-3 py-1 font-mono-tech text-[11px] uppercase tracking-widest text-teal-300">
            <span className="relative flex h-2 w-2" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-400" />
            </span>
            {profile.availability}
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mb-6 font-mono-tech text-xs uppercase tracking-[0.3em] text-zinc-400">{profile.role}</p>
        </Reveal>

        <Reveal delay={0.1}>
          <h1 className="mb-6 font-editorial text-5xl font-normal leading-[1.05] tracking-tight text-white sm:text-6xl md:text-8xl">
            {profile.firstName}
            <br />
            <span className="bg-gradient-to-r from-zinc-200 via-zinc-400 to-zinc-200 bg-clip-text pr-[0.12em] font-light italic text-transparent">
              {profile.lastName}
            </span>
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mb-6 font-editorial text-lg italic tracking-wide text-zinc-300 md:text-xl">
            &ldquo;{profile.tagline}&rdquo;
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mb-12 max-w-xl text-sm leading-relaxed text-zinc-400 md:text-base">
            {profile.summary}{" "}
            <span className="text-zinc-200">
              Studying computer science at the University of Engineering and Management, Kolkata.
            </span>
          </p>
        </Reveal>

        <Reveal delay={0.4} className="flex flex-wrap justify-center gap-3">
          <MagneticButton href="#work" variant="primary">
            View my work
          </MagneticButton>
          <MagneticButton href={profile.github.url}>
            <FiGithub size={15} aria-hidden /> GitHub
          </MagneticButton>
          <MagneticButton href={profile.linkedin.url}>
            <FiLinkedin size={15} aria-hidden /> LinkedIn
          </MagneticButton>
          <MagneticButton href={`mailto:${profile.email}`}>
            <Mail size={15} aria-hidden /> Email
          </MagneticButton>
        </Reveal>
      </div>

      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-8 hidden animate-bounce text-zinc-500 transition-colors hover:text-white md:block"
      >
        <ArrowDown size={18} />
      </a>
    </section>
  );
}
