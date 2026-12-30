"use client";

import * as AccordionPrimitive from "@radix-ui/react-accordion";
import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export interface AccordionItemData {
  id: string;
  title: ReactNode;
  content: ReactNode;
}

interface AccordionProps {
  items: readonly AccordionItemData[];
  /** Value open by default (single, collapsible) */
  defaultValue?: string;
  className?: string;
  itemClassName?: string;
  triggerClassName?: string;
  contentClassName?: string;
  headingLevel?: "h3" | "h4";
}

/**
 * Accessible single-open accordion (Radix) with height animation.
 * Reduced motion: instant open/close via global reduced-motion CSS.
 */
export function Accordion({
  items,
  defaultValue,
  className,
  itemClassName,
  triggerClassName,
  contentClassName,
  headingLevel = "h3",
}: AccordionProps) {
  const Heading = headingLevel;
  return (
    <AccordionPrimitive.Root
      type="single"
      collapsible
      defaultValue={defaultValue}
      className={cn("divide-y divide-ink-200 border-y border-ink-200", className)}
    >
      {items.map((item) => (
        <AccordionPrimitive.Item key={item.id} value={item.id} className={cn("group", itemClassName)}>
          <AccordionPrimitive.Header asChild>
            <Heading className="m-0">
              <AccordionPrimitive.Trigger
                className={cn(
                  "flex w-full items-center justify-between gap-4 rounded-md py-5 text-start text-h4 font-medium text-ink-900 transition-colors hover:text-[var(--module-ink,var(--brand-700))]",
                  triggerClassName,
                )}
              >
                <span>{item.title}</span>
                <ChevronDown
                  aria-hidden="true"
                  className="size-5 shrink-0 text-ink-500 transition-transform duration-200 ease-standard group-data-[state=open]:rotate-180 motion-reduce:transition-none group-data-[state=open]:text-[var(--module-ink,var(--brand-700))]"
                />
              </AccordionPrimitive.Trigger>
            </Heading>
          </AccordionPrimitive.Header>
          <AccordionPrimitive.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down motion-reduce:animate-none">
            <div className={cn("pb-5 pe-10 text-body leading-relaxed text-ink-700", contentClassName)}>
              {item.content}
            </div>
          </AccordionPrimitive.Content>
        </AccordionPrimitive.Item>
      ))}
    </AccordionPrimitive.Root>
  );
}
