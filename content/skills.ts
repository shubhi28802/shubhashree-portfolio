/**
 * Capabilities and tools — sourced from Shubhashree_P_Resume.pdf.
 */

export interface SkillGroup {
  id: string;
  label: string;
  items: readonly string[];
}

export interface ToolGroup {
  id: string;
  label: string;
  items: readonly string[];
}

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "product-design",
    label: "UX and design",
    items: [
      "End-to-End Product Design",
      "Interaction Design",
      "Visual Design",
      "Wireframing",
      "Hi-Fi Mocks",
      "Functional Prototyping",
      "Usability Testing",
      "User Research",
      "Information Architecture",
      "Accessibility (WCAG)",
      "Data-Driven Design",
      "Design Thinking",
    ],
  },
  {
    id: "ai-systems",
    label: "AI and workflow systems",
    items: [
      "AI Workflow Design",
      "Prompt Flow UX",
      "Multi-Agent Systems UX",
      "Low-Code / No-Code Platforms",
      "Conversational UX",
      "ETL Workflow Design",
    ],
  },
  {
    id: "systems",
    label: "Design systems",
    items: [
      "Design Systems",
      "Rapid Concept Production",
      "Research Synthesis",
      "FRD / PRD documentation",
    ],
  },
  {
    id: "collaboration",
    label: "Collaboration",
    items: [
      "Cross-functional Stakeholder Management",
      "Agile / Sprint workflow",
    ],
  },
];

export const toolGroups: readonly ToolGroup[] = [
  {
    id: "design",
    label: "Design",
    items: ["Figma (primary)", "Sketch", "Adobe XD", "Adobe Illustrator", "Photoshop"],
  },
  {
    id: "prototyping",
    label: "Prototyping & workshops",
    items: ["Miro", "Whimsical", "Protopie"],
  },
  {
    id: "ai",
    label: "AI tools and platforms",
    items: [
      "ChatGPT",
      "Claude Code",
      "Cursor",
      "Google Stitch",
      "Lovable",
      "Gemini",
      "Microsoft Copilot",
      "AI-Assisted Workflow Design",
    ],
  },
  {
    id: "collaboration",
    label: "Product / collaboration",
    items: ["Agile / Sprint workflow", "FRD / PRD documentation"],
  },
];

export const skillsPage = {
  capabilities: {
    index: "04",
    eyebrow: "Capabilities",
    title: "How the work breaks down",
    support: "Skills listed on the resume — UX, AI workflows, systems, and collaboration.",
  },
  tools: {
    index: "05",
    eyebrow: "Tools",
    title: "The stack around the work",
    support: "Design, prototyping, and AI tools from the resume.",
  },
} as const;
