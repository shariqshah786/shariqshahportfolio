"use client";

import { useMemo } from "react";
import LogoLoop, { type LogoItem } from "@/components/LogoLoop";
import { techLoopItems } from "@/data/skills";

export function TechLogoLoop() {
  const logos = useMemo<LogoItem[]>(
    () =>
      techLoopItems.map((name) => ({
        title: name,
        ariaLabel: name,
        node: (
          <span className="flex items-center gap-3 whitespace-nowrap font-mono text-sm tracking-tight text-fg-muted transition-colors hover:text-accent">
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent/60"
              aria-hidden="true"
            />
            <span>{name}</span>
          </span>
        ),
      })),
    []
  );

  return (
    <LogoLoop
      logos={logos}
      speed={34}
      direction="left"
      gap={44}
      pauseOnHover
      fadeOut
      fadeOutWidth={0.1}
      ariaLabel="Tools and technologies Shariq Shah uses"
      className="py-1"
    />
  );
}
