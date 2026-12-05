import { aboutParagraphs, highlights, interests, profile } from "@/data/portfolio";

import { Reveal, SectionHeading } from "./motion-helpers";
import { Avatar, Section } from "./ui";

export function About() {
  return (
    <Section id="about">
      <SectionHeading title="About Me" subtitle="Get to Know Me" />
      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        <Reveal className="space-y-5 text-base leading-relaxed text-muted-foreground">
          <div className="flex items-center gap-5">
            <span className="bg-gradient-brand shadow-glow shrink-0 rounded-2xl p-0.5">
              <Avatar
                alt={`Portrait of ${profile.name}`}
                className="size-28 rounded-[calc(var(--radius-2xl)-2px)] text-2xl sm:size-36"
              />
            </span>
            <div className="min-w-0">
              <p className="font-display text-xl font-semibold text-foreground">{profile.name}</p>
              <p className="mt-1 text-sm text-primary-soft">{profile.roles[0]}</p>
            </div>
          </div>
          {aboutParagraphs.map((p, i) => (
            <p key={i} className={i === 0 ? "text-lg text-foreground" : undefined}>
              {p}
            </p>
          ))}
        </Reveal>

        <div className="space-y-8">
          <ul className="grid grid-cols-2 gap-4">
            {highlights.map((h, i) => (
              <li key={h.label}>
                <Reveal delay={i * 0.08} className="glass-card lift h-full p-5">
                  <p className="text-gradient font-display text-2xl font-bold sm:text-3xl">
                    {h.value}
                  </p>
                  <p className="mt-2 text-sm text-muted-foreground">{h.label}</p>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="glass-card p-6">
            <h3 className="text-lg font-semibold text-foreground">Personal Interests</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {interests.map((item) => (
                <li key={item.label} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-cyan">
                    <item.icon className="size-4" />
                  </span>
                  {item.label}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
