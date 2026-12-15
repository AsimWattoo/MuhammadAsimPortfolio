import portfolioData from "@/data/portfolio.json";
import testimonialsData from "@/data/testimonials.json";
import technologiesData from "@/data/technologies.json";
import siteConfig from "@/data/site-config.json";
import type { Project, Testimonial, Technology } from "@/types/portfolio";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { CapabilitiesSection } from "@/components/CapabilitiesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { TechStackSection } from "@/components/TechStackSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactFooter } from "@/components/ContactFooter";

export default function Home() {
  const projects = portfolioData.portfolio as Project[];
  const testimonials = testimonialsData.testimonials as Testimonial[];
  const technologies = technologiesData.technologies as Technology[];

  return (
    <div className="min-h-screen bg-[#070709] text-[#F4F3EE]">
      <Navbar />
      <main>
        <HeroSection projectCount={projects.length} />
        <ExperienceSection />
        <ProjectsSection projects={projects} testimonials={testimonials} />
        <CapabilitiesSection />
        <TechStackSection technologies={technologies} />
        <TestimonialsSection testimonials={testimonials} />
      </main>
      <ContactFooter whatsappNumber={siteConfig.whatsapp.phoneNumber} />
    </div>
  );
}
