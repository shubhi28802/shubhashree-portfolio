import { PageTransition } from "@/components/motion/page-transition";

/**
 * Remounts with each case-study navigation. Reading chrome stays anchored via
 * `view-transition-name` on the ReadingBar.
 */
export default function ReadingTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageTransition>{children}</PageTransition>;
}
