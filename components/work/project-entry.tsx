import Link from "next/link";

import { Eyebrow } from "@/components/ui/eyebrow";
import { ProjectCover } from "@/components/work/project-cover";
import {
  ProjectDescription,
  ProjectHeading,
  ProjectRecord,
} from "@/components/work/project-parts";
import type { Project } from "@/content/projects";

/**
 * A project as an archive record — cover on the left, full metadata on the right.
 *
 * Every entry uses the same split composition so the archive reads as one
 * consistent index rather than a sequence of layout experiments.
 *
 * One stretched case-study link covers the card; the live project link sits
 * above it with `pointer-events-auto` so both destinations work.
 */
export function ProjectEntry({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  return (
    <article className="group relative grid items-center gap-stack lg:grid-cols-2">
      <Link
        href={`/work/${project.slug}`}
        className="absolute inset-0 z-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        aria-label={`Read the ${project.title} case study`}
      />

      <div className="pointer-events-none relative z-10 min-w-0">
        <ProjectCover
          project={project}
          ratio="split"
          priority={priority}
          sizes="(min-width: 1024px) 560px, 100vw"
        />
      </div>

      <div className="pointer-events-none relative z-10 flex min-w-0 flex-col items-start gap-element">
        <Eyebrow index={project.index} className="self-start">
          {project.category}
        </Eyebrow>
        <ProjectHeading project={project} as="h2" className="text-h2" />
        <ProjectDescription project={project} className="text-body" />
        <ProjectRecord project={project} className="w-full pt-2" />
      </div>
    </article>
  );
}
