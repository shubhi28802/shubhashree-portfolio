"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Subscribes to a media query.
 *
 * `useSyncExternalStore` rather than state-in-effect: the browser is the source
 * of truth, and this way there is no render with a wrong value to correct.
 * Server renders resolve to `false`, so anything gated on this is opt-in.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    [query]
  );

  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);

  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

/** Pointer that can hover precisely — excludes touch. */
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";
/** Matches the `lg` breakpoint, below which parallax is switched off. */
export const DESKTOP = "(min-width: 1024px)";
