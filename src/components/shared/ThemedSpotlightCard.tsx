"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import SpotlightCard from "@/components/SpotlightCard";
import { cn } from "@/lib/utils";

interface ThemedSpotlightCardProps {
  children: React.ReactNode;
  className?: string;
}

export function ThemedSpotlightCard({
  children,
  className,
}: ThemedSpotlightCardProps) {
  const { resolvedTheme } = useTheme();
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");
    const update = () => {
      setReducedMotion(motionQuery.matches);
      setIsTouch(touchQuery.matches);
    };
    update();
    motionQuery.addEventListener("change", update);
    touchQuery.addEventListener("change", update);
    return () => {
      motionQuery.removeEventListener("change", update);
      touchQuery.removeEventListener("change", update);
    };
  }, []);

  if (reducedMotion) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-3xl border border-border bg-surface p-6 sm:p-8",
          className
        )}
      >
        {children}
      </div>
    );
  }

  const isLight = resolvedTheme === "light";

  return (
    <SpotlightCard
      theme={isLight ? "light" : "dark"}
      spotlightColor={isLight ? "#8F6A2E" : "#C8A46A"}
      intensity={isLight ? 0.14 : 0.16}
      borderGlow={isLight ? 0.45 : 0.55}
      spotlightSize={isTouch ? 210 : 260}
      proximity={isTouch ? 0 : 64}
      ambient={isTouch}
      flare={true}
      style={
        {
          "--spotlight-card-surface": "var(--surface)",
          "--spotlight-card-border": "var(--border)",
          "--spotlight-card-shadow": "none",
        } as React.CSSProperties
      }
      className={cn("p-6 sm:p-8", className)}
    >
      {children}
    </SpotlightCard>
  );
}
