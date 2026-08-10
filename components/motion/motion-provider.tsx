"use client";

import { MotionConfig } from "framer-motion";

import { transition } from "@/lib/motion";

/**
 * `reducedMotion="user"` makes Framer drop transform and layout animation for
 * anyone who has asked for reduced motion, while keeping opacity changes. It is
 * established before any animation ships so nothing can be added without it.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={transition.standard}>
      {children}
    </MotionConfig>
  );
}
