"use client";

import { useEffect } from "react";
import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function AppError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Keep the error visible in the console during development; no external reporting in the prototype.
    console.error(error);
  }, [error]);

  return (
    <div dir="rtl" className="flex min-h-dvh items-center justify-center bg-canvas-soft px-5 py-12">
      <div role="alert" className="w-full max-w-md rounded-panel border border-ink-200 bg-white p-7 text-center shadow-sm">
        <span className="inline-flex size-12 items-center justify-center rounded-[16px] bg-error-soft text-error">
          <RotateCcw aria-hidden="true" className="size-5" />
        </span>
        <h1 className="mt-4 text-h3 font-medium text-ink-900">مشکلی در نمایش این صفحه پیش آمد</h1>
        <p className="mt-2 text-body-sm leading-relaxed text-ink-600">
          نگران نباشید؛ می‌توانید صفحه را دوباره بارگذاری کنید یا به صفحه اصلی برگردید. این یک نسخه نمایشی است و
          اطلاعاتی ثبت یا ارسال نمی‌شود.
        </p>
        <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-11 items-center justify-center rounded-pill bg-brand-900 px-5 text-button font-medium text-white transition-colors hover:bg-brand-800"
          >
            تلاش دوباره
          </button>
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-pill border border-ink-300 bg-white px-5 text-button font-medium text-ink-900 transition-colors hover:bg-canvas-soft"
          >
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    </div>
  );
}
