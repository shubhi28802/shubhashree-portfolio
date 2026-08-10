import type { ArtifactKind, VisualWidth } from "@/types/content";
import { defaultVisualWidth } from "@/types/content";

/**
 * Resolves the breakout width for a visual: explicit override wins, otherwise
 * the artifact kind decides.
 */
export function resolveVisualWidth(
  kind: ArtifactKind,
  override?: VisualWidth
): VisualWidth {
  return override ?? defaultVisualWidth(kind);
}
