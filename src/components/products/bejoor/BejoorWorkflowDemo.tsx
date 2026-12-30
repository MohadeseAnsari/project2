"use client";

import { useState } from "react";
import { Check, Clock, Globe, Rss, RadioTower } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import {
  bejoorDemoDigest,
  bejoorDemoSources,
  bejoorDemoStages,
  type BejoorStageId,
} from "@/content/products";
import { toPersianDigits } from "@/lib/format";
import { cn } from "@/lib/utils/cn";

type PublishMode = "auto" | "review";

const STAGE_ICONS = {
  fetch: Rss,
  extract: Globe,
  draft: Clock,
  publish: Check,
} as const;

const SOURCE_ICONS = [Rss, Globe, RadioTower] as const;

/** Bejoor: four-stage workflow with human-in-the-loop vs auto publication. */
export function BejoorWorkflowDemo() {
  const [activeId, setActiveId] = useState<BejoorStageId>("fetch");
  const [mode, setMode] = useState<PublishMode>("review");
  const stage = bejoorDemoStages.find((item) => item.id === activeId) ?? bejoorDemoStages[0];
  const stageIndex = bejoorDemoStages.findIndex((item) => item.id === activeId);

  return (
    <div data-module="bejoor" className="overflow-hidden rounded-panel border border-[var(--module-line)] bg-white shadow-sm">
      <div className="grid lg:grid-cols-[1.08fr_0.92fr]">
        {/* Stage board + detail */}
        <div className="border-b border-ink-200 p-5 sm:p-6 lg:border-b-0 lg:border-e">
          <p className="text-overline font-medium text-[var(--module-ink)]">مرحله‌ها را انتخاب کنید</p>
          <ol className="mt-4 grid gap-2 sm:grid-cols-2" aria-label="چهار مرحله گردش‌کار بجور">
            {bejoorDemoStages.map((item, index) => {
              const Icon = STAGE_ICONS[item.id];
              const active = item.id === activeId;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    aria-pressed={active}
                    onClick={() => setActiveId(item.id)}
                    className={cn(
                      "flex w-full items-center gap-3 rounded-[16px] border p-3 text-start transition-[border-color,background-color,box-shadow] duration-150",
                      active
                        ? "border-[var(--module-color)] bg-[var(--module-wash)] shadow-xs"
                        : "border-ink-200 bg-white hover:border-[var(--module-line)] hover:bg-canvas-soft",
                    )}
                  >
                    <span
                      className={cn(
                        "inline-flex size-9 shrink-0 items-center justify-center rounded-[11px] ring-1 transition-colors",
                        active
                          ? "bg-[var(--module-ink)] text-white ring-transparent"
                          : "bg-[var(--module-soft)] text-[var(--module-ink)] ring-[var(--module-line)]",
                      )}
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2">
                        <span className="text-body-sm font-medium text-ink-900">
                          {toPersianDigits(index + 1)}. {item.title}
                        </span>
                      </span>
                      <span className="mt-0.5 block text-[11px] text-ink-500" dir="ltr">
                        {item.latin}
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>

          <div key={activeId} className="animate-fade mt-4 rounded-[18px] border border-ink-200 bg-canvas-soft p-4">
            <p className="text-body-sm font-medium text-ink-900">
              مرحله {toPersianDigits(stageIndex + 1)}: {stage.title}
            </p>
            <p className="mt-1.5 text-body-sm leading-relaxed text-ink-600">{stage.body}</p>
            <ul className="mt-3 flex list-none flex-col gap-2">
              {stage.points.map((point) => (
                <li key={point} className="flex gap-2.5 text-body-sm text-ink-700">
                  <span aria-hidden="true" className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-[var(--module-color)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            {activeId === "fetch" ? (
              <ul className="mt-4 flex flex-col gap-1.5 border-t border-ink-200 pt-3">
                {bejoorDemoSources.map((source, index) => {
                  const SourceIcon = SOURCE_ICONS[index] ?? Rss;
                  return (
                    <li key={source.name} className="flex items-center justify-between gap-2 rounded-[10px] bg-white px-3 py-2 text-body-xs ring-1 ring-ink-200">
                      <span className="flex min-w-0 items-center gap-2">
                        <SourceIcon aria-hidden="true" className="size-3.5 shrink-0 text-[var(--module-ink)]" />
                        <span className="truncate text-ink-700">{source.name}</span>
                      </span>
                      <span className="shrink-0 text-[11px] text-ink-500">
                        {source.type} · {source.interval}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        </div>

        {/* Publication mode + digest preview */}
        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-overline font-medium text-[var(--module-ink)]">حالت انتشار</p>
            <Badge tone="neutral" size="sm">
              نمایشی
            </Badge>
          </div>
          <SegmentedControl
            ariaLabel="حالت انتشار خروجی"
            className="mt-3"
            value={mode}
            onValueChange={(next) => setMode(next === "auto" ? "auto" : "review")}
            options={[
              { value: "auto", label: "انتشار خودکار" },
              { value: "review", label: "تأیید کارشناس" },
            ]}
          />
          <p className="mt-3 text-body-xs leading-relaxed text-ink-600">
            {mode === "auto"
              ? "در حالت خودکار، خروجی برای فرایندهای تأییدشده بدون توقف منتشر می‌شود (Human in the Loop غیرفعال)."
              : "در حالت تأیید کارشناس، خروجی پیش از انتشار برای بررسی شما آماده می‌شود (Human in the Loop فعال)."}
          </p>

          {/* Path indicator */}
          <div className="mt-4 flex items-center gap-1" aria-hidden="true">
            {bejoorDemoStages.map((item) => (
              <span
                key={item.id}
                className={cn(
                  "h-1.5 flex-1 rounded-full transition-colors duration-200",
                  item.id === "publish" && mode === "review"
                    ? "border border-dashed border-[var(--module-color)] bg-[var(--module-wash)]"
                    : "bg-[var(--module-color)] opacity-70",
                )}
              />
            ))}
          </div>

          <div className="mt-4 rounded-[18px] border border-[var(--module-line)] bg-[var(--module-wash)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-body-xs font-medium text-[var(--module-ink)]">گزارش آماده</span>
              <Badge tone={mode === "auto" ? "success" : "warning"} size="sm" dot>
                {mode === "auto" ? "منتشرشده (نمایشی)" : "در انتظار تأیید کارشناس"}
              </Badge>
            </div>
            <h3 className="mt-2.5 text-h4 font-medium text-ink-900">{bejoorDemoDigest.title}</h3>
            <p className="mt-2 text-body-sm leading-relaxed text-ink-700">{bejoorDemoDigest.summary}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2 text-body-xs text-ink-500">
              <span>{toPersianDigits(bejoorDemoDigest.sources)} منبع</span>
              <span aria-hidden="true">·</span>
              <span>{toPersianDigits(bejoorDemoDigest.items)} مطلب پردازش‌شده</span>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {bejoorDemoDigest.destinations.map((dest) => (
                <span
                  key={dest}
                  className="rounded-pill bg-white px-2.5 py-1 text-[11px] font-medium text-[var(--module-ink)] ring-1 ring-[var(--module-line)]"
                >
                  {dest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="border-t border-ink-200 bg-canvas-soft px-5 py-3 text-body-xs text-ink-500">
        منابع، مطالب و تنظیمات این نمایش، نمایشی‌اند و به سامانه واقعی متصل نیستند.
      </p>
    </div>
  );
}
