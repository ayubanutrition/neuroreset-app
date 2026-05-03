import { Check } from "lucide-react";
import { cn } from "../../utils/cn";

interface ProtocolPillarProps {
  index: number;
  title: string;
  description: string;
  checked: boolean;
  onToggle: () => void;
}

export function ProtocolPillar({
  index,
  title,
  description,
  checked,
  onToggle
}: ProtocolPillarProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "flex w-full items-center gap-[11px] rounded-chip border border-nr-border bg-nr-surface-1 px-[14px] py-3 text-left transition",
        checked && "border-[rgba(45,216,163,.2)] opacity-30"
      )}
    >
      <span className={cn("min-w-[18px] text-right font-mono text-[9px] font-bold tracking-[0.04em]", checked ? "text-nr-green" : "text-nr-dim")}>
        {String(index + 1).padStart(2, "0")}
      </span>
      <span
        className={cn(
          "flex h-[19px] w-[19px] shrink-0 items-center justify-center rounded-[5px] border-[1.5px] border-nr-border-2 transition",
          checked && "border-nr-green bg-nr-green text-nr-bg"
        )}
      >
        {checked ? <Check size={11} strokeWidth={3} /> : null}
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-display text-[13px] font-bold tracking-[0.03em] text-nr-text">{title}</span>
        <span className="mt-0.5 block text-[11px] text-nr-dim">{description}</span>
      </span>
    </button>
  );
}

