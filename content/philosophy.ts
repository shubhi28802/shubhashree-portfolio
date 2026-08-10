/**
 * Shared design philosophy. Used on Home and About so the wording cannot drift.
 */

import type { HeadlineToken } from "@/lib/tokens";

export const philosophy = {
  eyebrow: "Design philosophy",
  statement: [
    { text: "Complexity" },
    { text: "should" },
    { text: "exist" },
    { text: "in" },
    { text: "the" },
    { text: "system," },
    { text: "not" },
    { text: "in" },
    { text: "the" },
    { text: "interface", className: "type-editorial" },
    { text: ".", attached: true },
  ] satisfies HeadlineToken[],
  support:
    "Enterprise and AI products are complex by necessity. That complexity belongs in the model, the pipeline and the logic — not in the screen someone has to use to get their work done.",
  principles: [
    "Understand the system before designing the interface",
    "Reduce cognitive load without hiding complexity",
    "Design with technical constraints, not against them",
    "Use systems to create consistency",
    "Measure whether the design actually improved the experience",
  ],
} as const;
