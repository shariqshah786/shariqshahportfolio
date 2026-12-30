import { FloatingNav } from "@/components/layout/FloatingNav";
import { SideIndex } from "@/components/layout/SideIndex";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { TechLoop } from "@/components/sections/TechLoop";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { PersonalProjects } from "@/components/sections/PersonalProjects";
import { SkillsBento } from "@/components/sections/SkillsBento";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Services } from "@/components/sections/Services";
import { ContactSection } from "@/components/sections/ContactSection";
import { HeroHeadlineMotion } from "@/components/shared/HeroHeadlineMotion";
import { TechLogoLoop } from "@/components/shared/TechLogoLoop";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-bg text-fg">
      <FloatingNav />
      <SideIndex />
      <main id="main-content">
        <Hero
          headlineNode={<HeroHeadlineMotion />}
          background={
            <div className="absolute inset-0 overflow-hidden">
              <div className="aurora-drift absolute -top-24 left-[18%] h-[420px] w-[720px] rounded-full bg-[radial-gradient(ellipse_at_center,var(--accent-soft),transparent_68%)] opacity-90 blur-3xl" />
              <div className="aurora-drift-slow absolute -top-12 right-[6%] h-[360px] w-[520px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(148,163,184,0.10),transparent_70%)] blur-3xl" />
            </div>
          }
        />
        <TechLoop customLoop={<TechLogoLoop />} />
        <SelectedWork />
        <PersonalProjects />
        <SkillsBento />
        <ExperienceTimeline />
        <Services />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
