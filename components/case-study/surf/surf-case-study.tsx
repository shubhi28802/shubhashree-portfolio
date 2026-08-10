"use client";

import { ViewTransition } from "react";

import { CaseStudyBlockView } from "@/components/case-study/case-study-block";
import {
  AnimatedCallout,
  AnimatedFeaturedPanel,
  AnimatedListPanel,
  AnimatedPanel,
  AnimatedSectionIntro,
  AnimatedWideVisual,
  CaseStudyPageHero,
  CaseStudyReadingShell,
  CaseStudySection,
  CaseStudyTocProvider,
  caseStudyHeroStackClass,
  caseStudyProseStackClass,
  caseStudySectionBodyClass,
  caseStudySectionBodyLooseClass,
  EtlFade,
  EtlScrollProgress,
} from "@/components/case-study/etl/etl-motion";
import { Reveal } from "@/components/motion/reveal";
import { CaseStudyFeaturedMeta } from "@/components/case-study/case-study-featured-meta";
import { Prose } from "@/components/ui/prose";
import type { Project } from "@/content/projects";
import { isTodo } from "@/lib/todo";
import type { CaseStudyBlock, CaseStudyMovement } from "@/types/content";

function movement(
  movements: readonly CaseStudyMovement[],
  id: CaseStudyMovement["id"]
) {
  return movements.find((m) => m.id === id)!;
}

function blocksOfType<T extends CaseStudyBlock["type"]>(
  blocks: readonly CaseStudyBlock[],
  type: T
) {
  return blocks.filter((b): b is Extract<CaseStudyBlock, { type: T }> => b.type === type);
}

function firstParagraph(blocks: readonly CaseStudyBlock[]) {
  return blocks.find((b) => b.type === "paragraph") as
    | Extract<CaseStudyBlock, { type: "paragraph" }>
    | undefined;
}

function calloutByTitle(blocks: readonly CaseStudyBlock[], title: string) {
  return blocks.find(
    (b): b is Extract<CaseStudyBlock, { type: "callout" }> =>
      b.type === "callout" && b.title === title
  );
}

function paragraphAfterHeading(
  blocks: readonly CaseStudyBlock[],
  heading: string
) {
  const i = blocks.findIndex(
    (b) => b.type === "heading" && b.text === heading
  );
  const next = blocks[i + 1];
  return next?.type === "paragraph" ? next : undefined;
}

function listAfterHeading(blocks: readonly CaseStudyBlock[], heading: string) {
  const i = blocks.findIndex(
    (b) => b.type === "heading" && b.text === heading
  );
  if (i === -1) return undefined;

  for (let j = i + 1; j < blocks.length; j++) {
    const block = blocks[j];
    if (block.type === "heading") break;
    if (block.type === "list") return block;
  }
  return undefined;
}

export function SurfCaseStudy({ project }: { project: Project }) {
  const { movements } = project.caseStudy;

  const ctx = movement(movements, "context");
  const problem = movement(movements, "problem");
  const process = movement(movements, "process");
  const system = movement(movements, "system");
  const outcome = movement(movements, "outcome");

  const ctxParagraphs = blocksOfType(ctx.blocks, "paragraph");
  const ctxResult = calloutByTitle(ctx.blocks, "The result");
  const ctxMyRole = paragraphAfterHeading(ctx.blocks, "My role");
  const problemParagraphs = blocksOfType(problem.blocks, "paragraph");
  const problemList = listAfterHeading(problem.blocks, "The cost of getting this wrong");
  const processLearnings = blocksOfType(process.blocks, "list")[0];
  const processImage = blocksOfType(process.blocks, "image")[0];
  const outcomeImpactList = listAfterHeading(outcome.blocks, "Impact");
  const outcomeFooter = blocksOfType(outcome.blocks, "paragraph").at(-1);

  return (
    <CaseStudyTocProvider>
      <EtlScrollProgress />

      <CaseStudyReadingShell>
        <div className={caseStudyHeroStackClass}>
          <CaseStudyPageHero
            index={project.index}
            category={project.category}
            title="Surf Payroll"
            subtitle="Payroll & compliance for growing startups"
            tiles={[
              {
                label: "Role",
                value: isTodo(project.role) ? "Product Designer" : project.role,
              },
              {
                label: "Scope",
                value: "6 core modules",
              },
              {
                label: "Outcome",
                value: "17 min → 3 min setup",
              },
            ]}
          />

          <ViewTransition
            name={`project-cover-${project.slug}`}
            share="cover-morph"
            default="none"
          >
            <AnimatedFeaturedPanel
              cover={project.cover}
              coverPlaceholder="Surf Payroll — cover visual"
            >
              <div className="flex flex-col gap-4 md:gap-5">
                <EtlFade delay={0.08}>
                  <span className="inline-flex w-fit rounded-full border border-border bg-background/60 px-3 py-1 type-meta text-foreground-muted uppercase">
                    Fintech · Payroll & compliance
                  </span>
                </EtlFade>
                <p className="text-h2 text-balance text-foreground">
                  Payroll founders never think about
                </p>
                <p className="text-body text-foreground-secondary">
                  {firstParagraph(ctx.blocks)?.text}
                </p>
              </div>
              <CaseStudyFeaturedMeta project={project} />
            </AnimatedFeaturedPanel>
          </ViewTransition>
        </div>

        <CaseStudySection
          id="surf-context"
          index={ctx.index}
          label={ctx.label}
        >
            <AnimatedSectionIntro
              index={ctx.index}
              label={ctx.label}
              title={ctx.title}
            />
            <div className={caseStudySectionBodyClass}>
              <Reveal rhythm="body" className={caseStudyProseStackClass}>
                {ctxParagraphs.map((p) => (
                  <Prose key={p.text.slice(0, 48)}>
                    <p>{p.text}</p>
                  </Prose>
                ))}
              </Reveal>
              {ctxResult ? (
                <AnimatedCallout
                  title={ctxResult.title ?? "The result"}
                  body={ctxResult.body}
                  accent
                  delay={0.06}
                />
              ) : null}
              {ctxMyRole ? (
                <AnimatedPanel delay={0.08}>
                  <div className="p-6 md:p-8">
                    <p className="type-meta mb-3 text-foreground-muted uppercase">
                      My role
                    </p>
                    <Prose>
                      <p>{ctxMyRole.text}</p>
                    </Prose>
                  </div>
                </AnimatedPanel>
              ) : null}
            </div>
        </CaseStudySection>

        <CaseStudySection
          id="surf-problem"
          index={problem.index}
          label={problem.label}
        >
            <AnimatedSectionIntro
              index={problem.index}
              label={problem.label}
              title={problem.title}
            />
            <div className={caseStudySectionBodyClass}>
              {problemParagraphs[0] ? (
                <Reveal rhythm="body">
                  <Prose>
                    <p>{problemParagraphs[0].text}</p>
                  </Prose>
                </Reveal>
              ) : null}
              {problemList ? (
                <AnimatedListPanel
                  title="The cost of getting this wrong"
                  items={problemList.items}
                  variant="plain"
                />
              ) : null}
              {problemParagraphs[1] ? (
                <Reveal rhythm="body">
                  <Prose>
                    <p>{problemParagraphs[1].text}</p>
                  </Prose>
                </Reveal>
              ) : null}
            </div>
        </CaseStudySection>

        <CaseStudySection
          id="surf-process"
          index={process.index}
          label={process.label}
        >
            <AnimatedSectionIntro
              index={process.index}
              label={process.label}
              title={process.title}
            />
            <div className={caseStudySectionBodyClass}>
              {processLearnings ? (
                <>
                  <Reveal rhythm="body">
                    <Prose>
                      <p>{firstParagraph(process.blocks)?.text}</p>
                    </Prose>
                  </Reveal>
                  <AnimatedListPanel
                    title="Three findings that shaped everything"
                    items={processLearnings.items}
                    ordered
                    accentIndex
                  />
                  <Reveal rhythm="body">
                    <Prose>
                      <p>
                        {
                          blocksOfType(process.blocks, "paragraph").at(-1)
                            ?.text
                        }
                      </p>
                    </Prose>
                  </Reveal>
                </>
              ) : null}
              {processImage ? (
                <AnimatedWideVisual
                  image={processImage.image}
                  caption={processImage.caption}
                  placeholderLabel={
                    isTodo(processImage.image)
                      ? processImage.image.__todo
                      : "Research visual"
                  }
                />
              ) : null}
            </div>
        </CaseStudySection>

        <CaseStudySection
          id="surf-system"
          index={system.index}
          label={system.label}
        >
            <AnimatedSectionIntro
              index={system.index}
              label={system.label}
              title={system.title}
            />
            <div className={caseStudySectionBodyLooseClass}>
              {system.blocks.map((block, index) => (
                <div
                  key={`${block.type}-${index}`}
                  className={
                    block.type === "image" ||
                    block.type === "comparison" ||
                    block.type === "metrics"
                      ? undefined
                      : "max-w-measure"
                  }
                >
                  <CaseStudyBlockView block={block} movementId="system" />
                </div>
              ))}
            </div>
        </CaseStudySection>

        <CaseStudySection
          id="surf-outcome"
          index={outcome.index}
          label={outcome.label}
        >
            <AnimatedSectionIntro
              index={outcome.index}
              label={outcome.label}
              title={outcome.title}
            />
            <div className={caseStudySectionBodyLooseClass}>
              {outcomeImpactList ? (
                <AnimatedListPanel
                  title="Impact"
                  items={outcomeImpactList.items}
                  columns={2}
                />
              ) : null}
              {outcomeFooter ? (
                <Reveal rhythm="body">
                  <Prose className="border-t border-border pt-8 text-foreground-muted md:pt-10">
                    <p className="text-body-sm italic">{outcomeFooter.text}</p>
                  </Prose>
                </Reveal>
              ) : null}
            </div>
        </CaseStudySection>
      </CaseStudyReadingShell>
    </CaseStudyTocProvider>
  );
}
