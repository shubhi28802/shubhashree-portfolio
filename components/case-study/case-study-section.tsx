import { CaseStudyBlockView } from "@/components/case-study/case-study-block";
import { Reveal } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";
import { sectionRecipe } from "@/lib/case-study-recipe";
import type { CaseStudyMovement } from "@/types/content";

/**
 * Each movement gets a composed panel rhythm (reference-style surfaces).
 */
export function CaseStudySection({
  movement,
}: {
  movement: CaseStudyMovement;
}) {
  const recipe = sectionRecipe[movement.id];

  return (
    <section
      aria-labelledby={`movement-${movement.id}`}
      className={recipe.section}
      data-movement={movement.id}
    >
      <div className={recipe.panel}>
        <Reveal rhythm="editorial" className={cn(recipe.header)}>
          <Eyebrow index={movement.index}>{movement.label}</Eyebrow>
          <h2
            id={`movement-${movement.id}`}
            className={recipe.title}
          >
            {movement.title}
          </h2>
        </Reveal>

        <div className="flex flex-col gap-8 md:gap-10">
          {movement.blocks.map((block, index) => {
            const media =
              block.type === "image" ||
              block.type === "imagePair" ||
              block.type === "comparison" ||
              block.type === "metrics";

            return (
              <div
                key={`${movement.id}-${block.type}-${index}`}
                className={media ? undefined : "max-w-measure"}
              >
                <CaseStudyBlockView
                  block={block}
                  movementId={movement.id}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
