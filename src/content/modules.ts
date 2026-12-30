export type ServiceId = "asiyab" | "bejoor" | "ravi" | "sepidar";

export interface ModuleInfo {
  id: ServiceId;
  /** Persian display name (exact brand spelling) */
  name: string;
  /** Public product page slug under /products/ */
  slug: string;
  /** Workspace route */
  workspacePath: string;
  /** One-line business role */
  role: string;
  /** Short capability summary used in mega menu */
  microPoints: readonly [string, string];
}

export const SERVICE_IDS = ["asiyab", "bejoor", "ravi", "sepidar"] as const satisfies readonly ServiceId[];

export const MODULES: readonly ModuleInfo[] = [
  {
    id: "asiyab",
    name: "آسیاب",
    slug: "asiyab",
    workspacePath: "/workspace/asiyab",
    role: "اطلاعات پنهان در اسناد را استخراج و قابل جست‌وجو می‌کند.",
    microPoints: ["استخراج متن، OCR و صوت", "بازیابی مفهومی اسناد"],
  },
  {
    id: "bejoor",
    name: "بجور",
    slug: "bejoor",
    workspacePath: "/workspace/bejoor",
    role: "منابع بیرونی را طبق زمان‌بندی رصد، پالایش و خلاصه می‌کند.",
    microPoints: ["دریافت از RSS، وب و کانال", "انتشار خودکار یا با تأیید کارشناس"],
  },
  {
    id: "ravi",
    name: "راوی",
    slug: "ravi",
    workspacePath: "/workspace/ravi",
    role: "با زبان طبیعی از پایگاه‌های داده سؤال می‌پرسد و پاسخ می‌سازد.",
    microPoints: ["پرسش طبیعی، پاسخ SQL", "نمودار، جدول، شاخص و CSV"],
  },
  {
    id: "sepidar",
    name: "دستیار سپیدار",
    slug: "sepidar-assistant",
    workspacePath: "/workspace/sepidar",
    role: "دسترسی به اطلاعات سپیدار و فرایند پیش‌فاکتور را ساده‌تر می‌کند.",
    microPoints: ["کالا، موجودی و مشتریان", "ساخت و ارسال پیش‌فاکتور"],
  },
];

const MODULE_MAP: Record<ServiceId, ModuleInfo> = {
  asiyab: MODULES[0],
  bejoor: MODULES[1],
  ravi: MODULES[2],
  sepidar: MODULES[3],
};

export function getModule(id: ServiceId): ModuleInfo {
  return MODULE_MAP[id];
}

export function productPath(id: ServiceId): string {
  return `/products/${MODULE_MAP[id].slug}`;
}
