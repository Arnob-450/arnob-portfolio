/**
 * page.js — Root page (/)
 * Sections in order: Hero, About, Certifications, Skills, Projects,
 * Education, Experience, Journey, Contact. The interactive network
 * background and command palette live in layout.js.
 */

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import EducationSection from "@/components/sections/EducationSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import JourneySection from "@/components/sections/JourneySection";
import ContactSection from "@/components/sections/ContactSection";
import ChatbotPlaceholder from "@/components/chatbot/ChatbotPlaceholder";

const Section = ({ id, label, children, bare = false }) => (
  <section id={id} aria-label={label} className="relative w-full">
    {bare ? children : <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>}
  </section>
);

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="flex w-full flex-col gap-28 pb-24 sm:gap-36 sm:pb-32 lg:gap-44">
        <HeroSection />

        <Section id="about" label="About me">
          <AboutSection />
        </Section>

        <Section id="certifications" label="Certifications and achievements">
          <CertificationsSection />
        </Section>

        <Section id="skills" label="Tech stack" bare>
          <SkillsSection />
        </Section>

        <Section id="projects" label="Projects">
          <ProjectsSection />
        </Section>

        <Section id="education" label="Education">
          <EducationSection />
        </Section>

        <Section id="experience" label="Experience">
          <ExperienceSection />
        </Section>

        <Section id="journey" label="My journey">
          <JourneySection />
        </Section>

        <Section id="contact" label="Contact">
          <ContactSection />
        </Section>
      </main>

      <Footer />
      <ChatbotPlaceholder />
    </>
  );
}
