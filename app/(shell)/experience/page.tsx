import type { Metadata } from "next";

import {
  ExperienceEmpty,
  ExperienceItem,
} from "@/components/experience/experience-item";
import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import {
  experienceEntries,
  experiencePage,
} from "@/content/experience";

export const metadata: Metadata = {
  title: "Experience",
  description: experiencePage.support,
};

export default function ExperiencePage() {
  return (
    <>
      <Container as="section" className="flex flex-col gap-stack py-stack">
        <Reveal rhythm="editorial" className="flex flex-col gap-element">
          <Eyebrow>{experiencePage.eyebrow}</Eyebrow>
          <h1 className="text-display max-w-[12ch] text-balance text-foreground">
            {experiencePage.headline}
          </h1>
        </Reveal>

        <Reveal rhythm="body" delay={0.08}>
          <p className="max-w-measure text-body-lg text-foreground-secondary">
            {experiencePage.support}
          </p>
        </Reveal>
      </Container>

      <Container as="section" className="flex flex-col gap-0 pb-section">
        <h2 className="sr-only">Career timeline</h2>
        {experienceEntries.length === 0 ? (
          <ExperienceEmpty />
        ) : (
          experienceEntries.map((entry) => (
            <ExperienceItem key={entry.id} entry={entry} />
          ))
        )}
      </Container>

      <Container as="section" className="pb-section">
        <Reveal
          y={16}
          className="flex flex-wrap items-center gap-element border-t border-border pt-stack"
        >
          <ArrowLink href="/resume">View resume</ArrowLink>
          <ArrowLink href="/work">Selected work</ArrowLink>
        </Reveal>
      </Container>
    </>
  );
}
