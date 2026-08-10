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

function wideBlockClass(block: CaseStudyBlock) {
  return block.type === "image" ||
    block.type === "comparison" ||
    block.type === "metrics" ||
    block.type === "quote"
    ? undefined
    : "max-w-measure";
}

export function RutoCaseStudy({ project }: { project: Project }) {
  const { movements } = project.caseStudy;

  const ctx = movement(movements, "context");
  const problem = movement(movements, "problem");
  const process = movement(movements, "process");
  const system = movement(movements, "system");
  const outcome = movement(movements, "outcome");

  const ctxParagraphs = blocksOfType(ctx.blocks, "paragraph");
  const ctxResult = calloutByTitle(ctx.blocks, "The result");
  const ctxRoleIntro = paragraphAfterHeading(ctx.blocks, "My role");
  const ctxRoleList = listAfterHeading(ctx.blocks, "My role");
  const ctxBodyParagraphs = ctxRoleIntro
    ? ctxParagraphs.filter((p) => p !== ctxRoleIntro)
    : ctxParagraphs;
  const outcomeLearnings = listAfterHeading(outcome.blocks, "What I learned");
  const outcomeFooter = blocksOfType(outcome.blocks, "paragraph").at(-1);
  const outcomeIntro = blocksOfType(outcome.blocks, "paragraph")[0];
  const outcomeRecommend = blocksOfType(outcome.blocks, "paragraph").find((p) =>
    p.text.startsWith("92%")
  );

  return (
    <CaseStudyTocProvider>
      <EtlScrollProgress />

      <CaseStudyReadingShell>
        <div className={caseStudyHeroStackClass}>
          <CaseStudyPageHero
            index={project.index}
            category={project.category}
            title="Ruto"
            subtitle="A product design case study"
            tiles={[
              {
                label: "Role",
                value: isTodo(project.role) ? "Sole designer" : project.role,
              },
              {
                label: "Scope",
                value: "4-module MVP · 23 weeks",
              },
              {
                label: "Outcome",
                value: "24 min → 8 min",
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
              coverPlaceholder="Ruto — cover visual"
            >
              <div className="flex flex-col gap-4 md:gap-5">
                <EtlFade delay={0.08}>
                  <span className="inline-flex w-fit rounded-full border border-border bg-background/60 px-3 py-1 type-meta text-foreground-muted uppercase">
                    B2B · Cold email outreach
                  </span>
                </EtlFade>
                <p className="text-h2 text-balance text-foreground">
                  Cold email in one workspace
                </p>
                <p className="text-body text-foreground-secondary">
                  {firstParagraph(ctx.blocks)?.text}
                </p>
              </div>
              <CaseStudyFeaturedMeta project={project} />
            </AnimatedFeaturedPanel>
          </ViewTransition>
        </div>

        <CaseStudySection id="ruto-context" index={ctx.index} label={ctx.label}>
          <AnimatedSectionIntro
            index={ctx.index}
            label={ctx.label}
            title={ctx.title}
          />
          <div className={caseStudySectionBodyClass}>
            <Reveal rhythm="body" className={caseStudyProseStackClass}>
              {ctxBodyParagraphs.map((p) => (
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
            {ctxRoleIntro && ctxRoleList ? (
              <>
                <div>
                  <p className="type-meta mb-3 text-foreground-muted uppercase">
                    My role
                  </p>
                  <Reveal rhythm="body">
                    <Prose>
                      <p>{ctxRoleIntro.text}</p>
                    </Prose>
                  </Reveal>
                </div>
                <AnimatedListPanel title="" items={ctxRoleList.items} />
              </>
            ) : null}
          </div>
        </CaseStudySection>

        <CaseStudySection
          id="ruto-problem"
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
          id="ruto-process"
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
          id="ruto-system"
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
          id="ruto-outcome"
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
              if (
                block.type === "paragraph" &&
                (block === outcomeRecommend || block === outcomeFooter)
              ) {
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
            {outcomeRecommend ? (
              <Reveal rhythm="body">
                <Prose>
                  <p>{outcomeRecommend.text}</p>
                </Prose>
              </Reveal>
            ) : null}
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
