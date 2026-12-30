"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence } from "motion/react";
import { ChevronDown, Menu } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { cta, mainNav } from "@/content/site";
import { useScrolled } from "@/lib/hooks/use-scroll-state";
import { cn } from "@/lib/utils/cn";
import { ProductsMegaMenu } from "./ProductsMegaMenu";
import { MobileNavDrawer } from "./MobileNavDrawer";

const MEGA_OPEN_DELAY = 110;
const MEGA_CLOSE_DELAY = 160;

export function FloatingHeader() {
  const pathname = usePathname();
  const scrolled = useScrolled(24);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const productsWrapRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const megaId = "products-mega-menu";
  const productsActive = pathname.startsWith("/products");

  const clearTimers = useCallback(() => {
    if (openTimer.current) {
      clearTimeout(openTimer.current);
      openTimer.current = null;
    }
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const openMega = useCallback(() => {
    clearTimers();
    setMegaOpen(true);
  }, [clearTimers]);

  const closeMega = useCallback(
    (restoreFocus = false) => {
      clearTimers();
      setMegaOpen(false);
      if (restoreFocus) triggerRef.current?.focus();
    },
    [clearTimers],
  );

  // Outside click closes mega menu
  useEffect(() => {
    if (!megaOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!productsWrapRef.current?.contains(event.target as Node)) {
        closeMega(false);
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [megaOpen, closeMega]);

  useEffect(() => clearTimers, [clearTimers]);

  const handlePointerEnter = () => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      if (closeTimer.current) {
        clearTimeout(closeTimer.current);
        closeTimer.current = null;
      }
      if (!megaOpen) {
        openTimer.current = setTimeout(() => setMegaOpen(true), MEGA_OPEN_DELAY);
      }
    }
  };

  const handlePointerLeave = () => {
    if (openTimer.current) {
      clearTimeout(openTimer.current);
      openTimer.current = null;
    }
    if (megaOpen) {
      closeTimer.current = setTimeout(() => setMegaOpen(false), MEGA_CLOSE_DELAY);
    }
  };

  const focusFirstLink = () => {
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => firstLinkRef.current?.focus());
    });
  };

  const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openMega();
      focusFirstLink();
    }
  };

  const handleProductsKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape") {
      event.stopPropagation();
      closeMega(true);
    }
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-[var(--z-header)] px-3 md:top-4 md:px-5">
      <div className="pointer-events-auto relative mx-auto w-full max-w-[var(--container-max)]">
        <div
          className="glass flex h-[var(--header-height)] items-center justify-between gap-3 rounded-header px-3 transition-[height,background-color,box-shadow] duration-200 ease-standard data-[scrolled=true]:h-[var(--header-height-scrolled)] sm:px-4"
          data-scrolled={scrolled}
        >
          <Link
            href="/"
            aria-label="تترا — صفحه اصلی"
            onClick={() => closeMega(false)}
            className="inline-flex shrink-0 items-center rounded-input px-1.5 py-1"
          >
            <Logo />
          </Link>

          <nav aria-label="ناوبری اصلی" className="hidden items-center lg:flex">
            <ul className="flex items-center gap-0.5">
              <li
                ref={productsWrapRef}
                className="relative"
                onMouseEnter={handlePointerEnter}
                onMouseLeave={handlePointerLeave}
              >
                <button
                  ref={triggerRef}
                  type="button"
                  aria-expanded={megaOpen}
                  aria-controls={megaId}
                  aria-haspopup="true"
                  onClick={() => {
                    if (megaOpen) closeMega(false);
                    else openMega();
                  }}
                  onKeyDown={handleTriggerKeyDown}
                  className={cn(
                    "inline-flex h-10 items-center gap-1 rounded-pill px-3.5 text-body-sm font-medium transition-colors",
                    megaOpen || productsActive
                      ? "bg-white/70 text-ink-900"
                      : "text-ink-700 hover:bg-white/60 hover:text-ink-900",
                  )}
                >
                  محصولات
                  <ChevronDown
                    aria-hidden="true"
                    className={cn(
                      "size-4 text-ink-500 transition-transform duration-200 motion-reduce:transition-none",
                      megaOpen && "rotate-180 text-ink-800",
                    )}
                  />
                </button>
              </li>

              {mainNav.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => closeMega(false)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex h-10 items-center rounded-pill px-3.5 text-body-sm font-medium transition-colors",
                        active ? "text-ink-900" : "text-ink-700 hover:bg-white/60 hover:text-ink-900",
                      )}
                    >
                      {item.label}
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-3.5 bottom-1 h-[2px] rounded-full bg-brand-600"
                        />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-1.5">
            <Button href={cta.demo.href} size="sm" className="h-10 px-4 sm:px-5" onClick={() => closeMega(false)}>
              {cta.demo.label}
            </Button>
            <button
              type="button"
              aria-label="باز کردن منو"
              aria-expanded={mobileOpen}
              onClick={() => {
                closeMega(false);
                setMobileOpen(true);
              }}
              className="inline-flex size-10 items-center justify-center rounded-full text-ink-800 transition-colors hover:bg-white/70 lg:hidden"
            >
              <Menu aria-hidden="true" className="size-5" />
            </button>
          </div>
        </div>

        <div
          className="absolute start-0 top-full hidden pt-2.5 lg:block"
          onMouseEnter={handlePointerEnter}
          onMouseLeave={handlePointerLeave}
          onKeyDown={handleProductsKeyDown}
        >
          <AnimatePresence>
            {megaOpen ? (
              <ProductsMegaMenu
                key="products-mega-menu"
                id={megaId}
                firstLinkRef={firstLinkRef}
                onNavigate={() => closeMega(false)}
                isActive={pathname === "/workspace"}
              />
            ) : null}
          </AnimatePresence>
        </div>
      </div>

      <MobileNavDrawer open={mobileOpen} onOpenChange={setMobileOpen} />
    </header>
  );
}
