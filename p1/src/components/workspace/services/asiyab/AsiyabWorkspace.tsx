"use client";

import { useState } from "react";
import {
  Check,
  ChevronLeft,
  FileAudio,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileType,
  Loader2,
  Search,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Chip } from "@/components/ui/Chip";
import { EmptyState } from "@/components/ui/Small";
import { Input } from "@/components/ui/Input";
import { TabsContent, TabsList, TabsRoot } from "@/components/ui/Tabs";
import {
  wsDocuments,
  wsProcessingQueue,
  wsProcessingSteps,
  wsSemanticQueries,
  type WsDocType,
  type WsDocument,
} from "@/content/workspace/asiyab";
import { getWorkspaceService } from "@/content/workspace/services";
import { normalizePersianText, toPersianDigits } from "@/lib/format";
import { cn } from "@/lib/utils/cn";
import { DemoNotice, ServiceHeader, ServicePageContainer, WsPanel } from "../ServiceHeader";

type TabId = "library" | "pipeline" | "search";

const TAB_ITEMS = [
  { id: "library", label: "کتابخانه اسناد" },
  { id: "pipeline", label: "پردازش" },
  { id: "search", label: "جست‌وجوی مفهومی" },
] as const;

const TYPE_ICONS = {
  PDF: FileText,
  Word: FileType,
  Excel: FileSpreadsheet,
  تصویر: FileImage,
  صوت: FileAudio,
} as const;

const DOC_STATUS: Record<WsDocument["status"], { label: string; tone: "success" | "warning" | "neutral" }> = {
  done: { label: "پردازش‌شده", tone: "success" },
  review: { label: "نیاز به بازبینی", tone: "warning" },
  queued: { label: "در صف", tone: "neutral" },
};

const TYPE_FILTERS = ["همه", "PDF", "Word", "Excel", "تصویر", "صوت"] as const;
type TypeFilter = (typeof TYPE_FILTERS)[number];

function DocIcon({ type, className }: { type: WsDocType; className?: string }) {
  const Icon = TYPE_ICONS[type];
  return <Icon aria-hidden="true" className={className} />;
}

export function AsiyabWorkspace() {
  const info = getWorkspaceService("asiyab");
  const [tab, setTab] = useState<TabId>("library");

  // Library state
  const [docQuery, setDocQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("همه");
  const [selectedDocId, setSelectedDocId] = useState<string>(wsDocuments[0].id);

  // Pipeline state (demo-local stage progression)
  const [queueSteps, setQueueSteps] = useState<Record<string, number>>(() =>
    Object.fromEntries(wsProcessingQueue.map((item) => [item.docId, item.currentStep])),
  );
  const [selectedQueueDocId, setSelectedQueueDocId] = useState<string>(wsProcessingQueue[0].docId);

  // Semantic search state
  const [semanticText, setSemanticText] = useState("");
  const [semanticResultId, setSemanticResultId] = useState<string | null>(null);
  const [semanticSearched, setSemanticSearched] = useState(false);

  const normalizedDocQuery = normalizePersianText(docQuery);
  const filteredDocs = wsDocuments.filter((doc) => {
    if (typeFilter !== "همه" && doc.type !== typeFilter) return false;
    if (!normalizedDocQuery) return true;
    return normalizePersianText(`${doc.title} ${doc.excerpt} ${doc.tags.join(" ")}`).includes(normalizedDocQuery);
  });
  const selectedDoc =
    filteredDocs.find((doc) => doc.id === selectedDocId) ?? filteredDocs[0] ?? null;

  const selectedQueueItem =
    wsProcessingQueue.find((item) => item.docId === selectedQueueDocId) ?? wsProcessingQueue[0];
  const selectedQueueDoc = wsDocuments.find((doc) => doc.id === selectedQueueItem.docId) ?? wsDocuments[0];
  const queueStep = queueSteps[selectedQueueItem.docId] ?? selectedQueueItem.currentStep;

  const runSemantic = (raw: string) => {
    const normalized = normalizePersianText(raw);
    setSemanticSearched(true);
    if (!normalized) {
      setSemanticResultId(null);
      return;
    }
    const match = wsSemanticQueries.find(
      (item) =>
        normalizePersianText(item.label).includes(normalized) ||
        normalized.includes(normalizePersianText(item.label)) ||
        item.keywords.some((keyword) => normalized.includes(normalizePersianText(keyword))),
    );
    setSemanticResultId(match ? match.id : null);
  };

  const semanticResult = wsSemanticQueries.find((item) => item.id === semanticResultId) ?? null;

  return (
    <ServicePageContainer>
      <ServiceHeader service="asiyab" />

      <TabsRoot
        value={tab}
        onValueChange={(next) => setTab(next as TabId)}
        className="mt-6"
      >
        <TabsList items={TAB_ITEMS} ariaLabel="بخش‌های آسیاب" />

        {/* ------------------------- Library ------------------------- */}
        <TabsContent value="library">
          <div className="ws-split">
            <WsPanel className="p-0 sm:p-0">
              <div className="flex flex-col gap-3 border-b border-ink-200 p-4">
                <div className="relative">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-500"
                  />
                  <Input
                    type="search"
                    value={docQuery}
                    onChange={(event) => setDocQuery(event.target.value)}
                    placeholder="جست‌وجو در نام و متن اسناد…"
                    aria-label="جست‌وجو در اسناد نمونه"
                    className="ps-10"
                  />
                </div>
                <div role="group" aria-label="فیلتر نوع فایل" className="flex flex-wrap gap-1.5">
                  {TYPE_FILTERS.map((type) => (
                    <Chip
                      key={type}
                      size="sm"
                      selected={typeFilter === type}
                      tone="module"
                      onClick={() => setTypeFilter(type)}
                    >
                      {type}
                    </Chip>
                  ))}
                </div>
                <p className="text-[11px] text-ink-500">
                  {toPersianDigits(filteredDocs.length)} سند نمایشی از {toPersianDigits(wsDocuments.length)} سند
                </p>
              </div>

              {filteredDocs.length === 0 ? (
                <div className="p-4">
                  <EmptyState
                    icon={<Search aria-hidden="true" className="size-4" />}
                    title="سندی با این مشخصات پیدا نشد"
                    description="عبارت جست‌وجو یا فیلتر نوع فایل را تغییر دهید."
                    action={
                      <Button
                        type="button"
                        variant="secondary"
                        size="sm"
                        onClick={() => {
                          setDocQuery("");
                          setTypeFilter("همه");
                        }}
                      >
                        پاک‌کردن فیلترها
                      </Button>
                    }
                  />
                </div>
              ) : (
                <ul className="divide-y divide-ink-200">
                  {filteredDocs.map((doc) => {
                    const selected = selectedDoc?.id === doc.id;
                    const status = DOC_STATUS[doc.status];
                    return (
                      <li key={doc.id}>
                        <button
                          type="button"
                          onClick={() => setSelectedDocId(doc.id)}
                          aria-pressed={selected}
                          className={cn(
                            "flex w-full items-center gap-3 px-4 py-3 text-start transition-colors",
                            selected ? "bg-asiyab-50/80" : "hover:bg-canvas-soft",
                          )}
                        >
                          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-asiyab-50 text-asiyab-700 ring-1 ring-asiyab-200">
                            <DocIcon type={doc.type} className="size-4" />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-body-sm font-medium text-ink-900" dir="auto">
                              {doc.title}
                            </span>
                            <span className="mt-0.5 block text-[11px] text-ink-500">
                              {doc.type} · {doc.dateLabel}
                            </span>
                          </span>
                          <Badge tone={status.tone} size="sm">
                            {status.label}
                          </Badge>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </WsPanel>

            {selectedDoc ? (
              <WsPanel className="border-asiyab-200 bg-asiyab-50/50">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-overline font-medium text-asiyab-700">جزئیات سند</p>
                    <h2 className="mt-1.5 break-words text-h4 font-medium text-ink-900" dir="auto">
                      {selectedDoc.title}
                    </h2>
                  </div>
                  <Badge tone={DOC_STATUS[selectedDoc.status].tone} size="sm" dot>
                    {DOC_STATUS[selectedDoc.status].label}
                  </Badge>
                </div>

                <dl className="mt-4 grid grid-cols-2 gap-2.5 text-body-xs">
                  <div className="rounded-[10px] bg-white px-3 py-2 ring-1 ring-ink-200">
                    <dt className="text-ink-500">نوع فایل</dt>
                    <dd className="mt-0.5 font-medium text-ink-800">{selectedDoc.type}</dd>
                  </div>
                  <div className="rounded-[10px] bg-white px-3 py-2 ring-1 ring-ink-200">
                    <dt className="text-ink-500">حجم / اندازه</dt>
                    <dd className="mt-0.5 font-medium text-ink-800">{selectedDoc.sizeLabel}</dd>
                  </div>
                  <div className="rounded-[10px] bg-white px-3 py-2 ring-1 ring-ink-200">
                    <dt className="text-ink-500">تاریخ</dt>
                    <dd className="mt-0.5 font-medium text-ink-800">{selectedDoc.dateLabel}</dd>
                  </div>
                  <div className="rounded-[10px] bg-white px-3 py-2 ring-1 ring-ink-200">
                    <dt className="text-ink-500">وضعیت</dt>
                    <dd className="mt-0.5 font-medium text-ink-800">{DOC_STATUS[selectedDoc.status].label}</dd>
                  </div>
                </dl>

                <div className="mt-4 rounded-[14px] border border-asiyab-200 bg-white p-3.5">
                  <p className="text-overline font-medium text-asiyab-700">متن استخراج‌شده (نمایشی)</p>
                  <p className="mt-2 text-body-sm leading-[1.9] text-ink-700">{selectedDoc.excerpt}</p>
                </div>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {selectedDoc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-pill bg-white px-2.5 py-1 text-[11px] text-asiyab-700 ring-1 ring-asiyab-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="mt-4 text-[11px] leading-relaxed text-ink-500">
                  محتوای این سند ساختگی است و فقط برای نمایش قابلیت‌های آسیاب ارائه شده است.
                </p>
              </WsPanel>
            ) : (
              <WsPanel>
                <p className="text-body-sm text-ink-500">برای مشاهده جزئیات، یک سند را از فهرست انتخاب کنید.</p>
              </WsPanel>
            )}
          </div>
          <DemoNotice>{info.description} · افزودن سند جدید در این نسخه نمایشی فعال نیست.</DemoNotice>
        </TabsContent>

        {/* ------------------------- Pipeline ------------------------- */}
        <TabsContent value="pipeline">
          <div className="ws-split">
            <WsPanel className="p-0 sm:p-0">
              <div className="border-b border-ink-200 px-4 py-3.5">
                <p className="text-body-sm font-medium text-ink-900">صف پردازش (نمایشی)</p>
                <p className="mt-1 text-body-xs text-ink-500">
                  {toPersianDigits(wsProcessingQueue.length)} مورد در جریان پردازش · داده نمایشی
                </p>
              </div>
              <ul className="divide-y divide-ink-200">
                {wsProcessingQueue.map((item) => {
                  const doc = wsDocuments.find((entry) => entry.id === item.docId);
                  if (!doc) return null;
                  const step = queueSteps[item.docId] ?? item.currentStep;
                  const selected = selectedQueueItem.docId === item.docId;
                  const pct = Math.round((step / wsProcessingSteps.length) * 100);
                  return (
                    <li key={item.docId}>
                      <button
                        type="button"
                        onClick={() => setSelectedQueueDocId(item.docId)}
                        aria-pressed={selected}
                        className={cn(
                          "flex w-full flex-col gap-2 px-4 py-3.5 text-start transition-colors",
                          selected ? "bg-asiyab-50/80" : "hover:bg-canvas-soft",
                        )}
                      >
                        <span className="flex items-center justify-between gap-2">
                          <span className="flex min-w-0 items-center gap-2.5">
                            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-[10px] bg-asiyab-50 text-asiyab-700 ring-1 ring-asiyab-200">
                              <DocIcon type={doc.type} className="size-4" />
                            </span>
                            <span className="truncate text-body-sm font-medium text-ink-900" dir="auto">
                              {doc.title}
                            </span>
                          </span>
                          <Badge tone={step >= wsProcessingSteps.length ? "success" : "asiyab"} size="sm">
                            {step >= wsProcessingSteps.length
                              ? "تکمیل‌شده"
                              : `مرحله ${toPersianDigits(step + 1)} از ${toPersianDigits(wsProcessingSteps.length)}`}
                          </Badge>
                        </span>
                        <span className="flex items-center gap-2.5">
                          <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-canvas-tint" aria-hidden="true">
                            <span
                              className="block h-full rounded-full bg-asiyab-600 transition-[width] duration-300 motion-reduce:transition-none"
                              style={{ width: `${pct}%` }}
                            />
                          </span>
                          <span className="w-9 text-end text-[11px] text-ink-500 text-numeric">{toPersianDigits(pct)}٪</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </WsPanel>

            <WsPanel>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-overline font-medium text-asiyab-700">مسیر پردازش این فایل</p>
                  <h2 className="mt-1.5 text-h4 font-medium text-ink-900" dir="auto">
                    {selectedQueueDoc.title}
                  </h2>
                </div>
                <Badge tone={queueStep >= wsProcessingSteps.length ? "success" : "asiyab"} size="sm" dot>
                  {queueStep >= wsProcessingSteps.length ? "ذخیره شد (نمایشی)" : "در حال پردازش"}
                </Badge>
              </div>

              <ol className="mt-4 flex flex-col gap-2.5" aria-label="مراحل پردازش فایل انتخاب‌شده">
                {wsProcessingSteps.map((stepLabel, index) => {
                  const done = index < queueStep;
                  const active = index === queueStep;
                  return (
                    <li
                      key={stepLabel}
                      aria-current={active ? "step" : undefined}
                      className={cn(
                        "flex items-center gap-3 rounded-[12px] border px-3 py-2.5 text-body-xs font-medium",
                        done
                          ? "border-asiyab-200 bg-asiyab-50 text-asiyab-700"
                          : active
                            ? "border-asiyab-500 bg-white text-ink-900 shadow-xs"
                            : "border-ink-200 bg-white text-ink-500",
                      )}
                    >
                      <span
                        className={cn(
                          "inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold",
                          done
                            ? "bg-asiyab-700 text-white"
                            : active
                              ? "bg-asiyab-100 text-asiyab-700"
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
                      {stepLabel}
                    </li>
                  );
                })}
              </ol>

              <p className="mt-3 text-body-xs leading-relaxed text-ink-600">{selectedQueueItem.note}</p>

              <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-ink-200 pt-4">
                <Button
                  type="button"
                  size="sm"
                  variant="module"
                  disabled={queueStep >= wsProcessingSteps.length}
                  onClick={() =>
                    setQueueSteps((prev) => ({
                      ...prev,
                      [selectedQueueItem.docId]: Math.min(
                        wsProcessingSteps.length,
                        (prev[selectedQueueItem.docId] ?? selectedQueueItem.currentStep) + 1,
                      ),
                    }))
                  }
                >
                  <ChevronLeft aria-hidden="true" className="size-4" />
                  پردازش نمایشی: گام بعدی
                </Button>
                <p className="text-[11px] text-ink-500">پیشروی مراحل فقط در حافظه مرورگر و برای نمایش است.</p>
              </div>
            </WsPanel>
          </div>
          <DemoNotice>
            صف پردازش و مراحل آن نمایشی‌اند؛ در استقرار واقعی، پردازش روی فایل‌های سازمان شما انجام می‌شود.
          </DemoNotice>
        </TabsContent>

        {/* ------------------------- Semantic search ------------------------- */}
        <TabsContent value="search">
          <WsPanel>
            <form
              className="flex flex-col gap-3 sm:flex-row"
              onSubmit={(event) => {
                event.preventDefault();
                runSemantic(semanticText);
              }}
            >
              <div className="relative min-w-0 flex-1">
                <Sparkles
                  aria-hidden="true"
                  className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-asiyab-700"
                />
                <Input
                  value={semanticText}
                  onChange={(event) => setSemanticText(event.target.value)}
                  placeholder="مثلاً: شرایط پرداخت قراردادهای تأمین…"
                  aria-label="عبارت جست‌وجوی مفهومی"
                  className="ps-10"
                />
              </div>
              <Button type="submit" disabled={!semanticText.trim()}>
                <Search aria-hidden="true" className="size-4" />
                جست‌وجو
              </Button>
            </form>

            <div className="mt-4">
              <p className="text-[11px] font-medium text-ink-500">جست‌وجوهای نمونه:</p>
              <div className="mt-2 flex flex-wrap gap-1.5" role="group" aria-label="جست‌وجوهای نمونه">
                {wsSemanticQueries.map((query) => (
                  <Chip
                    key={query.id}
                    size="sm"
                    tone="module"
                    selected={semanticResultId === query.id && semanticSearched}
                    onClick={() => {
                      setSemanticText(query.label);
                      runSemantic(query.label);
                    }}
                  >
                    {query.label}
                  </Chip>
                ))}
              </div>
            </div>
          </WsPanel>

          <div className="mt-4" aria-live="polite">
            {semanticResult ? (
              <WsPanel className="animate-fade border-asiyab-200 bg-asiyab-50/50">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-body-sm font-medium text-ink-900">{semanticResult.summary}</p>
                  <Badge tone="asiyab" size="sm" dot>
                    نتیجه نمایشی
                  </Badge>
                </div>
                <p className="mt-2.5 inline-flex items-center gap-1.5 rounded-pill bg-white px-3 py-1.5 text-body-xs text-asiyab-700 ring-1 ring-asiyab-200">
                  عبارت کلیدی: <span className="font-medium">{semanticResult.highlight}</span>
                </p>
                <ul className="mt-4 flex flex-col gap-2">
                  {semanticResult.resultDocIds.map((docId) => {
                    const doc = wsDocuments.find((item) => item.id === docId);
                    if (!doc) return null;
                    return (
                      <li key={docId} className="rounded-[12px] border border-ink-200 bg-white px-3.5 py-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-body-sm font-medium text-ink-900" dir="auto">
                            {doc.title}
                          </span>
                          <Badge tone={DOC_STATUS[doc.status].tone} size="sm">
                            {DOC_STATUS[doc.status].label}
                          </Badge>
                        </div>
                        <p className="mt-1.5 text-body-xs leading-relaxed text-ink-600">{doc.excerpt}</p>
                      </li>
                    );
                  })}
                </ul>
                <p className="mt-3 text-[11px] text-ink-500">نتایج و اولویت‌بندی این بخش نمایشی‌اند.</p>
              </WsPanel>
            ) : semanticSearched ? (
              <EmptyState
                icon={<Search aria-hidden="true" className="size-4" />}
                title="نتیجه‌ای برای این عبارت پیدا نشد"
                description="در نسخه نمایشی فقط جست‌وجوهای نمونه پاسخ دارند؛ یکی از عبارت‌های نمونه بالا را امتحان کنید."
              />
            ) : (
              <div className="rounded-[18px] border border-dashed border-ink-300 bg-white/60 px-5 py-8 text-center">
                <p className="text-body-sm text-ink-600">
                  یکی از عبارت‌های نمونه را انتخاب کنید تا اسناد مرتبط از کتابخانه نمایشی پیدا شوند.
                </p>
              </div>
            )}
          </div>
          <DemoNotice>
            جست‌وجوی مفهومی در این نسخه روی مجموعه‌ای محدود از داده‌های نمایشی شبیه‌سازی شده است.
          </DemoNotice>
        </TabsContent>
      </TabsRoot>
    </ServicePageContainer>
  );
}
