import Link from "next/link";
import type { HTMLAttributes, ReactNode } from "react";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils/cn";

/** Latin technical terms inside Persian text — isolated LTR run. */
export function LatinTerm({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <bdi lang="en" dir="ltr" className={cn("inline-block font-medium", className)}>
      {children}
    </bdi>
  );
}

export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      dir="ltr"
      className={cn(
        "inline-flex h-5 items-center justify-center rounded-[5px] border border-ink-300 bg-white px-1.5 font-sans text-[11px] font-medium text-ink-600 shadow-xs",
        className,
      )}
    >
      {children}
    </kbd>
  );
}

export function VisuallyHidden({ children, className }: { children: ReactNode; className?: string }) {
  return <span className={cn("sr-only", className)}>{children}</span>;
}

interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-card border border-dashed border-ink-300 bg-canvas-soft px-6 py-10 text-center",
        className,
      )}
    >
      {icon ? (
        <span className="mb-3 inline-flex size-11 items-center justify-center rounded-full bg-white text-ink-500 ring-1 ring-ink-200">
          {icon}
        </span>
      ) : null}
      <p className="text-body font-medium text-ink-900">{title}</p>
      {description ? <p className="mt-1.5 max-w-sm text-body-sm text-ink-600">{description}</p> : null}
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export function Skeleton({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div aria-hidden="true" className={cn("animate-pulse rounded-md bg-canvas-tint motion-reduce:animate-none", className)} {...props} />;
}

export interface Crumb {
  label: string;
  href?: string;
}

export function Breadcrumbs({ items, className }: { items: readonly Crumb[]; className?: string }) {
  return (
    <nav aria-label="مسیر صفحه" className={cn("text-body-xs text-ink-600", className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-1.5">
              {item.href && !isLast ? (
                <Link href={item.href} className="rounded-sm transition-colors hover:text-ink-900">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className={isLast ? "font-medium text-ink-700" : undefined}>
                  {item.label}
                </span>
              )}
              {!isLast ? <ChevronLeft aria-hidden="true" className="size-3.5 text-ink-400" /> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
