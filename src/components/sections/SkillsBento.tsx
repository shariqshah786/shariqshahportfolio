import { Briefcase, Database, Layout, Wrench } from "lucide-react";
import { skillGroups } from "@/data/skills";
import { SectionShell } from "@/components/layout/SectionShell";
import { Badge } from "@/components/ui/badge";
import { ThemedSpotlightCard } from "@/components/shared/ThemedSpotlightCard";
import { CardReveal } from "@/components/shared/CardReveal";
import { cn } from "@/lib/utils";

const groupIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  frontend: Layout,
  "backend-data": Database,
  "tools-deployment": Wrench,
  "business-ops": Briefcase,
};

export function SkillsBento() {
  return (
    <SectionShell
      id="skills"
      index="03"
      eyebrow="Skills"
      title="Tools backed by real project work."
      description="Only technologies used across shipped websites, internal systems, personal builds or daily operations — no inflated percentages."
    >
      <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
        {skillGroups.map((group, idx) => {
          const Icon = groupIcons[group.id] ?? Wrench;
          return (
            <CardReveal
              key={group.id}
              delay={idx * 0.05}
              className={cn(
                group.span === "wide" ? "md:col-span-7" : "md:col-span-5"
              )}
            >
              <ThemedSpotlightCard className="group h-full transition-transform duration-300 hover:-translate-y-0.5 active:scale-[0.99]">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-3xl tracking-[-0.02em] text-fg">
                      {group.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-fg-muted">
                      {group.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-border bg-surface-elevated/80 text-accent">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <ul className="mt-7 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li key={skill}>
                      <Badge className="px-3 py-1.5 text-xs text-fg-muted transition-colors group-hover:text-fg">
                        {skill}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </ThemedSpotlightCard>
            </CardReveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
