import { ViewTransition } from "react";

import { CaseStudyVisual } from "@/components/case-study/case-study-visual";
import { Reveal } from "@/components/motion/reveal";
import type { Project } from "@/content/projects";

/**
 * Featured media stage — New Drops–style panel around the cover.
 */
export function CaseStudyCover({ project }: { project: Project }) {
  return (
    <div className="px-gutter py-4 md:py-6">
      <Reveal
        rhythm="visual"
        className="mx-auto max-w-content overflow-hidden rounded-2xl border border-border bg-surface p-3 md:p-4"
      >
        <ViewTransition
          name={`project-cover-${project.slug}`}
          share="cover-morph"
          default="none"
        >
          <CaseStudyVisual
            image={project.cover}
            width="full"
            priority
            reveal
            placeholderLabel={`${project.index} cover visual`}
            className="!px-0"
          />
        </ViewTransition>
      </Reveal>
    </div>
  );
}
