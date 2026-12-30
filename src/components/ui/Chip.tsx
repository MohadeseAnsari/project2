"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface ChipProps {
  children: ReactNode;
  selected?: boolean;
  onClick?: () => void;
  href?: string;
  icon?: ReactNode;
  /** module = use --module-* color scope when selected; brand = navy */
  tone?: "brand" | "module";
  size?: "sm" | "md";
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}

/** Interactive filter/context chip. Renders a button, link, or static span depending on props. */
export function Chip({
  children,
  selected = false,
  onClick,
  href,
  icon,
  tone = "brand",
  size = "md",
  disabled = false,
  className,
  ariaLabel,
}: ChipProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-pill border font-medium transition-colors duration-150",
    size === "sm" ? "h-8 px-3 text-body-xs" : "h-9 px-3.5 text-body-sm",
    selected
      ? tone === "module"
        ? "border-transparent bg-[var(--module-ink)] text-white"
        : "border-brand-900 bg-brand-900 text-white"
      : "border-ink-200 bg-white text-ink-700 hover:border-ink-300 hover:bg-canvas-soft hover:text-ink-900",
    disabled && "pointer-events-none opacity-50",
    className,
  );

  if (href && !disabled) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {icon}
        {children}
      </Link>
    );
  }
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-pressed={selected}
        aria-label={ariaLabel}
        className={classes}
      >
        {icon}
        {children}
      </button>
    );
  }
  return (
    <span className={classes} aria-label={ariaLabel}>
      {icon}
      {children}
    </span>
  );
}
