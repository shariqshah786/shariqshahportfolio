import { techLoopItems } from "@/data/skills";

interface TechLoopProps {
  /** Optional React Bits LogoLoop slot injected in Stage 7 */
  customLoop?: React.ReactNode;
}

export function TechLoop({ customLoop }: TechLoopProps) {
  return (
    <section
      aria-label="Tools and technologies"
      className="border-y border-border bg-surface/40 py-7"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-fg-subtle">
          Core stack & daily tools
        </p>
      </div>

      {customLoop ?? (
        <div className="marquee-wrapper relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent sm:w-28"
          />
          <div className="animate-logo-marquee flex w-max items-center gap-10 pr-10">
            {[...techLoopItems, ...techLoopItems].map((tool, index) => (
              <span
                key={`${tool}-${index}`}
                className="flex shrink-0 items-center gap-10 whitespace-nowrap font-mono text-sm tracking-tight text-fg-muted transition-colors hover:text-accent"
              >
                <span>{tool}</span>
                <span
                  className="h-1 w-1 rounded-full bg-accent/50"
                  aria-hidden="true"
                />
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
