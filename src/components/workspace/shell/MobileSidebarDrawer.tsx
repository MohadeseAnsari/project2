"use client";

import * as DialogPrimitive from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import type { ServiceId } from "@/content/modules";
import { cta } from "@/content/site";
import { SidebarNavList } from "./AppSidebar";

interface MobileSidebarDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  activeServices: readonly ServiceId[];
}

/** Off-canvas workspace navigation on mobile (<768px). Focus trap + Escape handled by Radix. */
export function MobileSidebarDrawer({ open, onOpenChange, activeServices }: MobileSidebarDrawerProps) {
  const close = () => onOpenChange(false);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[var(--z-drawer-dialog)] bg-[var(--scrim)] animate-fade" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-[var(--z-drawer-dialog)] flex h-dvh w-[min(88vw,320px)] flex-col bg-white shadow-xl outline-none animate-drawer-in"
        >
          <DialogPrimitive.Title className="sr-only">ناوبری محیط کار</DialogPrimitive.Title>

          <div className="flex h-[60px] shrink-0 items-center justify-between border-b border-ink-200 px-4">
            <Logo />
            <DialogPrimitive.Close
              aria-label="بستن منو"
              className="inline-flex size-10 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-canvas-tint hover:text-ink-900"
            >
              <X aria-hidden="true" className="size-5" />
            </DialogPrimitive.Close>
          </div>

          <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto px-3 py-4">
            <SidebarNavList collapsed={false} activeServices={activeServices} onNavigate={close} />
          </div>

          <div className="flex shrink-0 flex-col gap-2 border-t border-ink-200 p-4">
            <Button href={cta.demo.href} variant="secondary" size="sm" className="w-full justify-center" onClick={close}>
              {cta.demo.label}
            </Button>
            <p className="text-center text-[11px] text-ink-500">نسخه نمایشی</p>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
