import { describe, expect, it } from "vitest";

import { buildMailto, validateContact } from "@/lib/contact";

const valid = {
  name: "Asha Rao",
  email: "asha@example.com",
  subject: "Internship opportunity",
  message: "Hello Mohan, we would like to talk.",
};

describe("contact form rules", () => {
  it("requires every field", () => {
    const result = validateContact({ name: " ", email: "", subject: "", message: "" });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(Object.keys(result.errors).sort()).toEqual(["email", "message", "name", "subject"]);
  });

  it("rejects a badly formatted email address", () => {
    const result = validateContact({ ...valid, email: "asha@" });
    expect(result.ok).toBe(false);
    if (result.ok) return;
    expect(result.errors).toEqual({ email: "Please enter a valid email address" });
  });

  it("accepts a complete message and addresses the draft to the owner", () => {
    const result = validateContact(valid);
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    const url = buildMailto("uppalapatimk@gmail.com", result.values);
    expect(url.startsWith("mailto:uppalapatimk@gmail.com?subject=Internship%20opportunity")).toBe(
      true,
    );
    expect(decodeURIComponent(url)).toContain("Hello Mohan, we would like to talk.");
  });
});
