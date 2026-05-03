import { cn } from "../../utils/cn";

interface MultiSelectChipProps {
  label: string;
  active: boolean;
  onClick: () => void;
}

export function MultiSelectChip({ label, active, onClick }: MultiSelectChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-[7px] border px-3 py-[6px] font-display text-[11px] font-bold uppercase tracking-[0.06em] transition",
        active
          ? "border-nr-blue bg-[rgba(79,142,247,.09)] text-nr-blue"
          : "border-nr-border-2 bg-nr-surface-2 text-nr-dim hover:border-white/10 hover:text-nr-text"
      )}
    >
      {label}
    </button>
  );
}

