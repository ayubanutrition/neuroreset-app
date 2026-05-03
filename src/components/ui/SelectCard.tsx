import { Check } from "lucide-react";
import { cn } from "../../utils/cn";

interface SelectCardProps {
  label: string;
  description?: string;
  selected: boolean;
  disabled?: boolean;
  multi?: boolean;
  onClick: () => void;
  badge?: string;
}

export function SelectCard({
  label,
  description,
  selected,
  disabled,
  multi,
  onClick,
  badge
}: SelectCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex w-full items-center gap-3 rounded-chip border border-nr-border bg-nr-surface-1 px-4 py-3 text-left transition duration-150",
        selected && "border-nr-blue bg-[rgba(79,142,247,.09)] text-nr-text",
        !selected && "text-nr-muted hover:border-white/10 hover:text-nr-text",
        disabled && "pointer-events-none opacity-20"
      )}
    >
      <span
        className={cn(
          "flex h-[17px] w-[17px] shrink-0 items-center justify-center border-[1.5px] border-nr-border-2 transition",
          multi ? "rounded-[4px]" : "rounded-full",
          selected && "border-nr-blue bg-nr-blue text-white"
        )}
      >
        {selected ? <Check size={11} strokeWidth={3} /> : null}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-body text-[14px] leading-5">{label}</span>
        {description ? <span className="mt-1 block text-[11px] text-nr-dim">{description}</span> : null}
      </span>
      {badge ? <span className="font-mono text-[9px] uppercase tracking-[0.05em] text-nr-dim">{badge}</span> : null}
    </button>
  );
}

