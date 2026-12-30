"use client";

import { RotateCcw } from "lucide-react";
import { assistantCopy } from "@/content/workspace/assistant";
import { useWorkspace } from "@/components/workspace/WorkspaceProvider";
import { AssistantComposer } from "./AssistantComposer";
import {
  AssistantContextChips,
  AssistantSuggestions,
  AssistantThread,
  AssistantWelcome,
} from "./AssistantParts";

/** Dedicated full conversation route (/workspace/assistant) — shares the same thread store. */
export function AssistantFullPage() {
  const { messages, newConversation, isReplying } = useWorkspace();
  const hasMessages = messages.length > 0;

  return (
    <div className="mx-auto flex min-h-full w-full max-w-[840px] flex-col px-4 py-6 sm:px-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-h2 font-medium text-ink-900">دستیار تترا</h1>
          <p className="mt-1.5 text-body-xs leading-relaxed text-ink-500">
            گفتگوی کامل · پاسخ‌ها نمایشی‌اند و از پیش تعیین شده‌اند.
          </p>
        </div>
        <button
          type="button"
          onClick={newConversation}
          disabled={!hasMessages || isReplying}
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-pill border border-ink-200 bg-white px-3.5 text-body-xs font-medium text-ink-700 transition-colors hover:border-ink-300 hover:bg-canvas-soft hover:text-ink-900 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <RotateCcw aria-hidden="true" className="size-3.5" />
          {assistantCopy.newConversation}
        </button>
      </div>

      <div className="mt-4">
        <AssistantContextChips />
      </div>

      {hasMessages ? (
        <div className="mt-6 flex-1">
          <AssistantThread />
        </div>
      ) : (
        <div className="flex flex-1 flex-col items-center justify-center py-10">
          <AssistantWelcome variant="page" />
          <div className="mt-5 w-full">
            <AssistantSuggestions limit={4} />
          </div>
        </div>
      )}

      <div className="sticky bottom-0 z-10 mt-4 bg-linear-to-t from-canvas-soft via-canvas-soft to-transparent pb-4 pt-5">
        <AssistantComposer variant="page" />
        <p className="mt-2 text-center text-[11px] leading-relaxed text-ink-500">
          {assistantCopy.disclaimer}
        </p>
      </div>
    </div>
  );
}
