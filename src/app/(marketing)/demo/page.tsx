import type { Metadata } from "next";
import { Suspense } from "react";
import { Check } from "lucide-react";
import { DemoFormFallback, DemoRequestForm } from "@/components/demo/DemoRequestForm";
import { PageHero } from "@/components/marketing/PageHero";
import { Container } from "@/components/ui/Container";
import { demoContent } from "@/content/demo";

export const metadata: Metadata = {
  title: { absolute: "درخواست دمو تترا" },
  description: demoContent.metaDescription,
  alternates: { canonical: "/demo" },
};

export default function DemoPage() {
  return (
    <>
      <PageHero
        eyebrow={demoContent.hero.eyebrow}
        title={demoContent.hero.title}
        lead={demoContent.hero.lead}
      />

      <section className="bg-white pb-[var(--section-y)]">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px] lg:items-start lg:gap-10">
            <Suspense fallback={<DemoFormFallback />}>
              <DemoRequestForm />
            </Suspense>

            <aside className="rounded-panel border border-ink-200 bg-canvas-soft p-5 lg:sticky lg:top-28">
              <p className="text-overline font-medium text-brand-700">جلسه دمو</p>
              <h2 className="mt-2 text-h4 font-medium text-ink-900">{demoContent.expectations.title}</h2>
              <ul className="mt-4 flex list-none flex-col gap-4">
                {demoContent.expectations.items.map((item) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-brand-700 ring-1 ring-ink-200">
                      <Check aria-hidden="true" className="size-3.5" />
                    </span>
                    <div>
                      <p className="text-body-sm font-medium text-ink-900">{item.title}</p>
                      <p className="mt-1 text-body-xs leading-relaxed text-ink-600">{item.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-ink-200 pt-4 text-body-xs leading-relaxed text-ink-500">
                جلسه بر اساس نیاز سازمان شما تنظیم می‌شود؛ نمایش قابلیت‌های عمومی جای آن را نمی‌گیرد.
              </p>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}
