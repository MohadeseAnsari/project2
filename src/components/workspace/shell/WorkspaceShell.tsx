"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import { AssistantDock } from "@/components/workspace/assistant/AssistantDock";
import { useWorkspace } from "@/components/workspace/WorkspaceProvider";
import { AppSidebar } from "./AppSidebar";
import { AppTopbar } from "./AppTopbar";
import { MobileSidebarDrawer } from "./MobileSidebarDrawer";
import { WorkspaceSplash } from "./WorkspaceSplash";

/**
 * Unified workspace shell: persistent sidebar (start) + main column (topbar + scroll area)
 * + assistant dock (end, in-flow column that resizes main — never overlays).
 */
export function WorkspaceShell({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const {
    hydrated,
    config,
    activeServices,
    sidebarCollapsed,
    toggleSidebar,
    assistantOpen,
    toggleAssistant,
  } = useWorkspace();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);

  // First visit without config → setup
  useEffect(() => {
    if (hydrated && !config) router.replace("/workspace/setup");
  }, [hydrated, config, router]);

  // Reset main scroll position on navigation
  useEffect(() => {
    if (mainRef.current) mainRef.current.scrollTop = 0;
  }, [pathname]);

  // Global shortcut: Alt+A toggles the assistant dock (or returns from full page)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!event.altKey || event.code !== "KeyA") return;
      event.preventDefault();
      if (pathname === "/workspace/assistant") {
        router.push("/workspace");
        return;
      }
      if (window.matchMedia("(max-width: 767px)").matches) {
        router.push("/workspace/assistant");
        return;
      }
      toggleAssistant();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [pathname, router, toggleAssistant]);

  if (!hydrated || !config) {
    return <WorkspaceSplash label={hydrated ? "در حال رفتن به ساخت محیط کار…" : "در حال آماده‌سازی محیط کار…"} />;
  }

  const onAssistantPage = pathname === "/workspace/assistant";
  const showDock = assistantOpen && !onAssistantPage;

  return (
    <div dir="rtl" className="relative flex h-dvh overflow-hidden bg-white text-ink-700">
      <a href="#workspace-main" className="skip-link">
        رفتن به محتوای اصلی
      </a>

      <AppSidebar collapsed={sidebarCollapsed} activeServices={activeServices} onToggleCollapse={toggleSidebar} />

      <div className="flex min-w-0 flex-1 flex-col">
        <AppTopbar onOpenMobileNav={() => setMobileNavOpen(true)} />
        <main
          ref={mainRef}
          id="workspace-main"
          tabIndex={-1}
          aria-label="محتوای محیط کار"
          className="scrollbar-thin min-h-0 flex-1 overflow-y-auto bg-canvas-soft/70 focus:outline-none"
        >
          {children}
        </main>
      </div>

      <AssistantDockSlot open={showDock} />

      <MobileSidebarDrawer
        open={mobileNavOpen}
        onOpenChange={setMobileNavOpen}
        activeServices={activeServices}
      />
    </div>
  );
}

/** In-flow dock wrapper: animates its column width; the main column resizes alongside. */
function AssistantDockSlot({ open }: { open: boolean }) {
  return (
    <aside
      id="assistant-dock"
      aria-label="دستیار تترا"
      aria-hidden={!open}
      inert={!open}
      className="hidden shrink-0 overflow-hidden bg-white transition-[width] duration-200 ease-standard md:block"
      style={{ width: open ? "clamp(340px, 27vw, 400px)" : "0px" }}
    >
      <div className="flex h-full w-[clamp(340px,27vw,400px)] flex-col border-s border-ink-200">
        <AssistantDock open={open} />
      </div>
    </aside>
  );
}
