import { motion } from "motion/react";
import { CalendarDays, GraduationCap } from "lucide-react";

import { education } from "@/data/portfolio";

import { Reveal, SectionHeading } from "./motion-helpers";
import { Badge, Section } from "./ui";

export function Education() {
  return (
    <Section id="education" className="bg-card/40">
      <SectionHeading title="Education" subtitle="Academic Journey" />
      <div className="relative mx-auto max-w-3xl">
        <motion.span
          aria-hidden
          className="bg-gradient-brand absolute top-2 bottom-2 left-5 w-px origin-top sm:left-6"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
        <ol className="space-y-8">
          {education.map((item, i) => (
            <li key={item.institution} className="relative pl-14 sm:pl-20">
              <span className="absolute top-5 left-0 flex size-10 items-center justify-center rounded-full border border-primary/50 bg-background text-cyan sm:size-12">
                <GraduationCap className="size-5" />
              </span>
              <Reveal delay={i * 0.1} className="glass-card lift p-6">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge>
                    <CalendarDays className="mr-1.5 size-3" />
                    {item.duration}
                  </Badge>
                  {item.status ? (
                    <Badge className="border-cyan/40 bg-cyan/10 text-cyan">{item.status}</Badge>
                  ) : null}
                </div>
                <h3 className="mt-4 text-xl font-semibold text-foreground">{item.institution}</h3>
                <p className="mt-1 text-base text-primary-soft">{item.qualification}</p>
                {item.detail ? (
                  <p className="mt-1 text-sm text-muted-foreground">
                    Specialization: {item.detail}
                  </p>
                ) : null}
                <p className="mt-4 text-sm text-muted-foreground">
                  {item.scoreLabel}:{" "}
                  <span className="font-display text-lg font-semibold text-foreground">
                    {item.score}
                  </span>
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
