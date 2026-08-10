import { TODO } from "@/lib/todo";
import type { CaseStudy } from "@/types/content";

/**
 * Surf Payroll — product design case study.
 * Copy matches the supplied document verbatim (minus markdown emphasis).
 */
export const surfPayrollCaseStudy: CaseStudy = {
  summary:
    "Surf is an AI-powered payroll and compliance platform for small US startups. I designed six core modules so founders never have to think about payroll.",
  movements: [
    {
      id: "context",
      index: "01",
      label: "Context",
      title: "The short version",
      blocks: [
        {
          type: "paragraph",
          text: "Surf is an AI-powered payroll and compliance platform built for small US startups — companies with 2 to 30 employees who are growing fast and hiring across different states. Payroll tools like Gusto and ADP were built for HR departments that already understand payroll. Founders don't, and they don't want to.",
        },
        {
          type: "paragraph",
          text: "I designed six core modules of Surf — onboarding, RBAC, benefits, org settings, payroll execution, and mobile — to make payroll something founders never have to think about.",
        },
        {
          type: "callout",
          title: "The result",
          body: "Onboarding time dropped from 17 minutes to 3, payroll support tickets fell 47%, and Surf now processes $3M+ in monthly payroll across 80+ startups in 15+ states.",
        },
        {
          type: "image",
          image: TODO("Cover / hero — Surf Payroll overview"),
          caption: "Product overview — replace with primary dashboard or payroll run screen.",
          width: "wide",
        },
        {
          type: "heading",
          text: "My role",
          level: 3,
        },
        {
          type: "paragraph",
          text: "I was a Product Designer on a 12-person design team. I owned four modules from scratch — onboarding, RBAC, benefits, and org settings — and contributed heavily to payroll execution and mobile. This wasn't a typical \"make it look nice\" design problem. It was a trust problem: every screen involved real money and real legal risk.",
        },
      ],
    },
    {
      id: "problem",
      index: "02",
      label: "Problem",
      title: "The business problem",
      blocks: [
        {
          type: "paragraph",
          text: "Payroll sounds simple — pay people, right? But in the US, it means dealing with over 10,000 different tax jurisdictions, rules that change every quarter, and zero grace period if you get something wrong. Hire someone in California who later moves to Texas, and now you owe obligations in both states.",
        },
        {
          type: "heading",
          text: "The cost of getting this wrong",
          level: 3,
        },
        {
          type: "list",
          items: [
            "Small businesses lose $1,200+ a year on average just to payroll penalties",
            "63% of founders said they'd delayed hiring because payroll setup felt overwhelming",
          ],
        },
        {
          type: "paragraph",
          text: "Existing tools didn't fit. Legacy players like ADP and Gusto assume you already know what a FEIN is. Modern tools like Rippling are powerful but complex and expensive as you grow. Nobody was building for a founder who just wants payroll to work quietly in the background. That was Surf's whole idea.",
        },
        {
          type: "image",
          image: TODO("Problem — fragmented payroll / compliance landscape"),
          caption: "Before: payroll complexity vs. what founders actually want.",
          width: "wide",
        },
      ],
    },
    {
      id: "process",
      index: "03",
      label: "Research",
      title: "Research before a single wireframe",
      blocks: [
        {
          type: "paragraph",
          text: "We spent six weeks researching before drawing a single wireframe — 47 interviews with founders across bootstrapped and VC-backed startups, including some who'd already been hit with payroll penalties.",
        },
        {
          type: "heading",
          text: "Three findings that shaped everything",
          level: 3,
        },
        {
          type: "list",
          ordered: true,
          items: [
            "Founders don't want to learn payroll. 87% of the people we talked to couldn't accurately define basic payroll terms. One founder put it best: \"I have companies to build, revenue to chase. I don't want to understand payroll. I just need it to work correctly and stay out of my way.\" That meant: plain language everywhere, and smart defaults instead of endless settings.",
            "Anxiety spikes at three exact moments — first setup, payroll day, and expanding into a new state. It's not fear of something going wrong eventually — it's fear that something is wrong right now and they don't know it. That pushed the design toward showing status proactively, not just reacting when asked.",
            "92% of founders had a compliance gap they didn't know about. They assumed the system was quietly handling everything. It's a silent-risk problem — so the design needed to surface compliance status before it became a real issue, not hide it behind a \"everything's fine\" screen.",
          ],
        },
        {
          type: "paragraph",
          text: "Every one of these findings pointed the same direction: away from manual control, toward automation and clarity.",
        },
        {
          type: "image",
          image: TODO("Research — founder interview insights / anxiety moments"),
          caption: "Research synthesis — setup, payroll day, and new-state expansion as anxiety peaks.",
          width: "wide",
        },
      ],
    },
    {
      id: "system",
      index: "04",
      label: "System",
      title: "Six modules, one trust model",
      blocks: [
        {
          type: "heading",
          text: "Onboarding — rethinking what onboarding even means",
          level: 3,
        },
        {
          type: "paragraph",
          text: "This was the most interesting problem I solved on Surf, because the fix wasn't a better form — it was realizing we were solving the wrong problem entirely.",
        },
        {
          type: "paragraph",
          text: "Version 1 was a linear, 15-minute, 12-step flow. Company legal info, FEIN, bank details, state registrations, pay schedule — all collected up front, before the user saw the actual product. Standard industry approach.",
        },
        {
          type: "callout",
          title: "Version 1 results",
          body: "68% of people dropped off before finishing. Satisfaction was 3.2 out of 5.",
        },
        {
          type: "paragraph",
          text: "Watching users go through it, the pattern was clear. Around step four or five, people would say \"I don't know why I need this right now — can I just look around first?\" They weren't refusing to give us information. They just didn't want to commit 15 minutes to a product they hadn't even seen yet.",
        },
        {
          type: "callout",
          title: "The reframe",
          body: "We'd been treating two completely separate things — getting access to explore the product and actually being ready to run payroll — as one single step. They didn't need to be glued together.",
        },
        {
          type: "comparison",
          before: {
            label: "Version 1 — linear gate",
            body: "15-minute, 12-step flow. All compliance data collected before the user sees the product. 68% drop-off.",
          },
          after: {
            label: "Version 2 — explore first",
            body: "Phase one (3 minutes): company name, legal structure, FEIN, primary contact — you're in. Phase two: gradual checklist inside the product. Run Payroll stays locked until setup is complete.",
          },
        },
        {
          type: "list",
          title: "Version 2 results",
          items: [
            "Time to activation: 17 minutes → 3 minutes",
            "Drop-off: 68% → 37%",
            "Full setup completion: 32% → 87%",
          ],
        },
        {
          type: "callout",
          title: "The trade-off",
          body: "Some compliance-minded colleagues worried that partial setups created legal risk. My argument won out: a user who abandons the product at step five is a bigger compliance risk than one who gets in, understands what they're using, and finishes setup in context.",
        },
        {
          type: "image",
          image: TODO("UI — onboarding v2 explore-first flow / setup checklist"),
          caption: "Onboarding v2 — explore first, complete setup in context.",
          width: "wide",
        },
        {
          type: "heading",
          text: "Payroll execution — the highest-stakes screen",
          level: 3,
        },
        {
          type: "paragraph",
          text: "This is the moment a founder clicks \"Run Payroll\" — real money moves, tax obligations trigger, and trust is either earned or broken.",
        },
        {
          type: "comparison",
          before: {
            label: "Version 1 — locked amounts",
            body: "All dollar amounts locked — review only, no edits. Industry standard for compliance. Within three weeks: 63% of payroll tickets were edit requests; 47% of users worked around it via employee profiles before running payroll.",
          },
          after: {
            label: "Controlled flexibility",
            body: "Editable: bonuses, commissions, reimbursements, hours worked. Calculated, locked: base salary, tax withholdings, employer contributions, net pay. Users weren't overriding compliance — they were entering data that was rightfully theirs.",
          },
        },
        {
          type: "list",
          title: "Results",
          items: [
            "Support tickets: 47 → 25 per month",
            "Time to run payroll: 6.2 → 4.1 minutes",
            "76% of users actively used the new edit capability",
            "\"Feels flexible\" satisfaction: 58% → 94%",
          ],
        },
        {
          type: "paragraph",
          text: "No competitor — not Gusto, not ADP, not Rippling — offers this level of controlled editing. It became a real market differentiator.",
        },
        {
          type: "image",
          image: TODO("UI — payroll run review with editable vs locked fields"),
          caption: "Payroll review — controlled flexibility with locked calculated fields.",
          width: "wide",
        },
        {
          type: "heading",
          text: "Benefits — bureaucracy as a retention tool",
          level: 3,
        },
        {
          type: "paragraph",
          text: "The challenge here was psychological as much as it was visual: benefits felt like paperwork, but they're actually one of the best tools a startup has to keep employees. The design needed to reflect that, not bury it under a long form.",
        },
        {
          type: "paragraph",
          text: "87% of our users saw benefits as important for retention — but 63% delayed offering them anyway because setup felt like too much. I tested three approaches: a single long form (overwhelming, rejected), a multi-step wizard (too many clicks, tedious), and a card-based progressive layout (clean, scannable, tested well).",
        },
        {
          type: "paragraph",
          text: "The design I shipped let people add benefit types one at a time (no pressure to finish everything at once), showed employer and employee costs clearly before anyone committed, synced deductions automatically with payroll, and let employees enroll themselves.",
        },
        {
          type: "list",
          title: "Results",
          items: [
            "67% of Surf customers now offer benefits, vs. 42% industry average",
            "88% enrollment rate",
            "Average setup time: 8 minutes",
            "Setup satisfaction: 4.5 / 5",
          ],
        },
        {
          type: "image",
          image: TODO("UI — benefits card-based progressive setup"),
          caption: "Benefits setup — progressive cards with cost clarity before commit.",
          width: "wide",
        },
        {
          type: "heading",
          text: "RBAC — invisible until it fails",
          level: 3,
        },
        {
          type: "paragraph",
          text: "Role-based access control is a classic thankless design problem: nobody praises good RBAC, but bad RBAC creates either a security incident or a bottleneck where nothing gets done.",
        },
        {
          type: "paragraph",
          text: "Founders needed to delegate payroll tasks without losing visibility, keep clear approval chains for compliance, and have an audit trail they could show investors or auditors.",
        },
        {
          type: "paragraph",
          text: "Instead of the typical enterprise approach — permission-by-permission checkboxes — I designed around role templates: pre-set roles like Owner, Payroll Admin, Accountant, and Employee. Pick a role, see a clear preview of exactly what that person can and can't do, then send the invite. For power users who wanted more granularity, I added a visual permission matrix showing who-can-do-what at a glance, plus full audit logging on every action.",
        },
        {
          type: "list",
          title: "Results",
          items: [
            "Average invite time: 2.1 minutes",
            "91% of users felt their access control was appropriately secure",
          ],
        },
        {
          type: "heading",
          text: "AI strategy — making an invisible system feel trustworthy",
          level: 3,
        },
        {
          type: "paragraph",
          text: "Surf's AI works as a natural language layer — a founder can type or say something like \"run payroll for this cycle\" or \"add Sarah as a full-time employee in Colorado starting Monday,\" and the system just does it.",
        },
        {
          type: "paragraph",
          text: "The real design question wasn't \"how do we get the AI to do more.\" It was: how do you make AI execution feel trustworthy to someone who's moving real money and can't see what's happening underneath?",
        },
        {
          type: "list",
          ordered: true,
          title: "Three principles",
          items: [
            "Set expectations up front. The copilot is upfront about what it can execute versus what needs a human decision. If a request is unclear, it asks one clarifying question — not five.",
            "Make every action visible. Every AI action shows a confirmation card explaining exactly what changed and what happens next — e.g., \"Added Sarah in Colorado — state registration initiated, first payroll eligible March 1.\" The user doesn't have to know to ask about the registration; the system tells them anyway.",
            "Fail gracefully. If the copilot hits a wall — wrong permissions, missing data, an unclear instruction — it says exactly where it stopped and what it needs, and hands control back cleanly. That handoff is where trust is actually won or lost.",
          ],
        },
        {
          type: "callout",
          title: "Honest reflection",
          body: "We didn't ship a fully autonomous, run-in-the-background payroll system. What we shipped was a natural language layer that makes a genuinely complex system feel conversational and clear. Making it feel trustworthy — not flashy — was the actual design work, and I'd argue it's the harder problem to solve.",
        },
        {
          type: "list",
          title: "In practice",
          items: [
            "Cross-references IRS records from a company name and EIN to pre-fill legal business type and address",
            "Automatically kicks off state tax registrations when it detects employees in a new state, without being asked",
            "Watches filing deadlines and prepares filings in advance, showing a one-screen summary before submitting",
            "Answers employee pay questions directly (\"why is my paycheck lower this month?\") before they ever email HR",
          ],
        },
        {
          type: "image",
          image: TODO("UI — AI copilot confirmation card / natural language payroll"),
          caption: "AI copilot — visible confirmation before every action.",
          width: "wide",
        },
        {
          type: "heading",
          text: "Accessibility",
          level: 3,
        },
        {
          type: "paragraph",
          text: "WCAG 2.2 AA wasn't a retrofit — it was a constraint from day one. The payroll table in particular is dense, interactive data, so I worked closely with engineering on keyboard navigability, proper ARIA labeling to distinguish locked vs. editable fields, and clear focus management through the entire review flow.",
        },
      ],
    },
    {
      id: "outcome",
      index: "05",
      label: "Outcome",
      title: "Impact after launch",
      blocks: [
        {
          type: "heading",
          text: "Impact",
          level: 3,
        },
        {
          type: "list",
          items: [
            "Onboarding activation time: 17 minutes → 3 minutes",
            "Drop-off rate: 68% → 37%",
            "Setup completion: 32% → 87%",
            "Payroll support tickets: down 47%",
            "Time to run payroll: down 34%",
            "80+ startups on the platform, $3M+ in monthly payroll processed, across 15+ states, live since August 2024",
          ],
        },
        {
          type: "paragraph",
          text: "Prepared as a portfolio case study — happy to walk through specific flows, research data, or trade-off discussions in more depth during an interview.",
        },
        {
          type: "image",
          image: TODO("Optional — impact metrics / customer growth snapshot"),
          caption: "Optional impact snapshot visual.",
          width: "wide",
        },
      ],
    },
  ],
};
