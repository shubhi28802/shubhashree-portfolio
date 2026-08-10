import { CaseStudySection } from "@/components/case-study/case-study-section";
import type { CaseStudy } from "@/types/content";

/**
 * Walks the typed movements and renders each section. The page never hardcodes
 * narrative copy — adding a case study means filling the data record.
 */
export function CaseStudyRenderer({
  caseStudy,
}: {
  caseStudy: CaseStudy;
}) {
  return (
    <div className="flex flex-col">
      {caseStudy.movements.map((movement) => (
        <CaseStudySection key={movement.id} movement={movement} />
      ))}
    </div>
  );
}
