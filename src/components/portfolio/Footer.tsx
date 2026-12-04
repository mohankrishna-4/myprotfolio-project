import { ArrowUp } from "lucide-react";

import { navItems, profile } from "@/data/portfolio";

import { SocialLinks } from "./ui";

export function Footer() {
  return (
    <footer className="border-t border-border px-5 py-12 sm:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-8">
        <nav aria-label="Footer">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="text-sm text-muted-foreground transition-colors hover:text-cyan"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <SocialLinks />
        <div className="flex w-full flex-col items-center justify-between gap-5 border-t border-border pt-8 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="text-sm font-medium text-foreground">
              Designed &amp; Built by {profile.name}
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              © {new Date().getFullYear()} {profile.name}. All rights reserved.
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card/50 px-5 py-2 text-sm font-medium text-foreground outline-hidden transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 focus-visible:ring-3 focus-visible:ring-ring"
          >
            <ArrowUp className="size-4" />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  );
}
