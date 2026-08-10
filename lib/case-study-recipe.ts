import type { MovementId } from "@/types/content";

/**
 * Quiet composition recipes — reference-style panels, not decorative skins.
 * Same tokens/radius language as the homepage refs.
 */
export type SectionRecipe = {
  /** Outer section spacing */
  section: string;
  /** Optional panel wrapping the whole movement */
  panel?: string;
  /** Header layout */
  header: string;
  title: string;
};

export const sectionRecipe: Record<MovementId, SectionRecipe> = {
  context: {
    section: "px-gutter py-8 md:py-10",
    panel:
      "mx-auto max-w-content rounded-2xl border border-border bg-surface px-5 py-8 md:px-8 md:py-10",
    header: "flex flex-col gap-3 md:max-w-[40rem]",
    title: "text-h1 text-balance text-foreground",
  },
  problem: {
    section: "px-gutter py-6 md:py-8",
    panel:
      "mx-auto max-w-content rounded-2xl border border-border bg-[color-mix(in_oklab,var(--surface)_92%,var(--foreground)_3%)] px-5 py-8 md:px-8 md:py-10",
    header: "flex flex-col gap-3 md:max-w-[36rem]",
    title: "text-h1 text-balance text-foreground",
  },
  process: {
    section: "px-gutter py-8 md:py-12",
    panel: "mx-auto max-w-content",
    header:
      "mb-8 flex flex-col gap-3 border-b border-border pb-6 md:mb-10 md:max-w-[40rem] md:pb-8",
    title: "text-h1 text-balance text-foreground",
  },
  system: {
    section: "px-gutter py-8 md:py-12",
    panel:
      "mx-auto max-w-content rounded-2xl border border-border bg-surface px-5 py-8 md:px-8 md:py-12",
    header: "mb-8 flex flex-col gap-3 md:mb-10 md:max-w-[42rem]",
    title: "text-h1 text-balance text-foreground",
  },
  outcome: {
    section: "px-gutter py-8 md:py-12",
    panel:
      "mx-auto max-w-content overflow-hidden rounded-2xl border border-border bg-surface px-5 py-8 md:px-8 md:py-12",
    header: "mb-8 flex flex-col gap-3 md:mb-10 md:max-w-[36rem]",
    title: "text-h1 text-balance text-foreground",
  },
};
