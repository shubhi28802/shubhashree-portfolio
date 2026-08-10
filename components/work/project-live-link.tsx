import { ArrowLink } from "@/components/ui/arrow-link";
import type { Project } from "@/content/projects";
import { formatProjectLiveLabel } from "@/content/projects";
import { cn } from "@/lib/cn";

/** External live project link — sits above the archive entry's stretched hit area. */
export function ProjectLiveLink({
  project,
  className,
}: {
  project: Project;
  className?: string;
}) {
  return (
    <ArrowLink
      href={project.liveUrl}
      external
      direction="up-right"
      className={cn("relative z-10 w-fit text-body-sm pointer-events-auto", className)}
    >
      Live project · {formatProjectLiveLabel(project.liveUrl)}
    </ArrowLink>
  );
}
