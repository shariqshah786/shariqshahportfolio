import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { SectionShell } from "@/components/layout/SectionShell";
import { ThemedSpotlightCard } from "@/components/shared/ThemedSpotlightCard";
import { CardReveal } from "@/components/shared/CardReveal";

export function Services() {
  return (
    <SectionShell
      id="services"
      index="05"
      eyebrow="What I Can Build For You"
      title="Practical software scoped around how you work."
      description="Clear deliverables for business owners, founders and hiring teams — without bloated agency overhead."
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service, idx) => (
          <CardReveal key={service.id} delay={idx * 0.05} className="flex">
            <ThemedSpotlightCard className="group flex w-full flex-col p-6 transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.99] sm:p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-accent">
                  {service.index}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-fg-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  aria-hidden="true"
                />
              </div>

              <h3 className="mt-5 font-serif text-2xl leading-[1.12] tracking-[-0.015em] text-fg sm:text-[1.75rem]">
                {service.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                {service.summary}
              </p>

              <ul className="mt-6 space-y-2 border-t border-border pt-4">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2 text-xs leading-relaxed text-fg-muted"
                  >
                    <span
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="#contact"
                className="mt-auto pt-6 font-mono text-xs text-accent transition-opacity hover:opacity-80"
              >
                Discuss this build →
              </Link>
            </ThemedSpotlightCard>
          </CardReveal>
        ))}
      </div>
    </SectionShell>
  );
}
