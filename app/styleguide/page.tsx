import { notFound } from "next/navigation";

import { ThemeToggle } from "@/components/theme/theme-toggle";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Meta } from "@/components/ui/meta";
import { Rule } from "@/components/ui/rule";
import { SectionHeader } from "@/components/ui/section-header";

/**
 * TEMPORARY — internal review harness. Not product UI, and 404s in production.
 *
 * Every primitive is rendered twice, in nested `data-theme` panels, so both
 * themes can be compared without toggling. This works because the semantic
 * tokens are declared on `[data-theme]` selectors rather than only on `:root`,
 * so a nested panel re-declares the whole palette for its own subtree.
 *
 * Hover, active and focus are live: hover the controls and tab through them.
 * `npm run capture:styleguide` records those states from a real browser.
 */

const typeScale = [
  { token: "text-display", className: "text-display", sample: "Display" },
  { token: "text-h1", className: "text-h1", sample: "Heading one" },
  { token: "text-h2", className: "text-h2", sample: "Heading two" },
  { token: "text-h3", className: "text-h3", sample: "Heading three" },
  {
    token: "text-body-lg",
    className: "text-body-lg",
    sample: "Body large — lead paragraphs and standfirst copy.",
  },
  {
    token: "text-body",
    className: "text-body",
    sample: "Body — the default measure for running text.",
  },
  {
    token: "text-body-sm",
    className: "text-body-sm",
    sample: "Body small — captions and secondary descriptions.",
  },
];

const surfaceTokens = [
  "bg-background",
  "bg-surface",
  "bg-surface-elevated",
  "bg-accent",
  "bg-accent-hover",
];

const textTokens = [
  { name: "--foreground", className: "text-foreground", ratio: "16.3–17.8:1" },
  {
    name: "--foreground-secondary",
    className: "text-foreground-secondary",
    ratio: "6.9–7.5:1",
  },
  {
    name: "--foreground-muted",
    className: "text-foreground-muted",
    ratio: "5.1:1",
  },
  { name: "--accent", className: "text-accent", ratio: "5.0–5.7:1" },
];

const caseStudyMeta = [
  { label: "Role", value: "Product Designer" },
  { label: "Timeline", value: "TODO" },
  { label: "Team", value: "TODO" },
  { label: "Platform", value: "TODO" },
] as const;

export default function StyleguidePage() {
  if (process.env.NODE_ENV === "production") notFound();

  return (
    <main className="mx-auto w-full max-w-content px-gutter py-stack">
      <header className="flex flex-col gap-element border-b border-border pb-stack">
        <Eyebrow index="00">Internal · Phase 3</Eyebrow>
        <h1 className="text-h1 text-foreground">Primitives</h1>
        <p className="max-w-measure text-body-lg text-foreground-secondary">
          Every reusable primitive, rendered in both themes side by side. This
          route is a review harness, not a portfolio page, and is not available
          in production.
        </p>
        <div className="flex flex-wrap items-center gap-element pt-tight">
          <ThemeToggle />
          <p className="type-meta text-foreground-muted">
            Changes the page shell. The paired panels below stay fixed.
          </p>
        </div>
      </header>

      <Section
        title="Type scale"
        note="Fluid between a 390px and a 1440px viewport."
      >
        <div className="flex flex-col gap-stack">
          {typeScale.map((entry) => (
            <div key={entry.token} className="flex flex-col gap-tight">
              <p className="type-meta text-foreground-muted">{entry.token}</p>
              <p className={`${entry.className} text-foreground`}>
                {entry.sample}
              </p>
            </div>
          ))}
          <div className="flex flex-col gap-tight">
            <p className="type-meta text-foreground-muted">type-editorial</p>
            <p className="text-h2 text-foreground">
              Systems that are{" "}
              <span className="type-editorial text-accent">legible</span> under
              load
            </p>
          </div>
        </div>
      </Section>

      <Section title="Colour" note="Ratios measured against --background.">
        <ThemePair>
          <div className="flex flex-col gap-element">
            <div className="grid grid-cols-5 gap-2">
              {surfaceTokens.map((token) => (
                <div key={token} className="flex flex-col gap-1.5">
                  <div
                    className={`h-12 rounded-xs border border-border ${token}`}
                  />
                  <p className="type-meta truncate text-foreground-muted">
                    {token.replace("bg-", "")}
                  </p>
                </div>
              ))}
            </div>
            <ul className="flex flex-col gap-1.5">
              {textTokens.map((token) => (
                <li
                  key={token.name}
                  className="flex flex-wrap items-baseline justify-between gap-2"
                >
                  <span className={`text-body-sm ${token.className}`}>
                    The quick brown fox
                  </span>
                  <span className="type-meta text-foreground-muted">
                    {token.ratio}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </ThemePair>
      </Section>

      <Section
        title="Eyebrow"
        note="Mono, uppercase, muted. Never accented — §6.1 reserves ember for state."
      >
        <ThemePair>
          <div className="flex flex-col gap-element">
            <Eyebrow index="01">Selected work</Eyebrow>
            <Eyebrow>Design systems</Eyebrow>
          </div>
        </ThemePair>
      </Section>

      <Section title="Rule" note="One hairline. Spacing is a prop, not a margin utility.">
        <ThemePair>
          <div>
            <p className="text-body-sm text-foreground-secondary">Above</p>
            <Rule spacing="element" />
            <p className="text-body-sm text-foreground-secondary">Below</p>
          </div>
        </ThemePair>
      </Section>

      <Section
        title="Badge"
        note="Status marker. No border, low weight. Accent tone is for one genuine state per view."
      >
        <ThemePair>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>AI</Badge>
            <Badge>Enterprise</Badge>
            <Badge>2025</Badge>
            <Badge tone="accent">Featured</Badge>
          </div>
        </ThemePair>
      </Section>

      <Section
        title="Chip"
        note="Taxonomy. Static chips are inert text; filter chips are real buttons with aria-pressed and a 44px target."
      >
        <ThemePair>
          <div className="flex flex-col gap-element">
            <div className="flex flex-wrap items-center gap-2">
              <Chip>Design systems</Chip>
              <Chip>AI/ML</Chip>
              <Chip>Data visualisation</Chip>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Chip pressed>Selected</Chip>
              <Chip pressed={false}>Unselected</Chip>
            </div>
          </div>
        </ThemePair>
      </Section>

      <Section
        title="Button"
        note="Three variants, two sizes. Hover changes colour; press scales 2% via Framer, which reduced motion removes."
      >
        <ThemePair>
          <div className="flex flex-col gap-element">
            {(["primary", "secondary", "ghost"] as const).map((variant) => (
              <div key={variant} className="flex flex-col gap-2">
                <p className="type-meta text-foreground-muted">{variant}</p>
                <div className="flex flex-wrap items-center gap-2">
                  <Button variant={variant}>Get in touch</Button>
                  <Button variant={variant} size="lg">
                    Large
                  </Button>
                  <Button variant={variant} disabled>
                    Disabled
                  </Button>
                </div>
              </div>
            ))}
            <div className="flex flex-col gap-2">
              <p className="type-meta text-foreground-muted">as a link</p>
              <Button href="/work">View work</Button>
            </div>
          </div>
        </ThemePair>
      </Section>

      <Section
        title="Arrow link"
        note="Only the arrow moves, by 4px. The label stays put so the resting state is the readable one."
      >
        <ThemePair>
          <div className="flex flex-col items-start gap-2">
            <ArrowLink href="/work">View all work</ArrowLink>
            <ArrowLink href="/work/mobius">Read the case study</ArrowLink>
            <ArrowLink href="https://example.com" external direction="up-right">
              LinkedIn
            </ArrowLink>
            <ArrowLink href="/work" direction="left">
              Back to work
            </ArrowLink>
          </div>
        </ThemePair>
      </Section>

      <Section
        title="Meta"
        note="Description list. Inline for a quiet line under a title; stacked for a case-study header."
      >
        <ThemePair>
          <div className="flex flex-col gap-element">
            <Meta
              items={[
                { label: "Year", value: "2025" },
                { label: "Role", value: "Product Designer" },
                { label: "Category", value: ["AI", "Enterprise"] },
              ]}
            />
            <Meta items={caseStudyMeta} layout="stack" />
          </div>
        </ThemePair>
      </Section>

      <Section
        title="Section header"
        note="Index and label, title, one supporting line, optional action."
      >
        <ThemePair>
          <SectionHeader
            index="02"
            eyebrow="Selected work"
            title="Four systems, in depth"
            description="A short supporting line that explains what the section contains, capped at the reading measure."
            action={<ArrowLink href="/work">View all</ArrowLink>}
          />
        </ThemePair>
      </Section>

      <Section
        title="Card"
        note="Surface, border, radius. Interactive cards shift border and surface and lift by one pixel."
      >
        <ThemePair>
          <div className="grid gap-element sm:grid-cols-2">
            <Card>
              <div className="flex flex-col gap-tight">
                <Eyebrow>Static</Eyebrow>
                <p className="text-h3 text-foreground">Supporting content</p>
                <p className="text-body-sm text-foreground-secondary">
                  No hover, no link. Used for experience entries and quiet
                  panels.
                </p>
              </div>
            </Card>
            <Card interactive>
              <div className="flex flex-col gap-tight">
                <div className="flex items-center justify-between gap-2">
                  <Eyebrow>Interactive</Eyebrow>
                  <Badge>2025</Badge>
                </div>
                <p className="text-h3 text-foreground">Project preview</p>
                <p className="text-body-sm text-foreground-secondary">
                  Hover me. The card is a surface, not a button — a link inside
                  carries the action.
                </p>
                <Meta
                  items={[
                    { label: "Role", value: "Product Designer" },
                    { label: "Year", value: "2025" },
                  ]}
                  className="pt-tight"
                />
              </div>
            </Card>
          </div>
        </ThemePair>
      </Section>

      <Section
        title="Focus and keyboard"
        note="Tab through every control above and below. Each must show a 2px ring at 2px offset, including on the ember fill."
      >
        <ThemePair>
          <div className="flex flex-wrap items-center gap-element">
            <Button>Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Chip pressed={false}>Filter</Chip>
            <ArrowLink href="/work">Arrow link</ArrowLink>
          </div>
        </ThemePair>
      </Section>
    </main>
  );
}

/**
 * Renders the same children under both themes. The nested `data-theme` panel
 * re-declares the palette for its subtree, so no state or toggling is involved.
 */
function ThemePair({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid gap-element lg:grid-cols-2">
      {(["dark", "light"] as const).map((theme) => (
        <div
          key={theme}
          data-theme={theme}
          className="flex flex-col gap-element rounded-md border border-border bg-background p-element"
        >
          <p className="type-meta text-foreground-muted uppercase">{theme}</p>
          {children}
        </div>
      ))}
    </div>
  );
}

function Section({
  title,
  note,
  children,
}: {
  title: string;
  note?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-element border-b border-border py-stack last:border-b-0">
      <div className="flex flex-col gap-tight">
        <h2 className="text-h3 text-foreground">{title}</h2>
        {note ? (
          <p className="max-w-measure text-body-sm text-foreground-muted">
            {note}
          </p>
        ) : null}
      </div>
      {children}
    </section>
  );
}
