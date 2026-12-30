"use client";

import { storyScenes } from "@/content/home";
import { cn } from "@/lib/utils/cn";

interface StoryProgressRailProps {
  activeScene: number;
}

/**
 * Slim vertical scene navigator (displays on wide desktops).
 * Clicking a dot scrolls natively so the scene center lands in the viewport center.
 */
export function StoryProgressRail({ activeScene }: StoryProgressRailProps) {
  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    event.preventDefault();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rect = el.getBoundingClientRect();
    const target = rect.top + window.scrollY + rect.height / 2 - window.innerHeight / 2;
    window.scrollTo({ top: Math.max(0, target), behavior: reduced ? "auto" : "smooth" });
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav
      aria-label="مراحل داستان"
      className="fixed start-5 top-1/2 z-[var(--z-story-progress)] hidden -translate-y-1/2 flex-col items-center gap-3 min-[1340px]:flex"
    >
      <span aria-hidden="true" className="absolute inset-y-1 start-1/2 w-px -translate-x-1/2 bg-ink-200" />
      <ul className="relative flex flex-col items-center gap-3">
        {storyScenes.map((scene) => {
          const active = scene.index === activeScene;
          return (
            <li key={scene.id}>
              <a
                href={`#${scene.id}`}
                onClick={(event) => handleClick(event, scene.id)}
                aria-current={active ? "step" : undefined}
                aria-label={`${scene.index + 1}. ${scene.eyebrow}`}
                className="group relative flex size-6 items-center justify-center rounded-full"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-2 rounded-full border transition-[background-color,border-color,transform] duration-200 ease-standard",
                    active
                      ? "scale-125 border-brand-600 bg-brand-600 ring-4 ring-brand-100"
                      : "border-ink-300 bg-white group-hover:border-brand-400",
                  )}
                />
                <span className="pointer-events-none absolute end-8 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-pill border border-ink-200 bg-white px-2.5 py-1 text-[11px] font-medium text-ink-700 opacity-0 shadow-sm transition-opacity duration-140 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {scene.eyebrow}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
