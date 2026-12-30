"use client";

import { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Minus,
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { EmptyState } from "@/components/ui/Small";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { TabsContent, TabsList, TabsRoot } from "@/components/ui/Tabs";
import { useToast } from "@/components/ui/Toast";
import { BarChart, DataTable } from "@/components/charts/Charts";
import { sepidarDemoProforma, sepidarRoles, type SepidarRoleId } from "@/content/products";
import {
  wsCustomers,
  wsGoods,
  wsReportData,
  wsRoleMatrix,
  wsSepidarDemoNotice,
  wsSyncLog,
  wsUsers,
} from "@/content/workspace/sepidar";
import { formatToman, normalizePersianText, toPersianDigits } from "@/lib/format";
import { cn } from "@/lib/utils/cn";
import { DemoNotice, ServiceHeader, ServicePageContainer, WsPanel } from "../ServiceHeader";

type WsTab = "goods" | "customers" | "proforma" | "reports" | "sync";
type ProformaLine = { code: string; name: string; qty: number; price: number };
type SyncLogEntry = { id: string; label: string; timeLabel: string; status: string };

const TAB_LABELS: Record<WsTab, string> = {
  goods: "کالاها و موجودی",
  customers: "مشتریان و فاکتورها",
  proforma: "پیش‌فاکتور",
  reports: "گزارش‌ها",
  sync: "همگام‌سازی و دسترسی",
};

function tabsForRole(role: SepidarRoleId): WsTab[] {
  const tabs: WsTab[] = ["goods", "customers", "proforma"];
  if (wsRoleMatrix[role].reports) tabs.push("reports");
  if (wsRoleMatrix[role].sync) tabs.push("sync");
  return tabs;
}

export function SepidarWorkspace() {
  const { toast } = useToast();
  const [role, setRole] = useState<SepidarRoleId>("sales");
  const [tab, setTab] = useState<WsTab>("goods");

  // Goods
  const [goodsQuery, setGoodsQuery] = useState("");

  // Customers
  const [selectedCustomerId, setSelectedCustomerId] = useState(wsCustomers[0].id);

  // Proforma
  const [customerName, setCustomerName] = useState<string>(sepidarDemoProforma.customer);
  const [lines, setLines] = useState<ProformaLine[]>(() =>
    sepidarDemoProforma.lines.map((line) => ({ ...line })),
  );
  const [sent, setSent] = useState(false);

  // Sync & logs
  const [syncing, setSyncing] = useState(false);
  const [logs, setLogs] = useState<SyncLogEntry[]>(() => wsSyncLog.map((entry) => ({ ...entry })));
  const syncTimer = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (syncTimer.current) window.clearTimeout(syncTimer.current);
    },
    [],
  );

  const allowedTabs = tabsForRole(role);
  const visibleTabItems = allowedTabs.map((id) => ({ id, label: TAB_LABELS[id] }));

  const handleRoleChange = (next: string) => {
    const nextRole = (sepidarRoles.some((item) => item.id === next) ? next : "sales") as SepidarRoleId;
    setRole(nextRole);
    if (!tabsForRole(nextRole).includes(tab)) setTab("goods");
  };

  const normalizedGoodsQuery = normalizePersianText(goodsQuery);
  const filteredGoods = wsGoods.filter(
    (good) =>
      !normalizedGoodsQuery ||
      normalizePersianText(good.name).includes(normalizedGoodsQuery) ||
      good.code.toLowerCase().includes(normalizedGoodsQuery),
  );

  const selectedCustomer = wsCustomers.find((customer) => customer.id === selectedCustomerId) ?? wsCustomers[0];
  const proformaTotal = lines.reduce((sum, line) => sum + line.qty * line.price, 0);

  const addLine = () => {
    const nextGood = wsGoods.find((good) => !lines.some((line) => line.code === good.code));
    if (!nextGood) {
      toast({ title: "کالای دیگری برای افزودن در داده نمایشی نیست" });
      return;
    }
    setLines((prev) => [...prev, { code: nextGood.code, name: nextGood.name, qty: 1, price: nextGood.price }]);
    setSent(false);
  };

  const updateQty = (code: string, delta: number) => {
    setLines((prev) =>
      prev.map((line) => (line.code === code ? { ...line, qty: Math.max(1, line.qty + delta) } : line)),
    );
    setSent(false);
  };

  const removeLine = (code: string) => {
    setLines((prev) => prev.filter((line) => line.code !== code));
    setSent(false);
  };

  const handleSync = () => {
    if (syncing) return;
    setSyncing(true);
    syncTimer.current = window.setTimeout(() => {
      setSyncing(false);
      setLogs((prev) => [
        { id: `log-manual-${Date.now()}`, label: "همگام‌سازی دستی (نمایشی)", timeLabel: "همین حالا (نمایشی)", status: "موفق" },
        ...prev,
      ]);
      toast({ title: "همگام‌سازی نمایشی انجام شد", description: "این عملیات فقط برای نمایش است و به سپیدار واقعی متصل نمی‌شود.", tone: "success" });
    }, 650);
  };

  return (
    <ServicePageContainer>
      <ServiceHeader service="sepidar" />

      <div className="mt-6 flex flex-col gap-3 rounded-[18px] border border-ink-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-body-sm font-medium text-ink-900">نقش کاربر (نمایشی)</p>
          <p className="mt-0.5 text-[11px] text-ink-500">نقش‌ها فقط برای نمایش سطح دسترسی‌اند؛ ورود واقعی وجود ندارد.</p>
        </div>
        <SegmentedControl
          ariaLabel="نقش کاربر (نمایشی)"
          size="sm"
          value={role}
          onValueChange={handleRoleChange}
          options={sepidarRoles.map((item) => ({ value: item.id, label: item.label }))}
        />
      </div>

      <TabsRoot value={tab} onValueChange={(next) => setTab(next as WsTab)} className="mt-5">
        <TabsList items={visibleTabItems} ariaLabel="بخش‌های دستیار سپیدار" />

        {/* ------------------------- Goods ------------------------- */}
        <TabsContent value="goods">
          <WsPanel>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-h4 font-medium text-ink-900">کالاها و موجودی</h2>
                <p className="mt-1 text-body-xs text-ink-500">
                  {toPersianDigits(wsGoods.length)} کالای نمونه · قیمت‌ها به تومان · داده نمایشی
                </p>
              </div>
              <Badge tone="sepidar" size="sm" dot>
                داده نمایشی
              </Badge>
            </div>

            <div className="relative mt-4 max-w-md">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-500"
              />
              <Input
                type="search"
                value={goodsQuery}
                onChange={(event) => setGoodsQuery(event.target.value)}
                placeholder="جست‌وجوی نام یا کد کالا…"
                aria-label="جست‌وجوی کالای نمونه"
                className="ps-10"
              />
            </div>

            <div className="mt-4">
              {filteredGoods.length > 0 ? (
                <DataTable
                  caption="فهرست کالاهای نمونه و موجودی (داده نمایشی)"
                  columns={[
                    { key: "name", label: "نام کالا" },
                    { key: "code", label: "کد" },
                    { key: "price", label: "قیمت واحد (تومان)", numeric: true },
                    { key: "stock", label: "موجودی", numeric: true },
                    { key: "status", label: "وضعیت" },
                    { key: "warehouse", label: "انبار" },
                  ]}
                  rows={filteredGoods.map((good) => ({
                    name: good.name,
                    code: good.code,
                    price: good.price,
                    stock: good.stock,
                    status: good.status,
                    warehouse: good.warehouse,
                  }))}
                />
              ) : (
                <EmptyState
                  icon={<Search aria-hidden="true" className="size-4" />}
                  title="کالایی با این مشخصات پیدا نشد"
                  description="نام یا کد دیگری را امتحان کنید؛ داده‌های این صفحه نمایشی‌اند."
                  action={
                    <Button type="button" size="sm" variant="secondary" onClick={() => setGoodsQuery("")}>
                      پاک‌کردن جست‌وجو
                    </Button>
                  }
                />
              )}
            </div>
          </WsPanel>
          <DemoNotice>
            کالاها، قیمت‌ها و موجودی نمایشی‌اند؛ در استقرار واقعی این اطلاعات از سپیدار سازمان شما همگام می‌شود.
          </DemoNotice>
        </TabsContent>

        {/* ------------------------- Customers ------------------------- */}
        <TabsContent value="customers">
          <div className="ws-split">
            <WsPanel className="p-0 sm:p-0">
              <p className="border-b border-ink-200 px-4 py-3.5 text-body-sm font-medium text-ink-900">
                مشتریان نمونه ({toPersianDigits(wsCustomers.length)})
              </p>
              <ul className="divide-y divide-ink-200">
                {wsCustomers.map((customer) => {
                  const selected = customer.id === selectedCustomer.id;
                  return (
                    <li key={customer.id}>
                      <button
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSelectedCustomerId(customer.id)}
                        className={cn(
                          "flex w-full items-center justify-between gap-3 px-4 py-3.5 text-start transition-colors",
                          selected ? "bg-sepidar-50/80" : "hover:bg-canvas-soft",
                        )}
                      >
                        <span className="min-w-0">
                          <span className="block truncate text-body-sm font-medium text-ink-900">{customer.name}</span>
                          <span className="mt-0.5 block text-[11px] text-ink-500">
                            {customer.city} · کد {customer.code}
                          </span>
                        </span>
                        <Badge tone={selected ? "sepidar" : "neutral"} size="sm">
                          {toPersianDigits(customer.invoices.length)} فاکتور
                        </Badge>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </WsPanel>

            <WsPanel>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-overline font-medium text-sepidar-700">سوابق فاکتورها</p>
                  <h2 className="mt-1.5 text-h4 font-medium text-ink-900">{selectedCustomer.name}</h2>
                  <p className="mt-1 text-body-xs text-ink-500">
                    {selectedCustomer.city} · کد مشتری {selectedCustomer.code}
                  </p>
                </div>
                <Badge tone="sepidar" size="sm" dot>
                  داده نمایشی
                </Badge>
              </div>
              <div className="mt-4">
                <DataTable
                  caption={`سوابق فاکتورهای ${selectedCustomer.name} (داده نمایشی)`}
                  columns={[
                    { key: "number", label: "شماره فاکتور" },
                    { key: "date", label: "تاریخ" },
                    { key: "total", label: "مبلغ کل (تومان)", numeric: true },
                    { key: "status", label: "وضعیت" },
                  ]}
                  rows={selectedCustomer.invoices.map((invoice) => ({
                    number: invoice.number,
                    date: invoice.date,
                    total: invoice.total,
                    status: invoice.status,
                  }))}
                  dense
                />
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-ink-500">
                مشاهده سوابق مشتریان و فاکتورها در این نسخه نمایشی فقط‌خواندنی است.
              </p>
            </WsPanel>
          </div>
          <DemoNotice>نام مشتریان، شماره فاکتورها و مبالغ ساختگی‌اند و نمایشی محسوب می‌شوند.</DemoNotice>
        </TabsContent>

        {/* ------------------------- Proforma ------------------------- */}
        <TabsContent value="proforma">
          <div className="ws-split">
            <WsPanel>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-h4 font-medium text-ink-900">پیش‌نویس پیش‌فاکتور</h2>
                <Badge tone={sent ? "success" : "sepidar"} size="sm" dot={sent}>
                  {sent ? "آماده ثبت در سپیدار (نمایشی)" : "پیش‌نویس نمایشی"}
                </Badge>
              </div>

              <div className="mt-4 max-w-sm">
                <label htmlFor="proforma-customer" className="text-body-xs font-medium text-ink-700">
                  مشتری
                </label>
                <Select
                  id="proforma-customer"
                  className="mt-1.5"
                  value={customerName}
                  onChange={(event) => setCustomerName(event.target.value)}
                >
                  {wsCustomers.map((customer) => (
                    <option key={customer.id} value={customer.name}>
                      {customer.name}
                    </option>
                  ))}
                </Select>
              </div>

              {lines.length === 0 ? (
                <div className="mt-4">
                  <EmptyState
                    title="هنوز ردیفی به پیش‌فاکتور اضافه نشده است"
                    description="با دکمه زیر یک ردیف نمایشی اضافه کنید."
                    action={
                      <Button type="button" size="sm" variant="secondary" onClick={addLine} iconStart={<Plus className="size-4" />}>
                        افزودن ردیف نمایشی
                      </Button>
                    }
                  />
                </div>
              ) : (
                <ul className="mt-4 flex flex-col gap-2">
                  {lines.map((line) => (
                    <li
                      key={line.code}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-ink-200 bg-canvas-soft/70 px-3.5 py-3"
                    >
                      <div className="min-w-0">
                        <p className="text-body-sm font-medium text-ink-900">{line.name}</p>
                        <p className="mt-0.5 text-[11px] text-ink-500" dir="ltr">
                          {line.code} · {formatToman(line.price)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2.5">
                        <div className="inline-flex items-center gap-1 rounded-pill border border-ink-200 bg-white p-1">
                          <button
                            type="button"
                            aria-label={`کاهش تعداد ${line.name}`}
                            onClick={() => updateQty(line.code, -1)}
                            className="inline-flex size-7 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-canvas-tint hover:text-ink-900 disabled:opacity-40"
                          >
                            <Minus aria-hidden="true" className="size-3.5" />
                          </button>
                          <span className="min-w-7 text-center text-body-xs font-medium text-ink-900 text-numeric" aria-label={`تعداد ${line.name}`}>
                            {toPersianDigits(line.qty)}
                          </span>
                          <button
                            type="button"
                            aria-label={`افزایش تعداد ${line.name}`}
                            onClick={() => updateQty(line.code, 1)}
                            className="inline-flex size-7 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-canvas-tint hover:text-ink-900"
                          >
                            <Plus aria-hidden="true" className="size-3.5" />
                          </button>
                        </div>
                        <span className="min-w-[112px] text-end text-body-xs font-medium text-ink-900 text-numeric">
                          {formatToman(line.qty * line.price)}
                        </span>
                        <button
                          type="button"
                          aria-label={`حذف ${line.name}`}
                          onClick={() => removeLine(line.code)}
                          className="inline-flex size-8 items-center justify-center rounded-full text-ink-500 transition-colors hover:bg-error-soft hover:text-error"
                        >
                          <Trash2 aria-hidden="true" className="size-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-ink-200 pt-4">
                <Button type="button" size="sm" variant="secondary" onClick={addLine} iconStart={<Plus className="size-4" />}>
                  افزودن ردیف نمایشی
                </Button>
                <div className="flex items-baseline gap-2">
                  <span className="text-body-xs text-ink-600">جمع اقلام:</span>
                  <span className="text-h4 font-bold text-ink-900 text-numeric">{formatToman(proformaTotal)}</span>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-3">
                {sent ? (
                  <p role="status" className="flex items-start gap-2 text-body-xs leading-relaxed text-ink-700">
                    <CheckCircle2 aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success" />
                    پیش‌فاکتور برای ثبت آماده شد. در نسخه نمایشی هیچ داده‌ای به سپیدار ارسال نمی‌شود.
                  </p>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    disabled={lines.length === 0 || !customerName}
                    onClick={() => {
                      setSent(true);
                      toast({
                        title: "پیش‌فاکتور نمایشی آماده ثبت شد",
                        description: "این عملیات نمایشی است و ثبت نهایی در سپیدار انجام نمی‌شود.",
                        tone: "success",
                      });
                    }}
                  >
                    ارسال برای ثبت در سپیدار (نمایشی)
                  </Button>
                )}
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-ink-500">
                مالیات و تخفیف در این نمایش محاسبه نمی‌شود. سپیدار همچنان سامانه اصلی ثبت اطلاعات باقی می‌ماند.
              </p>
            </WsPanel>

            <WsPanel className="border-sepidar-200 bg-sepidar-50/60">
              <div className="flex items-start gap-2.5">
                <ShieldCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-sepidar-700" />
                <div>
                  <h2 className="text-h4 font-medium text-ink-900">قواعد این نمایش</h2>
                  <ul className="mt-3 flex list-none flex-col gap-2.5 text-body-sm leading-relaxed text-ink-700">
                    <li>سپیدار سامانه اصلی ثبت اطلاعات مالی و تجاری باقی می‌ماند.</li>
                    <li>ساخت پیش‌نویس پیش‌فاکتور در این نمایش انجام می‌شود؛ ثبت نهایی انجام نمی‌شود.</li>
                    <li>جمع اقلام از تعداد × قیمت هر ردیف محاسبه می‌شود؛ مالیات و تخفیف در نظر گرفته نمی‌شود.</li>
                    <li>
                      نقش فعلی: <span className="font-medium text-ink-900">{sepidarRoles.find((item) => item.id === role)?.label}</span>
                    </li>
                  </ul>
                  <p className="mt-4 text-[11px] leading-relaxed text-ink-500">
                    در استقرار واقعی، پس از بررسی و با داشتن مجوز لازم، پیش‌فاکتور برای ثبت در سپیدار ارسال می‌شود.
                  </p>
                </div>
              </div>
            </WsPanel>
          </div>
          <DemoNotice>
            این پیش‌نویس و مبالغ آن نمایشی‌اند؛ داده‌ای در سپیدار ثبت یا ارسال نمی‌شود.
          </DemoNotice>
        </TabsContent>

        {/* ------------------------- Reports ------------------------- */}
        <TabsContent value="reports">
          <div className="ws-split-even">
            <WsPanel>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-h4 font-medium text-ink-900">فروش بر اساس مشتری</h2>
                <Badge tone="sepidar" size="sm">
                  داده نمایشی
                </Badge>
              </div>
              <p className="mt-1 text-body-xs text-ink-500">
                مبالغ به تومان · چهار مشتری نمونه
              </p>
              <BarChart
                className="mt-3"
                colorClassName="text-sepidar-600"
                labels={["شرکت نمونه آریا", "فروشگاه نمونه پارس", "مجموعه نمونه مهر", "شرکت نمونه کاسپین"]}
                values={[...wsReportData.salesByCustomer]}
                unit="تومان (نمایشی)"
                summary="نمودار میله‌ای فروش بر اساس چهار مشتری نمونه؛ شرکت نمونه آریا بیشترین مبلغ را دارد."
              />
            </WsPanel>

            <WsPanel>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-h4 font-medium text-ink-900">وضعیت موجودی انبار</h2>
                <Badge tone="warning" size="sm" dot>
                  {toPersianDigits(wsReportData.lowStock.length)} قلم نیازمند بررسی
                </Badge>
              </div>
              <p className="mt-1 text-body-xs text-ink-500">کالاهای دارای موجودی کم در داده نمایشی</p>
              <ul className="mt-4 flex flex-col gap-2">
                {wsReportData.lowStock.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-center justify-between gap-2 rounded-[12px] border border-ink-200 bg-canvas-soft px-3.5 py-3 text-body-sm"
                  >
                    <span className="font-medium text-ink-900">{item.name}</span>
                    <span className="text-ink-600">
                      موجودی: <span className="font-medium text-ink-900 text-numeric">{toPersianDigits(item.stock)}</span>
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 rounded-[12px] bg-sepidar-50 px-3.5 py-3 text-[11px] leading-relaxed text-ink-600 ring-1 ring-sepidar-200">
                برای برخی گزارش‌ها امکان اتصال مستقیم و فقط‌خواندنی به SQL Server سپیدار وجود دارد.
              </p>
            </WsPanel>
          </div>
          <DemoNotice>
            گزارش‌ها و اعداد این بخش نمایشی‌اند و از سامانه واقعی سپیدار خوانده نمی‌شوند.
          </DemoNotice>
        </TabsContent>

        {/* ------------------------- Sync & access ------------------------- */}
        <TabsContent value="sync">
          <div className="ws-split">
            <WsPanel>
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-h4 font-medium text-ink-900">وضعیت همگام‌سازی</h2>
                  <p className="mt-1 text-body-xs leading-relaxed text-ink-500">
                    همگام‌سازی دوره‌ای از طریق اتصال‌دهنده در شبکه داخلی · داده نمایشی
                  </p>
                </div>
                <Badge tone="success" size="sm" dot>
                  موفق (نمایشی)
                </Badge>
              </div>
              <p className="mt-3 rounded-[12px] bg-canvas-soft px-3.5 py-3 text-body-sm text-ink-800">
                آخرین همگام‌سازی نمایشی: امروز، ۱۰:۲۴
              </p>
              <div className="mt-4">
                <Button
                  type="button"
                  size="sm"
                  variant="module"
                  loading={syncing}
                  onClick={handleSync}
                  iconStart={syncing ? undefined : <RefreshCw aria-hidden="true" className="size-4" />}
                >
                  {syncing ? "در حال همگام‌سازی نمایشی…" : "همگام‌سازی نمایشی"}
                </Button>
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-ink-500">
                این دکمه فقط یک رویداد نمایشی به سابقه اضافه می‌کند و به سپیدار واقعی متصل نمی‌شود.
              </p>
            </WsPanel>

            <WsPanel>
              <h2 className="text-h4 font-medium text-ink-900">کاربران و سطح دسترسی (نمایشی)</h2>
              <div className="mt-3">
                <DataTable
                  caption="کاربران نمونه و نقش‌های آن‌ها (داده نمایشی)"
                  columns={[
                    { key: "name", label: "کاربر" },
                    { key: "role", label: "نقش" },
                    { key: "status", label: "وضعیت" },
                  ]}
                  rows={wsUsers.map((user) => ({
                    name: user.name,
                    role: user.role,
                    status: user.active ? "فعال" : "غیرفعال",
                  }))}
                  dense
                />
              </div>
              <p className="mt-3 text-[11px] leading-relaxed text-ink-500">
                کاربران ساختگی‌اند؛ مدیریت کاربران و سطح دسترسی در استقرار واقعی در دسترس مدیر سیستم قرار می‌گیرد.
              </p>
            </WsPanel>
          </div>

          <WsPanel className="mt-4">
            <h2 className="text-h4 font-medium text-ink-900">سابقه همگام‌سازی (نمایشی)</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {logs.map((entry) => (
                <li
                  key={entry.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] bg-canvas-soft px-3.5 py-2.5 text-body-xs text-ink-700"
                >
                  <span className="font-medium text-ink-800">{entry.label}</span>
                  <span className="flex items-center gap-2 text-ink-500">
                    <span>{entry.timeLabel}</span>
                    <Badge tone="success" size="sm">
                      {entry.status}
                    </Badge>
                  </span>
                </li>
              ))}
            </ul>
          </WsPanel>

          <DemoNotice>{wsSepidarDemoNotice}</DemoNotice>
        </TabsContent>
      </TabsRoot>
      <p className="mt-4 text-[11px] leading-relaxed text-ink-500">{wsSepidarDemoNotice}</p>
    </ServicePageContainer>
  );
}
