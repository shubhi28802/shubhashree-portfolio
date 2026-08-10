import Image from "next/image";

import { CaseStudyVisual } from "@/components/case-study/case-study-visual";
import { Reveal } from "@/components/motion/reveal";
import { Prose } from "@/components/ui/prose";
import { Rule } from "@/components/ui/rule";
import { TodoMarker } from "@/components/ui/todo-marker";
import { cn } from "@/lib/cn";
import { isTodo } from "@/lib/todo";
import type {
  CaseStudyBlock,
  ComparisonSide,
  MetricItem,
  MovementId,
  ProcessStep,
} from "@/types/content";

/**
 * Block renderers with reference-soft surfaces — stylish, not loud.
 */
export function CaseStudyBlockView({
  block,
  nested = false,
  movementId = "context",
}: {
  block: CaseStudyBlock;
  nested?: boolean;
  movementId?: MovementId;
}) {
  const body = renderBlock(block, nested, movementId);

  if (nested || block.type === "divider" || block.type === "todo") {
    return body;
  }

  return (
    <Reveal rhythm="body" amount={0.2}>
      {body}
    </Reveal>
  );
}

function renderBlock(
  block: CaseStudyBlock,
  nested: boolean,
  movementId: MovementId
): React.ReactNode {
  switch (block.type) {
    case "heading": {
      const Tag = block.level === 3 ? "h3" : "h2";
      return (
        <Tag
          className={cn(
            "text-foreground",
            block.level === 3 ? "text-h3" : "text-h2"
          )}
        >
          {block.text}
        </Tag>
      );
    }

    case "paragraph":
      return (
        <Prose>
          <p>{block.text}</p>
        </Prose>
      );

    case "image":
      return (
        <CaseStudyVisual
          image={block.image}
          caption={block.caption}
          width={block.width ?? "wide"}
          reveal={!nested}
          placeholderLabel={
            isTodo(block.image) ? block.image.__todo : "Visual"
          }
        />
      );

    case "imagePair":
      return (
        <figure className="w-full">
          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
            {block.images.map((image) => (
              <div
                key={image.src}
                className="relative overflow-hidden rounded-xl border border-border bg-background"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  sizes="(min-width: 1024px) 540px, 100vw"
                  className="h-auto w-full"
                />
              </div>
            ))}
          </div>
          {block.caption ? (
            <figcaption className="mt-3 type-meta text-foreground-muted">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );

    case "quote":
      return (
        <figure className="rounded-xl border border-border bg-background/50 px-5 py-5 md:px-6">
          <blockquote className="text-h3 text-foreground">
            <span className="type-editorial">“{block.text}”</span>
          </blockquote>
          <figcaption className="mt-4 type-meta text-foreground-muted">
            {block.attribution}
            <span aria-hidden className="px-2 text-border-strong">
              ·
            </span>
            {block.source}
          </figcaption>
        </figure>
      );

    case "list":
      return <StyledList block={block} movementId={movementId} />;

    case "metrics":
      return <MetricsGrid items={block.items} emphasize={movementId === "outcome"} />;

    case "callout":
      return (
        <aside className="rounded-xl border border-border bg-background/60 px-5 py-4 md:px-6 md:py-5">
          {block.title ? (
            <p className="type-meta mb-2 text-accent uppercase">{block.title}</p>
          ) : null}
          <p className="text-body text-foreground-secondary">{block.body}</p>
        </aside>
      );

    case "divider":
      return <Rule spacing="stack" />;

    case "processSteps":
      return <ProcessSteps steps={block.steps} />;

    case "comparison":
      return (
        <div className="grid w-full gap-3 md:grid-cols-2 md:gap-4">
          <ComparisonCard side={block.before} tone="before" />
          <ComparisonCard side={block.after} tone="after" />
        </div>
      );

    case "twoColumn":
      return (
        <div className="grid w-full gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col gap-4">
            {block.left.map((child, index) => (
              <CaseStudyBlockView
                key={`${child.type}-${index}`}
                block={child}
                nested
                movementId={movementId}
              />
            ))}
          </div>
          <div className="flex flex-col gap-4">
            {block.right.map((child, index) => (
              <CaseStudyBlockView
                key={`${child.type}-${index}`}
                block={child}
                nested
                movementId={movementId}
              />
            ))}
          </div>
        </div>
      );

    case "todo":
      return (
        <div className="flex flex-col gap-2 rounded-xl border border-dashed border-border-strong bg-background/40 p-5">
          <p className="type-meta text-foreground-muted uppercase">
            Content gap
          </p>
          <TodoMarker label={block.note} className="self-start" />
        </div>
      );

    default: {
      const _exhaustive: never = block;
      return _exhaustive;
    }
  }
}

function StyledList({
  block,
  movementId,
}: {
  block: Extract<CaseStudyBlock, { type: "list" }>;
  movementId: MovementId;
}) {
  const grid = movementId === "problem" || movementId === "context";

  return (
    <div className="flex w-full flex-col gap-3">
      {block.title ? (
        <p className="type-meta text-foreground-muted uppercase">
          {block.title}
        </p>
      ) : null}
      <ul
        className={cn(
          "grid gap-3",
          grid ? "sm:grid-cols-2" : "grid-cols-1"
        )}
      >
        {block.items.map((item, index) => (
          <li
            key={item}
            className="flex gap-3 rounded-xl border border-border bg-background/50 px-4 py-3.5"
          >
            <span
              aria-hidden
              className="type-meta shrink-0 tabular-nums text-foreground-muted"
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-body text-foreground-secondary">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MetricsGrid({
  items,
  emphasize = false,
}: {
  items: readonly MetricItem[];
  emphasize?: boolean;
}) {
  return (
    <dl
      className={cn(
        "grid w-full gap-3",
        emphasize
          ? "sm:grid-cols-2 lg:grid-cols-3"
          : items.length <= 3
            ? "sm:grid-cols-3"
            : "sm:grid-cols-2 lg:grid-cols-3"
      )}
    >
      {items.map((item, index) => (
        <Reveal
          key={`${item.label}-${item.value}`}
          as="div"
          rhythm="metrics"
          delay={index * 0.05}
          className={cn(
            "flex flex-col justify-between gap-3 rounded-xl border border-border bg-background/50 px-4 py-4",
            emphasize && "min-h-[7.5rem] md:px-5 md:py-5"
          )}
        >
          <dt className="type-meta text-foreground-muted uppercase">
            {item.label}
          </dt>
          <dd
            className={cn(
              "font-medium tracking-tight text-foreground tabular-nums",
              emphasize
                ? "text-[clamp(1.5rem,1.1rem+1.6vw,2.25rem)] leading-none"
                : "text-[1.375rem] leading-none"
            )}
          >
            {item.value}
          </dd>
          {item.note ? (
            <p className="text-[0.8125rem] leading-snug text-foreground-secondary">
              {item.note}
            </p>
          ) : null}
        </Reveal>
      ))}
    </dl>
  );
}

function ProcessSteps({ steps }: { steps: readonly ProcessStep[] }) {
  return (
    <ol className="flex flex-col gap-3">
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="grid grid-cols-[auto_1fr] gap-4 rounded-xl border border-border bg-background/50 px-4 py-4 md:gap-5 md:px-5"
        >
          <span
            aria-hidden
            className="type-meta pt-0.5 tabular-nums text-foreground-muted"
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <div className="flex flex-col gap-1.5">
            <p className="text-[1rem] font-medium tracking-tight text-foreground">
              {step.title}
            </p>
            <p className="text-body-sm text-foreground-secondary">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function ComparisonCard({
  side,
  tone,
}: {
  side: ComparisonSide;
  tone: "before" | "after";
}) {
  const after = tone === "after";

  return (
    <div
      className={cn(
        "flex flex-col gap-3 rounded-xl border px-4 py-4 md:px-5 md:py-5",
        after
          ? "border-accent/35 bg-[color-mix(in_oklab,var(--accent)_6%,var(--background))]"
          : "border-border bg-background/50"
      )}
    >
      <p className="type-meta uppercase text-foreground-muted">
        {after ? "After" : "Before"}
      </p>
      <p className="text-[0.9375rem] font-medium tracking-tight text-foreground">
        {side.label}
      </p>
      {side.image ? (
        <div className="relative overflow-hidden rounded-lg border border-border">
          <Image
            src={side.image.src}
            alt={side.image.alt}
            width={side.image.width}
            height={side.image.height}
            sizes="(min-width: 1024px) 540px, 100vw"
            className="h-auto w-full"
          />
        </div>
      ) : null}
      <p className="text-body-sm text-foreground-secondary">{side.body}</p>
    </div>
  );
}
