"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

import { cn } from "@/lib/cn";
import { distance } from "@/lib/motion";
import { DESKTOP, useMediaQuery } from "@/lib/use-media-query";

/**
 * Subtle scroll parallax. Desktop (≥1024px) only; off for reduced motion and
 * touch-first layouts where it fights momentum scrolling.
 *
 * Transform-only. Cap travel well under `distance.parallax`.
 */
export function Parallax({
  offset = distance.parallax * 0.5,
  className,
  children,
}: {
  /** Max translateY in px over the element's scroll range. */
  offset?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isDesktop = useMediaQuery(DESKTOP);
  const enabled = isDesktop && !prefersReducedMotion;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div
      ref={ref}
      style={enabled ? { y } : undefined}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}
