import type { ButtonHTMLAttributes } from "react";
import { cn } from "../../utils/cn";

type ButtonVariant = "primary" | "secondary" | "tertiary";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

export function buttonClassName(variant: ButtonVariant = "primary", className?: string): string {
  const base =
    "inline-flex w-full items-center justify-center rounded-module border transition duration-150 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-35";
  const styles: Record<ButtonVariant, string> = {
    primary:
      "border-transparent bg-nr-blue px-5 py-[15px] font-display text-[12px] font-bold uppercase tracking-[0.1em] text-white hover:opacity-90",
    secondary:
      "border-nr-border-2 bg-white/[0.035] px-5 py-[15px] font-body text-[13px] font-medium text-nr-dim hover:border-white/15 hover:text-nr-muted",
    tertiary:
      "border-nr-border bg-nr-surface-2 px-4 py-3 font-display text-[11px] font-bold uppercase tracking-[0.08em] text-nr-muted hover:border-white/10 hover:text-nr-text"
  };

  return cn(base, styles[variant], className);
}

export function Button({
  variant = "primary",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return <button type={type} className={buttonClassName(variant, className)} {...props} />;
}

