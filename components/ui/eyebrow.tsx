import { cn } from "@/lib/cn";

/**
 * Compact mono label for sections, categories and indices.
 *
 * Never accented: §6.1 reserves ember for functional state, and an accent on
 * every section label is the fastest way to spend the whole budget on nothing.
 */
export function Eyebrow({
  index,
  as: Component = "p",
  className,
  children,
}: {
  /** Two-digit section index, rendered before a short hairline. */
  index?: string;
  as?: "p" | "span" | "div";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Component
      className={cn(
        "type-mono-label flex items-center gap-3 text-foreground-muted",
        className
      )}
    >
      {index ? (
        <>
          <span className="tabular-nums">{index}</span>
          <span aria-hidden className="h-px w-6 bg-border-strong" />
        </>
      ) : null}
      <span>{children}</span>
    </Component>
  );
}
