import { Logo } from "@/components/brand/Logo";

/** Neutral loading state while workspace config/guards hydrate (no sidebar flash). */
export function WorkspaceSplash({ label = "در حال آماده‌سازی محیط کار…" }: { label?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="flex min-h-dvh flex-col items-center justify-center gap-4 bg-canvas-soft"
    >
      <Logo variant="mark" />
      <p className="text-body-sm text-ink-600">{label}</p>
    </div>
  );
}
