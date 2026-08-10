"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { hero } from "@/content/home";
import { site } from "@/content/site";
import { duration, easing } from "@/lib/motion";

const INTRO_MS = 1100;

/**
 * Brief first-paint veil for the homepage. Name + progress line, then lifts
 * so the hero choreography can begin. Skipped under reduced motion.
 */
export function PageIntro({
  onComplete,
}: {
  onComplete: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const skipIntro = prefersReducedMotion === true;
  const [visible, setVisible] = useState(true);
  const [finished, setFinished] = useState(false);
  const reducedCompleteRef = useRef(false);

  useEffect(() => {
    if (!skipIntro || reducedCompleteRef.current) return;
    reducedCompleteRef.current = true;
    onComplete();
  }, [skipIntro, onComplete]);

  useEffect(() => {
    if (skipIntro || finished) return;

    // Wait until the preference is known, then run the timed veil.
    if (prefersReducedMotion !== false) return;

    const done = window.setTimeout(() => {
      setVisible(false);
    }, INTRO_MS);

    return () => window.clearTimeout(done);
  }, [skipIntro, prefersReducedMotion, finished]);

  if (skipIntro) {
    return null;
  }

  return (
    <AnimatePresence
      onExitComplete={() => {
        if (finished) return;
        setFinished(true);
        onComplete();
      }}
    >
      {visible ? (
        <motion.div
          key="home-intro"
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: duration.slow, ease: easing.emphasized }}
          aria-hidden
        >
          <div className="flex w-[min(18rem,70vw)] flex-col items-center gap-5">
            <motion.p
              className="type-meta text-foreground-muted uppercase"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: duration.slow, ease: easing.entrance }}
            >
              {site.role}
            </motion.p>

            <motion.p
              className="text-center text-[1.375rem] font-medium tracking-tight text-foreground"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: duration.slow,
                ease: easing.entrance,
                delay: 0.08,
              }}
            >
              {hero.displayName}
            </motion.p>

            <div className="h-px w-full overflow-hidden bg-border">
              <motion.div
                className="h-full origin-left bg-accent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: INTRO_MS / 1000 - 0.15,
                  ease: easing.emphasized,
                }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
