"use client";

import { useMemo, useState } from "react";
import { Check, Search, ShieldCheck, X } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import {
  sepidarDemoGoods,
  sepidarDemoProforma,
  sepidarPermissions,
  sepidarRoles,
  type SepidarRoleId,
} from "@/content/products";
import { formatNumberFa, formatToman, normalizePersianText, toPersianDigits } from "@/lib/format";
import { cn } from "@/lib/utils/cn";

const PROFORMA_TOTAL = sepidarDemoProforma.lines.reduce(
  (sum, line) => sum + line.qty * line.price,
  0,
);

const ROLE_SUMMARY: Record<SepidarRoleId, string> = {
  sales: "دسترسی به کالاها، موجودی، مشتریان و ساخت پیش‌فاکتور.",
  manager: "دسترسی کارشناس فروش، به‌علاوه گزارش‌های مدیریتی.",
  admin: "دسترسی کامل نمایشی، به‌علاوه مدیریت کاربران و وضعیت همگام‌سازی.",
};

const DEMO_USERS = [
  { name: "کاربر نمونه ۱", role: "کارشناس فروش", active: true },
  { name: "کاربر نمونه ۲", role: "مدیر", active: true },
  { name: "کاربر نمونه ۳", role: "مدیر سیستم", active: true },
] as const;

/** Sepidar Assistant: role switch, permissions, goods search, proforma + sync. */
export function SepidarRoleDemo() {
  const [role, setRole] = useState<SepidarRoleId>("sales");
  const [query, setQuery] = useState("");
  const [sent, setSent] = useState(false);

  const normalizedQuery = normalizePersianText(query);
  const visibleGoods = useMemo(() => {
    if (!normalizedQuery) return sepidarDemoGoods;
    return sepidarDemoGoods.filter(
      (good) =>
        normalizePersianText(good.name).includes(normalizedQuery) ||
        good.code.toLowerCase().includes(normalizedQuery),
    );
  }, [normalizedQuery]);

  return (
    <div data-module="sepidar" className="overflow-hidden rounded-panel border border-[var(--module-line)] bg-white shadow-sm">
      <div className="p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-overline font-medium text-[var(--module-ink)]">نقش کاربر را انتخاب کنید</p>
            <p className="mt-1 text-body-xs text-ink-500">نقش‌ها فقط برای نمایش سطح دسترسی‌اند؛ ورود واقعی وجود ندارد.</p>
          </div>
          <SegmentedControl
            ariaLabel="نقش کاربر (نمایشی)"
            value={role}
            onValueChange={(next) => {
              setRole(next as SepidarRoleId);
              setSent(false);
            }}
            options={sepidarRoles.map((item) => ({ value: item.id, label: item.label }))}
          />
        </div>

        <div className="mt-5 grid gap-4 lg:grid-cols-[0.82fr_1.18fr]">
          {/* Permissions */}
          <div key={`perm-${role}`} className="animate-fade rounded-[18px] border border-ink-200 bg-canvas-soft p-4">
            <div className="flex items-center gap-2">
              <ShieldCheck aria-hidden="true" className="size-4 text-[var(--module-ink)]" />
              <p className="text-body-sm font-medium text-ink-900">سطح دسترسی این نقش</p>
            </div>
            <p className="mt-1.5 text-body-xs leading-relaxed text-ink-600">{ROLE_SUMMARY[role]}</p>
            <ul className="mt-3 flex flex-col gap-1.5">
              {sepidarPermissions.map((permission) => {
                const allowed = permission.roles[role];
                return (
                  <li
                    key={permission.id}
                    className={cn(
                      "flex items-center justify-between gap-2 rounded-[10px] px-2.5 py-2 text-body-xs",
                      allowed ? "bg-white text-ink-800 ring-1 ring-ink-200" : "text-ink-400",
                    )}
                  >
                    <span className={cn(!allowed && "line-through decoration-ink-300")}>{permission.label}</span>
                    {allowed ? (
                      <Check aria-label="مجاز" className="size-4 shrink-0 text-success" />
                    ) : (
                      <X aria-label="غیرمجاز" className="size-4 shrink-0 text-ink-400" />
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Workbench */}
          <div key={`work-${role}`} className="animate-fade flex flex-col gap-3">
            <div className="rounded-[18px] border border-ink-200 bg-white p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-body-sm font-medium text-ink-900">جست‌وجوی کالا و موجودی</p>
                <Badge tone="sepidar" size="sm">
                  داده نمایشی
                </Badge>
              </div>
              <div className="relative mt-3">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-500"
                />
                <Input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="جست‌وجوی نام یا کد کالا…"
                  aria-label="جست‌وجوی کالای نمونه"
                  className="ps-10"
                />
              </div>
              <ul className="mt-3 flex flex-col gap-2">
                {visibleGoods.map((good) => (
                  <li
                    key={good.code}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] bg-canvas-soft px-3 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-body-sm font-medium text-ink-900">{good.name}</p>
                      <p className="mt-0.5 text-body-xs text-ink-500" dir="ltr">
                        {good.code}
                      </p>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-body-xs font-medium text-ink-800 text-numeric">
                        {formatToman(good.price)}
                      </span>
                      <Badge
                        tone={good.status === "موجود" ? "success" : good.status === "موجودی کم" ? "warning" : "neutral"}
                        size="sm"
                      >
                        {good.status === "ناموجود" ? "ناموجود" : `${good.status} · ${toPersianDigits(good.stock)}`}
                      </Badge>
                    </div>
                  </li>
                ))}
                {visibleGoods.length === 0 ? (
                  <li className="rounded-[12px] border border-dashed border-ink-300 px-3 py-4 text-center text-body-xs text-ink-500">
                    کالایی با این مشخصات در داده نمایشی پیدا نشد.
                  </li>
                ) : null}
              </ul>
            </div>

            <div className="rounded-[18px] border border-[var(--module-line)] bg-[var(--module-wash)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-body-sm font-medium text-ink-900">پیش‌نویس پیش‌فاکتور</p>
                <Badge tone={sent ? "success" : "sepidar"} size="sm" dot={sent}>
                  {sent ? "آماده ثبت در سپیدار (نمایشی)" : "پیش‌نویس نمایشی"}
                </Badge>
              </div>
              <p className="mt-2 text-body-xs text-ink-600">مشتری: {sepidarDemoProforma.customer}</p>
              <ul className="mt-2.5 flex flex-col gap-1.5">
                {sepidarDemoProforma.lines.map((line) => (
                  <li key={line.code} className="flex items-center justify-between gap-2 text-body-xs text-ink-700">
                    <span>
                      {line.name} × {toPersianDigits(line.qty)}
                    </span>
                    <span className="text-numeric text-ink-900">{formatToman(line.qty * line.price)}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-3 flex items-center justify-between border-t border-[var(--module-line)] pt-3">
                <span className="text-body-xs text-ink-600">جمع اقلام</span>
                <span className="text-body font-bold text-ink-900 text-numeric">{formatToman(PROFORMA_TOTAL)}</span>
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-3">
                {sent ? (
                  <p className="text-body-xs leading-relaxed text-ink-600" role="status">
                    پیش‌فاکتور برای ثبت آماده شد. در نسخه نمایشی هیچ داده‌ای به سپیدار ارسال نمی‌شود.
                  </p>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    variant="primary"
                    onClick={() => setSent(true)}
                  >
                    ارسال برای ثبت در سپیدار (نمایشی)
                  </Button>
                )}
              </div>
              <p className="mt-2.5 text-[11px] leading-relaxed text-ink-500">
                مالیات و تخفیف در این نمایش محاسبه نمی‌شود · سپیدار سامانه اصلی ثبت اطلاعات باقی می‌ماند.
              </p>
            </div>

            {role !== "sales" ? (
              <div className="rounded-[18px] border border-ink-200 bg-white p-4">
                <p className="text-body-sm font-medium text-ink-900">گزارش‌های مدیریتی (نمایشی)</p>
                <ul className="mt-2.5 flex flex-col gap-2 text-body-xs text-ink-700">
                  <li className="flex items-center justify-between gap-2 rounded-[10px] bg-canvas-soft px-3 py-2">
                    <span>فروش بر اساس مشتری</span>
                    <span className="text-ink-500">نمودار + جدول</span>
                  </li>
                  <li className="flex items-center justify-between gap-2 rounded-[10px] bg-canvas-soft px-3 py-2">
                    <span>وضعیت موجودی انبار</span>
                    <span className="text-ink-500">{formatNumberFa(2)} قلم نیازمند بررسی</span>
                  </li>
                </ul>
                <p className="mt-2 text-[11px] leading-relaxed text-ink-500">
                  برای برخی گزارش‌ها امکان اتصال مستقیم و فقط‌خواندنی به SQL Server سپیدار وجود دارد.
                </p>
              </div>
            ) : null}

            {role === "admin" ? (
              <div className="rounded-[18px] border border-ink-200 bg-white p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-body-sm font-medium text-ink-900">همگام‌سازی و کاربران (نمایشی)</p>
                  <Badge tone="success" size="sm" dot>
                    آخرین همگام‌سازی: امروز، ۱۰:۲۴
                  </Badge>
                </div>
                <ul className="mt-2.5 flex flex-col gap-2">
                  {DEMO_USERS.map((user) => (
                    <li
                      key={user.name}
                      className="flex items-center justify-between gap-2 rounded-[10px] bg-canvas-soft px-3 py-2 text-body-xs text-ink-700"
                    >
                      <span className="font-medium text-ink-800">{user.name}</span>
                      <span className="text-ink-500">
                        {user.role} · {user.active ? "فعال" : "غیرفعال"}
                      </span>
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-[11px] leading-relaxed text-ink-500">
                  همگام‌سازی دوره‌ای از طریق اتصال‌دهنده در شبکه داخلی انجام می‌شود؛ این وضعیت نمایشی است.
                </p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
      <p className="border-t border-ink-200 bg-canvas-soft px-5 py-3 text-body-xs text-ink-500">
        این نمایش تعاملی با داده‌های نمایشی است؛ نقش‌ها و کاربران ساختگی‌اند و اتصال واقعی به سپیدار وجود ندارد.
      </p>
    </div>
  );
}
