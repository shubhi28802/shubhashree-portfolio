import { TODO } from "@/lib/todo";
import type { CaseStudy } from "@/types/content";

/**
 * Ruto — product design case study.
 * Copy matches the supplied document verbatim (minus markdown emphasis).
 */
export const rutoCaseStudy: CaseStudy = {
  summary:
    "B2B cold email platform for sales teams, founders, and SDRs — prospect management, campaign automation, and deliverability in one workspace. 0→1, sole designer across 23 weeks.",
  movements: [
    {
      id: "context",
      index: "01",
      label: "Context",
      title: "The short version",
      blocks: [
        {
          type: "paragraph",
          text: "Ruto is a B2B cold email platform built for sales teams, founders, and SDRs (sales development reps). It brings together prospect management, campaign automation, and email deliverability into one workspace — instead of the three or four disconnected tools people were using before.",
        },
        {
          type: "paragraph",
          text: "This was a 0→1 product — built from nothing. I was the sole designer across a 23-week process, owning research, information architecture, visual design, and usability testing from day one to launch.",
        },
        {
          type: "callout",
          title: "The result",
          body: "Campaign setup abandonment dropped by 79%, campaign creation time dropped from 24 minutes to 8, and the platform scored 4.6 out of 5 in usability testing with a 91% task completion rate.",
        },
        {
          type: "image",
          image: TODO("Cover / hero — Ruto overview"),
          caption: "Product overview — replace with dashboard or campaign builder.",
          width: "wide",
        },
        {
          type: "heading",
          text: "My role",
          level: 3,
        },
        {
          type: "paragraph",
          text: "I led design across the entire journey — from early, high-risk AI features, through the 4-module MVP, into post-MVP expansion. Everything below was solo work:",
        },
        {
          type: "list",
          items: [
            "Research & Strategy — 47 interviews over 6 weeks, empathy maps, journey maps, problem and goal statements",
            "Information Architecture — designed all 4 core modules and how they connect, from scratch",
            "Prospect Management — created the \"Unlisted Prospects\" concept (more on that below)",
            "Campaign Builder — the core action of the entire product",
            "Visual Design & Prototyping — from paper wireframes to a full high-fidelity component system",
            "Usability Testing — planned, ran, and analyzed the final round of testing that shaped the shipped product",
          ],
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
          text: "Cold email actually works — average reply rates beat LinkedIn InMail by 3x. The problem wasn't the concept. It was the tools.",
        },
        {
          type: "paragraph",
          text: "Existing platforms were built for enterprise sales teams, not for a founder or SDR doing outreach themselves. That gap showed up everywhere:",
        },
        {
          type: "list",
          items: [
            "23% of a sales rep's week was spent on manual outreach tasks",
            "Reply rates without personalization or sequencing dropped to 1–5%",
          ],
        },
        {
          type: "quote",
          text: "I'm bouncing between a spreadsheet for prospects, Gmail for sending, and a separate analytics tool to see what's working. It's three jobs, not one.",
          attribution: "User interview",
          source: "Research synthesis",
        },
        {
          type: "heading",
          text: "Specifically, four things were broken",
          level: 3,
        },
        {
          type: "list",
          ordered: true,
          items: [
            "No unified prospect view — contacts lived in spreadsheets, CRMs, and LinkedIn exports, never connected to the campaigns they belonged to",
            "Deliverability was invisible — domains got \"burned\" from over-sending, and people only found out once they were already in spam",
            "Campaign building assumed expertise — new users had to understand sequences and A/B logic before they could even start",
            "Analytics didn't tell you what to do — you could see what happened, but not what to change next",
          ],
        },
        {
          type: "paragraph",
          text: "Looking at the market, tools were either too simple for real pipeline work (Lemlist) or too complex for someone doing this solo (Apollo, Outreach). Nobody connected prospect health, campaign performance, and deliverability in one place. That gap became Ruto.",
        },
        {
          type: "image",
          image: TODO("Problem — fragmented outreach toolchain"),
          caption: "Before: prospects, sending, and analytics spread across disconnected tools.",
          width: "wide",
        },
      ],
    },
    {
      id: "process",
      index: "03",
      label: "Research",
      title: "Research & process",
      blocks: [
        {
          type: "paragraph",
          text: "We talked to SDRs, solo founders, and growth agencies — 47 interviews over 6 weeks, backed by empathy maps and journey maps. Three insights shaped everything that came after:",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "The context switch is the real cost. People were working across 4+ tools just to run one outreach workflow. Every switch was a small trust failure. → This led directly to unifying prospects, campaigns, and inbox in one place.",
            "Deliverability is feared, not understood. 78% of users didn't know their own daily send limits. 61% had already landed in spam without knowing why. 92% wanted to be warned proactively, not after the damage was done. → This insight became the Availability Calendar.",
            "Campaign builders assume too much. 68% of users had abandoned campaign setup in existing tools — not because the feature was missing, but because the terminology (\"subsequence,\" for example) was confusing. → This led to a guided, jargon-free, step-by-step builder.",
          ],
        },
        {
          type: "heading",
          text: "AI came before the core product",
          level: 3,
        },
        {
          type: "paragraph",
          text: "Before designing a single core screen — dashboard, campaigns, prospect lists — we shipped two AI features first. They were the highest-risk parts of the product, and the team needed real usage data before building everything else around them.",
        },
        {
          type: "heading",
          text: "AI Email Writing",
          level: 3,
        },
        {
          type: "paragraph",
          text: "Generates a first draft based on the prospect's role, company, and goal. The key design decision: the AI draft appears beside the user's own input, not instead of it — a writing partner, not a vending machine. 67% of users used the AI draft as their starting point, writing their first email 3.1x faster, with a 4.4/5 satisfaction score.",
        },
        {
          type: "heading",
          text: "AI Email Scoring",
          level: 3,
        },
        {
          type: "paragraph",
          text: "Every email gets a score for subject line strength, personalization depth, and spam risk — but scores only earn trust if people understand them. So every score shows its top 3 contributing signals (e.g. \"subject line too generic,\" \"spam word detected\") and can be rechecked instantly after edits. 74% of users acted on the feedback before sending, and high-scored emails saw a 2.1x improvement in reply rate.",
        },
        {
          type: "paragraph",
          text: "Shipping AI first wasn't a beta test — it was foundational research. It shaped exactly how scoring and suggestions would need to integrate into the real campaign flow later.",
        },
        {
          type: "heading",
          text: "The process — 23 weeks, three phases",
          level: 3,
        },
        {
          type: "list",
          items: [
            "Weeks 1–4 (Pre-MVP): AI Email Writing and AI Scoring, validated before anything else was built",
            "Weeks 5–23 (MVP): the 4 core modules — Dashboard & Analytics, Network (prospects + companies), Campaign Builder, and Email Accounts + Availability Calendar",
            "Post-MVP: Inbox, Integrations, and Templates, added after watching real usage reveal new gaps",
          ],
        },
        {
          type: "paragraph",
          text: "Inside the MVP phase specifically, 8 full weeks went into UX — research, journey mapping, competitive analysis, and information architecture — before a single UI screen was designed. That was a deliberate choice: cold email tools tend to fail because they're designed by engineers, not by the people actually doing the outreach. Getting the workflow right first saved months of rework later.",
        },
        {
          type: "image",
          image: TODO("Process — 23-week timeline / research synthesis"),
          caption: "Research and IA before UI — 8 weeks inside the MVP phase.",
          width: "wide",
        },
      ],
    },
    {
      id: "system",
      index: "04",
      label: "System",
      title: "Information architecture & key decisions",
      blocks: [
        {
          type: "paragraph",
          text: "The product is organized into four core modules — Dashboard, Network, Campaigns, and Email Accounts — each with its own clear mental model, so people never feel lost moving between them.",
        },
        {
          type: "heading",
          text: "The key IA decision: \"Unlisted Prospects\"",
          level: 3,
        },
        {
          type: "paragraph",
          text: "No competitor has this. It came directly from listening to how users described their anxiety about outreach — not a lack of features, but fear of accidentally emailing the wrong person at the wrong time.",
        },
        {
          type: "list",
          items: [
            "Unlisted Prospects — contacts that have been imported but not yet assigned to a campaign. A staging area to review and qualify before anything goes live.",
            "Prospects List (Listed) — campaign-ready contacts. Moving something from Unlisted to Listed is a deliberate, visible action.",
            "Companies View — groups prospects by company, so the same organization doesn't get contacted by five different people at once.",
          ],
        },
        {
          type: "paragraph",
          text: "This turned a vague anxiety (\"did I just email someone I shouldn't have?\") into a clear, visible state a user controls.",
        },
        {
          type: "heading",
          text: "Four design principles guided every screen",
          level: 3,
        },
        {
          type: "list",
          ordered: true,
          items: [
            "One workspace — prospects, campaigns, and inbox health live together, no context switching",
            "Guide, don't assume — every flow should work for someone on day one, no jargon",
            "Proactive over reactive — surface problems (like domain health) before they become penalties",
            "Action-oriented analytics — numbers should point to what to do next, not just report what happened",
          ],
        },
        {
          type: "heading",
          text: "Key design decisions",
          level: 3,
        },
        {
          type: "paragraph",
          text: "Campaign Builder, rebuilt as a guided flow. The old pattern assumed expertise: name it, add prospects, build a \"subsequence,\" pick accounts, launch. We rebuilt it into five plain-language steps — name and goal, add prospects, build the sequence in everyday language (\"wait 3 days, then send follow-up\"), choose only healthy email accounts, then review and launch.",
        },
        {
          type: "list",
          items: [
            "Setup abandonment: 68% → 14% (down 79%)",
            "Creation time: 24 min → 8 min (down 66%)",
            "Satisfaction: 2.9/5 → 4.6/5",
          ],
        },
        {
          type: "paragraph",
          text: "Listed vs. Unlisted prospects (described above). This alone moved pipeline confidence from 42% to 87% and eliminated accidental sends entirely.",
        },
        {
          type: "paragraph",
          text: "The Availability Calendar. No competitor offers this. Each email account shows defined \"available\" versus \"resting\" windows, so the system — not the user — knows when an inbox can safely send. It's used directly during campaign setup to auto-assign only healthy accounts.",
        },
        {
          type: "list",
          items: [
            "Spam incidents during testing: eliminated",
            "Send limit awareness: 22% → 94%",
            "Deliverability trust: 3.1/5 → 4.8/5",
          ],
        },
        {
          type: "heading",
          text: "Where I was wrong",
          level: 3,
        },
        {
          type: "paragraph",
          text: "Usability testing isn't a formality — it's where assumptions get tested against reality. Three decisions I was confident about didn't survive contact with real users.",
        },
        {
          type: "list",
          ordered: true,
          items: [
            "I assumed a launched campaign should be locked. Once a campaign went live, I made all prospect data read-only — it felt like good, safe system design. In reality, prospects change roles, emails have typos, and personalization variables sometimes fail to fill in — one case saw 40 people receive \"Hey {first_name}\" instead of their actual name, with no way to fix it. The fix: inline editing on active campaigns, where changes apply only to emails not yet sent. Mid-campaign error rate dropped 91%.",
            "I grouped Prospects and Companies into one module. It made structural sense — both are \"contacts.\" But users think of them completely differently: prospects are people to email, companies are organizations to track. One shared nav item created constant confusion. Splitting them into two separate items cut navigation errors by 84%.",
            "I put warmup stats and daily sending details in the same table. Both are \"about email accounts,\" so I assumed one view worked. But sending is a daily active task, and warmup is background infrastructure people check once a week. Mixing them created noise that slowed down every single visit. Splitting them into two tabs raised task completion from 71% to 94%.",
          ],
        },
        {
          type: "paragraph",
          text: "The pattern behind all three: I had grouped things by how the data was structured, not by how people actually thought about their work. The fix, every time, was the same — organize around the user's mental model, not the database.",
        },
        {
          type: "heading",
          text: "What came after — post-MVP expansion",
          level: 3,
        },
        {
          type: "list",
          items: [
            "Inbox — a unified reply feed across every connected email account. MVP users were still managing replies across 3–4 Gmail tabs; this closed that loop.",
            "Integrations — two-way sync with HubSpot and Salesforce, plus Zapier/Make hooks, so converted leads no longer had to be moved manually.",
            "Templates — a shared and personal sequence library, so proven campaigns didn't have to be rebuilt from memory every time.",
          ],
        },
        {
          type: "paragraph",
          text: "Each module followed the same design system as the MVP, but solved a distinctly different mental model. Together, they were the shift from \"outreach tool\" to \"outreach platform.\"",
        },
        {
          type: "image",
          image: TODO("System — Unlisted Prospects / Campaign Builder"),
          caption: "Unlisted Prospects and guided campaign builder — replace with primary UI.",
          width: "wide",
        },
      ],
    },
    {
      id: "outcome",
      index: "05",
      label: "Outcome",
      title: "Impact & learnings",
      blocks: [
        {
          type: "paragraph",
          text: "Tested with 12 participants — real SDRs and founders doing their own outreach, across task-based scenarios covering all four modules.",
        },
        {
          type: "heading",
          text: "Usability testing results (Week 12)",
          level: 3,
        },
        {
          type: "metrics",
          items: [
            { label: "Task completion", value: "91%" },
            { label: "Overall usability score", value: "4.6 / 5" },
            { label: "Campaign creation time", value: "8 min", note: "down from 24 min" },
            { label: "Setup abandon rate", value: "14%", note: "down from 68%" },
            { label: "Deliverability trust", value: "4.8 / 5", note: "up from 3.1/5" },
            { label: "Spam incidents", value: "Zero", note: "previously common" },
            { label: "Accidental sends", value: "Zero", note: "previously frequent" },
            { label: "Pipeline confidence", value: "87%", note: "up from 42%" },
          ],
        },
        {
          type: "paragraph",
          text: "92% of participants said they'd recommend the product.",
        },
        {
          type: "heading",
          text: "What I learned",
          level: 3,
        },
        {
          type: "list",
          items: [
            "Slow is smooth, smooth is fast. Eight weeks of UX before touching UI meant no core flow ever had to be redone.",
            "Listen for the metaphor users use. The best IA decision — \"Unlisted Prospects\" — was inventing a new concept, not copying a competitor's.",
            "Fear is a different design signal than frustration. Users weren't annoyed by deliverability, they were afraid of it — and fear calls for visibility and education, not just a better interface.",
            "Terminology is a design problem. 68% of people abandoned setup over a word they didn't understand, not a missing feature. If a product needs a glossary, the design has failed somewhere.",
            "What people say and what they do are different things. Interviews revealed what users wanted. Testing revealed what they actually did — and the two didn't always match.",
            "A consistent design system pays for itself. Building the component library in week 9 felt slow in the moment. By week 11, it let iteration happen three times faster.",
          ],
        },
        {
          type: "paragraph",
          text: "Prepared as a portfolio case study — happy to walk through specific flows, research data, or the three wrong assumptions in more depth during an interview.",
        },
      ],
    },
  ],
};
