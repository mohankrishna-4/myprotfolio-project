import { Mail, Phone, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";

import { profile } from "@/data/portfolio";
import {
  buildMailto,
  validateContact,
  type ContactErrors,
  type ContactField,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

import { Reveal, SectionHeading } from "./motion-helpers";
import { Section, SocialLinks, btnPrimary } from "./ui";

const empty: Record<ContactField, string> = { name: "", email: "", subject: "", message: "" };

const fields: { id: ContactField; label: string; type: string; autoComplete: string }[] = [
  { id: "name", label: "Full Name", type: "text", autoComplete: "name" },
  { id: "email", label: "Email Address", type: "email", autoComplete: "email" },
  { id: "subject", label: "Subject", type: "text", autoComplete: "off" },
];

const inputClass =
  "w-full rounded-xl border border-input bg-background/60 px-4 py-3 text-base text-foreground outline-hidden transition-colors placeholder:text-muted-foreground/60 focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-ring/40 aria-invalid:border-destructive";

export function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<"idle" | "invalid" | "drafted">("idle");

  const update = (field: ContactField, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    setErrors((e) => {
      const next = { ...e };
      delete next[field];
      return next;
    });
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateContact(values);
    if (!result.ok) {
      setErrors(result.errors);
      setStatus("invalid");
      return;
    }
    setErrors({});
    setStatus("drafted");
    // No sending service is connected yet, so the visitor's own email app sends the message.
    window.location.href = buildMailto(profile.email, result.values);
  };

  return (
    <Section id="contact">
      <SectionHeading
        title="Let's Connect"
        subtitle="Have an opportunity or project in mind? Let's connect and discuss."
      />
      <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <Reveal className="space-y-4">
          <a
            href={`mailto:${profile.email}`}
            className="glass-card lift grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 p-5"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-primary/15 text-cyan">
              <Mail className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-muted-foreground">Email</span>
              <span className="block truncate text-base font-medium text-foreground">
                {profile.email}
              </span>
            </span>
          </a>
          <a
            href={profile.phoneHref}
            className="glass-card lift grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 p-5"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-primary/15 text-cyan">
              <Phone className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-muted-foreground">Phone</span>
              <span className="block truncate text-base font-medium text-foreground">
                {profile.phone}
              </span>
            </span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="glass-card lift grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 p-5"
          >
            <span className="flex size-12 items-center justify-center rounded-xl bg-primary/15 text-cyan">
              <FaLinkedinIn className="size-5" />
            </span>
            <span className="min-w-0">
              <span className="block text-sm text-muted-foreground">LinkedIn</span>
              <span className="block truncate text-base font-medium text-foreground">
                linkedin.com/in/mohankrishna57
              </span>
            </span>
          </a>
          {profile.github ? (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="glass-card lift grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 p-5"
            >
              <span className="flex size-12 items-center justify-center rounded-xl bg-primary/15 text-cyan">
                <FaGithub className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted-foreground">GitHub</span>
                <span className="block truncate text-base font-medium text-foreground">
                  {profile.github.replace(/^https?:\/\//, "")}
                </span>
              </span>
            </a>
          ) : (
            <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl border border-dashed border-border p-5">
              <span className="flex size-12 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
                <FaGithub className="size-5" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm text-muted-foreground">GitHub</span>
                <span className="block text-base font-medium text-muted-foreground">
                  Profile link coming soon
                </span>
              </span>
            </div>
          )}
          <SocialLinks className="pt-3" />
        </Reveal>

        <Reveal delay={0.1}>
          <form onSubmit={onSubmit} noValidate className="glass-card space-y-5 p-6 sm:p-8">
            <div className="grid gap-5 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.id} className={field.id === "subject" ? "sm:col-span-2" : undefined}>
                  <label
                    htmlFor={`contact-${field.id}`}
                    className="mb-2 block text-sm font-medium text-foreground"
                  >
                    {field.label}
                  </label>
                  <input
                    id={`contact-${field.id}`}
                    name={field.id}
                    type={field.type}
                    autoComplete={field.autoComplete}
                    required
                    value={values[field.id]}
                    onChange={(e) => update(field.id, e.target.value)}
                    aria-invalid={errors[field.id] ? true : undefined}
                    aria-describedby={errors[field.id] ? `contact-${field.id}-error` : undefined}
                    className={inputClass}
                  />
                  {errors[field.id] ? (
                    <p id={`contact-${field.id}-error`} className="mt-2 text-sm text-destructive">
                      {errors[field.id]}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block text-sm font-medium text-foreground"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={6}
                required
                value={values.message}
                onChange={(e) => update("message", e.target.value)}
                aria-invalid={errors.message ? true : undefined}
                aria-describedby={errors.message ? "contact-message-error" : undefined}
                className={cn(inputClass, "resize-y")}
              />
              {errors.message ? (
                <p id="contact-message-error" className="mt-2 text-sm text-destructive">
                  {errors.message}
                </p>
              ) : null}
            </div>
            <button type="submit" className={cn(btnPrimary, "w-full sm:w-auto")}>
              <Send className="size-4" />
              Send Message
            </button>
            <p className="text-sm text-muted-foreground">
              Sending opens your email app with this message ready to go.
            </p>
            <div role="status" aria-live="polite">
              {status === "invalid" ? (
                <p className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
                  Please fix the highlighted fields and try again.
                </p>
              ) : null}
              {status === "drafted" ? (
                <p className="rounded-xl border border-cyan/40 bg-cyan/10 px-4 py-3 text-sm text-foreground">
                  Your email app should now be open with the message — press send there to deliver
                  it. If nothing opened, write to{" "}
                  <a href={`mailto:${profile.email}`} className="font-medium text-cyan underline">
                    {profile.email}
                  </a>
                  .
                </p>
              ) : null}
            </div>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}
