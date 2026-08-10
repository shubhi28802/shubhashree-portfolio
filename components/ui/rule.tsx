import { cn } from "@/lib/cn";

type Spacing = "none" | "element" | "stack" | "section";

const spacings: Record<Spacing, string> = {
  none: "",
  element: "my-element",
  stack: "my-stack",
  section: "my-section",
};

/**
 * Hairline divider. Sections are separated by a single line and generous space,
 * never by a change of background colour.
 */
export function Rule({
  spacing = "stack",
  className,
}: {
  spacing?: Spacing;
  className?: string;
}) {
  return (
    <hr
      className={cn(
        "h-px w-full border-0 bg-border",
        spacings[spacing],
        className
      )}
    />
  );
}
