import { ArrowRight } from "lucide-react";

import { Chip } from "@/components/ui/chip";
import { TodoMarker } from "@/components/ui/todo-marker";
import { ProjectLiveLink } from "@/components/work/project-live-link";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { isTodo } from "@/lib/todo";

/**
 * The pieces every project presentation shares, so Home and the archive stay
 * one design language while their compositions differ.
 *
 * All of it is server-rendered. Hover lives in CSS against the `group` on the
 * enclosing `article`; nothing here needs to be a client component.
 */

/**
 * The project title on the archive card.
 *
 * Navigation is handled by the card-level link on the enclosing `article`;
 * this stays plain text so the live project link can sit above the hit area.
 */
export function ProjectHeading({
  project,
  as: Heading = "h3",
  className,
}: {
  project: Project;
  as?: "h2" | "h3";
  className?: string;
}) {
  return (
    <Heading
      className={cn(
        "text-foreground",
        "[transition-property:color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)]",
        "group-hover:text-accent",
        className
      )}
    >
      <span className="inline-block [transition-property:transform] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] motion-safe:group-hover:translate-x-[var(--distance-nudge)]">
        {project.title}
      </span>
    </Heading>
  );
}

/**
 * Decorative: the heading is already the link, and a second anchor to the same
 * place would only add a tab stop. Visible at rest, so nothing is hover-only.
 */
export function CaseStudyCue({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "inline-flex items-center gap-2 text-body-sm font-medium text-foreground-secondary",
        "[transition-property:color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)]",
        "group-hover:text-accent",
        className
      )}
    >
      Case study
      <ArrowRight
        strokeWidth={1.75}
        className="size-4 [transition-property:transform] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] motion-safe:group-hover:translate-x-[var(--distance-nudge)]"
      />
    </span>
  );
}

export function ProjectDescription({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  if (isTodo(project.shortDescription)) {
    return <TodoMarker label="One-line description" className="self-start" />;
  }

  return (
    <p
      className={cn(
        "max-w-measure text-foreground-secondary",
        "[transition-property:opacity,transform] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)]",
        "motion-safe:group-hover:translate-y-px",
        className
      )}
    >
      {project.shortDescription}
    </p>
  );
}

/**
 * The archive's metadata record.
 *
 * Every field is labelled and rendered whether or not it has a value, because
 * on an archive page the absence of a year is information. Missing values carry
 * a TODO marker rather than a plausible-looking guess or a silent omission.
 */
export function ProjectRecord({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const fields = [
    { label: "Category", value: project.category },
    { label: "Year", value: project.year },
    { label: "Role", value: project.role },
  ] as const;

  return (
    <div className={cn("flex flex-col gap-element", className)}>
      <dl className="grid grid-cols-2 gap-element sm:grid-cols-3">
        {fields.map((field) => (
          <div key={field.label} className="flex flex-col gap-2">
            <dt className="type-meta text-foreground-muted uppercase">
              {field.label}
            </dt>
            <dd className="flex">
              {isTodo(field.value) ? (
                <TodoMarker label={field.label} />
              ) : (
                <span className="text-body-sm text-foreground">
                  {field.value}
                </span>
              )}
            </dd>
          </div>
        ))}
      </dl>

      {isTodo(project.tags) ? null : (
        <ul className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag}>
              <Chip>{tag}</Chip>
            </li>
          ))}
        </ul>
      )}

      <div className="flex flex-col items-start gap-2">
        <ProjectLiveLink project={project} />
        <CaseStudyCue />
      </div>
    </div>
  );
}
