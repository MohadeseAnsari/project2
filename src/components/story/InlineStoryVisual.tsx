"use client";

import { useEffect, useRef, useState } from "react";
import { sceneSnapshotProgress, StorySvgStage } from "./StorySvgStage";

/**
 * Mobile / reduced-motion per-scene static isometric snapshot.
 * Mounts the SVG only when the scene approaches the viewport (keeps SSR HTML light),
 * preserving layout with a fixed aspect placeholder.
 */
export function InlineStoryVisual({ sceneIndex }: { sceneIndex: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      const timer = window.setTimeout(() => setVisible(true), 0);
      return () => window.clearTimeout(timer);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "280px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="story-inline-stage mb-4 mt-2 w-full justify-center"
      aria-hidden={!visible || undefined}
    >
      {visible ? (
        <StorySvgStage
          progress={sceneSnapshotProgress(sceneIndex)}
          className="mx-auto h-auto w-full max-w-[540px]"
        />
      ) : (
        <div aria-hidden="true" className="aspect-[740/620] w-full max-w-[540px]" />
      )}
    </div>
  );
}
