"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { ArrowLeft, Check, ChevronDown, Settings2 } from "lucide-react";
import { AssistantGlyph, ModuleGlyph } from "@/components/brand/ModuleGlyph";
import { Badge } from "@/components/ui/Badge";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/Popover";
import type { ServiceId } from "@/content/modules";
import {
  assistantContextLabels,
  assistantCopy,
  assistantSuggestions,
} from "@/content/workspace/assistant";
import { useWorkspace } from "@/components/workspace/WorkspaceProvider";
import type { AssistantContext, AssistantMessage } from "@/lib/workspace/types";
import { cn } from "@/lib/utils/cn";

/* --------------------------- Context chips --------------------------- */

export function AssistantContextChips({ compact = false }: { compact?: boolean }) {
  const { assistantContext, setAssistantContext, activeServices } = useWorkspace();
  const options: AssistantContext[] = ["general", ...activeServices];

  return (
    <div
      role="group"
      aria-label="زمینه گفتگو"
      className="flex flex-wrap items-center justify-center gap-1.5"
    >
      {options.map((context) => {
        const selected = assistantContext === context;
        const isGeneral = context === "general";
        const label = assistantContextLabels[context];
        return (
          <button
            key={context}
            type="button"
            data-module={isGeneral ? "brand" : (context as ServiceId)}
            aria-pressed={selected}
            onClick={() => setAssistantContext(context)}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-pill border font-medium transition-colors duration-150",
              compact ? "h-8 px-2.5 text-[11px]" : "h-9 px-3.5 text-body-xs",
              selected
                ? isGeneral
                  ? "border-brand-900 bg-brand-900 text-white"
                  : "border-transparent bg-[var(--module-ink)] text-white"
                : "border-ink-200 bg-white text-ink-700 hover:border-ink-300 hover:bg-canvas-soft hover:text-ink-900",
            )}
          >
            {isGeneral ? (
              <AssistantGlyph aria-hidden="true" className="size-3.5" />
            ) : (
              <ModuleGlyph id={context as ServiceId} aria-hidden="true" className="size-3.5" />
            )}
            {label}
          </button>
        );
      })}
    </div>
  );
}

/* ------------------------- Context selector -------------------------- */

export function AssistantContextSelector() {
  const { assistantContext, setAssistantContext, activeServices } = useWorkspace();
  const [open, setOpen] = useState(false);
  const options: AssistantContext[] = ["general", ...activeServices];

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label={`انتخاب زمینه گفتگو: ${assistantContextLabels[assistantContext]}`}
          className="inline-flex h-9 max-w-full items-center gap-1.5 rounded-pill border border-ink-200 bg-white px-3 text-body-xs font-medium text-ink-800 transition-colors hover:border-ink-300 hover:bg-canvas-soft"
        >
          <span className="truncate">زمینه: {assistantContextLabels[assistantContext]}</span>
          <ChevronDown
            aria-hidden="true"
            className={cn(
              "size-3.5 shrink-0 text-ink-500 transition-transform duration-150 motion-reduce:transition-none",
              open && "rotate-180",
            )}
          />
        </button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-64 p-1.5">
        <p className="px-2.5 pb-1.5 pt-1 text-[11px] font-medium text-ink-500">زمینه گفتگو</p>
        <div role="group" aria-label="زمینه‌های گفتگو" className="flex flex-col gap-0.5">
          {options.map((context) => {
            const selected = assistantContext === context;
            const isGeneral = context === "general";
            return (
              <button
                key={context}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setAssistantContext(context);
                  setOpen(false);
                }}
                className={cn(
                  "flex w-full items-center gap-2.5 rounded-[12px] px-2.5 py-2 text-start text-body-sm transition-colors",
                  selected ? "bg-canvas-tint font-medium text-ink-900" : "text-ink-700 hover:bg-canvas-soft",
                )}
              >
                <span
                  data-module={isGeneral ? "brand" : (context as ServiceId)}
                  className="inline-flex size-7 shrink-0 items-center justify-center rounded-[9px] bg-[var(--module-soft)] text-[var(--module-ink)]"
                >
                  {isGeneral ? (
                    <AssistantGlyph aria-hidden="true" className="size-4" />
                  ) : (
                    <ModuleGlyph id={context as ServiceId} aria-hidden="true" className="size-4" />
                  )}
                </span>
                <span className="flex-1 truncate">{assistantContextLabels[context]}</span>
                {selected ? <Check aria-hidden="true" className="size-4 shrink-0 text-brand-600" /> : null}
              </button>
            );
          })}
        </div>
        <div className="mt-1 border-t border-ink-200 pt-1">
          <Link
            href="/workspace/settings"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 rounded-[12px] px-2.5 py-2 text-body-xs font-medium text-ink-600 transition-colors hover:bg-canvas-soft hover:text-ink-900"
          >
            <Settings2 aria-hidden="true" className="size-3.5" />
            مدیریت سرویس‌ها
          </Link>
        </div>
      </PopoverContent>
    </Popover>
  );
}

/* ---------------------------- Suggestions ---------------------------- */

export function AssistantSuggestions({
  limit = 4,
  className,
}: {
  limit?: number;
  className?: string;
}) {
  const { assistantContext, activeServices, sendMessage, isReplying } = useWorkspace();
  const contextValid =
    assistantContext === "general" || activeServices.includes(assistantContext);
  const activeContext: AssistantContext = contextValid ? assistantContext : "general";
  const prompts = (assistantSuggestions[activeContext] ?? []).slice(0, limit);

  if (prompts.length === 0) return null;

  return (
    <div className={cn("flex flex-wrap items-center justify-center gap-1.5", className)}>
      {prompts.map((prompt) => (
        <button
          key={prompt}
          type="button"
          disabled={isReplying}
          onClick={() => sendMessage(prompt)}
          className="inline-flex min-h-8 items-center rounded-pill border border-ink-200 bg-white px-3 py-1.5 text-start text-body-xs leading-5 text-ink-700 transition-colors hover:border-ink-300 hover:bg-canvas-soft hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {prompt}
        </button>
      ))}
    </div>
  );
}

/* -------------------------- Thinking indicator ----------------------- */

export function ThinkingIndicator() {
  return (
    <div className="flex items-start gap-2.5">
      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-brand-50 text-brand-700 ring-1 ring-brand-200">
        <AssistantGlyph aria-hidden="true" className="size-4" />
      </span>
      <div className="rounded-[18px] rounded-ss-[6px] border border-ink-200 bg-white px-4 py-3 shadow-xs">
        <div className="flex items-center gap-2 text-body-xs text-ink-500">
          <span aria-hidden="true" className="flex items-center gap-1">
            <span className="size-1.5 animate-pulse rounded-full bg-ink-400" />
            <span className="size-1.5 animate-pulse rounded-full bg-ink-400 [animation-delay:150ms]" />
            <span className="size-1.5 animate-pulse rounded-full bg-ink-400 [animation-delay:300ms]" />
          </span>
          <span className="sr-only">{assistantCopy.thinking}</span>
          <span aria-hidden="true">در حال آماده‌سازی پاسخ نمایشی…</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------- Message item --------------------------- */

export function AssistantMessageItem({ message }: { message: AssistantMessage }) {
  const { sendMessage, isReplying } = useWorkspace();

  if (message.role === "user") {
    return (
      <div className="flex justify-start">
        <div className="max-w-[86%] rounded-[18px] rounded-se-[6px] bg-brand-900 px-4 py-2.5 text-body-sm leading-relaxed text-white">
          <p className="whitespace-pre-line">{message.text}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2.5">
      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-brand-50 text-brand-700 ring-1 ring-brand-200">
        <AssistantGlyph aria-hidden="true" className="size-4" />
      </span>
      <div className="min-w-0 max-w-[90%]">
        <div className="mb-1.5 flex flex-wrap items-center gap-2">
          <span className="text-[11px] font-medium text-ink-600">دستیار تترا</span>
          <Badge tone="neutral" size="sm">
            {assistantCopy.replyBadge}
          </Badge>
          {message.context !== "general" ? (
            <span className="text-[11px] text-ink-500">
              زمینه: {assistantContextLabels[message.context]}
            </span>
          ) : null}
        </div>

        <div className="rounded-[18px] rounded-ss-[6px] border border-ink-200 bg-white px-4 py-3 shadow-xs">
          <p className="whitespace-pre-line text-body-sm leading-[1.9] text-ink-700">{message.text}</p>

          {message.blocks?.map((block, index) =>
            block.kind === "links" && block.links.length > 0 ? (
              <div key={index} className="mt-3 flex flex-wrap gap-1.5 border-t border-ink-200 pt-3">
                {block.links.map((link) => (
                  <Link
                    key={`${link.href}-${link.label}`}
                    href={link.href}
                    className="inline-flex items-center gap-1 rounded-pill border border-brand-200 bg-brand-50 px-3 py-1.5 text-body-xs font-medium text-brand-700 transition-colors hover:bg-brand-100"
                  >
                    {link.label}
                    <ArrowLeft aria-hidden="true" className="size-3" />
                  </Link>
                ))}
              </div>
            ) : null,
          )}

          {message.followUps && message.followUps.length > 0 ? (
            <div className="mt-3 flex flex-wrap gap-1.5" aria-label="پیشنهادهای بعدی">
              {message.followUps.map((followUp) => (
                <button
                  key={followUp}
                  type="button"
                  disabled={isReplying}
                  onClick={() => sendMessage(followUp, message.context)}
                  className="inline-flex min-h-8 items-center rounded-pill border border-ink-200 bg-canvas-soft px-3 py-1.5 text-start text-[11px] leading-5 text-ink-700 transition-colors hover:border-ink-300 hover:bg-white hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {followUp}
                </button>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- Thread ------------------------------ */

export function AssistantThread() {
  const { messages, isReplying } = useWorkspace();
  const reduced = useReducedMotion();
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end", behavior: reduced ? "auto" : "smooth" });
  }, [messages.length, isReplying, reduced]);

  return (
    <div className="flex flex-col gap-5">
      <div className="sr-only" aria-live="polite">
        {isReplying ? assistantCopy.thinking : messages.length > 0 ? "پاسخ نمایشی دریافت شد." : ""}
      </div>
      {messages.map((message) => (
        <div key={message.id} className="animate-fade">
          <AssistantMessageItem message={message} />
        </div>
      ))}
      {isReplying ? <ThinkingIndicator /> : null}
      <div ref={endRef} aria-hidden="true" className="h-px w-full" />
    </div>
  );
}

/* --------------------------- Welcome block --------------------------- */

export function AssistantWelcome({ variant }: { variant: "home" | "panel" | "page" }) {
  const { activeServices, messages } = useWorkspace();
  const noServices = activeServices.length === 0;

  if (variant === "panel") {
    return (
      <div className="flex flex-col items-start gap-3 py-2">
        <p className="text-body-sm font-medium text-ink-900">{assistantCopy.dockWelcome}</p>
        <p className="text-body-xs leading-relaxed text-ink-600">
          {noServices ? assistantCopy.zeroServicesLead : assistantCopy.dockLead}
        </p>
        <AssistantSuggestions limit={3} className="justify-start" />
      </div>
    );
  }

  const WelcomeHeading = variant === "home" ? "h1" : "h2";

  return (
    <div className="flex flex-col items-center text-center">
      <span className="inline-flex size-14 items-center justify-center rounded-[18px] bg-brand-50 text-brand-700 ring-1 ring-brand-200">
        <AssistantGlyph aria-hidden="true" className="size-7" />
      </span>
      <WelcomeHeading className="mt-5 max-w-2xl text-h2 font-bold text-ink-900">
        {assistantCopy.greetingTitle}
      </WelcomeHeading>
      <p className="measure-lead mt-3 text-body text-ink-600">
        {noServices ? assistantCopy.zeroServicesLead : assistantCopy.greetingLead}
      </p>

      {variant === "home" && messages.length === 0 ? (
        <div className="mt-6">
          <AssistantContextChips />
        </div>
      ) : null}
    </div>
  );
}
