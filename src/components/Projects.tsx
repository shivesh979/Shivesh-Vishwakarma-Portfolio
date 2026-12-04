import { projects } from "@/data/portfolio";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      eyebrow="Projects"
      title="Systems built end to end, not demos."
      description="Each project below is described from its actual implementation and public repository. Metrics shown are documented project results — nothing here is estimated."
    >
      <div className="grid gap-5 xl:grid-cols-2">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 90} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
