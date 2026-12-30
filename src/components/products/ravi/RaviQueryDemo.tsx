"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { Check, Info, Loader2, Play } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { BarChart, DataTable, KpiBlock, LineChart } from "@/components/charts/Charts";
import { CsvDownloadButton, ViewToggle } from "@/components/charts/Interactive";
import { raviSampleQuestions } from "@/content/products";
import { formatNumberFa, toPersianDigits } from "@/lib/format";
import { cn } from "@/lib/utils/cn";

const TRACE_STEPS = ["فهم سؤال", "بررسی ساختار داده", "تولید کوئری", "اجرا و پاسخ"] as const;

/** Ravi: sample question → trace → SQL → KPIs + chart/table + CSV + scenario. */
export function RaviQueryDemo() {
  const [selectedId, setSelectedId] = useState(raviSampleQuestions[0].id);
  const [step, setStep] = useState<number>(TRACE_STEPS.length);
  const [running, setRunning] = useState(false);
  const [view, setView] = useState<"chart" | "table">("chart");
  const [growth, setGrowth] = useState(0);
  const timers = useRef<number[]>([]);
  const reduced = useReducedMotion();

  const question =
    raviSampleQuestions.find((item) => item.id === selectedId) ?? raviSampleQuestions[0];
  const complete = step >= TRACE_STEPS.length;

  const clearTimers = () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current = [];
  };

  useEffect(() => clearTimers, []);

  const run = (nextId?: string) => {
    if (nextId) {
      setSelectedId(nextId);
      setGrowth(0);
    }
    clearTimers();
    if (reduced) {
      setStep(TRACE_STEPS.length);
      setRunning(false);
      return;
    }
    setRunning(true);
    setStep(0);
    for (let i = 1; i <= TRACE_STEPS.length; i += 1) {
      timers.current.push(
        window.setTimeout(() => {
          setStep(i);
          if (i === TRACE_STEPS.length) setRunning(false);
        }, i * 330),
      );
    }
  };

  const csvColumns = question.table.columns.map((column) => ({
    key: column.key,
    header: column.label,
  }));

  const scenario = question.scenario;
  const projected = scenario ? Math.round(scenario.baseValue * (1 + growth / 100)) : 0;

  return (
    <div data-module="ravi" className="overflow-hidden rounded-panel border border-[var(--module-line)] bg-white shadow-sm">
      <div className="p-5 sm:p-6">
        {/* Question composer */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0 flex-1">
            <p className="text-overline font-medium text-[var(--module-ink)]">پرسش نمونه را انتخاب کنید</p>
            <div role="group" aria-label="پرسش‌های نمونه راوی" className="mt-3 flex flex-wrap gap-2">
              {raviSampleQuestions.map((item) => (
                <Chip
                  key={item.id}
                  selected={item.id === selectedId}
                  onClick={() => run(item.id)}
                  tone="module"
                >
                  {item.chip}
                </Chip>
              ))}
            </div>
            <div className="mt-4 flex items-start gap-3 rounded-[18px] border border-ink-200 bg-canvas-soft p-4">
              <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-white text-[var(--module-ink)] ring-1 ring-[var(--module-line)]">
                ؟
              </span>
              <p className="text-body font-medium leading-relaxed text-ink-900">{question.question}</p>
            </div>
          </div>
          <Button
            type="button"
            variant="primary"
            className="shrink-0"
            onClick={() => run()}
            disabled={running}
            loading={running}
            iconStart={running ? undefined : <Play aria-hidden="true" className="size-4" />}
          >
            {running ? "در حال اجرا…" : "اجرای پرسش"}
          </Button>
        </div>

        {/* Trace */}
        <ol className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-4" aria-label="مراحل پاسخ‌دهی راوی">
          {TRACE_STEPS.map((label, index) => {
            const done = index < step;
            const active = running && index === step;
            return (
              <li
                key={label}
                aria-current={active ? "step" : undefined}
                className={cn(
                  "flex items-center gap-2 rounded-[14px] border px-3 py-2.5 text-body-xs font-medium transition-colors duration-200",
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
                      : "bg-canvas-tint text-ink-500",
                  )}
                >
                  {done ? (
                    <Check aria-hidden="true" className="size-3.5" />
                  ) : active ? (
                    <Loader2 aria-hidden="true" className="size-3.5 animate-spin motion-reduce:animate-none" />
                  ) : (
                    toPersianDigits(index + 1)
                  )}
                </span>
                {label}
              </li>
            );
          })}
        </ol>

        {/* SQL block */}
        {step >= 3 ? (
          <div className="mt-5 overflow-hidden rounded-[16px] border border-brand-800 bg-brand-900 animate-fade">
            <div className="flex items-center justify-between gap-2 border-b border-white/10 px-4 py-2.5">
              <span className="text-[11px] font-medium text-ravi-200" dir="ltr">
                SQL · Generated query
              </span>
              <span className="rounded-pill bg-white/10 px-2 py-0.5 text-[10px] text-brand-100">
                کوئری نمایشی
              </span>
            </div>
            <pre
              dir="ltr"
              className="scrollbar-thin overflow-x-auto px-4 py-3 text-left font-mono text-[12px] leading-relaxed text-brand-100"
            >
              <code>{question.sql}</code>
            </pre>
          </div>
        ) : null}

        {/* Result */}
        <div className="mt-5" aria-live="polite">
          {complete ? (
            <div key={question.id} className="animate-fade">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-body-sm font-medium text-ink-900">پاسخ تحلیلی</p>
                  <p className="mt-0.5 text-body-xs text-ink-500">
                    بر پایه داده‌های نمایشی · {toPersianDigits(question.table.rows.length)} ردیف نتیجه
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <ViewToggle value={view} onValueChange={setView} />
                  <CsvDownloadButton
                    filename={question.csvFilename}
                    columns={csvColumns}
                    rows={question.table.rows}
                  />
                </div>
              </div>

              <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                {question.kpis.map((kpi) => (
                  <KpiBlock key={kpi.label} label={kpi.label} value={kpi.value} />
                ))}
              </div>

              <div className="mt-4 rounded-[16px] border border-ink-200 bg-white p-3 sm:p-4">
                {view === "chart" ? (
                  question.chart.kind === "line" ? (
                    <LineChart
                      labels={question.chart.labels}
                      values={question.chart.values}
                      unit={question.chart.unit}
                      summary={question.chart.summary}
                    />
                  ) : (
                    <BarChart
                      labels={question.chart.labels}
                      values={question.chart.values}
                      unit={question.chart.unit}
                      summary={question.chart.summary}
                    />
                  )
                ) : (
                  <DataTable
                    caption={question.table.caption}
                    columns={question.table.columns}
                    rows={question.table.rows}
                    dense
                  />
                )}
              </div>

              <p className="mt-3 flex items-start gap-2 rounded-[14px] bg-canvas-soft px-3.5 py-3 text-body-xs leading-relaxed text-ink-600">
                <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-[var(--module-ink)]" />
                <span>{question.insight}</span>
              </p>
            </div>
          ) : (
            <div className="flex min-h-[220px] flex-col items-center justify-center rounded-[16px] border border-dashed border-ink-300 bg-canvas-soft p-6 text-center">
              <Loader2 aria-hidden="true" className="size-6 animate-spin text-[var(--module-ink)] motion-reduce:animate-none" />
              <p className="mt-3 text-body-sm font-medium text-ink-700">
                {running ? "راوی در حال بررسی داده‌ها و آماده‌سازی پاسخ است…" : "برای دیدن پاسخ، پرسش را اجرا کنید."}
              </p>
              <p className="mt-1 text-body-xs text-ink-500">در این نمایش، مراحل به‌صورت شبیه‌سازی‌شده اجرا می‌شوند.</p>
            </div>
          )}
        </div>

        {/* Scenario analysis (where supported) */}
        {scenario && complete ? (
          <div className="mt-5 rounded-[18px] border border-dashed border-[var(--module-line)] bg-[var(--module-wash)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-body-sm font-medium text-ink-900">{scenario.title}</h3>
              <Badge tone="ravi" size="sm" dot>
                نمایشی · نه پیش‌بینی قطعی
              </Badge>
            </div>
            <p className="mt-1.5 text-body-xs text-ink-600">
              فرض کنید فروش ماه بعد نسبت به {scenario.baseLabel}:{" "}
              <span className="font-medium text-ink-800">
                {formatNumberFa(scenario.baseValue)} {scenario.unit}
              </span>{" "}
              تغییر کند.
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <SegmentedControl
                ariaLabel="نرخ رشد فروش ماه بعد (سناریوی نمایشی)"
                size="sm"
                value={String(growth)}
                onValueChange={(next) => setGrowth(Number(next))}
                options={scenario.options.map((option) => ({
                  value: String(option.growth),
                  label: option.label,
                }))}
              />
              <p className="text-body-sm font-medium text-[var(--module-ink)]" aria-live="polite">
                فروش ماه بعد در سناریوی نمایشی: {formatNumberFa(projected)} {scenario.unit}
              </p>
            </div>
            <p className="mt-2.5 text-[11px] leading-relaxed text-ink-500">{scenario.note}</p>
          </div>
        ) : null}
      </div>
      <p className="border-t border-ink-200 bg-canvas-soft px-5 py-3 text-body-xs text-ink-500">
        این نمایش تعاملی با داده‌های نمایشی است؛ به پایگاه داده واقعی متصل نیست و سناریوها پیش‌بینی قطعی نیستند.
      </p>
    </div>
  );
}
