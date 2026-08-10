import type { Metadata } from "next";

import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeader } from "@/components/ui/section-header";
import { resumeFile, resumePage } from "@/content/resume";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Resume",
  description: resumePage.support,
};

export default function ResumePage() {
  return (
    <>
      <Container as="section" className="flex flex-col gap-stack py-stack">
        <Reveal className="flex flex-col gap-element">
          <Eyebrow>{resumePage.eyebrow}</Eyebrow>
          <h1 className="text-display text-foreground">{resumePage.headline}</h1>
        </Reveal>

        <Reveal delay={0.08} y={0}>
          <p className="max-w-measure text-body-lg text-foreground-secondary">
            {resumePage.support}
          </p>
        </Reveal>

        <Reveal
          delay={0.12}
          y={0}
          className="flex flex-wrap items-center gap-element"
        >
          <Button href={resumeFile} external size="lg">
            {resumePage.view}
          </Button>
          <Button
            href={resumeFile}
            external
            download
            variant="secondary"
            size="lg"
          >
            {resumePage.download}
          </Button>
        </Reveal>

        <p className="type-meta text-foreground-muted">
          {site.name} · {site.role}
        </p>
      </Container>

      <Container as="section" className="flex flex-col gap-stack py-section">
        <Reveal>
          <SectionHeader
            eyebrow={resumePage.summary.eyebrow}
            title={resumePage.summary.title}
          />
        </Reveal>

        <div className="grid gap-element border-t border-border sm:grid-cols-3">
          {resumePage.summary.sections.map((section) => (
            <Reveal key={section.label} y={0}>
              <div className="flex flex-col gap-2 border-b border-border py-element sm:border-b-0 sm:pr-element">
                <h2 className="type-meta text-foreground-muted uppercase">
                  {section.label}
                </h2>
                <p className="text-body-sm text-foreground-secondary">
                  {section.note}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>

      <Container as="section" className="pb-section">
        <Reveal className="flex flex-col gap-element">
          <h2 className="type-meta text-foreground-muted uppercase">
            Document
          </h2>
          <object
            data={resumeFile}
            type="application/pdf"
            className="h-[min(80vh,56rem)] w-full rounded-md border border-border bg-surface"
            aria-label={`${site.name} resume`}
          >
            <p className="p-element text-body text-foreground-secondary">
              The PDF cannot be displayed inline.{" "}
              <a href={resumeFile} className="text-foreground underline">
                Download the resume
              </a>
              .
            </p>
          </object>
        </Reveal>
      </Container>

      <Container as="section" className="pb-section">
        <Reveal className="flex flex-wrap items-center gap-element border-t border-border pt-stack">
          <ArrowLink href="/experience">Full experience</ArrowLink>
          <ArrowLink href="/contact">Get in touch</ArrowLink>
        </Reveal>
      </Container>
    </>
  );
}
