/**
 * Homepage copy. Content is data, never JSX.
 *
 * Hero and about standfirsts are grounded in the supplied resume summary.
 * Philosophy lives in `content/philosophy.ts` so About cannot drift from Home.
 */

import { philosophy as sharedPhilosophy } from "@/content/philosophy";
import type { HeadlineToken } from "@/lib/tokens";

export const hero = {
  eyebrow: "Product Designer",
  index: "01",
  /** Homepage-only familiar name; full name stays on About / Resume / rail. */
  displayName: "Shubhi",
  headline: [
    { text: "Hey," },
    { text: "I'm" },
    { text: "Shubhi." },
    { text: "I" },
    { text: "design" },
    { text: "AI-powered", className: "type-editorial" },
    { text: "products", className: "type-editorial" },
    { text: ".", className: "text-accent", attached: true },
  ] satisfies HeadlineToken[],
  headlineText: "Hey, I'm Shubhi. I design AI-powered products.",
  support:
    "Product Designer with 4+ years designing data-centric, AI-powered products across Fintech, Healthcare, SaaS, B2C, and enterprise — specializing in AI workflow systems, ETL orchestration, and design systems.",
  primaryCta: "About",
  primaryHref: "/about" as const,
  secondaryCta: "E-Mail",
} as const;

/**
 * Hero right panel — quiet evidence, resume-verified. No dashboard chrome.
 */
export const heroEvidence = {
  label: "Selected outcomes",
  rows: [
    {
      value: "3.4×",
      label: "Less pipeline authoring effort",
      detail: "Unified Canvas · AI / ETL",
    },
    {
      value: "87%",
      label: "Onboarding completion",
      detail: "Surf Payroll · was 32%",
    },
    {
      value: "−34%",
      label: "Payroll run time",
      detail: "Self-service workflows",
    },
  ],
  footer: {
    label: "Currently",
    value: "Product Designer, Mobius",
  },
} as const;

/** @deprecated Kept for styleguide / older references — prefer heroEvidence. */
export const heroLayers = [
  { id: "interface", label: "Interface", cells: 3 },
  { id: "logic", label: "Logic", cells: 7 },
  { id: "data", label: "Data", cells: 15 },
] as const;

export const selectedWork = {
  index: "01",
  eyebrow: "Selected work",
  title: "Selected work",
  action: "All work",
} as const;

export const philosophy = {
  index: "02",
  ...sharedPhilosophy,
} as const;

export const experience = {
  index: "03",
  eyebrow: "Experience",
  title: "Where the work happened",
  action: "Full experience",
} as const;

export const systems = {
  index: "04",
  eyebrow: "Focus",
  title: "AI and systems",
  support: "Areas the work keeps returning to.",
  areas: [
    { id: "ai", label: "AI workflow systems", density: 4 },
    { id: "etl", label: "ETL orchestration", density: 7 },
    { id: "enterprise", label: "Enterprise SaaS", density: 5 },
    { id: "design-systems", label: "Design systems", density: 9 },
  ],
} as const;

export const about = {
  index: "05",
  eyebrow: "About",
  title: "Systems thinking, applied",
  body: "Product Designer with 4+ years translating complex, technical workflows into intuitive experiences — partnering with PMs, ML researchers, and engineers across the full product lifecycle.",
  action: "More about me",
} as const;

export const contact = {
  headline: "Have a complex product to untangle?",
  support: "Let's talk.",
  action: "Email me",
} as const;
