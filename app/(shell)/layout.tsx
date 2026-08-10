import { AppShell } from "@/components/layout/app-shell";

/**
 * Chrome for all top-level routes. Sibling to `(reading)`, so case studies can
 * use entirely different chrome without changing any public URL.
 */
export default function ShellLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell>{children}</AppShell>;
}
