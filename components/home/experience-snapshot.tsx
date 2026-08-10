import { Container } from "@/components/layout/container";
import { Reveal } from "@/components/motion/reveal";
import { RevealGroup } from "@/components/motion/reveal-group";
import { ArrowLink } from "@/components/ui/arrow-link";
import { SectionHeader } from "@/components/ui/section-header";
import { TodoMarker } from "@/components/ui/todo-marker";
import { experience } from "@/content/home";
import { experienceEntries, experienceFields } from "@/content/experience";

/**
 * No role, company or period has been supplied, so none is written.
 *
 * Rather than three plausible-looking rows, the empty state shows the shape the
 * data will take once. It is reviewable as a layout and impossible to mistake
 * for a filled-in CV.
 */
function EmptyState() {
  return (
    <div className="border-t border-border">
      <div className="grid gap-element border-b border-border py-element sm:grid-cols-4">
        {experienceFields.map((field) => (
          <div key={field} className="flex flex-col gap-2">
            <dt className="type-meta text-foreground-muted uppercase">
              {field}
            </dt>
            <dd>
              <TodoMarker label={field} />
            </dd>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ExperienceSnapshot() {
  return (
    <Container as="section" className="flex flex-col gap-stack pt-section pb-0">
      <Reveal>
        <SectionHeader
          index={experience.index}
          eyebrow={experience.eyebrow}
          title={experience.title}
          action={
            <ArrowLink href="/experience">{experience.action}</ArrowLink>
          }
        />
      </Reveal>

      {experienceEntries.length === 0 ? (
        <Reveal>
          <dl>
            <EmptyState />
          </dl>
        </Reveal>
      ) : (
        <RevealGroup as="ol" className="flex flex-col border-t border-border">
          {experienceEntries.map((entry) => (
            <div
              key={entry.id}
              className="grid gap-tight border-b border-border py-element sm:grid-cols-4 sm:gap-element"
            >
              <h3 className="text-h3 text-foreground">{entry.role}</h3>
              <p className="text-body text-foreground-secondary">
                {entry.company}
              </p>
              <p className="type-meta text-foreground-muted uppercase">
                {entry.period}
              </p>
              <p className="text-body-sm text-foreground-secondary">
                {entry.focus}
              </p>
            </div>
          ))}
        </RevealGroup>
      )}
    </Container>
  );
}
