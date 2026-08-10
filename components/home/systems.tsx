import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { SectionHeader } from "@/components/ui/section-header";
import { systems } from "@/content/home";

/**
 * The four focus areas as an indexed system map.
 *
 * It borrows the hero's vocabulary deliberately — spine, nodes, cells — so the
 * two sections read as one visual language rather than two ideas. No area has a
 * description because none was supplied, and the structure carries the section
 * without one.
 */
export function Systems() {
  return (
    <Container as="section" className="flex flex-col gap-stack pt-section pb-0">
      <Reveal>
        <SectionHeader
          index={systems.index}
          eyebrow={systems.eyebrow}
          title={systems.title}
          description={systems.support}
        />
      </Reveal>

      <RevealGroup
        as="ul"
        step={0.09}
        className="rounded-md border border-border bg-surface px-element"
      >
        {systems.areas.map((area, index) => (
          <div
            key={area.id}
            className={
              index > 0
                ? "flex items-stretch gap-element border-t border-border"
                : "flex items-stretch gap-element"
            }
          >
            <span
              aria-hidden
              className="type-meta flex shrink-0 items-center tabular-nums text-foreground-muted"
            >
              {String(index + 1).padStart(2, "0")}
            </span>

            <span
              aria-hidden
              className="relative flex w-4 shrink-0 justify-center self-stretch"
            >
              <span className="absolute inset-y-0 w-px bg-border" />
              <span className="relative top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-border-strong" />
            </span>

            <span className="flex flex-1 items-center py-5 text-h3 text-foreground">
              {area.label}
            </span>

            <span
              aria-hidden
              className="hidden shrink-0 items-center gap-1 sm:flex"
            >
              {Array.from({ length: area.density }).map((_, cell) => (
                <span
                  key={cell}
                  className={
                    cell === area.density - 1
                      ? "h-6 w-1 rounded-full bg-border-strong"
                      : "h-6 w-1 rounded-full bg-border"
                  }
                />
              ))}
            </span>
          </div>
        ))}
      </RevealGroup>
    </Container>
  );
}
