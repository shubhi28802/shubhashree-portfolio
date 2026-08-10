import { cn } from "@/lib/cn";

export interface MetaItem {
  label: string;
  value: string | readonly string[];
}

/**
 * Structured metadata — role, timeline, team, platform, year, category.
 *
 * `inline` for a single quiet line under a title; `stack` for the header of a
 * case study, where each field deserves its own column. Marked up as a
 * description list either way.
 */
export function Meta({
  items,
  layout = "inline",
  className,
}: {
  items: readonly MetaItem[];
  layout?: "inline" | "stack";
  className?: string;
}) {
  if (layout === "stack") {
    return (
      <dl
        className={cn(
          "grid gap-element sm:grid-cols-2 lg:grid-cols-4",
          className
        )}
      >
        {items.map((item) => (
          <div key={item.label} className="flex flex-col gap-1.5">
            <dt className="type-meta text-foreground-muted uppercase">
              {item.label}
            </dt>
            <dd className="text-body-sm text-foreground">
              {Array.isArray(item.value) ? item.value.join(", ") : item.value}
            </dd>
          </div>
        ))}
      </dl>
    );
  }

  return (
    <dl className={cn("type-meta flex flex-wrap items-center", className)}>
      {items.map((item, index) => (
        <div key={item.label} className="flex items-center">
          {index > 0 ? (
            <span aria-hidden className="px-2 text-border-strong">
              ·
            </span>
          ) : null}
          <dt className="sr-only">{item.label}</dt>
          <dd className="text-foreground-muted">
            {Array.isArray(item.value) ? item.value.join(", ") : item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
