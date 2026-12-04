import { motion, useScroll, useTransform, type Variants } from "motion/react";
import { ArrowRight, Send } from "lucide-react";

import { floatingTech, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { SocialLinks, btnOutline, btnPrimary } from "./ui";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
};
const rise: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.21, 0.6, 0.35, 1] } },
};
const pop: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

// Where each floating chip sits around the code card.
const chipSpots = [
  "left-0 top-2 sm:-left-6",
  "right-0 top-10 sm:-right-6",
  "left-2 bottom-24 sm:-left-10",
  "right-1 bottom-10 sm:-right-8",
  "left-1/4 -top-6",
  "right-1/4 -bottom-5",
];

function CodeCard() {
  return (
    <div className="glass-card relative overflow-hidden">
      <div className="flex items-center gap-2 border-b border-border px-4 py-3">
        <span className="size-3 rounded-full bg-destructive/80" />
        <span className="size-3 rounded-full bg-primary-soft/70" />
        <span className="size-3 rounded-full bg-cyan/80" />
        <span className="ml-3 truncate text-xs text-muted-foreground">developer.py</span>
      </div>
      <pre
        aria-hidden
        className="overflow-x-auto p-5 font-mono text-[12px] leading-7 text-muted-foreground sm:p-6 sm:text-sm"
      >
        <code>
          <span className="text-primary-soft">class</span>{" "}
          <span className="text-cyan">Developer</span>:{"\n"}
          {"    "}name = <span className="text-foreground">"Mohan Krishna"</span>
          {"\n"}
          {"    "}degree = <span className="text-foreground">"B.Tech IT, 2027"</span>
          {"\n"}
          {"    "}languages = [<span className="text-foreground">"Python"</span>,{" "}
          <span className="text-foreground">"Java"</span>,{" "}
          <span className="text-foreground">"SQL"</span>]{"\n\n"}
          {"    "}
          <span className="text-primary-soft">def</span> <span className="text-cyan">build</span>
          (self):{"\n"}
          {"        "}
          <span className="text-primary-soft">return</span>{" "}
          <span className="text-foreground">"practical solutions"</span>
        </code>
      </pre>
      <div className="flex items-center gap-3 border-t border-border px-5 py-4">
        <span className="bg-gradient-brand flex size-11 shrink-0 items-center justify-center rounded-full font-display text-sm font-bold text-primary-foreground">
          {profile.initials}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-foreground">{profile.name}</p>
          <p className="truncate text-xs text-muted-foreground">{profile.roles[0]}</p>
        </div>
      </div>
    </div>
  );
}

export function Hero() {
  const { scrollY } = useScroll();
  const glowY = useTransform(scrollY, [0, 700], [0, 120]);
  const visualY = useTransform(scrollY, [0, 700], [0, -50]);

  return (
    <section
      id="home"
      className="relative flex min-h-[min(100svh,58rem)] items-center overflow-x-clip px-5 pt-28 pb-20 sm:px-8"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.p
            variants={rise}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground backdrop-blur-sm"
          >
            <span className="size-2 rounded-full bg-cyan" />
            B.Tech Information Technology · Class of 2027
          </motion.p>
          <motion.h1
            variants={rise}
            className="text-4xl leading-[1.08] font-bold text-foreground sm:text-5xl md:text-6xl"
          >
            Uppalapati <span className="text-gradient">Mohan Krishna</span>
          </motion.h1>
          <motion.ul variants={rise} className="mt-6 flex flex-col gap-x-3 gap-y-2 md:flex-row md:flex-wrap">
            {profile.roles.map((role, i) => (
              <li
                key={role}
                className="flex items-center gap-3 font-display text-base font-medium text-primary-soft sm:text-lg"
              >
                {role}
                {i < profile.roles.length - 1 ? (
                  <span aria-hidden className="hidden text-muted-foreground/50 md:inline">
                    |
                  </span>
                ) : null}
              </li>
            ))}
          </motion.ul>
          <motion.p
            variants={rise}
            className="mt-6 border-l-2 border-cyan pl-4 text-lg font-medium text-foreground italic"
          >
            “{profile.tagline}”
          </motion.p>
          <motion.p
            variants={rise}
            className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground"
          >
            {profile.intro}
          </motion.p>
          <motion.div variants={pop} className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className={btnPrimary}>
              Explore My Projects
              <ArrowRight className="size-4" />
            </a>
            <a href="#contact" className={btnOutline}>
              <Send className="size-4" />
              Contact Me
            </a>
          </motion.div>
          <motion.div variants={rise} className="mt-9">
            <SocialLinks />
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mx-auto w-full max-w-md px-2 py-8 sm:px-6"
          style={{ y: visualY }}
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
        >
          <motion.div
            aria-hidden
            style={{ y: glowY }}
            className="bg-gradient-brand blob-drift absolute inset-6 -z-10 rounded-full opacity-35 blur-3xl"
          />
          <CodeCard />
          {floatingTech.map((tech, i) => (
            <motion.div
              key={tech.label}
              className={cn("absolute", chipSpots[i] ?? "")}
              animate={{ y: [0, -10, 0] }}
              transition={{
                duration: 4 + (i % 3),
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.4,
              }}
            >
              <span className="flex items-center gap-2 rounded-full border border-border bg-card/90 px-3 py-1.5 text-xs font-medium text-foreground shadow-lg backdrop-blur-md">
                <tech.icon className="size-4 text-cyan" />
                {tech.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
