import Link from "next/link";

import { NavItem } from "@/components/layout/nav-item";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { navGroups } from "@/content/navigation";
import { site } from "@/content/site";

/**
 * Desktop navigation rail — compact, denser than editorial pages so more of
 * the main column stays visible (aligned with reference_image_1 density).
 */
export function SideRail() {
  return (
    <div
      className="sticky top-0 hidden h-dvh flex-col border-r border-border lg:flex lg:self-start"
      style={{ viewTransitionName: "side-rail" }}
    >
      <div className="flex flex-1 flex-col overflow-y-auto px-3 py-5">
        <Link
          href="/"
          className="mb-6 flex flex-col gap-0.5 rounded-sm px-2.5 py-1"
        >
          <span className="truncate text-[0.8125rem] font-medium tracking-tight text-foreground">
            {site.name}
          </span>
          <span className="type-meta text-foreground-muted">{site.role}</span>
        </Link>

        <nav aria-label="Primary" className="flex flex-col gap-5">
          {navGroups.map((group) => (
            <div key={group.id} className="flex flex-col gap-0.5">
              {group.label ? (
                <h2 className="type-meta mb-1 px-2.5 text-foreground-muted">
                  {group.label}
                </h2>
              ) : null}
              {group.items.map((item) => (
                <NavItem key={item.href} item={item} indicatorId="rail" />
              ))}
            </div>
          ))}
        </nav>

        <div className="mt-6 flex flex-col gap-1 border-t border-border pt-4">
          <h2 className="type-meta px-2.5 text-foreground-muted">Elsewhere</h2>
          <a
            href={`mailto:${site.email}`}
            className="rounded-sm px-2.5 py-1.5 text-[0.8125rem] text-foreground-secondary [transition-property:color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] hover:text-foreground"
          >
            Email
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="rounded-sm px-2.5 py-1.5 text-[0.8125rem] text-foreground-secondary [transition-property:color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] hover:text-foreground"
          >
            LinkedIn
          </a>
          <a
            href={site.behance}
            target="_blank"
            rel="noreferrer"
            className="rounded-sm px-2.5 py-1.5 text-[0.8125rem] text-foreground-secondary [transition-property:color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] hover:text-foreground"
          >
            Behance
          </a>
        </div>
      </div>

      <div className="border-t border-border px-3 py-3">
        <ThemeToggle size="compact" />
      </div>
    </div>
  );
}
