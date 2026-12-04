import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your full name")
    .max(100, "Name must be under 100 characters"),
  email: z
    .string()
    .trim()
    .min(1, "Please enter your email address")
    .max(255, "Email must be under 255 characters")
    .email("Please enter a valid email address"),
  subject: z
    .string()
    .trim()
    .min(1, "Please enter a subject")
    .max(150, "Subject must be under 150 characters"),
  message: z
    .string()
    .trim()
    .min(1, "Please enter a message")
    .max(2000, "Message must be under 2000 characters"),
});

export type ContactValues = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactValues;
export type ContactErrors = Partial<Record<ContactField, string>>;

export type ContactResult =
  | { ok: true; values: ContactValues }
  | { ok: false; errors: ContactErrors };

export function validateContact(input: Record<ContactField, string>): ContactResult {
  const parsed = contactSchema.safeParse(input);
  if (parsed.success) return { ok: true, values: parsed.data };

  const errors: ContactErrors = {};
  for (const issue of parsed.error.issues) {
    const field = issue.path[0] as ContactField | undefined;
    // Keep the first message per field: "required" comes before "invalid format".
    if (field && !errors[field]) errors[field] = issue.message;
  }
  return { ok: false, errors };
}

/** Builds a ready-to-send email draft; the visitor's own mail app does the sending. */
export function buildMailto(to: string, values: ContactValues): string {
  const body = `${values.message}\n\n— ${values.name}\n${values.email}`;
  return `mailto:${to}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
}
