export interface WsGood {
  code: string;
  name: string;
  unit: string;
  price: number;
  stock: number;
  status: "موجود" | "موجودی کم" | "ناموجود";
  warehouse: string;
}

export const wsGoods: readonly WsGood[] = [
  { code: "K-101", name: "کالای نمونه A", unit: "عدد", price: 1850000, stock: 42, status: "موجود", warehouse: "انبار مرکزی" },
  { code: "K-102", name: "کالای نمونه B", unit: "بسته", price: 640000, stock: 8, status: "موجودی کم", warehouse: "انبار مرکزی" },
  { code: "K-103", name: "کالای نمونه C", unit: "عدد", price: 3200000, stock: 0, status: "ناموجود", warehouse: "انبار شرق" },
  { code: "K-104", name: "کالای نمونه D", unit: "عدد", price: 920000, stock: 65, status: "موجود", warehouse: "انبار مرکزی" },
  { code: "K-105", name: "کالای نمونه E", unit: "بسته", price: 415000, stock: 24, status: "موجود", warehouse: "انبار شرق" },
  { code: "K-106", name: "کالای نمونه F", unit: "عدد", price: 2750000, stock: 5, status: "موجودی کم", warehouse: "انبار مرکزی" },
];

export interface WsCustomerInvoice {
  number: string;
  date: string;
  total: number;
  status: "ثبت‌شده" | "تسویه‌شده";
}

export interface WsCustomer {
  id: string;
  code: string;
  name: string;
  city: string;
  invoices: readonly WsCustomerInvoice[];
}

export const wsCustomers: readonly WsCustomer[] = [
  {
    id: "cust-1",
    code: "C-001",
    name: "شرکت نمونه آریا",
    city: "تهران",
    invoices: [
      { number: "INV-1405-101", date: "۱۴۰۵/۰۸/۰۵", total: 8750000, status: "ثبت‌شده" },
      { number: "INV-1405-084", date: "۱۴۰۵/۰۷/۲۱", total: 12300000, status: "تسویه‌شده" },
    ],
  },
  {
    id: "cust-2",
    code: "C-002",
    name: "فروشگاه نمونه پارس",
    city: "اصفهان",
    invoices: [
      { number: "INV-1405-110", date: "۱۴۰۵/۰۸/۱۱", total: 4580000, status: "تسویه‌شده" },
      { number: "INV-1405-092", date: "۱۴۰۵/۰۷/۲۹", total: 6120000, status: "ثبت‌شده" },
    ],
  },
  {
    id: "cust-3",
    code: "C-003",
    name: "مجموعه نمونه مهر",
    city: "شیراز",
    invoices: [{ number: "INV-1405-118", date: "۱۴۰۵/۰۸/۱۸", total: 3900000, status: "ثبت‌شده" }],
  },
  {
    id: "cust-4",
    code: "C-004",
    name: "شرکت نمونه کاسپین",
    city: "رشت",
    invoices: [
      { number: "INV-1405-076", date: "۱۴۰۵/۰۷/۱۲", total: 15900000, status: "تسویه‌شده" },
      { number: "INV-1405-123", date: "۱۴۰۵/۰۸/۲۵", total: 7240000, status: "ثبت‌شده" },
    ],
  },
];

export const wsUsers = [
  { id: "u-1", name: "کاربر نمونه ۱", role: "کارشناس فروش", active: true },
  { id: "u-2", name: "کاربر نمونه ۲", role: "مدیر", active: true },
  { id: "u-3", name: "کاربر نمونه ۳", role: "مدیر سیستم", active: true },
  { id: "u-4", name: "کاربر نمونه ۴", role: "کارشناس فروش", active: false },
] as const;

export const wsSyncLog = [
  { id: "log-1", label: "دریافت کالاها و قیمت‌ها", timeLabel: "امروز، ۱۰:۲۴", status: "موفق" },
  { id: "log-2", label: "به‌روزرسانی موجودی انبار", timeLabel: "امروز، ۱۰:۲۵", status: "موفق" },
  { id: "log-3", label: "همگام‌سازی مشتریان", timeLabel: "امروز، ۱۰:۲۶", status: "موفق" },
  { id: "log-4", label: "بررسی فاکتورهای جدید", timeLabel: "امروز، ۱۰:۲۷", status: "موفق" },
] as const;

export const wsRoleMatrix: Record<"sales" | "manager" | "admin", { reports: boolean; sync: boolean; users: boolean }> = {
  sales: { reports: false, sync: false, users: false },
  manager: { reports: true, sync: false, users: false },
  admin: { reports: true, sync: true, users: true },
};

export const wsReportData = {
  salesByCustomer: [8700000, 5600000, 3900000, 7240000],
  lowStock: [
    { name: "کالای نمونه B", stock: 8 },
    { name: "کالای نمونه F", stock: 5 },
  ],
} as const;

export const wsSepidarDemoNotice =
  "این صفحه یک نمایش تعاملی با داده‌های نمایشی است؛ نقش‌ها ساختگی‌اند و اتصال واقعی به سپیدار وجود ندارد.";
