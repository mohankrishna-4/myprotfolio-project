import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";

import { About } from "@/components/portfolio/About";
import { Achievements } from "@/components/portfolio/Achievements";
import { Certifications } from "@/components/portfolio/Certifications";
import { Contact } from "@/components/portfolio/Contact";
import { Education } from "@/components/portfolio/Education";
import { Footer } from "@/components/portfolio/Footer";
import { Hero } from "@/components/portfolio/Hero";
import { Navbar } from "@/components/portfolio/Navbar";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";

const title = "Uppalapati Mohan Krishna — Aspiring Software Developer";
const description =
  "Portfolio of Uppalapati Mohan Krishna, a B.Tech Information Technology student building practical applications with Python, Java, SQL and web technologies.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    // reducedMotion="user" drops movement for visitors who ask their device for less motion.
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-x-clip">
        <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
          <div className="grid-backdrop absolute inset-0" />
          <div className="blob-drift absolute -top-40 -left-32 size-[32rem] rounded-full bg-primary/20 blur-3xl" />
          <div className="blob-drift absolute top-1/3 -right-40 size-[28rem] rounded-full bg-cyan/10 blur-3xl" />
        </div>
        <Navbar />
        <main>
          <Hero />
          <About />
          <Education />
          <Skills />
          <Projects />
          <Certifications />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
