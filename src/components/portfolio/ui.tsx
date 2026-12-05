import type { ReactNode } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { Mail } from "lucide-react";

import { profile, type Icon } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const focus =
  "outline-hidden focus-visible:ring-3 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export const btnBase = cn(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold transition-all duration-300",
  focus,
);
export const btnPrimary = cn(
  btnBase,
  "bg-gradient-brand text-primary-foreground shadow-glow hover:scale-[1.04] hover:brightness-110",
);
export const btnOutline = cn(
  btnBase,
  "border border-border bg-card/50 text-foreground backdrop-blur-sm hover:scale-[1.04] hover:border-primary/60 hover:bg-secondary",
);
export const btnSmall = cn(
  "inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-border bg-card/50 px-4 py-2 text-sm font-medium text-foreground transition-all duration-300 hover:border-primary/60 hover:bg-secondary",
  focus,
);

export function Section({
  id,
  children,
  className,
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={cn("relative px-5 py-20 sm:px-8 md:py-28", className)}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary-soft",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** A real link when the address exists; otherwise a clearly inactive "coming soon" chip. */
export function LinkOrSoon({
  href,
  label,
  icon: IconCmp,
  className,
}: {
  href: string | null;
  label: string;
  icon: Icon;
  className?: string;
}) {
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={cn(btnSmall, className)}>
        <IconCmp className="size-4" />
        {label}
      </a>
    );
  }
  return (
    <span
      aria-disabled="true"
      title={`${label} link coming soon`}
      className={cn(
        "inline-flex min-h-10 cursor-not-allowed items-center justify-center gap-2 rounded-full border border-dashed border-border px-4 py-2 text-sm font-medium text-muted-foreground",
        className,
      )}
    >
      <IconCmp className="size-4" />
      {label}
      <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] tracking-wide uppercase">
        Soon
      </span>
    </span>
  );
}

const socialClass = cn(
  "inline-flex size-11 items-center justify-center rounded-full border border-border bg-card/50 text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary/60 hover:text-cyan",
  focus,
);

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("flex items-center gap-3", className)}>
      <li>
        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
          aria-label="LinkedIn profile"
          className={socialClass}
        >
          <FaLinkedinIn className="size-4" />
        </a>
      </li>
      <li>
        {profile.github ? (
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub profile"
            className={socialClass}
          >
            <FaGithub className="size-4" />
          </a>
        ) : (
          <span
            role="img"
            aria-label="GitHub profile coming soon"
            title="GitHub profile coming soon"
            className="inline-flex size-11 cursor-not-allowed items-center justify-center rounded-full border border-dashed border-border text-muted-foreground/60"
          >
            <FaGithub className="size-4" />
          </span>
        )}
      </li>
      <li>
        <a href={`mailto:${profile.email}`} aria-label="Send an email" className={socialClass}>
          <Mail className="size-4" />
        </a>
      </li>
    </ul>
  );
}

/** Profile photo when one is provided; otherwise the initials on the brand gradient. */
export function Avatar({
  className,
  eager,
  alt = "",
}: {
  className?: string;
  eager?: boolean;
  alt?: string;
}) {
  return profile.photoUrl ? (
    <img
      src={profile.photoUrl}
      alt={alt}
      width={640}
      height={640}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={cn("shrink-0 bg-secondary object-cover", className)}
    />
  ) : (
    <span
      aria-hidden={alt ? undefined : true}
      className={cn(
        "bg-gradient-brand flex shrink-0 items-center justify-center font-display font-bold text-primary-foreground",
        className,
      )}
    >
      {profile.initials}
    </span>
  );
}
