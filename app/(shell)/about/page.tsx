import type { Metadata } from "next";

import {
  SkillGroups,
  ToolGroups,
} from "@/components/about/skill-groups";
import { Container } from "@/components/layout/container";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Button } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { Eyebrow } from "@/components/ui/eyebrow";
import { RichText } from "@/components/ui/rich-text";
import { SectionHeader } from "@/components/ui/section-header";
import { aboutPage } from "@/content/about";
import { philosophy } from "@/content/philosophy";
import { skillGroups, skillsPage, toolGroups } from "@/content/skills";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "About",
  description: aboutPage.support,
};

export default function AboutPage() {
  return (
    <>
      <Container as="section" className="flex flex-col gap-stack py-stack">
        <Reveal rhythm="editorial" className="flex flex-col gap-element">
          <Eyebrow index={aboutPage.index}>{aboutPage.eyebrow}</Eyebrow>
          <h1 className="text-display max-w-[14ch] text-balance text-foreground">
            <RichText tokens={aboutPage.headline} />
          </h1>
        </Reveal>

        <Reveal rhythm="body" delay={0.08}>
          <p className="max-w-measure text-body-lg text-foreground-secondary">
            {aboutPage.support}
          </p>
        </Reveal>

        <Reveal rhythm="body" delay={0.12} className="flex max-w-measure flex-col gap-element">
          {aboutPage.intro.map((paragraph) => (
            <p key={paragraph} className="text-body text-foreground-secondary">
              {paragraph}
            </p>
          ))}
        </Reveal>
      </Container>

      <Container as="section" className="flex flex-col gap-stack py-section">
        <Reveal>
          <Eyebrow index="02">{philosophy.eyebrow}</Eyebrow>
        </Reveal>

        <div className="grid gap-stack lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-section">
          <Reveal y={24} className="flex flex-col gap-stack">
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

      <Container as="section" className="flex flex-col gap-stack py-section">
        <Reveal>
          <SectionHeader
            index={aboutPage.focus.index}
            eyebrow={aboutPage.focus.eyebrow}
            title={aboutPage.focus.title}
          />
        </Reveal>

        <RevealGroup
          step={0.04}
          y={8}
          className="flex flex-wrap gap-2 border-t border-border pt-element"
        >
          {aboutPage.focus.items.map((item) => (
            <Chip key={item}>{item}</Chip>
          ))}
        </RevealGroup>
      </Container>

      <Container className="flex flex-col gap-section py-section">
        <SkillGroups
          index={skillsPage.capabilities.index}
          eyebrow={skillsPage.capabilities.eyebrow}
          title={skillsPage.capabilities.title}
          support={skillsPage.capabilities.support}
          groups={skillGroups}
        />

        <ToolGroups
          index={skillsPage.tools.index}
          eyebrow={skillsPage.tools.eyebrow}
          title={skillsPage.tools.title}
          support={skillsPage.tools.support}
          groups={toolGroups}
        />
      </Container>

      <Container as="section" className="py-section">
        <Reveal className="grid gap-stack border-t border-border pt-stack lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-section">
          <Eyebrow index={aboutPage.personal.index} className="self-start">
            {aboutPage.personal.eyebrow}
          </Eyebrow>
          <div className="flex flex-col items-start gap-stack">
            <h2 className="text-h2 max-w-[16ch] text-balance text-foreground">
              {aboutPage.personal.title}
            </h2>
            <p className="max-w-measure text-body-lg text-foreground-secondary">
              {aboutPage.personal.body}
            </p>
            <p className="type-meta text-foreground-muted">
              {site.name} · {site.role}
            </p>
          </div>
        </Reveal>
      </Container>

      <Container as="section" className="pb-section">
        <Reveal
          y={24}
          amount={0.3}
          className="flex flex-col items-start gap-stack border-t border-border pt-stack"
        >
          <h2 className="text-h2 max-w-[16ch] text-balance text-foreground">
            {aboutPage.cta.headline}
          </h2>
          <div className="flex flex-wrap items-center gap-element">
            <Magnetic>
              <Button href="/work" size="lg">
                {aboutPage.cta.primary}
              </Button>
            </Magnetic>
            <ArrowLink href="/contact">{aboutPage.cta.secondary}</ArrowLink>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
