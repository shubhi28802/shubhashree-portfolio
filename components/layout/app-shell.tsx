import { Footer } from "@/components/layout/footer";
import { MobileNav } from "@/components/layout/mobile-nav";
import { SideRail } from "@/components/layout/side-rail";
import { SkipLink } from "@/components/layout/skip-link";

/**
 * Chrome for every top-level page: rail plus content column on desktop, mobile
 * bar plus overlay menu below it.
 *
 * `<main>` is intentionally unconstrained. Pages choose their own width with
 * `Container`, so a full-bleed visual and a narrow text measure can sit in the
 * same page.
 */
export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-full lg:grid lg:grid-cols-[var(--spacing-rail-compact)_1fr] xl:grid-cols-[var(--spacing-rail)_1fr]">
      <SkipLink />
      <SideRail />
      <div className="flex min-h-dvh flex-col">
        <MobileNav />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </div>
    </div>
  );
}
