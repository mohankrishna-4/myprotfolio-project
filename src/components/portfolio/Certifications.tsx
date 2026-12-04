import { Award, ExternalLink } from "lucide-react";

import { certifications } from "@/data/portfolio";

import { Reveal, SectionHeading } from "./motion-helpers";
import { Section, btnSmall } from "./ui";

export function Certifications() {
  return (
    <Section id="certifications">
      <SectionHeading title="Certifications" subtitle="Professional Learning and Certifications" />
      <div className="grid gap-6 md:grid-cols-2">
        {certifications.map((cert, i) => (
          <Reveal key={cert.name} delay={i * 0.1} className="h-full">
            <article className="glass-card lift relative flex h-full flex-col overflow-hidden p-7">
              <span
                aria-hidden
                className="bg-gradient-brand absolute inset-x-0 top-0 h-1 opacity-80"
              />
              <div className="flex items-start justify-between gap-4">
                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl border border-primary/40 bg-primary/15 text-cyan">
                  <cert.icon className="size-7" />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan/40 bg-cyan/10 px-3 py-1 text-xs font-medium text-cyan">
                  <Award className="size-3.5" />
                  Certified
                </span>
              </div>
              <p className="mt-6 text-xs font-medium tracking-[0.18em] text-muted-foreground uppercase">
                {cert.issuer}
              </p>
              <h3 className="mt-2 text-xl font-semibold text-foreground">{cert.name}</h3>
              <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                {cert.description}
              </p>
              {cert.certificateUrl ? (
                <a
                  href={cert.certificateUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`${btnSmall} mt-6 self-start`}
                >
                  <ExternalLink className="size-4" />
                  View Certificate
                </a>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
