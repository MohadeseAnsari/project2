import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { ModuleGlyph, InfraGlyph } from "@/components/brand/ModuleGlyph";
import { ModulePreviewArt } from "@/components/brand/ModulePreviewArt";
import { CtaBand, PageHero } from "@/components/marketing/PageHero";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ecosystemLayers } from "@/content/home";
import { MODULES, type ServiceId } from "@/content/modules";
import { getProductContent } from "@/content/products";
import { cta } from "@/content/site";
import { toPersianDigits } from "@/lib/format";

export const metadata: Metadata = {
  title: "محصولات تترا",
  description:
    "چهار ماژول متصل روی یک زیرساخت مشترک: آسیاب، بجور، راوی و دستیار سپیدار؛ ماژولار شروع کنید، یکپارچه کار کنید.",
  alternates: { canonical: "/products" },
};

const COMBINATIONS: readonly {
  title: string;
  body: string;
  modules: readonly ServiceId[];
  flow: string;
}[] = [
  {
    title: "از اسناد تا تحلیل",
    body: "آسیاب محتوای اسناد را استخراج و در پایگاه داده ذخیره می‌کند؛ سپس راوی روی همان داده‌ها پاسخ سؤال‌های تحلیلی را می‌دهد.",
    modules: ["asiyab", "ravi"],
    flow: "آسیاب → پایگاه داده → راوی",
  },
  {
    title: "تصویر کامل‌تر از درون و بیرون",
    body: "خروجی آسیاب و مطالب پالایش‌شده بجور در کنار هم قرار می‌گیرند تا تحلیل شما هم اسناد داخلی و هم تحولات بیرونی را ببیند.",
    modules: ["asiyab", "bejoor", "ravi"],
    flow: "آسیاب + بجور → پایگاه داده → راوی",
  },
  {
    title: "از تحلیل تا اقدام روزمره",
    body: "راوی به داده‌ها و گزارش‌ها پاسخ می‌دهد و دستیار سپیدار همان اطلاعات را به فرایندهای فروش، کالا و پیش‌فاکتور نزدیک می‌کند.",
    modules: ["ravi", "sepidar"],
    flow: "تحلیل داده‌ها + عملیات کسب‌وکار",
  },
];

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="محصولات تترا"
        title="یک اکوسیستم، چهار ماژول کاربردی"
        lead="لازم نیست از روز اول همه چیز را داشته باشید. از مسئله‌ای شروع کنید که امروز برای سازمانتان مهم‌تر است و هر زمان لازم شد، ماژول تازه‌ای را به مجموعه اضافه کنید."
      >
        <Button href={cta.demo.href} size="lg">
          {cta.demo.label}
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Button>
        <Button href={cta.workspace.href} size="lg" variant="secondary">
          {cta.workspace.label}
        </Button>
      </PageHero>

      {/* Five-layer ecosystem strip */}
      <Section tone="white" spacing="compact" className="border-b border-ink-200 py-10 md:py-12">
        <Container>
          <div className="grid gap-3 lg:grid-cols-[auto_1fr] lg:items-center lg:gap-8">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-10 items-center justify-center rounded-[12px] bg-brand-50 text-brand-700 ring-1 ring-brand-200">
                <InfraGlyph className="size-5" />
              </span>
              <div>
                <p className="text-body-sm font-medium text-ink-900">یک زیرساخت مشترک</p>
                <p className="text-body-xs text-ink-500">زیرساخت و مدل‌های زبانی پایه همه ماژول‌هاست.</p>
              </div>
            </div>
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 lg:justify-end">
              {ecosystemLayers.map((layer, index) => (
                <li key={layer.label} className="inline-flex items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-pill border border-ink-200 bg-white px-3 py-1.5 text-body-xs font-medium text-ink-700">
                    <span className="text-[10px] font-bold text-brand-600">{toPersianDigits(index + 1)}</span>
                    {layer.label}
                  </span>
                  {index < ecosystemLayers.length - 1 ? (
                    <ArrowLeft aria-hidden="true" className="size-3.5 text-ink-300" />
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* Module index — editorial rows, not generic card grid */}
      <Section tone="white" id="modules">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="چهار ماژول"
              title="هر ماژول یک وظیفه مشخص؛ در کنار هم یک اکوسیستم"
              lead="هر محصول مسئله‌ای روشن را حل می‌کند، اما ارزش اصلی وقتی شکل می‌گیرد که ماژول‌ها روی یک معماری اطلاعاتی مشترک کنار هم قرار بگیرند."
            />
          </Reveal>

          <div className="mt-12 flex flex-col gap-4">
            {MODULES.map((mod, index) => {
              const content = getProductContent(mod.id);
              const indexLabel = toPersianDigits(`0${index + 1}`);
              return (
                <Reveal key={mod.id} delay={Math.min(index, 3) * 60}>
                  <article
                    data-module={mod.id}
                    className="group grid gap-6 rounded-panel border border-ink-200 bg-white p-5 transition-[border-color,box-shadow,background-color] duration-200 hover:border-[var(--module-line)] hover:bg-[var(--module-wash)] hover:shadow-md sm:p-7 lg:grid-cols-[minmax(0,1fr)_320px] lg:items-center lg:gap-10"
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-2 text-overline font-medium text-[var(--module-ink)]">
                          <span className="font-bold">{indexLabel}</span>
                          <span className="h-px w-6 bg-[var(--module-line)]" aria-hidden="true" />
                          {content.eyebrow}
                        </span>
                        <Badge tone={mod.id} size="sm" className="gap-1.5">
                          <ModuleGlyph id={mod.id} className="size-3.5" />
                          {mod.name}
                        </Badge>
                      </div>
                      <h2 className="mt-3 text-h2 font-medium text-ink-900">{content.hero.title}</h2>
                      <p className="measure-lead mt-3 text-body-lg leading-relaxed text-ink-600">{mod.role}</p>
                      <ul className="mt-5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-x-6">
                        {mod.microPoints.map((point) => (
                          <li key={point} className="flex items-center gap-2 text-body-sm text-ink-700">
                            <Check aria-hidden="true" className="size-4 text-[var(--module-ink)]" />
                            {point}
                          </li>
                        ))}
                      </ul>
                      <div className="mt-6">
                        <Link
                          href={`/products/${mod.slug}`}
                          className="inline-flex items-center gap-1.5 rounded-pill text-body-sm font-medium text-[var(--module-ink)] underline decoration-[var(--module-line)] decoration-2 underline-offset-[6px] transition-colors hover:decoration-[var(--module-color)]"
                        >
                          مشاهده {mod.name}
                          <ArrowLeft aria-hidden="true" className="size-4 transition-transform duration-150 group-hover:-translate-x-0.5 motion-reduce:transition-none" />
                        </Link>
                      </div>
                    </div>
                    <div className="flex items-center justify-center rounded-[20px] border border-[var(--module-line)] bg-[var(--module-wash)] p-3">
                      <ModulePreviewArt id={mod.id} className="w-full max-w-[260px]" />
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </Container>
      </Section>

      {/* Combinations */}
      <Section tone="soft">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="کنار هم"
              title="ترکیب ماژول‌ها؛ جایی که ارزش بیشتری شکل می‌گیرد"
              lead="این‌ها نمونه‌هایی از ترکیب‌های رایج‌اند. ترکیب نهایی بر اساس مسئله، داده‌ها و فرایندهای سازمان شما پیشنهاد می‌شود."
            />
          </Reveal>
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {COMBINATIONS.map((combo, index) => (
              <Reveal key={combo.title} delay={index * 70}>
                <article className="flex h-full flex-col rounded-panel border border-ink-200 bg-white p-6">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {combo.modules.map((id) => {
                      const mod = MODULES.find((item) => item.id === id);
                      return (
                        <span
                          key={id}
                          data-module={id}
                          className="inline-flex size-9 items-center justify-center rounded-[10px] bg-[var(--module-soft)] text-[var(--module-ink)] ring-1 ring-[var(--module-line)]"
                        >
                          <ModuleGlyph id={id} className="size-4.5" />
                          <span className="sr-only">{mod?.name}</span>
                        </span>
                      );
                    })}
                  </div>
                  <h3 className="mt-4 text-h3 font-medium text-ink-900">{combo.title}</h3>
                  <p className="mt-2.5 flex-1 text-body-sm leading-relaxed text-ink-600">{combo.body}</p>
                  <p className="mt-4 rounded-[12px] bg-canvas-soft px-3 py-2 text-body-xs font-medium text-ink-600">
                    {combo.flow}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-body-xs leading-relaxed text-ink-500">
            ترکیب‌ها پیشنهادی و نمایشی‌اند؛ امکان اتصال و تحقق هر سناریو به داده‌ها، دسترسی‌ها و معماری اطلاعاتی سازمان شما بستگی دارد.
          </p>
        </Container>
      </Section>

      <CtaBand />
    </>
  );
}
