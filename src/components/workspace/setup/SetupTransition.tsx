"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Logo } from "@/components/brand/Logo";
import { ModuleGlyph } from "@/components/brand/ModuleGlyph";
import { Button } from "@/components/ui/Button";
import { getModule, type ServiceId } from "@/content/modules";
import { DURATION, EASE } from "@/lib/motion";

interface SetupTransitionProps {
  selected: readonly ServiceId[];
  onDone: () => void;
}

const OFFSETS: Record<ServiceId, { x: number; y: number }> = {
  asiyab: { x: 170, y: -120 },
  bejoor: { x: -170, y: -120 },
  ravi: { x: 170, y: 120 },
  sepidar: { x: -170, y: 120 },
};

const TOTAL_MS = 1700;

/**
 * Short cinematic assembly overlay (≤ 1.7s, skippable via button or Escape).
 * Selected module tiles travel into the TETRA core; unselected modules are absent.
 * Reduced motion never mounts this component (SetupScreen routes directly).
 */
export function SetupTransition({ selected, onDone }: SetupTransitionProps) {
  const skipRef = useRef<HTMLButtonElement>(null);
  const doneRef = useRef(onDone);

  // Keep the latest callback without re-arming the timers below
  useEffect(() => {
    doneRef.current = onDone;
  }, [onDone]);

  useEffect(() => {
    skipRef.current?.focus();
    const timer = window.setTimeout(() => doneRef.current(), TOTAL_MS);
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        doneRef.current();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="ساخت محیط کار تترا"
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center overflow-hidden bg-white"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-halo" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-canvas-tint">
        <motion.div
          className="h-full origin-right bg-brand-600"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.35, ease: EASE.standard }}
        />
      </div>

      <button
        ref={skipRef}
        type="button"
        onClick={onDone}
        className="absolute start-4 top-4 inline-flex h-10 items-center gap-2 rounded-pill border border-ink-200 bg-white/90 px-4 text-body-sm font-medium text-ink-700 shadow-xs transition-colors hover:bg-canvas-soft hover:text-ink-900 sm:start-6 sm:top-6"
      >
        رد شدن
        <span className="text-[11px] text-ink-500">Esc</span>
      </button>

      <div className="relative flex size-[320px] items-center justify-center sm:size-[360px]">
        {/* Core */}
        <motion.div
          className="relative z-10 flex size-20 items-center justify-center rounded-[26px] border border-brand-200 bg-white shadow-lg"
          initial={{ scale: 0.85, opacity: 0.6 }}
          animate={{ scale: [0.85, 1.06, 1], opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.15, ease: EASE.enter }}
        >
          <Logo variant="mark" />
        </motion.div>

        {/* Incoming module tiles */}
        {selected.map((id, index) => {
          const mod = getModule(id);
          const offset = OFFSETS[id];
          return (
            <motion.div
              key={id}
              aria-hidden="true"
              className="absolute z-20"
              initial={{ x: offset.x, y: offset.y, opacity: 0, scale: 0.9 }}
              animate={{ x: 0, y: 0, opacity: [0, 1, 1, 0], scale: [0.9, 1, 0.72, 0.5] }}
              transition={{
                duration: 0.82,
                delay: 0.14 + index * 0.11,
                ease: EASE.enter,
                times: [0, 0.18, 0.72, 1],
              }}
            >
              <span
                data-module={id}
                className="flex items-center gap-2 rounded-[16px] border border-[var(--module-line)] bg-white px-3 py-2 text-body-xs font-medium text-[var(--module-ink)] shadow-md"
              >
                <ModuleGlyph id={id} className="size-4" />
                {mod.name}
              </span>
            </motion.div>
          );
        })}

        {/* Resolve ring */}
        <motion.div
          aria-hidden="true"
          className="absolute size-24 rounded-[32px] border-2 border-brand-500"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: [0, 0.55, 0], scale: [0.8, 1.35, 1.55] }}
          transition={{ duration: 0.75, delay: 0.9, ease: EASE.standard }}
        />
      </div>

      <motion.div
        className="relative mt-2 flex flex-col items-center gap-2 px-6 text-center"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATION.base, delay: 0.9, ease: EASE.enter }}
      >
        <p className="text-h3 font-medium text-ink-900">محیط کار شما آماده است</p>
        <p className="max-w-md text-body-sm leading-relaxed text-ink-600">
          {selected.length > 0
            ? `${selected.length === 1 ? "یک سرویس" : `${selected.length} سرویس`} در محیط کار یکپارچه تترا فعال شد.`
            : "محیط کار پایه ساخته شد؛ هر زمان خواستید می‌توانید سرویس‌ها را از تنظیمات فعال کنید."}
        </p>
      </motion.div>

      <Button
        type="button"
        variant="quiet"
        size="sm"
        className="absolute bottom-6"
        onClick={onDone}
      >
        ورود به محیط کار
      </Button>
    </div>
  );
}
