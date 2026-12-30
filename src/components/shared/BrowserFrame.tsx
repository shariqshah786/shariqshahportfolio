import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";

interface BrowserFrameProps {
  label: string;
  isPrivate?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function BrowserFrame({
  label,
  isPrivate = false,
  children,
  className,
}: BrowserFrameProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-soft)]",
        className
      )}
    >
      <div className="flex items-center gap-3 border-b border-border bg-surface-elevated/70 px-3.5 py-2.5">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-fg/15" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-border/80 bg-bg/60 px-2.5 py-1 font-mono text-[11px] text-fg-muted">
          {isPrivate && (
            <Lock
              className="h-3 w-3 shrink-0 text-accent"
              aria-hidden="true"
            />
          )}
          <span className="truncate">{label}</span>
        </div>
      </div>
      <div className="relative bg-bg">{children}</div>
    </div>
  );
}
