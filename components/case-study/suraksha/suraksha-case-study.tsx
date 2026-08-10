"use client";

import { ViewTransition } from "react";

import { CaseStudyBlockView } from "@/components/case-study/case-study-block";
import {
  AnimatedCallout,
  AnimatedFeaturedPanel,
  AnimatedListPanel,
  AnimatedSectionIntro,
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

function wideBlockClass(block: CaseStudyBlock) {
  return block.type === "image" ||
    block.type === "comparison" ||
    block.type === "metrics" ||
    block.type === "quote"
    ? undefined
    : "max-w-measure";
}

export function SurakshaCaseStudy({ project }: { project: Project }) {
  const { movements } = project.caseStudy;

  const ctx = movement(movements, "context");
  const problem = movement(movements, "problem");
  const process = movement(movements, "process");
  const system = movement(movements, "system");
  const outcome = movement(movements, "outcome");

  const ctxParagraphs = blocksOfType(ctx.blocks, "paragraph");
  const ctxResult = calloutByTitle(ctx.blocks, "The result");
  const ctxSnapshot = listAfterHeading(ctx.blocks, "Project snapshot");
  const outcomeLearnings = listAfterHeading(outcome.blocks, "What I learned");
  const outcomeFooter = blocksOfType(outcome.blocks, "paragraph").at(-1);
  const outcomeIntro = blocksOfType(outcome.blocks, "paragraph")[0];

  return (
    <CaseStudyTocProvider>
      <EtlScrollProgress />

      <CaseStudyReadingShell>
        <div className={caseStudyHeroStackClass}>
          <CaseStudyPageHero
            index={project.index}
            category={project.category}
            title="Suraksha QR"
            subtitle="A UX case study — Healthcare & Insurance"
            tiles={[
              {
                label: "Role",
                value: isTodo(project.role) ? "UI/UX Designer" : project.role,
              },
              {
                label: "Duration",
                value: isTodo(project.timeline) ? "1 month" : project.timeline,
              },
              {
                label: "Outcome",
                value: "+20% QR activation",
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
              coverPlaceholder="Suraksha QR — cover visual"
            >
              <div className="flex flex-col gap-4 md:gap-5">
                <EtlFade delay={0.08}>
                  <span className="inline-flex w-fit rounded-full border border-border bg-background/60 px-3 py-1 type-meta text-foreground-muted uppercase">
                    Healthcare · Insurance & telemedicine
                  </span>
                </EtlFade>
                <p className="text-h2 text-balance text-foreground">
                  Emergency care in one app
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
          id="suraksha-context"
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
            {ctxSnapshot ? (
              <AnimatedListPanel
                title="Project snapshot"
                items={ctxSnapshot.items}
              />
            ) : null}
          </div>
        </CaseStudySection>

        <CaseStudySection
          id="suraksha-problem"
          index={problem.index}
          label={problem.label}
        >
          <AnimatedSectionIntro
            index={problem.index}
            label={problem.label}
            title={problem.title}
          />
          <div className={caseStudySectionBodyLooseClass}>
            {problem.blocks.map((block, index) => (
              <div key={`${block.type}-${index}`} className={wideBlockClass(block)}>
                <CaseStudyBlockView block={block} movementId="problem" />
              </div>
            ))}
          </div>
        </CaseStudySection>

        <CaseStudySection
          id="suraksha-process"
          index={process.index}
          label={process.label}
        >
          <AnimatedSectionIntro
            index={process.index}
            label={process.label}
            title={process.title}
          />
          <div className={caseStudySectionBodyLooseClass}>
            {process.blocks.map((block, index) => (
              <div key={`${block.type}-${index}`} className={wideBlockClass(block)}>
                <CaseStudyBlockView block={block} movementId="process" />
              </div>
            ))}
          </div>
        </CaseStudySection>

        <CaseStudySection
          id="suraksha-system"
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
              <div key={`${block.type}-${index}`} className={wideBlockClass(block)}>
                <CaseStudyBlockView block={block} movementId="system" />
              </div>
            ))}
          </div>
        </CaseStudySection>

        <CaseStudySection
          id="suraksha-outcome"
          index={outcome.index}
          label={outcome.label}
        >
          <AnimatedSectionIntro
            index={outcome.index}
            label={outcome.label}
            title={outcome.title}
          />
          <div className={caseStudySectionBodyLooseClass}>
            {outcomeIntro ? (
              <Reveal rhythm="body">
                <Prose>
                  <p>{outcomeIntro.text}</p>
                </Prose>
              </Reveal>
            ) : null}
            {outcome.blocks.map((block, index) => {
              if (block.type === "paragraph" && block === outcomeIntro) {
                return null;
              }
              if (block.type === "paragraph" && block === outcomeFooter) {
                return null;
              }
              if (block.type === "list" && block === outcomeLearnings) {
                return null;
              }
              if (
                block.type === "heading" &&
                block.text === "What I learned"
              ) {
                return null;
              }
              return (
                <div
                  key={`${block.type}-${index}`}
                  className={wideBlockClass(block)}
                >
                  <CaseStudyBlockView block={block} movementId="outcome" />
                </div>
              );
            })}
            {outcomeLearnings ? (
              <AnimatedListPanel
                title="What I learned"
                items={outcomeLearnings.items}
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
