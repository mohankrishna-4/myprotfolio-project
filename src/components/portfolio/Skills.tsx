import { skillGroups } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { Reveal, SectionHeading } from "./motion-helpers";
import { Section } from "./ui";

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading title="Technical Skills" subtitle="Technologies and Tools I Work With" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={(i % 3) * 0.08} className="glass-card h-full p-6">
            <h3 className="text-lg font-semibold text-foreground">{group.title}</h3>
            <ul className="mt-5 flex flex-wrap gap-3">
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border py-2.5 pr-4 pl-2.5 transition-all duration-300 hover:-translate-y-0.5",
                    skill.highlight
                      ? "border-primary/60 bg-primary/15 shadow-glow"
                      : "border-border bg-background/40 hover:border-primary/50 hover:shadow-glow",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-lg",
                      skill.highlight
                        ? "bg-gradient-brand text-primary-foreground"
                        : "bg-secondary text-cyan",
                    )}
                  >
                    <skill.icon className="size-4.5" />
                  </span>
                  <span className="text-sm font-medium text-foreground">
                    {skill.name}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
