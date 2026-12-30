"use client";

import * as PopoverPrimitive from "@radix-ui/react-popover";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;
export const PopoverClose = PopoverPrimitive.Close;

interface PopoverContentProps extends Omit<ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>, "children"> {
  children: ReactNode;
  className?: string;
}

export function PopoverContent({
  children,
  className,
  align = "start",
  side = "bottom",
  sideOffset = 8,
  ...props
}: PopoverContentProps) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        align={align}
        side={side}
        sideOffset={sideOffset}
        collisionPadding={12}
        className={cn(
          "z-[var(--z-mega-menu)] rounded-[18px] border border-ink-200 bg-white p-2 shadow-lg animate-fade focus:outline-none",
          className,
        )}
        {...props}
      >
        {children}
      </PopoverPrimitive.Content>
    </PopoverPrimitive.Portal>
  );
}
