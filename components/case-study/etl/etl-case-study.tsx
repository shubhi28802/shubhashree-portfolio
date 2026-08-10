"use client";

import { ViewTransition } from "react";

import {
  AnimatedCallout,
  AnimatedChipRow,
  AnimatedEvolutionSteps,
  AnimatedFeaturedPanel,
  AnimatedListPanel,
  AnimatedNextRow,
  AnimatedSectionIntro,
  AnimatedSplitBlock,
  AnimatedTradeoff,
  AnimatedWideVisual,
  AnimatedPanel,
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

/* ------------------------------------------------------------------ helpers */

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

function firstImage(blocks: readonly CaseStudyBlock[]) {
  return blocks.find((b) => b.type === "image") as
    | Extract<CaseStudyBlock, { type: "image" }>
    | undefined;
}

function calloutByTitle(
  blocks: readonly CaseStudyBlock[],
  title: string
) {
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

function calloutsAfterHeading(
  blocks: readonly CaseStudyBlock[],
  heading: string
) {
  const i = blocks.findIndex(
    (b) => b.type === "heading" && b.text === heading
  );
  if (i === -1) return [];

  const items: Extract<CaseStudyBlock, { type: "callout" }>[] = [];
  for (let j = i + 1; j < blocks.length; j++) {
    const block = blocks[j];
    if (block.type === "heading") break;
    if (block.type === "callout") items.push(block);
  }
  return items;
}

function featureRows(blocks: readonly CaseStudyBlock[]) {
  const rows: {
    title: string;
    body: string;
    image?: Extract<CaseStudyBlock, { type: "image" }>;
  }[] = [];

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (block.type !== "heading" || block.level === 2) continue;
    if (block.text === "Trade-offs I had to make") break;
    if (block.text === "How the design evolved") break;

    const next = blocks[i + 1];
    const after = blocks[i + 2];
    if (next?.type !== "paragraph") continue;

    rows.push({
      title: block.text,
      body: next.text,
      image: after?.type === "image" ? after : undefined,
    });
  }

  return rows;
}

/* ------------------------------------------------------------------ page */

export function EtlCaseStudy({ project }: { project: Project }) {
  const { movements } = project.caseStudy;

  const ctx = movement(movements, "context");
  const problem = movement(movements, "problem");
  const process = movement(movements, "process");
  const system = movement(movements, "system");
  const outcome = movement(movements, "outcome");

  const ctxParagraphs = blocksOfType(ctx.blocks, "paragraph");
  const ctxResult = calloutByTitle(ctx.blocks, "The result");
  const ctxMyRole = paragraphAfterHeading(ctx.blocks, "My role");
  const ctxPersonas = listAfterHeading(ctx.blocks, "Who I designed for");
  const ctxTension = calloutByTitle(ctx.blocks, "The tension");
  const problemParagraphs = blocksOfType(problem.blocks, "paragraph");
  const problemTools = blocksOfType(problem.blocks, "list")[0];
  const problemImage = firstImage(problem.blocks);
  const problemCallout = calloutByTitle(problem.blocks, "The opportunity");
  const processDiscovery = calloutByTitle(process.blocks, "The biggest discovery");
  const processImage = firstImage(process.blocks);
  const processLearnings = blocksOfType(process.blocks, "list")[0];
  const systemFeatures = featureRows(system.blocks);
  const systemTradeoffs = calloutsAfterHeading(
    system.blocks,
    "Trade-offs I had to make"
  );
  const systemSteps = blocksOfType(system.blocks, "processSteps")[0];
  const systemEvolutionImage = blocksOfType(system.blocks, "image").at(-1);
  const outcomeValidationIntro = paragraphAfterHeading(
    outcome.blocks,
    "Validation"
  );
  const outcomeValidationList = listAfterHeading(outcome.blocks, "Validation");
  const outcomeValidationImage = blocksOfType(outcome.blocks, "image")[0];
  const outcomeImpactList = listAfterHeading(
    outcome.blocks,
    "Impact — 3 months after launch, 40 engineers"
  );
  const outcomeNext = listAfterHeading(outcome.blocks, "What I'd do next");
  const outcomeFooter = blocksOfType(outcome.blocks, "paragraph").at(-1);

  return (
    <CaseStudyTocProvider>
      <EtlScrollProgress />

      <CaseStudyReadingShell>
        <div className={caseStudyHeroStackClass}>
          <CaseStudyPageHero
            index={project.index}
            category={project.category}
            title="Unified Canvas"
            subtitle="ETL module for enterprise data pipelines"
            tiles={[
              {
                label: "Role",
                value: isTodo(project.role) ? "Lead designer" : project.role,
              },
              {
                label: "Timeline",
                value: isTodo(project.timeline) ? "9 months" : project.timeline,
              },
              { label: "Outcome", value: "62% less debug time" },
            ]}
          />

          <ViewTransition
            name={`project-cover-${project.slug}`}
            share="cover-morph"
            default="none"
          >
            <AnimatedFeaturedPanel
              cover={project.cover}
              coverPlaceholder="Unified Canvas ETL — cover visual"
            >
              <div className="flex flex-col gap-4 md:gap-5">
                <EtlFade delay={0.08}>
                  <span className="inline-flex w-fit rounded-full border border-border bg-background/60 px-3 py-1 type-meta text-foreground-muted uppercase">
                    Enterprise · AI / ETL
                  </span>
                </EtlFade>
                <p className="text-h2 text-balance text-foreground">
                  One canvas for create, monitor, and debug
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
          id="etl-context"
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

              {ctxPersonas ? (
                <AnimatedListPanel
                  title={ctxPersonas.title ?? "Who I designed for"}
                  items={ctxPersonas.items}
                  columns={2}
                />
              ) : null}

              {ctxTension ? (
                <AnimatedCallout
                  title={ctxTension.title ?? "The tension"}
                  body={ctxTension.body}
                  accent
                  delay={0.1}
                />
              ) : null}
            </div>
        </CaseStudySection>

        <CaseStudySection
          id="etl-problem"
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

              {problemTools ? (
                <AnimatedChipRow items={problemTools.items} />
              ) : null}

              {problemParagraphs[1] ? (
                <Reveal rhythm="body">
                  <Prose>
                    <p>{problemParagraphs[1].text}</p>
                  </Prose>
                </Reveal>
              ) : null}

              {problemImage ? (
                <AnimatedSplitBlock
                  index={0}
                  visual={problemImage.image}
                  caption={problemImage.caption}
                  placeholderLabel={
                    isTodo(problemImage.image)
                      ? problemImage.image.__todo
                      : undefined
                  }
                >
                  {problemCallout ? (
                    <>
                      <p className="type-meta text-accent uppercase">
                        {problemCallout.title}
                      </p>
                      <p className="text-h3 text-balance text-foreground">
                        {problemCallout.body}
                      </p>
                    </>
                  ) : null}
                </AnimatedSplitBlock>
              ) : null}
            </div>
        </CaseStudySection>

        <CaseStudySection
          id="etl-process"
          index={process.index}
          label={process.label}
        >
            <AnimatedSectionIntro
              index={process.index}
              label={process.label}
              title={process.title}
            />
            <div className={caseStudySectionBodyClass}>
              <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
                <Reveal rhythm="body" className={caseStudyProseStackClass}>
                  {blocksOfType(process.blocks, "paragraph").map((p) => (
                    <Prose key={p.text.slice(0, 40)}>
                      <p>{p.text}</p>
                    </Prose>
                  ))}
                </Reveal>

                {processDiscovery ? (
                  <AnimatedPanel delay={0.08}>
                    <div className="flex h-full flex-col justify-between gap-5 p-6 md:gap-6 md:p-8 lg:p-10">
                      <p className="type-meta text-accent uppercase">
                        {processDiscovery.title}
                      </p>
                      <p className="text-h3 text-balance text-foreground">
                        {processDiscovery.body}
                      </p>
                    </div>
                  </AnimatedPanel>
                ) : null}
              </div>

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

              {processLearnings ? (
                <AnimatedListPanel
                  title="What I learned"
                  items={processLearnings.items}
                  ordered
                  accentIndex
                />
              ) : null}
            </div>
        </CaseStudySection>

        <CaseStudySection
          id="etl-system"
          index={system.index}
          label={system.label}
        >
            <AnimatedSectionIntro
              index={system.index}
              label={system.label}
              title={system.title}
            />
            <div className={caseStudySectionBodyLooseClass}>
              {systemFeatures.map((feature, i) =>
                feature.image ? (
                  <AnimatedSplitBlock
                    key={feature.title}
                    index={i}
                    flip={i % 2 === 1}
                    visual={feature.image.image}
                    caption={feature.image.caption}
                    placeholderLabel={
                      isTodo(feature.image.image)
                        ? feature.image.image.__todo
                        : feature.title
                    }
                  >
                    <h3 className="text-h2 text-foreground">{feature.title}</h3>
                    <Prose>
                      <p>{feature.body}</p>
                    </Prose>
                  </AnimatedSplitBlock>
                ) : (
                  <AnimatedPanel key={feature.title} delay={i * 0.05}>
                    <div className="p-6 md:p-8">
                      <h3 className="text-h3 text-foreground">{feature.title}</h3>
                      <Prose className="mt-4">
                        <p>{feature.body}</p>
                      </Prose>
                    </div>
                  </AnimatedPanel>
                )
              )}

              {systemTradeoffs.length > 0 ? (
                <div>
                  <Reveal rhythm="editorial">
                    <p className="type-meta mb-4 text-foreground-muted uppercase">
                      Trade-offs I had to make
                    </p>
                  </Reveal>
                  <div className="flex flex-col gap-4 md:gap-5">
                    {systemTradeoffs.map((item, i) => (
                      <AnimatedTradeoff
                        key={item.title}
                        title={item.title ?? ""}
                        body={item.body}
                        index={i}
                      />
                    ))}
                  </div>
                </div>
              ) : null}

              {systemSteps ? (
                <AnimatedEvolutionSteps steps={systemSteps.steps} />
              ) : null}

              {systemEvolutionImage ? (
                <AnimatedWideVisual
                  image={systemEvolutionImage.image}
                  caption={systemEvolutionImage.caption}
                  placeholderLabel={
                    isTodo(systemEvolutionImage.image)
                      ? systemEvolutionImage.image.__todo
                      : "Evolution visual"
                  }
                  delay={0.08}
                />
              ) : null}
            </div>
        </CaseStudySection>

        <CaseStudySection
          id="etl-outcome"
          index={outcome.index}
          label={outcome.label}
        >
            <AnimatedSectionIntro
              index={outcome.index}
              label={outcome.label}
              title={outcome.title}
            />
            <div className={caseStudySectionBodyLooseClass}>
              <div>
                <Reveal rhythm="editorial">
                  <p className="type-meta mb-4 text-foreground-muted uppercase">
                    Validation
                  </p>
                </Reveal>
                {outcomeValidationIntro ? (
                  <Reveal rhythm="body" className="mb-4">
                    <Prose>
                      <p>{outcomeValidationIntro.text}</p>
                    </Prose>
                  </Reveal>
                ) : null}
                {outcomeValidationList ? (
                  <AnimatedListPanel
                    title=""
                    items={outcomeValidationList.items}
                    variant="plain"
                  />
                ) : null}
              </div>

              {outcomeValidationImage ? (
                <AnimatedWideVisual
                  image={outcomeValidationImage.image}
                  caption={outcomeValidationImage.caption}
                  placeholderLabel={
                    isTodo(outcomeValidationImage.image)
                      ? outcomeValidationImage.image.__todo
                      : "Validation visual"
                  }
                />
              ) : null}

              {outcomeImpactList ? (
                <AnimatedListPanel
                  title="Impact — 3 months after launch, 40 engineers"
                  items={outcomeImpactList.items}
                  columns={2}
                />
              ) : null}

              {outcomeNext ? (
                <div>
                  <Reveal rhythm="editorial">
                    <p className="type-meta mb-4 text-foreground-muted uppercase">
                      What I&apos;d do next
                    </p>
                  </Reveal>
                  <AnimatedNextRow items={outcomeNext.items} />
                </div>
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
