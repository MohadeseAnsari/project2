import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ModuleGlyph } from "@/components/brand/ModuleGlyph";
import { storyScrollHint, type StoryScene } from "@/content/home";
import { cn } from "@/lib/utils/cn";

function ScrollCue() {
  return (
    <div className="mt-9 inline-flex items-center gap-2.5 text-body-xs text-ink-500">
      <span aria-hidden="true" className="flex h-8 w-5 items-start justify-center rounded-full border border-ink-300 p-1">
        <span className="scroll-cue-dot size-1.5 rounded-full bg-brand-600" />
      </span>
      <span>{storyScrollHint}</span>
    </div>
  );
}

export function SceneCopyBlock({ scene }: { scene: StoryScene }) {
  const isQuestion = scene.emphasis === "question";
  const isFirst = scene.index === 0;

  return (
    <article
      id={scene.id}
      data-story-scene={scene.index}
      data-module={scene.module}
      aria-labelledby={`${scene.id}-title`}
      className={cn(
        "story-scene relative flex flex-col justify-center py-12 sm:py-16 lg:min-h-[var(--story-scene-min)] lg:py-0",
        isFirst && "lg:pt-10",
      )}
    >
      <div className="max-w-[35rem]">
        <p className="flex items-center gap-2 text-overline font-medium text-[var(--module-ink,var(--brand-700))]">
          {scene.module ? <ModuleGlyph id={scene.module} className="size-4" /> : null}
          <span>{scene.eyebrow}</span>
        </p>

        {isFirst ? (
          <h1 id={`${scene.id}-title`} className="mt-5 text-display-lg font-bold leading-[1.24] text-ink-900">
            {scene.title}
          </h1>
        ) : isQuestion ? (
          <h2
            id={`${scene.id}-title`}
            className="mt-5 text-quote font-medium leading-[1.65] text-ink-900"
          >
            {scene.title}
          </h2>
        ) : (
          <h2 id={`${scene.id}-title`} className="mt-5 text-h2 font-medium text-ink-900">
            {scene.title}
          </h2>
        )}

        <p
          className={cn(
            "measure-lead mt-5 text-ink-600",
            isFirst ? "text-body-lg sm:text-lead" : "text-body-lg",
          )}
        >
          {scene.body}
        </p>

        {scene.link ? (
          <Link
            href={scene.link.href}
            className="group mt-6 inline-flex items-center gap-1.5 rounded-pill py-1.5 text-body-sm font-medium text-[var(--module-ink)] transition-colors hover:text-[var(--module-color)]"
          >
            <span className="underline decoration-[var(--module-line)] decoration-2 underline-offset-[6px] transition-colors group-hover:decoration-[var(--module-color)]">
              {scene.link.label}
            </span>
            <ArrowLeft
              aria-hidden="true"
              className="size-4 transition-transform duration-150 ease-standard group-hover:-translate-x-0.5 motion-reduce:transition-none"
            />
          </Link>
        ) : null}

        {isFirst ? <ScrollCue /> : null}
      </div>
    </article>
  );
}
