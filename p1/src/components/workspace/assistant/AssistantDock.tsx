"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Maximize2, X } from "lucide-react";
import { AssistantGlyph } from "@/components/brand/ModuleGlyph";
import { assistantCopy } from "@/content/workspace/assistant";
import { useWorkspace } from "@/components/workspace/WorkspaceProvider";
import { AssistantComposer } from "./AssistantComposer";
import {
  AssistantContextSelector,
  AssistantThread,
  AssistantWelcome,
} from "./AssistantParts";

/** Docked assistant panel content (sits inside the resizing end-side column). */
export function AssistantDock({ open }: { open: boolean }) {
  const { messages, closeAssistant } = useWorkspace();
  const rootRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  // Move focus into the composer when the user opens the dock
  useEffect(() => {
    if (open && !wasOpenRef.current) {
      wasOpenRef.current = true;
      const frame = window.requestAnimationFrame(() => {
        rootRef.current?.querySelector<HTMLTextAreaElement>("textarea")?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }
    if (!open) wasOpenRef.current = false;
    return undefined;
  }, [open]);

  // Escape closes the dock (defer to an open popover first)
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      if (document.querySelector("[data-radix-popper-content-wrapper]")) return;
      closeAssistant();
      document.getElementById("assistant-trigger")?.focus();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, closeAssistant]);

  const handleClose = () => {
    closeAssistant();
    document.getElementById("assistant-trigger")?.focus();
  };

  return (
    <div ref={rootRef} className="flex h-full min-h-0 flex-col bg-white">
      <div className="flex h-[60px] shrink-0 items-center justify-between gap-2 border-b border-ink-200 px-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-brand-50 text-brand-700 ring-1 ring-brand-200">
            <AssistantGlyph aria-hidden="true" className="size-4" />
          </span>
          <h2 className="truncate text-body-sm font-medium text-ink-900">دستیار تترا</h2>
        </div>
        <div className="flex shrink-0 items-center gap-0.5">
          <Link
            href="/workspace/assistant"
            aria-label="باز کردن در صفحه گفتگو"
            className="inline-flex size-9 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-canvas-tint hover:text-ink-900"
          >
            <Maximize2 aria-hidden="true" className="size-4" />
          </Link>
          <button
            type="button"
            onClick={handleClose}
            aria-label="بستن دستیار"
            className="inline-flex size-9 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-canvas-tint hover:text-ink-900"
          >
            <X aria-hidden="true" className="size-[18px]" />
          </button>
        </div>
      </div>

      <div className="flex shrink-0 items-center gap-2 border-b border-ink-200 px-3 py-2.5">
        <AssistantContextSelector />
      </div>

      <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {messages.length === 0 ? <AssistantWelcome variant="panel" /> : <AssistantThread />}
      </div>

      <div className="shrink-0 border-t border-ink-200 bg-white p-3">
        <AssistantComposer variant="panel" />
        <p className="mt-2 px-1 text-[11px] leading-relaxed text-ink-500">{assistantCopy.disclaimer}</p>
      </div>
    </div>
  );
}
