import { cn } from "@/lib/utils";

interface SectionShellProps {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

export function SectionShell({
  id,
  index,
  eyebrow,
  title,
  description,
  action,
  children,
  className,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-24 border-t border-border py-20 sm:py-24 lg:py-28",
        className
      )}
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="mb-12 grid grid-cols-1 gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-accent">
              <span>{index}</span>
              <span className="h-px w-8 bg-accent/50" aria-hidden="true" />
              <span className="text-fg-muted">{eyebrow}</span>
            </p>
            <h2 className="font-serif text-4xl leading-[1.06] tracking-[-0.02em] text-fg sm:text-5xl lg:text-[3.5rem]">
              {title}
            </h2>
          </div>
          {(description || action) && (
            <div className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end lg:text-right">
              {description && (
                <p className="max-w-md text-sm leading-relaxed text-fg-muted sm:text-base">
                  {description}
                </p>
              )}
              {action}
            </div>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
