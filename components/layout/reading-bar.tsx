"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { getProjectFromPathname } from "@/content/projects";
import { transition } from "@/lib/motion";

/**
 * The only chrome in reading mode. Back to Work, the project title, the theme
 * control — nothing else, so a case study reads as a focused document.
 *
 * Anchored during view transitions. Title crossfades when the project changes.
 */
export function ReadingBar() {
  const pathname = usePathname();
  const project = getProjectFromPathname(pathname);
  const title = project?.title ?? "Case study";
  const prefersReducedMotion = useReducedMotion();

  return (
    <header
      className="sticky top-0 z-50 border-b border-border bg-background"
      style={{ viewTransitionName: "reading-bar" }}
    >
      <motion.div
        className="grid h-16 grid-cols-[auto_1fr_auto] items-center gap-3 px-gutter"
        initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition.standard}
      >
        <Link
          href="/work"
          className="group flex min-h-11 items-center gap-2 rounded-sm text-foreground-secondary [transition-property:color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] hover:text-foreground"
        >
          <ArrowLeft
            aria-hidden
            strokeWidth={1.75}
            className="size-4 [transition-property:transform] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] motion-safe:group-hover:-translate-x-[var(--distance-nudge)]"
          />
          <span className="text-body-sm max-sm:sr-only">Work</span>
        </Link>

        <div className="relative min-h-5 overflow-hidden text-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={title}
              initial={
                prefersReducedMotion ? false : { opacity: 0, y: 6 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={transition.fast}
              className="truncate text-body-sm font-medium tracking-tight text-foreground"
            >
              {title}
            </motion.p>
          </AnimatePresence>
        </div>

        <ThemeToggle />
      </motion.div>
    </header>
  );
}
