import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
import { formatNumberFa, toPersianDigits } from "@/lib/format";

interface ChartProps {
  labels: readonly string[];
  values: readonly number[];
  unit?: string;
  /** Accessible summary (also rendered visually in demos) */
  summary: string;
  className?: string;
  colorClassName?: string;
}

const VB_W = 460;
const VB_H = 220;
const PAD = { top: 26, right: 14, bottom: 38, left: 46 };
const PLOT_W = VB_W - PAD.left - PAD.right;
const PLOT_H = VB_H - PAD.top - PAD.bottom;

function niceMax(values: readonly number[]): number {
  const max = Math.max(...values, 1);
  const magnitude = 10 ** Math.floor(Math.log10(max));
  const normalized = max / magnitude;
  const step = normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return step * magnitude;
}

function yTicks(max: number): number[] {
  return [0, 0.25, 0.5, 0.75, 1].map((t) => Math.round(max * t));
}

function Grid({ max, unit }: { max: number; unit?: string }) {
  return (
    <g>
      {yTicks(max).map((tick, index) => {
        const y = PAD.top + PLOT_H - (tick / max) * PLOT_H;
        return (
          <g key={index}>
            <line x1={PAD.left} x2={VB_W - PAD.right} y1={y} y2={y} className="stroke-ink-200" strokeWidth="1" strokeDasharray={index === 0 ? undefined : "3 5"} />
            {index % 2 === 0 ? (
              <text x={PAD.left - 8} y={y + 4} textAnchor="end" className="fill-ink-500 text-[10px]" style={{ fontFamily: "var(--font-sans)" }}>
                {formatNumberFa(tick)}
              </text>
            ) : null}
          </g>
        );
      })}
      {unit ? (
        <text x={VB_W - PAD.right} y={14} textAnchor="end" className="fill-ink-500 text-[10px]" style={{ fontFamily: "var(--font-sans)" }}>
          {unit}
        </text>
      ) : null}
    </g>
  );
}

/** Accessible SVG bar chart (RTL category order: first label on the right). */
export function BarChart({ labels, values, unit, summary, className, colorClassName = "text-ravi-600" }: ChartProps) {
  const max = niceMax(values);
  const slot = PLOT_W / Math.max(labels.length, 1);
  const barWidth = Math.min(44, slot * 0.52);

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className={cn("h-auto w-full", colorClassName, className)}
      role="img"
      aria-label={summary}
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <title>{summary}</title>
      <Grid max={max} unit={unit} />
      {values.map((value, i) => {
        // RTL order: first category on the right
        const slotRight = PAD.left + PLOT_W - i * slot;
        const cx = slotRight - slot / 2;
        const h = Math.max(2, (value / max) * PLOT_H);
        const x = cx - barWidth / 2;
        const y = PAD.top + PLOT_H - h;
        return (
          <g key={labels[i] ?? i}>
            <rect x={x} y={y} width={barWidth} height={h} rx={6} fill="currentColor" opacity={i === 0 ? 1 : 0.72} />
            <text x={cx} y={y - 7} textAnchor="middle" className="fill-ink-600 text-[10px] font-medium">
              {formatNumberFa(value)}
            </text>
            <text x={cx} y={VB_H - 14} textAnchor="middle" className="fill-ink-600 text-[11px]">
              {labels[i]}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/** Accessible SVG line chart with subtle module-tinted area (RTL category order). */
export function LineChart({ labels, values, unit, summary, className, colorClassName = "text-ravi-600" }: ChartProps) {
  const max = niceMax(values);
  const slot = PLOT_W / Math.max(labels.length - 1, 1);
  const points = values.map((value, i) => {
    const x = PAD.left + PLOT_W - i * slot;
    const y = PAD.top + PLOT_H - (value / max) * PLOT_H;
    return [x, y] as const;
  });
  const linePath = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
  const areaPath = `${linePath} L${points[points.length - 1][0].toFixed(1)} ${PAD.top + PLOT_H} L${points[0][0].toFixed(1)} ${PAD.top + PLOT_H} Z`;

  return (
    <svg
      viewBox={`0 0 ${VB_W} ${VB_H}`}
      className={cn("h-auto w-full", colorClassName, className)}
      role="img"
      aria-label={summary}
      style={{ fontFamily: "var(--font-sans)" }}
    >
      <title>{summary}</title>
      <Grid max={max} unit={unit} />
      <path d={areaPath} fill="currentColor" opacity="0.09" />
      <path d={linePath} fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      {points.map(([x, y], i) => (
        <g key={labels[i] ?? i}>
          <circle cx={x} cy={y} r="4.2" fill="#FFFFFF" stroke="currentColor" strokeWidth="2.4" />
          <text x={x} y={y - 10} textAnchor="middle" className="fill-ink-600 text-[10px] font-medium">
            {formatNumberFa(values[i])}
          </text>
          <text x={x} y={VB_H - 14} textAnchor="middle" className="fill-ink-600 text-[11px]">
            {labels[i]}
          </text>
        </g>
      ))}
    </svg>
  );
}

export interface DataTableColumn {
  key: string;
  label: string;
  numeric?: boolean;
}

interface DataTableProps {
  columns: readonly DataTableColumn[];
  rows: readonly Record<string, string | number>[];
  caption: string;
  className?: string;
  dense?: boolean;
}

/** Accessible responsive data table; numbers rendered with Persian digits. */
export function DataTable({ columns, rows, caption, className, dense = false }: DataTableProps) {
  return (
    <div
      role="region"
      aria-label={caption}
      tabIndex={0}
      className={cn("scrollbar-thin overflow-x-auto rounded-[14px] border border-ink-200", className)}
    >
      <table className="w-full min-w-[420px] border-collapse text-start text-body-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="bg-canvas-tint">
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className={cn(
                  "whitespace-nowrap px-3.5 py-2.5 text-start text-body-xs font-medium text-ink-600",
                  column.numeric && "text-numeric",
                )}
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex} className="border-t border-ink-200 last:border-b-0">
              {columns.map((column) => {
                const value = row[column.key];
                return (
                  <td
                    key={column.key}
                    className={cn(
                      "whitespace-nowrap px-3.5 text-ink-700",
                      dense ? "py-2" : "py-2.5",
                      column.numeric && "text-numeric",
                    )}
                  >
                    {typeof value === "number" ? formatNumberFa(value) : value}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function KpiBlock({
  label,
  value,
  suffix,
  className,
}: {
  label: string;
  value: string | number;
  suffix?: string;
  className?: string;
}) {
  return (
    <div className={cn("rounded-[14px] border border-ink-200 bg-white px-3.5 py-3", className)}>
      <p className="text-body-xs text-ink-600">{label}</p>
      <p className="mt-1 flex items-baseline gap-1 text-h4 font-bold text-ink-900 text-numeric">
        <span>{typeof value === "number" ? toPersianDigits(value.toLocaleString("en-US").replace(/,/g, "٬")) : value}</span>
        {suffix ? <span className="text-body-xs font-normal text-ink-500">{suffix}</span> : null}
      </p>
    </div>
  );
}

export function DemoBadgeInline({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-pill bg-canvas-tint px-2 py-0.5 text-[11px] font-medium text-ink-600 ring-1 ring-inset ring-ink-200">
      {children}
    </span>
  );
}
