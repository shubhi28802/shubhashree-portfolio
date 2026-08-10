"use client";

import { motion, useReducedMotion } from "framer-motion";

import { easing } from "@/lib/motion";

/**
 * A drawn line and a label. Deliberately not a looping animation: anything that
 * moves for more than five seconds needs a pause control under WCAG 2.2.2, and
 * a scroll hint is not worth that. It draws once and then holds.
 */
export function ScrollCue({ delay = 1.4 }: { delay?: number }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex items-center gap-4" aria-hidden>
      <motion.span
        initial={prefersReducedMotion ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, ease: easing.entrance, delay }}
        className="h-px w-16 origin-left bg-border-strong"
      />
      <motion.span
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: easing.standard, delay: delay + 0.3 }}
        className="type-meta text-foreground-muted uppercase"
      >
        Scroll
      </motion.span>
    </div>
  );
}
