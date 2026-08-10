"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { CaseStudyVisual } from "@/components/case-study/case-study-visual";
import { RailNavAnchor } from "@/components/layout/nav-item";
import { ImageReveal } from "@/components/motion/image-reveal";
import { Magnetic } from "@/components/motion/magnetic";
import { Parallax } from "@/components/motion/parallax";
import { RevealGroup } from "@/components/motion/reveal-group";
import { TextReveal } from "@/components/motion/text-reveal";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/cn";
import type { HeadlineToken } from "@/lib/tokens";
import { distance, duration, easing, transition } from "@/lib/motion";
import type { Provided } from "@/lib/todo";
import { DESKTOP, useMediaQuery } from "@/lib/use-media-query";
import type { ImageRef } from "@/types/content";

/* ------------------------------------------------------------------ gate */

export function useMotionGate() {
  const framerReduce = useReducedMotion();
  const mediaReduce = useMediaQuery("(prefers-reduced-motion: reduce)");
  return {
    reduced: Boolean(framerReduce) || mediaReduce,
    finePointer: useMediaQuery("(pointer: fine)"),
    desktop: useMediaQuery(DESKTOP),
  };
}

/* ------------------------------------------------------------------ scroll */

export function EtlScrollProgress() {
  const { reduced } = useMotionGate();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(useTransform(scrollYProgress, [0, 1], [0, 1]), {
    stiffness: 120,
    damping: 28,
    mass: 0.4,
  });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-40 h-px origin-left bg-accent"
      style={{ scaleX }}
    />
  );
}

/* ------------------------------------------------------------------ TOC + reading layout */

type TocEntry = { id: string; index: string; label: string };

const TocContext = createContext<{
  register: (entry: TocEntry, node: HTMLElement | null) => void;
} | null>(null);

const TocStateContext = createContext<{
  entries: TocEntry[];
  active: string | null;
}>({ entries: [], active: null });

export function CaseStudyTocProvider({ children }: { children: ReactNode }) {
  const entriesRef = useRef(new Map<string, { entry: TocEntry; node: HTMLElement }>());
  const [entries, setEntries] = useState<TocEntry[]>([]);
  const [active, setActive] = useState<string | null>(null);
  const { reduced, desktop } = useMotionGate();

  const register = useCallback((entry: TocEntry, node: HTMLElement | null) => {
    if (!node) {
      entriesRef.current.delete(entry.id);
    } else {
      entriesRef.current.set(entry.id, { entry, node });
    }

    const next = [...entriesRef.current.values()]
      .sort((a, b) => a.entry.index.localeCompare(b.entry.index))
      .map(({ entry: e }) => e);

    setEntries((prev) => {
      if (
        prev.length === next.length &&
        prev.every((item, index) => item.id === next[index]?.id)
      ) {
        return prev;
      }
      return next;
    });
  }, []);

  const tocContextValue = useMemo(() => ({ register }), [register]);

  useEffect(() => {
    if (reduced || !desktop || entries.length === 0) return;

    const observer = new IntersectionObserver(
      (records) => {
        const visible = records
          .filter((r) => r.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActive(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.5, 0.75] }
    );

    for (const { node } of entriesRef.current.values()) {
      observer.observe(node);
    }

    return () => observer.disconnect();
  }, [reduced, desktop, entries]);

  return (
    <TocContext.Provider value={tocContextValue}>
      <TocStateContext.Provider value={{ entries, active }}>
        {children}
      </TocStateContext.Provider>
    </TocContext.Provider>
  );
}

/** @deprecated */
export const EtlSectionNavProvider = CaseStudyTocProvider;

function CaseStudyTableOfContents() {
  const { entries, active } = useContext(TocStateContext);

  if (entries.length === 0) return null;

  return (
    <aside className="hidden border-r border-border lg:block">
      <nav
        aria-label="On this page"
        className="sticky top-16 flex max-h-[calc(100dvh-4rem)] flex-col gap-5 overflow-y-auto px-3 py-5"
      >
        <div className="flex flex-col gap-0.5">
          <h2 className="type-meta mb-1 px-2.5 text-foreground-muted">
            On this page
          </h2>
          {entries.map((entry) => (
            <RailNavAnchor
              key={entry.id}
              href={`#${entry.id}`}
              index={entry.index}
              label={entry.label}
              isActive={active === entry.id}
              indicatorId="case-study-toc"
            />
          ))}
        </div>
      </nav>
    </aside>
  );
}

/* ------------------------------------------------------------------ reading rhythm */

/** Space between hero intro and first section body block. */
export const caseStudySectionBodyClass =
  "mt-10 flex flex-col gap-10 md:mt-12 md:gap-12";

/** Space for sections with dense media / blocks. */
export const caseStudySectionBodyLooseClass =
  "mt-10 flex flex-col gap-12 md:mt-12 md:gap-14";

/** Hero + featured panel stack. */
export const caseStudyHeroStackClass =
  "flex flex-col gap-10 md:gap-12";

/** Paragraph stacks inside a section. */
export const caseStudyProseStackClass =
  "flex flex-col gap-6 md:gap-7";

export function CaseStudyReadingShell({ children }: { children: ReactNode }) {
  const { entries } = useContext(TocStateContext);
  const { reduced, desktop } = useMotionGate();
  const showToc = desktop && !reduced && entries.length > 0;

  return (
    <div
      className={cn(
        showToc &&
          "lg:grid lg:grid-cols-[var(--spacing-rail-compact)_1fr] xl:grid-cols-[var(--spacing-rail)_1fr]"
      )}
    >
      {showToc ? <CaseStudyTableOfContents /> : null}
      <div className="min-w-0">
        <div className="mx-auto w-full max-w-content px-gutter pb-16 pt-8 md:pb-24 md:pt-12">
          <div className="flex flex-col gap-12 md:gap-16 lg:gap-20">{children}</div>
        </div>
      </div>
    </div>
  );
}

export function CaseStudySection({
  id,
  index,
  label,
  className,
  children,
}: {
  id: string;
  index: string;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const register = useContext(TocContext)?.register;
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    register?.({ id, index, label }, ref.current);
    return () => register?.({ id, index, label }, null);
  }, [register, id, index, label]);

  return (
    <section
      id={id}
      ref={ref}
      className={cn(
        "scroll-mt-24 border-t border-border pt-12 md:pt-16 lg:pt-20",
        className
      )}
    >
      {children}
    </section>
  );
}

/** @deprecated Use CaseStudySection */
export function EtlSection({
  id,
  index,
  label,
  className,
  children,
}: {
  id: string;
  index?: string;
  label?: string;
  className?: string;
  children: ReactNode;
}) {
  if (index && label) {
    return (
      <CaseStudySection id={id} index={index} label={label} className={className}>
        {children}
      </CaseStudySection>
    );
  }

  return (
    <section id={id} className={className}>
      {children}
    </section>
  );
}

/* ------------------------------------------------------------------ mount fade */

export function EtlFade({
  delay = 0,
  className,
  children,
}: {
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const { reduced } = useMotionGate();
  const [ready, setReady] = useState(reduced);

  useEffect(() => {
    if (reduced) return;
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, [reduced]);

  if (reduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance.slide }}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: distance.slide }}
      transition={{
        duration: duration.slow,
        ease: easing.entrance,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ hero */

export function CaseStudyHeroTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  const { reduced } = useMotionGate();
  const [ready, setReady] = useState(reduced);

  useEffect(() => {
    if (reduced) return;
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, [reduced]);

  const tokens: HeadlineToken[] = title.split(" ").map((word) => ({ text: word }));

  return (
    <div className="flex flex-col gap-4 md:gap-5">
      <h1 className="max-w-[14ch] text-display text-foreground">
        {ready ? (
          <TextReveal tokens={tokens} delay={0.04} step={0.06} />
        ) : (
          <span className="opacity-0">{title}</span>
        )}
      </h1>
      <EtlFade delay={0.28}>
        <p className="max-w-[28ch] text-h3 text-balance text-foreground-secondary">
          {subtitle}
        </p>
      </EtlFade>
    </div>
  );
}

/** Ref 4 — statement + action tiles only; intro copy lives in the featured panel. */
export function CaseStudyPageHero({
  index,
  category,
  title,
  subtitle,
  tiles,
}: {
  index: string;
  category: string;
  title: string;
  subtitle: string;
  tiles: readonly { label: string; value: string }[];
}) {
  return (
    <div className="flex flex-col gap-6 md:gap-8">
      <div className="flex flex-col gap-4 md:gap-5">
        <EtlFade delay={0}>
          <Eyebrow index={index}>{category}</Eyebrow>
        </EtlFade>
        <CaseStudyHeroTitle title={title} subtitle={subtitle} />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:items-stretch sm:gap-4">
        {tiles.map((tile, i) => (
          <EtlActionTile
            key={tile.label}
            label={tile.label}
            value={tile.value}
            delay={0.24 + i * 0.06}
          />
        ))}
      </div>
    </div>
  );
}

/** @deprecated Use CaseStudyHeroTitle */
export function EtlHeroTitle() {
  return (
    <CaseStudyHeroTitle title="Unified Canvas" subtitle="ETL module" />
  );
}

export function EtlActionTile({
  label,
  value,
  delay = 0,
}: {
  label: string;
  value: string;
  delay?: number;
}) {
  const { reduced } = useMotionGate();

  const tile = (
    <motion.div
      className="group flex h-full min-h-[4.75rem] w-full flex-col gap-1.5 rounded-xl border border-border bg-surface px-4 py-3.5 md:min-h-[5rem] md:px-5 md:py-4"
      whileHover={
        reduced
          ? undefined
          : {
              y: -2,
              borderColor: "color-mix(in oklab, var(--accent) 35%, var(--border))",
            }
      }
      transition={transition.hover}
    >
      <p className="type-meta text-foreground-muted uppercase">{label}</p>
      <p className="text-[0.875rem] font-medium leading-snug tracking-tight text-pretty text-foreground [transition-property:color] [transition-duration:var(--duration-hover)] [transition-timing-function:var(--ease-standard)] group-hover:text-accent md:text-[0.9375rem]">
        {value}
      </p>
    </motion.div>
  );

  return (
    <EtlFade delay={delay} className="h-full">
      {reduced ? (
        tile
      ) : (
        <Magnetic strength={5} className="flex h-full w-full">
          {tile}
        </Magnetic>
      )}
    </EtlFade>
  );
}

/* ------------------------------------------------------------------ sections */

export function AnimatedSectionIntro({
  index,
  label,
  title,
}: {
  index: string;
  label: string;
  title: string;
}) {
  const { reduced } = useMotionGate();

  if (reduced) {
    return (
      <div className="flex flex-col gap-3 border-b border-border pb-6 md:gap-4 md:pb-8">
        <Eyebrow index={index}>{label}</Eyebrow>
        <h2 className="text-h1 max-w-[20ch] text-balance text-foreground">
          {title}
        </h2>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3 border-b border-border pb-6 md:gap-4 md:pb-8">
      <motion.div
        data-reveal
        initial={{ opacity: 0, y: distance.rise }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={transition.editorial}
      >
        <Eyebrow index={index}>{label}</Eyebrow>
      </motion.div>
      <motion.h2
        className="text-h1 max-w-[20ch] text-balance text-foreground"
        data-reveal
        initial={{ opacity: 0, y: distance.rise }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ ...transition.editorial, delay: 0.08 }}
      >
        {title}
      </motion.h2>
      <motion.div
        className="h-px w-full origin-left bg-accent/60"
        aria-hidden
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ ...transition.slow, delay: 0.18 }}
      />
    </div>
  );
}

export function AnimatedPanel({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { reduced } = useMotionGate();

  if (reduced) {
    return (
      <div
        className={cn(
          "overflow-hidden rounded-2xl border border-border bg-surface",
          className
        )}
      >
        {children}
      </div>
    );
  }

  return (
    <motion.div
      data-reveal
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-surface",
        className
      )}
      initial={{ opacity: 0, y: distance.rise }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ ...transition.reveal, delay }}
      whileHover={{
        borderColor: "color-mix(in oklab, var(--accent) 18%, var(--border))",
      }}
    >
      {children}
    </motion.div>
  );
}

export function AnimatedCallout({
  title,
  body,
  accent = false,
  delay = 0,
}: {
  title: string;
  body: string;
  accent?: boolean;
  delay?: number;
}) {
  const { reduced } = useMotionGate();

  const styles = accent
    ? "border-accent/30 bg-[color-mix(in_oklab,var(--accent)_6%,var(--surface))]"
    : "border-border bg-background/40";

  if (reduced) {
    return (
      <aside className={cn("rounded-xl border px-6 py-5 md:px-8 md:py-6", styles)}>
        <p
          className={cn(
            "type-meta mb-3 uppercase",
            accent ? "text-accent" : "text-foreground-muted"
          )}
        >
          {title}
        </p>
        <p className="text-body text-foreground-secondary">{body}</p>
      </aside>
    );
  }

  return (
    <motion.aside
      data-reveal
      className={cn("rounded-xl border px-6 py-5 md:px-8 md:py-6", styles)}
      initial={{ opacity: 0, y: distance.rise, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ ...transition.reveal, delay }}
    >
      <motion.p
        className={cn(
          "type-meta mb-3 uppercase",
          accent ? "text-accent" : "text-foreground-muted"
        )}
        initial={{ opacity: 0, x: -6 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ ...transition.standard, delay: delay + 0.06 }}
      >
        {title}
      </motion.p>
      <p className="text-body text-foreground-secondary">{body}</p>
    </motion.aside>
  );
}

export function AnimatedChipRow({
  items,
  className,
}: {
  items: readonly string[];
  className?: string;
}) {
  return (
    <AnimatedPanel className={className}>
      <RevealGroup
        as="div"
        className="flex flex-wrap gap-2.5 p-6 md:gap-3 md:p-8"
        step={0.05}
        y={10}
      >
        {items.map((item) => (
          <motion.span
            key={item}
            className="inline-flex items-center rounded-full border border-border bg-background/60 px-4 py-2 text-[0.8125rem] text-foreground-secondary"
            whileHover={{
              scale: 1.03,
              borderColor: "color-mix(in oklab, var(--accent) 30%, var(--border))",
              color: "var(--foreground)",
            }}
            transition={transition.hover}
          >
            {item}
          </motion.span>
        ))}
      </RevealGroup>
    </AnimatedPanel>
  );
}

export function AnimatedSplitBlock({
  visual,
  caption,
  children,
  flip = false,
  placeholderLabel,
  index = 0,
}: {
  visual: Provided<ImageRef>;
  caption?: string;
  children: ReactNode;
  flip?: boolean;
  placeholderLabel?: string;
  index?: number;
}) {
  const { reduced } = useMotionGate();
  const slide = flip ? distance.slide : -distance.slide;

  const visualCell = (
    <div
      className={cn(
        "border-border p-3 md:p-4 lg:border-r",
        flip && "lg:order-2 lg:border-r-0 lg:border-l"
      )}
    >
      <Parallax offset={10}>
        <ImageReveal delay={index * 0.04}>
          <CaseStudyVisual
            image={visual}
            caption={caption}
            width="full"
            placeholderLabel={placeholderLabel}
            className="!px-0"
          />
        </ImageReveal>
      </Parallax>
    </div>
  );

  const copyCell = (
    <motion.div
      className={cn(
        "flex flex-col justify-center gap-4 p-6 md:p-8 lg:p-10",
        flip && "lg:order-1"
      )}
      initial={reduced ? false : { opacity: 0, x: slide }}
      whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ ...transition.reveal, delay: 0.1 }}
    >
      {children}
    </motion.div>
  );

  return (
    <AnimatedPanel delay={index * 0.05}>
      <div className="grid lg:grid-cols-2 lg:items-stretch">
        {visualCell}
        {copyCell}
      </div>
    </AnimatedPanel>
  );
}

export function AnimatedListPanel({
  title,
  items,
  ordered = false,
  columns = 1,
  accentIndex = false,
  variant = "cards",
}: {
  title: string;
  items: readonly string[];
  ordered?: boolean;
  columns?: 1 | 2;
  accentIndex?: boolean;
  variant?: "cards" | "plain";
}) {
  const ListTag = ordered ? "ol" : "ul";

  return (
    <AnimatedPanel>
      <div className="p-6 md:p-8">
        {title ? (
          <p className="type-meta mb-5 text-foreground-muted uppercase">
            {title}
          </p>
        ) : null}
        <RevealGroup
          as={ListTag}
          className={cn(
            "flex flex-col gap-4 md:gap-5",
            columns === 2 && "sm:grid sm:grid-cols-2 sm:gap-x-6"
          )}
          step={0.07}
          y={12}
        >
          {items.map((item, i) => (
            <li
              key={item}
              className={cn(
                ordered
                  ? "grid grid-cols-[auto_1fr] gap-4 rounded-xl border border-border bg-background/40 px-5 py-5"
                  : variant === "plain"
                    ? "border-t border-border pt-5 text-body text-foreground-secondary first:border-t-0 first:pt-0"
                    : "rounded-xl border border-border bg-background/40 px-5 py-4 text-body text-foreground-secondary"
              )}
            >
              {ordered ? (
                <>
                  <span
                    className={cn(
                      "type-meta tabular-nums",
                      accentIndex ? "text-accent" : "text-foreground-muted"
                    )}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-body text-foreground-secondary">
                    {item}
                  </span>
                </>
              ) : columns === 2 ? (
                <>
                  <span className="type-meta mr-2 text-accent">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {item}
                </>
              ) : (
                item
              )}
            </li>
          ))}
        </RevealGroup>
      </div>
    </AnimatedPanel>
  );
}

export function AnimatedEvolutionSteps({
  steps,
}: {
  steps: readonly { title: string; body: string }[];
}) {
  return (
    <AnimatedPanel>
      <div className="p-6 md:p-8">
        <p className="type-meta mb-5 text-foreground-muted uppercase">
          How the design evolved
        </p>
        <RevealGroup as="ol" className="flex flex-col gap-4 md:gap-5" step={0.08} y={12}>
          {steps.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[auto_1fr] gap-5 border-t border-border pt-5 first:border-t-0 first:pt-0"
            >
              <span className="type-meta tabular-nums text-foreground-muted">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <p className="font-medium text-foreground">{step.title}</p>
                <p className="mt-2 text-body-sm text-foreground-secondary">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </RevealGroup>
      </div>
    </AnimatedPanel>
  );
}

export function AnimatedFeaturedPanel({
  cover,
  coverPlaceholder = "Case study cover",
  children,
}: {
  cover: Provided<ImageRef>;
  coverPlaceholder?: string;
  children: ReactNode;
}) {
  const { reduced } = useMotionGate();

  return (
    <motion.div
      data-reveal
      className="overflow-hidden rounded-2xl border border-border bg-surface"
      initial={reduced ? false : { opacity: 0, y: 24 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={transition.editorial}
    >
      <div className="grid lg:grid-cols-[1.05fr_0.95fr] lg:items-stretch">
        <div className="border-border p-4 md:p-5 lg:border-r">
          <Parallax offset={14}>
            <ImageReveal>
              <CaseStudyVisual
                image={cover}
                width="full"
                priority
                placeholderLabel={coverPlaceholder}
                className="!px-0"
              />
            </ImageReveal>
          </Parallax>
        </div>
        <motion.div
          className="flex flex-col justify-between gap-5 p-6 md:gap-6 md:p-8 lg:p-10"
          initial={reduced ? false : { opacity: 0, x: distance.slide }}
          whileInView={reduced ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ ...transition.reveal, delay: 0.12 }}
        >
          {children}
        </motion.div>
      </div>
    </motion.div>
  );
}

export function AnimatedWideVisual({
  image,
  caption,
  placeholderLabel,
  delay = 0,
}: {
  image: Provided<ImageRef>;
  caption?: string;
  placeholderLabel?: string;
  delay?: number;
}) {
  return (
    <Parallax offset={12}>
      <ImageReveal delay={delay}>
        <CaseStudyVisual
          image={image}
          caption={caption}
          width="wide"
          placeholderLabel={placeholderLabel}
        />
      </ImageReveal>
    </Parallax>
  );
}

export function AnimatedTradeoff({
  title,
  body,
  index,
}: {
  title: string;
  body: string;
  index: number;
}) {
  const { reduced } = useMotionGate();

  if (reduced) {
    return (
      <aside className="rounded-xl border border-border bg-background/40 px-6 py-5 md:px-8 md:py-6">
        <p className="mb-2 font-medium text-foreground">{title}</p>
        <p className="text-body text-foreground-secondary">{body}</p>
      </aside>
    );
  }

  return (
    <motion.aside
      data-reveal
      className="rounded-xl border border-border bg-background/40 px-6 py-5 md:px-8 md:py-6"
      initial={{ opacity: 0, x: index % 2 === 0 ? -distance.slide : distance.slide }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ ...transition.reveal, delay: index * 0.08 }}
      whileHover={{
        borderColor: "color-mix(in oklab, var(--accent) 22%, var(--border))",
      }}
    >
      <p className="mb-2 font-medium text-foreground">{title}</p>
      <p className="text-body text-foreground-secondary">{body}</p>
    </motion.aside>
  );
}

export function AnimatedNextRow({ items }: { items: readonly string[] }) {
  return (
    <RevealGroup className="flex flex-col gap-3 md:gap-4" step={0.08} y={10}>
      {items.map((item) => (
        <motion.div
          key={item}
          className="flex items-start justify-between gap-5 rounded-xl border border-border bg-surface px-5 py-4 md:px-6 md:py-5"
          whileHover={{
            x: 4,
            borderColor: "color-mix(in oklab, var(--accent) 25%, var(--border))",
          }}
          transition={transition.hover}
        >
          <span className="text-body text-foreground-secondary">{item}</span>
          <span aria-hidden className="type-meta text-foreground-muted">
            ··
          </span>
        </motion.div>
      ))}
    </RevealGroup>
  );
}
