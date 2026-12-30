import Link from "next/link";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { profile } from "@/data/profile";
import { HeroScreenshotStack } from "@/components/sections/HeroScreenshotStack";

interface HeroProps {
  /** Optional React Bits Aurora slot injected in Stage 7 */
  background?: React.ReactNode;
  /** Optional React Bits BlurText heading slot injected in Stage 7 */
  headlineNode?: React.ReactNode;
}

export function Hero({ background, headlineNode }: HeroProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28"
    >
      {/* Subtle hero-only ambient wash (paired with lazy WebGL Aurora in Stage 7) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        {background ?? (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_70%_15%,var(--accent-soft),transparent_70%)] opacity-80" />
        )}
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-bg to-transparent" />
      </div>

      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="lg:col-span-6">
            <div className="inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-border bg-surface/80 px-3.5 py-1.5 backdrop-blur-sm">
              <span
                className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                aria-hidden="true"
              />
              <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-fg-muted">
                {profile.name}
              </span>
              <span className="text-border-strong" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-[11px] text-fg-subtle">
                <MapPin className="h-3 w-3 text-accent" aria-hidden="true" />
                <span>Mira Road, Thane</span>
              </span>
            </div>

            <h1 className="mt-7 font-serif text-[clamp(3rem,6vw,5rem)] leading-[1.02] tracking-[-0.025em] text-fg">
              {headlineNode ?? profile.headline}
            </h1>

            <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-fg-muted sm:text-lg">
              {profile.subheadline}
            </p>

            {/* Current role strip */}
            <div className="mt-7 flex flex-col gap-1 border-l border-accent/60 pl-4">
              <p className="text-sm font-medium text-fg">
                {profile.roleLine}
              </p>
              <p className="font-mono text-xs text-fg-subtle">
                {profile.company} · Since {profile.since}
              </p>
            </div>

            {/* Primary CTAs */}
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href="#work"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-medium text-accent-fg transition-colors duration-200 hover:bg-accent-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <span>View work</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={profile.resumeUrl}
                download="Shariq_Shah_Resume.pdf"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-border bg-surface/90 px-6 text-sm font-medium text-fg transition-colors duration-200 hover:border-border-strong hover:bg-surface-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
              >
                <Download className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>Download resume</span>
              </a>
            </div>
          </div>

          {/* Right layered screenshot preview */}
          <div className="lg:col-span-6">
            <HeroScreenshotStack />
          </div>
        </div>
      </div>
    </section>
  );
}
