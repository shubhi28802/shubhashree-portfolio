import { PageTransition } from "@/components/motion/page-transition";

/**
 * Remounts with each navigation so enter/exit view transitions can fire while
 * the shell layout (rail, mobile chrome) stays put.
 */
export default function ShellTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PageTransition>{children}</PageTransition>;
}
