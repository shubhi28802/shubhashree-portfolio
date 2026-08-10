import { ReadingBar } from "@/components/layout/reading-bar";
import { SkipLink } from "@/components/layout/skip-link";

/**
 * Reading mode. No rail at any breakpoint, no footer, no secondary navigation —
 * entering a case study should feel like entering a document.
 */
export default function ReadingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <SkipLink />
      <ReadingBar />
      <main id="main" className="flex-1 pb-16 md:pb-24">
        {children}
      </main>
    </div>
  );
}
