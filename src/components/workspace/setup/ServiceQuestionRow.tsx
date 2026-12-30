"use client";

import { IconTile } from "@/components/brand/IconTile";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import type { WorkspaceServiceInfo } from "@/content/workspace/services";
import { cn } from "@/lib/utils/cn";

interface ServiceQuestionRowProps {
  service: WorkspaceServiceInfo;
  enabled: boolean;
  onChange: (enabled: boolean) => void;
  compact?: boolean;
}

/** One independent Yes/No configuration question (setup + settings). */
export function ServiceQuestionRow({ service, enabled, onChange, compact = false }: ServiceQuestionRowProps) {
  return (
    <div
      data-module={service.id}
      className={cn(
        "flex flex-col gap-4 rounded-[20px] border p-4 transition-[border-color,background-color,box-shadow] duration-150 sm:flex-row sm:items-center sm:justify-between sm:p-5",
        enabled
          ? "border-[var(--module-line)] bg-[var(--module-wash)] shadow-xs"
          : "border-ink-200 bg-white",
      )}
    >
      <div className="flex min-w-0 items-start gap-3.5">
        <IconTile id={service.id} size={compact ? "md" : "lg"} />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <h3 className={cn("font-medium text-ink-900", compact ? "text-h4" : "text-h3")}>
              {service.question}
            </h3>
            <span className="inline-flex items-center rounded-pill bg-white/80 px-2 py-0.5 text-[11px] font-medium text-[var(--module-ink)] ring-1 ring-inset ring-[var(--module-line)]">
              {service.name}
            </span>
          </div>
          <p className={cn("mt-1 leading-relaxed text-ink-600", compact ? "text-body-xs" : "text-body-sm")}>
            {service.helper}
          </p>
        </div>
      </div>

      <SegmentedControl
        ariaLabel={`${service.question} — ${service.name}`}
        value={enabled ? "yes" : "no"}
        onValueChange={(next) => onChange(next === "yes")}
        size={compact ? "sm" : "md"}
        className="self-start bg-white sm:self-center"
        options={[
          { value: "yes", label: "بله" },
          { value: "no", label: "خیر" },
        ]}
      />
    </div>
  );
}
