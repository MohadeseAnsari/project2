"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  Clock,
  Globe,
  RadioTower,
  Rss,
  Send,
  Sparkles,
  Upload,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { Switch } from "@/components/ui/Switch";
import { TabsContent, TabsList, TabsRoot } from "@/components/ui/Tabs";
import { useToast } from "@/components/ui/Toast";
import { bejoorDemoStages, type BejoorStageId } from "@/content/products";
import {
  wsOutputs,
  wsPipelineInitialCounts,
  wsPublicationModeNote,
  wsSources,
  type WsOutput,
} from "@/content/workspace/bejoor";
import { toPersianDigits } from "@/lib/format";
import { cn } from "@/lib/utils/cn";
import { DemoNotice, ServiceHeader, ServicePageContainer, WsPanel } from "../ServiceHeader";

type TabId = "sources" | "pipeline" | "outputs";
type PublishMode = "auto" | "review";

const TAB_ITEMS = [
  { id: "sources", label: "منابع" },
  { id: "pipeline", label: "جریان پردازش" },
  { id: "outputs", label: "خروجی‌ها" },
] as const;

const SOURCE_TYPE_ICONS = {
  RSS: Rss,
  وب: Globe,
  کانال: RadioTower,
} as const;

const STAGE_ICONS = {
  fetch: Upload,
  extract: Globe,
  draft: Sparkles,
  publish: Send,
} as const;

export function BejoorWorkspace() {
  const { toast } = useToast();
  const [tab, setTab] = useState<TabId>("sources");

  // Sources
  const [expandedSourceId, setExpandedSourceId] = useState<string | null>(wsSources[0]?.id ?? null);
  const [enabledSources, setEnabledSources] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(wsSources.map((source) => [source.id, source.enabledByDefault])),
  );

  // Pipeline
  const [activeStageId, setActiveStageId] = useState<BejoorStageId>("fetch");
  const [stageCounts, setStageCounts] = useState<[number, number, number, number]>([
    ...wsPipelineInitialCounts,
  ]);
  const [publishMode, setPublishMode] = useState<PublishMode>("review");

  // Outputs
  const [outputStatus, setOutputStatus] = useState<Record<string, WsOutput["status"]>>(() =>
    Object.fromEntries(wsOutputs.map((output) => [output.id, output.status])),
  );

  const activeStage = bejoorDemoStages.find((stage) => stage.id === activeStageId) ?? bejoorDemoStages[0];
  const canAdvance = stageCounts[0] > 0 || stageCounts[1] > 0 || stageCounts[2] > 0;

  const advancePipeline = () => {
    setStageCounts((prev) => {
      const next: [number, number, number, number] = [...prev];
      const idx = next.findIndex((count, index) => index < 3 && count > 0);
      if (idx === -1) return prev;
      next[idx] -= 1;
      next[idx + 1] += 1;
      return next;
    });
  };

  const approveOutput = (output: WsOutput) => {
    setOutputStatus((prev) => ({ ...prev, [output.id]: "published" }));
    toast({ title: "خروجی نمایشی منتشر شد", description: `«${output.title}» در وضعیت منتشرشده قرار گرفت (نمایشی).`, tone: "success" });
  };

  return (
    <ServicePageContainer>
      <ServiceHeader service="bejoor" />

      <TabsRoot value={tab} onValueChange={(next) => setTab(next as TabId)} className="mt-6">
        <TabsList items={TAB_ITEMS} ariaLabel="بخش‌های بجور" />

        {/* ------------------------- Sources ------------------------- */}
        <TabsContent value="sources">
          <WsPanel className="p-0 sm:p-0">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ink-200 px-4 py-3.5">
              <div>
                <p className="text-body-sm font-medium text-ink-900">منابع بیرونی (نمایشی)</p>
                <p className="mt-0.5 text-body-xs text-ink-500">
                  {toPersianDigits(wsSources.length)} منبع نمونه · افزودن منبع جدید در این نسخه فعال نیست
                </p>
              </div>
              <Badge tone="bejoor" size="sm" dot>
                داده نمایشی
              </Badge>
            </div>

            <ul className="divide-y divide-ink-200">
              {wsSources.map((source) => {
                const expanded = expandedSourceId === source.id;
                const enabled = enabledSources[source.id] ?? false;
                const TypeIcon = SOURCE_TYPE_ICONS[source.type];
                const panelId = `source-panel-${source.id}`;
                return (
                  <li key={source.id}>
                    <button
                      type="button"
                      aria-expanded={expanded}
                      aria-controls={panelId}
                      onClick={() => setExpandedSourceId(expanded ? null : source.id)}
                      className="flex w-full flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-start transition-colors hover:bg-canvas-soft"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-bejoor-50 text-bejoor-700 ring-1 ring-bejoor-200">
                          <TypeIcon aria-hidden="true" className="size-4" />
                        </span>
                        <span className="min-w-0">
                          <span className="block truncate text-body-sm font-medium text-ink-900">{source.name}</span>
                          <span className="mt-0.5 block text-[11px] text-ink-500">
                            {source.type} · {source.interval} · آخرین بررسی: {source.lastCheck}
                          </span>
                        </span>
                      </span>
                      <span className="flex shrink-0 items-center gap-2">
                        <Badge tone={enabled ? "success" : "neutral"} size="sm" dot>
                          {enabled ? "فعال" : "متوقف"}
                        </Badge>
                        <ChevronDown
                          aria-hidden="true"
                          className={cn(
                            "size-4 text-ink-500 transition-transform duration-200 motion-reduce:transition-none",
                            expanded && "rotate-180",
                          )}
                        />
                      </span>
                    </button>

                    {expanded ? (
                      <div id={panelId} className="animate-fade border-t border-ink-100 bg-canvas-soft/60 px-4 py-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                          <div className="flex flex-col gap-2.5">
                            <p className="text-[11px] font-medium text-ink-500">کلیدواژه‌ها</p>
                            <div className="flex flex-wrap gap-1.5">
                              {source.keywords.map((keyword) => (
                                <span key={keyword} className="rounded-pill bg-white px-2.5 py-1 text-[11px] text-ink-700 ring-1 ring-ink-200">
                                  {keyword}
                                </span>
                              ))}
                            </div>
                            <p className="text-[11px] font-medium text-ink-500">مقصدهای انتشار</p>
                            <div className="flex flex-wrap gap-1.5">
                              {source.destinations.map((destination) => (
                                <span key={destination} className="rounded-pill bg-bejoor-50 px-2.5 py-1 text-[11px] font-medium text-bejoor-700 ring-1 ring-bejoor-200">
                                  {destination}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="flex items-center gap-2.5 rounded-[12px] border border-ink-200 bg-white px-3 py-2.5">
                            <Switch
                              id={`source-enabled-${source.id}`}
                              checked={enabled}
                              onCheckedChange={(checked) => {
                                setEnabledSources((prev) => ({ ...prev, [source.id]: checked }));
                                toast({
                                  title: checked ? "منبع نمایشی فعال شد" : "منبع نمایشی متوقف شد",
                                  description: "این تغییر فقط در همین نمایش اعمال می‌شود.",
                                });
                              }}
                              ariaLabel={`فعال بودن ${source.name}`}
                            />
                            <label htmlFor={`source-enabled-${source.id}`} className="cursor-pointer text-body-xs font-medium text-ink-800">
                              {enabled ? "فعال (نمایشی)" : "متوقف (نمایشی)"}
                            </label>
                          </div>
                        </div>
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </WsPanel>
          <DemoNotice>
            منابع، زمان‌بندی‌ها و کلیدواژه‌ها ساختگی‌اند؛ در استقرار واقعی منابع و فاصله بررسی را خودتان تعیین می‌کنید.
          </DemoNotice>
        </TabsContent>

        {/* ------------------------- Pipeline ------------------------- */}
        <TabsContent value="pipeline">
          <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {bejoorDemoStages.map((stage, index) => {
              const Icon = STAGE_ICONS[stage.id];
              const selected = stage.id === activeStageId;
              return (
                <button
                  key={stage.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveStageId(stage.id)}
                  className={cn(
                    "flex flex-col items-start gap-2 rounded-[16px] border p-3.5 text-start transition-[border-color,background-color,box-shadow] duration-150",
                    selected
                      ? "border-[var(--module-color)] bg-[var(--module-wash)] shadow-xs"
                      : "border-ink-200 bg-white hover:border-[var(--module-line)] hover:bg-canvas-soft",
                  )}
                >
                  <span className="flex w-full items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex size-8 items-center justify-center rounded-[10px] ring-1",
                        selected
                          ? "bg-[var(--module-ink)] text-white ring-transparent"
                          : "bg-[var(--module-soft)] text-[var(--module-ink)] ring-[var(--module-line)]",
                      )}
                    >
                      <Icon aria-hidden="true" className="size-4" />
                    </span>
                    <span className="text-h4 font-bold text-ink-900 text-numeric">
                      {toPersianDigits(stageCounts[index])}
                    </span>
                  </span>
                  <span className="text-body-sm font-medium text-ink-900">
                    {toPersianDigits(index + 1)}. {stage.title}
                  </span>
                  <span className="text-[11px] text-ink-500" dir="ltr">
                    {stage.latin}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
            <WsPanel key={activeStage.id} className="animate-fade">
              <p className="text-overline font-medium text-[var(--module-ink)]">جزئیات مرحله</p>
              <h2 className="mt-1.5 text-h4 font-medium text-ink-900">
                {activeStage.title} <span className="text-body-xs font-normal text-ink-500" dir="ltr">({activeStage.latin})</span>
              </h2>
              <p className="mt-2 text-body-sm leading-relaxed text-ink-600">{activeStage.body}</p>
              <ul className="mt-3 flex list-none flex-col gap-2">
                {activeStage.points.map((point) => (
                  <li key={point} className="flex gap-2.5 text-body-sm text-ink-700">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-[var(--module-ink)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-ink-200 pt-4">
                <Button type="button" size="sm" variant="module" disabled={!canAdvance} onClick={advancePipeline}>
                  <Send aria-hidden="true" className="size-4" />
                  نمایش گام بعدی (نمایشی)
                </Button>
                <p aria-live="polite" className="text-[11px] text-ink-500">
                  {canAdvance
                    ? "با هر کلیک، یک مورد نمایشی به مرحله بعد منتقل می‌شود."
                    : "همه موارد نمایشی به مرحله انتشار رسیده‌اند."}
                </p>
              </div>
            </WsPanel>

            <WsPanel>
              <p className="text-overline font-medium text-[var(--module-ink)]">حالت انتشار</p>
              <SegmentedControl
                ariaLabel="حالت انتشار خروجی (نمایشی)"
                className="mt-3"
                size="sm"
                value={publishMode}
                onValueChange={(next) => setPublishMode(next === "auto" ? "auto" : "review")}
                options={[
                  { value: "auto", label: "انتشار خودکار" },
                  { value: "review", label: "تأیید کارشناس" },
                ]}
              />
              <p className="mt-3 text-body-xs leading-relaxed text-ink-600">
                {wsPublicationModeNote[publishMode]}
              </p>
              <div className="mt-4 rounded-[14px] border border-ink-200 bg-canvas-soft p-3.5">
                <p className="flex items-center gap-2 text-body-xs font-medium text-ink-800">
                  <Clock aria-hidden="true" className="size-4 text-[var(--module-ink)]" />
                  وضعیت توزیع موارد نمایشی
                </p>
                <ul className="mt-2.5 flex flex-col gap-1.5">
                  {bejoorDemoStages.map((stage, index) => (
                    <li key={stage.id} className="flex items-center justify-between gap-2 text-[11px] text-ink-600">
                      <span>{stage.title}</span>
                      <span className="font-medium text-ink-800 text-numeric">{toPersianDigits(stageCounts[index])} مورد</span>
                    </li>
                  ))}
                </ul>
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-ink-500">
                این تنظیم فقط در همین نمایش اثر دارد و روی داده واقعی اعمال نمی‌شود.
              </p>
            </WsPanel>
          </div>
          <DemoNotice>
            جریان چهارمرحله‌ای و شمارش موارد نمایشی‌اند؛ دریافت و انتشار واقعی انجام نمی‌شود.
          </DemoNotice>
        </TabsContent>

        {/* ------------------------- Outputs ------------------------- */}
        <TabsContent value="outputs">
          <WsPanel className="mb-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-body-sm font-medium text-ink-900">خروجی‌های آماده و منتشرشده (نمایشی)</p>
                <p className="mt-1 text-body-xs text-ink-600">{wsPublicationModeNote[publishMode]}</p>
              </div>
              <SegmentedControl
                ariaLabel="حالت انتشار خروجی (نمایشی)"
                size="sm"
                value={publishMode}
                onValueChange={(next) => setPublishMode(next === "auto" ? "auto" : "review")}
                options={[
                  { value: "auto", label: "انتشار خودکار" },
                  { value: "review", label: "تأیید کارشناس" },
                ]}
              />
            </div>
          </WsPanel>

          <div className="flex flex-col gap-3">
            {wsOutputs.map((output) => {
              const status = outputStatus[output.id] ?? output.status;
              const pending = status === "pending";
              return (
                <WsPanel key={output.id} className={cn(pending && "border-bejoor-200")}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h2 className="text-h4 font-medium text-ink-900">{output.title}</h2>
                      <p className="mt-1.5 text-body-xs text-ink-500">
                        {output.timeLabel} · {toPersianDigits(output.sourceCount)} منبع
                      </p>
                    </div>
                    <Badge tone={pending ? "warning" : "success"} size="sm" dot>
                      {pending ? "در انتظار تأیید کارشناس" : "منتشرشده (نمایشی)"}
                    </Badge>
                  </div>
                  <p className="mt-2.5 text-body-sm leading-relaxed text-ink-700">{output.summary}</p>
                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-ink-200 pt-3.5">
                    <div className="flex flex-wrap gap-1.5">
                      {output.destinations.map((destination) => (
                        <span
                          key={destination}
                          className="rounded-pill bg-bejoor-50 px-2.5 py-1 text-[11px] font-medium text-bejoor-700 ring-1 ring-bejoor-200"
                        >
                          {destination}
                        </span>
                      ))}
                    </div>
                    {pending ? (
                      <Button type="button" size="sm" variant="module" onClick={() => approveOutput(output)}>
                        تأیید و انتشار (نمایشی)
                      </Button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-[11px] text-ink-500">
                        <Check aria-hidden="true" className="size-3.5 text-success" />
                        در نمایش منتشر شده است
                      </span>
                    )}
                  </div>
                </WsPanel>
              );
            })}
          </div>
          <DemoNotice>
            خروجی‌ها، منابع و مقصدهای انتشار ساختگی‌اند و هیچ پیامی در بیرون از این مرورگر ارسال نمی‌شود.
          </DemoNotice>
        </TabsContent>
      </TabsRoot>
    </ServicePageContainer>
  );
}
