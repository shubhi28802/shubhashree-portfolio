/**
 * Resume page — PDF lives at /public/resume.pdf (copied from supplied file).
 */

export const resumeFile = "/resume.pdf";

export const resumePage = {
  eyebrow: "Resume",
  headline: "Resume",
  support:
    "Product Designer — Mobius, Codetru, Girlscript, Mindtree. AI workflows, payroll, enterprise dashboards, and design systems.",
  view: "View resume",
  download: "Download PDF",
  summary: {
    eyebrow: "Summary",
    title: "What the PDF covers",
    sections: [
      {
        label: "Experience",
        note: "Mobius · Codetru · Girlscript · Mindtree",
      },
      {
        label: "Skills",
        note: "UX, AI workflows, design systems, Figma, AI tooling",
      },
      {
        label: "Focus",
        note: "AI ETL, Prompt-as-a-Service, Fintech, enterprise SaaS",
      },
    ],
  },
} as const;
