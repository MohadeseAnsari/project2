"use client";

import { useRef, useState } from "react";
import { ArrowUp, Loader2 } from "lucide-react";
import { assistantContextLabels } from "@/content/workspace/assistant";
import { useWorkspace } from "@/components/workspace/WorkspaceProvider";
import { cn } from "@/lib/utils/cn";

interface AssistantComposerProps {
  variant?: "home" | "panel" | "page";
  showContextLabel?: boolean;
}

const INPUT_IDS = {
  home: "assistant-home-input",
  panel: "assistant-panel-input",
  page: "assistant-page-input",
} as const;

/** Spacious assistant composer (Enter sends, Shift+Enter newline, IME-safe). */
export function AssistantComposer({ variant = "panel", showContextLabel = false }: AssistantComposerProps) {
  const { sendMessage, isReplying, assistantContext } = useWorkspace();
  const [value, setValue] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const inputId = INPUT_IDS[variant];

  const resize = () => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 148)}px`;
  };

  const submit = () => {
    const text = value.trim();
    if (!text || isReplying) return;
    sendMessage(text);
    setValue("");
    window.requestAnimationFrame(() => {
      if (textareaRef.current) textareaRef.current.style.height = "auto";
    });
  };

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        submit();
      }}
      className={cn(
        "rounded-[24px] border border-ink-200 bg-white shadow-sm transition-[border-color,box-shadow] duration-150 focus-within:border-brand-400 focus-within:shadow-focus",
        variant === "home" && "rounded-[26px] shadow-md",
      )}
    >
      <div className="flex flex-col p-2">
        {showContextLabel ? (
          <span className="px-2.5 pt-1.5 text-[11px] font-medium text-ink-500">
            زمینه: {assistantContextLabels[assistantContext]}
          </span>
        ) : null}

        <label htmlFor={inputId} className="sr-only">
          پیام شما به دستیار تترا
        </label>
        <textarea
          ref={textareaRef}
          id={inputId}
          rows={variant === "home" ? 2 : 1}
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            resize();
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              submit();
            }
          }}
          placeholder={variant === "home" ? "سؤال خود را بنویسید…" : "پیام خود را بنویسید…"}
          className="max-h-[148px] min-h-[44px] w-full resize-none bg-transparent px-2.5 py-2.5 text-body-sm leading-relaxed text-ink-900 outline-none placeholder:text-ink-500 focus-visible:outline-none"
        />

        <div className="flex items-center justify-between gap-3 px-1 pb-0.5">
          <p className="hidden text-[11px] text-ink-500 sm:block">
            Enter برای ارسال · Shift+Enter برای خط جدید
          </p>
          <span className="text-[11px] text-ink-500 sm:hidden">ارسال با دکمه</span>
          <button
            type="submit"
            disabled={!value.trim() || isReplying}
            aria-label="ارسال پیام"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-brand-900 text-white transition-[background-color,transform,opacity] duration-150 hover:bg-brand-800 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isReplying ? (
              <Loader2 aria-hidden="true" className="size-4 animate-spin motion-reduce:animate-none" />
            ) : (
              <ArrowUp aria-hidden="true" className="size-4" />
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
