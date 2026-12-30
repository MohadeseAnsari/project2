"use client";

import dynamic from "next/dynamic";
import { Component, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { detectStoryTier, type StoryTier } from "@/lib/device-tier";
import { storyProgressStore } from "@/lib/story-progress";
import { applyStorySvgState, StorySvgStage } from "./StorySvgStage";

const IsometricSceneCanvas = dynamic(() => import("./scene3d/IsometricSceneCanvas"), {
  ssr: false,
  loading: () => null,
});

interface BoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}
interface BoundaryState {
  failed: boolean;
}

/** Isolates any WebGL/R3F runtime failure so the SVG diorama always survives. */
class CanvasErrorBoundary extends Component<BoundaryProps, BoundaryState> {
  state: BoundaryState = { failed: false };

  static getDerivedStateFromError(): BoundaryState {
    return { failed: true };
  }

  componentDidCatch() {
    // Silent fallback — a canvas failure must never break the story.
  }

  render() {
    if (this.state.failed) return this.props.fallback;
    return this.props.children;
  }
}

interface StoryCanvasHostProps {
  /** Initial progress for SSR/fallback rendering */
  initialProgress: number;
}

/**
 * Central visual host for the desktop sticky column.
 * SSR / first paint = inline SVG diorama (LCP-safe).
 * Tier A: lazily loads the R3F isometric diorama after idle and crossfades.
 * Tier B: SVG diorama driven imperatively from the scroll progress store.
 */
export function StoryCanvasHost({ initialProgress }: StoryCanvasHostProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [tier, setTier] = useState<StoryTier | null>(null);
  const [canvasRequested, setCanvasRequested] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const handleCanvasReady = useCallback(() => setCanvasReady(true), []);

  // Detect render tier on mount (client only)
  useEffect(() => {
    const timer = window.setTimeout(() => setTier(detectStoryTier()), 0);
    return () => window.clearTimeout(timer);
  }, []);

  // Drive the SVG diorama from the progress store (used by Tier B and while Tier A loads)
  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    applyStorySvgState(svg, storyProgressStore.get());
    return storyProgressStore.subscribe((progress) => {
      if (svgRef.current) applyStorySvgState(svgRef.current, progress);
    });
  }, []);

  // Lazy-load the R3F chunk on idle only for Tier A (never under reduced motion)
  useEffect(() => {
    if (tier !== "canvas") return;
    let cancelled = false;
    const schedule = () => {
      if (!cancelled) setCanvasRequested(true);
    };
    const idle = (
      window as Window & {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      }
    ).requestIdleCallback;
    if (typeof idle === "function") {
      const id = idle(schedule, { timeout: 1200 });
      return () => {
        cancelled = true;
        window.cancelIdleCallback?.(id);
      };
    }
    const timer = window.setTimeout(schedule, 500);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [tier]);

  const showCanvas = tier === "canvas" && canvasRequested;

  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div
        className="flex h-full w-full items-center justify-center transition-opacity duration-300 motion-reduce:transition-none"
        style={{ opacity: canvasReady ? 0 : 1 }}
        aria-hidden={canvasReady || undefined}
      >
        <StorySvgStage
          progress={initialProgress}
          svgRef={svgRef}
          className="h-auto max-h-full w-full max-w-[820px]"
        />
      </div>

      {showCanvas ? (
        <div
          className="absolute inset-0 transition-opacity duration-300 motion-reduce:transition-none"
          style={{ opacity: canvasReady ? 1 : 0 }}
          aria-hidden="true"
        >
          <CanvasErrorBoundary fallback={null}>
            <IsometricSceneCanvas onReady={handleCanvasReady} />
          </CanvasErrorBoundary>
        </div>
      ) : null}
    </div>
  );
}
