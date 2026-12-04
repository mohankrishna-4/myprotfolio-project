import { Check, Droplet, ExternalLink, Search } from "lucide-react";
import { FaGithub } from "react-icons/fa6";

import { projects, type Project } from "@/data/portfolio";

import { Reveal, SectionHeading } from "./motion-helpers";
import { Badge, LinkOrSoon, Section } from "./ui";

/** Drawn illustrations of each project, used until real screenshots are provided. */
function BloodDonationArt() {
  return (
    <div className="flex h-full flex-col gap-3 p-5">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
          <Droplet className="size-4 fill-destructive text-destructive" />
          Blood Donation
        </span>
        <span className="rounded-full bg-destructive/20 px-2.5 py-1 text-[10px] font-medium text-destructive">
          Request blood
        </span>
      </div>
      <div className="grid flex-1 grid-cols-[1.2fr_1fr] gap-3">
        <div className="space-y-2 rounded-xl border border-border bg-background/60 p-3">
          <p className="text-[11px] font-medium text-foreground">Donor registration</p>
          <div className="h-5 rounded-md bg-secondary" />
          <div className="h-5 rounded-md bg-secondary" />
          <div className="flex gap-2">
            <div className="h-5 flex-1 rounded-md bg-secondary" />
            <div className="h-5 w-10 rounded-md bg-destructive/30" />
          </div>
          <div className="h-6 rounded-md bg-destructive/80" />
        </div>
        <div className="grid grid-cols-2 gap-2">
          {["A+", "B+", "O+", "AB+"].map((g) => (
            <div
              key={g}
              className="flex items-center justify-center rounded-xl border border-destructive/30 bg-destructive/10 font-display text-sm font-bold text-destructive"
            >
              {g}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StudentResultsArt() {
  const rows = [
    { w: "w-16", pass: true },
    { w: "w-20", pass: true },
    { w: "w-14", pass: false },
    { w: "w-18", pass: true },
  ];
  return (
    <div className="flex h-full flex-col gap-3 p-5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-semibold text-foreground">Student Results</span>
        <span className="flex h-7 flex-1 items-center gap-2 rounded-md border border-border bg-background/60 px-2 text-[10px] text-muted-foreground">
          <Search className="size-3" />
          Search records
        </span>
      </div>
      <div className="flex-1 overflow-hidden rounded-xl border border-border bg-background/60">
        <div className="grid grid-cols-[1.4fr_1fr_1fr_auto] gap-2 border-b border-border px-3 py-2 text-[10px] font-medium text-muted-foreground uppercase">
          <span>Student</span>
          <span>Total</span>
          <span>%</span>
          <span>Status</span>
        </div>
        {rows.map((row, i) => (
          <div
            key={i}
            className="grid grid-cols-[1.4fr_1fr_1fr_auto] items-center gap-2 border-b border-border/60 px-3 py-2 last:border-b-0"
          >
            <span className={`h-2.5 rounded-full bg-secondary ${row.w}`} />
            <span className="h-2.5 w-8 rounded-full bg-secondary" />
            <span className="h-2.5 w-7 rounded-full bg-secondary" />
            <span
              className={
                row.pass
                  ? "rounded-full bg-cyan/15 px-2 py-0.5 text-[10px] font-medium text-cyan"
                  : "rounded-full bg-destructive/15 px-2 py-0.5 text-[10px] font-medium text-destructive"
              }
            >
              {row.pass ? "Pass" : "Fail"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal delay={index * 0.12} className="h-full">
      <article className="glass-card lift group flex h-full flex-col overflow-hidden">
        <div
          aria-hidden
          className="relative aspect-[16/9] overflow-hidden border-b border-border bg-linear-to-br from-secondary to-background"
        >
          <div className="h-full transition-transform duration-500 group-hover:scale-105">
            {project.id === "blood-donation" ? <BloodDonationArt /> : <StudentResultsArt />}
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <h3 className="text-2xl font-semibold text-foreground">{project.title}</h3>
          <p className="mt-3 text-base leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
            {project.technologies.map((tech) => (
              <li key={tech}>
                <Badge>{tech}</Badge>
              </li>
            ))}
          </ul>
          <h4 className="mt-6 text-sm font-semibold tracking-wide text-foreground uppercase">
            Key features
          </h4>
          <ul className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className="mt-0.5 size-4 shrink-0 text-cyan" />
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-auto flex flex-wrap gap-3 pt-7">
            <LinkOrSoon href={project.liveUrl} label="View Project" icon={ExternalLink} />
            <LinkOrSoon href={project.githubUrl} label="GitHub" icon={FaGithub} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <Section id="projects" className="bg-card/40">
      <SectionHeading title="Featured Projects" subtitle="Things I Have Built" />
      <div className="grid gap-8 lg:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </Section>
  );
}
