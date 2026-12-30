export type WsDocType = "PDF" | "Word" | "Excel" | "تصویر" | "صوت";

export interface WsDocument {
  id: string;
  title: string;
  type: WsDocType;
  sizeLabel: string;
  dateLabel: string;
  status: "done" | "review" | "queued";
  tags: readonly string[];
  excerpt: string;
}

export const wsDocuments: readonly WsDocument[] = [
  {
    id: "doc-1",
    title: "قرارداد تأمین قطعات.pdf",
    type: "PDF",
    sizeLabel: "۲.۴ مگابایت · ۱۸ صفحه",
    dateLabel: "۱۴۰۵/۰۸/۱۲",
    status: "done",
    tags: ["قرارداد", "تأمین‌کننده", "شرایط پرداخت"],
    excerpt:
      "ماده ۴ — شرایط پرداخت: ۳۰٪ پیش‌پرداخت و مانده در دو قسط مساوی پس از تحویل. ماده ۹ — دوره گارانتی ۱۸ ماه از تاریخ تحویل است.",
  },
  {
    id: "doc-2",
    title: "صورت‌جلسه جلسه فروش.docx",
    type: "Word",
    sizeLabel: "۴۲۰ کیلوبایت · ۴ صفحه",
    dateLabel: "۱۴۰۵/۰۸/۱۹",
    status: "done",
    tags: ["صورت‌جلسه", "فروش", "تصمیم"],
    excerpt:
      "تصمیم جلسه: بازبینی قیمت سه محصول و پیگیری وضعیت سفارش‌های معوق تا پایان ماه. مسئول پیگیری: واحد فروش.",
  },
  {
    id: "doc-3",
    title: "گزارش مالی مهر.xlsx",
    type: "Excel",
    sizeLabel: "۱.۱ مگابایت · ۶ شیت",
    dateLabel: "۱۴۰۵/۰۸/۰۳",
    status: "done",
    tags: ["گزارش مالی", "مهر", "فروش"],
    excerpt:
      "فروش مهر: ۱۲٬۴۵۰ میلیون تومان · هزینه: ۸٬۹۲۰ میلیون تومان · حاشیه سود عملیاتی: ۲۸٪ (داده نمایشی).",
  },
  {
    id: "doc-4",
    title: "اسکن فاکتور خرید.jpg",
    type: "تصویر",
    sizeLabel: "۸۶۰ کیلوبایت · تصویر اسکن‌شده",
    dateLabel: "۱۴۰۵/۰۸/۰۷",
    status: "done",
    tags: ["فاکتور", "خرید", "اسکن"],
    excerpt:
      "فاکتور شماره ۱۴۰۵-۰۳۲ — فروشنده: تأمین‌کننده نمونه — جمع اقلام: ۴۸٬۵۰۰٬۰۰۰ تومان (داده نمایشی).",
  },
  {
    id: "doc-5",
    title: "مصاحبه با مشتری.mp3",
    type: "صوت",
    sizeLabel: "۰۴:۳۲ دقیقه",
    dateLabel: "۱۴۰۵/۰۸/۲۱",
    status: "queued",
    tags: ["مصاحبه", "مشتری", "تحویل"],
    excerpt:
      "«رضایت از کیفیت محصول خوب بود، اما زمان تحویل برای ما اهمیت زیادی دارد. اگر تحویل منظم‌تر شود، حجم سفارش را افزایش می‌دهیم.»",
  },
  {
    id: "doc-6",
    title: "دستورالعمل انبار.pdf",
    type: "PDF",
    sizeLabel: "۹۸۰ کیلوبایت · ۹ صفحه",
    dateLabel: "۱۴۰۵/۰۷/۲۵",
    status: "done",
    tags: ["انبار", "دستورالعمل", "گارانتی"],
    excerpt:
      "ورود کالا فقط پس از ثبت رسید و کنترل کیفی مجاز است. کالاهای دارای گارانتی باید در قفسه مشخص نگهداری شوند.",
  },
  {
    id: "doc-7",
    title: "پیش‌نویس تفاهم‌نامه همکاری.docx",
    type: "Word",
    sizeLabel: "۳۱۰ کیلوبایت · ۳ صفحه",
    dateLabel: "۱۴۰۵/۰۸/۲۴",
    status: "review",
    tags: ["تفاهم‌نامه", "همکاری", "پیش‌نویس"],
    excerpt:
      "طرفین متعهد می‌شوند اطلاعات محرمانه را تنها در محدوده اجرای این تفاهم‌نامه به کار ببرند. شرایط پرداخت: ۴۰٪ پیش‌پرداخت.",
  },
  {
    id: "doc-8",
    title: "گزارش بازار آبان.png",
    type: "تصویر",
    sizeLabel: "۱.۲ مگابایت · تصویر اسکن‌شده",
    dateLabel: "۱۴۰۵/۰۸/۲۸",
    status: "queued",
    tags: ["بازار", "گزارش", "رقبا"],
    excerpt:
      "در آبان، دو رقیب اصلی محصول جدیدی معرفی کردند و قیمت مواد اولیه به‌طور میانگین ۶٪ افزایش یافت (داده نمایشی).",
  },
];

export const wsProcessingSteps = [
  "شناسایی نوع فایل",
  "استخراج / OCR / رونویسی",
  "پاک‌سازی متن",
  "برداری‌سازی و دسته‌بندی",
  "ذخیره در پایگاه داده",
] as const;

export interface WsProcessingQueueItem {
  docId: string;
  currentStep: number;
  note: string;
}

export const wsProcessingQueue: readonly WsProcessingQueueItem[] = [
  { docId: "doc-5", currentStep: 2, note: "رونویسی صوت در حال انجام است (نمایشی)." },
  { docId: "doc-7", currentStep: 3, note: "متن استخراج شده؛ در انتظار بازبینی نتیجه (نمایشی)." },
  { docId: "doc-8", currentStep: 0, note: "در صف پردازش؛ شناسایی نوع فایل انجام می‌شود (نمایشی)." },
  { docId: "doc-1", currentStep: 5, note: "پردازش کامل شد و در پایگاه داده ذخیره شده است (نمایشی)." },
];

export interface WsSemanticQuery {
  id: string;
  label: string;
  keywords: readonly string[];
  summary: string;
  resultDocIds: readonly string[];
  highlight: string;
}

export const wsSemanticQueries: readonly WsSemanticQuery[] = [
  {
    id: "payment-terms",
    label: "شرایط پرداخت قراردادهای تأمین",
    keywords: ["پرداخت", "قرارداد", "تامین", "تامینکننده"],
    summary: "شرایط پرداخت در قرارداد تأمین قطعات و پیش‌نویس تفاهم‌نامه همکاری پیدا شد (نتیجه نمایشی).",
    resultDocIds: ["doc-1", "doc-7"],
    highlight: "۳۰٪ پیش‌پرداخت",
  },
  {
    id: "warranty",
    label: "تعهدات مربوط به گارانتی",
    keywords: ["گارانتی", "تعهد", "تعهدات"],
    summary: "دوره گارانتی و الزامات نگهداری کالاهای دارای گارانتی در دو سند آمده است (نتیجه نمایشی).",
    resultDocIds: ["doc-1", "doc-6"],
    highlight: "دوره گارانتی ۱۸ ماه",
  },
  {
    id: "sales-decisions",
    label: "تصمیم‌های جلسه فروش",
    keywords: ["جلسه", "تصمیم", "فروش"],
    summary: "مصوبات جلسه فروش درباره بازبینی قیمت و سفارش‌های معوق پیدا شد (نتیجه نمایشی).",
    resultDocIds: ["doc-2", "doc-3"],
    highlight: "بازبینی قیمت سه محصول",
  },
];
