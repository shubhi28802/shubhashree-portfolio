/**
 * About page copy — grounded in the resume summary.
 */

import type { HeadlineToken } from "@/lib/tokens";

export const aboutPage = {
  eyebrow: "About",
  index: "01",
  headline: [
    { text: "Product" },
    { text: "Designer" },
    { text: "focused" },
    { text: "on" },
    { text: "AI" },
    { text: "workflow", className: "type-editorial" },
    { text: "systems", className: "type-editorial" },
    { text: ".", attached: true },
  ] satisfies HeadlineToken[],
  support:
    "Product Designer with 4+ years of experience designing data-centric, AI-powered products across Fintech, Healthcare, SaaS, B2C, and enterprise platforms.",
  intro: [
    "Specialized in UX for AI workflow systems — including AI ETL orchestration and Prompt-as-a-Service platforms — with strong foundations in UX research, interaction design, and design systems.",
    "Known for translating complex, technical workflows into intuitive experiences, and for measurable impact: increasing onboarding completion to 87%, cutting AI pipeline authoring effort by 3.4×, and scaling enterprise design systems across cross-functional teams.",
  ],
  focus: {
    index: "03",
    eyebrow: "What I work on",
    title: "Focus areas",
    items: [
      "AI-powered products",
      "AI workflow systems",
      "AI ETL orchestration",
      "Prompt-as-a-Service",
      "Enterprise SaaS",
      "Fintech & Healthcare",
      "Data visualization",
      "Design systems",
      "Conversational UX",
    ],
  },
  personal: {
    index: "06",
    eyebrow: "Background",
    title: "Design with engineering empathy",
    body: "Bachelor in Instrumentation and Electronics (College of Engineering and Technology, 2017–2021). Started in engineering at Mindtree before moving fully into product design — that path still shapes how I collaborate with technical teams.",
  },
  cta: {
    headline: "Want to see the work?",
    primary: "View selected work",
    secondary: "Get in touch",
  },
} as const;
