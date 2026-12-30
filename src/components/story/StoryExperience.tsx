"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { storyScenes } from "@/content/home";
import { storyProgressStore } from "@/lib/story-progress";
import { InlineStoryVisual } from "./InlineStoryVisual";
import { SceneCopyBlock } from "./SceneCopyBlock";
import { StoryCanvasHost } from "./StoryCanvasHost";
import { StoryProgressRail } from "./StoryProgressRail";
import { sceneSnapshotProgress } from "./StorySvgStage";

/**
 * Homepage scroll story (Scenes 1–8).
 *
 * Layout: copy column (RTL start) + sticky evolving isometric diorama (RTL end) on desktop.
 * Motion: a single GSAP ScrollTrigger master timeline (scrubbed) drives a ref-based
 * progress store; the visual host consumes it without per-frame React renders.
 * Reduced motion / mobile: static stacked scenes with per-scene SVG snapshots.
 * Native scrolling only — no smoothing library, no scroll snapping.
 */
export function StoryExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeScene, setActiveScene] = useState(0);

  useEffect(() => {
    let cancelled = false;
    let mm: { revert: () => void } | undefined;

    const init = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      const media = gsap.matchMedia();
      mm = media;
      media.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const section = sectionRef.current;
        const track = trackRef.current;
        if (!section || !track) return;

        const sceneEls = Array.from(track.querySelectorAll<HTMLElement>("[data-story-scene]"));
        const sceneCount = storyScenes.length;
        let c0 = 0.588;
        let lastIndex = -1;

        const computeC0 = () => {
          const sceneHeight = track.offsetHeight / sceneCount;
          c0 = sceneHeight > 0 ? Math.min(0.85, (0.5 * window.innerHeight) / sceneHeight) : 0.588;
        };

        const update = (progress: number) => {
          const c = Math.min(sceneCount, Math.max(0, c0 + progress * (sceneCount - c0)));
          storyProgressStore.set(c / sceneCount);
          const index = Math.max(0, Math.min(sceneCount - 1, Math.floor(c - 1e-6)));
          if (index !== lastIndex) {
            lastIndex = index;
            setActiveScene(index);
          }
        };

        computeC0();

        const master = ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
          invalidateOnRefresh: true,
          onRefreshInit: computeC0,
          onUpdate: (self) => update(self.progress),
          onRefresh: (self) => update(self.progress),
        });

        update(master.progress);

        // Copy fade/rise transitions per scene (desktop, motion allowed)
        sceneEls.forEach((el, index) => {
          const isFirst = index === 0;
          const isLast = index === sceneEls.length - 1;

          if (!isFirst) {
            gsap.fromTo(
              el,
              { opacity: 0, y: 18 },
              {
                opacity: 1,
                y: 0,
                ease: "none",
                scrollTrigger: {
                  trigger: el,
                  start: "top 78%",
                  end: "top 48%",
                  scrub: 0.4,
                  invalidateOnRefresh: true,
                },
              },
            );
          }

          if (!isLast) {
            gsap.to(el, {
              opacity: 0,
              y: -14,
              ease: "none",
              scrollTrigger: {
                trigger: el,
                start: "bottom 58%",
                end: "bottom 28%",
                scrub: 0.4,
                invalidateOnRefresh: true,
              },
            });
          }
        });

        return () => {
          master.kill();
        };
      });
    };

    init().catch(() => {
      // Dynamic import failure: keep copy and static SVG visible, scroll remains native.
    });

    return () => {
      cancelled = true;
      mm?.revert();
      storyProgressStore.set(0);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-label="داستان تترا؛ از داده تا تصمیم"
      className="relative overflow-clip bg-canvas-wash"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[110svh] bg-hero-halo" />

      <div className="story-layout container-tetra relative">
        {/* Copy column — RTL start (right) */}
        <div ref={trackRef} className="relative z-[1] min-w-0">
          {storyScenes.map((scene) => (
            <Fragment key={scene.id}>
              <SceneCopyBlock scene={scene} />
              <InlineStoryVisual sceneIndex={scene.index} />
            </Fragment>
          ))}
          <div aria-hidden="true" className="story-hold" />
        </div>

        {/* Sticky evolving diorama — RTL end (left) */}
        <div className="story-sticky-visual relative min-w-0" aria-hidden="true">
          <div className="sticky top-0 flex h-[100svh] items-center justify-center pb-4 pt-[calc(var(--header-height)+var(--header-offset)+12px)]">
            <StoryCanvasHost initialProgress={sceneSnapshotProgress(0)} />
          </div>
        </div>
      </div>

      <StoryProgressRail activeScene={activeScene} />
    </section>
  );
}
