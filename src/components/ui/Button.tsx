import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export type ButtonVariant = "primary" | "secondary" | "quiet" | "module" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-pill font-medium leading-none transition-[background-color,border-color,color,box-shadow,transform] duration-150 ease-standard active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50",
    size === "sm" && "h-9 px-4 text-body-xs",
    size === "md" && "h-11 px-5 text-button",
    size === "lg" && "h-[52px] px-7 text-body",
    variant === "primary" && "bg-brand-900 text-white shadow-sm hover:bg-brand-800 active:bg-brand-950",
    variant === "secondary" &&
      "border border-ink-300 bg-white text-ink-900 shadow-xs hover:border-ink-400 hover:bg-canvas-soft",
    variant === "quiet" && "px-2 text-[var(--module-ink,var(--brand-700))] hover:bg-[var(--module-wash,var(--brand-50))]",
    variant === "module" &&
      "border border-[var(--module-line,var(--brand-200))] bg-white text-[var(--module-ink,var(--brand-700))] shadow-xs hover:bg-[var(--module-wash,var(--brand-50))]",
    variant === "ghost" && "text-ink-700 hover:bg-canvas-tint hover:text-ink-900",
    className,
  );
}

type NativeButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export interface ButtonProps extends NativeButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  loading?: boolean;
  className?: string;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  iconStart,
  iconEnd,
  loading = false,
  className,
  children,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = buttonStyles({ variant, size, className });
  const content = (
    <>
      {loading ? (
        <Loader2 aria-hidden="true" className="size-4 animate-spin motion-reduce:animate-none" />
      ) : (
        iconStart
      )}
      {children}
      {iconEnd}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        aria-disabled={disabled || undefined}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {content}
    </button>
  );
}

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  /** Required accessible name */
  label: string;
  variant?: "primary" | "secondary" | "ghost" | "glass";
  size?: "sm" | "md" | "lg";
  children: ReactNode;
  className?: string;
  href?: string;
}

export function IconButton({
  label,
  variant = "ghost",
  size = "md",
  className,
  children,
  href,
  type = "button",
  ...props
}: IconButtonProps) {
  const classes = cn(
    "inline-flex shrink-0 items-center justify-center rounded-pill transition-[background-color,color,border-color] duration-150 active:scale-[0.96] disabled:pointer-events-none disabled:opacity-50",
    size === "sm" && "size-9",
    size === "md" && "size-11",
    size === "lg" && "size-12",
    variant === "primary" && "bg-brand-900 text-white shadow-sm hover:bg-brand-800",
    variant === "secondary" && "border border-ink-300 bg-white text-ink-700 hover:bg-canvas-soft hover:text-ink-900",
    variant === "ghost" && "text-ink-600 hover:bg-canvas-tint hover:text-ink-900",
    variant === "glass" && "glass text-ink-700 hover:text-ink-900",
    className,
  );
  if (href) {
    return (
      <Link href={href} aria-label={label} className={classes}>
        {children}
      </Link>
    );
  }
  return (
    <button type={type} aria-label={label} className={classes} {...props}>
      {children}
    </button>
  );
}
