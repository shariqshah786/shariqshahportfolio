import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";

interface PrivateSystemBadgeProps {
  className?: string;
}

export function PrivateSystemBadge({ className }: PrivateSystemBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border-strong/60 bg-accent-soft px-2.5 py-1 font-mono text-[11px] font-medium tracking-wide text-accent",
        className
      )}
    >
      <Lock className="h-3 w-3" aria-hidden="true" />
      <span>Private system</span>
    </span>
  );
}
