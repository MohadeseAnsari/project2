export interface WsDatabase {
  id: string;
  name: string;
  engine: "PostgreSQL" | "SQL Server" | "SQLite";
  statusLabel: string;
  purpose: string;
  tables: readonly string[];
}

export const wsDatabases: readonly WsDatabase[] = [
  {
    id: "db-sales",
    name: "پایگاه داده فروش",
    engine: "PostgreSQL",
    statusLabel: "فعال (نمایشی)",
    purpose: "داده‌های فروش ماهانه، دسته‌های محصول و مشتریان.",
    tables: ["monthly_sales", "sales", "products", "customers"],
  },
  {
    id: "db-finance",
    name: "پایگاه داده مالی",
    engine: "SQL Server",
    statusLabel: "فعال (نمایشی)",
    purpose: "فاکتورها، پرداخت‌ها و سوابق مالی (نمایشی).",
    tables: ["invoices", "payments", "ledger_entries"],
  },
  {
    id: "db-local",
    name: "پایگاه داده محلی",
    engine: "SQLite",
    statusLabel: "فعال (نمایشی)",
    purpose: "داده‌های کمکی و دسته‌بندی‌ها برای تحلیل‌های سریع.",
    tables: ["categories", "regions"],
  },
];

export const wsRaviControlsNote =
  "دسترسی SQL در پیکربندی مستندشده فقط‌خواندنی است؛ محدودیت تعداد رکورد و زمان اجرای کوئری قابل تنظیم است.";

export const wsRaviDemoNotice =
  "این صفحه یک نمایش تعاملی با داده‌های نمایشی است؛ به پایگاه داده واقعی متصل نیست و سناریوها پیش‌بینی قطعی نیستند.";
