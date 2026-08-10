import { TODO } from "@/lib/todo";
import type { CaseStudy } from "@/types/content";

/**
 * PromptFlow AI — product design case study.
 * Copy matches the supplied document verbatim (minus markdown emphasis).
 */
export const promptAsAServiceCaseStudy: CaseStudy = {
  summary:
    "An enterprise platform that helps AI teams manage prompts — like GitHub, but for AI prompts instead of code. 0→1 product design, owned end-to-end.",
  movements: [
    {
      id: "context",
      index: "01",
      label: "Context",
      title: "The short version",
      blocks: [
        {
          type: "paragraph",
          text: "PromptFlow AI is an enterprise platform that helps AI teams manage their prompts — think of it like GitHub, but for AI prompts instead of code. It was a 0→1 product, meaning it didn't exist before we built it. I owned the design end-to-end, from the first research call to launch.",
        },
        {
          type: "callout",
          title: "The result",
          body: "Prompt deployment time dropped from 5 days to 1.6 days, cross-team reuse went from 12% to 54%, and the platform is projected to save clients about $2.1M a year in token costs.",
        },
        {
          type: "image",
          image: TODO("Cover / hero — PromptFlow AI overview"),
          caption: "Product overview — replace with library or builder screen.",
          width: "wide",
        },
      ],
    },
    {
      id: "problem",
      index: "02",
      label: "Problem",
      title: "The problem",
      blocks: [
        {
          type: "paragraph",
          text: "As companies scaled up how much they used AI, managing prompts turned into chaos. Teams were storing them wherever — Notion, Slack, Google Docs, someone's laptop. There was no single source of truth.",
        },
        {
          type: "heading",
          text: "That created real problems",
          level: 3,
        },
        {
          type: "list",
          items: [
            "When something broke in production, nobody could tell who changed what, or when",
            "Compliance teams had no way to track or approve changes",
            "Costs were climbing with no visibility into why",
            "Engineers kept quietly rebuilding prompts that already existed somewhere else in the company",
          ],
        },
        {
          type: "image",
          image: TODO("Problem — fragmented prompt storage across tools"),
          caption: "Before: no single source of truth for prompts across the org.",
          width: "wide",
        },
      ],
    },
    {
      id: "process",
      index: "03",
      label: "Research",
      title: "Research before designing",
      blocks: [
        {
          type: "paragraph",
          text: "We went deep before designing anything: 34 interviews across 11 companies (finance, healthcare, tech), a 6-week diary study, and a survey of over 300 people.",
        },
        {
          type: "heading",
          text: "Two numbers told the whole story",
          level: 3,
        },
        {
          type: "metrics",
          items: [
            {
              label: "Time on version management",
              value: "78%",
              note: "of prompt engineers spent nearly a third of their time managing versions — not doing actual work",
            },
            {
              label: "Find a shared prompt in under 5 min",
              value: "11%",
              note: "94% said a shared library would be useful, but only 11% could actually find a prompt that fast",
            },
          ],
        },
        {
          type: "paragraph",
          text: "That gap — everyone wants sharing, almost nobody can do it — became the problem we designed around.",
        },
        {
          type: "heading",
          text: "Who I designed for",
          level: 3,
        },
        {
          type: "list",
          items: [
            "Riya, the senior prompt engineer — wants deep control, API access, no hand-holding",
            "Marcus, the AI product manager — needs to understand what's live in production without reading code",
            "Sofia, the operations analyst — non-technical, but owns AI workflows day-to-day",
          ],
        },
        {
          type: "callout",
          title: "The surprise",
          body: "After launch, Sofia's group became our most engaged users — not the engineers. People who'd never had any real control over AI workflows before became the loudest advocates for the product.",
        },
        {
          type: "image",
          image: TODO("Research — persona / interview synthesis"),
          caption: "Three doors into the same product — engineer, PM, and operator.",
          width: "wide",
        },
      ],
    },
    {
      id: "system",
      index: "04",
      label: "System",
      title: "How the platform is organized",
      blocks: [
        {
          type: "paragraph",
          text: "The biggest structural decision was organizing the entire platform around the prompt lifecycle: create → test → deploy → monitor → deprecate. Every feature maps to one of those stages, so nothing feels bolted on.",
        },
        {
          type: "heading",
          text: "Two major reframes came out of testing",
          level: 3,
        },
        {
          type: "list",
          ordered: true,
          items: [
            "We originally hid model parameters in a sidebar to keep things clean. Users hated it — they wanted everything visible inline while writing, not hidden away.",
            "We first designed version history like Git commits. But users didn't think in \"versions\" — they thought in experiments. That single reframe changed how we labeled, structured, and displayed the entire history feature.",
          ],
        },
        {
          type: "paragraph",
          text: "We also built role-adaptive interfaces: the same underlying system, but engineers get the full technical view, while non-technical operators get a simplified, no-code editor.",
        },
        {
          type: "heading",
          text: "The 10 modules",
          level: 3,
        },
        {
          type: "list",
          items: [
            "Prompt Library — Search, discover, and fork prompts across the org — filtered by team, tag, model, usage",
            "Prompt Builder — Split-panel editor — write on the left, see live output on the right, simple or advanced mode",
            "Version Control & Audit Trail — Every change auto-saves a snapshot with a diff and a rationale note — who changed what, and why",
            "Prompt Chaining — A visual builder connecting multiple prompts so one feeds into the next — built for non-technical users",
            "Testing Lab — Batch-test prompts against datasets and get a Quality Score for accuracy, hallucination rate, consistency",
            "API Integration — Every deployed prompt becomes a REST endpoint with auto-generated SDKs (Python, Node.js, cURL)",
            "Team Collaboration — Comments, @mentions, review requests, and role-based ownership (Owner, Editor, Reviewer, Viewer)",
            "Usage Monitoring & Analytics — Real-time dashboards for tokens, latency, errors, and cost — tailored to each role",
            "Billing & Cost Tracking — Budgets by org, team, or prompt, with per-run cost attribution and exportable reports",
            "Governance & Permissions — Six pre-built RBAC roles, configurable approvals, and an immutable audit log for compliance",
          ],
        },
        {
          type: "heading",
          text: "The four screens worth walking someone through in an interview",
          level: 3,
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Library — sets the scene for the scale and discovery problem",
            "Builder — shows the core thinking behind role-adaptive design",
            "Chaining — shows systems thinking and empathy for non-technical users",
            "Audit & Governance — shows enterprise maturity and compliance thinking",
          ],
        },
        {
          type: "image",
          image: TODO("System — prompt lifecycle / builder split panel"),
          caption: "Lifecycle IA and role-adaptive builder — replace with primary UI.",
          width: "wide",
        },
      ],
    },
    {
      id: "outcome",
      index: "05",
      label: "Outcome",
      title: "Impact",
      blocks: [
        {
          type: "paragraph",
          text: "Internal results — this project hasn't launched publicly or gone to external clients yet.",
        },
        {
          type: "paragraph",
          text: "After a 90-day internal pilot:",
        },
        {
          type: "heading",
          text: "Impact",
          level: 3,
        },
        {
          type: "list",
          items: [
            "Prompt deployment time: 5 days → 1.6 days",
            "Cross-team prompt reuse: 12% → 54%",
            "Token costs: down 31%, projecting to roughly $2.1M in annual savings",
            "Non-technical users doing things themselves (self-service): 8% → 71%",
            "Task completion in usability testing: 54% (v0) → 89% (beta)",
          ],
        },
        {
          type: "heading",
          text: "What I'd do differently",
          level: 3,
        },
        {
          type: "paragraph",
          text: "Looking back, there's more room to explore around making the prompt-to-experiment mental model even more central earlier in the design process — instead of discovering it through testing after building the Git-style version first. It's the kind of insight that, if surfaced sooner, could have saved a full design cycle.",
        },
        {
          type: "paragraph",
          text: "Prepared as a portfolio case study based on internal, not-yet-public results — happy to walk through specific screens, research data, or the version-control reframe in more depth during an interview.",
        },
      ],
    },
  ],
};
