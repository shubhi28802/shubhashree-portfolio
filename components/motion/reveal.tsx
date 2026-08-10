"use client";

import { motion, useReducedMotion } from "framer-motion";

import { distance, revealRhythm, transition, type RevealRhythm } from "@/lib/motion";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * Scroll-triggered entrance: opacity plus a short rise, once, on the way in.
 *
 * Only `opacity` and `transform` are animated, so nothing here triggers layout.
 *
 * Framer's `useReducedMotion` initialises from a module-level snapshot that is
 * `false` during SSR and never updates after hydration — so it cannot be the
 * sole gate. We also read the live media query via `useMediaQuery`, and a CSS
 * rule on `[data-reveal]` forces resting visibility under reduced motion in
 * case the JS preference is still settling.
 *
 * `y={0}` drops the offset from the keyframes entirely rather than animating to
 * zero. A transformed element becomes the containing block for absolutely
 * positioned descendants, which would break any stretched link inside it — so
 * "fade only" has to mean no transform at all, not a transform of none.
 *
 * Prefer `rhythm` over one-off durations so pages keep a coherent personality.
 */
export function Reveal({
  delay = 0,
  y,
  amount = 0.25,
  duration,
  rhythm,
  as = "div",
  className,
  children,
}: {
  delay?: number;
  y?: number;
  /** Fraction of the element that must be visible before it reveals. */
  amount?: number;
  /** Seconds. Prefer `rhythm` when possible. */
  duration?: number;
  /** Named reveal personality — editorial / body / visual / metrics. */
  rhythm?: RevealRhythm;
  as?: "div" | "section" | "header" | "li" | "article";
  className?: string;
  children: React.ReactNode;
}) {
  const framerReduce = useReducedMotion();
  const mediaReduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const prefersReducedMotion = Boolean(framerReduce) || mediaReduce;
  const Component = motion[as];

  const preset = rhythm ? revealRhythm[rhythm] : null;
  const rise = y ?? preset?.y ?? distance.rise;
  const length = duration ?? preset?.duration ?? transition.reveal.duration;

  if (prefersReducedMotion) {
    const Static = as;
    return (
      <Static data-reveal className={className}>
        {children}
      </Static>
    );
  }

  return (
    <Component
      data-reveal
      className={className}
      initial={rise === 0 ? { opacity: 0 } : { opacity: 0, y: rise }}
      whileInView={rise === 0 ? { opacity: 1 } : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ ...transition.reveal, duration: length, delay }}
    >
      {children}
    </Component>
  );
}
