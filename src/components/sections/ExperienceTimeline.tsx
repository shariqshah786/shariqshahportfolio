import Image from "next/image";
import { Briefcase, GraduationCap } from "lucide-react";
import { experienceItems, operationsInsight } from "@/data/experience";
import { profile } from "@/data/profile";
import { SectionShell } from "@/components/layout/SectionShell";

export function ExperienceTimeline() {
  return (
    <SectionShell
      id="experience"
      index="04"
      eyebrow="Experience & Education"
      title="Built from the inside of operations."
      description="Combining hands-on full stack development with real back-office responsibilities."
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Timeline column */}
        <ol className="relative space-y-6 border-l border-border pl-6 sm:pl-8 lg:col-span-7">
          {experienceItems.map((item) => {
            const Icon = item.type === "education" ? GraduationCap : Briefcase;
            return (
              <li
                key={item.id}
                className="relative rounded-3xl border border-border bg-surface p-6 transition-colors duration-200 hover:border-border-strong/50 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[calc(1.5rem+1.15rem)] top-7 flex h-9 w-9 items-center justify-center rounded-full border border-border-strong/60 bg-bg text-accent sm:-left-[calc(2rem+1.15rem)]"
                >
                  <Icon className="h-4 w-4" />
                </span>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    {item.period}
                  </span>
                  <span className="font-mono text-[11px] text-fg-subtle">
                    {item.location}
                  </span>
                </div>

                <h3 className="mt-3 font-serif text-2xl tracking-[-0.015em] text-fg sm:text-3xl">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm font-medium text-fg-muted">
                  {item.organization}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-fg-muted">
                  {item.summary}
                </p>

                <ul className="mt-4 space-y-2 border-t border-border pt-4">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-fg-muted"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/70"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>

        {/* Portrait & Operations Insight */}
        <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <div className="overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-7">
            <div className="flex items-center gap-4">
              <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-border-strong/50">
                <Image
                  src={profile.portrait}
                  alt={profile.name}
                  fill
                  sizes="64px"
                  className="object-cover object-top"
                />
              </div>
              <div>
                <p className="font-serif text-2xl text-fg">{profile.name}</p>
                <p className="font-mono text-[11px] text-fg-subtle">
                  {profile.shortLocation}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-border pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                {operationsInsight.eyebrow}
              </p>
              <h3 className="mt-3 font-serif text-2xl leading-[1.12] tracking-[-0.015em] text-fg sm:text-3xl">
                {operationsInsight.headline}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-fg-muted sm:text-base">
                {operationsInsight.body}
              </p>
            </div>
          </div>
        </aside>
      </div>
    </SectionShell>
  );
}
