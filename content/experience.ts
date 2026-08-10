import { TODO, type Provided } from "@/lib/todo";

/**
 * Experience timeline — sourced from Shubhashree_P_Resume.pdf.
 * Metrics and bullets are taken verbatim from the resume; nothing estimated.
 */

export interface ExperienceMetric {
  label: string;
  value: string;
}

export interface ExperienceEntry {
  id: string;
  index: string;
  role: string;
  company: string;
  period: string;
  location: Provided<string>;
  focus: string;
  description: Provided<string>;
  responsibilities: Provided<readonly string[]>;
  impact: Provided<readonly string[]>;
  metrics: Provided<readonly ExperienceMetric[]>;
  projects: Provided<readonly string[]>;
}

export const experienceEntries: readonly ExperienceEntry[] = [
  {
    id: "mobius",
    index: "01",
    role: "Product Designer",
    company: "Mobius",
    period: "Oct 2025 — Current",
    location: "Hyderabad, India",
    focus: "AI ETL orchestration & Prompt-as-a-Service",
    description:
      "Led end-to-end UX design for a low-code AI ETL orchestration platform and Prompt-as-a-Service surfaces, partnering with PMs, ML researchers, and AI engineers.",
    responsibilities: [
      "Led end-to-end UX design for a low-code AI ETL orchestration platform, solving complex design problems and reducing pipeline authoring effort by 3.4× through research-driven workflow redesign",
      "Designed the core UX for Mobius's Prompt-as-a-Service platform — including a conversational AI prompt builder, prompt chaining, and an analytics dashboard — enabling teams to build, chain, and monitor reusable AI workflows",
      "Built and scaled an enterprise design system in Figma with reusable components and WCAG 2.1 accessibility standards, evangelizing new interface guidelines and design patterns across teams",
      "Partnered closely with product managers, ML researchers, and AI engineers throughout the full product lifecycle; presented design vision and trade-offs to executives and product leadership",
    ],
    impact: [
      "Reduced AI pipeline authoring effort by 3.4×",
    ],
    metrics: [
      { label: "Pipeline authoring effort", value: "3.4× less" },
    ],
    projects: ["mobius", "prompt-as-a-service"],
  },
  {
    id: "codetru",
    index: "02",
    role: "UI/UX Designer",
    company: "Codetru",
    period: "Jul 2023 — Sep 2025",
    location: "Hyderabad, India",
    focus: "Surf Payroll, enterprise dashboards, RUTO",
    description:
      "Owned end-to-end UX across web, iOS, and Android for Surf Payroll and related enterprise work, mentoring a pod of junior designers.",
    responsibilities: [
      "Owned end-to-end UX design across web, iOS, and Android for Surf Payroll, partnering with product managers, engineers, researchers, and business stakeholders to redesign onboarding, benefits, and RBAC experiences — increasing onboarding completion from 32% to 87%",
      "Redesigned self-service payroll workflows, driving edit-feature adoption to 76% and reducing payroll run time by 34% through streamlined UX and inline error resolution",
      "Partnered with enterprise clients across power distribution and healthcare, designing 200+ data visualization dashboards that translated complex domain data into clear, actionable insights for business and clinical stakeholders",
      "Designed RUTO, a B2C AI-assisted cold-email outreach app, streamlining multi-account campaign management across 30+ target accounts",
      "Mentored and supervised a pod of 3 junior designers, reinforcing a design-thinking culture and maintaining quality/consistency across projects",
    ],
    impact: [
      "Onboarding completion from 32% to 87%",
      "Edit-feature adoption to 76%",
      "Payroll run time reduced by 34%",
    ],
    metrics: [
      { label: "Onboarding completion", value: "32% → 87%" },
      { label: "Edit-feature adoption", value: "76%" },
      { label: "Payroll run time", value: "−34%" },
    ],
    projects: ["surf-payroll", "ruto"],
  },
  {
    id: "girlscript",
    index: "03",
    role: "UI/UX Intern",
    company: "Girlscript Technologies",
    period: "Mar 2022 — Jun 2023",
    location: "Bangalore, India",
    focus: "LMS modules & learning flows",
    description:
      "Designed LMS modules with intuitive navigation and improved user flows for course access and task tracking.",
    responsibilities: [
      "Designed LMS modules with intuitive navigation and improved user flows, reducing navigation errors by 40% and increasing ease of course access and task tracking for end users",
    ],
    impact: ["Navigation errors reduced by 40%"],
    metrics: [{ label: "Navigation errors", value: "−40%" }],
    projects: TODO("No linked portfolio projects"),
  },
  {
    id: "mindtree",
    index: "04",
    role: "Software Engineer",
    company: "Mindtree",
    period: "Jun 2021 — Feb 2022",
    location: "Bangalore, India",
    focus: "Low-code AEM enterprise web",
    description:
      "Built a low-code AEM enterprise web solution in partnership with designers and content authors — developing engineering empathy that informs buildable design decisions.",
    responsibilities: [
      "Built a low-code AEM enterprise web solution in close partnership with designers and content authors, developing engineering empathy that informs buildable, scalable design decisions and tight design-dev collaboration",
    ],
    impact: TODO("No separate impact bullets on resume"),
    metrics: TODO("No metrics listed for this role"),
    projects: TODO("No linked portfolio projects"),
  },
];

export const experienceFields = [
  "Role",
  "Company",
  "Period",
  "Focus",
] as const;

export const experienceDetailFields = [
  "Role",
  "Company",
  "Period",
  "Location",
  "Description",
  "Responsibilities",
  "Impact",
  "Metrics",
  "Projects",
] as const;

export const experiencePage = {
  eyebrow: "Experience",
  headline: "Where the work happened",
  support:
    "Roles from Mobius and Codetru through Girlscript and Mindtree — AI platforms, payroll, LMS, and engineering collaboration.",
} as const;
