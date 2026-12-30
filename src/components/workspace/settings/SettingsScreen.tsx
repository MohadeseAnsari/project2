"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Info, RotateCcw, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonStyles } from "@/components/ui/Button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/Dialog";
import { useToast } from "@/components/ui/Toast";
import type { ServiceId } from "@/content/modules";
import { assistantCopy } from "@/content/workspace/assistant";
import { workspaceServices, getWorkspaceService } from "@/content/workspace/services";
import { toPersianDigits } from "@/lib/format";
import { useWorkspace } from "@/components/workspace/WorkspaceProvider";
import { ServiceQuestionRow } from "@/components/workspace/setup/ServiceQuestionRow";

/** Service activation and prototype settings — changes apply immediately, no rebuild. */
export function SettingsScreen() {
  const router = useRouter();
  const { toast } = useToast();
  const {
    config,
    activeServices,
    setServiceEnabled,
    messages,
    isReplying,
    newConversation,
    resetWorkspace,
  } = useWorkspace();
  const [resetOpen, setResetOpen] = useState(false);

  if (!config) return null;

  const handleToggle = (id: ServiceId, enabled: boolean) => {
    const info = getWorkspaceService(id);
    setServiceEnabled(id, enabled);
    toast({
      title: enabled ? `«${info.name}» به محیط کار اضافه شد` : `«${info.name}» از محیط کار برداشته شد`,
      description: enabled
        ? "این سرویس از همین حالا در نوار کناری و دستیار در دسترس است."
        : "هر زمان بخواهید می‌توانید دوباره فعالش کنید.",
      tone: enabled ? "success" : "default",
    });
  };

  const handleReset = () => {
    setResetOpen(false);
    resetWorkspace();
    router.replace("/workspace/setup");
  };

  return (
    <div className="mx-auto w-full max-w-[920px] px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-h2 font-medium text-ink-900">سرویس‌ها و تنظیمات</h1>
        <p className="measure-body mt-2 text-body-sm leading-relaxed text-ink-600">
          سرویس‌های محیط کار را فعال یا غیرفعال کنید؛ تغییرات بلافاصله در نوار کناری اعمال می‌شود و نیازی به ساخت
          دوباره محیط کار نیست. تنظیمات فقط در همین مرورگر ذخیره می‌شود.
        </p>
      </div>

      <section className="mt-6 rounded-panel border border-ink-200 bg-white p-4 sm:p-6" aria-labelledby="settings-services">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id="settings-services" className="text-h4 font-medium text-ink-900">
            سرویس‌های فعال
          </h2>
          <Badge tone="brand" size="sm">
            {toPersianDigits(activeServices.length)} از {toPersianDigits(workspaceServices.length)} سرویس فعال
          </Badge>
        </div>
        <div className="mt-4 flex flex-col gap-2.5">
          {workspaceServices.map((service) => (
            <ServiceQuestionRow
              key={service.id}
              service={service}
              enabled={Boolean(config.services[service.id])}
              onChange={(next) => handleToggle(service.id, next)}
              compact
            />
          ))}
        </div>
      </section>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <section className="rounded-panel border border-ink-200 bg-white p-5" aria-labelledby="settings-chat">
          <h2 id="settings-chat" className="text-h4 font-medium text-ink-900">
            گفتگو
          </h2>
          <p className="mt-1.5 text-body-sm leading-relaxed text-ink-600">
            گفتگوها در حافظه همین نشست نگه داشته می‌شوند و با بازخوانی صفحه پاک می‌شوند. گفتگوی فعلی شامل{" "}
            {toPersianDigits(messages.length)} پیام است.
          </p>
          <div className="mt-4">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              disabled={messages.length === 0 || isReplying}
              onClick={() => {
                newConversation();
                toast({ title: "گفتگوی جدید آماده است" });
              }}
              iconStart={<RotateCcw aria-hidden="true" className="size-4" />}
            >
              {assistantCopy.newConversation}
            </Button>
          </div>
        </section>

        <section className="rounded-panel border border-ink-200 bg-white p-5" aria-labelledby="settings-demo">
          <h2 id="settings-demo" className="text-h4 font-medium text-ink-900">
            داده نمایشی
          </h2>
          <p className="mt-1.5 text-body-sm leading-relaxed text-ink-600">
            با بازنشانی، تنظیمات و گفتگوها پاک می‌شوند و دوباره به صفحه ساخت محیط کار می‌روید.
          </p>
          <div className="mt-4">
            <Dialog open={resetOpen} onOpenChange={setResetOpen}>
              <DialogTrigger asChild>
                <button
                  type="button"
                  className={buttonStyles({
                    variant: "secondary",
                    size: "sm",
                    className: "text-error hover:bg-error-soft hover:text-error",
                  })}
                >
                  <Trash2 aria-hidden="true" className="size-4" />
                  بازنشانی محیط کار
                </button>
              </DialogTrigger>
              <DialogContent
                title="بازنشانی محیط کار؟"
                description="همه تنظیمات و گفتگوها پاک می‌شوند و دوباره به صفحه ساخت محیط کار می‌روید."
              >
                <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                  <DialogClose
                    type="button"
                    className={buttonStyles({ variant: "secondary", size: "md" })}
                  >
                    انصراف
                  </DialogClose>
                  <Button
                    type="button"
                    onClick={handleReset}
                    iconStart={<Trash2 aria-hidden="true" className="size-4" />}
                  >
                    بازنشانی و ساخت دوباره
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </section>
      </div>

      <section className="mt-4 rounded-panel border border-brand-200 bg-brand-50/60 p-5" aria-labelledby="settings-about">
        <h2 id="settings-about" className="flex items-center gap-2 text-h4 font-medium text-ink-900">
          <Info aria-hidden="true" className="size-5 text-brand-700" />
          درباره این نسخه
        </h2>
        <p className="mt-1.5 text-body-sm leading-relaxed text-ink-700">
          این محیط کار یک نمونه نمایشی است: به مدل زبانی یا سامانه واقعی متصل نیست و همه داده‌ها و پاسخ‌ها نمایشی‌اند.
          برای آشنایی با تترا در یک مسئله واقعی، درخواست دمو بدهید.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button href="/demo" size="sm">
            درخواست دمو
          </Button>
          <Button href="/workspace" size="sm" variant="secondary">
            بازگشت به گفتگو
          </Button>
        </div>
      </section>
    </div>
  );
}
