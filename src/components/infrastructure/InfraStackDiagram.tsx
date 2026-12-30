"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import type { InfraLayer } from "@/content/infrastructure";
import { cn } from "@/lib/utils/cn";

const COLORS: Record<string, { top: string; left: string; right: string; text: string; stroke: string }> = {
  compute: { top: "#0B213F", left: "#071528", right: "#11335E", text: "#FFFFFF", stroke: "#17477F" },
  models: { top: "#17477F", left: "#11335E", right: "#1F5FBF", text: "#FFFFFF", stroke: "#2F74D8" },
  services: { top: "#FFFFFF", left: "#E4EEFC", right: "#BBD4F8", text: "#17477F", stroke: "#5B97EB" },
  products: { top: "#FFFFFF", left: "#F1F5FA", right: "#E2E8F0", text: "#0E223D", stroke: "#CBD5E1" },
};

// Bottom → top (layers[0] compute at the bottom, layers[3] products at the top).
// Vertical centers are spaced so projected diamonds and labels never overlap.
const SLAB_GEOMETRY = [
  { x: 280, y: 418, w: 326, h: 128, depth: 16 },
  { x: 280, y: 292, w: 268, h: 104, depth: 14 },
  { x: 280, y: 180, w: 216, h: 84, depth: 12 },
  { x: 280, y: 86, w: 168, h: 66, depth: 10 },
] as const;

function slabPaths(x: number, y: number, w: number, h: number, d: number) {
  const hw = w / 2;
  const hh = h / 2;
  return {
    left: `M${x - hw} ${y} L${x} ${y + hh} L${x} ${y + hh + d} L${x - hw} ${y + d} Z`,
    right: `M${x + hw} ${y} L${x} ${y + hh} L${x} ${y + hh + d} L${x + hw} ${y + d} Z`,
    top: `M${x - hw} ${y} L${x} ${y - hh} L${x + hw} ${y} L${x} ${y + hh} Z`,
  };
}

/** Interactive four-layer infrastructure stack (ارتجاعی/کنترلی با ماژول‌ها). */
export function InfraStackDiagram({ layers }: { layers: readonly InfraLayer[] }) {
  const [activeId, setActiveId] = useState(layers[0]?.id ?? "compute");
  const active = layers.find((layer) => layer.id === activeId) ?? layers[0];

  return (
    <div data-module="brand" className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
      {/* Stack illustration */}
      <div className="order-1 overflow-hidden rounded-panel border border-ink-200 bg-linear-to-b from-white to-canvas-soft p-3 sm:p-5">
        <svg
          viewBox="0 0 560 500"
          className="mx-auto h-auto w-full max-w-[520px]"
          style={{ fontFamily: "var(--font-sans)" }}
          role="img"
          aria-label="نمودار لایه‌ای زیرساخت تترا: تجهیزات پردازشی در پایین، مدل‌های زبانی، سرویس‌های تترا و محصولات در بالا."
        >
          <defs>
            <radialGradient id="infra-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#BBD4F8" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#BBD4F8" stopOpacity="0" />
            </radialGradient>
          </defs>
          <ellipse cx="280" cy="390" rx="260" ry="104" fill="url(#infra-glow)" />

          {/* bottom-up slabs */}
          {SLAB_GEOMETRY.map((geo, index) => {
            const layer = layers[index];
            if (!layer) return null;
            const palette = COLORS[layer.id] ?? COLORS.compute;
            const paths = slabPaths(geo.x, geo.y, geo.w, geo.h, geo.depth);
            const isActive = layer.id === activeId;
            return (
              <g
                key={layer.id}
                transform={isActive ? "translate(0 -6)" : undefined}
                opacity={isActive ? 1 : 0.68}
                className="transition-opacity duration-200"
              >
                <path d={paths.left} fill={palette.left} />
                <path d={paths.right} fill={palette.right} />
                <path d={paths.top} fill={palette.top} stroke={palette.stroke} strokeWidth={isActive ? "2.2" : "1.2"} />
                {/* layer index + title */}
                <circle cx={geo.x - 20} cy={geo.y - 1} r="12" fill={isActive ? "#1F5FBF" : "rgba(255,255,255,0.32)"} />
                <text x={geo.x - 20} y={geo.y} textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="700" fill={isActive ? "#FFFFFF" : palette.text}>
                  {["۱", "۲", "۳", "۴"][index]}
                </text>
                <text x={geo.x + 10} y={geo.y} textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="600" fill={palette.text}>
                  {layer.title}
                </text>
                {isActive ? (
                  <path d={paths.top} fill="none" stroke="#FFFFFF" strokeOpacity="0.65" strokeWidth="1" transform="translate(0 0)" />
                ) : null}
              </g>
            );
          })}

          {/* up arrow rail */}
          <g stroke="#94A3B8" strokeWidth="1.5" fill="none" strokeLinecap="round">
            <path d="M518 404 L 518 92" strokeDasharray="3 7" />
            <path d="M512 101 L 518 90 L 524 101" />
          </g>
        </svg>
        <p className="mt-1 flex items-center justify-center gap-1.5 text-[11px] font-medium text-ink-500">
          <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-brand-500" />
          از زیرساخت تا کاربرد
        </p>
      </div>

      {/* Layer controls + detail */}
      <div className="order-2 flex flex-col">
        <div className="flex flex-col gap-2" role="group" aria-label="لایه‌های زیرساخت تترا">
          {layers.map((layer, index) => {
            const selected = layer.id === activeId;
            return (
              <button
                key={layer.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActiveId(layer.id)}
                className={cn(
                  "flex items-center gap-3 rounded-[16px] border px-4 py-3 text-start transition-[border-color,background-color,box-shadow] duration-150",
                  selected
                    ? "border-brand-400 bg-brand-50 shadow-xs"
                    : "border-ink-200 bg-white hover:border-ink-300 hover:bg-canvas-soft",
                )}
              >
                <span
                  className={cn(
                    "inline-flex size-8 shrink-0 items-center justify-center rounded-full text-body-xs font-bold",
                    selected ? "bg-brand-900 text-white" : "bg-canvas-tint text-ink-600",
                  )}
                >
                  {["۱", "۲", "۳", "۴"][index]}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-body-sm font-medium text-ink-900">{layer.title}</span>
                  <span className="mt-0.5 block text-body-xs text-ink-500">{layer.subtitle}</span>
                </span>
              </button>
            );
          })}
        </div>

        {active ? (
          <div
            key={active.id}
            className="animate-fade mt-4 rounded-[18px] border border-ink-200 bg-white p-5"
            aria-live="polite"
          >
            <p className="text-overline font-medium text-brand-700">{active.subtitle}</p>
            <h3 className="mt-2 text-h4 font-medium text-ink-900">{active.title}</h3>
            <p className="mt-2 text-body-sm leading-relaxed text-ink-600">{active.body}</p>
            <ul className="mt-3 flex list-none flex-col gap-2">
              {active.points.map((point) => (
                <li key={point} className="flex gap-2.5 text-body-sm text-ink-700">
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand-600" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    </div>
  );
}
