import type { ServiceId } from "@/content/modules";
import { cn } from "@/lib/utils/cn";
import { ModuleGlyph } from "./ModuleGlyph";

interface IconTileProps {
  id: ServiceId;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZES = {
  sm: { tile: "size-9 rounded-[11px]", glyph: "size-5" },
  md: { tile: "size-11 rounded-[13px]", glyph: "size-6" },
  lg: { tile: "size-14 rounded-[16px]", glyph: "size-7" },
} as const;

export function IconTile({ id, size = "md", className }: IconTileProps) {
  const s = SIZES[size];
  return (
    <span
      data-module={id}
      className={cn(
        "inline-flex shrink-0 items-center justify-center bg-[var(--module-soft)] text-[var(--module-ink)] ring-1 ring-[var(--module-line)]",
        s.tile,
        className,
      )}
    >
      <ModuleGlyph id={id} className={s.glyph} />
    </span>
  );
}
