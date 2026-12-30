"use client";

import * as RadioGroupPrimitive from "@radix-ui/react-radio-group";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export interface SegmentedOption {
  value: string;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

interface SegmentedControlProps {
  options: readonly SegmentedOption[];
  value: string;
  onValueChange: (value: string) => void;
  ariaLabel: string;
  size?: "sm" | "md";
  className?: string;
  optionClassName?: string;
}

/** Segmented Yes/No / role / view switcher built on Radix RadioGroup (arrow-key support). */
export function SegmentedControl({
  options,
  value,
  onValueChange,
  ariaLabel,
  size = "md",
  className,
  optionClassName,
}: SegmentedControlProps) {
  return (
    <RadioGroupPrimitive.Root
      value={value}
      onValueChange={onValueChange}
      aria-label={ariaLabel}
      orientation="horizontal"
      className={cn(
        "inline-flex shrink-0 items-center rounded-pill border border-ink-200 bg-canvas-tint p-1",
        className,
      )}
    >
      {options.map((option) => (
        <RadioGroupPrimitive.Item
          key={option.value}
          value={option.value}
          disabled={option.disabled}
          className={cn(
            "inline-flex items-center justify-center gap-1.5 whitespace-nowrap rounded-pill font-medium text-ink-600 transition-[background-color,color,box-shadow] duration-150",
            "hover:text-ink-900 focus-visible:outline-2 focus-visible:outline-offset-1",
            "data-[state=checked]:bg-white data-[state=checked]:text-ink-900 data-[state=checked]:shadow-xs data-[state=checked]:ring-1 data-[state=checked]:ring-ink-200",
            "disabled:pointer-events-none disabled:opacity-40",
            size === "sm" ? "h-8 min-w-11 px-3 text-body-xs" : "h-9 min-w-16 px-4 text-body-sm",
            optionClassName,
          )}
        >
          {option.icon}
          {option.label}
        </RadioGroupPrimitive.Item>
      ))}
    </RadioGroupPrimitive.Root>
  );
}
