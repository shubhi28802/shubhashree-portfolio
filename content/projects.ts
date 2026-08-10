import { mobiusCaseStudy } from "@/content/case-studies/mobius";
import { promptAsAServiceCaseStudy } from "@/content/case-studies/prompt-as-a-service";
import { rutoCaseStudy } from "@/content/case-studies/ruto";
import { surakshaQrCaseStudy } from "@/content/case-studies/suraksha-qr";
import { surfPayrollCaseStudy } from "@/content/case-studies/surf-payroll";
import { TODO, type Provided } from "@/lib/todo";
import type { CaseStudy, ImageRef } from "@/types/content";

/**
 * The five projects.
 *
 * Slug, title and category are supplied. Everything else — year, description,
 * role, tags, imagery, case-study narrative — is not, so it carries a `TODO()`
 * marker rather than a plausible-looking guess. No metric, outcome or date is
 * invented anywhere.
 *
 * Case-study narratives live in `content/case-studies/<slug>.ts` and are wired
 * here. Adding a project means a data record plus a case-study file — never a
 * new page component.
 */

export type ProjectStatus = "todo" | "draft" | "ready";

export interface Project {
  slug: string;
  /** Two-digit index used in the editorial composition. */
  index: string;
  title: string;
  /** Supplied verbatim, e.g. "AI / ETL". */
  category: string;
  /** Exactly one project leads the homepage composition. */
  featured: boolean;
  status: ProjectStatus;
  year: Provided<string>;
  shortDescription: Provided<string>;
  role: Provided<string>;
  timeline: Provided<string>;
  team: Provided<string>;
  platform: Provided<string>;
  company: Provided<string>;
  industry: Provided<string>;
  tools: Provided<readonly string[]>;
  tags: Provided<readonly string[]>;
  cover: Provided<ImageRef>;
  caseStudy: CaseStudy;
  /** Public URL for the shipped product or company site. */
  liveUrl: string;
}

/** Hostname label for live project links, e.g. runsurf.co */
export function formatProjectLiveLabel(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  }
}

export const projects: readonly Project[] = [
  {
    slug: "mobius",
    index: "01",
    title: "Unified Canvas",
    category: "AI / ETL",
    featured: true,
    status: "draft",
    year: TODO("Year"),
    shortDescription:
      "ETL module for an enterprise platform — create, monitor, and debug data pipelines in one canvas.",
    role: "Lead Product Designer",
    timeline: "9 months",
    team: "Sole designer on ETL; shared design system across ETL, ML, LLM, and BPMN modules",
    platform: "Enterprise web",
    company: "Mobius",
    industry: "Data infrastructure / ETL",
    tools: TODO("Tools"),
    tags: ["ETL", "AI Copilot", "Enterprise", "Monitoring", "Design systems"],
    cover: TODO("Cover — Unified Canvas ETL overview"),
    caseStudy: mobiusCaseStudy,
    liveUrl: "https://www.stage.mobiusdtaas.ai/",
  },
  {
    slug: "prompt-as-a-service",
    index: "02",
    title: "PromptFlow AI",
    category: "AI / Enterprise",
    featured: false,
    status: "draft",
    year: TODO("Year"),
    shortDescription:
      "Enterprise prompt management — like GitHub for AI prompts. 0→1 product design, owned end-to-end from research to launch.",
    role: "Product Designer (0→1, end-to-end)",
    timeline: "0→1 · 90-day internal pilot",
    team: "Cross-functional with PM, engineering, and compliance",
    platform: "Enterprise web",
    company: TODO("Company"),
    industry: "AI / Enterprise SaaS",
    tools: TODO("Tools"),
    tags: [
      "Prompt engineering",
      "0→1",
      "Enterprise",
      "Version control",
      "Governance",
      "Design systems",
    ],
    cover: TODO("Cover — PromptFlow AI overview"),
    caseStudy: promptAsAServiceCaseStudy,
    liveUrl: "https://www.stage.mobiusdtaas.ai/",
  },
  {
    slug: "surf-payroll",
    index: "03",
    title: "Surf Payroll",
    category: "Fintech / SaaS",
    featured: false,
    status: "draft",
    year: "2024",
    shortDescription:
      "AI-powered payroll and compliance for small US startups — six modules designed so founders never have to think about payroll.",
    role: "Product Designer",
    timeline: "Aug 2024 launch",
    team: "Owned onboarding, RBAC, benefits, org settings; contributed to payroll execution and mobile",
    platform: "Web + mobile",
    company: "Surf",
    industry: "Fintech / Payroll",
    tools: TODO("Tools"),
    tags: ["Payroll", "Compliance", "Onboarding", "AI", "Fintech", "Accessibility"],
    cover: TODO("Cover — Surf Payroll overview"),
    caseStudy: surfPayrollCaseStudy,
    liveUrl: "https://runsurf.co",
  },
  {
    slug: "ruto",
    index: "04",
    title: "Ruto",
    category: "B2B / SaaS",
    featured: false,
    status: "draft",
    year: TODO("Year"),
    shortDescription:
      "B2B cold email platform for sales teams and founders — prospects, campaigns, and deliverability in one workspace. 0→1, sole designer across 23 weeks.",
    role: "Sole designer (0→1, end-to-end)",
    timeline: "23 weeks · 0→1 launch",
    team: "Sole designer with PM and engineering",
    platform: "Web",
    company: TODO("Company"),
    industry: "B2B / Sales outreach",
    tools: TODO("Tools"),
    tags: [
      "Cold email",
      "0→1",
      "B2B",
      "AI",
      "Deliverability",
      "Design systems",
    ],
    cover: TODO("Cover — Ruto overview"),
    caseStudy: rutoCaseStudy,
    liveUrl: "https://www.linkedin.com/company/ruto-ai/home/",
  },
  {
    slug: "suraksha-qr",
    index: "05",
    title: "Suraksha QR",
    category: "Healthcare / Insurance",
    featured: false,
    status: "draft",
    year: "2024",
    shortDescription:
      "Mobile app for emergency medical services, health insurance, and telemedicine — designed for users who aren't comfortable with technology, including elderly users.",
    role: "UI/UX Designer",
    timeline: "1 month",
    team: "UI/UX design with client and development team",
    platform: "Mobile (Android)",
    company: TODO("Company"),
    industry: "Healthcare / Insurance",
    tools: TODO("Tools"),
    tags: [
      "Healthcare",
      "Mobile",
      "Accessibility",
      "Telemedicine",
      "Insurance",
      "Usability testing",
    ],
    cover: TODO("Cover — Suraksha QR overview"),
    caseStudy: surakshaQrCaseStudy,
    liveUrl: "https://surakshacode.com/",
  },
];

/**
 * Every domain the archive actually covers, derived from the categories rather
 * than listed by hand — a written list would drift the moment a project moves.
 * "AI / ETL" contributes both "AI" and "ETL".
 */
export const projectDomains: readonly string[] = Array.from(
  new Set(
    projects.flatMap((project) =>
      project.category.split("/").map((part) => part.trim())
    )
  )
);

export const featuredProject = projects.find((project) => project.featured);

export const supportingProjects = projects.filter(
  (project) => !project.featured
);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Resolves a `/work/<slug>` pathname to its project, for the ReadingBar. */
export function getProjectFromPathname(pathname: string): Project | undefined {
  const slug = pathname.split("/").filter(Boolean).at(1);
  return slug ? getProject(slug) : undefined;
}

/** Circular next-project pointer derived from archive order. */
export function getNextProject(slug: string): Project | undefined {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1) return undefined;
  return projects[(index + 1) % projects.length];
}
