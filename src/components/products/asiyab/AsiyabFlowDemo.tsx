"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useInView, useReducedMotion } from "motion/react";
import { Check, FileAudio, FileImage, FileSpreadsheet, FileText, FileType } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Chip } from "@/components/ui/Chip";
import { asiyabSamples, asiyabStageLabels } from "@/content/products";
import { toPersianDigits } from "@/lib/format";
import { cn } from "@/lib/utils/cn";

const SAMPLE_ICONS = {
  pdf: FileText,
  word: FileType,
  excel: FileSpreadsheet,
  image: FileImage,
  audio: FileAudio,
} as const;

const LAST_STAGE = asiyabStageLabels.length;

/** Asiyab: file type → extraction pipeline → searchable output. */
export function AsiyabFlowDemo() {
  const [sampleId, setSampleId] = useState(asiyabSamples[0].id);
  const [stage, setStage] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const inView = useInView(rootRef, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();

  const sample = useMemo(
    () => asiyabSamples.find((item) => item.id === sampleId) ?? asiyabSamples[0],
    [sampleId],
  );
  const Icon = SAMPLE_ICONS[sample.id as keyof typeof SAMPLE_ICONS] ?? FileText;

  // One-shot stage sequence when the demo enters view or a sample is picked
  useEffect(() => {
    if (!inView) return;
    const timers: number[] = [];
    if (reduced) {
      timers.push(window.setTimeout(() => setStage(LAST_STAGE), 0));
      return () => timers.forEach((timer) => window.clearTimeout(timer));
    }
    timers.push(window.setTimeout(() => setStage(0), 0));
    for (let i = 1; i <= LAST_STAGE; i += 1) {
      timers.push(window.setTimeout(() => setStage(i), i * 230));
    }
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, [inView, sampleId, reduced]);

  const complete = stage >= LAST_STAGE;

  return (
    <div
      ref={rootRef}
      data-module="asiyab"
      className="overflow-hidden rounded-panel border border-[var(--module-line)] bg-white shadow-sm"
    >
      <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
        {/* Controls */}
        <div className="border-b border-ink-200 bg-[var(--module-wash)] p-5 sm:p-6 lg:border-b-0 lg:border-e">
          <p className="text-overline font-medium text-[var(--module-ink)]">نمونه فایل را انتخاب کنید</p>
          <div role="group" aria-label="نوع فایل نمونه" className="mt-4 flex flex-wrap gap-2">
            {asiyabSamples.map((item) => {
              const ItemIcon = SAMPLE_ICONS[item.id as keyof typeof SAMPLE_ICONS] ?? FileText;
              return (
                <Chip
                  key={item.id}
                  selected={item.id === sampleId}
                  onClick={() => setSampleId(item.id)}
                  tone="module"
                  icon={<ItemIcon aria-hidden="true" className="size-3.5" />}
                >
                  {item.label}
                </Chip>
              );
            })}
          </div>

          <div className="mt-5 rounded-[18px] border border-[var(--module-line)] bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-[12px] bg-[var(--module-soft)] text-[var(--module-ink)] ring-1 ring-[var(--module-line)]">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="break-words text-body-sm font-medium leading-relaxed text-ink-900" dir="auto">
                    {sample.fileName}
                  </p>
                  <p className="mt-1 text-body-xs text-ink-500">روش: {sample.method}</p>
                </div>
              </div>
            </div>
            <p className="mt-3 border-t border-ink-200 pt-3 text-body-xs leading-relaxed text-ink-600">
              {sample.output}
            </p>
          </div>
          <p className="mt-4 text-body-xs leading-relaxed text-ink-500">
            این نمایش با داده‌های نمایشی اجرا می‌شود؛ فایل واقعی بارگذاری نمی‌شود.
          </p>
        </div>

        {/* Pipeline + output */}
        <div className="p-5 sm:p-6">
          <ol className="grid gap-2 sm:grid-cols-2" aria-label="مراحل پردازش آسیاب">
            {asiyabStageLabels.map((label, index) => {
              const done = index < stage;
              const active = !complete && index === stage;
              return (
                <li
                  key={label}
                  aria-current={active ? "step" : undefined}
                  className={cn(
                    "flex items-center gap-2.5 rounded-[14px] border px-3 py-2.5 text-body-xs font-medium transition-colors duration-200",
                    done
                      ? "border-[var(--module-line)] bg-[var(--module-wash)] text-[var(--module-ink)]"
                      : active
                        ? "border-[var(--module-color)] bg-white text-ink-900 shadow-xs"
                        : "border-ink-200 bg-white text-ink-500",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                      done
                        ? "bg-[var(--module-ink)] text-white"
                        : active
                          ? "bg-[var(--module-soft)] text-[var(--module-ink)] ring-1 ring-[var(--module-color)]"
                          : "bg-canvas-tint text-ink-500",
                    )}
                  >
                    {done ? <Check aria-hidden="true" className="size-3.5" /> : toPersianDigits(index + 1)}
                  </span>
                  <span>{label}</span>
                </li>
              );
            })}
          </ol>

          <div className="mt-5 rounded-[18px] border border-ink-200 bg-canvas-soft p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-body-xs font-medium text-ink-600">خروجی قابل جست‌وجو</span>
              {complete ? (
                <Badge tone="success" size="sm" dot>
                  آماده جست‌وجو
                </Badge>
              ) : (
                <Badge tone="neutral" size="sm" dot>
                  در حال پردازش…
                </Badge>
              )}
            </div>
            <p
              aria-live="polite"
              className="mt-3 min-h-[3.5rem] text-body-sm leading-relaxed text-ink-800"
            >
              {complete ? sample.excerpt : "مراحل پردازش روی نمونه انتخاب‌شده اجرا می‌شود…"}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {sample.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-pill bg-white px-2.5 py-1 text-[11px] text-ink-600 ring-1 ring-ink-200"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="border-t border-ink-200 bg-canvas-soft px-5 py-3 text-body-xs text-ink-500">
        این نمایش تعاملی با داده‌های نمایشی است و به سامانه واقعی متصل نیست.
      </p>
    </div>
  );
}
