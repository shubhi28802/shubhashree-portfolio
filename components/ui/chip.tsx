import { cn } from "@/lib/cn";

const shared =
  "type-meta inline-flex items-center gap-1.5 rounded-sm border whitespace-nowrap [transition-property:background-color,border-color,color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)]";

/**
 * Taxonomy label: category, discipline, technology, project type.
 *
 * Sentence case rather than uppercase, because a chip carries content that the
 * reader has to parse ("Design systems", "AI/ML") — uppercase is kept for
 * `Badge` and `Eyebrow`, which carry labels.
 *
 * Radius is `sm`, not full. Pills would make every small element read the same;
 * the restrained radius keeps chips in the same family as buttons and cards.
 */
export function Chip({
  pressed,
  className,
  children,
  ...props
}: {
  /**
   * Present only for filter chips. Renders a real button with `aria-pressed`;
   * omit it and the chip is inert text.
   */
  pressed?: boolean;
  className?: string;
  children: React.ReactNode;
} & Omit<React.ComponentProps<"button">, "children" | "className">) {
  if (pressed === undefined) {
    return (
      <span
        className={cn(
          shared,
          "border-border bg-surface px-2.5 py-1 text-foreground-secondary",
          className
        )}
      >
        {children}
      </span>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={pressed}
      className={cn(
        shared,
        // Filters are touch controls, so they carry a full 44px target.
        "min-h-11 px-4",
        pressed
          ? "border-accent bg-surface-elevated text-accent"
          : "border-border bg-surface text-foreground-secondary hover:border-border-strong hover:text-foreground",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
