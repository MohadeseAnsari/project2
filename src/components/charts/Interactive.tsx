"use client";

import { Download } from "lucide-react";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { downloadCsv, toCsv, type CsvColumn } from "@/lib/format";

export function ViewToggle({
  value,
  onValueChange,
  chartLabel = "نمودار",
  tableLabel = "جدول",
  className,
}: {
  value: "chart" | "table";
  onValueChange: (value: "chart" | "table") => void;
  chartLabel?: string;
  tableLabel?: string;
  className?: string;
}) {
  return (
    <SegmentedControl
      ariaLabel="نحوه نمایش نتیجه"
      value={value}
      onValueChange={(next) => onValueChange(next === "table" ? "table" : "chart")}
      size="sm"
      className={className}
      options={[
        { value: "chart", label: chartLabel },
        { value: "table", label: tableLabel },
      ]}
    />
  );
}

export function CsvDownloadButton<T extends Record<string, string | number>>({
  filename,
  columns,
  rows,
  label = "دریافت CSV",
}: {
  filename: string;
  columns: readonly CsvColumn<T>[];
  rows: readonly T[];
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={() => downloadCsv(filename, toCsv(columns, rows))}
      className="inline-flex h-8 items-center gap-1.5 rounded-pill border border-ink-200 bg-white px-3 text-body-xs font-medium text-ink-700 transition-colors hover:border-ink-300 hover:bg-canvas-soft hover:text-ink-900"
    >
      <Download aria-hidden="true" className="size-3.5" />
      {label}
    </button>
  );
}
