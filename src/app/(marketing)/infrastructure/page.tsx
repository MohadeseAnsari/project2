import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BookOpen, Check, Cog, FileText, MessageSquare, Search } from "lucide-react";
import { ModuleGlyph } from "@/components/brand/ModuleGlyph";
import { CtaBand, PageHero } from "@/components/marketing/PageHero";
import { InfraStackDiagram } from "@/components/infrastructure/InfraStackDiagram";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { infraContent } from "@/content/infrastructure";
import { MODULES } from "@/content/modules";
import { getProductContent } from "@/content/products";
import { cta } from "@/content/site";
import { toPersianDigits } from "@/lib/format";

export const metadata: Metadata = {
  title: infraContent.metaTitle,
  description: infraContent.metaDescription,
  alternates: { canonical: "/infrastructure" },
};

const CAP_ICONS = [BookOpen, FileText, MessageSquare, Search, Cog] as const;

export default function InfrastructurePage() {
  return (
    <>
      <PageHero
        eyebrow={infraContent.hero.eyebrow}
        title={infraContent.hero.title}
        lead={infraContent.hero.lead}
      >
        <Button href={cta.demo.href} size="lg">
          {cta.demo.label}
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Button>
        <Button href="/products" size="lg" variant="secondary">
          مشاهده محصولات
        </Button>
      </PageHero>

      {/* Layered interactive diagram */}
      <Section tone="white">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="چهار لایه"
              title="از تجهیزات پردازشی تا محصولات تترا"
              lead="روی هر لایه را انتخاب کنید تا جزئیات آن را ببینید. زیرساخت و مدل مشترک است و ماژول‌ها روی همین پایه اجرا می‌شوند."
            />
          </Reveal>
          <div className="mt-10">
            <InfraStackDiagram layers={infraContent.layers} />
          </div>
        </Container>
      </Section>

      {/* Deployment path */}
      <Section tone="soft">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={infraContent.deployment.eyebrow}
              title={infraContent.deployment.title}
              lead={infraContent.deployment.lead}
            />
          </Reveal>
          <ol className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-5">
            {infraContent.deployment.steps.map((step, index) => (
              <Reveal key={step.title} delay={index * 45}>
                <li className="h-full border-t border-ink-200 pt-5">
                  <span className="inline-flex size-9 items-center justify-center rounded-full bg-white text-body-sm font-bold text-brand-700 ring-1 ring-brand-200">
                    {toPersianDigits(`0${index + 1}`)}
                  </span>
                  <h3 className="mt-3.5 text-h4 font-medium text-ink-900">{step.title}</h3>
                  <p className="mt-2 text-body-sm leading-relaxed text-ink-600">{step.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Environment control */}
      <Section tone="white">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-panel border border-brand-200 bg-linear-to-bl from-brand-50 via-white to-white p-6 sm:p-10 lg:p-12">
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -start-24 size-72 rounded-full bg-brand-100/70 blur-3xl" />
              <div className="relative grid gap-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
                <div>
                  <p className="text-overline font-medium text-brand-700">{infraContent.environment.eyebrow}</p>
                  <h2 className="mt-4 text-h2 font-medium text-ink-900">{infraContent.environment.title}</h2>
                  <p className="mt-4 text-body-lg leading-relaxed text-ink-600">{infraContent.environment.body}</p>
                </div>
                <div className="flex flex-col justify-center gap-3">
                  {infraContent.environment.points.map((point) => (
                    <div key={point} className="flex items-start gap-3 rounded-[16px] border border-brand-200/80 bg-white/90 px-4 py-3.5">
                      <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-200">
                        <Check aria-hidden="true" className="size-3.5" />
                      </span>
                      <span className="text-body-sm font-medium leading-relaxed text-ink-800">{point}</span>
                    </div>
                  ))}
                  <p className="mt-1 text-body-xs leading-relaxed text-ink-500">{infraContent.environment.note}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* Model capabilities */}
      <Section tone="soft">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={infraContent.capabilities.eyebrow}
              title={infraContent.capabilities.title}
              lead={infraContent.capabilities.lead}
            />
          </Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {infraContent.capabilities.items.map((item, index) => {
              const Icon = CAP_ICONS[index] ?? FileText;
              return (
                <Reveal key={item.title} delay={index * 45}>
                  <div className="flex h-full flex-col rounded-panel border border-ink-200 bg-white p-5">
                    <span className="inline-flex size-10 items-center justify-center rounded-[12px] bg-brand-50 text-brand-700 ring-1 ring-brand-200">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <h3 className="mt-4 text-h4 font-medium text-ink-900">{item.title}</h3>
                    <p className="mt-2 text-body-sm leading-relaxed text-ink-600">{item.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Relationship to products */}
      <Section tone="white">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={infraContent.productMap.eyebrow}
              title={infraContent.productMap.title}
              lead={infraContent.productMap.lead}
            />
          </Reveal>
          <div className="mt-10 rounded-panel border border-ink-200 bg-canvas-soft p-4 sm:p-6">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {MODULES.map((mod) => {
                const content = getProductContent(mod.id);
                return (
                  <Link
                    key={mod.id}
                    href={`/products/${mod.slug}`}
                    data-module={mod.id}
                    className="group flex flex-col rounded-[18px] border border-ink-200 bg-white p-4 transition-[border-color,box-shadow,background-color] duration-150 hover:border-[var(--module-line)] hover:bg-[var(--module-wash)] hover:shadow-sm"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex size-9 items-center justify-center rounded-[10px] bg-[var(--module-soft)] text-[var(--module-ink)] ring-1 ring-[var(--module-line)]">
                        <ModuleGlyph id={mod.id} className="size-4.5" />
                      </span>
                      <span className="text-body font-medium text-ink-900 group-hover:text-[var(--module-ink)]">
                        {mod.name}
                      </span>
                    </div>
                    <p className="mt-2.5 flex-1 text-body-xs leading-relaxed text-ink-600">{content.hero.title}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-body-xs font-medium text-[var(--module-ink)]">
                      مشاهده محصول
                      <ArrowLeft aria-hidden="true" className="size-3.5" />
                    </span>
                  </Link>
                );
              })}
            </div>
            <div className="mt-3 flex items-center justify-center gap-2 rounded-[16px] bg-brand-900 px-4 py-4 text-center text-body-sm font-medium text-white">
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-white/10">
                <Check aria-hidden="true" className="size-3.5" />
              </span>
              {infraContent.productMap.layerLabel}
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand title={infraContent.cta.title} body={infraContent.cta.body} />
    </>
  );
}
