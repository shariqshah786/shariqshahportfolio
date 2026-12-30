"use client";

import Image from "next/image";
import Link from "next/link";
import { Lock } from "lucide-react";
import { BrowserFrame } from "@/components/shared/BrowserFrame";

export function HeroScreenshotStack() {
  return (
    <div className="relative mx-auto w-full max-w-[640px] pb-10 sm:pb-14 lg:mx-0 lg:max-w-none lg:pb-16">
      {/* Subtle brass ambient glow behind frames */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-6 -inset-y-8 -z-10 rounded-full bg-[radial-gradient(ellipse_at_60%_40%,var(--accent-soft),transparent_68%)] blur-2xl"
      />

      {/* Primary frame: Bluebell Fabrics */}
      <Link
        href="/work/bluebell-fabrics"
        aria-label="Open Bluebell Fabrics case study"
        className="group block transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:rounded-2xl"
      >
        <BrowserFrame label="bluebellstudio.in">
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src="/projects/bluebell-fabrics.jpg"
              alt="Bluebell Fabrics website homepage showing curtain and upholstery fabric collections and dealer portal"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 560px"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </BrowserFrame>
      </Link>

      {/* Secondary offset frame: Moon Technology */}
      <Link
        href="/work/moon-technology"
        aria-label="Open Moon Technology case study"
        className="group relative mt-4 block w-full sm:absolute sm:-bottom-2 sm:right-0 sm:mt-0 sm:w-[66%] transition-transform duration-300 ease-out hover:-translate-y-1 focus-visible:rounded-2xl"
      >
        <BrowserFrame
          label="moontechnology.vercel.app"
          className="border-border-strong/40"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src="/projects/moon-technology.jpg"
              alt="Moon Technology website hero showing business software and automation studio positioning"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 380px"
              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </BrowserFrame>
      </Link>

      {/* Compact private systems indicator card (desktop / tablet) */}
      <div className="mt-4 flex flex-wrap items-center gap-2 sm:absolute sm:-left-4 sm:bottom-3 sm:mt-0 sm:max-w-[230px] sm:flex-col sm:items-start">
        <Link
          href="/work/bluebell-erp"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/95 px-3 py-1.5 font-mono text-[11px] text-fg shadow-[var(--shadow-pill)] backdrop-blur-sm transition-colors hover:border-border-strong hover:text-accent"
        >
          <Lock className="h-3 w-3 text-accent" aria-hidden="true" />
          <span>Bluebell ERP · Private</span>
        </Link>
        <Link
          href="/work/moonvolt-vdms"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/95 px-3 py-1.5 font-mono text-[11px] text-fg shadow-[var(--shadow-pill)] backdrop-blur-sm transition-colors hover:border-border-strong hover:text-accent"
        >
          <Lock className="h-3 w-3 text-accent" aria-hidden="true" />
          <span>Moonvolt VDMS · Private</span>
        </Link>
      </div>
    </div>
  );
}
