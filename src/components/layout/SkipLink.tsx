import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { cta, footerColumns, siteConfig } from "@/content/site";
import { Button } from "@/components/ui/Button";

export function SkipLink() {
  return (
    <a href="#main-content" className="skip-link">
      رفتن به محتوای اصلی
    </a>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-ink-200 bg-canvas-soft">
      <div className="container-tetra py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.25fr_2fr]">
          <div className="flex max-w-sm flex-col items-start gap-4">
            <Logo />
            <p className="text-h4 font-medium text-ink-900">{siteConfig.tagline}</p>
            <p className="text-body-sm leading-relaxed text-ink-600">
              تترا اطلاعات پراکنده سازمان را به داده قابل جست‌وجو، تحلیل قابل فهم و اقدام‌های نزدیک‌تر به تصمیم تبدیل می‌کند.
            </p>
            <span aria-hidden="true" className="mt-1 inline-flex items-center gap-1.5">
              <span className="size-1.5 rounded-full bg-asiyab-600" />
              <span className="size-1.5 rounded-full bg-bejoor-600" />
              <span className="size-1.5 rounded-full bg-ravi-600" />
              <span className="size-1.5 rounded-full bg-sepidar-600" />
              <span className="size-1.5 rounded-full bg-brand-600" />
            </span>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h2 className="text-body-sm font-medium text-ink-900">{column.title}</h2>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="rounded-sm text-body-sm text-ink-600 transition-colors hover:text-ink-900"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-ink-200 pt-6 sm:flex-row sm:items-center">
          <p className="text-body-xs text-ink-500">
            © {siteConfig.name} · {siteConfig.tagline} · نسخه نمایشی
          </p>
          <Button href={cta.demo.href} size="sm">
            {cta.demo.label}
          </Button>
        </div>
      </div>
    </footer>
  );
}
