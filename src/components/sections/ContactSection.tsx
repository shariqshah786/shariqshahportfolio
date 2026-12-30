import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { SectionShell } from "@/components/layout/SectionShell";
import { ContactForm } from "@/components/shared/ContactForm";

export function ContactSection() {
  return (
    <SectionShell
      id="contact"
      index="06"
      eyebrow="Contact"
      title="Let’s build something useful."
      description="Hiring for a full stack role or replacing a messy spreadsheet workflow? Send a short note or reach out directly."
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Direct links column */}
        <div className="flex flex-col gap-4 lg:col-span-5">
          <a
            href={profile.whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between rounded-2xl border border-border-strong/50 bg-accent-soft p-5 transition-colors hover:border-border-strong"
          >
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-fg">
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-medium text-fg">WhatsApp</p>
                <p className="font-mono text-xs text-fg-muted">
                  {profile.phoneDisplay}
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          <a
            href={`mailto:${profile.email}`}
            className="group flex items-center justify-between rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong/60"
          >
            <div className="flex min-w-0 items-center gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface-elevated text-accent">
                <Mail className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-fg">Email</p>
                <p className="truncate font-mono text-xs text-fg-muted">
                  {profile.email}
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 shrink-0 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
              aria-hidden="true"
            />
          </a>

          <a
            href={profile.phoneHref}
            className="group flex items-center justify-between rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong/60"
          >
            <div className="flex items-center gap-3.5">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border bg-surface-elevated text-accent">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-medium text-fg">Phone</p>
                <p className="font-mono text-xs text-fg-muted">
                  {profile.phoneDisplay}
                </p>
              </div>
            </div>
            <ArrowUpRight
              className="h-4 w-4 text-fg-subtle transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
              aria-hidden="true"
            />
          </a>

          <div className="mt-2 grid grid-cols-2 gap-3">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-1.5 rounded-2xl border border-border bg-surface px-4 text-sm font-medium text-fg transition-colors hover:border-border-strong hover:text-accent"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center justify-center gap-1.5 rounded-2xl border border-border bg-surface px-4 text-sm font-medium text-fg transition-colors hover:border-border-strong hover:text-accent"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <p className="mt-2 font-mono text-xs text-fg-subtle">
            Based in {profile.location}
          </p>
        </div>

        {/* Form column */}
        <div className="lg:col-span-7">
          <ContactForm />
        </div>
      </div>
    </SectionShell>
  );
}
