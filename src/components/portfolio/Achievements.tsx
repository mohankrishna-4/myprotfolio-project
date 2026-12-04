import { ExternalLink, Star } from "lucide-react";

import { achievements } from "@/data/portfolio";

import { CountUp, Reveal, SectionHeading } from "./motion-helpers";
import { Badge, Section, btnSmall } from "./ui";

export function Achievements() {
  return (
    <Section id="achievements" className="bg-card/40">
      <SectionHeading
        title="Coding Achievements"
        subtitle="Consistency, Practice, and Continuous Improvement"
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((item, i) => (
          <Reveal key={item.platform} delay={i * 0.08} className="h-full">
            <article className="glass-card lift flex h-full flex-col p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-cyan">
                  <item.icon className="size-5" />
                </span>
                <h3 className="text-lg font-semibold text-foreground">{item.platform}</h3>
              </div>

              {item.count ? (
                <p className="mt-6">
                  <span className="text-gradient font-display text-5xl font-bold">
                    <CountUp value={item.count.value} suffix={item.count.suffix} />
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">
                    {item.count.unit}
                  </span>
                </p>
              ) : null}

              {item.stars ? (
                <p
                  className="mt-3 flex gap-1"
                  role="img"
                  aria-label={`${item.stars} out of 5 stars`}
                >
                  {Array.from({ length: 5 }, (_, s) => (
                    <Star
                      key={s}
                      className={
                        s < (item.stars ?? 0)
                          ? "size-5 fill-cyan text-cyan"
                          : "size-5 text-muted-foreground/40"
                      }
                    />
                  ))}
                </p>
              ) : null}

              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                {item.description}
              </p>
              <ul className="mt-auto flex flex-wrap gap-2 pt-5">
                {item.tags.map((tag) => (
                  <li key={tag}>
                    <Badge>{tag}</Badge>
                  </li>
                ))}
              </ul>
              {item.profileUrl ? (
                <a
                  href={item.profileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`${btnSmall} mt-5 self-start`}
                >
                  <ExternalLink className="size-4" />
                  View Profile
                </a>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
