"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, SearchCheck } from "lucide-react";
import { ModuleGlyph, InfraGlyph } from "@/components/brand/ModuleGlyph";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { getModule } from "@/content/modules";
import type { SolutionProblem } from "@/content/solutions";
import { cn } from "@/lib/utils/cn";

function SolutionDetail({ problem }: { problem: SolutionProblem }) {
  return (
    <div className="flex flex-col gap-5">
      <p className="text-body leading-relaxed text-ink-600">{problem.summary}</p>

      <div>
        <p className="text-overline font-medium text-ink-500">نشانه‌ها</p>
        <ul className="mt-2.5 flex list-none flex-col gap-2">
          {problem.signs.map((sign) => (
            <li key={sign} className="flex gap-2.5 text-body-sm leading-relaxed text-ink-700">
              <SearchCheck aria-hidden="true" className="mt-1 size-4 shrink-0 text-ink-400" />
              <span>{sign}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-[16px] border border-ink-200 bg-canvas-soft p-4">
        <p className="text-overline font-medium text-ink-500">مسیر پیشنهادی</p>
        <div className="mt-2.5 flex flex-wrap gap-1.5">
          {problem.modules.map((id) => {
            const mod = getModule(id);
            return (
              <Link
                key={id}
                href={`/products/${mod.slug}`}
                data-module={id}
                className="inline-flex items-center gap-1.5 rounded-pill border border-[var(--module-line)] bg-white px-3 py-1.5 text-body-xs font-medium text-[var(--module-ink)] transition-colors hover:bg-[var(--module-wash)]"
              >
                <ModuleGlyph id={id} className="size-3.5" />
                {mod.name}
                <ArrowLeft aria-hidden="true" className="size-3" />
              </Link>
            );
          })}
          {problem.infra ? (
            <Link
              href="/infrastructure"
              className="inline-flex items-center gap-1.5 rounded-pill border border-brand-200 bg-white px-3 py-1.5 text-body-xs font-medium text-brand-700 transition-colors hover:bg-brand-50"
            >
              <InfraGlyph className="size-3.5" />
              زیرساخت و مدل‌ها
              <ArrowLeft aria-hidden="true" className="size-3" />
            </Link>
          ) : null}
        </div>
        <p className="mt-3 text-body-sm leading-relaxed text-ink-600">{problem.moduleNote}</p>
      </div>

      <div className="flex items-start gap-2.5 rounded-[16px] border border-bejoor-200 bg-bejoor-50/70 p-4">
        <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-bejoor-700" />
        <div>
          <p className="text-overline font-medium text-bejoor-700">نتیجه قابل انتظار</p>
          <p className="mt-1 text-body-sm leading-relaxed text-ink-800">{problem.outcome}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 border-t border-ink-200 pt-4">
        <Button href={`/demo?problem=${problem.id}`} size="sm">
          درخواست دمو برای این مسئله
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Button>
        <span className="text-body-xs text-ink-500">ترکیب پیشنهادی است و بر اساس شرایط سازمان شما تنظیم می‌شود.</span>
      </div>
    </div>
  );
}

/** Solutions explorer: accessible vertical tab master-detail (desktop) + accordion (mobile). */
export function SolutionsExplorer({ problems }: { problems: readonly SolutionProblem[] }) {
  const [activeId, setActiveId] = useState(problems[0]?.id ?? "");
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = problems.find((problem) => problem.id === activeId) ?? problems[0];
  const activeIndex = Math.max(0, problems.findIndex((problem) => problem.id === activeId));

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = index;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = (index + 1) % problems.length;
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = (index - 1 + problems.length) % problems.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = problems.length - 1;
    else return;
    event.preventDefault();
    const target = problems[next];
    if (!target) return;
    setActiveId(target.id);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      {/* Desktop master-detail */}
      <div className="hidden gap-8 lg:grid lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start">
        <div
          role="tablist"
          aria-label="مسئله‌های سازمانی"
          aria-orientation="vertical"
          className="flex flex-col gap-2 lg:sticky lg:top-28"
        >
          {problems.map((problem, index) => {
            const selected = problem.id === activeId;
            return (
              <button
                key={problem.id}
                ref={(node) => {
                  tabRefs.current[index] = node;
                }}
                type="button"
                role="tab"
                id={`solution-tab-${problem.id}`}
                aria-selected={selected}
                aria-controls={`solution-panel-${problem.id}`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(problem.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-[16px] border px-4 py-3.5 text-start text-body-sm font-medium transition-[border-color,background-color,box-shadow] duration-150",
                  selected
                    ? "border-brand-400 bg-white text-ink-900 shadow-sm"
                    : "border-ink-200 bg-white/70 text-ink-600 hover:border-ink-300 hover:bg-white hover:text-ink-900",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "inline-flex size-7 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                    selected ? "bg-brand-900 text-white" : "bg-canvas-tint text-ink-500",
                  )}
                >
                  {["۱", "۲", "۳", "۴", "۵", "۶", "۷"][index] ?? index + 1}
                </span>
                <span className="flex-1">{problem.title}</span>
                <span
                  aria-hidden="true"
                  className={cn("flex items-center gap-0.5", selected ? "opacity-100" : "opacity-55")}
                >
                  {problem.modules.map((id) => (
                    <span
                      key={id}
                      data-module={id}
                      className="inline-flex size-6 items-center justify-center rounded-[7px] bg-[var(--module-soft)] text-[var(--module-ink)]"
                    >
                      <ModuleGlyph id={id} className="size-3.5" />
                    </span>
                  ))}
                  {problem.infra ? (
                    <span className="inline-flex size-6 items-center justify-center rounded-[7px] bg-brand-50 text-brand-700">
                      <InfraGlyph className="size-3.5" />
                    </span>
                  ) : null}
                </span>
              </button>
            );
          })}
        </div>

        {active ? (
          <div
            key={active.id}
            role="tabpanel"
            id={`solution-panel-${active.id}`}
            aria-labelledby={`solution-tab-${active.id}`}
            className="animate-fade rounded-panel border border-ink-200 bg-white p-6 shadow-xs sm:p-8"
          >
            <p className="text-overline font-medium text-brand-700">
              مسئله {["۱", "۲", "۳", "۴", "۵", "۶", "۷"][activeIndex] ?? activeIndex + 1}
            </p>
            <h2 className="mt-2 text-h2 font-medium text-ink-900">{active.title}</h2>
            <div className="mt-5">
              <SolutionDetail problem={active} />
            </div>
          </div>
        ) : null}
      </div>

      {/* Mobile accordion */}
      <div className="lg:hidden">
        <Accordion
          defaultValue={problems[0]?.id}
          headingLevel="h3"
          items={problems.map((problem) => ({
            id: problem.id,
            title: (
              <span className="flex flex-wrap items-center gap-2">
                <span>{problem.title}</span>
                <span aria-hidden="true" className="inline-flex items-center gap-0.5">
                  {problem.modules.map((id) => (
                    <span
                      key={id}
                      data-module={id}
                      className="inline-flex size-5 items-center justify-center rounded-[6px] bg-[var(--module-soft)] text-[var(--module-ink)]"
                    >
                      <ModuleGlyph id={id} className="size-3" />
                    </span>
                  ))}
                </span>
              </span>
            ),
            content: (
              <div className="pt-1">
                <SolutionDetail problem={problem} />
              </div>
            ),
          }))}
        />
      </div>
    </>
  );
}
