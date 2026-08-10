import { TodoMarker } from "@/components/ui/todo-marker";
import { ArrowLink } from "@/components/ui/arrow-link";
import type { Project } from "@/content/projects";
import { formatProjectLiveLabel } from "@/content/projects";
import { cn } from "@/lib/cn";
import { isTodo, type Provided } from "@/lib/todo";

interface MetaField {
  label: string;
  value: Provided<string> | Provided<readonly string[]>;
}

function fieldsFor(project: Project): MetaField[] {
  const preferred = [
    { label: "Role", value: project.role },
    { label: "Timeline", value: project.timeline },
    { label: "Team", value: project.team },
    { label: "Platform", value: project.platform },
    { label: "Company", value: project.company },
    { label: "Industry", value: project.industry },
  ];

  return preferred.filter(
    (field) => !isTodo(field.value) || field.label === "Role"
  );
}

/**
 * Compact meta tiles — same language as reference 4 action cards.
 */
export function CaseStudyMeta({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  const fields = fieldsFor(project);

  return (
    <div className={cn("px-gutter py-4 md:py-5", className)}>
      <dl className="mx-auto grid max-w-content grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {fields.map((field) => (
          <div
            key={field.label}
            className="flex min-h-[5.5rem] flex-col justify-between gap-3 rounded-xl border border-border bg-surface px-4 py-3.5"
          >
            <dt className="type-meta text-foreground-muted uppercase">
              {field.label}
            </dt>
            <dd className="text-[0.9375rem] font-medium tracking-tight text-foreground">
              {isTodo(field.value) ? (
                <TodoMarker label={field.label} />
              ) : Array.isArray(field.value) ? (
                field.value.join(", ")
              ) : (
                field.value
              )}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mx-auto mt-4 max-w-content">
        <ArrowLink href={project.liveUrl} external direction="up-right">
          Visit live project · {formatProjectLiveLabel(project.liveUrl)}
        </ArrowLink>
      </div>
    </div>
  );
}
