"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { isActiveRoute, type NavItem as NavItemData } from "@/content/navigation";
import { cn } from "@/lib/cn";
import { transition } from "@/lib/motion";

type RailNavSize = "rail" | "menu";

function railNavRowClass(isActive: boolean, size: RailNavSize) {
  return cn(
    "group relative flex items-center rounded-sm",
    "[transition-property:background-color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)]",
    isActive ? "bg-surface" : "hover:bg-surface",
    size === "rail"
      ? "min-h-9 gap-2.5 pr-2.5 pl-2.5"
      : "min-h-11 gap-4 pr-4 pl-5"
  );
}

function RailNavRowInner({
  index,
  label,
  isActive,
  indicatorId,
  size = "rail",
}: {
  index: string;
  label: string;
  isActive: boolean;
  indicatorId: string;
  size?: RailNavSize;
}) {
  return (
    <>
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 flex items-center"
      >
        {isActive ? (
          <motion.span
            layoutId={`${indicatorId}-nav-active`}
            transition={transition.standard}
            className={cn(
              "w-0.5 rounded-full bg-accent",
              size === "rail" ? "h-3.5" : "h-5"
            )}
          />
        ) : null}
      </span>

      <span
        aria-hidden
        className={cn(
          "type-meta tabular-nums",
          "[transition-property:color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)]",
          isActive
            ? "text-accent"
            : "text-foreground-muted group-hover:text-foreground-secondary"
        )}
      >
        {index}
      </span>

      <span
        className={cn(
          "[transition-property:color,transform] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)]",
          "group-hover:translate-x-[var(--distance-nudge)]",
          size === "rail" ? "text-[0.8125rem] leading-snug" : "text-body",
          isActive
            ? "text-foreground"
            : "text-foreground-secondary group-hover:text-foreground"
        )}
      >
        {label}
      </span>
    </>
  );
}

/** In-page anchor row — same visual language as the site rail. */
export function RailNavAnchor({
  href,
  index,
  label,
  isActive,
  indicatorId,
}: {
  href: string;
  index: string;
  label: string;
  isActive: boolean;
  indicatorId: string;
}) {
  return (
    <a
      href={href}
      aria-current={isActive ? "location" : undefined}
      className={railNavRowClass(isActive, "rail")}
    >
      <RailNavRowInner
        index={index}
        label={label}
        isActive={isActive}
        indicatorId={indicatorId}
      />
    </a>
  );
}

interface NavItemProps {
  item: NavItemData;
  /**
   * Namespaces the shared active marker. The rail and the mobile menu are both
   * mounted at small widths, so they must not share a `layoutId`.
   */
  indicatorId: string;
  size?: RailNavSize;
  onNavigate?: () => void;
}

export function NavItem({
  item,
  indicatorId,
  size = "rail",
  onNavigate,
}: NavItemProps) {
  const pathname = usePathname();
  const isActive = isActiveRoute(pathname, item.href);

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      aria-current={isActive ? "page" : undefined}
      className={railNavRowClass(isActive, size)}
    >
      <RailNavRowInner
        index={item.index}
        label={item.label}
        isActive={isActive}
        indicatorId={indicatorId}
        size={size}
      />
    </Link>
  );
}
