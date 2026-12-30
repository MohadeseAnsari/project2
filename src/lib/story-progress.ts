import { clamp } from "@/lib/format";

export type StoryProgressListener = (progress: number) => void;

export interface StoryProgressStore {
  get: () => number;
  set: (progress: number) => void;
  subscribe: (listener: StoryProgressListener) => () => void;
}

/**
 * Ref-like progress store for the scroll story.
 * ScrollTrigger writes here on every frame without triggering React renders.
 * The 3D canvas and SVG tier subscribe and invalidate/render on demand.
 */
export function createStoryProgressStore(): StoryProgressStore {
  let value = 0;
  const listeners = new Set<StoryProgressListener>();
  return {
    get: () => value,
    set: (next: number) => {
      const clamped = clamp(next);
      if (Math.abs(clamped - value) < 0.0001) return;
      value = clamped;
      listeners.forEach((listener) => listener(value));
    },
    subscribe: (listener: StoryProgressListener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}

/** Single story per page — shared module-level store. */
export const storyProgressStore = createStoryProgressStore();

export const STORY_SCENE_COUNT = 8;

/** Master progress (0..1) → global scene coordinate (0..8). */
export function storySceneCoordinate(progress: number): number {
  return clamp(progress) * STORY_SCENE_COUNT;
}

/** Local progress (0..1) for a given scene index from master progress. */
export function storySceneLocal(progress: number, sceneIndex: number): number {
  return clamp(storySceneCoordinate(progress) - sceneIndex);
}

/** Integer active scene index (0..7) for master progress. */
export function storySceneIndex(progress: number): number {
  return Math.min(STORY_SCENE_COUNT - 1, Math.floor(storySceneCoordinate(progress)));
}
