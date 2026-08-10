"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { NavItem } from "@/components/layout/nav-item";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { navGroups } from "@/content/navigation";
import { site } from "@/content/site";
import { distance, transition } from "@/lib/motion";

const PANEL_ID = "mobile-navigation";

const panelVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const itemVariants = {
  hidden: { opacity: 0, y: distance.slide },
  // Indexed rather than `staggerChildren`, which is deprecated in this version
  // of Framer Motion.
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { ...transition.standard, delay: 0.03 * index },
  }),
};

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const close = useCallback(() => setIsOpen(false), []);
  const closeAndRestore = useCallback(() => {
    setIsOpen(false);
    triggerRef.current?.focus();
  }, []);

  // Navigating away closes the menu, covering browser back/forward as well as
  // link clicks. Adjusted during render rather than in an effect so the panel
  // never paints in the open state on the new route. Focus is left to the new
  // page rather than yanked back to the trigger.
  const [renderedPathname, setRenderedPathname] = useState(pathname);
  if (pathname !== renderedPathname) {
    setRenderedPathname(pathname);
    setIsOpen(false);
  }

  // The panel is `aria-modal`, so focus has to be moved inside it — otherwise it
  // would sit on the trigger, which assistive tech no longer exposes.
  useEffect(() => {
    if (!isOpen) return;
    const frame = requestAnimationFrame(() => closeRef.current?.focus());
    return () => cancelAnimationFrame(frame);
  }, [isOpen]);

  // Escape closes and returns focus; Tab is confined to the panel.
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
      ).filter((element) => element.checkVisibility());

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  // Prevent the page behind the panel from scrolling.
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  return (
    <div className="lg:hidden">
      {/* The bar carries identity and one control. The theme switcher lives in
          the panel, where a labelled control fits without crowding the name. */}
      <header
        className="sticky top-0 z-40 flex h-16 items-center justify-between gap-4 border-b border-border bg-background px-gutter"
        style={{ viewTransitionName: "mobile-chrome" }}
      >
        <Link
          href="/"
          className="flex min-h-11 min-w-0 flex-col justify-center rounded-sm"
        >
          <span className="truncate text-body-sm font-medium tracking-tight text-foreground">
            {site.name}
          </span>
          <span className="type-meta truncate text-foreground-muted">
            {site.role}
          </span>
        </Link>

        <button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-expanded={isOpen}
          aria-controls={PANEL_ID}
          aria-label="Open navigation"
          className="grid size-11 shrink-0 place-items-center rounded-sm border border-border bg-surface text-foreground [transition-property:background-color,border-color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] hover:border-border-strong"
        >
          <Menu aria-hidden className="size-5" strokeWidth={1.75} />
        </button>
      </header>

      <AnimatePresence>
        {isOpen ? (
          // The panel covers the bar and carries its own header, so everything
          // needed to dismiss it stays inside the modal boundary.
          <motion.div
            key="panel"
            ref={panelRef}
            id={PANEL_ID}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={transition.fast}
            className="fixed inset-0 z-50 flex flex-col bg-background"
          >
            <div className="flex h-16 shrink-0 items-center justify-between gap-4 border-b border-border px-gutter">
              <div className="flex min-w-0 flex-col justify-center">
                <span className="truncate text-body-sm font-medium tracking-tight text-foreground">
                  {site.name}
                </span>
                <span className="type-meta truncate text-foreground-muted">
                  {site.role}
                </span>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={closeAndRestore}
                aria-label="Close navigation"
                className="grid size-11 shrink-0 place-items-center rounded-sm border border-border bg-surface text-foreground [transition-property:background-color,border-color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] hover:border-border-strong"
              >
                <X aria-hidden className="size-5" strokeWidth={1.75} />
              </button>
            </div>

            <nav
              aria-label="Primary"
              className="flex flex-1 flex-col gap-8 overflow-y-auto px-gutter py-10"
            >
              {navGroups.map((group) => (
                <div key={group.id} className="flex flex-col gap-1">
                  {group.label ? (
                    // Half a step ahead of the group's first item, so a heading
                    // never lands after the rows it introduces.
                    <motion.h2
                      custom={Number(group.items[0].index) - 0.5}
                      variants={itemVariants}
                      className="type-meta mb-2 px-5 text-foreground-muted"
                    >
                      {group.label}
                    </motion.h2>
                  ) : null}
                  {group.items.map((item) => (
                    <motion.div
                      key={item.href}
                      custom={Number(item.index)}
                      variants={itemVariants}
                    >
                      <NavItem
                        item={item}
                        indicatorId="mobile"
                        size="menu"
                        onNavigate={close}
                      />
                    </motion.div>
                  ))}
                </div>
              ))}
            </nav>

            <motion.div
              custom={7}
              variants={itemVariants}
              className="flex shrink-0 flex-col gap-3 border-t border-border px-gutter py-6"
            >
              <h2 className="type-meta text-foreground-muted">Theme</h2>
              <ThemeToggle variant="labelled" className="w-full" />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
