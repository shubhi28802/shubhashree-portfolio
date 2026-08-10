import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Eyebrow } from "@/components/ui/eyebrow";
import {
  ProjectEntry,
} from "@/components/work/project-entry";
import { projectDomains, projects } from "@/content/projects";
import { work } from "@/content/work";

export const metadata: Metadata = {
  title: "Work",
  description: work.support,
};

/**
 * No category filter.
 *
 * The plan sketched one, but four projects across six domains would put one or
 * two items behind most chips — that hides work rather than helping anyone find
 * it, and a control that only ever subtracts from a four-item list is a
 * portfolio convention rather than navigation. The domains still appear, as a
 * static row under the heading, because breadth is the point; selecting them is
 * not. Worth revisiting only if the archive grows past roughly a dozen.
 */
export default function WorkPage() {
  return (
    <>
      <Container as="section" className="flex flex-col gap-stack py-stack">
        <div className="flex flex-col gap-element">
          <Eyebrow className="self-start">{work.eyebrow}</Eyebrow>
          <h1 className="text-display text-balance text-foreground">
            {work.headline}
          </h1>
        </div>

        <div className="grid gap-stack lg:grid-cols-2 lg:items-end lg:gap-section">
          <p className="max-w-measure text-body-lg text-foreground-secondary">
            {work.support}
          </p>

          <div className="flex flex-col gap-element">
            <h2 className="type-meta text-foreground-muted uppercase">
              {work.domainsLabel}
            </h2>
            <RevealGroup step={0.05} y={8} className="flex flex-wrap gap-2">
              {projectDomains.map((domain) => (
                <Chip key={domain}>{domain}</Chip>
              ))}
            </RevealGroup>
          </div>
        </div>
      </Container>

      <Container as="section" className="flex flex-col gap-section pb-section">
        {projects.map((project, index) => (
          <div
            key={project.slug}
            className={
              index > 0 ? "border-t border-border pt-section" : undefined
            }
          >
            <ProjectEntry project={project} priority={index === 0} />
          </div>
        ))}
      </Container>

      <Container as="section" className="pb-section">
        <Reveal
          y={24}
          amount={0.3}
          className="flex flex-col items-start gap-stack border-t border-border pt-stack"
        >
          <h2 className="text-h2 max-w-[18ch] text-balance text-foreground">
            {work.cta.headline}
          </h2>

          <div className="flex flex-wrap items-center gap-element">
            <Button href="/work/mobius" size="lg">
              {work.cta.primary}
            </Button>
            <ArrowLink href="/contact">{work.cta.secondary}</ArrowLink>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
