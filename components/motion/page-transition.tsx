import { ViewTransition } from "react";

/**
 * Subtle route enter/exit: opacity + a short rise.
 *
 * Lives in a route-group `template.tsx` so it remounts with the page segment
 * while chrome (rail / reading bar) stays anchored via `view-transition-name`.
 */
export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      {children}
    </ViewTransition>
  );
}
