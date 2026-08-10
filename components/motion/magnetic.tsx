"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { useRef } from "react";

import { cn } from "@/lib/cn";
import { distance, magneticSpring } from "@/lib/motion";
import { FINE_POINTER, useMediaQuery } from "@/lib/use-media-query";

/**
 * Subtle pointer magnetism for selected CTAs.
 *
 * Fine-pointer only. Reduced motion and touch leave the child untouched.
 * Movement is capped by `distance.magnet` — never a free-floating orbit.
 */
export function Magnetic({
  strength = distance.magnet,
  className,
  children,
}: {
  /** Max displacement in px from the element's centre. */
  strength?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useMediaQuery(FINE_POINTER);
  const enabled = isFinePointer && !prefersReducedMotion;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, magneticSpring);
  const springY = useSpring(y, magneticSpring);

  return (
    <motion.div
      ref={ref}
      className={cn("inline-flex", className)}
      style={enabled ? { x: springX, y: springY } : undefined}
      onPointerMove={
        enabled
          ? (event) => {
              const node = ref.current;
              if (!node) return;
              const bounds = node.getBoundingClientRect();
              const midX = bounds.left + bounds.width / 2;
              const midY = bounds.top + bounds.height / 2;
              const nx = bounds.width ? (event.clientX - midX) / (bounds.width / 2) : 0;
              const ny = bounds.height
                ? (event.clientY - midY) / (bounds.height / 2)
                : 0;
              x.set(Math.max(-1, Math.min(1, nx)) * strength);
              y.set(Math.max(-1, Math.min(1, ny)) * strength);
            }
          : undefined
      }
      onPointerLeave={
        enabled
          ? () => {
              x.set(0);
              y.set(0);
            }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
