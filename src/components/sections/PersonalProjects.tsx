"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { personalProjects } from "@/data/projects";
import { SectionShell } from "@/components/layout/SectionShell";
import { BrowserFrame } from "@/components/shared/BrowserFrame";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function PersonalProjects() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = useCallback((index: number) => {
    const container = scrollerRef.current;
    if (!container) return;
    const clamped = Math.max(0, Math.min(personalProjects.length - 1, index));
    const card = container.children[clamped] as HTMLElement | undefined;
    if (card) {
      container.scrollTo({
        left: card.offsetLeft - container.offsetLeft,
        behavior: "smooth",
      });
    }
    setActiveIndex(clamped);
  }, []);

  useEffect(() => {
    const container = scrollerRef.current;
    if (!container) return;
    const onScroll = () => {
      const cards = Array.from(container.children) as HTMLElement[];
      const currentLeft = container.scrollLeft;
      let closest = 0;
      let minDist = Infinity;
      cards.forEach((card, i) => {
        const dist = Math.abs(card.offsetLeft - container.offsetLeft - currentLeft);
        if (dist < minDist) {
          minDist = dist;
          closest = i;
        }
      });
      setActiveIndex(closest);
    };
    container.addEventListener("scroll", onScroll, { passive: true });
    return () => container.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <SectionShell
      id="projects"
      index="02"
      eyebrow="More Projects"
      title="Personal builds & experiments."
      description="Independent products built end-to-end to ship real ideas and sharpen full stack skills."
      action={
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-fg transition-colors hover:border-border-strong hover:text-accent disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => scrollToIndex(activeIndex + 1)}
            disabled={activeIndex === personalProjects.length - 1}
            aria-label="Next project"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface text-fg transition-colors hover:border-border-strong hover:text-accent disabled:opacity-40"
          >
            <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      }
    >
      <div
        ref={scrollerRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Personal projects"
        className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4"
      >
        {personalProjects.map((project, index) => (
          <article
            key={project.slug}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${personalProjects.length}: ${project.title}`}
            className="group flex w-[88%] shrink-0 snap-start flex-col rounded-3xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-border-strong/60 active:scale-[0.99] sm:w-[70%] sm:p-6 lg:w-[48%]"
          >
            <BrowserFrame
              label={project.liveUrl.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={project.image.src}
                  alt={project.image.alt}
                  fill
                  sizes="(max-width: 640px) 88vw, (max-width: 1024px) 70vw, 580px"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
              </div>
            </BrowserFrame>

            <div className="mt-6 flex flex-1 flex-col">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-fg-subtle">
                    Personal · {project.year}
                  </p>
                  <h3 className="mt-1.5 font-serif text-3xl tracking-[-0.02em] text-fg">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-accent/90">
                    {project.tagline}
                  </p>
                </div>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.title} live site`}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-fg transition-colors hover:border-border-strong hover:bg-accent hover:text-accent-fg"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-fg-muted">
                {project.summary}
              </p>

              <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
                {project.tags.map((tag) => (
                  <Badge key={tag}>{tag}</Badge>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Pagination dots */}
      <div className="mt-6 flex items-center justify-center gap-2" aria-label="Slide navigation">
        {personalProjects.map((project, index) => (
          <button
            key={project.slug}
            type="button"
            onClick={() => scrollToIndex(index)}
            aria-label={`Go to ${project.title}`}
            aria-current={activeIndex === index ? "true" : undefined}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              activeIndex === index
                ? "w-8 bg-accent"
                : "w-2 bg-border hover:bg-fg-subtle"
            )}
          />
        ))}
      </div>
    </SectionShell>
  );
}
