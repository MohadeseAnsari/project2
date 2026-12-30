import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { cta } from "@/content/site";
import { cn } from "@/lib/utils/cn";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lead: string;
  children?: ReactNode;
  className?: string;
}

/** Shared editorial page hero for public pages (header-offset safe, centered-left RTL). */
export function PageHero({ eyebrow, title, lead, children, className }: PageHeroProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden bg-canvas-wash pb-14 pt-[calc(var(--header-height)+var(--header-offset)+40px)] md:pb-20 md:pt-[calc(var(--header-height)+var(--header-offset)+68px)]",
        className,
      )}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-halo" />
      <Container className="relative">
        <div className="max-w-3xl">
          <p className="text-overline font-medium text-brand-700">{eyebrow}</p>
          <h1 className="mt-4 text-display-lg font-bold text-ink-900">{title}</h1>
          <p className="measure-lead mt-6 text-lead text-ink-600">{lead}</p>
          {children ? <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">{children}</div> : null}
        </div>
      </Container>
    </section>
  );
}

interface CtaBandProps {
  eyebrow?: string;
  title?: string;
  body?: string;
  className?: string;
}

/** Reusable end-of-page conversion band (below-the-fold reveal). */
export function CtaBand({
  eyebrow = "درخواست دمو",
  title = "تترا را روی یک مسئله واقعی سازمانتان ببینید.",
  body = "در جلسه دمو، یکی از نیازهای واقعی سازمانتان را بررسی می‌کنیم و نشان می‌دهیم داده از کجا وارد می‌شود، چه پردازشی انجام می‌گیرد و چه خروجی‌ای به دست می‌آورید.",
  className,
}: CtaBandProps) {
  return (
    <section className={cn("bg-white pb-[var(--section-y)]", className)}>
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-panel border border-ink-200 bg-canvas-soft px-6 py-12 sm:px-10 md:py-16">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-hero-halo opacity-80" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -start-24 size-72 rounded-full bg-brand-100/60 blur-3xl" />
            <div className="relative max-w-2xl">
              <p className="text-overline font-medium text-brand-700">{eyebrow}</p>
              <h2 className="mt-3 text-h2 font-medium text-ink-900">{title}</h2>
              <p className="mt-4 text-body-lg leading-relaxed text-ink-600">{body}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Button href={cta.demo.href} size="lg">
                  {cta.demo.label}
                  <ArrowLeft aria-hidden="true" className="size-4" />
                </Button>
                <Button href={cta.workspace.href} size="lg" variant="secondary">
                  {cta.workspace.label}
                </Button>
                <Link
                  href="/solutions"
                  className="inline-flex h-11 items-center rounded-pill px-2 text-body-sm font-medium text-ink-600 underline-offset-4 transition-colors hover:text-ink-900 hover:underline"
                >
                  مشاهده راهکارها
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
