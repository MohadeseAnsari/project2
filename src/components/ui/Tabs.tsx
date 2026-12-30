"use client";

import * as TabsPrimitive from "@radix-ui/react-tabs";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export const TabsRoot = TabsPrimitive.Root;

interface TabsListProps {
  items: readonly { id: string; label: string; icon?: ReactNode; disabled?: boolean }[];
  ariaLabel: string;
  className?: string;
}

export function TabsList({ items, ariaLabel, className }: TabsListProps) {
  return (
    <TabsPrimitive.List
      aria-label={ariaLabel}
      className={cn("no-scrollbar flex gap-1 overflow-x-auto border-b border-ink-200", className)}
    >
      {items.map((item) => (
        <TabsPrimitive.Trigger
          key={item.id}
          value={item.id}
          disabled={item.disabled}
          className={cn(
            "-mb-px inline-flex h-11 shrink-0 items-center gap-2 whitespace-nowrap border-b-2 border-transparent px-3.5 text-body-sm font-medium text-ink-600 transition-colors",
            "hover:text-ink-900 focus-visible:outline-2 focus-visible:outline-offset-[-2px]",
            "data-[state=active]:border-[var(--module-ink,var(--brand-700))] data-[state=active]:text-ink-900",
            "disabled:pointer-events-none disabled:opacity-45",
          )}
        >
          {item.icon}
          {item.label}
        </TabsPrimitive.Trigger>
      ))}
    </TabsPrimitive.List>
  );
}

export function TabsContent({
  value,
  children,
  className,
}: {
  value: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <TabsPrimitive.Content
      value={value}
      className={cn("mt-6 focus-visible:outline-none", className)}
    >
      {children}
    </TabsPrimitive.Content>
  );
}
