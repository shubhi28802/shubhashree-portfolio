import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Eyebrow } from "@/components/ui/eyebrow";
import { about } from "@/content/home";

export function AboutPreview() {
  return (
    <Container as="section" className="pt-section pb-0">
      <Reveal className="grid gap-stack border-t border-border pt-stack lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-section">
        {/* `Eyebrow` centres its own content, so a stretched grid cell would
            float the label to the middle of the column. */}
        <Eyebrow index={about.index} className="self-start">
          {about.eyebrow}
        </Eyebrow>

        <div className="flex flex-col items-start gap-element">
          <h2 className="text-h2 max-w-[16ch] text-balance text-foreground">
            {about.title}
          </h2>
          <p className="max-w-measure text-body-lg text-foreground-secondary">
            {about.body}
          </p>
          <ArrowLink href="/about">{about.action}</ArrowLink>
        </div>
      </Reveal>
    </Container>
  );
}
