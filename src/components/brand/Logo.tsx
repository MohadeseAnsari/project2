import { cn } from "@/lib/utils/cn";

interface LogoProps {
  /** full = mark + wordmark, mark = symbol only */
  variant?: "full" | "mark";
  /** ink on light surfaces, light on dark surfaces */
  tone?: "ink" | "light";
  className?: string;
  wordmarkClassName?: string;
}

/**
 * TETRA identity: four isometric facets — one structure (infra/core),
 * four modules. Monochrome by design; module colors stay functional.
 */
export function Logo({ variant = "full", tone = "ink", className, wordmarkClassName }: LogoProps) {
  const isLight = tone === "light";
  return (
    <span className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M16 2.2 29.2 9.6 16 17 2.8 9.6 16 2.2Z"
          fill={isLight ? "#FFFFFF" : "#0B213F"}
        />
        <path
          d="M29.2 9.6v12.8L16 29.8V17l13.2-7.4Z"
          fill={isLight ? "#FFFFFF" : "#17477F"}
          fillOpacity={isLight ? 0.82 : 1}
        />
        <path
          d="M2.8 9.6v12.8L16 29.8V17L2.8 9.6Z"
          fill={isLight ? "#FFFFFF" : "#1F5FBF"}
          fillOpacity={isLight ? 0.62 : 0.92}
        />
        {/* center notch: four points — one unified core */}
        <path
          d="M16 11.4 20.3 14l-4.3 2.6L11.7 14 16 11.4Z"
          fill={isLight ? "#0B213F" : "#FFFFFF"}
          fillOpacity={isLight ? 0.9 : 0.92}
        />
        <path d="M16 2.2 29.2 9.6 16 17 2.8 9.6 16 2.2Z" stroke={isLight ? "#FFFFFF" : "#FFFFFF"} strokeOpacity="0.35" strokeWidth="0.6" />
      </svg>
      {variant === "full" ? (
        <>
          <span
            aria-hidden="true"
            dir="ltr"
            className={cn(
              "font-sans text-[1.15rem] font-medium leading-none tracking-[0.16em]",
              isLight ? "text-white" : "text-ink-900",
              wordmarkClassName,
            )}
          >
            TETRA
          </span>
          <span className="sr-only">تترا</span>
        </>
      ) : (
        <span className="sr-only">تترا</span>
      )}
    </span>
  );
}
