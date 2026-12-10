"use client";

import { cn } from "@/lib/utils";

interface BetaBadgeProps {
  size?: "xs" | "sm";
  className?: string;
}

export function BetaBadge({ size = "xs", className }: BetaBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 shrink-0 select-none rounded-full font-extrabold uppercase backdrop-blur-sm",
        "bg-gradient-to-r from-amber-500/20 via-orange-400/15 to-sky-400/20",
        "border border-amber-400/50 dark:border-amber-300/45",
        "text-amber-700 dark:text-amber-200",
        "shadow-[0_0_12px_-3px_rgba(251,191,36,0.55)]",
        size === "xs"
          ? "px-1.5 py-[2.5px] text-[9px] leading-none tracking-[0.12em]"
          : "px-2 py-0.5 text-[10px] leading-none tracking-[0.14em]",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.9)]",
          size === "xs" ? "h-1 w-1" : "h-1.5 w-1.5"
        )}
      />
      <span>Beta</span>
    </span>
  );
}
