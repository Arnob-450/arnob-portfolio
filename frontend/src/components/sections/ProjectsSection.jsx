"use client";

/**
 * ProjectsSection.jsx
 * Two-column grid of project windows; the second column is offset on large
 * screens so the grid reads as a staggered gallery.
 */

import projects from "@/data/projects";
import ProjectCard from "@/components/projects/ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ProjectsSection() {
  return (
    <div className="w-full">
      <SectionHeading
        index="04"
        label="Projects"
        title="Things I've built and shipped."
        subtitle="Every one of these is live. Open them, click around, read the code."
      />

      <div className="grid grid-cols-1 gap-14 md:grid-cols-2 md:gap-x-10 md:gap-y-16">
        {projects.map((project, i) => (
          <div key={project.id} className={i % 2 === 1 ? "md:translate-y-16" : undefined}>
            <ProjectCard project={project} index={i} />
          </div>
        ))}
      </div>
      <div className="hidden md:block md:h-16" aria-hidden="true" />
    </div>
  );
}
