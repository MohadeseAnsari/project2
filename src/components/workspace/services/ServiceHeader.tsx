"use client";

import type { ReactNode } from "react";
import { useRouter } from "next/navigation";
import { MessageSquareText } from "lucide-react";
import { IconTile } from "@/components/brand/IconTile";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import type { ServiceId } from "@/content/modules";
import { getWorkspaceService } from "@/content/workspace/services";
import { useWorkspace } from "@/components/workspace/WorkspaceProvider";

interface ServiceHeaderProps {
  service: ServiceId;
  /** Tab list or other internal navigation rendered under the title block */
  children?: ReactNode;
}

/** Shared service page chrome: module identity, demo badge, title, ask-assistant action. */
export function ServiceHeader({ service, children }: ServiceHeaderProps) {
  const info = getWorkspaceService(service);
  const router = useRouter();
  const { openAssistant, setAssistantContext } = useWorkspace();

  const askAssistant = () => {
    setAssistantContext(service);
    if (window.matchMedia("(max-width: 767px)").matches) {
      router.push("/workspace/assistant");
      return;
    }
    openAssistant(service);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3.5">
          <IconTile id={service} size="lg" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-h2 font-medium text-ink-900">{info.name}</h1>
              <Badge tone="neutral" size="sm" dot>
                داده نمایشی
              </Badge>
            </div>
            <p className="mt-1.5 max-w-2xl text-body-sm leading-relaxed text-ink-600">{info.description}</p>
          </div>
        </div>
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={askAssistant}
          iconStart={<MessageSquareText aria-hidden="true" className="size-4" />}
        >
          پرسش از دستیار
        </Button>
      </div>
      {children}
    </div>
  );
}

export function ServicePageContainer({ children }: { children: ReactNode }) {
  return (
    <div className="ws-container mx-auto w-full max-w-[1080px] px-4 py-6 sm:px-6 lg:px-8">
      {children}
    </div>
  );
}

export function DemoNotice({ children }: { children: ReactNode }) {
  return <p className="mt-4 text-[11px] leading-relaxed text-ink-500">{children}</p>;
}

interface PanelProps {
  children: ReactNode;
  className?: string;
}

/** Opaque workspace panel (hairline border, 18px radius) used across services. */
export function WsPanel({ children, className }: PanelProps) {
  return (
    <div className={`rounded-[18px] border border-ink-200 bg-white p-4 sm:p-5 ${className ?? ""}`}>
      {children}
    </div>
  );
}
