import HeroSection from "@/components/custom/sections/heroSection";
import ServicesSection from "@/components/custom/sections/worksSection";
import ProjectsSection from "@/components/custom/sections/projectsSection";
import SkillsSection from "@/components/custom/sections/technologiesSection";
import WildlifeSection from "@/components/custom/sections/wildlifeSection";
import BlogSection from "@/components/custom/sections/blogSection";
import ContactSection from "@/components/custom/sections/contactSection";

// Check the blog for new posts at most once an hour.
export const revalidate = 3600;

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ServicesSection />
      <ProjectsSection />
      <SkillsSection />
      <WildlifeSection />
      <BlogSection />
      <ContactSection />
    </main>
  );
}
