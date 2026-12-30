"use client";

import { useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { ServiceId } from "@/content/modules";
import { useWorkspace } from "@/components/workspace/WorkspaceProvider";

/** Redirects deactivated service routes back to the assistant-first home. */
export function ServiceGuard({ service, children }: { service: ServiceId; children: ReactNode }) {
  const router = useRouter();
  const { hydrated, config, activeServices } = useWorkspace();
  const enabled = activeServices.includes(service);

  useEffect(() => {
    if (hydrated && config && !enabled) router.replace("/workspace");
  }, [hydrated, config, enabled, router]);

  if (!hydrated || !config || !enabled) {
    return (
      <div role="status" className="flex min-h-[50vh] items-center justify-center text-body-sm text-ink-500">
        در حال بررسی دسترسی سرویس…
      </div>
    );
  }
  return <>{children}</>;
}
