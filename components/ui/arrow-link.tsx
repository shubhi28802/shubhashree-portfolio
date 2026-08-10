"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, type LucideIcon } from "lucide-react";
import type { Route } from "next";
import Link from "next/link";

import { cn } from "@/lib/cn";
import { distance, transition } from "@/lib/motion";

type Direction = "right" | "up-right" | "left";

const icons: Record<Direction, LucideIcon> = {
  right: ArrowRight,
  "up-right": ArrowUpRight,
  left: ArrowLeft,
};

const travel: Record<Direction, { x: number; y?: number }> = {
  right: { x: distance.nudge },
  "up-right": { x: distance.nudge, y: -distance.nudge },
  left: { x: -distance.nudge },
};

const MotionLink = motion.create(Link);

interface SharedProps {
  direction?: Direction;
  className?: string;
  children: React.ReactNode;
}

type ArrowLinkProps = SharedProps &
  (
    | { href: Route; external?: false }
    | { href: string; external: true }
  );

/**
 * Standalone call to action: view a project, read a case study, open an
 * external profile.
 *
 * Only the arrow moves. The label stays put, so the resting state is the
 * readable one and hover adds direction rather than noise. Keyboard users get
 * the global focus ring instead of a movement they cannot see coming.
 */
export function ArrowLink({
  direction = "right",
  className,
  children,
  ...props
}: ArrowLinkProps) {
  const Icon = icons[direction];
  // `reducedMotion="user"` only removes the tween — the arrow would still snap
  // to its offset. Under reduced motion it should not move at all; the colour
  // change carries the hover on its own.
  const prefersReducedMotion = useReducedMotion();
  const hover = prefersReducedMotion ? { x: 0, y: 0 } : travel[direction];

  const content = (
    <>
      <span>{children}</span>
      <motion.span
        variants={{ rest: { x: 0, y: 0 }, hover }}
        transition={transition.hover}
        className="flex"
      >
        <Icon aria-hidden className="size-4" strokeWidth={1.75} />
      </motion.span>
    </>
  );

  const classes = cn(
    "inline-flex min-h-11 items-center gap-2 rounded-sm text-body-sm font-medium text-foreground",
    // A back link reads arrow-first; the DOM order stays label-first so the
    // accessible name is not fragmented.
    direction === "left" && "flex-row-reverse",
    "[transition-property:color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] hover:text-accent",
    className
  );

  const motionProps = {
    initial: "rest",
    animate: "rest",
    whileHover: "hover",
    className: classes,
  } as const;

  if (props.external) {
    return (
      <motion.a
        href={props.href}
        target="_blank"
        rel="noreferrer"
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <MotionLink href={props.href} {...motionProps}>
      {content}
    </MotionLink>
  );
}
