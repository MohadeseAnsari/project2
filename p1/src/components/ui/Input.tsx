import type { InputHTMLAttributes, TextareaHTMLAttributes } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils/cn";

export const fieldBaseClass = cn(
  "w-full rounded-input border border-ink-300 bg-white px-3.5 text-body-sm text-ink-900 shadow-xs outline-none transition-[border-color,box-shadow] duration-150",
  "placeholder:text-ink-500 hover:border-ink-400",
  "focus-visible:border-brand-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
  "disabled:cursor-not-allowed disabled:bg-canvas-tint disabled:text-ink-500",
  "aria-invalid:border-error aria-invalid:outline-error",
);

export function Input({ className, type = "text", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input type={type} className={cn(fieldBaseClass, "h-11", className)} {...props} />;
}

export function Textarea({ className, rows = 4, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={rows} className={cn(fieldBaseClass, "min-h-[112px] resize-y py-3 leading-relaxed", className)} {...props} />;
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  wrapperClassName?: string;
}

export function Select({ className, wrapperClassName, children, ...props }: SelectProps) {
  return (
    <div className={cn("relative", wrapperClassName)}>
      <select className={cn(fieldBaseClass, "h-11 appearance-none pe-10", className)} {...props}>
        {children}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute end-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-500"
      />
    </div>
  );
}
