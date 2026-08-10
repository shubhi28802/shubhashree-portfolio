/**
 * Theme system constants and helpers.
 *
 * The user picks a *preference* (`dark` | `light` | `system`); the document
 * carries the *resolved* theme (`dark` | `light`) on a `data-theme` attribute.
 * Every color token in `app/globals.css` keys off that attribute.
 */

export const THEME_STORAGE_KEY = "sp-theme";
export const THEME_ATTRIBUTE = "data-theme";
export const THEME_TRANSITION_ATTRIBUTE = "data-theme-changing";

export const themePreferences = ["dark", "light", "system"] as const;
export type ThemePreference = (typeof themePreferences)[number];
export type ResolvedTheme = "dark" | "light";

export const DEFAULT_THEME: ThemePreference = "dark";
export const DEFAULT_RESOLVED_THEME: ResolvedTheme = "dark";

/** Media query used everywhere system preference is read, so it exists once. */
export const LIGHT_MEDIA_QUERY = "(prefers-color-scheme: light)";

/**
 * Browser chrome color. Mirrors `--background` in `app/globals.css`; metadata
 * cannot read CSS variables, so these two hex values are the one deliberate
 * duplication in the color system.
 */
export const THEME_CANVAS: Record<ResolvedTheme, string> = {
  dark: "#0D0D0D",
  light: "#F5F4F0",
};

export function isThemePreference(value: unknown): value is ThemePreference {
  return (
    typeof value === "string" &&
    (themePreferences as readonly string[]).includes(value)
  );
}

export function getSystemTheme(): ResolvedTheme {
  if (typeof window === "undefined") return DEFAULT_RESOLVED_THEME;
  return window.matchMedia(LIGHT_MEDIA_QUERY).matches ? "light" : "dark";
}

export function resolveTheme(preference: ThemePreference): ResolvedTheme {
  return preference === "system" ? getSystemTheme() : preference;
}

export function readStoredPreference(): ThemePreference {
  if (typeof window === "undefined") return DEFAULT_THEME;
  try {
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isThemePreference(stored) ? stored : DEFAULT_THEME;
  } catch {
    // Private mode or blocked storage: fall back to the default.
    return DEFAULT_THEME;
  }
}

/** Notifies same-document subscribers; `storage` only fires on other tabs. */
export const THEME_CHANGE_EVENT = "sp-theme-change";

export function storePreference(preference: ThemePreference): void {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, preference);
  } catch {
    // Persistence is best-effort; the session still works without it.
  }
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

export function subscribeToPreference(onChange: () => void): () => void {
  window.addEventListener("storage", onChange);
  window.addEventListener(THEME_CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(THEME_CHANGE_EVENT, onChange);
  };
}

export function subscribeToSystemTheme(onChange: () => void): () => void {
  const query = window.matchMedia(LIGHT_MEDIA_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function applyResolvedTheme(resolved: ResolvedTheme): void {
  const root = document.documentElement;
  root.setAttribute(THEME_ATTRIBUTE, resolved);
  root.style.colorScheme = resolved;
}

/**
 * Runs synchronously in `<head>` before first paint, so the correct theme is
 * on the document before the browser paints anything. Built from the constants
 * above so the storage key and attribute name are never written twice.
 */
export const themeInitScript = `(function(){try{var d=document.documentElement;var s=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY
)});var p=${JSON.stringify(
  themePreferences
)}.indexOf(s)>-1?s:${JSON.stringify(
  DEFAULT_THEME
)};var r=p==="system"?(window.matchMedia(${JSON.stringify(
  LIGHT_MEDIA_QUERY
)}).matches?"light":"dark"):p;d.setAttribute(${JSON.stringify(
  THEME_ATTRIBUTE
)},r);d.style.colorScheme=r}catch(e){}})();`;
