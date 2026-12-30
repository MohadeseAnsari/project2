import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import { ModuleGlyph } from "@/components/brand/ModuleGlyph";
import { Accordion, type AccordionItemData } from "@/components/ui/Accordion";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumbs } from "@/components/ui/Small";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { cta } from "@/content/site";
import { getModule, type ServiceId } from "@/content/modules";
import { getProductContent } from "@/content/products";
import { toPersianDigits } from "@/lib/format";
import { ProductHeroArt } from "./ProductHeroArt";

interface ProductPageProps {
  id: ServiceId;
  /** Product-specific interactive workflow demo (client island) */
  demo: ReactNode;
  /** Product-specific static interface preview (server) */
  preview: ReactNode;
}

/**
 * Shared product page system: same design grammar and rhythm for all four products,
 * while hero art, workflow demo, and interface preview are supplied per product
 * (distinct visual narratives — never a renamed template).
 */
export function ProductPage({ id, demo, preview }: ProductPageProps) {
  const product = getProductContent(id);
  const mod = getModule(id);

  const capabilityItems: AccordionItemData[] = product.capabilities.items.map((item) => ({
    id: item.id,
    title: item.title,
    content: (
      <ul className="flex list-none flex-col gap-2">
        {item.details.map((detail) => (
          <li key={detail} className="flex gap-2.5">
            <span aria-hidden="true" className="mt-[0.65em] size-1.5 shrink-0 rounded-full bg-[var(--module-color)]" />
            <span>{detail}</span>
          </li>
        ))}
      </ul>
    ),
  }));

  const related = product.related.map(getModule);

  return (
    <div data-module={id} className="overflow-clip bg-white">
      {/* ---------------- Hero ---------------- */}
      <section className="relative overflow-hidden bg-canvas-wash pb-14 pt-[calc(var(--header-height)+var(--header-offset)+36px)] md:pb-24 md:pt-[calc(var(--header-height)+var(--header-offset)+60px)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-halo" />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 end-[-10%] h-[420px] w-[420px] rounded-full bg-[var(--module-soft)] opacity-40 blur-3xl"
        />
        <Container className="relative">
          <Breadcrumbs
            items={[
              { label: "خانه", href: "/" },
              { label: "محصولات", href: "/products" },
              { label: product.name },
            ]}
            className="mb-8"
          />

          <div className="grid items-center gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:gap-12">
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <Badge tone={id} className="gap-1.5">
                  <ModuleGlyph id={id} className="size-4" />
                  {product.name}
                </Badge>
                <span className="text-overline font-medium text-ink-600">{product.eyebrow}</span>
              </div>

              <h1 className="mt-5 text-display-lg font-bold text-ink-900">{product.hero.title}</h1>
              <p className="measure-lead mt-6 text-lead text-ink-600">{product.hero.lead}</p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button href={cta.demo.href} size="lg">
                  {cta.demo.label}
                  <ArrowLeft aria-hidden="true" className="size-4" />
                </Button>
                <Button href={cta.workspace.href} size="lg" variant="secondary">
                  {cta.workspace.label}
                </Button>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-panel border border-[var(--module-line)] bg-linear-to-br from-white via-white to-[var(--module-wash)] p-1.5 shadow-sm sm:p-3">
                <ProductHeroArt id={id} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* ---------------- Problem ---------------- */}
      <Section tone="soft" spacing="none" className="border-y border-ink-200 py-16 md:py-24">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
            <div>
              <p className="text-overline font-medium text-[var(--module-ink)]">مسئله</p>
              <h2 className="mt-4 text-h2 font-medium text-ink-900">{product.problem.statement}</h2>
            </div>
            <div className="flex flex-col gap-5">
              <p className="text-body-lg leading-relaxed text-ink-600">{product.problem.body}</p>
              {product.problem.note ? (
                <p className="border-s-2 border-[var(--module-color)] ps-4 text-body-sm leading-relaxed text-ink-600">
                  {product.problem.note}
                </p>
              ) : null}
            </div>
          </div>
        </Container>
      </Section>

      {/* ---------------- How it works ---------------- */}
      <Section tone="white">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={product.how.eyebrow}
              title={product.how.title}
              lead={product.how.lead}
            />
          </Reveal>

          <ol className="mt-12 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {product.how.steps.map((step, index) => (
              <Reveal key={step.title} delay={Math.min(index, 5) * 50}>
                <li className="relative flex gap-4 border-t border-ink-200 pt-5">
                  <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[var(--module-wash)] text-body-sm font-bold text-[var(--module-ink)] ring-1 ring-[var(--module-line)]">
                    {toPersianDigits(`0${index + 1}`)}
                  </span>
                  <div>
                    <h3 className="text-h4 font-medium text-ink-900">{step.title}</h3>
                    <p className="mt-2 text-body-sm leading-relaxed text-ink-600">{step.body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/* ---------------- Workflow demo ---------------- */}
      <Section tone="soft" id="workflow">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={product.workflow.eyebrow}
              title={product.workflow.title}
              lead={product.workflow.lead}
            />
          </Reveal>
          <div className="mt-9">{demo}</div>
        </Container>
      </Section>

      {/* ---------------- Capabilities ---------------- */}
      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <SectionHeading
                eyebrow={product.capabilities.eyebrow}
                title={product.capabilities.title}
                lead={product.capabilities.lead}
              />
            </div>
            <Reveal>
              <Accordion items={capabilityItems} defaultValue={capabilityItems[0]?.id} />
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* ---------------- Interface preview ---------------- */}
      <Section tone="soft">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow={product.preview.eyebrow}
              title={product.preview.title}
              lead={product.preview.lead}
              className="max-w-3xl"
            />
          </Reveal>
          <div className="mt-9">{preview}</div>
        </Container>
      </Section>

      {/* ---------------- Module CTA + related modules ---------------- */}
      <section className="bg-white py-[clamp(64px,8vw,112px)]">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-panel border border-[var(--module-line)] bg-linear-to-bl from-[var(--module-wash)] via-white to-white px-6 py-12 sm:px-12 md:py-16">
              <p className="text-overline font-medium text-[var(--module-ink)]">{mod.name}</p>
              <h2 className="mt-3 max-w-2xl text-h2 font-medium text-ink-900">{product.cta.title}</h2>
              <p className="mt-4 max-w-2xl text-body-lg leading-relaxed text-ink-600">{product.cta.body}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button href={cta.demo.href} size="lg">
                  {cta.demo.label}
                  <ArrowLeft aria-hidden="true" className="size-4" />
                </Button>
                <Button href={cta.workspace.href} size="lg" variant="secondary">
                  {cta.workspace.label}
                </Button>
              </div>
            </div>
          </Reveal>

          <div className="mt-10 flex flex-wrap items-center gap-2.5 border-t border-ink-200 pt-8">
            <span className="text-body-sm text-ink-600">ماژول‌های مرتبط:</span>
            {related.map((relatedModule) => (
              <Link
                key={relatedModule.id}
                href={`/products/${relatedModule.slug}`}
                data-module={relatedModule.id}
                className="inline-flex items-center gap-2 rounded-pill border border-[var(--module-line)] bg-white px-3.5 py-2 text-body-sm font-medium text-[var(--module-ink)] transition-colors hover:bg-[var(--module-wash)]"
              >
                <ModuleGlyph id={relatedModule.id} className="size-4" />
                {relatedModule.name}
                <ArrowLeft aria-hidden="true" className="size-3.5" />
              </Link>
            ))}
            <Link href="/products" className="ms-auto hidden text-body-sm font-medium text-ink-600 underline-offset-4 hover:text-ink-900 hover:underline sm:inline">
              همه محصولات
            </Link>
          </div>

          {product.disclaimer ? (
            <p className="mt-8 max-w-3xl text-body-xs leading-relaxed text-ink-500">{product.disclaimer}</p>
          ) : null}
        </Container>
      </section>
    </div>
  );
}
