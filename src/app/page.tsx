import { ContactSection } from "@/components/ContactSection";
import { EducationSection } from "@/components/EducationSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";
import { SkillsSection } from "@/components/SkillsSection";
import { getAllProjects } from "@/lib/projects";

export default function HomePage() {
  const projects = getAllProjects();

  return (
    <>
      <HeroSection />
      <EducationSection />
      <ExperienceSection />
      <ProjectsShowcase projects={projects} />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
