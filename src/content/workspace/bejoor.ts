export interface WsSource {
  id: string;
  name: string;
  type: "RSS" | "وب" | "کانال";
  interval: string;
  lastCheck: string;
  enabledByDefault: boolean;
  keywords: readonly string[];
  destinations: readonly string[];
}

export const wsSources: readonly WsSource[] = [
  {
    id: "src-1",
    name: "خوراک RSS خبرگزاری اقتصادی نمونه",
    type: "RSS",
    interval: "هر ۶ ساعت",
    lastCheck: "۲ ساعت پیش (نمایشی)",
    enabledByDefault: true,
    keywords: ["بازار", "اقتصاد", "مواد اولیه"],
    destinations: ["وب‌سایت", "پایگاه داده"],
  },
  {
    id: "src-2",
    name: "سایت رقبای صنعت — نمونه",
    type: "وب",
    interval: "روزانه",
    lastCheck: "امروز، ۰۸:۳۰ (نمایشی)",
    enabledByDefault: true,
    keywords: ["رقبا", "محصول جدید", "قیمت"],
    destinations: ["کانال بله", "وب‌سایت"],
  },
  {
    id: "src-3",
    name: "کانال تخصصی بازار — نمونه",
    type: "کانال",
    interval: "روزانه",
    lastCheck: "دیروز، ۱۸:۱۰ (نمایشی)",
    enabledByDefault: true,
    keywords: ["روند بازار", "تقاضا"],
    destinations: ["پایگاه داده"],
  },
  {
    id: "src-4",
    name: "سامانه اطلاع‌رسانی مقررات — نمونه",
    type: "وب",
    interval: "هفتگی",
    lastCheck: "۳ روز پیش (نمایشی)",
    enabledByDefault: false,
    keywords: ["مقررات", "واردات", "مجوز"],
    destinations: ["ایمیل", "پایگاه داده"],
  },
];

export interface WsOutput {
  id: string;
  title: string;
  summary: string;
  sourceCount: number;
  timeLabel: string;
  status: "pending" | "published";
  destinations: readonly string[];
}

export const wsOutputs: readonly WsOutput[] = [
  {
    id: "out-1",
    title: "خلاصه هفتگی تحولات بازار و رقبا (نمایشی)",
    summary:
      "دو رقیب اصلی محصول جدیدی معرفی کردند و قیمت مواد اولیه به‌طور میانگین ۶٪ افزایش یافت. سه مطلب تکراری حذف و یک تغییر مقرراتی برای بررسی علامت‌گذاری شد.",
    sourceCount: 3,
    timeLabel: "امروز، ۰۹:۱۵ (نمایشی)",
    status: "pending",
    destinations: ["وب‌سایت", "کانال بله"],
  },
  {
    id: "out-2",
    title: "رصد تغییرات قیمت مواد اولیه (نمایشی)",
    summary:
      "در سه منبع منتخب، پنج گزارش درباره افزایش قیمت مواد اولیه منتشر شده است. خلاصه‌ای از دلایل و اثر احتمالی بر تأمین آماده شد.",
    sourceCount: 2,
    timeLabel: "دیروز، ۱۷:۴۰ (نمایشی)",
    status: "pending",
    destinations: ["پایگاه داده"],
  },
  {
    id: "out-3",
    title: "گزارش هفتگی رقبا — هفته گذشته (نمایشی)",
    summary:
      "معرفی دو محصول جدید و تغییر شرایط گارانتی یکی از رقبا. مطلب تکراری از دو منبع حذف شد.",
    sourceCount: 3,
    timeLabel: "۵ روز پیش (نمایشی)",
    status: "published",
    destinations: ["وب‌سایت", "پایگاه داده"],
  },
  {
    id: "out-4",
    title: "خلاصه تغییرات مقرراتی (نمایشی)",
    summary:
      "یک بخشنامه تازه درباره واردات منتشر شد. پیام به کانال تخصصی ارسال و نسخه کامل در پایگاه داده ذخیره شد.",
    sourceCount: 1,
    timeLabel: "۶ روز پیش (نمایشی)",
    status: "published",
    destinations: ["کانال بله", "ایمیل"],
  },
];

/** Initial item counts per stage (دریافت، استخراج، پردازش و تولید محتوا، انتشار) */
export const wsPipelineInitialCounts: readonly [number, number, number, number] = [4, 3, 2, 1];

export const wsPublicationModeNote = {
  auto: "در حالت خودکار، خروجی برای فرایندهای تأییدشده بدون توقف منتشر می‌شود (Human in the Loop غیرفعال).",
  review: "در حالت تأیید کارشناس، خروجی پیش از انتشار برای بررسی شما آماده می‌شود (Human in the Loop فعال).",
} as const;
