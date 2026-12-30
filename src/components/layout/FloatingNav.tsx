"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navItems, profile } from "@/data/profile";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { cn } from "@/lib/utils";

export function FloatingNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto flex max-w-[1280px] flex-col items-center">
        <nav
          aria-label="Primary navigation"
          className={cn(
            "pointer-events-auto flex w-full max-w-[920px] items-center justify-between gap-2 rounded-full border border-border px-2.5 py-2 backdrop-blur-md transition-all duration-300 sm:px-3",
            scrolled
              ? "bg-[var(--surface-glass)] shadow-[var(--shadow-pill)] border-border-strong/50"
              : "bg-[var(--surface-glass)]"
          )}
        >
          <Link
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-full px-2.5 py-1.5 text-sm font-medium tracking-tight text-fg transition-colors hover:text-accent"
          >
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full border border-border-strong/60 bg-accent-soft font-mono text-[10px] font-medium text-accent"
              aria-hidden="true"
            >
              {profile.initials}
            </span>
            <span className="whitespace-nowrap">{profile.name}</span>
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {navItems.slice(0, 5).map((item) => (
              <li key={item.id}>
                <Link
                  href={item.href}
                  className="rounded-full px-3 py-1.5 text-sm text-fg-muted transition-colors duration-200 hover:bg-surface-elevated hover:text-fg"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex shrink-0 items-center gap-1.5">
            <ThemeToggle />
            <Link
              href="/#contact"
              className="hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-fg transition-colors duration-200 hover:bg-accent-hover sm:inline-flex"
            >
              <span>Hire me</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((open) => !open)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-panel"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface-elevated/70 text-fg md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        {mobileOpen && (
          <div
            id="mobile-nav-panel"
            className="pointer-events-auto mt-2.5 w-full max-w-[920px] rounded-2xl border border-border bg-surface/95 p-4 shadow-[var(--shadow-pill)] backdrop-blur-md md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium text-fg transition-colors hover:bg-surface-elevated hover:text-accent"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-fg-subtle"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-3 border-t border-border pt-3">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-medium text-accent-fg transition-colors hover:bg-accent-hover"
              >
                <span>Hire me</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
