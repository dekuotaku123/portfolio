// components/sections/BackgroundSection.tsx
import { Award, GraduationCap } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications, education } from "@/lib/data";

export function BackgroundSection() {
  return (
    <section id="background" className="w-full py-24 md:py-32">
      <SectionHeading
        index="04"
        label="Background"
        title="Academic roots &"
        accent="certifications."
        description="Formal computer science education, plus focused machine learning coursework from leading institutions."
      />

      <div className="mx-auto grid max-w-4xl gap-4 text-left md:grid-cols-2 md:gap-10">
        <Reveal className="h-full">
          <div className="hover-line h-full py-8">
            <GraduationCap className="mb-4 text-amber-500" size={22} aria-hidden />
            <h3 className="mb-1 text-lg font-semibold text-white">{education.degree}</h3>
            <p className="mb-1 text-sm text-zinc-300">{education.school}</p>
            <p className="mb-6 font-mono-tech text-xs text-teal-400">{education.period}</p>
            <p className="mb-3 font-mono-tech text-[11px] uppercase tracking-widest text-zinc-500">Key coursework</p>
            <ul className="space-y-2">
              {education.coursework.map((course) => (
                <li key={course} className="flex gap-3 text-sm text-zinc-400">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-amber-500" aria-hidden />
                  {course}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="h-full">
          <div className="hover-line h-full py-8">
            <Award className="mb-4 text-teal-400" size={22} aria-hidden />
            <h3 className="mb-6 text-lg font-semibold text-white">Certifications</h3>
            <ul className="space-y-5">
              {certifications.map((cert) => (
                <li key={cert.name} className="border-l border-transparent pl-4 transition-colors duration-500 hover:border-teal-400/70">
                  <p className="text-sm font-medium text-zinc-200">{cert.name}</p>
                  <p className="font-mono-tech text-[11px] text-teal-400">{cert.issuer}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
