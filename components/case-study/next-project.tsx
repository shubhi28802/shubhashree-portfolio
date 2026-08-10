import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { TodoMarker } from "@/components/ui/todo-marker";
import type { Project } from "@/content/projects";
import { isTodo } from "@/lib/todo";

/**
 * Next project — soft panel closer, reference card language.
 */
export function NextProject({ project }: { project: Project }) {
  return (
    <div className="px-gutter py-8 md:py-12">
      <Reveal
        rhythm="editorial"
        amount={0.35}
        className="mx-auto max-w-content rounded-2xl border border-border bg-surface px-5 py-8 md:px-8 md:py-10"
      >
        <div className="flex flex-col gap-5">
          <Eyebrow>Next project</Eyebrow>

          <Link
            href={`/work/${project.slug}`}
            className="group flex min-h-11 items-end justify-between gap-6"
          >
            <div className="flex min-w-0 flex-col gap-2">
              <span className="type-meta text-foreground-muted uppercase [transition-property:color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] group-hover:text-foreground-secondary">
                {project.index} — {project.category}
              </span>
              <span className="inline-block text-h1 text-foreground [transition-property:color,transform] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] group-hover:text-accent motion-safe:group-hover:translate-x-[var(--distance-nudge)]">
                {project.title}
              </span>
              {isTodo(project.shortDescription) ? (
                <TodoMarker
                  label="One-line description"
                  className="self-start"
                />
              ) : (
                <span className="max-w-measure text-body text-foreground-secondary">
                  {project.shortDescription}
                </span>
              )}
            </div>

            <ArrowRight
              aria-hidden
              strokeWidth={1.75}
              className="mb-1 size-5 shrink-0 text-foreground-muted [transition-property:color,transform] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] group-hover:text-accent motion-safe:group-hover:translate-x-[calc(var(--distance-nudge)*2)]"
            />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
