import { cn } from "@/lib/cn";

type Width = "content" | "measure" | "full";

const widths: Record<Width, string> = {
  /** Default composition width for editorial and grid sections. */
  content: "mx-auto w-full max-w-content px-gutter",
  /** Long-form reading measure. */
  measure: "mx-auto w-full max-w-measure px-gutter",
  /** Edge-to-edge, for full-bleed visuals. Keeps the gutter only. */
  full: "w-full px-gutter",
};

/**
 * Width vocabulary for page content. The shell deliberately does not constrain
 * `<main>`, so a page can mix full-bleed visuals with a narrow text measure.
 */
export function Container({
  width = "content",
  as: Component = "div",
  className,
  children,
}: {
  width?: Width;
  as?: "div" | "section" | "header" | "article";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Component className={cn(widths[width], className)}>{children}</Component>
  );
}
