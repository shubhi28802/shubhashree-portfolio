import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";

/**
 * The repeated section opening: index and label, a large title, one supporting
 * line, and an optional action aligned to the title's baseline.
 *
 * The description is capped at the reading measure even when the section itself
 * runs full width, so a wide grid below never drags the intro line with it.
 */
export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  action,
  as: Heading = "h2",
  className,
}: {
  index?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  /** Usually an `ArrowLink` — "View all work", "Read the case study". */
  action?: React.ReactNode;
  as?: "h2" | "h3";
  className?: string;
}) {
  return (
    <header className={cn("flex flex-col gap-element", className)}>
      <div className="flex flex-wrap items-end justify-between gap-element">
        <div className="flex flex-col gap-tight">
          {eyebrow ? <Eyebrow index={index}>{eyebrow}</Eyebrow> : null}
          <Heading className="text-h2 text-foreground">{title}</Heading>
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>

      {description ? (
        <p className="max-w-measure text-body text-foreground-secondary">
          {description}
        </p>
      ) : null}
    </header>
  );
}
