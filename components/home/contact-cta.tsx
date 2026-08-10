import { Container } from "@/components/layout/container";
import { Magnetic } from "@/components/motion/magnetic";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";
import { contact } from "@/content/home";
import { site } from "@/content/site";

/**
 * Closing CTA — email is the primary action (resume-verified address).
 */
export function ContactCta() {
  return (
    <Container as="section" className="pt-section pb-section">
      <Reveal
        rhythm="editorial"
        amount={0.3}
        className="flex flex-col items-start gap-stack border-t border-border pt-stack"
      >
        <div className="flex flex-col gap-element">
          <h2 className="text-h1 max-w-[16ch] text-balance text-foreground">
            {contact.headline}
          </h2>
          <p className="text-body-lg text-foreground-secondary">
            {contact.support}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-element">
          <Magnetic>
            <Button href={`mailto:${site.email}`} external size="lg">
              {contact.action}
            </Button>
          </Magnetic>
          <Button href="/contact" variant="secondary" size="lg">
            Contact page
          </Button>
        </div>
      </Reveal>
    </Container>
  );
}
