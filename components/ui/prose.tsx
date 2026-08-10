import { cn } from "@/lib/cn";

/**
 * Long-form reading scope. Keeps case-study body type consistent without
 * restating measure and leading on every paragraph.
 */
export function Prose({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "flex max-w-measure flex-col gap-element text-body text-foreground-secondary",
        "[&_strong]:font-medium [&_strong]:text-foreground",
        className
      )}
    >
      {children}
    </div>
  );
}
