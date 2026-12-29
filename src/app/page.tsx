import HeroSection from "@/components/custom/sections/heroSection";
import ServicesSection from "@/components/custom/sections/worksSection";
import ProjectsSection from "@/components/custom/sections/projectsSection";
import SkillsSection from "@/components/custom/sections/technologiesSection";
import WildlifeSection from "@/components/custom/sections/wildlifeSection";
import ContactSection from "@/components/custom/sections/contactSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <SkillsSection />
      <WildlifeSection />
      <ContactSection />
    </main>
  );
}
