"use client";

import { motion, useReducedMotion } from "framer-motion";

import { HeroSystem } from "@/components/home/hero-system";
import { useHomeReady } from "@/components/home/home-motion";
import { Magnetic } from "@/components/motion/magnetic";
import { TextReveal } from "@/components/motion/text-reveal";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/ui/eyebrow";
import { hero } from "@/content/home";
import { site } from "@/content/site";
import { distance, duration, easing } from "@/lib/motion";

function Fade({
  delay,
  className,
  children,
}: {
  delay: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ready = useHomeReady();
  const prefersReducedMotion = useReducedMotion();
  const show = ready || prefersReducedMotion;

  return (
    <motion.div
      className={className}
      initial={
        prefersReducedMotion ? false : { opacity: 0, y: distance.slide }
      }
      animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: distance.slide }}
      transition={{
        duration: duration.slow,
        ease: easing.entrance,
        delay: prefersReducedMotion ? 0 : delay,
      }}
    >
      {children}
    </motion.div>
  );
}

/**
 * One two-column composition: copy left, quiet evidence right — top-aligned.
 */
export function Hero() {
  const ready = useHomeReady();
  const prefersReducedMotion = useReducedMotion();
  const show = ready || Boolean(prefersReducedMotion);

  return (
    <Container as="section" className="pt-8 pb-0 md:pt-10">
      <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-10 xl:gap-12">
        <div className="flex flex-col items-start gap-4 md:gap-5">
          <Fade delay={0}>
            <Eyebrow index={hero.index}>{hero.eyebrow}</Eyebrow>
          </Fade>

          <motion.div
            aria-hidden={!show && !prefersReducedMotion}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={show ? { opacity: 1 } : { opacity: 0 }}
            transition={{ duration: duration.fast }}
          >
            <h1 className="max-w-[14ch] text-display text-balance text-foreground">
              {show ? (
                <TextReveal
                  tokens={hero.headline}
                  delay={prefersReducedMotion ? 0 : 0.06}
                />
              ) : (
                <span className="opacity-0">{hero.headlineText}</span>
              )}
            </h1>
          </motion.div>

          <Fade delay={0.28}>
            <p className="max-w-[42ch] text-body text-foreground-secondary">
              {hero.support}
            </p>
          </Fade>

          <Fade delay={0.38} className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <Button href={hero.primaryHref} variant="secondary">
                {hero.primaryCta}
              </Button>
            </Magnetic>
            <Magnetic strength={6}>
              <Button href={`mailto:${site.email}`} external>
                {hero.secondaryCta}
              </Button>
            </Magnetic>
          </Fade>

          <Fade delay={0.48}>
            <p className="type-meta text-foreground-muted">
              {site.location}
              <span aria-hidden className="px-2 text-border-strong">
                ·
              </span>
              {site.role}
            </p>
          </Fade>
        </div>

        <Fade delay={0.2} className="w-full lg:pt-1">
          <HeroSystem />
        </Fade>
      </div>
    </Container>
  );
}
