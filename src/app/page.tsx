import portfolioData from "@/data/portfolio.json";
import testimonialsData from "@/data/testimonials.json";
import siteConfig from "@/data/site-config.json";
import type { Project, Testimonial } from "@/types/portfolio";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { TechStackSection } from "@/components/TechStackSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ContactFooter } from "@/components/ContactFooter";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { SectionParallax } from "@/components/SectionParallax";
import { FloatingActions } from "@/components/FloatingActions";

export default function Home() {
  const projects = portfolioData.portfolio as Project[];
  const testimonials = testimonialsData.testimonials as Testimonial[];

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#FAF8F5] text-[#18181B]">
        <Navbar />
        <SectionParallax>
          <main>
            <HeroSection />
            <ExperienceSection />
            <ProjectsSection projects={projects} testimonials={testimonials} />
            <TechStackSection />
            <TestimonialsSection testimonials={testimonials} />
          </main>
          <ContactFooter whatsappNumber={siteConfig.whatsapp.phoneNumber} />
        </SectionParallax>
        <FloatingActions
          whatsappNumber={siteConfig.whatsapp.phoneNumber}
          defaultMessage={siteConfig.whatsapp.defaultMessage}
        />
      </div>
    </SmoothScrollProvider>
  );
}
