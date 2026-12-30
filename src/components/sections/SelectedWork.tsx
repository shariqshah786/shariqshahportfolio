import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredProjects } from "@/data/projects";
import { SectionShell } from "@/components/layout/SectionShell";
import { BrowserFrame } from "@/components/shared/BrowserFrame";
import { PrivateSystemBadge } from "@/components/shared/PrivateSystemBadge";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function SelectedWork() {
  return (
    <SectionShell
      id="work"
      index="01"
      eyebrow="Selected Work"
      title="Business systems built with a team."
      description="Public storefronts, internal ERPs and CRM platforms. Private systems show screenshots only to protect company data."
    >
      <div className="flex flex-col gap-8 lg:gap-10">
        {featuredProjects.map((project, idx) => {
          const isPrivate = project.visibility === "private";
          const frameLabel = isPrivate
            ? `${project.title} · Internal application`
            : project.liveUrl?.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "") ??
              project.title;

          return (
            <article
              key={project.slug}
              style={{ "--stack-idx": idx } as React.CSSProperties}
              className={cn(
                "work-stack-card group sticky rounded-3xl border border-border bg-surface p-5 shadow-[var(--shadow-soft)] transition-all duration-300 hover:border-border-strong/60 active:scale-[0.995] sm:p-7 lg:p-8"
              )}
            >
              <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
                {/* Copy column */}
                <div className="order-2 flex flex-col lg:order-1 lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="font-mono text-xs text-accent">
                      {project.index}
                    </span>
                    <span className="text-border-strong" aria-hidden="true">
                      /
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-subtle">
                      {project.category}
                    </span>
                    {isPrivate && <PrivateSystemBadge className="ml-auto sm:ml-1" />}
                  </div>

                  <h3 className="mt-4 font-serif text-3xl leading-[1.08] tracking-[-0.02em] text-fg sm:text-4xl">
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-accent/90">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-fg-muted sm:text-base">
                    {project.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge key={tag}>{tag}</Badge>
                    ))}
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-border pt-5">
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex h-10 items-center gap-2 rounded-full bg-fg px-5 text-sm font-medium text-bg transition-colors duration-200 hover:bg-accent hover:text-accent-fg"
                    >
                      <span>Read case study</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    {!isPrivate && project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-10 items-center gap-1.5 rounded-full border border-border px-4 text-sm text-fg-muted transition-colors duration-200 hover:border-border-strong hover:text-fg"
                      >
                        <span>Visit live site</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}

                    {isPrivate && (
                      <span className="font-mono text-[11px] text-fg-subtle">
                        Screenshots only · no public link
                      </span>
                    )}
                  </div>
                </div>

                {/* Screenshot column */}
                <div className="order-1 lg:order-2 lg:col-span-7">
                  <Link
                    href={`/work/${project.slug}`}
                    aria-label={`View ${project.title} case study`}
                    className="block focus-visible:rounded-2xl"
                  >
                    <BrowserFrame
                      label={frameLabel}
                      isPrivate={isPrivate}
                      className="transition-transform duration-300 ease-out group-hover:-translate-y-0.5"
                    >
                      <div className="relative aspect-[16/9] w-full overflow-hidden">
                        <Image
                          src={project.heroImage.src}
                          alt={project.heroImage.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 640px"
                          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                        {project.heroImage.isSplashPlaceholder && (
                          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-lg border border-border bg-bg/85 px-3 py-1.5 font-mono text-[10px] text-fg-muted backdrop-blur-sm">
                            <span>Startup view shown</span>
                            <span className="text-accent">Redacted UI capture pending</span>
                          </div>
                        )}
                      </div>
                    </BrowserFrame>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </SectionShell>
  );
}
