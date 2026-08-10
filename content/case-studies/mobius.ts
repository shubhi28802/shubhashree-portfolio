import { TODO } from "@/lib/todo";
import type { CaseStudy } from "@/types/content";

/**
 * Unified Canvas — ETL Module.
 * Copy matches the supplied case study document verbatim (minus markdown emphasis).
 */
export const mobiusCaseStudy: CaseStudy = {
  summary:
    "Data engineers were losing hours every day just trying to figure out why a data pipeline broke — not fixing it, just finding it. I led the design of the ETL module inside Unified Canvas so engineers could go from \"something broke\" to \"found it\" in seconds instead of minutes.",
  movements: [
    {
      id: "context",
      index: "01",
      label: "Context",
      title: "The short version",
      blocks: [
        {
          type: "paragraph",
          text: "Data engineers were losing hours every day just trying to figure out why a data pipeline broke — not fixing it, just finding it. They had to jump between four or five different tools to piece together the story.",
        },
        {
          type: "paragraph",
          text: "I led the design of the ETL module inside Unified Canvas, an enterprise platform where teams build and monitor data pipelines. My job was to bring all of that scattered information into one place, so engineers could go from \"something broke\" to \"found it\" in seconds instead of minutes.",
        },
        {
          type: "callout",
          title: "The result",
          body: "Debugging time dropped by 62%, shared component reuse jumped from 12% to 93%, and engineer satisfaction went from 3.1 to 4.6 out of 5.",
        },
        {
          type: "image",
          image: TODO("Cover / hero — Unified Canvas ETL overview"),
          caption:
            "Product overview — replace with the primary canvas or monitoring shot.",
          width: "wide",
        },
        {
          type: "heading",
          text: "My role",
          level: 3,
        },
        {
          type: "paragraph",
          text: "I was the lead — and in practice, the only — designer on the ETL module for 9 months. Unified Canvas has four modules (ETL, ML, LLM, and BPMN) living in one app, each with its own designer. We shared a design system, but I owned everything about the ETL experience: research, design decisions, and the final shipped product.",
        },
        {
          type: "heading",
          text: "Who I designed for",
          level: 3,
        },
        {
          type: "list",
          items: [
            "Data Engineer (main user) — find the problem fast and fix it",
            "Analytics Lead — trust that the data is fresh and healthy, without needing the technical details",
            "Platform Admin — control who can access and change what",
            "Operations Manager — keep an eye on performance and SLAs",
          ],
        },
        {
          type: "callout",
          title: "The tension",
          body: "Engineers wanted deep technical detail, while analytics leads just wanted a simple \"is everything okay?\" view. I designed the product to show a simple status on the surface, with full detail available underneath for anyone who needed it.",
        },
      ],
    },
    {
      id: "problem",
      index: "02",
      label: "Problem",
      title: "Four tools, one broken pipeline",
      blocks: [
        {
          type: "paragraph",
          text: "Data teams were stitching together a workflow out of separate tools:",
        },
        {
          type: "list",
          items: [
            "Airflow — schedule pipelines",
            "dbt — transform data",
            "Grafana — monitor what's happening",
            "PagerDuty — alert when something breaks",
          ],
        },
        {
          type: "paragraph",
          text: "None of these tools talked to each other. So when a pipeline failed, an engineer had to hop between all four just to understand what went wrong. It was slow, frustrating, and easy to make mistakes under pressure.",
        },
        {
          type: "image",
          image: TODO("Problem — tool-hopping / before state diagram"),
          caption:
            "Before: the multi-tool hunting path an engineer took on every failure.",
          width: "wide",
        },
        {
          type: "callout",
          title: "The opportunity",
          body: "Build one platform where people could create, monitor, and manage pipelines without ever leaving the screen.",
        },
      ],
    },
    {
      id: "process",
      index: "03",
      label: "Research",
      title: "Research that named the real bottleneck",
      blocks: [
        {
          type: "paragraph",
          text: "Most of my research came from working directly with SnapLogic, an enterprise ETL platform — their team gave us access to real users, product demos, and documentation. I ran interviews, watched people use the product, and walked through their daily work with them.",
        },
        {
          type: "paragraph",
          text: "To make sure I wasn't just hearing one team's opinion, I also went through hundreds of reviews on G2, Capterra, Gartner Peer Insights, and AWS Marketplace to check if the same problems showed up more broadly. They did.",
        },
        {
          type: "image",
          image: TODO("Research — failure journey map (7 steps)"),
          caption:
            "The seven-step failure journey — only the last step was about fixing anything.",
          width: "wide",
        },
        {
          type: "callout",
          title: "The biggest discovery",
          body: "I mapped out the entire process an engineer goes through when a pipeline fails. It had seven steps — and only the last step was actually about fixing anything. The other six were just spent hunting for where the problem even was. That became the core problem I designed around.",
        },
        {
          type: "heading",
          text: "What I learned",
          level: 3,
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Switching tools makes people lose their train of thought. Every time an engineer left the canvas to check logs elsewhere, they had to mentally rebuild their understanding of the pipeline from scratch.",
            "People weren't avoiding shared components because they were hard to find — they didn't trust them. Who owns this? Is it reliable? What happens if it changes? Nobody knew.",
            "People behave differently in a crisis. During an active failure, engineers don't explore calmly — they open a dozen tabs and scan fast under pressure. The design had to work for that panicked moment, not just for a relaxed Tuesday afternoon.",
          ],
        },
      ],
    },
    {
      id: "system",
      index: "04",
      label: "System",
      title: "What I designed",
      blocks: [
        {
          type: "heading",
          text: "Monitoring, built into the canvas",
          level: 3,
        },
        {
          type: "paragraph",
          text: "No more switching screens — engineers could see a pipeline's status, progress, and failures right on the nodes they were already looking at.",
        },
        {
          type: "image",
          image: TODO("UI — canvas with inline node status / failures"),
          caption: "Inline monitoring on canvas nodes.",
          width: "wide",
        },
        {
          type: "heading",
          text: "Layered failure details",
          level: 3,
        },
        {
          type: "paragraph",
          text: "Early versions dumped every log and alert on screen at once — it was overwhelming. I redesigned it so people see a simple \"this failed\" signal first, and can dig into full details only if they choose to.",
        },
        {
          type: "image",
          image: TODO("UI — layered failure detail / progressive disclosure"),
          caption: "Simple failure signal first; full detail on demand.",
          width: "wide",
        },
        {
          type: "heading",
          text: "Trust for shared components",
          level: 3,
        },
        {
          type: "paragraph",
          text: "I added visible ownership, version numbers, and dependencies to every reusable piece, plus a draft-and-review step before anything got published — so people felt safe sharing their work.",
        },
        {
          type: "image",
          image: TODO("UI — shared component ownership / version / draft review"),
          caption: "Ownership, versions, and draft-and-review for shared components.",
          width: "wide",
        },
        {
          type: "heading",
          text: "Validation moved earlier",
          level: 3,
        },
        {
          type: "paragraph",
          text: "Instead of discovering a data mismatch only after running the pipeline, I moved schema checks into the building stage, so problems could be caught before they became real failures.",
        },
        {
          type: "heading",
          text: "An AI Copilot",
          level: 3,
        },
        {
          type: "paragraph",
          text: "Engineers could type what they wanted in plain language — like \"filter active employees from DynamoDB and load into ClickHouse\" — and the system would build the workflow on the canvas automatically: placing nodes, connecting them, and even suggesting field mappings. Every AI action was visible in real time and logged, and engineers could edit or override anything it built.",
        },
        {
          type: "image",
          image: TODO("UI — AI Copilot generating a pipeline on the canvas"),
          caption:
            "Copilot builds the workflow in view — editable before anything runs.",
          width: "wide",
        },
        {
          type: "heading",
          text: "Trade-offs I had to make",
          level: 3,
        },
        {
          type: "callout",
          title: "How much information to show",
          body: "Early designs crammed every metric onto every node — throughput, latency, errors, row counts. It looked thorough but was actually just noisy; people couldn't tell what needed their attention. I pulled it back to show only what mattered by default, with more available on hover, plus an optional heatmap view for power users who wanted it.",
        },
        {
          type: "callout",
          title: "How much control to give the AI",
          body: "I explored a fully autonomous mode where the AI would build and deploy pipelines on its own. Engineers hated the idea — they didn't trust anything running in production that they hadn't seen first. So I landed on a co-pilot model: the AI builds it, but every step is visible and editable before anything actually runs.",
        },
        {
          type: "callout",
          title: "When to validate data",
          body: "Checking only at deployment would have been simpler to build. But research showed that catching an error during a stressful deployment moment led to rushed, sloppy fixes. So I moved validation earlier, into the building stage — a bit more visual complexity, but testing proved people strongly preferred it.",
        },
        {
          type: "heading",
          text: "How the design evolved",
          level: 3,
        },
        {
          type: "processSteps",
          steps: [
            {
              title: "Sidebar tree → visual canvas",
              body: "My first version organized workflows in a hierarchical sidebar list. Testing showed engineers think about data flows visually, not as a list — so I rebuilt it as a canvas.",
            },
            {
              title: "Full telemetry on nodes → simplified view",
              body: "Showing everything on every node felt \"thorough\" but tested badly. I stripped it down to essentials.",
            },
            {
              title: "Modal → side panel → collapsible tray",
              body: "The component library went through three shapes before landing on a collapsible tray, which gave engineers room to work with large workflows without the panel getting in the way.",
            },
            {
              title: "Auto-arranging layout → fixed layout",
              body: "A \"smart\" layout that moved nodes automatically looked impressive but confused people because things kept shifting. A stable, predictable layout won out.",
            },
          ],
        },
        {
          type: "image",
          image: TODO("Evolution — canvas / library / layout iterations"),
          caption: "Key iteration artifacts — sidebar vs canvas, library shapes, layout.",
          width: "wide",
        },
      ],
    },
    {
      id: "outcome",
      index: "05",
      label: "Outcome",
      title: "Validated with engineers, measured after launch",
      blocks: [
        {
          type: "heading",
          text: "Validation",
          level: 3,
        },
        {
          type: "paragraph",
          text: "I ran usability tests with real engineers on realistic scenarios before calling anything done:",
        },
        {
          type: "list",
          items: [
            "AI Copilot accuracy: In early tests, engineers had to make an average of 6.3 corrections to fix what the AI generated. After refining how it interpreted vague requests, that dropped to 1.4 corrections. Even when fixes were still needed, engineers said having a strong starting point saved real time.",
            "Debugging speed: Before the redesign, it took engineers 4.2 minutes on average to find where a pipeline failed. After adding inline failure indicators and a \"jump straight to the broken node\" shortcut, that dropped to 38 seconds.",
            "Sharing confidence: Engineers weren't avoiding sharing components because it was hard — they were afraid of breaking something. After adding draft mode and a way to preview the impact of changes, that fear dropped significantly.",
          ],
        },
        {
          type: "image",
          image: TODO("Validation — usability findings / before-after timing"),
          caption: "Validation snapshot — debugging speed and copilot accuracy.",
          width: "wide",
        },
        {
          type: "heading",
          text: "Impact — 3 months after launch, 40 engineers",
          level: 3,
        },
        {
          type: "list",
          items: [
            "62% reduction in average debugging time",
            "Component reuse went from 12% to 93%",
            "47% less duplicate pipeline work",
            "58% fewer schema-related failures in production",
            "Satisfaction with debugging went from 3.1 → 4.6 / 5",
          ],
        },
        {
          type: "heading",
          text: "What I'd do next",
          level: 3,
        },
        {
          type: "list",
          items: [
            "Predictive alerts — flag likely failures before they happen, based on past pipeline behavior, instead of only reacting after something breaks.",
            "Connect ETL to ML workflows — let data flow straight from a pipeline into a model without engineers manually moving it between tools.",
            "Push the AI Copilot further — expand it beyond ETL so people can describe an entire business process — \"onboard an employee,\" \"process a refund\" — and have the system generate the right workflow, in the right module, automatically.",
          ],
        },
        {
          type: "paragraph",
          text: "Prepared as a portfolio case study — happy to walk through specific screens, research artifacts, or decisions in more depth during an interview.",
        },
        {
          type: "image",
          image: TODO("Optional — roadmap / next concepts"),
          caption: "Optional next-concept visuals.",
          width: "wide",
        },
      ],
    },
  ],
};
