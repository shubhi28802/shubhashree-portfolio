import { cn } from "@/lib/cn";
import { isTodo, type Provided } from "@/lib/todo";

/**
 * Renders a missing value as a visible marker rather than as absent or, worse,
 * as invented content. Deliberately conspicuous.
 */
export function TodoMarker({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "type-meta inline-flex items-center gap-1.5 rounded-xs border border-dashed border-border-strong px-1.5 py-0.5 text-foreground-muted",
        className
      )}
    >
      <span aria-hidden className="text-accent">
        ·
      </span>
      TODO {label}
    </span>
  );
}

/**
 * Renders `children` with the resolved value, or a TODO marker when the value
 * has not been supplied yet.
 */
export function Resolved<T>({
  value,
  label,
  children,
  className,
}: {
  value: Provided<T>;
  label: string;
  children: (resolved: T) => React.ReactNode;
  className?: string;
}) {
  if (isTodo(value)) {
    return <TodoMarker label={label} className={className} />;
  }
  return <>{children(value as T)}</>;
}
