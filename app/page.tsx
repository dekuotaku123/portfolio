// app/page.tsx
import { ArrowUp } from "lucide-react";
import { SiteHeader } from "@/components/ui/SiteHeader";
import { SideRail } from "@/components/ui/SideRail";
import { InteractiveGraphCanvas } from "@/components/ui/InteractiveGraphCanvas";
import { MarqueeBanner } from "@/components/ui/MarqueeBanner";
import { IntroSection } from "@/components/sections/IntroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WorkSection } from "@/components/sections/WorkSection";
import { ArsenalSection } from "@/components/sections/ArsenalSection";
import { BackgroundSection } from "@/components/sections/BackgroundSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { focusAreas, profile } from "@/lib/data";

const container = "relative mx-auto w-full max-w-6xl px-6 md:px-12";

export default function Portfolio() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:text-zinc-950"
      >
        Skip to content
      </a>
      <SiteHeader />
      <SideRail />
      <InteractiveGraphCanvas />

      <main id="main">
        <div className={container}>
          <IntroSection />
        </div>

        <MarqueeBanner items={focusAreas} speed={40} />

        <div className={container}>
          <AboutSection />
          <WorkSection />
          <ArsenalSection />
          <BackgroundSection />
          <ContactSection />
        </div>
      </main>

      <footer className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-10 font-mono-tech text-xs text-zinc-500 sm:flex-row md:px-12">
          <span>
            © {new Date().getFullYear()} {profile.name}. Built in {profile.location.split(",")[0]}.
          </span>
          <a href="#intro" className="inline-flex items-center gap-1 transition-colors hover:text-white">
            Back to top <ArrowUp size={12} aria-hidden />
          </a>
        </div>
      </footer>
    </>
  );
}
