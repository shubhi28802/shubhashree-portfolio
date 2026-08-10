"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useRef } from "react";

import { useHomeReady } from "@/components/home/home-motion";
import { Parallax } from "@/components/motion/parallax";
import { heroEvidence } from "@/content/home";
import { cn } from "@/lib/cn";
import { distance, duration, easing } from "@/lib/motion";
import { FINE_POINTER, useMediaQuery } from "@/lib/use-media-query";

/**
 * Quiet evidence panel for the hero — metrics only, no fake product chrome.
 */
export function HeroSystem({ className }: { className?: string }) {
  const ready = useHomeReady();
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useMediaQuery(FINE_POINTER);

  const pointer = useMotionValue(0);
  const drift = useSpring(pointer, { stiffness: 120, damping: 24, mass: 0.5 });
  const pointerOn = isFinePointer && !prefersReducedMotion;
  const show = ready || Boolean(prefersReducedMotion);

  return (
    <Parallax offset={10} className={cn("w-full", className)}>
      <motion.div
        ref={ref}
        onPointerMove={
          pointerOn
            ? (event) => {
                const bounds = ref.current?.getBoundingClientRect();
                if (!bounds) return;
                const centred =
                  (event.clientX - bounds.left) / bounds.width - 0.5;
                pointer.set(centred * distance.magnet);
              }
            : undefined
        }
        onPointerLeave={pointerOn ? () => pointer.set(0) : undefined}
        style={{ x: pointerOn ? drift : 0 }}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
        animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{ duration: duration.editorial, ease: easing.entrance }}
        className="will-change-transform"
      >
        <p className="type-meta mb-3 text-foreground-muted uppercase">
          {heroEvidence.label}
        </p>

        <ul className="flex flex-col border-t border-border">
          {heroEvidence.rows.map((row, index) => (
            <motion.li
              key={row.label}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{
                duration: duration.slow,
                ease: easing.entrance,
                delay: prefersReducedMotion ? 0 : 0.15 + index * 0.08,
              }}
              className="grid grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-4 gap-y-0.5 border-b border-border py-3.5"
            >
              <span className="text-[1.375rem] font-medium tracking-tight text-accent tabular-nums">
                {row.value}
              </span>
              <span className="text-[0.9375rem] font-medium tracking-tight text-foreground">
                {row.label}
              </span>
              <span className="col-start-2 type-meta text-foreground-muted">
                {row.detail}
              </span>
            </motion.li>
          ))}
        </ul>

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={show ? { opacity: 1 } : { opacity: 0 }}
          transition={{
            duration: duration.slow,
            ease: easing.entrance,
            delay: prefersReducedMotion ? 0 : 0.45,
          }}
          className="mt-4 type-meta text-foreground-muted"
        >
          <span className="uppercase">{heroEvidence.footer.label}</span>
          <span aria-hidden className="px-2 text-border-strong">
            ·
          </span>
          <span className="text-foreground-secondary">
            {heroEvidence.footer.value}
          </span>
        </motion.p>
      </motion.div>
    </Parallax>
  );
}
