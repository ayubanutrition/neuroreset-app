import { Check } from "lucide-react";
import type { PlanChoice } from "../../types";
import { cn } from "../../utils/cn";

interface PaywallPlanCardProps {
  plan: PlanChoice;
  label: string;
  price: string;
  period: string;
  selected: boolean;
  recommended?: string;
  onSelect: () => void;
}

export function PaywallPlanCard({
  plan,
  label,
  price,
  period,
  selected,
  recommended,
  onSelect
}: PaywallPlanCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex w-full items-center justify-between rounded-module border-[1.5px] bg-nr-surface-2 px-4 py-[14px] text-left transition",
        selected ? "border-nr-blue" : "border-nr-border hover:border-white/10"
      )}
    >
      <div>
        <div className="font-display text-[14px] font-bold tracking-[0.02em] text-nr-text">{label}</div>
        {recommended ? (
          <div className="mt-1 inline-flex rounded-[4px] bg-[rgba(201,164,82,.1)] px-2 py-0.5 font-display text-[9px] font-bold uppercase tracking-[0.08em] text-nr-gold">
            {recommended}
          </div>
        ) : null}
      </div>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <div className="font-mono text-[16px] font-bold text-nr-text">{price}</div>
          <div className="text-[11px] text-nr-dim">{period}</div>
        </div>
        <span
          className={cn(
            "flex h-[18px] w-[18px] items-center justify-center rounded-full border-[1.5px]",
            selected ? "border-nr-blue bg-nr-blue text-white" : "border-nr-border-2"
          )}
        >
          {selected ? <Check size={10} strokeWidth={3} /> : null}
        </span>
      </div>
    </button>
  );
}
