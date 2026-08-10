import type { Metadata } from "next";

import { CopyEmailButton } from "@/components/contact/copy-email-button";
import { Container } from "@/components/layout/container";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { contactPage } from "@/content/contact";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `${contactPage.support} ${site.email}`,
};

export default function ContactPage() {
  return (
    <>
      <Container as="section" className="flex flex-col gap-stack py-stack">
        <Reveal rhythm="editorial" className="flex flex-col gap-element">
          <Eyebrow>{contactPage.eyebrow}</Eyebrow>
          <h1 className="text-display max-w-[14ch] text-balance text-foreground">
            {contactPage.headline}
          </h1>
        </Reveal>

        <Reveal rhythm="body" delay={0.08}>
          <p className="text-body-lg text-foreground-secondary">
            {contactPage.support}
          </p>
        </Reveal>

        <Reveal
          rhythm="body"
          delay={0.12}
          className="flex flex-wrap items-center gap-element"
        >
          <Magnetic>
            <Button href={`mailto:${site.email}`} external size="lg">
              Email me
            </Button>
          </Magnetic>
          <CopyEmailButton email={site.email} />
        </Reveal>
      </Container>

      <Container as="section" className="pb-section">
        <Reveal
          y={16}
          className="flex flex-col gap-stack border-t border-border pt-stack"
        >
          <div className="flex flex-col gap-element">
            <Eyebrow>{contactPage.channels.eyebrow}</Eyebrow>
            <h2 className="text-h2 text-foreground">
              {contactPage.channels.title}
            </h2>
          </div>

          <ul className="flex flex-col border-t border-border">
            <li className="flex flex-wrap items-center justify-between gap-element border-b border-border py-element">
              <span className="type-meta text-foreground-muted uppercase">
                Email
              </span>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-11 items-center text-body text-foreground [transition-property:color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] hover:text-accent"
              >
                {site.email}
              </a>
            </li>

            <li className="flex flex-wrap items-center justify-between gap-element border-b border-border py-element">
              <span className="type-meta text-foreground-muted uppercase">
                LinkedIn
              </span>
              <a
                href={site.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center text-body text-foreground [transition-property:color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] hover:text-accent"
              >
                Profile
              </a>
            </li>

            <li className="flex flex-wrap items-center justify-between gap-element border-b border-border py-element">
              <span className="type-meta text-foreground-muted uppercase">
                Behance
              </span>
              <a
                href={site.behance}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center text-body text-foreground [transition-property:color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] hover:text-accent"
              >
                Portfolio
              </a>
            </li>

            <li className="flex flex-wrap items-center justify-between gap-element border-b border-border py-element">
              <span className="type-meta text-foreground-muted uppercase">
                Location
              </span>
              <span className="text-body text-foreground">{site.location}</span>
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-element pt-element">
            <ArrowLink href="/work">View selected work</ArrowLink>
            <ArrowLink href="/resume">Resume</ArrowLink>
          </div>
        </Reveal>
      </Container>
    </>
  );
}
