"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { contactSchema } from "@/lib/contact-schema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const PROJECT_TYPES = [
  "Business website",
  "ERP or inventory system",
  "CRM or dashboard",
  "Automation & integrations",
  "Full-time role",
  "Other",
] as const;

type FieldErrors = Partial<Record<"name" | "email" | "projectType" | "message", string[]>>;

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [projectType, setProjectType] = useState<(typeof PROJECT_TYPES)[number]>(
    "Business website"
  );
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState(""); // honeypot
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFieldErrors({});
    setErrorMessage("");

    const parsed = contactSchema.safeParse({
      name,
      email,
      projectType,
      message,
      companyWebsite,
    });

    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      setStatus("error");
      setErrorMessage("Please fix the highlighted fields before sending.");
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        if (data?.fieldErrors) setFieldErrors(data.fieldErrors);
        setStatus("error");
        setErrorMessage(
          data?.error ||
            "Could not send your message. Please try WhatsApp or email instead."
        );
        return;
      }

      setStatus("success");
      setName("");
      setEmail("");
      setProjectType("Business website");
      setMessage("");
      setCompanyWebsite("");
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error while sending. Please try again or reach out directly."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex flex-col items-start rounded-3xl border border-border-strong/60 bg-surface p-8"
      >
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-5 font-serif text-3xl text-fg">Message sent.</h3>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-fg-muted">
          Thanks for reaching out. I usually respond within one business day via
          email.
        </p>
        <Button
          type="button"
          variant="secondary"
          className="mt-6"
          onClick={() => setStatus("idle")}
        >
          Send another message
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-border bg-surface p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contact-name">Your name</Label>
          <Input
            id="contact-name"
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
            required
          />
          {fieldErrors.name?.[0] && (
            <p id="contact-name-error" className="text-xs text-accent">
              {fieldErrors.name[0]}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contact-email">Email address</Label>
          <Input
            id="contact-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
            required
          />
          {fieldErrors.email?.[0] && (
            <p id="contact-email-error" className="text-xs text-accent">
              {fieldErrors.email[0]}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 space-y-2">
        <Label htmlFor="contact-topic">What are you looking for?</Label>
        <select
          id="contact-topic"
          name="projectType"
          value={projectType}
          onChange={(e) =>
            setProjectType(e.target.value as (typeof PROJECT_TYPES)[number])
          }
          className="flex h-11 w-full rounded-xl border border-border bg-bg px-4 py-2 text-sm text-fg transition-colors focus-visible:border-border-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
        >
          {PROJECT_TYPES.map((type) => (
            <option key={type} value={type} className="bg-surface text-fg">
              {type}
            </option>
          ))}
        </select>
      </div>

      {/* Honeypot field — visually hidden, ignored by humans */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="company-website">Company website</label>
        <input
          id="company-website"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      <div className="mt-5 space-y-2">
        <Label htmlFor="contact-message">Brief message</Label>
        <Textarea
          id="contact-message"
          name="message"
          placeholder="Tell me about the system, role or problem you want to solve..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message ? "contact-message-error" : undefined
          }
          required
        />
        {fieldErrors.message?.[0] && (
          <p id="contact-message-error" className="text-xs text-accent">
            {fieldErrors.message[0]}
          </p>
        )}
      </div>

      {status === "error" && errorMessage && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-border-strong/50 bg-accent-soft px-4 py-3 text-xs leading-relaxed text-fg"
        >
          {errorMessage}
        </div>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button
          type="submit"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send message</span>
            </>
          )}
        </Button>
        <p className="font-mono text-[11px] text-fg-subtle">
          Sent via Resend · no spam
        </p>
      </div>
    </form>
  );
}
