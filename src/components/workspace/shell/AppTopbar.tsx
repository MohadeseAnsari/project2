"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, Menu, Settings2 } from "lucide-react";
import { AssistantGlyph } from "@/components/brand/ModuleGlyph";
import { Badge } from "@/components/ui/Badge";
import { Tooltip } from "@/components/ui/Tooltip";
import { workspaceServices } from "@/content/workspace/services";
import { useWorkspace } from "@/components/workspace/WorkspaceProvider";
import { cn } from "@/lib/utils/cn";

const PAGE_TITLES: Record<string, string> = {
  "/workspace": "گفتگو",
  "/workspace/assistant": "دستیار تترا",
  "/workspace/settings": "سرویس‌ها و تنظیمات",
};

function titleForPath(pathname: string): string {
  if (PAGE_TITLES[pathname]) return PAGE_TITLES[pathname];
  const service = workspaceServices.find((item) => item.workspacePath === pathname);
  return service?.name ?? "محیط کار";
}

interface AppTopbarProps {
  onOpenMobileNav: () => void;
}

/** Workspace topbar inside the main column (persistent shell, mobile menu, assistant trigger). */
export function AppTopbar({ onOpenMobileNav }: AppTopbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { assistantOpen, toggleAssistant, isReplying } = useWorkspace();
  const onAssistantPage = pathname === "/workspace/assistant";
  const title = titleForPath(pathname);

  const handleAssistantToggle = () => {
    if (onAssistantPage) return;
    const isMobile = window.matchMedia("(max-width: 767px)").matches;
    if (isMobile) {
      router.push("/workspace/assistant");
      return;
    }
    toggleAssistant();
  };

  return (
    <header className="flex h-[60px] shrink-0 items-center justify-between gap-3 border-b border-ink-200 bg-white px-3 sm:px-4">
      <div className="flex min-w-0 items-center gap-2">
        {onAssistantPage ? (
          <Tooltip content="بازگشت به محیط کار" side="bottom">
            <Link
              href="/workspace"
              aria-label="بازگشت به محیط کار"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-canvas-tint hover:text-ink-900"
            >
              <ArrowRight aria-hidden="true" className="size-5" />
            </Link>
          </Tooltip>
        ) : (
          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label="باز کردن ناوبری"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-ink-700 transition-colors hover:bg-canvas-tint hover:text-ink-900 md:hidden"
          >
            <Menu aria-hidden="true" className="size-5" />
          </button>
        )}
        <p className="truncate text-body-sm font-medium text-ink-900">{title}</p>
      </div>

      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <Badge tone="neutral" size="sm" className="hidden lg:inline-flex">
          پیش‌نمایش نمایشی
        </Badge>
        <Tooltip content="سرویس‌ها و تنظیمات" side="bottom">
          <Link
            href="/workspace/settings"
            aria-label="سرویس‌ها و تنظیمات"
            className="inline-flex size-10 items-center justify-center rounded-full text-ink-600 transition-colors hover:bg-canvas-tint hover:text-ink-900 md:hidden"
          >
            <Settings2 aria-hidden="true" className="size-5" />
          </Link>
        </Tooltip>

        {!onAssistantPage ? (
          <Tooltip content="دستیار تترا (Alt+A)" side="bottom" align="end">
            <button
              id="assistant-trigger"
              type="button"
              onClick={handleAssistantToggle}
              aria-label={assistantOpen ? "بستن دستیار تترا" : "باز کردن دستیار تترا"}
              aria-expanded={assistantOpen}
              aria-controls="assistant-dock"
              className={cn(
                "relative inline-flex size-10 items-center justify-center rounded-full border transition-colors duration-150",
                assistantOpen
                  ? "border-brand-300 bg-brand-50 text-brand-700"
                  : "border-ink-200 bg-white text-ink-700 hover:border-ink-300 hover:bg-canvas-soft hover:text-ink-900",
              )}
            >
              <AssistantGlyph aria-hidden="true" className="size-5" />
              {assistantOpen || isReplying ? (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute -bottom-0.5 -end-0.5 size-2.5 rounded-full bg-brand-600 ring-2 ring-white",
                    isReplying && "animate-pulse motion-reduce:animate-none",
                  )}
                />
              ) : null}
            </button>
          </Tooltip>
        ) : null}
      </div>
    </header>
  );
}
