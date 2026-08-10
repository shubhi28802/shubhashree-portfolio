import { Container } from "@/components/layout/container";

import { site } from "@/content/site";

/**
 * Compact editorial footer with verified contact links.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-body-sm font-medium tracking-tight text-foreground">
            {site.name}
          </span>
          <span className="type-meta text-foreground-muted">
            {site.role} · {site.location} · {year}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="text-body-sm text-foreground-secondary hover:text-foreground"
          >
            Email
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="text-body-sm text-foreground-secondary hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href={site.behance}
            target="_blank"
            rel="noreferrer"
            className="text-body-sm text-foreground-secondary hover:text-foreground"
          >
            Behance
          </a>
        </div>
      </Container>
    </footer>
  );
}
