import type { Route } from "next";

/**
 * The single source of truth for navigation.
 *
 * The desktop rail and the mobile menu both render from this file, so the two
 * cannot drift apart. Indices run continuously across groups — they are an
 * index of the site, not a per-group counter.
 *
 * `href` is typed as `Route`, so a link to a route that does not exist fails
 * the type check rather than at runtime.
 */

export interface NavItem {
  /** Two-digit index rendered in mono. */
  index: string;
  label: string;
  href: Route;
}

export interface NavGroup {
  id: string;
  /** Omitted for the first group; the primary routes need no heading. */
  label?: string;
  items: readonly NavItem[];
}

export const navGroups: readonly NavGroup[] = [
  {
    id: "primary",
    items: [
      { index: "01", label: "Home", href: "/" },
      { index: "02", label: "Work", href: "/work" },
    ],
  },
  {
    id: "profile",
    label: "Profile",
    items: [
      { index: "03", label: "About", href: "/about" },
      { index: "04", label: "Experience", href: "/experience" },
      { index: "05", label: "Resume", href: "/resume" },
    ],
  },
  {
    id: "connect",
    label: "Connect",
    items: [{ index: "06", label: "Contact", href: "/contact" }],
  },
];

/** Flat list, for the mobile menu and for stagger indexing. */
export const navItems: readonly NavItem[] = navGroups.flatMap(
  (group) => group.items
);

export function isActiveRoute(pathname: string, href: string): boolean {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}
