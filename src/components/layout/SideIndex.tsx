"use client";

import { useEffect, useState } from "react";
import { sideIndexItems } from "@/data/profile";
import { cn } from "@/lib/utils";

export function SideIndex() {
  const [activeId, setActiveId] = useState<string>("top");

  useEffect(() => {
    const sections = sideIndexItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -50% 0px",
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Page section index"
      className="pointer-events-none fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 min-[1440px]:block"
    >
      <ul className="pointer-events-auto flex flex-col gap-2">
        {sideIndexItems.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={cn(
                  "group flex items-center gap-2.5 py-0.5 text-xs transition-colors duration-200",
                  isActive ? "text-fg" : "text-fg-subtle hover:text-fg"
                )}
              >
                <span
                  className={cn(
                    "h-px transition-all duration-300",
                    isActive
                      ? "w-7 bg-accent"
                      : "w-3 bg-border group-hover:w-5 group-hover:bg-accent/70"
                  )}
                  aria-hidden="true"
                />
                <span
                  className={cn(
                    "font-mono text-[10px] tracking-wider",
                    isActive ? "text-accent" : "text-fg-subtle"
                  )}
                >
                  {item.index}
                </span>
                <span
                  className={cn(
                    "tracking-wide transition-opacity duration-200",
                    isActive
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
                  )}
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
