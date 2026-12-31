import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Quote } from "lucide-react";
import { ModuleGlyph } from "@/components/brand/ModuleGlyph";
import { CtaBand, PageHero } from "@/components/marketing/PageHero";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { aboutContent } from "@/content/about";
import { getModule } from "@/content/modules";

export const metadata: Metadata = {
  title: aboutContent.metaTitle,
  description: aboutContent.metaDescription,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={aboutContent.hero.eyebrow}
        title={aboutContent.hero.title}
        lead={aboutContent.hero.lead}
      />

      {/* Manifesto */}
      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <p className="text-overline font-medium text-brand-700">{aboutContent.manifesto.eyebrow}</p>
              <h2 className="mt-4 text-h2 font-medium text-ink-900">{aboutContent.manifesto.title}</h2>
              <div className="relative mt-8 rounded-panel border border-brand-200 bg-brand-50/70 p-6">
                <Quote aria-hidden="true" className="size-6 text-brand-600" />
                <p className="mt-3 text-body-lg font-medium leading-[1.9] text-ink-900">
                  {aboutContent.manifesto.pullQuote}
                </p>
              </div>
            </Reveal>
            <div className="flex flex-col justify-center gap-6">
              {aboutContent.manifesto.paragraphs.map((paragraph) => (
                <Reveal key={paragraph.slice(0, 24)}>
                  <p className="text-body-lg leading-[1.95] text-ink-600">{paragraph}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      {/* Five layers of the ecosystem */}
      <Section tone="soft">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={aboutContent.ecosystem.eyebrow}
              title={aboutContent.ecosystem.title}
              lead={aboutContent.ecosystem.lead}
            />
          </Reveal>
          <ol className="mt-12 flex flex-col gap-3">
            {aboutContent.ecosystem.layers.map((layer, index) => (
              <Reveal key={layer.title} delay={Math.min(index, 4) * 45}>
                <li className="grid gap-4 rounded-panel border border-ink-200 bg-white p-5 transition-[border-color,box-shadow] duration-150 hover:border-ink-300 hover:shadow-sm sm:grid-cols-[64px_minmax(0,0.85fr)_minmax(0,1.15fr)] sm:items-center sm:gap-6 sm:p-6">
                  <span className="inline-flex size-12 items-center justify-center rounded-full bg-brand-50 text-h3 font-bold text-brand-700 ring-1 ring-brand-200">
                    {layer.number}
                  </span>
                  <div>
                    <h3 className="text-h3 font-medium text-ink-900">{layer.title}</h3>
                    {layer.modules.length > 0 ? (
                      <div className="mt-2 flex flex-wrap items-center gap-2">
                        {layer.modules.map((id) => {
                          const mod = getModule(id);
                          return (
                            <Link
                              key={id}
                              href={`/products/${mod.slug}`}
                              data-module={id}
                              className="inline-flex items-center gap-1.5 rounded-pill border border-[var(--module-line)] bg-[var(--module-wash)] px-2.5 py-1 text-[11px] font-medium text-[var(--module-ink)] transition-colors hover:bg-white"
                            >
                              <ModuleGlyph id={id} className="size-3.5" />
                              {mod.name}
                              <ArrowLeft aria-hidden="true" className="size-3" />
                            </Link>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                  <p className="text-body-sm leading-relaxed text-ink-600">{layer.body}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* Principles */}
      <Section tone="white">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={aboutContent.principles.eyebrow}
              title={aboutContent.principles.title}
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {aboutContent.principles.items.map((item, index) => (
              <Reveal key={item.title} delay={(index % 2) * 60}>
                <article className="flex h-full gap-4 rounded-panel border border-ink-200 bg-white p-6 transition-[border-color,box-shadow] duration-150 hover:border-ink-300 hover:shadow-sm">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-canvas-tint text-body-sm font-bold text-brand-700">
                    {["۱", "۲", "۳", "۴"][index]}
                  </span>
                  <div>
                    <h3 className="text-h4 font-medium text-ink-900">{item.title}</h3>
                    <p className="mt-2 text-body-sm leading-relaxed text-ink-600">{item.body}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
