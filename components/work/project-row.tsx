import { ArrowRight } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ProjectCover } from "@/components/work/project-cover";
import { ProjectHeading } from "@/components/work/project-parts";
import { TodoMarker } from "@/components/ui/todo-marker";
import type { Project } from "@/content/projects";
import { isTodo } from "@/lib/todo";

/**
 * The densest tier: a project as a line of the index rather than a composition.
 *
 * Having a third weight below `feature` and `split` is what stops the section
 * reading as four of the same thing. Same stretched-link rule applies — nothing
 * between the link and the `article` may be transformed.
 */
export function ProjectRow({ project }: { project: Project }) {
  return (
    <article className="group relative border-t border-border">
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-element py-element sm:gap-stack">
        <span
          aria-hidden
          className="type-mono-label tabular-nums text-foreground-muted"
        >
          {project.index}
        </span>

        <Reveal rhythm="body" amount={0.4} className="flex min-w-0 flex-col gap-1.5">
          <ProjectHeading project={project} className="text-h3" />

          <p className="type-meta text-foreground-muted uppercase [transition-property:color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] group-hover:text-foreground-secondary">
            {project.category}
          </p>

          {isTodo(project.shortDescription) ? (
            <TodoMarker label="One-line description" className="mt-1 self-start" />
          ) : (
            <p className="max-w-measure text-body-sm text-foreground-secondary">
              {project.shortDescription}
            </p>
          )}
        </Reveal>

        <div className="flex items-center gap-element">
          <div className="hidden w-40 shrink-0 sm:block lg:w-56">
            <ProjectCover
              project={project}
              ratio="landscape"
              sizes="(min-width: 1024px) 224px, 160px"
              reveal={false}
            />
          </div>
          <ArrowRight
            aria-hidden
            strokeWidth={1.75}
            className="size-5 shrink-0 text-foreground-muted [transition-property:color,transform] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] group-hover:text-accent motion-safe:group-hover:translate-x-[var(--distance-nudge)]"
          />
        </div>
      </div>
    </article>
  );
}
