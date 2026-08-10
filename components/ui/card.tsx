import { cn } from "@/lib/cn";

/**
 * Neutral surface: a border, a surface colour, a radius. Nothing else.
 *
 * It carries no layout of its own, so project previews, experience entries and
 * supporting blocks can each compose their own contents without fighting the
 * primitive. `relative` is part of the base so an interactive card can hold a
 * stretched link (`after:absolute after:inset-0`) and stay one hit target.
 */
export function Card({
  as: Component = "div",
  interactive = false,
  padded = true,
  className,
  children,
}: {
  as?: "div" | "article" | "li" | "section";
  /** Adds hover feedback. Pair it with a link inside — the card is not a button. */
  interactive?: boolean;
  padded?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Component
      className={cn(
        "relative rounded-md border border-border bg-surface",
        padded && "p-element",
        interactive && [
          "group",
          "[transition-property:background-color,border-color,transform] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)]",
          "hover:border-border-strong hover:bg-surface-elevated",
          // A single pixel. Enough to feel alive, not enough to be a lift.
          "motion-safe:hover:-translate-y-px",
        ],
        className
      )}
    >
      {children}
    </Component>
  );
}
