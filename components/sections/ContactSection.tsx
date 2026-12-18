// components/sections/ContactSection.tsx
"use client";

import { ArrowUpRight, Check, Copy, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { FiGithub, FiLinkedin } from "react-icons/fi";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/lib/data";

const channels = [
  { icon: Phone, label: "Phone", value: profile.phone.display, href: profile.phone.href },
  { icon: FiGithub, label: "GitHub", value: profile.github.handle, href: profile.github.url },
  { icon: FiLinkedin, label: "LinkedIn", value: profile.linkedin.handle, href: profile.linkedin.url },
];

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="w-full border-t border-white/10 py-24 md:py-32">
      <SectionHeading
        index="05"
        label="Contact"
        title="Let's build"
        accent="something together."
        description="Open to internships and software engineering roles, especially in developer tools, AI systems, observability or applied ML."
      />

      <Reveal className="mx-auto max-w-2xl">
        <div className="mb-4 flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-zinc-900/40 p-6 backdrop-blur-sm sm:flex-row sm:justify-between md:p-8">
          <div className="flex items-center gap-4 text-left">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-teal-400/10 text-teal-400">
              <Mail size={18} aria-hidden />
            </span>
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-widest text-zinc-500">Email</p>
              <a
                href={`mailto:${profile.email}`}
                className="text-base text-white transition-colors hover:text-teal-300 md:text-lg"
              >
                {profile.email}
              </a>
            </div>
          </div>
          <button
            type="button"
            onClick={copyEmail}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-medium text-white transition-colors hover:border-teal-400 hover:text-teal-300"
          >
            {copied ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
            <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
          </button>
        </div>
      </Reveal>

      <ul className="mx-auto grid max-w-2xl gap-4 sm:grid-cols-3">
        {channels.map(({ icon: Icon, label, value, href }, i) => {
          const external = href.startsWith("http");
          return (
            <Reveal as="li" key={label} delay={0.05 * (i + 1)}>
              <a
                href={href}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                className="group flex h-full flex-col gap-3 rounded-2xl border border-white/10 bg-zinc-900/40 p-5 text-left backdrop-blur-sm transition-colors hover:border-teal-400/50"
              >
                <span className="flex items-center justify-between text-zinc-400">
                  <Icon size={16} className="text-teal-400" aria-hidden />
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-teal-300"
                    aria-hidden
                  />
                </span>
                <span>
                  <span className="block font-mono-tech text-[11px] uppercase tracking-widest text-zinc-500">
                    {label}
                  </span>
                  <span className="block text-sm text-white">{value}</span>
                </span>
              </a>
            </Reveal>
          );
        })}
      </ul>
    </section>
  );
}
