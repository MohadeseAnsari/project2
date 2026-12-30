"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Info } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SERVICE_IDS, type ServiceId } from "@/content/modules";
import { workspaceServices } from "@/content/workspace/services";
import { allServicesEnabled } from "@/lib/workspace/config";
import { useWorkspace } from "@/components/workspace/WorkspaceProvider";
import { WorkspaceSplash } from "@/components/workspace/shell/WorkspaceSplash";
import { ServiceQuestionRow } from "./ServiceQuestionRow";
import { SetupTransition } from "./SetupTransition";

/** First-visit single-screen configuration (four independent Yes/No questions). */
export function SetupScreen() {
  const router = useRouter();
  const { hydrated, config, completeSetup } = useWorkspace();
  const [services, setServices] = useState<Record<ServiceId, boolean>>(() => allServicesEnabled());
  const [showTransition, setShowTransition] = useState(false);
  const [persisted, setPersisted] = useState<boolean | null>(null);

  // Existing configuration → straight to the workspace (live edits happen in settings)
  useEffect(() => {
    if (hydrated && config && !showTransition) router.replace("/workspace");
  }, [hydrated, config, showTransition, router]);

  if (!hydrated) {
    return <WorkspaceSplash label="در حال بررسی تنظیمات محیط کار…" />;
  }
  if (config && !showTransition) {
    return <WorkspaceSplash label="در حال رفتن به محیط کار…" />;
  }

  const selected = SERVICE_IDS.filter((id) => services[id]);

  const handleSubmit = () => {
    const saved = completeSetup(services);
    setPersisted(saved);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      router.replace("/workspace");
      return;
    }
    setShowTransition(true);
  };

  return (
    <div dir="rtl" className="relative min-h-dvh overflow-hidden bg-canvas-soft">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-halo" />

      <header
        inert={showTransition || undefined}
        aria-hidden={showTransition || undefined}
        className="relative z-10 flex items-center justify-between px-5 py-5 sm:px-8"
      >
        <Link href="/" aria-label="تترا — صفحه اصلی" className="inline-flex items-center rounded-input px-1 py-1">
          <Logo />
        </Link>
        <Badge tone="brand" dot>
          پیش‌نمایش نمایشی
        </Badge>
      </header>

      <main
        inert={showTransition || undefined}
        aria-hidden={showTransition || undefined}
        className="relative z-10 mx-auto flex w-full max-w-[780px] flex-col px-5 pb-14 pt-4 sm:px-8"
      >
        <div className="flex flex-col items-start gap-4">
          <p className="text-overline font-medium text-brand-700">محیط کار تترا</p>
          <h1 className="text-display-lg font-bold text-ink-900">محیط کار تترا را بسازید</h1>
          <p className="measure-lead text-lead text-ink-600">
            به کدام قابلیت‌ها نیاز دارید؟ هر زمان خواستید می‌توانید این انتخاب‌ها را از تنظیمات محیط کار تغییر دهید.
          </p>
          <p className="flex items-start gap-2 rounded-[14px] border border-brand-200 bg-brand-50 px-3.5 py-2.5 text-body-xs leading-relaxed text-brand-700">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            <span>
              برای شروع، همه سرویس‌ها فعال‌اند. هر کدام را لازم ندارید، «خیر» را انتخاب کنید. انتخاب شما فقط در همین
              مرورگر ذخیره می‌شود.
            </span>
          </p>
        </div>

        <form
          className="mt-8 flex flex-col gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            handleSubmit();
          }}
        >
          {workspaceServices.map((service) => (
            <ServiceQuestionRow
              key={service.id}
              service={service}
              enabled={services[service.id]}
              onChange={(enabled) => setServices((prev) => ({ ...prev, [service.id]: enabled }))}
            />
          ))}

          {persisted === false ? (
            <p role="status" className="rounded-[14px] border border-warning/30 bg-warning-soft px-4 py-3 text-body-xs leading-relaxed text-warning">
              ذخیره‌سازی محلی در دسترس نیست؛ تنظیمات تا پایان این نشست در حافظه نگه داشته می‌شود.
            </p>
          ) : null}

          <div className="mt-5 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-body-xs leading-relaxed text-ink-500">
              {selected.length === 0
                ? "با هیچ سرویسی هم می‌توانید وارد شوید؛ محیط کار پایه با دستیار تترا ساخته می‌شود."
                : `${selected.length === 1 ? "یک سرویس" : `${selected.length} سرویس`} انتخاب شده است.`}
            </p>
            <Button type="submit" size="lg" className="sm:min-w-[200px]">
              ساخت محیط کار
              <ArrowLeft aria-hidden="true" className="size-4" />
            </Button>
          </div>
        </form>
      </main>

      {showTransition ? (
        <SetupTransition
          selected={selected}
          onDone={() => {
            setShowTransition(false);
            router.replace("/workspace");
          }}
        />
      ) : null}
    </div>
  );
}
