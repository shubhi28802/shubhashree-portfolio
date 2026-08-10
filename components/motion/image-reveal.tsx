"use client";

import { motion, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/cn";
import { distance, transition } from "@/lib/motion";
import { useMediaQuery } from "@/lib/use-media-query";

/**
 * Media entrance: container fades in, image settles from a slight scale.
 *
 * Only opacity and transform — no layout thrash, no soft blur. Under reduced
 * motion the children render at rest immediately.
 */
export function ImageReveal({
  delay = 0,
  amount = 0.2,
  className,
  children,
}: {
  delay?: number;
  amount?: number;
  className?: string;
  children: React.ReactNode;
}) {
  const framerReduce = useReducedMotion();
  const mediaReduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const prefersReducedMotion = Boolean(framerReduce) || mediaReduce;

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      data-reveal
      className={cn("overflow-hidden", className)}
      initial={{ opacity: 0, y: distance.rise }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ ...transition.editorial, delay }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.04 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount }}
        transition={{ ...transition.editorial, delay: delay + 0.05 }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
