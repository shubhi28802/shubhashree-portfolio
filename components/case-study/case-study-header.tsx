import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { TodoMarker } from "@/components/ui/todo-marker";
import type { Project } from "@/content/projects";
import { isTodo } from "@/lib/todo";

/**
 * Statement masthead in a reference-style surface panel.
 */
export function CaseStudyHeader({ project }: { project: Project }) {
  const summary = !isTodo(project.caseStudy.summary)
    ? project.caseStudy.summary
    : !isTodo(project.shortDescription)
      ? project.shortDescription
      : null;

  return (
    <div className="px-gutter pt-8 pb-4 md:pt-10 md:pb-5">
      <Reveal
        rhythm="editorial"
        className="mx-auto max-w-content rounded-2xl border border-border bg-surface px-5 py-8 md:px-10 md:py-12"
      >
        <div className="flex flex-col gap-5 md:gap-6">
          <Eyebrow index={project.index}>{project.category}</Eyebrow>

          <h1 className="max-w-[14ch] text-display text-balance text-foreground">
            {project.title}
          </h1>

          {summary ? (
            <p className="max-w-[46ch] text-body-lg text-foreground-secondary">
              {summary}
            </p>
          ) : (
            <TodoMarker label="One-line summary" className="self-start" />
          )}
        </div>
      </Reveal>
    </div>
  );
}
