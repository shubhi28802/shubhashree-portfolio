import Link from "next/link";

import { Reveal } from "@/components/motion/reveal";
import { Chip } from "@/components/ui/chip";
import { Eyebrow } from "@/components/ui/eyebrow";
import { TodoMarker } from "@/components/ui/todo-marker";
import type { ExperienceEntry } from "@/content/experience";
import { experienceDetailFields } from "@/content/experience";
import { getProject } from "@/content/projects";
import { isTodo } from "@/lib/todo";

/**
 * Empty timeline: one structural slot so the layout is reviewable without
 * inventing employers. Impossible to mistake for a filled-in CV.
 */
export function ExperienceEmpty() {
  return (
    <Reveal>
      <div className="border-t border-border">
        <div className="flex flex-col gap-element border-b border-border py-stack">
          <Eyebrow index="01">Entry</Eyebrow>
          <dl className="grid gap-element sm:grid-cols-2 lg:grid-cols-3">
            {experienceDetailFields.map((field) => (
              <div key={field} className="flex flex-col gap-2">
                <dt className="type-meta text-foreground-muted uppercase">
                  {field}
                </dt>
                <dd>
                  <TodoMarker label={field} />
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Reveal>
  );
}

/**
 * One career entry. Metrics render only when supplied — never as filler.
 */
export function ExperienceItem({ entry }: { entry: ExperienceEntry }) {
  return (
    <Reveal y={16} amount={0.2}>
      <article className="grid gap-stack border-t border-border py-stack lg:grid-cols-[minmax(0,0.35fr)_minmax(0,1fr)] lg:gap-section">
        <header className="flex flex-col gap-element lg:sticky lg:top-24 lg:self-start">
          <Eyebrow index={entry.index}>{entry.period}</Eyebrow>
          <h2 className="text-h2 text-foreground">{entry.role}</h2>
          <p className="text-body-lg text-foreground-secondary">
            {entry.company}
          </p>
          {isTodo(entry.location) ? null : (
            <p className="type-meta text-foreground-muted uppercase">
              {entry.location}
            </p>
          )}
        </header>

        <div className="flex flex-col gap-stack">
          {isTodo(entry.description) ? (
            <TodoMarker label="Description" className="self-start" />
          ) : (
            <p className="max-w-measure text-body text-foreground-secondary">
              {entry.description}
            </p>
          )}

          {isTodo(entry.responsibilities) ? null : (
            <div className="flex flex-col gap-tight">
              <h3 className="type-meta text-foreground-muted uppercase">
                Key contributions
              </h3>
              <ul className="flex max-w-measure list-disc flex-col gap-2 pl-5 text-body text-foreground-secondary marker:text-foreground-muted">
                {entry.responsibilities.map((item) => (
                  <li key={item} className="pl-1">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {isTodo(entry.impact) ? null : (
            <div className="flex flex-col gap-tight">
              <h3 className="type-meta text-foreground-muted uppercase">
                Impact
              </h3>
              <ul className="flex max-w-measure list-disc flex-col gap-2 pl-5 text-body text-foreground-secondary marker:text-foreground-muted">
                {entry.impact.map((item) => (
                  <li key={item} className="pl-1">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {isTodo(entry.metrics) || entry.metrics.length === 0 ? null : (
            <dl className="grid gap-element sm:grid-cols-2 lg:grid-cols-3">
              {entry.metrics.map((metric) => (
                <div
                  key={`${metric.label}-${metric.value}`}
                  className="flex flex-col gap-2 border-t border-border pt-element"
                >
                  <dt className="type-meta text-foreground-muted uppercase">
                    {metric.label}
                  </dt>
                  <dd className="font-mono text-h3 tabular-nums tracking-tight text-foreground">
                    {metric.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {isTodo(entry.projects) || entry.projects.length === 0 ? null : (
            <div className="flex flex-col gap-tight">
              <h3 className="type-meta text-foreground-muted uppercase">
                Related work
              </h3>
              <ul className="flex flex-wrap gap-2">
                {entry.projects.map((slug) => {
                  const project = getProject(slug);
                  if (!project) return null;
                  return (
                    <li key={slug}>
                      <Link
                        href={`/work/${project.slug}`}
                        className="inline-flex min-h-11 items-center"
                      >
                        <Chip>{project.title}</Chip>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </article>
    </Reveal>
  );
}
