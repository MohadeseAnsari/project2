"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowLeft, Layers, MessageSquareText } from "lucide-react";
import { IconTile } from "@/components/brand/IconTile";
import { ModulePreviewArt } from "@/components/brand/ModulePreviewArt";
import { MODULES } from "@/content/modules";
import { megaMenuItemMotion, megaMenuMotion } from "@/lib/motion";

interface ProductsMegaMenuProps {
  id: string;
  firstLinkRef: React.Ref<HTMLAnchorElement>;
  onNavigate: () => void;
  isActive: boolean;
}

/** Desktop products mega menu with visual previews (animated with Framer Motion). */
export function ProductsMegaMenu({ id, firstLinkRef, onNavigate, isActive }: ProductsMegaMenuProps) {
  return (
    <motion.div
      id={id}
      role="region"
      aria-label="محصولات تترا"
      variants={megaMenuMotion}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="glass-strong w-[min(880px,calc(100vw-48px))] rounded-panel p-5 shadow-xl"
    >
      <div className="flex items-start justify-between gap-6 px-1 pb-4">
        <div>
          <p className="text-overline text-brand-700">محصولات تترا</p>
          <p className="mt-1.5 text-h4 font-medium text-ink-900">چهار ماژول متصل، روی یک زیرساخت مشترک</p>
          <p className="mt-1 text-body-sm text-ink-600">ماژولار شروع کنید؛ یکپارچه کار کنید.</p>
        </div>
        <Link
          href="/products"
          onClick={onNavigate}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-pill px-3 py-2 text-body-sm font-medium text-brand-700 transition-colors hover:bg-brand-50 hover:text-brand-900"
        >
          همه محصولات
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Link>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        {MODULES.map((mod, index) => (
          <motion.div key={mod.id} variants={megaMenuItemMotion}>
            <Link
              ref={index === 0 ? firstLinkRef : undefined}
              href={`/products/${mod.slug}`}
              onClick={onNavigate}
              data-module={mod.id}
              className="group relative flex min-h-[128px] flex-col rounded-[18px] border border-ink-200 bg-white p-4 pe-[104px] transition-[border-color,background-color,box-shadow] duration-150 hover:border-[var(--module-line)] hover:bg-[var(--module-wash)] hover:shadow-sm"
            >
              <span className="flex items-center gap-3">
                <IconTile id={mod.id} size="sm" />
                <span className="text-h4 font-medium text-ink-900 transition-colors group-hover:text-[var(--module-ink)]">
                  {mod.name}
                </span>
              </span>
              <span className="mt-2.5 text-body-xs leading-relaxed text-ink-600">{mod.role}</span>
              <ModulePreviewArt
                id={mod.id}
                className="pointer-events-none absolute bottom-2.5 end-2 w-[96px] opacity-95 transition-transform duration-200 group-hover:-translate-y-0.5 motion-reduce:transition-none"
              />
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-4 grid gap-2 border-t border-ink-200 pt-3 sm:grid-cols-2">
        <Link
          href="/infrastructure"
          onClick={onNavigate}
          className="flex items-center gap-2.5 rounded-[14px] px-3 py-2.5 text-body-sm font-medium text-ink-700 transition-colors hover:bg-canvas-tint hover:text-ink-900"
        >
          <span className="inline-flex size-8 items-center justify-center rounded-[10px] bg-brand-50 text-brand-700 ring-1 ring-brand-200">
            <Layers aria-hidden="true" className="size-4" />
          </span>
          زیرساخت و مدل‌های زبانی
        </Link>
        <Link
          href="/workspace"
          onClick={onNavigate}
          className="flex items-center gap-2.5 rounded-[14px] px-3 py-2.5 text-body-sm font-medium text-ink-700 transition-colors hover:bg-canvas-tint hover:text-ink-900"
        >
          <span className="inline-flex size-8 items-center justify-center rounded-[10px] bg-canvas-tint text-ink-700 ring-1 ring-ink-200">
            <MessageSquareText aria-hidden="true" className="size-4" />
          </span>
          آشنایی با محیط کار تترا
          {isActive ? <span className="sr-only">(صفحه فعال)</span> : null}
        </Link>
      </div>
    </motion.div>
  );
}
