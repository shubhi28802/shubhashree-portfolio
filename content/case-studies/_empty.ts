import { TODO } from "@/lib/todo";
import type { CaseStudy, CaseStudyMovement } from "@/types/content";

/** Five labelled movements with a single TODO block — the shape, not the story. */
export function emptyMovements(): readonly CaseStudyMovement[] {
  return [
    {
      id: "context",
      index: "01",
      label: "Context",
      title: "Context",
      blocks: [{ type: "todo", note: "Context narrative" }],
    },
    {
      id: "problem",
      index: "02",
      label: "Problem",
      title: "Problem",
      blocks: [{ type: "todo", note: "Problem narrative" }],
    },
    {
      id: "process",
      index: "03",
      label: "Process",
      title: "Process",
      blocks: [{ type: "todo", note: "Process narrative" }],
    },
    {
      id: "system",
      index: "04",
      label: "System",
      title: "System",
      blocks: [{ type: "todo", note: "System narrative and visuals" }],
    },
    {
      id: "outcome",
      index: "05",
      label: "Outcome",
      title: "Outcome",
      blocks: [{ type: "todo", note: "Outcome narrative" }],
    },
  ];
}

export function emptyCaseStudy(): CaseStudy {
  return {
    summary: TODO("One-line case-study summary"),
    movements: emptyMovements(),
  };
}
