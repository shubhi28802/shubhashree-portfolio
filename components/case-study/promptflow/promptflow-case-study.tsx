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

export function PromptFlowCaseStudy({ project }: { project: Project }) {
  const { movements } = project.caseStudy;

  const ctx = movement(movements, "context");
  const problem = movement(movements, "problem");
  const process = movement(movements, "process");
  const system = movement(movements, "system");
  const outcome = movement(movements, "outcome");

  const ctxParagraphs = blocksOfType(ctx.blocks, "paragraph");
  const ctxResult = calloutByTitle(ctx.blocks, "The result");
  const problemParagraphs = blocksOfType(problem.blocks, "paragraph");
  const problemList = listAfterHeading(problem.blocks, "That created real problems");
  const processMetrics = blocksOfType(process.blocks, "metrics")[0];
  const processPersonas = listAfterHeading(process.blocks, "Who I designed for");
  const processSurprise = calloutByTitle(process.blocks, "The surprise");
  const processImage = blocksOfType(process.blocks, "image")[0];
  const outcomeImpactList = listAfterHeading(outcome.blocks, "Impact");
  const outcomeReflection = paragraphAfterHeading(
    outcome.blocks,
    "What I'd do differently"
  );
  const outcomeFooter = blocksOfType(outcome.blocks, "paragraph").at(-1);
  const outcomeIntroParagraphs = blocksOfType(outcome.blocks, "paragraph").slice(
    0,
    2
  );

  return (
    <CaseStudyTocProvider>
      <EtlScrollProgress />

      <CaseStudyReadingShell>
        <div className={caseStudyHeroStackClass}>
          <CaseStudyPageHero
            index={project.index}
            category={project.category}
            title="PromptFlow AI"
            subtitle="A product design case study"
            tiles={[
              {
                label: "Role",
                value: isTodo(project.role)
                  ? "Product Designer"
                  : project.role,
              },
              {
                label: "Scope",
                value: "10 modules · 0→1",
              },
              {
                label: "Outcome",
                value: "5 days → 1.6 days",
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
              coverPlaceholder="PromptFlow AI — cover visual"
            >
              <div className="flex flex-col gap-4 md:gap-5">
                <EtlFade delay={0.08}>
                  <span className="inline-flex w-fit rounded-full border border-border bg-background/60 px-3 py-1 type-meta text-foreground-muted uppercase">
                    Enterprise · Prompt management
                  </span>
                </EtlFade>
                <p className="text-h2 text-balance text-foreground">
                  GitHub, but for AI prompts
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
          id="promptflow-context"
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
          </div>
        </CaseStudySection>

        <CaseStudySection
          id="promptflow-problem"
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
                title="That created real problems"
                items={problemList.items}
                variant="plain"
              />
            ) : null}
          </div>
        </CaseStudySection>

        <CaseStudySection
          id="promptflow-process"
          index={process.index}
          label={process.label}
        >
          <AnimatedSectionIntro
            index={process.index}
            label={process.label}
            title={process.title}
          />
          <div className={caseStudySectionBodyClass}>
            <Reveal rhythm="body">
              <Prose>
                <p>{firstParagraph(process.blocks)?.text}</p>
              </Prose>
            </Reveal>
            {processMetrics ? (
              <div className="max-w-measure">
                <CaseStudyBlockView
                  block={processMetrics}
                  movementId="process"
                />
              </div>
            ) : null}
            <Reveal rhythm="body">
              <Prose>
                <p>
                  {
                    blocksOfType(process.blocks, "paragraph").find(
                      (p) =>
                        p.text.startsWith("That gap")
                    )?.text
                  }
                </p>
              </Prose>
            </Reveal>
            {processPersonas ? (
              <AnimatedListPanel
                title="Who I designed for"
                items={processPersonas.items}
              />
            ) : null}
            {processSurprise ? (
              <AnimatedCallout
                title={processSurprise.title ?? "The surprise"}
                body={processSurprise.body}
                accent
                delay={0.08}
              />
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
          id="promptflow-system"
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
          id="promptflow-outcome"
          index={outcome.index}
          label={outcome.label}
        >
          <AnimatedSectionIntro
            index={outcome.index}
            label={outcome.label}
            title={outcome.title}
          />
          <div className={caseStudySectionBodyLooseClass}>
            <Reveal rhythm="body" className={caseStudyProseStackClass}>
              {outcomeIntroParagraphs.map((p) => (
                <Prose
                  key={p.text.slice(0, 48)}
                  className={
                    p.text.startsWith("Internal")
                      ? "text-foreground-muted"
                      : undefined
                  }
                >
                  <p className={p.text.startsWith("Internal") ? "text-body-sm" : undefined}>
                    {p.text}
                  </p>
                </Prose>
              ))}
            </Reveal>
            {outcomeImpactList ? (
              <AnimatedListPanel
                title="Impact"
                items={outcomeImpactList.items}
                columns={2}
              />
            ) : null}
            {outcomeReflection ? (
              <AnimatedPanel delay={0.06}>
                <div className="p-6 md:p-8">
                  <p className="type-meta mb-3 text-foreground-muted uppercase">
                    What I&apos;d do differently
                  </p>
                  <Prose>
                    <p>{outcomeReflection.text}</p>
                  </Prose>
                </div>
              </AnimatedPanel>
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
