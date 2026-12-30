import { ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { storyFinale, storyPrinciples } from "@/content/home";
import { cta } from "@/content/site";
import { toPersianDigits } from "@/lib/format";

/** Scene 9 — calm conversion block outside the sticky story canvas. */
export function StoryFinale() {
  return (
    <section id="cta" aria-labelledby="finale-title" className="relative overflow-hidden border-t border-ink-200 bg-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-hero-halo opacity-70" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-l from-transparent via-brand-200 to-transparent" />

      <div className="container-tetra relative py-[clamp(80px,11vw,152px)]">
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <span className="inline-flex items-center gap-2 rounded-pill border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-overline font-medium text-brand-700">
            <Sparkles aria-hidden="true" className="size-3.5" />
            {storyFinale.eyebrow}
          </span>
          <h2 id="finale-title" className="mt-6 text-display-lg font-bold text-ink-900">
            {storyFinale.title}
          </h2>
          <p className="measure-lead mt-6 text-lead text-ink-600">{storyFinale.body}</p>

          <div className="mt-9 flex w-full flex-col items-stretch justify-center gap-3 sm:w-auto sm:flex-row sm:items-center">
            <Button href={cta.demo.href} size="lg">
              {cta.demo.label}
              <ArrowLeft aria-hidden="true" className="size-4" />
            </Button>
            <Button href={cta.workspace.href} size="lg" variant="secondary">
              {cta.workspace.label}
            </Button>
          </div>

          <p className="mt-5 text-body-xs text-ink-500">
            در جلسه دمو، یکی از مسئله‌های واقعی سازمانتان را بررسی می‌کنیم.
          </p>
        </Reveal>

        <div className="mx-auto mt-16 grid max-w-5xl gap-px overflow-hidden rounded-panel border border-ink-200 bg-ink-200 sm:grid-cols-3 md:mt-20">
          {storyPrinciples.map((principle, index) => (
            <Reveal key={principle.title} delay={index * 70} className="bg-white">
              <div className="flex h-full flex-col gap-2.5 p-6 sm:p-7">
                <span className="text-overline font-medium text-brand-600">
                  {toPersianDigits(`0${index + 1}`)}
                </span>
                <h3 className="text-h4 font-medium text-ink-900">{principle.title}</h3>
                <p className="text-body-sm leading-relaxed text-ink-600">{principle.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
