import { ArrowLink } from "@/components/ui/arrow-link";
import { RevealGroup } from "@/components/motion/reveal-group";
import type { Project } from "@/content/projects";
import { formatProjectLiveLabel } from "@/content/projects";
import { isTodo } from "@/lib/todo";

export function CaseStudyFeaturedMeta({ project }: { project: Project }) {
  return (
    <div className="flex flex-col gap-4 border-t border-border pt-6 md:gap-5 md:pt-8">
      <RevealGroup
        as="div"
        className="grid grid-cols-2 gap-4 md:gap-5"
        step={0.06}
        y={8}
      >
        {[
          { k: "Company", v: project.company },
          { k: "Platform", v: project.platform },
          { k: "Team", v: project.team },
          { k: "Industry", v: project.industry },
        ].map(({ k, v }) => (
          <div key={k} className="flex flex-col gap-1">
            <dt className="type-meta text-foreground-muted uppercase">{k}</dt>
            <dd className="text-[0.875rem] font-medium text-foreground">
              {isTodo(v) ? "—" : v}
            </dd>
          </div>
        ))}
      </RevealGroup>

      <ArrowLink
        href={project.liveUrl}
        external
        direction="up-right"
        className="w-fit text-body-sm"
      >
        Visit live project · {formatProjectLiveLabel(project.liveUrl)}
      </ArrowLink>
    </div>
  );
}
