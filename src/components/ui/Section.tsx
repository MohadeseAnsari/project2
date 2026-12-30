import type { ElementType, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils/cn";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  tone?: "white" | "soft" | "module" | "transparent";
  spacing?: "default" | "compact" | "none";
}

const TONES = {
  white: "bg-white",
  soft: "bg-canvas-soft",
  module: "bg-[var(--module-wash)]",
  transparent: "",
} as const;

const SPACING = {
  default: "py-[var(--section-y)]",
  compact: "py-14 md:py-20",
  none: "",
} as const;

export function Section({
  as: Comp = "section",
  tone = "white",
  spacing = "default",
  className,
  ...props
}: SectionProps) {
  return <Comp className={cn(TONES[tone], SPACING[spacing], className)} {...props} />;
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  align?: "start" | "center";
  headingId?: string;
  headingLevel?: "h2" | "h3";
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "start",
  headingId,
  headingLevel = "h2",
  className,
  titleClassName,
}: SectionHeadingProps) {
  const Heading = headingLevel;
  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        align === "center" ? "mx-auto max-w-2xl items-center text-center" : "items-start",
        className,
      )}
    >
      {eyebrow ? (
        <p className="text-overline font-medium tracking-[0.02em] text-[var(--module-ink,var(--brand-700))]">
          {eyebrow}
        </p>
      ) : null}
      <Heading
        id={headingId}
        className={cn("text-h2 font-medium text-ink-900 measure-headline", titleClassName)}
      >
        {title}
      </Heading>
      {lead ? <p className="measure-lead text-lead text-ink-600">{lead}</p> : null}
    </div>
  );
}
