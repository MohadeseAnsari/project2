"use client";

import { assistantCopy } from "@/content/workspace/assistant";
import { useWorkspace } from "@/components/workspace/WorkspaceProvider";
import { AssistantComposer } from "./AssistantComposer";
import {
  AssistantContextChips,
  AssistantSuggestions,
  AssistantThread,
  AssistantWelcome,
} from "./AssistantParts";

/**
 * Assistant-first home (/workspace): minimal, spacious conversation entry.
 * No KPI cards, no charts, no dashboard widgets.
 */
export function AssistantHome() {
  const { messages, activeServices } = useWorkspace();
  const hasMessages = messages.length > 0;

  if (!hasMessages) {
    return (
      <div className="mx-auto flex min-h-full w-full max-w-[820px] flex-col items-center justify-center px-4 py-10 sm:px-6">
        <div className="w-full">
          <AssistantWelcome variant="home" />
          <div className="mx-auto mt-7 w-full max-w-[720px]">
            <AssistantComposer variant="home" />
          </div>
          <div className="mt-4">
            <AssistantSuggestions limit={activeServices.length === 0 ? 3 : 4} />
          </div>
          <p className="mt-6 text-center text-[11px] leading-relaxed text-ink-500">
            {assistantCopy.disclaimer}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-full w-full max-w-[800px] flex-col px-4 sm:px-6">
      <h1 className="sr-only">گفتگو با دستیار تترا</h1>
      <div className="flex-1 py-6">
        <AssistantThread />
      </div>
      <div className="sticky bottom-0 z-10 bg-linear-to-t from-canvas-soft via-canvas-soft to-transparent pb-4 pt-5">
        <div className="mb-2.5 flex justify-center">
          <AssistantContextChips compact />
        </div>
        <AssistantComposer variant="page" />
        <p className="mt-2 text-center text-[11px] leading-relaxed text-ink-500">
          {assistantCopy.disclaimer}
        </p>
      </div>
    </div>
  );
}
