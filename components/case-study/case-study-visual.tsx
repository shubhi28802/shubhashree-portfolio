import Image from "next/image";

import { ImageReveal } from "@/components/motion/image-reveal";
import { TodoMarker } from "@/components/ui/todo-marker";
import { cn } from "@/lib/cn";
import { resolveVisualWidth } from "@/lib/case-study";
import { isTodo, type Provided } from "@/lib/todo";
import type { ImageRef, VisualWidth } from "@/types/content";

const shells: Record<VisualWidth, string> = {
  inline: "w-full max-w-measure",
  wide: "w-full",
  full: "w-full",
};

/**
 * Media stage — soft well like New Drops cards; clean placeholder until assets land.
 */
export function CaseStudyVisual({
  image,
  caption,
  width,
  priority = false,
  reveal = false,
  placeholderLabel = "Visual",
  className,
}: {
  image: Provided<ImageRef>;
  caption?: string;
  width?: VisualWidth;
  priority?: boolean;
  reveal?: boolean;
  placeholderLabel?: string;
  className?: string;
}) {
  if (isTodo(image)) {
    const shell = shells[width ?? "wide"];
    const placeholder = (
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden rounded-xl",
          "bg-[linear-gradient(180deg,var(--surface-elevated),var(--surface))]",
          "[background-image:radial-gradient(80%_70%_at_50%_40%,color-mix(in_oklab,var(--foreground)_10%,transparent),transparent_60%),linear-gradient(180deg,var(--surface-elevated),var(--surface))]"
        )}
      >
        <div className="absolute inset-[10%] rounded-lg border border-border bg-background/40" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-6 text-center">
          <TodoMarker label={placeholderLabel} />
        </div>
      </div>
    );

    return (
      <figure className={cn(shell, className)}>
        {reveal ? (
          <ImageReveal amount={0.2}>{placeholder}</ImageReveal>
        ) : (
          placeholder
        )}
        {caption ? (
          <figcaption className="mt-3 type-meta text-foreground-muted">
            {caption}
          </figcaption>
        ) : null}
      </figure>
    );
  }

  const resolved = resolveVisualWidth(image.kind, width);
  const shell = shells[resolved];
  const sizes =
    resolved === "full" || resolved === "wide"
      ? "(min-width: 1280px) 1120px, 100vw"
      : "(min-width: 768px) 68ch, 100vw";

  const media = (
    <div className="relative w-full overflow-hidden rounded-xl border border-border bg-background">
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        sizes={sizes}
        priority={priority}
        loading={priority ? undefined : "lazy"}
        className="h-auto w-full"
      />
    </div>
  );

  return (
    <figure className={cn(shell, className)}>
      {reveal ? <ImageReveal amount={0.2}>{media}</ImageReveal> : media}
      {caption ? (
        <figcaption className="mt-3 type-meta text-foreground-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
