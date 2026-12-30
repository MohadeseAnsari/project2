import type { SVGProps } from "react";
import type { ServiceId } from "@/content/modules";
import { cn } from "@/lib/utils/cn";

type GlyphProps = Omit<SVGProps<SVGSVGElement>, "children"> & {
  className?: string;
};

function Svg({ children, className, ...props }: GlyphProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("size-6 shrink-0", className)}
      {...props}
    >
      {children}
    </svg>
  );
}

/**
 * Custom module glyphs (24px grid, 1.75 stroke).
 * No external icon dependency for brand-level symbols.
 */
export function ModuleGlyph({ id, ...props }: GlyphProps & { id: ServiceId }) {
  switch (id) {
    case "asiyab":
      // layered documents + extraction lines
      return (
        <Svg {...props}>
          <rect x="7" y="3" width="12" height="16" rx="2.5" />
          <path d="M4 7.5v11A2.5 2.5 0 0 0 6.5 21h9.5" />
          <path d="M10.2 7.8h5.6M10.2 11.3h5.6M10.2 14.8h3.4" />
        </Svg>
      );
    case "bejoor":
      // monitoring rings + incoming signal node
      return (
        <Svg {...props}>
          <circle cx="12" cy="12" r="2.1" />
          <path d="M7.6 7.6a6.2 6.2 0 0 0 0 8.8M16.4 7.6a6.2 6.2 0 0 1 0 8.8" />
          <path d="M4.8 4.8a10.2 10.2 0 0 0 0 14.4M19.2 4.8a10.2 10.2 0 0 1 0 14.4" />
        </Svg>
      );
    case "ravi":
      // conversation bubble carrying an analytical chart
      return (
        <Svg {...props}>
          <path d="M4 6.5A3 3 0 0 1 7 3.5h10a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3h-5.8L6.5 20.5v-4.1A3 3 0 0 1 4 13.5v-7Z" />
          <path d="M8.8 12.2V9.8M12 12.2V7.4M15.2 12.2v-3.4" />
        </Svg>
      );
    case "sepidar":
      // ledger receipt + highlight spark
      return (
        <Svg {...props}>
          <path d="M6 3.5h12v17l-2.4-1.6-2.4 1.6-2.4-1.6-2.4 1.6-2.4-1.6V3.5Z" />
          <path d="M9.2 8h5.6M9.2 11.5h4" />
          <path d="M15.6 14.2v2.2M14.5 15.3h2.2" />
        </Svg>
      );
  }
}

export function InfraGlyph(props: GlyphProps) {
  return (
    <Svg {...props}>
      <path d="M12 3 3.4 7.6 12 12.2l8.6-4.6L12 3Z" />
      <path d="m3.4 12.2 8.6 4.6 8.6-4.6" />
      <path d="m3.4 16.6 8.6 4.6 8.6-4.6" />
    </Svg>
  );
}

export function AssistantGlyph(props: GlyphProps) {
  return (
    <Svg {...props}>
      <path d="M4.2 6.4A2.6 2.6 0 0 1 6.8 3.8h10.4a2.6 2.6 0 0 1 2.6 2.6v7.6a2.6 2.6 0 0 1-2.6 2.6h-5.4l-4.9 3.8.6-3.8H6.8a2.6 2.6 0 0 1-2.6-2.6V6.4Z" />
      <path d="M12 6.9c.35 2.35 1.35 3.35 3.7 3.7-2.35.35-3.35 1.35-3.7 3.7-.35-2.35-1.35-3.35-3.7-3.7 2.35-.35 3.35-1.35 3.7-3.7Z" />
    </Svg>
  );
}
