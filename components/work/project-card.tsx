import { ViewTransition } from "react";
import Image from "next/image";
import Link from "next/link";

import { ImageReveal } from "@/components/motion/image-reveal";
import { Reveal } from "@/components/motion/reveal";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { isTodo } from "@/lib/todo";

/**
 * Compact New Drops card (reference_image_1):
 * short stage + inset image, then title / topic / category — not a tall tile.
 */
export function ProjectCard({
  project,
  priority = false,
}: {
  project: Project;
  priority?: boolean;
}) {
  const heading = project.title;
  const topic = isTodo(project.shortDescription)
    ? project.category
    : project.shortDescription;

  return (
    <Reveal rhythm="visual" amount={0.2}>
      <article className="group relative flex flex-col gap-3">
        <ViewTransition
          name={`project-cover-${project.slug}`}
          share="cover-morph"
          default="none"
        >
          <ImageReveal amount={0.2}>
            <div
              className={cn(
                "relative aspect-[3/2] w-full overflow-hidden rounded-xl",
                "bg-surface",
                "[background-image:radial-gradient(80%_70%_at_50%_40%,color-mix(in_oklab,var(--foreground)_12%,transparent),transparent_58%),linear-gradient(180deg,var(--surface-elevated),var(--surface))]"
              )}
            >
              {isTodo(project.cover) ? (
                <div
                  aria-hidden
                  className={cn(
                    "absolute inset-[12%]",
                    "rounded-lg bg-[color-mix(in_oklab,var(--background)_45%,var(--surface-elevated))]",
                    "shadow-[0_16px_40px_-18px_color-mix(in_oklab,var(--foreground)_30%,transparent)]",
                    "ring-1 ring-inset ring-[color-mix(in_oklab,var(--foreground)_8%,transparent)]",
                    "[transition-property:transform] [transition-duration:var(--duration-slow)] [transition-timing-function:var(--ease-standard)]",
                    "motion-safe:group-hover:-translate-y-0.5"
                  )}
                />
              ) : (
                <div
                  className={cn(
                    "absolute inset-[10%]",
                    "overflow-hidden rounded-lg",
                    "shadow-[0_18px_44px_-18px_color-mix(in_oklab,var(--foreground)_35%,transparent)]",
                    "[transition-property:transform] [transition-duration:var(--duration-slow)] [transition-timing-function:var(--ease-standard)]",
                    "motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:scale-[1.015]"
                  )}
                >
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    fill
                    sizes="(min-width: 1024px) 360px, 50vw"
                    priority={priority}
                    loading={priority ? undefined : "lazy"}
                    className="object-cover"
                  />
                </div>
              )}
            </div>
          </ImageReveal>
        </ViewTransition>

        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 flex-col gap-0.5">
            <h3 className="text-[0.9375rem] font-medium tracking-tight text-foreground [transition-property:color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] group-hover:text-accent">
              <Link
                href={`/work/${project.slug}`}
                className="after:absolute after:inset-0 after:content-['']"
              >
                {heading}
              </Link>
            </h3>
            <p className="max-w-[28ch] text-[0.8125rem] leading-snug text-foreground-secondary">
              {topic}
            </p>
          </div>

          <p className="shrink-0 pt-0.5 text-[0.8125rem] leading-snug text-foreground-secondary">
            {isTodo(project.shortDescription) ? project.index : project.category}
          </p>
        </div>
      </article>
    </Reveal>
  );
}
