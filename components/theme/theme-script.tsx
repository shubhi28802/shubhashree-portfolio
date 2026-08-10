import { themeInitScript } from "@/lib/theme";

/**
 * Renders the pre-paint theme script into `<head>`. The browser executes it
 * synchronously while parsing the HTML, so the stored theme is applied before
 * the first paint and there is no flash of the default theme.
 */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />;
}
