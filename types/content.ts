import type { Provided } from "@/lib/todo";

/**
 * Shared content types.
 *
 * `ArtifactKind` exists so the visual hierarchy in §1.5 can be enforced by the
 * data rather than by whoever writes the JSX: a product screenshot and a
 * decorative photograph are not interchangeable and should not be styled alike.
 */

export type ArtifactKind =
  | "ui"
  | "diagram"
  | "artifact"
  | "research"
  | "data"
  | "photo";

export interface ImageRef {
  src: string;
  /** Describes what the image shows, not that it is an image. */
  alt: string;
  width: number;
  height: number;
  kind: ArtifactKind;
}

/**
 * How far a visual breaks out of the ~68ch reading measure.
 *
 * Defaults are derived from `ArtifactKind` when omitted: `ui` / `diagram` →
 * `wide`, everything else → `inline`. Authors can override per block.
 */
export type VisualWidth = "inline" | "wide" | "full";

export type MovementId =
  | "context"
  | "problem"
  | "process"
  | "system"
  | "outcome";

export interface MetricItem {
  label: string;
  value: string;
  note?: string;
}

export interface ProcessStep {
  title: string;
  body: string;
}

export interface ComparisonSide {
  label: string;
  body: string;
  image?: ImageRef;
}

/**
 * Typed narrative blocks. The case-study page is a switch over these — never
 * arbitrary HTML. Quote requires attribution and source so an unattributed
 * line cannot be authored.
 */
export type CaseStudyBlock =
  | { type: "heading"; text: string; level?: 2 | 3 }
  | { type: "paragraph"; text: string }
  | {
      type: "image";
      /** Real asset or `TODO("label")` until the screenshot lands. */
      image: Provided<ImageRef>;
      caption?: string;
      width?: VisualWidth;
    }
  | {
      type: "imagePair";
      images: [ImageRef, ImageRef];
      caption?: string;
    }
  | {
      type: "quote";
      text: string;
      attribution: string;
      source: string;
    }
  | { type: "list"; items: readonly string[]; title?: string; ordered?: boolean }
  | { type: "metrics"; items: readonly MetricItem[] }
  | { type: "callout"; body: string; title?: string }
  | { type: "divider" }
  | { type: "processSteps"; steps: readonly ProcessStep[] }
  | {
      type: "comparison";
      before: ComparisonSide;
      after: ComparisonSide;
    }
  | {
      type: "twoColumn";
      left: readonly CaseStudyBlock[];
      right: readonly CaseStudyBlock[];
    }
  | { type: "todo"; note: string };

export interface CaseStudyMovement {
  id: MovementId;
  /** Two-digit index, e.g. "01". */
  index: string;
  /** Display label, e.g. "Context". */
  label: string;
  title: string;
  blocks: readonly CaseStudyBlock[];
}

export interface CaseStudy {
  /** One-line standfirst under the title. Falls back to project.shortDescription. */
  summary: Provided<string>;
  movements: readonly CaseStudyMovement[];
}

/** Default breakout width from artifact kind — enforces §1.5 from data. */
export function defaultVisualWidth(kind: ArtifactKind): VisualWidth {
  if (kind === "ui" || kind === "diagram") return "wide";
  if (kind === "photo") return "inline";
  return "inline";
}
