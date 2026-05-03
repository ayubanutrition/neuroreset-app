import type { HTMLAttributes } from "react";
import { cn } from "../../utils/cn";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "soft" | "hero";
}

export function Card({ variant = "default", className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        variant === "soft" && "nr-card-soft",
        variant === "default" && "nr-card",
        variant === "hero" && "nr-card relative overflow-hidden bg-nr-surface-1",
        className
      )}
      {...props}
    />
  );
}

