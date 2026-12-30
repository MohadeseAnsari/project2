"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

export const Dialog = DialogPrimitive.Root;
export const DialogTrigger = DialogPrimitive.Trigger;
export const DialogClose = DialogPrimitive.Close;
export const DialogTitle = DialogPrimitive.Title;
export const DialogDescription = DialogPrimitive.Description;

interface DialogContentProps {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  closeLabel?: string;
  /** Hide the built-in close button when the content supplies its own */
  hideClose?: boolean;
}

export function DialogOverlay({ className }: { className?: string }) {
  return (
    <DialogPrimitive.Overlay
      className={cn(
        "fixed inset-0 z-[var(--z-drawer-dialog)] bg-[var(--scrim)] animate-fade",
        className,
      )}
    />
  );
}

export function DialogContent({
  title,
  description,
  children,
  className,
  closeLabel = "بستن",
  hideClose = false,
}: DialogContentProps) {
  return (
    <DialogPrimitive.Portal>
      <DialogOverlay />
      <DialogPrimitive.Content
        className={cn(
          "fixed left-1/2 top-1/2 z-[var(--z-drawer-dialog)] max-h-[min(88dvh,720px)] w-[calc(100vw-32px)] max-w-lg -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-panel border border-ink-200 bg-white p-6 shadow-xl animate-fade focus:outline-none sm:p-7",
          className,
        )}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <DialogPrimitive.Title className="text-h3 font-medium text-ink-900">{title}</DialogPrimitive.Title>
            {description ? (
              <DialogPrimitive.Description className="mt-2 text-body-sm leading-relaxed text-ink-600">
                {description}
              </DialogPrimitive.Description>
            ) : null}
          </div>
          {!hideClose ? (
            <DialogPrimitive.Close
              aria-label={closeLabel}
              className="-me-1 -mt-1 inline-flex size-9 shrink-0 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-canvas-tint hover:text-ink-900"
            >
              <X aria-hidden="true" className="size-5" />
            </DialogPrimitive.Close>
          ) : null}
        </div>
        <div className="mt-5">{children}</div>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}
