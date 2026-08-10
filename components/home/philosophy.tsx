import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RichText } from "@/components/ui/rich-text";
import { philosophy } from "@/content/home";

/**
 * The slowest reveal on the page: one statement, one paragraph, five
 * principles. Editorial pace is set by the amount of space around the
 * statement, not by adding anything to it.
 */
export function Philosophy() {
  return (
    <Container as="section" className="flex flex-col gap-stack pt-section pb-0">
      <Reveal rhythm="editorial">
        <Eyebrow index={philosophy.index}>{philosophy.eyebrow}</Eyebrow>
      </Reveal>

      <div className="grid gap-stack lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-section">
        <Reveal rhythm="editorial" y={24} className="flex flex-col gap-stack">
          <h2 className="text-h1 max-w-[18ch] text-balance text-foreground">
            <RichText tokens={philosophy.statement} />
          </h2>

          <p className="max-w-measure text-body-lg text-foreground-secondary">
            {philosophy.support}
          </p>
        </Reveal>

        <RevealGroup
          as="ol"
          delay={0.1}
          className="flex flex-col self-end border-t border-border"
        >
          {philosophy.principles.map((principle, index) => (
            <div
              key={principle}
              className="flex items-baseline gap-element border-b border-border py-4"
            >
              <span
                aria-hidden
                className="type-meta tabular-nums text-foreground-muted"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="text-body text-foreground">{principle}</span>
            </div>
          ))}
        </RevealGroup>
      </div>
    </Container>
  );
}
