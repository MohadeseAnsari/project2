import { MODULES, type ServiceId } from "@/content/modules";

export interface WorkspaceServiceInfo {
  id: ServiceId;
  name: string;
  slug: string;
  workspacePath: string;
  /** Yes/No configuration question label (exact brief wording) */
  question: string;
  helper: string;
  /** Central page description */
  description: string;
  shortRole: string;
}

export const workspaceServices: readonly WorkspaceServiceInfo[] = [
  {
    id: "asiyab",
    name: "آسیاب",
    slug: "asiyab",
    workspacePath: "/workspace/asiyab",
    question: "مدیریت اسناد",
    helper: "فایل‌ها و اسناد سازمان را استخراج، سازمان‌دهی و قابل جست‌وجو کنید.",
    description: "کتابخانه اسناد، صف پردازش و جست‌وجوی مفهومی؛ با داده نمایشی.",
    shortRole: "پردازش و جست‌وجوی اسناد",
  },
  {
    id: "bejoor",
    name: "بجور",
    slug: "bejoor",
    workspacePath: "/workspace/bejoor",
    question: "پایش منابع",
    helper: "منابع بیرونی را طبق زمان‌بندی دنبال کنید و خروجی قابل استفاده بگیرید.",
    description: "منابع، جریان پردازش و خروجی‌های آماده انتشار؛ با داده نمایشی.",
    shortRole: "پایش منابع بیرونی",
  },
  {
    id: "ravi",
    name: "راوی",
    slug: "ravi",
    workspacePath: "/workspace/ravi",
    question: "پرسش و تحلیل داده",
    helper: "با زبان طبیعی از پایگاه‌های داده سؤال بپرسید و نتیجه را ببینید.",
    description: "پرسش با زبان طبیعی، کوئری و تحلیل روی داده‌های نمایشی.",
    shortRole: "پرسش و تحلیل داده",
  },
  {
    id: "sepidar",
    name: "دستیار سپیدار",
    slug: "sepidar",
    workspacePath: "/workspace/sepidar",
    question: "عملیات کسب‌وکار",
    helper: "دسترسی ساده‌تر به اطلاعات سپیدار و ساخت پیش‌فاکتور.",
    description: "کالا، موجودی، مشتریان، پیش‌فاکتور و وضعیت همگام‌سازی؛ با داده نمایشی.",
    shortRole: "عملیات کسب‌وکار",
  },
];

export function getWorkspaceService(id: ServiceId): WorkspaceServiceInfo {
  return workspaceServices.find((service) => service.id === id) ?? workspaceServices[0];
}

export const workspaceModuleSlug = (id: ServiceId): string =>
  MODULES.find((mod) => mod.id === id)?.slug ?? id;
