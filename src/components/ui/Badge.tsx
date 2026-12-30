import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

export type BadgeTone =
  | "neutral"
  | "brand"
  | "asiyab"
  | "bejoor"
  | "ravi"
  | "sepidar"
  | "success"
  | "warning"
  | "error"
  | "info";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  size?: "sm" | "md";
  dot?: boolean;
}

const TONES: Record<BadgeTone, string> = {
  neutral: "bg-canvas-tint text-ink-700 ring-ink-200",
  brand: "bg-brand-50 text-brand-700 ring-brand-200",
  asiyab: "bg-asiyab-50 text-asiyab-700 ring-asiyab-200",
  bejoor: "bg-bejoor-50 text-bejoor-700 ring-bejoor-200",
  ravi: "bg-ravi-50 text-ravi-700 ring-ravi-200",
  sepidar: "bg-sepidar-50 text-sepidar-700 ring-sepidar-200",
  success: "bg-success-soft text-success ring-transparent",
  warning: "bg-warning-soft text-warning ring-transparent",
  error: "bg-error-soft text-error ring-transparent",
  info: "bg-info-soft text-info ring-transparent",
};

const DOT_COLORS: Record<BadgeTone, string> = {
  neutral: "bg-ink-500",
  brand: "bg-brand-600",
  asiyab: "bg-asiyab-600",
  bejoor: "bg-bejoor-600",
  ravi: "bg-ravi-600",
  sepidar: "bg-sepidar-600",
  success: "bg-success",
  warning: "bg-warning",
  error: "bg-error",
  info: "bg-info",
};

export function Badge({ tone = "neutral", size = "md", dot = false, className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 whitespace-nowrap rounded-pill font-medium leading-none ring-1 ring-inset",
        size === "sm" ? "px-2 py-0.5 text-[11px]" : "px-2.5 py-1 text-body-xs",
        TONES[tone],
        className,
      )}
      {...props}
    >
      {dot ? <span aria-hidden="true" className={cn("size-1.5 rounded-full", DOT_COLORS[tone])} /> : null}
      {children}
    </span>
  );
}
