import { Container } from "@/components/layout/container";

/**
 * Phase 2 scaffolding. Renders enough for a route to be navigable and testable
 * without asserting any content. Each page replaces this with real sections in
 * its own phase.
 */
export function RouteStub({
  index,
  title,
  phase,
}: {
  index: string;
  title: string;
  phase: string;
}) {
  return (
    <Container className="flex flex-col gap-4 py-stack">
      <p className="type-mono-label text-foreground-muted">
        {index} · {title}
      </p>
      <h1 className="text-h1 text-foreground">{title}</h1>
      <p className="max-w-measure text-body text-foreground-muted">
        Route stub. Content for this page is built in {phase}.
      </p>
    </Container>
  );
}
