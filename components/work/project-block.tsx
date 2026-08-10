import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Meta, type MetaItem } from "@/components/ui/meta";
import { ProjectCover } from "@/components/work/project-cover";
import {
  CaseStudyCue,
  ProjectDescription,
  ProjectHeading,
} from "@/components/work/project-parts";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { isTodo } from "@/lib/todo";

/** Only supplied fields reach the metadata line; the rest are simply absent. */
function providedMeta(project: Project): MetaItem[] {
  const items: MetaItem[] = [];
  if (!isTodo(project.year)) items.push({ label: "Year", value: project.year });
  if (!isTodo(project.role)) items.push({ label: "Role", value: project.role });
  if (!isTodo(project.tags))
    items.push({ label: "Tags", value: [...project.tags] });
  return items;
}

/**
 * A project as a homepage teaser, in one of two editorial weights.
 *
 * `feature` gives the lead project the full column and a 16:9 cover; `split`
 * sets a 4:3 cover against the copy and alternates side so consecutive projects
 * never read as a repeated template.
 *
 * Unlike `ProjectEntry` on the archive, metadata here is only shown when it
 * exists — the homepage is a selection, not a record, so an absent year is not
 * worth a labelled slot.
 */
export function ProjectBlock({
  project,
  layout = "split",
  reverse = false,
  priority = false,
}: {
  project: Project;
  layout?: "feature" | "split";
  reverse?: boolean;
  priority?: boolean;
}) {
  const meta = providedMeta(project);
  const isFeature = layout === "feature";

  const cover = (
    <ProjectCover
      project={project}
      ratio={isFeature ? "wide" : "split"}
      priority={priority}
      sizes={
        isFeature
          ? "(min-width: 1280px) 1120px, (min-width: 1024px) calc(100vw - 264px), 100vw"
          : "(min-width: 1024px) 600px, 100vw"
      }
    />
  );

  // Fade only: the stretched link resolves against the `article`, so no element
  // between the two may carry a transform.
  const content = (
    <Reveal
      rhythm="body"
      delay={0.12}
      amount={0.15}
      className="flex flex-col items-start gap-element"
    >
      <Eyebrow index={project.index}>{project.category}</Eyebrow>

      <ProjectHeading
        project={project}
        className={isFeature ? "text-h1" : "text-h2"}
      />

      <ProjectDescription
        project={project}
        className={isFeature ? "text-body-lg" : "text-body"}
      />

      {meta.length > 0 ? <Meta items={meta} /> : null}

      <CaseStudyCue className="mt-tight" />
    </Reveal>
  );

  if (isFeature) {
    return (
      <article className="group relative flex flex-col gap-stack">
        {cover}
        <div className="lg:max-w-[46rem]">{content}</div>
      </article>
    );
  }

  return (
    <article
      className={cn(
        "group relative grid items-center gap-element lg:grid-cols-2 lg:gap-stack",
        reverse && "lg:[&>*:first-child]:order-2"
      )}
    >
      {cover}
      {content}
    </article>
  );
}
