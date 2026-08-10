"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useSyncExternalStore,
} from "react";

import { durationMs } from "@/lib/motion";
import {
  applyResolvedTheme,
  DEFAULT_THEME,
  getSystemTheme,
  readStoredPreference,
  storePreference,
  subscribeToPreference,
  subscribeToSystemTheme,
  THEME_TRANSITION_ATTRIBUTE,
  type ResolvedTheme,
  type ThemePreference,
} from "@/lib/theme";

const useIsomorphicLayoutEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

interface ThemeContextValue {
  /** What the user chose: dark, light, or follow the system. */
  preference: ThemePreference;
  /** What is actually on screen right now. */
  resolved: ResolvedTheme;
  setTheme: (preference: ThemePreference) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

/**
 * Owns theme state and persistence. Renders no UI of its own; `ThemeToggle` is
 * the visible control.
 *
 * Storage and the OS preference are read through `useSyncExternalStore` rather
 * than as initial state. Reading them during the first client render made that
 * render disagree with the server's default and failed hydration, which threw
 * away and rebuilt the whole tree. Here the hydrating render uses the server
 * snapshot and React re-renders from the real values immediately afterwards.
 *
 * Nothing flashes, because the pre-paint script has already put the correct
 * theme on the document; only the toggle's own pressed state settles a frame
 * later.
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const preference = useSyncExternalStore(
    subscribeToPreference,
    readStoredPreference,
    () => DEFAULT_THEME
  );

  const systemTheme = useSyncExternalStore(
    subscribeToSystemTheme,
    getSystemTheme,
    getSystemTheme
  );

  const resolved: ResolvedTheme =
    preference === "system" ? systemTheme : preference;

  const transitionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Re-assert the attribute after mount. In production this is a no-op, since
  // the inline script already set it. In development, React's Strict Mode
  // remount resets attributes on <html> that it does not manage from JSX.
  useIsomorphicLayoutEffect(() => {
    applyResolvedTheme(resolved);
  }, [resolved]);

  useEffect(() => {
    return () => {
      if (transitionTimer.current) clearTimeout(transitionTimer.current);
    };
  }, []);

  const setTheme = useCallback((next: ThemePreference) => {
    // Writing to storage notifies the store, which drives the re-render.
    storePreference(next);

    // Colors only animate during an intentional theme swap, so ordinary hover
    // states are never slowed down by a global color transition.
    const root = document.documentElement;
    root.setAttribute(THEME_TRANSITION_ATTRIBUTE, "");
    if (transitionTimer.current) clearTimeout(transitionTimer.current);
    transitionTimer.current = setTimeout(() => {
      root.removeAttribute(THEME_TRANSITION_ATTRIBUTE);
      transitionTimer.current = null;
    }, durationMs.theme);
  }, []);

  const value = useMemo(
    () => ({ preference, resolved, setTheme }),
    [preference, resolved, setTheme]
  );

  return <ThemeContext value={value}>{children}</ThemeContext>;
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
