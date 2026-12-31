import { MODULES, type ServiceId } from "./modules";

export const siteConfig = {
  name: "تترا",
  nameLatin: "TETRA",
  tagline: "از داده تا تصمیم",
  description:
    "اکوسیستم هوش مصنوعی سازمانی تترا: زیرساخت، مدل‌های زبانی و چهار ماژول متصل برای تبدیل اطلاعات پراکنده به تصمیم‌های آگاهانه.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
} as const;

export const cta = {
  demo: { label: "درخواست دمو", href: "/demo" },
  workspace: { label: "آشنایی با محیط کار تترا", href: "/workspace" },
  products: { label: "مشاهده محصولات", href: "/products" },
} as const;

export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: readonly NavItem[] = [
  { label: "زیرساخت", href: "/infrastructure" },
  { label: "راهکارها", href: "/solutions" },
  { label: "درباره تترا", href: "/about" },
];

export const footerColumns: readonly { title: string; links: readonly NavItem[] }[] = [
  {
    title: "محصولات",
    links: [
      { label: "همه محصولات", href: "/products" },
      ...MODULES.map((m) => ({ label: m.name, href: `/products/${m.slug}` })),
    ],
  },
  {
    title: "تترا",
    links: [
      { label: "زیرساخت تترا", href: "/infrastructure" },
      { label: "راهکارها", href: "/solutions" },
      { label: "درباره تترا", href: "/about" },
      { label: "درخواست دمو", href: "/demo" },
    ],
  },
  {
    title: "محیط کار",
    links: [
      { label: "آشنایی با محیط کار تترا", href: "/workspace" },
      { label: "ساخت محیط کار", href: "/workspace/setup" },
    ],
  },
];

export const moduleOrder: readonly ServiceId[] = MODULES.map((m) => m.id);
