import { ViewTransition } from "react";
import Image from "next/image";

import { ImageReveal } from "@/components/motion/image-reveal";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/cn";
import { isTodo } from "@/lib/todo";

type Ratio = "wide" | "split" | "landscape" | "cinema";

const ratios: Record<Ratio, string> = {
  wide: "aspect-[16/9]",
  /** 4:3 once it sits beside the copy; wider while it is stacked above it,
      where a tall cover pushes the title an entire screen down. */
  split: "aspect-[16/9] lg:aspect-[4/3]",
  landscape: "aspect-[4/3]",
  /** Only worth it at width — 21:9 on a phone is a letterbox slot. */
  cinema: "aspect-[16/9] lg:aspect-[21/9]",
};

/**
 * A project's cover, or an honest gap where one will go.
 *
 * Shared `ViewTransition` name pairs with the case-study cover so opening a
 * project feels continuous. Hover response is one coordinated group effect —
 * slight scale and rise on the media, never independent thrash.
 */
export function ProjectCover({
  project,
  ratio = "wide",
  sizes,
  priority = false,
  className,
  reveal = true,
}: {
  project: Project;
  ratio?: Ratio;
  /** Responsive width hint — must match the layout the cover sits in. */
  sizes: string;
  priority?: boolean;
  className?: string;
  /** Row thumbnails skip the image reveal to keep the index dense. */
  reveal?: boolean;
}) {
  const shell = cn(
    "relative w-full overflow-hidden rounded-lg",
    ratios[ratio],
    className
  );

  const media = isTodo(project.cover) ? (
    <div
      className={cn(
        shell,
        "border border-dashed border-border-strong bg-surface",
        "[transition-property:border-color,transform] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)]",
        "motion-safe:group-hover:border-foreground-muted motion-safe:group-hover:-translate-y-0.5"
      )}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
        <span
          aria-hidden
          className="type-mono-label tabular-nums text-foreground-muted"
        >
          {project.index}
        </span>
        <span className="type-meta text-foreground-muted uppercase">
          Project visual — TODO
        </span>
      </div>
    </div>
  ) : (
    <div className={cn(shell, "border border-border bg-surface")}>
      <Image
        src={project.cover.src}
        alt={project.cover.alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className={cn(
          "object-cover",
          "[transition-property:transform] [transition-duration:var(--duration-slow)] [transition-timing-function:var(--ease-standard)]",
          "motion-safe:group-hover:scale-[1.025] motion-safe:group-hover:-translate-y-0.5"
        )}
      />
    </div>
  );

  const named = (
    <ViewTransition
      name={`project-cover-${project.slug}`}
      share="cover-morph"
      default="none"
    >
      {media}
    </ViewTransition>
  );

  if (!reveal) return named;

  return <ImageReveal amount={0.15}>{named}</ImageReveal>;
}
