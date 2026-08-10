import { Container } from "@/components/layout/container";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ProjectCard } from "@/components/work/project-card";
import { selectedWork } from "@/content/home";
import { projects } from "@/content/projects";

/**
 * Homepage selected work — compact two-up drop grid (reference_image_1).
 * Top padding alone bridges the hero; bottom gap comes from the next section.
 */
export function SelectedWork() {
  return (
    <Container
      as="section"
      className="flex flex-col gap-4 pt-section pb-0 md:gap-5"
    >
      <Reveal className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="text-[1.25rem] font-medium tracking-tight text-foreground md:text-[1.375rem]">
          {selectedWork.title}
        </h2>
        <Magnetic strength={6}>
          <ArrowLink href="/work">{selectedWork.action}</ArrowLink>
        </Magnetic>
      </Reveal>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-7">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            priority={index < 2}
          />
        ))}
      </div>
    </Container>
  );
}
