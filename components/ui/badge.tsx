import { cn } from "@/lib/cn";

type Tone = "default" | "accent";

const tones: Record<Tone, string> = {
  default: "text-foreground-secondary",
  // Reserved for a genuine state marker such as "Featured" — one per view.
  accent: "text-accent",
};

/**
 * Low-weight status marker: AI, Enterprise, Featured, a year.
 *
 * Deliberately lighter than `Chip` — no border, no interaction. Uppercase mono
 * marks it as a label rather than content.
 */
export function Badge({
  tone = "default",
  className,
  children,
}: {
  tone?: Tone;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "type-meta inline-flex h-6 items-center rounded-xs bg-surface-elevated px-2 uppercase",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
