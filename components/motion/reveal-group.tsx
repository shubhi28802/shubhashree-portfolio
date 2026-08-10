"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Children } from "react";

import { distance, transition } from "@/lib/motion";
import { useMediaQuery } from "@/lib/use-media-query";

const item = {
  hidden: (custom: { y: number }) => ({ opacity: 0, y: custom.y }),
  visible: (custom: { y: number; delay: number }) => ({
    opacity: 1,
    y: 0,
    transition: { ...transition.reveal, delay: custom.delay },
  }),
};

/**
 * Reveals children in sequence when the group enters the viewport.
 *
 * The delay is carried per child through `custom` rather than by
 * `staggerChildren`, which is deprecated in this version of Framer Motion.
 *
 * Each child gets a wrapper element, so grid and flex classes belong on this
 * component — the wrappers become the layout items.
 *
 * Reduced-motion gating mirrors `Reveal`: Framer's hook alone is not enough
 * after SSR hydration, so the live media query is consulted as well.
 */
export function RevealGroup({
  step = 0.08,
  delay = 0,
  y = distance.rise,
  amount = 0.2,
  as = "div",
  className,
  children,
}: {
  step?: number;
  delay?: number;
  y?: number;
  amount?: number;
  as?: "div" | "ul" | "ol" | "section";
  className?: string;
  children: React.ReactNode;
}) {
  const framerReduce = useReducedMotion();
  const mediaReduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  const prefersReducedMotion = Boolean(framerReduce) || mediaReduce;
  const Container = motion[as];
  const childItem = as === "ul" || as === "ol" ? motion.li : motion.div;

  if (prefersReducedMotion) {
    const Static = as;
    const StaticItem = as === "ul" || as === "ol" ? "li" : "div";
    return (
      <Static className={className}>
        {Children.map(children, (child) => (
          <StaticItem data-reveal>{child}</StaticItem>
        ))}
      </Static>
    );
  }

  const Item = childItem;

  return (
    <Container
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
    >
      {Children.map(children, (child, index) => (
        <Item
          data-reveal
          variants={item}
          custom={{ y, delay: delay + index * step }}
        >
          {child}
        </Item>
      ))}
    </Container>
  );
}
