"use client";

import { useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import Link from "next/link";
import { ChevronDown, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { IconTile } from "@/components/brand/IconTile";
import { Button } from "@/components/ui/Button";
import { MODULES } from "@/content/modules";
import { cta, mainNav } from "@/content/site";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

interface MobileNavDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileNavDrawer({ open, onOpenChange }: MobileNavDrawerProps) {
  const pathname = usePathname();
  const [productsOpen, setProductsOpen] = useState(pathname.startsWith("/products"));

  // Close drawer whenever route changes
  useEffect(() => {
    onOpenChange(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-[var(--z-drawer-dialog)] bg-[var(--scrim)] animate-fade" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-[var(--z-drawer-dialog)] flex h-dvh w-[min(90vw,348px)] flex-col bg-white shadow-xl outline-none animate-drawer-in"
        >
          <DialogPrimitive.Title className="sr-only">منوی ناوبری</DialogPrimitive.Title>

          <div className="flex items-center justify-between border-b border-ink-200 px-5 py-4">
            <DialogPrimitive.Close asChild>
              <Link href="/" aria-label="تترا — صفحه اصلی" onClick={() => onOpenChange(false)}>
                <Logo />
              </Link>
            </DialogPrimitive.Close>
            <DialogPrimitive.Close
              aria-label="بستن منو"
              className="inline-flex size-10 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-canvas-tint hover:text-ink-900"
            >
              <X aria-hidden="true" className="size-5" />
            </DialogPrimitive.Close>
          </div>

          <nav aria-label="ناوبری موبایل" className="flex-1 overflow-y-auto px-4 py-5">
            <div>
              <button
                type="button"
                aria-expanded={productsOpen}
                aria-controls="mobile-products"
                onClick={() => setProductsOpen((v) => !v)}
                className="flex w-full items-center justify-between rounded-[14px] px-3 py-3 text-start text-body font-medium text-ink-900 transition-colors hover:bg-canvas-soft"
              >
                <span className={cn(pathname.startsWith("/products") && "text-brand-700")}>محصولات</span>
                <ChevronDown
                  aria-hidden="true"
                  className={cn(
                    "size-5 text-ink-500 transition-transform duration-200 motion-reduce:transition-none",
                    productsOpen && "rotate-180",
                  )}
                />
              </button>
              <div
                id="mobile-products"
                hidden={!productsOpen}
                className="mt-1 flex flex-col gap-1 ps-1"
              >
                {MODULES.map((mod) => (
                  <Link
                    key={mod.id}
                    href={`/products/${mod.slug}`}
                    onClick={() => onOpenChange(false)}
                    className="flex items-center gap-3 rounded-[15px] p-2.5 transition-colors hover:bg-canvas-soft"
                  >
                    <IconTile id={mod.id} size="sm" />
                    <span className="flex min-w-0 flex-col">
                      <span className="text-body-sm font-medium text-ink-900">{mod.name}</span>
                      <span className="line-clamp-1 text-body-xs text-ink-600">{mod.role}</span>
                    </span>
                  </Link>
                ))}
                <Link
                  href="/products"
                  onClick={() => onOpenChange(false)}
                  className="mt-1 rounded-[12px] px-2.5 py-2 text-body-sm font-medium text-brand-700 underline-offset-4 hover:underline"
                >
                  همه محصولات
                </Link>
              </div>
            </div>

            <div className="my-4 h-px bg-ink-200" />

            <ul className="flex flex-col">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => onOpenChange(false)}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={cn(
                      "block rounded-[14px] px-3 py-3 text-body font-medium transition-colors hover:bg-canvas-soft",
                      pathname === item.href ? "text-brand-700" : "text-ink-800",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={cta.workspace.href}
                  onClick={() => onOpenChange(false)}
                  className="block rounded-[14px] px-3 py-3 text-body font-medium text-ink-800 transition-colors hover:bg-canvas-soft"
                >
                  محیط کار تترا
                </Link>
              </li>
            </ul>
          </nav>

          <div className="border-t border-ink-200 p-4">
            <Button href={cta.demo.href} className="w-full" onClick={() => onOpenChange(false)}>
              {cta.demo.label}
            </Button>
            <p className="mt-3 text-center text-body-xs text-ink-500">نسخه نمایشی محصول</p>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
