import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";

export const metadata = {
  title: "صفحه پیدا نشد",
};

export default function NotFound() {
  return (
    <div dir="rtl" className="relative flex min-h-dvh flex-col overflow-hidden bg-canvas-wash">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-halo" />
      <header className="relative z-10 px-5 py-5 sm:px-8">
        <Link href="/" aria-label="تترا — صفحه اصلی" className="inline-flex items-center rounded-input px-1 py-1">
          <Logo />
        </Link>
      </header>
      <main className="relative z-10 flex flex-1 items-center justify-center px-5 pb-16">
        <div className="w-full max-w-lg text-center">
          <p className="text-overline font-medium text-brand-700">خطای ۴۰۴</p>
          <h1 className="mt-4 text-display-lg font-bold text-ink-900">این صفحه پیدا نشد</h1>
          <p className="mx-auto mt-5 max-w-md text-lead leading-relaxed text-ink-600">
            ممکن است نشانی تغییر کرده باشد یا این صفحه هنوز در دسترس نباشد. از میان مسیرهای زیر ادامه دهید.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button href="/" size="lg">
              بازگشت به صفحه اصلی
              <ArrowLeft aria-hidden="true" className="size-4" />
            </Button>
            <Button href="/products" size="lg" variant="secondary">
              مشاهده محصولات
            </Button>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-body-sm text-ink-600">
            <Link href="/solutions" className="underline-offset-4 hover:text-ink-900 hover:underline">
              راهکارها
            </Link>
            <Link href="/workspace" className="underline-offset-4 hover:text-ink-900 hover:underline">
              محیط کار تترا
            </Link>
            <Link href="/demo" className="underline-offset-4 hover:text-ink-900 hover:underline">
              درخواست دمو
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
