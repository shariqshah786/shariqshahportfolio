import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Info, Lock } from "lucide-react";
import type { FeaturedProject } from "@/types/portfolio";
import { BrowserFrame } from "@/components/shared/BrowserFrame";
import { PrivateSystemBadge } from "@/components/shared/PrivateSystemBadge";
import { Badge } from "@/components/ui/badge";

interface CaseStudyContentProps {
  project: FeaturedProject;
  prev: FeaturedProject | null;
  next: FeaturedProject | null;
}

export function CaseStudyContent({ project, prev, next }: CaseStudyContentProps) {
  const isPrivate = project.visibility === "private";
  const frameLabel = isPrivate
    ? `${project.title} · Internal application`
    : project.liveUrl?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") ??
      project.title;

  return (
    <article className="mx-auto max-w-[1160px] px-5 pt-28 pb-24 sm:px-8 sm:pt-36 lg:px-10">
      {/* Back link */}
      <Link
        href="/#work"
        className="inline-flex items-center gap-2 font-mono text-xs text-fg-muted transition-colors hover:text-accent"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Back to selected work</span>
      </Link>

      {/* Header */}
      <header className="mt-8 grid grid-cols-1 gap-8 border-b border-border pb-10 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-accent">{project.index}</span>
            <span className="text-border-strong" aria-hidden="true">
              /
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle">
              {project.category}
            </span>
            {isPrivate && <PrivateSystemBadge />}
          </div>
          <h1 className="mt-4 font-serif text-[clamp(2.75rem,5.5vw,4.5rem)] leading-[1.03] tracking-[-0.025em] text-fg">
            {project.title}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg">
            {project.summary}
          </p>
        </div>

        <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
          {!isPrivate && project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-accent px-5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
            >
              <span>Visit live site</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : (
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 font-mono text-xs text-fg-muted">
              <Lock className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Private system · screenshots only</span>
            </div>
          )}
        </div>
      </header>

      {/* Meta row */}
      <dl className="grid grid-cols-2 gap-6 border-b border-border py-7 sm:grid-cols-4">
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
            Year
          </dt>
          <dd className="mt-1.5 text-sm font-medium text-fg">{project.year}</dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
            Role
          </dt>
          <dd className="mt-1.5 text-sm font-medium text-fg">
            {project.roleLabel}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
            Access
          </dt>
          <dd className="mt-1.5 text-sm font-medium text-fg">
            {isPrivate ? "Private internal tool" : "Public live site"}
          </dd>
        </div>
        <div>
          <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-fg-subtle">
            Primary Stack
          </dt>
          <dd className="mt-1.5 text-sm font-medium text-fg">
            {project.caseStudy.stack.slice(0, 3).join(", ")}
          </dd>
        </div>
      </dl>

      {/* Hero screen */}
      <div className="mt-10">
        <BrowserFrame label={frameLabel} isPrivate={isPrivate}>
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src={project.heroImage.src}
              alt={project.heroImage.alt}
              fill
              priority
              sizes="(max-width: 1160px) 100vw, 1100px"
              className="object-cover object-top"
            />
          </div>
        </BrowserFrame>
        <p className="mt-3 font-mono text-xs text-fg-subtle">
          {project.heroImage.caption}
        </p>
      </div>

      {/* Narrative grid */}
      <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12">
        <div className="space-y-12 lg:col-span-8">
          <section>
            <h2 className="font-serif text-3xl tracking-[-0.015em] text-fg">
              The problem
            </h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              {project.caseStudy.problem}
            </p>
          </section>

          <section>
            <h2 className="font-serif text-3xl tracking-[-0.015em] text-fg">
              What was built
            </h2>
            <ul className="mt-5 space-y-3">
              {project.caseStudy.whatWasBuilt.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 rounded-2xl border border-border bg-surface p-4 text-sm leading-relaxed text-fg-muted sm:text-base"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="font-serif text-3xl tracking-[-0.015em] text-fg">
              My contribution
            </h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              {project.caseStudy.myContribution}
            </p>
            {project.caseStudy.contributionNote && (
              <p className="mt-4 flex items-start gap-2.5 rounded-2xl border border-border-strong/40 bg-accent-soft px-4 py-3 text-xs leading-relaxed text-fg-muted">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                  aria-hidden="true"
                />
                <span>{project.caseStudy.contributionNote}</span>
              </p>
            )}
          </section>

          <section>
            <h2 className="font-serif text-3xl tracking-[-0.015em] text-fg">
              Outcome & status
            </h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              {project.caseStudy.outcome}
            </p>
          </section>
        </div>

        {/* Side summary */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-3xl border border-border bg-surface p-6 lg:sticky lg:top-28">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Stack
            </h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.caseStudy.stack.map((tech) => (
                <Badge key={tech} className="px-3 py-1.5 text-xs">
                  {tech}
                </Badge>
              ))}
            </div>
            {project.caseStudy.stackNote && (
              <p className="mt-4 text-xs leading-relaxed text-fg-subtle">
                {project.caseStudy.stackNote}
              </p>
            )}

            <div className="mt-6 border-t border-border pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-subtle">
                Need something similar?
              </p>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                I help teams ship websites, ERPs, CRMs and workflow automation
                tailored to their operations.
              </p>
              <Link
                href="/#contact"
                className="mt-4 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-fg px-4 text-sm font-medium text-bg transition-colors hover:bg-accent hover:text-accent-fg"
              >
                <span>Start a conversation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {/* Key screens */}
      <section className="mt-16 border-t border-border pt-12">
        <h2 className="font-serif text-3xl tracking-[-0.015em] text-fg">
          Key screens
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6">
          {project.gallery.map((screen) => (
            <figure key={screen.src}>
              <BrowserFrame label={frameLabel} isPrivate={isPrivate}>
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <Image
                    src={screen.src}
                    alt={screen.alt}
                    fill
                    sizes="(max-width: 1160px) 100vw, 1100px"
                    className="object-cover object-top"
                  />
                </div>
              </BrowserFrame>
              <figcaption className="mt-2.5 font-mono text-xs text-fg-subtle">
                {screen.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Previous / Next navigation */}
      <nav
        aria-label="Case study pagination"
        className="mt-16 grid grid-cols-1 gap-4 border-t border-border pt-10 sm:grid-cols-2"
      >
        {prev && (
          <Link
            href={`/work/${prev.slug}`}
            className="group flex flex-col rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong/60"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle">
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Previous project
            </span>
            <span className="mt-2 font-serif text-2xl text-fg transition-colors group-hover:text-accent">
              {prev.title}
            </span>
          </Link>
        )}
        {next && (
          <Link
            href={`/work/${next.slug}`}
            className="group flex flex-col rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-border-strong/60 sm:items-end sm:text-right"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle">
              Next project
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span className="mt-2 font-serif text-2xl text-fg transition-colors group-hover:text-accent">
              {next.title}
            </span>
          </Link>
        )}
      </nav>
    </article>
  );
}
