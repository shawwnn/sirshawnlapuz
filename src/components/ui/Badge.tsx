import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: "neutral" | "accent" | "muted-accent";
}

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      {...props}
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
        tone === "accent" ? "border-accent-soft bg-accent-soft text-accent-strong" : tone === "muted-accent" ? "border-accent-soft bg-surface text-accent-strong" : "border-line-soft bg-panel text-muted",
        className,
      )}
    />
  );
}
