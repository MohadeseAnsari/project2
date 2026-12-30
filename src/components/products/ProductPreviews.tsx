import type { ReactNode } from "react";
import { CheckCircle2, FileText, Search, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { DataTable, KpiBlock, LineChart } from "@/components/charts/Charts";
import { IconTile } from "@/components/brand/IconTile";
import {
  bejoorDemoDigest,
  bejoorDemoSources,
  bejoorDemoStages,
  raviSampleQuestions,
  sepidarDemoGoods,
  sepidarDemoProforma,
} from "@/content/products";
import type { ServiceId } from "@/content/modules";
import { formatNumberFa, formatToman, toPersianDigits } from "@/lib/format";

function InterfaceFrame({ id, title, children }: { id: ServiceId; title: string; children: ReactNode }) {
  return (
    <div
      data-module={id}
      className="overflow-hidden rounded-panel border border-ink-200 bg-white shadow-md"
    >
      <div className="flex items-center justify-between gap-3 border-b border-ink-200 bg-canvas-soft px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <IconTile id={id} size="sm" />
          <span className="text-body-sm font-medium text-ink-900">{title}</span>
        </div>
        <Badge tone={id} size="sm" dot>
          پیش‌نمایش · داده نمایشی
        </Badge>
      </div>
      <div className="bg-white p-4 sm:p-6">{children}</div>
    </div>
  );
}

/* ------------------------------- آسیاب -------------------------------- */

export function AsiyabPreview() {
  const docs = [
    { name: "قرارداد تأمین قطعات.pdf", type: "PDF", status: "پردازش‌شده", pages: "۱۸ صفحه" },
    { name: "صورت‌جلسه جلسه فروش.docx", type: "Word", status: "پردازش‌شده", pages: "۴ صفحه" },
    { name: "اسکن فاکتور خرید.jpg", type: "تصویر", status: "پردازش‌شده", pages: "OCR" },
    { name: "مصاحبه با مشتری.mp3", type: "صوت", status: "در حال رونویسی", pages: "۰۴:۳۲" },
  ];
  return (
    <InterfaceFrame id="asiyab" title="آسیاب · کتابخانه اسناد">
      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="overflow-hidden rounded-[16px] border border-ink-200">
          <div className="flex flex-wrap items-center gap-2 border-b border-ink-200 bg-canvas-soft p-3">
            <div className="flex h-9 min-w-[180px] flex-1 items-center gap-2 rounded-pill border border-ink-200 bg-white px-3 text-body-xs text-ink-500">
              <Search aria-hidden="true" className="size-3.5" />
              جست‌وجو در نام و متن اسناد…
            </div>
            {["همه", "PDF", "Word", "Excel", "تصویر", "صوت"].map((chip, i) => (
              <span
                key={chip}
                className={
                  i === 0
                    ? "rounded-pill bg-asiyab-700 px-2.5 py-1 text-[11px] font-medium text-white"
                    : "rounded-pill border border-ink-200 bg-white px-2.5 py-1 text-[11px] text-ink-600"
                }
              >
                {chip}
              </span>
            ))}
          </div>
          <ul className="divide-y divide-ink-200">
            {docs.map((doc, i) => (
              <li key={doc.name} className={i === 0 ? "flex items-center gap-3 bg-asiyab-50/70 px-3.5 py-3" : "flex items-center gap-3 px-3.5 py-3"}>
                <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-asiyab-50 text-asiyab-700 ring-1 ring-asiyab-200">
                  <FileText aria-hidden="true" className="size-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-body-sm font-medium text-ink-900" dir="auto">
                    {doc.name}
                  </p>
                  <p className="mt-0.5 text-body-xs text-ink-500">
                    {doc.type} · {doc.pages}
                  </p>
                </div>
                <Badge tone={doc.status === "پردازش‌شده" ? "success" : "warning"} size="sm">
                  {doc.status}
                </Badge>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col rounded-[16px] border border-asiyab-200 bg-asiyab-50/60 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-body-xs font-medium text-asiyab-700">متن استخراج‌شده</span>
            <Badge tone="success" size="sm" dot>
              آماده جست‌وجو
            </Badge>
          </div>
          <p className="mt-3 text-body-sm font-medium text-ink-900" dir="auto">
            قرارداد تأمین قطعات.pdf
          </p>
          <p className="mt-2 text-body-sm leading-relaxed text-ink-700">
            ماده ۴ — شرایط پرداخت: ۳۰٪ پیش‌پرداخت و مانده در دو قسط مساوی پس از تحویل. تحویل اقلام مطابق
            برنامه پیوست انجام می‌شود…
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {["قرارداد", "تأمین‌کننده", "شرایط پرداخت"].map((tag) => (
              <span key={tag} className="rounded-pill bg-white px-2.5 py-1 text-[11px] text-asiyab-700 ring-1 ring-asiyab-200">
                {tag}
              </span>
            ))}
          </div>
          <p className="mt-auto pt-4 text-[11px] leading-relaxed text-ink-500">
            متن نمونه نمایشی است؛ خروجی واقعی به نوع و کیفیت فایل ورودی بستگی دارد.
          </p>
        </div>
      </div>
    </InterfaceFrame>
  );
}

/* ------------------------------- بجور -------------------------------- */

export function BejoorPreview() {
  return (
    <InterfaceFrame id="bejoor" title="بجور · منابع و خروجی‌ها">
      <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="flex flex-col gap-3">
          <div className="rounded-[16px] border border-ink-200 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-body-xs font-medium text-ink-600">منابع فعال (نمایشی)</span>
              <Badge tone="bejoor" size="sm">
                ۳ منبع
              </Badge>
            </div>
            <ul className="mt-2.5 flex flex-col gap-1.5">
              {bejoorDemoSources.map((source) => (
                <li key={source.name} className="flex items-center justify-between gap-2 rounded-[10px] bg-canvas-soft px-3 py-2">
                  <span className="truncate text-body-xs font-medium text-ink-800">{source.name}</span>
                  <span className="shrink-0 text-[11px] text-ink-500">
                    {source.type} · {source.interval}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <ol className="grid grid-cols-4 gap-1.5" aria-label="مراحل جریان بجور">
            {bejoorDemoStages.map((stage, i) => (
              <li key={stage.id} className="rounded-[12px] border border-bejoor-200 bg-bejoor-50 px-2 py-2 text-center">
                <span className="mx-auto flex size-5 items-center justify-center rounded-full bg-bejoor-600 text-[10px] font-bold text-white">
                  {toPersianDigits(i + 1)}
                </span>
                <span className="mt-1.5 block text-[10.5px] font-medium leading-tight text-bejoor-700">{stage.title}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-[16px] border border-bejoor-200 bg-bejoor-50/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-body-xs font-medium text-bejoor-700">خروجی آماده انتشار</span>
            <Badge tone="warning" size="sm">
              در انتظار تأیید کارشناس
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
              <span key={dest} className="rounded-pill bg-white px-2.5 py-1 text-[11px] font-medium text-bejoor-700 ring-1 ring-bejoor-200">
                {dest}
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-4 text-[11px] leading-relaxed text-ink-500">
        منابع، مطالب و مقصدهای نمایش‌داده‌شده همگی نمونه‌اند و به سامانه واقعی متصل نیستند.
      </p>
    </InterfaceFrame>
  );
}

/* ------------------------------- راوی -------------------------------- */

export function RaviPreview() {
  const sample = raviSampleQuestions[0];
  return (
    <InterfaceFrame id="ravi" title="راوی · پرسش و تحلیل">
      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col gap-3">
          <div className="rounded-[18px] border border-ravi-200 bg-ravi-50/70 p-4">
            <span className="text-body-xs font-medium text-ravi-700">پرسش شما</span>
            <p className="mt-2 text-body font-medium leading-relaxed text-ink-900">{sample.question}</p>
            <p className="mt-2 text-body-xs text-ink-500">
              پرسش با زبان طبیعی · پاسخ بر پایه داده نمایشی
            </p>
          </div>
          <div className="overflow-hidden rounded-[14px] border border-brand-800 bg-brand-900">
            <div className="flex items-center justify-between border-b border-white/10 px-3.5 py-2">
              <span className="text-[11px] font-medium text-ravi-200" dir="ltr">
                SQL · Query preview
              </span>
              <span className="text-[10px] text-brand-200">کوئری نمایشی</span>
            </div>
            <pre dir="ltr" className="scrollbar-thin overflow-x-auto px-3.5 py-3 text-left font-mono text-[11.5px] leading-relaxed text-brand-100">
              <code>{sample.sql}</code>
            </pre>
          </div>
        </div>

        <div className="rounded-[16px] border border-ink-200 bg-white p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-body-xs font-medium text-ink-600">پاسخ تحلیلی</span>
            <Badge tone="ravi" size="sm" dot>
              نمودار · داده نمایشی
            </Badge>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            <KpiBlock label="جمع فروش" value="۵٬۷۴۰" suffix="میلیون تومان" />
            <KpiBlock label="میانگین ماهانه" value="۹۵۷" suffix="میلیون تومان" />
            <KpiBlock label="بیشترین ماه" value="شهریور" />
          </div>
          <LineChart
            className="mt-3"
            labels={sample.chart.labels}
            values={sample.chart.values}
            unit={sample.chart.unit}
            summary={sample.chart.summary}
          />
          <p className="mt-2 text-body-xs leading-relaxed text-ink-600">{sample.insight}</p>
        </div>
      </div>
    </InterfaceFrame>
  );
}

/* --------------------------- دستیار سپیدار --------------------------- */

export function SepidarPreview() {
  const total = sepidarDemoProforma.lines.reduce((sum, line) => sum + line.qty * line.price, 0);
  const goodsRows = sepidarDemoGoods.map((good) => ({
    name: good.name,
    code: good.code,
    price: good.price,
    stock: good.stock,
    status: good.status,
  }));
  return (
    <InterfaceFrame id="sepidar" title="دستیار سپیدار · کالاها و پیش‌فاکتور">
      <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="flex flex-col gap-3">
          <div className="flex h-10 items-center gap-2 rounded-input border border-ink-200 bg-canvas-soft px-3 text-body-xs text-ink-500">
            <Search aria-hidden="true" className="size-4" />
            جست‌وجوی نام یا کد کالا…
          </div>
          <DataTable
            caption="فهرست کالاهای نمونه (داده نمایشی)"
            columns={[
              { key: "name", label: "نام کالا" },
              { key: "code", label: "کد" },
              { key: "price", label: "قیمت واحد (تومان)", numeric: true },
              { key: "stock", label: "موجودی", numeric: true },
              { key: "status", label: "وضعیت" },
            ]}
            rows={goodsRows}
            dense
          />
        </div>

        <div className="flex flex-col rounded-[16px] border border-sepidar-200 bg-sepidar-50/70 p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-body-xs font-medium text-sepidar-700">پیش‌نویس پیش‌فاکتور</span>
            <Badge tone="sepidar" size="sm">
              نمایشی
            </Badge>
          </div>
          <p className="mt-2 text-body-sm font-medium text-ink-900">مشتری: {sepidarDemoProforma.customer}</p>
          <ul className="mt-3 flex flex-col gap-2 border-t border-sepidar-200 pt-3">
            {sepidarDemoProforma.lines.map((line) => (
              <li key={line.code} className="flex items-center justify-between gap-2 text-body-xs text-ink-700">
                <span>
                  {line.name} × {toPersianDigits(line.qty)}
                </span>
                <span className="text-numeric text-ink-900">{formatToman(line.qty * line.price)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center justify-between border-t border-sepidar-200 pt-3">
            <span className="text-body-xs text-ink-600">جمع اقلام</span>
            <span className="text-body font-bold text-ink-900 text-numeric">{formatToman(total)}</span>
          </div>
          <div className="mt-3 flex items-start gap-2 rounded-[12px] bg-white px-3 py-2.5 text-[11px] leading-relaxed text-ink-600 ring-1 ring-sepidar-200">
            <ShieldCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-sepidar-700" />
            <span>سپیدار همچنان سامانه اصلی ثبت اطلاعات است؛ ثبت نهایی در این نمایش انجام نمی‌شود.</span>
          </div>
          <p className="mt-3 flex items-center gap-1.5 text-[11px] text-ink-500">
            <CheckCircle2 aria-hidden="true" className="size-3.5 text-success" />
            مالیات و تخفیف در این نمایش محاسبه نمی‌شود · جمع اقلام: {formatNumberFa(total)} تومان
          </p>
        </div>
      </div>
    </InterfaceFrame>
  );
}
