export type StoryTier = "canvas" | "svg-animated" | "svg-static";

interface NavigatorWithMemory extends Navigator {
  deviceMemory?: number;
}

/**
 * Client-only heuristic for choosing the homepage story renderer.
 * - canvas (Tier A): desktop-class device, WebGL2 available, motion allowed
 * - svg-animated (Tier B): touch/mobile/low-power or no WebGL — SVG stages scrubbed cheaply
 * - svg-static (Tier C): reduced motion — static stacked scenes, no canvas
 */
export function detectStoryTier(): StoryTier {
  if (typeof window === "undefined") return "svg-static";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) return "svg-static";

  let hasWebGL2 = false;
  try {
    const canvas = document.createElement("canvas");
    hasWebGL2 = Boolean(canvas.getContext("webgl2"));
  } catch {
    hasWebGL2 = false;
  }
  if (!hasWebGL2) return "svg-animated";

  const coarse = window.matchMedia("(pointer: coarse)").matches;
  if (coarse || window.innerWidth < 1024) return "svg-animated";

  const nav = navigator as NavigatorWithMemory;
  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8;
  if (cores <= 4 || memory <= 4) return "svg-animated";

  return "canvas";
}

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
