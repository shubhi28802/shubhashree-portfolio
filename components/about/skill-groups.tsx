import { Reveal } from "@/components/motion/reveal";
import { Chip } from "@/components/ui/chip";
import { SectionHeader } from "@/components/ui/section-header";
import type { SkillGroup, ToolGroup } from "@/content/skills";

export function SkillGroups({
  index,
  eyebrow,
  title,
  support,
  groups,
}: {
  index: string;
  eyebrow: string;
  title: string;
  support: string;
  groups: readonly SkillGroup[];
}) {
  return (
    <section className="flex flex-col gap-stack">
      <Reveal>
        <SectionHeader
          index={index}
          eyebrow={eyebrow}
          title={title}
          description={support}
        />
      </Reveal>

      <div className="grid gap-stack md:grid-cols-2">
        {groups.map((group, i) => (
          <Reveal key={group.id} delay={0.04 * i} y={0}>
            <div className="flex flex-col gap-element border-t border-border pt-element">
              <h3 className="type-meta text-foreground-muted uppercase">
                {group.label}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Chip>{item}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function ToolGroups({
  index,
  eyebrow,
  title,
  support,
  groups,
}: {
  index: string;
  eyebrow: string;
  title: string;
  support: string;
  groups: readonly ToolGroup[];
}) {
  return (
    <section className="flex flex-col gap-stack">
      <Reveal>
        <SectionHeader
          index={index}
          eyebrow={eyebrow}
          title={title}
          description={support}
        />
      </Reveal>

      <div className="flex flex-col border-t border-border">
        {groups.map((group, i) => (
          <Reveal key={group.id} delay={0.03 * i} y={0}>
            <div className="grid gap-element border-b border-border py-element sm:grid-cols-[12rem_1fr] sm:items-center">
              <h3 className="type-meta text-foreground-muted uppercase">
                {group.label}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item}>
                    <Chip>{item}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
