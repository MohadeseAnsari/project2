"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck, ChevronDown, ChevronsLeft, ChevronsRight, Settings2 } from "lucide-react";
import { AssistantGlyph, ModuleGlyph } from "@/components/brand/ModuleGlyph";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Tooltip } from "@/components/ui/Tooltip";
import type { ServiceId } from "@/content/modules";
import { getWorkspaceService } from "@/content/workspace/services";
import { cta } from "@/content/site";
import { cn } from "@/lib/utils/cn";

interface SidebarNavListProps {
  collapsed: boolean;
  activeServices: readonly ServiceId[];
  onNavigate?: () => void;
}

const ITEM_BASE =
  "group relative flex h-11 w-full items-center rounded-[14px] text-body-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

/** Shared navigation list (desktop sidebar + mobile drawer). No nested service submenus. */
export function SidebarNavList({ collapsed, activeServices, onNavigate }: SidebarNavListProps) {
  const pathname = usePathname();
  const homeActive = pathname === "/workspace" || pathname === "/workspace/assistant";
  const settingsActive = pathname === "/workspace/settings";

  const wrapWithTooltip = (label: string, node: React.ReactNode) =>
    collapsed ? (
      <Tooltip content={label} side="left" align="center">
        {node}
      </Tooltip>
    ) : (
      node
    );

  return (
    <nav aria-label="ناوبری محیط کار" className="flex flex-col gap-1">
      {wrapWithTooltip(
        "گفتگو",
        <Link
          href="/workspace"
          onClick={onNavigate}
          aria-current={homeActive ? "page" : undefined}
          className={cn(
            ITEM_BASE,
            collapsed ? "justify-center px-0" : "gap-3 px-3",
            homeActive
              ? "bg-brand-50 text-brand-800 ring-1 ring-inset ring-brand-200"
              : "text-ink-700 hover:bg-canvas-soft hover:text-ink-900",
          )}
        >
          <AssistantGlyph aria-hidden="true" className="size-5 shrink-0" />
          {!collapsed ? <span className="truncate">گفتگو</span> : null}
          {homeActive && !collapsed ? (
            <span aria-hidden="true" className="absolute start-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-brand-600" />
          ) : null}
        </Link>,
      )}

      {!collapsed ? (
        <p className="mt-4 px-3 pb-1 text-[11px] font-medium text-ink-500">سرویس‌ها</p>
      ) : (
        <div aria-hidden="true" className="my-1.5 h-px bg-ink-200" />
      )}

      {activeServices.length === 0 && !collapsed ? (
        <p className="rounded-[12px] bg-canvas-soft px-3 py-2.5 text-[11px] leading-relaxed text-ink-500">
          سرویسی فعال نیست. از تنظیمات می‌توانید سرویس‌ها را فعال کنید.
        </p>
      ) : null}

      {activeServices.map((id) => {
        const service = getWorkspaceService(id);
        const active = pathname === service.workspacePath;
        const link = (
          <Link
            key={id}
            href={service.workspacePath}
            onClick={onNavigate}
            data-module={id}
            aria-current={active ? "page" : undefined}
            className={cn(
              ITEM_BASE,
              collapsed ? "justify-center px-0" : "gap-3 px-3",
              active
                ? "bg-[var(--module-wash)] text-[var(--module-ink)] ring-1 ring-inset ring-[var(--module-line)]"
                : "text-ink-700 hover:bg-canvas-soft hover:text-ink-900",
            )}
          >
            <ModuleGlyph id={id} aria-hidden="true" className="size-5 shrink-0" />
            {!collapsed ? <span className="truncate">{service.name}</span> : null}
            {active && !collapsed ? (
              <span
                aria-hidden="true"
                className="absolute start-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-[var(--module-color)]"
              />
            ) : null}
          </Link>
        );
        return collapsed ? (
          <Tooltip key={id} content={service.name} side="left" align="center">
            {link}
          </Tooltip>
        ) : (
          link
        );
      })}

      <div aria-hidden="true" className="my-1.5 h-px bg-ink-200" />

      {wrapWithTooltip(
        "سرویس‌ها و تنظیمات",
        <Link
          href="/workspace/settings"
          onClick={onNavigate}
          aria-current={settingsActive ? "page" : undefined}
          className={cn(
            ITEM_BASE,
            collapsed ? "justify-center px-0" : "gap-3 px-3",
            settingsActive
              ? "bg-canvas-tint text-ink-900"
              : "text-ink-700 hover:bg-canvas-soft hover:text-ink-900",
          )}
        >
          <Settings2 aria-hidden="true" className="size-5 shrink-0" />
          {!collapsed ? <span className="truncate">سرویس‌ها و تنظیمات</span> : null}
        </Link>,
      )}
    </nav>
  );
}

interface AppSidebarProps {
  collapsed: boolean;
  activeServices: readonly ServiceId[];
  onToggleCollapse: () => void;
}

/** Persistent desktop sidebar (expanded 248px ↔ icon-only 72px). */
export function AppSidebar({ collapsed, activeServices, onToggleCollapse }: AppSidebarProps) {
  return (
    <aside
      aria-label="نوار کناری محیط کار"
      className="hidden shrink-0 flex-col overflow-hidden border-e border-ink-200 bg-white transition-[width] duration-200 ease-standard md:flex"
      style={{ width: collapsed ? "var(--sidebar-collapsed)" : "var(--sidebar-expanded)" }}
    >
      <div className="flex h-[60px] shrink-0 items-center border-b border-ink-200 px-4">
        <Link
          href="/workspace"
          aria-label="تترا — محیط کار"
          className={cn("inline-flex items-center rounded-input p-1", collapsed && "mx-auto")}
        >
          <Logo variant={collapsed ? "mark" : "full"} />
        </Link>
      </div>

      <div className="scrollbar-thin min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-3 py-4">
        <SidebarNavList collapsed={collapsed} activeServices={activeServices} />
      </div>

      <div className="flex shrink-0 flex-col gap-2 border-t border-ink-200 p-3">
        {collapsed ? (
          <>
            <Tooltip content={cta.demo.label} side="left" align="center">
              <Link
                href={cta.demo.href}
                aria-label={cta.demo.label}
                className="inline-flex size-11 items-center justify-center rounded-[14px] border border-ink-200 bg-white text-ink-700 transition-colors hover:bg-canvas-soft hover:text-ink-900"
              >
                <CalendarCheck aria-hidden="true" className="size-5" />
              </Link>
            </Tooltip>
            <Tooltip content="باز کردن نوار کناری" side="left" align="center">
              <button
                type="button"
                onClick={onToggleCollapse}
                aria-label="باز کردن نوار کناری"
                aria-expanded={false}
                className="inline-flex size-11 items-center justify-center rounded-[14px] text-ink-600 transition-colors hover:bg-canvas-soft hover:text-ink-900"
              >
                <ChevronsLeft aria-hidden="true" className="size-5" />
              </button>
            </Tooltip>
          </>
        ) : (
          <>
            <Button href={cta.demo.href} variant="secondary" size="sm" className="w-full justify-center">
              {cta.demo.label}
            </Button>
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="جمع‌کردن نوار کناری"
              aria-expanded={true}
              className="flex h-10 w-full items-center justify-between gap-2 rounded-[14px] px-3 text-body-xs font-medium text-ink-600 transition-colors hover:bg-canvas-soft hover:text-ink-900"
            >
              <span>جمع‌کردن نوار کناری</span>
              <ChevronsRight aria-hidden="true" className="size-4" />
            </button>
            <p className="px-3 text-[11px] text-ink-500">نسخه نمایشی</p>
          </>
        )}
      </div>
    </aside>
  );
}

/** Small chevron icon re-exported for any consumer needing consistent direction cues. */
export { ChevronDown };
