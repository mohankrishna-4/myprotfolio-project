import { AnimatePresence, motion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { navItems, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function ResumeButton({ className }: { className?: string }) {
  const base =
    "inline-flex min-h-10 items-center justify-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300";
  if (profile.resumeUrl) {
    return (
      <a
        href={profile.resumeUrl}
        download
        className={cn(
          base,
          "bg-gradient-brand text-primary-foreground hover:scale-105 hover:brightness-110",
          className,
        )}
      >
        <Download className="size-4" />
        Resume
      </a>
    );
  }
  return (
    <span
      aria-disabled="true"
      title="Resume download coming soon"
      className={cn(
        base,
        "cursor-not-allowed border border-dashed border-border text-muted-foreground",
        className,
      )}
    >
      <Download className="size-4" />
      Resume
      <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] tracking-wide uppercase">
        Soon
      </span>
    </span>
  );
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string>("home");
  const pendingTarget = useRef<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // The section crossing the upper-middle band of the screen is the active one.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    for (const item of navItems) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-border bg-background/75 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8"
      >
        <a
          href="#home"
          className="flex shrink-0 items-center gap-2.5 rounded-full outline-hidden focus-visible:ring-3 focus-visible:ring-ring"
          aria-label={`${profile.name} — home`}
        >
          <span className="bg-gradient-brand flex size-9 items-center justify-center rounded-xl font-display text-sm font-bold text-primary-foreground">
            {profile.initials}
          </span>
          <span className="font-display text-base font-semibold text-foreground lg:hidden xl:inline">
            {profile.shortName}
          </span>
        </a>

        <ul className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active === item.id ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-3 py-2 text-sm font-medium outline-hidden transition-colors focus-visible:ring-3 focus-visible:ring-ring",
                  active === item.id
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {active === item.id ? (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-0 -z-10 rounded-full border border-primary/40 bg-primary/15"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                ) : null}
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <ResumeButton className="hidden sm:inline-flex" />
          <button
            type="button"
            className="inline-flex size-11 items-center justify-center rounded-full border border-border text-foreground outline-hidden focus-visible:ring-3 focus-visible:ring-ring lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      <AnimatePresence
        onExitComplete={() => {
          const id = pendingTarget.current;
          pendingTarget.current = null;
          if (id) document.getElementById(id)?.scrollIntoView();
        }}
      >
        {open ? (
          <motion.div
            id="mobile-menu"
            className="overflow-hidden border-t border-border lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <ul className="mx-auto flex max-w-6xl flex-col gap-1 px-5 py-4 sm:px-8">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(event) => {
                      // Closing the menu in the same tap cancels the browser's own jump,
                      // so the scroll runs once the menu has finished closing.
                      event.preventDefault();
                      pendingTarget.current = item.id;
                      setOpen(false);
                    }}
                    aria-current={active === item.id ? "true" : undefined}
                    className={cn(
                      "block rounded-xl px-4 py-3 text-base font-medium transition-colors",
                      active === item.id
                        ? "bg-primary/15 text-foreground"
                        : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                    )}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li className="pt-2 sm:hidden">
                <ResumeButton className="w-full" />
              </li>
            </ul>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
