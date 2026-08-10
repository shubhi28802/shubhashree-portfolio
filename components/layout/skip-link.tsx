/**
 * First focusable element on the page. Visually hidden until focused, so
 * keyboard users can bypass the navigation.
 */
export function SkipLink() {
  return (
    <a
      href="#main"
      className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-60 focus-visible:rounded-sm focus-visible:border focus-visible:border-border-strong focus-visible:bg-surface focus-visible:px-4 focus-visible:py-3 focus-visible:text-body-sm focus-visible:text-foreground"
    >
      Skip to content
    </a>
  );
}
