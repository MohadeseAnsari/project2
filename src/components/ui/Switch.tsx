"use client";

import * as SwitchPrimitive from "@radix-ui/react-switch";
import { cn } from "@/lib/utils/cn";

interface SwitchProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  id?: string;
  ariaLabel?: string;
  disabled?: boolean;
  className?: string;
}

export function Switch({ checked, onCheckedChange, id, ariaLabel, disabled, className }: SwitchProps) {
  return (
    <SwitchPrimitive.Root
      id={id}
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(
        "relative inline-flex h-6 w-11 shrink-0 items-center rounded-pill border border-transparent bg-ink-300 transition-colors duration-150 data-[state=checked]:bg-brand-600 disabled:opacity-50",
        className,
      )}
    >
      <SwitchPrimitive.Thumb className="block size-5 translate-x-[-2px] rounded-full bg-white shadow-xs transition-transform duration-150 ease-standard data-[state=checked]:translate-x-[-22px] rtl:data-[state=checked]:translate-x-[-22px]" />
    </SwitchPrimitive.Root>
  );
}
