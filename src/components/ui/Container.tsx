import type { ElementType, HTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  size?: "default" | "narrow" | "wide";
}

const MAX_WIDTH = {
  default: "max-w-[var(--container-max)]",
  narrow: "max-w-[var(--container-narrow)]",
  wide: "max-w-[var(--container-wide)]",
} as const;

export function Container({ as: Comp = "div", size = "default", className, ...props }: ContainerProps) {
  return (
    <Comp
      className={cn("mx-auto w-full px-[var(--container-pad)]", MAX_WIDTH[size], className)}
      {...props}
    />
  );
}
