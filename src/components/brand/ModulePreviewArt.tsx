import type { ServiceId } from "@/content/modules";
import { cn } from "@/lib/utils/cn";

/**
 * Compact isometric preview used in the products mega menu.
 * Shared stage geometry + one distinct object per module (module-colored via CSS vars).
 */
export function ModulePreviewArt({ id, className }: { id: ServiceId; className?: string }) {
  return (
    <svg
      viewBox="0 0 132 96"
      fill="none"
      aria-hidden="true"
      className={cn("h-auto w-[112px] shrink-0", className)}
    >
      {/* shared isometric platform */}
      <path d="M66 82 124 52 66 22 8 52 66 82Z" fill="var(--module-wash)" />
      <path d="M66 82 124 52 66 22 8 52 66 82Z" stroke="var(--module-line)" strokeWidth="1.4" />
      <path d="M66 22v10l-38 20v10" stroke="var(--module-line)" strokeWidth="1" opacity="0.7" />
      <path d="M66 32 28 52" stroke="var(--module-line)" strokeWidth="1" opacity="0.7" />

      {id === "asiyab" ? (
        <g>
          <rect x="52" y="18" width="24" height="30" rx="4" fill="var(--module-soft)" stroke="var(--module-ink)" strokeWidth="1.6" transform="rotate(-7 64 33)" />
          <rect x="58" y="24" width="26" height="32" rx="4" fill="#FFFFFF" stroke="var(--module-ink)" strokeWidth="1.6" />
          <path d="M64.5 33.5h13M64.5 38.5h13M64.5 43.5h8" stroke="var(--module-color)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="84" cy="56" r="6" fill="#FFFFFF" stroke="var(--module-color)" strokeWidth="1.6" />
          <path d="M81.6 56.2l1.7 1.7 3.2-3.4" stroke="var(--module-ink)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : null}

      {id === "bejoor" ? (
        <g>
          <circle cx="66" cy="49" r="4" fill="var(--module-color)" />
          <path d="M55 39.5a14 14 0 0 0 0 19M77 39.5a14 14 0 0 1 0 19" stroke="var(--module-ink)" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M47.5 32.5a24 24 0 0 0 0 33M84.5 32.5a24 24 0 0 1 0 33" stroke="var(--module-color)" strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
          <circle cx="94" cy="30" r="4.5" fill="#FFFFFF" stroke="var(--module-color)" strokeWidth="1.6" />
          <path d="M92.2 30.1l1.3 1.3 2.3-2.5" stroke="var(--module-ink)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : null}

      {id === "ravi" ? (
        <g>
          <rect x="44" y="28" width="46" height="30" rx="8" fill="#FFFFFF" stroke="var(--module-ink)" strokeWidth="1.6" />
          <path d="M54 49v-7M62 49V36M70 49v-4.5M78 49V39" stroke="var(--module-color)" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M51 64.5 58 58h17" stroke="var(--module-ink)" strokeWidth="1.4" strokeLinecap="round" opacity="0.55" />
          <path d="M89 32c2.2 0 4 1.6 4 3.6s-1.8 3.6-4 3.6c-.4 0-.8 0-1.1-.1L85 41l.6-3.1c-.4-.6-.6-1.4-.6-2.3 0-2 1.8-3.6 4-3.6Z" fill="var(--module-soft)" stroke="var(--module-ink)" strokeWidth="1.3" />
        </g>
      ) : null}

      {id === "sepidar" ? (
        <g>
          <path d="M50 24h28v33l-4.6-3.2-4.7 3.2-4.7-3.2-4.7 3.2-4.7-3.2L50 57V24Z" fill="#FFFFFF" stroke="var(--module-ink)" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M57 32.5h13M57 38h9" stroke="var(--module-color)" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="82" cy="55" r="7" fill="var(--module-soft)" stroke="var(--module-color)" strokeWidth="1.6" />
          <path d="M79 55.2l2 2 3.8-4" stroke="var(--module-ink)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : null}
    </svg>
  );
}
